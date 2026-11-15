// Drag point charges, watch the field lines, and probe the field with a test charge.
import { useMemo, useRef, useState } from 'react'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { Tex } from '../components/Tex'
import { Arrow, chargeFieldLines, ChargeDot, FieldLine, Svg } from '../figures/kit'
import { LAB } from './registry'
import { LabFrame, Predict } from './ui'

type Charge = { id: number; x: number; y: number; q: number }
const W = 600
const H = 380
const MM = 1e-3 // one drawing unit is one millimetre
const UNIT = 1e-9 // charges in nanocoulombs
const eq = (id: string) => content.equation.get(id)!

const START: Charge[] = [
  { id: 1, x: 220, y: 190, q: 1 },
  { id: 2, x: 380, y: 190, q: -1 },
]

export function ChargesField() {
  const [charges, setCharges] = useState<Charge[]>(START)
  const [probe, setProbe] = useState({ x: 300, y: 90 })
  const [drag, setDrag] = useState<number | 'probe' | null>(null)
  const svgRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(3)

  const lines = useMemo(() => chargeFieldLines(charges, [-50, -50, W + 50, H + 50], 10), [charges])

  // Field at the probe: each charge's field from the registry (point-charge-field), added as vectors.
  const field = useMemo(() => {
    let ex = 0
    let ey = 0
    for (const c of charges) {
      const dx = (probe.x - c.x) * MM
      const dy = (probe.y - c.y) * MM
      const r = Math.max(Math.hypot(dx, dy), 2 * MM)
      const e = solveEquation(eq('point-charge-field'), 'electricField', { charge: c.q * UNIT, distance: r })
      ex += (e * dx) / r
      ey += (e * dy) / r
    }
    return { ex, ey, e: Math.hypot(ex, ey) }
  }, [charges, probe])
  const force = solveEquation(eq('force-on-charge'), 'force', { charge: UNIT, electricField: field.e })
  const arrowLen = Math.max(18, Math.min(80, 18 * Math.log10(1 + field.e / 100)))

  const toLocal = (e: React.PointerEvent) => {
    const svg = svgRef.current?.querySelector('svg')
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H }
  }
  const clamp = (v: number, max: number) => Math.max(15, Math.min(max - 15, v))
  // Capture the pointer on the canvas so the drag keeps working outside the element and never selects text.
  const startDrag = (e: React.PointerEvent, target: number | 'probe') => {
    e.preventDefault()
    svgRef.current?.setPointerCapture(e.pointerId)
    setDrag(target)
  }

  return (
    <LabFrame meta={LAB.get('charges-field')!}>
      <Predict
        question="Two equal positive charges sit side by side. Exactly halfway between them, the field is…"
        options={['zero', 'twice the field of one charge', 'the same as one charge']}
        answer={0}
        explain={<>The two fields are equal and opposite there and cancel. Try it: make both charges positive and move the probe between them.</>}
      />
      <div
        ref={svgRef}
        className="charges-lab"
        onPointerMove={(e) => {
          if (drag === null) return
          const p = toLocal(e)
          if (drag === 'probe') setProbe({ x: clamp(p.x, W), y: clamp(p.y, H) })
          else setCharges((cs) => cs.map((c) => (c.id === drag ? { ...c, x: clamp(p.x, W), y: clamp(p.y, H) } : c)))
        }}
        onPointerUp={(e) => {
          svgRef.current?.releasePointerCapture(e.pointerId)
          setDrag(null)
        }}
      >
        <Svg w={W} h={H} label="Point charges with their field lines; drag the charges and the probe">
          <rect className="lab-canvas" width={W} height={H} />
          {lines.map((pts, i) => (
            <FieldLine key={i} pts={pts} arrows={[0.3]} />
          ))}
          {field.e > 0 && (
            <Arrow x1={probe.x} y1={probe.y} x2={probe.x + (arrowLen * field.ex) / field.e} y2={probe.y + (arrowLen * field.ey) / field.e} cls="fig-force" />
          )}
          <g className="draggable" onPointerDown={(e) => startDrag(e, 'probe')}>
            <circle className="probe" cx={probe.x} cy={probe.y} r={7} />
          </g>
          {charges.map((c) => (
            <g
              key={c.id}
              className="draggable"
              onPointerDown={(e) => startDrag(e, c.id)}
              onDoubleClick={() => setCharges((cs) => cs.map((k) => (k.id === c.id ? { ...k, q: -k.q } : k)))}
            >
              <ChargeDot x={c.x} y={c.y} q={c.q} r={12 + 3 * (Math.abs(c.q) - 1)} />
            </g>
          ))}
        </Svg>
      </div>
      <div className="lab-controls-row wrap">
        <button className="btn small" onClick={() => setCharges((cs) => [...cs, { id: nextId.current++, x: 120 + Math.random() * 360, y: 80 + Math.random() * 220, q: 1 }])}>
          + Add a positive charge
        </button>
        <button className="btn small" onClick={() => setCharges((cs) => [...cs, { id: nextId.current++, x: 120 + Math.random() * 360, y: 80 + Math.random() * 220, q: -1 }])}>
          − Add a negative charge
        </button>
        <button className="btn small ghost" onClick={() => setCharges((cs) => cs.map((c) => ({ ...c, q: c.q > 0 ? Math.min(3, c.q + 1) : Math.max(-3, c.q - 1) })))}>
          Double the charges
        </button>
        <button className="btn small ghost" onClick={() => setCharges(START.map((c) => ({ ...c })))}>
          Reset
        </button>
      </div>
      <div className="readout">
        <div>
          Field at the probe: <Tex>E</Tex> = {formatPlain(field.e, 'V/m')} (≈ {formatPlain(field.e / 1000, '')} kV/m)
        </div>
        <div>
          Force on a 1 nC test charge: <Tex>F</Tex> = {formatPlain(force, 'N')}
        </div>
      </div>
      <p className="lab-note">
        Drag the charges and the grey probe; double-click a charge to flip its sign. Each charge here is ±1 nC (up to 3 nC) and the box is 60 cm wide. The number of lines leaving a charge is proportional to its size: that is Gauss's law.
      </p>
    </LabFrame>
  )
}
