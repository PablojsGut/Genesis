// controller
import TipoTurnoService from "../services/tipo_turno.service.js";
const service = new TipoTurnoService();

export const getTiposTurno = async (req, res) => {
  try {
    const id_local = req.user.local;

    const data = await service.getByLocal(id_local);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};