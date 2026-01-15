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
