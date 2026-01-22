import HistorialDisponibilidad from "../models/HistorialDisponibilidad.js";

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
}
