// Wave 3, planning and distribution operation: load against temperature, the coincidence factor, a reference week,
// the voltage along a feeder with a tap change, and the regulator of an on-load tap changer. All numbers are
// illustrative; those that a registered equation gives come from it (solveEquation).
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { BlockDiagram } from './blocks'
import { Chart } from './chart'
import { L, T } from './kit'

const eq = (id: string) => content.equation.get(id)!

/** Load of a region against temperature: heating branch from thermosensitive-load, plus a gentler cooling branch. */
export function LoadVsTemperature() {
  const Pb = 50
  const beta = 2.4
  const Tth = 15
  const heating = (t: number) => solveEquation(eq('thermosensitive-load'), 'activePower', { activePower_b: Pb, temperatureSensitivity: beta, temperature_th: Tth, temperature: t })
  // the cooling branch is not in the registry (air conditioning, 0.4 GW per K above 25 °C): plain arithmetic
  const load = (t: number) => (t < Tth ? heating(t) : t > 25 ? Pb + 0.4 * (t - 25) : Pb)
  return (
    <Chart
      label="Load of a region against outside temperature from minus 5 to 35 degrees: flat at 50 gigawatts between 15 and 25 degrees, rising steeply by 2.4 gigawatts per kelvin below 15 degrees, to 98 gigawatts at minus 5, and gently by 0.4 gigawatts per kelvin above 25 degrees"
      x={{ min: -5, max: 35, ticks: [-5, 0, 5, 10, 15, 20, 25, 30, 35], sym: 'temperature', unit: '°C' }}
      y={{ min: 40, max: 106, ticks: [40, 50, 60, 70, 80, 90, 100], sym: 'activePower', unit: 'GW' }}
      series={[{ fn: load, tone: 'field', width: 2.5, label: 'heating: 2.4 GW per K', labelAt: 3, labelSide: 'above' }]}
      legend="none"
      vrules={[
        { at: 15, label: 'heating threshold, 15 °C' },
        { at: 25, label: 'cooling threshold, 25 °C' },
      ]}
      bands={[
        { x: [-5, 15], y: [40, 106], tone: 'field', label: 'heating' },
        { x: [25, 35], y: [40, 106], tone: 'current', label: 'cooling' },
      ]}
      marks={[
        { x: 15, y: load(15), tone: 'ink', label: 'base load 50 GW', side: 'right' },
        { x: -5, y: load(-5), tone: 'field' },
        { x: 35, y: load(35), tone: 'current', label: '0.4 GW per K', side: 'left' },
      ]}
    >
      {(s) => (
        // label of the first mark, placed by hand above the curve: the placer would put it over the axis ticks
        <T x={s.x(-5) + 9} y={s.y(load(-5)) - 13} anchor="start" cls="fig-small">
          98 GW at −5 °C
        </T>
      )}
    </Chart>
  )
}

/** Coincidence factor against the number of customers, from coincidence-factor-n. */
export function CoincidenceFactorChart() {
  const Fc = (n: number) => solveEquation(eq('coincidence-factor-n'), 'coincidenceFactor', { activePower_m: 1.2, activePower_sd: 1.8, activePower_1: 6, peakQuantile: 1.64, customerCount: n })
  return (
    <Chart
      label="Coincidence factor against the number of customers on a logarithmic axis from 5 to 1000: 0.42 for 5 customers, 0.36 for 10, 0.25 for 100 and 0.22 for 1000, flattening towards a dashed line at 0.2"
      x={{ min: 5, max: 1000, log: true, ticks: [5, 10, 20, 50, 100, 200, 500, 1000], sym: 'customerCount' }}
      y={{ min: 0.1, max: 0.5, ticks: [0.1, 0.2, 0.3, 0.4], sym: 'coincidenceFactor' }}
      series={[{ fn: Fc, tone: 'field', width: 2.5 }]}
      legend="none"
      hrules={[{ at: 0.2, label: 'mean ÷ individual peak = 0.2, the floor for a large group', tone: 'muted' }]}
      marks={[10, 100, 1000].map((n) => ({ x: n, y: Fc(n), tone: 'field' as const, label: `${n} homes: ${Fc(n).toFixed(2)}`, side: 'above' as const }))}
      note="normal approximation, valid from about ten customers (the factor is 1 for one)"
    />
  )
}

