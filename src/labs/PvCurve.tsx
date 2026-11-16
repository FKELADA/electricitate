// P–V curve of a load fed through a reactance, before and after losing one of two parallel lines.
import { useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const eq = (id: string) => content.equation.get(id)!
const U1 = 225000 / Math.sqrt(3)

const pOf = (u2: number, X: number) => solveEquation(eq('nose-curve'), 'activePower', { voltageRms_1: U1, voltageRms_2: u2, reactance: X })

/** Upper-branch voltage for a load P, by bisection on the P–V curve; null past the tip. */
function operatingVoltage(P: number, X: number): number | null {
  const pMax = solveEquation(eq('maximum-loadability'), 'activePower_max', { voltageRms_1: U1, reactance: X })
  if (P > pMax) return null
  let lo = U1 / Math.SQRT2
  let hi = U1
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2
    if (pOf(mid, X) > P) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

function curve(X: number) {
  const x: number[] = []
  const y: number[] = []
  for (let k = 0; k <= 120; k++) {
    const u2 = U1 * (0.999 - (k / 120) * 0.9)
    x.push(pOf(u2, X) / 1e6)
    y.push(u2 / U1)
  }
  return { x, y }
}

export function PvCurve() {
  const [X, setX] = useState(30)
  const [P, setP] = useState(5.0e8)
  const [tripped, setTripped] = useState(false)
  const Xpost = tripped ? 2 * X : X
  const before = curve(X)
  const after = curve(2 * X)
  const u = operatingVoltage(P, Xpost)
  const pMax = solveEquation(eq('maximum-loadability'), 'activePower_max', { voltageRms_1: U1, reactance: Xpost })
  const margin = (pMax - P) / pMax
  const ok = u !== null && u / U1 >= 0.9
  return (
    <LabFrame meta={LAB.get('pv-curve')!}>
      <Predict
        question="A town draws 500 MW through two parallel lines. One line trips. If the load keeps drawing its power, what happens to the voltage?"
        options={['it drops a little', 'it may have no solution at all', 'it rises']}
        answer={1}
        explain={<>Losing a line doubles the reactance and halves the tip of the nose. If the load the town insists on is beyond the new tip, no voltage can supply it: tap changers and thermostats push the voltage down until it collapses.</>}
      />
      <div className="lab-controls">
        <Slider label="X" value={X} min={10} max={80} step={1} format={(v) => `${v} Ω per line pair`} onChange={setX} />
        <Slider label="P" value={P} min={5e7} max={9e8} step={1e7} format={(v) => `${(v / 1e6).toFixed(0)} MW`} onChange={setP} />
        <label className="lab-toggle">
          <input type="checkbox" checked={tripped} onChange={(e) => setTripped(e.target.checked)} /> one line tripped (X doubled)
        </label>
      </div>
      <div className={`readout ${ok ? 'good' : 'bad'}`}>
        <div>
          {u === null
            ? `No equilibrium: the load is beyond the tip (${(pMax / 1e6).toFixed(0)} MW). The voltage collapses.`
            : `Voltage ${((u / U1) * 100).toFixed(1)} % of the source · tip at ${(pMax / 1e6).toFixed(0)} MW · margin ${(margin * 100).toFixed(0)} %${u / U1 < 0.9 ? ' · below the 90 % limit' : ''}`}
        </div>
      </div>
      <Plot
        series={[
          { x: before.x, y: before.y, label: 'both lines' },
          { x: after.x, y: after.y, label: 'one line tripped' },
          ...(u !== null ? [{ x: [P / 1e6, P / 1e6], y: [0.1, u / U1], label: 'load' }] : []),
        ]}
        xLabel="load P (MW)"
        yLabel="U₂ / U₁"
        height={260}
      />
      <p className="lab-note">
        A 225 kV source, a load at unity power factor, resistance neglected. The curves come from the P–V relation; the operating point is the upper solution. A
        lagging power factor would move every tip to the left, shunt capacitors to the right.
      </p>
    </LabFrame>
  )
}
