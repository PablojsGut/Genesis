// services/empleado.service.js
import { sequelize } from "../config/database.js";
import { Op } from "sequelize";

import Empleado from "../models/Empleado.js";
import Direccion from "../models/Direccion.js";
import Sucursal from "../models/Sucursal.js";
import DetalleFuncion from "../models/DetalleFuncion.js";
import HistorialDisponibilidad from "../models/HistorialDisponibilidad.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";
import DireccionService from "./direccion.service.js";

const direccionService = new DireccionService();

// Determina el estado de disponibilidad de un empleado para una fecha dada
function calcularEstadoDisponibilidad(historial = [], fechaHoy) {
  if (!historial.length) return "SIN REGISTRO";

  // 1️⃣ Buscar si hay un registro con rango de fechas que cubra hoy
  const registroPeriodo = historial.find((h) => {
    if (!h.fecha_inicio || !h.fecha_termino) return false;
    return fechaHoy >= h.fecha_inicio && fechaHoy <= h.fecha_termino;
  });

  if (registroPeriodo) {
    return registroPeriodo.TipoDisponibilidad?.tipo_disponibilidad ?? "SIN REGISTRO";
  }

  // 2️⃣ Si no hay periodo activo, tomar el registro más reciente hasta hoy
  const registrosPasados = historial
    .filter((h) => h.registro <= fechaHoy)
    .sort((a, b) => (a.registro > b.registro ? -1 : 1)); // desc

  if (!registrosPasados.length) return "SIN REGISTRO";

  return registrosPasados[0].TipoDisponibilidad?.tipo_disponibilidad ?? "SIN REGISTRO";
}

export default class EmpleadoService {
  constructor() {}

  async getAll() {
    return await Empleado.findAll();
  }

  async getById(id) {
    const empleado = await Empleado.findByPk(id);
    if (!empleado) throw new Error("Empleado no encontrado");
    return empleado;
  }

  async create(data) {
    return await Empleado.create(data);
  }

  async update(id, data) {
    const empleado = await this.getById(id);
    return await empleado.update(data);
  }

  async delete(id) {
    const empleado = await this.getById(id);
    return await empleado.destroy();
  }

  async getDetalleEmpleadosSucursal(id_cuenta) {
    const hoy = new Date().toISOString().split("T")[0];

    const detalles = await DetalleCuentaSucursal.findAll({
      where: { id_cuenta },
      include: [
        {
          model: Sucursal,
          include: [
            { model: Color, attributes: ["nombre", "codigo_css"] },
            { model: Direccion, attributes: ["calle", "num", "dpto", "id_comuna"] },
          ],
        },
      ],
    });

    if (!detalles || detalles.length === 0) {
      throw new Error("No hay sucursales asociadas a esta cuenta");
    }

    const resultado = await Promise.all(
      detalles.map(async (detalle) => {
        const sucursal = detalle.Sucursal.get({ plain: true });

        const empleados = await Empleado.findAll({
          where: { id_sucursal: sucursal.id_sucursal },
          include: [
            {
              model: Direccion,
              attributes: ["id_direccion", "calle", "num", "dpto", "id_comuna"],
            },
            {
              model: DetalleFuncion,
              include: [
                {
                  model: Funcion,
                  attributes: ["id_funcion", "nombre", "id_color"],
                  include: [{ model: Color, attributes: ["codigo_css"] }],
                },
              ],
            },
            {
              model: HistorialDisponibilidad,
              attributes: ["registro", "fecha_inicio", "fecha_termino"],
              include: [
                {
                  model: TipoDisponibilidad,
                  attributes: ["id_tipo_disponibilidad", "tipo_disponibilidad"],
                },
              ],
            },
            {
              model: NombreHuellero,
              attributes: ["id_nombre_huellero", "nombre_empleado", "num"],
              include: [{ model: Sucursal, attributes: ["nombre"] }],
            },
            {
              // 👇 Traer todas las jornadas ordenadas desc para quedarnos con la última
              model: DetalleJornada,
              attributes: ["id_jornada", "registro"],
              include: [
                {
                  model: TipoJornada,
                  attributes: ["id_jornada", "jornada", "cant_horas"],
                },
              ],
              order: [["registro", "DESC"]],
              separate: true, // 👈 necesario para que el ORDER BY funcione en hasMany
            },
          ],
        });

        return {
          ...sucursal,
          empleados_count: empleados.length,
          empleados: empleados.map((emp) => {
            const plain = emp.get({ plain: true });

            // 🔹 Tomar la jornada con el registro más reciente
            const jornadaReciente = (plain.DetalleJornadas ?? [])
              .sort((a, b) => (a.registro > b.registro ? -1 : 1))[0] ?? null;

            return {
              ...plain,
              estado_disponibilidad: calcularEstadoDisponibilidad(
                plain.HistorialDisponibilidads,
                hoy
              ),
              // 🔹 Campos planos para que LocalCard los use directo
              id_jornada: jornadaReciente?.TipoJornada?.id_jornada ?? null,
              jornada_actual: jornadaReciente
                ? {
                    id_jornada: jornadaReciente.TipoJornada.id_jornada,
                    jornada:    jornadaReciente.TipoJornada.jornada,
                    cant_horas: jornadaReciente.TipoJornada.cant_horas,
                    registro:   jornadaReciente.registro,
                  }
                : null,
            };
          }),
        };
      })
    );

    return resultado;
  }

