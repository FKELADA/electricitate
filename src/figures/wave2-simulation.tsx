// Part III, simulation batch (simulation.yaml and simulation-practice.yaml): charts with chart.tsx, flows with
// blocks.tsx, and two hand-drawn schematics (companion models, real-time step) from the kit.
// Physical numbers come from the equation registry (solveEquation) whenever a registered equation gives them;
// what is not a law (a recurrence, a numerical integration loop, a waveform) is plain arithmetic and says so.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { BlockDiagram } from './blocks'
import { Chart, type Mark, type Tone } from './chart'
import { Arrow, CurrentSource, Capacitor, Inductor, L, Resistor, Svg, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!

// ---------- fig-euler-vs-trapezoid ----------

/** Free decay of an RL circuit solved by three methods: the exact factors of each method, iterated. */
export function EulerVsTrapezoid() {
  // Amplification per step with z = h/τ (the registered definitions, applied to i' = −i/τ):
  // forward Euler 1 − z, trapezoidal (1 − z/2)/(1 + z/2). Pure arithmetic: a geometric sequence.
  const steps = (z: number, factor: number): [number, number][] => {
    const n = Math.round(10 / z)
    return Array.from({ length: n + 1 }, (_, k) => [k * z, Math.pow(factor, k)] as [number, number])
  }
  const sets: { z: number; factor: number; tone: Tone; legend: string }[] = [
    { z: 0.5, factor: 1 - 0.5, tone: 'field', legend: 'forward Euler, h = 0.5 τ' },
    { z: 2.5, factor: 1 - 2.5, tone: 'current', legend: 'forward Euler, h = 2.5 τ' },
    { z: 2.5, factor: (1 - 1.25) / (1 + 1.25), tone: 'motion', legend: 'trapezoidal, h = 2.5 τ' },
  ]
  const lines = sets.map((s) => ({ ...s, pts: steps(s.z, s.factor) }))
  // points beyond the plot's edge are left out (the segment going out of frame is cut by the chart)
  const marks: Mark[] = lines.flatMap((s) => s.pts.filter(([, y]) => Math.abs(y) <= 3).map(([x, y]) => ({ x, y, tone: s.tone, r: 3.2 })))
  return (
    <Chart
      label="Current of an RL circuit decaying after the source is removed, against time in units of the time constant. A smooth grey exponential is the exact answer. A blue stepped curve (forward Euler, step half a time constant) follows it closely. A red stepped curve (forward Euler, step two and a half time constants) swings between positive and negative values with growing amplitude, leaving the plot. A green stepped curve (trapezoidal rule, same large step) alternates in sign but collapses towards zero."
      x={{ min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], unit: 't / τ' }}
      y={{ min: -3, max: 3, ticks: [-3, -2, -1, 0, 1, 2, 3], unit: 'i / i₀' }}
      series={[
        { fn: (x) => Math.exp(-x), tone: 'ink', legend: 'exact' },
        ...lines.map((s) => ({ pts: s.pts, tone: s.tone, width: 1.8, legend: s.legend })),
      ]}
      hrules={[{ at: 0, tone: 'ink' }]}
      marks={marks}
      note="h = 2.5 τ is beyond the limit 2 τ of forward Euler"
    />
  )
}

// ---------- fig-amplification-factor ----------

export function AmplificationFactor() {
  // |R| of each method for the decaying mode i' = −i/τ, z = h/τ (closed forms of the three registered formulas)
  const fwd = (z: number) => Math.abs(1 - z)
  const bwd = (z: number) => 1 / (1 + z)
  const trap = (z: number) => Math.abs((1 - z / 2) / (1 + z / 2))
  return (
    <Chart
      label="Magnitude of the factor by which one step multiplies a decaying signal, against step size over time constant from 0 to 5. Forward Euler falls to zero at 1, then rises through 1 at 2 and keeps growing. Backward Euler falls steadily from 1 towards 0. The trapezoidal rule falls to zero at 2, then rises slowly towards 1 without crossing it. A dashed exact exponential and a horizontal line at 1 are also shown."
      x={{ min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5], unit: 'h / τ' }}
      y={{ min: 0, max: 2, ticks: [0, 0.5, 1, 1.5, 2], unit: '|R|' }}
      series={[
        { fn: fwd, tone: 'current', legend: 'forward Euler' },
        { fn: bwd, tone: 'field', legend: 'backward Euler' },
        { fn: trap, tone: 'motion', legend: 'trapezoidal' },
        { fn: (z) => Math.exp(-z), tone: 'ink', dash: 'dash', width: 1.8, legend: 'exact, e^(−h/τ)' },
      ]}
      hrules={[{ at: 1, label: 'stability limit: |R| = 1' }]}
      vrules={[{ at: 2, label: 'forward Euler: h = 2 τ' }]}
      legend="tr"
    />
  )
}

