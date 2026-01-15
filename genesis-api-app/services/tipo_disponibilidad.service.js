import TipoDisponibilidad from "../models/TipoDisponibilidad.js";

export default class TipoDisponibilidadService {
  constructor() {}

  async getAll() {
    return await TipoDisponibilidad.findAll();
  }

  async getById(id) {
    const tipo_disponibilidad = await TipoDisponibilidad.findByPk(id);
    if (!tipo_disponibilidad) throw new Error("Tipo Disponibilidad no encontrado");
    return tipo_disponibilidad;
  }

  async create(data) {
    return await TipoDisponibilidad.create(data);
  }

  async update(id, data) {
    const tipo_disponibilidad = await this.getById(id);
    return await tipo_disponibilidad.update(data);
  }

  async delete(id) {
    const tipo_disponibilidad = await this.getById(id);
    return await tipo_disponibilidad.destroy();
  }
}
