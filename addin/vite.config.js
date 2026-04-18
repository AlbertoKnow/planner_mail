import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// HTTPS is handled by the localtunnel/ngrok tunnel, not the local server
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    headers: {
      'ngrok-skip-browser-warning': 'true',
    },
  },
  build: {
    outDir: 'dist',
  },
});
