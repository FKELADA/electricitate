// Part IV, future technologies: eight drawings (solid-state transformer, wide-bandgap devices, climate and space weather).
// Charts get their physical numbers from the equation registry (solveEquation); what is not a law (the empirical
// ageing rule, the illustrative saturation model) is plain arithmetic and says so in a comment.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { BlockDiagram } from './blocks'
import { Chart } from './chart'
import { Arrow, Dim, FieldDot, L, MidArrow, Svg, T } from './kit'

const eq = (id: string) => content.equation.get(id)!
const si = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v))

/** Power-flow chain of a three-stage solid-state transformer. */
export function SstChain() {
  return (
    <BlockDiagram
      w={780}
      h={285}
      cell={[150, 82]}
      origin={[85, 62]}
      label="Block diagram: a medium-voltage AC grid feeds a rectifier, a medium-voltage DC link and a high-frequency inverter, then a medium-frequency transformer; on the second row, running right to left, a second rectifier, a low-voltage DC bus and an inverter lead to the low-voltage AC output; a branch under the low-voltage DC bus leads to a DC port for loads and storage"
      nodes={[
        { id: 'n1', at: [0, 0], text: 'MV AC grid', sub: 'e.g. 10 kV, 50 Hz' },
        { id: 'n2', at: [1, 0], text: 'Rectifier', sub: 'AC to DC' },
        { id: 'n3', at: [2, 0], text: 'MV DC link' },
        { id: 'n4', at: [3, 0], text: 'HF inverter', sub: 'DC to AC' },
        { id: 'n5', at: [4, 0], text: 'MF transformer', sub: '5 to 20 kHz' },
        { id: 'hf', at: [3.5, -0.5], kind: 'label', text: 'high frequency' },
        { id: 'n6', at: [4, 1], text: 'Rectifier', sub: 'AC to DC' },
        { id: 'n7', at: [3, 1], text: 'LV DC bus' },
        { id: 'n8', at: [2, 1], text: 'Inverter', sub: 'DC to AC' },
        { id: 'n9', at: [1, 1], text: 'LV AC', sub: '400 V, 50 Hz' },
        { id: 'n10', at: [3, 2], text: 'DC port', sub: 'e.g. 800 V DC' },
      ]}
      edges={[
        { from: 'n1', to: 'n2' },
        { from: 'n2', to: 'n3' },
        { from: 'n3', to: 'n4' },
        { from: 'n4', to: 'n5' },
        { from: 'n5', to: 'n6', fromSide: 's', toSide: 'n' },
        { from: 'n6', to: 'n7' },
        { from: 'n7', to: 'n8' },
        { from: 'n8', to: 'n9' },
        { from: 'n7', to: 'n10', fromSide: 's', toSide: 'n', text: 'to DC loads and storage' },
      ]}
    />
  )
}

/** Required core section of a 10 kV, 500-turn winding against frequency. */
export function MftCoreScaling() {
  const U = 10e3
  const N = 500
  // section in cm², from the EMF equation solved for the area
  const A = (B: number) => (f: number) => 1e4 * solveEquation(eq('transformer-emf'), 'area', { voltageRms: U, frequency: f, turns: N, Bpeak: B })
  const steel = A(1.6)
  const hf = A(0.4)
  return (
    <Chart
      label="Core section against frequency on logarithmic axes, for a 10 kilovolt winding of 500 turns: a falling line for silicon steel at 1.6 tesla from 10 to 1000 hertz, passing 563 square centimetres at 50 hertz, and a lower falling line for a high-frequency core material at 0.4 tesla from 1 to 50 kilohertz, passing 11 square centimetres at 10 kilohertz"
      x={{ min: 10, max: 50000, log: true, ticks: [10, 100, 1000, 10000], format: si, sym: 'frequency', unit: 'Hz' }}
      y={{ min: 1, max: 30000, log: true, sym: 'area', unit: 'cm²' }}
      series={[
        { fn: steel, domain: [10, 1000], tone: 'current', legend: 'silicon steel, B = 1.6 T' },
        { fn: hf, domain: [1000, 50000], tone: 'field', legend: 'nanocrystalline or ferrite, B = 0.4 T' },
      ]}
      legend="bl"
      marks={[
        { x: 50, y: steel(50), tone: 'current', label: `50 Hz: ${Math.round(steel(50))} cm²`, side: 'right' },
        { x: 1e4, y: hf(1e4), tone: 'field', label: `10 kHz: ${Math.round(hf(1e4))} cm²`, side: 'above' },
      ]}
      note="10 kV, 500 turns; B is the peak flux density of the material"
    />
  )
}

