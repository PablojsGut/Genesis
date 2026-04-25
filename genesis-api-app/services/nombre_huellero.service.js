import { Op } from "sequelize";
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
    const existente = await NombreHuellero.findOne({
      where: {
        id_empleado: data.id_empleado,
        id_sucursal: data.id_sucursal,
      },
    });
    if (existente) {
      throw new Error("Ya existe un huellero para este empleado en esa sucursal");
    }

    return await NombreHuellero.create(data);
  }

  async update(id, data) {
    const nombre_huellero = await this.getById(id);

    // Si cambia la sucursal, verificar que no genere duplicado
    if (
      data.id_sucursal &&
      Number(data.id_sucursal) !== nombre_huellero.id_sucursal
    ) {
      const duplicado = await NombreHuellero.findOne({
        where: {
          id_empleado: nombre_huellero.id_empleado,
          id_sucursal: data.id_sucursal,
          id_nombre_huellero: { [Op.ne]: Number(id) },
        },
      });
      if (duplicado) {
        throw new Error("Ya existe un huellero de este empleado en la nueva sucursal");
      }
    }

    return await nombre_huellero.update(data);
  }

  async delete(id) {
    const nombre_huellero = await this.getById(id);
    return await nombre_huellero.destroy();
  }
}