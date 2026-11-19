// Parts III and IV, second wave: markets, smart meters, hosting capacity, communities, electric vehicles.
// Charts built with chart.tsx. Physical numbers come from the registry (solveEquation) where a registered
// equation gives them; illustrative profiles and numerical integrals are plain arithmetic and say so.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Chart } from './chart'
import { L, T } from './kit'

const eq = (id: string) => content.equation.get(id)!
const gauss = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2))
const hours = (v: number) => `${v} h`

/** Midpoint integral of f over [a, b] (arithmetic, not a law). */
const integral = (f: (x: number) => number, a: number, b: number, n = 24000) => {
  let s = 0
  for (let k = 0; k < n; k++) s += f(a + ((k + 0.5) * (b - a)) / n)
  return (s * (b - a)) / n
}

/** The merit order: a staircase of marginal costs and two clearing prices. */
export function MeritOrder() {
  // Illustrative stack (GW, €/MWh): the units sorted by increasing marginal cost.
  const units = [
    { name: 'wind and solar', from: 0, to: 25, c: 0 },
    { name: 'nuclear', from: 25, to: 55, c: 10 },
    { name: 'gas CCGT', from: 55, to: 75, c: 100 },
    { name: 'coal', from: 75, to: 85, c: 140 },
    { name: 'gas OCGT', from: 85, to: 95, c: 170 },
  ]
  const pts: [number, number][] = [[0, 0]]
  for (const u of units) pts.push([u.from, u.c], [u.to, u.c])
  // clearing-price (λ = c_m, a definition without a solved form): the price is the marginal cost of the unit that covers the demand
  const clear = (d: number) => units.find((u) => d <= u.to)!.c
  const demands = [
    { d: 65, label: 'demand, low' },
    { d: 88, label: 'demand, high' },
  ]
  return (
    <Chart
      label="A staircase of marginal cost against cumulative capacity in gigawatts: wind and solar at zero, nuclear at 10 euros per megawatt-hour, combined-cycle gas at 100, coal at 140 and open-cycle gas at 170. A demand of 65 gigawatts meets the 100 step and a demand of 88 gigawatts the 170 step, each with a dashed line across to the price axis."
      x={{ min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], sym: 'activePower', unit: 'GW' }}
      y={{ min: 0, max: 200, ticks: [0, 50, 100, 150], sym: 'marketPrice', unit: '€/MWh' }}
      series={[{ pts, tone: 'ink', width: 2.6 }]}
      vrules={demands.map((r) => ({ at: r.d, tone: 'current' as const, label: r.label }))}
      marks={demands.map((r) => ({ x: r.d, y: clear(r.d), tone: 'current' as const }))}
      legend="none"
      note="illustrative numbers for a fictional 95 GW system, not data"
    >
      {(s) => (
        <g>
          {units.map((u) => {
            // labels sit above their step; the rules at 65 and 88 GW cross the CCGT and OCGT steps, so those labels hug the left part
            const [x, anchor] = u.name === 'gas CCGT' ? [(u.from + 65) / 2, 'middle' as const] : u.name === 'gas OCGT' ? [88.8, 'start' as const] : [(u.from + u.to) / 2, 'middle' as const]
            return (
              <T key={u.name} x={s.x(x)} y={s.y(u.c) + (u.name === 'gas OCGT' ? 12 : -11)} anchor={anchor} cls="fig-small">
                {u.name}
              </T>
            )
          })}
          {demands.map((r) => (
            <g key={r.d}>
              <line data-qa="ignore" x1={s.left} x2={s.x(r.d)} y1={s.y(clear(r.d))} y2={s.y(clear(r.d))} stroke="var(--fig-current)" strokeWidth={1.6} strokeDasharray="6 4" />
              <T x={s.left + 8} y={s.y(clear(r.d)) - 10} anchor="start" cls="fig-small">
                {`clearing price ${clear(r.d)}`}
              </T>
            </g>
          ))}
        </g>
      )}
    </Chart>
  )
}

