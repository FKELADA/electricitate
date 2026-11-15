// Force-directed views of the knowledge graph (whole constellation and local neighbourhoods).
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationNodeDatum } from 'd3-force'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { content } from '../lib/content'
import { EDGE_FAMILY, EDGE_LABEL, nodeHref, type GEdge, type GNode } from '../lib/graph'

type SimNode = GNode & SimulationNodeDatum & { degree: number }
type SimLink = { source: SimNode; target: SimNode; edge: GEdge }

const PART_TITLE = Object.fromEntries(content.parts.map((p) => [p.id, p.title]))

/** One column per part, as wide as the square root of its node count, so a crowded part gets more room. */
function partBands(nodes: GNode[], width: number, widths?: Map<string, number>) {
  const count = new Map<string, number>()
  for (const n of nodes) count.set(n.part, (count.get(n.part) ?? 0) + 1)
  const parts = content.parts.filter((p) => count.has(p.id))
  const weight = parts.map((p) => widths?.get(p.id) ?? Math.max(6, Math.sqrt(count.get(p.id)!)))
  const total = weight.reduce((a, b) => a + b, 0)
  const bands = new Map<string, { x0: number; x1: number; cx: number }>()
  let x = -width / 2
  parts.forEach((p, i) => {
    const w = (weight[i] / total) * width
    bands.set(p.id, { x0: x, x1: x + w, cx: x + w / 2 })
    x += w
  })
  return bands
}

/**
 * Which way knowledge flows along each relation: +1 from source to target, −1 from target to source.
 * Relations without a direction (related, contemporary-of) are left out.
 */
export const FLOW: Partial<Record<GEdge['type'], 1 | -1>> = {
  'derives-from': -1,
  generalises: -1,
  explains: -1,
  'discovered-by': -1,
  'special-case-of': 1,
  'prerequisite-for': 1,
  'led-to': 1,
  'used-in': 1,
  states: 1,
  uses: -1,
}

export function flowEnds(e: { source: string; target: string; type: GEdge['type'] }): [string, string] | null {
  const f = FLOW[e.type]
  if (!f) return null
  return f === 1 ? [e.source, e.target] : [e.target, e.source]
}

const isPage = (n: GNode) => n.kind === 'page' || n.kind === 'planned'

/** Column of each page: the longest chain of directed relations leading to it (cycles broken arbitrarily). */
function pageRanks(nodes: GNode[], edges: GEdge[]): Map<string, number> {
  const ids = new Set(nodes.filter(isPage).map((n) => n.id))
  const out = new Map<string, string[]>()
  const indeg = new Map<string, number>([...ids].map((id) => [id, 0]))
  for (const e of edges) {
    const ends = flowEnds(e)
    if (!ends || !ids.has(ends[0]) || !ids.has(ends[1]) || ends[0] === ends[1]) continue
    out.set(ends[0], [...(out.get(ends[0]) ?? []), ends[1]])
    indeg.set(ends[1], indeg.get(ends[1])! + 1)
  }
  const rank = new Map<string, number>([...ids].map((id) => [id, 0]))
  const left = new Set(ids)
  const queue = [...ids].filter((id) => indeg.get(id) === 0)
  while (left.size) {
    if (!queue.length) {
      // A cycle: release the remaining node with the fewest unmet predecessors.
      const next = [...left].sort((a, b) => indeg.get(a)! - indeg.get(b)! || a.localeCompare(b))[0]
      indeg.set(next, 0)
      queue.push(next)
    }
    const v = queue.shift()!
    if (!left.has(v)) continue
    left.delete(v)
    for (const w of out.get(v) ?? []) {
      if (!left.has(w)) continue
      rank.set(w, Math.max(rank.get(w)!, rank.get(v)! + 1))
      indeg.set(w, indeg.get(w)! - 1)
      if (indeg.get(w) === 0) queue.push(w)
    }
  }
  // Nodes with nothing before them (people, first phenomena) move right, next to the first idea they lead to.
  const hasPred = new Set([...out.values()].flat())
  for (let pass = 0; pass < 3; pass++)
    for (const id of ids) {
      if (hasPred.has(id)) continue
      const next = (out.get(id) ?? []).map((w) => rank.get(w)!)
      if (next.length) rank.set(id, Math.max(0, Math.min(...next) - 1))
    }
  // Close the gaps left by moved nodes, so that no column is empty.
  const used = [...new Set(rank.values())].sort((x, y) => x - y)
  for (const [id, r] of rank) rank.set(id, used.indexOf(r))
  return rank
}

