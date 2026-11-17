// Evaluating, rearranging and typesetting registered equations.
import { compile, parse, type EvalFunction, type MathNode } from 'mathjs'
import { content, splitVar, symbolFor } from './content'
import type { EquationDef, Quantity } from './types'

export type Scope = Record<string, number>

/** Constants from the registry (mu0, g, ...) are available in every expression. */
export function constantsScope(): Scope {
  const s: Scope = {}
  for (const sym of content.symbols) if (sym.value !== undefined) s[sym.id] = sym.value
  return s
}

// Expressions are compiled once and reused: labs evaluate the same formula thousands of times.
const compiled = new Map<string, EvalFunction>()
let constants: Scope | null = null

export function evalExpr(expr: string, scope: Scope): number {
  let f = compiled.get(expr)
  if (!f) {
    f = compile(expr)
    compiled.set(expr, f)
  }
  constants ??= constantsScope()
  const v = f.evaluate({ ...constants, ...scope })
  return typeof v === 'number' ? v : Number(v)
}

/** Solve a registered equation for one of its symbols. */
export function solveEquation(eq: EquationDef, unknown: string, values: Scope): number {
  const expr = eq.solve?.[unknown]
  if (!expr) throw new Error(`${eq.id} has no solved form for ${unknown}`)
  return evalExpr(expr, values)
}

export function symbolLatex(id: string, sub?: string): string {
  // Indexed variables (charge_1) are the registered symbol with a subscript (q₁).
  const v = splitVar(id)
  if (v.sub !== undefined) return symbolLatex(v.symbol, sub ? `${v.sub},${sub}` : v.sub)
  const base = content.symbol.get(id)?.latex ?? `\\text{${id}}`
  if (!sub) return base
  // Merge with an existing subscript (U_\mathrm{s} + 0 -> U_{\mathrm{s},0}).
  const m = /^([A-Za-z\\]+?)_(.+)$/.exec(base)
  if (m) {
    const rest = m[2].startsWith('{') && m[2].endsWith('}') ? m[2].slice(1, -1) : m[2]
    return `${m[1]}_{${rest},${sub}}`
  }
  return `{${base}}_{${sub}}`
}

export function quantityLatex(q: Quantity): string {
  return symbolLatex(q.symbol, q.sub)
}

/** Typeset a mathjs expression, writing each variable with its registered notation. */
export function exprToTex(expr: string, names: Record<string, string>): string {
  const node = parse(expr)
  return node.toTex({
    parenthesis: 'auto',
    implicit: 'hide',
    handler: (n: MathNode) => {
      if (n.type === 'SymbolNode') {
        const name = (n as unknown as { name: string }).name
        // Braces keep "\cdot" from merging with the symbol ("\cdotA").
        if (names[name]) return `{${names[name]}}`
        if (symbolFor(name)) return `{${symbolLatex(name)}}`
      }
      return undefined
    },
  })
}

/** Names map for an equation's own symbols. */
export function equationNames(eq: EquationDef): Record<string, string> {
  return Object.fromEntries(eq.symbols.map((s) => [s, symbolLatex(s)]))
}

// ---------- numbers and units ----------

const PREFIXES: [number, string][] = [
  [1e9, 'G'],
  [1e6, 'M'],
  [1e3, 'k'],
  [1, ''],
  [1e-3, 'm'],
  [1e-6, '\\mu '],
  [1e-9, 'n'],
]
const PREFIXABLE = new Set(['V', 'A', 'Wb', 'H', 'F', 's', 'T', 'W', 'J', 'ohm', 'N', 'C', 'S', 'Hz', 'Wb/s', 'A/s', 'm'])

export function unitTex(unit: string): string {
  if (!unit) return ''
  return unit
    .split(/(\*|\/|\^-?\d+|\s+)/)
    .filter((t) => t.trim())
    .map((t) => {
      if (t === '*') return '\\,'
      if (t === '/') return '/'
      if (t.startsWith('^')) return `^{${t.slice(1)}}`
      if (t === 'ohm') return '\\Omega'
      if (t === 'deg') return '^\\circ'
      return `\\mathrm{${t}}`
    })
    .join('')
}

function sig(x: number, digits = 3): string {
  if (x === 0) return '0'
  const s = Number(x.toPrecision(digits)).toString()
  return s.includes('e') ? Number(x).toExponential(digits - 1) : s
}

