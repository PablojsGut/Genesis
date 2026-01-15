import NombreHuellero from "../models/NombreHuellero.js";

export default class NombreHuelleroService {
  constructor() {}

  async getAll() {
    return await NombreHuellero.findAll();
  }

  async getById(id) {
    const nombre_huellero = await NombreHuellero.findByPk(id);
    if (!nombre_huellero) throw new Error("Nombre Huellero no encontrado");
    return nombre_huellero;
  }

  async create(data) {
    return await NombreHuellero.create(data);
  }

  async update(id, data) {
    const nombre_huellero = await this.getById(id);
    return await nombre_huellero.update(data);
  }

  async delete(id) {
    const nombre_huellero = await this.getById(id);
    return await nombre_huellero.destroy();
  }
}
