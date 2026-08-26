// src/utils/apis/api-app/put.js
import { URL, getAuthHeaders, handleResponse, apiFetch } from './helper.js';

/* ===============================
   PUT DATOS CARD
================================ */
export const putDatosCard = async (id_empleado, data) => {
  try {
    const response = await apiFetch(`${URL}/empleado/datos_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar empleado");

  } catch (error) {
    console.error("❌ Error en putDatosCard:", error);
    throw error;
  }
};

/* ===============================
   PUT DIRECCIÓN
================================ */
export const putDireccionCard = async (id_empleado, dataDireccion) => {
  try {
    const response = await apiFetch(`${URL}/empleado/direccion_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(dataDireccion),
    });

    return await handleResponse(response, "Error al actualizar dirección del empleado");

  } catch (error) {
    console.error("❌ Error en putDireccionCard:", error);
    throw error;
  }
};

/* ===============================
   PUT COTIZACIÓN
================================ */
export const putCotizacion = async (id_empleado, data) => {
  try {
    const response = await apiFetch(`${URL}/empleado/cotizacion/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar cotización de empleado");

  } catch (error) {
    console.error("❌ Error en putCotizacion:", error);
    throw error;
  }
};

/* ===============================
   PUT ESTADO EMPLEADO
================================ */
export const putEstadoEmpleado = async (id_empleado, estado) => {
  try {
    const response = await apiFetch(`${URL}/empleado/estado/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({ estado }),
    });

    return await handleResponse(response, "Error al actualizar estado de empleado");

  } catch (error) {
    console.error("❌ Error en putEstadoEmpleado:", error);
    throw error;
  }
};

/* ===============================
   PUT ACTUALIZAR SUCURSAL
================================ */
export const putActualizarSucursalEmpleado = async (id_empleado, data) => {
  try {
    const response = await apiFetch(`${URL}/empleado/sucursal/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar sucursal de empleado");

  } catch (error) {
    console.error("❌ Error en putActualizarSucursalEmpleado:", error);
    throw error;
  }
};

export const putHorario = async (data) => {
  try {
    const response = await apiFetch(`${URL}/horario`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });

    return await handleResponse(response, "Error al actualizar horario");

  } catch (error) {
    console.error("❌ Error en putHorario:", error);
    throw error;
  }
};

export const putHorasLibro = async (data) => {
  try {
    const response = await apiFetch(`${URL}/horas-libro`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al actualizar horas libro");
  } catch (error) {
    console.error("❌ Error en putHorasLibro:", error);
    throw error;
  }
};

export const putLocalCard = async (id_empleado, data) => {
  try {
    const response = await apiFetch(`${URL}/empleado/local_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al guardar datos de local");
  } catch (error) {
    console.error("❌ Error en putLocalCard:", error);
    throw error;
  }
};

export const putSucursal = async (id_sucursal, data) => {
  try {
    const response = await apiFetch(`${URL}/sucursal/${id_sucursal}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar sucursal");
  } catch (error) {
    console.error("❌ Error en putSucursal:", error);
    throw error;
  }
};

export const putMiCuenta = async (data) => {
  try {
    const response = await apiFetch(`${URL}/cuenta/me`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar cuenta");
  } catch (error) {
    console.error("❌ Error en putMiCuenta:", error);
    throw error;
  }
};

export const updateNombreHuellero = async (id, data) => {
  try {
    const response = await apiFetch(`${URL}/nombre-huellero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar nombre huellero");
  } catch (error) {
    console.error("❌ Error en updateNombreHuellero:", error);
    throw error;
  }
}

export const patchSucursalCuenta = async (id, body) => {
  try {
    const response = await apiFetch(`${URL}/cuenta/${id}/sucursal`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });
    return await handleResponse(response, "Error al actualizar sucursal");
  } catch (error) {
    console.error("❌ Error en patchSucursalCuenta:", error);
    throw error;
  }
};

export const patchReglaTurno = async (id_regla, data) => {
  try {
    const response = await apiFetch(`${URL}/regla-turno/${id_regla}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al actualizar regla de turno");
  } catch (error) {
    console.error("❌ Error en patchReglaTurno:", error);
    throw error;
  }
};