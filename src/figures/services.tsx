// Part III, second batch: converters, FACTS, harmonics, flexibility, grid-forming, generation technologies.
// Every physical quantity is computed through the equation registry (solveEquation); what is not a law
// (a Fourier series computed numerically, an illustrative load profile, a parallel combination of two
// impedances) is plain arithmetic and says so in a comment.
import { useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Capacitor, DcSource, Diode, Inductor, L, Resistor, Svg, Switch, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!
const path = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`

function Axes({ x0, y0, x1, y1 }: { x0: number; y0: number; x1: number; y1: number }) {
  return (
    <>
      <line className="fig-axis" x1={x0} y1={y0} x2={x1} y2={y0} strokeDasharray="none" />
      <line className="fig-axis" x1={x0} y1={y0} x2={x0} y2={y1} strokeDasharray="none" />
    </>
  )
}

function Box({ x, y, w, h, text, sub }: { x: number; y: number; w: number; h: number; text: string; sub?: string }) {
  return (
    <g>
      <rect className="fig-element" x={x} y={y} width={w} height={h} rx={8} />
      <T x={x + w / 2} y={y + h / 2 + (sub ? -2 : 5)}>
        {text}
      </T>
      {sub && (
        <T x={x + w / 2} y={y + h / 2 + 15} cls="fig-small">
          {sub}
        </T>
      )}
    </g>
  )
}

/** Boost converter: the switch to the return rail, the diode towards the output. */
export function BoostConverter() {
  return (
    <Svg w={600} h={240} label="A boost converter: a DC source, an inductor, a switch from the inductor's end to the return rail, a diode from there to the output, and a capacitor in parallel with the load">
      <DcSource x1={50} y1={190} x2={50} y2={60} />
      <Wire d="M50 60 H90" />
      <Inductor x1={90} y1={60} x2={210} y2={60} />
      <Wire d="M210 60 H250" />
      {/* the switch closes the inductor onto the return rail: the inductor charges from the input */}
      <Switch x1={250} y1={190} x2={250} y2={60} />
      {/* when the switch opens, the inductor's current can only continue through the diode into the output */}
      <Diode x1={250} y1={60} x2={360} y2={60} />
      <Wire d="M360 60 H520 M410 60 V100 M410 150 V190 M520 60 V95 M520 155 V190 M50 190 H520" />
      <Capacitor x1={410} y1={100} x2={410} y2={150} />
      <Resistor x1={520} y1={95} x2={520} y2={155} />
      <circle className="fig-node" cx={250} cy={60} r={4} />
      <circle className="fig-node" cx={250} cy={190} r={4} />
      <circle className="fig-node" cx={410} cy={60} r={4} />
      <circle className="fig-node" cx={410} cy={190} r={4} />
      <L x={28} y={130} sym="voltageRms" sub="1" anchor="end" />
      <L x={560} y={130} sym="voltageRms" sub="2" anchor="start" />
      <L x={150} y={36} sym="inductance" />
      <L x={274} y={130} sym="dutyCycle" anchor="start" />
      <L x={432} y={126} sym="capacitance" anchor="start" />
      <T x={300} y={224} cls="fig-small">
        switch closed: the inductor stores energy; open: it pushes its current through the diode, adding to the input
      </T>
    </Svg>
  )
}

/** Power–angle curves of a line with 0, 30 and 50 % series compensation. */
export function CompensatedPowerAngle() {
  const U = 400e3 / Math.sqrt(3)
  const XL = 100
  const ks = [0, 0.3, 0.5]
  const x0 = 70
  const x1 = 560
  const yb = 230
  const pMax = 3400e6
  const xs = (d: number) => x0 + ((x1 - x0) * d) / Math.PI
  const ys = (p: number) => yb - (195 * p) / pMax
  const pOf = (d: number, k: number) =>
    solveEquation(eq('series-compensated-transfer'), 'activePower', { voltageRms_1: U, voltageRms_2: U, inductiveReactance: XL, capacitiveReactance: k * XL, loadAngle: d })
  const p0 = 1200e6
  return (
    <Svg w={620} h={270} label="Power transferred against the angle between the two ends of a 400 kV line, without compensation and with 30 and 50 percent series compensation: the sine curves grow taller, so the same power is carried at a smaller angle">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      {ks.map((k, j) => {
        const pts: [number, number][] = []
        for (let i = 0; i <= 120; i++) pts.push([xs((Math.PI * i) / 120), ys(pOf((Math.PI * i) / 120, k))])
        const top = pOf(Math.PI / 2, k)
        return (
          <g key={k}>
            <path d={path(pts)} fill="none" stroke={j === 0 ? 'var(--fig-ink)' : j === 1 ? 'var(--fig-field)' : 'var(--fig-current)'} strokeWidth={2.2} />
            {/* legend at the top right, clear of the curves */}
            <line x1={440} y1={26 + 18 * (2 - j)} x2={462} y2={26 + 18 * (2 - j)} stroke={j === 0 ? 'var(--fig-ink)' : j === 1 ? 'var(--fig-field)' : 'var(--fig-current)'} strokeWidth={2.2} />
            <T x={468} y={30 + 18 * (2 - j)} anchor="start" cls="fig-small">
              {`${Math.round(k * 100)} %: up to ${Math.round(top / 1e6)} MW`}
            </T>
          </g>
        )
      })}
      <line className="fig-axis" x1={x0} y1={ys(p0)} x2={x1} y2={ys(p0)} />
      <T x={x0 - 6} y={ys(p0) + 4} anchor="end" cls="fig-small">
        1200 MW
      </T>
      {ks.map((k) => {
        // angle at which each line carries the same power: the solved form of the same equation
        const d = solveEquation(eq('series-compensated-transfer'), 'loadAngle', { activePower: p0, voltageRms_1: U, voltageRms_2: U, inductiveReactance: XL, capacitiveReactance: k * XL })
        return <circle key={k} cx={xs(d)} cy={ys(p0)} r={4.5} fill="var(--fig-ink)" />
      })}
      <T x={xs(Math.PI / 2)} y={yb + 18} cls="fig-small">
        90°
      </T>
      <T x={xs(Math.PI)} y={yb + 18} cls="fig-small">
        180°
      </T>
      <L x={x0 - 12} y={30} sym="activePower" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="loadAngle" anchor="start" />
      <T x={x0 + 8} y={yb + 34} anchor="start" cls="fig-small">
        400 kV line of 100 Ω reactance, both ends at rated voltage
      </T>
    </Svg>
  )
}

/** Reactive power that a capacitor bank (or an SVC at its limit) and a STATCOM can deliver as the voltage falls. */
export function ShuntCapability() {
  const x0 = 70
  const x1 = 540
  const yb = 230
  const xs = (u: number) => x0 + ((x1 - x0) * u) / 1.1
  const ys = (q: number) => yb - 180 * q
  const cap: [number, number][] = []
  const stat: [number, number][] = []
  for (let i = 0; i <= 110; i++) {
    const u = i / 100
    // capacitor (or SVC at full capacitive output) sized 1 pu at 1 pu voltage: X_C = 1 pu, current from Ohm's law
    const iCap = solveEquation(eq('phasor-ohm'), 'currentRms', { voltageRms: u, impedance: 1 })
    cap.push([xs(u), ys(solveEquation(eq('reactive-power'), 'reactivePower', { voltageRms: u, currentRms: iCap, phaseAngle: Math.PI / 2 }))])
    // STATCOM at its current limit of 1 pu, current in quadrature with the voltage
    stat.push([xs(u), ys(solveEquation(eq('reactive-power'), 'reactivePower', { voltageRms: u, currentRms: 1, phaseAngle: Math.PI / 2 }))])
  }
  return (
    <Svg w={600} h={270} label="Maximum reactive power against the bus voltage, both in per unit: a STATCOM's falls in a straight line with the voltage, a capacitor bank's or an SVC's as a parabola, so at half voltage the STATCOM still gives half its rating and the capacitor a quarter">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={path(stat)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      <path d={path(cap)} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
      <T x={xs(0.62)} y={ys(0.62) - 12} anchor="end" cls="fig-small">
        STATCOM: current-limited, falls with the voltage
      </T>
      <T x={xs(0.56)} y={ys(0.3) + 24} anchor="start" cls="fig-small">
        capacitor bank or SVC: falls with the square
      </T>
      <line className="fig-axis" x1={xs(0.5)} y1={yb} x2={xs(0.5)} y2={ys(0.5)} />
      <circle cx={xs(0.5)} cy={ys(0.5)} r={4} fill="var(--fig-current)" />
      <circle cx={xs(0.5)} cy={ys(0.25)} r={4} fill="var(--fig-field)" />
      <T x={xs(0.5)} y={yb + 18} cls="fig-small">
        0.5
      </T>
      <T x={xs(1)} y={yb + 18} cls="fig-small">
        1.0 pu
      </T>
      <L x={x0 - 12} y={30} sym="reactivePower" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="voltageRms" anchor="start" />
    </Svg>
  )
}

/** Where the main FACTS devices sit on a line between two buses. */
export function FactsPlacement() {
  return (
    <Svg w={640} h={290} label="A line between two buses. A shunt device (SVC or STATCOM) hangs from the middle of the line through a transformer; a series device (series capacitor, TCSC or SSSC) is inserted in the line; a UPFC combines a shunt and a series converter sharing a DC link.">
      <line className="fig-rail" x1={40} y1={50} x2={40} y2={130} />
      <line className="fig-rail" x1={600} y1={50} x2={600} y2={130} />
      <L x={40} y={34} sym="voltageRms" sub="1" />
      <L x={600} y={34} sym="voltageRms" sub="2" />
      <Wire d="M40 90 H90" />
      <Inductor x1={90} y1={90} x2={190} y2={90} />
      <L x={140} y={70} sym="inductiveReactance" />
      <Wire d="M190 90 H260" />
      {/* series capacitor: cancels part of the line's reactance */}
      <Capacitor x1={260} y1={90} x2={320} y2={90} />
      <L x={290} y={66} sym="capacitiveReactance" />
      <Wire d="M320 90 H420" />
      <Inductor x1={420} y1={90} x2={520} y2={90} />
      <Wire d="M520 90 H600" />
      <circle className="fig-node" cx={370} cy={90} r={4} />
      <Wire d="M370 90 V170" />
      <Box x={300} y={170} w={140} h={50} text="SVC or STATCOM" sub="shunt: holds the voltage" />
      <T x={290} y={122} cls="fig-small">
        series: capacitor,
      </T>
      <T x={290} y={137} cls="fig-small">
        TCSC or SSSC
      </T>
      {/* the UPFC is the series and the shunt parts together, sharing one DC link: drawn as a dashed outline around both */}
      <rect x={236} y={52} width={218} height={180} rx={10} fill="none" stroke="var(--fig-ink)" strokeWidth={1.4} strokeDasharray="6 4" />
      <T x={345} y={252}>UPFC = series + shunt, one DC link</T>
      <T x={345} y={272} cls="fig-small">
        it can act on all three: voltage, reactance and angle
      </T>
      <T x={560} y={170} cls="fig-small">
        phase shifter:
      </T>
      <T x={560} y={186} cls="fig-small">
        acts on the angle
      </T>
      <T x={150} y={170} cls="fig-small">
        line reactance:
      </T>
      <T x={150} y={186} cls="fig-small">
        sets the limit
      </T>
    </Svg>
  )
}

/** The current of a six-pulse bridge and its Fourier series, partial sums with a slider. */
export function HarmonicSynthesis() {
  const [hMax, setHMax] = useState(13)
  // Ideal six-pulse phase current: +1 for 120°, 0 for 60°, −1 for 120°, 0 for 60° (pure waveform, no physics).
  const iOf = (th: number) => {
    const a = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
    if (a >= Math.PI / 6 && a < (5 * Math.PI) / 6) return 1
    if (a >= (7 * Math.PI) / 6 && a < (11 * Math.PI) / 6) return -1
    return 0
  }
  // Fourier sine coefficients computed numerically (mathematics: the waveform is odd).
  const N = 2400
  const b = (h: number) => {
    let s = 0
    for (let k = 0; k < N; k++) {
      const th = (2 * Math.PI * (k + 0.5)) / N
      s += iOf(th) * Math.sin(h * th)
    }
    return (2 * s) / N
  }
  const orders = Array.from({ length: 49 }, (_, i) => i + 1)
  const coef = orders.map(b)
  const thd = Math.sqrt(coef.slice(1).reduce((a, c) => a + c * c, 0)) / Math.abs(coef[0])
  const x0 = 50
  const x1 = 360
  const y0 = 120
  const xs = (th: number) => x0 + ((x1 - x0) * th) / (2 * Math.PI)
  const ys = (v: number) => y0 - 70 * v
  const wave: [number, number][] = []
  const sum: [number, number][] = []
  for (let k = 0; k <= 600; k++) {
    const th = (2 * Math.PI * k) / 600
    wave.push([xs(th), ys(iOf(th))])
    let s = 0
    for (let h = 1; h <= hMax; h++) s += coef[h - 1] * Math.sin(h * th)
    sum.push([xs(th), ys(s)])
  }
  const bx0 = 410
  const bw = 7
  const bh = (c: number) => (150 * Math.abs(c)) / Math.abs(coef[0])
  return (
    <div className="fig-interactive">
      <Svg w={640} h={250} label="Left: one period of a six-pulse converter's phase current, a rectangular block of 120 degrees in each direction, and the sum of its harmonics up to a chosen order. Right: its spectrum, with lines only at orders 1, 5, 7, 11, 13 and so on, of height one over the order.">
        <line className="fig-axis" x1={x0} y1={y0} x2={x1 + 8} y2={y0} strokeDasharray="none" />
        <line className="fig-axis" x1={x0} y1={30} x2={x0} y2={210} strokeDasharray="none" />
        <path d={path(wave)} fill="none" stroke="var(--fig-ink)" strokeWidth={1.4} strokeDasharray="5 3" />
        <path d={path(sum)} fill="none" stroke="var(--fig-current)" strokeWidth={2.2} />
        <L x={x0 - 8} y={36} sym="current" anchor="end" />
        <T x={(x0 + x1) / 2} y={232} cls="fig-small">
          {`one period; dashed: the block current; red: harmonics up to ${hMax}`}
        </T>
        <line className="fig-axis" x1={bx0} y1={200} x2={630} y2={200} strokeDasharray="none" />
        {coef.slice(0, 37).map((c, i) =>
          Math.abs(c) > 1e-3 ? (
            <rect key={i} x={bx0 + 4 + i * 5.4} y={200 - bh(c)} width={bw / 2} height={bh(c)} fill={i + 1 <= hMax ? 'var(--fig-current)' : 'var(--fig-field)'} />
          ) : null,
        )}
        {[1, 5, 7, 13, 19, 25, 31, 37].map((h) => (
          <T key={h} x={bx0 + 4 + (h - 1) * 5.4 + 2} y={216} cls="fig-small">
            {String(h)}
          </T>
        ))}
        <L x={630} y={234} sym="harmonicOrder" anchor="end" />
        <T x={bx0 + 6} y={40} anchor="start" cls="fig-small">
          relative to the fundamental
        </T>
        <T x={bx0 + 6} y={56} anchor="start" cls="fig-small">
          {`THD ≈ ${Math.round(thd * 100)} % (orders up to 49)`}
        </T>
      </Svg>
      <div className="fig-controls">
        <label>
          harmonics up to order {hMax}
          <input type="range" min={1} max={49} step={1} value={hMax} onChange={(e) => setHMax(Number(e.target.value))} />
        </label>
        <span>no even orders, no multiples of 3: only 6k ± 1</span>
      </div>
    </div>
  )
}

/** Impedance seen from a bus with a capacitor bank, against the harmonic order. */
export function HarmonicResonance() {
  const [qc, setQc] = useState(6)
  const Ssc = 150e6
  const UL = 20e3
  const f = 50
  // grid reactance from the short-circuit power, capacitor reactance from its rating, at 50 Hz
  const XL1 = solveEquation(eq('short-circuit-power'), 'impedance', { apparentPower_sc: Ssc, lineVoltage: UL })
  const XC1 = solveEquation(eq('short-circuit-power'), 'impedance', { apparentPower_sc: qc * 1e6, lineVoltage: UL })
  const L1 = solveEquation(eq('inductive-reactance'), 'inductance', { inductiveReactance: XL1, angularSpeed: 2 * Math.PI * f })
  const C1 = solveEquation(eq('capacitive-reactance'), 'capacitance', { capacitiveReactance: XC1, angularSpeed: 2 * Math.PI * f })
  const R = 0.08 * XL1
  const zOf = (h: number) => {
    const w = 2 * Math.PI * f * h
    const xl = solveEquation(eq('inductive-reactance'), 'inductiveReactance', { angularSpeed: w, inductance: L1 })
    const xc = solveEquation(eq('capacitive-reactance'), 'capacitiveReactance', { angularSpeed: w, capacitance: C1 })
    // parallel combination of (R + j xl) and (−j xc): complex arithmetic
    const nr = xc * xl
    const ni = -R * xc
    const dr = R
    const di = xl - xc
    const den = dr * dr + di * di
    const re = (nr * dr + ni * di) / den
    const im = (ni * dr - nr * di) / den
    return Math.hypot(re, im)
  }
  const hr = solveEquation(eq('harmonic-resonance-order'), 'harmonicOrder_r', { apparentPower_sc: Ssc, reactivePower_c: qc * 1e6 })
  const x0 = 60
  const x1 = 560
  const yb = 220
  const hMax = 15
  // logarithmic impedance axis, from a tenth to a thousand times the grid's 50 Hz reactance
  const lo = Math.log10(0.1 * XL1)
  const hi = Math.log10(1000 * XL1)
  const xs = (h: number) => x0 + ((x1 - x0) * h) / hMax
  const ys = (z: number) => yb - (190 * (Math.min(Math.max(Math.log10(z), lo), hi) - lo)) / (hi - lo)
  const pts: [number, number][] = []
  const grid: [number, number][] = []
  for (let k = 1; k <= 600; k++) {
    const h = (hMax * k) / 600
    pts.push([xs(h), ys(zOf(h))])
    grid.push([xs(h), ys(solveEquation(eq('inductive-reactance'), 'inductiveReactance', { angularSpeed: 2 * Math.PI * f * h, inductance: L1 }))])
  }
  return (
    <div className="fig-interactive">
      <Svg w={600} h={260} label="Impedance seen from a 20 kV bus against the harmonic order: without the capacitor it grows in a straight line; with it, it peaks sharply at the resonance order, which moves as the bank's size changes">
        <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
        {[5, 7, 11, 13].map((h) => (
          <g key={h}>
            <line className="fig-axis" x1={xs(h)} y1={yb} x2={xs(h)} y2={24} />
            <T x={xs(h)} y={yb + 16} cls="fig-small">
              {String(h)}
            </T>
          </g>
        ))}
        <path d={path(grid)} fill="none" stroke="var(--fig-ink)" strokeWidth={1.4} strokeDasharray="5 3" />
        <path d={path(pts)} fill="none" stroke="var(--fig-current)" strokeWidth={2.4} />
        <T x={xs(hr) + 6} y={30} anchor="start" cls="fig-small">
          {`resonance at h ≈ ${hr.toFixed(1)}`}
        </T>
        <T x={xs(14.6)} y={ys(14.6 * XL1) + 18} anchor="end" cls="fig-small">
          grid alone (dashed)
        </T>
        <L x={x0 - 12} y={30} sym="impedance" anchor="end" />
        <L x={x1 + 16} y={yb + 14} sym="harmonicOrder" anchor="start" />
        <T x={x0 + 6} y={yb + 36} anchor="start" cls="fig-small">
          20 kV bus, 150 MVA short-circuit power; logarithmic scale; vertical lines: six-pulse harmonics
        </T>
      </Svg>
      <div className="fig-controls">
        <label>
          capacitor bank = {qc} Mvar
          <input type="range" min={1} max={15} step={0.5} value={qc} onChange={(e) => setQc(Number(e.target.value))} />
        </label>
        <span>{Math.abs(hr - Math.round(hr)) < 0.3 && [5, 7, 11, 13].includes(Math.round(hr)) ? 'on a characteristic harmonic: danger' : 'between harmonics'}</span>
      </div>
    </div>
  )
}

/** An illustrative sunny spring day: load, solar, wind and the residual load. */
export function ResidualLoadDay() {
  // Illustrative profiles (GW), not data: a load with morning and evening peaks, a bell of solar, a slowly varying wind.
  const load = (t: number) => 30 + 5 * Math.exp(-(((t - 9) / 2.5) ** 2)) + 8 * Math.exp(-(((t - 19.5) / 2.2) ** 2)) - 6 * Math.exp(-(((t - 3.5) / 3) ** 2))
  const pv = (t: number) => (t > 6 && t < 20 ? 24 * Math.sin((Math.PI * (t - 6)) / 14) ** 2 : 0)
  const wind = (t: number) => 5 + 1.5 * Math.sin((2 * Math.PI * (t + 4)) / 24)
  const res = (t: number) => solveEquation(eq('residual-load'), 'activePower_res', { activePower_load: load(t), activePower_wind: wind(t), activePower_pv: pv(t) })
  const x0 = 60
  const x1 = 560
  const yb = 230
  const xs = (t: number) => x0 + ((x1 - x0) * t) / 24
  const ys = (p: number) => yb - (190 * p) / 45
  const mk = (fn: (t: number) => number) => {
    const pts: [number, number][] = []
    for (let k = 0; k <= 240; k++) pts.push([xs(k / 10), ys(fn(k / 10))])
    return path(pts)
  }
  let tMin = 0
  for (let k = 0; k <= 240; k++) if (res(k / 10) < res(tMin)) tMin = k / 10
  return (
    <Svg w={620} h={270} label="An illustrative spring day: the load has a morning and an evening peak; solar power rises to a bell at midday; the residual load, load minus wind minus solar, sinks to a deep trough at noon and then climbs steeply towards the evening peak, the shape called the duck curve">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={mk(load)} fill="none" stroke="var(--fig-ink)" strokeWidth={2} />
      <path d={mk(pv)} fill="none" stroke="var(--fig-motion)" strokeWidth={1.8} strokeDasharray="5 3" />
      <path d={mk(wind)} fill="none" stroke="var(--fig-field)" strokeWidth={1.6} strokeDasharray="2 3" />
      <path d={mk(res)} fill="none" stroke="var(--fig-current)" strokeWidth={3} />
      <T x={xs(2)} y={ys(load(2)) - 8} anchor="start" cls="fig-small">
        load
      </T>
      <T x={xs(13)} y={ys(pv(13)) - 8} cls="fig-small">
        solar
      </T>
      <T x={xs(1)} y={ys(wind(1)) - 6} anchor="start" cls="fig-small">
        wind
      </T>
      <T x={xs(2.5)} y={ys(res(4)) + 20} anchor="start" cls="fig-small">
        residual load (red)
      </T>
      <T x={xs(17.4) + 8} y={ys(res(17.4)) + 14} anchor="start" cls="fig-small">
        the evening ramp
      </T>
      {[0, 6, 12, 18, 24].map((h) => (
        <T key={h} x={xs(h)} y={yb + 16} cls="fig-small">
          {`${h} h`}
        </T>
      ))}
      <L x={x0 - 12} y={30} sym="activePower" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="time" anchor="start" />
      <T x={x1} y={yb + 36} anchor="end" cls="fig-small">
        illustrative profiles, in GW, not data from a real system
      </T>
    </Svg>
  )
}

/** Frequency of an island fed by one grid-forming droop unit after a load step, for three power-filter cut-offs. */
export function GfmInertiaResponse() {
  const R = 0.05
  const f = 50
  const S = 100e6
  const dP = 10e6
  const cuts = [20, 2, 0.5]
  // final deviation from the droop law (the governor-droop definition, solved for Δf)
  const dfInf = solveEquation(eq('governor-droop'), 'frequencyDeviation', { droop: R, frequency: f, powerImbalance: dP, activePower: S })
  const x0 = 70
  const x1 = 560
  const y0 = 40
  const tMax = 4
  const xs = (t: number) => x0 + ((x1 - x0) * t) / tMax
  const ys = (df: number) => y0 + (170 * df) / dfInf
  return (
    <Svg w={620} h={270} label="Frequency deviation of an island fed by one grid-forming unit with a 5 percent droop after a 10 percent load step, for three filter cut-offs: with a fast filter the frequency drops almost at once to its final value; with slower filters it falls more slowly, as if the unit had an inertia of 5 or 20 seconds; the final value is the same">
      <line className="fig-axis" x1={x0} y1={y0} x2={x1 + 10} y2={y0} strokeDasharray="none" />
      <line className="fig-axis" x1={x0} y1={y0} x2={x0} y2={235} strokeDasharray="none" />
      <line className="fig-axis" x1={x0} y1={ys(dfInf)} x2={x1} y2={ys(dfInf)} />
      <T x={x1} y={ys(dfInf) + 16} anchor="end" cls="fig-small">
        {`final deviation ${dfInf.toFixed(2)} Hz, set by the droop alone`}
      </T>
      {cuts.map((wf, j) => {
        const H = solveEquation(eq('virtual-inertia-droop'), 'inertiaConstant', { droop: R, angularSpeed_f: wf })
        // the filtered droop is a first-order lag of time constant 1/ω_f towards the droop's final value
        const pts: [number, number][] = []
        for (let k = 0; k <= 200; k++) {
          const t = (tMax * k) / 200
          pts.push([xs(t), ys(dfInf * (1 - Math.exp(-wf * t)))])
        }
        const tl = Math.min(tMax * 0.9, 1.2 / wf + 0.15)
        return (
          <g key={wf}>
            <path d={path(pts)} fill="none" stroke={j === 0 ? 'var(--fig-ink)' : j === 1 ? 'var(--fig-current)' : 'var(--fig-field)'} strokeWidth={2.3} />
            <T x={j === 0 ? xs(0.25) : xs(tl) + 6} y={j === 0 ? ys(dfInf) + 16 : ys(dfInf * (1 - Math.exp(-wf * tl))) - 6} anchor="start" cls="fig-small">
              {`filter ${wf} rad/s: inertia ${H.toFixed(H < 1 ? 1 : 0)} s`}
            </T>
          </g>
        )
      })}
      {[1, 2, 3, 4].map((t) => (
        <T key={t} x={xs(t)} y={y0 - 8} cls="fig-small">
          {`${t} s`}
        </T>
      ))}
      <L x={x0 - 12} y={140} sym="frequencyDeviation" anchor="end" />
      <L x={x1 + 16} y={y0 + 4} sym="time" anchor="start" />
      <T x={x0 + 6} y={258} anchor="start" cls="fig-small">
        island fed by one 100 MVA grid-forming unit, droop 5 %, load step of 10 MW at t = 0
      </T>
    </Svg>
  )
}

/** Turbine application ranges by head and flow, with lines of equal power. */
export function TurbineSelection() {
  const x0 = 70
  const x1 = 580
  const yb = 240
  const yt = 20
  // log axes: flow 0.1–1000 m³/s, head 1–2000 m
  const xs = (q: number) => x0 + ((x1 - x0) * (Math.log10(q) + 1)) / 4
  const ys = (h: number) => yb - ((yb - yt) * Math.log10(h)) / Math.log10(2000)
  const zone = (q0: number, q1: number, h0: number, h1: number) => `M${xs(q0)} ${ys(h0)} L${xs(q1)} ${ys(h0)} L${xs(q1)} ${ys(h1)} L${xs(q0)} ${ys(h1)} Z`
  const powers = [1e6, 10e6, 100e6, 1000e6]
  return (
    <Svg w={640} h={280} label="Head against flow on logarithmic axes. Kaplan turbines occupy low heads and large flows, Francis turbines the middle, Pelton wheels high heads and small flows; diagonal lines of equal power at 1, 10, 100 and 1000 megawatts cross them">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={yt - 4} />
      {/* approximate application ranges, after manufacturers' charts; they overlap in practice */}
      <path d={zone(2, 900, 2, 60)} fill="var(--fig-field)" opacity={0.18} />
      <path d={zone(0.5, 800, 20, 700)} fill="var(--fig-motion)" opacity={0.18} />
      <path d={zone(0.1, 60, 150, 1800)} fill="var(--fig-current)" opacity={0.16} />
      <T x={xs(80)} y={ys(6)} cls="fig-small">
        Kaplan
      </T>
      <T x={xs(40)} y={ys(120)} cls="fig-small">
        Francis
      </T>
      <T x={xs(1)} y={ys(900)} cls="fig-small">
        Pelton
      </T>
      {powers.map((p) => {
        const pts: [number, number][] = []
        for (let k = 0; k <= 80; k++) {
          const q = Math.pow(10, -1 + (4 * k) / 80)
          const h = solveEquation(eq('hydro-power'), 'hydraulicHead', { activePower: p, efficiency: 0.9, massDensity: 1000, g: 9.80665, volumeFlowRate: q })
          if (h >= 1 && h <= 2000) pts.push([xs(q), ys(h)])
        }
        // label each line at the end of its visible part, at the bottom right, away from the zone names
        const last = pts[pts.length - 1]
        return (
          <g key={p}>
            <path d={path(pts)} fill="none" stroke="var(--fig-ink)" strokeWidth={1.2} strokeDasharray="4 3" />
            {last && (
              <T x={Math.min(last[0], x1 - 30) - 4} y={Math.min(last[1], yb - 22) - 6} anchor="end" cls="fig-small">
                {p >= 1e9 ? '1 GW' : `${p / 1e6} MW`}
              </T>
            )}
          </g>
        )
      })}
      {[0.1, 1, 10, 100, 1000].map((q) => (
        <T key={q} x={xs(q)} y={yb + 16} cls="fig-small">
          {String(q)}
        </T>
      ))}
      {[1, 10, 100, 1000].map((h) => (
        <T key={h} x={x0 - 6} y={ys(h) + 4} anchor="end" cls="fig-small">
          {String(h)}
        </T>
      ))}
      <L x={x0 - 30} y={yt + 4} sym="hydraulicHead" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="volumeFlowRate" anchor="start" />
      <T x={x1} y={yb + 34} anchor="end" cls="fig-small">
        flow in m³/s, head in m; shaded ranges approximate
      </T>
    </Svg>
  )
}

/** The Carnot limit against the hot temperature, with typical real efficiencies of thermal technologies. */
export function CarnotTechnologies() {
  const tc = 303
  const x0 = 70
  const x1 = 570
  const yb = 230
  const xs = (c: number) => x0 + ((x1 - x0) * c) / 1500
  const ys = (e: number) => yb - 200 * e
  const pts: [number, number][] = []
  for (let k = 0; k <= 150; k++) {
    const c = 30 + (1470 * k) / 150
    pts.push([xs(c), ys(solveEquation(eq('carnot-efficiency'), 'efficiency_C', { temperature_c: tc, temperature_h: c + 273.15 }))])
  }
  // Typical net efficiencies quoted on the technology pages (orders of magnitude, see their sources).
  const techs: { name: string; c: number; e: number; dx?: number; dy?: number }[] = [
    { name: 'geothermal (binary)', c: 150, e: 0.12 },
    { name: 'nuclear (PWR)', c: 290, e: 0.34, dy: 16 },
    { name: 'CSP trough', c: 390, e: 0.37, dy: 6 },
    { name: 'CSP tower', c: 565, e: 0.42, dx: -8, dy: -12 },
    { name: 'coal, ultra-supercritical', c: 600, e: 0.46 },
    { name: 'gas turbine alone', c: 1400, e: 0.39, dx: -8 },
    { name: 'combined cycle', c: 1400, e: 0.6, dx: -8 },
  ]
  return (
    <Svg w={620} h={270} label="The Carnot limit rises with the hot temperature, from a few percent near 50 degrees to about 80 percent at 1500 degrees Celsius, for heat rejected at 30 degrees; real plants sit well below it: geothermal about 12 percent, nuclear about 34, solar-thermal 37 to 42, coal about 46, a combined cycle about 60">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={path(pts)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      <T x={xs(560)} y={ys(0.9)} anchor="start" cls="fig-small">
        Carnot limit, heat rejected at 30 °C
      </T>
      {techs.map((t) => (
        <g key={t.name}>
          <circle cx={xs(t.c)} cy={ys(t.e)} r={5} fill="var(--fig-field)" />
          <T x={xs(t.c) + (t.dx ?? 8)} y={ys(t.e) + 4 + (t.dy ?? 0)} anchor={t.dx ? 'end' : 'start'} cls="fig-small">
            {t.name}
          </T>
        </g>
      ))}
      {[0, 500, 1000].map((c) => (
        <T key={c} x={xs(c)} y={yb + 16} cls="fig-small">
          {`${c} °C`}
        </T>
      ))}
      <L x={x0 - 12} y={30} sym="efficiency" anchor="end" />
      <L x={x1 + 16} y={yb + 14} sym="temperature" sub="\mathrm{h}" anchor="start" />
      <T x={x0 + 6} y={yb + 34} anchor="start" cls="fig-small">
        dots: typical net efficiencies of real plants (orders of magnitude)
      </T>
    </Svg>
  )
}

/** Kinetic power per square metre of flow in water and in air. */
export function TidalVsWind() {
  const x0 = 70
  const x1 = 560
  const yb = 230
  const vMax = 25
  const pMax = 12000
  const xs = (v: number) => x0 + ((x1 - x0) * v) / vMax
  const ys = (p: number) => yb - (200 * Math.min(p, pMax)) / pMax
  // power flux through 1 m² with C_P = 1, i.e. the whole kinetic power of the flow
  const flux = (rho: number, v: number) => solveEquation(eq('wind-turbine-power'), 'activePower', { massDensity: rho, area: 1, velocity: v, powerCoefficient: 1 })
  const water: [number, number][] = []
  const air: [number, number][] = []
  for (let k = 0; k <= 250; k++) {
    const v = (vMax * k) / 250
    if (flux(1025, v) <= pMax) water.push([xs(v), ys(flux(1025, v))])
    air.push([xs(v), ys(flux(1.225, v))])
  }
  const vAir = solveEquation(eq('wind-turbine-power'), 'velocity', { activePower: flux(1025, 2), massDensity: 1.225, area: 1, powerCoefficient: 1 })
  return (
    <Svg w={600} h={270} label="Kinetic power per square metre against speed: for sea water the curve shoots up within 3 metres per second, for air it needs nearly 20 metres per second to reach the same value; a 2 metre per second tidal current carries as much power per square metre as a 19 metre per second gale">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={path(water)} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
      <path d={path(air)} fill="none" stroke="var(--fig-motion)" strokeWidth={2.5} />
      <line className="fig-axis" x1={xs(2)} y1={ys(flux(1025, 2))} x2={xs(vAir)} y2={ys(flux(1025, 2))} />
      <circle cx={xs(2)} cy={ys(flux(1025, 2))} r={4.5} fill="var(--fig-field)" />
      <circle cx={xs(vAir)} cy={ys(flux(1025, 2))} r={4.5} fill="var(--fig-motion)" />
      <T x={xs(2) + 8} y={ys(flux(1025, 2)) - 10} anchor="start" cls="fig-small">
        {`sea water at 2 m/s: ${(flux(1025, 2) / 1000).toFixed(1)} kW per m²`}
      </T>
      <T x={xs(vAir) + 6} y={ys(flux(1025, 2)) + 18} anchor="start" cls="fig-small">
        {`air at ${vAir.toFixed(0)} m/s`}
      </T>
      <T x={xs(3.2)} y={40} anchor="start" cls="fig-small">
        water
      </T>
      <T x={xs(23)} y={ys(flux(1.225, 23)) + 18} anchor="end" cls="fig-small">
        air
      </T>
      {[0, 5, 10, 15, 20, 25].map((v) => (
        <T key={v} x={xs(v)} y={yb + 16} cls="fig-small">
          {String(v)}
        </T>
      ))}
      <T x={x0 - 8} y={30} anchor="end" cls="fig-small">
        W/m²
      </T>
      <L x={x1 + 16} y={yb + 14} sym="velocity" anchor="start" />
      <T x={x1} y={yb + 34} anchor="end" cls="fig-small">
        m/s; the whole kinetic power of the flow (a turbine captures at most 16/27 of it)
      </T>
    </Svg>
  )
}
