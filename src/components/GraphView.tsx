// Force-directed views of the knowledge graph (whole constellation and local neighbourhoods).
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationNodeDatum } from 'd3-force'
import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { content } from '../lib/content'
import { EDGE_FAMILY, EDGE_LABEL, nodeHref, type GEdge, type GNode } from '../lib/graph'

type SimNode = GNode & SimulationNodeDatum & { degree: number }
type SimLink = { source: SimNode; target: SimNode; edge: GEdge }

const PART_INDEX = Object.fromEntries(content.parts.map((p, i) => [p.id, i]))

function layout(nodes: GNode[], edges: GEdge[], opts: { width: number; height: number; byPart: boolean; focus?: string }) {
  const degree = new Map<string, number>()
  for (const e of edges) {
    degree.set(e.source, (degree.get(e.source) ?? 0) + 1)
    degree.set(e.target, (degree.get(e.target) ?? 0) + 1)
  }
  // Deterministic start positions, so the layout is the same on every visit.
  const sim: SimNode[] = nodes.map((n, i) => ({
    ...n,
    degree: degree.get(n.id) ?? 0,
    x: (opts.byPart ? (PART_INDEX[n.part] - 1.5) * (opts.width / 4.2) : 0) + Math.cos(i * 2.39996) * 40 * Math.sqrt(i + 1),
    y: Math.sin(i * 2.39996) * 40 * Math.sqrt(i + 1) * 0.6,
  }))
  const byId = new Map(sim.map((n) => [n.id, n]))
  const links: SimLink[] = edges.filter((e) => byId.has(e.source) && byId.has(e.target)).map((e) => ({ source: byId.get(e.source)!, target: byId.get(e.target)!, edge: e }))
  const s = forceSimulation(sim)
    .force('charge', forceManyBody().strength(opts.focus ? -520 : -90))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .distance((l) => (opts.focus ? 110 : l.edge.type === 'states' || l.edge.type === 'uses' ? 34 : 60))
        .strength(0.5),
    )
    .force('collide', forceCollide<SimNode>((n) => radius(n) + 4))
    .force('y', forceY(0).strength(opts.byPart ? 0.06 : 0.08))
    .force('x', opts.byPart ? forceX<SimNode>((n) => (PART_INDEX[n.part] - 1.5) * (opts.width / 4.2)).strength(0.12) : forceX(0).strength(0.08))
    .stop()
  for (let i = 0; i < 320; i++) s.tick()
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
  return { nodes: sim, links }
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
  const width = 1000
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
  const pad = 60
  const minX = Math.min(...xs) - pad
  const maxX = Math.max(...xs) + pad
  const minY = Math.min(...ys) - pad
  const maxY = Math.max(...ys) + pad
  const vbW = (maxX - minX) / view.k
  const vbH = (maxY - minY) / view.k
  const vb = `${minX + (maxX - minX - vbW) / 2 - view.x} ${minY + (maxY - minY - vbH) / 2 - view.y} ${vbW} ${vbH}`
  const unit = (maxX - minX) / displayWidth

  const showLabel = (n: SimNode) => {
    if (near?.has(n.id) || n.id === focus || highlight?.has(n.id)) return true
    if (labels === 'all') return true
    if (labels === 'pages') return n.kind === 'page' || n.kind === 'planned'
    return n.kind === 'page' || (n.kind === 'planned' && n.degree >= 3)
  }

  return (
    <div className="graph-wrap" style={{ aspectRatio: `${maxX - minX} / ${maxY - minY}`, maxHeight: height }}>
      <svg
        ref={svgRef}
        className="graph"
        viewBox={vb}
        onWheel={(e) => {
          const k = Math.min(6, Math.max(0.6, view.k * (e.deltaY < 0 ? 1.15 : 1 / 1.15)))
          setView({ ...view, k })
        }}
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
        <g className="edges">
          {data.links.map((l, i) => {
            const dim = near && !(near.has(l.source.id) && near.has(l.target.id) && (l.source.id === hover || l.target.id === hover))
            return (
              <line
                key={i}
                x1={l.source.x}
                y1={l.source.y}
                x2={l.target.x}
                y2={l.target.y}
                className={`gedge fam-${EDGE_FAMILY[l.edge.type]} ${dim ? 'dim' : ''} ${near && !dim ? 'hot' : ''}`}
                strokeWidth={unit * (near && !dim ? 2 : 1.1)}
              >
                <title>
                  {l.source.title} — {EDGE_LABEL[l.edge.type]} → {l.target.title}
                  {l.edge.note ? ` (${l.edge.note})` : ''}
                </title>
              </line>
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
                {showLabel(n) && (
                  <text y={-r - 4 * unit} textAnchor="middle" className={`glabel kind-${n.kind}`} style={{ fontSize: `${12 * unit}px` }}>
                    {n.title}
                  </text>
                )}
                <title>{n.title}</title>
              </g>
            )
          })}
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
