// One-line (single-line) diagrams of networks, laid out instead of drawn.
// Buses are horizontal bars placed at points; lines, transformers, generators, loads and grid
// connections attach to them. Attachment points are spread along each bar, wires are orthogonal,
// transformers sit on their connection, and every label is placed by the shared placer so that it
// does not sit on a wire or another label. Symbols follow IEC 60617: a bar for a bus, a circle with ~
// for a generator, two overlapping circles for a transformer, an arrow for a load.
import { type ReactNode } from 'react'
import { T } from './kit'
import { around, Placer, type Cand, type Placed } from './place'

type Side = 'n' | 's' | 'e' | 'w'
export type Bus = {
  id: string
  at: [number, number]
  /** Bar length in px (default 64). */
  len?: number
  /** Short name drawn at the bar (a number, a letter). */
  name?: string
  /** Extra lines of text placed near the bus (results, ratings). */
  info?: string[]
  tone?: 'ink' | 'field' | 'current' | 'motion'
}
export type Wire = { kind: 'line' | 'trafo'; from: string; to: string; dashed?: boolean; label?: string; tone?: 'ink' | 'field' | 'current' | 'motion' | 'muted' }
export type Device = { kind: 'gen' | 'load' | 'grid' | 'storage'; bus: string; side?: Side; label?: string | string[] }
export type Element = Wire | Device
const isWire = (e: Element): e is Wire => e.kind === 'line' || e.kind === 'trafo'

const BAR_H = 5
const STUB = 34
const GEN_R = 15

