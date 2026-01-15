import RegistroHuellero from "../models/RegistroHuellero.js";

export default class RegistroHuelleroService {
  constructor() {}

  async getAll() {
    return await RegistroHuellero.findAll();
  }

  async getById(id) {
    const registro_huellero = await RegistroHuellero.findByPk(id);
    if (!registro_huellero) throw new Error("Registro Huellero no encontrado");
    return registro_huellero;
  }

  async create(data) {
    return await RegistroHuellero.create(data);
  }

  async update(id, data) {
    const registro_huellero = await this.getById(id);
    return await registro_huellero.update(data);
  }

  async delete(id) {
    const registro_huellero = await this.getById(id);
    return await registro_huellero.destroy();
  }
}
