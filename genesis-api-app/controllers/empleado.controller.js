// controllers/empleado.controller.js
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
    const id_cuenta = req.user.id;
    const data = await service.getDetalleEmpleadosSucursal(id_cuenta);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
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
        const { direccion, link_maps } = req.body;

        const data = await service.updateDireccion(id_empleado, { direccion, link_maps });

        res.json(data);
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

export const updateEstado = async (req, res) => {
  try {
    const { estado } = req.body;
    const { id } = req.params;

    const data = await service.updateEstado(
      Number(id),
      estado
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

export const createEmpleadoCompleto = async (req, res) => {
  try {
    const data = req.body;

    // 🔎 Validaciones mínimas obligatorias
    const obligatorios = ["nombre", "ap_paterno", "id_sucursal"];
    for (const campo of obligatorios) {
      if (!data[campo]) {
        return res.status(400).json({
          ok: false,
          msg: `El campo ${campo} es obligatorio`,
        });
      }
    }

    const nuevoEmpleado = await service.createEmpleadoCompleto(data);

    return res.status(201).json({
      ok: true,
      msg: "Empleado creado correctamente",
      empleado: nuevoEmpleado,
    });

  } catch (error) {
    console.error("❌ Error al crear empleado:", error);

    return res.status(500).json({
      ok: false,
      msg: error.message || "Error interno del servidor",
    });
  }
};

export const getCumpleaniosMes = async (req,res)=>{
  try {

    const mes = Number(req.params.mes);

    const data = await service.getCumpleaniosMes(mes);

    res.json(data);

  } catch(err){
    res.status(400).json({ error: err.message });
  }
};

export const getEmpleadoFiltroTurno = async (req, res) => {
  try {
    const id_sucursal = req.query.id_sucursal ? Number(req.query.id_sucursal) : null;
    const id_funcion  = req.query.id_funcion  ? Number(req.query.id_funcion)  : null;
    const id_local    = req.user.local; // 👈 del JWT, no del cliente

    const data = await service.getEmpleadoFiltroTurno({ id_sucursal, id_funcion, id_local });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateLocalCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_sucursal, cotizacion, arreglo_funciones, id_jornada } = req.body;

    const data = await service.updateLocalCard(id, {
      id_sucursal,
      cotizacion,
      arreglo_funciones,
      id_jornada,
    });

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};