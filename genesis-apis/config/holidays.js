// config/holidays.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

let holidaysCache = null;

// Necesario para __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



// ================================
// Convertir formato API -> formato local
// ================================
function transformarEstructura(apiData) {
  return apiData.map(h => {
    let date = null;
    let type = "variable";

    if (h.date) {
      const [year, month, day] = h.date.split("-");
      date = `${day}-${month}`;
      type = "constante";
    }

    return {
      date,
      localName: h.localName,
      type
    };
  });
}



// ================================
// Guardar archivo holidays_[year].json
// ================================
async function guardarArchivo(year, data) {
  const dir = path.join(__dirname, "../assets/holidays");
  const filePath = path.join(dir, `holidays_${year}.json`);

  try {
    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(
      filePath,
      JSON.stringify(data, null, 2),
      "utf-8"
    );

    console.log(`✅ Archivo generado: ${filePath}`);
  } catch (err) {
    console.error("Error guardando archivo:", err);
  }
}



// ================================
// Cargar datos de feriados
// ================================
export async function cargarHolidays(year = new Date().getFullYear()) {

  if (holidaysCache && holidaysCache[year]) {
    return holidaysCache[year];
  }

  if (!holidaysCache) {
    holidaysCache = {};
  }

  // 1️⃣ Intentar API
  try {
    const url = `${process.env.DATE_HOLIDAYS}/${year}/CL`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const apiData = await response.json();

    const transformed = transformarEstructura(apiData);

    holidaysCache[year] = transformed;

    // ⭐ GUARDAR ARCHIVO
    await guardarArchivo(year, transformed);

    return transformed;

  } catch (error) {
    console.warn("API falló, usando archivo local:", error.message);
  }

  // 2️⃣ Fallback local base
  try {
    const filePath = path.join(__dirname, "../assets/holidays.json");
    const fileData = await fs.readFile(filePath, "utf-8");

    const data = JSON.parse(fileData);
    holidaysCache[year] = data;

    return data;

  } catch (error) {
    console.error("Error cargando archivo local:", error);
    return null;
  }
}



// ================================
// Obtener feriado por fecha
// ================================
export async function obtenerHolidayPorFecha(fechaISO) {
  const year = fechaISO.split("-")[0];
  const holidays = await cargarHolidays(year);

  if (!holidays) return null;

  const [_, month, day] = fechaISO.split("-");
  const localFormat = `${day}-${month}`;

  return holidays.find(h => h.date === localFormat) || null;
}



// ================================
export async function obtenerHolidaysDelYear(year) {
  return await cargarHolidays(year);
}



// ================================
export async function buscarHolidayPorNombre(nombre, year) {
  const holidays = await cargarHolidays(year);
  if (!holidays) return null;

  const lower = nombre.toLowerCase();

  return holidays.filter(h =>
    h.localName?.toLowerCase().includes(lower)
  );
}