/** A household's load before and after a time-of-use tariff. */
export function TariffLoadShift() {
  // Illustrative profiles (kW), given by the spec; the night bump is one Gaussian wrapped around midnight.
  const morning = (x: number) => 0.5 * gauss(x, 7.5, 1)
  const before = (x: number) => 0.3 + morning(x) + 1.2 * gauss(x, 19.5, 1.5)
  const after = (x: number) => 0.3 + morning(x) + 0.6 * gauss(x, 19.5, 1.5) + 0.6 * gauss(x, 1, 1.5) + 0.6 * gauss(x, 25, 1.5)
  // daily energy under each curve (energy-power, W = ∫ p dt), numerically
  const wBefore = integral(before, 0, 24)
  const wAfter = integral(after, 0, 24)
  const peak = before(19.5)
  return (
    <Chart
      label="Two curves of a household's power over 24 hours: the dashed one has a small morning bump near 0.8 kilowatt and a tall evening peak of 1.5 kilowatts; the solid red one has the same morning bump, an evening peak of 0.9 kilowatt and a new bump of about 0.9 kilowatt after midnight inside a shaded band of cheap night hours."
      x={{ min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24], format: hours, sym: 'time' }}
      y={{ min: 0, max: 2.5, ticks: [0, 0.5, 1, 1.5, 2], sym: 'activePower', unit: 'kW' }}
      series={[
        { fn: before, tone: 'ink', dash: 'dash', legend: 'before' },
        { fn: after, tone: 'current', legend: 'after' },
      ]}
      bands={[
        { x: [0, 6], y: [0, 2.5], tone: 'field', label: 'cheap hours' },
        { x: [22, 24], y: [0, 2.5], tone: 'field' },
      ]}
      marks={[{ x: 19.5, y: peak, tone: 'ink', label: `peak ${peak.toFixed(1)} kW`, side: 'left' }]}
      legend="tr"
      note={`daily energy: ${wBefore.toFixed(1)} kWh before, ${wAfter.toFixed(1)} kWh after`}
    />
  )
}

/** Voltage along a low-voltage feeder with and without solar panels. */
export function FeederVoltageProfile() {
  // Feeder of 400 m with a lumped-equivalent resistance R = 0.16 Ω (illustrative), transformer held at 1.02 pu.
  const R = 0.16
  const UL = 400
  const U0 = 234.6
  const Ulim = 253
  // end-of-feeder drop (phase value) for a net power P: voltage-drop-approx gives the line-voltage drop, phase = line / √3.
  // P is the lumped equivalent of the evenly spread net power (half of the total, for a uniform distribution).
  const endDrop = (p: number) => solveEquation(eq('voltage-drop-approx'), 'voltageDrop', { resistance: R, activePower: p, reactance: 0, reactivePower: 0, lineVoltage: UL }) / Math.sqrt(3)
  const profile = (p: number) => (x: number) => {
    const s = x / 400
    return U0 - endDrop(p) * (2 * s - s * s) // parabola of an evenly spread load or generation
  }
  const cases = [
    { p: 40e3, tone: 'ink' as const, legend: 'evening, load only' },
    { p: -50e3, tone: 'field' as const, legend: 'noon, moderate solar' },
    { p: -100e3, tone: 'current' as const, legend: 'noon, high solar' },
  ]
  // hosting limit: net export that raises the end voltage to 253 V, from pv-hosting-limit with no local load and Q = 0
  const dUmax = (Ulim - U0) * Math.sqrt(3)
  const pHost = solveEquation(eq('pv-hosting-limit'), 'activePower_pv', { activePower_load: 0, voltageDrop_max: dUmax, lineVoltage: UL, reactance: 0, reactivePower: 0, resistance: R })
  const uEnd = profile(-100e3)(400)
  return (
    <Chart
      label="Voltage against distance from the transformer along a 400-metre low-voltage feeder. A grey curve falls from 234.6 volts to 225 volts at the end. A blue curve at noon with moderate solar rises to 246 volts at the end, and a red curve with high solar rises to 258 volts, crossing a dashed line at 253 volts before the last house."
      x={{ min: 0, max: 400, ticks: [0, 100, 200, 300, 400], sym: 'length', unit: 'm' }}
      y={{ min: 215, max: 265, ticks: [215, 225, 235, 245, 255], sym: 'voltageRms', unit: 'V' }}
      series={cases.map((c) => ({ fn: profile(c.p), tone: c.tone, legend: c.legend }))}
      hrules={[{ at: Ulim, tone: 'current', label: '+10 % limit (253 V)' }]}
      marks={[{ x: 400, y: uEnd, tone: 'current', label: 'limit exceeded at the last house', side: 'left' }]}
      legend="auto"
      note={`hosting limit here: about ${Math.round(pHost / 1e3)} kW of net export (lumped equivalent, R = ${R} Ω); illustrative`}
    />
  )
}

