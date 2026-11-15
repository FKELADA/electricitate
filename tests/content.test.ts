// Consistency rules for the whole encyclopedia. `npm test` fails if any is broken.
//
// The notation rule: every symbol is defined once in content/symbols/, with one meaning;
// every equation uses only registered symbols; every formulation other than a canonical
// law or a definition names the registered equations it is developed from.
import katex from 'katex'
import { evaluate, parse, unit, type MathNode, type Unit } from 'mathjs'
import { describe, expect, it } from 'vitest'
import { content, problemEquations, splitVar, symbolFor } from '../src/lib/content'
import { constantsScope, equationNames, exprToTex, symbolLatex } from '../src/lib/math'
import { defaultGivens, randomGivens, runProblem } from '../src/lib/problem'
import { extractRefs } from '../src/lib/refs'
import { existsSync } from 'node:fs'
import { LAB, LABS } from '../src/labs/registry'

const { symbols, equations, pages, problems, planned, parts } = content
const PAGE_TYPES = ['person', 'event', 'concept', 'law', 'device', 'method', 'phenomenon']
const LINK_TYPES = ['derives-from', 'prerequisite-for', 'generalises', 'special-case-of', 'discovered-by', 'led-to', 'contemporary-of', 'used-in', 'explains', 'related']
const pageExists = (id: string) => content.page.has(id) || content.plannedById.has(id)

function variables(expr: string): string[] {
  const out = new Set<string>()
  parse(expr).traverse((n: MathNode, _path: string, parent: MathNode | null) => {
    if (n.type === 'SymbolNode' && !(parent?.type === 'FunctionNode' && (parent as unknown as { fn: MathNode }).fn === n))
      out.add((n as unknown as { name: string }).name)
  })
  out.delete('pi')
  return [...out]
}

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

const strictTex = (latex: string) => katex.renderToString(latex, { throwOnError: true, strict: 'ignore' })

describe('LaTeX', () => {
  it('every symbol, equation, derivation step and solved form typesets', () => {
    for (const s of symbols) expect(() => strictTex(s.latex), s.id).not.toThrow()
    for (const s of symbols) for (const a of s.aliases ?? []) expect(() => strictTex(a.latex), `${s.id} alias`).not.toThrow()
    for (const e of equations) {
      expect(() => strictTex(e.latex), e.id).not.toThrow()
      for (const st of e.derivation ?? []) expect(() => strictTex(st.latex), `${e.id} step`).not.toThrow()
      for (const [k, expr] of Object.entries(e.solve ?? {}))
        expect(() => strictTex(`${symbolLatex(k)} = ${exprToTex(expr, equationNames(e))}`), `${e.id} solved for ${k}`).not.toThrow()
    }
  })
  it('every step of every worked solution typesets', () => {
    for (const p of problems) {
      const run = runProblem(p, defaultGivens(p))
      for (const s of run.steps)
        for (const t of [s.eqLatex, s.symbolic, s.numeric, s.result]) if (t) expect(() => strictTex(t), `${p.id} step ${s.index}: ${t}`).not.toThrow()
    }
  })
})

describe('registry ids', () => {
  it('are unique across pages, equations, problems and labs (graph nodes and links share one namespace)', () => {
    const ids = [...equations, ...pages, ...problems, ...planned, ...LABS].map((x) => x.id)
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
    expect(dupes).toEqual([])
  })
})

