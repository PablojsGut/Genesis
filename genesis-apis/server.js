import express from 'express';
import cors from 'cors';

import { checkApiKey, checkDBKey } from './middleware/key.js';
import { encryptResponse } from './middleware/encryptResponse.js';

import regionesRoutes from './routes/regiones_con_comunas.js';
import fechasRoutes from './routes/fechas.js';
import sucursalesRoutes from './routes/sucursales.js';
import empleadosRoutes from './routes/empleados.js';
import disponibilidadRoutes from './routes/tipo_disponibilidad.js';
import horariosRoutes from './routes/horarios.js';
import horasLibroRoutes from './routes/horas_libro.js';
import detalleFuncionRoutes from './routes/detalle_funcion.js';
import funcionRoutes from './routes/funcion.js';

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());
app.use(encryptResponse);

app.use('/api', checkApiKey, regionesRoutes);
app.use('/api', checkApiKey, fechasRoutes);
app.use('/db', checkDBKey, sucursalesRoutes);
app.use('/db', checkDBKey, empleadosRoutes);
app.use('/db', checkDBKey, disponibilidadRoutes);
app.use('/db', checkDBKey, horariosRoutes);
app.use('/db', checkDBKey, horasLibroRoutes);
app.use('/db', checkDBKey, detalleFuncionRoutes);
app.use('/db', checkDBKey, funcionRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});