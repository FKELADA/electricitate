// Part III/IV, second wave, "grids" batch: microgrids, black start, offshore DC grids, inverter-only grids, supergrids.
// Charts and block diagrams use the layout components; the two network diagrams need breakers, inverter boxes and converter
// stations, which OneLine does not draw, so they are drawn with the kit on a fixed grid (each label has its own free space).
// Every number is an assumption of the drawing, with the formula named in the comments.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { BlockDiagram, type Node } from './blocks'
import { Chart } from './chart'
import { Svg, T } from './kit'

const eq = (id: string) => content.equation.get(id)!

// ---------- small drawing parts shared by the two network diagrams ----------

/** Circuit breaker (IEC 60617 style square) centred at (x, y). */
function Breaker({ x, y }: { x: number; y: number }) {
  return <rect className="fig-element" x={x - 7} y={y - 7} width={14} height={14} />
}

/** Static converter (inverter) box with its words inside. */
function Inverter({ x, y, w = 100, lines }: { x: number; y: number; w?: number; lines: string[] }) {
  return (
    <g>
      <rect className="fig-element" x={x - w / 2} y={y} width={w} height={40} rx={4} />
      {lines.map((l, i) => (
        <T key={l} x={x} y={y + 12 + i * 16} cls="fig-small">
          {l}
        </T>
      ))}
    </g>
  )
}

const dashedStyle = { stroke: 'var(--fig-force)', strokeDasharray: '7 5' } as const

/** A 400 V microgrid behind one point of common coupling. */
export function MicrogridOneLine() {
  const busY = 205
  const feeders = [190, 300, 410, 520, 620]
  return (
    <Svg w={680} h={410} label="One-line diagram of a 400 volt microgrid. A main grid at 20 kilovolts connects through a breaker called the point of common coupling and a 20/0.4 kilovolt, 1 megavolt-ampere transformer to a 400 volt bus. Five feeders, each behind a breaker, hang from the bus: a 500 kilowatt-peak PV plant through a grid-following inverter, a 500 kilowatt, 1 megawatt-hour battery through a grid-forming inverter, a 400 kilovolt-ampere diesel generator, a 300 kilowatt critical load and 400 kilowatts of other loads. A dashed line links the microgrid controller to the point of common coupling breaker, the PV inverter, the battery inverter and the diesel set.">
      {/* main grid, breaker (PCC), transformer, bus */}
      <rect className="fig-element" x={85} y={25} width={30} height={30} rx={3} />
      <path className="fig-element-line" data-qa="ignore" d="M85 55L115 25M85 40L100 25M100 55L115 40" />
      <T x={128} y={40} anchor="start">Main grid 20 kV</T>
      <line className="fig-wire" x1={100} y1={55} x2={100} y2={88} />
      <Breaker x={100} y={95} />
      <T x={90} y={90} anchor="end">PCC</T>
      <T x={90} y={106} anchor="end" cls="fig-small">opens: island</T>
      <line className="fig-wire" x1={100} y1={102} x2={100} y2={131} />
      <circle className="fig-element" cx={100} cy={142} r={11} />
      <circle className="fig-element fig-trafo-2" cx={100} cy={158} r={11} />
      <T x={118} y={150} anchor="start" cls="fig-small">20/0.4 kV, 1 MVA</T>
      <line className="fig-wire" x1={100} y1={169} x2={100} y2={busY} />
      <rect className="fig-busbar" x={60} y={busY - 2.5} width={600} height={5} rx={1.5} />
      <T x={660} y={busY - 14} anchor="end" cls="fig-small">MG bus 400 V</T>

      {/* feeders: bus, breaker, then the unit */}
      {feeders.map((x) => (
        <g key={x}>
          <line className="fig-wire" x1={x} y1={busY} x2={x} y2={225} />
          <Breaker x={x} y={232} />
        </g>
      ))}
      {/* PV through a grid-following inverter */}
      <line className="fig-wire" x1={190} y1={239} x2={190} y2={262} />
      <Inverter x={190} y={262} lines={['inverter', 'grid-following']} />
      <line className="fig-wire" x1={190} y1={302} x2={190} y2={318} />
      <rect className="fig-element" x={172} y={318} width={36} height={32} rx={3} />
      <T x={190} y={334}>PV</T>
      <T x={190} y={372} cls="fig-small">PV</T>
      <T x={190} y={388} cls="fig-small">500 kWp</T>
      {/* battery through a grid-forming inverter */}
      <line className="fig-wire" x1={300} y1={239} x2={300} y2={262} />
      <Inverter x={300} y={262} lines={['inverter', 'grid-forming']} />
      <line className="fig-wire" x1={300} y1={302} x2={300} y2={318} />
      <rect className="fig-element" x={282} y={318} width={36} height={32} rx={3} />
      <path className="fig-element-line" data-qa="ignore" d="M290 334H310M294 327V341M301 329V339" />
      <T x={300} y={372} cls="fig-small">Battery</T>
      <T x={300} y={388} cls="fig-small">500 kW / 1 MWh</T>
      {/* diesel: synchronous generator */}
      <line className="fig-wire" x1={410} y1={239} x2={410} y2={318} />
      <circle className="fig-element" cx={410} cy={334} r={16} />
      <T x={410} y={334}>G</T>
      <T x={410} y={372} cls="fig-small">Diesel</T>
      <T x={410} y={388} cls="fig-small">400 kVA</T>
      {/* loads: arrows leaving the bus */}
      {[520, 620].map((x) => (
        <g key={x} className="fig-arrow">
          <line x1={x} y1={239} x2={x} y2={340} />
          <polygon points={`${x},352 ${x - 7},338 ${x + 7},338`} />
        </g>
      ))}
      <T x={520} y={372} cls="fig-small">Critical load</T>
      <T x={520} y={388} cls="fig-small">300 kW</T>
      <T x={620} y={372} cls="fig-small">Other loads</T>
      <T x={620} y={388} cls="fig-small">400 kW</T>

      {/* controller and its dashed links */}
      <rect className="fig-element" x={470} y={72} width={170} height={46} rx={6} />
      <T x={555} y={95}>Microgrid controller</T>
      <path className="fig-wire" d="M470 95H108" style={dashedStyle} />
      <path className="fig-wire" d="M212 95V262M322 95V262M436 95V300H426" style={dashedStyle} />
      <T x={290} y={82} cls="fig-small">set points and measurements</T>
    </Svg>
  )
}

