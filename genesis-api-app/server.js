import express from "express";
import dotenv from "dotenv";
import cors from "cors";

//import "./models/associations.js";

import { sequelize } from "./config/database.js";
import { checkApiKey } from './middleware/key.js';

import colorRoutes from "./routes/color.routes.js";
import detalleFuncionRoutes from "./routes/detalle_funcion.routes.js";
import direccionRoutes from "./routes/direccion.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import entregaUniformeRoutes from "./routes/entrega_uniforme.routes.js";
import funcionRoutes from "./routes/funcion.routes.js";
import historialDisponibilidadRoutes from "./routes/historial_disponibilidad.routes.js";
import horarioRoutes from "./routes/horario.routes.js";
import horasLibroRoutes from "./routes/horas_libro.routes.js";
import nombreHuelleroRoutes from "./routes/nombre_huellero.routes.js";
import registroHuelleroRoutes from "./routes/registro_huellero.routes.js";
import sucursalRoutes from "./routes/sucursal.routes.js";
import tipoDisponibilidadRoutes from "./routes/tipo_disponibilidad.routes.js";
import tipoUniformeRoutes from "./routes/tipo_uniforme.routes.js";
import uniformeRoutes from "./routes/uniforme.routes.js";

dotenv.config();
const app = express();

app.use(
  cors({
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
  })
);

app.use(express.json());

// Conectar DB
sequelize.authenticate()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err));

// Montar rutas
//app.use("/color", checkApiKey, colorRoutes);
app.use("/detalle-funcion", checkApiKey, detalleFuncionRoutes);
//app.use("/direccion", checkApiKey, direccionRoutes);
app.use("/empleado", checkApiKey, empleadoRoutes);
//app.use("/entrega-uniforme", checkApiKey, entregaUniformeRoutes);
app.use("/funcion", checkApiKey, funcionRoutes);
app.use("/historial-disponibilidad", checkApiKey, historialDisponibilidadRoutes);
//app.use("/horario", checkApiKey, horarioRoutes);
//app.use("/horas-libro", checkApiKey, horasLibroRoutes);
//app.use("/nombre-huellero", checkApiKey, nombreHuelleroRoutes);
//app.use("/registro-huellero", checkApiKey, registroHuelleroRoutes);
app.use("/sucursal", checkApiKey, sucursalRoutes);
app.use("/tipo-disponibilidad", checkApiKey, tipoDisponibilidadRoutes);
//app.use("/tipo-uniforme", checkApiKey, tipoUniformeRoutes);
//app.use("/uniforme", checkApiKey, uniformeRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
