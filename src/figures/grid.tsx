// Part III drawings: appliance powers, voltage levels, a transmission grid, a distribution feeder.
import { AcSource, Inductor, L, MidArrow, Svg, T, Wire } from './kit'

/** Typical power of household appliances, on a logarithmic scale. */
export function AppliancePowers() {
  const items: [string, number][] = [
    ['standby (each device)', 1],
    ['LED lamp', 8],
    ['phone charger', 10],
    ['laptop', 50],
    ['television', 100],
    ['fridge (running)', 150],
    ['washing machine (heating)', 2000],
    ['kettle', 2200],
    ['heat pump', 2500],
    ['oven', 3000],
    ['electric-car charger', 7400],
    ['induction hob (all zones)', 7400],
    ['instant electric shower', 9000],
  ]
  const x0 = 210
  const x1 = 620
  const decades = 4 // 1 W to 10 kW
  const xs = (p: number) => x0 + ((x1 - x0) * Math.log10(p)) / decades
  const row = 22
  const y0 = 40
  return (
    <Svg w={700} h={y0 + items.length * row + 50} label="Bar chart of the typical power of household appliances on a logarithmic scale, from about one watt for standby to about ten kilowatts for an electric shower">
      {[1, 10, 100, 1000, 10000].map((p) => (
        <g key={p}>
          <line className="fig-axis" x1={xs(p)} y1={y0 - 10} x2={xs(p)} y2={y0 + items.length * row} />
          <T x={xs(p)} y={y0 - 20} cls="fig-small">
            {p >= 1000 ? `${p / 1000} kW` : `${p} W`}
          </T>
        </g>
      ))}
      {items.map(([name, p], k) => (
        <g key={name}>
          <T x={x0 - 8} y={y0 + k * row + row / 2} anchor="end" cls="fig-small">
            {name}
          </T>
          <rect x={x0} y={y0 + k * row + 4} width={Math.max(2, xs(p) - x0)} height={row - 8} rx={3} fill={p >= 1000 ? 'var(--fig-current)' : 'var(--fig-field)'} opacity={0.75} />
        </g>
      ))}
      <L x={x1 + 46} y={y0 - 20} sym="power" anchor="start" />
      <T x={(x0 + x1) / 2} y={y0 + items.length * row + 26} cls="fig-small">
        typical power while running (logarithmic scale: each grid line is ten times the previous one)
      </T>
    </Svg>
  )
}

function Tx({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 7} cy={y} r={11} className="fig-element" fill="none" />
      <circle cx={x + 7} cy={y} r={11} className="fig-element" fill="none" />
    </g>
  )
}

function House({ x, y }: { x: number; y: number }) {
  return <path className="fig-element" d={`M${x - 11} ${y + 11} V${y - 3} L${x} ${y - 13} L${x + 11} ${y - 3} V${y + 11} Z`} />
}

/** From the generator to the socket: the voltage levels of a power system. */
export function VoltageLevels() {
  const y = 60
  const stages: { x: number; level: string; eu: string; us: string; who: [string, string] }[] = [
    { x: 80, level: 'generator', eu: '10–27 kV', us: '', who: ['power plant', ''] },
    { x: 250, level: 'transmission (EHV)', eu: '400 kV (225 kV)', us: '345–765 kV', who: ['large plants,', 'interconnections'] },
    { x: 430, level: 'sub-transmission (HV)', eu: '63–150 kV', us: '69–138 kV', who: ['large industry,', 'wind farms'] },
    { x: 610, level: 'distribution (MV)', eu: '10–33 kV (20 kV)', us: '4–35 kV', who: ['factories, towns,', 'solar parks'] },
    { x: 790, level: 'low voltage (LV)', eu: '400/230 V', us: '120/240 V', who: ['homes, shops', ''] },
  ]
  const tx = [165, 340, 520, 700]
  return (
    <Svg w={880} h={270} label="A chain from a generator through step-up and step-down transformers: extra-high-voltage transmission, high-voltage sub-transmission, medium-voltage distribution and low voltage to the homes">
      <AcSource x1={50} y1={y} x2={110} y2={y} />
      <line className="fig-wire" x1={110} y1={y} x2={tx[0] - 18} y2={y} />
      <line className="fig-wire-thick" x1={tx[0] + 18} y1={y} x2={tx[1] - 18} y2={y} />
      <line className="fig-wire" x1={tx[1] + 18} y1={y} x2={tx[2] - 18} y2={y} strokeWidth={2.5} />
      <line className="fig-wire" x1={tx[2] + 18} y1={y} x2={tx[3] - 18} y2={y} />
      <line className="fig-wire" x1={tx[3] + 18} y1={y} x2={775} y2={y} />
      {tx.map((x) => (
        <Tx key={x} x={x} y={y} />
      ))}
      <House x={800} y={y} />
      <MidArrow x={250} y={y} angle={0} cls="fig-current" size={8} />
      {stages.map((s) => (
        <g key={s.level}>
          <T x={s.x} y={y + 40} cls="fig-small">
            {s.level}
          </T>
          <T x={s.x} y={y + 62}>
            {s.eu}
          </T>
          {s.us && (
            <T x={s.x} y={y + 84} cls="fig-small">
              N. America: {s.us}
            </T>
          )}
          <T x={s.x} y={y + 112} cls="fig-small">
            {s.who[0]}
          </T>
          {s.who[1] && (
            <T x={s.x} y={y + 128} cls="fig-small">
              {s.who[1]}
            </T>
          )}
        </g>
      ))}
      <L x={430} y={22} sym="lineVoltage" />
      <T x={440} y={250} cls="fig-small">
        each pair of circles is a transformer; a higher voltage carries the same power with less current and less loss
      </T>
    </Svg>
  )
}

