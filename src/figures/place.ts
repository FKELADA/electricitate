// Label placement shared by the layout components (chart, one-line diagrams, block diagrams).
// Everything already drawn is registered as an obstacle (polylines sampled every few pixels, boxes);
// a label is tried at candidate positions and keeps the one that covers the fewest obstacle points,
// overlaps no label or box already placed, and stays inside the bounds. Placed labels become boxes.

export type Anchor = 'start' | 'middle' | 'end'
export type Cand = { x: number; y: number; anchor: Anchor }
export type Box = [number, number, number, number]
export type Placed = Cand & { lines: string[]; box: Box }

/** Average glyph width, enough to lay out before the browser measures: 12 px and 14 px sans text. */
export const CHAR_W = { small: 6.4, normal: 7.6 } as const

export class Placer {
  points: [number, number][] = []
  boxes: Box[] = []
  bounds: Box
  constructor(bounds: Box) {
    this.bounds = bounds
  }

  line(pts: [number, number][], step = 3) {
    for (let k = 1; k < pts.length; k++) {
      const [a, b] = [pts[k - 1], pts[k]]
      const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))
      for (let j = 0; j <= n; j++) this.points.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n])
    }
    return this
  }

  box(b: Box) {
    this.boxes.push(b)
    return this
  }

  /** The box a label would occupy; y is the middle of the first line. */
  measure(c: Cand, lines: string[], size: keyof typeof CHAR_W = 'small'): Box {
    const lh = size === 'small' ? 14 : 17
    const tw = Math.max(...lines.map((l) => l.length)) * CHAR_W[size]
    const x0 = c.anchor === 'start' ? c.x : c.anchor === 'end' ? c.x - tw : c.x - tw / 2
    return [x0 - 2, c.y - lh / 2 - 1, x0 + tw + 2, c.y + lh / 2 + (lines.length - 1) * lh]
  }

  score(b: Box) {
    const [x0, y0, x1, y1] = b
    let s = this.points.filter(([u, v]) => u >= x0 && u <= x1 && v >= y0 && v <= y1).length
    s += this.boxes.filter(([a0, b0, a1, b1]) => x0 < a1 && x1 > a0 && y0 < b1 && y1 > b0).length * 50
    const [bx0, by0, bx1, by1] = this.bounds
    if (x0 < bx0 || y0 < by0 || x1 > bx1 || y1 > by1) s += 500
    return s
  }

  place(text: string | string[], cands: Cand[], size: keyof typeof CHAR_W = 'small'): Placed {
    const lines = Array.isArray(text) ? text : [text]
    let best = cands[0]
    let bestScore = Infinity
    cands.forEach((c, order) => {
      const s = this.score(this.measure(c, lines, size)) + order * 0.01 // ties go to the preferred (first) candidate
      if (s < bestScore) [best, bestScore] = [c, s]
    })
    const box = this.measure(best, lines, size)
    this.boxes.push(box)
    return { ...best, lines, box }
  }
}

/** Eight positions around a point, at distance d: right, left, above, below, then the diagonals. */
export function around(x: number, y: number, d = 10): Cand[] {
  return [
    { x: x + d, y, anchor: 'start' },
    { x: x - d, y, anchor: 'end' },
    { x, y: y - d - 4, anchor: 'middle' },
    { x, y: y + d + 5, anchor: 'middle' },
    { x: x + d - 2, y: y - d - 2, anchor: 'start' },
    { x: x + d - 2, y: y + d + 2, anchor: 'start' },
    { x: x - d + 2, y: y - d - 2, anchor: 'end' },
    { x: x - d + 2, y: y + d + 2, anchor: 'end' },
  ]
}
