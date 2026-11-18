// Explanatory drawings added in the clarity review: one-line diagrams, circuits, timelines and computed curves.
import type { ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { simulateFrequencyEvent } from '../labs/FrequencyEvent'
import { WSCC9, angleOf, magnitudeOf, newtonRaphson } from '../labs/powerFlow'
import { AcSource, Arrow, Capacitor, CurrentSource, DcSource, Inductor, L, Resistor, Svg, Switch, T, Wire } from './kit'
import { Chart, type Tone } from './chart'
import { OneLine } from './oneline'

const eq = (id: string) => content.equation.get(id)!

function Box({ x, y, w = 120, h = 40, children, dashed = false, fill }: { x: number; y: number; w?: number; h?: number; children: ReactNode; dashed?: boolean; fill?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} className="fig-element" strokeDasharray={dashed ? '5 3' : undefined} style={fill ? { fill } : undefined} />
      <T x={x} y={y + 1} cls="fig-small">
        {children}
      </T>
    </g>
  )
}

/** Transformer symbol (two overlapping circles), horizontal, centred at (x, y). */
function Trafo({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 8} cy={y} r={13} className="fig-element-line" fill="none" />
      <circle cx={x + 8} cy={y} r={13} className="fig-element-line" fill="none" />
    </g>
  )
}

/** A bus bar (vertical thick line). */
function BusBar({ x, y, h = 40 }: { x: number; y: number; h?: number }) {
  return <line x1={x} y1={y - h / 2} x2={x} y2={y + h / 2} stroke="var(--fig-ink)" strokeWidth={5} />
}

// ---------------------------------------------------------------- Part II

/** One-line diagram with three voltage zones and one power base. */
export function PerUnitZones() {
  const y = 90
  return (
    <Svg w={640} h={200} label="A generator at 20 kV, a step-up transformer to a 400 kV line, a step-down transformer to a 63 kV load: three voltage zones, each with its own base voltage, and one base power for all">
      <AcSource x1={30} y1={y} x2={80} y2={y} />
      <Wire d={`M80 ${y} H100`} />
      <BusBar x={100} y={y} />
      <Wire d={`M100 ${y} H150`} />
      <Trafo x={170} y={y} />
      <Wire d={`M191 ${y} H230`} />
      <BusBar x={230} y={y} />
      <Wire d={`M230 ${y} H410`} />
      <BusBar x={410} y={y} />
      <Wire d={`M410 ${y} H450`} />
      <Trafo x={470} y={y} />
      <Wire d={`M491 ${y} H540`} />
      <BusBar x={540} y={y} />
      <Arrow x1={540} y1={y} x2={600} y2={y} cls="fig-current" />
      <T x={600} y={y - 10} anchor="end" cls="fig-small">
        load
      </T>
      {[
        { x0: 20, x1: 160, label: '20 kV' },
        { x0: 180, x1: 460, label: '400 kV' },
        { x0: 480, x1: 620, label: '63 kV' },
      ].map((z) => (
        <g key={z.label}>
          <rect x={z.x0} y={30} width={z.x1 - z.x0} height={110} rx={8} fill="var(--fig-field)" opacity={0.07} />
          <T x={(z.x0 + z.x1) / 2} y={160}>
            {z.label}
          </T>
        </g>
      ))}
      <L x={90} y={182} sym="baseVoltage" anchor="end" />
      <T x={96} y={186} anchor="start" cls="fig-small">
        changes at each transformer, in the ratio of its turns
      </T>
      <L x={460} y={182} sym="basePower" anchor="end" />
      <T x={466} y={186} anchor="start" cls="fig-small">
        = 100 MVA everywhere
      </T>
      <T x={320} y={20} cls="fig-small">
        line 400 kV
      </T>
    </Svg>
  )
}

/** Voltage along an open-ended line, for four lengths (Ferranti effect). */
export function FerrantiProfile() {
  const beta = solveEquation(eq('phase-constant'), 'phaseConstant', { angularSpeed: 2 * Math.PI * 50, inductancePerLength: 0.9e-6, capacitancePerLength: 12.5e-12 })
  const lengths = [200, 400, 600, 800]
  const tones = ['motion', 'field', 'current', 'force'] as const
  const curves = lengths.map((len) => {
    // The voltage at a distance x from the sending end is that of the open end times cos(β(ℓ − x)).
    const u2 = solveEquation(eq('ferranti-effect'), 'voltageRms_2', { voltageRms_1: 1, phaseConstant: beta, length: len * 1e3 })
    const pts: [number, number][] = Array.from({ length: 41 }, (_, i) => {
      const x = (len * i) / 40
      return [x, solveEquation(eq('ferranti-effect'), 'voltageRms_1', { voltageRms_2: u2, phaseConstant: beta, length: (len - x) * 1e3 })]
    })
    return { len, u2, pts }
  })
  return (
    <Chart
      w={600}
      h={280}
      label="Voltage along lines of 200, 400, 600 and 800 km open at the far end, as a fraction of the sending-end voltage: it rises towards the open end, by 2, 10, 23 and 52 percent"
      x={{ min: 0, max: 800, ticks: [0, 200, 400, 600, 800], sym: 'length', unit: 'km' }}
      y={{ min: 0.98, max: 1.6, ticks: [1, 1.1, 1.2, 1.3, 1.4, 1.5], sym: 'voltageRms', unit: 'per unit of the sending end' }}
      series={curves.map((c, k) => ({ pts: c.pts, tone: tones[k], legend: `${c.len} km: +${Math.round((c.u2 - 1) * 100)} %` }))}
      marks={curves.map((c, k) => ({ x: c.len, y: c.u2, tone: tones[k] }))}
      note="400 kV line open at its far end; the sending end is energised"
    />
  )
}

