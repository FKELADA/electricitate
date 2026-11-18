// Block diagrams (control loops, signal chains) laid out on a grid and wired with orthogonal arrows.
// A diagram is a list of nodes placed in grid cells and a list of edges between their ports; the
// geometry (box sizes, port positions, wire bends, arrowheads, branch dots) is computed, not drawn.
import type { ReactNode } from 'react'
import { L, T } from './kit'

export type Side = 'n' | 's' | 'e' | 'w'
export type Node = {
  id: string
  /** Grid cell [column, row]; fractional values are allowed. */
  at: [number, number]
  kind?: 'block' | 'sum' | 'point' | 'label'
  /** Plain words inside a block, or beside an input/output point. */
  text?: string
  /** A small second line in a block. */
  sub?: string
  /** A registered symbol inside a block (for a gain, say). */
  sym?: string
  symSub?: string
  /** Width in grid cells (blocks only). */
  span?: number
  tone?: 'ink' | 'field' | 'current' | 'motion' | 'force'
}
export type Edge = {
  from: string
  to: string
  fromSide?: Side
  toSide?: Side
  /** Route through a horizontal lane at this row (for feedback paths), instead of the default bend. */
  lane?: number
  /** Sign written at the arrowhead, for sums. */
  sign?: '+' | '−'
  /** Label of the signal on the wire: words or a registered symbol. */
  text?: string
  sym?: string
  symSub?: string
  /** Where along the wire the label sits, 0 to 1 (default 0.5), and on which side. */
  at?: number
  labelSide?: 'above' | 'below'
}

const BLOCK_H = 44
const SUM_R = 13

