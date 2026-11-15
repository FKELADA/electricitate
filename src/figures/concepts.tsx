// Drawings added in the figure sweep: current, complex plane, three phases, resonance, the induction motor, DC versus AC.
import { useState } from 'react'
import { Tex } from '../components/Tex'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { AcSource, Arrow, DcSource, FieldDot, Inductor, L, MidArrow, Svg, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!
const path = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`

/** Charges crossing a section of a wire: the current is the charge per unit time through the section. */
export function CurrentSection() {
  const charges = [
    [90, 128], [140, 160], [180, 138], [230, 170], [275, 132], [330, 158], [370, 140], [420, 168], [460, 130], [120, 175], [300, 120], [395, 120],
  ]
  return (
    <Svg w={560} h={300} label="A wire seen from the side with charges drifting along it; an oval cross-section marks the surface through which the charge is counted">
      <path className="fig-copper-fill" d="M50 110 H510 A14 40 0 0 1 510 190 H50 A14 40 0 0 1 50 110 Z" opacity={0.55} />
      <ellipse className="fig-surface-fill" cx={300} cy={150} rx={16} ry={40} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
      {charges.map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r={6} className="fig-charge" fill="var(--fig-current)" opacity={0.85} />
          <Arrow x1={x + 8} y1={y} x2={x + 30} y2={y} cls="fig-current" head={6} />
        </g>
      ))}
      <L x={300} y={88} sym="area" />
      <MidArrow x={540} y={150} angle={0} cls="fig-current" size={10} />
      <L x={540} y={124} sym="current" />
      <L x={140} y={220} sym="charge" />
      <T x={280} y={240} cls="fig-small">
        count the charge crossing the section in a short time: that is the current
      </T>
      <T x={280} y={262} cls="fig-small">
        positive charges drawn moving with the current (in a metal, electrons drift the other way)
      </T>
    </Svg>
  )
}

/** The unit circle: e^{jθ} and its projections. */
export function ComplexPlane() {
  const [deg, setDeg] = useState(40)
  const th = (deg * Math.PI) / 180
  const cx = 230
  const cy = 170
  const R = 120
  const px = cx + R * Math.cos(th)
  const py = cy - R * Math.sin(th)
  return (
    <div className="fig-interactive">
      <Svg w={480} h={330} label="The complex plane with the unit circle; the point e to the j theta lies on the circle at angle theta, its projection on the real axis is cos theta and on the imaginary axis sin theta">
        <line className="fig-axis" x1={70} y1={cy} x2={400} y2={cy} />
        <line className="fig-axis" x1={cx} y1={20} x2={cx} y2={320} />
        <T x={405} y={cy - 12} anchor="start" cls="fig-small">
          real axis
        </T>
        <T x={cx + 8} y={22} anchor="start" cls="fig-small">
          imaginary axis
        </T>
        <circle className="fig-field-circle" cx={cx} cy={cy} r={R} strokeDasharray="4 4" />
        <line className="fig-dim" x1={px} y1={py} x2={px} y2={cy} strokeDasharray="5 4" />
        <line className="fig-dim" x1={px} y1={py} x2={cx} y2={py} strokeDasharray="5 4" />
        <Arrow x1={cx} y1={cy} x2={px} y2={py} cls="fig-arrow" head={10} />
        <circle className="fig-node" cx={px} cy={py} r={5} />
        <T x={px + (Math.cos(th) >= 0 ? 12 : -12)} y={py - 12} anchor={Math.cos(th) >= 0 ? 'start' : 'end'}>
          e^(jθ)
        </T>
        <line className="fig-current-line" x1={cx} y1={cy + 4} x2={px} y2={cy + 4} stroke="var(--fig-current)" strokeWidth={4} />
        <line x1={cx - 4} y1={cy} x2={cx - 4} y2={py} stroke="var(--fig-field)" strokeWidth={4} />
        <T x={(cx + px) / 2} y={cy + 22} cls="fig-small">
          cos θ
        </T>
        <T x={cx - 10} y={(cy + py) / 2} anchor="end" cls="fig-small">
          sin θ
        </T>
        <path className="fig-dim" d={`M${cx + 35} ${cy} A35 35 0 ${th > Math.PI ? 1 : 0} 0 ${cx + 35 * Math.cos(th)} ${cy - 35 * Math.sin(th)}`} />
        <L x={cx + 52 * Math.cos(th / 2)} y={cy - 52 * Math.sin(th / 2)} sym="angle" />
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>\theta</Tex> = {deg}°
          <input type="range" min={0} max={360} step={1} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
        </label>
        <span>
          cos θ = {Math.cos(th).toFixed(2)}, sin θ = {Math.sin(th).toFixed(2)}
        </span>
      </div>
    </div>
  )
}

/** Three phase voltages: their waveforms over one period and their phasors, with one line voltage. */
export function ThreePhaseWaves() {
  const W = 300
  const y0 = 150
  const A = 70
  const lags = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]
  const wave = (lag: number) =>
    path(Array.from({ length: 121 }, (_, k): [number, number] => [30 + (k / 120) * W, y0 - A * Math.cos((k / 120) * 2 * Math.PI - lag)]))
  const cx = 470
  const cy = 150
  const R = 80
  // Phasors at angle −lag (lagging = clockwise; drawn with y up).
  const tip = (lag: number): [number, number] => [cx + R * Math.cos(-lag), cy - R * Math.sin(-lag)]
  const [ax, ay] = tip(0)
  const [bx, by] = tip(lags[1])
  return (
    <Svg w={600} h={300} label="Left: three sine waves a third of a period apart. Right: three equal phasors 120 degrees apart, and the line voltage between two phases, longer by the square root of three">
      <line className="fig-axis" x1={30} y1={y0} x2={30 + W} y2={y0} />
      {lags.map((lag, k) => (
        <g key={k} className={`phase-traces ${['ph-a', 'ph-b', 'ph-c'][k]}`}>
          <path d={wave(lag)} />
        </g>
      ))}
      <T x={30 + W / 2} y={y0 + A + 34} cls="fig-small">
        one period: the three voltages peak in turn
      </T>
      {lags.map((lag, k) => {
        const [x, y] = tip(lag)
        return (
          <g key={k}>
            <Arrow x1={cx} y1={cy} x2={x} y2={y} cls={`fig-phase ${['ph-a', 'ph-b', 'ph-c'][k]}`} head={9} />
            <L x={cx + (R + 22) * Math.cos(-lag)} y={cy - (R + 22) * Math.sin(-lag)} sym="voltageRms" sub={'abc'[k]} />
          </g>
        )
      })}
      <Arrow x1={bx} y1={by} x2={ax} y2={ay} cls="fig-arrow" head={9} />
      <L x={(ax + bx) / 2 + 26} y={(ay + by) / 2 + 4} sym="lineVoltage" anchor="start" />
      <T x={cx} y={275} cls="fig-small">
        phasors 120° apart
      </T>
    </Svg>
  )
}

/** Current of a series RLC circuit against frequency, for a chosen resistance. */
export function ResonanceCurve() {
  const [R, setR] = useState(10)
  const Lh = 2.5e-4
  const C = 1.013e-10
  const U = 1
  const w0 = solveEquation(eq('rlc-natural-frequency'), 'naturalFrequency', { inductance: Lh, capacitance: C })
  const f0 = solveEquation(eq('angular-frequency'), 'frequency', { angularSpeed: w0 })
  const Q = solveEquation(eq('series-quality-factor'), 'qualityFactor', { resistance: R, inductance: Lh, capacitance: C })
  const current = (f: number) => {
    const w = solveEquation(eq('angular-frequency'), 'angularSpeed', { frequency: f })
    const XL = solveEquation(eq('inductive-reactance'), 'inductiveReactance', { angularSpeed: w, inductance: Lh })
    const XC = solveEquation(eq('capacitive-reactance'), 'capacitiveReactance', { angularSpeed: w, capacitance: C })
    const Z = solveEquation(eq('series-impedance'), 'impedance', { resistance: R, inductiveReactance: XL, capacitiveReactance: XC })
    return solveEquation(eq('phasor-ohm'), 'currentRms', { voltageRms: U, impedance: Z })
  }
  const x0 = 60
  const x1 = 520
  const yb = 250
  const H = 200
  const Imax = U / R // the peak: at resonance only the resistance is left
  const span = 0.05 // ±5 % around the resonant frequency
  const fs = Array.from({ length: 241 }, (_, k) => f0 * (1 - span + (2 * span * k) / 240))
  const pts = fs.map((f, k): [number, number] => [x0 + ((x1 - x0) * k) / 240, yb - (H * Math.min(current(f), Imax)) / Imax])
  const fx = (f: number) => x0 + ((x1 - x0) * (f / f0 - 1 + span)) / (2 * span)
  return (
    <div className="fig-interactive">
      <Svg w={560} h={300} label="Current in a series RLC circuit against frequency: a peak at the resonant frequency, sharper when the resistance is small">
        <line className="fig-axis" x1={x0} y1={yb} x2={x1 + 10} y2={yb} strokeDasharray="none" />
        <line className="fig-axis" x1={x0} y1={yb} x2={x0} y2={yb - H - 20} strokeDasharray="none" />
        <line className="fig-dim" x1={fx(f0)} y1={yb} x2={fx(f0)} y2={yb - H - 10} strokeDasharray="4 4" />
        <path d={path(pts)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
        <L x={x0 - 14} y={yb - H - 12} sym="currentRms" anchor="end" />
        <L x={x1 + 14} y={yb + 14} sym="frequency" anchor="start" />
        <T x={fx(f0)} y={yb + 18} cls="fig-small">
          f₀ = {formatPlain(f0, 'Hz')}
        </T>
        <T x={fx(f0 * (1 - span))} y={yb + 18} anchor="start" cls="fig-small">
          0.95 f₀
        </T>
        <T x={fx(f0 * (1 + span))} y={yb + 18} anchor="end" cls="fig-small">
          1.05 f₀
        </T>
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>R</Tex> = {R} Ω
          <input type="range" min={1} max={200} step={1} value={R} onChange={(e) => setR(Number(e.target.value))} />
        </label>
        <span>
          L = 250 µH, C ≈ 101 pF, 1 V · peak {formatPlain(Imax, 'A')} · <Tex>{'Q_\\mathrm{f}'}</Tex> = {Q.toFixed(0)}
        </span>
      </div>
    </div>
  )
}

/** End view of an induction motor: three-phase stator, squirrel-cage rotor, rotating field. */
export function SquirrelCage() {
  const cx = 230
  const cy = 165
  const slots = Array.from({ length: 12 }, (_, k) => (k * Math.PI) / 6)
  const bars = Array.from({ length: 16 }, (_, k) => (k * Math.PI) / 8)
  const phase = ['ph-a', 'ph-c', 'ph-b']
  return (
    <Svg w={500} h={330} label="End view of an induction motor: a stator ring with windings of three phases, a rotor with bars short-circuited at both ends, a field turning faster than the rotor">
      <circle cx={cx} cy={cy} r={140} className="fig-iron" />
      <circle cx={cx} cy={cy} r={98} fill="var(--surface)" stroke="var(--fig-ink)" />
      {slots.map((a, k) => (
        <rect key={k} className={`fig-element ${phase[k % 3]}`} x={cx + 118 * Math.cos(a) - 7} y={cy - 118 * Math.sin(a) - 7} width={14} height={14} rx={2} />
      ))}
      <circle cx={cx} cy={cy} r={88} className="fig-iron" opacity={0.6} />
      {bars.map((a, k) => (
        <circle key={k} cx={cx + 74 * Math.cos(a)} cy={cy - 74 * Math.sin(a)} r={7} className="fig-copper-fill" />
      ))}
      <circle cx={cx} cy={cy} r={10} fill="var(--fig-ink)" />
      <Arrow x1={cx - 60} y1={cy + 40} x2={cx + 60} y2={cy - 40} cls="fig-arrow fig-field-sum" head={12} />
      <L x={cx + 74} y={cy - 56} sym="Bvec" anchor="start" />
      <path className="fig-motion" d={`M${cx + 160} ${cy + 40} A165 165 0 0 0 ${cx + 120} ${cy - 110}`} />
      <MidArrow x={cx + 120} y={cy - 110} angle={-2.2} cls="fig-motion" size={8} />
      <L x={cx + 168} y={cy - 70} sym="synchronousSpeed" anchor="start" />
      <path className="fig-dim" d={`M${cx + 55} ${cy + 30} A62 62 0 0 0 ${cx + 30} ${cy - 54}`} />
      <MidArrow x={cx + 30} y={cy - 54} angle={-2.1} cls="fig-arrow" size={6} />
      <L x={cx + 22} y={cy + 48} sym="rotorSpeed" />
      <FieldDot x={cx + 74} y={cy} out r={7} cls="fig-current" />
      <FieldDot x={cx - 74} y={cy} out={false} r={7} cls="fig-current" />
      <T x={cx} y={318} cls="fig-small">
        stator: windings of phases a, b, c · rotor: bars shorted by end rings
      </T>
    </Svg>
  )
}

/** Edison's low-voltage DC distribution against high-voltage AC with transformers. */
export function DcVsAc() {
  const house = (x: number, y: number) => (
    <path className="fig-element" d={`M${x - 14} ${y + 14} V${y - 4} L${x} ${y - 16} L${x + 14} ${y - 4} V${y + 14} Z`} />
  )
  const transformer = (x: number, y: number) => (
    <g>
      <Inductor x1={x - 8} y1={y - 22} x2={x - 8} y2={y + 22} />
      <Inductor x1={x + 8} y1={y - 22} x2={x + 8} y2={y + 22} />
    </g>
  )
  return (
    <Svg w={640} h={330} label="Top: a DC station feeding houses at 110 volts over a short distance, with large losses in the feeder. Bottom: an AC generator, a step-up transformer, a long high-voltage line and a step-down transformer near the houses">
      <T x={20} y={22} anchor="start" cls="fig-small">
        Edison, 1882: direct current at about 110 V
      </T>
      <DcSource x1={60} y1={110} x2={60} y2={60} />
      <Wire d="M60 60 H180 M60 110 H180" />
      <path d="M90 60 h80" stroke="var(--fig-current)" strokeWidth={6} opacity={0.35} />
      <T x={130} y={42} cls="fig-small">
        thick copper, hot
      </T>
      {house(205, 86)}
      {house(245, 86)}
      <T x={225} y={128} cls="fig-small">
        about 1 mile at most
      </T>
      <L x={40} y={85} sym="voltage" anchor="end" />
      <line className="fig-dim" x1={20} y1={160} x2={620} y2={160} />
      <T x={20} y={182} anchor="start" cls="fig-small">
        Westinghouse and Tesla: alternating current, transformed
      </T>
      <AcSource x1={60} y1={290} x2={60} y2={230} />
      <Wire d="M60 230 H120 M60 290 H120" />
      {transformer(130, 260)}
      <Wire d="M140 230 H500 M140 290 H500" />
      {transformer(510, 260)}
      <Wire d="M520 230 H560 M520 290 H560" />
      {house(585, 260)}
      <T x={130} y={214} cls="fig-small">
        step up
      </T>
      <T x={510} y={214} cls="fig-small">
        step down
      </T>
      <T x={320} y={214} cls="fig-small">
        high voltage, small current, thin line, little loss
      </T>
      <MidArrow x={320} y={230} angle={0} cls="fig-current" size={7} />
      <L x={320} y={250} sym="current" />
      <T x={320} y={312} cls="fig-small">
        tens or hundreds of kilometres
      </T>
    </Svg>
  )
}
