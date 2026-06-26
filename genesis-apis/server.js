import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { checkApiKey } from './middleware/key.js';
import { encryptResponse, assertEncryptionKey } from './middleware/encryptResponse.js';
import { rateLimit } from './middleware/rateLimit.js';

import calendarioRoutes from './routes/calendario.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3004;

// Detrás de un proxy (Docker / Passenger) para que req.ip sea la IP real del cliente
// y el rate limiter no agrupe a todos bajo la IP del proxy.
app.set('trust proxy', 1);

// ================================
// Seguridad base
// ================================
app.disable('x-powered-by');

// Cabeceras de seguridad mínimas (equivalente ligero a helmet, sin dependencias).
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'no-referrer');
  res.set('Cross-Origin-Resource-Policy', 'same-site');
  next();
});

// CORS restringido a orígenes permitidos (ALLOWED_ORIGINS separado por comas;
// si no está definido, cae a URL_APP para no romper el entorno de desarrollo).
const allowedOrigins = (process.env.ALLOWED_ORIGINS || process.env.URL_APP || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Permitimos peticiones sin Origin (curl, server-to-server, healthchecks).
    if (!origin) return callback(null, true);
    try {
      const reqOrigin = new URL(origin).origin;
      const isAllowed = allowedOrigins.some((a) => new URL(a).origin === reqOrigin);
      return isAllowed ? callback(null, true) : callback(new Error('CORS no permitido'));
    } catch {
      return callback(new Error('Origin inválido'));
    }
  },
}));

// Límite de tamaño del body (estas rutas son GET; el límite acota abuso).
app.use(express.json({ limit: '100kb' }));

// Rate limiting global anti-abuso.
app.use(rateLimit);

// ================================
// Sub-URI / base path (cPanel + Passenger)
// Passenger sirve la app bajo un sub-URI (p.ej. /genesis-apis) y NO elimina ese
// prefijo: Express recibe la ruta completa. Montamos todo bajo ese prefijo.
// En local PASSENGER_BASE_URI no existe → BASE_PATH='' → rutas en la raíz.
// Se puede forzar manualmente con BASE_PATH si hiciera falta.
// ================================
const BASE_PATH = (process.env.PASSENGER_BASE_URI || process.env.BASE_PATH || '')
  .replace(/\/+$/, '');

const api = express.Router();

// Health check público (sin API key ni cifrado): si responde JSON, el despliegue OK.
api.get('/health', (req, res) => {
  res.json({ status: 'ok', basePath: BASE_PATH || '/', uptime: Math.round(process.uptime()) });
});

// API protegida → cadena: API key → cifrado de respuesta → router
api.use('/calendario', checkApiKey, encryptResponse, calendarioRoutes);

// Montaje a prueba de balas: en la raíz (si Passenger quita el prefijo) y
// también bajo el prefijo (si NO lo quita). Funciona en ambos casos.
app.use('/', api);
if (BASE_PATH) app.use(BASE_PATH, api);

// ================================
// Manejador de errores (incluye errores de CORS)
// ================================
app.use((err, req, res, next) => {
  if (err?.message === 'CORS no permitido' || err?.message === 'Origin inválido') {
    return res.status(403).json({ error: 'Origen no permitido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno' });
});

// ================================
// Arranque seguro del servidor
// ================================
async function startServer() {
  try {
    // Falla rápido si la clave de cifrado no es válida (debe ser de 32 bytes).
    assertEncryptionKey();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Error iniciando servidor:', err.message);
    process.exit(1);
  }
}

startServer();
