// Declarative charts for computed figures: one look for every plot of the encyclopedia.
// A chart is described, not drawn: axes (linear or log, with nice ticks), series (functions or points),
// marks, reference lines, shaded bands and a legend placed automatically in the emptiest corner.
// Labels follow the kit's rule: registered symbols through <L>, plain words through <T>.
import { useId, type ReactNode } from 'react'
import { L, T } from './kit'

export type Tone = 'ink' | 'field' | 'current' | 'motion' | 'force' | 'copper' | 'muted'
const colour = (t: Tone = 'ink') => (t === 'muted' ? 'var(--muted)' : `var(--fig-${t})`)
const dashes = { solid: undefined, dash: '7 4', dot: '2 4' } as const

export type Axis = {
  min: number
  max: number
  log?: boolean
  /** Tick values, or an approximate count (default 5). */
  ticks?: number[] | number
  format?: (v: number) => string
  /** Registered symbol of the quantity, typeset at the end of the axis. */
  sym?: string
  sub?: string
  /** Unit or plain-word title, shown next to the symbol. */
  unit?: string
}

export type Series = {
  fn?: (x: number) => number
  pts?: [number, number][]
  samples?: number
  domain?: [number, number]
  tone?: Tone
  width?: number
  dash?: keyof typeof dashes
  /** Entry in the legend. */
  legend?: string
  /** A registered symbol typeset at the start of the legend entry (e.g. the parameter that differs between curves). */
  sym?: string
  symSub?: string
  /** Direct label next to the curve, at x = labelAt (default: the end of the curve). */
  label?: string
  labelAt?: number
  labelSide?: 'above' | 'below'
}

export type Mark = { x: number; y: number; tone?: Tone; r?: number; label?: string; side?: 'right' | 'left' | 'above' | 'below' }
export type Rule = { at: number; label?: string; tone?: Tone }
export type Band = { x: [number, number]; y: [number, number]; tone?: Tone; label?: string; opacity?: number }

export type Scale = { x: (v: number) => number; y: (v: number) => number; left: number; right: number; top: number; bottom: number }

const TEXT_W = 6.4 // average width of a 12 px label character, used for layout before measuring

function niceTicks(min: number, max: number, count: number): number[] {
  const span = max - min
  const raw = span / Math.max(1, count)
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => span / s <= count + 0.5) ?? 10 * mag
  const out: number[] = []
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + 1e-9 * span; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v)
  return out
}

function logTicks(min: number, max: number): number[] {
  const out: number[] = []
  for (let e = Math.ceil(Math.log10(min) - 1e-9); e <= Math.log10(max) + 1e-9; e++) out.push(Math.pow(10, e))
  return out
}

const defaultFormat = (v: number) => {
  const a = Math.abs(v)
  if (a === 0) return '0'
  if (a >= 1e4 || a < 1e-3) return v.toExponential(0).replace('e+', 'e')
  return String(Number(v.toPrecision(4)))
}

