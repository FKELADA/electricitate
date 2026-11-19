// Energy-future batch: electrolyser curve, power-to-X chain, long-duration storage map, Carnot battery,
// D–T reaction, tokamak, energy per kilogram of fuels, reactor sizes, SMR grid connection.
// Numbers come from the equation registry (solveEquation) wherever a registered law gives them; what is
// an illustrative curve or a given list of values says so in a comment.
import { useId } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Chart } from './chart'
import { BlockDiagram } from './blocks'
import { OneLine } from './oneline'
import { Arrow, T } from './kit'

const eq = (id: string) => content.equation.get(id)!
const FARADAY = 96485.33212 // C/mol
const sup = (n: number) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).replace('-', '⁻')
/** Text in a given figure colour (kit's T is ink only). */
function CText({ x, y, children, colour, anchor = 'middle', bold = false }: { x: number; y: number; children: string; colour: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className="fig-text fig-small" style={{ fill: colour, fontWeight: bold ? 600 : undefined }}>
      {children}
    </text>
  )
}
const COPPER = 'copper' as unknown as 'ink' // block tone for heat: the kit's copper colour

// ------------------------------------------------------------------ 1. polarisation curve

export function PolarisationCurve() {
  // reversible (Gibbs energy) and thermoneutral (enthalpy) voltages of water splitting, from the registry
  const uRev = solveEquation(eq('electrolysis-cell-voltage'), 'voltage', { molarEnergy: 237.1e3, chargeNumber: 2, faradayConstant: FARADAY })
  const uTn = solveEquation(eq('electrolysis-cell-voltage'), 'voltage', { molarEnergy: 285.8e3, chargeNumber: 2, faradayConstant: FARADAY })
  // Illustrative PEM cell, j in A/cm²: reversible voltage + logarithmic activation loss + ohmic loss (0.12 Ω cm²): a model, not a law.
  const u = (j: number) => uRev + 0.07 * Math.log(1 + j / 0.001) + 0.12 * j
  const eta = solveEquation(eq('electrolyser-efficiency'), 'efficiency', { voltage_tn: uTn, voltage: u(1) })
  return (
    <Chart
      label="Cell voltage against current density from 0 to 2.5 amperes per square centimetre: a curve starting at the reversible voltage 1.23 volts, rising steeply then almost linearly to 1.83 volts at 1 ampere per square centimetre; the band between 1.23 and 1.48 volts is heat taken from the surroundings and the area above 1.48 volts is heat released"
      x={{ min: 0, max: 2.5, ticks: [0, 0.5, 1, 1.5, 2, 2.5], sym: 'currentDensity', unit: 'A/cm²' }}
      y={{ min: 1, max: 2.2, ticks: [1, 1.2, 1.4, 1.6, 1.8, 2], format: (v) => v.toFixed(1), sym: 'voltage', unit: 'V' }}
      series={[{ fn: u, samples: 500, tone: 'current', label: 'PEM cell, 80 °C, illustrative', labelAt: 0.35, labelSide: 'below' }]}
      bands={[
        { x: [0, 2.5], y: [uRev, uTn], tone: 'field', label: 'heat drawn from surroundings' },
        { x: [0, 2.5], y: [uTn, 2.2], tone: 'current', label: 'heat released' },
      ]}
      hrules={[
        { at: uRev, tone: 'field', label: `reversible ${uRev.toFixed(2)} V` },
        { at: uTn, tone: 'force', label: `thermoneutral ${uTn.toFixed(2)} V` },
      ]}
      marks={[{ x: 1, y: u(1), tone: 'current', label: 'typical operating point', side: 'right' }]}
      legend="none"
      note={`efficiency η = ${uTn.toFixed(2)} V / u = ${Math.round(eta * 100)} % (higher heating value) at ${u(1).toFixed(2)} V`}
    />
  )
}

// ------------------------------------------------------------------ 2. power-to-X chain

