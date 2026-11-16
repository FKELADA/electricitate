// The figure kit: one visual language for every schematic of the encyclopedia.
// Labels can only be registered symbols (<L sym="emf" />) or plain words (<T>),
// so a figure cannot drift from the notation registry.
// Element convention: IEC 60617 (rectangle resistor, long/short-line DC source).
import type { ReactNode } from 'react'
import { content } from '../lib/content'
import { symbolLatex } from '../lib/math'
import { tex } from '../lib/markdown'

export function Svg({ w, h, children, label }: { w: number; h: number; children: ReactNode; label: string }) {
  return (
    <svg className="fig-svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      {children}
    </svg>
  )
}

/** A registered symbol as a label, typeset with KaTeX. */
export function L({ x, y, sym, sub, anchor = 'middle', cls = '' }: { x: number; y: number; sym: string; sub?: string; anchor?: 'start' | 'middle' | 'end'; cls?: string }) {
  const known = content.symbol.has(sym)
  const html = known ? tex(symbolLatex(sym, sub)) : '?'
  const w = 90
  const h = 32
  const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  return (
    <foreignObject x={left} y={y - h / 2} width={w} height={h} data-sym={sym} className={`fig-label ${cls} ${known ? '' : 'fig-label-missing'}`}>
      <div className={`fig-label-box a-${anchor}`} dangerouslySetInnerHTML={{ __html: html }} />
    </foreignObject>
  )
}

/** Plain words (not quantities): "N", "S", "iron", "battery"… */
export function T({ x, y, children, anchor = 'middle', cls = '' }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; cls?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className={`fig-text ${cls}`}>
      {children}
    </text>
  )
}

export function Wire({ d, cls = '' }: { d: string; cls?: string }) {
  return <path d={d} className={`fig-wire ${cls}`} fill="none" />
}

export function Arrow({ x1, y1, x2, y2, cls = 'fig-arrow', head = 8 }: { x1: number; y1: number; x2: number; y2: number; cls?: string; head?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (da: number) => `${x2 - head * Math.cos(a + da)},${y2 - head * Math.sin(a + da)}`
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2 - (head * 0.6) * Math.cos(a)} y2={y2 - (head * 0.6) * Math.sin(a)} />
      <polygon points={`${x2},${y2} ${p(0.4)} ${p(-0.4)}`} />
    </g>
  )
}

/** Arrowhead in the middle of a path segment, to show a direction on a wire or a field line. */
export function MidArrow({ x, y, angle, cls = 'fig-arrow', size = 7 }: { x: number; y: number; angle: number; cls?: string; size?: number }) {
  return (
    <g className={cls} transform={`translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})`}>
      <polygon points={`${size},0 ${-size * 0.6},${size * 0.6} ${-size * 0.6},${-size * 0.6}`} />
    </g>
  )
}

/** Field pointing out of the page (⊙) or into it (⊗). */
export function FieldDot({ x, y, out, r = 6, cls = 'fig-field' }: { x: number; y: number; out: boolean; r?: number; cls?: string }) {
  return (
    <g className={`${cls} fig-dot`}>
      <circle cx={x} cy={y} r={r} fill="none" />
      {out ? (
        <circle cx={x} cy={y} r={r * 0.28} />
      ) : (
        <path d={`M${x - r * 0.6} ${y - r * 0.6}L${x + r * 0.6} ${y + r * 0.6}M${x + r * 0.6} ${y - r * 0.6}L${x - r * 0.6} ${y + r * 0.6}`} fill="none" />
      )}
    </g>
  )
}

/** Dimension line with end ticks, labelled by a symbol. */
export function Dim({ x1, y1, x2, y2, sym, sub, offset = 14 }: { x1: number; y1: number; x2: number; y2: number; sym: string; sub?: string; offset?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const nx = -Math.sin(a) * offset
  const ny = Math.cos(a) * offset
  const t = 5
  return (
    <g className="fig-dim">
      <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} />
      {[
        [x1, y1],
        [x2, y2],
      ].map(([x, y], i) => (
        <line key={i} x1={x + nx - Math.sin(a) * t} y1={y + ny + Math.cos(a) * t} x2={x + nx + Math.sin(a) * t} y2={y + ny - Math.cos(a) * t} />
      ))}
      <L x={(x1 + x2) / 2 + nx * 1.9} y={(y1 + y2) / 2 + ny * 1.9} sym={sym} sub={sub} />
    </g>
  )
}

// ---------- two-terminal circuit elements, drawn between (x1, y1) and (x2, y2) ----------

type Two = { x1: number; y1: number; x2: number; y2: number }

function TwoTerminal({ x1, y1, x2, y2, body, children }: Two & { body: number; children: ReactNode }) {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const lead = (len - body) / 2
  return (
    <g transform={`translate(${(x1 + x2) / 2} ${(y1 + y2) / 2}) rotate(${a})`}>
      <line className="fig-wire" x1={-len / 2} y1={0} x2={-len / 2 + lead} y2={0} />
      <line className="fig-wire" x1={len / 2 - lead} y1={0} x2={len / 2} y2={0} />
      {children}
    </g>
  )
}

