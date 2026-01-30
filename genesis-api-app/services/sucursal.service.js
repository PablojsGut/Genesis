import { fn, col } from "sequelize";

import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Direccion from "../models/Direccion.js";
import Empleado from "../models/Empleado.js";

export default class SucursalService {
  constructor() {}

  async getAll() {
    return await Sucursal.findAll({
      attributes: {
        include: [
          [fn("COUNT", col("Empleados.id_empleado")), "empleados_count"]
        ]
      },
      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"],
        },
        {
          model: Direccion,
          attributes: ["calle", "num", "dpto", "id_comuna"],
        },
        {
          model: Empleado,
          attributes: [], // 🔹 no traer empleados, solo contar
        }
      ],
      group: [
        "Sucursal.id_sucursal",
        "Color.id_color",
        "Direccion.id_direccion"
      ]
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