/** Switching, conduction and total loss of one switch against switching frequency, silicon and silicon carbide. */
export function WbgLosses() {
  const U = 600
  const I = 100
  // switching times chosen to give 10 mJ (Si IGBT) and 2 mJ (SiC MOSFET) per cycle: E = U I t_sw / 2
  const tSi = (2 * 0.010) / (U * I)
  const tSiC = (2 * 0.002) / (U * I)
  const psw = (t: number) => (f: number) => solveEquation(eq('switching-loss'), 'activePower_sw', { voltageRms: U, currentRms: I, time_sw: t, frequency_sw: f })
  // conduction losses at duty 0.5: V_CE,sat I d for the IGBT, R_on I² d for the MOSFET (plain arithmetic)
  const condSi = 1.8 * I * 0.5
  const condSiC = 0.015 * I * I * 0.5
  const limit = 500
  // frequency at which the switching loss alone uses the margin up to the limit (registry equation solved for f)
  const fLim = (t: number, cond: number) => solveEquation(eq('switching-loss'), 'frequency_sw', { activePower_sw: limit - cond, voltageRms: U, currentRms: I, time_sw: t })
  const fSi = fLim(tSi, condSi)
  const fSiC = fLim(tSiC, condSiC)
  return (
    <Chart
      h={320}
      label="Loss per switch in watts against switching frequency from 1 to 300 kilohertz, on logarithmic axes. Two solid curves, a Si IGBT and a SiC MOSFET, start near 100 and 77 watts and rise with frequency; two dashed lines for their switching losses alone rise in proportion to frequency, the silicon one five times higher. A horizontal line at 500 watts is crossed by the silicon curve at 41 kilohertz and by the silicon carbide curve at 212 kilohertz"
      x={{ min: 1000, max: 300000, log: true, ticks: [1000, 3000, 10000, 30000, 100000, 300000], format: si, sym: 'frequency', sub: '\\mathrm{sw}', unit: 'Hz' }}
      y={{ min: 1, max: 2000, log: true, sym: 'power', unit: 'W per switch' }}
      series={[
        { fn: (f) => condSi + psw(tSi)(f), tone: 'current', legend: 'Si IGBT, total' },
        { fn: (f) => condSiC + psw(tSiC)(f), tone: 'field', legend: 'SiC MOSFET, total' },
        { fn: psw(tSi), tone: 'current', dash: 'dash', width: 1.6, legend: 'Si, switching' },
        { fn: psw(tSiC), tone: 'field', dash: 'dash', width: 1.6, legend: 'SiC, switching' },
      ]}
      hrules={[{ at: limit, label: 'assumed cooling limit per switch' }]}
      marks={[
        { x: fSi, y: limit, tone: 'current', label: `Si: ${Math.floor(fSi / 1000)} kHz`, side: 'below' },
        { x: fSiC, y: limit, tone: 'field', label: `SiC: ${Math.floor(fSiC / 1000)} kHz`, side: 'below' },
      ]}
      note="1200 V-class switch on a 600 V bus, 100 A, duty 0.5"
    />
  )
}

