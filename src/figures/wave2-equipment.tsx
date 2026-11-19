// Part III, equipment and methods pages (synchronous condensers, impedance-based stability, inertia
// allocation, short-circuit calculation, earthing systems, insulation coordination).
// Plots are built with chart.tsx; the numbers come from the equation registry (solveEquation) except
// where a comment says otherwise. The short-circuit circuit and the three earthing systems are hand
// drawn with the kit, because no layout component draws them.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Chart } from './chart'
import { AcSource, Arrow, Capacitor, Dim, Inductor, L, MidArrow, Resistor, Svg, Switch, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!
const RED = 'var(--fig-current)'
const GREEN = 'var(--fig-motion)'

// ---------- 1. V-curve of a synchronous condenser ----------

/** Reactive power and stator current of a condenser against its excitation. */
export function CondenserVCurve() {
  const s3 = Math.sqrt(3)
  // Per unit on the rated power and the grid's line voltage: the phase voltage is 1/√3, S_n = 1 and X_d = 1.8,
  // which makes the factor 3 U (E_q − U) / X_d equal to (E_q/U − 1) / X_d.
  const Q = (x: number) => solveEquation(eq('condenser-reactive-power'), 'reactivePower', { voltageRms: 1 / s3, internalEmf: x / s3, synchronousReactance: 1.8 })
  // stator current |E_q − U| / X_d: with no active power it equals |Q| in these per-unit values
  const I = (x: number) => Math.abs(Q(x))
  return (
    <Chart
      label="Reactive power and stator current of a synchronous condenser against the ratio of its internal EMF to the grid voltage. A straight blue line of reactive power crosses zero at a ratio of 1; a red dashed V of stator current has its minimum there. The left side is shaded as under-excited, the right side as over-excited."
      x={{ min: 0.2, max: 2.8, ticks: [0.2, 0.6, 1, 1.4, 1.8, 2.2, 2.6], sym: 'internalEmf', unit: '/ U' }}
      y={{ min: -0.6, max: 1.1, ticks: [-0.5, 0, 0.5, 1], sym: 'reactivePower', unit: 'per unit of rated apparent power' }}
      series={[
        { fn: Q, samples: 260, tone: 'field', sym: 'reactivePower', legend: 'delivered' },
        { fn: I, samples: 260, tone: 'current', dash: 'dash', legend: 'stator current (V-curve)' },
      ]}
      bands={[
        { x: [0.2, 1], y: [-0.6, 1.1], tone: 'muted', label: 'under-excited', opacity: 0.12 },
        { x: [1, 2.8], y: [-0.6, 1.1], tone: 'field', label: 'over-excited', opacity: 0.1 },
      ]}
      marks={[
        { x: 1, y: Q(1), tone: 'ink', label: 'floating: only the losses', side: 'right' },
        { x: 2.8, y: Q(2.8), tone: 'current', label: 'rated current, over-excited', side: 'left' },
        { x: 0.46, y: Q(0.46), tone: 'field', label: 'absorbs reactive power', side: 'right' },
      ]}
      legend="br"
      note="X_d = 1.8 per unit (assumed, typical); x: ratio to the grid voltage U"
    />
  )
}

// ---------- 2. Middlebrook: source impedance against a constant-power load ----------

/** Output impedance of a cable-and-capacitor source against the input impedance of a constant-power load. */
export function MiddlebrookImpedances() {
  const Lc = 200e-6
  const Cf = 1e-3
  // |Z_s| = |R + jωL| / |1 − ω²LC + jωRC|: the cable (R, L) feeding the capacitor C, plain circuit algebra
  const zs = (R: number) => (f: number) => {
    const w = 2 * Math.PI * f
    return Math.hypot(R, w * Lc) / Math.hypot(1 - w * w * Lc * Cf, w * R * Cf)
  }
  // magnitude of the load's incremental resistance −U²/P (U = 600 V, P = 100 kW)
  const zl = Math.abs(solveEquation(eq('constant-power-incremental-resistance'), 'resistance_inc', { voltageRms: 600, activePower: 100e3 }))
  // peaks and the span where the lightly damped curve exceeds the load, found by scanning the curve
  const scan = Array.from({ length: 4001 }, (_, k) => 10 * Math.pow(1000, k / 4000))
  const peak = (R: number) => scan.reduce((b, f) => (zs(R)(f) > zs(R)(b) ? f : b), 10)
  const f1 = peak(0.05)
  const f2 = peak(0.15)
  const above = scan.filter((f) => zs(0.05)(f) > zl)
  return (
    <Chart
      label="Impedance magnitude in ohm against frequency from 10 hertz to 10 kilohertz, both axes logarithmic. A horizontal dashed line at 3.6 ohm is the load. A red curve, the source impedance with a lightly damped input filter, peaks at 4.0 ohm at 356 hertz, above the line. A blue curve, with more resistance, peaks at 1.4 ohm, below it."
      x={{ min: 10, max: 10000, log: true, sym: 'frequency', unit: 'Hz' }}
      y={{ min: 0.01, max: 30, log: true, ticks: [0.01, 0.1, 1, 10], sym: 'impedance', unit: 'magnitude, Ω' }}
      series={[
        { fn: zs(0.05), samples: 400, tone: 'current', sym: 'impedance', symSub: '\\mathrm{s}', legend: ', R = 0.05 Ω' },
        { fn: zs(0.15), samples: 400, tone: 'field', sym: 'impedance', symSub: '\\mathrm{s}', legend: ', R = 0.15 Ω' },
        { fn: () => zl, tone: 'ink', dash: 'dash', width: 1.8, sym: 'impedance', symSub: '\\mathrm{l}', legend: `= U² / P = ${zl.toFixed(1)} Ω` },
      ]}
      bands={[{ x: [above[0], above[above.length - 1]], y: [0.01, 30], tone: 'current', label: 'loop gain above 1', opacity: 0.12 }]}
      marks={[
        { x: f1, y: zs(0.05)(f1), tone: 'current', label: 'above the load: unstable', side: 'above' },
        { x: f2, y: zs(0.15)(f2), tone: 'field', label: 'below the load: stable', side: 'right' },
      ]}
      note="cable 200 µH, filter capacitor 1 mF, constant-power load 100 kW at 600 V"
    />
  )
}

// ---------- 3. Frequency step with inertia and damping ----------

/** Frequency deviation of an area after a 1 % power loss, for three pairs of inertia and damping. */
export function DampedSwingStep() {
  const df = (H: number, D: number) => (t: number) => solveEquation(eq('damped-swing-step'), 'frequencyDeviation', { frequency: 50, powerImbalance: -0.01, apparentPower: 1, loadDamping: D, time: t, inertiaConstant: H })
  const final = (D: number) => df(2, D)(1e4)
  return (
    <Chart
      label="Three curves of frequency deviation in hertz against time from 0 to 20 seconds, all falling from zero. With inertia 5 seconds and damping 1 the fall is gentle and ends at minus 0.5 hertz; with inertia 2 and damping 1 it falls faster and ends at the same level; with inertia 2 and damping 3 it falls as fast at first but flattens at minus 0.17 hertz."
      x={{ min: 0, max: 20, ticks: [0, 5, 10, 15, 20], sym: 'time', unit: 's' }}
      y={{ min: -0.55, max: 0.06, ticks: [-0.5, -0.4, -0.3, -0.2, -0.1, 0], sym: 'frequencyDeviation', unit: 'Hz' }}
      series={[
        { fn: df(5, 1), tone: 'field', legend: 'H = 5 s, D = 1' },
        { fn: df(2, 1), tone: 'force', legend: 'H = 2 s, D = 1' },
        { fn: df(2, 3), tone: 'motion', legend: 'H = 2 s, D = 3' },
      ]}
      hrules={[
        { at: final(1), label: 'final value f ΔP / (S D), D = 1' },
        { at: final(3), label: 'final value, D = 3' },
      ]}
      note="1 % loss, 50 Hz, no governor; the initial slope f ΔP / (2 H S) depends on H only"
    />
  )
}

// ---------- 4. Peak factor against R/X ----------

/** The IEC 60909 peak factor and the half-cycle estimate behind it. */
export function PeakFactor() {
  const kp = (r: number) => solveEquation(eq('short-circuit-peak-factor'), 'peakFactor', { resistance: r, reactance: 1 })
  // 1 + e^(−π R/X): the DC component after half a period, from the exact R–L solution
  const half = (r: number) => 1 + Math.exp(-Math.PI * r)
  return (
    <Chart
      label="Peak factor against the ratio of resistance to reactance from 0 to 1. It starts at 2.0 and falls steeply to 1.4 at 0.3 and then slowly to 1.07 at 1.0. A dashed grey curve, the simple half-cycle estimate, lies just below it."
      x={{ min: 0, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], sym: 'resistance', unit: '/ X' }}
      y={{ min: 1, max: 2.35, ticks: [1, 1.2, 1.4, 1.6, 1.8, 2], sym: 'peakFactor' }}
      series={[
        { fn: kp, tone: 'field', legend: 'IEC 60909: 1.02 + 0.98 e^(−3 R/X)' },
        { fn: half, tone: 'muted', dash: 'dash', width: 1.8, legend: 'half-cycle estimate: 1 + e^(−π R/X)' },
      ]}
      hrules={[{ at: 2, label: 'purely inductive: fully offset' }]}
      marks={[
        { x: 0.05, y: kp(0.05), tone: 'field', label: 'HV line side: R/X = 0.05', side: 'right' },
        { x: 0.1, y: kp(0.1), tone: 'field', label: 'R/X = 0.1, the 20 kV bus of the problem', side: 'right' },
        { x: 0.3, y: kp(0.3), tone: 'field', label: 'R/X = 0.3', side: 'right' },
        { x: 1, y: kp(1), tone: 'field', label: 'R/X = 1: resistive', side: 'above' },
      ]}
    />
  )
}

