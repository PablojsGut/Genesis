import SucursalService from "../services/sucursal.service.js";
const service = new SucursalService();

export const getSucursalesByCuenta = async (req, res) => {
  try {
    const id_local = req.user.local;

    const data = await service.getSucursalesByCuenta(id_local);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};