/** Ideal specific on-resistance against blocking voltage for Si, SiC and GaN. */
export function WbgOnResistance() {
  // textbook material data (SI): relative permittivity, electron mobility m²/(V s), critical field V/m
  const mats = [
    { name: 'silicon', er: 11.7, mu: 0.135, Ec: 3.0e7, tone: 'ink' as const },
    { name: 'silicon carbide (4H)', er: 9.7, mu: 0.09, Ec: 2.5e8, tone: 'field' as const },
    { name: 'gallium nitride (bulk)', er: 9.5, mu: 0.1, Ec: 3.3e8, tone: 'motion' as const },
  ]
  // result in Ω m², plotted in mΩ cm² (1 Ω m² = 1e7 mΩ cm²)
  const Rsp = (m: (typeof mats)[number]) => (U: number) => 1e7 * solveEquation(eq('specific-on-resistance'), 'resistanceArea', { voltageRms_br: U, relativePermittivity: m.er, eps0: 8.854e-12, mobility: m.mu, electricField_c: m.Ec })
  const fmt = (v: number) => String(Number(v.toPrecision(2)))
  return (
    <Chart
      h={330}
      label="Specific on-resistance against blocking voltage from 100 volts to 10 kilovolts on logarithmic axes. Three parallel rising straight lines, with a slope of two decades per decade of voltage; silicon highest, then silicon carbide, then gallium nitride. At 1200 volts silicon is at about 150 milliohm square centimetres, silicon carbide at 0.48 and gallium nitride at 0.19"
      x={{ min: 100, max: 10000, log: true, ticks: [100, 300, 1000, 3000, 10000], format: si, sym: 'voltageRms', sub: '\\mathrm{br}', unit: 'V' }}
      y={{ min: 1e-3, max: 3e5, log: true, sym: 'resistanceArea', unit: 'mΩ·cm²' }}
      series={mats.map((m) => ({ fn: Rsp(m), tone: m.tone, legend: m.name }))}
      legend="tl"
      vrules={[{ at: 1200, label: '1200 V' }]}
      marks={[
        { x: 1200, y: Rsp(mats[0])(1200), tone: 'ink', label: '150', side: 'right' },
        { x: 1200, y: Rsp(mats[1])(1200), tone: 'field', label: fmt(Rsp(mats[1])(1200)), side: 'right' },
      ]}
      note="ideal drift-layer limit: real devices are several times higher"
    />
  )
}

/** Ampacity of an overhead conductor against ambient temperature, for two conductor temperature limits. */
export function AmpacityAmbient() {
  const I = (Tc: number) => (Ta: number) => solveEquation(eq('conductor-ampacity'), 'currentRms', { thermalConductancePerLength: 1.5, temperature_cond: Tc, temperature_amb: Ta, resistancePerLength: 7e-5 })
  const i80 = I(80)
  const drop = 1 - i80(45) / i80(30)
  return (
    <Chart
      label="Current in amperes against ambient temperature from minus 10 to 50 degrees Celsius. A solid curve for a conductor limited to 80 degrees falls from about 1390 amperes at minus 10 to about 800 at 50, passing 1309 at 0, 1035 at 30 and 866 at 45. A dashed curve for a 100 degree emergency limit lies above it, at 1225 amperes at 30 degrees"
      x={{ min: -10, max: 50, ticks: [-10, 0, 10, 20, 30, 40, 50], sym: 'temperature', sub: '\\mathrm{a}', unit: '°C' }}
      y={{ min: 0, max: 1600, ticks: [0, 500, 1000, 1500], sym: 'currentRms', unit: 'A' }}
      series={[
        { fn: i80, tone: 'current', legend: 'conductor at 80 °C (normal rating)' },
        { fn: I(100), tone: 'current', dash: 'dash', legend: 'conductor at 100 °C (emergency rating)' },
      ]}
      legend="bl"
      bands={[{ x: [30, 45], y: [0, 1600], tone: 'motion', label: `heat wave: −${Math.round(drop * 100)} %` }]}
      marks={[
        { x: 0, y: i80(0), tone: 'current', label: `${Math.round(i80(0))} A at 0 °C`, side: 'above' },
        { x: 30, y: i80(30), tone: 'current', label: `${Math.round(i80(30))} A at 30 °C`, side: 'above' },
        { x: 45, y: i80(45), tone: 'current', label: `${Math.round(i80(45))} A at 45 °C`, side: 'below' },
      ]}
      note="assumed: convective cooling only, no sun, R′ fixed at 0.07 Ω/km, 1.5 W/(m·K)"
    />
  )
}