// ---------- fig-time-step-loop ----------

export function TimeStepLoop() {
  return (
    <BlockDiagram
      w={800}
      h={240}
      cell={[185, 95]}
      origin={[85, 95]}
      label="Four blocks in a row. A power flow gives the initial state and algebraic variables; one step is solved; a check asks whether an event occurred or the error is too large. Two return arrows go back to the step block, one that simply advances time, and one that first changes the step or applies the event."
      nodes={[
        { id: 'pf', at: [0, 0], text: 'Power flow', span: 0.8 },
        { id: 'init', at: [1, 0], text: 'Initial values', sub: 'x₀, y₀', span: 0.8 },
        { id: 'step', at: [2, 0], text: 'Solve one step', sub: 'to t + h', span: 0.8 },
        { id: 'chk', at: [3, 0], text: 'Event or error', sub: 'too large?', span: 0.8 },
      ]}
      edges={[
        { from: 'pf', to: 'init' },
        { from: 'init', to: 'step' },
        { from: 'step', to: 'chk' },
        // lane 1, below the blocks: nothing special happens, time advances
        { from: 'chk', to: 'step', fromSide: 's', toSide: 's', lane: 1, text: 'no: next step (t ← t + h)' },
        // second return, above the blocks (lane −0.55), so that the two paths do not share their vertical wires
        { from: 'chk', to: 'step', fromSide: 'n', toSide: 'n', lane: -0.55, text: 'yes: change h or apply the event' },
      ]}
    />
  )
}

// ---------- fig-dae-loop ----------

export function DaeLoop() {
  return (
    <BlockDiagram
      w={700}
      h={290}
      cell={[220, 105]}
      origin={[110, 100]}
      label="Three blocks in a row. Machines and controls, with their differential equations, feed an integration block; its output, the state, goes to the network block with its algebraic equations; the network returns the algebraic variables, the bus voltages, to the machines along a feedback path above. A power flow block below supplies the initial values to the integration block."
      nodes={[
        { id: 'diff', at: [0, 0], text: 'Machines and controls', sub: 'dx/dt = f(x, y)', span: 0.9 },
        { id: 'int', at: [1, 0], text: 'Integrate', sub: 'over the step' },
        { id: 'net', at: [2, 0], text: 'Network', sub: '0 = g(x, y)' },
        { id: 'pf', at: [1, 1.5], text: 'Power flow', sub: 'gives x₀, y₀' },
      ]}
      edges={[
        { from: 'diff', to: 'int', text: 'dx/dt' },
        { from: 'int', to: 'net', sym: 'stateVector' },
        // the feedback runs above the row: the power flow sits below, and its wire must not cross it
        { from: 'net', to: 'diff', fromSide: 'n', toSide: 'n', lane: -0.6, sym: 'algebraicVector' },
        { from: 'pf', to: 'int', fromSide: 'n', toSide: 's', text: 'initial values' },
      ]}
    />
  )
}

// ---------- fig-companion-models ----------

type Piece = { sym?: string; text?: string; w: number }
/** A line of labels written left to right, centred on cx; widths are estimates, checked by figures:check. */
function Chain({ cx, y, items }: { cx: number; y: number; items: Piece[] }) {
  const gap = 5
  const total = items.reduce((s, p) => s + p.w, 0) + gap * (items.length - 1)
  let x = cx - total / 2
  return (
    <>
      {items.map((p, i) => {
        const at = x
        x += p.w + gap
        return p.sym ? <L key={i} x={at} y={y} sym={p.sym} anchor="start" /> : <T key={i} x={at + p.w / 2} y={y}>{p.text}</T>
      })}
    </>
  )
}

