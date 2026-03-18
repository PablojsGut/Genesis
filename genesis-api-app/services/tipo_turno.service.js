import TipoTurno from "../models/TipoTurno.js";

export default class TipoTurnoService {
  constructor() {}

  async getByLocal(id_local) {
    const tipos = await TipoTurno.findAll({
      attributes: ["id_tipo_turno", "tipo_turno"],
      where: { id_local },
      order: [["tipo_turno", "ASC"]]
    });

    if (!tipos || tipos.length === 0) {
      throw new Error("No hay tipos de turno para este local");
    }

    return tipos.map(t => t.get({ plain: true }));
  }
}
