import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      },
    },
    //启动地址与端口号
    server: {
      host: '0.0.0.0',
      port: 5174,
      open: true,
    },
})
