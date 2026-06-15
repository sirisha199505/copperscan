import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// During development we proxy API + uploaded-image requests to the Roda
// backend on port 9292, so the frontend uses relative URLs with no CORS fuss.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://localhost:9292',
      '/uploads': 'http://localhost:9292',
    },
    // The project lives on the Windows drive (/mnt/c) under WSL, where native
    // file-change events are unreliable. Polling makes hot-reload actually work.
    watch: { usePolling: true, interval: 300 },
  },
})
