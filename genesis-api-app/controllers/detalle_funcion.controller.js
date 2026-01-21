import DetalleFuncionService from "../services/detalle_funcion.service.js";
const service = new DetalleFuncionService();

export const getAllDetalleFunciones = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDetalleFuncionById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createDetalleFuncion = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDetalleFuncion = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteDetalleFuncion = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const syncFuncionesEmpleado = async (req, res) => {
  try {
    const { id_empleado, funciones } = req.body;

    if (!id_empleado) {
      return res.status(400).json({
        error: "id_empleado es requerido"
      });
    }

    if (!Array.isArray(funciones)) {
      return res.status(400).json({
        error: "funciones debe ser un arreglo de id_funcion"
      });
    }

    const result = await service.syncFuncionesEmpleado(
      id_empleado,
      funciones
    );

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};