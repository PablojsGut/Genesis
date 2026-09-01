import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Se sirve bajo la subcarpeta /genesis-app-web/ en cPanel → Vite rebasa todos
  // los assets (JS/CSS/favicon/public) con este prefijo. Para servir en la raíz,
  // cambiar a '/'.
  base: '/genesis-app-web/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Librerías pesadas usadas solo por algunas rutas: chunks propios para
        // que no queden pegadas al bundle principal ni duplicadas entre rutas
        // que las comparten (p.ej. html2canvas en VerHorarios y TurnosDia).
        manualChunks: {
          leaflet: ['leaflet', 'react-leaflet', 'leaflet-geosearch'],
          recharts: ['recharts'],
          xlsx: ['xlsx'],
          html2canvas: ['html2canvas'],
        },
      },
    },
  },
  server: {
    port: 3001,
    // Proxy de desarrollo: hace que las llamadas a la API sean same-origin, para
    // que la cookie de sesión httpOnly sea first-party también en dev (sin
    // SameSite=None ni CORS con credenciales). En dev, VITE_API_APP / VITE_APIS
    // deben apuntar a estas rutas relativas (ver .env). El prefijo se reescribe
    // porque los backends locales escuchan en la raíz de su puerto.
    proxy: {
      '/genesis-api-app': {
        target: 'http://localhost:3002',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/genesis-api-app/, ''),
      },
      '/genesis-apis': {
        target: 'http://localhost:3004',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/genesis-apis/, ''),
      },
    },
  },
})