export function PowerToXChain() {
  return (
    <BlockDiagram
      w={700}
      h={280}
      cell={[132, 80]}
      origin={[66, 80]}
      label="Electricity enters an electrolyser that makes hydrogen and oxygen. Hydrogen goes up to a store and then through a fuel cell or turbine back to electricity, a round trip of 30 to 40 percent; it also goes to ammonia, to methanol and then to e-fuels."
      nodes={[
        { id: 'grid', at: [0, 1], kind: 'block', text: 'Electricity', sub: 'renewable surplus', tone: 'current' },
        { id: 'elec', at: [1, 1], kind: 'block', text: 'Electrolyser', sub: 'stack + rectifier' },
        { id: 'h2', at: [2, 1], kind: 'block', text: 'Hydrogen', tone: 'motion' },
        { id: 'store', at: [2, 0], kind: 'block', text: 'Storage', sub: 'cavern, tank', tone: 'motion' },
        { id: 'power', at: [3, 0], kind: 'block', text: 'Fuel cell', sub: 'or turbine' },
        { id: 'grid2', at: [4, 0], kind: 'block', text: 'Electricity', tone: 'current' },
        { id: 'nh3', at: [3, 1], kind: 'block', text: 'Ammonia', sub: 'Haber–Bosch', tone: 'motion' },
        { id: 'meoh', at: [3, 2], kind: 'block', text: 'Methanol', sub: 'CO₂ + H₂', tone: 'motion' },
        { id: 'fuels', at: [4, 2], kind: 'block', text: 'E-fuels', sub: 'Fischer–Tropsch', span: 0.95, tone: 'motion' },
        { id: 'o2', at: [1, 2], kind: 'block', text: 'O₂', tone: 'motion' },
        { id: 'l1', at: [0.5, 0.52], kind: 'label', text: '≈ 50–55 kWh/kg H₂' },
        { id: 'l2', at: [1.5, 0.52], kind: 'label', text: '≈ 65–70 % (LHV)' },
        { id: 'l3', at: [3.5, -0.5], kind: 'label', text: 'round trip ≈ 30–40 %' },
      ]}
      edges={[
        { from: 'grid', to: 'elec' },
        { from: 'elec', to: 'h2' },
        { from: 'elec', to: 'o2', fromSide: 's', toSide: 'n' },
        { from: 'h2', to: 'store', fromSide: 'n', toSide: 's' },
        { from: 'store', to: 'power' },
        { from: 'power', to: 'grid2' },
        { from: 'h2', to: 'nh3' },
        { from: 'h2', to: 'meoh', fromSide: 's', toSide: 'w' },
        { from: 'meoh', to: 'fuels' },
      ]}
    />
  )
}

// ------------------------------------------------------------------ 3. long-duration storage bands

export function LdesBands() {
  // lines of constant stored energy: power = energy / time, from the registry (energy in MWh, time in hours)
  const diag = (mwh: number) => (h: number) => solveEquation(eq('energy-constant-power'), 'power', { energy: mwh * 3.6e9, time: h * 3600 }) / 1e6
  const tickLabel: Record<number, string> = { [1 / 60]: '1 min', [1 / 6]: '10 min', 1: '1 h', 10: '10 h', 100: '100 h', 1000: '1 000 h', 10000: '10 000 h' }
  const xt = Object.keys(tickLabel).map(Number)
  // Indicative ranges of existing and announced projects (a given list, not a law).
  return (
    <Chart
      h={400}
      label="Storage technologies by discharge duration on a logarithmic axis from one minute to over a year and by power from 0.1 megawatt to 10 gigawatts: flywheels at the minutes end, lithium-ion and vanadium flow batteries at a few hours, compressed air and thermal stores in the middle, pumped hydro, iron-air batteries and hydrogen at the longest durations; dashed diagonals mark 1 megawatt hour, 1 gigawatt hour and 1 terawatt hour"
      x={{ min: 0.01, max: 10000, log: true, ticks: xt, format: (v) => tickLabel[v] ?? String(v), sym: 'time', unit: 'discharge duration' }}
      y={{ min: 0.1, max: 10000, log: true, ticks: [0.1, 1, 10, 100, 1000], sym: 'activePower', unit: 'MW' }}
      bands={[
        { x: [0.01, 0.25], y: [0.1, 20], tone: 'motion', label: 'flywheels', opacity: 0.2 },
        { x: [0.25, 8], y: [1, 1000], tone: 'field', label: 'lithium-ion', opacity: 0.16 },
        { x: [4, 12], y: [0.5, 200], tone: 'force', label: 'flow', opacity: 0.2 },
        { x: [2, 24], y: [10, 500], tone: 'copper', label: 'compressed air', opacity: 0.2 },
        { x: [4, 100], y: [100, 3000], tone: 'current', label: 'pumped hydro', opacity: 0.16 },
        { x: [5, 100], y: [1, 200], tone: 'muted', label: 'thermal', opacity: 0.25 },
        { x: [50, 150], y: [1, 100], tone: 'force', label: 'iron–air', opacity: 0.2 },
        { x: [100, 5000], y: [10, 1000], tone: 'motion', label: 'hydrogen', opacity: 0.2 },
      ]}
      series={[
        { fn: diag(1), tone: 'ink', dash: 'dash', width: 1.2, label: '1 MWh', labelAt: 6, labelSide: 'above' },
        { fn: diag(1e3), tone: 'ink', dash: 'dash', width: 1.2, label: '1 GWh', labelAt: 4000, labelSide: 'above' },
        { fn: diag(1e6), tone: 'ink', dash: 'dash', width: 1.2, label: '1 TWh', labelAt: 6000, labelSide: 'above' },
      ]}
      legend="none"
      note="indicative ranges; dashed: constant energy"
    />
  )
}