/** Instantaneous fault current (what an EMT model computes) and its RMS envelope (what a phasor model computes). */
export function EmtVsRms() {
  const p = { voltageRms: 20000 / Math.sqrt(3), subtransientReactance: 0.16, transientReactance: 0.24, synchronousReactance: 1.44, subtransientTimeConstant: 0.03, transientTimeConstant: 1.17 }
  const I = (t: number) => solveEquation(eq('sudden-short-circuit'), 'currentRms', { ...p, time: t })
  const peak = (t: number) => solveEquation(eq('rms-sine'), 'voltagePeak', { voltageRms: I(t) })
  const pk0 = peak(0)
  return (
    <Chart
      h={300}
      label="The instantaneous current after a short circuit oscillates at 50 hertz inside a decaying envelope; a phasor (RMS) model computes only the slowly decaying RMS value, one number per time step"
      x={{ min: 0, max: 0.3, ticks: [0, 0.1, 0.2, 0.3], sym: 'time', unit: 's' }}
      y={{ min: -1.1 * pk0, max: 1.1 * pk0, ticks: [-pk0, 0, pk0], format: (v) => `${Math.round(v / 1e3)}`, sym: 'current', unit: 'kA' }}
      series={[
        { fn: (t) => peak(t) * Math.sin(2 * Math.PI * 50 * t), samples: 1200, tone: 'current', width: 1.2, legend: 'instantaneous: what an EMT model computes' },
        { fn: peak, tone: 'ink', dash: 'dash', width: 1, legend: 'envelope (symmetrical part only)' },
        { fn: I, tone: 'field', width: 3, legend: 'RMS value: what a phasor model computes' },
      ]}
      note="after a short circuit at the terminals of a 20 kV generator"
    >
      {(s) => <L x={s.left + 52} y={s.top - 16} sym="currentRms" anchor="start" />}
    </Chart>
  )
}

/** The frequency after the loss of a plant, annotated. */
export function FrequencyDip() {
  const run = simulateFrequencyEvent(4, 0.05, 6, 3e9)
  const fN = 50 + run.nadir
  const fS = 50 + run.steady
  return (
    <Chart
      h={300}
      label="Frequency after the loss of 3 GW in a large area: it falls at first along a straight line set by inertia, reaches its lowest point, the nadir, after several seconds, and recovers to a settled value below 50 hertz"
      x={{ min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60], sym: 'time', unit: 's' }}
      y={{ min: 49.7, max: 50.02, ticks: [49.7, 49.8, 49.9, 50], sym: 'frequency', unit: 'Hz' }}
      series={[
        { pts: run.t.map((t, i): [number, number] => [t, run.f[i]]), tone: 'field' },
        // tangent at t = 0: the initial RoCoF
        { pts: [[0, 50], [2.5, 50 + run.rocof0 * 2.5]], tone: 'current', width: 2 },
      ]}
      hrules={[
        { at: 50, label: 'nominal' },
        { at: fS, label: `settles at ${fS.toFixed(2)} Hz: droop and load` },
      ]}
      marks={[{ x: run.tNadir, y: fN, tone: 'ink', r: 5, label: `nadir ${fN.toFixed(2)} Hz`, side: 'below' }]}
      legend="none"
    >
      {(s) => (
        <>
          <T x={s.x(run.tNadir)} y={s.y(fN) + 38} cls="fig-small">
            governors catch up
          </T>
          <L x={s.x(4)} y={s.y(49.95)} sym="frequencyRate" anchor="start" />
          <T x={s.x(4) + 34} y={s.y(49.95) + 4} anchor="start" cls="fig-small">
            set by inertia
          </T>
        </>
      )}
    </Chart>
  )
}

/** The system behind the P–V curve. */
export function TwoBusLoad() {
  return (
    <Svg w={600} h={186} label="A source of fixed voltage behind a reactance, feeding a load whose voltage depends on the power it draws">
      <AcSource x1={60} y1={130} x2={60} y2={60} />
      <Wire d="M60 60 V40 H160" />
      <Inductor x1={160} y1={40} x2={300} y2={40} />
      <Wire d="M300 40 H420 V70 M420 120 V150 H60 V130" />
      <Resistor x1={420} y1={70} x2={420} y2={120} />
      <circle className="fig-node" cx={360} cy={40} r={4} />
      <L x={38} y={95} sym="voltageRms" sub="1" anchor="end" />
      <L x={230} y={18} sym="reactance" />
      <L x={360} y={64} sym="voltageRms" sub="2" />
      <L x={440} y={95} sym="activePower" anchor="start" />
      <T x={512} y={118} anchor="middle" cls="fig-small">
        load restores its power
      </T>
      <T x={60} y={174} anchor="start" cls="fig-small">
        strong source (fixed voltage)
      </T>
    </Svg>
  )
}

