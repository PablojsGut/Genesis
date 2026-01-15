import Horario from "../models/Horario.js";

export default class HorarioService {
  constructor() {}

  async getAll() {
    return await Horario.findAll();
  }

  async getById(id) {
    const horario = await Horario.findByPk(id);
    if (!horario) throw new Error("Horario no encontrado");
    return horario;
  }

  async create(data) {
    return await Horario.create(data);
  }

  async update(id, data) {
    const horario = await this.getById(id);
    return await horario.update(data);
  }

  async delete(id) {
    const horario = await this.getById(id);
    return await horario.destroy();
  }
}