/** A reference week of national load, with and without a cold spell. */
export function ReferenceWeek() {
  // Illustrative daily shape (a sum of two Gaussian bumps on a night base), not data; weekend 8 % lower.
  const shape = (h: number) => 50 + 22 * Math.exp(-((h - 12) ** 2) / 18) + 28 * Math.exp(-((h - 19.5) ** 2) / 6.48)
  const day = (x: number) => (x < 120 ? 1 : 0.92)
  const base = (x: number) => day(x) * shape(x % 24)
  // the cold spell: 4 K colder shifts the heating term by beta * 4 K, taken from thermosensitive-load at every hour (a simplification)
  const shift = solveEquation(eq('thermosensitive-load'), 'activePower', { activePower_b: 0, temperatureSensitivity: 2.4, temperature_th: 4, temperature: 0 })
  const cold = (x: number) => base(x) + shift
  return (
    <Chart
      label="Load in gigawatts over a week from Monday to Sunday: every weekday a night trough near 50, a midday shoulder near 72 and an evening peak near 79; the weekend is 8 percent lower; a red dashed copy sits 9.6 gigawatts higher for a cold spell four kelvin colder"
      w={760}
      h={360}
      x={{ min: 0, max: 168, ticks: [0, 24, 48, 72, 96, 120, 144, 168], sym: 'time', unit: 'h from Monday 00:00' }}
      y={{ min: 40, max: 100, ticks: [40, 50, 60, 70, 80, 90], sym: 'activePower', unit: 'GW' }}
      series={[
        { fn: base, samples: 672, tone: 'field', legend: 'reference week' },
        { fn: cold, samples: 672, tone: 'current', dash: 'dash', legend: 'cold spell, 4 K colder' },
      ]}
      bands={[{ x: [120, 168], y: [40, 100], tone: 'muted', label: 'weekend, 8 % lower' }]}
      marks={[
        { x: 19.5, y: base(19.5), tone: 'field', label: `${Math.round(base(19.5))} GW`, side: 'right' },
        { x: 19.5, y: cold(19.5), tone: 'current', label: `+${shift.toFixed(1)} GW in the cold spell`, side: 'right' },
        { x: 28, y: base(28), tone: 'field', label: `night, ${Math.round(base(28))} GW`, side: 'below' },
      ]}
    />
  )
}

