// middleware/rateLimit.js
//
// Limitador de peticiones simple, en memoria y sin dependencias externas.
// Suficiente para una API de baja criticidad detrás de API key: frena abusos
// y fuerza bruta de la clave sin necesidad de Redis ni librerías extra.
//
// Limitación conocida: el estado es por proceso (no compartido entre instancias).
// Para escalar horizontalmente habría que migrar a un store centralizado.

const WINDOW_MS = 15 * 60 * 1000; // ventana de 15 minutos
const MAX_REQUESTS = 300;         // máx. peticiones por IP en la ventana

const hits = new Map(); // ip -> { count, reset }

export function rateLimit(req, res, next) {
  // El preflight de CORS no debe consumir cupo.
  if (req.method === 'OPTIONS') return next();

  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return next();
  }

  entry.count += 1;

  if (entry.count > MAX_REQUESTS) {
    const retryAfter = Math.ceil((entry.reset - now) / 1000);
    res.set('Retry-After', String(retryAfter));
    return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta más tarde.' });
  }

  next();
}

// Limpieza periódica para que el Map no crezca de forma indefinida.
// unref() permite que el proceso termine aunque el timer siga activo.
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of hits) {
    if (now > entry.reset) hits.delete(ip);
  }
}, WINDOW_MS).unref();
