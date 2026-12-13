// Exports the encyclopedia's drawn figures (React SVG from src/figures/) to PDF for the book.
//   node tools/figures.mjs [fig-id ...]   -> generated/img/<fig-id>.pdf, then run tools/export.mjs
//
// Each drawing is rendered to static markup through Vite's SSR loader (so labels are the
// registry's symbols, typeset by KaTeX), wrapped with the site's stylesheet in the light theme,
// and printed to a PDF the size of the drawing by headless Chrome.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const BOOK = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ENC = resolve(BOOK, '..')   // the encyclopedia is the repo root
const OUT = join(BOOK, 'generated/img')
const TMP = join(BOOK, 'build/figures')
const CHROME = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p))
if (!CHROME) throw new Error('Chrome not found (set CHROME)')

const encImport = (p) => import(pathToFileURL(join(ENC, 'node_modules', p)).href)
const { createServer } = await encImport('vite/dist/node/index.js')
const server = await createServer({ root: ENC, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' })
// React itself is externalised by Vite's SSR: load the same copy from the encyclopedia.
// Vite writes Windows paths with an upper-case drive letter, and Node caches modules by path
// string: with "c:\" here, components and renderer get two Reacts and hooks (useId) fail.
const encRequire = createRequire(join(ENC, 'package.json').replace(/^[a-z]:/, (d) => d.toUpperCase()))
const { createElement } = encRequire('react')
const { renderToStaticMarkup } = encRequire('react-dom/server')
const { content } = await server.ssrLoadModule('/src/lib/content.ts')
const { FIGURE_COMPONENTS } = await server.ssrLoadModule('/src/figures/index.tsx')

const css = readFileSync(join(ENC, 'src/styles.css'), 'utf8')
const katexCss = pathToFileURL(join(ENC, 'node_modules/katex/dist/katex.min.css')).href

mkdirSync(OUT, { recursive: true })
rmSync(TMP, { recursive: true, force: true })
mkdirSync(TMP, { recursive: true })

const wanted = process.argv.slice(2)
const figs = content.figures.filter((f) => f.component && (!wanted.length || wanted.includes(f.id)))
const failed = []
for (const f of figs) {
  const C = FIGURE_COMPONENTS[f.component]
  if (!C) {
    failed.push(`${f.id}: no component ${f.component}`)
    continue
  }
  let svg
  try {
    svg = renderToStaticMarkup(createElement(C))
  } catch (e) {
    failed.push(`${f.id}: render failed (${e.message})`)
    continue
  }
  // Size of the drawing from the first viewBox; print at 1 px = 0.75 pt.
  const vb = /viewBox="([\d.\s-]+)"/.exec(svg)
  if (!vb) {
    failed.push(`${f.id}: no SVG viewBox (interactive figure?)`)
    continue
  }
  const [, , w, h] = vb[1].trim().split(/\s+/).map(Number)
  const html = `<!doctype html><html data-theme="light"><head><meta charset="utf-8">
<link rel="stylesheet" href="${katexCss}">
<style>${css}
:root { --surface: #ffffff; --bg: #ffffff; }
@page { size: ${w}px ${h}px; margin: 0; }
html, body { margin: 0; padding: 0; background: #fff; }
.fig-svg { width: ${w}px !important; max-width: none !important; height: ${h}px !important; max-height: none !important; }
</style></head><body>${svg}</body></html>`
  const page = join(TMP, `${f.id}.html`)
  writeFileSync(page, html)
  const pdf = join(OUT, `${f.id}.pdf`)
  try {
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${pdf}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 60000 })
  } catch (e) {
    failed.push(`${f.id}: chrome failed (${e.message})`)
    continue
  }
  if (!existsSync(pdf)) failed.push(`${f.id}: no PDF written`)
}
await server.close()
console.log(`${figs.length - failed.length}/${figs.length} drawings exported to generated/img/`)
for (const m of failed) console.log(`  failed: ${m}`)
