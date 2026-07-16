// utils/decrypt.js
import CryptoJS from 'crypto-js';

export function decryptPayload(encryptedPayload, secretKey) {
  if (!encryptedPayload || typeof encryptedPayload !== 'string' || !encryptedPayload.includes(':')) {
    console.warn('Respuesta vacía o malformada');
    return null;
  }

  try {
    const [ivHex, encryptedHex] = encryptedPayload.split(':');

    const key = CryptoJS.enc.Utf8.parse(secretKey);
    const iv = CryptoJS.enc.Hex.parse(ivHex);
    const encrypted = CryptoJS.enc.Hex.parse(encryptedHex);

    const decrypted = CryptoJS.AES.decrypt(
      { ciphertext: encrypted },
      key,
      {
        iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }
    );

    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedText);
  } catch (err) {
    console.error('Error desencriptando:', err);
    return null;
  }
}

/**
 * Lee el body de una respuesta y auto-detecta si viene cifrado.
 * - Si el backend cifró (RESPONSE_ENCRYPTION_ENABLED=true) el body trae
 *   { encryptedData } y lo desciframos.
 * - Si el backend está en modo texto plano, devolvemos el JSON tal cual.
 * Así el frontend funciona igual en ambos modos sin comentar código.
 */
export async function parseMaybeEncrypted(response, secretKey) {
  const body = await response.json();

  if (body && typeof body === 'object' && 'encryptedData' in body) {
    const decrypted = decryptPayload(body.encryptedData, secretKey);
    if (!decrypted) throw new Error('No se pudo desencriptar la respuesta');
    return decrypted;
  }

  return body;
}
