// Part III, second batch: computed charts, built with chart.tsx.
// Every physical quantity comes from the equation registry (solveEquation); what is not a law
// (a Fourier series computed numerically, an illustrative load profile, the parallel combination of
// two impedances, a first-order lag) is plain arithmetic and says so in a comment.
import { useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Chart, type Series } from './chart'

const eq = (id: string) => content.equation.get(id)!
const deg = (v: number) => `${Math.round((v * 180) / Math.PI)}°`
const pct = (v: number) => `${Math.round(v * 100)} %`

/** Power–angle curves of a line with 0, 30 and 50 % series compensation. */
export function CompensatedPowerAngle() {
  const U = 400e3 / Math.sqrt(3)
  const XL = 100
  const p0 = 1200e6
  const ks = [0.5, 0.3, 0] as const
  const tones = { 0.5: 'current', 0.3: 'field', 0: 'ink' } as const
  const P = (d: number, k: number) => solveEquation(eq('series-compensated-transfer'), 'activePower', { voltageRms_1: U, voltageRms_2: U, inductiveReactance: XL, capacitiveReactance: k * XL, loadAngle: d })
  // the angle at which each line carries 1200 MW: the solved form of the same equation
  const d0 = (k: number) => solveEquation(eq('series-compensated-transfer'), 'loadAngle', { activePower: p0, voltageRms_1: U, voltageRms_2: U, inductiveReactance: XL, capacitiveReactance: k * XL })
  return (
    <Chart
      label="Power transferred against the angle between the two ends of a 400 kV line, without compensation and with 30 and 50 percent series compensation: the sine curves grow taller, so 1200 MW is carried at a smaller angle"
      x={{ min: 0, max: Math.PI, ticks: [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI], format: deg, sym: 'loadAngle' }}
      y={{ min: 0, max: 3500e6, ticks: [0, 1000e6, 2000e6, 3000e6], format: (v) => String(v / 1e6), sym: 'activePower', unit: 'MW' }}
      series={ks.map((k) => ({ fn: (d: number) => P(d, k), tone: tones[k], legend: `${pct(k)} compensated: up to ${Math.round(P(Math.PI / 2, k) / 1e6)} MW` }))}
      hrules={[{ at: p0, label: '1200 MW to carry' }]}
      marks={ks.map((k) => ({ x: d0(k), y: p0, tone: tones[k] }))}
      note="400 kV line of 100 Ω reactance, both ends at rated voltage"
    />
  )
}

/** Reactive power that a capacitor bank (or an SVC at its limit) and a STATCOM can deliver as the voltage falls. */
export function ShuntCapability() {
  // capacitor (or SVC at full capacitive output) of 1 pu at 1 pu voltage: its current from Ohm's law
  const capQ = (u: number) => solveEquation(eq('reactive-power'), 'reactivePower', { voltageRms: u, currentRms: solveEquation(eq('phasor-ohm'), 'currentRms', { voltageRms: u, impedance: 1 }), phaseAngle: Math.PI / 2 })
  // STATCOM at its current limit of 1 pu, in quadrature with the voltage
  const statQ = (u: number) => solveEquation(eq('reactive-power'), 'reactivePower', { voltageRms: u, currentRms: 1, phaseAngle: Math.PI / 2 })
  return (
    <Chart
      label="Maximum reactive power against the bus voltage, both in per unit: a STATCOM's falls in a straight line with the voltage, a capacitor bank's or an SVC's as a parabola, so at half voltage the STATCOM still gives half its rating and the capacitor a quarter"
      x={{ min: 0, max: 1.1, ticks: [0, 0.25, 0.5, 0.75, 1], sym: 'voltageRms', unit: 'per unit' }}
      y={{ min: 0, max: 1.25, ticks: [0, 0.25, 0.5, 0.75, 1], sym: 'reactivePower', unit: 'per unit' }}
      series={[
        { fn: statQ, tone: 'current', legend: 'STATCOM: current-limited, ∝ voltage' },
        { fn: capQ, tone: 'field', legend: 'capacitor bank or SVC: ∝ voltage squared' },
      ]}
      vrules={[{ at: 0.5 }]}
      marks={[
        { x: 0.5, y: statQ(0.5), tone: 'current', label: '0.5', side: 'left' },
        { x: 0.5, y: capQ(0.5), tone: 'field', label: '0.25', side: 'right' },
      ]}
    />
  )
}

