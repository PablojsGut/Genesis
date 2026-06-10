// src/utils/validacionesLaborales.js
//
// Reglas laborales (Chile, Ley 21.561 y Código del Trabajo) aplicadas al crear
// turnos. NINGUNA es bloqueante: todas generan un aviso que el usuario puede
// ignorar y guardar igual. Ver reglas_laborales.md.
//
// El gating por rubro lo decide el caller con `reglasLaborales`:
//   - Regla "descanso compensatorio" solo si aplica_articulo_38 === true
//   - Regla "domingos libres"        solo si requiere_domingos_libres === true
//   - El resto se evalúa siempre.

const MAX_MIN_DIA          = 10 * 60; // 10 h ordinarias diarias
const MIN_MIN_DESCANSO     = 11 * 60; // 11 h entre turnos
const MAX_DIAS_SEMANA      = 6;       // 4–6 días/semana (solo avisamos el tope superior)
const MIN_DOMINGOS_LIBRES  = 2;       // domingos libres por mes calendario

// "HH:MM[:SS]" → minutos desde medianoche
const toMin = (hora) => {
  if (!hora) return 0;
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

// Duración del turno en minutos (soporta turno nocturno que cruza medianoche)
const minTurno = (entrada, salida) => {
  let t = toMin(salida) - toMin(entrada);
  if (t < 0) t += 1440;
  return t;
};

const fmtHM = (min) => {
  const seguro = Math.max(0, Math.round(min));
  const h = Math.floor(seguro / 60);
  const m = seguro % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
};

// ¿La fecha "YYYY-MM-DD" cae domingo? (hora local, sin desfase UTC)
export const esDomingo = (fechaISO) => {
  if (!fechaISO) return false;
  const [y, m, d] = fechaISO.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 0;
};

/**
 * Evalúa todas las reglas y devuelve un arreglo de avisos.
 * Cada aviso: { id, titulo, detalle }. Si está vacío, no hay nada que advertir.
 *
 * @param {object} ctx
 * @param {string} ctx.nombre               Nombre del empleado (para los mensajes)
 * @param {string} ctx.fecha                "YYYY-MM-DD" del turno
 * @param {string} ctx.entrada              "HH:MM"
 * @param {string} ctx.salida               "HH:MM"
 * @param {boolean} ctx.esEdicion           true si se edita un turno existente
 * @param {number|string} ctx.idSucursal    sucursal del turno (para excluir el propio al editar)
 * @param {Array}  ctx.otrosHorariosDelDia  [{ id_sucursal, hora_entrada, hora_salida }] del mismo día
 * @param {Array}  ctx.turnosDiaAnterior    [{ hora_entrada, hora_salida }]
 * @param {Array}  ctx.turnosDiaSiguiente   [{ hora_entrada, hora_salida }]
 * @param {Set<string>} ctx.fechasSemanaEmpleado  fechas "YYYY-MM-DD" ya trabajadas esa semana (sin el turno actual)
 * @param {object} ctx.diaInfo              { esFeriado, isIrrenunciable, nombreFeriado }
 * @param {object} ctx.reglasLaborales      { aplica_articulo_38, requiere_domingos_libres }
 * @param {object|null} ctx.resumenMes      { total_domingos, domingos_trabajados_fechas } o null
 * @param {object|null} ctx.jornadaSemanal  { superaTope, proyectadoMin, topeMin } o null
 * @returns {Array<{id:string,titulo:string,detalle:string}>}
 */
export function evaluarAvisosLaborales(ctx) {
  const {
    nombre = "El empleado",
    fecha,
    entrada,
    salida,
    esEdicion = false,
    idSucursal,
    otrosHorariosDelDia = [],
    turnosDiaAnterior = [],
    turnosDiaSiguiente = [],
    fechasSemanaEmpleado = new Set(),
    diaInfo = {},
    reglasLaborales = {},
    resumenMes = null,
    jornadaSemanal = null,
  } = ctx;

  const avisos = [];
  const esteTurnoMin = minTurno(entrada, salida);
  const esDom = esDomingo(fecha);
  const esFeriado = !!diaInfo.esFeriado;
  const aplicaArt38 = !!reglasLaborales.aplica_articulo_38;
  const requiereDomLibres = !!reglasLaborales.requiere_domingos_libres;

  // Días trabajados en la semana, proyectando el turno actual
  const fechasSemana = new Set(fechasSemanaEmpleado);
  fechasSemana.add(fecha);
  const diasTrabajados = fechasSemana.size;

  // ── (Prioridad 2) Feriado irrenunciable ──────────────────────────────
  if (diaInfo.isIrrenunciable) {
    avisos.push({
      id: "feriado_irrenunciable",
      titulo: "Feriado irrenunciable",
      detalle: `${diaInfo.nombreFeriado || "Feriado irrenunciable"}: el comercio no debería abrir este día.`,
    });
  }

  // ── (Prioridad 3) Descanso mínimo entre turnos (11 h) ─────────────────
  let menorGap = null;
  turnosDiaAnterior.forEach((prev) => {
    let prevEnd = toMin(prev.hora_salida);
    if (toMin(prev.hora_salida) <= toMin(prev.hora_entrada)) prevEnd += 1440; // nocturno
    const inicioActual = 1440 + toMin(entrada); // el turno actual es el día siguiente al previo
    const gap = inicioActual - prevEnd;
    if (menorGap === null || gap < menorGap) menorGap = gap;
  });
  turnosDiaSiguiente.forEach((next) => {
    let finActual = toMin(salida);
    if (toMin(salida) <= toMin(entrada)) finActual += 1440; // nocturno
    const inicioSiguiente = 1440 + toMin(next.hora_entrada);
    const gap = inicioSiguiente - finActual;
    if (menorGap === null || gap < menorGap) menorGap = gap;
  });
  if (menorGap !== null && menorGap < MIN_MIN_DESCANSO) {
    avisos.push({
      id: "descanso_entre_turnos",
      titulo: "Menos de 11 h entre turnos",
      detalle: `Quedarían solo ${fmtHM(menorGap)} de descanso con el turno contiguo (mínimo recomendado 11 h).`,
    });
  }

  // ── (Prioridad 4) Máx. 10 h ordinarias diarias ───────────────────────
  const otrasMin = otrosHorariosDelDia
    .filter((o) => !(esEdicion && Number(o.id_sucursal) === Number(idSucursal)))
    .reduce((acc, o) => acc + minTurno(o.hora_entrada, o.hora_salida), 0);
  const totalDiaMin = esteTurnoMin + otrasMin;
  if (totalDiaMin > MAX_MIN_DIA) {
    avisos.push({
      id: "horas_diarias",
      titulo: "Excede 10 h diarias",
      detalle: `${nombre} acumularía ${fmtHM(totalDiaMin)} en el día (máximo 10 h ordinarias).`,
    });
  }

  // ── (Prioridad 5) Jornada semanal (aviso ya existente, unificado) ─────
  if (jornadaSemanal && jornadaSemanal.superaTope) {
    const exceso = jornadaSemanal.proyectadoMin - jornadaSemanal.topeMin;
    avisos.push({
      id: "jornada_semanal",
      titulo: "Excede la jornada semanal",
      detalle: `Acumularía ${fmtHM(jornadaSemanal.proyectadoMin)} en la semana, superando su jornada de ${fmtHM(jornadaSemanal.topeMin)} (exceso ${fmtHM(exceso)}).`,
    });
  }

  // ── (Prioridad 7) Mínimo 2 domingos libres al mes ────────────────────
  // Solo aplica si el rubro lo exige y el turno cae domingo.
  if (requiereDomLibres && esDom && resumenMes) {
    const domTrabajados = new Set(resumenMes.domingos_trabajados_fechas || []);
    domTrabajados.add(fecha); // proyección: este domingo
    const domingosLibres = (resumenMes.total_domingos ?? 0) - domTrabajados.size;
    if (domingosLibres < MIN_DOMINGOS_LIBRES) {
      avisos.push({
        id: "domingos_libres",
        titulo: "Menos de 2 domingos libres al mes",
        detalle: `${nombre} quedaría con ${Math.max(0, domingosLibres)} domingo(s) libre(s) este mes (mínimo 2).`,
      });
    }
  }

  // ── (Prioridad 8) Descanso compensatorio (solo Artículo 38) ───────────
  // Trabaja domingo o feriado y no le queda ningún día libre en la semana.
  if (aplicaArt38 && (esDom || esFeriado)) {
    const diasLibres = 7 - diasTrabajados;
    if (diasLibres <= 0) {
      avisos.push({
        id: "descanso_compensatorio",
        titulo: "Falta descanso compensatorio",
        detalle: `${nombre} trabaja ${esDom ? "domingo" : "feriado"} y no tendría día de descanso compensatorio en la semana (trabajaría los 7 días).`,
      });
    }
  }

  // ── (Prioridad 10) Distribución semanal: máximo 6 días ────────────────
  if (diasTrabajados > MAX_DIAS_SEMANA) {
    avisos.push({
      id: "distribucion_semanal",
      titulo: "Más de 6 días por semana",
      detalle: `${nombre} trabajaría ${diasTrabajados} días esta semana (máximo recomendado 6).`,
    });
  }

  return avisos;
}
