// src/utils/apis/api-app/helper.js
import { parseMaybeEncrypted } from '../../decrypt.js';

export const URL = import.meta.env.VITE_API_APP;
export const KEY = import.meta.env.VITE_API_APP_KEY;
export const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

// Timeout por defecto para no dejar requests colgados indefinidamente.
const DEFAULT_TIMEOUT_MS = 15000;

// Mantengo el nombre por compatibilidad; ahora auto-detecta cifrado/texto plano.
export const parseEncryptedJson = (response) =>
  parseMaybeEncrypted(response, ENCRYPTION_KEY);

// La sesión viaja en una cookie httpOnly (la pone/valida el backend); el JS ya
// NO lee ni envía el JWT. Estos headers solo llevan el tipo de contenido y la
// api-key pública del frontend.
export const getAuthHeaders = () => ({
  "Content-Type": "application/json",
  "x-api-key": KEY,
});

// fetch centralizado para la API-app:
//  - credentials:'include' → envía la cookie de sesión httpOnly
//  - timeout con AbortController
//  - ante 401/403 emite un evento global para que el AuthContext cierre sesión
// Los wrappers siguen pasando `headers: getAuthHeaders()`; aquí los fusionamos.
export const apiFetch = async (input, options = {}) => {
  const {
    timeout = DEFAULT_TIMEOUT_MS,
    headers,
    // login/verificación esperan 401 como "credenciales inválidas": no deben
    // disparar el auto-logout global.
    skipAuthRedirect = false,
    ...rest
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(input, {
      credentials: "include",
      signal: controller.signal,
      headers: { ...getAuthHeaders(), ...headers },
      ...rest,
    });

    if (!skipAuthRedirect && (response.status === 401 || response.status === 403)) {
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }

    return response;
  } finally {
    clearTimeout(timer);
  }
};

export const handleResponse = async (response, mensajeFallback) => {
  if (!response.ok) {
    // 🔹 Intentar leer el mensaje real del backend (también viene cifrado si el
    // cifrado está ON; parseMaybeEncrypted auto-detecta y descifra o usa tal cual).
    let body = {};
    try {
      body = await parseMaybeEncrypted(response, ENCRYPTION_KEY);
    } catch {
      // respuesta no-JSON o indescifrable → nos quedamos con el fallback
    }
    throw new Error(body?.error || body?.message || mensajeFallback);
  }
  // Auto-detecta si la respuesta viene cifrada y descifra; si no, la usa tal cual.
  return parseMaybeEncrypted(response, ENCRYPTION_KEY);
};