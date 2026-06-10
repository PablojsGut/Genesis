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

// Diferencia en días entre dos fechas ISO "YYYY-MM-DD"
const diffDias = (isoA, isoB) => {
  const [ya, ma, da] = isoA.split("-").map(Number);
  const [yb, mb, db] = isoB.split("-").map(Number);
  return Math.round((new Date(yb, mb - 1, db) - new Date(ya, ma - 1, da)) / 86400000);
};

// "YYYY-MM-DD" → "DD/MM"
const fechaCorta = (iso) => {
  const p = iso.split("-");
  return `${p[2]}/${p[1]}`;
};

/**
 * Evalúa las reglas laborales sobre el horario YA GUARDADO de un empleado en la
 * semana visible. A diferencia de evaluarAvisosLaborales (que proyecta un turno
 * puntual al crear), aquí se mira la semana completa para el indicador del
 * resumen de horas. Reglas cubiertas: 1, 2, 4, 5, 6 y jornada semanal; además la
 * 3 (domingos libres) si se entrega `resumenMes`.
 *
 * @param {object} ctx
 * @param {number|string} ctx.idEmpleado
 * @param {Array}  ctx.horariosSemana        estructura completa (todas las sucursales)
 * @param {object} ctx.reglasLaborales       { aplica_articulo_38, requiere_domingos_libres }
 * @param {object|null} ctx.resumenMes        { total_domingos, domingos_trabajados_fechas } o null
 * @param {Set<string>} ctx.fechasIrrenunciables  feriados irrenunciables "YYYY-MM-DD" de la semana
 * @returns {Array<{id:string,titulo:string,detalle:string}>}
 */
