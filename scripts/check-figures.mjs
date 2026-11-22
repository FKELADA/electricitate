// Layout check of every drawn figure, in a real browser.
//   npm run figures:check                 (the dev server must run on port 5206)
//   npm run figures:check -- fig-boost-converter fig-harmonic-resonance   (only these)
//   npm run figures:check -- --shots      (also save a PNG of each figure, for a visual review)
// For each drawing it opens #/figure/<id> in headless Chrome and reads the report written by
// src/views/FigureCheck.tsx: overlapping labels, labels outside the drawing, lines through labels.
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import yaml from 'js-yaml'

const run = promisify(execFile)
const args = process.argv.slice(2)
const shots = args.includes('--shots')
const only = args.filter((a) => !a.startsWith('--'))
const base = process.env.FIG_BASE ?? 'http://localhost:5206'
const out = process.env.FIG_OUT ?? 'node_modules/.cache/figure-check'
const chrome =
  process.env.CHROME ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((p) => existsSync(p))
if (!chrome) throw new Error('Chrome not found; set CHROME to its path')
mkdirSync(out, { recursive: true })

const figures = readdirSync('content/figures')
  .filter((f) => f.endsWith('.yaml'))
  .flatMap((f) => yaml.load(readFileSync(join('content/figures', f), 'utf8')))
  .filter((f) => f.component && (only.length === 0 || only.includes(f.id)))

// Each worker reuses its own Chrome profile. Without --user-data-dir, every launch leaves a
// throwaway profile (HeadlessChrome*, scoped_dir*) of ~0.2 GB in the system temp folder.
const flags = (worker) => [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--virtual-time-budget=6000',
  '--no-first-run',
  '--disable-component-update',
  `--user-data-dir=${resolve(out, `chrome-profile-${worker}`)}`,
]
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

async function one(f, worker) {
  const url = `${base}/#/figure/${f.id}`
  const { stdout } = await run(chrome, [...flags(worker), '--dump-dom', url], { maxBuffer: 64 * 1024 * 1024 })
  const m = /<pre id="fig-check"[^>]*>([\s\S]*?)<\/pre>/.exec(stdout)
  if (shots) await run(chrome, [...flags(worker), '--window-size=900,900', `--screenshot=${resolve(out, `${f.id}.png`)}`, url])
  if (!m || m[1] === 'pending') return { id: f.id, issues: [{ type: 'no-report' }] }
  return JSON.parse(unescape(m[1]))
}

const results = []
const queue = [...figures]
await Promise.all(
  Array.from({ length: 4 }, async (_, worker) => {
    for (let f = queue.shift(); f; f = queue.shift()) results.push(await one(f, worker))
  }),
)
results.sort((a, b) => b.issues.length - a.issues.length || a.id.localeCompare(b.id))
writeFileSync(join(out, 'report.json'), JSON.stringify(results, null, 2))
const bad = results.filter((r) => r.issues.length)
for (const r of bad) {
  const counts = r.issues.reduce((c, i) => ({ ...c, [i.type]: (c[i.type] ?? 0) + 1 }), {})
  console.log(`${r.id.padEnd(38)} ${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}`)
  for (const i of r.issues.slice(0, 6)) console.log(`    ${i.type}: ${i.a ?? ''}${i.b ? ` × ${i.b}` : ''}`)
}
console.log(`\n${figures.length} drawings checked, ${bad.length} with issues. Report: ${join(out, 'report.json')}${shots ? `, images in ${out}` : ''}`)
process.exitCode = bad.length ? 1 : 0
