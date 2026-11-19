// Faults batch (page fault-types): the sequence-network connections of the fault types, and three computed charts.
// The six connections are ONE hand-drawn component, SequenceConnection, with a variant prop; the six exported
// components are thin wrappers, so that the figures can be compared side by side on the page.
// Terminal convention: every sequence network is a box with a terminal N (reference, upper) and a terminal F
// (fault point, lower); inside a network the sequence current flows from N to F (V_F - V_N = U - Z I), so
// networks in series are chained F -> N and the loop closes from the last F back to the first N.
import type { CSSProperties, ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { tex } from '../lib/markdown'
import { Arrow, AcSource, L, Resistor, Svg, T, Wire } from './kit'
import { Chart } from './chart'

type Variant = 'threePhase' | 'slg' | 'pp' | 'dlg' | 'open1' | 'open2'

const RED = 'var(--fig-current)'
const redInk = { '--fig-ink': RED } as CSSProperties
const W = 640
const H = 470
// right panel geometry
const ROWS = [90, 205, 320] as const
const BX = 290
const BW = 140
const BH = 56
const RE = BX + BW
const DY = 16
const nY = (k: number) => ROWS[k] - DY
const fY = (k: number) => ROWS[k] + DY
const CX = 470 // column of the F -> N links of a series chain
const RC = 575 // return column of the loop
const NR = 520 // rail of the N terminals (parallel connections)
const FR = 570 // rail of the F terminals (parallel connections)
// left panel geometry
const LY = [150, 205, 260] as const
const NAMES = ['positive', 'negative', 'zero'] as const

/** A typeset formula (several symbols), same look as a symbol label; `sym` declares the registered quantity it is about. */
function Tx({ x, y, latex, anchor = 'start', w = 260, sym }: { x: number; y: number; latex: string; anchor?: 'start' | 'middle' | 'end'; w?: number; sym?: string }) {
  const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  return (
    <foreignObject x={left} y={y - 14} width={w} height={28} data-sym={sym} className="fig-label">
      <div className={`fig-label-box a-${anchor}`} dangerouslySetInnerHTML={{ __html: tex(latex) }} />
    </foreignObject>
  )
}

const Tag = ({ x, children }: { x: number; children: ReactNode }) => (
  <text x={x} y={24} className="fig-text" style={{ fontWeight: 600 }}>
    {children}
  </text>
)

const Node = ({ x, y, open = false }: { x: number; y: number; open?: boolean }) =>
  open ? <circle className="fig-element" cx={x} cy={y} r={3.5} /> : <circle className="fig-node" cx={x} cy={y} r={3.5} />

function Earth({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Wire d={`M${x} ${y}V${y + 8}M${x - 11} ${y + 8}H${x + 11}M${x - 7} ${y + 13}H${x + 7}M${x - 3} ${y + 18}H${x + 3}`} />
    </g>
  )
}

/** Wire along a horizontal line with a small hop over a vertical wire at xc. */
const hop = (x0: number, x1: number, y: number, xc: number) => `M${x0} ${y}H${xc - 6}a6 6 0 0 1 12 0H${x1}`

/** One sequence network: a box with its title, impedance and terminals. */
function Net({ k, active, source, sourceLabel, zsub }: { k: 0 | 1 | 2; active: boolean; source?: boolean; sourceLabel?: boolean; zsub: string }) {
  const cy = ROWS[k]
  const dim = active ? 1 : 0.5
  return (
    <g>
      <rect className="fig-element" x={BX} y={cy - BH / 2} width={BW} height={BH} rx={8} strokeDasharray={active ? undefined : '6 4'} opacity={dim} />
      <T x={BX - 8} y={cy - 7} anchor="end" cls="fig-small">
        {NAMES[k]}
      </T>
      <T x={BX - 8} y={cy + 9} anchor="end" cls="fig-small">
        network
      </T>
      {source && <AcSource x1={BX + 6} y1={cy} x2={BX + 38} y2={cy} />}
      {source && sourceLabel && <L x={BX + 54} y={cy} sym="voltageRms" />}
      <g opacity={dim}>
        <L x={BX + 100} y={cy} sym="impedance" sub={zsub} />
      </g>
      <T x={RE - 8} y={nY(k)} anchor="end" cls="fig-small">
        N
      </T>
      <T x={RE - 8} y={fY(k)} anchor="end" cls="fig-small">
        F
      </T>
    </g>
  )
}

type Spec = {
  label: string
  left: ReactNode
  boundary: string[]
  active: [boolean, boolean, boolean]
  right: ReactNode
  below: ReactNode
  source: boolean
  sourceLabel: boolean
}

const conductor = (y: number, x1: number, x2: number) => <Wire d={`M${x1} ${y}H${x2}`} />
const openEnd = (x: number, y: number) => <circle className="fig-element" cx={x} cy={y} r={4} />

/** The three conductors a, b, c, each running to x2[i] (null = not drawn). */
function Conductors({ ends }: { ends: [number, number, number] }) {
  return (
    <g>
      {(['a', 'b', 'c'] as const).map((n, i) => (
        <g key={n}>
          <T x={14} y={LY[i]}>{n}</T>
          {conductor(LY[i], 28, ends[i])}
        </g>
      ))}
      <T x={10} y={122} anchor="start" cls="fig-small">
        source side
      </T>
    </g>
  )
}

const I0 = (n: string) => `I_${n} = 0`

function spec(v: Variant): Spec {
  const arrowTop = <Arrow x1={545} y1={nY(0)} x2={505} y2={nY(0)} cls="fig-current" head={10} />
  const zeroText = (k: 1 | 2, n: string) => <Tx x={BX + 70} y={ROWS[k] + 43} latex={I0(n)} anchor="middle" w={120} sym="currentRms" />
  const terminalsOpen = (k: 1 | 2) => (
    <g>
      <Node x={RE} y={nY(k)} open />
      <Node x={RE} y={fY(k)} open />
    </g>
  )
  const used = (k: 0 | 1 | 2) => (
    <g>
      <Node x={RE} y={nY(k)} />
      <Node x={RE} y={fY(k)} />
    </g>
  )
  // chain F1 -> N2, F2 -> N0 of the series connections
  const chain = (
    <g>
      <Wire d={`M${RE} ${fY(0)}H${CX}V${nY(1)}H${RE}M${RE} ${fY(1)}H${CX}V${nY(2)}H${RE}`} />
      {used(0)}
      {used(1)}
      {used(2)}
    </g>
  )
  const loopLabel = (latex: string) => <Tx x={535} y={nY(0) - 22} latex={latex} anchor="middle" w={240} sym="currentRms" />

  switch (v) {
    case 'threePhase':
      return {
        label: 'Left, three conductors a, b, c each ending in a fault impedance, the three joined at a star point with a dashed link to earth that carries no current. Right, three boxes for the positive, negative and zero sequence networks; only the positive one, with its source, is closed on one fault impedance, the current I_1 equal to I_a; the other two are dashed and carry nothing.',
        source: true,
        sourceLabel: true,
        active: [true, false, false],
        boundary: ['U_x = Z_f I_x,\\; x = a, b, c', 'I_a + I_b + I_c = 0'],
        left: (
          <g>
            <Conductors ends={[100, 100, 100]} />
            <g style={redInk}>
              {LY.map((y) => (
                <g key={y}>
                  <Resistor x1={100} y1={y} x2={144} y2={y} />
                  <Wire d={`M144 ${y}H170`} />
                </g>
              ))}
              <Wire d={`M170 ${LY[0]}V${LY[2]}`} />
              <Node x={170} y={LY[1]} />
            </g>
            {LY.map((y) => (
              <L key={y} x={122} y={y - 19} sym="impedance" sub="f" />
            ))}
            <path className="fig-wire" d={`M170 ${LY[1]}H190V292`} strokeDasharray="6 4" />
            <g style={redInk}><Earth x={190} y={292} /></g>
            <T x={200} y={328} anchor="end" cls="fig-small">earth connection</T>
            <T x={200} y={343} anchor="end" cls="fig-small">(carries nothing)</T>
          </g>
        ),
        right: (
          <g>
            <Resistor x1={RE} y1={fY(0)} x2={500} y2={fY(0)} />
            <Wire d={`M500 ${fY(0)}H${RC}V${nY(0)}H${RE}`} />
            <L x={465} y={fY(0) + 22} sym="impedance" sub="f" />
            {used(0)}
            {terminalsOpen(1)}
            {terminalsOpen(2)}
            {arrowTop}
            {loopLabel('I_1 = I_a')}
            {zeroText(1, '2')}
            {zeroText(2, '0')}
          </g>
        ),
        below: <Tx x={225} y={398} latex="I_a = U\,/\,(Z_1 + Z_f)" />,
      }
    case 'slg':
      return {
        label: 'Left, conductor a joined to earth through a fault impedance, conductors b and c open. Right, the positive, negative and zero sequence networks as three boxes in series, closed by a resistor of three times the fault impedance, with the same current I_a over three in all of them.',
        source: true,
        sourceLabel: true,
        active: [true, true, true],
        boundary: ['I_b = 0,\\; I_c = 0', 'U_a = Z_f I_a'],
        left: (
          <g>
            <Conductors ends={[100, 130, 130]} />
            {openEnd(134, LY[1])}
            {openEnd(134, LY[2])}
            <g style={redInk}>
              <Resistor x1={100} y1={LY[0]} x2={144} y2={LY[0]} />
              <Wire d={`M144 ${LY[0]}H170V284`} />
              <Earth x={170} y={284} />
            </g>
            <L x={122} y={LY[0] - 19} sym="impedance" sub="f" />
          </g>
        ),
        right: (
          <g>
            {chain}
            <Wire d={`M${RE} ${fY(2)}H${RC}V235M${RC} 175V${nY(0)}H${RE}`} />
            <Resistor x1={RC} y1={235} x2={RC} y2={175} />
            <T x={RC + 20} y={205} anchor="start">3</T>
            <L x={RC + 28} y={205} sym="impedance" sub="f" anchor="start" />
            {arrowTop}
            {loopLabel('I_0 = I_1 = I_2 = I_a / 3')}
          </g>
        ),
        below: <Tx x={225} y={398} latex="I_a = 3U\,/\,(Z_1 + Z_2 + Z_0 + 3Z_f)" />,
      }
    case 'pp':
      return {
        label: 'Left, conductors b and c joined through a fault impedance, conductor a open, no earth. Right, the positive and negative sequence networks in a loop closed on the fault impedance, the negative one reversed; the zero network is dashed and carries nothing.',
        source: true,
        sourceLabel: true,
        active: [true, true, false],
        boundary: ['I_a = 0,\\; I_c = -I_b', 'U_b - U_c = Z_f I_b'],
        left: (
          <g>
            <Conductors ends={[130, 150, 150]} />
            {openEnd(134, LY[0])}
            <g style={redInk}>
              <Resistor x1={150} y1={LY[1]} x2={150} y2={LY[2]} />
              <Node x={150} y={LY[1]} />
              <Node x={150} y={LY[2]} />
            </g>
            <L x={166} y={(LY[1] + LY[2]) / 2} sym="impedance" sub="f" anchor="start" />
          </g>
        ),
        right: (
          <g>
            {/* F1 joined to F2 (the negative network is traversed from F to N), N2 -> Z_f -> N1 */}
            <Wire d={`M${RE} ${fY(0)}H${CX}V${fY(1)}H${RE}`} />
            <Wire d={hop(RE, 535, nY(1), CX)} />
            <Resistor x1={535} y1={nY(1)} x2={535} y2={nY(0)} />
            <Wire d={`M535 ${nY(0)}H${RE}`} />
            <L x={553} y={(nY(0) + nY(1)) / 2} sym="impedance" sub="f" anchor="start" />
            {used(0)}
            {used(1)}
            {terminalsOpen(2)}
            <Arrow x1={510} y1={nY(0)} x2={480} y2={nY(0)} cls="fig-current" head={10} />
            <Tx x={500} y={nY(0) - 22} latex="I_1 = -I_2" anchor="middle" w={200} sym="currentRms" />
            {zeroText(2, '0')}
          </g>
        ),
        below: <Tx x={225} y={398} latex="I_b = -\mathrm{j}\sqrt{3}\,U\,/\,(Z_1 + Z_2 + Z_f)" />,
      }
    case 'dlg':
      return {
        label: 'Left, conductors b and c joined together and earthed through a fault impedance, conductor a open. Right, the positive, negative and zero sequence networks in parallel across two rails, with a resistor of three times the fault impedance in series with the zero network; the three sequence currents add to zero.',
        source: true,
        sourceLabel: true,
        active: [true, true, true],
        boundary: ['I_a = 0', 'U_b = U_c = Z_f (I_b + I_c)'],
        left: (
          <g>
            <Conductors ends={[130, 130, 130]} />
            {openEnd(134, LY[0])}
            <g style={redInk}>
              <Wire d={`M130 ${LY[1]}V${LY[2]}`} />
              <Node x={130} y={LY[1]} />
              <Node x={130} y={LY[2]} />
              <Node x={130} y={(LY[1] + LY[2]) / 2} />
              <Resistor x1={130} y1={(LY[1] + LY[2]) / 2} x2={130} y2={292} />
              <Earth x={130} y={292} />
            </g>
            <L x={148} y={(LY[1] + LY[2]) / 2 + 29} sym="impedance" sub="f" anchor="start" />
          </g>
        ),
        right: <Parallel resistor />,
        below: (
          <g>
            <Tx x={225} y={398} latex="I_1 = U\,/\,(Z_1 + Z_2 \parallel (Z_0 + 3Z_f))" />
            <Tx x={225} y={424} latex="I_1 + I_2 + I_0 = 0" sym="currentRms" />
            <T x={225} y={450} anchor="start" cls="fig-small">current in the earth = 3 I₀</T>
          </g>
        ),
      }
    case 'open1':
    case 'open2': {
      const one = v === 'open1'
      const gapY: number[] = one ? [LY[0]] : [LY[1], LY[2]]
      return {
        label: one
          ? 'Left, three conductors with a gap in conductor a only. Right, the three sequence networks in parallel across the break, the positive network carrying the source; the three sequence currents add to zero.'
          : 'Left, three conductors with gaps in conductors b and c, conductor a continuous. Right, the three sequence networks in series in a closed loop, the positive network carrying the source, with the same current in all three.',
        source: true,
        sourceLabel: false,
        active: [true, true, true],
        boundary: one ? ['I_a = 0', '\\Delta U_b = \\Delta U_c = 0'] : ['I_b = I_c = 0', '\\Delta U_a = 0'],
        left: (
          <g>
            <Conductors ends={LY.map((y) => (gapY.includes(y) ? 108 : 190)) as [number, number, number]} />
            {gapY.map((y, i) => {
              const nm = one ? 'A' : i === 0 ? 'B' : 'C'
              return (
                <g key={y}>
                  <g style={redInk}>
                    {conductor(y, 152, 190)}
                    <circle className="fig-element" cx={112} cy={y} r={4} />
                    <circle className="fig-element" cx={148} cy={y} r={4} />
                  </g>
                  <T x={112} y={y - 16} cls="fig-small">{nm}</T>
                  <T x={148} y={y - 16} cls="fig-small">{`${nm}′`}</T>
                </g>
              )
            })}
            <T x={10} y={316} anchor="start" cls="fig-small">ΔU: voltage across the gap</T>
          </g>
        ),
        right: one ? (
          <Parallel />
        ) : (
          <g>
            {chain}
            <Wire d={`M${RE} ${fY(2)}H${RC}V${nY(0)}H${RE}`} />
            {arrowTop}
            {loopLabel('I_0 = I_1 = I_2 = I_a / 3')}
          </g>
        ),
        below: one ? (
          <g>
            <Tx x={225} y={398} latex="I_1 + I_2 + I_0 = 0" sym="currentRms" />
            <T x={225} y={424} anchor="start" cls="fig-small">source: voltage across the break before the fault</T>
            <T x={225} y={442} anchor="start" cls="fig-small">impedances: the whole network seen from the break</T>
          </g>
        ) : (
          <g>
            <Tx x={225} y={398} latex="\text{no zero-sequence path } (Z_0 \to \infty):\; I_a = 0" w={400} sym="currentRms" />
            <T x={225} y={424} anchor="start" cls="fig-small">source: voltage across the break before the fault</T>
            <T x={225} y={442} anchor="start" cls="fig-small">impedances: the whole network seen from the break</T>
          </g>
        ),
      }
    }
  }
}

/** The three networks in parallel: N rail inside, F rail outside; hops where an F link crosses the N rail. */
function Parallel({ resistor = false }: { resistor?: boolean }) {
  const arrows = [0, 1, 2] as const
  return (
    <g>
      {/* N terminals to the N rail */}
      <Wire d={`M${RE} ${nY(0)}H${NR}M${RE} ${nY(1)}H${NR}M${RE} ${nY(2)}H${NR}M${NR} ${nY(0)}V${nY(2)}`} />
      {/* F terminals to the F rail */}
      <Wire d={`${hop(RE, FR, fY(0), NR)}${hop(RE, FR, fY(1), NR)}M${FR} ${fY(0)}V${fY(2)}`} />
      {resistor ? (
        <g>
          <Wire d={`M${RE} ${fY(2)}H${FR}`} />
          <Resistor x1={RE + 10} y1={fY(2)} x2={RE + 70} y2={fY(2)} />
          <T x={RE + 24} y={fY(2) + 22} anchor="end">3</T>
          <L x={RE + 28} y={fY(2) + 22} sym="impedance" sub="f" anchor="start" />
        </g>
      ) : (
        <Wire d={`M${RE} ${fY(2)}H${FR}`} />
      )}
      {arrows.map((k) => (
        <g key={k}>
          <Arrow x1={FR - 38} y1={fY(k)} x2={FR - 8} y2={fY(k)} cls="fig-current" head={9} />
          <Tx x={FR - 23} y={fY(k) - 15} latex={`I_${[1, 2, 0][k]}`} anchor="middle" w={60} sym="currentRms" />
        </g>
      ))}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Node x={RE} y={nY(k)} />
          <Node x={RE} y={fY(k)} />
        </g>
      ))}
      <Node x={NR} y={nY(1)} />
      <Node x={NR} y={nY(2)} />
      <Node x={FR} y={fY(0)} />
      <Node x={FR} y={fY(1)} />
      <Node x={FR} y={fY(2)} />
    </g>
  )
}