/** Two droop lines of grid-forming units sharing an island. */
export function MicrogridDroop() {
  const f0 = 50
  // frequency from the droop law solved for the deviation, ΔP = P (set point 50 Hz at no load)
  const f = (R: number, rating: number) => (P: number) => f0 + solveEquation(eq('governor-droop'), 'frequencyDeviation', { droop: R, frequency: f0, powerImbalance: P, activePower: rating })
  const fA = f(0.02, 500)
  const fB = f(0.03, 250)
  const fc = 49.6
  // power at which each unit meets the common frequency: the same law solved for the power imbalance
  const pAt = (R: number, rating: number) => solveEquation(eq('governor-droop'), 'powerImbalance', { droop: R, frequency: f0, frequencyDeviation: fc - f0, activePower: rating })
  const pA = pAt(0.02, 500)
  const pB = pAt(0.03, 250)
  return (
    <Chart
      label="Frequency against delivered power for two grid-forming units: unit A, 500 kilovolt-amperes with 2 percent droop, falls from 50 to 49 hertz at 500 kilowatts; unit B, 250 kilovolt-amperes with 3 percent droop, falls from 50 to 48.5 hertz at 250 kilowatts. At the common frequency of 49.6 hertz they deliver 200 and 67 kilowatts."
      x={{ min: 0, max: 500, ticks: [0, 100, 200, 300, 400, 500], sym: 'activePower', unit: 'kW' }}
      y={{ min: 48.4, max: 50.2, ticks: [48.5, 49, 49.5, 50], sym: 'frequency', unit: 'Hz' }}
      series={[
        { fn: fA, tone: 'current', sym: 'droop', legend: '= 2 %, unit A, 500 kVA' },
        { fn: fB, domain: [0, 250], tone: 'field', sym: 'droop', legend: '= 3 %, unit B, 250 kVA' },
      ]}
      hrules={[{ at: fc, label: 'common frequency 49.6 Hz', tone: 'force' }]}
      marks={[
        { x: pA, y: fc, tone: 'current', label: `${Math.round(pA)} kW`, side: 'above' },
        { x: pB, y: fc, tone: 'field', label: `${Math.round(pB)} kW`, side: 'below' },
      ]}
      note={`same frequency, shares in proportion to rating over droop: total ${Math.round(pA + pB)} kW`}
    />
  )
}