/** Relative ageing rate of transformer insulation against hot-spot temperature. */
export function TransformerAgeing() {
  // Empirical ageing acceleration factor of IEEE Std C57.91 (Arrhenius form, 110 °C reference, not a registered law):
  // F = exp(15000/383 − 15000/(Θ + 273)), Θ the winding hot-spot temperature in °C.
  const F = (T: number) => Math.exp(15000 / 383 - 15000 / (T + 273))
  return (
    <Chart
      label="Relative ageing rate of transformer insulation, on a logarithmic axis, against hot-spot temperature from 80 to 150 degrees Celsius. A rising curve equal to 1 at 110 degrees, 2.7 at 120 and 7.0 at 130, so about doubling for every 7 degrees"
      x={{ min: 80, max: 150, ticks: [80, 90, 100, 110, 120, 130, 140, 150], sym: 'temperature', sub: '\\mathrm{hs}', unit: '°C' }}
      y={{ min: 0.1, max: 50, log: true, ticks: [0.1, 1, 10], unit: 'relative ageing rate F' }}
      series={[{ fn: F, tone: 'current', width: 2.8 }]}
      hrules={[{ at: 1, label: 'normal ageing' }]}
      marks={[
        { x: 110, y: F(110), tone: 'current', label: '110 °C: reference', side: 'below' },
        { x: 120, y: F(120), tone: 'current', label: `120 °C: ${F(120).toFixed(1)}`, side: 'right' },
        { x: 130, y: F(130), tone: 'current', label: `130 °C: ${F(130).toFixed(1)}`, side: 'left' },
      ]}
      note="empirical rule of IEEE C57.91, relative to 110 °C"
    />
  )
}

/**
 * The loop of a geomagnetically induced current (GIC), side view.
 * Direction of the arrows. A changing magnetic field at the surface induces an electric field E in the ground, here
 * pointing left to right (blue). Along the line, a good conductor above the ground, the induced voltage acts as a
 * source of size E l in series with the loop (equation gic-loop-current), pushing the current along E: through the line
 * from A to B. The current therefore goes UP out of the ground through A's neutral and A's windings, along the line,
 * DOWN B's windings and neutral into the ground, and returns through the broad earth path from B to A (right to left,
 * dashed). In the circuit model the earth is the passive return of the loop; it does not carry the source. Reversing E
 * reverses every red arrow.
 */
