import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/medical-exam-web-prototype/',
  plugins: [react()],
})
