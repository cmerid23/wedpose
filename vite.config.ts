import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    port: parseInt(process.env.PORT || '4173'),
    host: true,
    allowedHosts: ['all'],
  },
  server: {
    port: parseInt(process.env.PORT || '5173'),
    host: true,
  },
})
