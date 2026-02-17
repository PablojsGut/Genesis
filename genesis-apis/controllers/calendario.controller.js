import { obtenerCalendarioMes } from '../services/calendario.service.js';


// GET /calendario/:year/:mes
export async function getCalendarioMes(req, res) {
  try {

    const year = parseInt(req.params.year);
    const mes = parseInt(req.params.mes);

    if (!year || !mes || mes < 1 || mes > 12) {
      return res.status(400).json({
        error: "Parámetros inválidos"
      });
    }

    const calendario = await obtenerCalendarioMes(year, mes);

    res.json(calendario);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Error generando calendario"
    });
  }
}
