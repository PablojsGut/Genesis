// config/holidays.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

let holidaysCache = {};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================================
// Transformar API -> formato local
// ================================
function transformarEstructura(apiData) {
  return apiData.map(h => ({
    date: h.date,
    localName: h.localName,
    type: "constante",
    isIrrenunciable: h.isIrrenunciable ?? false,
    requiresSpecialValidation: h.requiresSpecialValidation ?? false
  }));
}

// ================================
// Normalizar fecha DD-MM → YYYY-MM-DD
// ================================
function normalizarFecha(date, year) {
  if (!date) return null;
  const [dd, mm] = date.split("-");
  return `${year}-${mm}-${dd}`;
}

// ================================
// Cargar archivo base
// ================================
async function cargarArchivoBase(year) {
  try {
    const filePath = path.join(__dirname, "../assets/holidays.json");
    const data = await fs.readFile(filePath, "utf-8");
    const raw = JSON.parse(data);

    return raw.map(h => ({
      ...h,
      date: normalizarFecha(h.date, year)
    }));
  } catch {
    return null;
  }
}

// ================================
// Enriquecer feriados con campos del base
// ================================
async function enriquecerConBase(feriados, year) {
  const base = await cargarArchivoBase(year);
  if (!base) return feriados;

  return feriados.map(h => {
    const match = base.find(b => b.localName === h.localName);
    if (match) {
      return {
        ...h,
        isIrrenunciable: match.isIrrenunciable ?? false,
        requiresSpecialValidation: match.requiresSpecialValidation ?? false
      };
    }
    return h;
  });
}

// ================================
// Obtener holidays del year
// ================================
export async function obtenerHolidaysDelYear(year) {

  if (holidaysCache[year]) {
    return holidaysCache[year];
  }

  // 1️⃣ Intentar API
  try {
    const url = `${process.env.DATE_HOLIDAYS}/${year}/CL`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("API error");

    const apiData = await response.json();
    let transformed = transformarEstructura(apiData);
    transformed = await enriquecerConBase(transformed, year);

    holidaysCache[year] = transformed;
    return transformed;

  } catch (err) {
    console.warn("⚠ API falló, usando archivo holidays.json base...");
  }

  // 2️⃣ Archivo base (fallback)
  const base = await cargarArchivoBase(year);
  holidaysCache[year] = base || [];

  return base || [];
}

