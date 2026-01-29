// src/utils/apis/api-app/delete.js
import { decryptPayload } from '../../decrypt.js';

const URL = import.meta.env.VITE_API_APP;
const KEY = import.meta.env.VITE_API_APP_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const deleteHistorialDisponibilidad = async (
  id_empleado,
  id_tipo_disponibilidad,
  registro
) => {
  try {
    const response = await fetch(`${URL}/historial-disponibilidad`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": KEY,
      },
      body: JSON.stringify({
        id_empleado,
        id_tipo_disponibilidad,
        registro,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error al eliminar disponibilidad");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en deleteHistorialDisponibilidad:", error);
    throw error;
  }
};