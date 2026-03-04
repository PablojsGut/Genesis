import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";

export default class FuncionService {
  constructor() {}

  async getByLocal(id_local) {
    return await Funcion.findAll({
      where: { id_local }, // 🔥 filtro real por local
      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"]
        }
      ]
    });
  }
}
