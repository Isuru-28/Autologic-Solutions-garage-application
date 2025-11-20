import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
    },
    host: true,
    strictPort: false,
    port: 8082,
    proxy: {
      '/service-garageowner': {
        target: 'http://api-gateway:8765',
        changeOrigin: true,
        secure: false,
      },
      '/service-vehicleowner': {
        target: 'http://api-gateway:8765',
        changeOrigin: true,
        secure: false,
      },
      '/sg': {
        target: 'http://envoy_garageowner:51052',
        changeOrigin: true,
        secure: false,
      },
      '/sv': {
        target: 'http://envoy_vehicleowner:51051',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});