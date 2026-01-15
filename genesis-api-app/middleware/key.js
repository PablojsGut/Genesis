// middleware/key.js
import dotenv from 'dotenv';

dotenv.config();

export const checkApiKey = (req, res, next) => {
  const clientKey = req.headers['x-api-key'];

  if (!clientKey || clientKey !== process.env.API_KEY) {
    return res.status(403).json({ error: 'Acceso denegado: clave de API inválida' });
  }

  next();
};

