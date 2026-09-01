// config/huellero.js

// ============================================================================
// UTILIDADES DE FECHA (a prueba de zona horaria)
// ============================================================================

/**
 * Valida que un string sea una fecha ISO estricta "YYYY-MM-DD" y además
 * represente un día real del calendario.
 */
export function esFechaISOValida(str) {
  if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

/**
 * Suma (o resta, con n negativo) días a una fecha "YYYY-MM-DD" y devuelve otra
 * "YYYY-MM-DD". Usa UTC puro: no depende de la zona horaria del servidor ni de
 * DST, y nunca lanza "Invalid time value" (asume fecha ya validada).
 */
export function sumarDiasISO(fechaISO, n) {
  const [y, m, d] = fechaISO.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + n);
  const yyyy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// ============================================================================
// PARSEO DE MARCAS DEL JSON DEL HUELLERO
// ============================================================================

/**
 * Convierte un string crudo de marcas del huellero ("00:46\n17:48")
 * en un array ordenado de objetos con timestamp completo y la hora original.
 */
export function parseMarcasDelDia(rawHoras, fechaISO) {
  if (!rawHoras || typeof rawHoras !== "string") return [];

  const horasStr = rawHoras
    .split("\n")
    .map((h) => h.trim())
    .filter((h) => /^\d{1,2}:\d{2}$/.test(h));

  return horasStr
    .map((horaStr) => {
      const horaCompleta = horaStr.padStart(5, "0") + ":00";
      return {
        timestamp: new Date(`${fechaISO}T${horaCompleta}`),
        horaStr: horaCompleta, // "HH:MM:SS"
      };
    })
    .sort((a, b) => a.timestamp - b.timestamp);
}

/**
 * Aplana todas las marcas de un empleado del JSON en un array global ordenado.
 * Itera por índice del array para asignar fechas consecutivas a partir de fechaInicio.
 */
export function aplanarMarcasEmpleado(asistencia, fechaInicio) {
  const todas = [];

  for (let i = 0; i < asistencia.length; i++) {
    const dia = asistencia[i];
    const fechaISO = sumarDiasISO(fechaInicio, i);

    const marcas = parseMarcasDelDia(dia.horas?.[0], fechaISO);
    marcas.forEach(({ timestamp, horaStr }, posicionEnDia) => {
      todas.push({ timestamp, horaStr, fechaISO, posicionEnDia });
    });
  }

  return todas.sort((a, b) => a.timestamp - b.timestamp);
}

// ============================================================================
// CONSTRUCCIÓN DE RANURAS DESDE LA TABLA Horario
// ============================================================================

/**
 * Convierte una lista de Horario en ranuras (ENTRADA/SALIDA) con timestamp
 * completo. Si hora_salida <= hora_entrada, la salida cae al día siguiente
 * (turno que cruza medianoche).
 */
export function construirRanuras(horarios) {
  const ranuras = [];

  for (const h of horarios) {
    const fechaBase = h.fecha; // "YYYY-MM-DD"
    const tsEntrada = new Date(`${fechaBase}T${h.hora_entrada}`);
    const tsSalida = new Date(`${fechaBase}T${h.hora_salida}`);

    if (tsSalida <= tsEntrada) {
      tsSalida.setDate(tsSalida.getDate() + 1);
    }

    const ref = {
      fecha: h.fecha,
      id_empleado: h.id_empleado,
      id_sucursal: h.id_sucursal,
    };

    ranuras.push({ timestamp: tsEntrada, tipo: "ENTRADA", id_horario: ref });
    ranuras.push({ timestamp: tsSalida, tipo: "SALIDA", id_horario: ref });
  }

  return ranuras.sort((a, b) => a.timestamp - b.timestamp);
}

// ============================================================================
// CÁLCULO DE RETRASO
// ============================================================================

/**
 * Retraso desfavorable entre una marca y la ranura esperada (en ms).
 * - ENTRADA: max(0, marca - ranura)  → llegó tarde
 * - SALIDA:  max(0, ranura - marca)  → salió antes
 */
function calcularRetrasoMs(timestampMarca, timestampRanura, tipo) {
  const diff = tipo === "ENTRADA"
    ? timestampMarca - timestampRanura
    : timestampRanura - timestampMarca;
  return Math.max(0, diff);
}

/**
 * Convierte milisegundos a "HH:MM:SS" para guardar en DataTypes.TIME.
 */
function msATime(ms) {
  const totalSeg = Math.floor(ms / 1000);
  const h = Math.floor(totalSeg / 3600);
  const m = Math.floor((totalSeg % 3600) / 60);
  const s = totalSeg % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

// ============================================================================
// ALGORITMO DE EMPAREJAMIENTO (Enfoque A: posicional cronológico)
// ============================================================================

// Anticipación máxima razonable para considerar una marca como ENTRADA.
// Por encima de esto, la marca es una salida de turno previo / huérfana → SIN_HORARIO.
// No afecta llegadas tarde (esas no tienen límite).
const MAX_ANTICIPO_ENTRADA_MS = 4 * 60 * 60 * 1000; // 4 horas

// Retraso máximo razonable para considerar una marca como la SALIDA de una
// ranura. Por encima de esto (p. ej. porque la salida real de ese turno nunca
// se marcó) la marca es de otro turno / huérfana → SIN_HORARIO, y la ranura
// queda libre para reportarse como sin marca en vez de forzar el
// emparejamiento con un turno de días de distancia.
// No afecta salidas anticipadas (esas no tienen límite, ya se computan como retraso).
const MAX_RETRASO_SALIDA_MS = 4 * 60 * 60 * 1000; // 4 horas

export function emparejarMarcasConRanuras(marcas, ranuras) {
  const asignaciones = [];
  const ranurasSinMarca = [];

  let i = 0;
  let j = 0;

  while (i < marcas.length) {
    if (j >= ranuras.length) {
      asignaciones.push({
        marca: marcas[i],
        tipo: "SIN_HORARIO",
        id_horario: null,
        retraso: "00:00:00",
      });
      i++;
      continue;
    }

    const marca = marcas[i];
    const ranura = ranuras[j];
    const distActual = Math.abs(marca.timestamp - ranura.timestamp);

    // ¿La marca está más cerca de la siguiente ranura? La actual queda sin marca.
    if (j + 1 < ranuras.length) {
      const distSiguiente = Math.abs(marca.timestamp - ranuras[j + 1].timestamp);
      if (distSiguiente < distActual) {
        ranurasSinMarca.push(ranura);
        j++;
        continue;
      }
    }

    // BLINDAJE: una ENTRADA no puede marcarse demasiado antes de su hora esperada.
    // anticipo = ranura - marca (positivo si la marca ocurrió antes del turno).
    if (ranura.tipo === "ENTRADA") {
      const anticipoMs = ranura.timestamp - marca.timestamp;
      if (anticipoMs > MAX_ANTICIPO_ENTRADA_MS) {
        // Es una salida huérfana / sin contexto. NO consumimos la ranura:
        // queda libre para la próxima marca (la entrada real).
        asignaciones.push({
          marca,
          tipo: "SIN_HORARIO",
          id_horario: null,
          retraso: "00:00:00",
        });
        i++;
        continue;
      }
    }

    // BLINDAJE: una SALIDA no puede marcarse demasiado después de su hora esperada.
    // retraso = marca - ranura (positivo si la marca ocurrió después del turno).
    // Sin esto, una salida nunca marcada dejaba la ranura pendiente hasta que
    // llegara una marca de un turno posterior (a veces días después), y esa
    // marca terminaba forzada como la salida de este turno.
    if (ranura.tipo === "SALIDA") {
      const retrasoCandidatoMs = marca.timestamp - ranura.timestamp;
      if (retrasoCandidatoMs > MAX_RETRASO_SALIDA_MS) {
        // Es una entrada de otro turno / marca huérfana. NO consumimos la
        // ranura: queda pendiente y se reportará como sin marca.
        asignaciones.push({
          marca,
          tipo: "SIN_HORARIO",
          id_horario: null,
          retraso: "00:00:00",
        });
        i++;
        continue;
      }
    }

    const retrasoMs = calcularRetrasoMs(marca.timestamp, ranura.timestamp, ranura.tipo);
    asignaciones.push({
      marca,
      tipo: ranura.tipo,
      id_horario: ranura.id_horario,
      retraso: msATime(retrasoMs),
    });

    i++;
    j++;
  }

  while (j < ranuras.length) {
    ranurasSinMarca.push(ranuras[j]);
    j++;
  }

  return { asignaciones, ranurasSinMarca };
}