/** A meshed transmission grid: substations, lines, plants, an interconnector. */
export function TransmissionMesh() {
  const subs: Record<string, [number, number]> = {
    A: [110, 80],
    B: [270, 60],
    C: [440, 90],
    D: [150, 220],
    E: [320, 200],
    F: [480, 240],
  }
  const lines: [string, string][] = [
    ['A', 'B'], ['B', 'C'], ['A', 'D'], ['B', 'E'], ['C', 'F'], ['D', 'E'], ['E', 'F'], ['A', 'E'],
  ]
  return (
    <Svg w={620} h={345} label="A meshed transmission grid: six substations connected by lines forming loops, two power plants, a link to a neighbouring country and transformers to the distribution networks">
      {lines.map(([a, b]) => (
        <line key={a + b} className="fig-wire" x1={subs[a][0]} y1={subs[a][1]} x2={subs[b][0]} y2={subs[b][1]} strokeWidth={2.5} />
      ))}
      <line className="fig-wire" x1={440} y1={90} x2={590} y2={50} strokeDasharray="7 5" strokeWidth={2.5} />
      <T x={585} y={36} anchor="end" cls="fig-small">
        interconnector to a neighbour
      </T>
      {Object.entries(subs).map(([k, [x, y]]) => (
        <g key={k}>
          <rect x={x - 12} y={y - 12} width={24} height={24} rx={4} className="fig-element" />
          <T x={x} y={y}>
            {k}
          </T>
        </g>
      ))}
      {[
        [110, 80, 40, 40],
        [480, 240, 560, 290],
      ].map(([x, y, gx, gy], k) => (
        <g key={k}>
          <line className="fig-wire" x1={x} y1={y} x2={gx} y2={gy} />
          <circle cx={gx} cy={gy} r={14} className="fig-element" />
          <T x={gx} y={gy}>
            G
          </T>
        </g>
      ))}
      {[
        [150, 220],
        [320, 200],
      ].map(([x, y], k) => (
        <g key={k}>
          <line className="fig-wire" x1={x} y1={y + 12} x2={x} y2={y + 42} />
          <Tx x={x} y={y + 54} />
          <MidArrow x={x} y={y + 80} angle={Math.PI / 2} cls="fig-current" size={7} />
          <T x={x} y={y + 98} cls="fig-small">
            to distribution
          </T>
        </g>
      ))}
      <T x={300} y={14} cls="fig-small">
        loops: if one line trips, the power finds another path (the N−1 rule)
      </T>
    </Svg>
  )
}

/** A medium-voltage feeder from a primary substation down to the houses. */
export function DistributionFeeder() {
  return (
    <Svg w={780} h={340} label="A primary substation feeds medium-voltage feeders; two feeders form a loop with a normally open switch; secondary substations step down to low voltage for houses, one with rooftop solar panels">
      <Inductor x1={60} y1={40} x2={60} y2={100} />
      <T x={84} y={70} anchor="start" cls="fig-small">
        HV/MV primary substation
      </T>
      <line className="fig-wire-thick" x1={30} y1={110} x2={110} y2={110} />
      <Wire d="M50 110 V200 H200 M90 110 V150 H600 M70 110 V270 H600" />
      <MidArrow x={150} y={150} angle={0} cls="fig-current" size={7} />
      <MidArrow x={150} y={270} angle={0} cls="fig-current" size={7} />
      <MidArrow x={150} y={200} angle={0} cls="fig-current" size={7} />
      <L x={150} y={130} sym="current" />
      {/* normally open point joining two feeders */}
      <Wire d="M600 150 V196 M600 224 V270" />
      <line className="fig-wire" x1={600} y1={196} x2={616} y2={218} />
      <T x={622} y={210} anchor="start" cls="fig-small">
        normally open point
      </T>
      {[260, 420].map((x) => (
        <g key={x}>
          <Wire d={`M${x} 150 V172`} />
          <Tx x={x} y={184} />
          <Wire d={`M${x} 196 V214 H${x + 90}`} />
          <House x={x + 30} y={228} />
          <House x={x + 60} y={228} />
          <House x={x + 90} y={228} />
        </g>
      ))}
      <rect x={499} y={207} width={22} height={5} fill="var(--fig-field)" transform="rotate(-38 510 210)" />
      <T x={480} y={262} cls="fig-small">
        houses, one with rooftop solar
      </T>
      <T x={360} y={315} cls="fig-small">
        feeders run radially from the substation; loops are closed only to restore supply after a fault
      </T>
      <T x={340} y={130} cls="fig-small">
        20 kV feeder (MV)
      </T>
      <T x={320} y={262} cls="fig-small">
        400/230 V (LV)
      </T>
    </Svg>
  )
}
