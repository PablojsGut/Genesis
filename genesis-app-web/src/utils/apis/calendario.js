// src/utils/apis/calendario.js
import { getCumpleaniosMes } from "./api-app/get";
import { decryptPayload } from '../decrypt.js';

const URL = import.meta.env.VITE_APIS;
const KEY = import.meta.env.VITE_APIS_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const getCalendario = async (año, mes) => {
  try {

    // 🔹 Obtener calendario primero
    const calResponse = await fetch(`${URL}/calendario/${año}/${mes}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': KEY
      },
    });

    if (!calResponse.ok) {
      throw new Error(`Error al obtener el calendario ${mes}/${año}`);
    }

    const calendario = await parseEncryptedJson(calResponse);

    // 🔹 Identificar meses que aparecen en el grid (para cubrir días overflow)
    const mesesEnCalendario = new Set();
    calendario.semanas.forEach(semana => {
      semana.dias.forEach(dia => {
        const [, mm] = dia.fecha.split("/");
        mesesEnCalendario.add(parseInt(mm));
      });
    });

    // 🔹 Obtener cumpleaños de TODOS esos meses en paralelo
    const cumpleaniosArrays = await Promise.all(
      [...mesesEnCalendario].map(m => getCumpleaniosMes(m))
    );
    const cumpleanios = cumpleaniosArrays.flat();

    // ================================
    // 🧠 Indexar cumpleaños por fecha
    // ================================
    const mapaCumple = {};

    cumpleanios.forEach(c => {
      // c.fecha_nacimiento = "12/07"
      mapaCumple[c.fecha_nacimiento] ??= [];
      mapaCumple[c.fecha_nacimiento].push({
        id_empleado: c.id_empleado,
        nombre: c.nombre
      });
    });

    // ================================
    // 🎂 Insertar en calendario
    // ================================
    calendario.semanas.forEach(semana => {
      semana.dias.forEach(dia => {

        const [dd, mm] = dia.fecha.split("/");

        const key = `${dd}/${mm}`;

        dia.cumpleanios = mapaCumple[key] || [];

      });
    });

    return calendario;

  } catch (error) {
    console.error("Error en getCalendario:", error);
    return [];
  }
};