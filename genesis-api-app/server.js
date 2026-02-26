import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { sequelize } from "./config/database.js";
import { checkApiKey } from './middleware/key.js';

import detalleFuncionRoutes from "./routes/detalle_funcion.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import funcionRoutes from "./routes/funcion.routes.js";
import historialDisponibilidadRoutes from "./routes/historial_disponibilidad.routes.js";
import sucursalRoutes from "./routes/sucursal.routes.js";
import tipoDisponibilidadRoutes from "./routes/tipo_disponibilidad.routes.js";
import cuentaRoutes from "./routes/cuenta.routes.js";

dotenv.config();
const app = express();

// Seguridad básica
app.disable("x-powered-by");
app.use(helmet());
app.use(morgan("combined"));

// Rate limit
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300
}));

// CORS seguro
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(","),
  methods: ["GET","POST","PUT","DELETE"],
  allowedHeaders: ["Content-Type","Authorization","x-api-key"]
}));

// JSON seguro
app.use(express.json({ limit: "10kb" }));

// DB
sequelize.authenticate()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err));

// Ejemplo proteger rutas
app.use("/detalle-funcion", checkApiKey, detalleFuncionRoutes);
app.use("/empleado", checkApiKey, empleadoRoutes);
app.use("/funcion", checkApiKey, funcionRoutes);
app.use("/historial-disponibilidad", checkApiKey, historialDisponibilidadRoutes);
app.use("/sucursal", checkApiKey, sucursalRoutes);
app.use("/tipo-disponibilidad", checkApiKey, tipoDisponibilidadRoutes);
app.use("/cuenta", checkApiKey, cuentaRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno" });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
