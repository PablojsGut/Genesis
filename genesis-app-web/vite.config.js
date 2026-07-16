import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Se sirve bajo la subcarpeta /genesis-app-web/ en cPanel → Vite rebasa todos
  // los assets (JS/CSS/favicon/public) con este prefijo. Para servir en la raíz,
  // cambiar a '/'.
  base: '/genesis-app-web/',
  plugins: [react()],
  server: {
    port: 3001
  },
})
