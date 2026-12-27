import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  css: {
    preprocessorOptions: {
      scss: { additionalData: '@use "@/sass/variables" as *;\n' }
    }
  },
  build: {
    // Keep images as separate files instead of inlining small ones in the JS
    assetsInlineLimit: 0,
    // The tech data is bundled, which makes the main chunk large
    chunkSizeWarningLimit: 1500
  }
})