/** Voltage along an evenly loaded 15 km feeder, for two tap positions, with the AVR dead band. */
export function FeederTapDeadband() {
  // Drop for a load spread evenly along the feeder, from integrating the voltage-drop approximation with the current
  // falling linearly to zero at the far end: D (2t - t^2), with t = x / 15 km. Plain arithmetic.
  const drop = (x: number, D: number) => D * (2 * (x / 15) - (x / 15) ** 2)
  // two 1.5 % steps from the neutral tap, voltage ratio from oltc-tap-voltage (per unit, neutral tap = 1)
  const U2 = solveEquation(eq('oltc-tap-voltage'), 'voltageRms_2', { voltageRms_0: 1, tapPosition: 2, tapStep: 0.015 })
  return (
    <Chart
      label="Voltage in per unit along a 15 kilometre feeder: at peak load with tap n it falls from 1.00 to 0.94, below the 0.95 limit; two tap steps up it falls from 1.03 to 0.97; at light load with that tap it falls from 1.03 to 1.015; a shaded band from 1.02 to 1.04 marks the regulator's dead band at the busbar"
      x={{ min: 0, max: 15, ticks: [0, 3, 6, 9, 12, 15], sym: 'length', unit: 'km' }}
      y={{ min: 0.92, max: 1.06, ticks: [0.92, 0.94, 0.96, 0.98, 1, 1.02, 1.04], format: (v) => v.toFixed(2), sym: 'voltageRms', unit: 'pu' }}
      series={[
        { fn: (x) => 1 - drop(x, 0.06), tone: 'field', legend: 'peak load, tap n' },
        { fn: (x) => U2 - drop(x, 0.06), tone: 'current', legend: 'peak load, tap n + 2' },
        { fn: (x) => U2 - drop(x, 0.015), tone: 'muted', dash: 'dash', legend: 'light load, tap n + 2' },
      ]}
      hrules={[{ at: 0.95, label: 'lower limit of the voltage plan (illustrative)', tone: 'muted' }]}
      bands={[{ x: [0, 15], y: [1.02, 1.04], tone: 'muted', label: 'AVR dead band at the busbar (set-point 1.03 ± 1 %)' }]}
      marks={[
        { x: 15, y: 1 - drop(15, 0.06), tone: 'field', label: '0.94, below the limit', side: 'left' },
        { x: 15, y: U2 - drop(15, 0.06), tone: 'current', label: `${(U2 - drop(15, 0.06)).toFixed(2)} after two steps`, side: 'left' },
      ]}
    />
  )
}

/** Regulator of an on-load tap changer with line-drop compensation. */
export function OltcLdcLoop() {
  return (
    <BlockDiagram
      w={950}
      h={330}
      cell={[122, 96]}
      origin={[62, 74]}
      label="Control loop: the measured busbar voltage, minus the line-drop compensator's estimate of the drop on the feeder, gives a compensated voltage that is compared with the set-point, passes a dead band and a time delay, drives the tap changer one step at a time and acts on the transformer, whose output is the busbar voltage that is measured again; the compensator gets the load current from a current transformer"
      nodes={[
        { id: 'vm', at: [0, 1], kind: 'sum' },
        { id: 'sp', at: [1, 0.35], kind: 'point' },
        { id: 'err', at: [1, 1], kind: 'sum' },
        { id: 'db', at: [2, 1], text: 'dead band', sub: '± δ' },
        { id: 'td', at: [3, 1], text: 'time delay', sub: 'wait, then act' },
        { id: 'drv', at: [4, 1], text: 'tap drive', sub: 'n → n ± 1' },
        { id: 'trf', at: [5.1, 1], text: 'transformer', sym: 'tapStep' },
        { id: 'out', at: [6.1, 1], kind: 'point' },
        { id: 'fd', at: [6.9, 1], kind: 'point' },
        { id: 'ldc', at: [0, 2], text: 'compensator' },
        { id: 'cur', at: [2, 2], text: 'load current (CT)' },
      ]}
      edges={[
        { from: 'out', to: 'vm', fromSide: 'n', toSide: 'n', lane: 0, sign: '+', text: 'measured busbar voltage (VT)' },
        { from: 'cur', to: 'ldc', text: 'net P and Q' },
        { from: 'ldc', to: 'vm', fromSide: 'n', toSide: 's', sign: '−', text: 'estimated drop' },
        { from: 'vm', to: 'err', sign: '−', sym: 'lineVoltage', symSub: 'c' },
        { from: 'sp', to: 'err', sign: '+', text: 'set-point', at: 0.25 },
        { from: 'err', to: 'db', text: 'error' },
        { from: 'db', to: 'td' },
        { from: 'td', to: 'drv' },
        { from: 'drv', to: 'trf', sym: 'tapPosition' },
        { from: 'trf', to: 'out' },
        { from: 'out', to: 'fd', text: 'to the feeders' },
      ]}
    >
      {/* the two settings of the compensator, under its block */}
      <L x={36} y={308} sym="resistance" sub="c" />
      <L x={88} y={308} sym="reactance" sub="c" />
    </BlockDiagram>
  )
}
