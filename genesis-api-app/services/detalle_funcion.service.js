import DetalleFuncion from "../models/DetalleFuncion.js";

export default class DetalleFuncionService {
  constructor() {}

  async getAll() {
    return await DetalleFuncion.findAll();
  }

  async getById(id) {
    const detalle_funcion = await DetalleFuncion.findByPk(id);
    if (!detalle_funcion) throw new Error("Detalle Funcion no encontrado");
    return detalle_funcion;
  }

  async create(data) {
    return await DetalleFuncion.create(data);
  }

  async update(id, data) {
    const detalle_funcion = await this.getById(id);
    return await detalle_funcion.update(data);
  }

  async delete(id) {
    const detalle_funcion = await this.getById(id);
    return await detalle_funcion.destroy();
  }
}