function CompanionPanel({ ox, kind }: { ox: number; kind: 'inductor' | 'capacitor' }) {
  const top = 78
  const bot = 238
  const mid = (top + bot) / 2
  const x = ox + 72
  const xa = ox + 190
  const xt = ox + 275
  const xb = ox + 360
  const Element = kind === 'inductor' ? Inductor : Capacitor
  const conductance: Piece[] =
    kind === 'inductor'
      ? [
          { sym: 'conductance_eq', w: 24 },
          { text: '=', w: 10 },
          { sym: 'timeStep', w: 14 },
          { text: '/ 2', w: 16 },
          { sym: 'inductance', w: 14 },
        ]
      : [
          { sym: 'conductance_eq', w: 24 },
          { text: '=', w: 10 },
          { text: '2', w: 8 },
          { sym: 'capacitance', w: 16 },
          { text: '/', w: 8 },
          { sym: 'timeStep', w: 14 },
        ]
  return (
    <g>
      <T x={ox + 205} y={16}>{kind}</T>
      {/* the element: current i(n+1) enters its top terminal (the dot), voltage u(n+1) from top (+) to bottom */}
      <Wire d={`M${x} 34V${top}M${x} ${bot}V270`} />
      <Element x1={x} y1={top} x2={x} y2={bot} />
      <circle className="fig-node" cx={x} cy={top} r={3.5} />
      <circle className="fig-node" cx={x} cy={bot} r={3.5} />
      <Arrow x1={x} y1={38} x2={x} y2={66} cls="fig-current" />
      <L x={x + 10} y={50} sym="current_n1" anchor="start" />
      <path className="fig-dim" d={`M${x - 22} ${top}V${bot}`} fill="none" />
      <path className="fig-dim" d={`M${x - 27} ${top}H${x - 17}M${x - 27} ${bot}H${x - 17}`} fill="none" />
      <L x={x - 42} y={mid} sym="voltage_n1" />
      <T x={x - 22} y={top - 12}>+</T>
      <T x={x - 22} y={bot + 14}>−</T>
      <T x={ox + 140} y={mid} cls="fig-big">⇒</T>
      {/* the equivalent: a conductance and a current source in parallel between the same two terminals */}
      <Wire d={`M${xt} 34V${top}M${xt} ${bot}V270M${xa} ${top}H${xb}M${xa} ${bot}H${xb}`} />
      <circle className="fig-node" cx={xt} cy={top} r={3.5} />
      <circle className="fig-node" cx={xt} cy={bot} r={3.5} />
      <Arrow x1={xt} y1={38} x2={xt} y2={66} cls="fig-current" />
      <L x={xt + 10} y={50} sym="current_n1" anchor="start" />
      <Resistor x1={xa} y1={top} x2={xa} y2={bot} />
      <CurrentSource x1={xb} y1={top} x2={xb} y2={bot} />
      <Arrow x1={xb + 28} y1={mid - 22} x2={xb + 28} y2={mid + 22} cls="fig-current" />
      <L x={xb + 38} y={mid} sym="currentHistory" anchor="start" />
      <Chain cx={xt} y={mid} items={conductance} />
      <Chain
        cx={ox + 205}
        y={300}
        items={[
          { sym: 'current_n1', w: 26 },
          { text: '=', w: 10 },
          { sym: 'conductance_eq', w: 24 },
          { sym: 'voltage_n1', w: 26 },
          { text: '+', w: 12 },
          { sym: 'currentHistory', w: 18 },
        ]}
      />
    </g>
  )
}

export function CompanionModels() {
  return (
    <Svg w={840} h={330} label="Two panels. On the left an inductor is replaced, at each time step, by a resistor in parallel with a current source; on the right a capacitor is replaced in the same way. The same current into the top terminal and the same voltage across the pair appear in both, and the resistor's conductance is written beside it, h over 2L for the inductor and 2C over h for the capacitor.">
      <CompanionPanel ox={0} kind="inductor" />
      <CompanionPanel ox={420} kind="capacitor" />
    </Svg>
  )
}

