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
    date: h.date,   // ISO COMPLETO
    localName: h.localName,
    type: "constante"
  }));
}


// ================================
// Cargar desde archivo por año
// ================================
async function cargarArchivoPorYear(year) {
  try {
    const filePath = path.join(
      __dirname,
      `../assets/holidays/holidays_${year}.json`
    );

    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// ================================
// Cargar archivo base
// ================================
async function cargarArchivoBase() {
  try {
    const filePath = path.join(
      __dirname,
      "../assets/holidays.json"
    );

    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// ================================
// Obtener holidays SIN guardar archivo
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
    const transformed = transformarEstructura(apiData);

    holidaysCache[year] = transformed;
    return transformed;

  } catch (err) {
    console.warn("⚠ API falló, intentando archivo local...");
  }

  // 2️⃣ Archivo por año
  const fileYear = await cargarArchivoPorYear(year);
  if (fileYear) {
    holidaysCache[year] = fileYear;
    return fileYear;
  }

  // 3️⃣ Archivo base
  const base = await cargarArchivoBase();
  holidaysCache[year] = base || [];

  return base || [];
}

// ================================
// FUNCIÓN PARA GENERAR ARCHIVO (MANUAL)
// ================================
export async function generarArchivoHolidays(year) {

  const dir = path.join(__dirname, "../assets/holidays");
  const filePath = path.join(dir, `holidays_${year}.json`);

  // ✅ NO GENERAR SI YA EXISTE
  try {
    await fs.access(filePath);
    console.log("✔ Holidays ya existen");
    return;
  } catch {}

  try {
    const url = `${process.env.DATE_HOLIDAYS}/${year}/CL`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("API error");

    const apiData = await response.json();
    const transformed = transformarEstructura(apiData);

    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(
      filePath,
      JSON.stringify(transformed, null, 2),
      "utf-8"
    );

    console.log(`✅ Archivo generado: ${filePath}`);

  } catch (err) {
    console.error("❌ No se pudo generar archivo:", err.message);
  }
}