// ------------------------------------------------------------------ 4. Carnot battery

export function CarnotBattery() {
  return (
    <BlockDiagram
      w={740}
      h={270}
      cell={[150, 84]}
      origin={[70, 40]}
      label="Electricity goes into a heat pump that moves heat from a cold store or ambient to a hot store. On discharge the hot store feeds a heat engine, which produces electricity and rejects waste heat to the cold side."
      nodes={[
        { id: 'ein', at: [0, 1], kind: 'block', text: 'Electricity', sub: 'in (surplus)', tone: 'current' },
        { id: 'hp', at: [1, 1], kind: 'block', text: 'Heat pump', sub: 'or heater' },
        { id: 'hot', at: [2, 1], kind: 'block', text: 'Hot store', sub: 'salt, sand, water', tone: COPPER },
        { id: 'eng', at: [3, 1], kind: 'block', text: 'Heat engine', sub: 'steam, ORC, turbine' },
        { id: 'eout', at: [4, 1], kind: 'block', text: 'Electricity', sub: 'out', tone: 'current' },
        { id: 'cold', at: [2, 2], kind: 'block', text: 'Cold store', sub: 'or ambient', tone: 'field' },
        { id: 'l1', at: [0.5, 0.5], kind: 'label', text: 'charge' },
        { id: 'l2', at: [1.5, 0.5], kind: 'label', sym: 'temperature', symSub: 'h' },
        { id: 'l3', at: [2.5, 0.5], kind: 'label', text: 'discharge' },
      ]}
      edges={[
        { from: 'ein', to: 'hp' },
        { from: 'hp', to: 'hot' },
        { from: 'hot', to: 'eng' },
        { from: 'eng', to: 'eout' },
        { from: 'cold', to: 'hp', fromSide: 'w', toSide: 's', sym: 'temperature', symSub: 'c', at: 0.3, labelSide: 'below' },
        { from: 'eng', to: 'cold', fromSide: 's', toSide: 'e', text: 'waste heat', at: 0.3 },
      ]}
    />
  )
}

// ------------------------------------------------------------------ 5. D–T reaction

const PROTON = 'var(--fig-current)'
const NEUTRON = 'var(--fig-iron)'
const MEV = 'var(--fig-force)'

/** A nucleus: a circle holding proton and neutron discs at given offsets (true = proton). */
function Nucleus({ x, y, r, parts }: { x: number; y: number; r: number; parts: [number, number, boolean][] }) {
  return (
    <g>
      <circle className="fig-element" cx={x} cy={y} r={r} />
      {parts.map(([dx, dy, p], i) => (
        <circle key={i} cx={x + dx} cy={y + dy} r={8} fill={p ? PROTON : NEUTRON} stroke="var(--surface)" strokeWidth={1} />
      ))}
    </g>
  )
}