// ---------- fig-trapezoidal-ringing ----------

export function TrapezoidalRinging() {
  // Derivation of the spec (companion models): current forced to zero at n = 1, u₀ = 0, in units of 2 L i₀ / h.
  // Trapezoidal: u(n+1) = (i(n+1) − i(n)) / G_eq − u(n), so u₁ = −1 (i₀ = 1 here) and then u(n+1) = −u(n).
  // Backward Euler: u(n+1) = (i(n+1) − i(n)) L / h, i.e. −0.5 at the first step, then 0. Plain recurrence arithmetic.
  const trap: [number, number][] = [[0, 0]]
  for (let n = 1; n <= 10; n++) trap.push([n, n === 1 ? -1 : -trap[n - 1][1]])
  const back: [number, number][] = Array.from({ length: 11 }, (_, n) => [n, n === 1 ? -0.5 : 0])
  const marks: Mark[] = [...trap.map(([x, y]) => ({ x, y, tone: 'current' as Tone })), ...back.map(([x, y]) => ({ x, y, tone: 'field' as Tone }))]
  return (
    <Chart
      label="Voltage across an inductor whose current is suddenly forced to zero, plotted step by step. With the trapezoidal rule the voltage alternates between minus one and plus one at every step and never dies out; with backward Euler it takes minus one half at the first step and zero afterwards."
      x={{ min: 0, max: 10, ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], unit: 'step n' }}
      y={{ min: -1.5, max: 1.5, ticks: [-1, -0.5, 0, 0.5, 1], sym: 'voltage', unit: '/ (2 L i₀ / h)' }}
      series={[
        { pts: trap, tone: 'current', width: 1.8, legend: 'trapezoidal rule' },
        { pts: back, tone: 'field', width: 1.8, legend: 'backward Euler' },
      ]}
      hrules={[{ at: 0, tone: 'ink' }]}
      marks={marks}
      note="current i₀ forced to zero at once: the exact voltage is one spike, not a lasting alternation"
    />
  )
}

// ---------- fig-fault-current-emt-rms ----------

export function FaultCurrentEmtRms() {
  const w = 2 * Math.PI * 50
  // X/R = 15: take R = 1, X = 15; τ_a from the registered equation
  const tau = solveEquation(eq('dc-offset-time-constant'), 'timeConstant_a', { inductiveReactance: 15, angularSpeed: w, resistance: 1 })
  const phi = Math.atan(15)
  const alpha = 0 // fault at a voltage zero, the worst case
  // fault-current-offset has no solved form in the registry, so its right-hand side is evaluated here as arithmetic:
  // i / î = sin(ωt + α − φ) − sin(α − φ) e^(−t/τ_a), t in seconds
  const dc = (ms: number) => -Math.sin(alpha - phi) * Math.exp(-ms / 1000 / tau)
  const ac = (ms: number) => Math.sin(w * (ms / 1000) + alpha - phi)
  const total = (ms: number) => ac(ms) + dc(ms)
  let peakMs = 0
  for (let ms = 0; ms <= 40; ms += 0.1) if (total(ms) > total(peakMs)) peakMs = ms
  const peak = total(peakMs)
  const tauMs = tau * 1000
  return (
    <Chart
      label="Three curves of current against time over 200 milliseconds. The instantaneous current starts at zero, swings up to a first peak of about 1.8 times the AC amplitude and settles into a sine of amplitude 1 as a decaying offset (dotted, time constant 48 milliseconds) dies out. Two dashed horizontal lines at plus and minus 1 show what a phasor simulation sees, an AC amplitude with no offset."
      x={{ min: 0, max: 200, ticks: [0, 40, 80, 120, 160, 200], sym: 'time', unit: 'ms' }}
      y={{ min: -2, max: 2.6, ticks: [-2, -1, 0, 1, 2], sym: 'current', unit: '(per unit)' }}
      series={[
        { fn: total, samples: 600, tone: 'field', legend: 'EMT: instantaneous current' },
        { fn: dc, tone: 'current', dash: 'dot', width: 2.4, legend: 'DC offset' },
        { fn: () => 1, tone: 'muted', dash: 'dash', width: 1.8, legend: 'amplitude of the AC part (phasor view)', sym: 'currentPeak' },
        { fn: () => -1, tone: 'muted', dash: 'dash', width: 1.8 },
      ]}
      vrules={[{ at: tauMs, tone: 'current', label: `τ_a = ${Math.round(tauMs)} ms` }]}
      marks={[
        { x: peakMs, y: peak, tone: 'field' },
        { x: tauMs, y: dc(tauMs), tone: 'current' },
      ]}
    >
      {/* the peak's label, placed by hand in the clear band above the curve (the automatic spots all hit the axis or a wave) */}
      {(sc) => (
        <T x={sc.x(peakMs) + 12} y={sc.y(2.3)} anchor="start" cls="fig-small">
          {`first peak ≈ ${peak.toFixed(1)} î`}
        </T>
      )}
    </Chart>
  )
}