/** Mode shapes: a local mode and an inter-area mode as compass plots of rotor speeds. */
export function ModeShapes() {
  const cy = 150
  const panel = (cx: number, title: string, arrows: { a: number; r: number; label: string; color: string }[]) => (
    <g>
      <circle cx={cx} cy={cy} r={100} fill="none" stroke="var(--line)" />
      <T x={cx} y={24}>
        {title}
      </T>
      {arrows.map((ar) => {
        const x = cx + ar.r * Math.cos(ar.a)
        const y = cy - ar.r * Math.sin(ar.a)
        return (
          <g key={ar.label}>
            <Arrow x1={cx} y1={cy} x2={x} y2={y} cls={ar.color} />
            <T x={cx + (ar.r + 16) * Math.cos(ar.a)} y={cy + 4 - (ar.r + 16) * Math.sin(ar.a)} cls="fig-small">
              {ar.label}
            </T>
          </g>
        )
      })}
    </g>
  )
  return (
    <Svg w={620} h={280} label="Two compass plots of a mode's shape: in a local mode one generator swings against the others nearby; in an inter-area mode a whole group of generators swings against another group">
      {panel(160, 'local mode (≈ 1–2 Hz)', [
        { a: 0.15, r: 70, label: 'G1', color: 'fig-current' },
        { a: Math.PI + 0.45, r: 20, label: 'G2', color: 'fig-field' },
        { a: Math.PI - 0.45, r: 16, label: 'G3', color: 'fig-field' },
      ])}
      {panel(460, 'inter-area mode (≈ 0.1–0.8 Hz)', [
        { a: 0.1, r: 70, label: 'A1', color: 'fig-current' },
        { a: -0.15, r: 60, label: 'A2', color: 'fig-current' },
        { a: Math.PI + 0.1, r: 65, label: 'B1', color: 'fig-field' },
        { a: Math.PI - 0.12, r: 55, label: 'B2', color: 'fig-field' },
      ])}
      <T x={310} y={268} cls="fig-small">
        arrows: amplitude and phase of each rotor's speed in the mode (right eigenvector)
      </T>
    </Svg>
  )
}

/** The WSCC 9-bus system as a one-line diagram, labelled with the Newton–Raphson solution of the lab. */
export function Wscc9OneLine() {
  const r = newtonRaphson(WSCC9)
  const v = (b: number) => `${magnitudeOf(r.V[b - 1]).toFixed(3)} ∠ ${((angleOf(r.V[b - 1]) * 180) / Math.PI).toFixed(1)}°`
  const pg = (b: number) => WSCC9.buses.find((x) => x.id === b)!
  // Classic arrangement: generators 2 and 3 at the ends of the top row, generator 1 at the bottom.
  const at: Record<number, [number, number]> = { 2: [70, 70], 7: [200, 70], 8: [320, 70], 9: [440, 70], 3: [570, 70], 5: [200, 200], 6: [440, 200], 4: [320, 300], 1: [320, 400] }
  return (
    <OneLine
      w={640}
      h={520}
      label="One-line diagram of the WSCC 9-bus system: three generators at buses 1, 2 and 3 connected through transformers to a ring of six buses, with loads at buses 5, 6 and 8, and the voltages of the power flow solution"
      buses={WSCC9.buses.map((b) => ({ id: String(b.id), at: at[b.id], name: String(b.id), info: [v(b.id)], len: 56 }))}
      elements={[
        ...WSCC9.branches.map((b) => ({ kind: b.kind === 'transformer' ? ('trafo' as const) : ('line' as const), from: String(b.from), to: String(b.to) })),
        { kind: 'gen', bus: '1', side: 's', label: 'G1, slack: 71.6 MW' },
        { kind: 'gen', bus: '2', side: 'n', label: `G2, PV: ${pg(2).pg} MW` },
        { kind: 'gen', bus: '3', side: 'n', label: `G3, PV: ${pg(3).pg} MW` },
        { kind: 'load', bus: '5', side: 's', label: '125 + j50 MVA' },
        { kind: 'load', bus: '6', side: 's', label: '90 + j30 MVA' },
        { kind: 'load', bus: '8', side: 'n', label: '100 + j35 MVA' },
      ]}
      note="voltages in per unit with their angles, from the Newton–Raphson solution · 230 kV ring, 100 MVA base"
    />
  )
}

// ---------------------------------------------------------------- Part III

