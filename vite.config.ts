import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string }

// Port 5206 is this project's fixed port (projects.yaml in Fido-Ecosystem).
export default defineConfig({
  plugins: [react()],
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  server: { port: 5206, strictPort: true, host: true, allowedHosts: ['.ts.net'] },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
})