/** Format a value in its unit, with an engineering prefix when it helps. LaTeX output. */
export function formatTex(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return '\\text{—}'
  const abs = Math.abs(value)
  if (unit && PREFIXABLE.has(unit) && abs !== 0) {
    for (const [f, p] of PREFIXES) {
      if (abs >= f * 0.9995) {
        const pref = p === '' ? '' : p
        const u = unit === 'ohm' ? '\\Omega' : `\\mathrm{${unit}}`
        return `${sig(value / f, digits)}\\,${pref ? (pref.startsWith('\\') ? pref : `\\mathrm{${pref}}`) : ''}${u}`
      }
    }
  }
  const u = unitTex(unit)
  let num: string
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e5)) {
    const e = Math.floor(Math.log10(abs))
    num = `${sig(value / 10 ** e, digits)}\\times10^{${e}}`
  } else num = sig(value, digits)
  return u ? `${num}\\,${u}` : num
}

/** Plain-text version of formatTex, for inputs and titles. */
export function formatPlain(value: number, unit: string): string {
  return formatTex(value, unit)
    .replace(/\\,/g, ' ')
    .replace(/\\times10\^\{(-?\d+)\}/g, 'e$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\mu /g, 'µ')
    .replace(/[{}^]/g, '')
}

export const INPUT_PREFIXES: { label: string; factor: number }[] = [
  { label: 'G', factor: 1e9 },
  { label: 'M', factor: 1e6 },
  { label: 'k', factor: 1e3 },
  { label: '', factor: 1 },
  { label: 'm', factor: 1e-3 },
  { label: 'µ', factor: 1e-6 },
  { label: 'n', factor: 1e-9 },
]

/** Plain-text unit for UI labels. */
export function unitLabel(unit: string) {
  return unit.replace(/\bohm\b/g, 'Ω').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·')
}

export function canPrefix(unit: string) {
  return PREFIXABLE.has(unit)
}

export function displayUnit(symbolId: string): string {
  const s = symbolFor(symbolId)
  return s?.displayUnit ?? s?.unit ?? ''
}

/** Value expressed in a display unit (cm, deg, ...) from SI, and back. */
const SHOW: Record<string, number> = { cm2: 1e-4, MHz: 1e6, uT: 1e-6, nC: 1e-9, cm: 1e-2, mm: 1e-3, km: 1e3, deg: Math.PI / 180, ms: 1e-3, mH: 1e-3, uF: 1e-6, kA: 1e3, kV: 1e3, mT: 1e-3, 'mH/km': 1e-6, 'nF/km': 1e-12, 'ohm/km': 1e-3, rpm: 1 / 60, uH: 1e-6, pF: 1e-12, mm2: 1e-6, h: 3600, min: 60, MW: 1e6, kW: 1e3, kWh: 3.6e6, GW: 1e9, MVA: 1e6, Mvar: 1e6, kVA: 1e3, '%': 0.01, mHz: 1e-3, 'GW/Hz': 1e9, 'MW/Hz': 1e6, 'rad/km': 1e-3, kNm: 1e3, kHz: 1e3, us: 1e-6, mV: 1e-3, Ah: 3600, MWh: 3.6e9, GVA: 1e9, GWh: 3.6e12, TWh: 3.6e15, GHz: 1e9 }
export function toShown(si: number, show?: string) {
  return show && SHOW[show] ? si / SHOW[show] : si
}
export function fromShown(v: number, show?: string) {
  return show && SHOW[show] ? v * SHOW[show] : v
}
export function showTex(show: string) {
  if (show === 'uF') return '\\mu\\mathrm{F}'
  if (show === 'deg') return '^\\circ'
  if (show === 'uT') return '\\mu\\mathrm{T}'
  if (show === 'cm2') return '\\mathrm{cm}^2'
  if (show === 'mm2') return '\\mathrm{mm}^2'
  if (show === 'uH') return '\\mu\\mathrm{H}'
  if (show === 'nF/km') return '\\mathrm{nF/km}'
  if (show === 'ohm/km') return '\\Omega/\\mathrm{km}'
  if (show === 'rpm') return '\\mathrm{rpm}'
  if (show === '%') return '\\%'
  if (show === 'us') return '\\mu\\mathrm{s}'
  if (show === 'Ah') return '\\mathrm{A\\,h}'
  if (show === 'MWh') return '\\mathrm{MW\\,h}'
  if (show === 'kNm') return '\\mathrm{kN\\,m}'
  return unitTex(show)
}
