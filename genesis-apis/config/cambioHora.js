// config/cambioHora.js
//
// Detecta los días de cambio de hora para America/Santiago usando Intl.DateTimeFormat.
// No requiere llamada externa: Node.js conoce las reglas de DST para cualquier año.
//
// El env CAMBIO_HORA (timeapi.io) solo devuelve el estado ACTUAL (dstActive: bool),
// no las fechas de transición, por lo que no es útil para marcar días en el calendario.

// ================================
// Cache por año
// ================================
const cambiosCache = {};

// ================================
// Obtener offset UTC (en horas)
// para America/Santiago en un día dado.
// Se consulta al mediodía UTC para evitar
// ambigüedad en la hora de transición.
// ================================
function getOffsetSantiago(year, month, day) {
  // 15:00 UTC ≈ mediodía en Santiago en cualquier época del año
  const utcNoon = new Date(Date.UTC(year, month, day, 15, 0, 0));

  try {
    const fmt = new Intl.DateTimeFormat('en', {
      timeZone: 'America/Santiago',
      timeZoneName: 'shortOffset'
    });

    const parts = fmt.formatToParts(utcNoon);
    const tzName = parts.find(p => p.type === 'timeZoneName')?.value ?? '';

    // tzName es del tipo "GMT-3" o "GMT-4"
    const match = tzName.match(/GMT([+-])(\d+)(?::(\d+))?/);
    if (!match) return null;

    const sign  = match[1] === '+' ? 1 : -1;
    const hours = parseInt(match[2], 10);
    const mins  = parseInt(match[3] ?? '0', 10);

    return sign * (hours + mins / 60);

  } catch {
    return null;
  }
}

function formatearFecha(year, month, day) {
  return `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
}

// ================================
// Obtener cambios de hora del año
// Retorna array de objetos:
// {
//   fecha:           "05/04/2025",   // DD/MM/YYYY
//   tipo:            "atrasar",      // "adelantar" | "atrasar"
//   estacion:        "invierno",     // "verano" | "invierno"  (estación a la que SE ENTRA)
//   offset_anterior: -3,
//   offset_nuevo:    -4
// }
// ================================
export function obtenerCambiosHoraDelYear(year) {

  if (cambiosCache[year]) return cambiosCache[year];

  const cambios = [];

  // Offset del 1 de enero como punto de partida
  let offsetPrev = getOffsetSantiago(year, 0, 1);

  for (let month = 0; month < 12; month++) {
    const diasDelMes = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= diasDelMes; day++) {

      // Saltar el 1 de enero (ya es offsetPrev)
      if (month === 0 && day === 1) continue;

      const offsetActual = getOffsetSantiago(year, month, day);

      if (offsetActual !== null && offsetPrev !== null && offsetActual !== offsetPrev) {

        // offsetActual > offsetPrev → el reloj se adelantó (ej: -4 → -3)
        // offsetActual < offsetPrev → el reloj se atrasó   (ej: -3 → -4)
        const tipo     = offsetActual > offsetPrev ? 'adelantar' : 'atrasar';
        const estacion = tipo === 'adelantar' ? 'verano' : 'invierno';

        cambios.push({
          fecha:           formatearFecha(year, month, day),
          tipo,
          estacion,
          offset_anterior: offsetPrev,
          offset_nuevo:    offsetActual
        });
      }

      if (offsetActual !== null) offsetPrev = offsetActual;
    }
  }

  cambiosCache[year] = cambios;
  return cambios;
}