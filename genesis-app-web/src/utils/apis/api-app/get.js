// src/utils/apis/api-app/get.js
import { URL, KEY , getAuthHeaders, handleResponse, apiFetch } from './helper.js';

/* ===============================
   GET LISTA SUCURSALES
================================ */
export const getSucursalesByCuenta = async () => {
  try {
    const response = await apiFetch(`${URL}/sucursal`, {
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
export const getDetalleEmpleados = async () => {
  try {
    const response = await apiFetch(`${URL}/empleado/detalle`, {
      headers: getAuthHeaders(),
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
    const response = await apiFetch(`${URL}/funcion/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener funciones");

  } catch (error) {
    console.error("❌ Error en getFunciones:", error);
    return [];
  }
};

export const getCumpleaniosMes = async (mes) => {
  try {
    const response = await apiFetch(`${URL}/empleado/cumpleanios/${mes}`, {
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
    const response = await apiFetch(`${URL}/sucursal/lista/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getListaSucursales:", error);
    return [];
  }
};

export const getTipoTurno = async () => {
  try {
    const response = await apiFetch(`${URL}/tipo-turno/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener tipos turno");

  } catch (error) {
    console.error("❌ Error en getTipoTurno:", error);
    return [];
  }
};

export const getEmpleadoFiltroTurno = async ({ id_sucursal, id_funcion } = {}) => {
  try {
    const params = new URLSearchParams();
    if (id_sucursal) params.append("id_sucursal", id_sucursal);
    if (id_funcion)  params.append("id_funcion",  id_funcion);

    const query = params.toString() ? `?${params.toString()}` : "";

    const response = await apiFetch(`${URL}/empleado/filtro-turno${query}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener empleados para el turno");

  } catch (error) {
    console.error("❌ Error en getEmpleadoFiltroTurno:", error);
    return [];
  }
};

export const getHorariosPorFiltro = async (id_sucursal, fecha) => {
  try {
    const params = new URLSearchParams({ id_sucursal, fecha });

    const response = await apiFetch(`${URL}/horario?${params.toString()}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener horarios");

  } catch (error) {
    console.error("❌ Error en getHorariosPorFiltro:", error);
    return [];
  }
};

export const getHorariosSemana = async (fecha_inicio, fecha_fin) => {
  try {
    const params = new URLSearchParams({ fecha_inicio, fecha_fin });
    const response = await apiFetch(`${URL}/horario/semana?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horarios de la semana");
  } catch (error) {
    console.error("❌ Error en getHorariosSemana:", error);
    return [];
  }
};

export const getHorariosEmpleadoFecha = async (id_empleado, fecha) => {
  try {
    const params = new URLSearchParams({ id_empleado, fecha });
    const response = await apiFetch(`${URL}/horario/empleado-fecha?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horarios del empleado");
  } catch (error) {
    console.error("❌ Error en getHorariosEmpleadoFecha:", error);
    return [];
  }
};

export const getHorasLibro = async (mes_inicio, anio_inicio, mes_fin, anio_fin) => {
  try {
    const params = new URLSearchParams({ mes_inicio, anio_inicio, mes_fin, anio_fin });
    const response = await apiFetch(`${URL}/horas-libro?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horas libro");
  } catch (error) {
    console.error("❌ Error en getHorasLibro:", error);
    return [];
  }
};

export const getCombosEmpleados = async () => {
  try {
    const response = await apiFetch(`${URL}/combo/pantalla-empleados`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener combos para la pantalla de empleados");

  } catch (error) {
    console.error("❌ Error en getCombosEmpleados:", error);
    return [];
  }
};

export const getSucursalesByLocal = async () => {
  try {
    const response = await apiFetch(`${URL}/sucursal/por-local`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener sucursales del local");
  } catch (error) {
    console.error("❌ Error en getSucursalesByLocal:", error);
    return null;
  }
};

export const getCuentasByLocal = async () => {
  try {
    const response = await apiFetch(`${URL}/cuenta`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener cuentas");
  } catch (error) {
    console.error("❌ Error en getCuentasByLocal:", error);
    return null;
  }
};

export const getMiCuenta = async () => {
  try {
    const response = await apiFetch(`${URL}/cuenta/me`, { headers: getAuthHeaders() });
    return await handleResponse(response, "Error al obtener cuenta");
  } catch (error) {
    console.error("❌ Error en getMiCuenta:", error);
    throw error;
  }
};

// Bootstrap de sesión para el AuthContext: usa /cuenta/me pero trata el 401 como
// "no hay sesión" (caso NORMAL al cargar sin login) devolviendo null en silencio,
// sin ensuciar la consola. Otros errores (500, red) sí se propagan.
//
// Timeout largo + 1 reintento: en prod el backend (Passenger/cPanel) puede tardar
// varios segundos en "despertar" si estuvo inactivo, y esta es la única llamada
// que decide si el usuario sigue logueado al recargar la página. Un 401 real NO
// se reintenta (es una respuesta definitiva); solo se reintenta cuando no se pudo
// determinar el estado de la sesión (timeout, red caída, 5xx).
export const getSession = async () => {
  for (let intento = 0; intento < 2; intento++) {
    try {
      // skipAuthRedirect: el 401 del bootstrap no debe disparar el auto-logout global.
      const response = await apiFetch(`${URL}/cuenta/me`, {
        headers: getAuthHeaders(),
        skipAuthRedirect: true,
        timeout: 30000,
      });
      if (response.status === 401) return null; // no logueado → silencioso, no reintentar
      return await handleResponse(response, "Error al obtener sesión");
    } catch (err) {
      if (intento === 1) throw err; // segundo intento también falló → se propaga
    }
  }
};

export const getCobrosPendientes = async () => {
  try {
    const response = await apiFetch(`${URL}/cobro/pendientes`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener cobros pendientes");
  } catch (error) {
    console.error("❌ Error en getCobrosPendientes:", error);
    return { cobros: [], cantidad: 0, total_deuda: 0 };
  }
};

export const getHistorialCobros = async ({ anio, estado } = {}) => {
  try {
    const params = new URLSearchParams();
    if (anio)   params.append("anio", anio);
    if (estado) params.append("estado", estado);
    const qs = params.toString();

    const response = await apiFetch(`${URL}/cobro/historial${qs ? `?${qs}` : ""}`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener historial de cobros");
  } catch (error) {
    console.error("❌ Error en getHistorialCobros:", error);
    return [];
  }
};

export const getReglasBySucursal = async (id_sucursal) => {
  try {
    const response = await apiFetch(`${URL}/regla-turno/sucursal/${id_sucursal}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener reglas de turno");
  } catch (error) {
    console.error("❌ Error en getReglasBySucursal:", error);
    return [];
  }
};

// Flags laborales del local (Artículo 38 / domingos libres) — vía RubroLocal
export const getReglasLaboralesLocal = async () => {
  try {
    const response = await apiFetch(`${URL}/horario/reglas-laborales`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener reglas laborales");
  } catch (error) {
    console.error("❌ Error en getReglasLaboralesLocal:", error);
    return { aplica_articulo_38: false, requiere_domingos_libres: false };
  }
};

// Domingos del mes calendario + domingos ya trabajados por el empleado
export const getDomingosMesEmpleado = async (id_empleado, anio, mes) => {
  try {
    const params = new URLSearchParams({ id_empleado, anio, mes });
    const response = await apiFetch(`${URL}/horario/domingos-mes-empleado?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener domingos del mes");
  } catch (error) {
    console.error("❌ Error en getDomingosMesEmpleado:", error);
    return null;
  }
};

export const getRegistrosHuelleroPorRango = async (id_sucursal, desde, hasta) => {
  try {
    const params = new URLSearchParams({ id_sucursal, desde, hasta });
    const response = await apiFetch(`${URL}/registro-huellero/rango?${params}`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener registros del huellero");
  } catch (error) {
    console.error("❌ Error en getRegistrosHuelleroPorRango:", error.message);
    throw error;
  }
};

export const getDashboard = async () => {
  try {
    const response = await apiFetch(`${URL}/dashboard`, { headers: getAuthHeaders() });
    return await handleResponse(response, "Error al obtener el dashboard");
  } catch (error) {
    console.error("❌ Error en getDashboard:", error);
    return null;
  }
};