/** Voltage and current during the switching of a semiconductor, and the power lost. */
export function SwitchingWaveforms() {
  // Idealised hard switching of an inductive (clamped) load, as assumed by the switching-loss equation;
  // time in arbitrary units. At turn-on the current must rise fully before the voltage can fall; at
  // turn-off the voltage must rise fully before the current can fall. Each quantity ramps linearly.
  const on0 = 1.5
  const on1 = 3
  const off0 = 6
  const off1 = 7.5
  const onMid = (on0 + on1) / 2
  const offMid = (off0 + off1) / 2
  const ramp = (a: number, b: number, t: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
  const iOf = (t: number) => ramp(on0, onMid, t) - ramp(offMid, off1, t)
  const uOf = (t: number) => 1 - ramp(onMid, on1, t) + ramp(off0, offMid, t)
  // instantaneous power = voltage times current: a triangle up to U I at each transition, nil while on or off
  const pOf = (t: number) => uOf(t) * iOf(t)
  const timeAxis = {
    min: 0,
    max: 9,
    ticks: [(on0 + on1) / 2, (off0 + off1) / 2],
    format: (v: number) => (v < 4 ? 'turn-on' : 'turn-off'),
    unit: 'time',
  }
  return (
    <div className="fig-interactive">
      <Chart
        w={620}
        h={250}
        label="During turn-on the voltage across the switch falls while the current rises; during turn-off the reverse"
        x={timeAxis}
        y={{ min: 0, max: 1.6, ticks: [0, 1], format: (v) => (v === 0 ? '0' : 'max'), sym: 'voltage' }}
        series={[
          { fn: uOf, samples: 360, tone: 'field', legend: 'voltage across the switch' },
          { fn: iOf, samples: 360, tone: 'current', dash: 'dash', legend: 'current through it' },
        ]}
        legend="tr"
      >
        {(s) => <L x={s.x(4.5)} y={s.y(1.16)} sym="current" />}
      </Chart>
      <Chart
        w={620}
        h={230}
        label="Their product, the power lost in the switch, is a triangle at each transition and almost nothing in between"
        x={timeAxis}
        y={{ min: 0, max: 1.35, ticks: [0, 1], format: (v) => (v === 0 ? '0' : 'peak'), sym: 'power' }}
        series={[{ fn: pOf, samples: 360, tone: 'current', width: 2 }]}
        marks={[
          { x: onMid, y: 1, tone: 'current', label: 'turn-on loss', side: 'left' },
          { x: offMid, y: 1, tone: 'current', label: 'turn-off loss', side: 'right' },
          { x: 4.5, y: 0, tone: 'ink', r: 3, label: 'conduction loss (small)', side: 'above' },
        ]}
        legend="none"
      >
        {(s) => (
          <path
            data-qa="ignore"
            d={`M${s.x(0)} ${s.y(0)}${Array.from({ length: 181 }, (_, k) => ` L${s.x((9 * k) / 180).toFixed(1)} ${s.y(pOf((9 * k) / 180)).toFixed(1)}`).join('')} L${s.x(9)} ${s.y(0)}Z`}
            fill="var(--fig-current)"
            fillOpacity={0.22}
          />
        )}
      </Chart>
    </div>
  )
}

/** Two-level three-phase voltage-source converter. */
export function ThreePhaseBridge() {
  const legs = [200, 320, 440]
  return (
    <Svg w={620} h={280} label="A two-level three-phase converter: a DC link with its capacitor, three legs of two switches each, and the midpoint of each leg connected through an inductor to one phase of the AC grid">
      <Wire d="M60 40 H460 M60 240 H460" />
      <DcSource x1={60} y1={240} x2={60} y2={40} />
      <Capacitor x1={120} y1={40} x2={120} y2={240} />
      {legs.map((x, k) => (
        <g key={x}>
          <Switch x1={x} y1={40} x2={x} y2={130} closed={k === 0} />
          <Switch x1={x} y1={150} x2={x} y2={240} closed={k !== 0} />
          <Wire d={`M${x} 130 V150 M${x} 140 H${x + 20}`} />
          <circle className="fig-node" cx={x} cy={140} r={3.5} />
          <Inductor x1={x + 20} y1={140} x2={x + 80} y2={140} />
          <T x={x + 92} y={144} anchor="start" cls="fig-small">
            {['a', 'b', 'c'][k]}
          </T>
        </g>
      ))}
      <L x={40} y={146} sym="voltageRms" sub="\mathrm{dc}" anchor="end" />
      <T x={300} y={268} cls="fig-small">
        each leg's midpoint swings between the rails (antiparallel diodes not drawn)
      </T>
      <T x={300} y={24} cls="fig-small">
        two switches per leg, never on together; filter inductors to the grid phases a, b, c
      </T>
    </Svg>
  )
}

/** A bipolar HVDC link. */
export function HvdcBipole() {
  return (
    <Svg w={640} h={230} label="A bipolar HVDC link: two AC grids, each with a converter station of two poles; a positive and a negative conductor between the stations, and earth electrodes at the neutral points">
      <Box x={60} y={115} w={90} h={150}>
        AC grid 1
      </Box>
      <Box x={580} y={115} w={90} h={150}>
        AC grid 2
      </Box>
      <Box x={180} y={65} w={100}>
        rectifier +
      </Box>
      <Box x={180} y={165} w={100}>
        rectifier −
      </Box>
      <Box x={460} y={65} w={100}>
        inverter +
      </Box>
      <Box x={460} y={165} w={100}>
        inverter −
      </Box>
      <Wire d="M105 65 H130 M105 165 H130 M510 65 H535 M510 165 H535" />
      <line x1={230} y1={65} x2={410} y2={65} stroke="var(--fig-current)" strokeWidth={3} />
      <line x1={230} y1={165} x2={410} y2={165} stroke="var(--fig-field)" strokeWidth={3} />
      <T x={320} y={55}>
        + pole (e.g. +500 kV)
      </T>
      <T x={320} y={185}>
        − pole (−500 kV)
      </T>
      <Wire d="M180 85 V145 M460 85 V145 M180 115 H210 V130 M460 115 H430 V130" />
      <T x={218} y={127} anchor="start" cls="fig-small">
        electrode
      </T>
      <T x={422} y={127} anchor="end" cls="fig-small">
        electrode
      </T>
      <T x={320} y={218} cls="fig-small">
        the pole currents cancel in the neutral; if one pole fails, the other carries half the power
      </T>
    </Svg>
  )
}

/** The four electrical designs of wind turbines. */
export function WindTurbineTypes() {
  const rows: { y: number; type: string; gen: string; conv: string; note: string }[] = [
    { y: 40, type: 'Type 1', gen: 'squirrel-cage generator', conv: '', note: 'fixed speed, capacitors for Q' },
    { y: 100, type: 'Type 2', gen: 'wound rotor + variable resistor', conv: '', note: 'slip range ±10 %' },
    { y: 160, type: 'Type 3', gen: 'doubly-fed (DFIG)', conv: 'rotor converter ≈ 30 %', note: 'speed range ±30 %' },
    { y: 220, type: 'Type 4', gen: 'synchronous or induction', conv: 'full converter 100 %', note: 'any speed, grid-decoupled' },
  ]
  return (
    <Svg w={640} h={260} label="Four electrical designs of wind turbines: fixed-speed squirrel cage, wound rotor with variable resistance, doubly-fed induction generator with a partial converter on the rotor, and a generator behind a full converter">
      {rows.map((r) => (
        <g key={r.type}>
          <T x={20} y={r.y + 4} anchor="start">
            {r.type}
          </T>
          <circle cx={110} cy={r.y} r={14} className="fig-element" />
          <T x={110} y={r.y + 4}>
            ✣
          </T>
          <Wire d={`M124 ${r.y} H150`} />
          <Box x={240} y={r.y} w={180} h={30}>
            {r.gen}
          </Box>
          {r.conv ? (
            <>
              <Wire d={`M330 ${r.y} H360`} />
              <Box x={440} y={r.y} w={150} h={30} dashed>
                {r.conv}
              </Box>
              <Arrow x1={515} y1={r.y} x2={560} y2={r.y} />
            </>
          ) : (
            <Arrow x1={330} y1={r.y} x2={560} y2={r.y} />
          )}
          <T x={566} y={r.y + 4} anchor="start" cls="fig-small">
            grid
          </T>
          <T x={240} y={r.y + 26} cls="fig-small">
            {r.note}
          </T>
        </g>
      ))}
    </Svg>
  )
}

const STORES: { name: string; p0: number; p1: number; t0: number; t1: number; tone: Tone }[] = [
  { name: 'supercapacitors', p0: 1e4, p1: 1e7, t0: 1, t1: 30, tone: 'field' },
  { name: 'flywheels', p0: 1e5, p1: 2e7, t0: 10, t1: 900, tone: 'field' },
  { name: 'batteries', p0: 1e3, p1: 1e9, t0: 600, t1: 4 * 3600, tone: 'current' },
  { name: 'pumped hydro', p0: 1e8, p1: 3e9, t0: 4 * 3600, t1: 30 * 3600, tone: 'motion' },
  { name: 'compressed air', p0: 1e7, p1: 1e8, t0: 2 * 3600, t1: 24 * 3600, tone: 'force' },
  { name: 'hydrogen', p0: 1e6, p1: 1e9, t0: 24 * 3600, t1: 90 * 86400, tone: 'ink' },
]

/** Storage technologies by power and duration (indicative). */
export function StorageMap() {
  const day = 86400
  return (
    <Chart
      w={640}
      h={320}
      label="Storage technologies placed by power, from kilowatts to gigawatts, and by discharge duration, from seconds to months: supercapacitors and flywheels for seconds to minutes, batteries for minutes to hours, pumped hydro and compressed air for hours to a day, hydrogen for days to seasons"
      x={{
        min: 1,
        max: 1e7,
        log: true,
        ticks: [1, 60, 3600, day, 30 * day],
        format: (v) => ({ 1: '1 s', 60: '1 min', 3600: '1 h', [day]: '1 day', [30 * day]: '1 month' })[v] ?? '',
        unit: 'discharge duration at rated power (indicative ranges)',
      }}
      y={{ min: 1e3, max: 1e10, log: true, ticks: [1e3, 1e6, 1e9], format: (v) => ({ 1e3: '1 kW', 1e6: '1 MW', 1e9: '1 GW' })[v] ?? '', sym: 'activePower' }}
      bands={STORES.map((s) => ({ x: [s.t0, s.t1], y: [s.p0, s.p1], tone: s.tone, label: s.name, opacity: 0.2 }))}
      legend="none"
    />
  )
}

/** RoCoF against the share of converter-connected generation. */
export function InertiaShare() {
  const S = 3e11
  const rocofAt = (share: number) => {
    const H = solveEquation(eq('system-inertia'), 'inertiaConstant', { inertiaConstant_1: 5, apparentPower_1: S * (1 - share), inertiaConstant_2: 0, apparentPower_2: S * share })
    return Math.abs(solveEquation(eq('rocof'), 'frequencyRate', { frequency: 50, powerImbalance: -3e9, inertiaConstant: H, apparentPower: S }))
  }
  return (
    <Chart
      w={600}
      h={280}
      label="The initial rate of change of frequency after losing 3 gigawatts in a 300 gigavoltampere area grows slowly while converters supply less than half the power, then steeply: at 90 percent it is ten times its value with synchronous machines only"
      x={{ min: 0, max: 0.9, ticks: [0, 0.2, 0.4, 0.6, 0.8], format: (v) => `${Math.round(v * 100)} %`, unit: 'share of converter-connected generation (no inertia)' }}
      y={{ min: 0, max: 0.7, ticks: [0, 0.2, 0.4, 0.6], sym: 'frequencyRate', unit: 'Hz/s' }}
      series={[{ fn: rocofAt, samples: 90, tone: 'current' }]}
      marks={[0, 0.5, 0.8].map((s) => ({ x: s, y: rocofAt(s), tone: 'ink' as const, label: s === 0 ? undefined : `${Math.round(s * 100)} %: ${rocofAt(s).toFixed(2)} Hz/s`, side: s > 0.7 ? ('left' as const) : ('above' as const) }))}
      legend="none"
      note="H = 5 s for the machines, 3 GW lost in a 300 GVA area"
    >
      {(s) => (
        <T x={s.x(0) + 10} y={s.y(rocofAt(0)) - 14} anchor="start" cls="fig-small">
          {`0 %: ${rocofAt(0).toFixed(2)} Hz/s`}
        </T>
      )}
    </Chart>
  )
}

/** The hierarchy of voltage control. */
export function VoltageHierarchy() {
  const levels = [
    { y: 50, name: 'tertiary', what: 'operator sets the voltage plan: targets at pilot buses', when: '15 min – hours' },
    { y: 120, name: 'secondary', what: 'regional controller shares reactive power among plants', when: '≈ 1 min' },
    { y: 190, name: 'primary', what: 'each AVR, SVC, STATCOM or converter holds its own terminal', when: '< 1 s' },
  ]
  return (
    <Svg w={700} h={240} label="Three levels of voltage control: primary at each unit within a second, secondary in a region within about a minute, tertiary set by the operator over a quarter of an hour or more">
      {levels.map((l, k) => (
        <g key={l.name}>
          <rect x={30 + k * 30} y={l.y - 22} width={640 - k * 60} height={44} rx={8} className="fig-element" />
          <T x={45 + k * 30} y={l.y + 4} anchor="start">
            {l.name}
          </T>
          <T x={150 + k * 30} y={l.y + 4} anchor="start" cls="fig-small">
            {l.what}
          </T>
          <T x={660 - k * 30} y={l.y + 4} anchor="end" cls="fig-small">
            {l.when}
          </T>
          {k < 2 && <Arrow x1={240} y1={l.y + 22} x2={240} y2={l.y + 48} />}
        </g>
      ))}
    </Svg>
  )
}

/** Distance protection zones along two lines. */
export function DistanceZones() {
  const A = 60
  const B = 320
  const C = 580
  return (
    <Svg w={640} h={220} label="Distance protection at station A: zone 1 covers about 80 percent of line A–B and trips at once; zone 2 reaches past B into the next line with a delay; zone 3 covers the next line as a back-up with a longer delay">
      <Wire d={`M${A} 160 H${C}`} />
      {[A, B, C].map((x, k) => (
        <g key={x}>
          <line x1={x} y1={140} x2={x} y2={180} stroke="var(--fig-ink)" strokeWidth={5} />
          <T x={x} y={200}>
            {['A', 'B', 'C'][k]}
          </T>
        </g>
      ))}
      <rect x={A + 6} y={150} width={14} height={20} className="fig-element" />
      <T x={A + 13} y={135} cls="fig-small">
        relay
      </T>
      {[
        { reach: 0.8 * (B - A), y: 110, label: 'zone 1: ≈ 80 % of A–B, instantaneous', color: 'var(--fig-current)' },
        { reach: 1.2 * (B - A), y: 75, label: 'zone 2: ≈ 120 %, delayed ≈ 0.3–0.4 s', color: 'var(--fig-motion)' },
        { reach: (B - A) + 1.2 * (C - B), y: 40, label: 'zone 3: back-up for the next line, ≈ 1 s', color: 'var(--fig-field)' },
      ].map((z) => (
        <g key={z.label}>
          <rect x={A} y={z.y - 12} width={z.reach} height={22} rx={6} fill={z.color} opacity={0.25} />
          <T x={A + 8} y={z.y + 4} anchor="start" cls="fig-small">
            {z.label}
          </T>
        </g>
      ))}
    </Svg>
  )
}

/** Synchrophasor system architecture. */
export function PmuArchitecture() {
  return (
    <Svg w={640} h={250} label="PMUs in several substations take their time from satellites, stamp each phasor, and stream it to a phasor data concentrator, which aligns the measurements by time stamp and feeds applications in the control centre">
      <T x={320} y={24} cls="fig-small">
        satellite time (GPS, Galileo): about 1 µs everywhere
      </T>
      {[110, 320, 530].map((x, k) => (
        <g key={x}>
          <Arrow x1={320} y1={32} x2={x} y2={70} cls="fig-field" />
          <Box x={x} y={95} w={150} h={46}>
            {`PMU, substation ${['A', 'B', 'C'][k]}`}
          </Box>
          <Arrow x1={x} y1={118} x2={320} y2={160} />
        </g>
      ))}
      <Box x={320} y={180} w={220} h={36}>
        phasor data concentrator
      </Box>
      <Arrow x1={320} y1={198} x2={320} y2={218} />
      <T x={320} y={236} cls="fig-small">
        oscillation monitoring · state estimation · islanding detection · post-event analysis
      </T>
      <T x={560} y={150} anchor="middle" cls="fig-small">
        up to 50–100 frames/s
      </T>
    </Svg>
  )
}

/** Total vector error: the true phasor, the 1 % circle and a measured phasor. */
export function TveCircle() {
  const cx = 120
  const cy = 140
  const R = 320
  const tip = [cx + R, cy] as const
  const rc = 60 // circle drawn much larger than 1 % of R, for legibility
  const phi = 0.12
  const meas = [cx + R * Math.cos(phi), cy - R * Math.sin(phi)] as const
  return (
    <Svg w={640} h={240} label="The true phasor and, around its tip, a circle whose radius is 1 percent of its length; a measured phasor whose tip falls inside the circle meets the standard. A pure phase error moves the tip along an arc">
      <circle cx={tip[0]} cy={tip[1]} r={rc} fill="var(--fig-field)" opacity={0.12} stroke="var(--fig-field)" />
      <Arrow x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} />
      <Arrow x1={cx} y1={cy} x2={meas[0]} y2={meas[1]} cls="fig-current" />
      <path d={`M${cx + 120} ${cy} A120 120 0 0 0 ${cx + 120 * Math.cos(phi)} ${cy - 120 * Math.sin(phi)}`} fill="none" stroke="var(--fig-ink)" />
      <L x={cx + 136} y={cy - 6} sym="phaseAngle" anchor="start" />
      <T x={tip[0] + rc + 8} y={cy + 4} anchor="start" cls="fig-small">
        true phasor
      </T>
      <T x={cx + 230} y={cy - 38} cls="fig-small">
        measured
      </T>
      <L x={tip[0]} y={cy - rc - 14} sym="totalVectorError" />
      <T x={tip[0]} y={cy + rc + 18} cls="fig-small">
        tolerance circle (radius 1 %, drawn enlarged)
      </T>
    </Svg>
  )
}