export function DtReaction() {
  // Momentum conservation: the arrow lengths are in the ratio 1 : 4 (neutron to helium mass ratio 1 : 4 gives 4 : 1 in energy shares).
  const unit = 30
  const s = Math.SQRT1_2
  return (
    <svg className="fig-svg" viewBox="0 0 640 290" role="img" aria-label="A deuteron, one proton and one neutron, and a triton, one proton and two neutrons, approach each other. After the collision a helium-4 nucleus carries 3.5 million electronvolts to one side and a neutron carries 14.1 million electronvolts to the other, the total being 17.6 million electronvolts.">
      <Nucleus x={70} y={95} r={24} parts={[[-8.5, 0, true], [8.5, 0, false]]} />
      <T x={70} y={135}>D</T>
      <Nucleus x={196} y={95} r={28} parts={[[0, -9, true], [-9, 7, false], [9, 7, false]]} />
      <T x={196} y={140}>T</T>
      <Arrow x1={102} y1={95} x2={128} y2={95} cls="fig-motion" />
      <Arrow x1={160} y1={95} x2={134} y2={95} cls="fig-motion" />
      <Arrow x1={232} y1={95} x2={262} y2={95} />
      <circle cx={300} cy={95} r={38} className="fig-element-line" strokeDasharray="2 5" />
      <T x={300} y={150}>compound nucleus</T>
      <T x={300} y={168}>⁵He (10⁻²⁰ s)</T>
      <Arrow x1={344} y1={95} x2={382} y2={95} />
      {/* products leave a common point, in opposite directions, with momenta equal and opposite */}
      <Nucleus x={452} y={92} r={24} parts={[[-8.5, -8.5, true], [8.5, -8.5, false], [-8.5, 8.5, false], [8.5, 8.5, true]]} />
      <Arrow x1={452 - 24 * s} y1={92 - 24 * s} x2={452 - 24 * s - unit * s} y2={92 - 24 * s - unit * s} cls="fig-force" />
      <CText x={408} y={44} anchor="end" colour={MEV} bold>α, 3.5 MeV</CText>
      <circle cx={490} cy={128} r={8} fill={NEUTRON} stroke="var(--surface)" strokeWidth={1} />
      <Arrow x1={490 + 8 * s} y1={128 + 8 * s} x2={490 + 8 * s + 4 * unit * s} y2={128 + 8 * s + 4 * unit * s} cls="fig-force" />
      <CText x={590} y={232} colour={MEV} bold>n, 14.1 MeV</CText>
      <CText x={320} y={268} colour={MEV} bold>17.6 MeV = 3.5 + 14.1</CText>
      <circle cx={30} cy={222} r={7} fill={PROTON} />
      <T x={44} y={222} anchor="start" cls="fig-small">proton</T>
      <circle cx={30} cy={244} r={7} fill={NEUTRON} />
      <T x={44} y={244} anchor="start" cls="fig-small">neutron</T>
    </svg>
  )
}

// ------------------------------------------------------------------ 6. tokamak

/** D-shaped contour (straight inner side on the left), scaled about the origin, as an SVG path. */
const dPath = (s: number) => `M${-42 * s} ${-60 * s}C${28 * s} ${-60 * s} ${46 * s} ${-26 * s} ${46 * s} 0C${46 * s} ${26 * s} ${28 * s} ${60 * s} ${-42 * s} ${60 * s}Z`

