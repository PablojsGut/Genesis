import Funcion from "../models/Funcion.js";

export default class FuncionService {
  constructor() {}

  async getAll() {
    return await Funcion.findAll();
  }

  async getById(id) {
    const funcion = await Funcion.findByPk(id);
    if (!funcion) throw new Error("Funcion no encontrado");
    return funcion;
  }

  async create(data) {
    return await Funcion.create(data);
  }

  async update(id, data) {
    const funcion = await this.getById(id);
    return await funcion.update(data);
  }

  async delete(id) {
    const funcion = await this.getById(id);
    return await funcion.destroy();
  }
}