export function Chart({
  w = 620,
  h = 290,
  label,
  x,
  y,
  series = [],
  marks = [],
  hrules = [],
  vrules = [],
  bands = [],
  legend = 'auto',
  note,
  children,
}: {
  w?: number
  h?: number
  label: string
  x: Axis
  y: Axis
  series?: Series[]
  marks?: Mark[]
  hrules?: Rule[]
  vrules?: Rule[]
  bands?: Band[]
  legend?: 'auto' | 'none' | 'tl' | 'tr' | 'bl' | 'br'
  note?: string
  children?: (s: Scale) => ReactNode
}) {
  const clip = useId().replace(/:/g, '')
  const left = 64
  const right = w - 30
  const below = note ? 62 : 44
  const map = (a: Axis, lo: number, hi: number) => {
    if (a.log) {
      const l0 = Math.log10(a.min)
      const l1 = Math.log10(a.max)
      return (v: number) => lo + ((hi - lo) * (Math.log10(Math.max(v, 1e-300)) - l0)) / (l1 - l0)
    }
    return (v: number) => lo + ((hi - lo) * (v - a.min)) / (a.max - a.min)
  }
  const ticksOf = (a: Axis) => (Array.isArray(a.ticks) ? a.ticks : a.log ? logTicks(a.min, a.max) : niceTicks(a.min, a.max, a.ticks ?? 5))
  const fx = x.format ?? defaultFormat
  const fy = y.format ?? defaultFormat
  // Sample every series once, in pixels: used to draw, to place the legend and the labels.
  const sample = (top: number, bottom: number) => {
    const sx = map(x, left, right)
    const sy = map(y, bottom, top)
    const drawn = series.map((s) => {
      let pts: [number, number][]
      if (s.pts) pts = s.pts
      else {
        const [a, b] = s.domain ?? [x.min, x.max]
        const n = s.samples ?? 240
        pts = []
        for (let k = 0; k <= n; k++) {
          const v = x.log ? Math.pow(10, Math.log10(a) + ((Math.log10(b) - Math.log10(a)) * k) / n) : a + ((b - a) * k) / n
          const r = s.fn!(v)
          if (Number.isFinite(r)) pts.push([v, r])
        }
      }
      return { s, px: pts.map(([u, v]) => [sx(u), sy(v)] as [number, number]) }
    })
    return { sx, sy, drawn, top, bottom }
  }

  // Legend: the corner whose box covers no curve; if every corner does, a row above the plot,
  // and the drawing grows by that row so that the plot keeps its size.
  const entries = series.filter((s) => s.legend)
  const SYM_W = 16 // room for a typeset symbol in a legend entry
  const rowH = series.some((s) => s.legend && s.sym) ? 22 : 18 // typeset symbols are taller than text
  const lw = Math.max(0, ...entries.map((s) => s.legend!.length * TEXT_W + (s.sym ? SYM_W : 0))) + 36
  const lh = entries.length * rowH + 8
  const cornersAt = (top: number, bottom: number) => ({ tl: [left + 10, top + 4], tr: [right - lw - 4, top + 4], bl: [left + 10, bottom - lh - 6], br: [right - lw - 4, bottom - lh - 6] }) as const
  let pass = sample(30, h - below)
  const costAt = (c: 'tl' | 'tr' | 'bl' | 'br') => {
    const [cx, cy] = cornersAt(pass.top, pass.bottom)[c]
    return pass.drawn.reduce((n, d) => n + d.px.filter((p) => p[0] > cx - 6 && p[0] < cx + lw + 6 && p[1] > cy - 6 && p[1] < cy + lh + 6).length, 0)
  }
  const bestCorner = (['tr', 'tl', 'br', 'bl'] as const).reduce((best, c) => (costAt(c) < costAt(best) ? c : best))
  const outside = legend === 'auto' && entries.length > 0 && costAt(bestCorner) > 0
  // row layout of an outside legend: entries flow left to right and wrap
  const flow: { x: number; row: number }[] = []
  let cx0 = left
  let row = 0
  for (const s of entries) {
    const ew = s.legend!.length * TEXT_W + (s.sym ? SYM_W : 0) + 40
    if (cx0 + ew > right && cx0 > left) [cx0, row] = [left, row + 1]
    flow.push({ x: cx0, row })
    cx0 += ew
  }
  const extra = outside ? (row + 1) * rowH + 10 : 0
  const H = h + extra
  if (outside) pass = sample(30 + extra, H - below)
  const { sx, sy, drawn, top, bottom } = pass
  const scale: Scale = { x: sx, y: sy, left, right, top, bottom }
  const inside = (p: [number, number]) => p[0] >= left && p[0] <= right && p[1] >= top && p[1] <= bottom
  const corner = outside ? null : legend === 'auto' ? bestCorner : legend === 'none' ? null : legend
  const [lx, ly] = corner && entries.length ? cornersAt(top, bottom)[corner] : [0, 0]
  // A curve is cut where it leaves the plot (clip masks are ignored by hit tests, and by some exports).
  const clippedPath = (px: [number, number][]) => {
    const lo = top - 2
    const hi = bottom + 2
    let d = ''
    let pen = false
    for (let k = 0; k < px.length; k++) {
      const p = px[k]
      const inY = p[1] >= lo && p[1] <= hi
      const prev = px[k - 1]
      if (inY) {
        if (!pen && prev) {
          const yb = prev[1] < lo ? lo : hi
          const t = (yb - prev[1]) / (p[1] - prev[1])
          d += `M${(prev[0] + (p[0] - prev[0]) * t).toFixed(1)} ${yb.toFixed(1)}L`
        } else d += pen ? 'L' : 'M'
        d += `${p[0].toFixed(1)} ${p[1].toFixed(1)}`
        pen = true
      } else if (pen && prev) {
        const yb = p[1] < lo ? lo : hi
        const t = (yb - prev[1]) / (p[1] - prev[1])
        d += `L${(prev[0] + (p[0] - prev[0]) * t).toFixed(1)} ${yb.toFixed(1)}`
        pen = false
      }
    }
    return d
  }

  // ---------- label placement ----------
  // Obstacles are the drawn curves and rules, densified to points every few pixels; every label is
  // tried at several candidate positions and keeps the one that covers the fewest obstacle points,
  // overlaps no label already placed, and stays inside the plot.
  const obstacles: [number, number][] = []
  const addLine = (pts: [number, number][]) => {
    for (let k = 1; k < pts.length; k++) {
      const [a, b] = [pts[k - 1], pts[k]]
      const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3))
      for (let j = 0; j < n; j++) {
        const p: [number, number] = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        if (inside(p)) obstacles.push(p)
      }
    }
  }
  drawn.forEach((d) => addLine(d.px))
  hrules.forEach((r) => addLine([[left, sy(r.at)], [right, sy(r.at)]]))
  vrules.forEach((r) => addLine([[sx(r.at), top], [sx(r.at), bottom]]))
  marks.forEach((m) => obstacles.push([sx(m.x), sy(m.y)]))
  type Anchor = 'start' | 'middle' | 'end'
  type Placed = { x: number; y: number; anchor: Anchor; text: string }
  const boxes: [number, number, number, number][] = []
  if (corner && entries.length) boxes.push([lx, ly, lx + lw, ly + lh])
  const boxOf = (c: { x: number; y: number; anchor: Anchor }, text: string): [number, number, number, number] => {
    const tw = text.length * TEXT_W
    const x0 = c.anchor === 'start' ? c.x : c.anchor === 'end' ? c.x - tw : c.x - tw / 2
    return [x0 - 2, c.y - 8, x0 + tw + 2, c.y + 7]
  }
  const place = (text: string, cands: { x: number; y: number; anchor: Anchor }[]): Placed => {
    let best = cands[0]
    let bestScore = Infinity
    cands.forEach((c, order) => {
      const [x0, y0, x1, y1] = boxOf(c, text)
      let score = order * 0.01 // ties go to the first (preferred) candidate
      score += obstacles.filter(([u, v]) => u >= x0 && u <= x1 && v >= y0 && v <= y1).length
      score += boxes.filter(([a0, b0, a1, b1]) => x0 < a1 && x1 > a0 && y0 < b1 && y1 > b0).length * 50
      if (x0 < left - 50 || x1 > w - 2 || y0 < 2 || y1 > bottom + 2) score += 500
      if (score < bestScore) [best, bestScore] = [c, score]
    })
    boxes.push(boxOf(best, text))
    return { ...best, text }
  }
  const around = (px: number, py: number, d = 10): { x: number; y: number; anchor: Anchor }[] => [
    { x: px + d, y: py, anchor: 'start' },
    { x: px - d, y: py, anchor: 'end' },
    { x: px, y: py - d - 4, anchor: 'middle' },
    { x: px, y: py + d + 5, anchor: 'middle' },
    { x: px + d - 2, y: py - d - 2, anchor: 'start' },
    { x: px + d - 2, y: py + d + 2, anchor: 'start' },
    { x: px - d + 2, y: py - d - 2, anchor: 'end' },
    { x: px - d + 2, y: py + d + 2, anchor: 'end' },
  ]
  const bandLabels = bands.map((b) => {
    if (!b.label) return null
    const [x0, x1, yTop, yBot] = [sx(b.x[0]), sx(b.x[1]), sy(b.y[1]), sy(b.y[0])]
    const cands = [0.5, 0.25, 0.75].flatMap((f) => [
      { x: x0 + (x1 - x0) * f, y: yTop + 14, anchor: 'middle' as const },
      { x: x0 + (x1 - x0) * f, y: yBot - 10, anchor: 'middle' as const },
    ])
    return place(b.label, cands)
  })
  const hLabels = hrules.map((r) => (r.label ? place(r.label, [right - 4, left + 6, (left + right) / 2].flatMap((x0, i) => [-9, 12].map((dy) => ({ x: x0, y: sy(r.at) + dy, anchor: (['end', 'start', 'middle'] as const)[i] })))) : null))
  const vLabels = vrules.map((r) => (r.label ? place(r.label, [top + 8, bottom - 10, (top + bottom) / 2].flatMap((y0) => [{ x: sx(r.at) + 5, y: y0, anchor: 'start' as const }, { x: sx(r.at) - 5, y: y0, anchor: 'end' as const }])) : null))
  const direct = drawn
    .filter((d) => d.s.label)
    .map((d) => {
      const vis = d.px.filter(inside)
      const at = d.s.labelAt
      const spots: [number, number][] = at !== undefined && d.s.fn ? [[sx(at), sy(d.s.fn(at))]] : []
      for (const f of [0.92, 0.75, 0.5, 0.3]) if (vis.length) spots.push(vis[Math.floor((vis.length - 1) * f)])
      const pref = d.s.labelSide === 'below' ? [3, 5, 7] : [2, 4, 6]
      return { tone: d.s.tone, ...place(d.s.label!, spots.flatMap(([u, v]) => { const a = around(u, v, 12); return [...pref.map((i) => a[i]), ...a] })) }
    })
  const markLabels = marks.map((m) => {
    if (!m.label) return null
    const a = around(sx(m.x), sy(m.y))
    const order = { right: 0, left: 1, above: 2, below: 3 } as const
    return place(m.label, m.side ? [a[order[m.side]], ...a] : a)
  })

  const xt = ticksOf(x)
  const yt = ticksOf(y)
  const xTitleW = (x.unit?.length ?? 0) * TEXT_W
  return (
    <svg className="fig-svg fig-chart" viewBox={`0 0 ${w} ${H}`} role="img" aria-label={label}>
      <defs>
        <clipPath id={clip}>
          <rect x={left} y={top - 2} width={right - left} height={bottom - top + 4} />
        </clipPath>
      </defs>
      <g data-qa="ignore">
        {yt.map((v) => (
          <line key={`gy${v}`} className="fig-chart-grid" x1={left} x2={right} y1={sy(v)} y2={sy(v)} />
        ))}
        {xt.map((v) => (
          <line key={`gx${v}`} className="fig-chart-grid" y1={top} y2={bottom} x1={sx(v)} x2={sx(v)} />
        ))}
      </g>
      {bands.map((b, i) => (
        <g key={`b${i}`}>
          <rect data-qa="ignore" x={sx(b.x[0])} y={sy(b.y[1])} width={sx(b.x[1]) - sx(b.x[0])} height={sy(b.y[0]) - sy(b.y[1])} fill={colour(b.tone)} opacity={b.opacity ?? 0.14} rx={6} />
          {bandLabels[i] && (
            <T x={bandLabels[i]!.x} y={bandLabels[i]!.y} anchor={bandLabels[i]!.anchor} cls="fig-small fig-chart-band-label">
              {b.label}
            </T>
          )}
        </g>
      ))}
      <g className="fig-chart-axis" data-qa="ignore">
        <line x1={left} x2={right} y1={bottom} y2={bottom} />
        <line x1={left} x2={left} y1={top} y2={bottom} />
        {xt.map((v) => (
          <line key={`tx${v}`} x1={sx(v)} x2={sx(v)} y1={bottom} y2={bottom + 5} />
        ))}
        {yt.map((v) => (
          <line key={`ty${v}`} x1={left - 5} x2={left} y1={sy(v)} y2={sy(v)} />
        ))}
      </g>
      {xt.map((v) => (
        <T key={`lx${v}`} x={sx(v)} y={bottom + 16} cls="fig-small">
          {fx(v)}
        </T>
      ))}
      {yt.map((v) => (
        <T key={`ly${v}`} x={left - 9} y={sy(v)} anchor="end" cls="fig-small">
          {fy(v)}
        </T>
      ))}
      {y.sym && <L x={left - 4} y={top - 16} sym={y.sym} sub={y.sub} anchor="end" />}
      {y.unit && (
        <T x={left + 4} y={top - 16} anchor="start" cls="fig-small">
          {y.unit}
        </T>
      )}
      {x.unit && (
        <T x={right} y={bottom + 34} anchor="end" cls="fig-small">
          {x.unit}
        </T>
      )}
      {x.sym && <L x={right - xTitleW - (x.unit ? 6 : 0)} y={bottom + 33} sym={x.sym} sub={x.sub} anchor="end" />}
      <g clipPath={`url(#${clip})`}>
        {hrules.map((r, i) => (
          <line key={`h${i}`} className="fig-chart-rule" x1={left} x2={right} y1={sy(r.at)} y2={sy(r.at)} stroke={colour(r.tone ?? 'muted')} />
        ))}
        {vrules.map((r, i) => (
          <line key={`v${i}`} className="fig-chart-rule" y1={top} y2={bottom} x1={sx(r.at)} x2={sx(r.at)} stroke={colour(r.tone ?? 'muted')} />
        ))}
        {drawn.map((d, i) => (
          <path
            key={`s${i}`}
            d={clippedPath(d.px)}
            fill="none"
            stroke={colour(d.s.tone)}
            strokeWidth={d.s.width ?? 2.4}
            strokeDasharray={dashes[d.s.dash ?? 'solid']}
            strokeLinejoin="round"
          />
        ))}
      </g>
      {[...hLabels, ...vLabels].map(
        (p, i) =>
          p && (
            <T key={`rl${i}`} x={p.x} y={p.y} anchor={p.anchor} cls="fig-small">
              {p.text}
            </T>
          ),
      )}
      {marks.map((m, i) => (
        <circle key={`m${i}`} cx={sx(m.x)} cy={sy(m.y)} r={m.r ?? 4.5} fill={colour(m.tone)} stroke="var(--surface)" strokeWidth={1.5} />
      ))}
      {markLabels.map(
        (p, i) =>
          p && (
            <T key={`ml${i}`} x={p.x} y={p.y} anchor={p.anchor} cls="fig-small">
              {p.text}
            </T>
          ),
      )}
      {direct.map((d, i) => (
        <T key={`d${i}`} x={d.x} y={d.y} anchor={d.anchor} cls="fig-small fig-chart-label">
          {d.text}
        </T>
      ))}
      {corner && entries.length > 0 && (
        <g className="fig-chart-legend">
          <rect x={lx} y={ly} width={lw} height={lh} rx={6} />
          {entries.map((s, i) => (
            <g key={`e${i}`}>
              <line data-qa="ignore" x1={lx + 8} x2={lx + 28} y1={ly + 13 + rowH * i} y2={ly + 13 + rowH * i} stroke={colour(s.tone)} strokeWidth={s.width ?? 2.4} strokeDasharray={dashes[s.dash ?? 'solid']} />
              {s.sym && <L x={lx + 32} y={ly + 13 + rowH * i} sym={s.sym} sub={s.symSub} anchor="start" />}
              <T x={lx + 34 + (s.sym ? SYM_W : 0)} y={ly + 13 + rowH * i} anchor="start" cls="fig-small">
                {s.legend!}
              </T>
            </g>
          ))}
        </g>
      )}
      {outside &&
        entries.map((s, i) => (
          <g key={`o${i}`} className="fig-chart-legend-row">
            <line data-qa="ignore" x1={flow[i].x} x2={flow[i].x + 20} y1={14 + rowH * flow[i].row} y2={14 + rowH * flow[i].row} stroke={colour(s.tone)} strokeWidth={s.width ?? 2.4} strokeDasharray={dashes[s.dash ?? 'solid']} />
            {s.sym && <L x={flow[i].x + 24} y={14 + rowH * flow[i].row} sym={s.sym} sub={s.symSub} anchor="start" />}
            <T x={flow[i].x + 26 + (s.sym ? SYM_W : 0)} y={14 + rowH * flow[i].row} anchor="start" cls="fig-small">
              {s.legend!}
            </T>
          </g>
        ))}
      {children?.(scale)}
      {note && (
        <T x={left} y={H - 12} anchor="start" cls="fig-small">
          {note}
        </T>
      )}
    </svg>
  )
}
