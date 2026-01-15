import Color from "../models/Color.js";

export default class ColorService {
  constructor() {}

  // Obtener todos los colores
  async getAll() {
    return await Color.findAll();
  }

  // Obtener un color por ID
  async getById(id_color) {
    const color = await Color.findByPk(id_color);
    if (!color) throw new Error("Color no encontrado");
    return color;
  }

  // Crear un color
  async create({ nombre, codigo_css }) {
    return Color.create({ nombre, codigo_css });
  }

  // Actualizar un color
  async update(id_color, { nombre, codigo_css }) {
    const color = await this.getById(id_color);
    return color.update({ nombre, codigo_css });
  }

  // Eliminar un color
  async delete(id_color) {
    const color = await this.getById(id_color);
    return color.destroy();
  }
}
