import Uniforme from "../models/Uniforme.js";

export default class UniformeService {
  constructor() {}

  async getAll() {
    return await Uniforme.findAll();
  }

  async getById(id) {
    const uniforme = await Uniforme.findByPk(id);
    if (!uniforme) throw new Error("Uniforme no encontrado");
    return uniforme;
  }

  async create(data) {
    return await Uniforme.create(data);
  }

  async update(id, data) {
    const uniforme = await this.getById(id);
    return await uniforme.update(data);
  }

  async delete(id) {
    const uniforme = await this.getById(id);
    return await uniforme.destroy();
  }
}