// ---------- fig-simulation-workflow ----------

export function SimulationWorkflow() {
  return (
    <BlockDiagram
      w={960}
      h={190}
      cell={[160, 80]}
      origin={[75, 55]}
      label="Six boxes in a row, linked left to right with arrows, labelled network and machine data, power flow, initialise states, event (fault, then line trip), integrate in time, and read results. A return arrow from the last box to the event box is labelled scan the clearing time."
      nodes={[
        { id: 'data', at: [0, 0], text: 'Network and', sub: 'machine data', span: 0.775 },
        { id: 'pf', at: [1, 0], text: 'Power flow', span: 0.775 },
        { id: 'init', at: [2, 0], text: 'Initialise', sub: 'states', span: 0.775 },
        { id: 'event', at: [3, 0], text: 'Event: fault,', sub: 'then line trip', span: 0.775 },
        { id: 'solve', at: [4, 0], text: 'Integrate', sub: 'in time', span: 0.775 },
        { id: 'res', at: [5, 0], text: 'Read results', span: 0.775 },
      ]}
      edges={[
        { from: 'data', to: 'pf' },
        { from: 'pf', to: 'init', text: 'voltages' },
        { from: 'init', to: 'event', text: 't = 0' },
        { from: 'event', to: 'solve' },
        { from: 'solve', to: 'res' },
        { from: 'res', to: 'event', fromSide: 's', toSide: 's', lane: 1, text: 'scan the clearing time' },
      ]}
    />
  )
}

// ---------- fig-sim-clearing-swings ----------