  async updateDatosCard(id_empleado, data) {
    const empleado = await this.getById(id_empleado);

    // Validación básica: nombre y ap_paterno no pueden ser null
    if (!data.nombre || !data.ap_paterno) {
      throw new Error("Nombre y Apellido Paterno son obligatorios");
    }

    // Solo permitimos estos campos
    const camposActualizables = ["nombre", "ap_paterno", "ap_materno", "apodo", "nacimiento", "fono", "mail", "rut"];
    const dataFiltrada = {};
    camposActualizables.forEach((campo) => {
      if (campo in data) dataFiltrada[campo] = data[campo];
    });

    return await empleado.update(dataFiltrada);
  }

  async updateDireccion(idEmpleado, dataDireccion) {
    const empleado = await this.getById(idEmpleado);

    if (!empleado) {
      throw new Error("Empleado no encontrado");
    }

    // 1️⃣ No se envía dirección → FK NULL
    if (
      !dataDireccion ||
      Object.values(dataDireccion).every(
        v => v === null || v === undefined || v === ""
      )
    ) {
      await empleado.update({ id_direccion: null });
      return null;
    }

    // 2️⃣ Buscar si la dirección ya existe
    let direccion = await direccionService.findByData(dataDireccion);

    // 3️⃣ Si NO existe → crearla
    if (!direccion) {
      direccion = await direccionService.create(dataDireccion);
    }

    // 4️⃣ Asignar la dirección (existente o nueva) al empleado
    await empleado.update({ id_direccion: direccion.id_direccion });

    return direccion;
  }

  async updateCotizacion(id_empleado, cotizacion) {
    const empleado = await this.getById(id_empleado);

    if (typeof cotizacion !== "boolean") {
      throw new Error("El campo cotizacion debe ser booleano");
    }

    return await empleado.update({ cotizacion });
  }

  async updateSucursal(id_empleado, id_sucursal) {
    // 1️⃣ Validaciones básicas
    if (!id_sucursal) {
      throw new Error("El id_sucursal es obligatorio");
    }

    const empleado = await this.getById(id_empleado);

    // 2️⃣ Validar que la sucursal exista
    const sucursal = await Sucursal.findByPk(id_sucursal);
    if (!sucursal) {
      throw new Error("Sucursal no encontrada");
    }

    // 3️⃣ Actualizar FK
    await empleado.update({ id_sucursal });

    // 4️⃣ Retornar empleado actualizado
    return empleado;
  }

