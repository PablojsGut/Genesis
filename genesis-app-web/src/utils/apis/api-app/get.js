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
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener tipo de disponibilidades");

  } catch (error) {
    console.error("❌ Error en getDisponibilidades:", error);
    return [];
  }
};

export const getDisponibilidadEmpleadoPorFecha = async (id_empleado, fecha) => {
  try {
    const response = await fetch(
      `${URL}/historial-disponibilidad/disponibilidad/${id_empleado}/${fecha}`,
      {
        headers: getAuthHeaders()
      }
    );

    return await handleResponse(response, "Error al obtener disponibilidad del empleado para la fecha indicada");

  } catch (error) {
    console.error("❌ Error en getDisponibilidadEmpleadoPorFecha:", error);
    return null;
  }
};

export const getCumpleaniosMes = async (mes) => {
  try {
    const response = await fetch(`${URL}/empleado/cumpleanios/${mes}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener cumpleaños");

  } catch (error) {
    console.error("❌ Error en getCumpleaniosMes:", error);
    return [];
  }
};

export const getListaSucursales = async () => {
  try {
    const response = await fetch(`${URL}/sucursal/lista/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getListaSucursales:", error);
    return [];
  }
};