export function BlockDiagram({
  w = 640,
  h = 260,
  label,
  cell = [120, 80],
  origin = [70, 60],
  nodes,
  edges,
  children,
}: {
  w?: number
  h?: number
  label: string
  cell?: [number, number]
  origin?: [number, number]
  nodes: Node[]
  edges: Edge[]
  children?: ReactNode
}) {
  const [cw, ch] = cell
  const pos = (n: Node) => [origin[0] + n.at[0] * cw, origin[1] + n.at[1] * ch] as const
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const half = (n: Node) => {
    if (n.kind === 'sum') return [SUM_R, SUM_R] as const
    if (n.kind === 'point' || n.kind === 'label') return [0, 0] as const
    // wide enough for its words (about 7.6 px per character at 14 px) plus padding; span forces a width
    const bw = n.span ? n.span * cw - 24 : Math.max(76, (n.text?.length ?? 4) * 7.6 + 26)
    return [bw / 2, BLOCK_H / 2] as const
  }
  const port = (n: Node, s: Side): [number, number] => {
    const [x, y] = pos(n)
    const [hx, hy] = half(n)
    return s === 'e' ? [x + hx, y] : s === 'w' ? [x - hx, y] : s === 'n' ? [x, y - hy] : [x, y + hy]
  }
  const guess = (a: Node, b: Node): [Side, Side] => {
    const [ax, ay] = pos(a)
    const [bx, by] = pos(b)
    if (Math.abs(ay - by) < 1) return bx >= ax ? ['e', 'w'] : ['w', 'e']
    if (Math.abs(ax - bx) < 1) return by > ay ? ['s', 'n'] : ['n', 's']
    return [bx > ax ? 'e' : 'w', by > ay ? 'n' : 's']
  }
  const route = (e: Edge): [number, number][] => {
    const a = byId.get(e.from)!
    const b = byId.get(e.to)!
    const [gs, gt] = guess(a, b)
    const p = port(a, e.fromSide ?? gs)
    const q = port(b, e.toSide ?? gt)
    if (e.lane !== undefined) {
      const ly = origin[1] + e.lane * ch
      return [p, [p[0], ly], [q[0], ly], q]
    }
    if (Math.abs(p[1] - q[1]) < 1 || Math.abs(p[0] - q[0]) < 1) return [p, q]
    const ts = e.toSide ?? gt
    const fs = e.fromSide ?? gs
    if ((fs === 'n' || fs === 's') && (ts === 'e' || ts === 'w')) return [p, [p[0], q[1]], q]
    if (ts === 'n' || ts === 's') return [p, [q[0], p[1]], q]
    const mx = (p[0] + q[0]) / 2
    return [p, [mx, p[1]], [mx, q[1]], q]
  }
  // Branch points: a point node with more than one outgoing wire gets a dot.
  const fanout = new Map<string, number>()
  edges.forEach((e) => fanout.set(e.from, (fanout.get(e.from) ?? 0) + 1))

  return (
    <svg className="fig-svg fig-blocks" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      {edges.map((e, i) => {
        const pts = route(e)
        const [x2, y2] = pts[pts.length - 1]
        const [x1, y1] = pts[pts.length - 2]
        const ang = Math.atan2(y2 - y1, x2 - x1)
        const head = 8
        const tip = (da: number) => `${x2 - head * Math.cos(ang + da)},${y2 - head * Math.sin(ang + da)}`
        // label position along the polyline, by length
        const segs = pts.slice(1).map((pt, k) => [pts[k], pt] as const)
        const len = segs.reduce((s, [u, v]) => s + Math.hypot(v[0] - u[0], v[1] - u[1]), 0)
        let left2 = len * (e.at ?? 0.5)
        let lp: [number, number] = pts[0]
        let horizontal = true
        for (const [u, v] of segs) {
          const l = Math.hypot(v[0] - u[0], v[1] - u[1])
          if (left2 <= l) {
            lp = [u[0] + ((v[0] - u[0]) * left2) / l, u[1] + ((v[1] - u[1]) * left2) / l]
            horizontal = Math.abs(v[1] - u[1]) < 1
            break
          }
          left2 -= l
        }
        const off = e.labelSide === 'below' ? 15 : -13
        const lx = horizontal ? lp[0] : lp[0] + 10
        const ly = horizontal ? lp[1] + off : lp[1]
        const anchor = horizontal ? 'middle' : 'start'
        return (
          <g key={i}>
            <path className="fig-wire fig-signal" d={`M${pts.map(([u, v]) => `${u} ${v}`).join('L')}`} />
            <polygon className="fig-signal-head" points={`${x2},${y2} ${tip(0.38)} ${tip(-0.38)}`} />
            {e.sym && <L x={lx} y={ly} sym={e.sym} sub={e.symSub} anchor={anchor} />}
            {e.text && (
              <T x={lx} y={ly} anchor={anchor} cls="fig-small">
                {e.text}
              </T>
            )}
            {e.sign && (
              <T x={x2 - 14 * Math.cos(ang) + (Math.abs(Math.cos(ang)) > 0.5 ? 0 : 10)} y={y2 - 14 * Math.sin(ang) + (Math.abs(Math.cos(ang)) > 0.5 ? -9 : 0)} cls="fig-small fig-sign">
                {e.sign}
              </T>
            )}
          </g>
        )
      })}
      {nodes.map((n) => {
        const [x, y] = pos(n)
        const [hx, hy] = half(n)
        if (n.kind === 'sum')
          return (
            <g key={n.id}>
              <circle className="fig-element" cx={x} cy={y} r={SUM_R} />
              <path className="fig-element-line" d={`M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}`} data-qa="ignore" />
            </g>
          )
        if (n.kind === 'point') return (fanout.get(n.id) ?? 0) > 1 ? <circle key={n.id} className="fig-node" cx={x} cy={y} r={3.5} /> : null
        if (n.kind === 'label')
          return n.sym ? (
            <L key={n.id} x={x} y={y} sym={n.sym} sub={n.symSub} />
          ) : (
            <T key={n.id} x={x} y={y} cls="fig-small">
              {n.text}
            </T>
          )
        const stroke = n.tone ? `var(--fig-${n.tone})` : undefined
        return (
          <g key={n.id}>
            <rect className="fig-element fig-block" x={x - hx} y={y - hy} width={2 * hx} height={2 * hy} rx={8} style={stroke ? { stroke } : undefined} />
            {n.sym ? (
              <L x={x} y={n.text ? y + 9 : y} sym={n.sym} sub={n.symSub} />
            ) : null}
            {n.text && (
              <T x={x} y={n.sym ? y - 9 : n.sub ? y - 7 : y}>
                {n.text}
              </T>
            )}
            {n.sub && (
              <T x={x} y={y + 10} cls="fig-small">
                {n.sub}
              </T>
            )}
          </g>
        )
      })}
      {children}
    </svg>
  )
}
