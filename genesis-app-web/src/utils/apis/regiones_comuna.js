// src/utils/apis/regiones_comuna.js
import { decryptPayload } from '../decrypt.js';

const URL = import.meta.env.VITE_APIS;
const KEY = import.meta.env.VITE_APIS_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const getListaRegiones = async () => {
  try {
    const response = await fetch(`${URL}/regiones`, {
      headers: { 'x-api-key': KEY },
    });
    
    if (!response.ok) throw new Error("Error al obtener regiones");

    const data = await parseEncryptedJson(response);

    return data;
  } catch (error) {
    console.error("Error en getListaRegiones:", error);
    return [];
  }
};

export const getComunasPorRegion = async (region) => {
  try {
    // Usamos backticks `` para insertar la variable ${region} directamente en la URL
    const response = await fetch(`${URL}/regiones/${region}/comunas`, {
      method: 'GET', // GET es el valor por defecto, pero es bueno tenerlo claro
      headers: { 
        'Content-Type': 'application/json',
        'x-api-key': KEY // Agrégalo solo si tu API de comunas también requiere la Key
      },
    });

    if (!response.ok) {
        throw new Error(`Error al obtener comunas para la región: ${region}`);
    }

    const data = await parseEncryptedJson(response);
    return data;

  } catch (error) {
    console.error("Error en getComunasPorRegion:", error);
    return []; // Retornamos un array vacío para evitar que el componente que lo llame falle
  }
};

export const getNombreComuna = async (codigo) => {
  try {
    // Realizamos la petición al puerto 3004 usando el código recibido
    const response = await fetch(`${URL}/comunas/${codigo}`, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        'x-api-key': KEY // Descomenta si esta API también pide la llave
      },
    });

    if (!response.ok) {
      throw new Error(`No se encontró la comuna con código: ${codigo}`);
    }

    const data = await parseEncryptedJson(response);

    // Dependiendo de cómo responda tu API, podrías devolver data.nombre 
    // o el objeto completo. Aquí devuelvo el objeto para que sea flexible.
    return data.name; 

  } catch (error) {
    console.error("Error en getNombreComuna:", error);
    return null; // Retornamos null porque buscamos un dato específico que no se halló
  }
};

export const getRegionPorCodigoComuna = async (codigo) => {
  try {
    const response = await fetch(`${URL}/regiones/comuna/${codigo}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': KEY // descomenta si aplica
      },
    });

    if (!response.ok) {
      throw new Error(`No se encontró la región para la comuna con código: ${codigo}`);
    }

    const data = await parseEncryptedJson(response);

    // Retornamos la región (puede ser objeto completo)
    return data.region;

  } catch (error) {
    console.error('Error en getRegionPorCodigoComuna:', error);
    return null;
  }
};
