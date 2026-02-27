// src/utils/apis/api-app/post.js
import { decryptPayload } from '../../decrypt.js';
import { getAuthHeaders } from "../../auth/authHeaders";

const URL = import.meta.env.VITE_API_APP;
const KEY = import.meta.env.VITE_API_APP_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const postFuncionesEmpleado = async (id_empleado, funciones) => {
  try {
    const response = await fetch(`${URL}/detalle-funcion/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify({
        id_empleado,
        funciones
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error al sincronizar funciones");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en postFuncionesEmpleado:", error);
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

    // Solo agregar fechas si existen
    if (fecha_inicio) body.fecha_inicio = fecha_inicio;
    if (fecha_termino) body.fecha_termino = fecha_termino;

    const response = await fetch(`${URL}/historial-disponibilidad/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error al registrar disponibilidad");
    }

    return await response.json();

  } catch (error) {
    console.error("Error en postHistorialDisponibilidad:", error.message);
    throw error;
  }
};

export const postEmpleadoCompleto = async (empleadoData) => {
  try {
    const response = await fetch(`${URL}/empleado/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": KEY
      },
      body: JSON.stringify(empleadoData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.msg || "Error al crear empleado");
    }

    return await response.json();

  } catch (error) {
    console.error("Error en postEmpleadoCompleto:", error.message);
    throw error;
  }
};

export const postLogin = async (mail, password) => {
  const response = await fetch(`${URL}/cuenta/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ mail, password })
  });

  if (!response.ok)
    throw new Error("Credenciales inválidas");

  const data = await response.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));

  return data;
};