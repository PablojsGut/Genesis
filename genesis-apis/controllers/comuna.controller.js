import ComunaService from '../services/comuna.service.js';

export const getComunaByCodigo = async (req, res) => {
  try {
    const { codigo } = req.params;

    const nombre = await ComunaService.obtenerNombrePorCodigo(codigo);

    if (!nombre) {
      return res.status(404).json({ error: 'Comuna no encontrada' });
    }

    res.json({ name: nombre });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
