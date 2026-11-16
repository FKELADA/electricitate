// Component models and stability categories: equivalent circuits, computed characteristics, model ladders, block diagrams.
import { Fragment, useState, type ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { AcSource, Arrow, Inductor, L, Resistor, Svg, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!
const path = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`

/** Axes with a horizontal and a vertical line from the origin. */
function Axes({ x0, y0, x1, y1 }: { x0: number; y0: number; x1: number; y1: number }) {
  return (
    <>
      <line className="fig-axis" x1={x0} y1={y0} x2={x1} y2={y0} strokeDasharray="none" />
      <line className="fig-axis" x1={x0} y1={y0} x2={x0} y2={y1} strokeDasharray="none" />
    </>
  )
}

/** T-equivalent circuit of a transformer, referred to the primary. */
export function TransformerEquivalent() {
  return (
    <Svg w={600} h={250} label="Equivalent circuit of a transformer: primary resistance and leakage reactance, a shunt magnetising branch of iron-loss resistance and magnetising reactance, then the secondary resistance and leakage reactance referred to the primary">
      <Wire d="M30 60 H70" />
      <Resistor x1={70} y1={60} x2={150} y2={60} />
      <Inductor x1={150} y1={60} x2={240} y2={60} />
      <Wire d="M240 60 H360" />
      <Resistor x1={360} y1={60} x2={440} y2={60} />
      <Inductor x1={440} y1={60} x2={530} y2={60} />
      <Wire d="M530 60 H570" />
      <Wire d="M260 60 V100 M340 60 V100 M260 160 V200 M340 160 V200 M30 200 H570" />
      <Resistor x1={260} y1={100} x2={260} y2={160} />
      <Inductor x1={340} y1={100} x2={340} y2={160} />
      <circle className="fig-node" cx={260} cy={60} r={4} />
      <circle className="fig-node" cx={340} cy={60} r={4} />
      <circle className="fig-node" cx={260} cy={200} r={4} />
      <circle className="fig-node" cx={340} cy={200} r={4} />
      <L x={110} y={36} sym="resistance" sub="1" />
      <L x={195} y={36} sym="reactance" sub="1" />
      <L x={400} y={36} sym="resistance" sub="2'" />
      <L x={485} y={36} sym="reactance" sub="2'" />
      <L x={236} y={132} sym="resistance" sub="\mathrm{fe}" anchor="end" />
      <L x={362} y={132} sym="reactance" sub="\mathrm{m}" anchor="start" />
      <T x={30} y={84} anchor="start" cls="fig-small">
        primary
      </T>
      <T x={570} y={84} anchor="end" cls="fig-small">
        secondary, referred
      </T>
      <T x={300} y={226} cls="fig-small">
        windings in series, the core in parallel; the network model keeps only the series branch
      </T>
    </Svg>
  )
}

/** RMS short-circuit current of a generator against time. */
export function SmShortCircuit() {
  const U = 20000 / Math.sqrt(3)
  const p = { voltageRms: U, subtransientReactance: 0.16, transientReactance: 0.24, synchronousReactance: 1.44, subtransientTimeConstant: 0.03 }
  const Tdp = solveEquation(eq('transient-time-constant'), 'transientTimeConstant', { openCircuitTimeConstant: 7, transientReactance: 0.24, synchronousReactance: 1.44 })
  const I = (t: number) => solveEquation(eq('sudden-short-circuit'), 'currentRms', { ...p, transientTimeConstant: Tdp, time: t })
  const x0 = 70
  const x1 = 560
  const yb = 220
  const tMax = 3
  const i0 = I(0)
  const xs = (t: number) => x0 + ((x1 - x0) * t) / tMax
  const ys = (i: number) => yb - (180 * i) / i0
  const pts = Array.from({ length: 301 }, (_, k): [number, number] => [xs((k * tMax) / 300), ys(I((k * tMax) / 300))])
  const iSteady = U / p.synchronousReactance
  const iTrans = U / p.transientReactance
  return (
    <Svg w={600} h={270} label="The RMS current after a sudden short circuit starts at its subtransient value, drops within a few cycles towards the transient value, then decays over about a second to the much smaller steady value">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <line className="fig-dim" x1={x0} y1={ys(iTrans)} x2={xs(0.6)} y2={ys(iTrans)} strokeDasharray="5 4" />
      <line className="fig-dim" x1={x0} y1={ys(iSteady)} x2={x1} y2={ys(iSteady)} strokeDasharray="5 4" />
      <path d={path(pts)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      <T x={x0 + 14} y={ys(i0) + 4} anchor="start" cls="fig-small">
        subtransient: limited by X″d ({(i0 / 1000).toFixed(0)} kA)
      </T>
      <T x={xs(0.62)} y={ys(iTrans) + 4} anchor="start" cls="fig-small">
        transient level, U / X′d, decays with T′d ≈ {Tdp.toFixed(1)} s
      </T>
      <T x={x0 + 14} y={ys(iSteady) - 8} anchor="start" cls="fig-small">
        steady: U / Xd ({(iSteady / 1000).toFixed(1)} kA)
      </T>
      <L x={x0 - 12} y={30} sym="currentRms" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="time" anchor="start" />
      {[0, 1, 2, 3].map((t) => (
        <T key={t} x={xs(t)} y={yb + 18} cls="fig-small">
          {`${t} s`}
        </T>
      ))}
    </Svg>
  )
}

const ORDERS: { n: string; name: string; states: string; dyn: number; alg: number; frozen: number }[] = [
  { n: '8', name: 'full (EMT)', states: 'ψd ψq · ψfd · ψ1d · ψ1q ψ2q · Δω δ', dyn: 8, alg: 0, frozen: 0 },
  { n: '6', name: 'subtransient', states: 'ψfd · ψ1d · ψ1q ψ2q · Δω δ', dyn: 6, alg: 2, frozen: 0 },
  { n: '5', name: 'subtransient, one q damper', states: 'ψfd · ψ1d · ψ1q · Δω δ', dyn: 5, alg: 3, frozen: 0 },
  { n: '4', name: 'two-axis', states: "E′q · E′d · Δω δ", dyn: 4, alg: 4, frozen: 0 },
  { n: '3', name: 'one-axis (flux decay)', states: 'E′q · Δω δ', dyn: 3, alg: 5, frozen: 0 },
  { n: '2', name: 'classical', states: 'Δω δ   (E′ frozen)', dyn: 2, alg: 5, frozen: 1 },
]

/** The ladder of synchronous machine models. */
export function ModelOrders() {
  const y0 = 50
  const dy = 38
  return (
    <Svg w={680} h={y0 + ORDERS.length * dy + 40} label="Six models of a synchronous machine, from eight states to two: each step makes fast states algebraic, and the classical model freezes the field flux">
      <T x={30} y={24} anchor="start" cls="fig-small">
        order
      </T>
      <T x={90} y={24} anchor="start" cls="fig-small">
        model
      </T>
      <T x={300} y={24} anchor="start" cls="fig-small">
        states integrated
      </T>
      {ORDERS.map((o, k) => {
        const y = y0 + k * dy
        return (
          <g key={o.n}>
            <T x={40} y={y} cls="fig-big">
              {o.n}
            </T>
            <T x={90} y={y} anchor="start">
              {o.name}
            </T>
            <T x={300} y={y} anchor="start">
              {o.states}
            </T>
            {Array.from({ length: 8 }, (_, j) => {
              const kind = j < o.dyn ? 'var(--fig-motion)' : j < o.dyn + o.alg ? 'var(--fig-field)' : 'var(--fig-current)'
              return <rect key={j} x={580 + j * 11} y={y - 8} width={9} height={14} rx={2} fill={j < o.dyn + o.alg + o.frozen ? kind : 'none'} stroke="var(--line)" />
            })}
          </g>
        )
      })}
      <T x={340} y={y0 + ORDERS.length * dy + 14} cls="fig-small">
        green: integrated · blue: made algebraic (faster than the study) · red: frozen (slower than the study)
      </T>
    </Svg>
  )
}

/** Steinmetz equivalent circuit of an induction machine. */
export function InductionCircuit() {
  return (
    <Svg w={600} h={250} label="Equivalent circuit of an induction machine: the stator resistance and leakage reactance, a magnetising reactance in parallel, and the rotor leakage reactance in series with the rotor resistance divided by the slip">
      <AcSource x1={40} y1={200} x2={40} y2={60} />
      <Wire d="M40 60 H70" />
      <Resistor x1={70} y1={60} x2={150} y2={60} />
      <Inductor x1={150} y1={60} x2={240} y2={60} />
      <Wire d="M240 60 H340" />
      <Inductor x1={340} y1={60} x2={430} y2={60} />
      <Wire d="M430 60 H520 V100 M520 160 V200 M290 60 V100 M290 160 V200 M40 200 H520" />
      <Inductor x1={290} y1={100} x2={290} y2={160} />
      <Resistor x1={520} y1={100} x2={520} y2={160} />
      <circle className="fig-node" cx={290} cy={60} r={4} />
      <circle className="fig-node" cx={290} cy={200} r={4} />
      <L x={20} y={130} sym="voltageRms" anchor="end" />
      <L x={110} y={36} sym="resistance" sub="1" />
      <L x={195} y={36} sym="reactance" sub="1" />
      <L x={385} y={36} sym="reactance" sub="2" />
      <L x={312} y={132} sym="reactance" sub="\mathrm{m}" anchor="start" />
      <L x={542} y={124} sym="resistance" sub="2" anchor="start" />
      <T x={566} y={130} anchor="start">
        /
      </T>
      <L x={578} y={124} sym="slip" anchor="start" />
      <T x={300} y={230} cls="fig-small">
        the rotor resistance divided by the slip carries both the rotor losses and the mechanical power
      </T>
    </Svg>
  )
}

/** Torque against speed of an induction motor, at full and reduced voltage. */
export function TorqueSlip() {
  const [share, setShare] = useState(0.8)
  const U = 6600 / Math.sqrt(3)
  const p = { angularSpeed_s: 157.08, resistance_2: 0.4, reactance: 6 }
  const T0 = (u: number, s: number) => solveEquation(eq('induction-torque'), 'torque', { ...p, voltageRms: u, slip: s })
  const tMax = solveEquation(eq('breakdown-torque'), 'torque_max', { voltageRms: U, angularSpeed_s: p.angularSpeed_s, reactance: p.reactance })
  const x0 = 60
  const x1 = 540
  const yb = 230
  const xs = (s: number) => x0 + (x1 - x0) * (1 - s) // speed axis: s = 1 at standstill, 0 at synchronism
  const ys = (t: number) => yb - (190 * t) / tMax
  const curve = (u: number) => Array.from({ length: 200 }, (_, k): [number, number] => {
    const s = 1 - (k / 200) * 0.999
    return [xs(s), ys(T0(u, s))]
  })
  const tl = 9600
  return (
    <div className="fig-interactive">
      <Svg w={580} h={270} label="Torque of an induction motor against speed, at rated and at reduced voltage, with a constant load torque: below a certain voltage the motor's maximum torque falls under the load and the motor stalls">
        <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
        <path d={path(curve(U))} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
        <path d={path(curve(U * share))} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
        <line className="fig-dim" x1={x0} y1={ys(tl)} x2={x1} y2={ys(tl)} strokeDasharray="6 4" />
        <T x={x0 + 8} y={ys(tl) - 6} anchor="start" cls="fig-small">
          load torque
        </T>
        <T x={xs(0.067)} y={ys(tMax) - 8} cls="fig-small">
          breakdown
        </T>
        <L x={x0 - 12} y={30} sym="torque" anchor="end" />
        <T x={x0} y={yb + 18} cls="fig-small">
          standstill (s = 1)
        </T>
        <T x={x1} y={yb + 18} anchor="end" cls="fig-small">
          synchronism (s = 0)
        </T>
        <L x={(x0 + x1) / 2} y={yb + 22} sym="slip" />
      </Svg>
      <div className="fig-controls">
        <label>
          voltage = {Math.round(share * 100)} %
          <input type="range" min={0.5} max={1} step={0.01} value={share} onChange={(e) => setShare(Number(e.target.value))} />
        </label>
        <span>{T0(U * share, 0.067) * 1.0001 > tl ? 'the motor can still carry the load' : 'below the load torque: the motor stalls'}</span>
      </div>
    </div>
  )
}

/** Power drawn by static loads against voltage. */
export function LoadCharacteristics() {
  const x0 = 70
  const x1 = 540
  const yb = 230
  const u0 = 1
  const xs = (u: number) => x0 + ((x1 - x0) * (u - 0.6)) / 0.5
  const ys = (p: number) => yb - 170 * (p - 0.3) / 0.9
  const alphas: { a: number; label: string; color: string }[] = [
    { a: 0, label: 'α = 0, constant power', color: 'var(--fig-current)' },
    { a: 1, label: 'α = 1, constant current', color: 'var(--fig-motion)' },
    { a: 2, label: 'α = 2, constant impedance', color: 'var(--fig-field)' },
  ]
  const curve = (a: number) => Array.from({ length: 51 }, (_, k): [number, number] => {
    const u = 0.6 + (k / 50) * 0.5
    return [xs(u), ys(solveEquation(eq('exponential-load'), 'activePower', { activePower_0: 1, voltageRms: u, voltageRms_0: u0, loadVoltageExponent: a }))]
  })
  return (
    <Svg w={600} h={270} label="Power drawn by three kinds of load as the voltage varies from 60 to 110 percent: constant power stays flat, constant current falls in proportion, constant impedance falls with the square of the voltage">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      {alphas.map((c) => (
        <path key={c.a} d={path(curve(c.a))} fill="none" stroke={c.color} strokeWidth={2.5} />
      ))}
      {alphas.map((c, k) => (
        <T key={c.a} x={x0 + 10} y={50 + k * 18} anchor="start" cls="fig-small">
          <tspan fill={c.color}>■ </tspan>
          {c.label}
        </T>
      ))}
      <line className="fig-dim" x1={xs(1)} y1={yb} x2={xs(1)} y2={ys(1)} strokeDasharray="4 4" />
      <L x={x0 - 12} y={30} sym="activePower" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="voltageRms" anchor="start" />
      <T x={x0 + 10} y={30} anchor="start" cls="fig-small">
        voltage exponent
      </T>
      <L x={x0 + 124} y={25} sym="loadVoltageExponent" anchor="start" />
      <T x={xs(0.6)} y={yb + 18} cls="fig-small">
        0.6
      </T>
      <T x={xs(1)} y={yb + 18} cls="fig-small">
        1 (nominal)
      </T>
    </Svg>
  )
}

const BANDS: { lo: number; hi: number; label: string; row: number; color: string }[] = [
  { lo: 1e-7, hi: 1e-4, label: 'lightning and switching surges', row: 0, color: 'var(--fig-current)' },
  { lo: 1e-5, hi: 1e-1, label: 'network electromagnetic transients', row: 1, color: 'var(--fig-current)' },
  { lo: 1e-4, hi: 1e-1, label: 'converter control loops, stator flux', row: 2, color: 'var(--fig-field)' },
  { lo: 1e-2, hi: 1, label: 'subsynchronous and torsional', row: 3, color: 'var(--fig-field)' },
  { lo: 0.1, hi: 20, label: 'electromechanical swings', row: 4, color: 'var(--fig-motion)' },
  { lo: 0.5, hi: 100, label: 'AVR, governors, field flux', row: 5, color: 'var(--fig-motion)' },
  { lo: 10, hi: 1000, label: 'tap changers, thermostatic load', row: 6, color: 'var(--fig-force)' },
  { lo: 300, hi: 1e5, label: 'secondary control, unit commitment', row: 7, color: 'var(--fig-force)' },
]

/** Time scales of power system dynamics on a logarithmic axis. */
export function TimeScales() {
  const x0 = 40
  const x1 = 600
  const lo = -7
  const hi = 5
  const xs = (t: number) => x0 + ((x1 - x0) * (Math.log10(t) - lo)) / (hi - lo)
  const yTop = 30
  const dy = 26
  const yAxis = yTop + BANDS.length * dy + 10
  const ticks: [number, string][] = [[1e-6, '1 µs'], [1e-3, '1 ms'], [1, '1 s'], [60, '1 min'], [3600, '1 h']]
  return (
    <Svg w={640} h={yAxis + 70} label="Time scales of power system phenomena on a logarithmic axis from a tenth of a microsecond to a day: surges and electromagnetic transients at the fast end, electromechanical swings around a second, tap changers and secondary control over minutes and hours">
      {BANDS.map((b) => (
        <g key={b.label}>
          <rect x={xs(b.lo)} y={yTop + b.row * dy - 9} width={xs(b.hi) - xs(b.lo)} height={16} rx={8} fill={b.color} opacity={0.3} />
          <T x={xs(b.hi) > 420 ? xs(b.lo) - 6 : xs(b.hi) + 6} y={yTop + b.row * dy} anchor={xs(b.hi) > 420 ? 'end' : 'start'} cls="fig-small">
            {b.label}
          </T>
        </g>
      ))}
      <Arrow x1={x0} y1={yAxis} x2={x1 + 20} y2={yAxis} />
      {ticks.map(([t, s]) => (
        <g key={s}>
          <line className="fig-axis" x1={xs(t)} y1={yAxis - 5} x2={xs(t)} y2={yAxis + 5} strokeDasharray="none" />
          <T x={xs(t)} y={yAxis + 20} cls="fig-small">
            {s}
          </T>
        </g>
      ))}
      <line className="fig-dim" x1={xs(1e-3)} y1={yTop - 14} x2={xs(1e-3)} y2={yAxis} strokeDasharray="4 4" />
      <T x={xs(1e-3) - 6} y={yAxis + 44} anchor="end" cls="fig-small">
        EMT: time step ≈ 1–50 µs
      </T>
      <T x={xs(1e-3) + 6} y={yAxis + 44} anchor="start" cls="fig-small">
        RMS (phasor): time step ≈ 1–10 ms
      </T>
    </Svg>
  )
}

function Box({ x, y, w = 110, h = 44, children }: { x: number; y: number; w?: number; h?: number; children: ReactNode }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} className="fig-element" />
      <T x={x} y={y + 1}>
        {children}
      </T>
    </g>
  )
}

/** Excitation control loop with a power system stabiliser. */
export function AvrPssLoop() {
  return (
    <Svg w={640} h={280} label="Block diagram: the voltage error drives the voltage regulator and exciter, which set the field voltage of the generator; the generator's speed deviation goes through the stabiliser and is added to the regulator's input">
      <circle cx={90} cy={90} r={14} className="fig-element" />
      <T x={90} y={91}>
        Σ
      </T>
      <Arrow x1={20} y1={90} x2={74} y2={90} />
      <T x={22} y={76} anchor="start" cls="fig-small">
        set point
      </T>
      <Arrow x1={104} y1={90} x2={160} y2={90} />
      <Box x={220} y={90}>
        AVR + exciter
      </Box>
      <Arrow x1={275} y1={90} x2={350} y2={90} />
      <L x={312} y={72} sym="fieldVoltage" />
      <Box x={420} y={90} w={130} h={56}>
        generator
      </Box>
      <Arrow x1={485} y1={78} x2={620} y2={78} />
      <L x={600} y={62} sym="voltageRms" />
      <Arrow x1={485} y1={104} x2={620} y2={104} />
      <T x={600} y={124} cls="fig-small">
        speed
      </T>
      <Wire d="M560 78 V30 H90 V60" />
      <Arrow x1={90} y1={40} x2={90} y2={74} />
      <T x={330} y={22} cls="fig-small">
        measured terminal voltage (feedback)
      </T>
      <Wire d="M580 104 V210 H480" />
      <Box x={420} y={210} w={120}>
        washout
      </Box>
      <Arrow x1={360} y1={210} x2={300} y2={210} />
      <Box x={240} y={210} w={120}>
        phase lead
      </Box>
      <Wire d="M180 210 H90 V120" />
      <Arrow x1={90} y1={130} x2={90} y2={106} />
      <T x={330} y={256} cls="fig-small">
        power system stabiliser: adds damping torque in phase with the speed deviation
      </T>
      <L x={220} y={130} sym="avrGain" />
    </Svg>
  )
}

const TREE: { label: string; x: number; kids: string[] }[] = [
  { label: 'rotor angle', x: 70, kids: ['small-disturbance', 'transient'] },
  { label: 'voltage', x: 200, kids: ['small / large disturbance', 'short / long term'] },
  { label: 'frequency', x: 330, kids: ['short term', 'long term'] },
  { label: 'resonance', x: 455, kids: ['torsional', 'electrical'] },
  { label: 'converter-driven', x: 585, kids: ['fast interaction', 'slow interaction'] },
]

/** The IEEE/CIGRE classification of power system stability. */
export function StabilityTree() {
  return (
    <Svg w={660} h={250} label="Power system stability divides into rotor angle, voltage and frequency stability, the classes of 2004, and resonance and converter-driven stability, added in 2020; each splits further by size of disturbance or time scale">
      <Box x={330} y={30} w={200} h={36}>
        power system stability
      </Box>
      {TREE.map((n, k) => (
        <Fragment key={n.label}>
          <Wire d={`M330 48 V70 H${n.x} V92`} />
          <rect x={n.x - 60} y={92} width={120} height={34} rx={6} className="fig-element" strokeDasharray={k >= 3 ? '5 3' : undefined} />
          <T x={n.x} y={110}>
            {n.label}
          </T>
          <Wire d={`M${n.x} 126 V142`} />
          {n.kids.map((c, j) => (
            <T key={c} x={n.x} y={158 + j * 22} cls="fig-small">
              {c}
            </T>
          ))}
        </Fragment>
      ))}
      <T x={330} y={238} cls="fig-small">
        solid: the 2004 classes · dashed: added in 2020 for converter-dominated grids
      </T>
    </Svg>
  )
}

/** P–V (nose) curves of a load fed through a reactance. */
export function NoseCurve() {
  const U1 = 225000 / Math.sqrt(3)
  const xs0 = 70
  const xs1 = 560
  const yb = 230
  const reactances = [40, 60, 90]
  const pMaxAll = solveEquation(eq('maximum-loadability'), 'activePower_max', { voltageRms_1: U1, reactance: reactances[0] })
  const xs = (p: number) => xs0 + ((xs1 - xs0) * p) / pMaxAll
  const ys = (u: number) => yb - 190 * (u / U1)
  const curve = (X: number) => Array.from({ length: 99 }, (_, k): [number, number] => {
    const u2 = U1 * (0.99 - (k / 98) * 0.9)
    return [xs(solveEquation(eq('nose-curve'), 'activePower', { voltageRms_1: U1, voltageRms_2: u2, reactance: X })), ys(u2)]
  })
  return (
    <Svg w={600} h={270} label="The receiving voltage falls as the load grows, along a curve shaped like a nose: two voltages for each load, merging at the maximum power, which is smaller for a larger reactance">
      <Axes x0={xs0} y0={yb} x1={xs1 + 10} y1={20} />
      {reactances.map((X, k) => {
        const pm = solveEquation(eq('maximum-loadability'), 'activePower_max', { voltageRms_1: U1, reactance: X })
        return (
          <g key={X}>
            <path d={path(curve(X))} fill="none" stroke={['var(--fig-field)', 'var(--fig-motion)', 'var(--fig-current)'][k]} strokeWidth={2.5} />
            <circle cx={xs(pm)} cy={ys(U1 / Math.SQRT2)} r={5} fill="var(--fig-ink)" />
            <T x={xs1} y={yb - 58 + k * 18} anchor="end" cls="fig-small">
              <tspan fill={['var(--fig-field)', 'var(--fig-motion)', 'var(--fig-current)'][k]}>■ </tspan>
              {`X = ${X} Ω: tip at ${Math.round(pm / 1e6)} MW`}
            </T>
          </g>
        )
      })}
      <line className="fig-dim" x1={xs0} y1={ys(0.9 * U1)} x2={xs1} y2={ys(0.9 * U1)} strokeDasharray="5 4" />
      <T x={xs0 + 8} y={ys(0.9 * U1) - 6} anchor="start" cls="fig-small">
        90 %
      </T>
      <T x={xs0 + 8} y={ys(0.35 * U1)} anchor="start" cls="fig-small">
        lower branch: unstable
      </T>
      <L x={xs0 - 12} y={30} sym="voltageRms" anchor="end" />
      <L x={xs1 + 16} y={yb + 14} sym="activePower" anchor="start" />
    </Svg>
  )
}

/** Eigenvalues in the complex plane with lines of constant damping. */
export function EigenvaluePlane() {
  const cx = 470
  const cy = 250
  const sx = 150 // pixels per 1/s on the real axis
  const sy = 22 // pixels per rad/s on the imaginary axis
  const modes: { re: number; f: number; label: string; color: string }[] = [
    { re: -0.95, f: 1.3, label: 'local mode', color: 'var(--fig-motion)' },
    { re: -0.12, f: 0.3, label: 'inter-area mode', color: 'var(--fig-field)' },
    { re: -2.4, f: 0.5, label: 'control mode', color: 'var(--fig-ink)' },
    { re: 0.2, f: 1.0, label: 'unstable', color: 'var(--fig-current)' },
  ]
  // ζ = −Re λ / |λ|: a line from the origin along (−ζ, √(1 − ζ²)) in the plane of λ.
  const ray = (z: number) => {
    const t = (cy - 20) / (Math.sqrt(1 - z * z) * sy)
    return { x: cx - z * t * sx, y: cy - Math.sqrt(1 - z * z) * t * sy }
  }
  return (
    <Svg w={640} h={290} label="The complex plane of eigenvalues: stable modes lie on the left, lines through the origin mark 5 and 10 percent damping, a local mode, an inter-area mode and a control mode are on the left, an unstable mode on the right">
      <rect x={20} y={10} width={cx - 20} height={cy - 10} fill="var(--fig-field)" opacity={0.06} />
      <Arrow x1={20} y1={cy} x2={620} y2={cy} />
      <Arrow x1={cx} y1={cy + 20} x2={cx} y2={14} />
      {[0.05, 0.1].map((z) => {
        const r = ray(z)
        return (
          <g key={z}>
            <line className="fig-dim" x1={cx} y1={cy} x2={r.x} y2={r.y} strokeDasharray="5 4" />
            <T x={r.x - 4} y={r.y + 4} anchor="end" cls="fig-small">
              {`${Math.round(z * 100)} %`}
            </T>
          </g>
        )
      })}
      {modes.map((m) => {
        const x = cx + m.re * sx
        const y = cy - 2 * Math.PI * m.f * sy
        return (
          <g key={m.label}>
            <circle cx={x} cy={y} r={6} fill={m.color} />
            <T x={m.re < -1 || m.re > 0 ? x + 10 : x - 10} y={y + 4} anchor={m.re < -1 || m.re > 0 ? 'start' : 'end'} cls="fig-small">
              {`${m.label}, ${m.f} Hz`}
            </T>
          </g>
        )
      })}
      <L x={(ray(0.1).x + ray(0.05).x) / 2} y={60} sym="dampingRatio" />
      <T x={34} y={30} anchor="start" cls="fig-small">
        the complex plane of
      </T>
      <L x={150} y={25} sym="eigenvalue" anchor="start" />
      <T x={30} y={cy + 20} anchor="start" cls="fig-small">
        stable half-plane: Re λ &lt; 0
      </T>
      <T x={615} y={cy + 20} anchor="end" cls="fig-small">
        Re (1/s)
      </T>
      <T x={cx + 8} y={22} anchor="start" cls="fig-small">
        Im (rad/s)
      </T>
    </Svg>
  )
}
