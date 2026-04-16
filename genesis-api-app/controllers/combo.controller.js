// controllers/combo.controller.js
import CombosService from "../services/combo.service.js";

const service = new CombosService();

export const getEmpleadosCombo = async (req, res) => {
  try {
    const id_local = req.user.local; // 👈 viene del JWT, no de params
    const data = await service.getEmpleadosCombo(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getComboPantallaEmpleados = async (req, res) => {
  try {
    const id_local = req.user.local;
    const data = await service.getComboPantallaEmpleados(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};