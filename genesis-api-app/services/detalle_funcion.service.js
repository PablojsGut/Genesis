import DetalleFuncion from "../models/DetalleFuncion.js";
import { Op } from "sequelize";

export default class DetalleFuncionService {
  constructor() {}

  async getAll() {
    return await DetalleFuncion.findAll();
  }

  async getById(id_empleado, id_funcion) {
    const detalle = await DetalleFuncion.findOne({
      where: { id_empleado, id_funcion }
    });
    if (!detalle) throw new Error("Detalle Funcion no encontrado");
    return detalle;
  }

  async create(data) {
    return await DetalleFuncion.create(data);
  }

  async delete(id_empleado, id_funcion) {
    const detalle = await this.getById(id_empleado, id_funcion);
    return await detalle.destroy();
  }

  /**
   * 🔥 SINCRONIZA las funciones de un empleado
   */
  async syncFuncionesEmpleado(id_empleado, funcionesIds = []) {
    // 1️⃣ Obtener funciones actuales del empleado
    const actuales = await DetalleFuncion.findAll({
      where: { id_empleado }
    });

    const actualesIds = actuales.map(df => df.id_funcion);

    // 2️⃣ Determinar qué agregar
    const funcionesAAgregar = funcionesIds.filter(
      id_funcion => !actualesIds.includes(id_funcion)
    );

    // 3️⃣ Determinar qué eliminar
    const funcionesAEliminar = actualesIds.filter(
      id_funcion => !funcionesIds.includes(id_funcion)
    );

    // 4️⃣ Agregar nuevas funciones
    if (funcionesAAgregar.length > 0) {
      const nuevosRegistros = funcionesAAgregar.map(id_funcion => ({
        id_empleado,
        id_funcion,
        registro: new Date() // DateTime.Now()
      }));

      await DetalleFuncion.bulkCreate(nuevosRegistros);
    }

    // 5️⃣ Eliminar funciones quitadas
    if (funcionesAEliminar.length > 0) {
      await DetalleFuncion.destroy({
        where: {
          id_empleado,
          id_funcion: {
            [Op.in]: funcionesAEliminar
          }
        }
      });
    }

    return {
      message: "Funciones del empleado sincronizadas correctamente",
      agregadas: funcionesAAgregar,
      eliminadas: funcionesAEliminar
    };
  }
}