/** Station bus and process bus of a digital substation. */
export function SubstationBuses() {
  return (
    <Svg w={760} h={300} label="Three levels of a digital substation: at the top the station level with the operator interface and the gateway to the control centre; the station bus; the bay level with protection and control devices; the process bus; and the process level with merging units next to the instrument transformers and breaker interfaces">
      <Box x={200} y={35} w={150}>
        operator interface
      </Box>
      <Box x={440} y={35} w={150}>
        gateway to control centre
      </Box>
      <line x1={60} y1={80} x2={600} y2={80} stroke="var(--fig-field)" strokeWidth={4} />
      <T x={614} y={76} anchor="start" cls="fig-small">
        station bus
      </T>
      <T x={614} y={92} anchor="start" cls="fig-small">
        MMS reports, GOOSE
      </T>
      {[150, 320, 490].map((x, k) => (
        <g key={x}>
          <Wire d={`M${x} 80 V105`} />
          <Box x={x} y={125} w={140}>
            {['protection relay', 'bay controller', 'protection relay'][k]}
          </Box>
          <Wire d={`M${x} 145 V170`} />
        </g>
      ))}
      <Wire d="M200 55 V80 M440 55 V80" />
      <line x1={60} y1={170} x2={600} y2={170} stroke="var(--fig-current)" strokeWidth={4} />
      <T x={614} y={166} anchor="start" cls="fig-small">
        process bus
      </T>
      <T x={614} y={182} anchor="start" cls="fig-small">
        sampled values (4 kHz
      </T>
      <T x={614} y={198} anchor="start" cls="fig-small">
        at 50 Hz), GOOSE trips
      </T>
      {[150, 320, 490].map((x, k) => (
        <g key={`p${x}`}>
          <Wire d={`M${x} 170 V195`} />
          <Box x={x} y={215} w={140}>
            {['merging unit', 'breaker I/O unit', 'merging unit'][k]}
          </Box>
          <Wire d={`M${x} 235 V255`} />
          <T x={x} y={275} cls="fig-small">
            {['CT and VT', 'circuit breaker', 'CT and VT'][k]}
          </T>
        </g>
      ))}
      <T x={30} y={125} anchor="start" cls="fig-small">
        bay
      </T>
      <T x={30} y={215} anchor="start" cls="fig-small">
        process
      </T>
    </Svg>
  )
}