export function GicLoop() {
  const G = 300 // ground surface
  const lineY = 170
  const xa = 130
  const xb = 570
  // grounded-wye transformer in a substation box centred on cx: three windings joined at the neutral, which goes down to a rod
  const Substation = ({ cx, name }: { cx: number; name: string }) => {
    const nY = 262
    const busY = 205
    // the three windings: arms from the neutral to the top bus; each is a winding rectangle laid along its arm
    const arms = [-26, 0, 26].map((dx) => {
      const [x2, y2] = [cx + dx, busY + 8]
      const ang = (Math.atan2(y2 - nY, x2 - cx) * 180) / Math.PI
      return { dx, mx: (cx + x2) / 2, my: (nY + y2) / 2, ang, len: Math.hypot(x2 - cx, y2 - nY), x2, y2 }
    })
    return (
      <g>
        <rect x={cx - 60} y={185} width={120} height={G - 185} rx={4} fill="none" stroke="var(--muted)" strokeWidth={1.2} data-qa="ignore" />
        <T x={cx} y={150} anchor="middle">
          {name}
        </T>
        {arms.map((a) => (
          <g key={a.dx}>
            <line className="fig-wire" x1={cx} y1={nY} x2={a.x2} y2={a.y2} />
            <rect className="fig-element" x={a.mx - a.len * 0.3} y={a.my - 5} width={a.len * 0.6} height={10} rx={2} transform={`rotate(${a.ang} ${a.mx} ${a.my})`} data-qa="ignore" />
            <line className="fig-wire" x1={a.x2} y1={a.y2} x2={a.x2} y2={busY} />
          </g>
        ))}
        <line className="fig-wire" x1={cx - 26} y1={busY} x2={cx + 26} y2={busY} />
        <circle className="fig-node" cx={cx} cy={nY} r={3.5} />
        <line className="fig-wire" x1={cx} y1={nY} x2={cx} y2={G + 22} />
        {/* earth symbol of the rod */}
        <line className="fig-wire" x1={cx - 12} y1={G + 22} x2={cx + 12} y2={G + 22} />
        <line className="fig-wire" x1={cx - 8} y1={G + 27} x2={cx + 8} y2={G + 27} />
        <line className="fig-wire" x1={cx - 4} y1={G + 32} x2={cx + 4} y2={G + 32} />
      </g>
    )
  }
  const pylon = (x: number) => (
    <g key={x} data-qa="ignore">
      <path className="fig-wire" d={`M${x - 14} ${G}L${x - 5} ${lineY - 12}M${x + 14} ${G}L${x + 5} ${lineY - 12}M${x - 5} ${lineY - 12}H${x + 5}M${x - 24} ${lineY - 4}H${x + 24}M${x - 12} ${G - 40}L${x + 10} ${lineY + 20}M${x + 12} ${G - 40}L${x - 10} ${lineY + 20}`} />
    </g>
  )
  return (
    <Svg
      w={760}
      h={440}
      label="Two substations, each with a grounded-wye transformer whose neutral is connected to ground, joined by an overhead line above the earth. Inside the earth a blue arrow marks the induced geoelectric field. A red current loop runs out of the neutral at the first substation, along the line to the second, down its neutral and back through the earth"
    >
      {/* the ground */}
      <rect data-qa="ignore" x={0} y={G} width={760} height={140} fill="var(--muted)" opacity={0.14} />
      <line data-qa="ignore" x1={0} y1={G} x2={760} y2={G} stroke="var(--muted)" strokeWidth={1.5} />
      <T x={14} y={424} anchor="start" cls="fig-small">
        Earth (conductivity of the ground)
      </T>
      {/* sky: ionospheric current above, changing field at the surface */}
      <circle cx={45} cy={24} r={9} fill="var(--fig-motion)" opacity={0.85} data-qa="ignore" />
      <path d="M45 40 q-5 5 0 10 t0 10 t0 10" className="fig-wire" stroke="var(--fig-motion)" data-qa="ignore" />
      <path d="M45 82 l-4 -8 l8 0 z" fill="var(--fig-motion)" data-qa="ignore" />
      <path d="M10 92 Q380 30 750 92" fill="none" stroke="var(--fig-motion)" strokeWidth={2} strokeDasharray="7 5" data-qa="ignore" />
      <T x={380} y={48} anchor="middle" cls="fig-small">
        ionospheric current
      </T>
      <FieldDot x={700} y={G - 14} out={false} r={8} />
      <T x={700} y={G - 60} cls="fig-small">
        changing magnetic
      </T>
      <T x={700} y={G - 44} cls="fig-small">
        field dB/dt
      </T>
      {/* substations, pylons and line */}
      <Substation cx={xa} name="Substation A" />
      <Substation cx={xb} name="Substation B" />
      {pylon(270)}
      {pylon(430)}
      <path className="fig-wire" d={`M${xa} 205V${lineY}H${xb}V205`} />
      <MidArrow x={350} y={lineY} angle={0} cls="fig-current" size={8} />
      <Dim x1={xa} y1={lineY} x2={xb} y2={lineY} sym="length" offset={-40} />
      <T x={336} y={lineY - 76} anchor="end">
        Line, length
      </T>
      {/* GIC: up at A's neutral, down at B's neutral */}
      <Arrow x1={xa + 22} y1={G - 6} x2={xa + 22} y2={236} cls="fig-current" />
      <L x={xa + 34} y={266} sym="currentRms" anchor="start" />
      <Arrow x1={xb + 22} y1={236} x2={xb + 22} y2={G - 6} cls="fig-current" />
      {/* return through the broad earth path: dashed band from B back to A */}
      <rect data-qa="ignore" x={xa} y={G + 36} width={xb - xa} height={24} rx={12} fill="var(--fig-current)" opacity={0.1} stroke="var(--fig-current)" strokeDasharray="7 5" strokeWidth={1.5} />
      <line data-qa="ignore" x1={xa} y1={G + 32} x2={xa} y2={G + 48} stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="4 3" />
      <line data-qa="ignore" x1={xb} y1={G + 32} x2={xb} y2={G + 48} stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="4 3" />
      <Arrow x1={400} y1={G + 48} x2={300} y2={G + 48} cls="fig-current" />
      {/* the induced field in the earth, left to right */}
      <Arrow x1={230} y1={G + 100} x2={470} y2={G + 100} cls="fig-field" />
      <L x={337} y={G + 86} sym="electricField" anchor="end" />
      <T x={345} y={G + 86} anchor="start" cls="fig-small">
        geoelectric field
      </T>
    </Svg>
  )
}