export function Tokamak() {
  const hatch = useId().replace(/:/g, '')
  const [cx, cy] = [215, 178]
  const coil = 'var(--fig-copper)'
  // ---- right view: a torus seen from above at elevation α, major radius R, minor radius r ----
  const [tx, ty, R, r, alpha] = [572, 172, 78, 30, (38 * Math.PI) / 180]
  const proj = (x: number, y: number, z: number): [number, number] => [tx + x, ty - (y * Math.sin(alpha) + z * Math.cos(alpha))]
  const surf = (phi: number, th: number): [number, number] => proj((R + r * Math.cos(th)) * Math.cos(phi), (R + r * Math.cos(th)) * Math.sin(phi), r * Math.sin(th))
  const closed = (pts: [number, number][]) => `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L')}Z`
  const N = 120
  // silhouette of the torus: the poloidal angle where the surface normal is perpendicular to the view direction
  const outline = (inner: boolean) =>
    Array.from({ length: N }, (_, k) => {
      const phi = (2 * Math.PI * k) / N
      const th = Math.atan(Math.sin(phi) / Math.tan(alpha)) + (inner ? Math.PI : 0)
      return surf(phi, th)
    })
  // field line wound on the surface (three poloidal turns per toroidal turn), only the visible side
  const runs: [number, number][][] = []
  let cur: [number, number][] = []
  const hidden: [number, number][] = []
  const M = 480
  for (let k = 0; k <= M; k++) {
    const phi = (2 * Math.PI * k) / M
    const th = 3 * phi + 0.6
    const visible = -Math.cos(th) * Math.sin(phi) * Math.cos(alpha) + Math.sin(th) * Math.sin(alpha) > 0
    if (visible) cur.push(surf(phi, th))
    else if (cur.length) {
      runs.push(cur)
      cur = []
    }
    hidden.push(surf(phi, th))
  }
  if (cur.length) runs.push(cur)
  // toroidal field coils: rings around the tube (a little wider than it), which project as smooth ellipses
  const hoop = (phi: number) =>
    closed(
      Array.from({ length: 72 }, (_, k) => {
        const t = (2 * Math.PI * k) / 72
        const rho = R + (r + 7) * Math.cos(t)
        return proj(rho * Math.cos(phi), rho * Math.sin(phi), (r + 7) * Math.sin(t))
      }),
    )
  const phis = Array.from({ length: 8 }, (_, k) => ((22.5 + 45 * k) * Math.PI) / 180)
  // sin φ > 0 is the far half of the torus (projected upwards): those coils are drawn behind it
  const far = phis.filter((p) => Math.sin(p) > 0)
  const near = phis.filter((p) => Math.sin(p) <= 0)
  return (
    <svg className="fig-svg" viewBox="0 0 700 350" role="img" aria-label="Two views of a tokamak. On the left a cross-section, with a D-shaped plasma inside a blanket and a vessel, ringed by toroidal field coils, with a central solenoid on the inner side and poloidal field coils above and below. On the right a torus with D-shaped coil hoops around it and a helical magnetic field line wrapped around it.">
      <defs>
        <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--fig-motion)" strokeWidth="2.2" />
        </pattern>
      </defs>
      {/* left view: poloidal cross-section */}
      <g transform={`translate(${cx} ${cy})`}>
        <path d={dPath(1.32)} fill={`url(#${hatch})`} stroke="var(--fig-motion)" strokeWidth={1.2} />
        <path d={dPath(1.12)} fill="var(--surface)" stroke="none" data-qa="ignore" />
        <path d={dPath(1)} fill="var(--fig-current)" fillOpacity={0.4} stroke="var(--fig-current)" strokeWidth={1.4} />
        {[0.75, 0.52, 0.3].map((s) => (
          <path key={s} d={dPath(s)} fill="none" stroke="var(--fig-ink)" strokeOpacity={0.55} strokeWidth={1} />
        ))}
        <path d={dPath(1.42)} fill="none" stroke="var(--fig-iron)" strokeWidth={7} strokeLinejoin="round" />
        {/* one toroidal field coil, cut by the plane of the drawing: a D-shaped loop around the vessel */}
        <path d={dPath(1.78)} fill="none" stroke={coil} strokeWidth={9} strokeOpacity={0.75} strokeLinejoin="round" />
      </g>
      <g stroke="var(--fig-ink)" strokeWidth={1.2}>
        <rect x={40} y={122} width={26} height={112} rx={3} fill="var(--fig-iron)" fillOpacity={0.5} />
        {[28, 318].map((y) => (
          <rect key={y} x={175} y={y} width={80} height={12} rx={3} fill="var(--fig-field)" fillOpacity={0.55} />
        ))}
      </g>
      <g className="fig-current fig-dot" data-qa="ignore">
        <circle cx={cx} cy={cy} r={7} fill="none" />
        <circle cx={cx} cy={cy} r={2} />
      </g>
      <line x1={cx + 6} y1={cy - 6} x2={300} y2={132} stroke="var(--fig-ink)" strokeWidth={1} data-qa="ignore" />
      <T x={306} y={128} anchor="start" cls="fig-small">plasma current</T>
      <T x={53} y={256}>central</T>
      <T x={53} y={274}>solenoid</T>
      <T x={322} y={168} anchor="start" cls="fig-small">toroidal</T>
      <T x={322} y={190} anchor="start" cls="fig-small">field coil</T>
      <T x={264} y={34} anchor="start" cls="fig-small">poloidal field coils</T>
      {/* right view: torus, coil hoops, field line */}
      {far.map((p) => (
        <path key={p} d={hoop(p)} fill="none" stroke={coil} strokeWidth={2.2} strokeOpacity={0.5} data-qa="ignore" />
      ))}
      <path d={`${closed(outline(false))}${closed(outline(true))}`} fillRule="evenodd" fill="var(--surface)" stroke="none" data-qa="ignore" />
      <path d={`${closed(outline(false))}${closed(outline(true))}`} fillRule="evenodd" fill="var(--fig-ink)" fillOpacity={0.07} stroke="var(--fig-ink)" strokeWidth={1.4} data-qa="ignore" />
      {near.map((p) => (
        <path key={p} d={hoop(p)} fill="none" stroke={coil} strokeWidth={2.4} data-qa="ignore" />
      ))}
      <path d={`M${hidden.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L')}`} fill="none" stroke="var(--fig-field)" strokeWidth={1} strokeDasharray="2 4" opacity={0.5} />
      {runs.map((run, i) => (
        <path key={i} d={`M${run.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L')}`} fill="none" stroke="var(--fig-field)" strokeWidth={1.8} strokeLinecap="round" />
      ))}
      <line x1={455} y1={316} x2={477} y2={316} stroke="var(--fig-field)" strokeWidth={2} data-qa="ignore" />
      <CText x={484} y={316} anchor="start" colour="var(--fig-field)">field line: toroidal + poloidal</CText>
      <T x={572} y={336} cls="fig-small">torus with its coils</T>
    </svg>
  )
}

