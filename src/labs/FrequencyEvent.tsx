// A synchronous area loses a power plant: inertia, governors and load self-regulation, integrated step by step.
import { useMemo, useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const eq = (id: string) => content.equation.get(id)!
const F = 50
const S = 3.0e11 // rotating machines, VA
const PL = 3.0e11 // load, W
const PG = 3.5e10 // rating of the units under droop control, W
const D = 1

export function simulateFrequencyEvent(H: number, Rp: number, Tg: number, loss: number) {
  // Load self-regulation alone: the characteristic with no governors.
  const kLoad = solveEquation(eq('power-frequency-characteristic'), 'powerFrequencyCharacteristic', { frequency: F, activePower_g: 0, droop: 1, loadDamping: D, activePower_L: PL })
  const dt = 0.02
  let df = 0
  let pg = 0
  let nadir = 0
  let tNadir = 0
  let rocof0 = 0
  const t: number[] = []
  const f: number[] = []
  for (let k = 0; k <= 3000; k++) {
    const time = k * dt
    if (k % 10 === 0) {
      t.push(time)
      f.push(F + df)
    }
    // Governors move towards their droop line with a first-order lag Tg (turbine and valve dynamics lumped).
    const target = solveEquation(eq('governor-droop'), 'powerImbalance', { droop: Rp, frequencyDeviation: df, frequency: F, activePower: PG })
    pg += ((target - pg) * dt) / Tg
    const imbalance = -loss + pg - kLoad * df
    const rate = solveEquation(eq('rocof'), 'frequencyRate', { frequency: F, powerImbalance: imbalance, inertiaConstant: H, apparentPower: S })
    if (k === 0) rocof0 = rate
    df += rate * dt
    if (df < nadir) {
      nadir = df
      tNadir = time
    }
  }
  const kf = solveEquation(eq('power-frequency-characteristic'), 'powerFrequencyCharacteristic', { frequency: F, activePower_g: PG, droop: Rp, loadDamping: D, activePower_L: PL })
  const steady = solveEquation(eq('steady-state-frequency-deviation'), 'frequencyDeviation', { powerImbalance: -loss, powerFrequencyCharacteristic: kf })
  return { t, f, nadir, tNadir, rocof0, steady, kf }
}

export function FrequencyEvent() {
  const [H, setH] = useState(4)
  const [rp, setRp] = useState(0.05)
  const [tg, setTg] = useState(6)
  const [loss, setLoss] = useState(3e9)
  const run = useMemo(() => simulateFrequencyEvent(H, rp, tg, loss), [H, rp, tg, loss])
  const bad = F + run.nadir < 49.2
  return (
    <LabFrame meta={LAB.get('frequency-event')!}>
      <Predict
        question="Halve the inertia of the area. What changes?"
        options={['the RoCoF and the nadir, not the final frequency', 'only the final frequency', 'everything, in proportion']}
        answer={0}
        explain={<>Inertia only sets how fast the frequency moves. Where it settles depends on the governors' droop and the load's self-regulation; the lowest point depends on the race between the falling frequency and the governors.</>}
      />
      <div className="lab-controls">
        <Slider label="H" value={H} min={1} max={8} step={0.5} format={(v) => `${v} s`} onChange={setH} />
        <Slider label="R_\mathrm{p}" value={rp} min={0.02} max={0.1} step={0.005} format={(v) => `${(v * 100).toFixed(1)} %`} onChange={setRp} />
        <Slider label="T_\mathrm{gov}" value={tg} min={1} max={15} step={0.5} format={(v) => `${v} s`} onChange={setTg} />
        <Slider label="\Delta P" value={loss} min={5e8} max={6e9} step={1e8} format={(v) => `${(v / 1e9).toFixed(1)} GW lost`} onChange={setLoss} />
      </div>
      <div className={`readout ${bad ? 'bad' : 'good'}`}>
        <div>
          Initial RoCoF {run.rocof0.toFixed(3)} Hz/s · nadir {(F + run.nadir).toFixed(3)} Hz after {run.tNadir.toFixed(1)} s · settles at {(F + run.steady).toFixed(3)} Hz
          (K<sub>f</sub> = {(run.kf / 1e9).toFixed(1)} GW/Hz).
          {bad ? ' Below 49.2 Hz: close to the first stage of load shedding at 49 Hz.' : ''}
        </div>
      </div>
      <Plot series={[{ x: run.t, y: run.f, label: 'frequency (Hz)' }]} xLabel="time (s)" yLabel="f (Hz)" height={240} yMin={Math.min(49.5, Math.floor((F + run.nadir - 0.05) * 10) / 10)} yMax={50.05} />
      <p className="lab-note">
        An area like Continental Europe: 300 GW of load with a self-regulation of 1, rotating machines of 300 GVA in all, and 35 GW of generation under droop
        control. The governors' turbines are lumped into one lag T<sub>gov</sub>. Secondary control, which brings the frequency back to 50 Hz over minutes, is
        not modelled, nor are the limits of the reserves.
      </p>
    </LabFrame>
  )
}
