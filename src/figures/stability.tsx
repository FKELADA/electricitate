// End of Part II drawings: networks, lines, power–angle curve, sequences, dq frame, energy well.
import { useState } from 'react'
import { Tex } from '../components/Tex'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Arrow, Capacitor, Inductor, L, MidArrow, Resistor, Svg, T, Wire } from './kit'
import { Chart } from './chart'

const eq = (id: string) => content.equation.get(id)!
const path = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`

/** Five buses and their branches, with currents injected at the buses. */
/** A segment shortened by r at both ends, so that it meets two circles at their edges. */
function trim([x1, y1]: [number, number], [x2, y2]: [number, number], r: number) {
  const d = Math.hypot(x2 - x1, y2 - y1)
  const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d]
  return { x1: x1 + ux * r, y1: y1 + uy * r, x2: x2 - ux * r, y2: y2 - uy * r }
}

export function NetworkGraphFig() {
  const bus: Record<number, [number, number]> = { 1: [90, 80], 2: [260, 60], 3: [420, 110], 4: [170, 220], 5: [360, 240] }
  const branches: [number, number][] = [[1, 2], [2, 3], [1, 4], [2, 4], [4, 5], [3, 5], [2, 5]]
  return (
    <Svg w={520} h={300} label="Five buses joined by seven branches; currents are injected at some buses by generators and drawn at others by loads">
      {branches.map(([a, b]) => (
        // edges stop at the circles: nothing runs under the bus numbers
        <line key={`${a}${b}`} className="fig-wire" {...trim(bus[a], bus[b], 14)} strokeWidth={2.5} />
      ))}
      {Object.entries(bus).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r={14} className="fig-element" />
          <T x={x} y={y}>
            {k}
          </T>
        </g>
      ))}
      <Arrow x1={30} y1={40} x2={74} y2={70} cls="fig-current" head={8} />
      <Arrow x1={470} y1={70} x2={436} y2={98} cls="fig-current" head={8} />
      <Arrow x1={170} y1={238} x2={170} y2={282} cls="fig-current" head={8} />
      <Arrow x1={360} y1={258} x2={360} y2={292} cls="fig-current" head={8} />
      <L x={60} y={40} sym="nodeCurrents" anchor="start" />
      <T x={485} y={56} anchor="end" cls="fig-small">
        generator injects
      </T>
      <T x={260} y={286} cls="fig-small">
        loads draw current out
      </T>
      <T x={260} y={20} cls="fig-small">
        buses are nodes, lines and transformers are edges
      </T>
    </Svg>
  )
}

/** The π model of a line: series R and L, half the capacitance at each end. */
export function PiLineModel() {
  return (
    <Svg w={560} h={240} label="The pi model of a line: a series resistance and inductance between the two ends, and half of the line's capacitance from each end to neutral">
      <Wire d="M40 70 H120" />
      <Resistor x1={120} y1={70} x2={230} y2={70} />
      <Inductor x1={230} y1={70} x2={340} y2={70} />
      <Wire d="M340 70 H520" />
      <Wire d="M80 70 V110 M80 170 V200 M470 70 V110 M470 170 V200 M40 200 H520" />
      <Capacitor x1={80} y1={110} x2={80} y2={170} />
      <Capacitor x1={470} y1={110} x2={470} y2={170} />
      <circle className="fig-node" cx={80} cy={70} r={4} />
      <circle className="fig-node" cx={470} cy={70} r={4} />
      <L x={175} y={44} sym="resistance" />
      <L x={285} y={44} sym="inductance" />
      <L x={104} y={140} sym="capacitance" anchor="start" />
      <T x={445} y={140} anchor="end" cls="fig-small">
        half the capacitance at each end
      </T>
      <T x={40} y={52} anchor="start" cls="fig-small">
        sending end
      </T>
      <T x={520} y={52} anchor="end" cls="fig-small">
        receiving end
      </T>
      <T x={280} y={226} cls="fig-small">
        R = R′ℓ, L = L′ℓ, C = C′ℓ for a line of length ℓ (per phase, to neutral)
      </T>
    </Svg>
  )
}

/** P = P_max sin δ, with the operating point for a chosen power. */
export function PowerAngleCurve() {
  const [share, setShare] = useState(0.5) // transferred power as a fraction of the maximum
  const U = 230940 // 400 kV between phases
  const X = 60
  const par = { voltageRms_1: U, voltageRms_2: U, reactance: X }
  const pmax = solveEquation(eq('power-transfer'), 'activePower', { ...par, loadAngle: Math.PI / 2 })
  const p = share * pmax
  const d = solveEquation(eq('power-transfer'), 'loadAngle', { activePower: p, ...par })
  const deg = (v: number) => `${Math.round((v * 180) / Math.PI)}°`
  return (
    <div className="fig-interactive">
      <Chart
        label="The power transferred through a reactance rises as the sine of the angle between the two voltages, up to a maximum at 90 degrees; the operating point moves along the curve as the power changes"
        x={{ min: 0, max: Math.PI, ticks: [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI], format: deg, sym: 'loadAngle' }}
        y={{ min: 0, max: pmax * 1.15, ticks: [0, 0.5e9, 1e9, 1.5e9, 2e9, 2.5e9], format: (v) => String(v / 1e9), sym: 'activePower', unit: 'GW' }}
        series={[{ fn: (a: number) => solveEquation(eq('power-transfer'), 'activePower', { ...par, loadAngle: a }), tone: 'field', samples: 181 }]}
        hrules={[{ at: p }]}
        vrules={[{ at: Math.PI / 2, label: 'maximum at 90°' }]}
        marks={[
          { x: d, y: p, tone: 'current', r: 6, label: 'stable', side: 'below' },
          { x: Math.PI - d, y: p, tone: 'muted', r: 6, label: 'unstable', side: 'below' },
        ]}
        note="400 kV line, reactance 60 Ω"
      />
      <div className="fig-controls">
        <label>
          power = {Math.round(share * 100)} % of the maximum
          <input type="range" min={0.05} max={0.99} step={0.01} value={share} onChange={(e) => setShare(Number(e.target.value))} />
        </label>
        <span>
          <Tex>\delta</Tex> = {((d * 180) / Math.PI).toFixed(1)}° (400 kV, X = 60 Ω, maximum {(pmax / 1e9).toFixed(2)} GW)
        </span>
      </div>
    </div>
  )
}

/** Positive, negative and zero sequence sets. */
export function SequencePhasors() {
  const sets: { title: string; sub: string; angles: number[] }[] = [
    { title: 'positive sequence: a, b, c', sub: '1', angles: [0, -120, 120] },
    { title: 'negative sequence: a, c, b', sub: '2', angles: [0, 120, -120] },
    { title: 'zero sequence: all in phase', sub: '0', angles: [0, 0, 0] },
  ]
  const cls = ['ph-a', 'ph-b', 'ph-c']
  return (
    <Svg w={600} h={250} label="Three sets of three phasors: the positive sequence turning a, b, c; the negative sequence in the reverse order; the zero sequence with three equal phasors">
      {sets.map((s, k) => {
        const cx = 100 + k * 200
        const cy = 120
        return (
          <g key={s.sub}>
            {s.angles.map((a, j) => {
              const r = 60
              const off = s.sub === '0' ? (j - 1) * 16 : 0 // the three equal phasors drawn apart, far enough for their labels
              const rad = (a * Math.PI) / 180
              return (
                <g key={j}>
                  <Arrow x1={cx + off * Math.sin(rad)} y1={cy + off} x2={cx + r * Math.cos(rad)} y2={cy - r * Math.sin(rad) + off} cls={`fig-phase ${cls[j]}`} head={8} />
                  <T x={cx + (r + 16) * Math.cos(rad)} y={cy - (r + 16) * Math.sin(rad) + off} cls="fig-small">
                    {'abc'[j]}
                  </T>
                </g>
              )
            })}
            <L x={cx} y={205} sym="voltageRms" sub={s.sub} />
            <T x={cx} y={232} cls="fig-small">
              {s.title}
            </T>
          </g>
        )
      })}
    </Svg>
  )
}

/** The stationary a, b, c axes and the rotating d, q axes. */
export function DqFrame() {
  const [deg, setDeg] = useState(30)
  const th = (deg * Math.PI) / 180
  const cx = 220
  const cy = 160
  const R = 120
  const ax = (a: number, r: number): [number, number] => [cx + r * Math.cos(a), cy - r * Math.sin(a)]
  // A space vector a little ahead of the d axis.
  const v = th + 0.5
  return (
    <div className="fig-interactive">
      <Svg w={460} h={320} label="Three fixed axes a, b and c at 120 degrees, two rotating axes d and q at right angles turned by the angle theta, and a space vector seen from both">
        {[0, 120, 240].map((a, k) => {
          const [x, y] = ax((a * Math.PI) / 180, R + 10)
          return (
            <g key={a}>
              <line className="fig-axis" x1={cx} y1={cy} x2={x} y2={y} />
              {/* fixed-axis labels sit a little clockwise of their axis, rotating-axis labels a little anticlockwise,
                  so that when q passes over b (at 30°) or d over a, the two letters stay apart */}
              <T x={ax((a * Math.PI) / 180 - 0.12, R + 26)[0]} y={ax((a * Math.PI) / 180 - 0.12, R + 26)[1]} cls="fig-small">
                {'abc'[k]}
              </T>
            </g>
          )
        })}
        <Arrow x1={cx} y1={cy} x2={ax(th, R)[0]} y2={ax(th, R)[1]} cls="fig-arrow" head={9} />
        <Arrow x1={cx} y1={cy} x2={ax(th + Math.PI / 2, R)[0]} y2={ax(th + Math.PI / 2, R)[1]} cls="fig-arrow" head={9} />
        <T x={ax(th + 0.14, R + 16)[0]} y={ax(th + 0.14, R + 16)[1]}>
          d
        </T>
        <T x={ax(th + Math.PI / 2 + 0.14, R + 16)[0]} y={ax(th + Math.PI / 2 + 0.14, R + 16)[1]}>
          q
        </T>
        <Arrow x1={cx} y1={cy} x2={ax(v, 90)[0]} y2={ax(v, 90)[1]} cls="fig-force" head={10} />
        <path className="fig-dim" d={`M${cx + 40} ${cy} A40 40 0 0 0 ${ax(th, 40)[0]} ${ax(th, 40)[1]}`} />
        <L x={ax(th / 2, 58)[0]} y={ax(th / 2, 58)[1]} sym="angle" />
        <MidArrow x={ax(th + 0.35, R - 25)[0]} y={ax(th + 0.35, R - 25)[1]} angle={-(th + 0.35) - Math.PI / 2} cls="fig-motion" size={7} />
        <T x={cx} y={305} cls="fig-small">
          d and q turn with the rotor: seen from them, the space vector (violet) stands still
        </T>
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>\theta</Tex> = {deg}°
          <input type="range" min={0} max={360} step={1} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
        </label>
      </div>
    </div>
  )
}

/** The transient energy of a machine on an infinite bus: a well around the stable point. */
export function EnergyWell() {
  const [deg0, setDeg0] = useState(30)
  const U = 230940
  const X = 160 // maximum transfer 1 GW
  const pe = (d: number) => solveEquation(eq('power-transfer'), 'activePower', { voltageRms_1: U, voltageRms_2: U, reactance: X, loadAngle: d })
  const d0 = (deg0 * Math.PI) / 180
  const pm = pe(d0)
  // Potential energy W(δ) = ∫_{δ0}^{δ} (P_e − P_m) dδ, integrated numerically from the registered power–angle law.
  const n = 360
  const lo = -Math.PI / 2
  const hi = (3 * Math.PI) / 2
  const pts: [number, number][] = []
  let w = 0
  let prev = lo
  const wAt: number[] = []
  for (let k = 0; k <= n; k++) {
    const d = lo + ((hi - lo) * k) / n
    if (k > 0) w += ((pe(d) + pe(prev)) / 2 - pm) * (d - prev)
    wAt.push(w)
    pts.push([d, w])
    prev = d
  }
  const iw0 = Math.round(((d0 - lo) / (hi - lo)) * n)
  const base = wAt[iw0]
  const ys = pts.map(([, y]) => y - base)
  const ymin = Math.min(...ys)
  const ymax = Math.max(...ys.slice(0, Math.round(((Math.PI - lo) / (hi - lo)) * n) + 40))
  const x0 = 50
  const x1 = 510
  const top = 30
  const bot = 230
  const X_ = (d: number) => x0 + ((x1 - x0) * (d - lo)) / (hi - lo)
  const Y_ = (v: number) => bot - ((bot - top) * (v - ymin)) / (ymax - ymin || 1)
  const curve = pts.map(([d], k): [number, number] => [X_(d), Y_(ys[k])])
  const dsad = Math.PI - d0
  const isad = Math.round(((dsad - lo) / (hi - lo)) * n)
  return (
    <div className="fig-interactive">
      <Svg w={560} h={280} label="The energy of the rotor against its angle: a well around the stable operating point, with a rim at the unstable point; a disturbance that gives the rotor more energy than the rim height makes it slip out of step">
        <path d={path(curve)} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
        <line className="fig-dim" x1={x0} y1={Y_(ys[isad])} x2={x1} y2={Y_(ys[isad])} strokeDasharray="5 4" />
        <circle cx={X_(d0)} cy={Y_(0)} r={8} fill="var(--fig-current)" />
        <circle cx={X_(dsad)} cy={Y_(ys[isad])} r={6} fill="none" stroke="var(--fig-current)" strokeWidth={2} />
        <T x={X_(d0)} y={Y_(0) + 20} cls="fig-small">
          stable point δ₀
        </T>
        <T x={X_(dsad)} y={Y_(ys[isad]) - 16} cls="fig-small">
          rim: unstable point π − δ₀
        </T>
        <T x={x1} y={Y_(ys[isad]) - 6} anchor="end" cls="fig-small">
          critical energy
        </T>
        <L x={x1 + 14} y={bot + 18} sym="loadAngle" anchor="start" />
        <T x={x0} y={bot + 22} anchor="start" cls="fig-small">
          −90°
        </T>
        <T x={x1} y={bot + 22} anchor="end" cls="fig-small">
          270°
        </T>
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>{'\\delta_0'}</Tex> = {deg0}°
          <input type="range" min={5} max={80} step={1} value={deg0} onChange={(e) => setDeg0(Number(e.target.value))} />
        </label>
        <span>a heavier load (larger δ₀) makes the well shallower</span>
      </div>
    </div>
  )
}