// ------------------------------------------------------------------ 7. energy per kilogram of fuel

export function FuelEnergyDensity() {
  const c = 299792458
  const eV = 1.602176634e-19 // J
  const u = 1.66053906660e-27 // kg
  // Chemical fuels: given heating values (J/kg). Nuclear: energy per reaction over the mass of the reacting nuclei (arithmetic).
  const fission = (200e6 * eV) / (235.0439 * u) // 200 MeV per U-235 nucleus
  const fusion = (17.6e6 * eV) / ((2.014102 + 3.016049) * u) // 17.6 MeV per D + T pair
  // the fraction of the mass that disappears, from W = m c²
  const defect = (e: number) => solveEquation(eq('mass-energy'), 'mass', { energy: e, speedOfLight: c })
  const mj = (e: number) => `${Math.round(e / 1e6)} MJ/kg`
  const tj = (e: number) => `${Math.round(e / 1e12)} TJ/kg`
  const fuels = [
    { name: 'coal', e: 2.4e7, text: `coal: ${mj(2.4e7)}`, tone: 'iron' },
    { name: 'petrol', e: 4.4e7, text: `petrol, diesel: ${mj(4.4e7)}`, tone: 'iron' },
    { name: 'hydrogen', e: 1.2e8, text: `hydrogen burnt: ${mj(1.2e8)} (LHV)`, tone: 'iron' },
    { name: 'U', e: fission, text: `uranium-235 fission: ${tj(fission)} (${(defect(fission) * 100).toFixed(2)} % of the mass)`, tone: 'force' },
    { name: 'DT', e: fusion, text: `D–T fusion: ${tj(fusion)} (${(defect(fusion) * 100).toFixed(2)} % of the mass)`, tone: 'force' },
  ]
  return (
    <Chart
      h={310}
      label="Horizontal bars on a logarithmic axis for the energy per kilogram of coal, petrol, burnt hydrogen, fissioned uranium-235 and fused deuterium-tritium: the chemical fuels are around ten to a hundred megajoules per kilogram, the two nuclear bars are seven orders of magnitude longer, with fusion about four times fission"
      x={{ min: 1e6, max: 1e15, log: true, format: (v) => `10${sup(Math.round(Math.log10(v)))}`, sym: 'energy', unit: 'per kg of fuel, J/kg' }}
      y={{ min: 0, max: 5, ticks: [] }}
      vrules={[{ at: fusion, tone: 'force', label: '4 × the fission figure' }]}
      legend="none"
    >
      {(s) =>
        fuels.map((f, i) => {
          const yc = s.y(4.5 - i)
          return (
            <g key={f.name}>
              <rect x={s.x(1e6)} y={yc - 7} width={s.x(f.e) - s.x(1e6)} height={14} rx={3} fill={f.tone === 'force' ? 'var(--fig-force)' : 'var(--fig-iron)'} />
              <T x={s.left + 4} y={yc - 18} anchor="start" cls="fig-small">
                {f.text}
              </T>
            </g>
          )
        })
      }
    </Chart>
  )
}

