import TipoUniforme from "../models/TipoUniforme.js";

export default class TipoUniformeService {
  constructor() {}

  async getAll() {
    return await TipoUniforme.findAll();
  }

  async getById(id) {
    const tipo_uniforme = await TipoUniforme.findByPk(id);
    if (!tipo_uniforme) throw new Error("Tipo Uniforme no encontrado");
    return tipo_uniforme;
  }

  async create(data) {
    return await TipoUniforme.create(data);
  }

  async update(id, data) {
    const tipo_uniforme = await this.getById(id);
    return await tipo_uniforme.update(data);
  }

  async delete(id) {
    const tipo_uniforme = await this.getById(id);
    return await tipo_uniforme.destroy();
  }
}
