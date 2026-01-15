import HorasLibro from "../models/HorasLibro.js";

export default class HorasLibroService {
  constructor() {}

  async getAll() {
    return await HorasLibro.findAll();
  }

  async getById(id) {
    const horas_libro = await HorasLibro.findByPk(id);
    if (!horas_libro) throw new Error("Horas Libro no encontrado");
    return horas_libro;
  }

  async create(data) {
    return await HorasLibro.create(data);
  }

  async update(id, data) {
    const horas_libro = await this.getById(id);
    return await horas_libro.update(data);
  }

  async delete(id) {
    const horas_libro = await this.getById(id);
    return await horas_libro.destroy();
  }
}