/** Impedance-based view: a converter (Norton) against the grid (Thévenin). */
export function ImpedanceView() {
  return (
    <Svg w={620} h={230} label="A converter drawn as a current source with its own output impedance in parallel, connected to the grid drawn as a voltage source behind its impedance. Stability depends on the ratio of the two impedances across frequency">
      <CurrentSource x1={80} y1={170} x2={80} y2={70} />
      <Wire d="M80 70 V50 H200 M80 170 V190 H200" />
      <Resistor x1={200} y1={50} x2={200} y2={190} />
      <Wire d="M200 50 H320" />
      <Inductor x1={320} y1={50} x2={440} y2={50} />
      <Wire d="M440 50 H520 V95 M520 145 V190 H200" />
      <AcSource x1={520} y1={145} x2={520} y2={95} />
      <L x={186} y={124} sym="impedance" sub="\mathrm{c}" anchor="end" />
      <L x={380} y={26} sym="impedance" sub="\mathrm{g}" />
      <T x={120} y={215} cls="fig-small">
        converter: current source with its control
      </T>
      <T x={470} y={215} cls="fig-small">
        grid: Thévenin equivalent
      </T>
      <T x={345} y={120} cls="fig-small">
        stable if Z_g / Z_c meets the Nyquist criterion
      </T>
      <T x={345} y={136} cls="fig-small">
        (a weak grid has a large Z_g)
      </T>
    </Svg>
  )
}

