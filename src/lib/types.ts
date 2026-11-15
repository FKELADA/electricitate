// The content model. Everything on the site is built from four registries:
// parts, symbols, equations, problems, plus the Markdown pages.
// The rules that keep them consistent are enforced in tests/content.test.ts.

export type PartId = 'genesis' | 'electrification' | 'modern' | 'future'

export interface Part {
  id: PartId
  number: number
  title: string
  subtitle: string
  era: string
  summary: string
}

/** One entry of the notation registry. Every symbol used anywhere on the site is defined here, once. */
export interface SymbolDef {
  id: string
  latex: string
  name: string
  /** SI unit in mathjs syntax, used for dimensional checks ('' = dimensionless). */
  unit: string
  /** Unit shown to readers when it differs from the check unit (e.g. rad/s for angular speed). */
  displayUnit?: string
  kind?: 'scalar' | 'vector' | 'field'
  description?: string
  /** Same quantity, other notations found in the literature. */
  aliases?: { latex: string; where: string }[]
  /** Physical constant: fixed value, never an input. */
  value?: number
  /** Range used to draw random values in checks and problem variants. */
  sample?: [number, number]
  /** Page that explains the quantity. */
  page?: string
}

export type EquationForm =
  | 'canonical' // the base formulation of a law in this encyclopedia
  | 'definition' // defines a quantity
  | 'derived' // follows from other registered equations
  | 'model' // an approximate model, derived under stated assumptions
  | 'solution' // solution of a registered differential equation

export interface DerivationStep {
  latex: string
  why: string
  uses?: string[]
}

export interface EquationDef {
  id: string
  title: string
  latex: string
  form: EquationForm
  /** Symbol ids appearing in the equation. */
  symbols: string[]
  /** Required for 'derived', 'model' and 'solution': the equations this one is developed from. */
  derivedFrom?: string[]
  derivation?: DerivationStep[]
  assumptions?: string[]
  /** Why this formulation exists next to the canonical one (e.g. "the common textbook form"). */
  note?: string
  /** Page that introduces the equation. */
  page?: string
  /** Scalar relation lhs = rhs in mathjs syntax, using symbol ids as variables. Makes the equation live. */
  relation?: { lhs: string; rhs: string }
  /** Figure that illustrates the equation. */
  figure?: string
  /** Explicit solved forms, unknown symbol id -> mathjs expression of the others. */
  solve?: Record<string, string>
  history?: string
}

export type PageType = 'person' | 'event' | 'concept' | 'law' | 'device' | 'method' | 'phenomenon'

export type LinkType =
  | 'derives-from'
  | 'prerequisite-for'
  | 'generalises'
  | 'special-case-of'
  | 'discovered-by'
  | 'led-to'
  | 'contemporary-of'
  | 'used-in'
  | 'explains'
  | 'related'

export interface PageLink {
  to: string
  type: LinkType
  note?: string
}

export type FigureKind = 'portrait' | 'photo' | 'schematic' | 'computed'

/** A figure of the registry: an image file with its credit, or a drawing made from the figure kit. */
export interface FigureDef {
  id: string
  title: string
  kind: FigureKind
  /** Markdown, may use {{sym:id}}. */
  caption: string
  alt: string
  /** Image under public/, e.g. figures/portraits/michael-faraday.jpg. */
  file?: string
  credit?: { artist: string; date?: string; license: string; source: string }
  /** Drawn figure: component id in src/figures/index.tsx. */
  component?: string
  /** Registered symbols the drawing labels. */
  symbols?: string[]
  /** Registered equations the drawing illustrates or computes with. */
  equations?: string[]
}

export interface PageMeta {
  id: string
  title: string
  type: PageType
  part: PartId
  year?: number
  years?: string
  summary: string
  prerequisites?: string[]
  links?: PageLink[]
  equations?: string[]
  problems?: string[]
  labs?: string[]
  /** Figure shown in the page header (portraits of people). */
  portrait?: string
}

export interface Page extends PageMeta {
  body: string
}

/** Page announced in the outline but not written yet. Shown faded in the graph. */
export interface PlannedPage {
  id: string
  title: string
  type: PageType
  part: PartId
  year?: number
  links?: PageLink[]
}

export interface Quantity {
  /** Local name, used in expressions inside the problem. */
  name: string
  symbol: string
  sub?: string
}

export interface GivenQuantity extends Quantity {
  value: number
  /** Random variant range [min, max, step?]. Omit to keep the value fixed. */
  random?: [number, number, number?]
  /** Unit the reader sees in the statement, e.g. cm (the value stays in SI). */
  show?: string
}

export type ProblemStep =
  | {
      kind: 'use'
      text: string
      eq: string
      solveFor: string
      /** Equation symbol id -> local expression. Unbound symbols are taken by local name = symbol id. */
      bind?: Record<string, string>
      as: Quantity
    }
  | {
      kind: 'define'
      text: string
      /** Geometry or bookkeeping, not physics: a plain expression of local quantities. */
      expr: string
      latex: string
      as: Quantity
    }
  | { kind: 'note'; text: string }

export interface ProblemQuestion {
  label: string
  ask: string
  answer: string
  /** Relative tolerance, default 0.02. */
  tolerance?: number
  /** Compare absolute values (sign given separately in the text). */
  magnitude?: boolean
  hints?: string[]
  mistakes?: { expr: string; message: string }[]
}

export type ProblemKind = 'direct' | 'inverse' | 'multi-law' | 'estimation' | 'real-case' | 'historical'

export interface ProblemDef {
  id: string
  title: string
  kind: ProblemKind
  difficulty: 1 | 2 | 3
  minutes?: number
  part: PartId
  statement: string
  given: GivenQuantity[]
  questions: ProblemQuestion[]
  steps: ProblemStep[]
  checks?: string[]
  whatIf?: string
  lab?: string
  figure?: string
}