// ------------------------------------------------------------------ 8. reactor sizes

export function ReactorSizes() {
  // Rated electric power of single units (MW): a given list from the operators' and vendors' data sheets.
  const units = [
    { l: ['Akademik', 'Lomonosov'], p: 35 },
    { l: ['NuScale', 'VOYGR module'], p: 77 },
    { l: ['HTR-PM', '(2 reactors)'], p: 210 },
    { l: ['BWRX-300', ''], p: 300 },
    { l: ['large PWR', '(EPR)'], p: 1600 },
  ]
  return (
    <Chart
      h={320}
      label="Bars of rated electric power on a logarithmic axis for four small reactors, 35, 77, 210 and 300 megawatts, and a large 1600 megawatt unit; a dashed line at 300 megawatts marks the IAEA limit for small reactors"
      x={{ min: 0, max: 5, ticks: [] }}
      y={{ min: 10, max: 2000, log: true, ticks: [10, 100, 1000], sym: 'activePower', unit: 'MW' }}
      hrules={[{ at: 300 }]}
      legend="none"
      note="power of one unit, electric output"
    >
      {(s) => [
        <T key="lim" x={s.left + 6} y={s.y(300) - 9} anchor="start" cls="fig-small">{"IAEA limit for 'small'"}</T>,
        ...units.map((un, i) => {
          const xc = s.x(i + 0.5)
          const top = s.y(un.p)
          return (
            <g key={un.p}>
              <rect x={xc - 32} y={top} width={64} height={s.y(10) - top} rx={3} fill={un.p > 300 ? 'var(--fig-iron)' : 'var(--fig-field)'} />
              <CText x={xc} y={top + 12} colour="var(--surface)" bold>{`${un.p} MW`}</CText>
              <T x={xc} y={s.bottom + 15} cls="fig-small">
                {un.l[0]}
              </T>
              <T x={xc} y={s.bottom + 33} cls="fig-small">
                {un.l[1]}
              </T>
            </g>
          )
        }),
      ]}
    </Chart>
  )
}

// ------------------------------------------------------------------ 9. SMR on a grid

export function SmrGridConnection() {
  return (
    <OneLine
      w={640}
      h={430}
      label="A single-line diagram. Three synchronous generators, one per reactor module, share a 13.8 kilovolt bus, which is joined by one step-up transformer to a 132 kilovolt switchyard with two lines to the grid and a tap to an industrial heat or hydrogen plant. A small load on the generator bus stands for the plant's own auxiliaries and off-site supply."
      buses={[
        { id: 'grid', at: [230, 70], name: 'Grid 132 kV' },
        { id: 'sw', at: [230, 190], name: 'Switchyard 132 kV' },
        { id: 'gen', at: [230, 300], name: 'SMR site 13.8 kV', len: 220 },
      ]}
      elements={[
        { kind: 'line', from: 'sw', to: 'grid' },
        { kind: 'line', from: 'sw', to: 'grid' },
        { kind: 'trafo', from: 'gen', to: 'sw' },
        { kind: 'grid', bus: 'grid', side: 'n' },
        { kind: 'gen', bus: 'gen', side: 's', label: 'G1, 77 MVA' },
        { kind: 'gen', bus: 'gen', side: 's', label: 'G2, 77 MVA' },
        { kind: 'gen', bus: 'gen', side: 's', label: 'G3, 77 MVA' },
        { kind: 'load', bus: 'gen', side: 'e', label: 'auxiliaries and off-site power' },
        { kind: 'load', bus: 'sw', side: 'e', label: 'industrial heat or hydrogen plant' },
      ]}
      note="each generator is driven by the turbine of one reactor module"
    >
      <T x={274} y={245} anchor="start" cls="fig-small">13.8/132 kV</T>
    </OneLine>
  )
}



