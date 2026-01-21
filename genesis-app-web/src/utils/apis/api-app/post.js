// src/utils/apis/api-app/post.js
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

export const postFuncionesEmpleado = async (id_empleado, funciones) => {
  try {
    const response = await fetch(`${URL}/detalle-funcion/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify({
        id_empleado,
        funciones
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error al sincronizar funciones");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en postFuncionesEmpleado:", error);
    throw error;
  }
};
