// src/utils/apis/api-app/delete.js
import { URL, getAuthHeaders, handleResponse } from './helper.js';

export const deleteHistorialDisponibilidad = async (
  id_empleado,
  id_tipo_disponibilidad,
  registro
) => {
  try {
    const response = await fetch(`${URL}/historial-disponibilidad`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        id_empleado,
        id_tipo_disponibilidad,
        registro,
      }),
    });

    return await handleResponse(response, "Error al eliminar disponibilidad");

  } catch (error) {
    console.error("❌ Error en deleteHistorialDisponibilidad:", error);
    throw error;
  }
};

export const deleteHorario = async (id_empleado, id_sucursal, fecha) => {
  try {
    const response = await fetch(`${URL}/horario`, {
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