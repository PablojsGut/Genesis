// src/utils/apis/api-app/put.js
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

export const putDatosCard = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/datos_card/${id_empleado}`, {
      method: "PUT",                 // <-- IMPORTANTE
      headers: { 
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify(data),    // <-- IMPORTANTE
    });

    if (!response.ok) throw new Error("Error al actualizar empleado");

    return await response.json();
  } catch (error) {
    console.error("Error en putDatosCard:", error);
    throw error;
  }
};

export const putDireccionCard = async (id_empleado, dataDireccion) => {
  try {
    const response = await fetch(
      `${URL}/empleado/direccion_card/${id_empleado}`,
      {
        method: "PUT", // 👈 IMPORTANTE
        headers: {
          "Content-Type": "application/json",
          "x-api-key": KEY,
        },
        body: JSON.stringify(dataDireccion), // 👈 IMPORTANTE
      }
    );

    if (!response.ok) {
      throw new Error("Error al actualizar dirección del empleado");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en putDireccionCard:", error);
    throw error;
  }
};

export const putCotizacion = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/cotizacion/${id_empleado}`, {
      method: "PUT",                 // <-- IMPORTANTE
      headers: { 
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify(data),    // <-- IMPORTANTE
    });

    if (!response.ok) throw new Error("Error al actualizar cotización de empleado");

    return await response.json();
  } catch (error) {
    console.error("Error en putCotizacion:", error);
    throw error;
  }
};

export const putActualizarSucursalEmpleado = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/sucursal/${id_empleado}`, {
      method: "PUT",                 // <-- IMPORTANTE
      headers: { 
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify(data),    // <-- IMPORTANTE
    });

    if (!response.ok) throw new Error("Error al actualizar sucursal de empleado");

    return await response.json();
  } catch (error) {
    console.error("Error en putActualizarSucursalEmpleado:", error);
    throw error;
  }
};