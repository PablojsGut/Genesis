// controller/horas_libro.controller.js
import HorasLibroService from "../services/horas_libro.service.js";
const service = new HorasLibroService();

export const getHorasLibroPorCuentaMes = async (req, res) => {
  try {
    const id_cuenta = req.user.id;           // del token
    const { mes, anio } = req.query;

    const data = await service.getHorasLibroPorCuentaMes(
      Number(id_cuenta),
      Number(mes),
      Number(anio)
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};