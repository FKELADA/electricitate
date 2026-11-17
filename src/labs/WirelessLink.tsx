// Two coaxial resonant coils: coupling and best efficiency against distance.
import { useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'

const eq = (id: string) => content.equation.get(id)!
const MU0 = 4e-7 * Math.PI
const WIRE = 1e-3 // radius of the wire (or litz bundle), m

/** Coupling and efficiency of two identical coaxial coils at distance z. */
export function linkAt(a: number, N: number, z: number, Q: number) {
  const L = solveEquation(eq('loop-inductance'), 'inductance', { mu0: MU0, turns: N, radius: a, radius_w: WIRE })
  const M = solveEquation(eq('coaxial-coils-mutual-inductance'), 'mutualInductance', { mu0: MU0, turns_1: N, turns_2: N, radius_1: a, radius_2: a, axialPosition: z })
  // The dipole model overestimates M when the coils are close; cap the coupling below 1.
  const k = Math.min(0.95, solveEquation(eq('coupling-coefficient'), 'couplingCoefficient', { mutualInductance: M, inductance_1: L, inductance_2: L }))
  const eta = solveEquation(eq('resonant-link-efficiency'), 'efficiency', { couplingCoefficient: k, qualityFactor: Q })
  return { L, M, k, eta }
}

export function WirelessLink() {
  const [a, setA] = useState(0.15)
  const [N, setN] = useState(5)
  const [z, setZ] = useState(0.3)
  const [Q, setQ] = useState(300)
  const now = linkAt(a, N, z, Q)
  const zs = Array.from({ length: 121 }, (_, i) => 0.1 + (i / 120) * 9.9)
  const curve = (q: number) => zs.map((r) => linkAt(a, N, r * a, q).eta * 100)
  const fmtH = (h: number) => (h < 1e-6 ? `${(h * 1e9).toFixed(0)} nH` : `${(h * 1e6).toFixed(h < 1e-5 ? 2 : 1)} µH`)
  return (
    <LabFrame meta={LAB.get('wireless-link')!}>
      <Predict
        question="Two coils are a few diameters apart. You double the distance. By how much does the coupling coefficient fall?"
        options={['by half', 'to a quarter', 'to an eighth']}
        answer={2}
        explain={<>Far from a coil its field is that of a magnetic dipole, which falls as the cube of the distance; the flux through the other coil, and the coupling, fall the same way. Only a higher quality factor can make up for it, and only up to a point.</>}
      />
      <div className="lab-controls">
        <Slider label="a" value={a} min={0.02} max={0.5} step={0.01} format={(v) => `${(v * 100).toFixed(0)} cm coil radius`} onChange={setA} />
        <Slider label="N" value={N} min={1} max={20} step={1} format={(v) => `${v} turns`} onChange={setN} />
        <Slider label="z" value={z} min={0.005} max={5} log format={(v) => (v < 1 ? `${(v * 100).toFixed(1)} cm apart` : `${v.toFixed(2)} m apart`)} onChange={setZ} />
        <Slider label="Q_f" value={Q} min={10} max={3000} log format={(v) => `quality factor ${v.toFixed(0)}`} onChange={setQ} />
      </div>
      <div className={`readout ${now.eta > 0.8 ? 'good' : now.eta < 0.3 ? 'bad' : ''}`}>
        <div>
          {`L = ${fmtH(now.L)} each · M = ${fmtH(now.M)} · k = ${now.k.toPrecision(2)} · k·Q_f = ${(now.k * Q).toPrecision(3)} · best efficiency ${(now.eta * 100).toFixed(1)} %`}
        </div>
        <div>{`distance = ${(z / a).toFixed(1)} coil radii`}</div>
      </div>
      <Plot
        series={[
          { x: zs, y: curve(Q / 10), label: `Q_f = ${(Q / 10).toFixed(0)}`, dashed: true },
          { x: zs, y: curve(Q), label: `Q_f = ${Q.toFixed(0)}` },
          { x: zs, y: curve(Q * 10), label: `Q_f = ${(Q * 10).toFixed(0)}`, dashed: true },
          { x: [z / a, z / a], y: [0, 100], label: 'your distance' },
        ]}
        xLabel="distance / coil radius"
        yLabel="best efficiency (%)"
        yMin={0}
        yMax={100}
        height={260}
      />
      <p className="lab-note">
        Two identical flat coils on the same axis, wound with 1 mm wire, each tuned by a capacitor to the same frequency, with the load chosen for the best efficiency. The
        mutual inductance uses the dipole approximation, which overestimates it when the coils are closer than about one radius; the coupling is capped at 0.95. Losses
        in the electronics, ferrite and nearby metal are not included: real systems sit below these curves.
      </p>
    </LabFrame>
  )
}
