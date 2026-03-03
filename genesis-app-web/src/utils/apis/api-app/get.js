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
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("No hay token disponible");
    }

    const response = await fetch(`${URL}/sucursal`, {
      headers: {
        'x-api-key': KEY,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("No autenticado");
      }
      if (response.status === 403) {
        throw new Error("No autorizado");
      }
      throw new Error("Error al obtener sucursales");
    }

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

export const getDisponibilidadEmpleadoPorFecha = async (id_empleado, fecha) => {
  try {
    // fecha debe venir como "YYYY-MM-DD"
    const response = await fetch(
      `${URL}/historial-disponibilidad/disponibilidad/${id_empleado}/${fecha}`,
      {
        headers: { "x-api-key": KEY },
      }
    );

    if (!response.ok)
      throw new Error("Error al obtener disponibilidad del empleado para la fecha indicada");

    return await response.json();

  } catch (error) {
    console.error("Error en getDisponibilidadEmpleadoPorFecha:", error);
    return null; // mejor que [] porque aquí esperas un objeto, no una lista
  }
};

export const getCumpleaniosMes = async (mes) => {
  try {
    const response = await fetch(`${URL}/empleado/cumpleanios/${mes}`, {
      headers: { 'x-api-key': KEY },
    });

    if (!response.ok) throw new Error("Error al obtener cumpleaños");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error en getCumpleaniosMes:", error);
    return [];
  }
};