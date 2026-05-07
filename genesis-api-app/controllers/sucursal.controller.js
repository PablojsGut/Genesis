import SucursalService from "../services/sucursal.service.js";
const service = new SucursalService();

export const getSucursalesByCuenta = async (req, res) => {
  try {
    const id_cuenta = req.user.id;

    const data = await service.getSucursalesByCuenta(id_cuenta);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getListaSucursales = async (req, res) => {
  try {
    const id_local = req.user.local;

    const data = await service.getListaSucursales(id_local);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSucursalesByLocal = async (req, res) => {
  try {
    const id_local = req.user.local; // 👈 viene del JWT
    const data = await service.getSucursalesByLocal(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateSucursal = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, id_color, direccion } = req.body;

    const data = await service.updateSucursal(id, { nombre, id_color, direccion });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const createSucursal = async (req, res) => {
  try {
    const id_local  = req.user.local;
    const id_cuenta = req.user.id;     // 👈 admin que crea la sucursal
    const { nombre, id_color, direccion } = req.body;

    const data = await service.createSucursal({
      nombre,
      id_color,
      direccion,
      id_local,
      id_cuenta,
    });
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
export const deleteSucursal = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await service.deleteSucursal(id);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};