// Book rules that LaTeX cannot check. Run after tools/export.mjs.
//   node tools/check.mjs          -> exit 1 on any error
//
// 1. Every written encyclopedia page is in exactly one chapter of book.yaml.
// 2. No parachuted equation: when an equation is displayed (\eqn, \derive), every equation it is
//    developed from (registry derivedFrom) has been displayed earlier in the book.
// 3. Every \eqr{id} points to an equation displayed somewhere in the book (and warns if later).
// 4. Every \problem{id}: the equations its steps use are displayed earlier.
// 5. Registry ids used in chapters exist (\sym, \eqi, \eqn, \derive, \problem, \fig).
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const BOOK = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ENC = resolve(BOOK, '..')   // the encyclopedia is the repo root
const yaml = (await import(pathToFileURL(join(ENC, 'node_modules/js-yaml/dist/js-yaml.mjs')).href)).default
const loadAll = (dir) => readdirSync(join(ENC, dir)).filter((f) => f.endsWith('.yaml')).flatMap((f) => yaml.load(readFileSync(join(ENC, dir, f), 'utf8')) ?? [])

const equations = new Map(loadAll('content/equations').map((e) => [e.id, e]))
const symbols = new Set(loadAll('content/symbols').map((s) => s.id))
const figures = new Set(loadAll('content/figures').map((f) => f.id))
const problems = new Map(
  readdirSync(join(ENC, 'content/problems')).map((f) => {
    const p = yaml.load(readFileSync(join(ENC, 'content/problems', f), 'utf8'))
    return [p.id, p]
  }),
)
const pages = readdirSync(join(ENC, 'content/pages')).flatMap((part) => readdirSync(join(ENC, 'content/pages', part)).map((f) => f.replace(/\.md$/, '')))

const book = yaml.load(readFileSync(join(BOOK, 'book.yaml'), 'utf8'))
const chapters = book.parts.flatMap((p) => p.chapters).map((c, i) => ({ ...c, n: i + 1, file: `chapters/${String(i + 1).padStart(2, '0')}-${c.id}.tex` }))

const errors = []
const warnings = []

// 1. pages
const placed = new Map()
for (const c of chapters) for (const id of c.pages ?? []) {
  if (placed.has(id)) errors.push(`page ${id} is in chapters ${placed.get(id)} and ${c.n}`)
  placed.set(id, c.n)
  if (!pages.includes(id)) errors.push(`chapter ${c.n}: page ${id} does not exist in the encyclopedia (move it to planned?)`)
}
for (const id of pages) if (!placed.has(id)) errors.push(`encyclopedia page ${id} is in no chapter of book.yaml`)
for (const c of chapters) for (const id of c.planned ?? []) if (pages.includes(id)) warnings.push(`chapter ${c.n}: ${id} is now written in the encyclopedia; move it from planned to pages`)

// 2-5. walk the chapters in order
const shown = new Map() // eq id -> chapter n
const pending = new Map() // stated before its ancestors: eq id -> chapter where it was stated
const events = []
// Appendix A (toolbox) counts as known from the first chapter.
const appendixA = join(BOOK, 'appendices/A-toolbox.tex')
if (existsSync(appendixA)) {
  const tex = readFileSync(appendixA, 'utf8').replace(/(^|[^\\])%.*$/gm, '$1')
  for (const m of tex.matchAll(/\\(?:eqn|derive)\{([^}]+)\}/g)) shown.set(m[1], 0)
}
for (const c of chapters) {
  if (!existsSync(join(BOOK, c.file))) continue
  const tex = readFileSync(join(BOOK, c.file), 'utf8').replace(/(^|[^\\])%.*$/gm, '$1')
  for (const m of tex.matchAll(/\\(eqn|derive|eqr|eqi|sym|problem|fig|figinline)\{([^}]+)\}/g)) events.push({ c, kind: m[1], id: m[2] })
}
const allShown = new Set([...shown.keys(), ...events.filter((e) => e.kind === 'eqn' || e.kind === 'derive').map((e) => e.id)])
const where = (c) => `ch.${c.n} ${c.id}`
for (const { c, kind, id } of events) {
  if ((kind === 'sym' && !symbols.has(id)) || (['eqn', 'derive', 'eqr', 'eqi'].includes(kind) && !equations.has(id)) || (kind === 'problem' && !problems.has(id)) || (kind.startsWith('fig') && !figures.has(id))) {
    errors.push(`${where(c)}: unknown ${kind} id "${id}"`)
    continue
  }
  if (kind === 'eqn' || kind === 'derive') {
    const missing = (equations.get(id).derivedFrom ?? []).filter((d) => !shown.has(d))
    if (kind === 'derive' && missing.length)
      errors.push(`${where(c)}: \\derive{${id}} but ${missing.join(', ')} not displayed before it${missing.some((d) => allShown.has(d)) ? ' (comes later)' : ''}`)
    if (!shown.has(id)) {
      // Stated as an experimental law before its ancestors: allowed if \derive follows later.
      if (missing.length && kind === 'eqn') pending.set(id, { c, missing })
      shown.set(id, c.n)
    }
    if (kind === 'derive' && !missing.length) pending.delete(id)
  } else if (kind === 'eqr') {
    if (!allShown.has(id)) errors.push(`${where(c)}: \\eqr{${id}} but ${id} is displayed nowhere`)
    else if (!shown.has(id)) warnings.push(`${where(c)}: \\eqr{${id}} refers forward`)
  } else if (kind === 'problem') {
    for (const s of problems.get(id).steps ?? []) if (s.eq && !shown.has(s.eq)) errors.push(`${where(c)}: problem ${id} uses ${s.eq}, not displayed before it${allShown.has(s.eq) ? ' (it comes later)' : ''}`)
  }
}

for (const [id, { c, missing }] of pending)
  errors.push(`${where(c)}: ${id} is stated before ${missing.join(', ')} and never derived afterwards (add \\derive{${id}} once they are displayed)`)
for (const w of warnings) console.log(`warning: ${w}`)
for (const e of errors) console.log(`error: ${e}`)
console.log(`${chapters.filter((c) => existsSync(join(BOOK, c.file))).length} chapter files, ${allShown.size} equations displayed, ${errors.length} errors, ${warnings.length} warnings`)
process.exit(errors.length ? 1 : 0)
