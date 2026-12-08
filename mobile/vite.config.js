import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'
import { fileURLToPath, URL } from 'node:url'
import { qfMockServer } from '../shared/qfMockServer.js'
import fs from 'node:fs'

// 启动时就预构建全部 Vant 组件样式。否则第一次打开用到新组件的页面时，
// Vite 会临时构建并强制整页刷新，表现为“点一次没反应、要点两次”。
const vantDir = fileURLToPath(new URL('./node_modules/vant/es', import.meta.url))
const vantStyles = fs.existsSync(vantDir)
  ? fs.readdirSync(vantDir).filter((n) => fs.existsSync(`${vantDir}/${n}/style/index.mjs`)).map((n) => `vant/es/${n}/style/index`)
  : []

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    vue(),
    Components({
      resolvers: [VantResolver()]
    }),
    qfMockServer()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  optimizeDeps: {
    include: ['vant', 'vue', 'vue-router', 'pinia', 'axios', 'dayjs', ...vantStyles]
  },
  server: {
    host: true,
    port: 3000,
    open: true,
    cors: true,
    fs: {
      allow: [fileURLToPath(new URL('..', import.meta.url))]
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
})
