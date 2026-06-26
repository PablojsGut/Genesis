// middleware/encryptResponse.js
import crypto from 'node:crypto';

const algorithm = 'aes-256-cbc'; // algoritmo de cifrado
const ivLength = 16;             // para AES, el vector de inicialización es 16 bytes
const KEY_BYTES = 32;            // AES-256 requiere exactamente 32 bytes

// La clave se lee de forma perezosa (no en el import) para no depender del
// orden de carga de dotenv y poder validarla explícitamente al arrancar.
function getKey() {
  const secret = process.env.RESPONSE_ENCRYPTION_KEY;

  if (!secret) {
    throw new Error('RESPONSE_ENCRYPTION_KEY no está definida');
  }

  const keyBuffer = Buffer.from(secret, 'utf8');

  if (keyBuffer.length !== KEY_BYTES) {
    throw new Error(
      `RESPONSE_ENCRYPTION_KEY debe tener exactamente ${KEY_BYTES} bytes ` +
      `(actual: ${keyBuffer.length}).`
    );
  }

  return keyBuffer;
}

// Se invoca una sola vez al arrancar el servidor: preferimos no levantar
// antes que cifrar con una clave inválida.
export function assertEncryptionKey() {
  getKey();
}

export function encryptResponse(req, res, next) {
  // Guardamos referencia a la función original (ligada a res para evitar recursión).
  const originalJson = res.json.bind(res);

  res.json = function (data) {
    try {
      const iv = crypto.randomBytes(ivLength);
      const cipher = crypto.createCipheriv(algorithm, getKey(), iv);

      let encrypted = cipher.update(JSON.stringify(data));
      encrypted = Buffer.concat([encrypted, cipher.final()]);

      // Enviamos el IV junto con el mensaje cifrado en hex: "iv:ciphertext".
      const payload = iv.toString('hex') + ':' + encrypted.toString('hex');

      return originalJson({ encryptedData: payload });
    } catch (error) {
      console.error('Error cifrando la respuesta:', error);
      // Fail-closed: nunca devolvemos los datos en claro. Mejor un 500 que filtrar.
      res.status(500);
      return originalJson({ error: 'Error procesando la respuesta' });
    }
  };

  next();
}
