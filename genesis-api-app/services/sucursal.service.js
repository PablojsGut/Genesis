import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Direccion from "../models/Direccion.js";

export default class SucursalService {
  constructor() {}

  async getAll() {
    return await Sucursal.findAll({
      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"],
        },
        {
          model: Direccion,
          attributes: ["calle", "num", "dpto", "id_comuna"],
        },
      ],
    });
  }

  async getById(id) {
    const sucursal = await Sucursal.findByPk(id);
    if (!sucursal) throw new Error("Sucursal no encontrado");
    return sucursal;
  }

  async create(data) {
    return await Sucursal.create(data);
  }

  async update(id, data) {
    const sucursal = await this.getById(id);
    return await sucursal.update(data);
  }

  async delete(id) {
    const sucursal = await this.getById(id);
    return await sucursal.destroy();
  }


}
