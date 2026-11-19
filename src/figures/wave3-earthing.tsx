// Part III, neutral earthing and earth-fault protection pages: the four ways of earthing a neutral, the phasors of an
// earth fault in an isolated network, the Petersen coil, the measurement of the residual quantities and the 67N
// characteristic. The Petersen figure is a Chart whose numbers come from the equation registry (solveEquation); the
// others are hand drawn with the kit, because no layout component draws a schematic with windings and phasors.
import { createContext, useContext, type ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Chart } from './chart'
import { Capacitor as KCapacitor, Inductor as KInductor, L as KL, MidArrow as KMidArrow, Svg, T as KT, Wire as KWire } from './kit'


// Panels are positioned by an offset that every element below adds to its own coordinates (no SVG transform: the layout
// check tests strokes in their own coordinate system, which a transform would shift against the labels).
const Off = createContext<[number, number]>([0, 0])
function Panel({ ox, oy, children }: { ox: number; oy: number; children: ReactNode }) {
  const [px, py] = useContext(Off)
  return <Off.Provider value={[px + ox, py + oy]}>{children}</Off.Provider>
}
/** Shift an SVG path made of absolute M, L, H, V commands (relative arcs are kept as they are). */
function shiftPath(d: string, dx: number, dy: number) {
  return d.replace(/([MLHVAZmlhvaz])([^MLHVAZmlhvaz]*)/g, (_, c: string, args: string) => {
    const n = args.match(/-?\d*\.?\d+/g)?.map(Number) ?? []
    let out: number[] = n
    if (c === 'M' || c === 'L') out = n.map((v, i) => v + (i % 2 === 0 ? dx : dy))
    else if (c === 'H') out = n.map((v) => v + dx)
    else if (c === 'V') out = n.map((v) => v + dy)
    return c + out.join(' ')
  })
}
const useO = () => useContext(Off)
const Wire = ({ d }: { d: string }) => {
  const [dx, dy] = useO()
  return <KWire d={shiftPath(d, dx, dy)} />
}
const Pth = ({ d, ...r }: { d: string; fill?: string; stroke?: string; strokeWidth?: number; strokeDasharray?: string; opacity?: number; 'data-qa'?: string }) => {
  const [dx, dy] = useO()
  return <path d={shiftPath(d, dx, dy)} {...r} />
}
const Circ = ({ cx, cy, ...r }: { cx: number; cy: number; r: number; fill?: string; stroke?: string; strokeWidth?: number; className?: string }) => {
  const [dx, dy] = useO()
  return <circle cx={cx + dx} cy={cy + dy} {...r} />
}
const Ell = ({ cx, cy, ...r }: { cx: number; cy: number; rx: number; ry: number; fill?: string; stroke?: string; strokeWidth?: number }) => {
  const [dx, dy] = useO()
  return <ellipse cx={cx + dx} cy={cy + dy} {...r} />
}
const Rect = ({ x, y, ...r }: { x: number; y: number; width: number; height: number; rx?: number; className?: string; fill?: string; stroke?: string; strokeWidth?: number; strokeDasharray?: string; 'data-qa'?: string }) => {
  const [dx, dy] = useO()
  return <rect x={x + dx} y={y + dy} {...r} />
}
const T = ({ x, y, ...r }: { x: number; y: number; anchor?: 'start' | 'middle' | 'end'; cls?: string; children: ReactNode }) => {
  const [dx, dy] = useO()
  return <KT x={x + dx} y={y + dy} {...r} />
}
const L = ({ x, y, ...r }: { x: number; y: number; sym: string; sub?: string; anchor?: 'start' | 'middle' | 'end' }) => {
  const [dx, dy] = useO()
  return <KL x={x + dx} y={y + dy} {...r} />
}
type Two = { x1: number; y1: number; x2: number; y2: number }
const two = (C: typeof KInductor) => (p: Two) => {
  const [dx, dy] = useO()
  return <C x1={p.x1 + dx} y1={p.y1 + dy} x2={p.x2 + dx} y2={p.y2 + dy} />
}
const Inductor = two(KInductor)
const Capacitor = two(KCapacitor)
const MidArrow = ({ x, y, ...r }: { x: number; y: number; angle: number; cls?: string; size?: number }) => {
  const [dx, dy] = useO()
  return <KMidArrow x={x + dx} y={y + dy} {...r} />
}

const eq = (id: string) => content.equation.get(id)!
const INK = 'var(--fig-ink)'
const RED = 'var(--fig-current)'
const BLUE = 'var(--fig-field)'
const GREEN = 'var(--fig-motion)'
const GREY = 'var(--muted)'

