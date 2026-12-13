// Static server for the built encyclopedia (dist/), for an always-on host such as the S21 under Termux.
// Node built-ins only. Listens on 127.0.0.1 (the tailnet reaches it through `tailscale serve`).
// The app uses a HashRouter, so every page is index.html plus files: no fallback route is needed.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('../dist', import.meta.url)))
const PORT = Number(process.env.PORT) || 5209
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8',
  '.yaml': 'text/yaml; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.py': 'text/x-python; charset=utf-8',
  '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf',
}

createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }).end(); return }
  let pathname
  try { pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname) } catch { res.writeHead(400).end(); return }
  if (pathname === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok'); return }
  const file = join(ROOT, normalize(pathname.endsWith('/') ? pathname + 'index.html' : pathname))
  if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(403).end(); return }
  let info
  try { info = await stat(file) } catch { info = null }
  if (!info?.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return }
  const headers = {
    'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': info.size,
    'Last-Modified': info.mtime.toUTCString(),
    // Vite fingerprints assets/: cache them for good; everything else is checked each time.
    'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  }
  const since = Date.parse(req.headers['if-modified-since'] ?? '')
  if (since && Math.floor(info.mtimeMs / 1000) * 1000 <= since) { res.writeHead(304, headers).end(); return }
  res.writeHead(200, headers)
  if (req.method === 'HEAD') { res.end(); return }
  createReadStream(file).on('error', () => res.destroy()).pipe(res)
}).listen(PORT, '127.0.0.1', () => console.log(`${new Date().toISOString()} Encyclopedia on http://127.0.0.1:${PORT}/ (${ROOT})`))