/** Magnetising current of a transformer with and without a DC offset in the flux, in per unit. */
export function GicSaturation() {
  // Illustrative model, not a registered law: flux = 0.9 sin(theta) + d (per unit), knee at |flux| = 1,
  // magnetising current = 0.02 flux + 5 max(|flux| - 1, 0) sign(flux).
  const phi = (d: number) => (deg: number) => 0.9 * Math.sin((deg * Math.PI) / 180) + d
  const cur = (d: number) => (deg: number) => {
    const p = phi(d)(deg)
    return 0.02 * p + 5 * Math.max(Math.abs(p) - 1, 0) * Math.sign(p)
  }
  const tenth = (d: number) => (deg: number) => 0.1 * phi(d)(deg)
  const peak = cur(0.3)(90)
  const trough = cur(0.3)(270)
  return (
    <Chart
      label="Magnetising current of a transformer over one cycle, in per unit. Without DC, a small sine of peak 0.018. With a DC offset in the flux, a sharp spike of about 1.02 on the positive half-cycle, where the core saturates, and only about minus 0.012 on the negative half-cycle"
      x={{ min: 0, max: 360, ticks: [0, 90, 180, 270, 360], format: (v) => `${v}°`, unit: 'electrical angle' }}
      y={{ min: -0.1, max: 1.1, ticks: [0, 0.5, 1], sym: 'current', unit: 'per unit' }}
      series={[
        { fn: tenth(0), samples: 720, tone: 'muted', width: 1.4, sym: 'flux', legend: ', d = 0 (× 0.1)' },
        { fn: cur(0), samples: 720, tone: 'field', legend: 'current, d = 0' },
        { fn: tenth(0.3), samples: 720, tone: 'muted', dash: 'dash', width: 1.4, sym: 'flux', legend: ', d = 0.3 (× 0.1)' },
        { fn: cur(0.3), samples: 720, tone: 'current', legend: 'current, d = 0.3' },
      ]}
      legend="tr"
      hrules={[{ at: 0 }]}
      marks={[
        { x: 90, y: peak, tone: 'current', label: `${peak.toFixed(2)} pu in one half cycle`, side: 'right' },
        { x: 270, y: trough, tone: 'current', label: 'almost nothing in the other', side: 'above' },
      ]}
      note="flux = 0.9 sin θ + d, knee at 1 pu; flux drawn at one tenth scale"
    />
  )
}

