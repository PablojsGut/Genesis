import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";

import { sequelize } from "./config/database.js";
import { checkApiKey } from './middleware/key.js';
import { authenticateToken } from "./middleware/auth.js";
import { authorizeRoles } from "./middleware/roles.js";
import { encryptResponse, assertEncryptionKey } from "./middleware/encryptResponse.js";

import detalleFuncionRoutes from "./routes/detalle_funcion.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import funcionRoutes from "./routes/funcion.routes.js";
import sucursalRoutes from "./routes/sucursal.routes.js";
import cuentaRoutes from "./routes/cuenta.routes.js";
import tipoTurnoRoutes from "./routes/tipo_turno.routes.js";
import horarioRoutes from "./routes/horario.routes.js";
import horasLibroRoutes from "./routes/horas_libro.routes.js";
import comboRoutes from "./routes/combo.routes.js";
import nombreHuelleroRoutes from "./routes/nombre_huellero.routes.js";
import registroHuelleroRoutes from "./routes/registro_huellero.routes.js";
import cobroRoutes from "./routes/cobro.routes.js";
import reglaTurnoRoutes from "./routes/regla_turno.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

import "./models/index.js";

dotenv.config();
const app = express();

// Confiar en el proxy (Passenger / Bluehosting) para leer la IP real del cliente.
// Necesario para que express-rate-limit y los logs vean la IP correcta y no la del proxy.
app.set("trust proxy", 1);

// Seguridad básica
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false, // si usas frontend separado
    crossOriginEmbedderPolicy: false
  })
);
app.use(morgan("combined"));

// ── Rate Limiters ──────────────────────────────────────────────
// Preflight de CORS no consume cupo
const skipPreflight = (req) => req.method === "OPTIONS";

// 1. Anti fuerza bruta de login.
//    10 intentos FALLIDOS / 15 min por IP. Los logins exitosos no cuentan.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiados intentos de inicio de sesión. Intenta más tarde." }
});

// 2. Rate limit para usuarios autenticados, identificado por id_cuenta del JWT.
//    Cada usuario tiene su propio cupo (no bloquea por compartir IP en NAT).
//    Debe montarse DESPUÉS de authenticateToken para que req.user exista.
const authedLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1500,
  keyGenerator: (req) =>
    req.user?.id
      ? `user:${req.user.id}`
      : `ip:${ipKeyGenerator(req.ip)}`,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes. Espera unos minutos." }
});

// 3. Red de seguridad global anti-abuso anónimo.
//    Suficientemente alto para no estorbar a varios usuarios reales detrás del mismo NAT.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5000,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes desde tu red. Intenta más tarde." }
});

app.use(globalLimiter);

// CORS seguro
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",").map(o => o.trim()) || [];

app.use(cors({
  origin: function (origin, callback) {

    if (!origin) return callback(null, true);

    try {
      const requestOrigin = new URL(origin).origin;

      const isAllowed = allowedOrigins.some(allowed => {
        return new URL(allowed).origin === requestOrigin;
      });

      if (isAllowed) {
        return callback(null, true);
      }

      return callback(new Error("CORS no permitido"));
    } catch (err) {
      return callback(new Error("Origin inválido"));
    }
  },
  credentials: true
}));

// JSON seguro (límite acotado para reducir riesgo de DoS por body grande)
app.use(express.json({ limit: "100kb" }));

// DB
sequelize.authenticate()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err));

// ── Rutas autenticadas ─────────────────────────────────────────
// Cadena: checkApiKey → authenticateToken → authedLimiter (por usuario) → encryptResponse → router
app.use("/detalle-funcion",          checkApiKey, authenticateToken, authedLimiter, encryptResponse, detalleFuncionRoutes);
app.use("/empleado",                 checkApiKey, authenticateToken, authedLimiter, encryptResponse, empleadoRoutes);
app.use("/funcion",                  checkApiKey, authenticateToken, authedLimiter, encryptResponse, funcionRoutes);
app.use("/sucursal",                 checkApiKey, authenticateToken, authedLimiter, encryptResponse, sucursalRoutes);
app.use("/tipo-turno",               checkApiKey, authenticateToken, authedLimiter, encryptResponse, tipoTurnoRoutes);
app.use("/horario",                  checkApiKey, authenticateToken, authedLimiter, encryptResponse, horarioRoutes);
app.use("/horas-libro",              checkApiKey, authenticateToken, authedLimiter, encryptResponse, horasLibroRoutes);
app.use("/combo",                    checkApiKey, authenticateToken, authedLimiter, encryptResponse, comboRoutes);
app.use("/nombre-huellero",          checkApiKey, authenticateToken, authedLimiter, encryptResponse, nombreHuelleroRoutes);
app.use("/registro-huellero",        checkApiKey, authenticateToken, authedLimiter, encryptResponse, registroHuelleroRoutes);
app.use("/cobro",                     checkApiKey, authenticateToken, authedLimiter, encryptResponse, cobroRoutes);
app.use("/regla-turno",              checkApiKey, authenticateToken, authedLimiter, encryptResponse, reglaTurnoRoutes);
app.use("/dashboard",               checkApiKey, authenticateToken, authedLimiter, encryptResponse, dashboardRoutes);
// ── Rutas de cuenta ────────────────────────────────────────────
// checkApiKey va PRIMERO para que peticiones sin API key no consuman el cupo
// del loginLimiter. Luego el límite específico de login y, por último, el
// cifrado de respuesta antes del router.
app.use("/cuenta", checkApiKey);
app.use("/cuenta/login", loginLimiter);
app.use("/cuenta", encryptResponse, cuentaRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno" });
});

const PORT = process.env.PORT || 3003;

// Falla rápido si el cifrado está activo pero la clave no es válida (32 bytes).
// Con el cifrado apagado, assertEncryptionKey no exige la clave.
try {
  assertEncryptionKey();
  app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
} catch (err) {
  console.error("❌ Error iniciando servidor:", err.message);
  process.exit(1);
}