// ---------- 5. Asymmetrical short-circuit current ----------

/** Short-circuit current at an inductive fault, with its decaying DC component. */
export function AsymmetricFaultCurrent() {
  const rx = 0.1
  const f = 50
  // time constant of the R–L circuit, X / (ω R), in ms (rl-time-constant with L/R = X / (ω R))
  const tau = (1 / rx / (2 * Math.PI * f)) * 1000
  // worst case (fault at the voltage zero): symmetrical part −cos ωt plus the DC part, in units of I''k (plain R–L solution)
  const dc = (t: number) => Math.SQRT2 * Math.exp(-t / tau)
  const i = (t: number) => dc(t) - Math.SQRT2 * Math.cos(2 * Math.PI * f * (t / 1000))
  const kp = solveEquation(eq('short-circuit-peak-factor'), 'peakFactor', { resistance: rx, reactance: 1 })
  const ipIec = solveEquation(eq('peak-short-circuit-current'), 'peakShortCircuitCurrent', { peakFactor: kp, initialShortCircuitCurrent: 1 })
  const ipExact = i(10)
  return (
    <Chart
      label="A red sine-like curve against time from 0 to 100 milliseconds, starting at zero and swinging between a decaying positive envelope and a negative one; its first peak, at 10 milliseconds, reaches about 2.45 times the initial symmetrical current, and later peaks fall towards 1.41. A grey dashed curve shows the decaying DC component, starting at 1.41."
      x={{ min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], sym: 'time', unit: 'ms' }}
      y={{ min: -2, max: 3, ticks: [-2, -1, 0, 1, 2, 3], sym: 'current', unit: 'as a multiple of the initial symmetrical RMS current' }}
      series={[
        { fn: i, samples: 500, tone: 'current', legend: 'short-circuit current i(t)' },
        { fn: dc, tone: 'muted', dash: 'dash', width: 1.8, legend: 'DC component' },
      ]}
      hrules={[{ at: Math.SQRT2 }, { at: -Math.SQRT2, label: 'peak of the symmetrical current' }]}
      marks={[{ x: 10, y: ipExact, tone: 'current', label: `first peak ≈ ${ipExact.toFixed(2)} (IEC: ${ipIec.toFixed(2)})`, side: 'right' }]}
      note={`R/X = ${rx}, 50 Hz: the DC component decays with L/R = ${tau.toFixed(0)} ms`}
    />
  )
}

