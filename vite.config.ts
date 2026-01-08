import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // 배포 최적화
    minify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // 벤더 코드 분리로 캐싱 최적화
          'react-vendor': ['react', 'react-dom'],
          'motion-vendor': ['motion'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
