import EntregaUniforme from "../models/EntregaUniforme.js";

export default class EntregaUniformeService {
  constructor() {}

  async getAll() {
    return await EntregaUniforme.findAll();
  }

  async getById(id) {
    const entrega_uniforme = await EntregaUniforme.findByPk(id);
    if (!entrega_uniforme) throw new Error("Entrega Uniforme no encontrado");
    return entrega_uniforme;
  }

  async create(data) {
    return await EntregaUniforme.create(data);
  }

  async update(id, data) {
    const entrega_uniforme = await this.getById(id);
    return await entrega_uniforme.update(data);
  }

  async delete(id) {
    const entrega_uniforme = await this.getById(id);
    return await entrega_uniforme.destroy();
  }
}
