// src/utils/apis/api-app/get.js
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

export const getListaSucursales = async () => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      headers: { 'x-api-key': KEY },
    });
    
    if (!response.ok) throw new Error("Error al obtener sucursales");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("❌ Error en getListaSucursales:", error);
    return [];
  }
};

export const getDetalleEmpleados = async (id_sucursal) => {
  try {
    const response = await fetch(`${URL}/empleado/detalle/${id_sucursal}`, {
      headers: { 'x-api-key': KEY },
    });

    if (!response.ok) throw new Error("Error al obtener empleados");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error en getEmpleados:", error);
    return [];
  }
};

export const getFunciones = async () => {
  try {
    const response = await fetch(`${URL}/funcion/`, {
      headers: { 'x-api-key': KEY },
    });

    if (!response.ok) throw new Error("Error al obtener funciones");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error en getFunciones:", error);
    return [];
  }
};

export const getDisponibilidades = async () => {
  try {
    const response = await fetch(`${URL}/tipo-disponibilidad/`, {
      headers: { 'x-api-key': KEY },
    });

    if (!response.ok) throw new Error("Error al obtener tipo de disponibilidades");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error en getDisponibilidades:", error);
    return [];
  }
};