export function OneLine({ w = 640, h = 420, label, buses, elements, note, children }: { w?: number; h?: number; label: string; buses: Bus[]; elements: Element[]; note?: string; children?: ReactNode }) {
  const byId = new Map(buses.map((b) => [b.id, b]))
  // A bar grows with the attachments on its busiest side, so that parallel wires stay ~36 px apart.
  const busiest = (b: Bus) => {
    const count = (side: 'n' | 's') =>
      elements.filter((e) => {
        if (isWire(e)) {
          const [me, other] = e.from === b.id ? [b, byId.get(e.to)] : e.to === b.id ? [b, byId.get(e.from)] : [null, null]
          if (!me || !other || Math.abs(other.at[1] - me.at[1]) < 4) return false
          return (other.at[1] > me.at[1]) === (side === 's')
        }
        return e.bus === b.id && (e.side ?? 's') === side
      }).length
    return Math.max(count('n'), count('s'))
  }
  const len = (b: Bus) => b.len ?? Math.max(64, 36 * (busiest(b) + 1))
  const ends = (b: Bus) => [b.at[0] - len(b) / 2, b.at[0] + len(b) / 2] as const

  // ---- 1. sides of every attachment, then spread the attachments along each bar ----
  type Port = { bus: string; side: Side; key: string; toward: number; x: number; y: number }
  const ports: Port[] = []
  const sideTo = (a: Bus, b: Bus): Side => {
    const dy = b.at[1] - a.at[1]
    if (Math.abs(dy) < 4) return b.at[0] > a.at[0] ? 'e' : 'w'
    return dy > 0 ? 's' : 'n'
  }
  elements.forEach((e, i) => {
    if (isWire(e)) {
      const a = byId.get(e.from)!
      const b = byId.get(e.to)!
      ports.push({ bus: a.id, side: sideTo(a, b), key: `${i}a`, toward: b.at[0], x: 0, y: 0 })
      ports.push({ bus: b.id, side: sideTo(b, a), key: `${i}b`, toward: a.at[0], x: 0, y: 0 })
    } else {
      const b = byId.get(e.bus)!
      const side = e.side ?? 's'
      ports.push({ bus: b.id, side, key: `${i}`, toward: b.at[0] + (side === 'e' ? 1e3 : side === 'w' ? -1e3 : 0), x: 0, y: 0 })
    }
  })
  for (const b of buses) {
    const [x0, x1] = ends(b)
    for (const side of ['n', 's'] as const) {
      const mine = ports.filter((p) => p.bus === b.id && p.side === side).sort((p, q) => p.toward - q.toward)
      mine.forEach((p, k) => {
        // a single attachment heads straight for its target when the bar allows it, otherwise spread evenly
        p.x = mine.length === 1 ? Math.min(x1 - 8, Math.max(x0 + 8, p.toward)) : x0 + ((x1 - x0) * (k + 1)) / (mine.length + 1)
        p.y = b.at[1] + (side === 's' ? BAR_H / 2 : -BAR_H / 2)
      })
    }
    for (const p of ports.filter((p) => p.bus === b.id && (p.side === 'e' || p.side === 'w'))) {
      p.x = p.side === 'e' ? x1 : x0
      p.y = b.at[1]
    }
  }
  const port = (key: string) => ports.find((p) => p.key === key)!
  // A lone attachment on its side of a bar lines up with the other end of its wire, when the bar
  // reaches that far, so that the wire is straight instead of jogging.
  elements.forEach((e, i) => {
    if (!isWire(e)) return
    const [p, q] = [port(`${i}a`), port(`${i}b`)]
    if (p.side === 'e' || p.side === 'w') return
    const alone = (r: Port) => ports.filter((o) => o.bus === r.bus && o.side === r.side).length === 1
    const reach = (r: Port, x: number) => {
      const [x0, x1] = ends(byId.get(r.bus)!)
      return x >= x0 + 6 && x <= x1 - 6
    }
    if (alone(q) && reach(q, p.x)) q.x = p.x
    else if (alone(p) && reach(p, q.x)) p.x = q.x
  })

  // ---- 2. routes ----
  const route = (p: Port, q: Port): [number, number][] => {
    if (p.side === 'e' || p.side === 'w') {
      if (Math.abs(p.y - q.y) < 1) return [[p.x, p.y], [q.x, q.y]]
      return [[p.x, p.y], [q.x, p.y], [q.x, q.y]]
    }
    if (Math.abs(p.x - q.x) < 1) return [[p.x, p.y], [q.x, q.y]]
    const my = (p.y + q.y) / 2
    return [[p.x, p.y], [p.x, my], [q.x, my], [q.x, q.y]]
  }
  const placer = new Placer([4, 4, w - 4, h - (note ? 26 : 4)])
  const wires: { pts: [number, number][]; dashed?: boolean; tone?: string; trafo?: [number, number]; label?: string }[] = []
  const devices: { kind: 'gen' | 'load' | 'grid' | 'storage'; x: number; y: number; side: Side; root: [number, number]; label?: string | string[] }[] = []
  elements.forEach((e, i) => {
    if (isWire(e)) {
      const pts = route(port(`${i}a`), port(`${i}b`))
      // transformer: in the middle of the longest segment
      let trafo: [number, number] | undefined
      if (e.kind === 'trafo') {
        let best = 0
        for (let k = 1; k < pts.length; k++) {
          const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])
          if (l > best) [best, trafo] = [l, [(pts[k][0] + pts[k - 1][0]) / 2, (pts[k][1] + pts[k - 1][1]) / 2]]
        }
      }
      wires.push({ pts, dashed: e.dashed, tone: e.tone, trafo, label: e.label })
      placer.line(pts)
      if (trafo) placer.box([trafo[0] - 22, trafo[1] - 22, trafo[0] + 22, trafo[1] + 22])
    } else {
      const p = port(`${i}`)
      const side = e.side ?? 's'
      const [dx, dy] = side === 'e' ? [1, 0] : side === 'w' ? [-1, 0] : side === 's' ? [0, 1] : [0, -1]
      const x = p.x + dx * (STUB + GEN_R)
      const y = p.y + dy * (STUB + GEN_R)
      devices.push({ kind: e.kind, x, y, side, root: [p.x, p.y], label: e.label })
      placer.line([[p.x, p.y], [x - dx * GEN_R, y - dy * GEN_R]])
      placer.box([x - GEN_R - 3, y - GEN_R - 3, x + GEN_R + 3, y + GEN_R + 3])
    }
  })
  buses.forEach((b) => {
    const [x0, x1] = ends(b)
    placer.box([x0 - 2, b.at[1] - 5, x1 + 2, b.at[1] + 5])
  })

  // ---- 3. labels: buses (name alone beside its bar, or name and results in one block), devices, wires ----
  // A bus's results are kept in one block with its name, so a value can never be read as its neighbour's.
  const names: Placed[] = []
  const infos: (Placed & { name?: string })[] = []
  const namePad = (b: Bus) => (b.name ? `${b.name}   ` : '')
  buses.forEach((b) => {
    if (!b.name || b.info?.length) return
    const [x0, x1] = ends(b)
    const y = b.at[1]
    names.push(placer.place(b.name, [{ x: x0 - 8, y, anchor: 'end' }, { x: x1 + 8, y, anchor: 'start' }, { x: x0 + 4, y: y - 14, anchor: 'start' }, { x: x0 + 4, y: y + 16, anchor: 'start' }], 'normal'))
  })
  buses.forEach((b) => {
    if (!b.info?.length) return
    const [x0, x1] = ends(b)
    const y = b.at[1]
    const n = b.info.length
    const text = [namePad(b) + b.info[0], ...b.info.slice(1)]
    // closest to its own bar first: centred above or below, then beside it
    const cands: Cand[] = [
      { x: b.at[0], y: y - 16 - 14 * (n - 1), anchor: 'middle' },
      { x: b.at[0], y: y + 18, anchor: 'middle' },
      { x: x1 + 10, y: y - 7 * (n - 1), anchor: 'start' },
      { x: x0 - 10, y: y - 7 * (n - 1), anchor: 'end' },
      { x: x1 + 6, y: y - 16 - 14 * (n - 1), anchor: 'start' },
      { x: x0 - 6, y: y - 16 - 14 * (n - 1), anchor: 'end' },
      { x: x1 + 6, y: y + 18, anchor: 'start' },
      { x: x0 - 6, y: y + 18, anchor: 'end' },
      { x: b.at[0], y: y - 18 - 14 * (n - 1), anchor: 'middle' },
      { x: b.at[0], y: y + 20, anchor: 'middle' },
    ]
    infos.push({ ...placer.place(text, cands), name: b.name })
  })
  const devLabels = devices.map((d) => (d.label ? placer.place(d.label, around(d.x, d.y, GEN_R + 6)) : null))
  const wireLabels = wires.map((wv) => {
    if (!wv.label) return null
    const cands: Cand[] = []
    for (let k = 1; k < wv.pts.length; k++) {
      const [a, b] = [wv.pts[k - 1], wv.pts[k]]
      const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      if (Math.abs(a[1] - b[1]) < 1) cands.push({ x: m[0], y: m[1] - 11, anchor: 'middle' }, { x: m[0], y: m[1] + 13, anchor: 'middle' })
      else cands.push({ x: m[0] + 8, y: m[1], anchor: 'start' }, { x: m[0] - 8, y: m[1], anchor: 'end' })
    }
    return placer.place(wv.label, cands)
  })

  const lines = (p: Placed, cls = 'fig-small') =>
    p.lines.map((t, i) => (
      <T key={i} x={p.x} y={p.y + i * 14} anchor={p.anchor} cls={cls}>
        {t}
      </T>
    ))

  return (
    <svg className="fig-svg fig-oneline" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      {wires.map((wv, i) => (
        <g key={`w${i}`}>
          <path className="fig-wire" d={`M${wv.pts.map(([x, y]) => `${x} ${y}`).join('L')}`} strokeDasharray={wv.dashed ? '7 5' : undefined} style={wv.tone ? { stroke: wv.tone === 'muted' ? 'var(--muted)' : `var(--fig-${wv.tone})` } : undefined} />
          {wv.trafo && (
            // two overlapping windings, oriented along the wire
            <g>
              {(() => {
                const k = wv.pts.findIndex((p, j) => j > 0 && Math.min(p[0], wv.pts[j - 1][0]) <= wv.trafo![0] + 0.5 && Math.max(p[0], wv.pts[j - 1][0]) >= wv.trafo![0] - 0.5 && Math.min(p[1], wv.pts[j - 1][1]) <= wv.trafo![1] + 0.5 && Math.max(p[1], wv.pts[j - 1][1]) >= wv.trafo![1] - 0.5)
                const vertical = k > 0 && Math.abs(wv.pts[k][0] - wv.pts[k - 1][0]) < 1
                const [dx, dy] = vertical ? [0, 8] : [8, 0]
                return (
                  <>
                    <circle className="fig-element" cx={wv.trafo[0] - dx} cy={wv.trafo[1] - dy} r={11} />
                    <circle className="fig-element fig-trafo-2" cx={wv.trafo[0] + dx} cy={wv.trafo[1] + dy} r={11} />
                  </>
                )
              })()}
            </g>
          )}
        </g>
      ))}
      {devices.map((d, i) => {
        const [rx, ry] = d.root
        const [dx, dy] = d.side === 'e' ? [1, 0] : d.side === 'w' ? [-1, 0] : d.side === 's' ? [0, 1] : [0, -1]
        const stubEnd: [number, number] = [d.x - dx * GEN_R, d.y - dy * GEN_R]
        return (
          <g key={`d${i}`}>
            {d.kind === 'load' ? (
              // a load: an arrow leaving the bus
              <g className="fig-arrow">
                <line x1={rx} y1={ry} x2={d.x - dx * 6} y2={d.y - dy * 6} />
                <polygon points={`${d.x + dx * 6},${d.y + dy * 6} ${d.x - dx * 6 - dy * 7},${d.y - dy * 6 - dx * 7} ${d.x - dx * 6 + dy * 7},${d.y - dy * 6 + dx * 7}`} />
              </g>
            ) : (
              <>
                <line className="fig-wire" x1={rx} y1={ry} x2={stubEnd[0]} y2={stubEnd[1]} />
                {d.kind === 'grid' ? (
                  <g>
                    <rect className="fig-element" x={d.x - GEN_R} y={d.y - GEN_R} width={2 * GEN_R} height={2 * GEN_R} rx={3} />
                    <path className="fig-element-line" data-qa="ignore" d={`M${d.x - GEN_R} ${d.y + GEN_R}L${d.x + GEN_R} ${d.y - GEN_R}M${d.x - GEN_R} ${d.y}L${d.x} ${d.y - GEN_R}M${d.x} ${d.y + GEN_R}L${d.x + GEN_R} ${d.y}`} />
                  </g>
                ) : d.kind === 'storage' ? (
                  <g>
                    <rect className="fig-element" x={d.x - GEN_R} y={d.y - GEN_R * 0.7} width={2 * GEN_R} height={1.4 * GEN_R} rx={3} />
                    <path className="fig-element-line" data-qa="ignore" d={`M${d.x - 6} ${d.y}H${d.x + 6}M${d.x - 3} ${d.y - 5}V${d.y + 5}M${d.x + 2} ${d.y - 3}V${d.y + 3}`} />
                  </g>
                ) : (
                  <g>
                    <circle className="fig-element" cx={d.x} cy={d.y} r={GEN_R} />
                    <path className="fig-element-line" data-qa="ignore" d={`M${d.x - 8} ${d.y}c3 -7 5 -7 8 0s5 7 8 0`} />
                  </g>
                )}
              </>
            )}
          </g>
        )
      })}
      {buses.map((b) => {
        const [x0, x1] = ends(b)
        return <rect key={b.id} className="fig-busbar" x={x0} y={b.at[1] - BAR_H / 2} width={x1 - x0} height={BAR_H} rx={1.5} style={b.tone ? { fill: `var(--fig-${b.tone})` } : undefined} />
      })}
      {names.map((p, i) => (
        <g key={`n${i}`}>{lines(p, 'fig-text fig-bus-name')}</g>
      ))}
      {infos.map((p, i) => (
        <g key={`i${i}`}>
          {p.lines.map((t, j) => (
            <T key={j} x={p.x} y={p.y + j * 14} anchor={p.anchor} cls="fig-small">
              {j === 0 && p.name ? (
                <>
                  <tspan className="fig-bus-name">{p.name}</tspan>
                  {`  ${t.slice(p.name.length).trimStart()}`}
                </>
              ) : (
                t
              )}
            </T>
          ))}
        </g>
      ))}
      {devLabels.map((p, i) => p && <g key={`dl${i}`}>{lines(p)}</g>)}
      {wireLabels.map((p, i) => p && <g key={`wl${i}`}>{lines(p)}</g>)}
      {children}
      {note && (
        <T x={12} y={h - 12} anchor="start" cls="fig-small">
          {note}
        </T>
      )}
    </svg>
  )
}

