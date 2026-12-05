import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // В dev-режиме /api проксируется на бэкенд (в проде этим занимается Caddy).
  // По умолчанию — локальный FastAPI, чтобы случайно не ходить в прод.
  // Прод включается локально через .env.local (в .gitignore):
  //   VITE_API_PROXY_TARGET=https://ipartnyor.ru
  const env = loadEnv(mode, process.cwd(), '')
  const apiProxyTarget = env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8000'

  return {
    plugins: [vue(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
          secure: true,
          // Бэкенд ставит consent_id с Domain=.ipartnyor.ru; на localhost
          // браузер такую cookie отвергает. В dev убираем Domain, чтобы
          // согласие сохранялось между перезагрузками.
          cookieDomainRewrite: '',
        },
      },
    },
  }
})