function SequenceConnection({ variant }: { variant: Variant }) {
  const s = spec(variant)
  const zsub = ['1', '2', '0']
  return (
    <Svg w={W} h={H} label={s.label}>
      <Tag x={10}>In the phase quantities</Tag>
      <Tag x={225}>In the sequence networks</Tag>
      <line className="fig-dim" x1={208} y1={10} x2={208} y2={H - 8} />
      {s.left}
      {s.boundary.map((b, i) => (
        <Tx key={b} x={10} y={376 + 26 * i} latex={b} w={196} sym="currentRms" />
      ))}
      {([0, 1, 2] as const).map((k) => (
        <Net key={k} k={k} active={s.active[k]} source={k === 0 && s.source} sourceLabel={s.sourceLabel} zsub={zsub[k]} />
      ))}
      {s.right}
      {s.below}
    </Svg>
  )
}

export const SeqThreePhase = () => <SequenceConnection variant="threePhase" />
export const SeqSlg = () => <SequenceConnection variant="slg" />
export const SeqPp = () => <SequenceConnection variant="pp" />
export const SeqDlg = () => <SequenceConnection variant="dlg" />
export const SeqOpenOne = () => <SequenceConnection variant="open1" />
export const SeqOpenTwo = () => <SequenceConnection variant="open2" />

