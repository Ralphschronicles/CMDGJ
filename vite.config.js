import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/CMDGJ/', // 👈 ESTA LÍNEA ES LA QUE HACE QUE FUNCIONE EN GITHUB PAGES
  plugins: [react(), tailwindcss()],
})