/** Series-compensated connection and the frequencies involved in sub-synchronous resonance. */
export function SsrSystem() {
  const fer = solveEquation(eq('series-compensation-resonance'), 'frequency_er', { frequency: 50, capacitiveReactance: 50, inductiveReactance: 100 })
  const x0 = 60
  const x1 = 580
  const xs = (f: number) => x0 + ((x1 - x0) * f) / 60
  const ya = 200
  const torsional = [15.7, 20.2, 25.5, 32.3]
  return (
    <Svg w={640} h={260} label="A generator, a transformer, a line and a series capacitor feeding a strong grid; below, a frequency axis from 0 to 60 hertz showing the electrical resonance near 35 hertz, its complement near 15 hertz seen by the rotor, and the torsional modes of the shaft">
      <AcSource x1={60} y1={80} x2={60} y2={30} />
      <Wire d="M60 30 V20 H100" />
      <Inductor x1={100} y1={20} x2={220} y2={20} />
      <Wire d="M220 20 H260" />
      <Capacitor x1={260} y1={20} x2={300} y2={20} />
      <Wire d="M300 20 H360" />
      <T x={380} y={24} anchor="start" cls="fig-small">
        strong grid
      </T>
      <L x={160} y={48} sym="inductiveReactance" />
      <L x={280} y={48} sym="capacitiveReactance" />
      <T x={170} y={88} cls="fig-small">
        generator + transformer + line
      </T>
      <T x={335} y={88} cls="fig-small">
        series capacitor (50 %)
      </T>
      <Arrow x1={x0} y1={ya} x2={x1 + 20} y2={ya} />
      {[0, 10, 20, 30, 40, 50, 60].map((f) => (
        <T key={f} x={xs(f)} y={ya + 18} cls="fig-small">
          {`${f}`}
        </T>
      ))}
      <T x={x1 + 20} y={ya + 34} anchor="end" cls="fig-small">
        Hz
      </T>
      {torsional.map((f) => (
        <line key={f} x1={xs(f)} y1={ya - 30} x2={xs(f)} y2={ya} stroke="var(--fig-motion)" strokeWidth={3} />
      ))}
      <T x={xs(24)} y={ya - 38} cls="fig-small">
        shaft torsional modes
      </T>
      <line x1={xs(fer)} y1={ya - 90} x2={xs(fer)} y2={ya} stroke="var(--fig-current)" strokeWidth={3} />
      <T x={xs(fer) + 4} y={ya - 94} anchor="start" cls="fig-small">
        {`electrical resonance ${fer.toFixed(1)} Hz`}
      </T>
      <line x1={xs(50 - fer)} y1={ya - 55} x2={xs(50 - fer)} y2={ya} stroke="var(--fig-current)" strokeWidth={3} strokeDasharray="4 3" />
      <T x={xs(50 - fer) - 4} y={ya - 58} anchor="end" cls="fig-small">
        {`seen by the rotor ${(50 - fer).toFixed(1)} Hz`}
      </T>
      <line x1={xs(50)} y1={ya - 70} x2={xs(50)} y2={ya} stroke="var(--fig-ink)" strokeWidth={2} />
      <T x={xs(50)} y={ya - 78} cls="fig-small">
        50 Hz
      </T>
    </Svg>
  )
}

