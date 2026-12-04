import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// Prefix chunks with the workspace they come from (stock-HomeView-xxx.js)
const originOf = (id?: string | null) =>
  id?.match(/(?:^|\/)(?:apps\/|\.\.\/)(stock|refill)\//)?.[1] ?? 'portal'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        chunkFileNames: (chunk) => `assets/${originOf(chunk.facadeModuleId)}-[name]-[hash].js`,
        assetFileNames: (asset) => 
          `assets/${originOf(asset.originalFileNames?.[0])}-[name]-[hash][extname]`,
      },
    },
  },
})