export function SimClearingSwings() {
  // Machine against an infinite bus: P_m = 0.5 pu, P_max = 1 pu, so δ₀ = 30°; H = 5 s, ω_s = 2π·50, S = 1 pu.
  const Pm = 0.5
  const H = 5
  const S = 1
  const ws = 2 * Math.PI * 50
  const d0 = Math.asin(Pm)
  // Swing equation (swing-equation-pu) solved for the acceleration: δ'' = ω_s (P_m − P_e) / (2 H S).
  // The registry gives it unsolved, so it is written here; the rest is plain arithmetic: a classical RK4 loop,
  // step 1 ms, with P_e = 0 during the fault and P_e = sin δ once the line is back at t_cl.
  const acc = (d: number, t: number, tcl: number) => (ws * (Pm - (t < tcl ? 0 : Math.sin(d)))) / (2 * H * S)
  const simulate = (tcl: number): [number, number][] => {
    const h = 1e-3
    let d = d0
    let w = 0
    const out: [number, number][] = [[0, (d * 180) / Math.PI]]
    for (let i = 0; i < 1000; i++) {
      const t = i * h
      const k1 = w
      const l1 = acc(d, t, tcl)
      const k2 = w + (h / 2) * l1
      const l2 = acc(d + (h / 2) * k1, t + h / 2, tcl)
      const k3 = w + (h / 2) * l2
      const l3 = acc(d + (h / 2) * k2, t + h / 2, tcl)
      const k4 = w + h * l3
      const l4 = acc(d + h * k3, t + h, tcl)
      d += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4)
      w += (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4)
      out.push([(i + 1) * h, (d * 180) / Math.PI])
    }
    return out
  }
  // critical clearing angle and time from the registry (equal-area criterion, no power transfer during the fault)
  const dc = solveEquation(eq('critical-clearing-angle'), 'loadAngle_c', { loadAngle_0: d0 })
  const tc = solveEquation(eq('critical-clearing-time'), 'time_c', { inertiaConstant: H, apparentPower: S, loadAngle_c: dc, loadAngle_0: d0, angularSpeed: ws, activePower_m: Pm })
  const cases: { tcl: number; tone: Tone; legend: string }[] = [
    { tcl: 0.1, tone: 'motion', legend: 'cleared at 100 ms' },
    { tcl: 0.3, tone: 'field', legend: 'cleared at 300 ms' },
    { tcl: 0.4, tone: 'current', legend: 'cleared at 400 ms' },
  ]
  const runs = cases.map((c) => ({ ...c, pts: simulate(c.tcl) }))
  // first-swing peaks of the two stable cases
  const peaks: Mark[] = runs.slice(0, 2).map((r) => {
    const top = r.pts.reduce((a, p) => (p[1] > a[1] ? p : a))
    return { x: top[0], y: top[1], tone: r.tone, label: `≈ ${Math.round(top[1])}°`, side: 'above' as const }
  })
  return (
    <Chart
      label="Three curves of rotor angle in degrees against time over one second, all starting at 30 degrees. Cleared after 100 milliseconds, the angle rises to about 48 degrees and swings back. Cleared after 300 milliseconds, it reaches about 113 degrees and returns. Cleared after 400 milliseconds, it passes the 150 degree line and keeps rising. A vertical line marks the critical clearing time of 0.33 seconds."
      x={{ min: 0, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], sym: 'time', unit: 's' }}
      y={{ min: 0, max: 200, ticks: [0, 50, 100, 150, 200], sym: 'loadAngle', unit: 'degrees' }}
      series={runs.map((r) => ({ pts: r.pts, tone: r.tone, legend: r.legend }))}
      hrules={[{ at: (Math.PI - d0) * (180 / Math.PI), label: 'π − δ₀ (unstable beyond)' }]}
      vrules={[{ at: tc, label: `critical clearing time ${tc.toFixed(2)} s` }]}
      marks={peaks}
    />
  )
}

// ---------- fig-hil-loop ----------

export function HilLoop() {
  const cell: [number, number] = [250, 100]
  const origin: [number, number] = [80, 95]
  const span = 0.66
  const xs = (c: number) => origin[0] + c * cell[0]
  const lane = origin[1] - 0.65 * cell[1]
  const north = origin[1] - 22
  const x0 = xs(0)
  const x3 = xs(3)
  return (
    <BlockDiagram
      w={900}
      h={260}
      cell={cell}
      origin={origin}
      label="A loop of six boxes. The real-time simulator sends voltages and currents through D/A converters to a power amplifier that feeds the device under test; its measured response goes through an A/D converter back into the simulator, which closes the loop. A dashed shortcut from the simulator to the device is labelled controller hardware-in-the-loop, without amplifier."
      nodes={[
        { id: 'sim', at: [0, 0], text: 'Real-time simulator', sub: 'network model', span },
        { id: 'da', at: [1, 0], text: 'D/A converters', span },
        { id: 'amp', at: [2, 0], text: 'Power amplifier', span },
        { id: 'dut', at: [3, 0], text: 'Device under test', sub: 'relay or controller', span },
        { id: 'sens', at: [3, 1], text: 'Measurement', span },
        { id: 'ad', at: [0, 1], text: 'A/D converters', span },
      ]}
      edges={[
        { from: 'sim', to: 'da', text: 'voltage, current' },
        { from: 'da', to: 'amp', text: 'low level' },
        { from: 'amp', to: 'dut', text: 'full power' },
        { from: 'dut', to: 'sens', text: 'response' },
        { from: 'sens', to: 'ad' },
        { from: 'ad', to: 'sim', fromSide: 'n', toSide: 's', text: 'measured signals and trip commands' },
      ]}
    >
      {/* the controller-HIL shortcut: dashed, above the row so it crosses nothing (BlockDiagram has no dashed edges) */}
      <path className="fig-wire fig-signal" d={`M${x0} ${north}V${lane}H${x3}V${north - 6}`} strokeDasharray="6 4" fill="none" />
      <polygon className="fig-signal-head" points={`${x3},${north} ${x3 - 5.5},${north - 8} ${x3 + 5.5},${north - 8}`} />
      <T x={(x0 + x3) / 2} y={lane - 12} cls="fig-small">
        controller HIL: signals only, no amplifier
      </T>
    </BlockDiagram>
  )
}