/** Short title, then up to three small lines of explanation, placed as free labels above or below the box. */
function captions(id: string, at: [number, number], lines: string[], where: 'above' | 'below', cellH: number): Node[] {
  return lines.map((t, i) => {
    const dy = where === 'below' ? 38 + i * 14 : -38 - (lines.length - 1 - i) * 14
    return { id: `${id}-t${i}`, at: [at[0], at[1] + dy / cellH], kind: 'label', text: t }
  })
}

/** Restoration of a blacked-out grid: bottom-up, top-down, and the check after each block. */
export function RestorationSequence() {
  const H = 110
  const main: { id: string; col: number; title: string; lines: string[] }[] = [
    { id: 'dead', col: 0, title: 'Blackout', lines: ['no voltage', 'anywhere'] },
    { id: 'bs', col: 1, title: 'Black start', lines: ['units start alone:', 'hydro, gas, diesel,', 'battery'] },
    { id: 'crank', col: 2, title: 'Cranking path', lines: ['energise a line to', 'a big plant’s', 'auxiliaries'] },
    { id: 'grow', col: 3, title: 'Island grows', lines: ['big units restart,', 'load in small', 'blocks'] },
    { id: 'sync', col: 4, title: 'Synchronise', lines: ['islands: check', 'angle, voltage,', 'frequency'] },
    { id: 'full', col: 5, title: 'Reconnect', lines: ['to neighbours,', 'restore the rest', 'of the load'] },
  ]
  const nodes: Node[] = [
    ...main.flatMap((m) => [{ id: m.id, at: [m.col, 0] as [number, number], kind: 'block' as const, text: m.title }, ...captions(m.id, [m.col, 0], m.lines, 'above', H)]),
    { id: 'nb', at: [1, 2], kind: 'block', text: 'Healthy grid', tone: 'field' },
    ...captions('nb', [1, 2], ['a neighbour,', 'top-down'], 'below', H),
    { id: 'tie', at: [2, 2], kind: 'block', text: 'Tie lines', tone: 'field' },
    ...captions('tie', [2, 2], ['energise, take', 'first loads'], 'below', H),
    { id: 'chk', at: [3, 1], kind: 'block', text: 'Check', tone: 'current' },
    ...captions('chk', [3, 1], ['f or U out of limits?', 'shed the last block,', 'wait'], 'below', H),
  ]
  return (
    <BlockDiagram
      w={800}
      h={410}
      cell={[130, H]}
      origin={[70, 100]}
      label="A flow of six boxes from blackout to full restoration: black-start units start alone, a cranking path energises a large plant's auxiliaries, the island grows in small load blocks, islands are synchronised, then the grid is reconnected. A second branch starts from a healthy neighbouring grid, energises tie lines and joins at the synchronisation. A check box exchanges signals with the growing island after each block: shed the last block and wait, then continue once stabilised."
      nodes={nodes}
      edges={[
        { from: 'dead', to: 'bs' },
        { from: 'bs', to: 'crank' },
        { from: 'crank', to: 'grow' },
        { from: 'grow', to: 'sync' },
        { from: 'sync', to: 'full' },
        { from: 'nb', to: 'tie' },
        { from: 'tie', to: 'sync', text: 'second island', at: 0.3 },
        // the check loop is one vertical wire with an arrowhead at each end: out each block, back once stabilised
        { from: 'grow', to: 'chk', fromSide: 's', toSide: 'n', text: 'each block', at: 0.3 },
        { from: 'chk', to: 'grow', fromSide: 'n', toSide: 's', text: 'stabilised', at: 0.3 },
      ]}
    />
  )
}

