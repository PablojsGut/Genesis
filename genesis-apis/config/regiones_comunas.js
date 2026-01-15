// config/regiones_comunas.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

let dataCache = null;

// Necesario para usar __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function cargarDatos() {
  if (dataCache) {
    return dataCache;
  }

  // 1. Intentar cargar desde la API
  try {
    const response = await fetch(process.env.JSON_COMUNAS);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    dataCache = await response.json();
    return dataCache;

  } catch (error) {
    console.warn('No se pudo cargar desde la API, usando archivo local:', error.message);
  }

  // 2️. Fallback: cargar desde archivo local
  try {
    const filePath = path.join(__dirname, '../assets/regiones_comunas.json');
    const fileData = await fs.readFile(filePath, 'utf-8');
    dataCache = JSON.parse(fileData);
    return dataCache;

  } catch (error) {
    console.error('Error cargando archivo local de comunas:', error);
    return null;
  }
}

export async function obtenerNombreComunaPorCodigo(codigoBuscado) {
  try {
    const regiones = await cargarDatos();
    if (!regiones) return null;

    for (const region of regiones) {
      for (const provincia of region.provincias) {
        for (const comuna of provincia.comunas) {
          if (comuna.code === codigoBuscado) {
            return comuna.name;
          }
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Error buscando comuna por código:', error);
    return null;
  }
}
