// services/registro_huellero.service.js
import { Op } from "sequelize";
import { sequelize } from "../config/database.js";
import RegistroHuellero from "../models/RegistroHuellero.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Horario from "../models/Horario.js";
import Empleado from "../models/Empleado.js";
import {
  aplanarMarcasEmpleado,
  construirRanuras,
  emparejarMarcasConRanuras,
  esFechaISOValida,
  sumarDiasISO,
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

    // 0. Validación de fechas. Evita el críptico "Invalid time value" que lanzaba
    //    toISOString() cuando la celda de fechas del Excel llegaba mal formada
    //    (con prefijos como "Fecha:", sin cero a la izquierda, vacía, etc.).
    if (!esFechaISOValida(fechaInicio) || !esFechaISOValida(fechaTermino)) {
      throw new Error(
        `Rango de fechas inválido en el archivo (esperado "YYYY-MM-DD"). ` +
        `Recibido: fechaInicio="${fechaInicio ?? ""}", fechaTermino="${fechaTermino ?? ""}". ` +
        `Revisá la celda de fechas del Excel.`
      );
    }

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
    const fechaInicioExtISO = sumarDiasISO(fechaInicio, -1);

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

  /**
   * Trae los RegistroHuellero de una sucursal en un rango de meses,
   * agrupados por empleado, junto con los Horario del mismo rango.
   *
   * @param {number} id_sucursal
   * @param {string} desde - "YYYY-MM" (ej "2026-03")
   * @param {string} hasta - "YYYY-MM" (ej "2026-07")
   */
  async getRegistrosPorRango(id_sucursal, desde, hasta) {
  // desde / hasta en formato "YYYY-MM"
  const [anioH, mesH] = hasta.split("-").map(Number);
  const fechaInicio = `${desde}-01`;
  const ultimoDia = new Date(anioH, mesH, 0).getDate();
  const fechaTermino = `${hasta}-${String(ultimoDia).padStart(2, "0")}`;

  // Lista de meses del rango: ["2026-03", "2026-04", ...]
  const mesesRango = [];
  let [a, m] = desde.split("-").map(Number);
  while (a < anioH || (a === anioH && m <= mesH)) {
    mesesRango.push(`${a}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) { m = 1; a++; }
  }

  // TODOS los empleados de la sucursal
  const empleados = await Empleado.findAll({
    where: { id_sucursal },
    attributes: ["id_empleado", "nombre", "ap_paterno"],
    order: [["nombre", "ASC"]],
    raw: true,
  });

  // Inicializar mapa: cada empleado con todos los meses vacíos
  const mapa = new Map();
  for (const emp of empleados) {
    const meses = {};
    for (const mes of mesesRango) {
      meses[mes] = { registros: [], horarios: [], horariosPrevios: [] };
    }
    mapa.set(emp.id_empleado, {
      id_empleado: emp.id_empleado,
      nombre: `${emp.nombre} ${emp.ap_paterno}`,
      meses,
    });
  }

  // Registros (vía NombreHuellero solo para resolver id_empleado)
  const registros = await RegistroHuellero.findAll({
    where: { fecha: { [Op.between]: [fechaInicio, fechaTermino] } },
    include: [{
      model: NombreHuellero,
      where: { id_sucursal },
      required: true,
      attributes: ["id_empleado"],
    }],
    order: [["fecha", "ASC"], ["id_registro", "ASC"]],
  });

  for (const reg of registros) {
    const grupo = mapa.get(reg.NombreHuellero.id_empleado);
    if (!grupo) continue;
    const mes = reg.fecha.slice(0, 7);
    if (grupo.meses[mes]) {
      grupo.meses[mes].registros.push({
        fecha: reg.fecha,
        id_registro: reg.id_registro,
        hora: reg.hora,
        retraso: reg.retraso,
        tipo: reg.tipo,
      });
    }
  }

  // Horarios. Se extiende el rango un día antes del inicio para cubrir turnos
  // nocturnos del día previo cuya salida cae en el primer día del rango.
  const inicioExt = new Date(`${fechaInicio}T00:00:00`);
  inicioExt.setDate(inicioExt.getDate() - 1);
  const fechaInicioExtISO = `${inicioExt.getFullYear()}-${String(inicioExt.getMonth() + 1).padStart(2, "0")}-${String(inicioExt.getDate()).padStart(2, "0")}`;

  const horarios = await Horario.findAll({
    where: { id_sucursal, fecha: { [Op.between]: [fechaInicioExtISO, fechaTermino] } },
    attributes: ["id_empleado", "fecha", "hora_entrada", "hora_salida"],
    order: [["fecha", "ASC"]],
    raw: true,
  });

  for (const h of horarios) {
    const grupo = mapa.get(h.id_empleado);
    if (!grupo) continue;

    const horarioDTO = {
      fecha: h.fecha,
      hora_entrada: h.hora_entrada,
      hora_salida: h.hora_salida,
    };

    // El horario vive en el mes de su entrada.
    const mesEntrada = h.fecha.slice(0, 7);
    if (grupo.meses[mesEntrada]) {
      grupo.meses[mesEntrada].horarios.push(horarioDTO);
    }

    // Turno nocturno (salida <= entrada): su marca de salida cae al día
    // siguiente. Si eso cruza a otro mes del rango, ese mes lo necesita como
    // "previo" para emparejar la salida (sin generar una fila propia).
    if (h.hora_salida <= h.hora_entrada) {
      const [ya, ym, yd] = h.fecha.split("-").map(Number);
      const salida = new Date(ya, ym - 1, yd + 1);
      const mesSalida = `${salida.getFullYear()}-${String(salida.getMonth() + 1).padStart(2, "0")}`;
      if (mesSalida !== mesEntrada && grupo.meses[mesSalida]) {
        grupo.meses[mesSalida].horariosPrevios.push(horarioDTO);
      }
    }
  }

  return {
    id_sucursal,
    desde,
    hasta,
    meses: mesesRango,
    empleados: [...mapa.values()],
  };
}
}