import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolioValentin/',
  build: {
    rollupOptions: {
      // deux pages : l'accueil et la page Projets
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        projets: fileURLToPath(new URL('./projets/index.html', import.meta.url)),
      },
    },
  },
})