export function Resistor(p: Two) {
  return (
    <TwoTerminal {...p} body={44}>
      <rect className="fig-element" x={-22} y={-8} width={44} height={16} />
    </TwoTerminal>
  )
}

export function Inductor(p: Two) {
  const n = 4
  const r = 6
  const d = Array.from({ length: n }, () => `a${r} ${r} 0 0 1 ${2 * r} 0`).join(' ')
  return (
    <TwoTerminal {...p} body={2 * r * n}>
      <path className="fig-element-line" d={`M${-r * n} 0 ${d}`} fill="none" />
    </TwoTerminal>
  )
}

export function Capacitor(p: Two) {
  return (
    <TwoTerminal {...p} body={10}>
      <line className="fig-element-line" x1={-5} y1={-14} x2={-5} y2={14} />
      <line className="fig-element-line" x1={5} y1={-14} x2={5} y2={14} />
    </TwoTerminal>
  )
}

/** DC source: long line = + terminal, on the (x2, y2) side. */
export function DcSource(p: Two) {
  return (
    <TwoTerminal {...p} body={10}>
      <line className="fig-element-line" x1={-5} y1={-7} x2={-5} y2={7} strokeWidth={4} />
      <line className="fig-element-line" x1={5} y1={-15} x2={5} y2={15} />
    </TwoTerminal>
  )
}

/** Diode (IEC 60617): conducts from (x1, y1) to (x2, y2), the bar on the cathode side. */
export function Diode(p: Two) {
  return (
    <TwoTerminal {...p} body={24}>
      <polygon className="fig-element" points="-12,-12 -12,12 10,0" />
      <line className="fig-element-line" x1={12} y1={-12} x2={12} y2={12} />
    </TwoTerminal>
  )
}

/** Current source (IEC 60617): circle with a line across, the arrow giving the direction from (x1, y1) to (x2, y2). */
export function CurrentSource(p: Two) {
  return (
    <TwoTerminal {...p} body={32}>
      <circle className="fig-element" r={16} />
      <line className="fig-element-line" x1={0} y1={-16} x2={0} y2={16} />
    </TwoTerminal>
  )
}

/** Voltage source of any waveform (circle with a sine). */
export function AcSource(p: Two) {
  return (
    <TwoTerminal {...p} body={32}>
      <circle className="fig-element" r={16} />
      <path className="fig-element-line" d="M-9 0 q4.5 -10 9 0 t9 0" fill="none" />
    </TwoTerminal>
  )
}

export function Switch({ closed = false, ...p }: Two & { closed?: boolean }) {
  return (
    <TwoTerminal {...p} body={36}>
      <circle className="fig-node" cx={-18} cy={0} r={2.5} />
      <circle className="fig-node" cx={18} cy={0} r={2.5} />
      <line className="fig-element-line" x1={-18} y1={0} x2={closed ? 18 : 14} y2={closed ? 0 : -14} />
    </TwoTerminal>
  )
}

export function Meter({ letter = 'G', ...p }: Two & { letter?: string }) {
  return (
    <TwoTerminal {...p} body={30}>
      <circle className="fig-element" r={15} />
      <text className="fig-text" textAnchor="middle" dominantBaseline="central" transform={`rotate(${-(Math.atan2(p.y2 - p.y1, p.x2 - p.x1) * 180) / Math.PI})`}>
        {letter}
      </text>
    </TwoTerminal>
  )
}

// ---------- magnetic objects ----------