// ---------- charts ----------

const eq = (id: string) => content.equation.get(id)!
const KTICKS = [0.1, 0.3, 1, 3, 10, 30, 100]
const kfmt = (v: number) => String(v)

/** Bolted-fault currents in units of U/X_1 against k = X_0/X_1 (X_1 = X_2, R_f = 0, U = 1). */
export function FaultCurrentVsZ0() {
  const sc = (id: string, unknown: string, k: number) => solveEquation(eq(id), unknown, { voltageRms: 1, reactance_1: 1, reactance_2: 1, reactance_0: k, resistance_f: 0 })
  // phase current of the two-phase-to-earth fault: Fortescue algebra with equal X_1 = X_2, plain arithmetic (no solved form registered)
  const dlgPhase = (k: number) => (Math.sqrt(3) / 2) * Math.sqrt(1 + 3 / (1 + 2 * k) ** 2)
  return (
    <Chart
      w={640}
      h={380}
      label="Five curves of bolted fault current in per unit of the three-phase current against the ratio of zero- to positive-sequence reactance on a logarithmic axis from 0.1 to 100. The three-phase current is flat at 1, the phase-to-phase current is flat at 0.87, the single-phase current falls from 1.5 to near 0, the two-phase-to-earth phase current falls from 1.7 to 0.87 and its earth current falls from 2.5 to near 0."
      x={{ min: 0.1, max: 100, log: true, ticks: KTICKS, format: kfmt, unit: 'X₀ / X₁' }}
      y={{ min: 0, max: 2.6, ticks: [0, 0.5, 1, 1.5, 2, 2.5], unit: 'current / (U / X₁), per unit' }}
      series={[
        { fn: (k) => sc('three-phase-fault-current-rf', 'currentRms_f', k), tone: 'muted', dash: 'dash', legend: 'three-phase' },
        { fn: (k) => sc('pp-fault-current-rf', 'currentRms_f', k), tone: 'field', legend: 'phase-to-phase' },
        { fn: (k) => sc('slg-fault-current-rf', 'currentRms_f', k), tone: 'current', legend: 'single phase-to-earth' },
        { fn: dlgPhase, tone: 'motion', legend: 'two-phase-to-earth, phase current' },
        { fn: (k) => sc('dlg-earth-current-rf', 'currentRms_E', k), tone: 'force', legend: 'two-phase-to-earth, earth current 3 I₀' },
      ]}
      vrules={[{ at: 1, label: 'X₀ = X₁' }]}
      bands={[{ x: [1, 3], y: [0, 2.6], tone: 'field', label: 'effective earthing' }]}
      note="X₁ = X₂, resistances neglected; large X₀/X₁: resistance or isolated neutral"
    />
  )
}