/** A Volt-VAr characteristic of a PV inverter. */
export function VoltVarCurve() {
  // Plateau at power factor 0.9: Q/S = sin(acos 0.9) (arithmetic).
  const q = Math.sin(Math.acos(0.9))
  const pts: [number, number][] = [[0.9, q], [0.94, q], [0.97, 0], [1.03, 0], [1.06, -q], [1.1, -q]]
  return (
    <Chart
      label="Reactive power of an inverter against voltage in per unit: flat at plus 0.44 up to 0.94, falling to zero at 0.97, zero in a shaded dead band to 1.03, then falling to minus 0.44 at 1.06 and flat to 1.10."
      x={{ min: 0.9, max: 1.1, ticks: [0.9, 0.92, 0.94, 0.96, 0.98, 1, 1.02, 1.04, 1.06, 1.08, 1.1], format: (v) => v.toFixed(2), sym: 'voltageRms', unit: 'per unit (U/Uₙ)' }}
      y={{ min: -0.5, max: 0.5, ticks: [-0.5, -0.25, 0, 0.25], format: (v) => v.toFixed(2), sym: 'reactivePower', unit: 'per unit (Q/Sₙ)' }}
      series={[{ pts, tone: 'current' }]}
      bands={[{ x: [0.97, 1.03], y: [-0.5, 0.5], tone: 'muted', label: 'dead band' }]}
      marks={[
        { x: 1.06, y: -q, tone: 'current', label: 'full absorption', side: 'left' },
        { x: 0.94, y: q, tone: 'current', label: 'full injection', side: 'right' },
      ]}
      legend="none"
      note="above zero it injects, below it absorbs; plateaus at power factor 0.9"
    />
  )
}

/** A fictional energy community: solar, load and what is consumed locally. */
export function CommunityBalance() {
  // Illustrative profiles (kW), given by the spec.
  const pv = (x: number) => (x >= 6 && x <= 18 ? 60 * Math.sin((Math.PI * (x - 6)) / 12) : 0)
  const load = (x: number) => 12 + 14 * gauss(x, 8, 1.5) + 8 * gauss(x, 13, 2) + 28 * gauss(x, 20, 2)
  const self = (x: number) => Math.min(pv(x), load(x))
  // energies by numerical integration (kWh); then the two rates through the registered definitions
  const wPv = integral(pv, 0, 24, 48000)
  const wLoad = integral(load, 0, 24, 48000)
  const wSelf = integral(self, 0, 24, 48000)
  const gsc = solveEquation(eq('self-consumption-rate'), 'selfConsumptionRate', { energy_self: wSelf, energy_pv: wPv })
  const gss = solveEquation(eq('self-sufficiency-rate'), 'selfSufficiencyRate', { energy_self: wSelf, energy_load: wLoad })
  const xs = Array.from({ length: 481 }, (_, k) => k * 0.05)
  return (
    <Chart
      label="Over 24 hours, a bell-shaped blue curve for solar power peaking at 60 kilowatts at noon, a load curve with a morning bump, a smaller midday bump and a larger evening peak, and a red shaded area below both, where solar and load overlap, between about 6 am and 6 pm."
      x={{ min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24], format: hours, sym: 'time' }}
      y={{ min: 0, max: 70, ticks: [0, 10, 20, 30, 40, 50, 60], sym: 'activePower', unit: 'kW' }}
      series={[
        { fn: pv, tone: 'field', samples: 480, legend: 'PV' },
        { fn: load, tone: 'ink', samples: 480, legend: 'community load' },
        { fn: self, tone: 'current', samples: 480, width: 1.6, legend: 'consumed locally' },
      ]}
      legend="tr"
      note=" "
    >
      {(s) => (
        <g>
          <path
            data-qa="ignore"
            d={`M${s.x(0)} ${s.y(0)}${xs.map((x) => `L${s.x(x).toFixed(1)} ${s.y(self(x)).toFixed(1)}`).join('')}L${s.x(24)} ${s.y(0)}Z`}
            fill="var(--fig-current)"
            opacity={0.25}
          />
          <L x={s.left} y={s.bottom + 50} sym="selfConsumptionRate" anchor="start" />
          <T x={s.left + 26} y={s.bottom + 50} anchor="start" cls="fig-small">
            {`= ${gsc.toFixed(2)}`}
          </T>
          <L x={s.left + 110} y={s.bottom + 50} sym="selfSufficiencyRate" anchor="start" />
          <T x={s.left + 136} y={s.bottom + 50} anchor="start" cls="fig-small">
            {`= ${gss.toFixed(2)}`}
          </T>
          <T x={s.left + 210} y={s.bottom + 50} anchor="start" cls="fig-small">
            {`(PV ${Math.round(wPv)} kWh, load ${Math.round(wLoad)} kWh, local ${Math.round(wSelf)} kWh per day)`}
          </T>
        </g>
      )}
    </Chart>
  )
}

