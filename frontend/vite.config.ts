import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env from parent directory (project root)
  const env = loadEnv(mode, '..', '')

  return {
    plugins: [react()],
    envDir: '..',
    server: {
      proxy: {
        '/api/finnhub': {
          target: 'https://finnhub.io/api/v1',
          changeOrigin: true,
          rewrite: (path) => {
            const url = new URL(path.replace('/api/finnhub', ''), 'https://finnhub.io/api/v1')
            url.searchParams.set('token', env.VITE_FINNHUB_API_KEY || '')
            return url.pathname + url.search
          },
        },
        '/api': {
          target: 'http://localhost:8000',
          changeOrigin: true,
          timeout: 600000, // 10 min for OCR uploads
        },
      },
    },
  }
})