/** The four faults against the fault resistance, for the 20 kV bus of the problem. */
export function FaultCurrentVsRf() {
  const U = 20000 / Math.sqrt(3)
  const X = { reactance_1: 1.2, reactance_2: 1.2, reactance_0: 3.6, voltageRms: U }
  const f = (id: string, unknown: string) => (r: number) => solveEquation(eq(id), unknown, { ...X, resistance_f: r })
  const three = f('three-phase-fault-current-rf', 'currentRms_f')
  const pp = f('pp-fault-current-rf', 'currentRms_f')
  const slg = f('slg-fault-current-rf', 'currentRms_f')
  const dlg = f('dlg-earth-current-rf', 'currentRms_E')
  return (
    <Chart
      w={640}
      h={400}
      label="Four curves of fault current in amperes against fault resistance on logarithmic axes. Below about 1 ohm the currents are 4 to 10 kiloamperes, in the order three-phase, phase-to-phase, single-phase, two-phase-to-earth; they all fall as the resistance grows and tend to a line of slope minus one, reaching from 6 to 20 amperes at 1000 ohm. A band from 100 to 1000 ohm is marked high-impedance faults."
      x={{ min: 0.1, max: 1000, log: true, ticks: [0.1, 1, 10, 100, 1000], format: String, sym: 'resistance', sub: 'f', unit: 'Ω' }}
      y={{ min: 5, max: 20000, log: true, ticks: [10, 100, 1000, 10000], format: String, sym: 'currentRms', unit: 'A' }}
      series={[
        { fn: three, tone: 'muted', legend: 'three-phase' },
        { fn: pp, tone: 'field', legend: 'phase-to-phase' },
        { fn: slg, tone: 'current', legend: 'single phase-to-earth', dash: 'dash' },
        { fn: dlg, tone: 'force', legend: 'two-phase-to-earth (earth current)' },
      ]}
      legend="bl"
      vrules={[{ at: 10, label: '10 Ω (problem)' }]}
      marks={[
        { x: 10, y: three(10), tone: 'muted' },
        { x: 10, y: pp(10), tone: 'field' },
        { x: 10, y: slg(10), tone: 'current' },
        { x: 10, y: dlg(10), tone: 'force' },
      ]}
      bands={[{ x: [100, 1000], y: [5, 20000], tone: 'copper', label: 'high-impedance faults' }]}
      note="20 kV bus: U = 11.5 kV, X₁ = X₂ = 1.2 Ω, X₀ = 3.6 Ω"
    />
  )
}

