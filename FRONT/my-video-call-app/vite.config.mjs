import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // misma carpeta de salida que Create React App, para no cambiar el despliegue
  build: { outDir: 'build' },
  server: { port: 3000 },
})