// ---------- fig-real-time-step ----------

export function RealTimeStep() {
  const x0 = 70
  const slot = 140
  const axis = 175
  const barTop = 125
  const barH = 34
  const names = ['step k', 'k + 1', 'k + 2', 'k + 3']
  const edge = (k: number) => x0 + slot * k
  return (
    <Svg w={720} h={290} label="A timeline cut into four equal steps. In each of the first three, a bar shows the computing time, well within the step, followed by input and output. In the fourth, a red bar runs past the end of the step and is labelled as an overrun.">
      <Arrow x1={x0 - 14} y1={axis} x2={edge(4) + 40} y2={axis} />
      {/* the deadline: a dashed tick at the end of each slot */}
      {[1, 2, 3, 4].map((k) => (
        <line key={k} x1={edge(k)} x2={edge(k)} y1={barTop - 26} y2={axis + 10} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="4 3" />
      ))}
      <line x1={x0} x2={x0} y1={barTop - 26} y2={axis + 10} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="4 3" />
      {names.map((n, k) => (
        <T key={n} x={edge(k) + slot / 2} y={axis + 20}>
          {n}
        </T>
      ))}
      <T x={edge(1)} y={axis + 40} cls="fig-small">
        deadline
      </T>
      {/* first three steps: compute for 75 % of the step, then I/O */}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={edge(k)} y={barTop} width={slot * 0.75} height={barH} fill="var(--fig-ink)" fillOpacity={0.15} stroke="var(--fig-ink)" strokeWidth={1.5} />
          <rect x={edge(k) + slot * 0.75} y={barTop} width={slot * 0.2} height={barH} fill="var(--fig-field)" fillOpacity={0.3} stroke="var(--fig-field)" strokeWidth={1.5} />
          <T x={edge(k) + slot * 0.375} y={barTop + barH / 2}>
            compute
          </T>
        </g>
      ))}
      <T x={edge(0) + slot * 0.85} y={barTop - 10} cls="fig-small">
        I/O
      </T>
      {/* fourth step: the computation runs past the end of the slot */}
      <rect x={edge(3)} y={barTop} width={slot * 1.12} height={barH} fill="var(--fig-current)" fillOpacity={0.3} stroke="var(--fig-current)" strokeWidth={1.5} />
      <T x={edge(3) + slot * 0.56} y={barTop + barH / 2}>
        compute
      </T>
      <T x={edge(3) + slot * 0.6} y={barTop - 36} anchor="middle">
        overrun: deadline missed
      </T>
      {/* dimensions: the step above, the compute time below */}
      <g className="fig-dim">
        <line x1={x0} x2={edge(1)} y1={barTop - 54} y2={barTop - 54} />
        <line x1={x0} x2={x0} y1={barTop - 60} y2={barTop - 48} />
        <line x1={edge(1)} x2={edge(1)} y1={barTop - 60} y2={barTop - 48} />
      </g>
      <L x={(x0 + edge(1)) / 2} y={barTop - 72} sym="duration" />
      <g className="fig-dim">
        <line x1={x0} x2={x0 + slot * 0.75} y1={axis + 62} y2={axis + 62} />
        <line x1={x0} x2={x0} y1={axis + 56} y2={axis + 68} />
        <line x1={x0 + slot * 0.75} x2={x0 + slot * 0.75} y1={axis + 56} y2={axis + 68} />
      </g>
      <T x={x0 + slot * 0.375} y={axis + 78} cls="fig-small">
        compute time
      </T>
      <T x={edge(2)} y={axis + 100} cls="fig-small">
        simulated time = wall-clock time, step by step
      </T>
    </Svg>
  )
}
