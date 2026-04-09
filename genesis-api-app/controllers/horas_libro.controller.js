// controller/horas_libro.controller.js
import HorasLibroService from "../services/horas_libro.service.js";
const service = new HorasLibroService();

export const getHorasLibroPorCuentaMes = async (req, res) => {
  try {
    const id_cuenta = req.user.id;
    const { mes_inicio, anio_inicio, mes_fin, anio_fin } = req.query;

    const data = await service.getHorasLibroPorCuentaMes(
      Number(id_cuenta),
      Number(mes_inicio),
      Number(anio_inicio),
      Number(mes_fin),
      Number(anio_fin)
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const createHorasLibro = async (req, res) => {
  try {
    const data = await service.createHorasLibro(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateHorasLibro = async (req, res) => {
  try {
    const { id_empleado, fecha, ...cambios } = req.body;
    const data = await service.updateHorasLibro({ id_empleado, fecha }, cambios);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteHorasLibro = async (req, res) => {
  try {
    const { id_empleado, fecha } = req.body;
    const data = await service.deleteHorasLibro({ id_empleado, fecha });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};