describe('symbols', () => {
  it('have unique ids', () => {
    const ids = symbols.map((s) => s.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })
  it('each notation has exactly one meaning', () => {
    const latex = symbols.map((s) => s.latex.replace(/\s+/g, ''))
    const clashes = symbols.filter((_, i) => latex.indexOf(latex[i]) !== i).map((s) => s.id)
    expect(clashes).toEqual([])
  })
  it('have parseable SI units and valid pages', () => {
    for (const s of symbols) {
      if (s.unit) expect(() => unit(1, s.unit), s.id).not.toThrow()
      if (s.page) expect(pageExists(s.page), `${s.id} -> ${s.page}`).toBe(true)
    }
  })
})

describe('equations', () => {
  for (const eq of equations) {
    describe(eq.id, () => {
      it('uses registered symbols, visible in its LaTeX', () => {
        for (const s of eq.symbols) {
          const sym = symbolFor(s)
          expect(sym, `unknown symbol ${s}`).toBeDefined()
          expect(eq.latex.replace(/\s+/g, ''), `${s} (${sym!.latex}) not in LaTeX`).toContain(sym!.latex.replace(/\s+/g, ''))
        }
      })

      it('names what it is developed from', () => {
        if (['derived', 'model', 'solution'].includes(eq.form)) expect(eq.derivedFrom?.length, 'derivedFrom is required').toBeGreaterThan(0)
        else if (!eq.derivedFrom?.length) expect(['canonical', 'definition']).toContain(eq.form)
        for (const parent of eq.derivedFrom ?? []) expect(content.equation.has(parent), parent).toBe(true)
        for (const step of eq.derivation ?? [])
          for (const u of step.uses ?? []) expect(eq.derivedFrom ?? [], `step uses ${u}`).toContain(u)
        if (eq.page) expect(pageExists(eq.page), eq.page).toBe(true)
      })

      it('has no derivation cycle', () => {
        const visit = (id: string, path: string[]): void => {
          expect(path, `cycle ${[...path, id].join(' -> ')}`).not.toContain(id)
          for (const p of content.equation.get(id)?.derivedFrom ?? []) visit(p, [...path, id])
        }
        visit(eq.id, [])
      })

      if (!eq.relation) return
      const rel = eq.relation
      const solve = eq.solve ?? {}

      it('live form only uses its own symbols', () => {
        expect(Object.keys(solve).length, 'a live equation needs solved forms').toBeGreaterThan(0)
        const allowed = new Set(eq.symbols)
        for (const expr of [rel.lhs, rel.rhs, ...Object.values(solve)])
          for (const v of variables(expr)) expect(allowed.has(v), `${v} in "${expr}"`).toBe(true)
        for (const k of Object.keys(solve)) expect(eq.symbols).toContain(k)
      })

      it('is dimensionally consistent', () => {
        const scope: Record<string, Unit | number> = {}
        for (const s of eq.symbols) {
          const sym = symbolFor(s)!
          const v = sym.value ?? 0.7
          scope[s] = sym.unit ? unit(v, sym.unit) : v
        }
        const l = evaluate(rel.lhs, scope) as Unit | number
        const r = evaluate(rel.rhs, scope) as Unit | number
        const dimless = (x: Unit | number) => typeof x === 'number' || (x as Unit).equalBase(unit(1, 'm/m'))
        if (typeof l === 'number' || typeof r === 'number') expect(dimless(l) && dimless(r), `${String(l)} vs ${String(r)}`).toBe(true)
        else expect((l as Unit).equalBase(r as Unit), `${String(l)} vs ${String(r)}`).toBe(true)
      })

      it('solved forms agree with the relation', () => {
        const rand = seeded(eq.id.length * 7919 + 13)
        const consts = constantsScope()
        const [primary] = Object.keys(solve)
        for (let trial = 0; trial < 20; trial++) {
          const values: Record<string, number> = {}
          for (const s of eq.symbols) {
            if (consts[s] !== undefined || s === primary) continue
            const [lo, hi] = symbolFor(s)!.sample ?? [0.5, 5]
            values[s] = lo + rand() * (hi - lo)
          }
          values[primary] = evaluate(solve[primary], { ...consts, ...values })
          const scope = { ...consts, ...values }
          const l = evaluate(rel.lhs, scope) as number
          const r = evaluate(rel.rhs, scope) as number
          expect(Math.abs(l - r), `relation residual, trial ${trial}`).toBeLessThanOrEqual(1e-9 * Math.max(Math.abs(l), Math.abs(r), 1e-30))
          for (const [unknown, expr] of Object.entries(solve)) {
            const others = { ...scope }
            delete others[unknown]
            const got = evaluate(expr, others) as number
            expect(Math.abs(got - values[unknown]), `${unknown} round trip, trial ${trial}`).toBeLessThanOrEqual(1e-6 * Math.abs(values[unknown]) + 1e-12)
          }
        }
      })
    })
  }
})

describe('pages', () => {
  for (const page of pages) {
    it(`${page.id} is well formed and every reference resolves`, () => {
      expect(content.part.has(page.part), `part ${page.part}`).toBe(true)
      expect(PAGE_TYPES).toContain(page.type)
      expect(page.title && page.summary).toBeTruthy()
      for (const l of page.links ?? []) {
        expect(LINK_TYPES, l.to).toContain(l.type)
        expect(pageExists(l.to) || content.equation.has(l.to), `link ${l.to}`).toBe(true)
      }
      for (const p of page.prerequisites ?? []) expect(pageExists(p), `prerequisite ${p}`).toBe(true)
      for (const e of page.equations ?? []) expect(content.equation.has(e), `equation ${e}`).toBe(true)
      for (const p of page.problems ?? []) expect(content.problem.has(p), `problem ${p}`).toBe(true)
      for (const l of page.labs ?? []) expect(LAB.has(l), `lab ${l}`).toBe(true)
      const refs = extractRefs(page.body)
      for (const p of refs.pages) expect(pageExists(p) || content.problem.has(p), `[[${p}]]`).toBe(true)
      for (const e of refs.equations) expect(content.equation.has(e), `equation ${e}`).toBe(true)
      for (const s of refs.symbols) expect(content.symbol.has(s), `{{sym:${s}}}`).toBe(true)
      for (const p of refs.problems) expect(content.problem.has(p), `:::problem ${p}`).toBe(true)
      for (const l of refs.labs) expect(LAB.has(l), `:::lab ${l}`).toBe(true)
      for (const f of refs.figures) expect(content.figure.has(f), `:::figure ${f}`).toBe(true)
      if (page.portrait) expect(content.figure.get(page.portrait)?.kind, `portrait ${page.portrait}`).toBe('portrait')
    })
  }
  it('planned pages are well formed', () => {
    for (const p of planned) {
      expect(content.part.has(p.part), `${p.id} part`).toBe(true)
      expect(PAGE_TYPES, p.id).toContain(p.type)
      for (const l of p.links ?? []) expect(pageExists(l.to) || content.equation.has(l.to), `${p.id} -> ${l.to}`).toBe(true)
    }
  })
  it('there are four parts', () => expect(parts.map((p) => p.id)).toEqual(['genesis', 'electrification', 'modern', 'future']))
})

describe('figures', () => {
  const figures = content.figures
  it('have unique ids', () => {
    const ids = figures.map((f) => f.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })
  for (const f of figures) {
    it(`${f.id} is complete and its references resolve`, () => {
      expect(['portrait', 'photo', 'schematic', 'computed']).toContain(f.kind)
      expect(f.title && f.caption && f.alt, 'title, caption and alt text are required').toBeTruthy()
      if (f.kind === 'portrait' || f.kind === 'photo') {
        expect(f.file, 'image file').toBeTruthy()
        expect(existsSync(`public/${f.file}`), `public/${f.file}`).toBe(true)
        expect(f.credit?.artist && f.credit.license, 'credit: artist and licence').toBeTruthy()
        expect(f.credit?.source, 'credit: source URL').toMatch(/^https:\/\//)
      } else {
        expect(f.component, 'drawn figures need a component').toBeTruthy()
      }
      for (const s of f.symbols ?? []) expect(content.symbol.has(s), `symbol ${s}`).toBe(true)
      for (const e of f.equations ?? []) expect(content.equation.has(e), `equation ${e}`).toBe(true)
      const refs = extractRefs(f.caption)
      for (const s of refs.symbols) expect(content.symbol.has(s), `caption {{sym:${s}}}`).toBe(true)
      for (const e of refs.equations) expect(content.equation.has(e), `caption equation ${e}`).toBe(true)
    })
  }
  it('equations and problems point to existing figures', () => {
    for (const e of equations) if (e.figure) expect(content.figure.has(e.figure), `${e.id} -> ${e.figure}`).toBe(true)
    for (const p of problems) if (p.figure) expect(content.figure.has(p.figure), `${p.id} -> ${p.figure}`).toBe(true)
  })
})

describe('labs', () => {
  it('compute only with registered equations', () => {
    for (const l of LABS) for (const e of l.uses) expect(content.equation.has(e), `${l.id} uses ${e}`).toBe(true)
  })
})

describe('problems', () => {
  for (const p of problems) {
    describe(p.id, () => {
      it('uses registered symbols, and each step outputs the symbol it solves for', () => {
        expect(content.part.has(p.part)).toBe(true)
        for (const g of p.given) expect(content.symbol.has(g.symbol), g.symbol).toBe(true)
        for (const s of p.steps) {
          if (s.kind === 'note') continue
          expect(content.symbol.has(s.as.symbol), s.as.symbol).toBe(true)
          if (s.kind !== 'use') continue
          const eq = content.equation.get(s.eq)
          expect(eq, s.eq).toBeDefined()
          expect(eq!.solve?.[s.solveFor], `${s.eq} solved for ${s.solveFor}`).toBeDefined()
          expect(s.as.symbol, `step solving ${s.eq} for ${s.solveFor}`).toBe(splitVar(s.solveFor).symbol)
          for (const k of Object.keys(s.bind ?? {})) expect(eq!.symbols, `bind ${k}`).toContain(k)
        }
        for (const m of p.statement.matchAll(/\{\{(\w+)\}\}/g)) expect(p.given.map((g) => g.name)).toContain(m[1])
        if (p.lab) expect(LAB.has(p.lab), p.lab).toBe(true)
        expect(problemEquations(p).length).toBeGreaterThan(0)
      })

      it('solves with the default values and with random variants', () => {
        const check = (givens: Record<string, number>) => {
          const run = runProblem(p, givens)
          for (const q of p.questions) expect(Number.isFinite(run.values[q.answer]), `${q.label} ${q.answer}`).toBe(true)
          for (const s of run.steps) if (s.value !== undefined) expect(Number.isFinite(s.value), `step ${s.index}`).toBe(true)
        }
        check(defaultGivens(p))
        const rand = seeded(p.id.length * 104729 + 7)
        for (let i = 0; i < 25; i++) check(randomGivens(p, rand))
      })
    })
  }
})
