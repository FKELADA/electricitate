// Runs a worked problem: every physics step solves a registered equation, so a problem
// can only use the notation and the formulations of the registry.
import { parse, type MathNode } from 'mathjs'
import { content, symbolFor } from './content'
import { constantsScope, displayUnit, evalExpr, formatTex, quantityLatex, symbolLatex } from './math'
import type { GivenQuantity, ProblemDef, Quantity } from './types'

export interface StepResult {
  index: number
  text: string
  eq?: string
  /** Registered equation as written in the registry. */
  eqLatex?: string
  /** Rearranged and substituted forms. */
  symbolic?: string
  numeric?: string
  result?: string
  value?: number
  as?: Quantity
}

export interface RunResult {
  values: Record<string, number>
  steps: StepResult[]
  quantities: Record<string, Quantity>
}

const isSymbol = (n: MathNode): n is MathNode & { name: string } => n.type === 'SymbolNode'

/** Replace equation symbols by their bound local expressions. */
function substituteBindings(expr: string, bind: Record<string, string>): MathNode {
  return parse(expr).transform((n) => {
    if (isSymbol(n) && bind[n.name] !== undefined) return parse(`(${bind[n.name]})`)
    return n
  })
}

/** The expression with every quantity replaced by its value and unit. */
function numericTex(node: MathNode, values: Record<string, number>, quantities: Record<string, Quantity>): string {
  return node.toTex({
    parenthesis: 'auto',
    implicit: 'hide',
    handler: (n: MathNode) => {
      if (!isSymbol(n)) return undefined
      if (n.name in values) {
        const tex = formatTex(values[n.name], quantityUnit(quantities[n.name]))
        return values[n.name] < 0 ? `\\left(${tex}\\right)` : `{${tex}}`
      }
      const c = symbolFor(n.name)
      if (c?.value !== undefined) return `{${formatTex(c.value, c.unit)}}`
      return undefined
    },
  })
}

export function quantityUnit(q: Quantity) {
  return displayUnit(q.symbol)
}

export function defaultGivens(p: ProblemDef): Record<string, number> {
  return Object.fromEntries(p.given.map((g) => [g.name, g.value]))
}

/** New random values for the givens that allow it, rounded to their step. */
export function randomGivens(p: ProblemDef, rand = Math.random): Record<string, number> {
  const out: Record<string, number> = {}
  for (const g of p.given) out[g.name] = g.random ? draw(g, rand) : g.value
  return out
}

function draw(g: GivenQuantity, rand: () => number) {
  const [min, max, step] = g.random!
  const v = min + rand() * (max - min)
  if (!step) return Number(v.toPrecision(2))
  return Number((Math.round(v / step) * step).toPrecision(12))
}

export function runProblem(p: ProblemDef, givens: Record<string, number>): RunResult {
  const values: Record<string, number> = { ...givens }
  const quantities: Record<string, Quantity> = Object.fromEntries(p.given.map((g) => [g.name, g]))
  const steps: StepResult[] = []
  const names = () => Object.fromEntries(Object.entries(quantities).map(([k, q]) => [k, quantityLatex(q)]))

  p.steps.forEach((s, index) => {
    if (s.kind === 'note') {
      steps.push({ index, text: s.text })
      return
    }
    if (s.kind === 'define') {
      const value = evalExpr(s.expr, values)
      values[s.as.name] = value
      quantities[s.as.name] = s.as
      steps.push({
        index,
        text: s.text,
        symbolic: `${quantityLatex(s.as)} = ${s.latex}`,
        numeric: `${quantityLatex(s.as)} = ${numericTex(parse(s.expr), values, quantities)}`,
        result: `${quantityLatex(s.as)} = ${formatTex(value, quantityUnit(s.as))}`,
        value,
        as: s.as,
      })
      return
    }
    const eq = content.equation.get(s.eq)
    if (!eq) throw new Error(`${p.id}: unknown equation ${s.eq}`)
    const solved = eq.solve?.[s.solveFor]
    if (!solved) throw new Error(`${p.id}: ${s.eq} cannot be solved for ${s.solveFor}`)
    const consts = constantsScope()
    const bind: Record<string, string> = {}
    for (const sym of eq.symbols) {
      if (sym === s.solveFor || consts[sym] !== undefined) continue
      bind[sym] = s.bind?.[sym] ?? sym
    }
    const node = substituteBindings(solved, bind)
    const value = evalExpr(node.toString(), values)
    const local = names()
    const symbolic = node.toTex({
      parenthesis: 'auto',
      implicit: 'hide',
      handler: (n: MathNode) => {
        if (!isSymbol(n)) return undefined
        const l = local[n.name] ?? (symbolFor(n.name) ? symbolLatex(n.name) : undefined)
        return l === undefined ? undefined : `{${l}}`
      },
    })
    const numeric = numericTex(node, values, quantities)
    values[s.as.name] = value
    quantities[s.as.name] = s.as
    steps.push({
      index,
      text: s.text,
      eq: eq.id,
      eqLatex: eq.latex,
      symbolic: `${quantityLatex(s.as)} = ${symbolic}`,
      numeric: `${quantityLatex(s.as)} = ${numeric}`,
      result: `${quantityLatex(s.as)} = ${formatTex(value, quantityUnit(s.as))}`,
      value,
      as: s.as,
    })
  })
  return { values, steps, quantities }
}

export function checkAnswer(
  p: ProblemDef,
  qIndex: number,
  run: RunResult,
  answerSI: number,
): { ok: boolean; message?: string } {
  const q = p.questions[qIndex]
  const expected = run.values[q.answer]
  const tol = q.tolerance ?? 0.02
  const a = q.magnitude ? Math.abs(answerSI) : answerSI
  const e = q.magnitude ? Math.abs(expected) : expected
  const close = (x: number, y: number) => Math.abs(x - y) <= tol * Math.max(Math.abs(y), 1e-300)
  if (close(a, e)) return { ok: true }
  if (!q.magnitude && close(-a, e)) return { ok: false, message: 'Right size, wrong sign: check the direction (Lenz).' }
  for (const m of q.mistakes ?? []) {
    const wrong = evalExpr(m.expr, run.values)
    if (close(q.magnitude ? Math.abs(a) : a, q.magnitude ? Math.abs(wrong) : wrong)) return { ok: false, message: m.message }
  }
  for (const f of [10, 100, 1000]) {
    if (close(a * f, e) || close(a / f, e)) return { ok: false, message: `Off by a factor of ${f}: check your units and prefixes.` }
  }
  return { ok: false }
}

/** Fill {{name}} placeholders of a statement with formatted values (for plain rendering). */
export function statementParts(statement: string): ({ text: string } | { given: string })[] {
  const out: ({ text: string } | { given: string })[] = []
  let last = 0
  for (const m of statement.matchAll(/\{\{(\w+)\}\}/g)) {
    out.push({ text: statement.slice(last, m.index) })
    out.push({ given: m[1] })
    last = m.index! + m[0].length
  }
  out.push({ text: statement.slice(last) })
  return out
}
