import express from 'express';
import cors from 'cors';

import { checkApiKey } from './middleware/key.js';
import { encryptResponse } from './middleware/encryptResponse.js';

import regionRoutes from './routes/region.routes.js';
import comunaRoutes from './routes/comuna.routes.js';
import calendarioRoutes from './routes/calendario.routes.js';

const app = express();
const PORT = process.env.PORT || 3004;


// ================================
// Middlewares
// ================================
app.use(cors());
app.use(express.json());

// API protegida
app.use('/regiones', checkApiKey, regionRoutes);
app.use('/comunas', checkApiKey, comunaRoutes);
app.use('/calendario', checkApiKey, calendarioRoutes);


// ================================
// Arranque seguro del servidor
// ================================
async function startServer() {
  try {

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ Error iniciando servidor:", err);
  }
}

startServer();
