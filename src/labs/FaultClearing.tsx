// A generator on an infinite bus, a three-phase fault, and a slider for the clearing time.
import { useMemo, useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const eq = (id: string) => content.equation.get(id)!
const U = 230940 // 400 kV between phases
const X = 160 // maximum transfer 1 GW
const S = 1.0e9
const WS = 2 * Math.PI * 50

function simulate(H: number, d0: number, tc: number) {
  const pe = (d: number) => solveEquation(eq('power-transfer'), 'activePower', { voltageRms_1: U, voltageRms_2: U, reactance: X, loadAngle: d })
  const J = solveEquation(eq('inertia-constant'), 'momentOfInertia', { inertiaConstant: H, angularSpeed: WS, apparentPower: S })
  const pm = pe(d0)
  const dt = 0.002
  let d = d0
  let w = WS
  let dMax = d0
  let dClear = d0
  let lost = false
  const t: number[] = []
  const deg: number[] = []
  for (let k = 0; k <= 1500; k++) {
    const time = k * dt
    if (k % 5 === 0) {
      t.push(time)
      deg.push((d * 180) / Math.PI)
    }
    const faulted = time < tc
    if (faulted) dClear = d
    const p = faulted ? 0 : pe(d)
    // Swing equation in watts, solved for the angular acceleration.
    const acc = solveEquation(eq('swing-equation-si'), 'speedRate', { momentOfInertia: J, angularSpeed: w, activePower_m: pm, activePower_e: p })
    w += acc * dt
    d += (w - WS) * dt
    if (!faulted) dMax = Math.max(dMax, d)
    if (d > Math.PI * 1.2) {
      lost = true
      break
    }
  }
  return { t, deg, pm, dClear, dMax, lost, pmax: pe(Math.PI / 2) }
}

export function FaultClearing() {
  const [H, setH] = useState(5)
  const [deg0, setDeg0] = useState(30)
  const [tc, setTc] = useState(0.15)
  const d0 = (deg0 * Math.PI) / 180
  const run = useMemo(() => simulate(H, d0, tc), [H, d0, tc])
  const dCrit = solveEquation(eq('critical-clearing-angle'), 'loadAngle_c', { loadAngle_0: d0 })
  const tCrit = solveEquation(eq('critical-clearing-time'), 'time_c', {
    inertiaConstant: H,
    apparentPower: S,
    loadAngle_c: dCrit,
    loadAngle_0: d0,
    angularSpeed: WS,
    activePower_m: run.pm,
  })

  // Power–angle diagram with the accelerating and decelerating areas.
  const W = 600
  const Hh = 230
  const x0 = 50
  const x1 = W - 20
  const yb = Hh - 30
  const xs = (d: number) => x0 + ((x1 - x0) * d) / Math.PI
  const ys = (p: number) => yb - ((yb - 20) * p) / run.pmax
  const curve = Array.from({ length: 181 }, (_, k) => `${xs((k * Math.PI) / 180).toFixed(1)},${ys(run.pmax * Math.sin((k * Math.PI) / 180)).toFixed(1)}`)
  const dc = Math.min(run.dClear, Math.PI)
  const accArea = `${xs(d0)},${ys(0)} ${xs(d0)},${ys(run.pm)} ${xs(dc)},${ys(run.pm)} ${xs(dc)},${ys(0)}`
  const dEnd = run.lost ? Math.PI - d0 : Math.min(run.dMax, Math.PI - d0)
  const decPts: string[] = []
  for (let k = 0; k <= 40; k++) {
    const d = dc + ((dEnd - dc) * k) / 40
    decPts.push(`${xs(d).toFixed(1)},${ys(Math.max(run.pm, run.pmax * Math.sin(d))).toFixed(1)}`)
  }
  for (let k = 40; k >= 0; k--) decPts.push(`${xs(dc + ((dEnd - dc) * k) / 40).toFixed(1)},${ys(run.pm).toFixed(1)}`)

  return (
    <LabFrame meta={LAB.get('fault-clearing')!}>
      <Predict
        question="A heavily loaded generator (large δ₀) compared with a lightly loaded one: how long can a nearby fault last before it falls out of step?"
        options={['less time', 'more time', 'the same time']}
        answer={0}
        explain={<>It starts closer to the top of the curve, accelerates harder (more mechanical power, none delivered during the fault) and has a smaller decelerating area left. Move δ₀ and watch the critical time drop.</>}
      />
      <div className="lab-controls">
        <Slider label="H" value={H} min={1} max={9} step={0.5} format={(v) => `${v} s`} onChange={setH} />
        <Slider label="\delta_0" value={deg0} min={5} max={70} step={1} format={(v) => `${v}°`} onChange={setDeg0} />
        <Slider label="t_\mathrm{clear}" value={tc} min={0.02} max={0.6} step={0.01} format={(v) => `${Math.round(v * 1000)} ms`} onChange={setTc} />
      </div>
      <div className={`readout ${run.lost ? 'bad' : 'good'}`}>
        <div>
          {run.lost ? 'Lost synchronism: the rotor slips past the unstable point.' : 'Stable: the rotor swings back and keeps in step.'} Critical clearing
          time ≈ {Math.round(tCrit * 1000)} ms (critical angle {((dCrit * 180) / Math.PI).toFixed(0)}°).
        </div>
      </div>
      <svg className="fig-svg" viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Power against angle, with the accelerating area during the fault and the decelerating area after clearing">
        <polygon points={accArea} fill="var(--fig-current)" opacity={0.25} />
        <polygon points={decPts.join(' ')} fill="var(--fig-field)" opacity={0.25} />
        <polyline points={curve.join(' ')} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
        <line x1={x0} y1={ys(run.pm)} x2={x1} y2={ys(run.pm)} stroke="var(--fig-current)" strokeDasharray="6 4" />
        <line className="fig-axis" x1={x0} y1={yb} x2={x1} y2={yb} strokeDasharray="none" />
        <text className="fig-text fig-small" x={x1} y={ys(run.pm) - 6} textAnchor="end">
          mechanical power
        </text>
        <text className="fig-text fig-small" x={(xs(d0) + xs(dc)) / 2} y={ys(run.pm / 2)} textAnchor="middle">
          accelerating
        </text>
        <text className="fig-text fig-small" x={xs((dc + dEnd) / 2)} y={ys((run.pm + run.pmax) / 2) - 4} textAnchor="middle">
          decelerating
        </text>
        <text className="fig-text fig-small" x={x0} y={yb + 18}>
          0°
        </text>
        <text className="fig-text fig-small" x={x1} y={yb + 18} textAnchor="end">
          180°
        </text>
      </svg>
      <Plot series={[{ x: run.t, y: run.deg, label: 'load angle δ (degrees)' }]} xLabel="time (s)" yLabel="δ (°)" height={220} />
      <p className="lab-note">
        A 1 GW link (400 kV, X = 160 Ω) and a generator of 1000 MVA. During the fault no power is transferred, so the whole mechanical power accelerates the rotor
        (red area). After clearing, the power–angle curve is back and the rotor decelerates (blue area). It stays in step if the blue area can match the red one
        before the angle reaches 180° − δ₀. The simulation integrates the swing equation step by step; damping is neglected, so a stable rotor keeps swinging.
      </p>
    </LabFrame>
  )
}
