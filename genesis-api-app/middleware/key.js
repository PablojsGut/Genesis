// middleware/key.js
import dotenv from 'dotenv';
import crypto from "crypto";

dotenv.config();

export const checkApiKey = (req, res, next) => {

  // ✅ Permitir preflight CORS
  if (req.method === "OPTIONS") {
    return next();
  }

  const clientKey = req.headers['x-api-key'];

  if (!clientKey) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  const validKey = Buffer.from(process.env.API_KEY);
  const receivedKey = Buffer.from(clientKey);

  if (
    validKey.length !== receivedKey.length ||
    !crypto.timingSafeEqual(validKey, receivedKey)
  ) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  next();
};