// ---------- 6. IEC 60909 equivalent circuit ----------

/** The network reduced to one voltage source behind the short-circuit impedance. */
export function IkEquivalent() {
  const top = 120
  const rail = 230
  return (
    <Svg w={640} h={300} label="A circuit drawn left to right. An AC source labelled c times the line voltage over root three, then a resistor and an inductor in series labelled Z_k, then a node with a closing switch to the return rail, labelled fault. A red arrow along the top wire is the initial short-circuit current. A dashed box encloses the source and the series impedance and says that it stands for the whole network.">
      {/* the whole network as one source and one impedance */}
      <rect x={26} y={44} width={404} height={226} rx={14} fill="none" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="7 5" data-qa="ignore" />
      <T x={40} y={62} anchor="start" cls="fig-small">
        the whole network, reduced to one source and one impedance
      </T>
      {/* source, series pair, fault node, closing switch to the return rail */}
      <AcSource x1={150} y1={rail} x2={150} y2={top} />
      <Wire d={`M150 ${top} H200 M290 ${top} H302 M410 ${top} H480 M150 ${rail} H480`} />
      <Resistor x1={200} y1={top} x2={290} y2={top} />
      <Inductor x1={302} y1={top} x2={410} y2={top} />
      <circle className="fig-node" cx={480} cy={top} r={4.5} />
      <Switch x1={480} y1={top} x2={480} y2={rail} />
      {/* the switch is closing: a small curved arrow beside its blade */}
      <path d="M503 158 a22 22 0 0 1 0 30" fill="none" stroke={RED} strokeWidth={2} data-qa="ignore" />
      <MidArrow x={503} y={190} angle={Math.PI / 2 + 0.3} cls="fig-current" size={6} />
      <T x={520} y={174} anchor="start">
        fault
      </T>
      {/* the voltage of the source: c_v U_L / √3 */}
      <L x={86} y={142} sym="voltageFactor" anchor="start" />
      <L x={102} y={142} sym="lineVoltage" anchor="start" />
      <line x1={82} x2={130} y1={160} y2={160} stroke="var(--fig-ink)" strokeWidth={1.5} data-qa="ignore" />
      <T x={106} y={174} cls="fig-small">
        √3
      </T>
      {/* the short-circuit impedance Z_k = R + jX */}
      <path d={`M200 ${top + 22} v6 H410 v-6`} fill="none" stroke="var(--fig-ink)" strokeWidth={1.5} data-qa="ignore" />
      <L x={280} y={top + 46} sym="impedance" sub="\mathrm{k}" anchor="end" />
      <T x={284} y={top + 46} anchor="start">
        = R + jX
      </T>
      {/* the initial short-circuit current along the top wire */}
      <Arrow x1={310} y1={top - 30} x2={440} y2={top - 30} cls="fig-current" head={10} />
      <L x={452} y={top - 30} sym="initialShortCircuitCurrent" anchor="start" />
      <T x={150} y={248} cls="fig-small">
        all other sources short-circuited
      </T>
      <T x={345} y={rail + 20} cls="fig-small">
        return (earth)
      </T>
    </Svg>
  )
}

