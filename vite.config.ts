import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Port 5206 is this project's fixed port (projects.yaml in Fadi-Global).
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5206, strictPort: true, host: true, allowedHosts: ['.ts.net'] },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
})