const BLACKOUTS: { year: number; label: string; kind: string }[] = [
  { year: 1965, label: 'Northeast US', kind: 'cascade' },
  { year: 1977, label: 'New York', kind: 'cascade' },
  { year: 1978, label: 'France', kind: 'voltage' },
  { year: 1996, label: 'WSCC', kind: 'oscillation' },
  { year: 2003, label: 'N. America', kind: 'cascade' },
  { year: 2003.6, label: 'Italy', kind: 'cascade' },
  { year: 2006, label: 'Europe split', kind: 'frequency' },
  { year: 2012, label: 'India', kind: 'cascade' },
  { year: 2016, label: 'S. Australia', kind: 'frequency' },
  { year: 2019, label: 'Great Britain', kind: 'frequency' },
  { year: 2021, label: 'Texas', kind: 'supply' },
  { year: 2025, label: 'Iberia', kind: 'voltage' },
]
const KIND_COLOR: Record<string, string> = { cascade: 'var(--fig-ink)', voltage: 'var(--fig-current)', oscillation: 'var(--fig-motion)', frequency: 'var(--fig-field)', supply: 'var(--fig-force)' }

/** Timeline of the major blackouts, coloured by the main mechanism. */
export function BlackoutTimeline() {
  const x0 = 40
  const x1 = 600
  const ax = 150 // y of the time axis
  const xs = (y: number) => x0 + ((x1 - x0) * (y - 1960)) / 68
  // Each label goes on the first level, above or below the axis (centred, or hanging to one side of its stem),
  // where it crosses no stem and no other label.
  const levels = [30, 60, 90, 120]
  type Spot = { up: boolean; lv: number; anchor: 'start' | 'middle' | 'end' }
  const placed: { span: [number, number]; x: number; up: boolean; lv: number }[] = []
  const spots: Spot[] = BLACKOUTS.map((b, k) => {
    const x = xs(b.year)
    const w = b.label.length * 6.6
    const spanOf = (a: Spot['anchor']): [number, number] => (a === 'start' ? [x - 3, x + w] : a === 'end' ? [x - w, x + 3] : [x - w / 2, x + w / 2])
    const inside = (v: number, [a, b2]: [number, number]) => v > a - 3 && v < b2 + 3
    const fits = (s: Spot) => {
      const span = spanOf(s.anchor)
      return placed.every((p) => p.up !== s.up || (!(p.lv === s.lv && span[0] < p.span[1] + 4 && span[1] > p.span[0] - 4) && !(s.lv >= p.lv && inside(x, p.span)) && !(p.lv >= s.lv && inside(p.x, span))))
    }
    const order: Spot['anchor'][] = ['middle', 'end', 'start']
    const sides = k % 2 === 0 ? [true, false] : [false, true]
    let pick: Spot | undefined
    for (let lv = 0; lv < levels.length && !pick; lv++) for (const up of sides) for (const anchor of order) if (!pick && fits({ up, lv, anchor })) pick = { up, lv, anchor }
    const spot = pick ?? { up: sides[0], lv: levels.length - 1, anchor: 'middle' as const }
    placed.push({ span: spanOf(spot.anchor), x, up: spot.up, lv: spot.lv })
    return spot
  })
  return (
    <Svg w={640} h={300} label="A timeline of major blackouts from 1965 to 2025, coloured by their dominant mechanism: cascading overloads, voltage collapse or overvoltage, oscillations, frequency collapse, and lack of supply in extreme weather">
      <Arrow x1={x0} y1={ax} x2={x1 + 20} y2={ax} />
      {[1970, 1980, 1990, 2000, 2010, 2020].map((y) => (
        <T key={y} x={xs(y)} y={ax + 18} cls="fig-small">
          {String(y)}
        </T>
      ))}
      {BLACKOUTS.map((b, k) => {
        const { up, lv, anchor } = spots[k]
        // labels below the axis start under the year ticks
        const y = up ? ax - levels[lv] : ax + 20 + levels[lv] + 8
        return (
          <g key={b.label}>
            <line x1={xs(b.year)} y1={ax} x2={xs(b.year)} y2={y + (up ? 6 : -12)} stroke={KIND_COLOR[b.kind]} />
            <circle cx={xs(b.year)} cy={ax} r={5} fill={KIND_COLOR[b.kind]} />
            <T x={xs(b.year) + (anchor === 'start' ? -3 : anchor === 'end' ? 3 : 0)} y={y} anchor={anchor} cls="fig-small">
              {b.label}
            </T>
          </g>
        )
      })}
      {Object.entries(KIND_COLOR).map(([k, c], i) => (
        <T key={k} x={40 + i * 120} y={290} anchor="start" cls="fig-small">
          <tspan fill={c}>● </tspan>
          {k}
        </T>
      ))}
    </Svg>
  )
}

