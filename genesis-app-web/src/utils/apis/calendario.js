// src/utils/apis/calendario.js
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
    const response = await fetch(`${URL}/calendario/${año}/${mes}`, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        'x-api-key': KEY
      },
    });

    if (!response.ok) {
        throw new Error(`Error al obtener el calendario ${mes}/${año}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error en getCalendario:", error);
    return [];
  }
};