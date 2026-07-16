// middleware/key.js
import dotenv from 'dotenv';
import crypto from "crypto";

dotenv.config();

export const checkApiKey = (req, res, next) => {

  // ✅ Permitir preflight CORS
  if (req.method === "OPTIONS") {
    return next();
  }

  const serverKey = process.env.API_KEY;

  // Si el servidor no tiene clave configurada, fallamos cerrado.
  if (!serverKey) {
    console.error("API_KEY no está configurada en el servidor");
    return res.status(500).json({ error: "Configuración del servidor incompleta" });
  }

  const clientKey = req.headers['x-api-key'];

  if (!clientKey) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  const validKey = Buffer.from(serverKey);
  const receivedKey = Buffer.from(clientKey);

  if (
    validKey.length !== receivedKey.length ||
    !crypto.timingSafeEqual(validKey, receivedKey)
  ) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  next();
};