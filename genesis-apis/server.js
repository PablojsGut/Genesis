import express from 'express';
import cors from 'cors';

import { checkApiKey } from './middleware/key.js';
import { encryptResponse } from './middleware/encryptResponse.js';

import regionRoutes from './routes/region.routes.js';
import comunaRoutes from './routes/comuna.routes.js';
import calendarioRoutes from './routes/calendario.routes.js';

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

// API pública protegida por API KEY
app.use('/regiones', checkApiKey, regionRoutes);
app.use('/comunas', checkApiKey, comunaRoutes);
app.use('/calendario', checkApiKey, calendarioRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