/** The current of a six-pulse bridge and its Fourier series, partial sums with a slider. */
export function HarmonicSynthesis() {
  const [hMax, setHMax] = useState(13)
  // Ideal six-pulse phase current: +1 for 120°, 0 for 60°, −1 for 120°, 0 for 60° (a waveform, no physics).
  const iOf = (th: number) => {
    const a = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
    if (a >= Math.PI / 6 && a < (5 * Math.PI) / 6) return 1
    if (a >= (7 * Math.PI) / 6 && a < (11 * Math.PI) / 6) return -1
    return 0
  }
  // Fourier sine coefficients computed numerically (mathematics: the waveform is odd).
  const N = 2400
  const coef = Array.from({ length: 49 }, (_, i) => {
    let s = 0
    for (let k = 0; k < N; k++) {
      const th = (2 * Math.PI * (k + 0.5)) / N
      s += iOf(th) * Math.sin((i + 1) * th)
    }
    return (2 * s) / N
  })
  const thd = Math.sqrt(coef.slice(1).reduce((a, c) => a + c * c, 0)) / Math.abs(coef[0])
  const partial = (th: number) => coef.slice(0, hMax).reduce((s, c, i) => s + c * Math.sin((i + 1) * th), 0)
  return (
    <div className="fig-interactive">
      <div className="fig-row">
        <Chart
          w={340}
          h={260}
          label="One period of a six-pulse converter's phase current, a rectangular block of 120 degrees in each direction, and the sum of its harmonics up to the chosen order"
          x={{ min: 0, max: 2 * Math.PI, ticks: [0, Math.PI, 2 * Math.PI], format: deg }}
          y={{ min: -1.4, max: 1.4, ticks: [-1, 0, 1], sym: 'current', unit: 'per unit' }}
          series={[
            { fn: iOf, samples: 720, tone: 'ink', dash: 'dash', width: 1.5, legend: 'block current' },
            { fn: partial, samples: 720, tone: 'current', legend: `harmonics up to ${hMax}` },
          ]}
          legend="none"
          note={`dashed: the block; red: up to order ${hMax}`}
        />
        <Chart
          w={340}
          h={260}
          label="Spectrum of the six-pulse current: lines only at orders 1, 5, 7, 11, 13 and so on, of height one over the order"
          x={{ min: 0, max: 38, ticks: [1, 5, 7, 13, 19, 25, 31, 37], sym: 'harmonicOrder' }}
          y={{ min: 0, max: 1.1, ticks: [0, 0.5, 1], unit: 'relative to the fundamental' }}
          note={`THD ≈ ${Math.round(thd * 100)} % (orders up to 49)`}
        >
          {(s) =>
            coef.slice(0, 37).map((c, i) =>
              Math.abs(c) > 1e-3 ? (
                <rect key={i} x={s.x(i + 1) - 2.5} y={s.y(Math.abs(c / coef[0]))} width={5} height={s.y(0) - s.y(Math.abs(c / coef[0]))} fill={i + 1 <= hMax ? 'var(--fig-current)' : 'var(--fig-field)'} />
              ) : null,
            )
          }
        </Chart>
      </div>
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
  const xl = (h: number) => solveEquation(eq('inductive-reactance'), 'inductiveReactance', { angularSpeed: 2 * Math.PI * f * h, inductance: L1 })
  const xc = (h: number) => solveEquation(eq('capacitive-reactance'), 'capacitiveReactance', { angularSpeed: 2 * Math.PI * f * h, capacitance: C1 })
  // |(R + j xl) ∥ (−j xc)|: complex arithmetic
  const z = (h: number) => {
    const [a, b] = [xc(h) * xl(h), -R * xc(h)]
    const [c, d] = [R, xl(h) - xc(h)]
    return Math.hypot(a, b) / Math.hypot(c, d)
  }
  const hr = solveEquation(eq('harmonic-resonance-order'), 'harmonicOrder_r', { apparentPower_sc: Ssc, reactivePower_c: qc * 1e6 })
  const onHarmonic = [5, 7, 11, 13].some((h) => Math.abs(hr - h) < 0.3)
  return (
    <div className="fig-interactive">
      <Chart
        label="Impedance seen from a 20 kV bus against the harmonic order, on a logarithmic scale: without the capacitor it grows in a straight line; with it, it peaks sharply at the resonance order, which moves as the bank's size changes"
        x={{ min: 0, max: 15, ticks: [1, 3, 5, 7, 9, 11, 13, 15], sym: 'harmonicOrder' }}
        y={{ min: 0.1 * XL1, max: 1000 * XL1, log: true, sym: 'impedance', unit: 'Ω' }}
        series={[
          { fn: xl, domain: [0.05, 15], tone: 'ink', dash: 'dash', width: 1.6, legend: 'grid alone' },
          { fn: z, domain: [0.05, 15], samples: 600, tone: 'current', legend: `grid with a ${qc} Mvar bank` },
        ]}
        vrules={[{ at: 5 }, { at: 7 }, { at: 11 }, { at: 13 }, { at: hr, tone: 'current', label: `resonance ≈ ${hr.toFixed(1)}` }]}
        note="20 kV bus, 150 MVA short-circuit power; dashed verticals: six-pulse harmonics"
      />
      <div className="fig-controls">
        <label>
          capacitor bank = {qc} Mvar
          <input type="range" min={1} max={15} step={0.5} value={qc} onChange={(e) => setQc(Number(e.target.value))} />
        </label>
        <span>{onHarmonic ? 'on a characteristic harmonic: danger' : 'between harmonics'}</span>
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
  return (
    <Chart
      label="An illustrative spring day: the load has a morning and an evening peak; solar power rises to a bell at midday; the residual load, load minus wind minus solar, sinks to a deep trough at noon and then climbs steeply towards the evening peak, the shape called the duck curve"
      x={{ min: 0, max: 24, ticks: [0, 6, 12, 18, 24], format: (v) => `${v} h`, sym: 'time' }}
      y={{ min: 0, max: 45, ticks: [0, 10, 20, 30, 40], sym: 'activePower', unit: 'GW' }}
      series={[
        { fn: load, tone: 'ink', width: 2, legend: 'load' },
        { fn: pv, tone: 'motion', dash: 'dash', width: 2, legend: 'solar' },
        { fn: wind, tone: 'field', dash: 'dot', width: 2, legend: 'wind' },
        { fn: res, tone: 'current', width: 3.2, legend: 'residual load' },
      ]}
      note="illustrative profiles, not data from a real system"
    />
  )
}

/** Frequency of an island fed by one grid-forming droop unit after a load step, for three power-filter cut-offs. */
export function GfmInertiaResponse() {
  const R = 0.05
  // final deviation from the droop law (the governor-droop definition, solved for Δf)
  const dfInf = solveEquation(eq('governor-droop'), 'frequencyDeviation', { droop: R, frequency: 50, powerImbalance: 10e6, activePower: 100e6 })
  const cuts = [20, 2, 0.5] as const
  const tones = ['ink', 'current', 'field'] as const
  const series: Series[] = cuts.map((wf, j) => {
    const H = solveEquation(eq('virtual-inertia-droop'), 'inertiaConstant', { droop: R, angularSpeed_f: wf })
    // the filtered droop is a first-order lag of time constant 1/ω_f towards the droop's final value
    return { fn: (t: number) => dfInf * (1 - Math.exp(-wf * t)), samples: 400, tone: tones[j], legend: `filter ${wf} rad/s: inertia ${H < 1 ? H.toFixed(1) : H.toFixed(0)} s` }
  })
  return (
    <Chart
      label="Frequency deviation of an island fed by one grid-forming unit with a 5 percent droop after a 10 percent load step, for three filter cut-offs: with a fast filter the frequency drops almost at once to its final value; with slower filters it falls more slowly, as if the unit had an inertia of 5 or 20 seconds; the final value is the same"
      x={{ min: 0, max: 4, ticks: [0, 1, 2, 3, 4], sym: 'time', unit: 's' }}
      y={{ min: -0.3, max: 0.02, ticks: [-0.3, -0.2, -0.1, 0], sym: 'frequencyDeviation', unit: 'Hz' }}
      series={series}
      hrules={[{ at: dfInf, label: `final deviation ${dfInf.toFixed(2)} Hz, set by the droop alone` }]}
      legend="tr"
      note="one 100 MVA grid-forming unit, droop 5 %, load step of 10 MW at t = 0"
    />
  )
}

/** Turbine application ranges by head and flow, with lines of equal power. */
export function TurbineSelection() {
  const head = (p: number) => (q: number) => solveEquation(eq('hydro-power'), 'hydraulicHead', { activePower: p, efficiency: 0.9, massDensity: 1000, g: 9.80665, volumeFlowRate: q })
  const flowAt = (p: number, h: number) => solveEquation(eq('hydro-power'), 'volumeFlowRate', { activePower: p, efficiency: 0.9, massDensity: 1000, g: 9.80665, hydraulicHead: h })
  const powers = [
    [1e6, '1 MW'],
    [10e6, '10 MW'],
    [100e6, '100 MW'],
    [1e9, '1 GW'],
  ] as const
  return (
    <Chart
      h={320}
      label="Head against flow on logarithmic axes. Kaplan turbines occupy low heads and large flows, Francis turbines the middle, Pelton wheels high heads and small flows; diagonal lines of equal power at 1, 10, 100 and 1000 megawatts cross them"
      x={{ min: 0.1, max: 1000, log: true, sym: 'volumeFlowRate', unit: 'm³/s' }}
      y={{ min: 1, max: 2000, log: true, sym: 'hydraulicHead', unit: 'm' }}
      // approximate application ranges, after manufacturers' charts; they overlap in practice
      bands={[
        { x: [0.1, 60], y: [150, 1800], tone: 'current', label: 'Pelton' },
        { x: [0.5, 800], y: [20, 700], tone: 'motion', label: 'Francis' },
        { x: [2, 900], y: [2, 60], tone: 'field', label: 'Kaplan' },
      ]}
      series={powers.map(([p, name]) => ({ fn: head(p), tone: 'ink' as const, dash: 'dash' as const, width: 1.3, label: name, labelAt: flowAt(p, p >= 1e9 ? 600 : 4), labelSide: 'below' as const }))}
      legend="none"
      note="shaded ranges approximate; dashed: lines of equal power at 90 % efficiency"
    />
  )
}

/** The Carnot limit against the hot temperature, with typical real efficiencies of thermal technologies. */
export function CarnotTechnologies() {
  const carnot = (c: number) => solveEquation(eq('carnot-efficiency'), 'efficiency_C', { temperature_c: 303.15, temperature_h: c + 273.15 })
  // Typical net efficiencies quoted on the technology pages (orders of magnitude, see their sources).
  return (
    <Chart
      label="The Carnot limit rises with the hot temperature, from a few percent near 50 degrees to about 80 percent at 1500 degrees Celsius, for heat rejected at 30 degrees; real plants sit well below it: geothermal about 12 percent, nuclear about 34, solar-thermal 37 to 42, coal about 46, a combined cycle about 60"
      x={{ min: 0, max: 1500, ticks: [0, 250, 500, 750, 1000, 1250, 1500], sym: 'temperature', sub: '\\mathrm{h}', unit: '°C' }}
      y={{ min: 0, max: 0.9, ticks: [0, 0.2, 0.4, 0.6, 0.8], format: pct, sym: 'efficiency' }}
      series={[{ fn: carnot, domain: [30, 1500], tone: 'current', legend: 'Carnot limit, heat rejected at 30 °C' }]}
      legend="br"
      marks={[
        { x: 150, y: 0.12, tone: 'field', label: 'geothermal (binary)' },
        { x: 290, y: 0.34, tone: 'field', label: 'nuclear (PWR)', side: 'below' },
        { x: 390, y: 0.37, tone: 'field', label: 'CSP trough', side: 'right' },
        { x: 565, y: 0.42, tone: 'field', label: 'CSP tower', side: 'above' },
        { x: 600, y: 0.46, tone: 'field', label: 'coal, ultra-supercritical', side: 'right' },
        { x: 1400, y: 0.39, tone: 'field', label: 'gas turbine alone', side: 'left' },
        { x: 1400, y: 0.6, tone: 'field', label: 'combined cycle', side: 'left' },
      ]}
      note="dots: typical net efficiencies of real plants (orders of magnitude)"
    />
  )
}

/** Kinetic power per square metre of flow in water and in air. */
export function TidalVsWind() {
  // power flux through 1 m² with C_P = 1, i.e. the whole kinetic power of the flow
  const flux = (rho: number) => (v: number) => solveEquation(eq('wind-turbine-power'), 'activePower', { massDensity: rho, area: 1, velocity: v, powerCoefficient: 1 })
  const p2 = flux(1025)(2)
  const vAir = solveEquation(eq('wind-turbine-power'), 'velocity', { activePower: p2, massDensity: 1.225, area: 1, powerCoefficient: 1 })
  return (
    <Chart
      label="Kinetic power per square metre against speed: for sea water the curve shoots up within 3 metres per second, for air it needs nearly 20 metres per second to reach the same value; a 2 metre per second tidal current carries as much power per square metre as a 19 metre per second gale"
      x={{ min: 0, max: 25, ticks: [0, 5, 10, 15, 20, 25], sym: 'velocity', unit: 'm/s' }}
      y={{ min: 0, max: 12000, ticks: [0, 4000, 8000, 12000], format: (v) => String(v / 1000), unit: 'kW per m² of flow' }}
      series={[
        { fn: flux(1025), domain: [0, 3.3], tone: 'field', legend: 'sea water' },
        { fn: flux(1.225), tone: 'motion', legend: 'air' },
      ]}
      legend="tr"
      hrules={[{ at: p2 }]}
      marks={[
        { x: 2, y: p2, tone: 'field', label: `2 m/s: ${(p2 / 1000).toFixed(1)} kW per m²`, side: 'right' },
        { x: vAir, y: p2, tone: 'motion', label: `air needs ${vAir.toFixed(0)} m/s`, side: 'below' },
      ]}
      note="the whole kinetic power of the flow; a turbine captures at most 16/27 of it"
    />
  )
}
