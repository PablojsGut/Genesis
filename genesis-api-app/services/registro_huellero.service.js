// services/registro_huellero.service.js
import { Op } from "sequelize";
import { sequelize } from "../config/database.js";
import RegistroHuellero from "../models/RegistroHuellero.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Horario from "../models/Horario.js";
import {
  aplanarMarcasEmpleado,
  construirRanuras,
  emparejarMarcasConRanuras,
} from "../config/huellero.js";

export default class RegistroHuelleroService {
  constructor() {}

  // ... métodos getAll, getById, create, update, delete que ya tenés ...

  // ====================================================================
  // IMPORTACIÓN
  // ====================================================================

  /**
   * Devuelve las fechas en las que ya existen RegistroHuellero
   * para la sucursal indicada dentro del rango.
   */
  async verificarColisiones(id_sucursal, fechaInicio, fechaTermino) {
    const registros = await RegistroHuellero.findAll({
      where: { fecha: { [Op.between]: [fechaInicio, fechaTermino] } },
      include: [{
        model: NombreHuellero,
        where: { id_sucursal },
        required: true,
        attributes: [],
      }],
      attributes: ["fecha"],
      raw: true,
    });
    return [...new Set(registros.map((r) => r.fecha))].sort();
  }

  /**
   * Borra todos los RegistroHuellero del rango/sucursal.
   * Se usa solo cuando confirmar_reemplazo = true.
   */
  async borrarRangoSucursal(id_sucursal, fechaInicio, fechaTermino, transaction) {
    const nombres = await NombreHuellero.findAll({
      where: { id_sucursal },
      attributes: ["id_nombre_huellero"],
      raw: true,
    });
    const ids = nombres.map((n) => n.id_nombre_huellero);
    if (ids.length === 0) return 0;

    return await RegistroHuellero.destroy({
      where: {
        fecha: { [Op.between]: [fechaInicio, fechaTermino] },
        id_nombre_huellero: { [Op.in]: ids },
      },
      transaction,
    });
  }

  /**
   * Procesa la importación completa de un JSON del huellero.
   *
   * Flujo:
   * 1. Verificar colisiones. Si hay y no se confirmó, retornar pidiendo confirmación.
   * 2. Cargar NombreHuellero de la sucursal y matchear por (num, id_sucursal).
   * 3. Cargar Horarios del rango extendido (fechaInicio - 1 día) para cubrir
   *    turnos nocturnos que cruzan el borde inicial.
   * 4. Por cada empleado: emparejar marcas con ranuras (Enfoque A) y armar filas.
   * 5. Asignar id_registro como correlativo por (fecha, id_nombre_huellero).
   * 6. Transacción: borrar previos (si corresponde) + bulkCreate.
   */
  async importar(jsonData, id_sucursal, confirmarReemplazo) {
    const { fechaInicio, fechaTermino, empleados } = jsonData;

    // 1. Colisiones
    const fechasEnConflicto = await this.verificarColisiones(id_sucursal, fechaInicio, fechaTermino);
    if (fechasEnConflicto.length > 0 && !confirmarReemplazo) {
      return { requiere_confirmacion: true, fechas_en_conflicto: fechasEnConflicto };
    }

    // 2. NombreHuellero de la sucursal indexados por num
    const nombresHuellero = await NombreHuellero.findAll({ where: { id_sucursal } });
    const mapaPorNum = new Map();
    for (const nh of nombresHuellero) {
      if (nh.num !== null && nh.num !== undefined) {
        mapaPorNum.set(String(nh.num), nh);
      }
    }

    // 3. Rango extendido para cubrir el borde inicial
    const inicioExt = new Date(`${fechaInicio}T00:00:00`);
    inicioExt.setDate(inicioExt.getDate() - 1);
    const fechaInicioExtISO = inicioExt.toISOString().slice(0, 10);

    const idsEmpleados = nombresHuellero.map((nh) => nh.id_empleado);
    const horarios = idsEmpleados.length === 0 ? [] : await Horario.findAll({
      where: {
        id_sucursal,
        id_empleado: { [Op.in]: idsEmpleados },
        fecha: { [Op.between]: [fechaInicioExtISO, fechaTermino] },
      },
      raw: true,
    });
    const horariosPorEmpleado = new Map();
    for (const h of horarios) {
      const arr = horariosPorEmpleado.get(h.id_empleado) || [];
      arr.push(h);
      horariosPorEmpleado.set(h.id_empleado, arr);
    }

    // 4. Procesar cada empleado
    const empleadosNoRegistrados = [];
    const turnosSinMarca = [];
    const filasParaInsertar = [];

    for (const emp of empleados) {
      const numHuellero = String(emp.id);
      const nh = mapaPorNum.get(numHuellero);
      if (!nh) {
        empleadosNoRegistrados.push({ id_huellero: emp.id, nombre: emp.nombre });
        continue;
      }

      const marcas = aplanarMarcasEmpleado(emp.asistencia, fechaInicio);
      const horariosEmp = horariosPorEmpleado.get(nh.id_empleado) || [];
      const ranuras = construirRanuras(horariosEmp);

      const { asignaciones, ranurasSinMarca } = emparejarMarcasConRanuras(marcas, ranuras);

      // 5. id_registro: correlativo por (fecha, id_nombre_huellero)
      const contadores = new Map();
      for (const asig of asignaciones) {
        const fecha = asig.marca.fechaISO;
        const key = `${fecha}|${nh.id_nombre_huellero}`;
        const next = (contadores.get(key) || 0) + 1;
        contadores.set(key, next);

        filasParaInsertar.push({
          fecha,
          id_nombre_huellero: nh.id_nombre_huellero,
          id_registro: next,
          hora: asig.marca.horaStr,
          retraso: asig.retraso,
          tipo: asig.tipo,
        });
      }

      for (const r of ranurasSinMarca) {
        turnosSinMarca.push({
          id_empleado: r.id_horario.id_empleado,
          fecha: r.id_horario.fecha,
          tipo_ranura_faltante: r.tipo,
        });
      }
    }

    // 6. Transacción
    const t = await sequelize.transaction();
    try {
      if (fechasEnConflicto.length > 0 && confirmarReemplazo) {
        await this.borrarRangoSucursal(id_sucursal, fechaInicio, fechaTermino, t);
      }
      if (filasParaInsertar.length > 0) {
        await RegistroHuellero.bulkCreate(filasParaInsertar, { transaction: t });
      }
      await t.commit();
    } catch (err) {
      await t.rollback();
      throw err;
    }

    return {
      insertados: filasParaInsertar.length,
      sin_horario: filasParaInsertar.filter((f) => f.tipo === "SIN_HORARIO").length,
      turnos_sin_marca: turnosSinMarca,
      empleados_no_registrados: empleadosNoRegistrados,
    };
  }
}