/** Rank of every page within its group, and the number of columns of each group. */
function groupRanks(nodes: GNode[], edges: GEdge[], group: (n: GNode) => string) {
  const rank = new Map<string, number>()
  const cols = new Map<string, number>()
  for (const g of new Set(nodes.map(group))) {
    const members = nodes.filter((n) => group(n) === g)
    const ids = new Set(members.map((n) => n.id))
    const r = pageRanks(members, edges.filter((e) => ids.has(e.source) && ids.has(e.target)))
    for (const [id, v] of r) rank.set(id, v)
    cols.set(g, Math.max(0, ...r.values()) + 1)
  }
  return { rank, cols }
}

const COLUMN = 120 // width of one column of the directed layout

function layout(nodes: GNode[], edges: GEdge[], opts: { width: number; height: number; byPart: boolean; focus?: string }) {
  const degree = new Map<string, number>()
  for (const e of edges) {
    degree.set(e.source, (degree.get(e.source) ?? 0) + 1)
    degree.set(e.target, (degree.get(e.target) ?? 0) + 1)
  }
  // Directed layout: pages are placed in columns, left to right, in the order knowledge flows.
  const layered = !opts.focus
  const group = (n: GNode) => (opts.byPart ? n.part : 'all')
  const ranks = layered ? groupRanks(nodes, edges, group) : null
  // A single part grows sideways with its number of columns; four parts share the frame's width.
  const width = ranks && !opts.byPart ? Math.max(opts.width, [...ranks.cols.values()].reduce((a, c) => a + c * COLUMN, 0)) : opts.width
  const bands = partBands(nodes, width, ranks && opts.byPart ? new Map([...ranks.cols].map(([g, c]) => [g, Math.max(5, c)])) : undefined)
  const half = opts.height / 2 - 40
  const colX = new Map<string, number>()
  if (ranks)
    for (const n of nodes) {
      const r = ranks.rank.get(n.id)
      if (r === undefined) continue
      const [x0, x1] = opts.byPart ? [bands.get(n.part)!.x0, bands.get(n.part)!.x1] : [-width / 2, width / 2]
      const c = ranks.cols.get(group(n))!
      colX.set(n.id, x0 + ((r + 0.5) / c) * (x1 - x0))
    }
  // Equations and problems take the column of the pages they are attached to (averaged), passed along derivation chains.
  if (layered) {
    const adj = new Map<string, string[]>()
    for (const e of edges) {
      adj.set(e.source, [...(adj.get(e.source) ?? []), e.target])
      adj.set(e.target, [...(adj.get(e.target) ?? []), e.source])
    }
    for (let pass = 0; pass < 4; pass++)
      for (const n of nodes) {
        if (isPage(n) || colX.has(n.id)) continue
        const xs = (adj.get(n.id) ?? []).map((m) => colX.get(m)).filter((v): v is number => v !== undefined)
        if (xs.length) colX.set(n.id, xs.reduce((a, v) => a + v, 0) / xs.length)
      }
  }
  // Deterministic start positions, so the layout is the same on every visit.
  const sim: SimNode[] = nodes.map((n, i) => ({
    ...n,
    degree: degree.get(n.id) ?? 0,
    x: colX.get(n.id) ?? (opts.byPart ? bands.get(n.part)!.cx : 0) + Math.cos(i * 2.39996) * 30 * Math.sqrt(i + 1) * (opts.byPart ? 0.3 : 1),
    y: Math.sin(i * 2.39996) * 40 * Math.sqrt(i + 1) * 0.6,
  }))
  const byId = new Map(sim.map((n) => [n.id, n]))
  const links: SimLink[] = edges.filter((e) => byId.has(e.source) && byId.has(e.target)).map((e) => ({ source: byId.get(e.source)!, target: byId.get(e.target)!, edge: e }))
  const s = forceSimulation(sim)
    .force('charge', forceManyBody().strength(opts.focus ? -520 : -260).distanceMax(opts.focus ? Infinity : 300))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .distance((l) => (opts.focus ? 110 : l.edge.type === 'states' || l.edge.type === 'uses' ? 30 : 60))
        // Links across parts pull less, so each part stays a constellation of its own.
        .strength((l) => (opts.byPart && l.source.part !== l.target.part ? 0.05 : layered && isPage(l.source) && isPage(l.target) ? 0.15 : 0.5)),
    )
    .force('collide', forceCollide<SimNode>((n) => radius(n) + (opts.focus ? 5 : 16)))
    .force('y', forceY<SimNode>(0).strength((n) => (n.degree === 0 ? 0.4 : layered ? (isPage(n) ? 0.012 : 0.03) : 0.06)))
    .force(
      'x',
      layered
        ? // Pages are held in their column; equations and problems float next to the pages that state them.
          forceX<SimNode>((n) => colX.get(n.id) ?? (opts.byPart ? bands.get(n.part)!.cx : 0)).strength((n) => (isPage(n) ? 0.9 : colX.has(n.id) ? 0.35 : n.degree === 0 ? 0.4 : 0.01))
        : forceX<SimNode>(0).strength(0.08),
    )
    .stop()
  for (let i = 0; i < 360; i++) {
    s.tick()
    if (!opts.byPart) continue
    // Keep every node inside its part's column and inside the frame.
    for (const n of sim) {
      const b = bands.get(n.part)!
      n.x = Math.max(b.x0 + 22, Math.min(b.x1 - 22, n.x!))
      n.y = Math.max(-half, Math.min(half, n.y!))
    }
  }
  // A single part: stack the pages of each column at an even spacing, then let equations settle around them.
  if (layered && !opts.byPart) {
    const cols = new Map<number, SimNode[]>()
    for (const n of sim) if (isPage(n) && colX.has(n.id)) cols.set(colX.get(n.id)!, [...(cols.get(colX.get(n.id)!) ?? []), n])
    for (const [x, col] of cols) {
      col.sort((a, b) => a.y! - b.y!)
      col.forEach((n, k) => {
        n.fx = x
        n.fy = (k - (col.length - 1) / 2) * 150
      })
    }
    s.alpha(0.5)
    for (let i = 0; i < 200; i++) s.tick()
    for (const n of sim) {
      if (n.fx != null) n.x = n.fx
      if (n.fy != null) n.y = n.fy
      n.fx = null
      n.fy = null
    }
  }
  if (opts.focus) {
    const f = byId.get(opts.focus)
    if (f) {
      const dx = f.x!
      const dy = f.y!
      for (const n of sim) {
        n.x! -= dx
        n.y! -= dy
      }
    }
  }
  return { nodes: sim, links, bands }
}

