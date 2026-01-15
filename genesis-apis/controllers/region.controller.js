import RegionService from '../services/region.service.js';

export const getRegiones = async (req, res) => {
  try {
    const data = await RegionService.obtenerRegiones();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getComunasByRegion = async (req, res) => {
  try {
    const { region } = req.params;
    const data = await RegionService.obtenerComunasPorRegion(region);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// obtener región por código de comuna
export const getRegionByCodigoComuna = async (req, res) => {
  try {
    const { codigo } = req.params;

    const data = await RegionService.obtenerRegionPorCodigoComuna(codigo);

    if (!data) {
      return res.status(404).json({ error: 'Región no encontrada para la comuna' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
