import Direccion from "../models/Direccion.js";

export default class DireccionService {
  constructor() {}

  async getAll() {
    return await Direccion.findAll();
  }

  async getById(id) {
    const direccion = await Direccion.findByPk(id);
    if (!direccion) throw new Error("Direccion no encontrado");
    return direccion;
  }

  async create(data) {
    return await Direccion.create(data);
  }

  async update(id, data) {
    const direccion = await this.getById(id);
    return await direccion.update(data);
  }

  async delete(id) {
    const direccion = await this.getById(id);
    return await direccion.destroy();
  }
}
