// src/utils/apis/api-app/post.js
import { URL, getAuthHeaders, handleResponse, parseEncryptedJson, apiFetch } from './helper.js';

/* ===============================
   POST SYNC FUNCIONES EMPLEADO
================================ */
export const postFuncionesEmpleado = async (id_empleado, funciones) => {
  try {
    const response = await apiFetch(`${URL}/detalle-funcion/sync`, {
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

export const postEmpleadoCompleto = async (empleadoData) => {
  try {
    const response = await apiFetch(`${URL}/empleado/`, {
      method: "POST",
      headers: getAuthHeaders(), // 👈 usar getAuthHeaders en lugar de hardcodear
      body: JSON.stringify(empleadoData),
    });

    if (!response.ok) {
      const error = await parseEncryptedJson(response).catch(() => ({}));
      throw new Error(error.error || error.msg || "Error al crear empleado");
    }

    return await parseEncryptedJson(response);
  } catch (error) {
    console.error("Error en postEmpleadoCompleto:", error.message);
    throw error;
  }
};

export const postHorario = async (data) => {
  try {
    const response = await apiFetch(`${URL}/horario`, {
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
    const response = await apiFetch(`${URL}/horas-libro`, {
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
    const response = await apiFetch(`${URL}/sucursal`, {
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
    const response = await apiFetch(`${URL}/cuenta/admin`, {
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
    const response = await apiFetch(`${URL}/nombre-huellero/`, {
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

    const response = await apiFetch(`${URL}/registro-huellero/importar`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });

    // 409 = requiere confirmación: NO es error, devolvemos la info al caller
    if (response.status === 409) {
      return await parseEncryptedJson(response);
    }

    return await handleResponse(response, "Error al importar registros del huellero");
  } catch (error) {
    console.error("❌ Error en postImportarRegistrosHuellero:", error.message);
    throw error;
  }
};

export const postLoginSolicitar = async (mail) => {
  // skipAuthRedirect: en login un 401 significa "credenciales inválidas",
  // no una sesión expirada → no debe disparar el auto-logout global.
  const response = await apiFetch(`${URL}/cuenta/login/solicitar`, {
    method: "POST",
    skipAuthRedirect: true,
    body: JSON.stringify({ mail }),
  });

  if (!response.ok) {
    // parseEncryptedJson auto-detecta: descifra si el backend cifra, o usa el JSON tal cual.
    const body = await parseEncryptedJson(response).catch(() => ({}));
    throw new Error(body.error || "No se pudo enviar el código");
  }

  return await parseEncryptedJson(response);
};

export const postLoginVerificar = async (mail, codigo) => {
  const response = await apiFetch(`${URL}/cuenta/login/verificar`, {
    method: "POST",
    skipAuthRedirect: true,
    body: JSON.stringify({ mail, codigo }),
  });

  if (!response.ok) {
    const body = await parseEncryptedJson(response).catch(() => ({}));
    throw new Error(body.error || "Código inválido");
  }

  // El JWT ya NO llega al JS: el backend lo emite en una cookie httpOnly con la
  // respuesta. El body solo trae datos de sesión no sensibles (usuario, rol,
  // local) que el AuthContext guarda en memoria — nada se persiste en localStorage.
  return await parseEncryptedJson(response);
};

// Cierra sesión en el backend: limpia la cookie httpOnly (Set-Cookie; Max-Age=0).
// skipAuthRedirect para no reentrar en el manejador global de 401.
export const postLogout = async () => {
  try {
    await apiFetch(`${URL}/cuenta/logout`, {
      method: "POST",
      skipAuthRedirect: true,
    });
  } catch (error) {
    // Aunque falle la llamada, el cliente igual limpia su estado de sesión.
    console.error("❌ Error en postLogout:", error);
  }
};

export const postReglaTurno = async (id_sucursal, id_tipo_turno, regla) => {
  try {
    const response = await apiFetch(`${URL}/regla-turno`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_sucursal, id_tipo_turno, ...regla })
    });
    return await handleResponse(response, "Error al crear regla de turno");
  } catch (error) {
    console.error("❌ Error en postReglaTurno:", error);
    throw error;
  }
};