/** Arrow with its own stroke width and colour (the kit's Arrow has one fixed style per class). */
function Vec({ x1: a1, y1: b1, x2: a2, y2: b2, color = INK, w = 2.4, head = 9, dash }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; head?: number; dash?: string }) {
  const [dx, dy] = useO()
  const [x1, y1, x2, y2] = [a1 + dx, b1 + dy, a2 + dx, b2 + dy]
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (da: number) => `${x2 - head * Math.cos(a + da)},${y2 - head * Math.sin(a + da)}`
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - head * 0.6 * Math.cos(a)} y2={y2 - head * 0.6 * Math.sin(a)} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p(0.4)} ${p(-0.4)}`} fill={color} />
    </g>
  )
}

/** Earth symbol: three bars, the top one at (x, y). */
function Earth({ x, y }: { x: number; y: number }) {
  return <Wire d={`M${x - 11} ${y}H${x + 11}M${x - 7} ${y + 5}H${x + 7}M${x - 3} ${y + 10}H${x + 3}`} />
}

const Dot = ({ x, y }: { x: number; y: number }) => <Circ className="fig-node" cx={x} cy={y} r={3} />

// ---------- 1. The four ways of earthing the neutral ----------

type NeutralKind = 'solid' | 'resistance' | 'isolated' | 'coil'

/** One panel: the star secondary, the three lines with their capacitance to earth, the neutral connection and a fault on L1. */
function NeutralPanel({ ox, oy, kind }: { ox: number; oy: number; kind: NeutralKind }) {
  const LY = [40, 70, 100]
  const BAR = 240
  const title = { solid: '(a) solidly earthed', resistance: '(b) resistance-earthed', isolated: '(c) isolated neutral', coil: '(d) compensated (Petersen coil)' }[kind]
  return (
    <Panel ox={ox} oy={oy}>
      <T x={8} y={14} anchor="start" cls="fig-small">
        {title}
      </T>
      {/* secondary in star: three coils from the star bus (x = 40) to the line conductors; N is taken from the star bus */}
      <Wire d="M40 40V100" />
      {LY.map((y, i) => (
        <g key={y}>
          <Inductor x1={40} y1={y} x2={100} y2={y} />
          <T x={116} y={y - 9} anchor="start" cls="fig-small">
            {`L${i + 1}`}
          </T>
        </g>
      ))}
      <Dot x={40} y={70} />
      <T x={30} y={118} anchor="end">
        N
      </T>
      {/* lines: L1 runs to the fault, L2 and L3 end at their capacitor, so that no wire crosses another */}
      <Wire d="M100 40H290" />
      <Wire d="M100 70H210" />
      <Wire d="M100 100H170" />
      {[
        [250, 40],
        [210, 70],
        [170, 100],
      ].map(([x, y]) => (
        <g key={x}>
          <Dot x={x} y={y} />
          <Wire d={`M${x} ${y}V155`} />
          <Capacitor x1={x} y1={155} x2={x} y2={165} />
          <Wire d={`M${x} 165V${BAR}`} />
        </g>
      ))}
      <L x={156} y={176} sym="capacitance" sub="0" anchor="end" />
      {/* earth bar */}
      <Wire d={`M${kind === 'isolated' ? 150 : 40} ${BAR}H290`} />
      <Earth x={165} y={BAR} />
      {/* the neutral */}
      {kind === 'solid' && <Wire d={`M40 70V${BAR}`} />}
      {(kind === 'resistance' || kind === 'coil') && (
        <>
          <Wire d="M40 70V150" />
          {kind === 'resistance' ? (
            // IEC rectangle drawn in place (the kit's Resistor works in a rotated frame the layout check cannot follow)
            <>
              <Wire d="M40 150V158M40 202V210" />
              <Rect className="fig-element" x={32} y={158} width={16} height={44} />
            </>
          ) : (
            <Inductor x1={40} y1={150} x2={40} y2={210} />
          )}
          <Wire d={`M40 210V${BAR}`} />
          <L x={56} y={kind === 'resistance' ? 180 : 168} sym={kind === 'resistance' ? 'resistance' : 'inductance'} sub={kind === 'resistance' ? 'n' : 'p'} anchor="start" />
        </>
      )}
      {kind === 'coil' && (
        <>
          <T x={56} y={206} anchor="start" cls="fig-small">
            tuned on 3
          </T>
          <L x={124} y={206} sym="capacitance" sub="0" anchor="start" />
        </>
      )}
      {kind === 'isolated' && (
        <>
          <Wire d="M40 70V146" />
          <Circ className="fig-element" cx={40} cy={150} r={4} />
          <T x={52} y={152} anchor="start" cls="fig-small">
            not connected
          </T>
        </>
      )}
      {/* the earth fault on L1, at the same place in every panel */}
      <Vec x1={290} y1={44} x2={290} y2={236} color={RED} w={2.4} dash="6 4" />
      <Dot x={290} y={40} />
      <T x={298} y={132} anchor="start" cls="fig-small">
        earth
      </T>
      <T x={298} y={148} anchor="start" cls="fig-small">
        fault
      </T>
      {/* what it gives */}
      {kind === 'solid' && (
        <>
          <T x={8} y={268} anchor="start" cls="fig-small">
            large fault current, of the order of
          </T>
          <T x={8} y={292} anchor="start" cls="fig-small">
            the three-phase short-circuit current
          </T>
        </>
      )}
      {kind === 'resistance' && (
        <>
          <L x={8} y={268} sym="currentRms" sub="\mathrm{f}" anchor="start" />
          <T x={32} y={268} anchor="start" cls="fig-small">
            set by
          </T>
          <L x={76} y={268} sym="resistance" sub="\mathrm{n}" anchor="start" />
          <T x={8} y={292} anchor="start" cls="fig-small">
            limited to a chosen value
          </T>
        </>
      )}
      {kind === 'isolated' && (
        <>
          <L x={8} y={268} sym="currentRms" sub="\mathrm{f}" anchor="start" />
          <T x={32} y={268} anchor="start">
            = 3
          </T>
          <L x={58} y={268} sym="angularSpeed" anchor="start" />
          <L x={72} y={268} sym="capacitance" sub="0" anchor="start" />
          <L x={96} y={268} sym="voltageRms" anchor="start" />
          <T x={8} y={292} anchor="start" cls="fig-small">
            capacitive, set by the line capacitances
          </T>
        </>
      )}
      {kind === 'coil' && (
        <>
          <L x={8} y={268} sym="currentRms" sub="\mathrm{f}" anchor="start" />
          <T x={32} y={268} anchor="start" cls="fig-small">
            nearly cancelled
          </T>
          <T x={8} y={292} anchor="start" cls="fig-small">
            the coil current opposes the capacitive one
          </T>
        </>
      )}
    </Panel>
  )
}

/** Solid, resistance, isolated and compensated neutral, side by side in a 2 x 2 grid. */
export function NeutralEarthingOptions() {
  return (
    <Svg
      w={680}
      h={620}
      label="Four panels, each with a star-connected transformer secondary feeding three lines that have a capacitance to earth. In (a) the star point is joined to earth directly; in (b) through a resistor; in (c) it is not connected; in (d) through a coil. A red dashed arrow marks an earth fault on line L1 in each panel."
    >
      <NeutralPanel ox={0} oy={0} kind="solid" />
      <NeutralPanel ox={340} oy={0} kind="resistance" />
      <NeutralPanel ox={0} oy={310} kind="isolated" />
      <NeutralPanel ox={340} oy={310} kind="coil" />
    </Svg>
  )
}

// ---------- 2. Phasors of a solid earth fault in an isolated network ----------

/**
 * Phasors drawn from the earth point E. Voltage scale 52 px = U; the line voltages form an equilateral triangle of side √3 U
 * around the neutral N. Before the fault E = N. A solid fault on a puts E at corner a: the neutral voltage to earth is
 * U_0 = N − a = −U_a (length U, pointing down), the healthy phases b and c are at the line voltages U_b' = b − a and
 * U_c' = c − a (length √3 U, 30 degrees from the vertical). Currents, on another scale (22 px = ω C_0 U), lead their
 * voltages by 90 degrees: I = jωC_0 U', rotation (x, y) -> (−y, x) in the usual orientation (x right, y up).
 */
export function IsolatedNeutralPhasors() {
  const S = 52
  const s3 = Math.sqrt(3) / 2
  // corners relative to N, screen coordinates (y down): a up, b lower right, c lower left
  const a: [number, number] = [0, -S]
  const b: [number, number] = [S * s3, S / 2]
  const c: [number, number] = [-S * s3, S / 2]
  const N = { x: 130, y: 105 }
  const at = (p: [number, number]) => ({ x: N.x + p[0], y: N.y + p[1] })
  const A = at(a)
  const B = at(b)
  const C = at(c)
  const tri = `M${A.x} ${A.y}L${B.x} ${B.y}L${C.x} ${C.y}Z`
  // currents in units of ω C_0 U at 22 px each: I_b' = (1.5, 0.87), I_c' = (1.5, −0.87), I_f = (3, 0), y up
  const K = 22
  const E3 = { x: 40, y: 105 }
  const Ib = { x: E3.x + 1.5 * K, y: E3.y - 0.87 * K }
  const Ic = { x: E3.x + 1.5 * K, y: E3.y + 0.87 * K }
  const If = { x: E3.x + 3 * K, y: E3.y }
  return (
    <Svg
      w={780}
      h={230}
      label="Three phasor diagrams. Before the fault, the three phase voltages go from the centre of an equilateral triangle to its corners. During a solid fault on phase a, the earth point moves to corner a: the neutral is displaced by the full phase voltage, pointing down, and the voltages of phases b and c to earth become the line voltages, root three times larger. Right, the capacitive currents of phases b and c, each 90 degrees ahead of its voltage, add up to a current three times that of one phase, horizontal, at right angles to the displacement of the neutral."
    >
      {/* (a) before the fault */}
      <T x={8} y={14} anchor="start" cls="fig-small">
        (a) before the fault
      </T>
      <Pth d={tri} fill="none" stroke={GREY} strokeWidth={1.2} data-qa="ignore" />
      <Vec x1={N.x} y1={N.y} x2={A.x} y2={A.y} />
      <Vec x1={N.x} y1={N.y} x2={B.x} y2={B.y} />
      <Vec x1={N.x} y1={N.y} x2={C.x} y2={C.y} />
      <Dot x={N.x} y={N.y} />
      <L x={A.x} y={A.y - 14} sym="voltageRms" sub="\mathrm{a}" />
      <L x={B.x + 8} y={B.y + 10} sym="voltageRms" sub="\mathrm{b}" anchor="start" />
      <L x={C.x - 8} y={C.y + 10} sym="voltageRms" sub="\mathrm{c}" anchor="end" />
      <T x={N.x} y={N.y + 16} cls="fig-small">
        E = N
      </T>
      <T x={8} y={196} anchor="start" cls="fig-small">
        three equal voltages to earth,
      </T>
      <T x={8} y={214} anchor="start" cls="fig-small">
        120° apart
      </T>

      {/* (b) solid fault on a: the earth point is at corner a */}
      <Panel ox={260} oy={0}>
        <T x={8} y={14} anchor="start" cls="fig-small">
          (b) solid fault on phase a
        </T>
        <Pth d={tri} fill="none" stroke={GREY} strokeWidth={1.2} data-qa="ignore" />
        <Vec x1={A.x} y1={A.y} x2={N.x} y2={N.y} w={3.6} />
        <Vec x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
        <Vec x1={A.x} y1={A.y} x2={C.x} y2={C.y} />
        <Dot x={A.x} y={A.y} />
        <T x={A.x} y={A.y - 14}>
          E = a
        </T>
        <T x={N.x - 9} y={N.y} anchor="end">
          N
        </T>
        <L x={N.x} y={N.y + 18} sym="voltageRms" sub="0" />
        <L x={B.x + 8} y={B.y + 10} sym="voltageRms" sub="\mathrm{b}'" anchor="start" />
        <L x={C.x - 8} y={C.y + 10} sym="voltageRms" sub="\mathrm{c}'" anchor="end" />
        <L x={8} y={188} sym="voltageRms" sub="0" anchor="start" />
        <T x={32} y={188} anchor="start">
          = −
        </T>
        <L x={64} y={188} sym="voltageRms" sub="\mathrm{a}" anchor="start" />
        <T x={8} y={214} anchor="start" cls="fig-small">
          b and c rise to the line voltage, √3 times
        </T>
      </Panel>

      {/* (c) capacitive currents */}
      <Panel ox={520} oy={0}>
        <T x={8} y={14} anchor="start" cls="fig-small">
          (c) capacitive currents
        </T>
        <Vec x1={E3.x} y1={E3.y} x2={E3.x} y2={E3.y + S} color={GREY} w={2} />
        <L x={E3.x} y={E3.y + S + 14} sym="voltageRms" sub="0" />
        <Pth d={`M${Ib.x} ${Ib.y}L${If.x} ${If.y}M${Ic.x} ${Ic.y}L${If.x} ${If.y}`} stroke={RED} strokeWidth={1.2} strokeDasharray="4 3" fill="none" opacity={0.6} data-qa="ignore" />
        <Vec x1={E3.x} y1={E3.y} x2={Ib.x} y2={Ib.y} color={RED} w={2.6} />
        <Vec x1={E3.x} y1={E3.y} x2={Ic.x} y2={Ic.y} color={RED} w={2.6} />
        <Vec x1={E3.x} y1={E3.y} x2={If.x} y2={If.y} color={RED} w={3.6} />
        <Pth d={`M${E3.x + 8} ${E3.y}V${E3.y + 8}H${E3.x}`} stroke={GREY} strokeWidth={1.2} fill="none" data-qa="ignore" />
        <T x={E3.x - 8} y={E3.y - 10} anchor="end">
          E
        </T>
        <L x={Ib.x + 6} y={Ib.y - 14} sym="currentRms" sub="\mathrm{b}'" anchor="start" />
        <L x={Ic.x + 6} y={Ic.y + 14} sym="currentRms" sub="\mathrm{c}'" anchor="start" />
        <L x={If.x + 8} y={If.y} sym="currentRms" sub="\mathrm{f}" anchor="start" />
        <T x={If.x + 32} y={If.y} anchor="start">
          = 3
        </T>
        <L x={If.x + 54} y={If.y} sym="angularSpeed" anchor="start" />
        <L x={If.x + 68} y={If.y} sym="capacitance" sub="0" anchor="start" />
        <L x={If.x + 92} y={If.y} sym="voltageRms" anchor="start" />
        <T x={8} y={196} anchor="start" cls="fig-small">
          currents not to scale with voltages
        </T>
        <L x={8} y={214} sym="currentRms" sub="\mathrm{f}" anchor="start" />
        <T x={32} y={214} anchor="start" cls="fig-small">
          leads
        </T>
        <L x={66} y={214} sym="voltageRms" sub="0" anchor="start" />
        <T x={92} y={214} anchor="start" cls="fig-small">
          by 90°
        </T>
      </Panel>
    </Svg>
  )
}

// ---------- 3. Petersen coil ----------

/** Capacitive current, coil current and residual current against the inductance of the coil, 20 kV, C_0 = 15 µF. */
export function PetersenCompensation() {
  const U = 11547 // phase voltage of a 20 kV network, V
  const w = 2 * Math.PI * 50
  const C0 = 15e-6
  const Ic = solveEquation(eq('isolated-neutral-earth-current'), 'currentRms_f', { angularSpeed: w, capacitance_0: C0, voltageRms: U })
  const Lt = solveEquation(eq('petersen-coil-inductance'), 'inductance_p', { angularSpeed: w, capacitance_0: C0 })
  // residual |I_C − I_L| from the registered equation
  const resid = (l: number) => solveEquation(eq('compensated-residual-current'), 'currentRms_r', { voltageRms: U, angularSpeed: w, capacitance_0: C0, inductance_p: l })
  // coil current U / (ω L): plain Ohm's law on the coil, written here to have a curve (no registered equation gives it alone)
  const coil = (l: number) => U / (w * l)
  return (
    <Chart
      label="Three curves of current in amperes against the inductance of the coil from 0.15 to 0.4 henry. A dashed horizontal line at 163 amperes is the capacitive current; a falling curve is the coil current, crossing it at 0.225 henry; the residual current, the absolute difference, drops to zero at that value and rises on each side."
      x={{ min: 0.15, max: 0.4, ticks: [0.15, 0.2, 0.25, 0.3, 0.35, 0.4], sym: 'inductance', unit: 'H' }}
      y={{ min: 0, max: 260, ticks: [0, 50, 100, 150, 200, 250], sym: 'currentRms', unit: 'A' }}
      series={[
        { fn: () => Ic, tone: 'current', dash: 'dash', legend: `capacitive current 3ωC₀U = ${Ic.toFixed(0)} A` },
        { fn: coil, samples: 300, tone: 'field', legend: 'coil current U / (ωL)' },
        { fn: resid, samples: 600, tone: 'force', width: 3.4, legend: 'residual |I_C − I_L|' },
      ]}
      vrules={[{ at: Lt, label: `tuned, ${Lt.toFixed(3)} H`, tone: 'ink' }]}
      marks={[{ x: 0.25, y: resid(0.25), tone: 'force', label: `${resid(0.25).toFixed(0)} A`, side: 'below' }]}
      note="20 kV, 50 Hz, C₀ = 15 µF, no losses; dot: 0.25 H, the problem"
    />
  )
}

// ---------- 4. Measurement of the residual current and voltage ----------

/** Three ways to form the sum of the phase quantities. */
export function ResidualMeasurement() {
  const rows = [44, 98, 152]
  const X = 215
  return (
    <Svg
      w={760}
      h={540}
      label="Three panels. Top, three current transformers on the three phase conductors with their secondaries joined, a phase relay in each and the residual relay in the common return (Holmgreen connection). Bottom left, a single ring transformer around the three conductors of a cable, with the screen earth lead passed back through it. Bottom right, three voltage transformers with primaries in earthed star and secondaries in series in an open delta feeding a residual voltage relay."
    >
      {/* (a) Holmgreen */}
      <T x={8} y={12} anchor="start" cls="fig-small">
        (a) Holmgreen connection (three line CTs)
      </T>
      {rows.map((y, i) => (
        <g key={y}>
          <Wire d={`M34 ${y}H190`} />
          <T x={46} y={y - 11} anchor="start" cls="fig-small">
            {['a', 'b', 'c'][i]}
          </T>
          <Circ cx={90} cy={y} r={12} fill="none" stroke={INK} strokeWidth={2.2} />
          {/* secondary: one lead to the phase relay, the other to the common wire on the left */}
          <Wire d={`M96 ${y + 11}V${y + 22}H120`} />
          <Rect className="fig-element" x={120} y={y + 12} width={50} height={20} rx={2} />
          <T x={145} y={y + 22} cls="fig-small">
            50/51
          </T>
          <Wire d={`M170 ${y + 22}H${X}`} />
          <Wire d={`M84 ${y + 11}V${y + 34}H18`} />
          {i > 0 && <Dot x={X} y={y + 22} />}
          {i > 0 && <Dot x={18} y={y + 34} />}
        </g>
      ))}
      <Wire d={`M${X} ${rows[0] + 22}V204H170`} />
      <Wire d={`M18 ${rows[0] + 34}V204H100`} />
      <Rect className="fig-element" x={100} y={192} width={70} height={24} rx={2} />
      <T x={135} y={204} cls="fig-small">
        50N/51N
      </T>
      <MidArrow x={196} y={204} angle={Math.PI} cls="fig-current" size={7} />
      <L x={260} y={58} sym="currentRms" sub="\mathrm{a}" anchor="start" />
      <T x={284} y={58} anchor="start">
        +
      </T>
      <L x={296} y={58} sym="currentRms" sub="\mathrm{b}" anchor="start" />
      <T x={320} y={58} anchor="start">
        +
      </T>
      <L x={332} y={58} sym="currentRms" sub="\mathrm{c}" anchor="start" />
      <T x={356} y={58} anchor="start">
        = 3
      </T>
      <L x={376} y={58} sym="currentRms" sub="0" anchor="start" />
      <T x={400} y={58} anchor="start" cls="fig-small">
        (secondary)
      </T>
      <T x={260} y={92} anchor="start" cls="fig-small">
        sum of the three secondary currents,
      </T>
      <T x={260} y={110} anchor="start" cls="fig-small">
        no extra transformer
      </T>
      <T x={260} y={144} anchor="start" cls="fig-small">
        a phase relay 50/51 in each CT circuit,
      </T>
      <T x={260} y={162} anchor="start" cls="fig-small">
        the residual relay 50N/51N closes the loop
      </T>

      {/* (b) core-balance CT */}
      <Panel ox={0} oy={250}>
        <T x={8} y={12} anchor="start" cls="fig-small">
          (b) core-balance CT (cable)
        </T>
        {[60, 85, 110].map((y, i) => (
          <g key={y}>
            <Wire d={`M34 ${y}H190`} />
            <T x={10} y={y} cls="fig-small">
              {['a', 'b', 'c'][i]}
            </T>
          </g>
        ))}
        <Rect x={22} y={48} width={168} height={70} fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 4" data-qa="ignore" />
        <T x={198} y={62} anchor="start" cls="fig-small">
          cable screen
        </T>
        <Ell cx={110} cy={85} rx={13} ry={52} fill="none" stroke={INK} strokeWidth={3} />
        <Wire d="M104 131V170M116 131V170" />
        <Rect className="fig-element" x={80} y={170} width={60} height={24} rx={2} />
        <T x={110} y={182} cls="fig-small">
          50N/51N
        </T>
        <T x={124} y={150} anchor="start" cls="fig-small">
          secondary
        </T>
        {/* screen earth lead: back through the ring (y = 126 is inside the ring window) */}
        <Pth d="M190 118V126H60V200" fill="none" stroke={GREEN} strokeWidth={2.4} />
        <Earth x={60} y={200} />
        <T x={8} y={228} anchor="start" cls="fig-small">
          screen earth lead passed back through the ring,
        </T>
        <T x={8} y={244} anchor="start" cls="fig-small">
          so that the screen current is not counted
        </T>
        <T x={8} y={266} anchor="start" cls="fig-small">
          ring flux proportional to
        </T>
        <L x={158} y={266} sym="currentRms" sub="\mathrm{a}" anchor="start" />
        <T x={180} y={266} anchor="start" cls="fig-small">
          +
        </T>
        <L x={190} y={266} sym="currentRms" sub="\mathrm{b}" anchor="start" />
        <T x={212} y={266} anchor="start" cls="fig-small">
          +
        </T>
        <L x={222} y={266} sym="currentRms" sub="\mathrm{c}" anchor="start" />
      </Panel>

      {/* (c) open delta */}
      <Panel ox={320} oy={250}>
        <T x={8} y={12} anchor="start" cls="fig-small">
          (c) open-delta voltage transformers
        </T>
        <Panel ox={0} oy={20}>
          {/* busbars end at their own transformer, so that no tap crosses a busbar */}
          <Wire d="M10 70H60" />
          <Wire d="M10 50H120" />
          <Wire d="M10 30H180" />
          {[
            [60, 70, 'a'],
            [120, 50, 'b'],
            [180, 30, 'c'],
          ].map(([x, y, n]) => (
            <g key={n}>
              <T x={16} y={Number(y) - 10} cls="fig-small">
                {String(n)}
              </T>
              <Wire d={`M${x} ${y}V88`} />
              <Inductor x1={Number(x)} y1={88} x2={Number(x)} y2={136} />
              <Wire d={`M${x} 136V160`} />
              <Wire d={`M${Number(x) + 11} 90V134M${Number(x) + 15} 90V134`} />
              <Inductor x1={Number(x) + 26} y1={88} x2={Number(x) + 26} y2={136} />
            </g>
          ))}
          <Wire d="M60 160H180" />
          <Dot x={60} y={160} />
          <Dot x={120} y={160} />
          <Dot x={180} y={160} />
          <Wire d="M120 160V172" />
          <Earth x={120} y={172} />
          {/* the three secondaries in series: a top - b top, b bottom - c bottom; the links hop over the wires they cross */}
          <Wire d="M86 88V78H115a5 5 0 0 1 10 0H146V88" />
          <Wire d="M146 136V148H175a5 5 0 0 1 10 0H206V136" />
          {/* the two open ends go to the relay */}
          <Wire d="M206 88H315V150" />
          <Wire d="M86 136V155a5 5 0 0 1 0 10V210H315V174" />
          <Rect className="fig-element" x={290} y={150} width={50} height={24} rx={2} />
          <T x={315} y={162} cls="fig-small">
            59N
          </T>
          <T x={350} y={156} anchor="start" cls="fig-small">
            residual
          </T>
          <T x={350} y={172} anchor="start" cls="fig-small">
            voltage relay
          </T>
          <T x={8} y={236} anchor="start" cls="fig-small">
            primaries in earthed star, secondaries in broken delta
          </T>
        </Panel>
        <L x={8} y={278} sym="voltageRms" sub="\mathrm{a}" anchor="start" />
        <T x={32} y={278} anchor="start" cls="fig-small">
          +
        </T>
        <L x={44} y={278} sym="voltageRms" sub="\mathrm{b}" anchor="start" />
        <T x={68} y={278} anchor="start" cls="fig-small">
          +
        </T>
        <L x={80} y={278} sym="voltageRms" sub="\mathrm{c}" anchor="start" />
        <T x={104} y={278} anchor="start" cls="fig-small">
          = 3
        </T>
        <L x={124} y={278} sym="voltageRms" sub="0" anchor="start" />
      </Panel>
    </Svg>
  )
}

// ---------- 5. The 67N characteristic ----------

/** Clip a polygon to the half plane (p − o) · n >= 0 (Sutherland–Hodgman, one edge). */
function clipHalf(poly: [number, number][], o: [number, number], n: [number, number]): [number, number][] {
  const f = (p: [number, number]) => (p[0] - o[0]) * n[0] + (p[1] - o[1]) * n[1]
  const out: [number, number][] = []
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length]
    const fp = f(p)
    const fq = f(q)
    if (fp >= 0) out.push(p)
    if (fp >= 0 !== fq >= 0) {
      const t = fp / (fp - fq)
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  })
  return out
}

/**
 * Convention drawn: the polarising quantity is −3V_0 (the reference, to the right) and the plane shows the phasor 3I_0 of
 * the residual current measured at the relay. For a fault in front, 3I_0 returns through the zero-sequence impedance
 * behind the relay, driven by the bus residual voltage, so it is opposite to 3V_0 and delayed by the angle of that
 * impedance: it lags −3V_0 by the characteristic angle (75 degrees here, an inductive source). The zero-torque line is
 * perpendicular to the characteristic-angle direction; the relay operates on the side that contains it. Angles are
 * drawn in the usual way, counter-clockwise positive (so a lag is clockwise, below the reference on the screen).
 */
export function DirectionalEarthFault() {
  const O: [number, number] = [160, 150]
  const ang = (75 * Math.PI) / 180
  const d: [number, number] = [Math.cos(ang), Math.sin(ang)] // characteristic direction, screen coordinates (y down)
  const z: [number, number] = [Math.sin(ang), -Math.cos(ang)] // zero-torque line direction
  const pt = (t: number, v: [number, number]): [number, number] => [O[0] + t * v[0], O[1] + t * v[1]]
  const operate = clipHalf(
    [
      [0, 24],
      [400, 24],
      [400, 300],
      [0, 300],
    ],
    O,
    d,
  )
  const zt1 = pt(-148, z)
  const zt2 = pt(236, z)
  const ch1 = pt(-135, d)
  const ch2 = pt(135, d)
  const fwd = pt(110, d)
  const bwd = pt(-110, d)
  const arcEnd = pt(40, d)
  // panel (b): the characteristic-angle direction for each neutral earthing, from a common origin
  const P: [number, number] = [40, 170]
  return (
    <Svg
      w={760}
      h={330}
      label="Left, a phasor diagram with a horizontal reference, minus three times the residual voltage, a dashed characteristic-angle line at 75 degrees below it, a perpendicular zero-torque line that divides the plane into an operate half and a restrain half; the residual current of a fault in front lies in the operate half and that of a fault behind in the restrain half. Right, short arrows showing the characteristic angle for a solid, a resistance-earthed, an isolated and a compensated neutral."
    >
      {/* (a) low-impedance earthing */}
      <T x={8} y={12} anchor="start" cls="fig-small">
        (a) 67N, solid or low-impedance earthing
      </T>
      <polygon points={operate.map((p) => p.join(',')).join(' ')} fill={RED} opacity={0.12} data-qa="ignore" />
      <line x1={zt1[0]} y1={zt1[1]} x2={zt2[0]} y2={zt2[1]} stroke={GREY} strokeWidth={2} data-qa="ignore" />
      <line x1={ch1[0]} y1={ch1[1]} x2={ch2[0]} y2={ch2[1]} stroke={BLUE} strokeWidth={2} strokeDasharray="7 4" data-qa="ignore" />
      <Vec x1={O[0]} y1={O[1]} x2={O[0] + 90} y2={O[1]} w={2.8} />
      <T x={O[0] + 98} y={O[1]} anchor="start">
        −3
      </T>
      <L x={O[0] + 122} y={O[1]} sym="voltageRms" sub="0" anchor="start" />
      <T x={O[0] + 150} y={O[1]} anchor="start" cls="fig-small">
        (polarising)
      </T>
      <Vec x1={O[0]} y1={O[1]} x2={fwd[0]} y2={fwd[1]} color={RED} w={3} />
      <Vec x1={O[0]} y1={O[1]} x2={bwd[0]} y2={bwd[1]} color={GREY} w={3} />
      <Pth d={`M${O[0] + 40} ${O[1]}A40 40 0 0 1 ${arcEnd[0]} ${arcEnd[1]}`} fill="none" stroke={INK} strokeWidth={1.4} />
      <T x={O[0] + 52} y={O[1] + 18} anchor="start" cls="fig-small">
        75°, lagging
      </T>
      <T x={fwd[0] + 16} y={fwd[1] + 4} anchor="start" cls="fig-small">
        3
      </T>
      <L x={fwd[0] + 24} y={fwd[1] + 4} sym="currentRms" sub="0" anchor="start" />
      <T x={fwd[0] + 48} y={fwd[1] + 4} anchor="start" cls="fig-small">
        , fault in front
      </T>
      <T x={bwd[0] + 16} y={bwd[1] + 4} anchor="start" cls="fig-small">
        3
      </T>
      <L x={bwd[0] + 24} y={bwd[1] + 4} sym="currentRms" sub="0" anchor="start" />
      <T x={bwd[0] + 48} y={bwd[1] + 4} anchor="start" cls="fig-small">
        , fault behind
      </T>
      <T x={O[0] + 28} y={O[1] + 70} anchor="start" cls="fig-small">
        operate (forward)
      </T>
      <T x={O[0] - 26} y={O[1] - 60} anchor="end" cls="fig-small">
        restrain (reverse)
      </T>
      <T x={O[0] + 235} y={O[1] - 80} anchor="end" cls="fig-small">
        zero-torque line
      </T>
      <T x={O[0] + 10} y={O[1] + 118} anchor="end" cls="fig-small">
        characteristic angle
      </T>
      <T x={O[0] + 10} y={O[1] + 134} anchor="end" cls="fig-small">
        (source impedance angle)
      </T>

      {/* (b) characteristic angle by earthing */}
      <Panel ox={400} oy={0}>
        <T x={8} y={12} anchor="start" cls="fig-small">
          (b) characteristic angle by neutral earthing
        </T>
        <Vec x1={P[0]} y1={P[1]} x2={P[0] + 110} y2={P[1]} w={2.8} />
        <T x={P[0] + 118} y={P[1]} anchor="start">
          −3
        </T>
        <L x={P[0] + 142} y={P[1]} sym="voltageRms" sub="0" anchor="start" />
        {/* solid / low impedance: lagging, 60 to 80 degrees (drawn at 75) */}
        <Vec x1={P[0]} y1={P[1]} x2={P[0] + 80 * d[0]} y2={P[1] + 80 * d[1]} color={BLUE} w={3} />
        <T x={6} y={262} anchor="start" cls="fig-small">
          solid or low-impedance:
        </T>
        <T x={6} y={278} anchor="start" cls="fig-small">
          lagging, 60 to 80°
        </T>
        {/* isolated: leading 90 degrees */}
        <Vec x1={P[0]} y1={P[1]} x2={P[0]} y2={P[1] - 80} color={BLUE} w={3} />
        <T x={6} y={58} anchor="start" cls="fig-small">
          isolated: leading 90°
        </T>
        <T x={6} y={74} anchor="start" cls="fig-small">
          (capacitive current of the faulted feeder)
        </T>
        {/* resistance and compensated: about 0, drawn side by side above the reference */}
        <Vec x1={P[0]} y1={P[1] - 24} x2={P[0] + 80} y2={P[1] - 24} color={BLUE} w={3} />
        <T x={P[0] + 90} y={P[1] - 24} anchor="start" cls="fig-small">
          resistance: about 0°
        </T>
        <Vec x1={P[0]} y1={P[1] - 50} x2={P[0] + 80} y2={P[1] - 50} color={BLUE} w={3} />
        <T x={P[0] + 90} y={P[1] - 50} anchor="start" cls="fig-small">
          compensated: about 0°
        </T>
        <T x={P[0] + 90} y={P[1] - 66} anchor="start" cls="fig-small">
          (the active component)
        </T>
        <T x={8} y={312} anchor="start" cls="fig-small">
          angle of 3
        </T>
        <L x={66} y={312} sym="currentRms" sub="0" anchor="start" />
        <T x={90} y={312} anchor="start" cls="fig-small">
          relative to −3
        </T>
        <L x={170} y={312} sym="voltageRms" sub="0" anchor="start" />
        <T x={196} y={312} anchor="start" cls="fig-small">
          for a fault in front
        </T>
      </Panel>
    </Svg>
  )
}
