// src/utils/apis/api-app/delete.js
import { URL, getAuthHeaders, handleResponse, apiFetch } from './helper.js';

export const deleteHorario = async (id_empleado, id_sucursal, fecha) => {
  try {
    const response = await apiFetch(`${URL}/horario`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_empleado, id_sucursal, fecha })
    });

    return await handleResponse(response, "Error al eliminar horario");

  } catch (error) {
    console.error("❌ Error en deleteHorario:", error);
    throw error;
  }
};

export const deleteHorasLibro = async (id_empleado, fecha) => {
  try {
    const response = await apiFetch(`${URL}/horas-libro`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_empleado, fecha })
    });
    return await handleResponse(response, "Error al eliminar horas libro");
  } catch (error) {
    console.error("❌ Error en deleteHorasLibro:", error);
    throw error;
  }
};

export const deleteNombreHuellero = async (id) => {
  try {
    const response = await apiFetch(`${URL}/nombre-huellero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar nombre huellero");
  } catch (error) {
    console.error("❌ Error en deleteNombreHuellero:", error);
    throw error;
  }
};

export const deleteSucursal = async (id) => {
  try {
    const response = await apiFetch(`${URL}/sucursal/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar sucursal");
  } catch (error) {
    console.error("❌ Error en deleteSucursal:", error);
    throw error;
  }
};

export const deleteCuenta = async (id) => {
  try {
    const response = await apiFetch(`${URL}/cuenta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar cuenta");
  } catch (error) {
    console.error("❌ Error en deleteCuenta:", error);
    throw error;
  }
};

export const deleteReglaTurno = async (id_regla) => {
  try {
    const response = await apiFetch(`${URL}/regla-turno/${id_regla}`, {
      method: "DELETE",
      headers: getAuthHeaders()
    });
    if (response.status === 204) return null;
    return await handleResponse(response, "Error al eliminar regla de turno");
  } catch (error) {
    console.error("❌ Error en deleteReglaTurno:", error);
    throw error;
  }
};