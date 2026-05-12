// config/huellero.js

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
  const inicio = new Date(`${fechaInicio}T00:00:00`);
  const todas = [];

  for (let i = 0; i < asistencia.length; i++) {
    const dia = asistencia[i];
    const fechaDia = new Date(inicio);
    fechaDia.setDate(inicio.getDate() + i);
    const fechaISO = fechaDia.toISOString().slice(0, 10);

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

/**
 * Empareja marcas con ranuras de Horario usando enfoque posicional cronológico.
 *
 * Recorre ambas listas en paralelo. Para cada marca, decide si pertenece a la
 * ranura actual o a la siguiente por cercanía temporal. Si está más cerca de
 * la siguiente, la ranura actual queda "sin marca" y avanza sin consumir la marca.
 * Las marcas sobrantes son SIN_HORARIO.
 */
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

    if (j + 1 < ranuras.length) {
      const distSiguiente = Math.abs(marca.timestamp - ranuras[j + 1].timestamp);
      if (distSiguiente < distActual) {
        ranurasSinMarca.push(ranura);
        j++;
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