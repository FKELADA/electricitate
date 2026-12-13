// Serves the built book (build/main.pdf) at / for an always-on host such as the S21 under Termux.
// Node built-ins only. Listens on 127.0.0.1 (the tailnet reaches it through `tailscale serve`).
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'

const PDF = fileURLToPath(new URL('../build/main.pdf', import.meta.url))
const PORT = Number(process.env.PORT) || 5211

createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }).end(); return }
  const { pathname } = new URL(req.url, 'http://x')
  if (pathname === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok'); return }
  if (pathname !== '/' && pathname !== '/Livre-Electricite.pdf') { res.writeHead(302, { Location: '/' }).end(); return }
  let info
  try { info = await stat(PDF) } catch { res.writeHead(503, { 'Content-Type': 'text/plain' }).end('The book has not been built yet.'); return }
  const headers = {
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename="Livre-Electricite.pdf"',
    'Last-Modified': info.mtime.toUTCString(),
    'Cache-Control': 'no-cache',
    'Accept-Ranges': 'bytes',
  }
  const since = Date.parse(req.headers['if-modified-since'] ?? '')
  if (since && Math.floor(info.mtimeMs / 1000) * 1000 <= since) { res.writeHead(304, headers).end(); return }
  // One byte range (PDF viewers fetch pages this way); anything else gets the whole file.
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '')
  let start = 0, end = info.size - 1, status = 200
  if (m && (m[1] || m[2])) {
    start = m[1] ? Number(m[1]) : Math.max(0, info.size - Number(m[2]))
    end = m[1] && m[2] ? Math.min(Number(m[2]), info.size - 1) : info.size - 1
    if (start > end || start >= info.size) { res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end(); return }
    status = 206
    headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`
  }
  headers['Content-Length'] = end - start + 1
  res.writeHead(status, headers)
  if (req.method === 'HEAD') { res.end(); return }
  createReadStream(PDF, { start, end }).on('error', () => res.destroy()).pipe(res)
}).listen(PORT, '127.0.0.1', () => console.log(`${new Date().toISOString()} Livre on http://127.0.0.1:${PORT}/ (${PDF})`))