export function evaluarAvisosEmpleadoSemana({
  idEmpleado,
  horariosSemana = [],
  reglasLaborales = {},
  resumenMes = null,
  fechasIrrenunciables = new Set(),
}) {
  const idEmp = Number(idEmpleado);
  const aplicaArt38 = !!reglasLaborales.aplica_articulo_38;
  const requiereDomLibres = !!reglasLaborales.requiere_domingos_libres;

  // Agrupar los turnos del empleado por día (todas las sucursales del local)
  const porDia = {}; // "YYYY-MM-DD" -> [{ entrada, salida }]
  let cantHoras = null; // tope semanal "HH:MM:SS" o null (por hora)
  horariosSemana.forEach((suc) => {
    suc.horarios?.forEach((d) => {
      d.empleados?.forEach((e) => {
        if (Number(e.id_empleado) !== idEmp) return;
        if (e.cant_horas !== undefined && e.cant_horas !== null) cantHoras = e.cant_horas;
        (porDia[d.dia] ||= []).push({ entrada: e.hora_entrada, salida: e.hora_salida });
      });
    });
  });

  const dias = Object.keys(porDia).sort();
  const avisos = [];
  if (dias.length === 0) return avisos;

  const diasTrabajados = dias.length;

  // ── (P2) Feriado irrenunciable trabajado ─────────────────────────────
  const diasIrrenun = dias.filter((d) => fechasIrrenunciables.has(d));
  if (diasIrrenun.length > 0) {
    avisos.push({
      id: "feriado_irrenunciable",
      titulo: "Trabaja feriado irrenunciable",
      detalle: `Tiene turno el ${diasIrrenun.map(fechaCorta).join(", ")} (feriado irrenunciable; el comercio no debería abrir).`,
    });
  }

  // ── (P3) Descanso mínimo entre turnos (11 h, días consecutivos) ───────
  let menorGap = null;
  let parGap = null;
  for (let i = 0; i < dias.length - 1; i++) {
    if (diffDias(dias[i], dias[i + 1]) !== 1) continue; // solo días calendario contiguos
    const finA = Math.max(
      ...porDia[dias[i]].map((t) => {
        const e = toMin(t.entrada);
        const s = toMin(t.salida);
        return s <= e ? s + 1440 : s; // turno nocturno
      })
    );
    const inicioB = Math.min(...porDia[dias[i + 1]].map((t) => toMin(t.entrada)));
    const gap = 1440 + inicioB - finA;
    if (menorGap === null || gap < menorGap) {
      menorGap = gap;
      parGap = [dias[i], dias[i + 1]];
    }
  }
  if (menorGap !== null && menorGap < 11 * 60) {
    avisos.push({
      id: "descanso_entre_turnos",
      titulo: "Menos de 11 h entre turnos",
      detalle: `Entre ${fechaCorta(parGap[0])} y ${fechaCorta(parGap[1])} solo hay ${fmtHM(menorGap)} de descanso (mínimo 11 h).`,
    });
  }

  // ── (P4) Máx. 10 h ordinarias diarias ────────────────────────────────
  const diasExceso = dias
    .map((d) => ({
      d,
      min: porDia[d].reduce((a, t) => a + minTurno(t.entrada, t.salida), 0),
    }))
    .filter((x) => x.min > 10 * 60);
  if (diasExceso.length > 0) {
    avisos.push({
      id: "horas_diarias",
      titulo: "Excede 10 h diarias",
      detalle: `${diasExceso.map((x) => `${fechaCorta(x.d)}: ${fmtHM(x.min)}`).join(" · ")} (máximo 10 h).`,
    });
  }

  // ── (P5) Jornada semanal ──────────────────────────────────────────────
  const totalSemanaMin = dias.reduce(
    (acc, d) => acc + porDia[d].reduce((a, t) => a + minTurno(t.entrada, t.salida), 0),
    0
  );
  const topeMin = cantHoras ? toMin(cantHoras) : null;
  if (topeMin != null && totalSemanaMin > topeMin) {
    avisos.push({
      id: "jornada_semanal",
      titulo: "Excede la jornada semanal",
      detalle: `Acumula ${fmtHM(totalSemanaMin)} en la semana (jornada ${fmtHM(topeMin)}, exceso ${fmtHM(totalSemanaMin - topeMin)}).`,
    });
  }

  // ── (P7) Mínimo 2 domingos libres al mes ──────────────────────────────
  if (requiereDomLibres && resumenMes) {
    const domTrab = new Set(resumenMes.domingos_trabajados_fechas || []);
    // Sumar los domingos de la semana visible (datos en vivo, por si el mes
    // cacheado aún no los refleja).
    dias.forEach((d) => { if (esDomingo(d)) domTrab.add(d); });
    const domingosLibres = (resumenMes.total_domingos ?? 0) - domTrab.size;
    if (domingosLibres < 2) {
      avisos.push({
        id: "domingos_libres",
        titulo: "Menos de 2 domingos libres al mes",
        detalle: `Tiene ${Math.max(0, domingosLibres)} domingo(s) libre(s) este mes (mínimo 2).`,
      });
    }
  }

  // ── (P8) Descanso compensatorio (solo Artículo 38) ────────────────────
  if (aplicaArt38) {
    const trabajaDomingo = dias.some((d) => esDomingo(d));
    const trabajaIrrenun = diasIrrenun.length > 0;
    if ((trabajaDomingo || trabajaIrrenun) && diasTrabajados >= 7) {
      avisos.push({
        id: "descanso_compensatorio",
        titulo: "Falta descanso compensatorio",
        detalle: `Trabaja ${trabajaDomingo ? "domingo" : "feriado"} y los 7 días de la semana (sin día de descanso compensatorio).`,
      });
    }
  }

  // ── (P10) Distribución semanal: máximo 6 días ─────────────────────────
  if (diasTrabajados > 6) {
    avisos.push({
      id: "distribucion_semanal",
      titulo: "Más de 6 días por semana",
      detalle: `Trabaja ${diasTrabajados} días esta semana (máximo recomendado 6).`,
    });
  }

  return avisos;
}
