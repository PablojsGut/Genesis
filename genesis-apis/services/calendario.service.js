// services/calendario.service.js
import Dia from '../models/Dia.js';
import Semana from '../models/Semana.js';
import Mes from '../models/Mes.js';
import { obtenerHolidaysDelYear } from '../config/holidays.js';
import { obtenerCambiosHoraDelYear } from '../config/cambioHora.js';


// ================================
// Helpers
// ================================

function formatearFecha(fecha) {
  const d = String(fecha.getDate()).padStart(2, '0');
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const y = fecha.getFullYear();
  return `${d}/${m}/${y}`;
}

function getISOWeekNumber(date) {
  const tmp = new Date(date);
  tmp.setHours(0,0,0,0);
  tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
  const week1 = new Date(tmp.getFullYear(),0,4);
  return 1 + Math.round(((tmp - week1) / 86400000 - 3 + ((week1.getDay()+6)%7)) / 7);
}


// ================================
// Obtener calendario mensual
// ================================
export async function obtenerCalendarioMes(year, mesNumero) {

  const primerDiaMes = new Date(year, mesNumero - 1, 1);
  const ultimoDiaMes = new Date(year, mesNumero, 0);

  // Ajustar inicio (lunes)
  const inicioSemana = new Date(primerDiaMes);
  const offsetInicio = (inicioSemana.getDay() || 7) - 1;
  inicioSemana.setDate(inicioSemana.getDate() - offsetInicio);

  // Ajustar fin (domingo)
  const finSemana = new Date(ultimoDiaMes);
  const offsetFin = 7 - (finSemana.getDay() || 7);
  finSemana.setDate(finSemana.getDate() + offsetFin);


  // ===============================
  // ⭐ Cargar datos necesarios
  // ===============================
  const yearsNecesarios = new Set([
    inicioSemana.getFullYear(),
    finSemana.getFullYear()
  ]);

  let feriados    = [];
  let cambiosHora = [];

  for (const y of yearsNecesarios) {
    const f = await obtenerHolidaysDelYear(y);
    feriados = feriados.concat(f);

    // obtenerCambiosHoraDelYear es síncrono (usa Intl, no requiere API)
    cambiosHora = cambiosHora.concat(obtenerCambiosHoraDelYear(y));
  }

  // Mapa fecha → cambio_hora para lookup O(1)
  const mapaCambiosHora = {};
  for (const c of cambiosHora) {
    mapaCambiosHora[c.fecha] = {
      tipo:     c.tipo,       // "adelantar" | "atrasar"
      estacion: c.estacion,   // "verano"    | "invierno"
      offset_anterior: c.offset_anterior,
      offset_nuevo:    c.offset_nuevo
    };
  }


  // ===============================
  // Generar semanas
  // ===============================
  const semanas = [];
  let cursor = new Date(inicioSemana);

  while (cursor <= finSemana) {

    const diasSemana = [];

    for (let i=0;i<7;i++) {

      const fechaActual = new Date(cursor);
      const fechaStr    = formatearFecha(fechaActual);

      const diaModel = await Dia.crearDesdeFecha(fechaActual, feriados);

      diasSemana.push({
        numero:          fechaActual.getDate(),
        nombre:          diaModel.nombre,
        abreviacion:     diaModel.abreviacion,
        es_feriado:      diaModel.es_feriado,
        nombre_feriado:  diaModel.nombre_feriado,
        isIrrenunciable: diaModel.isIrrenunciable,
        requiresSpecialValidation: diaModel.requiresSpecialValidation,
        fecha:           fechaStr,
        pertenece_mes:   fechaActual.getMonth() === (mesNumero-1),
        cambio_hora:     mapaCambiosHora[fechaStr] ?? null
      });

      cursor.setDate(cursor.getDate()+1);
    }

    const fechaInicioSemana  = diasSemana[0].fecha;
    const fechaTerminoSemana = diasSemana[6].fecha;

    const fechaInicioReal = new Date(cursor);
    fechaInicioReal.setDate(cursor.getDate() - 7);

    semanas.push(
      new Semana(
        getISOWeekNumber(fechaInicioReal),
        diasSemana,
        fechaInicioSemana,
        fechaTerminoSemana
      )
    );
  }

  return await Mes.crear(mesNumero, semanas);
}