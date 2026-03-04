// src/utils/apis/api-app/helper.js
import { decryptPayload } from '../../decrypt.js';

export const URL = import.meta.env.VITE_API_APP;
export const KEY = import.meta.env.VITE_API_APP_KEY;
export const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

export const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const handleResponse = async (response, customErrorMessage) => {
  if (!response.ok) {
    if (response.status === 401) throw new Error("No autenticado");
    if (response.status === 403) throw new Error("No autorizado");
    throw new Error(customErrorMessage);
  }

  // Por si algún endpoint devuelve 204
  if (response.status === 204) return null;

  return await response.json();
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