/** Block a lone black-start unit can pick up for a given frequency limit. */
export function BlackStartBlock() {
  // |Δf| of the droop law, ΔP/P as a fraction (the same law as the registry's governor-droop, solved for Δf)
  const df = (R: number) => (x: number) => Math.abs(solveEquation(eq('governor-droop'), 'frequencyDeviation', { droop: R, frequency: 50, powerImbalance: x / 100, activePower: 1 }))
  return (
    <Chart
      label="Steady-state frequency deviation against the size of a load block, from 0 to 70 percent of the unit's rating: two straight lines, steeper for 5 percent droop than for 3 percent. With a limit of 1 hertz, 5 percent droop allows a block of 40 percent and 3 percent droop one of 67 percent."
      x={{ min: 0, max: 70, ticks: [0, 10, 20, 30, 40, 50, 60, 70], format: (v) => `${v} %`, unit: 'block as a share of the rating' }}
      y={{ min: 0, max: 2.2, ticks: [0, 0.5, 1, 1.5, 2], sym: 'frequencyDeviation', unit: 'Hz (magnitude)' }}
      series={[
        { fn: df(0.03), tone: 'field', sym: 'droop', legend: '= 3 %' },
        { fn: df(0.05), tone: 'current', sym: 'droop', legend: '= 5 %' },
      ]}
      hrules={[{ at: 1, label: 'assumed limit 1 Hz', tone: 'force' }]}
      marks={[
        { x: 40, y: 1, tone: 'current', label: '40 %', side: 'above' },
        { x: 66.7, y: 1, tone: 'field', label: '67 %', side: 'below' },
      ]}
    />
  )
}

// ---------- offshore DC grid ----------

function Converter({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect className="fig-element" x={x - 23} y={y - 23} width={46} height={46} />
      <path className="fig-element-line" data-qa="ignore" d={`M${x - 23} ${y + 23}L${x + 23} ${y - 23}`} />
      <T x={x - 11} y={y - 10} cls="fig-small">~</T>
      <T x={x + 11} y={y + 11} cls="fig-small">=</T>
    </g>
  )
}

function Turbine({ x, y }: { x: number; y: number }) {
  const blade = (deg: number) => {
    const a = (deg * Math.PI) / 180
    return `M${x} ${y}L${(x + 11 * Math.cos(a)).toFixed(1)} ${(y + 11 * Math.sin(a)).toFixed(1)}`
  }
  return (
    <g>
      <circle className="fig-element" cx={x} cy={y} r={14} />
      <path className="fig-element-line" data-qa="ignore" d={`${blade(-90)}${blade(30)}${blade(150)}`} />
    </g>
  )
}