/** Highest healthy-phase voltage over the pre-fault phase voltage against X_0/X_1. */
export function EarthFaultFactor() {
  const ke = (k: number) => solveEquation(eq('earth-fault-factor'), 'earthFaultFactor', { reactance_0: k, reactance_1: 1 })
  // two-phase-to-earth: healthy-phase voltage 3 X_0 / (X_1 + 2 X_0) with X_1 = X_2, plain arithmetic (no solved form registered)
  const dlg = (k: number) => (3 * k) / (1 + 2 * k)
  return (
    <Chart
      w={640}
      h={380}
      label="Two curves of the highest healthy-phase voltage relative to the pre-fault phase voltage against the ratio of zero- to positive-sequence reactance on a logarithmic axis. The single-phase-fault curve rises from 0.87 through 1 at a ratio of 1 and 1.25 at 3 to 1.73 for large ratios; the two-phase-to-earth curve rises from 0.25 through 1 to 1.5. Horizontal lines mark 1.4, the limit of effective earthing, and the square root of 3."
      x={{ min: 0.1, max: 100, log: true, ticks: KTICKS, format: kfmt, unit: 'X₀ / X₁' }}
      y={{ min: 0.5, max: 2, ticks: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2], unit: 'highest healthy-phase voltage / U' }}
      series={[
        { fn: ke, tone: 'current', sym: 'earthFaultFactor', legend: 'single phase-to-earth' },
        { fn: dlg, tone: 'force', legend: 'two-phase-to-earth' },
      ]}
      legend="tl"
      hrules={[
        { at: 1, label: 'no rise' },
        { at: 1.4, label: 'limit of effective earthing' },
        { at: Math.sqrt(3), label: 'isolated neutral (line voltage)' },
        { at: 1.5, label: 'two-phase-to-earth limit' },
      ]}
    />
  )
}
