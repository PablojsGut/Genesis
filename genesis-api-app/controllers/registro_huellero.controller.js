import RegistroHuelleroService from "../services/registro_huellero.service.js";
const service = new RegistroHuelleroService();

export const importarRegistros = async (req, res) => {
  try {
    const { json, id_sucursal, confirmar_reemplazo = false } = req.body;

    if (!json || !id_sucursal) {
      return res.status(400).json({ error: "Faltan parámetros: json y id_sucursal son obligatorios." });
    }

    const resultado = await service.importar(json, Number(id_sucursal), Boolean(confirmar_reemplazo));

    if (resultado.requiere_confirmacion) {
      return res.status(409).json(resultado);
    }
    return res.status(201).json(resultado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getRegistrosPorRango = async (req, res) => {
  try {
    const { id_sucursal, desde, hasta } = req.query;
    if (!id_sucursal || !desde || !hasta) {
      return res.status(400).json({ error: "Faltan parámetros: id_sucursal, desde, hasta." });
    }
    const data = await service.getRegistrosPorRango(Number(id_sucursal), desde, hasta);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};