// src/utils/apis/api-app/post.js
import { URL, KEY , getAuthHeaders, handleResponse } from './helper.js';

/* ===============================
   POST SYNC FUNCIONES EMPLEADO
================================ */
export const postFuncionesEmpleado = async (id_empleado, funciones) => {
  try {
    const response = await fetch(`${URL}/detalle-funcion/sync`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        id_empleado,
        funciones
      })
    });

    return await handleResponse(response, "Error al sincronizar funciones");

  } catch (error) {
    console.error("❌ Error en postFuncionesEmpleado:", error);
    throw error;
  }
};

export const postHistorialDisponibilidad = async (
  id_empleado,
  id_tipo_disponibilidad,
  fecha_inicio,
  fecha_termino
) => {
  try {
    const body = {
      id_empleado,
      id_tipo_disponibilidad
    };

    if (fecha_inicio) body.fecha_inicio = fecha_inicio;
    if (fecha_termino) body.fecha_termino = fecha_termino;

    const response = await fetch(`${URL}/historial-disponibilidad/`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(body)
    });

    return await handleResponse(response, "Error al registrar disponibilidad");

  } catch (error) {
    console.error("❌ Error en postHistorialDisponibilidad:", error.message);
    throw error;
  }
};

export const postEmpleadoCompleto = async (empleadoData) => {
  try {
    const response = await fetch(`${URL}/empleado/`, {
      method: "POST",
      headers: getAuthHeaders(), // 👈 usar getAuthHeaders en lugar de hardcodear
      body: JSON.stringify(empleadoData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || error.msg || "Error al crear empleado");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en postEmpleadoCompleto:", error.message);
    throw error;
  }
};

export const postHorario = async (data) => {
  try {
    const response = await fetch(`${URL}/horario`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });

    return await handleResponse(response, "Error al crear horario");

  } catch (error) {
    console.error("❌ Error en postHorario:", error);
    throw error;
  }
};

export const postHorasLibro = async (data) => {
  try {
    const response = await fetch(`${URL}/horas-libro`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al crear horas libro");
  } catch (error) {
    console.error("❌ Error en postHorasLibro:", error);
    throw error;
  }
};

export const postSucursal = async (data) => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear sucursal");
  } catch (error) {
    console.error("❌ Error en postSucursal:", error);
    throw error;
  }
};

export const postCuentaAdmin = async (data) => {
  try {
    const response = await fetch(`${URL}/cuenta/admin`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear cuenta");
  } catch (error) {
    console.error("❌ Error en postCuentaAdmin:", error);
    throw error;
  }
};

export const createNombreHuellero = async (data) => {
  try {
    const response = await fetch(`${URL}/nombre-huellero/`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear nombre huellero");
  } catch (error) {
    console.error("❌ Error en createNombreHuellero:", error);
    throw error;
  }
};

export const postImportarRegistrosHuellero = async (json, id_sucursal, confirmar_reemplazo = false) => {
  try {
    const body = { json, id_sucursal, confirmar_reemplazo };

    const response = await fetch(`${URL}/registro-huellero/importar`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });

    // 409 = requiere confirmación: NO es error, devolvemos la info al caller
    if (response.status === 409) {
      return await response.json();
    }

    return await handleResponse(response, "Error al importar registros del huellero");
  } catch (error) {
    console.error("❌ Error en postImportarRegistrosHuellero:", error.message);
    throw error;
  }
};

export const postLoginSolicitar = async (mail) => {
  const response = await fetch(`${URL}/cuenta/login/solicitar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": KEY,
    },
    body: JSON.stringify({ mail }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "No se pudo enviar el código");
  }

  return await response.json();
};

export const postLoginVerificar = async (mail, codigo) => {
  const response = await fetch(`${URL}/cuenta/login/verificar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": KEY,
    },
    body: JSON.stringify({ mail, codigo }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "Código inválido");
  }

  const data = await response.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));

  return data;
};

export const postReglasTurno = async (id_sucursal, id_tipo_turno, reglas) => {
  try {
    const response = await fetch(`${URL}/regla-turno`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_sucursal, id_tipo_turno, reglas })
    });
    return await handleResponse(response, "Error al crear reglas de turno");
  } catch (error) {
    console.error("❌ Error en postReglasTurno:", error);
    throw error;
  }
};