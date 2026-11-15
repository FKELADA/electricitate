// A magnet falling through a conducting tube, braked by eddy currents.
import { useEffect, useMemo, useRef, useState } from 'react'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { Tex } from '../components/Tex'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const MATERIALS = [
  { id: 'copper', name: 'Copper', sigma: 5.96e7 },
  { id: 'aluminium', name: 'Aluminium', sigma: 3.77e7 },
  { id: 'brass', name: 'Brass', sigma: 1.5e7 },
  { id: 'stainless', name: 'Stainless steel', sigma: 1.45e6 },
  { id: 'pvc', name: 'PVC (insulator)', sigma: 0 },
]
const TUBE = 1 // m
const eq = (id: string) => content.equation.get(id)!

export function FallingMagnet() {
  const [material, setMaterial] = useState('copper')
  const [w, setW] = useState(0.001)
  const [a, setA] = useState(0.01)
  const [moment, setMoment] = useState(1.7)
  const [mass, setMass] = useState(0.013)
  const [t, setT] = useState(0)
  const [running, setRunning] = useState(false)
  const sigma = MATERIALS.find((m) => m.id === material)!.sigma

  // Everything below comes from registered equations.
  const k = sigma === 0 ? 0 : solveEquation(eq('eddy-drag-coefficient'), 'dragCoefficient', { magneticMoment: moment, conductivity: sigma, thickness: w, radius: a })
  const vt = k > 0 ? solveEquation(eq('terminal-velocity-linear'), 'terminalVelocity', { mass, dragCoefficient: k }) : Infinity
  const g = content.symbol.get('g')!.value!

  const sim = useMemo(() => {
    // m dv/dt = m g − k v (Newton's second law with linear drag), integrated with small steps.
    const pts: { t: number; z: number; v: number; zFree: number }[] = []
    let z = 0
    let v = 0
    let time = 0
    const tauM = k > 0 ? mass / k : Infinity
    const dt = Math.min(1e-3, tauM / 20)
    const tFree = Math.sqrt((2 * TUBE) / g)
    let next = 0
    while (z < TUBE && time < 120) {
      const acc = g - (k / mass) * v
      v += acc * dt
      z += v * dt
      time += dt
      if (time >= next) {
        pts.push({ t: time, z, v, zFree: Math.min(TUBE, 0.5 * g * time * time) })
        next += Math.max(dt, 0.002)
      }
    }
    pts.push({ t: time, z: TUBE, v, zFree: TUBE })
    return { pts, tEnd: time, tFree }
  }, [k, mass, g])

  const raf = useRef(0)
  useEffect(() => {
    if (!running) return
    const start = performance.now() - t * 1000
    const loop = (now: number) => {
      const tt = (now - start) / 1000
      if (tt >= sim.tEnd) {
        setT(sim.tEnd)
        setRunning(false)
        return
      }
      setT(tt)
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, sim])

  useEffect(() => {
    setT(0)
    setRunning(false)
  }, [sim])

  const at = sim.pts.find((p) => p.t >= t) ?? sim.pts[sim.pts.length - 1]
  const zFree = Math.min(TUBE, 0.5 * g * t * t)
  const H = 300
  const thinWall = w / a <= 0.3

  return (
    <LabFrame meta={LAB.get('falling-magnet')!}>
      <Predict
        question="A neodymium magnet takes 0.45 s to fall 1 m through the air. Through a copper tube 1 m long, it will take…"
        options={['about the same', 'about twice as long', 'ten times longer or more']}
        answer={2}
        explain={
          <>
            With these defaults it takes about {sim.tEnd.toFixed(0)} s. The eddy currents brake it until the drag balances its weight, at a terminal speed of a few centimetres per second.
          </>
        }
      />
      <div className="lab-body">
        <div className="tubes" aria-label="Animation of the two magnets">
          <svg viewBox={`0 0 160 ${H + 30}`}>
            {[{ x: 20, label: 'air', z: zFree, color: 'var(--muted)' }, { x: 95, label: MATERIALS.find((m) => m.id === material)!.name.split(' ')[0], z: at.z, color: 'var(--accent)' }].map((tube) => (
              <g key={tube.label}>
                <rect x={tube.x} y={10} width={44} height={H} rx={4} className={tube.label === 'air' ? 'tube air' : `tube ${material}`} />
                <rect x={tube.x + 10} y={10 + Math.min(tube.z, TUBE) * (H - 24)} width={24} height={24} rx={3} fill={tube.color} />
                <text x={tube.x + 22} y={H + 26} textAnchor="middle" className="tick">
                  {tube.label}
                </text>
              </g>
            ))}
          </svg>
          <div className="lab-controls-row">
            <button className="btn" onClick={() => (t >= sim.tEnd ? (setT(0), setRunning(true)) : setRunning(!running))}>
              {running ? 'Pause' : t >= sim.tEnd ? 'Drop again' : 'Drop'}
            </button>
            <span className="clock">t = {t.toFixed(2)} s</span>
          </div>
        </div>
        <div className="lab-panel">
          <label className="select">
            Tube material
            <select value={material} onChange={(e) => setMaterial(e.target.value)}>
              {MATERIALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <Slider label="w" value={w} min={0.0002} max={0.004} log format={(v) => `${(v * 1000).toFixed(2)} mm`} onChange={setW} />
          <Slider label="a" value={a} min={0.004} max={0.03} log format={(v) => `${(v * 1000).toFixed(1)} mm`} onChange={setA} />
          <Slider label="\mathfrak{m}" value={moment} min={0.2} max={6} log format={(v) => `${v.toFixed(2)} A·m²`} onChange={setMoment} />
          <Slider label="m" value={mass} min={0.003} max={0.08} log format={(v) => `${(v * 1000).toFixed(0)} g`} onChange={setMass} />
          <div className="readout">
            <div>
              <Tex>{'k_\\mathrm{d}'}</Tex> = {k ? formatPlain(k, 'N*s/m') : '0'}
            </div>
            <div>
              <Tex>{'v_\\mathrm{t}'}</Tex> = {Number.isFinite(vt) ? `${(vt * 100).toPrecision(3)} cm/s` : 'none (free fall)'}
            </div>
            <div>
              Time to fall 1 m: <strong>{sim.tEnd.toFixed(sim.tEnd < 10 ? 2 : 1)} s</strong> (air: {sim.tFree.toFixed(2)} s)
            </div>
            {!thinWall && <div className="warn">The wall is no longer thin compared with the radius: the model overestimates the braking.</div>}
          </div>
        </div>
      </div>
      <Plot
        series={[
          { x: sim.pts.map((p) => p.t), y: sim.pts.map((p) => p.v * 100), label: 'in the tube' },
          ...(Number.isFinite(vt) ? [{ x: [0, sim.tEnd], y: [vt * 100, vt * 100], label: 'terminal speed', dashed: true }] : []),
        ]}
        xLabel="time (s)"
        yLabel="speed (cm/s)"
        height={200}
      />
      <p className="lab-note">
        Try: halve the wall thickness (the braking halves, the fall is twice as fast), then double the radius (16 times less braking). Stainless steel conducts 40 times less than copper; PVC not at all.
      </p>
    </LabFrame>
  )
}
