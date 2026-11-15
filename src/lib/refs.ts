// Authoring syntax inside page bodies (see docs/AUTHORING.md):
//   [[page-id]] or [[page-id|text]]        link to a page (written or planned)
//   [[eq:equation-id]] or [[eq:id|text]]   link to an equation
//   {{sym:symbol-id}}                      a registered symbol, typeset
//   {{eq:equation-id}}                     a registered equation, typeset inline
//   :::equation id / :::problem id / :::lab id / :::figure id   embedded blocks (one line)
//   :::proof Title  ...  :::                         collapsible derivation

export type Block =
  | { kind: 'markdown'; text: string }
  | { kind: 'equation'; id: string }
  | { kind: 'problem'; id: string }
  | { kind: 'lab'; id: string }
  | { kind: 'figure'; id: string }
  | { kind: 'proof'; title: string; text: string }

export interface Section {
  title: string
  /** Formalisation sections are hidden in story mode. */
  math: boolean
  blocks: Block[]
}

const MATH_SECTIONS = /^(formalisation|formalization|mathematics|derivation)/i

export function parseBlocks(body: string): Block[] {
  const blocks: Block[] = []
  const lines = body.split(/\r?\n/)
  let buf: string[] = []
  const flush = () => {
    if (buf.join('').trim()) blocks.push({ kind: 'markdown', text: buf.join('\n') })
    buf = []
  }
  for (let i = 0; i < lines.length; i++) {
    const m = /^:::(equation|problem|lab|figure|proof)\s*(.*)$/.exec(lines[i].trim())
    if (!m) {
      buf.push(lines[i])
      continue
    }
    flush()
    const [, kind, arg] = m
    if (kind === 'proof') {
      const inner: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== ':::') inner.push(lines[i++])
      blocks.push({ kind: 'proof', title: arg.trim() || 'Derivation', text: inner.join('\n') })
    } else blocks.push({ kind, id: arg.trim() } as Block)
  }
  flush()
  return blocks
}

/** Split a page body on its level-2 headings. */
export function parseSections(body: string): Section[] {
  const parts = body.split(/^## +/m)
  const sections: Section[] = []
  if (parts[0].trim()) sections.push({ title: '', math: false, blocks: parseBlocks(parts[0]) })
  for (const part of parts.slice(1)) {
    const nl = part.indexOf('\n')
    const title = (nl < 0 ? part : part.slice(0, nl)).trim()
    sections.push({ title, math: MATH_SECTIONS.test(title), blocks: parseBlocks(nl < 0 ? '' : part.slice(nl + 1)) })
  }
  return sections
}

export interface Refs {
  pages: string[]
  equations: string[]
  symbols: string[]
  problems: string[]
  labs: string[]
  figures: string[]
}

export function extractRefs(body: string): Refs {
  const refs: Refs = { pages: [], equations: [], symbols: [], problems: [], labs: [], figures: [] }
  for (const m of body.matchAll(/\[\[(eq:)?([\w-]+)(\\?\|[^\]]*)?\]\]/g)) (m[1] ? refs.equations : refs.pages).push(m[2])
  for (const m of body.matchAll(/\{\{(sym|eq):([\w-]+)\}\}/g)) (m[1] === 'sym' ? refs.symbols : refs.equations).push(m[2])
  for (const b of parseBlocks(body)) {
    if (b.kind === 'equation') refs.equations.push(b.id)
    if (b.kind === 'problem') refs.problems.push(b.id)
    if (b.kind === 'lab') refs.labs.push(b.id)
    if (b.kind === 'figure') refs.figures.push(b.id)
    if (b.kind === 'proof') {
      const inner = extractRefs(b.text)
      refs.pages.push(...inner.pages)
      refs.equations.push(...inner.equations)
      refs.symbols.push(...inner.symbols)
      refs.figures.push(...inner.figures)
      refs.problems.push(...inner.problems)
      refs.labs.push(...inner.labs)
    }
  }
  return refs
}
