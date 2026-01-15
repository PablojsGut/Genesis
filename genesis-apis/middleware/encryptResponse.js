// middleware/encryptResponse.js
import crypto from 'crypto';

const algorithm = 'aes-256-cbc'; // algoritmo de cifrado
const secretKey = process.env.RESPONSE_ENCRYPTION_KEY; // 32 bytes clave
const ivLength = 16; // para AES, el vector de inicialización es 16 bytes

export function encryptResponse(req, res, next) {
  // Guardamos referencia a la función original
  const originalJson = res.json;

  res.json = function (data) {
    try {
      const iv = crypto.randomBytes(ivLength);
      const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey, 'utf8'), iv);

      let encrypted = cipher.update(JSON.stringify(data));
      encrypted = Buffer.concat([encrypted, cipher.final()]);

      // Enviamos el IV junto con el mensaje cifrado en base64 (para que sea texto)
      const payload = iv.toString('hex') + ':' + encrypted.toString('hex');

      // Enviamos la respuesta cifrada
      originalJson.call(this, { encryptedData: payload });
    } catch (error) {
      console.error('Error cifrando la respuesta:', error);
      // En caso de error, mandamos la data sin cifrar para no romper la app
      originalJson.call(this, data);
    }
  };

  next();
}
