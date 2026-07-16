// src/utils/apis/api-app/helper.js
import { parseMaybeEncrypted } from '../../decrypt.js';

export const URL = import.meta.env.VITE_API_APP;
export const KEY = import.meta.env.VITE_API_APP_KEY;
export const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

// Mantengo el nombre por compatibilidad; ahora auto-detecta cifrado/texto plano.
export const parseEncryptedJson = (response) =>
  parseMaybeEncrypted(response, ENCRYPTION_KEY);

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

export const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No hay token disponible");
  }

  return {
    "Content-Type": "application/json",
    "x-api-key": KEY,
    "Authorization": `Bearer ${token}`
  };
};