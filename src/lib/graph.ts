// The knowledge graph: pages, planned pages, equations and problems, with typed edges.
import { content, problemEquations } from './content'
import type { LinkType, PageType, PartId } from './types'

export type NodeKind = 'page' | 'planned' | 'equation' | 'problem'
export type EdgeType = LinkType | 'states' | 'uses'

export interface GNode {
  id: string
  kind: NodeKind
  title: string
  part: PartId
  type?: PageType
  year?: number
}

export interface GEdge {
  source: string
  target: string
  type: EdgeType
  note?: string
}

export const EDGE_LABEL: Record<EdgeType, string> = {
  'derives-from': 'derives from',
  'prerequisite-for': 'prerequisite for',
  generalises: 'generalises',
  'special-case-of': 'special case of',
  'discovered-by': 'discovered by',
  'led-to': 'led to',
  'contemporary-of': 'contemporary of',
  'used-in': 'used in',
  explains: 'explains',
  related: 'related to',
  states: 'states',
  uses: 'uses',
}

/** How a relation reads from its target's side. */
export const EDGE_INVERSE: Record<EdgeType, string> = {
  'derives-from': 'leads to',
  'prerequisite-for': 'requires',
  generalises: 'generalised by',
  'special-case-of': 'general case of',
  'discovered-by': 'discovered',
  'led-to': 'came from',
  'contemporary-of': 'contemporary of',
  'used-in': 'uses',
  explains: 'explained by',
  related: 'related to',
  states: 'stated on',
  uses: 'used by',
}

/** Edge families, for colouring and filtering. */
export const EDGE_FAMILY: Record<EdgeType, 'logic' | 'learning' | 'history' | 'application' | 'formal'> = {
  'derives-from': 'logic',
  generalises: 'logic',
  'special-case-of': 'logic',
  explains: 'logic',
  'prerequisite-for': 'learning',
  'discovered-by': 'history',
  'led-to': 'history',
  'contemporary-of': 'history',
  'used-in': 'application',
  related: 'application',
  states: 'formal',
  uses: 'formal',
}

export const FAMILY_LABEL = {
  logic: 'Logic (derives, generalises)',
  learning: 'Learning path (prerequisites)',
  history: 'History (who, what led to what)',
  application: 'Applications',
  formal: 'Equations and problems',
} as const

function equationPart(id: string): PartId {
  const page = content.equation.get(id)?.page
  return content.page.get(page ?? '')?.part ?? content.plannedById.get(page ?? '')?.part ?? 'genesis'
}

function build() {
  const nodes: GNode[] = []
  const edges: GEdge[] = []
  for (const p of content.pages) nodes.push({ id: p.id, kind: 'page', title: p.title, part: p.part, type: p.type, year: p.year })
  for (const p of content.planned) nodes.push({ id: p.id, kind: 'planned', title: p.title, part: p.part, type: p.type, year: p.year })
  for (const e of content.equations) nodes.push({ id: e.id, kind: 'equation', title: e.title, part: equationPart(e.id) })
  for (const p of content.problems) nodes.push({ id: p.id, kind: 'problem', title: p.title, part: p.part })

  const ids = new Set(nodes.map((n) => n.id))
  const add = (e: GEdge) => {
    if (ids.has(e.source) && ids.has(e.target) && e.source !== e.target) edges.push(e)
  }
  for (const p of [...content.pages, ...content.planned]) {
    for (const l of p.links ?? []) add({ source: p.id, target: l.to, type: l.type, note: l.note })
  }
  for (const p of content.pages) {
    for (const pre of p.prerequisites ?? []) add({ source: pre, target: p.id, type: 'prerequisite-for' })
    const stated = new Set([...(p.equations ?? []), ...content.equations.filter((e) => e.page === p.id).map((e) => e.id)])
    for (const e of stated) add({ source: p.id, target: e, type: 'states' })
  }
  for (const e of content.equations) {
    for (const parent of e.derivedFrom ?? []) add({ source: e.id, target: parent, type: 'derives-from' })
    if (e.page && !content.page.has(e.page)) add({ source: e.page, target: e.id, type: 'states' })
  }
  for (const p of content.problems) for (const e of problemEquations(p)) add({ source: p.id, target: e, type: 'uses' })

  // Drop duplicate edges (same pair and type).
  const seen = new Set<string>()
  const unique = edges.filter((e) => {
    const k = `${e.source}|${e.target}|${e.type}`
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
  return { nodes, edges: unique }
}

export const graph = build()
export const nodeById = new Map(graph.nodes.map((n) => [n.id, n]))

export function neighbours(id: string) {
  const out: { edge: GEdge; other: GNode; outgoing: boolean }[] = []
  for (const e of graph.edges) {
    if (e.source === id) out.push({ edge: e, other: nodeById.get(e.target)!, outgoing: true })
    else if (e.target === id) out.push({ edge: e, other: nodeById.get(e.source)!, outgoing: false })
  }
  return out
}

export function nodeHref(n: { id: string; kind: NodeKind }) {
  if (n.kind === 'equation') return `#/eq/${n.id}`
  if (n.kind === 'problem') return `#/problem/${n.id}`
  return `#/page/${n.id}`
}

/** Shortest learning path between two nodes, following any edge in either direction. */
export function shortestPath(from: string, to: string): string[] | null {
  const adj = new Map<string, string[]>()
  for (const e of graph.edges) {
    adj.set(e.source, [...(adj.get(e.source) ?? []), e.target])
    adj.set(e.target, [...(adj.get(e.target) ?? []), e.source])
  }
  const prev = new Map<string, string>([[from, '']])
  const queue = [from]
  while (queue.length) {
    const cur = queue.shift()!
    if (cur === to) break
    for (const n of adj.get(cur) ?? []) {
      if (prev.has(n)) continue
      prev.set(n, cur)
      queue.push(n)
    }
  }
  if (!prev.has(to)) return null
  const path = [to]
  while (path[0] !== from) path.unshift(prev.get(path[0])!)
  return path
}
