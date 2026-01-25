import EmpleadoService from "../services/empleado.service.js";
const service = new EmpleadoService();

export const getAllEmpleados = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getEmpleadoById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createEmpleado = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateEmpleado = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteEmpleado = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getDetalleEmpleadosSucursal = async (req, res) => {
  try {
    const data = await service.getDetalleEmpleadosSucursal(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const updateDatosCard = async (req, res) => {
  try {
    const id_empleado = parseInt(req.params.id, 10); // Ajusta según tu ruta
    const data = req.body;

    const empleadoActualizado = await service.updateDatosCard(id_empleado, data); // coincide con el nombre en el servicio
    res.json(empleadoActualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDireccionCard = async (req, res) => {
  try {
    const id_empleado = parseInt(req.params.id, 10);
    const dataDireccion = req.body;

    const direccionActualizada = await service.updateDireccion(
      id_empleado,
      dataDireccion
    );

    res.json(direccionActualizada);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateCotizacion = async (req, res) => {
  try {
    const { cotizacion } = req.body;
    const { id } = req.params;

    const data = await service.updateCotizacion(
      Number(id),
      cotizacion
    );

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSucursal = async (req, res) => {
  try {
    const id_empleado = Number(req.params.id);
    const { id_sucursal } = req.body;

    const empleadoActualizado = await service.updateSucursal(
      id_empleado,
      id_sucursal
    );

    res.json(empleadoActualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
