// Step response of a series RLC circuit, with its poles in the complex plane.
import { useMemo, useState } from 'react'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { Tex } from '../components/Tex'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const eq = (id: string) => content.equation.get(id)!

export function RlcExplorer() {
  const [L, setL] = useState(0.01)
  const [C, setC] = useState(1e-6)
  const [R, setR] = useState(40)
  const U = 1

  const w0 = solveEquation(eq('rlc-natural-frequency'), 'naturalFrequency', { inductance: L, capacitance: C })
  const zeta = solveEquation(eq('rlc-damping-ratio'), 'dampingRatio', { resistance: R, inductance: L, capacitance: C })
  const regime = zeta < 0.999 ? 'underdamped: it rings' : zeta > 1.001 ? 'overdamped: it creeps' : 'critically damped'

  const sim = useMemo(() => {
    // L q'' + R q' + q/C = U (rlc-ode), integrated with RK4.
    // Long enough for the slowest pole to settle, at most about ten periods when it rings.
    const slowest = zeta < 1 ? zeta * w0 : w0 * (zeta - Math.sqrt(zeta * zeta - 1))
    const tEnd = zeta < 1 ? Math.min(6 / slowest, 60 / w0) : 6 / slowest
    const n = 1500
    const h = tEnd / n
    let q = 0
    let i = 0
    const t: number[] = [0]
    const uc: number[] = [0]
    const cur: number[] = [0]
    const f = (q_: number, i_: number) => [i_, (U - R * i_ - q_ / C) / L]
    for (let k = 0; k < n; k++) {
      const [a1, b1] = f(q, i)
      const [a2, b2] = f(q + (h / 2) * a1, i + (h / 2) * b1)
      const [a3, b3] = f(q + (h / 2) * a2, i + (h / 2) * b2)
      const [a4, b4] = f(q + h * a3, i + h * b3)
      q += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4)
      i += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4)
      t.push((k + 1) * h * 1000)
      uc.push(q / C)
      cur.push(i * 1000)
    }
    return { t, uc, cur }
  }, [L, C, R, w0, zeta])

  // Poles s = −ζω0 ± ω0 √(ζ² − 1)
  const re = -zeta * w0
  const disc = zeta * zeta - 1
  const poles = disc >= 0 ? [re + w0 * Math.sqrt(disc), re - w0 * Math.sqrt(disc)].map((x) => ({ x, y: 0 })) : [1, -1].map((sgn) => ({ x: re, y: sgn * w0 * Math.sqrt(-disc) }))
  const scale = 80 / (w0 * Math.max(1, zeta * 2))

  return (
    <LabFrame meta={LAB.get('rlc-explorer')!}>
      <Predict
        question="You double the resistance of a ringing RLC circuit. The ringing…"
        options={['dies out faster', 'gets faster (higher pitch)', 'does not change']}
        answer={0}
        explain={
          <>
            The damping ratio <Tex>{'\\zeta'}</Tex> is proportional to <Tex>R</Tex>, while <Tex>{'\\omega_0'}</Tex> does not depend on it. The pitch barely changes; the decay is faster.
          </>
        }
      />
      <div className="lab-body">
        <div className="lab-panel">
          <Slider label="R" value={R} min={1} max={2000} log format={(v) => formatPlain(v, 'ohm')} onChange={setR} />
          <Slider label="L" value={L} min={1e-4} max={1} log format={(v) => formatPlain(v, 'H')} onChange={setL} />
          <Slider label="C" value={C} min={1e-8} max={1e-4} log format={(v) => formatPlain(v, 'F')} onChange={setC} />
          <div className="readout">
            <div>
              <Tex>{'\\omega_0'}</Tex> = {w0.toPrecision(3)} rad/s
            </div>
            <div>
              <Tex>{'\\zeta'}</Tex> = {zeta.toPrecision(3)} ({regime})
            </div>
            <div>
              Critical damping at <Tex>R</Tex> = {formatPlain(2 * Math.sqrt(L / C), 'ohm')}
            </div>
          </div>
        </div>
        <div className="splane">
          <svg viewBox="-100 -100 200 200" aria-label="Poles in the complex plane">
            <line x1={-100} x2={100} y1={0} y2={0} className="axis" />
            <line x1={0} x2={0} y1={-100} y2={100} className="axis" />
            <circle r={w0 * scale} className="grid" fill="none" />
            {poles.map((p, i) => (
              <g key={i} transform={`translate(${Math.max(-95, p.x * scale)} ${-p.y * scale})`}>
                <line x1={-5} x2={5} y1={-5} y2={5} className="pole" />
                <line x1={-5} x2={5} y1={5} y2={-5} className="pole" />
              </g>
            ))}
            <text x={96} y={-4} textAnchor="end" className="tick">
              Re s
            </text>
            <text x={4} y={-90} className="tick">
              Im s
            </text>
          </svg>
          <small>Poles of the circuit. The circle has radius ω₀; left means stable, height means ringing.</small>
        </div>
      </div>
      <Plot
        series={[
          { x: sim.t, y: sim.uc, label: 'capacitor voltage (V)' },
          { x: sim.t, y: sim.cur.map((v) => v / Math.max(...sim.cur.map(Math.abs), 1e-12)), label: 'current (scaled)', dashed: true },
        ]}
        xLabel="time (ms)"
        yLabel="response to a 1 V step"
      />
    </LabFrame>
  )
}
