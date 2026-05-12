import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { sequelize } from "./config/database.js";
import { checkApiKey } from './middleware/key.js';
import { authenticateToken } from "./middleware/auth.js";
import { authorizeRoles } from "./middleware/roles.js";

import detalleFuncionRoutes from "./routes/detalle_funcion.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import funcionRoutes from "./routes/funcion.routes.js";
import historialDisponibilidadRoutes from "./routes/historial_disponibilidad.routes.js";
import sucursalRoutes from "./routes/sucursal.routes.js";
import tipoDisponibilidadRoutes from "./routes/tipo_disponibilidad.routes.js";
import cuentaRoutes from "./routes/cuenta.routes.js";
import tipoTurnoRoutes from "./routes/tipo_turno.routes.js";
import horarioRoutes from "./routes/horario.routes.js";
import horasLibroRoutes from "./routes/horas_libro.routes.js";
import comboRoutes from "./routes/combo.routes.js";
import nombreHuelleroRoutes from "./routes/nombre_huellero.routes.js";
import registroHuelleroRoutes from "./routes/registro_huellero.routes.js";

import "./models/index.js";

dotenv.config();
const app = express();

// Seguridad básica
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false, // si usas frontend separado
    crossOriginEmbedderPolicy: false
  })
);
app.use(morgan("combined"));

// Rate limit
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300
}));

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

// JSON seguro
app.use(express.json({ limit: "10mb" }));

// DB
sequelize.authenticate()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err));

// Ejemplo proteger rutas

app.use("/detalle-funcion", checkApiKey, authenticateToken, detalleFuncionRoutes);
app.use("/empleado", checkApiKey, authenticateToken, empleadoRoutes);
app.use("/funcion", checkApiKey, authenticateToken, funcionRoutes);
app.use("/historial-disponibilidad", checkApiKey, authenticateToken, historialDisponibilidadRoutes);
app.use("/tipo-disponibilidad", checkApiKey, authenticateToken, tipoDisponibilidadRoutes);
app.use("/sucursal", checkApiKey, authenticateToken, sucursalRoutes);
app.use("/tipo-turno", checkApiKey, authenticateToken, tipoTurnoRoutes);
app.use("/horario", checkApiKey, authenticateToken, horarioRoutes);
app.use("/horas-libro", checkApiKey, authenticateToken, horasLibroRoutes);
app.use("/combo", checkApiKey, authenticateToken, comboRoutes);
app.use("/nombre-huellero", checkApiKey, authenticateToken, nombreHuelleroRoutes);
app.use("/registro-huellero", checkApiKey, authenticateToken, registroHuelleroRoutes);
// Rutas públicas
app.use("/cuenta", checkApiKey, cuentaRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno" });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
