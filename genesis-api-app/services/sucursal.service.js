import { fn, col } from "sequelize";

import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Direccion from "../models/Direccion.js";
import Empleado from "../models/Empleado.js";
import Cuenta from "../models/Cuenta.js";

export default class SucursalService {
  constructor() {}

  async getSucursalesByCuenta(id_cuenta) {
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
          attributes: [],
        },
        {
          model: Cuenta,
          attributes: [],
          where: { id_cuenta }, // 🔥 FILTRO REAL
          through: { attributes: [] } // no traer tabla intermedia
        }
      ],

      group: [
        "Sucursal.id_sucursal",
        "Color.id_color",
        "Direccion.id_direccion"
      ]
    });
  }

  async getListaSucursales(id_local) {
    if (!id_local) {
      throw new Error("id_local es requerido");
    }

    const sucursales = await Sucursal.findAll({
      attributes: ["id_sucursal", "nombre"],
      where: { id_local },
      include: [
        {
          model: Color,
          attributes: ["codigo_css"]
        }
      ],
      order: [["nombre", "ASC"]]
    });

    if (!sucursales || sucursales.length === 0) {
      throw new Error("No hay sucursales para este local");
    }

    return sucursales.map(s => {
      const plain = s.get({ plain: true });
      return {
        id_sucursal: plain.id_sucursal,
        nombre: plain.nombre,
        codigo_css: plain.Color?.codigo_css ?? null
      };
    });
  }
}
