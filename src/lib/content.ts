// Loads the content/ folder at build time (Vite glob imports) and indexes it.
import yaml from 'js-yaml'
import type {
  EquationDef,
  FigureDef,
  Page,
  PageMeta,
  Part,
  PlannedPage,
  ProblemDef,
  SymbolDef,
} from './types'

const raw = (files: Record<string, unknown>) => Object.entries(files).map(([path, text]) => ({ path, text: text as string }))

const yamlFiles = (files: Record<string, unknown>) => raw(files).flatMap(({ text }) => (yaml.load(text) as unknown[]) ?? [])

const parts = yaml.load(
  raw(import.meta.glob('/content/parts.yaml', { query: '?raw', import: 'default', eager: true }))[0].text,
) as Part[]

const symbols = yamlFiles(
  import.meta.glob('/content/symbols/*.yaml', { query: '?raw', import: 'default', eager: true }),
) as SymbolDef[]

const equations = yamlFiles(
  import.meta.glob('/content/equations/*.yaml', { query: '?raw', import: 'default', eager: true }),
) as EquationDef[]

const problems = raw(
  import.meta.glob('/content/problems/*.yaml', { query: '?raw', import: 'default', eager: true }),
).map(({ text }) => yaml.load(text) as ProblemDef)

const figures = yamlFiles(
  import.meta.glob('/content/figures/*.yaml', { query: '?raw', import: 'default', eager: true }),
) as FigureDef[]

const planned = yamlFiles(
  import.meta.glob('/content/outline.yaml', { query: '?raw', import: 'default', eager: true }),
) as PlannedPage[]

export function parseFrontmatter(text: string): { meta: Record<string, unknown>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text)
  if (!m) return { meta: {}, body: text }
  return { meta: (yaml.load(m[1]) as Record<string, unknown>) ?? {}, body: m[2] }
}

const pages: Page[] = raw(
  import.meta.glob('/content/pages/**/*.md', { query: '?raw', import: 'default', eager: true }),
).map(({ path, text }) => {
  const { meta, body } = parseFrontmatter(text)
  const id = path.split('/').pop()!.replace(/\.md$/, '')
  return { ...(meta as unknown as PageMeta), id, body }
})

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]))

export const content = {
  parts: parts.sort((a, b) => a.number - b.number),
  symbols,
  equations,
  problems,
  pages,
  figures,
  figure: byId(figures),
  planned: planned.filter((p) => !pages.some((w) => w.id === p.id)),
  part: byId(parts),
  symbol: byId(symbols),
  equation: byId(equations),
  problem: byId(problems),
  page: byId(pages),
  plannedById: byId(planned),
}

export type Content = typeof content

/**
 * Equation variables are symbol ids, or indexed symbol ids for several instances of the
 * same quantity: `charge_1`, `charge_2` are both the registered symbol `charge` (q₁, q₂).
 */
export function splitVar(name: string): { symbol: string; sub?: string } {
  if (content.symbol.has(name)) return { symbol: name }
  const m = /^(.+?)_(\w+)$/.exec(name)
  if (m && content.symbol.has(m[1])) return { symbol: m[1], sub: m[2] }
  return { symbol: name }
}

export function symbolFor(name: string): SymbolDef | undefined {
  return content.symbol.get(splitVar(name).symbol)
}

/** Equations that an equation is developed from, transitively, down to canonical forms and definitions. */
export function derivationAncestors(id: string, seen = new Set<string>()): string[] {
  const eq = content.equation.get(id)
  for (const parent of eq?.derivedFrom ?? []) {
    if (seen.has(parent)) continue
    seen.add(parent)
    derivationAncestors(parent, seen)
  }
  return [...seen]
}

export function derivedChildren(id: string): EquationDef[] {
  return content.equations.filter((e) => e.derivedFrom?.includes(id))
}

/** Equations a problem relies on, from its steps. */
export function problemEquations(p: ProblemDef): string[] {
  return [...new Set(p.steps.flatMap((s) => (s.kind === 'use' ? [s.eq] : [])))]
}

export function pagesUsingEquation(id: string): Page[] {
  return content.pages.filter((p) => p.equations?.includes(id) || content.equation.get(id)?.page === p.id)
}

export function problemsUsingEquation(id: string): ProblemDef[] {
  return content.problems.filter((p) => problemEquations(p).includes(id))
}

export function titleOf(id: string): string {
  return (
    content.page.get(id)?.title ??
    content.plannedById.get(id)?.title ??
    content.equation.get(id)?.title ??
    content.problem.get(id)?.title ??
    id
  )
}

/**
 * Year used to order a page. An undated page (a concept, a circuit) comes just after the latest page it
 * derives from or requires, so it sits where a reader needs it; dates are never invented for display.
 */
const sortYears = new Map<string, number>()
export function sortYear(id: string, seen = new Set<string>()): number {
  if (sortYears.has(id)) return sortYears.get(id)!
  const meta = content.page.get(id) ?? content.plannedById.get(id)
  if (!meta) return 9999
  if (meta.year !== undefined) return meta.year
  if (seen.has(id)) return 9999
  seen.add(id)
  const before = [
    ...(meta.links ?? []).filter((l) => l.type === 'derives-from' || l.type === 'special-case-of').map((l) => l.to),
    ...((meta as { prerequisites?: string[] }).prerequisites ?? []),
  ]
  const years = before.map((b) => sortYear(b, seen)).filter((y) => y < 9999)
  const y = years.length ? Math.max(...years) + 0.5 : 9999
  sortYears.set(id, y)
  return y
}

/** Contents order of a part: by year (see sortYear), then by title. */
export function byYear<T extends { id: string; title: string }>(a: T, b: T): number {
  return sortYear(a.id) - sortYear(b.id) || a.title.localeCompare(b.title)
}

/** Reading order of the written pages: Part I to Part IV, each in its contents order. */
export const readingOrder: Page[] = content.parts.flatMap((p) => content.pages.filter((pg) => pg.part === p.id).sort(byYear))