/** Convex hull (monotone chain) of a part's nodes, drawn as the outline of its constellation. */
function hull(pts: [number, number][]): [number, number][] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (p.length < 3) return p
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: [number, number][] = []
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop()
    lower.push(q)
  }
  const upper: [number, number][] = []
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop()
    upper.push(q)
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)]
}

export function radius(n: { kind: GNode['kind']; degree: number }) {
  if (n.kind === 'equation') return 4.5
  if (n.kind === 'problem') return 4
  return 6 + Math.min(10, Math.sqrt(n.degree) * 2.2)
}

function NodeShape({ n, r }: { n: SimNode; r: number }) {
  const cls = `gnode kind-${n.kind} part-${n.part}`
  if (n.kind === 'equation') return <rect className={cls} x={-r} y={-r} width={2 * r} height={2 * r} transform="rotate(45)" />
  if (n.kind === 'problem') return <rect className={cls} x={-r} y={-r} width={2 * r} height={2 * r} rx={1} />
  return <circle className={cls} r={r} />
}

export function GraphView({
  nodes,
  edges,
  height = 560,
  byPart = false,
  focus,
  labels = 'auto',
  highlight,
  displayWidth = 1000,
}: {
  nodes: GNode[]
  edges: GEdge[]
  height?: number
  byPart?: boolean
  focus?: string
  labels?: 'auto' | 'all' | 'pages'
  highlight?: Set<string>
  /** Approximate rendered width in pixels, so labels and nodes keep a readable size. */
  displayWidth?: number
}) {
  // The whole constellation is laid out on a wide canvas, matching the shape of the screen.
  const width = byPart ? Math.round(height * 1.35) : 1000
  const navigate = useNavigate()
  const data = useMemo(() => layout(nodes, edges, { width, height, byPart, focus }), [nodes, edges, height, byPart, focus])
  const [hover, setHover] = useState<string | null>(null)
  const [view, setView] = useState({ x: 0, y: 0, k: 1 })
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const near = useMemo(() => {
    if (!hover) return null
    const s = new Set([hover])
    for (const l of data.links) {
      if (l.source.id === hover) s.add(l.target.id)
      if (l.target.id === hover) s.add(l.source.id)
    }
    return s
  }, [hover, data])

  // Fit the drawing into the view box.
  const xs = data.nodes.map((n) => n.x!)
  const ys = data.nodes.map((n) => n.y!)
  const pad = byPart ? 95 : 60
  const minX = Math.min(...xs) - pad
  const maxX = Math.max(...xs) + pad
  const minY = Math.min(...ys) - pad
  const maxY = Math.max(...ys) + pad
  const vbW = (maxX - minX) / view.k
  const vbH = (maxY - minY) / view.k
  const vb = `${minX + (maxX - minX - vbW) / 2 - view.x} ${minY + (maxY - minY - vbH) / 2 - view.y} ${vbW} ${vbH}`
  // Size on screen: labels and nodes are sized in pixels, whatever the width of the graph.
  const [box, setBox] = useState<{ w: number; h: number } | null>(null)
  useEffect(() => {
    const el = svgRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // The SVG keeps its aspect ratio ("meet"), so one pixel is the larger of the two ratios.
  const unit = box && box.w > 0 && box.h > 0 ? Math.max((maxX - minX) / box.w, (maxY - minY) / box.h) : (maxX - minX) / displayWidth

  // Wheel zoom around the pointer. A native, non-passive listener, so the page does not scroll at the same time.
  const geo = useRef({ minX, maxX, minY, maxY })
  geo.current = { minX, maxX, minY, maxY }
  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const g = geo.current
      const W = g.maxX - g.minX
      const H = g.maxY - g.minY
      const rect = el.getBoundingClientRect()
      setView((v) => {
        const k = Math.min(6, Math.max(0.6, v.k * (e.deltaY < 0 ? 1.15 : 1 / 1.15)))
        const vw = W / v.k
        const vh = H / v.k
        const s = Math.min(rect.width / vw, rect.height / vh)
        const fx = (e.clientX - rect.left - (rect.width - vw * s) / 2) / (vw * s)
        const fy = (e.clientY - rect.top - (rect.height - vh * s) / 2) / (vh * s)
        // Graph point under the pointer, kept fixed while the scale changes.
        const px = g.minX + (W - vw) / 2 - v.x + fx * vw
        const py = g.minY + (H - vh) / 2 - v.y + fy * vh
        const nw = W / k
        const nh = H / k
        return { k, x: g.minX + (W - nw) / 2 - (px - fx * nw), y: g.minY + (H - nh) / 2 - (py - fy * nh) }
      })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  // The outline of each part's constellation, with its name above it.
  const constellations = useMemo(() => {
    if (!byPart) return []
    return content.parts
      .filter((p) => data.bands.has(p.id))
      .map((p) => {
        const pts = data.nodes.filter((n) => n.part === p.id).map((n) => [n.x!, n.y!] as [number, number])
        const top = Math.min(...pts.map((q) => q[1]))
        const b = data.bands.get(p.id)!
        const title = `${p.number} · ${PART_TITLE[p.id]}`
        // Uppercase with letter spacing is about 0.8 em per character; shrink the title to fit its column.
        const fit = (t: string) => ((b.x1 - b.x0) * 0.95) / (t.length * 0.8)
        let lines = [title]
        if (fit(title) < 13 * unit) {
          // Cut at the word break that makes the two lines most even.
          const words = title.split(' ')
          const splits = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')])
          lines = splits.reduce((best, l) => (Math.max(l[0].length, l[1].length) < Math.max(best[0].length, best[1].length) ? l : best))
        }
        const size = Math.min(17 * unit, ...lines.map(fit))
        return { id: p.id, lines, hull: hull(pts), cx: b.cx, top, size }
      })
  }, [byPart, data])

  // Labels keep the same size on screen when zooming, so zooming in makes room for more of them.
  const fs = (12 * unit) / view.k
  const labelled = useMemo(() => {
    const wanted = (n: SimNode) => {
      if (labels === 'all') return true
      if (labels === 'pages') return n.kind === 'page' || n.kind === 'planned'
      return n.kind === 'page' || (n.kind === 'planned' && n.degree >= 3)
    }
    const forced = (n: SimNode) => near?.has(n.id) || n.id === focus || highlight?.has(n.id)
    const rank = (n: SimNode) => (forced(n) ? 1e6 : 0) + (n.kind === 'page' ? 1000 : n.kind === 'planned' ? 500 : 0) + n.degree
    const order = data.nodes.filter((n) => forced(n) || wanted(n)).sort((a, b) => rank(b) - rank(a))
    // Nodes are obstacles too, so a label never hides under a neighbour.
    const boxes: number[][] = data.nodes.map((n) => {
      const r = radius(n) * unit * 0.8
      return [n.x! - r, n.y! - r, n.x! + r, n.y! + r]
    })
    for (const c of constellations) {
      const w = Math.max(...c.lines.map((l) => l.length)) * c.size * 0.8
      const y = c.top - 34 * unit
      boxes.push([c.cx - w / 2, y - (c.lines.length - 1) * c.size * 1.15 - c.size, c.cx + w / 2, y + c.size * 0.3])
    }
    const out = new Map<string, { dx: number; dy: number; anchor: 'middle' | 'start' | 'end' }>()
    const gap = (4 * unit) / view.k
    for (const n of order) {
      const r = radius(n) * unit
      const w = n.title.length * fs * 0.56
      const spots = [
        { dx: 0, dy: -(r + gap), anchor: 'middle' as const, x0: -w / 2 },
        { dx: 0, dy: r + fs + gap / 2, anchor: 'middle' as const, x0: -w / 2 },
        { dx: r + gap, dy: fs * 0.35, anchor: 'start' as const, x0: r + gap },
        { dx: -(r + gap), dy: fs * 0.35, anchor: 'end' as const, x0: -(r + gap) - w },
      ]
      for (const sp of spots) {
        const b = [n.x! + sp.x0, n.y! + sp.dy - fs * 0.8, n.x! + sp.x0 + w, n.y! + sp.dy + fs * 0.15]
        const inside = b[0] > minX && b[2] < maxX && b[1] > minY && b[3] < maxY
        const free = inside && boxes.every((o) => b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3])
        if (free || (forced(n) && sp === spots[0])) {
          boxes.push(b)
          out.set(n.id, sp)
          break
        }
      }
    }
    return out
  }, [data, near, focus, highlight, labels, fs, unit, view.k, constellations, minX, maxX, minY, maxY])


  return (
    <div className="graph-wrap" style={{ aspectRatio: `${maxX - minX} / ${maxY - minY}`, maxHeight: height }}>
      <svg
        ref={svgRef}
        className="graph"
        viewBox={vb}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d || !svgRef.current) return
          const scale = vbW / svgRef.current.clientWidth
          if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 3) d.moved = true
          setView({ ...view, x: d.vx + (e.clientX - d.x) * scale, y: d.vy + (e.clientY - d.y) * scale })
        }}
        onPointerUp={() => setTimeout(() => (drag.current = null), 0)}
        onPointerLeave={() => (drag.current = null)}
      >
        {constellations.map((c) => (
          <g key={c.id} className={`constellation-zone part-${c.id}`}>
            <polygon points={c.hull.map((q) => q.join(',')).join(' ')} strokeWidth={44 * unit} />
            <text x={c.cx} y={c.top - 34 * unit - (c.lines.length - 1) * c.size * 1.15} textAnchor="middle" style={{ fontSize: `${c.size}px` }}>
              {c.lines.map((l, i) => (
                <tspan key={i} x={c.cx} dy={i ? c.size * 1.15 : 0}>
                  {l}
                </tspan>
              ))}
            </text>
          </g>
        ))}
        <g className="edges">
          {data.links.map((l, i) => {
            const dim = near && !(near.has(l.source.id) && near.has(l.target.id) && (l.source.id === hover || l.target.id === hover))
            const cls = `gedge fam-${EDGE_FAMILY[l.edge.type]} ${dim ? 'dim' : ''} ${near && !dim ? 'hot' : ''}`
            // Arrowhead at 60 % of the way, pointing the way knowledge flows.
            const ends = flowEnds(l.edge)
            let head = null
            if (ends) {
              const [a, b] = ends[0] === l.source.id ? [l.source, l.target] : [l.target, l.source]
              const ang = Math.atan2(b.y! - a.y!, b.x! - a.x!)
              const hx = a.x! + (b.x! - a.x!) * 0.6
              const hy = a.y! + (b.y! - a.y!) * 0.6
              const sz = (unit * (near && !dim ? 6 : 4.5)) / Math.sqrt(view.k)
              head = <polygon className={`${cls} gedge-head`} points={`${sz},0 ${-sz * 0.7},${sz * 0.6} ${-sz * 0.7},${-sz * 0.6}`} transform={`translate(${hx} ${hy}) rotate(${(ang * 180) / Math.PI})`} />
            }
            return (
              <g key={i}>
                <line x1={l.source.x} y1={l.source.y} x2={l.target.x} y2={l.target.y} className={cls} strokeWidth={(unit * (near && !dim ? 2.4 : 1.4)) / Math.sqrt(view.k)}>
                  <title>
                    {l.source.title} — {EDGE_LABEL[l.edge.type]} → {l.target.title}
                    {l.edge.note ? ` (${l.edge.note})` : ''}
                  </title>
                </line>
                {head}
              </g>
            )
          })}
        </g>
        <g className="nodes">
          {data.nodes.map((n) => {
            const r = radius(n) * unit
            const dim = near && !near.has(n.id)
            return (
              <g
                key={n.id}
                transform={`translate(${n.x} ${n.y})`}
                className={`gnode-g ${dim ? 'dim' : ''} ${n.id === focus ? 'focus' : ''} ${highlight?.has(n.id) ? 'hl' : ''}`}
                onPointerEnter={() => setHover(n.id)}
                onPointerLeave={() => setHover(null)}
                onClick={() => {
                  if (drag.current?.moved) return
                  navigate(nodeHref(n).slice(1))
                }}
              >
                <NodeShape n={n} r={r} />
                <title>{n.title}</title>
              </g>
            )
          })}
        </g>
        <g className="labels">
          {data.nodes
            .filter((n) => labelled.has(n.id))
            .map((n) => (
              <text
                key={n.id}
                x={n.x! + labelled.get(n.id)!.dx}
                y={n.y! + labelled.get(n.id)!.dy}
                textAnchor={labelled.get(n.id)!.anchor}
                className={`glabel kind-${n.kind} ${near && !near.has(n.id) ? 'dim' : ''} ${n.id === focus || highlight?.has(n.id) ? 'strong' : ''}`}
                style={{ fontSize: `${fs}px` }}
              >
                {n.title}
              </text>
            ))}
        </g>
      </svg>
      <div className="graph-zoom">
        <button onClick={() => setView({ ...view, k: Math.min(6, view.k * 1.3) })} aria-label="Zoom in">
          +
        </button>
        <button onClick={() => setView({ ...view, k: Math.max(0.6, view.k / 1.3) })} aria-label="Zoom out">
          −
        </button>
        <button onClick={() => setView({ x: 0, y: 0, k: 1 })} aria-label="Reset view">
          ⟲
        </button>
      </div>
    </div>
  )
}
