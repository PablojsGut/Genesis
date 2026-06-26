// middleware/key.js
import crypto from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config();

// Comparación en tiempo constante para evitar timing attacks al validar la API key.
function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));

  // timingSafeEqual exige buffers del mismo largo; el largo en sí no es secreto.
  if (bufA.length !== bufB.length) return false;

  return crypto.timingSafeEqual(bufA, bufB);
}

export const checkApiKey = (req, res, next) => {
  const clientKey = req.headers['x-api-key'];
  const serverKey = process.env.API_KEY;

  // Si el servidor no tiene clave configurada, fallamos cerrado.
  if (!serverKey) {
    console.error('API_KEY no está configurada en el servidor');
    return res.status(500).json({ error: 'Configuración del servidor incompleta' });
  }

  if (!clientKey || !safeEqual(clientKey, serverKey)) {
    return res.status(403).json({ error: 'Acceso denegado: clave de API inválida' });
  }

  next();
};
