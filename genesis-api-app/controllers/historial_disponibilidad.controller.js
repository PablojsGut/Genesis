import HistorialDisponibilidadService from "../services/historial_disponibilidad.service.js";
const service = new HistorialDisponibilidadService();

export const getAllHistorialDisponibilidades = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHistorialDisponibilidadById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createHistorialDisponibilidad = async (req, res) => {
  try {
    const data = await service.registrarDisponibilidad(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateHistorialDisponibilidad = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteHistorialDisponibilidad = async (req, res) => {
  try {
    const { id_empleado, id_tipo_disponibilidad, registro } = req.body;

    const result = await service.eliminarRegistro({
      id_empleado,
      id_tipo_disponibilidad,
      registro,
    });

    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getDisponibilidadEmpleadoPorFecha = async (req, res) => {
  try {
    const { id, fecha } = req.params;

    if (!fecha) {
      return res.status(400).json({ message: "Debe enviar una fecha" });
    }

    const data = await service.getDisponibilidadEnFecha(id, fecha);

    if (!data) {
      return res.status(404).json({
        message: "No existe disponibilidad para esa fecha",
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};