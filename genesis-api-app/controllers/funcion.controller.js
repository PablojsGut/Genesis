import FuncionService from "../services/funcion.service.js";
const service = new FuncionService();

export const getAllFunciones = async (req, res) => {
  try {
    const id_local = req.user.local; // 🔥 viene del token

    const data = await service.getByLocal(id_local);

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};