// ---------- 7-9. Earthing systems: shared pieces ----------
// Common layout of the three drawings, so that they can be compared at a glance: the secondary of the
// source transformer in star (bus at x = 110), the conductors L1, L2, L3 (and N) running right to the
// appliance, whose metal enclosure is the thick rectangle; the fault is a red zig-zag from L1 up to the
// enclosure; the fault path is the red dashed line.

const XB = 110 // star bus
const XE = 540 // end of the conductors, inside the appliance
const ENC = { x: 440, w: 180 } // enclosure
const LY = [62, 92, 122] as const // L1, L2, L3
const NY = 152

/** Earth symbol: three bars under the point (x, y). */
function Earth({ x, y }: { x: number; y: number }) {
  return <Wire d={`M${x - 12} ${y}H${x + 12}M${x - 8} ${y + 5}H${x + 8}M${x - 4} ${y + 10}H${x + 4}`} />
}

/** Fault between L1 and the enclosure: red zig-zag with an arrowhead, current going up. */
function Zig({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const n = 6
  const pts = [`${x},${y1}`]
  for (let k = 1; k <= n; k++) pts.push(`${x + (k % 2 ? 6 : -6)},${y1 + ((y2 + 7 - y1) * k) / (n + 1)}`)
  pts.push(`${x},${y2 + 7}`)
  return (
    <g>
      <polyline points={pts.join(' ')} fill="none" stroke={RED} strokeWidth={2.4} strokeLinejoin="round" />
      <MidArrow x={x} y={y2 + 7} angle={-Math.PI / 2} cls="fig-current" size={7} />
    </g>
  )
}

/** Red dashed path of the fault current. */
function Loop({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={RED} strokeWidth={2.6} strokeDasharray="7 5" strokeLinejoin="round" data-qa="ignore" />
}

/** Secondary in star, with its phase conductors, labels and the star point; neutral drawn when withN. */
function Source({ oy = 0, withN = true, labelsN = true }: { oy?: number; withN?: boolean; labelsN?: boolean }) {
  const y = (v: number) => v + oy
  return (
    <g>
      <T x={XB + 10} y={y(34)} cls="fig-small">
        transformer secondary, star
      </T>
      <Wire d={`M${XB} ${y(LY[0])} V${y(NY)}`} />
      {LY.map((ly, k) => (
        <g key={k}>
          <Inductor x1={XB} y1={y(ly)} x2={180} y2={y(ly)} />
          <Wire d={`M180 ${y(ly)} H${XE}`} />
          <circle className="fig-node" cx={XE} cy={y(ly)} r={3} />
          <T x={208} y={y(ly) + 12} cls="fig-small">
            {`L${k + 1}`}
          </T>
        </g>
      ))}
      {withN && (
        <g>
          <circle className="fig-node" cx={XE} cy={y(NY)} r={3} />
          {labelsN && (
            <T x={208} y={y(NY) + 12} cls="fig-small">
              N
            </T>
          )}
        </g>
      )}
      <circle className="fig-node" cx={XB} cy={y(NY)} r={4.5} />
    </g>
  )
}

/** The appliance: metal enclosure (thick outline) around the conductors' ends. */
function Appliance({ oy = 0, bottom = 172, label = true }: { oy?: number; bottom?: number; label?: boolean }) {
  return (
    <g>
      <rect x={ENC.x} y={oy + 22} width={ENC.w} height={bottom - 22} fill="none" stroke="var(--fig-ink)" strokeWidth={4} rx={3} />
      {label && (
        <T x={ENC.x + ENC.w / 2} y={oy + 11} cls="fig-small">
          exposed conductive part
        </T>
      )}
      <T x={575} y={oy + 107} cls="fig-small">
        appliance
      </T>
    </g>
  )
}

// ---------- 7. TN ----------

function TnRow({ oy, kind }: { oy: number; kind: 'S' | 'CS' }) {
  const y = (v: number) => v + oy
  const PE = 192
  const ox = 300 // origin of the installation in TN-C-S
  // Fault path, in the direction of the current: source -> L1 -> fault -> enclosure -> PE or PEN -> star point.
  const back = kind === 'S' ? `H567 V${y(184)} H70 V${y(NY)} H${XB}` : `H567 V${y(184)} H${ox + 8} V${y(NY)} H${XB}`
  return (
    <g>
      <T x={8} y={y(12)} anchor="start" cls="fig-text">
        {kind === 'S' ? '(a) TN-S' : '(b) TN-C-S'}
      </T>
      <Source oy={oy} labelsN={kind === 'S'} />
      <Appliance oy={oy} />
      {/* neutral, then the earth connection of the star point */}
      <Wire d={`M${XB} ${y(NY)} H${XE}`} />
      <Wire d={`M60 ${y(NY)} H${XB} M60 ${y(NY)} V${y(PE)}`} />
      <Earth x={60} y={y(PE)} />
      <T x={74} y={y(PE) + 22} anchor="start" cls="fig-small">
        source earthed
      </T>
      {kind === 'S' ? (
        <g>
          <circle className="fig-node" cx={60} cy={y(PE)} r={3} />
          <path d={`M60 ${y(PE)} H575 V${y(172)}`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="8 4" />
          <T x={300} y={y(PE) + 12} cls="fig-small">
            PE
          </T>
        </g>
      ) : (
        <g>
          <Wire d={`M${ox} ${y(NY)} V${y(PE)} H575 V${y(172)}`} cls="" />
          <circle className="fig-node" cx={ox} cy={y(NY)} r={4.5} />
          <T x={150} y={y(NY) + 12} cls="fig-small">
            PEN
          </T>
          <T x={ox + 10} y={y(NY) - 12} anchor="start" cls="fig-small">
            installation origin
          </T>
          <T x={400} y={y(NY) + 12} cls="fig-small">
            N
          </T>
          <T x={430} y={y(PE) + 12} cls="fig-small">
            PE
          </T>
          <T x={330} y={y(PE) + 34} cls="fig-small">
            TN-C: PEN all the way to the load
          </T>
        </g>
      )}
      {/* the fault */}
      <Zig x={XE} y1={y(LY[0])} y2={y(30)} />
      <T x={XE - 12} y={y(44)} anchor="end" cls="fig-small">
        fault
      </T>
      <Loop d={`M${XB} ${y(LY[0])} H${XE} M${XE} ${y(30)} H611 V${y(164)} ${back} V${y(LY[0])}`} />
      <MidArrow x={340} y={y(LY[0])} angle={0} cls="fig-current" size={7} />
      <MidArrow x={320} y={y(184)} angle={Math.PI} cls="fig-current" size={7} />
      {kind === 'S' && (
        <g>
          <L x={300} y={y(PE) + 28} sym="currentRms" sub="\mathrm{f}" anchor="end" />
          <T x={304} y={y(PE) + 28} anchor="start" cls="fig-small">
            large: a short circuit
          </T>
          <T x={300} y={y(PE) + 54} anchor="end" cls="fig-small">
            loop impedance
          </T>
          <L x={304} y={y(PE) + 54} sym="impedance" sub="\mathrm{s}" anchor="start" />
        </g>
      )}
    </g>
  )
}

/** TN-S and TN-C-S: the exposed part is connected to the source's star point by a conductor. */
export function EarthingTn() {
  return (
    <Svg w={640} h={520} label="Two drawings of a transformer with its secondary in star, the star point earthed, three phase conductors and a neutral going to an appliance with a metal enclosure. In the first, TN-S, a separate protective conductor links the enclosure to the star point; in the second, TN-C-S, one combined PEN conductor runs from the star point and splits into neutral and protective conductors at the installation's origin. A red dashed loop shows the fault current from a phase conductor through the enclosure and back along the protective conductor.">
      <TnRow oy={0} kind="S" />
      <line x1={20} x2={620} y1={262} y2={262} stroke="var(--line)" strokeWidth={1} data-qa="ignore" />
      <TnRow oy={266} kind="CS" />
    </Svg>
  )
}

// ---------- 8. TT ----------

/** TT: the exposed part has its own electrode; the fault current returns through the ground. */
export function EarthingTt() {
  const GY = 236
  return (
    <Svg w={640} h={330} label="A transformer with its secondary in star, the star point earthed through an electrode of resistance R_B, three phase conductors and a neutral going to an appliance whose metal enclosure is earthed through a separate electrode of resistance R_A, with no conductor back to the source. A residual-current device surrounds the conductors before the appliance. A red dashed loop shows the fault current returning through the ground between the two electrodes, and a dimension across R_A marks the touch voltage.">
      {/* the ground between the two electrodes */}
      <rect x={20} y={GY} width={600} height={36} rx={6} fill="var(--fig-copper)" opacity={0.22} data-qa="ignore" />
      <T x={330} y={GY + 11} cls="fig-small">
        the ground
      </T>
      <Source />
      <Wire d={`M${XB} ${NY} H${XE}`} />
      <Appliance />
      {/* electrode of the source, R_B */}
      <Wire d={`M60 ${NY} H${XB}`} />
      <Resistor x1={60} y1={NY} x2={60} y2={GY} />
      <Earth x={60} y={GY} />
      <L x={46} y={196} sym="resistance" sub="\mathrm{B}" anchor="end" />
      {/* electrode of the appliance, R_A, with the touch voltage across it */}
      <Resistor x1={575} y1={172} x2={575} y2={GY} />
      <Earth x={575} y={GY} />
      <L x={586} y={204} sym="resistance" sub="\mathrm{A}" anchor="start" />
      <Dim x1={575} y1={190} x2={575} y2={218} sym="voltageRms" sub="\mathrm{t}" offset={30} />
      <T x={492} y={204} anchor="end" cls="fig-small">
        touch voltage
      </T>
      {/* RCD: a toroid round the four conductors, with its relay */}
      <ellipse cx={370} cy={107} rx={12} ry={62} fill="none" stroke="var(--fig-ink)" strokeWidth={2.4} />
      <Wire d="M370 169 V188" />
      <rect x={346} y={188} width={48} height={24} rx={3} className="fig-element" />
      <T x={370} y={200} cls="fig-small">
        RCD
      </T>
      {/* the fault */}
      <Zig x={XE} y1={LY[0]} y2={30} />
      <T x={XE - 12} y={44} anchor="end" cls="fig-small">
        fault
      </T>
      <Loop d={`M${XB} ${LY[0]} H${XE} M${XE} 30 H613 V270 H84 V${NY} H${XB} V${LY[0]}`} />
      <MidArrow x={300} y={LY[0]} angle={0} cls="fig-current" size={7} />
      <MidArrow x={330} y={270} angle={Math.PI} cls="fig-current" size={7} />
      {/* the current, in words and symbols */}
      <L x={160} y={300} sym="currentRms" sub="\mathrm{f}" anchor="start" />
      <T x={176} y={300} anchor="start" cls="fig-small">
        small (about
      </T>
      <L x={248} y={300} sym="voltageRms" sub="0" anchor="start" />
      <T x={272} y={300} anchor="start" cls="fig-small">
        / (
      </T>
      <L x={288} y={300} sym="resistance" sub="\mathrm{A}" anchor="start" />
      <T x={312} y={300} anchor="start" cls="fig-small">
        +
      </T>
      <L x={324} y={300} sym="resistance" sub="\mathrm{B}" anchor="start" />
      <T x={348} y={300} anchor="start" cls="fig-small">
        ))
      </T>
    </Svg>
  )
}

// ---------- 9. IT ----------

/** IT: source isolated from earth; a first fault closes through the cable capacitances. */
export function EarthingIt() {
  const RAIL = 250
  const capX = [300, 340, 380] as const
  return (
    <Svg w={640} h={340} label="A transformer with its secondary in star and the star point isolated from earth (or earthed through a high impedance), three phase conductors, no neutral. An insulation monitoring device is connected between the lines and earth. Small capacitors from each line to earth represent the cable capacitances. An appliance's metal enclosure is earthed through an electrode. A first insulation fault from one phase to the enclosure produces only a small current, in red dashed, closing through the capacitances of the other two phases, so supply continues and the monitoring device raises an alarm.">
      <Source withN={false} />
      <Appliance />
      {/* earth rail */}
      <Wire d={`M60 ${RAIL} H590`} />
      <Earth x={60} y={RAIL} />
      <T x={110} y={RAIL + 22} cls="fig-small">
        earth
      </T>
      {/* star point left open: a break in the line to earth, an alternative high impedance in the dashed box */}
      <Wire d={`M${XB} ${NY} V176 M${XB} 198 V${RAIL}`} />
      <circle cx={XB} cy={176} r={3} fill="var(--surface)" stroke="var(--fig-ink)" strokeWidth={1.5} />
      <circle cx={XB} cy={198} r={3} fill="var(--surface)" stroke="var(--fig-ink)" strokeWidth={1.5} />
      <rect x={126} y={172} width={132} height={30} rx={6} fill="none" stroke="var(--muted)" strokeWidth={1.4} strokeDasharray="5 4" data-qa="ignore" />
      <T x={192} y={187} cls="fig-small">
        or a high impedance
      </T>
      {/* cable capacitances to earth, in light grey */}
      {LY.map((ly, k) => (
        <g key={k} opacity={0.6}>
          <Wire d={`M${capX[k]} ${ly} V208`} />
          <Capacitor x1={capX[k]} y1={208} x2={capX[k]} y2={RAIL} />
          <circle className="fig-node" cx={capX[k]} cy={ly} r={3} />
        </g>
      ))}
      <L x={150} y={232} sym="capacitance" sub="\mathrm{e}" anchor="start" />
      <T x={172} y={232} anchor="start" cls="fig-small">
        , cable to earth
      </T>
      {/* insulation monitoring device and its alarm */}
      <Wire d={`M410 ${RAIL} V214`} />
      <path d={`M410 ${LY[0]} V184`} fill="none" stroke="var(--fig-ink)" strokeWidth={1.8} strokeDasharray="5 4" data-qa="ignore" />
      {LY.map((ly, k) => (
        <circle key={k} className="fig-node" cx={410} cy={ly} r={3} />
      ))}
      <circle className="fig-element" cx={410} cy={199} r={15} />
      <T x={410} y={199} cls="fig-small">
        IMD
      </T>
      <Wire d="M425 199 H438" />
      <circle className="fig-element" cx={447} cy={199} r={9} />
      <path d="M441 193 L453 205 M453 193 L441 205" stroke="var(--fig-ink)" strokeWidth={1.4} data-qa="ignore" />
      <T x={462} y={192} anchor="start" cls="fig-small">
        alarm on
      </T>
      <T x={462} y={207} anchor="start" cls="fig-small">
        first fault
      </T>
      {/* electrode of the appliance */}
      <Resistor x1={575} y1={172} x2={575} y2={RAIL} />
      <L x={587} y={212} sym="resistance" sub="\mathrm{A}" anchor="start" />
      {/* the fault, and its path through the capacitances of L2 and L3 */}
      <Zig x={XE} y1={LY[0]} y2={30} />
      <T x={XE - 12} y={44} anchor="end" cls="fig-small">
        fault
      </T>
      <Loop d={`M${XB} ${LY[0]} H${XE} M${XE} 30 H611 V${RAIL} H${capX[2]} V${LY[2]} H${XB} M${capX[1]} ${RAIL} V${LY[1]} H${XB} V${LY[0]}`} />
      <MidArrow x={345} y={LY[0]} angle={0} cls="fig-current" size={7} />
      <MidArrow x={470} y={RAIL} angle={Math.PI} cls="fig-current" size={7} />
      <L x={150} y={288} sym="currentRms" sub="\mathrm{d}" anchor="start" />
      <T x={166} y={288} anchor="start" cls="fig-small">
        : a few milliamps, through the capacitances of the other two phases
      </T>
      <T x={320} y={312} cls="fig-small">
        first fault: no trip, alarm. second fault on another phase: short circuit through the earthing wires, trip.
      </T>
    </Svg>
  )
}

// ---------- 10. Lightning impulse ----------

/** The standard 1.2/50 µs lightning impulse as a double exponential, on a logarithmic time axis. */
export function LightningImpulse() {
  const tf = 0.405
  const tt = 68.2
  const u = (t: number, u0 = 1) => solveEquation(eq('lightning-impulse-waveform'), 'voltage', { voltage_0: u0, time: t, timeConstant_tail: tt, timeConstant_front: tf })
  // the peak of the double exponential: dU/dt = 0 gives t_p = ln(τ_tail/τ_front) τ_tail τ_front / (τ_tail − τ_front)
  const tp = (Math.log(tt / tf) * tt * tf) / (tt - tf)
  const u0 = 1 / u(tp) // normalises the peak to 1
  const un = (t: number) => u(t, u0)
  // times at which the curve crosses a level, by bisection (front: rising branch, tail: falling branch)
  const cross = (lvl: number, lo: number, hi: number) => {
    const rising = un(lo) < un(hi)
    for (let k = 0; k < 60; k++) {
      const mid = (lo + hi) / 2
      if (un(mid) < lvl === rising) lo = mid
      else hi = mid
    }
    return (lo + hi) / 2
  }
  const t30 = cross(0.3, 0.01, tp)
  const t90 = cross(0.9, 0.01, tp)
  const t50 = cross(0.5, tp, 500)
  const front = 1.67 * (t90 - t30)
  return (
    <Chart
      label="Curve of voltage as a fraction of its peak against time on a logarithmic axis from 0.1 to 100 microseconds. It rises from zero to its peak of 1 at about 2 microseconds, passes 30 and 90 percent of the peak at 0.14 and 0.86 microseconds, and then decays slowly, reaching half its peak at about 50 microseconds."
      x={{ min: 0.1, max: 100, log: true, sym: 'time', unit: 'µs' }}
      y={{ min: 0, max: 1.1, ticks: [0, 0.25, 0.5, 0.75, 1], sym: 'voltage', unit: '/ peak value' }}
      series={[{ fn: un, samples: 500, tone: 'field', sym: 'voltage', legend: '(t) / peak value' }]}
      bands={[{ x: [t30, t90], y: [0, 1.1], tone: 'field', label: `T1 = 1.67 × ${(t90 - t30).toFixed(2)} = ${front.toFixed(1)} µs`, opacity: 0.12 }]}
      marks={[
        { x: tp, y: 1, tone: 'field', label: `peak at ${tp.toFixed(1)} µs`, side: 'right' },
        { x: t30, y: 0.3, tone: 'ink', label: '30 %', side: 'left' },
        { x: t90, y: 0.9, tone: 'ink', label: '90 %', side: 'left' },
        { x: t50, y: 0.5, tone: 'ink', label: `half value at about ${Math.round(t50)} µs (T2)`, side: 'above' },
      ]}
      note="tail time constant 68.2 µs, front time constant 0.405 µs"
    />
  )
}

// ---------- 11. Reflection and transmission at a change of impedance ----------

/** Reflection coefficient and transmitted voltage factor against Z2 / Zc. */
export function ReflectionFactors() {
  // Z_c = 1: the ratio r = Z_2 / Z_c is the value of Z_2
  const gamma = (r: number) => solveEquation(eq('surge-reflection-impedance'), 'reflectionCoefficient', { impedance_2: r, characteristicImpedance: 1 })
  const trans = (r: number) => solveEquation(eq('surge-transmitted-voltage'), 'voltage_t', { impedance_2: r, characteristicImpedance: 1, voltage_i: 1 })
  return (
    <Chart
      label="Two curves against the ratio of the second impedance to the line's characteristic impedance, on a logarithmic axis from 0.01 to 100. The red reflection coefficient rises from minus 1 through 0 at a ratio of 1 to nearly plus 1. The blue dashed transmitted factor rises from 0 through 1 at a ratio of 1 to nearly 2. Marks show a cable at a ratio of 0.1, a matched end at 1 and a transformer at 50."
      x={{ min: 0.01, max: 100, log: true, sym: 'impedance', sub: '2', unit: '/ Zc = r' }}
      y={{ min: -1.25, max: 2.25, ticks: [-1, -0.5, 0, 0.5, 1, 1.5, 2], unit: 'factor' }}
      series={[
        { fn: gamma, tone: 'current', sym: 'reflectionCoefficient', legend: '= (r − 1) / (r + 1)' },
        { fn: trans, tone: 'field', dash: 'dash', legend: 'transmitted: ut / ui = 2 r / (r + 1)' },
      ]}
      legend="tl"
      hrules={[
        { at: 1, label: 'open end, reflection +1' },
        { at: -1, label: 'short circuit, reflection −1' },
      ]}
      marks={[
        { x: 0.1, y: gamma(0.1), tone: 'current' },
        { x: 0.1, y: trans(0.1), tone: 'field', label: 'cable (40 Ω on a 400 Ω line)', side: 'left' },
        { x: 1, y: gamma(1), tone: 'current', label: 'matched: nothing reflected', side: 'below' },
        { x: 1, y: trans(1), tone: 'field' },
        { x: 50, y: gamma(50), tone: 'current' },
        { x: 50, y: trans(50), tone: 'field', label: 'transformer, 20 kΩ: almost ×2', side: 'left' },
      ]}
      note="transformer seen as 20 kΩ (assumed)"
    />
  )
}
