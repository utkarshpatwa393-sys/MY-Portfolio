import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'dev-contact-api',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url === '/api/contact' && req.method === 'POST') {
            // Check if backend port 5001 is active
            try {
              const ping = await fetch('http://127.0.0.1:5001/api/health', {
                signal: AbortSignal.timeout(300),
              });
              if (ping.ok) {
                // Backend server is alive, let proxy handle it
                return next();
              }
            } catch {
              // Backend server is offline
            }

            // Backend is offline: do NOT pretend email was sent!
            // Return 503 so frontend contactService automatically cascades to FormSubmit / Web3Forms / Gmail Compose
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 503;
            res.end(
              JSON.stringify({
                success: false,
                error: 'Local Node backend (port 5001) is offline. Using automated web gateway.',
                backendOffline: true,
              })
            );
            return;
          }
          next();
        });
      },
    },
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/recharts') || id.includes('node_modules/d3-')) {
            return 'vendor-charts';
          }
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/three')) {
            return 'vendor-three';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
})