/** DC cable drawn as two parallel conductors. */
function DcCable({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const vertical = x1 === x2
  const d = (o: number) => (vertical ? `M${x1 + o} ${y1}V${y2}` : `M${x1} ${y1 + o}H${x2}`)
  return (
    <g>
      <path className="fig-wire" d={d(-2.5)} style={{ stroke: 'var(--fig-field)' }} />
      <path className="fig-wire" d={d(2.5)} style={{ stroke: 'var(--fig-field)' }} />
    </g>
  )
}

/** A four-terminal offshore DC grid: two wind-farm converters, two onshore converters, six DC breakers. */
export function DcGridOffshore() {
  const xl = 190
  const xr = 570
  const yw = 120
  const yc = 320
  const dccb = (x: number, y: number, label: 'right' | 'above') => (
    <g key={`${x}-${y}`}>
      <rect className="fig-element" x={x - 7} y={y - 7} width={14} height={14} />
      <path className="fig-element-line" data-qa="ignore" d={`M${x - 4} ${y + 4}L${x + 4} ${y - 4}`} />
      {label === 'right' ? (
        <T x={x + 13} y={y} anchor="start" cls="fig-small">DCCB</T>
      ) : (
        <T x={x} y={y - 15} cls="fig-small">DCCB</T>
      )}
    </g>
  )
  return (
    <Svg w={760} h={430} label="One-line diagram of four converter stations on a DC network of plus and minus 320 kilovolts. Two offshore stations, each fed by a wind farm on a 66 kilovolt collector bus, and two onshore stations connected to a 400 kilovolt bus of grid A and of grid B. Three DC cables join them: wind farm 1 to onshore station 1 over 100 kilometres, wind farm 2 to onshore station 2 over 120 kilometres, and the two offshore stations to each other over 40 kilometres. Every cable end carries a DC circuit breaker, six in all. The offshore stations are grid-forming; onshore station 1 controls the DC voltage.">
      {/* offshore hub outline */}
      <rect data-qa="ignore" x={96} y={6} width={568} height={162} rx={14} fill="var(--accent-soft)" opacity={0.5} stroke="var(--muted)" strokeDasharray="6 4" />
      <T x={380} y={20} cls="fig-small">offshore hub</T>
      {/* wind farms: turbine, 66 kV collector bus, converter */}
      {[xl, xr].map((x, i) => (
        <g key={x}>
          <Turbine x={x} y={38} />
          <T x={x + 22} y={38} anchor="start" cls="fig-small">{`Wind farm ${i + 1}, 1 GW`}</T>
          <line className="fig-wire" x1={x} y1={52} x2={x} y2={64} />
          <rect className="fig-busbar" x={x - 40} y={64} width={80} height={5} rx={1.5} />
          <T x={x + 48} y={74} anchor="start" cls="fig-small">66 kV</T>
          <line className="fig-wire" x1={x} y1={69} x2={x} y2={yw - 23} />
          <Converter x={x} y={yw} />
        </g>
      ))}
      <T x={xl - 30} y={yw - 7} anchor="end" cls="fig-small">grid-forming</T>
      <T x={xl - 30} y={yw + 9} anchor="end" cls="fig-small">converter</T>
      <T x={xr + 30} y={yw - 7} anchor="start" cls="fig-small">grid-forming</T>
      <T x={xr + 30} y={yw + 9} anchor="start" cls="fig-small">converter</T>
      {/* onshore stations: converter, 400 kV bus */}
      {[xl, xr].map((x, i) => (
        <g key={x}>
          <Converter x={x} y={yc} />
          <line className="fig-wire" x1={x} y1={yc + 23} x2={x} y2={372} />
          <rect className="fig-busbar" x={x - 40} y={372} width={80} height={5} rx={1.5} />
          <T x={x + 48} y={375} anchor="start" cls="fig-small">{`Grid ${i === 0 ? 'A' : 'B'}, 400 kV`}</T>
          <T x={x + 30} y={yc - 8} anchor="start" cls="fig-small">{`Onshore station ${i + 1}`}</T>
          <T x={x + 30} y={yc + 8} anchor="start" cls="fig-small">1.2 GW</T>
        </g>
      ))}
      <T x={xl - 30} y={yc - 8} anchor="end" cls="fig-small">DC voltage</T>
      <T x={xl - 30} y={yc + 8} anchor="end" cls="fig-small">control</T>
      {/* DC cables, each with a DC breaker at both ends */}
      <DcCable x1={xl + 23} y1={yw} x2={xr - 23} y2={yw} />
      <DcCable x1={xl} y1={yw + 23} x2={xl} y2={yc - 23} />
      <DcCable x1={xr} y1={yw + 23} x2={xr} y2={yc - 23} />
      {dccb(xl + 50, yw, 'above')}
      {dccb(xr - 50, yw, 'above')}
      {dccb(xl, 190, 'right')}
      {dccb(xl, 260, 'right')}
      {dccb(xr, 190, 'right')}
      {dccb(xr, 260, 'right')}
      <T x={380} y={yw + 16} cls="fig-small">DC cable, 40 km</T>
      <T x={xl + 14} y={225} anchor="start" cls="fig-small">DC cable, 100 km</T>
      <T x={xr + 14} y={225} anchor="start" cls="fig-small">DC cable, 120 km</T>
      <T x={12} y={418} anchor="start" cls="fig-small">±320 kV DC (640 kV pole to pole); not to scale</T>
    </Svg>
  )
}

// ---------- AC cable reach ----------

export function HvacCableReach() {
  const U = 220e3
  const S = 380e6
  const omega = 2 * Math.PI * 50
  const Cprime = 0.18e-9 // 0.18 µF/km in F/m
  const lc = solveEquation(eq('cable-critical-length'), 'length_c', { apparentPower: S, angularSpeed: omega, capacitancePerLength: Cprime, lineVoltage: U }) / 1e3 // km
  // charging power grows linearly with length (line-charging-power): Q = S ℓ / ℓc; the active power left is S's Pythagoras
  const share = (reach: number) => (km: number) => {
    const Q = (S * km) / reach
    return (100 * solveEquation(eq('apparent-power-pythagoras'), 'activePower', { apparentPower: S, reactivePower: Math.min(Q, S) })) / S
  }
  const one = share(lc)
  const both = share(2 * lc)
  return (
    <Chart
      label="Share of the cable's rating that can carry active power, against cable length from 0 to 250 kilometres. With reactors at one end it falls from 100 percent to 82 percent at 80 kilometres and to zero at the critical length of 139 kilometres. With reactors at both ends it falls more slowly, to about 96 percent at 80 kilometres and to zero at 278 kilometres."
      x={{ min: 0, max: 250, ticks: [0, 50, 100, 150, 200, 250], sym: 'length', unit: 'km' }}
      y={{ min: 0, max: 108, ticks: [0, 25, 50, 75, 100], format: (v) => `${v}`, sym: 'activePower', unit: '% of the rating' }}
      series={[
        { fn: one, domain: [0, lc], samples: 200, tone: 'current', legend: 'reactors at one end' },
        { fn: both, domain: [0, 250], tone: 'field', dash: 'dash', legend: 'reactors at both ends' },
      ]}
      vrules={[{ at: 80 }]}
      marks={[
        { x: 80, y: one(80), tone: 'current', label: `80 km: ${Math.round(one(80))} %`, side: 'left' },
        { x: lc, y: 0, tone: 'current', label: `critical length ${Math.round(lc)} km`, side: 'above' },
      ]}
      note="220 kV cable, 380 MVA, 0.18 µF/km"
    />
  )
}

// ---------- RoCoF of an island ----------

export function IslandRocof() {
  const rocof = (dp: number) => (H: number) => solveEquation(eq('rocof'), 'frequencyRate', { frequency: 50, powerImbalance: dp, inertiaConstant: H, apparentPower: 1 })
  return (
    <Chart
      label="Initial rate of change of frequency against the inertia constant, both on logarithmic axes: two parallel straight lines falling with the inertia constant, one for a loss of 12 percent of the rating and one a third as high for a loss of 4 percent. A horizontal line at 0.5 hertz per second is crossed by the 12 percent line at an inertia constant of 6 seconds."
      x={{ min: 0.1, max: 10, log: true, sym: 'inertiaConstant', unit: 's' }}
      y={{ min: 0.1, max: 50, log: true, sym: 'frequencyRate' }}
      series={[
        { fn: rocof(0.12), tone: 'current', legend: 'loss of 12 % of the rating' },
        { fn: rocof(0.04), tone: 'field', legend: 'loss of 4 %' },
      ]}
      hrules={[{ at: 0.5, label: 'assumed limit 0.5 Hz/s', tone: 'force' }]}
      bands={[{ x: [0.1, 0.13], y: [0.1, 50], tone: 'force', opacity: 0.25 }]}
      marks={[
        { x: 6, y: 0.5, tone: 'current', label: 'H = 6 s', side: 'above' },
        { x: 2, y: rocof(0.12)(2), tone: 'current', label: 'H = 2 s: 1.5 Hz/s', side: 'right' },
      ]}
      note="shaded: the converter's own DC link, about 0.003 s, is far off the chart to the left"
    />
  )
}

// ---------- services of the machines ----------

export function MachineServices() {
  const row = (i: number, left: [string, string?], right: [string, string?]): { nodes: Node[]; edge: { from: string; to: string; text: string } } => ({
    nodes: [
      { id: `m${i}`, at: [0, i], kind: 'block', text: left[0], sub: left[1], span: 0.873 },
      { id: `c${i}`, at: [1, i], kind: 'block', text: right[0], sub: right[1], span: 0.873, tone: 'motion' },
    ],
    edge: { from: `m${i}`, to: `c${i}`, text: 'replaced by' },
  })
  const rows = [
    row(0, ['Kinetic energy of the rotor', 'inertia'], ['Energy source behind the DC link', 'and a control that shows it as inertia']),
    row(1, ['Synchronising torque', 'between rotors'], ['Angle control of grid-forming units', 'droop or virtual machine']),
    row(2, ['Fault current, 5 to 8 times rating'], ['Current limited to 1.1-1.5 times rating', 'protection and fault current redesigned']),
    row(3, ['Voltage and frequency reference', 'EMF behind a reactance'], ['Grid-forming voltage source', 'with enough of them']),
  ]
  return (
    <BlockDiagram
      w={900}
      h={360}
      cell={[440, 80]}
      origin={[230, 80]}
      label="Four rows. On the left, what a synchronous machine provides: rotor kinetic energy, synchronising torque, fault current of 5 to 8 times rating, and a voltage and frequency reference. On the right, what replaces each in an inverter-only grid: an energy source with an inertia-like control, angle control of grid-forming units, current limited to 1.1 to 1.5 times rating with redesigned protection, and grid-forming voltage sources."
      nodes={[
        { id: 'hl', at: [0, -0.65], kind: 'label', text: 'A synchronous machine gives' },
        { id: 'hr', at: [1, -0.65], kind: 'label', text: 'An inverter-only grid uses' },
        ...rows.flatMap((r) => r.nodes),
      ]}
      edges={rows.map((r) => r.edge)}
    />
  )
}

// ---------- AC against DC: cost and capability ----------

export function AcDcBreakEven() {
  // Illustrative link costs in million euros, Π = Υ + Λ ℓ (a planning model, not a law, and money is not a registry quantity):
  // AC 150 + 2.0 ℓ, DC 900 + 1.0 ℓ for an overhead link of about 6 GW; the crossing is (900 − 150) / (2.0 − 1.0) = 750 km.
  const ac = (km: number) => 150 + 2.0 * km
  const dc = (km: number) => 900 + 1.0 * km
  const be = (900 - 150) / (2.0 - 1.0)
  return (
    <Chart
      label="Total cost of an AC and of a DC link against distance from 0 to 1500 kilometres. The AC line starts at 150 million euros and rises by 2 million per kilometre; the DC line starts at 900 and rises by 1. They cross at 750 kilometres and 1650 million euros: AC is cheaper to the left and DC to the right."
      x={{ min: 0, max: 1500, ticks: [0, 250, 500, 750, 1000, 1250, 1500], sym: 'length', unit: 'km' }}
      y={{ min: 0, max: 3400, ticks: [0, 800, 1600, 2400, 3200], sym: 'totalCost', unit: 'million euros' }}
      series={[
        { fn: ac, tone: 'current', legend: 'AC link' },
        { fn: dc, tone: 'field', legend: 'DC link' },
      ]}
      bands={[
        { x: [0, be], y: [0, 3400], tone: 'current', opacity: 0.07, label: 'AC cheaper' },
        { x: [be, 1500], y: [0, 3400], tone: 'field', opacity: 0.07, label: 'DC cheaper' },
      ]}
      vrules={[{ at: be }]}
      marks={[{ x: be, y: ac(be), tone: 'force', label: `break-even ${be} km`, side: 'right' }]}
      note="assumed: terminals 150 and 900, lines 2.0 and 1.0 million euros per km"
    />
  )
}

export function AcDcCapability() {
  const UL = 765e3
  const Ux = UL / Math.sqrt(3)
  // power through a reactance of 0.3 ohm/km (times the compensation factor) at 30 degrees, in GW, capped at the thermal limit of 4 GW
  const ac = (k: number) => (km: number) => Math.min(4, solveEquation(eq('power-transfer'), 'activePower', { voltageRms_1: Ux, voltageRms_2: Ux, reactance: k * 0.3 * km, loadAngle: Math.PI / 6 }) / 1e9)
  const plain = ac(1)
  const comp = ac(0.5)
  return (
    <Chart
      label="Transmitted power against distance up to 2000 kilometres. The AC curves are flat at 4 gigawatts at short distances and then fall as one over distance: 1 gigawatt at 1000 kilometres for an uncompensated circuit, twice that with 50 percent series compensation. The DC bipole is flat at 6 gigawatts."
      x={{ min: 0, max: 2000, ticks: [0, 500, 1000, 1500, 2000], sym: 'length', unit: 'km' }}
      y={{ min: 0, max: 7.6, ticks: [0, 1, 2, 3, 4, 5, 6, 7], sym: 'activePower', unit: 'GW' }}
      series={[
        { fn: plain, domain: [50, 2000], samples: 800, tone: 'current', legend: 'AC 765 kV, one circuit, 30°' },
        { fn: comp, domain: [50, 2000], samples: 800, tone: 'current', dash: 'dash', legend: 'AC, 50 % series compensation' },
        { pts: [[0, 6], [2000, 6]], tone: 'field', legend: 'DC bipole ±800 kV' },
      ]}
      marks={[
        { x: 1000, y: plain(1000), tone: 'current', label: `1000 km: ${plain(1000).toFixed(0)} GW`, side: 'above' },
        { x: 487.5, y: 4, tone: 'current', label: 'compensated AC: thermal limit up to 490 km', side: 'above' },
      ]}
      note="AC limited by angle, DC by conductors"
    />
  )
}





