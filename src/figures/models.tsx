// Component models and stability categories: equivalent circuits, computed characteristics, model ladders, block diagrams.
import { Fragment, useState, type ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { AcSource, Arrow, Inductor, L, Resistor, Svg, T, Wire } from './kit'
import { BlockDiagram } from './blocks'
import { Chart } from './chart'

const eq = (id: string) => content.equation.get(id)!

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
  const i0 = I(0)
  // Unit conversion to kA, not a law.
  const kA = (a: number) => a / 1000
  const iSteady = U / p.synchronousReactance
  const iTrans = U / p.transientReactance
  return (
    <Chart
      label="The RMS current after a sudden short circuit starts at its subtransient value, drops within a few cycles towards the transient value, then decays over about a second to the much smaller steady value"
      x={{ min: 0, max: 3, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], sym: 'time', unit: 's' }}
      y={{ min: 0, max: kA(i0) * 1.08, sym: 'currentRms', unit: 'kA' }}
      series={[{ fn: (t) => kA(I(t)), tone: 'current', samples: 300 }]}
      marks={[{ x: 0, y: kA(i0), tone: 'current', label: `subtransient: limited by the subtransient reactance (${kA(i0).toFixed(0)} kA)`, side: 'right' }]}
      hrules={[
        { at: kA(iTrans), label: `transient level: decays with a time constant of ${Tdp.toFixed(1)} s` },
        { at: kA(iSteady), label: `steady: limited by the synchronous reactance (${kA(iSteady).toFixed(1)} kA)` },
      ]}
      legend="none"
    />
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
  const tl = 9600
  // Unit conversion to kN·m, not a law.
  const kNm = (t: number) => t / 1000
  const curve = (u: number) => (s: number) => kNm(T0(u, s))
  const sBreak = p.resistance_2 / p.reactance // slip of the peak, placing the mark only
  return (
    <div className="fig-interactive">
      <Chart
        label="Torque of an induction motor against speed, at rated and at reduced voltage, with a constant load torque: below a certain voltage the motor's maximum torque falls under the load and the motor stalls"
        x={{ min: 1, max: 0, ticks: [1, 0.8, 0.6, 0.4, 0.2, 0], format: (v) => (v === 1 ? '1 (standstill)' : v === 0 ? '0 (sync.)' : String(v)), sym: 'slip' }}
        y={{ min: 0, max: kNm(tMax) * 1.12, sym: 'torque', unit: 'kN·m' }}
        series={[
          { fn: curve(U), domain: [1, 0.001], tone: 'field', legend: 'rated voltage' },
          { fn: curve(U * share), domain: [1, 0.001], tone: 'current', legend: `${Math.round(share * 100)} % voltage` },
        ]}
        marks={[{ x: sBreak, y: kNm(tMax), tone: 'ink', label: 'breakdown', side: 'above' }]}
        hrules={[{ at: kNm(tl), label: 'load torque', tone: 'muted' }]}
      />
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
  const u0 = 1
  const load = (a: number) => (u: number) => solveEquation(eq('exponential-load'), 'activePower', { activePower_0: 1, voltageRms: u, voltageRms_0: u0, loadVoltageExponent: a })
  return (
    <Chart
      label="Power drawn by three kinds of load as the voltage varies from 60 to 110 percent: constant power stays flat, constant current falls in proportion, constant impedance falls with the square of the voltage"
      x={{ min: 0.6, max: 1.1, ticks: [0.6, 0.7, 0.8, 0.9, 1, 1.1], sym: 'voltageRms', unit: 'per unit' }}
      y={{ min: 0.3, max: 1.5, ticks: [0.4, 0.6, 0.8, 1, 1.2], sym: 'activePower', unit: 'per unit' }}
      series={[
        { fn: load(0), tone: 'current', samples: 50, sym: 'loadVoltageExponent', legend: '= 0: constant power' },
        { fn: load(1), tone: 'motion', samples: 50, sym: 'loadVoltageExponent', legend: '= 1: constant current' },
        { fn: load(2), tone: 'field', samples: 50, sym: 'loadVoltageExponent', legend: '= 2: constant impedance' },
      ]}
      vrules={[{ at: 1, label: 'nominal' }]}
      legend="tl"
    />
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
      {/* the EMT and RMS domains as two light regions, not a line: a line would run through the labels */}
      <rect x={x0} y={yTop - 18} width={xs(1e-3) - x0} height={yAxis - yTop + 14} fill="var(--fig-current)" opacity={0.05} data-qa="ignore" />
      <rect x={xs(1e-3)} y={yTop - 18} width={x1 - xs(1e-3)} height={yAxis - yTop + 14} fill="var(--fig-field)" opacity={0.05} data-qa="ignore" />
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

/** Excitation control loop with a power system stabiliser, laid out with blocks.tsx. */
export function AvrPssLoop() {
  return (
    <BlockDiagram
      w={640}
      h={330}
      cell={[105, 85]}
      origin={[40, 60]}
      label="Block diagram: the voltage error drives the voltage regulator and exciter, which set the field voltage of the generator; the measured terminal voltage is fed back; the generator's speed deviation goes through a washout and a phase lead and is added to the regulator's input"
      nodes={[
        { id: 'ref', at: [0, 1], kind: 'point' },
        { id: 'sum', at: [1, 1], kind: 'sum' },
        { id: 'avr', at: [2.2, 1], text: 'AVR + exciter', sym: 'avrGain' },
        { id: 'gen', at: [4, 1], text: 'generator', tone: 'ink' },
        { id: 'bu', at: [5.25, 1], kind: 'point' },
        { id: 'out', at: [5.8, 1], kind: 'point' },
        { id: 'wash', at: [3.2, 2.35], text: 'washout' },
        { id: 'lead', at: [1.9, 2.35], text: 'phase lead' },
      ]}
      edges={[
        { from: 'ref', to: 'sum', sign: '+', text: 'set point', at: 0.4 },
        { from: 'sum', to: 'avr' },
        { from: 'avr', to: 'gen', sym: 'fieldVoltage' },
        { from: 'gen', to: 'bu', sym: 'voltageRms', at: 0.6 },
        { from: 'bu', to: 'out' },
        { from: 'bu', to: 'sum', fromSide: 'n', toSide: 'n', lane: 0, sign: '−', text: 'measured terminal voltage', at: 0.5 },
        { from: 'gen', to: 'wash', fromSide: 's', toSide: 'e', text: 'speed deviation', at: 0.3 },
        { from: 'wash', to: 'lead' },
        { from: 'lead', to: 'sum', toSide: 's', sign: '+' },
      ]}
    >
      <rect x={130} y={225} width={340} height={62} rx={10} fill="none" stroke="var(--muted)" strokeDasharray="5 4" data-qa="ignore" />
      <text x={300} y={308} textAnchor="middle" className="fig-text fig-small">
        power system stabiliser: damping torque in phase with the speed
      </text>
    </BlockDiagram>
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
  const reactances = [40, 60, 90]
  const tones = ['field', 'motion', 'current'] as const
  const pMax = (X: number) => solveEquation(eq('maximum-loadability'), 'activePower_max', { voltageRms_1: U1, reactance: X })
  // Unit conversions to MW and kV, not laws.
  const MW = 1e6
  const kV = 1e3
  const curve = (X: number) =>
    Array.from({ length: 99 }, (_, k): [number, number] => {
      const u2 = U1 * (0.99 - (k / 98) * 0.9)
      return [solveEquation(eq('nose-curve'), 'activePower', { voltageRms_1: U1, voltageRms_2: u2, reactance: X }) / MW, u2 / kV]
    })
  return (
    <Chart
      label="The receiving voltage falls as the load grows, along a curve shaped like a nose: two voltages for each load, merging at the maximum power, which is smaller for a larger reactance"
      x={{ min: 0, max: (pMax(reactances[0]) / MW) * 1.04, sym: 'activePower', unit: '(MW)' }}
      y={{ min: 0, max: (U1 / kV) * 1.05, sym: 'voltageRms', unit: 'kV' }}
      series={reactances.map((X, k) => ({ pts: curve(X), tone: tones[k], sym: 'reactance', legend: `= ${X} Ω: tip at ${Math.round(pMax(X) / MW)} MW` }))}
      marks={reactances.map((X) => ({ x: pMax(X) / MW, y: U1 / Math.SQRT2 / kV, tone: 'ink' as const }))}
      hrules={[{ at: (0.9 * U1) / kV, label: '90 %' }]}
      bands={[{ x: [0, pMax(reactances[0]) / MW], y: [0, U1 / Math.SQRT2 / kV], tone: 'muted', opacity: 0.08, label: 'lower branch: unstable' }]}
    />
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