  async createEmpleadoCompleto(data) {
    const t = await sequelize.transaction();

    try {
      const { direccion, funciones, id_jornada, ...datosEmpleado } = data;

      // ── Validaciones previas ──────────────────────────────────────────
      const sucursal = await Sucursal.findByPk(datosEmpleado.id_sucursal, { transaction: t });
      if (!sucursal) throw new Error("Sucursal no existe");

      if (!Array.isArray(funciones) || funciones.length === 0) {
        throw new Error("El empleado debe tener al menos una función asignada");
      }

      if (!id_jornada) {
        throw new Error("La jornada es obligatoria");
      }

      // ── Crear empleado ────────────────────────────────────────────────
      const empleado = await Empleado.create(datosEmpleado, { transaction: t });

      // ── Dirección opcional ────────────────────────────────────────────
      if (direccion && Object.values(direccion).some((v) => v !== null && v !== "")) {
        let direccionExistente = await direccionService.findByData(direccion, t);
        if (!direccionExistente) {
          direccionExistente = await Direccion.create(direccion, { transaction: t });
        }
        await empleado.update(
          { id_direccion: direccionExistente.id_direccion },
          { transaction: t }
        );
      }

      // ── Funciones ─────────────────────────────────────────────────────
      const funcionesUnicas = [...new Set(funciones)];
      const funcionesDB = await Funcion.findAll({
        where: { id_funcion: funcionesUnicas },
        attributes: ["id_funcion"],
        transaction: t,
      });

      const idsValidos   = funcionesDB.map((f) => f.id_funcion);
      const idsInvalidos = funcionesUnicas.filter((id) => !idsValidos.includes(id));
      if (idsInvalidos.length > 0) {
        throw new Error(`Funciones no existen: ${idsInvalidos.join(", ")}`);
      }

      await DetalleFuncion.bulkCreate(
        idsValidos.map((id_funcion) => ({
          id_empleado: empleado.id_empleado,
          id_funcion,
          registro: new Date(),
        })),
        { transaction: t }
      );

      // ── Jornada ───────────────────────────────────────────────────────
      await DetalleJornada.create(
        {
          id_empleado: empleado.id_empleado,
          id_jornada,
          registro: new Date(),
        },
        { transaction: t }
      );

      // ── Disponibilidad inicial: siempre DISPONIBLE ────────────────────
      await HistorialDisponibilidad.create(
        {
          id_empleado:            empleado.id_empleado,
          id_tipo_disponibilidad: 1, // DISPONIBLE
          registro:               new Date().toISOString().split("T")[0],
          fecha_inicio:           null,
          fecha_termino:          null,
        },
        { transaction: t }
      );

      await t.commit();
      return await this.getById(empleado.id_empleado);

    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ===============================
  // 🎂 Obtener cumpleaños por mes
  // ===============================
  async getCumpleaniosMes(mes) {

    if (!mes || mes < 1 || mes > 12) {
      throw new Error("Mes inválido");
    }

    const empleados = await Empleado.findAll({
      attributes: [
        "id_empleado",
        "nombre",
        "ap_paterno",
        "ap_materno",
        "nacimiento"
      ],
      where: {
        nacimiento: {
          [Op.ne]: null
        }
      }
    });

    const resultado = empleados
      .filter(emp => {
        const raw = emp.getDataValue("nacimiento");
        if (!raw) return false;
        return (new Date(raw).getUTCMonth() + 1) === mes;  // 👈 UTC
      })
      .map(emp => {
        const raw = emp.getDataValue("nacimiento");
        const fecha = new Date(raw);
        const dd = String(fecha.getUTCDate()).padStart(2, '0');      // 👈 UTC
        const mm = String(fecha.getUTCMonth() + 1).padStart(2, '0'); // 👈 UTC

        let nombre = `${emp.nombre} ${emp.ap_paterno}`;
        if (emp.ap_materno) nombre += ` ${emp.ap_materno.charAt(0)}.`;

        return {
          id_empleado: emp.id_empleado,
          nombre,
          fecha_nacimiento: `${dd}/${mm}`
        };
      })
      .sort((a,b)=>{
        const [da,ma] = a.fecha_nacimiento.split("/");
        const [db,mb] = b.fecha_nacimiento.split("/");
        return parseInt(da) - parseInt(db);
      });

    return resultado;
  }

  async getEmpleadoFiltroTurno({ id_sucursal, id_funcion } = {}) {

    const whereEmpleado = {};
    if (id_sucursal) whereEmpleado.id_sucursal = id_sucursal;

    const include = [];

    // ── Filtro disponibilidad: solo empleados disponibles (id_tipo_disponibilidad = 1) ──
    include.push({
      model: HistorialDisponibilidad,
      required: true,  // INNER JOIN — excluye empleados sin disponibilidad activa
      where: { id_tipo_disponibilidad: 1 },
      attributes: []
    });

    if (id_funcion) {
      include.push({
        model: DetalleFuncion,
        required: true,
        where: { id_funcion },
        attributes: []
      });
    }

    const empleados = await Empleado.findAll({
      attributes: ["id_empleado", "nombre", "ap_paterno"],
      where: whereEmpleado,
      include,
      order: [["nombre", "ASC"]]
    });

    return empleados.map(e => ({
      id_empleado: e.id_empleado,
      nombre: `${e.nombre} ${e.ap_paterno}`
    }));
  }

  // empleado.service.js — agregar método
  async updateLocalCard(id_empleado, { id_sucursal, cotizacion, arreglo_funciones, id_jornada }) {
    const empleado = await this.getById(id_empleado);

    // ── 1. Actualizar sucursal y cotización en Empleado ──────────────────
    await empleado.update({ id_sucursal, cotizacion });

    // ── 2. Sync funciones ────────────────────────────────────────────────
    if (!arreglo_funciones || arreglo_funciones.length === 0) {
      throw new Error("El empleado debe tener al menos una función asignada");
    }

    const registro = new Date();

    // Funciones actuales
    const funcionesActuales = await DetalleFuncion.findAll({
      where: { id_empleado },
    });

    const idsActuales = funcionesActuales.map((f) => f.id_funcion);
    const idsNuevas   = arreglo_funciones.map(Number);

    // Eliminar las que ya no están
    const idsEliminar = idsActuales.filter((id) => !idsNuevas.includes(id));
    if (idsEliminar.length > 0) {
      await DetalleFuncion.destroy({
        where: { id_empleado, id_funcion: idsEliminar },
      });
    }

    // Agregar las nuevas con fecha de registro
    const idsAgregar = idsNuevas.filter((id) => !idsActuales.includes(id));
    for (const id_funcion of idsAgregar) {
      await DetalleFuncion.create({ id_empleado, id_funcion, registro });
    }

    // ── 3. Jornada ───────────────────────────────────────────────────────
    if (id_jornada !== undefined && id_jornada !== null) {

      // Obtener el registro de jornada más reciente del empleado
      const jornadaActual = await DetalleJornada.findOne({
        where: { id_empleado },
        order: [["registro", "DESC"]],
      });

      if (jornadaActual) {
        const hoy      = new Date();
        const regAntes = new Date(jornadaActual.registro);

        // Diferencia en meses
        const diffMeses =
          (hoy.getFullYear() - regAntes.getFullYear()) * 12 +
          (hoy.getMonth() - regAntes.getMonth());

        if (diffMeses < 1) {
          throw new Error(
            "No se puede cambiar la jornada hasta que haya pasado al menos un mes desde el último cambio"
          );
        }
      }

      // Crear nuevo registro de jornada
      await DetalleJornada.create({ id_empleado, id_jornada, registro });
    }

    return { message: "Datos de local actualizados correctamente" };
  }
}