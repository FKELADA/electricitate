// Part III drawings: power electronics, renewables, protection, frequency control, inverter control.
import { useState, type ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { AcSource, Arrow, Capacitor, CurrentSource, DcSource, Diode, Inductor, L, Resistor, Svg, Switch, T, Wire } from './kit'
import { Chart } from './chart'

const eq = (id: string) => content.equation.get(id)!

/** Buck converter: switch, freewheeling diode, LC filter, load. */
export function BuckConverter() {
  return (
    <Svg w={600} h={240} label="A buck converter: a DC source, a switch, a freewheeling diode to the return rail, an inductor and a capacitor in parallel with the load">
      <DcSource x1={50} y1={190} x2={50} y2={60} />
      <Wire d="M50 60 H100" />
      <Switch x1={100} y1={60} x2={190} y2={60} />
      <Wire d="M190 60 H230" />
      {/* the diode conducts upwards from the return rail to the switching node when the switch opens */}
      <Diode x1={230} y1={190} x2={230} y2={60} />
      <Inductor x1={230} y1={60} x2={350} y2={60} />
      <Wire d="M350 60 H520 M400 60 V100 M400 150 V190 M520 60 V95 M520 155 V190 M50 190 H520" />
      <Capacitor x1={400} y1={100} x2={400} y2={150} />
      <Resistor x1={520} y1={95} x2={520} y2={155} />
      <circle className="fig-node" cx={230} cy={60} r={4} />
      <circle className="fig-node" cx={400} cy={60} r={4} />
      <circle className="fig-node" cx={400} cy={190} r={4} />
      <L x={28} y={130} sym="voltageRms" sub="1" anchor="end" />
      <L x={560} y={130} sym="voltageRms" sub="2" anchor="start" />
      <L x={145} y={36} sym="dutyCycle" />
      <L x={290} y={36} sym="inductance" />
      <L x={422} y={126} sym="capacitance" anchor="start" />
      <T x={300} y={222} cls="fig-small">
        the inductor averages the chopped voltage; the capacitor smooths what is left
      </T>
    </Svg>
  )
}

/** Power curve of a large wind turbine. */
export function WindPowerCurve() {
  const A = Math.PI * 82 * 82
  const pRated = 8e6
  const par = { massDensity: 1.225, area: A, powerCoefficient: 0.45 }
  const cubic = (v: number) => solveEquation(eq('wind-turbine-power'), 'activePower', { ...par, velocity: v })
  // the wind speed at which the cubic law reaches the rating: the same equation, solved for the speed
  const vRated = solveEquation(eq('wind-turbine-power'), 'velocity', { ...par, activePower: pRated })
  return (
    <Chart
      label="Power curve of a wind turbine: nothing below about 3 metres per second, then a cubic rise up to the rated power around 11 metres per second, a flat top held by pitching the blades, and a stop at 25 metres per second"
      x={{ min: 0, max: 28, ticks: [0, 5, 10, 15, 20, 25], sym: 'velocity', unit: 'm/s' }}
      y={{ min: 0, max: 9e6, ticks: [0, 2e6, 4e6, 6e6, 8e6], format: (v) => String(v / 1e6), sym: 'activePower', unit: 'MW' }}
      series={[
        { pts: [[0, 0], [3, 0]], tone: 'motion', width: 2.5 },
        { fn: cubic, domain: [3, vRated], tone: 'motion', width: 2.5, label: "cubic: the wind's power", labelSide: 'below' },
        { pts: [[vRated, pRated], [25, pRated], [25, 0], [28, 0]], tone: 'motion', width: 2.5 },
      ]}
      hrules={[{ at: pRated, label: 'blades pitched to hold the rating' }]}
      marks={[
        { x: 3, y: 0, tone: 'motion', label: 'cut-in 3', side: 'above' },
        { x: vRated, y: pRated, tone: 'motion', label: `rated ≈ ${Math.round(vRated)}`, side: 'left' },
        { x: 25, y: pRated, tone: 'motion', label: 'cut-out 25', side: 'left' },
      ]}
      note="rotor of 164 m, rated 8 MW, power coefficient 0.45"
    />
  )
}

/** Current–voltage and power–voltage curves of a solar cell. */
export function PvIvCurve() {
  const [G, setG] = useState(1000)
  const iph = (10 * G) / 1000
  const p = { currentRms_0: 1e-9, thermalVoltage: 0.03 }
  // Cell current = photocurrent minus diode current (KCL), the diode from Shockley's equation.
  const iOf = (u: number) => iph - solveEquation(eq('shockley-diode'), 'currentRms', { ...p, voltageRms: u })
  const uoc = solveEquation(eq('shockley-diode'), 'voltageRms', { ...p, currentRms: iph })
  const n = 150
  const ivPts: [number, number][] = []
  const pPts: [number, number][] = []
  let best = { u: 0, p: 0 }
  for (let k = 0; k <= n; k++) {
    const u = (uoc * k) / n
    const i = Math.max(0, iOf(u))
    const pw = solveEquation(eq('electric-power'), 'power', { voltage: u, current: i })
    if (pw > best.p) best = { u, p: pw }
    ivPts.push([u, i])
    pPts.push([u, (pw / 7) * 10]) // power drawn on the current axis with an arbitrary scale (display only)
  }
  return (
    <div className="fig-interactive">
      <Chart
        label="The current of a solar cell stays almost constant as the voltage rises, then collapses near the open-circuit voltage; the power peaks at the knee, the maximum power point"
        x={{ min: 0, max: 0.75, ticks: [0, 0.15, 0.3, 0.45, 0.6, 0.75], sym: 'voltageRms', unit: 'V' }}
        y={{ min: 0, max: 12, ticks: [0, 2, 4, 6, 8, 10], sym: 'currentRms', unit: 'A' }}
        series={[
          { pts: ivPts, tone: 'current', legend: 'current' },
          { pts: pPts, tone: 'motion', dash: 'dash', width: 2, legend: 'power (arbitrary scale)' },
        ]}
        vrules={[{ at: uoc, label: `open circuit ${uoc.toFixed(2)} V` }]}
        marks={[{ x: best.u, y: Math.max(0, iOf(best.u)), tone: 'ink', r: 6, label: 'maximum power point', side: 'left' }]}
      />
      <div className="fig-controls">
        <label>
          irradiance = {G} W/m²
          <input type="range" min={100} max={1100} step={50} value={G} onChange={(e) => setG(Number(e.target.value))} />
        </label>
        <span>
          maximum power {best.p.toFixed(2)} W at {best.u.toFixed(2)} V
        </span>
      </div>
    </div>
  )
}

/** Standard inverse overcurrent curves for several time multipliers. */
export function IdmtCurves() {
  const tms = [0.05, 0.1, 0.2, 0.5, 1]
  const time = (k: number) => (m: number) => solveEquation(eq('idmt-standard-inverse'), 'time', { timeMultiplierSetting: k, relayCurveConstant: 0.14, currentRms: m, currentRms_s: 1 })
  return (
    <Chart
      label="Operating time of a standard inverse relay against the fault current in multiples of the setting, on logarithmic axes, for five time multipliers: the curves are parallel, and larger multipliers are slower"
      x={{ min: 1, max: 30, log: true, ticks: [1, 2, 5, 10, 20], format: (v) => `${v}×`, sym: 'currentRms', unit: 'in multiples of the setting' }}
      y={{ min: 0.05, max: 20, log: true, ticks: [0.1, 1, 10], format: (v) => `${v} s`, sym: 'time' }}
      series={tms.map((k, j) => ({ fn: time(k), domain: [1.15, 30] as [number, number], samples: 100, tone: j === 2 ? ('current' as const) : ('field' as const), width: j === 2 ? 2.5 : 1.6, label: String(k), labelAt: 24, labelSide: 'above' as const }))}
      legend="none"
    >
      {(s) => (
        <g>
          <L x={s.right - 16} y={s.top + 14} sym="timeMultiplierSetting" anchor="start" />
          <T x={s.right - 22} y={s.top + 14} anchor="end" cls="fig-small">
            label on each curve:
          </T>
        </g>
      )}
    </Chart>
  )
}

const RESERVES: { name: string; t0: number; t1: number; row: number; color: string; note: string }[] = [
  { name: 'inertia', t0: 0, t1: 5, row: 0, color: 'var(--fig-field)', note: 'stored kinetic energy, no control' },
  { name: 'FCR', t0: 2, t1: 900, row: 1, color: 'var(--fig-motion)', note: 'primary: droop, full in 30 s' },
  { name: 'aFRR', t0: 30, t1: 1800, row: 2, color: 'var(--fig-current)', note: 'secondary: ACE, full in about 5 min' },
  { name: 'mFRR / RR', t0: 450, t1: 3600, row: 3, color: 'var(--fig-force)', note: 'tertiary: manual' },
]

/** Who acts when after the loss of a plant. */
export function ReserveTimeline() {
  const x0 = 120
  const x1 = 600
  const xs = (t: number) => x0 + ((x1 - x0) * Math.log10(1 + t)) / Math.log10(1 + 3600)
  const ticks: [number, string][] = [[0, '0'], [5, '5 s'], [30, '30 s'], [300, '5 min'], [900, '15 min'], [3600, '1 h']]
  return (
    <Svg w={640} h={220} label="After the loss of a plant, inertia acts first, within seconds; frequency containment reserve is fully active in 30 seconds; automatic restoration reserve takes over over minutes; manual reserves replace it within a quarter of an hour">
      {RESERVES.map((r) => {
        const y = 30 + r.row * 36
        return (
          <g key={r.name}>
            <T x={x0 - 10} y={y + 4} anchor="end">
              {r.name}
            </T>
            <rect x={xs(r.t0)} y={y - 10} width={xs(r.t1) - xs(r.t0)} height={20} rx={10} fill={r.color} opacity={0.3} />
            <T x={xs(r.t0) + 8} y={y + 4} anchor="start" cls="fig-small">
              {r.note}
            </T>
          </g>
        )
      })}
      <Arrow x1={x0} y1={180} x2={x1 + 20} y2={180} />
      {ticks.map(([t, s]) => (
        <g key={s}>
          <line className="fig-axis" x1={xs(t)} y1={175} x2={xs(t)} y2={185} strokeDasharray="none" />
          <T x={xs(t)} y={200} cls="fig-small">
            {s}
          </T>
        </g>
      ))}
      <L x={40} y={190} sym="time" />
    </Svg>
  )
}

function Panel({ x, title, children }: { x: number; title: string; children: ReactNode }) {
  return (
    <g>
      <rect x={x} y={10} width={300} height={230} rx={10} fill="none" stroke="var(--line)" />
      <T x={x + 150} y={32}>
        {title}
      </T>
      {children}
    </g>
  )
}

/** Grid-following versus grid-forming control. */
export function GflGfm() {
  return (
    <Svg w={640} h={250} label="Two inverters connected to a grid. The grid-following one is a current source whose angle comes from a phase-locked loop measuring the grid voltage. The grid-forming one is a voltage source behind an inductance whose frequency and amplitude it sets itself, from droop laws">
      <Panel x={10} title="grid-following">
        <CurrentSource x1={70} y1={200} x2={70} y2={90} />
        <Wire d="M70 90 V70 H250 M70 200 V215 H250" />
        <T x={265} y={145} cls="fig-small">
          grid
        </T>
        <Wire d="M250 70 V215" />
        <rect x={120} y={110} width={110} height={40} rx={6} className="fig-element" />
        <T x={175} y={134}>
          PLL
        </T>
        <Arrow x1={230} y1={78} x2={200} y2={108} />
        <Arrow x1={120} y1={130} x2={88} y2={140} />
        <T x={160} y={185} cls="fig-small">
          follows the measured angle,
        </T>
        <T x={160} y={200} cls="fig-small">
          injects a set current
        </T>
      </Panel>
      <Panel x={330} title="grid-forming">
        <AcSource x1={390} y1={200} x2={390} y2={90} />
        <Wire d="M390 90 V70 H420" />
        <Inductor x1={420} y1={70} x2={510} y2={70} />
        <Wire d="M510 70 H570 V215 H390 V200" />
        <T x={585} y={145} cls="fig-small">
          grid
        </T>
        <L x={465} y={50} sym="inductance" />
        <rect x={420} y={110} width={130} height={40} rx={6} className="fig-element" />
        <T x={485} y={134}>
          droop / VSM
        </T>
        <Arrow x1={420} y1={130} x2={408} y2={140} />
        <T x={490} y={185} cls="fig-small">
          sets its own U and f;
        </T>
        <T x={490} y={200} cls="fig-small">
          the current follows
        </T>
      </Panel>
    </Svg>
  )
}