/** Bar magnet centred at (x, y), north pole towards `angle` (radians, 0 = right). */
export function Magnet({ x, y, w = 90, h = 26, angle = 0 }: { x: number; y: number; w?: number; h?: number; angle?: number }) {
  const deg = (angle * 180) / Math.PI
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg})`} className="fig-magnet">
      <rect className="pole-s" x={-w / 2} y={-h / 2} width={w / 2} height={h} />
      <rect className="pole-n" x={0} y={-h / 2} width={w / 2} height={h} />
      <text className="fig-text pole-text" x={w / 4} y={0} textAnchor="middle" dominantBaseline="central" transform={`rotate(${-deg} ${w / 4} 0)`}>
        N
      </text>
      <text className="fig-text pole-text" x={-w / 4} y={0} textAnchor="middle" dominantBaseline="central" transform={`rotate(${-deg} ${-w / 4} 0)`}>
        S
      </text>
    </g>
  )
}

/** Side view of a solenoid along x: front half of each turn solid, back half faint. */
export function Coil({ x, y, length, r, turns, cls = 'fig-copper' }: { x: number; y: number; length: number; r: number; turns: number; cls?: string }) {
  const step = length / turns
  const rx = Math.min(step * 0.45, r * 0.35)
  return (
    <g className={cls}>
      {Array.from({ length: turns }, (_, k) => {
        const cx = x + step * (k + 0.5)
        return (
          <g key={k}>
            <path className="coil-back" d={`M${cx - rx * 0.6} ${y - r} A${rx} ${r} 0 0 0 ${cx - rx * 0.6} ${y + r}`} fill="none" />
            <path className="coil-front" d={`M${cx - rx * 0.6} ${y - r} A${rx} ${r} 0 0 1 ${cx + rx * 0.6} ${y + r}`} fill="none" />
          </g>
        )
      })}
    </g>
  )
}

// ---------- field lines ----------

export type Field = (x: number, y: number) => [number, number]

/**
 * Trace a field line from a seed by integrating the normalised field (midpoint method).
 * Stops outside the box, near a sink, or after `max` steps.
 */
export function trace(field: Field, x0: number, y0: number, opts: { step?: number; max?: number; box: [number, number, number, number]; stop?: (x: number, y: number) => boolean; dir?: 1 | -1 }): [number, number][] {
  const { step = 2, max = 2000, box, stop, dir = 1 } = opts
  const pts: [number, number][] = [[x0, y0]]
  let x = x0
  let y = y0
  const unit = (fx: number, fy: number): [number, number] => {
    const n = Math.hypot(fx, fy) || 1
    return [(dir * fx) / n, (dir * fy) / n]
  }
  for (let i = 0; i < max; i++) {
    const [ax, ay] = unit(...field(x, y))
    const [bx, by] = unit(...field(x + (ax * step) / 2, y + (ay * step) / 2))
    x += bx * step
    y += by * step
    pts.push([x, y])
    if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) break
    if (stop?.(x, y)) break
  }
  return pts
}

export function FieldLine({ pts, arrows = [0.5], cls = 'fig-field' }: { pts: [number, number][]; arrows?: number[]; cls?: string }) {
  if (pts.length < 2) return null
  const d = `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`
  return (
    <g className={cls}>
      <path d={d} fill="none" />
      {arrows.map((f) => {
        const i = Math.max(1, Math.min(pts.length - 2, Math.round(f * (pts.length - 1))))
        const [x, y] = pts[i]
        const [xa, ya] = pts[i - 1]
        return <MidArrow key={f} x={x} y={y} angle={Math.atan2(y - ya, x - xa)} cls={`${cls} fig-field-head`} size={5} />
      })}
    </g>
  )
}

/** Field of two opposite point poles (a bar magnet), in the plane through its axis. */
export function barMagnetField(cx: number, cy: number, half: number): Field {
  return (x, y) => {
    let fx = 0
    let fy = 0
    for (const [px, q] of [
      [cx + half, 1],
      [cx - half, -1],
    ]) {
      const dx = x - px
      const dy = y - cy
      const r3 = Math.max(Math.hypot(dx, dy), 1) ** 3
      fx += (q * dx) / r3
      fy += (q * dy) / r3
    }
    return [fx, fy]
  }
}

/** Field of point charges in the plane (3D Coulomb fall-off), charges in arbitrary units. */
export function pointChargesField(charges: { x: number; y: number; q: number }[]): Field {
  return (x, y) => {
    let fx = 0
    let fy = 0
    for (const c of charges) {
      const dx = x - c.x
      const dy = y - c.y
      const r3 = Math.max(Math.hypot(dx, dy), 1) ** 3
      fx += (c.q * dx) / r3
      fy += (c.q * dy) / r3
    }
    return [fx, fy]
  }
}

/**
 * Field lines leaving the positive charges (or entering the negative ones when there are none),
 * with a number of lines proportional to the charge: the picture of Gauss's law.
 */
export function chargeFieldLines(charges: { x: number; y: number; q: number }[], box: [number, number, number, number], perUnit = 12): [number, number][][] {
  const field = pointChargesField(charges)
  const hasPositive = charges.some((c) => c.q > 0)
  const sources = charges.filter((c) => (hasPositive ? c.q > 0 : c.q < 0))
  const sinks = charges.filter((c) => (hasPositive ? c.q < 0 : c.q > 0))
  const out: [number, number][][] = []
  for (const s of sources) {
    const n = Math.max(4, Math.round(Math.abs(s.q) * perUnit))
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / n
      out.push(
        trace(field, s.x + 8 * Math.cos(a), s.y + 8 * Math.sin(a), {
          box,
          dir: hasPositive ? 1 : -1,
          step: 2.5,
          max: 1200,
          stop: (x, y) => sinks.some((c) => Math.hypot(x - c.x, y - c.y) < 8),
        }),
      )
    }
  }
  return out
}

/** A point charge: red disc with + or blue disc with −. */
export function ChargeDot({ x, y, q, r = 11 }: { x: number; y: number; q: number; r?: number }) {
  return (
    <g className={`fig-charge ${q >= 0 ? 'pos' : 'neg'}`}>
      <circle cx={x} cy={y} r={r} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" className="fig-charge-sign">
        {q >= 0 ? '+' : '−'}
      </text>
    </g>
  )
}
