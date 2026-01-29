import { Op } from "sequelize";
import HistorialDisponibilidad from "../models/HistorialDisponibilidad.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";

export default class HistorialDisponibilidadService {
  constructor() {}

  async getAll() {
    return await HistorialDisponibilidad.findAll();
  }

  async getById(id) {
    const historial_disponibilidad = await HistorialDisponibilidad.findByPk(id);
    if (!historial_disponibilidad) throw new Error("Historial Disponibilidad no encontrado");
    return historial_disponibilidad;
  }

  async create(data) {
    return await HistorialDisponibilidad.create({
      ...data,
      registro: new Date(), // DateTime.Now()
    });
  }

  async update(id, data) {
    const historial_disponibilidad = await this.getById(id);
    return await historial_disponibilidad.update(data);
  }

  async delete(id) {
    const historial_disponibilidad = await this.getById(id);
    return await historial_disponibilidad.destroy();
  }

  async getDisponibilidadEnFecha(id_empleado, fecha) {
    // fecha debe venir como YYYY-MM-DD
    const fechaRef = fecha;

    // 1️⃣ LICENCIA o VACACIONES activas en ESA fecha
    const rangoActivo = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad: { [Op.in]: [2, 3] },
        fecha_inicio: { [Op.lte]: fechaRef },
        fecha_termino: { [Op.gte]: fechaRef },
      },
      include: [{ model: TipoDisponibilidad }],
      order: [["registro", "DESC"]],
    });

    if (rangoActivo) {
      return {
        registro: rangoActivo.registro,
        tipo_disponibilidad: rangoActivo.TipoDisponibilidad.tipo_disponibilidad,
        fecha_inicio: rangoActivo.fecha_inicio,
        fecha_termino: rangoActivo.fecha_termino,
      };
    }

    // 2️⃣ Último estado base (DISPONIBLE / NO DISPONIBLE) hasta esa fecha
    const ultimoEstado = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad: { [Op.in]: [1, 4] },
        registro: { [Op.lte]: fechaRef },
      },
      include: [{ model: TipoDisponibilidad }],
      order: [["registro", "DESC"]],
    });

    if (ultimoEstado) {
      return {
        registro: ultimoEstado.registro,
        tipo_disponibilidad: ultimoEstado.TipoDisponibilidad.tipo_disponibilidad,
        fecha_inicio: ultimoEstado.fecha_inicio,
        fecha_termino: ultimoEstado.fecha_termino,
      };
    }

    return null;
  }

  async registrarDisponibilidad({ id_empleado, id_tipo_disponibilidad, fecha_inicio, fecha_termino }) {
    const hoy = new Date().toISOString().split("T")[0];

    // 🔎 Estado actual del empleado HOY
    const estadoActual = await this.getDisponibilidadEnFecha(id_empleado, hoy);

    // ================================
    // 1️⃣ ESTADOS BASE (1 y 4)
    // ================================
    if ([1, 4].includes(id_tipo_disponibilidad)) {
      // No deben venir fechas
      if (fecha_inicio || fecha_termino) {
        throw new Error("DISPONIBLE y NO DISPONIBLE no deben tener rango de fechas");
      }

      // Si está en LICENCIA o VACACIONES, no se puede cambiar
      if (estadoActual && ["LICENCIA", "VACACIONES"].includes(estadoActual.tipo_disponibilidad)) {
        throw new Error("No se puede cambiar el estado mientras el empleado está en LICENCIA o VACACIONES");
      }

      // Si ya está en ese mismo estado
      const tipoTexto = id_tipo_disponibilidad === 1 ? "DISPONIBLE" : "NO DISPONIBLE";
      if (estadoActual && estadoActual.tipo_disponibilidad === tipoTexto) {
        throw new Error(`El empleado ya está ${tipoTexto}`);
      }
    }

    // ================================
    // 2️⃣ ESTADOS CON RANGO (2 y 3)
    // ================================
    if ([2, 3].includes(id_tipo_disponibilidad)) {
      if (!fecha_inicio || !fecha_termino) {
        throw new Error("LICENCIA y VACACIONES requieren fecha_inicio y fecha_termino");
      }

      if (fecha_inicio > fecha_termino) {
        throw new Error("La fecha de inicio no puede ser mayor que la fecha de término");
      }

      // ❌ Buscar cruce con otros rangos
      const cruce = await HistorialDisponibilidad.findOne({
        where: {
          id_empleado,
          id_tipo_disponibilidad: { [Op.in]: [2, 3] },
          [Op.or]: [
            {
              fecha_inicio: { [Op.between]: [fecha_inicio, fecha_termino] },
            },
            {
              fecha_termino: { [Op.between]: [fecha_inicio, fecha_termino] },
            },
            {
              fecha_inicio: { [Op.lte]: fecha_inicio },
              fecha_termino: { [Op.gte]: fecha_termino },
            },
          ],
        },
      });

      if (cruce) {
        throw new Error("El rango de fechas se cruza con otra LICENCIA o VACACIONES existente");
      }
    }

    // ================================
    // 3️⃣ CREAR REGISTRO
    // ================================
    return await HistorialDisponibilidad.create({
      id_empleado,
      id_tipo_disponibilidad,
      registro: hoy,
      fecha_inicio: fecha_inicio || null,
      fecha_termino: fecha_termino || null,
    });
  }

  async eliminarRegistro({ id_empleado, id_tipo_disponibilidad, registro }) {
    const fila = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad,
        registro, // YYYY-MM-DD
      },
    });

    if (!fila) {
      throw new Error("No existe el registro de disponibilidad a eliminar");
    }

    await fila.destroy();

    return { message: "Registro eliminado correctamente" };
  }
}
