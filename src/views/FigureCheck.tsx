// One figure on its own page (#/figure/:id), with an automatic layout check.
// scripts/check-figures.mjs opens this route in headless Chrome for every drawn figure and reads the
// result from <pre id="fig-check">: labels that overlap each other, labels that leave the drawing,
// and labels that a line or a curve runs through. Drawings opt an element out with data-qa="ignore".
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Figure } from '../components/Figure'

type Box = { kind: string; text: string; x: number; y: number; w: number; h: number }
type Issue = { type: 'overlap' | 'outside' | 'crossed'; a: string; b?: string }

function svgBox(svg: SVGSVGElement, r: DOMRect): { x: number; y: number; w: number; h: number } {
  const m = svg.getScreenCTM()!.inverse()
  const p1 = new DOMPoint(r.left, r.top).matrixTransform(m)
  const p2 = new DOMPoint(r.right, r.bottom).matrixTransform(m)
  return { x: p1.x, y: p1.y, w: p2.x - p1.x, h: p2.y - p1.y }
}

/** Collect label boxes (SVG text and typeset symbols) in the drawing's own coordinates. */
function labels(svg: SVGSVGElement): Box[] {
  const out: Box[] = []
  svg.querySelectorAll<SVGTextElement>('text').forEach((t) => {
    if (t.closest('[data-qa="ignore"]') || !t.textContent?.trim()) return
    out.push({ kind: 'text', text: t.textContent.trim(), ...svgBox(svg, t.getBoundingClientRect()) })
  })
  svg.querySelectorAll<HTMLElement>('foreignObject .katex').forEach((k) => {
    if (k.closest('[data-qa="ignore"]')) return
    const sym = k.closest('foreignObject')?.getAttribute('data-sym') ?? 'symbol'
    out.push({ kind: 'symbol', text: `{${sym}}`, ...svgBox(svg, k.getBoundingClientRect()) })
  })
  return out.filter((b) => b.w > 0 && b.h > 0)
}

function intersect(a: Box, b: Box, pad = 1) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) - pad
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) - pad
  return w > 0 && h > 0 ? w * h : 0
}

export function check(svg: SVGSVGElement): Issue[] {
  const issues: Issue[] = []
  const vb = svg.viewBox.baseVal
  const boxes = labels(svg)
  for (let i = 0; i < boxes.length; i++) {
    const a = boxes[i]
    if (a.x < vb.x - 1 || a.y < vb.y - 1 || a.x + a.w > vb.x + vb.width + 1 || a.y + a.h > vb.y + vb.height + 1) issues.push({ type: 'outside', a: a.text })
    for (let j = i + 1; j < boxes.length; j++) if (intersect(a, boxes[j]) > 6) issues.push({ type: 'overlap', a: a.text, b: boxes[j].text })
  }
  // Strokes through labels: sample the inner part of each label box and ask every stroked shape.
  const shapes = [...svg.querySelectorAll<SVGGeometryElement>('path, line, polyline, polygon, circle, rect, ellipse')].filter(
    (s) => !s.closest('[data-qa="ignore"]') && !s.closest('foreignObject') && getComputedStyle(s).stroke !== 'none' && getComputedStyle(s).visibility !== 'hidden',
  )
  for (const b of boxes) {
    const pts: DOMPoint[] = []
    // dense enough (every 2 px across) to catch a thin vertical stroke through a word
    const cols = Math.max(4, Math.floor(b.w / 2))
    for (let i = 1; i < cols; i++) for (let j = 1; j < 4; j++) pts.push(new DOMPoint(b.x + (b.w * i) / cols, b.y + (b.h * j) / 4))
    for (const s of shapes) {
      if (pts.some((p) => s.isPointInStroke(p))) {
        issues.push({ type: 'crossed', a: b.text, b: s.tagName })
        break
      }
    }
  }
  return issues
}

export function FigureCheck() {
  const { id = '' } = useParams()
  const [report, setReport] = useState<string>('pending')
  useEffect(() => {
    // Let KaTeX and the fonts settle before measuring.
    const t = window.setTimeout(() => {
      const svg = document.querySelector<SVGSVGElement>('.figure-check .fig-svg')
      setReport(JSON.stringify(svg ? { id, issues: check(svg) } : { id, issues: [], note: 'no drawing (image or missing)' }))
    }, 600)
    return () => window.clearTimeout(t)
  }, [id])
  return (
    <div className="article figure-check">
      <Figure id={id} />
      <pre id="fig-check" className="fig-check-report">
        {report}
      </pre>
    </div>
  )
}
