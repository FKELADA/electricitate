// Minimal responsive SVG line plot.
export interface Series {
  x: number[]
  y: number[]
  label: string
  color?: string
  dashed?: boolean
}

function niceTicks(min: number, max: number, n = 5): number[] {
  if (!(max > min)) return [min]
  const step0 = (max - min) / n
  const mag = 10 ** Math.floor(Math.log10(step0))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) ?? step0
  const out: number[] = []
  for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-9; v += step) out.push(Number(v.toPrecision(10)))
  return out
}

const fmt = (v: number) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-2 && v !== 0) ? v.toExponential(1) : String(Number(v.toPrecision(3))))

export function Plot({
  series,
  xLabel,
  yLabel,
  height = 220,
  yMin,
  yMax,
}: {
  series: Series[]
  xLabel: string
  yLabel: string
  height?: number
  yMin?: number
  yMax?: number
}) {
  const W = 600
  const H = height
  const m = { l: 52, r: 12, t: 10, b: 36 }
  const xs = series.flatMap((s) => s.x)
  const ys = series.flatMap((s) => s.y).filter(Number.isFinite)
  const x0 = Math.min(...xs)
  const x1 = Math.max(...xs)
  let y0 = yMin ?? Math.min(0, ...ys)
  let y1 = yMax ?? Math.max(...ys)
  if (y1 === y0) y1 = y0 + 1
  const pad = (y1 - y0) * 0.05
  if (yMin === undefined) y0 -= y0 < 0 ? pad : 0
  if (yMax === undefined) y1 += pad
  const X = (v: number) => m.l + ((v - x0) / (x1 - x0 || 1)) * (W - m.l - m.r)
  const Y = (v: number) => H - m.b - ((v - y0) / (y1 - y0)) * (H - m.t - m.b)
  const palette = ['var(--accent)', 'var(--part-electrification)', 'var(--part-modern)', 'var(--part-future)']
  return (
    <figure className="plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${yLabel} against ${xLabel}`}>
        {niceTicks(y0, y1).map((t) => (
          <g key={`y${t}`}>
            <line x1={m.l} x2={W - m.r} y1={Y(t)} y2={Y(t)} className="grid" />
            <text x={m.l - 6} y={Y(t) + 4} textAnchor="end" className="tick">
              {fmt(t)}
            </text>
          </g>
        ))}
        {niceTicks(x0, x1, 6).map((t) => (
          <g key={`x${t}`}>
            <line x1={X(t)} x2={X(t)} y1={m.t} y2={H - m.b} className="grid" />
            <text x={X(t)} y={H - m.b + 16} textAnchor="middle" className="tick">
              {fmt(t)}
            </text>
          </g>
        ))}
        <line x1={m.l} x2={W - m.r} y1={Y(0)} y2={Y(0)} className="axis" />
        {series.map((s, i) => (
          <polyline
            key={s.label}
            fill="none"
            stroke={s.color ?? palette[i % palette.length]}
            strokeWidth={2}
            strokeDasharray={s.dashed ? '6 4' : undefined}
            points={s.x
              .map((x, k) => [X(x), Y(Math.min(Math.max(s.y[k], y0), y1))])
              .filter(([, y]) => Number.isFinite(y))
              .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
              .join(' ')}
          />
        ))}
        <text x={(W + m.l) / 2} y={H - 4} textAnchor="middle" className="label">
          {xLabel}
        </text>
        <text x={12} y={(H - m.b) / 2} textAnchor="middle" className="label" transform={`rotate(-90 12 ${(H - m.b) / 2})`}>
          {yLabel}
        </text>
      </svg>
      {series.length > 1 && (
        <figcaption className="legend">
          {series.map((s, i) => (
            <span key={s.label}>
              <i style={{ background: s.color ?? palette[i % palette.length] }} className={s.dashed ? 'dashed' : ''} />
              {s.label}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  )
}