/** Ideal charging time against charging power. */
export function ChargingTimePower() {
  const W = 36 // kWh: 20 to 80 % of a 60 kWh battery (arithmetic)
  const t = (p: number) => solveEquation(eq('energy-constant-power'), 'time', { energy: W, power: p })
  const fmt = (h: number) => (h >= 1 ? `${h.toFixed(h >= 10 ? 0 : 1)} h` : `${Math.round(h * 60)} min`)
  const chargers = [
    { p: 3.7, name: '1-phase' },
    { p: 11, name: '3-phase' },
    { p: 22, name: '22 kW' },
    { p: 50, name: 'DC 50' },
    { p: 150, name: 'DC 150' },
    { p: 350, name: 'DC 350' },
  ]
  return (
    <Chart
      label="A straight descending line on logarithmic axes from about 10 hours at 3.7 kilowatts to 6 minutes at 350 kilowatts, with vertical markers for single-phase home charging, three-phase home charging at 11 and 22 kilowatts, and direct-current chargers of 50, 150 and 350 kilowatts."
      x={{ min: 2, max: 500, log: true, ticks: [2, 5, 10, 20, 50, 100, 200, 500], sym: 'power', unit: 'kW' }}
      y={{ min: 0.05, max: 20, log: true, ticks: [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], sym: 'time', unit: 'h' }}
      series={[{ fn: (p: number) => t(p), tone: 'ink' }]}
      vrules={chargers.map((c) => ({ at: c.p, tone: 'muted' as const }))}
      marks={chargers.map((c) => ({ x: c.p, y: t(c.p), tone: 'ink' as const }))}
      legend="none"
      note="ideal, 36 kWh; real chargers taper above 80 % and lose 5-10 %"
    >
      {(s) =>
        chargers.map((c, i) => {
          // two-line labels right of each rule: at the bottom where the curve is high (first three), at the top where it is low
          const top = i >= 3
          const y0 = top ? s.top + 10 : s.bottom - 24
          return (
            <g key={c.name}>
              <T x={s.x(c.p) + 5} y={y0} anchor="start" cls="fig-small">
                {c.name}
              </T>
              <T x={s.x(c.p) + 5} y={y0 + 18} anchor="start" cls="fig-small">
                {fmt(t(c.p))}
              </T>
            </g>
          )
        })
      }
    </Chart>
  )
}

/** Ten houses and ten cars on a street transformer: plug in on arrival, or charge smartly. */
export function EvChargingProfiles() {
  // Illustrative profiles (kW), given by the spec.
  const base = (x: number) => 8 + 10 * gauss(x, 19.5, 2) + 6 * gauss(x, 7.5, 1.5)
  const arrival = (x: number) => base(x) + 55 * gauss(x, 20, 2.05)
  const smartCars = (x: number) => 25 * (1 / (1 + Math.exp(-6 * (x - 23))) + 1 / (1 + Math.exp(6 * (x - 7))))
  const smart = (x: number) => base(x) + smartCars(x)
  // energy of the cars in each case, W = ∫ p dt (energy-power), numerically
  const wArr = integral((x) => arrival(x) - base(x), 0, 24)
  const wSmart = integral(smartCars, 0, 24)
  const peakArr = Math.max(...Array.from({ length: 481 }, (_, k) => arrival(k * 0.05)))
  const peakSmart = Math.max(...Array.from({ length: 481 }, (_, k) => smart(k * 0.05)))
  return (
    <Chart
      label="Power on a street transformer against time of day. A dashed curve for the houses alone with a morning bump and an evening bump near 18 kilowatts. A red curve for cars plugged in on arrival peaks at about 72 kilowatts in the evening, above a dashed line at 60 kilowatts. A blue curve for smart charging is flat at about 33 kilowatts at night and never exceeds 40."
      x={{ min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24], format: hours, sym: 'time' }}
      y={{ min: 0, max: 80, ticks: [0, 20, 40, 60], sym: 'activePower', unit: 'kW' }}
      series={[
        { fn: base, tone: 'ink', dash: 'dash', legend: 'houses only' },
        { fn: arrival, tone: 'current', legend: 'cars plugged in on arrival' },
        { fn: smart, tone: 'field', legend: 'smart charging' },
      ]}
      hrules={[{ at: 60, tone: 'current' }]}
      legend="tl"
      note={`cars: ${Math.round(wArr)} kWh on arrival, ${Math.round(wSmart)} kWh smart; peaks ${Math.round(peakArr)} and ${Math.round(peakSmart)} kW`}
    >
      {(s) => (
        <T x={s.x(10.5)} y={s.y(60) - 10} anchor="start" cls="fig-small">
          transformer limit (illustrative)
        </T>
      )}
    </Chart>
  )
}
