// src/utils/apis/api-app/get.js
import { URL, KEY , getAuthHeaders, handleResponse } from './helper.js';

/* ===============================
   GET LISTA SUCURSALES
================================ */
export const getSucursalesByCuenta = async () => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getSucursalesByCuenta:", error);
    return [];
  }
};


/* ===============================
   GET DETALLE EMPLEADOS
================================ */
export const getDetalleEmpleados = async (id_sucursal) => {
  try {
    const response = await fetch(`${URL}/empleado/detalle/${id_sucursal}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener empleados");

  } catch (error) {
    console.error("❌ Error en getDetalleEmpleados:", error);
    return [];
  }
};

/* ===============================
   GET FUNCIONES
================================ */
export const getFunciones = async () => {
  try {
    const response = await fetch(`${URL}/funcion/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener funciones");

  } catch (error) {
    console.error("❌ Error en getFunciones:", error);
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






export const getListaSucursales = async () => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getListaSucursales:", error);
    return [];
  }
};