// middleware/encryptResponse.js
import crypto from 'node:crypto';

const algorithm = 'aes-256-cbc'; // algoritmo de cifrado
const ivLength = 16;             // para AES, el vector de inicialización es 16 bytes
const KEY_BYTES = 32;            // AES-256 requiere exactamente 32 bytes

// Interruptor de cifrado por variable de entorno. En desarrollo se pone en
// "false" para ver los datos en claro sin comentar código; en prod/Docker va
// "true". El frontend auto-detecta si la respuesta viene cifrada, así que
// alternar esta variable NO requiere tocar el frontend.
//
// Se lee de forma PEREZOSA (en cada request/arranque, no en el import) porque en
// ESM el cuerpo de este módulo se ejecuta ANTES de que server.js llame a
// dotenv.config(); leerlo en el import ignoraría el valor de un archivo .env y
// solo respetaría las env vars reales del host. Leerlo tarde respeta ambos.
export function isEncryptionEnabled() {
  return process.env.RESPONSE_ENCRYPTION_ENABLED === 'true';
}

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
// antes que cifrar con una clave inválida. Si el cifrado está apagado no
// exigimos la clave.
export function assertEncryptionKey() {
  if (!isEncryptionEnabled()) return;
  getKey();
}

export function encryptResponse(req, res, next) {
  // Cifrado apagado: passthrough, res.json envía la respuesta en claro.
  if (!isEncryptionEnabled()) return next();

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
