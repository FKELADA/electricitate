// Part IV drawings: AI and data centres, cyber-security, wireless and beamed power, quantum, superconductors, digital twins, heat pumps.
import type { ReactNode } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { AcSource, Arrow, Capacitor, Dim, Inductor, L, Resistor, Svg, T, Wire } from './kit'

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

function Box({ x, y, w = 120, h = 40, children, dashed = false, fill }: { x: number; y: number; w?: number; h?: number; children: ReactNode; dashed?: boolean; fill?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} className="fig-element" strokeDasharray={dashed ? '5 3' : undefined} style={fill ? { fill } : undefined} />
      <T x={x} y={y + 4} cls="fig-small">
        {children}
      </T>
    </g>
  )
}

/** Two-line box: a title and a smaller second line. */
function Box2({ x, y, w = 150, h = 46, title, line, fill }: { x: number; y: number; w?: number; h?: number; title: string; line: string; fill?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} className="fig-element" style={fill ? { fill } : undefined} />
      <T x={x} y={y - 3} cls="fig-text">
        {title}
      </T>
      <T x={x} y={y + 14} cls="fig-small">
        {line}
      </T>
    </g>
  )
}

const tint = (v: string, pct = 14) => `color-mix(in srgb, var(${v}) ${pct}%, var(--surface))`

/** Where machine learning sits around the physics of the grid. */
export function AiGridMap() {
  return (
    <Svg w={640} h={300} label="The grid and its physics in the centre; around it four uses of machine learning: forecasting the inputs, fast surrogate models of the power flow and of security, state estimation and anomaly detection from measurements, and decision support for control, with the operator in the loop">
      <Box2 x={320} y={150} w={270} h={60} title="the grid" line="physics: power-flow and dynamic equations" fill={tint('--fig-copper', 18)} />
      <Box2 x={130} y={50} w={220} title="forecasting" line="load, wind and sun, hours to days ahead" />
      <Box2 x={510} y={50} w={220} title="surrogate models" line="fast power flow, security assessment" />
      <Box2 x={130} y={250} w={220} title="estimation and detection" line="state from measurements, anomalies" />
      <Box2 x={510} y={250} w={220} title="control and decisions" line="reinforcement learning, operator advice" />
      <Arrow x1={180} y1={74} x2={260} y2={120} />
      <Arrow x1={460} y1={74} x2={390} y2={120} />
      <Arrow x1={250} y1={180} x2={180} y2={226} />
      <Arrow x1={440} y1={226} x2={390} y2={180} />
      <T x={70} y={115} anchor="start" cls="fig-small">
        inputs
      </T>
      <T x={570} y={115} anchor="end" cls="fig-small">
        trained on simulations
      </T>
      <T x={70} y={192} anchor="start" cls="fig-small">
        SCADA, PMUs
      </T>
      <T x={570} y={192} anchor="end" cls="fig-small">
        the operator decides
      </T>
    </Svg>
  )
}

/** The power chain of a data centre, and where the PUE comes from. */
export function DataCentreChain() {
  const y = 90
  const xs = [60, 175, 300, 425, 560]
  const names = ['grid', 'transformers', 'UPS + batteries', 'distribution', 'IT equipment']
  return (
    <Svg w={640} h={260} label="Power flows from the grid through transformers, an uninterruptible power supply with batteries and the distribution units to the IT equipment; a second branch feeds the cooling, chillers, pumps and fans; the facility's power is the sum, the IT power is what reaches the servers">
      {xs.map((x, k) => (
        <g key={x}>
          <Box x={x} y={y} w={k === 2 ? 120 : 100} h={40}>
            {names[k]}
          </Box>
          {k < xs.length - 1 && <Arrow x1={x + (k === 2 ? 60 : 50)} y1={y} x2={xs[k + 1] - (k + 1 === 2 ? 60 : 50)} y2={y} />}
        </g>
      ))}
      <Box x={300} y={190} w={200} h={40} fill={tint('--fig-field')}>
        cooling: chillers, pumps, fans
      </Box>
      <path d={`M175 110 V190 H200`} className="fig-arrow" fill="none" stroke="var(--fig-ink)" strokeWidth={1.5} />
      <Arrow x1={190} y1={190} x2={200} y2={190} />
      <Arrow x1={560} y1={112} x2={400} y2={180} cls="fig-current" />
      <T x={505} y={160} anchor="start" cls="fig-small">
        heat to remove
      </T>
      <L x={60} y={40} sym="activePower" sub="\mathrm{fac}" />
      <T x={60} y={60} cls="fig-small">
        all of it
      </T>
      <L x={560} y={40} sym="activePower" sub="\mathrm{IT}" />
      <T x={560} y={60} cls="fig-small">
        reaches the servers
      </T>
      <L x={30} y={244} sym="powerUsageEffectiveness" anchor="start" />
      <T x={90} y={244} anchor="start" cls="fig-small">
        = facility power / IT power: about 1.1 at the best sites, 1.5 on average
      </T>
    </Svg>
  )
}

/** The layers of the grid that an attacker can reach, with public examples. */
export function AttackSurface() {
  const rows: [string, string, string][] = [
    ['control centre', 'EMS, SCADA, market systems', 'Ukraine 2015: breakers opened remotely'],
    ['wide-area network', 'telecontrol links, PMU streams', 'false data injected into measurements'],
    ['substations', 'protection, IEC 61850 buses', 'Ukraine 2016: substation malware'],
    ['converters and DER', 'inverters, chargers, their firmware', 'remote updates of many units at once'],
    ['customer loads', 'connected appliances', 'load switched on together (botnet)'],
  ]
  return (
    <Svg w={640} h={300} label="Five layers from the control centre down to customer loads, each with what it contains and a public example of how it can be attacked: remote opening of breakers, false data in measurements, malware in substations, remote updates of inverters, and coordinated switching of appliances">
      <T x={95} y={22} cls="fig-small">
        layer
      </T>
      <T x={290} y={22} cls="fig-small">
        what is there
      </T>
      <T x={505} y={22} cls="fig-small">
        how it has been or could be attacked
      </T>
      {rows.map(([a, b, c], k) => {
        const yy = 55 + k * 52
        return (
          <g key={a}>
            <rect x={20} y={yy - 20} width={600} height={42} rx={6} className="fig-element" style={{ fill: tint(k < 3 ? '--fig-field' : '--fig-copper', 8 + k * 4) }} />
            <T x={95} y={yy + 5} cls="fig-text">
              {a}
            </T>
            <T x={290} y={yy + 5} cls="fig-small">
              {b}
            </T>
            <T x={505} y={yy + 5} cls="fig-small">
              {c}
            </T>
          </g>
        )
      })}
    </Svg>
  )
}

/** Maximum efficiency of a resonant link against the coupling, for three quality factors. */
export function ResonantLink() {
  const x0 = 70
  const x1 = 580
  const yb = 220
  const lk0 = -3
  const lk1 = 0
  const xs = (k: number) => x0 + ((x1 - x0) * (Math.log10(k) - lk0)) / (lk1 - lk0)
  const ys = (e: number) => yb - 180 * e
  const curves = [10, 100, 1000].map((Q) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 150; i++) {
      const k = 10 ** (lk0 + ((lk1 - lk0) * i) / 150)
      pts.push([xs(k), ys(solveEquation(eq('resonant-link-efficiency'), 'efficiency', { couplingCoefficient: k, qualityFactor: Q }))])
    }
    return { Q, pts }
  })
  const colors = ['var(--fig-current)', 'var(--fig-motion)', 'var(--fig-field)']
  return (
    <Svg w={640} h={270} label="Maximum efficiency of a resonant inductive link against the coupling coefficient, on a logarithmic axis from 0.001 to 1, for quality factors of 10, 100 and 1000: the higher the quality factor, the weaker the coupling at which the efficiency is still high">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={25} />
      {[0, 0.5, 1].map((e) => (
        <T key={e} x={x0 - 8} y={ys(e) + 4} anchor="end" cls="fig-small">
          {`${e * 100} %`}
        </T>
      ))}
      {[0.001, 0.01, 0.1, 1].map((k) => (
        <T key={k} x={xs(k)} y={yb + 18} cls="fig-small">
          {String(k)}
        </T>
      ))}
      {curves.map((c, i) => (
        <g key={c.Q}>
          <path d={path(c.pts)} fill="none" stroke={colors[i]} strokeWidth={2.5} />
          <L x={xs(2.83 / c.Q) + 14} y={ys(0.36)} sym="qualityFactor" anchor="start" />
          <T x={xs(2.83 / c.Q) + 40} y={ys(0.36)} anchor="start" cls="fig-small">
            {`= ${c.Q}`}
          </T>
        </g>
      ))}
      <T x={xs(0.2)} y={ys(1) - 8} cls="fig-small">
        phone pad
      </T>
      <T x={xs(0.012)} y={ys(1) - 8} cls="fig-small">
        tens of cm apart
      </T>
      <L x={x0 - 14} y={30} sym="efficiency" anchor="end" />
      <L x={x1 + 16} y={yb + 4} sym="couplingCoefficient" anchor="start" />
      <T x={x1} y={yb + 38} anchor="end" cls="fig-small">
        half efficiency where their product is about 2.8
      </T>
    </Svg>
  )
}

/** Beam-collection efficiency against the Goubau parameter, with the geometry. */
export function SspBeam() {
  const x0 = 300
  const x1 = 600
  const yb = 210
  const xs = (t: number) => x0 + ((x1 - x0) * t) / 3
  const ys = (e: number) => yb - 170 * e
  const pts: [number, number][] = []
  for (let i = 0; i <= 120; i++) {
    const t = (3 * i) / 120
    pts.push([xs(t), ys(solveEquation(eq('beam-collection-efficiency'), 'efficiency', { goubauParameter: t }))])
  }
  const mark = (t: number) => {
    const e = solveEquation(eq('beam-collection-efficiency'), 'efficiency', { goubauParameter: t })
    return (
      <g key={t}>
        <circle cx={xs(t)} cy={ys(e)} r={4} fill="var(--fig-current)" />
        <T x={xs(t) + 8} y={ys(e) + 16} anchor="start" cls="fig-small">
          {`${Math.round(e * 100)} %`}
        </T>
      </g>
    )
  }
  return (
    <Svg w={640} h={260} label="Left: a transmitting antenna in orbit sends a beam that widens with distance to a much larger rectenna on the ground. Right: the fraction of the beam collected against the Goubau parameter: 63 percent at 1, 98 percent at 2">
      {/* geometry */}
      <rect x={70} y={22} width={60} height={8} className="fig-iron" />
      <T x={100} y={16} cls="fig-small">
        transmitter
      </T>
      <path d="M70 30 L20 200 L180 200 L130 30 Z" fill="var(--fig-field)" opacity={0.14} />
      <line x1={10} y1={204} x2={190} y2={204} stroke="var(--fig-copper)" strokeWidth={6} />
      <T x={100} y={226} cls="fig-small">
        rectenna, km across
      </T>
      <L x={110} y={120} sym="distance" anchor="start" />
      <L x={150} y={34} sym="area" sub="\mathrm{t}" anchor="start" />
      <L x={196} y={198} sym="area" sub="\mathrm{r}" anchor="start" />
      {/* curve */}
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={25} />
      <path d={path(pts)} fill="none" stroke="var(--fig-motion)" strokeWidth={2.5} />
      {mark(1)}
      {mark(2)}
      {[0, 1, 2, 3].map((t) => (
        <T key={t} x={xs(t)} y={yb + 18} cls="fig-small">
          {String(t)}
        </T>
      ))}
      <T x={x0 - 8} y={ys(1) + 4} anchor="end" cls="fig-small">
        100 %
      </T>
      <L x={x0 + 8} y={26} sym="efficiency" anchor="start" />
      <L x={x1 + 14} y={yb + 4} sym="goubauParameter" anchor="start" />
    </Svg>
  )
}

/** Hybrid quantum–classical loop for an optimisation problem. */
export function QuantumWorkflow() {
  return (
    <Svg w={640} h={250} label="A grid problem such as unit commitment is written as a quadratic problem in binary variables; a quantum processor prepares a parametrised state and returns sampled bit strings; a classical optimiser adjusts the parameters and the loop repeats; the best solution is checked classically against the full constraints">
      <Box2 x={110} y={60} w={190} title="grid problem" line="unit commitment, switching" />
      <Box2 x={320} y={60} w={190} title="binary formulation" line="QUBO: on/off variables" />
      <Box2 x={530} y={60} w={190} title="quantum processor" line="parametrised circuit" fill={tint('--fig-field', 18)} />
      <Box2 x={530} y={180} w={190} title="samples" line="measured bit strings" />
      <Box2 x={320} y={180} w={190} title="classical optimiser" line="adjusts the parameters" />
      <Box2 x={110} y={180} w={190} title="check classically" line="full AC constraints" fill={tint('--fig-copper', 18)} />
      <Arrow x1={205} y1={60} x2={225} y2={60} />
      <Arrow x1={415} y1={60} x2={435} y2={60} />
      <Arrow x1={530} y1={83} x2={530} y2={157} />
      <Arrow x1={435} y1={180} x2={415} y2={180} />
      <path d="M320 157 C320 120 420 110 440 80" fill="none" stroke="var(--fig-ink)" strokeWidth={1.5} strokeDasharray="5 3" />
      <T x={385} y={128} cls="fig-small">
        repeat
      </T>
      <Arrow x1={225} y1={180} x2={205} y2={180} />
      <T x={320} y={238} cls="fig-small">
        every step but one runs on a classical computer
      </T>
    </Svg>
  )
}

/** Cross-section of a cold-dielectric superconducting cable. */
export function HtsCable() {
  const cx = 170
  const cy = 140
  const layers: { r: number; fill: string; label: string }[] = [
    { r: 112, fill: 'var(--fig-iron)', label: 'outer sheath' },
    { r: 104, fill: 'var(--surface)', label: 'cryostat: two walls with a vacuum between' },
    { r: 92, fill: 'var(--fig-iron)', label: 'inner wall' },
    { r: 86, fill: tint('--fig-field', 30), label: 'liquid nitrogen' },
    { r: 64, fill: 'var(--fig-copper)', label: 'superconducting screen' },
    { r: 58, fill: tint('--fig-motion', 25), label: 'dielectric (insulation)' },
    { r: 34, fill: 'var(--fig-copper)', label: 'superconducting tapes (phase conductor)' },
    { r: 28, fill: tint('--fig-field', 30), label: 'former, cooled by liquid nitrogen' },
  ]
  return (
    <Svg w={640} h={290} label="Cross-section of a superconducting cable: from the centre, a former with liquid nitrogen, the superconducting tapes, the dielectric, a superconducting screen, liquid nitrogen, then a cryostat made of two walls with a vacuum between, and an outer sheath at ambient temperature">
      {layers.map((l) => (
        <circle key={l.r} cx={cx} cy={cy} r={l.r} style={{ fill: l.fill }} stroke="var(--fig-ink)" strokeWidth={0.8} />
      ))}
      {layers.map((l, k) => {
        const ly = 34 + k * 30
        const a = -0.9 + k * 0.26
        const px = cx + (l.r - 3) * Math.cos(a)
        const py = cy + (l.r - 3) * Math.sin(a)
        return (
          <g key={l.label}>
            <path d={`M${px.toFixed(1)} ${py.toFixed(1)} L330 ${ly - 4} H340`} fill="none" stroke="var(--muted)" strokeWidth={1} />
            <T x={345} y={ly} anchor="start" cls="fig-small">
              {l.label}
            </T>
          </g>
        )
      })}
      <L x={cx} y={cy + 5} sym="temperature" sub="\mathrm{c}" />
      <T x={cx} y={282} cls="fig-small">
        inside about 70–77 K; outside at ambient
      </T>
    </Svg>
  )
}

const gauss = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s

/** A prediction, a measurement and their fusion, as probability curves. */
export function KalmanFusion() {
  const Up = 401e3
  const sp = 2e3
  const Um = 404e3
  const sm = 1e3
  const K = solveEquation(eq('kalman-gain'), 'kalmanGain', { predictionUncertainty: sp, measurementUncertainty: sm })
  const Ue = solveEquation(eq('state-update'), 'voltageRms_e', { voltageRms_p: Up, voltageRms_m: Um, kalmanGain: K })
  const se = solveEquation(eq('estimate-uncertainty'), 'estimateUncertainty', { kalmanGain: K, predictionUncertainty: sp })
  const x0 = 50
  const x1 = 600
  const yb = 210
  const u0 = 395e3
  const u1 = 409e3
  const xs = (u: number) => x0 + ((x1 - x0) * (u - u0)) / (u1 - u0)
  const peak = gauss(Ue, Ue, se)
  const ys = (g: number) => yb - (170 * g) / peak
  const curve = (m: number, s: number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 200; i++) {
      const u = u0 + ((u1 - u0) * i) / 200
      pts.push([xs(u), ys(gauss(u, m, s))])
    }
    return path(pts)
  }
  return (
    <Svg w={640} h={260} label="Three bell curves along the voltage axis: a wide one for the model's prediction at 401 kilovolts, a narrower one for the measurement at 404 kilovolts, and the narrowest, the combined estimate at 403.4 kilovolts, closer to the more precise measurement">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={curve(Up, sp)} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
      <path d={curve(Um, sm)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      <path d={curve(Ue, se)} fill="none" stroke="var(--fig-motion)" strokeWidth={3} />
      <T x={xs(Up) - 50} y={ys(gauss(Up, Up, sp)) - 8} cls="fig-small">
        prediction
      </T>
      <L x={xs(Up) - 130} y={ys(gauss(Up, Up, sp)) + 4} sym="predictionUncertainty" />
      <T x={xs(Um) + 62} y={ys(gauss(Um, Um, sm)) + 4} anchor="start" cls="fig-small">
        measurement
      </T>
      <L x={xs(Um) + 62} y={ys(gauss(Um, Um, sm)) + 26} sym="measurementUncertainty" anchor="start" />
      <T x={xs(Ue) - 10} y={ys(peak) - 6} anchor="end" cls="fig-small">
        estimate
      </T>
      <L x={xs(Ue) - 50} y={ys(peak) + 50} sym="estimateUncertainty" anchor="end" />
      {[396e3, 400e3, 404e3, 408e3].map((u) => (
        <T key={u} x={xs(u)} y={yb + 18} cls="fig-small">
          {`${u / 1e3} kV`}
        </T>
      ))}
      <L x={x1 + 14} y={yb + 4} sym="voltageRms" anchor="start" />
      <T x={x0} y={248} anchor="start" cls="fig-small">
        {`gain ${K.toFixed(2)}: the estimate moves 80 % of the way toward the more precise source`}
      </T>
    </Svg>
  )
}

/** The loop of a digital twin. */
export function TwinLoop() {
  return (
    <Svg w={640} h={280} label="A loop: the physical grid is measured by SCADA and PMUs; the measurements update the twin by state estimation; the twin's models run what-if studies and forecasts; the results advise the operator, whose actions change the physical grid">
      <Box2 x={110} y={140} w={170} title="physical grid" line="lines, plants, loads" fill={tint('--fig-copper', 18)} />
      <Box2 x={320} y={45} w={190} title="measurements" line="SCADA every seconds, PMUs" />
      <Box2 x={530} y={140} w={170} title="the twin" line="state + models" fill={tint('--fig-field', 18)} />
      <Box2 x={320} y={235} w={190} title="operator" line="decisions, actions" />
      <Arrow x1={140} y1={115} x2={225} y2={60} />
      <Arrow x1={415} y1={60} x2={500} y2={115} />
      <Arrow x1={500} y1={165} x2={415} y2={222} />
      <Arrow x1={225} y1={222} x2={140} y2={165} />
      <T x={470} y={72} anchor="start" cls="fig-small">
        state estimation
      </T>
      <T x={470} y={212} anchor="start" cls="fig-small">
        what-if, forecasts
      </T>
      <T x={150} y={212} anchor="end" cls="fig-small">
        switching, redispatch
      </T>
      <T x={150} y={72} anchor="end" cls="fig-small">
        sensors
      </T>
      <T x={320} y={145} cls="fig-small">
        the loop must close faster
      </T>
      <T x={320} y={161} cls="fig-small">
        than the grid changes
      </T>
    </Svg>
  )
}

/** Carnot limit and a typical real heat pump against the outdoor temperature. */
export function HeatPumpCop() {
  const x0 = 70
  const x1 = 560
  const yb = 220
  const t0 = -20
  const t1 = 15
  const xs = (t: number) => x0 + ((x1 - x0) * (t - t0)) / (t1 - t0)
  const ys = (c: number) => yb - (180 * c) / 16
  const cop = (tOut: number, tSup: number) => solveEquation(eq('carnot-heat-pump'), 'coefficientOfPerformance_h', { temperature_h: tSup + 273.15, temperature_c: tOut + 273.15 })
  const line = (tSup: number, frac: number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 70; i++) {
      const t = t0 + ((t1 - t0) * i) / 70
      pts.push([xs(t), ys(frac * cop(t, tSup))])
    }
    return path(pts)
  }
  return (
    <Svg w={640} h={265} label="Coefficient of performance against the outdoor temperature from minus 20 to plus 15 degrees Celsius: the Carnot limit and a real heat pump at 45 percent of it, for water at 35 degrees (underfloor heating) and at 55 degrees (radiators). All fall as the outdoor air gets colder, and the hotter water costs about a third more electricity">
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={20} />
      <path d={line(35, 1)} fill="none" stroke="var(--fig-field)" strokeWidth={1.5} strokeDasharray="6 4" />
      <path d={line(55, 1)} fill="none" stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="6 4" />
      <path d={line(35, 0.45)} fill="none" stroke="var(--fig-field)" strokeWidth={2.5} />
      <path d={line(55, 0.45)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      {[
        ['Carnot limit, water at 35 °C', 'var(--fig-field)', '6 4'],
        ['Carnot limit, water at 55 °C', 'var(--fig-current)', '6 4'],
        ['real machine (45 % of Carnot), 35 °C', 'var(--fig-field)', ''],
        ['real machine, 55 °C', 'var(--fig-current)', ''],
      ].map(([t, c, d], k) => (
        <g key={t}>
          <line x1={100} y1={34 + k * 18} x2={130} y2={34 + k * 18} stroke={c} strokeWidth={d ? 1.5 : 2.5} strokeDasharray={d || undefined} />
          <T x={138} y={38 + k * 18} anchor="start" cls="fig-small">
            {t}
          </T>
        </g>
      ))}
      {[0, 4, 8, 12, 16].map((c) => (
        <T key={c} x={x0 - 8} y={ys(c) + 4} anchor="end" cls="fig-small">
          {String(c)}
        </T>
      ))}
      {[-20, -10, 0, 10].map((t) => (
        <T key={t} x={xs(t)} y={yb + 18} cls="fig-small">
          {`${t} °C`}
        </T>
      ))}
      <L x={x0 - 14} y={30} sym="coefficientOfPerformance" anchor="end" />
      <L x={x1 + 16} y={yb + 4} sym="temperature" sub="\mathrm{c}" anchor="start" />
      <T x={x1} y={yb + 38} anchor="end" cls="fig-small">
        outdoor air temperature
      </T>
    </Svg>
  )
}

/** Field strength of a small loop against distance: the near (stored) and far (radiated) zones. */
export function NearFarField() {
  // Magnitude of the loop's transverse magnetic field, normalised: |1/(kr)^3 + j/(kr)^2 - 1/(kr)| (constant factors dropped).
  const mag = (kr: number) => Math.hypot(1 / kr ** 3 - 1 / kr, 1 / kr ** 2)
  const x0 = 70
  const x1 = 580
  const yb = 220
  const l0 = -2
  const l1 = 1 // log10(r / lambda)
  const xs = (r: number) => x0 + ((x1 - x0) * (Math.log10(r) - l0)) / (l1 - l0)
  const v0 = Math.log10(mag(2 * Math.PI * 10))
  const v1 = Math.log10(mag(2 * Math.PI * 0.01))
  const ys = (v: number) => yb - (180 * (Math.log10(v) - v0)) / (v1 - v0)
  const series = (f: (kr: number) => number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 150; i++) {
      const r = 10 ** (l0 + ((l1 - l0) * i) / 150)
      const y = ys(f(2 * Math.PI * r))
      if (y > 15 && y < yb + 2) pts.push([xs(r), y])
    }
    return path(pts)
  }
  const xb = xs(1 / (2 * Math.PI))
  return (
    <Svg w={640} h={265} label="Magnetic field of a small coil against distance, on logarithmic axes: close to the coil the field falls as the cube of the distance and is mostly stored; beyond about a sixth of a wavelength it falls only as the distance and is radiated">
      <rect x={x0} y={15} width={xb - x0} height={yb - 15} fill="var(--fig-field)" opacity={0.08} />
      <Axes x0={x0} y0={yb} x1={x1 + 10} y1={15} />
      <path d={series((kr) => 1 / kr ** 3)} fill="none" stroke="var(--fig-field)" strokeWidth={1.5} strokeDasharray="6 4" />
      <path d={series((kr) => 1 / kr)} fill="none" stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="6 4" />
      <path d={series(mag)} fill="none" stroke="var(--fig-motion)" strokeWidth={2.5} />
      <line x1={xb} y1={15} x2={xb} y2={yb} stroke="var(--muted)" strokeDasharray="3 3" />
      <T x={xb + 6} y={30} anchor="start" cls="fig-small">
        one wavelength / 2π
      </T>
      <T x={x0 + 10} y={yb - 10} anchor="start" cls="fig-small">
        near field: stored, falls as 1/r³
      </T>
      <T x={x1} y={60} anchor="end" cls="fig-small">
        far field: radiated, falls as 1/r
      </T>
      {[0.01, 0.1, 1, 10].map((r) => (
        <T key={r} x={xs(r)} y={yb + 18} cls="fig-small">
          {`${r} λ`}
        </T>
      ))}
      <T x={x0 - 8} y={24} anchor="end" cls="fig-small">
        field
      </T>
      <L x={x1 + 16} y={yb + 4} sym="distance" anchor="start" />
      <T x={x1 - 20} y={yb + 38} anchor="end" cls="fig-small">
        logarithmic scales; distance in wavelengths
      </T>
      <L x={x1 - 6} y={yb + 38} sym="wavelength" anchor="start" />
    </Svg>
  )
}

/** Series–series compensated inductive link. */
export function WptCircuit() {
  const yt = 60
  const yb2 = 200
  return (
    <Svg w={640} h={260} label="An inverter drives a capacitor and the transmitting coil in series; the receiving coil, magnetically coupled to it, drives a capacitor and the load in series; each coil has a small resistance">
      <AcSource x1={40} y1={yb2} x2={40} y2={yt} />
      <Wire d={`M40 ${yt} H70`} />
      <Capacitor x1={70} y1={yt} x2={130} y2={yt} />
      <Wire d={`M130 ${yt} H150`} />
      <Resistor x1={150} y1={yt} x2={230} y2={yt} />
      <Wire d={`M230 ${yt} H260 V95`} />
      <Inductor x1={260} y1={95} x2={260} y2={165} />
      <Wire d={`M260 165 V${yb2} H40`} />
      <Inductor x1={380} y1={165} x2={380} y2={95} />
      <Wire d={`M380 95 V${yt} H410`} />
      <Resistor x1={410} y1={yt} x2={490} y2={yt} />
      <Wire d={`M490 ${yt} H510`} />
      <Capacitor x1={510} y1={yt} x2={570} y2={yt} />
      <Wire d={`M570 ${yt} H600 V100`} />
      <Resistor x1={600} y1={100} x2={600} y2={170} />
      <Wire d={`M600 170 V${yb2} H380 V165`} />
      <path d="M300 105 Q320 95 340 105 M300 130 Q320 120 340 130 M300 155 Q320 145 340 155" fill="none" stroke="var(--fig-field)" strokeWidth={1.5} strokeDasharray="4 3" />
      <L x={320} y={88} sym="mutualInductance" />
      <L x={320} y={180} sym="couplingCoefficient" />
      <L x={240} y={134} sym="inductance" sub="1" anchor="end" />
      <L x={400} y={134} sym="inductance" sub="2" anchor="start" />
      <L x={100} y={38} sym="capacitance" sub="1" />
      <L x={540} y={38} sym="capacitance" sub="2" />
      <L x={190} y={38} sym="resistance" sub="1" />
      <L x={450} y={38} sym="resistance" sub="2" />
      <L x={616} y={138} sym="resistance" sub="\mathrm{L}" anchor="start" />
      <T x={84} y={225} cls="fig-small">
        inverter, 85 kHz to MHz
      </T>
      <T x={580} y={225} cls="fig-small">
        load (via rectifier)
      </T>
      <T x={320} y={250} cls="fig-small">
        each capacitor cancels its coil's reactance at the working frequency
      </T>
    </Svg>
  )
}

/** Side view of a stationary vehicle charger. */
export function EvPad() {
  return (
    <Svg w={640} h={270} label="Side view of a wireless vehicle charger: a ground pad with its coil on a ferrite plate, an air gap of 10 to 25 centimetres, and a vehicle pad with its coil, ferrite and an aluminium shield under the car; field lines loop between the two coils; power flows from the grid through a converter to the ground pad, and from the vehicle pad through a rectifier to the battery">
      <rect x={140} y={40} width={360} height={30} rx={8} className="fig-element" style={{ fill: tint('--fig-iron', 30) }} />
      <T x={320} y={60} cls="fig-small">
        vehicle floor
      </T>
      <rect x={220} y={72} width={200} height={6} className="fig-iron" />
      <T x={430} y={80} anchor="start" cls="fig-small">
        aluminium shield
      </T>
      <rect x={225} y={78} width={190} height={8} style={{ fill: 'var(--fig-iron)' }} opacity={0.6} />
      <T x={430} y={96} anchor="start" cls="fig-small">
        ferrite
      </T>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle key={`t${k}`} cx={240 + k * 12 + (k > 2 ? 88 : 0)} cy={92} r={4} fill="var(--fig-copper)" />
      ))}
      <rect x={210} y={180} width={220} height={8} style={{ fill: 'var(--fig-iron)' }} opacity={0.6} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle key={`b${k}`} cx={230 + k * 13 + (k > 2 ? 102 : 0)} cy={174} r={4} fill="var(--fig-copper)" />
      ))}
      <line x1={60} y1={190} x2={590} y2={190} stroke="var(--fig-ink)" strokeWidth={2} />
      <T x={70} y={206} anchor="start" cls="fig-small">
        road surface
      </T>
      {[34, 54, 74].map((h) => (
        <path key={h} d={`M${320 - h} 170 C${320 - h} ${130 - h / 3} ${320 + h} ${130 - h / 3} ${320 + h} 170 M${320 - h} 96 C${320 - h} ${136 + h / 3} ${320 + h} ${136 + h / 3} ${320 + h} 96`} fill="none" stroke="var(--fig-field)" strokeWidth={1.2} strokeDasharray="4 3" />
      ))}
      <Dim x1={470} y1={100} x2={470} y2={174} sym="axialPosition" offset={-16} />
      <T x={500} y={150} anchor="start" cls="fig-small">
        air gap, 10–25 cm
      </T>
      <Box x={100} y={240} w={150} h={34}>
        grid → converter
      </Box>
      <Arrow x1={175} y1={232} x2={225} y2={192} />
      <Box x={565} y={24} w={130} h={34}>
        rectifier → battery
      </Box>
      <Arrow x1={505} y1={50} x2={540} y2={42} />
    </Svg>
  )
}

/** Why a consistency check catches random errors but not a structured injection. */
export function FalseDataInjection() {
  const lane = (y: number, title: string, steps: [string, string, string], verdict: string, bad: boolean) => (
    <g>
      <T x={20} y={y - 34} anchor="start" cls="fig-text">
        {title}
      </T>
      <Box x={95} y={y} w={150} h={38}>
        {steps[0]}
      </Box>
      <Arrow x1={170} y1={y} x2={200} y2={y} />
      <Box x={275} y={y} w={150} h={38}>
        {steps[1]}
      </Box>
      <Arrow x1={350} y1={y} x2={380} y2={y} />
      <Box x={455} y={y} w={150} h={38}>
        {steps[2]}
      </Box>
      <Arrow x1={530} y1={y} x2={556} y2={y} />
      <text x={598} y={y + 4} textAnchor="middle" className="fig-text" style={{ fill: bad ? 'var(--fig-current)' : 'var(--fig-motion)' }}>
        {verdict}
      </text>
    </g>
  )
  return (
    <Svg w={640} h={250} label="Two cases. A random error on one meter makes the measurements inconsistent with any state: the residual is large and the bad data are flagged. A structured injection changes many meters so that they agree with a different, false state: the residual stays small and the false state is accepted">
      {lane(80, 'a random error on one meter', ['measurements', 'best-fit state', 'residual: large'], 'flagged', false)}
      {lane(190, 'a structured injection on many meters', ['consistent changes', 'a different state', 'residual: small'], 'accepted', true)}
      <T x={320} y={240} cls="fig-small">
        a check against random errors cannot see an error that is itself consistent with the physics
      </T>
    </Svg>
  )
}

/** From sunlight in orbit to power on the grid: an illustrative chain of efficiencies. */
export function SspChain() {
  const stages: [string, number][] = [
    ['PV in orbit', 0.25],
    ['DC → microwave', 0.8],
    ['beam collection', 0.9],
    ['rectenna', 0.85],
    ['grid connection', 0.95],
  ]
  const x0 = 140
  const wMax = 440
  const rows = stages.map(([n, e], k) => ({ n, e, left: stages.slice(0, k + 1).reduce((acc, [, f]) => acc * f, 1) }))
  return (
    <Svg w={640} h={250} label="Bars showing the share of the sunlight on the orbital array that is left after each stage: 25 percent after the solar cells, 20 after the microwave transmitter, 18 after beam collection, 15 after the rectenna and about 14.5 percent on the grid">
      <rect x={x0} y={18} width={wMax} height={26} style={{ fill: tint('--fig-copper', 25) }} stroke="var(--fig-ink)" strokeWidth={0.8} />
      <T x={x0 - 8} y={36} anchor="end" cls="fig-small">
        sunlight on array
      </T>
      <T x={x0 + wMax - 6} y={36} anchor="end" cls="fig-small">
        100 %
      </T>
      {rows.map((r, k) => {
        const y = 56 + k * 34
        return (
          <g key={r.n}>
            <rect x={x0} y={y} width={wMax * r.left} height={26} style={{ fill: k === rows.length - 1 ? 'var(--fig-motion)' : tint('--fig-field', 40) }} stroke="var(--fig-ink)" strokeWidth={0.8} />
            <T x={x0 - 8} y={y + 18} anchor="end" cls="fig-small">
              {r.n}
            </T>
            <T x={x0 + wMax * r.left + 8} y={y + 18} anchor="start" cls="fig-small">
              {`× ${r.e} → ${(r.left * 100).toFixed(1)} %`}
            </T>
          </g>
        )
      })}
      <L x={x0 + 4} y={238} sym="efficiency" anchor="start" />
      <T x={x0 + 22} y={238} anchor="start" cls="fig-small">
        overall: the product of the stages (illustrative values)
      </T>
    </Svg>
  )
}

/** Fault current with and without a superconducting limiter (illustrative). */
export function SfclCurrent() {
  const x0 = 60
  const x1 = 600
  const ym = 140
  const T1 = 0.1
  const xs = (t: number) => x0 + ((x1 - x0) * t) / T1
  const ys = (i: number) => ym - 9 * i
  const w = 2 * Math.PI * 50
  const tf = 0.02
  const tc = 0.08
  const prosp = (t: number) => (t < tf ? Math.sin(w * t) : t > tc ? 0 : 10 * (Math.exp(-(t - tf) / 0.03) - Math.cos(w * (t - tf))))
  const limited = (t: number) => (t < tf ? Math.sin(w * t) : t > tc ? 0 : 2.5 * Math.sin(w * (t - tf) + 0.6) * (1 - Math.exp(-(t - tf) / 0.0008)) + Math.exp(-(t - tf) / 0.0008))
  const line = (f: (t: number) => number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 500; i++) {
      const t = (T1 * i) / 500
      pts.push([xs(t), Math.max(46, Math.min(240, ys(f(t))))])
    }
    return path(pts)
  }
  return (
    <Svg w={640} h={268} label="Current against time: a normal load current, then at a fault the prospective current rises to about ten times with an offset, while a superconducting limiter quenches within a millisecond and holds the current to about two or three times the normal value until the breaker opens">
      <Axes x0={x0} y0={ym} x1={x1 + 10} y1={25} />
      <path d={line(prosp)} fill="none" stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="6 4" />
      <path d={line(limited)} fill="none" stroke="var(--fig-motion)" strokeWidth={2.5} />
      <line x1={xs(tf)} y1={25} x2={xs(tf)} y2={245} stroke="var(--muted)" strokeDasharray="3 3" />
      <line x1={xs(tc)} y1={25} x2={xs(tc)} y2={245} stroke="var(--muted)" strokeDasharray="3 3" />
      <T x={xs(tf) + 4} y={258} anchor="start" cls="fig-small">
        fault
      </T>
      <T x={xs(tc) + 4} y={258} anchor="start" cls="fig-small">
        breaker opens
      </T>
      <T x={xs(0.05)} y={18} cls="fig-small">
        without limiter (dashed): about 10 × normal, with an offset; clipped here
      </T>
      <T x={xs(0.05)} y={34} cls="fig-small">
        solid, with limiter: quench in about 1 ms, current held to 2–3 ×
      </T>
      <T x={x0 + 4} y={ym - 16} anchor="start" cls="fig-small">
        load
      </T>
      <T x={xs(0.077)} y={ym + 30} anchor="end" cls="fig-small">
        time, 20 ms per cycle
      </T>
    </Svg>
  )
}

/** The same service with less energy: cars and heating, illustrative values. */
export function EnergyService() {
  const rows: [string, string, number, string][] = [
    ['100 km by car', 'petrol: fuel', 55, 'var(--fig-current)'],
    ['', 'electric: electricity', 18, 'var(--fig-field)'],
    ['a year of heat (10 MWh)', 'gas boiler: gas', 11, 'var(--fig-current)'],
    ['', 'heat pump: electricity', 3.3, 'var(--fig-field)'],
  ]
  const x0 = 250
  return (
    <Svg w={640} h={235} label="Bars comparing the energy bought for the same service: about 55 kilowatt-hours of petrol against 18 of electricity for 100 kilometres, and about 11 megawatt-hours of gas against 3.3 of electricity for a year of heat">
      {rows.map(([group, what, v, c], k) => {
        const y = 22 + k * 40 + (k > 1 ? 24 : 0)
        const scale = k < 2 ? 330 / 55 : 330 / 11
        return (
          <g key={what}>
            {group && (
              <T x={20} y={y + 2} anchor="start" cls="fig-text">
                {group}
              </T>
            )}
            <T x={x0 - 8} y={y + 26} anchor="end" cls="fig-small">
              {what}
            </T>
            <rect x={x0} y={y + 10} width={v * scale} height={22} style={{ fill: c }} opacity={0.8} />
            <T x={x0 + v * scale + 6} y={y + 26} anchor="start" cls="fig-small">
              {k < 2 ? `${v} kWh` : `${v} MWh`}
            </T>
          </g>
        )
      })}
      <T x={320} y={226} cls="fig-small">
        illustrative: 6 L of petrol and 18 kWh per 100 km; boiler 90 %; heat pump COP 3
      </T>
    </Svg>
  )
}

/** A fault, a voltage dip and a sudden loss of data-centre load. */
export function LoadLossEvent() {
  const x0 = 60
  const x1 = 600
  const xs = (t: number) => x0 + ((x1 - x0) * t) / 10
  const pts: [number, number][] = []
  const fpts: [number, number][] = []
  for (let i = 0; i <= 200; i++) {
    const t = (10 * i) / 200
    pts.push([xs(t), t < 3 ? 70 : 70 + 70 * (1 - Math.exp(-(t - 3) / 0.08))])
    fpts.push([xs(t), t < 3 ? 225 : 225 - 35 * (t - 3 < 2 ? (t - 3) / 2 : Math.exp(-(t - 5) / 2.5))])
  }
  return (
    <Svg w={640} h={268} label="Above, the load of many data centres in one area drops by a large step a fraction of a second after a line fault, when they all switch to their own supplies; below, the frequency rises because generation now exceeds load, until the governors reduce output">
      <line x1={x0} y1={40} x2={x0} y2={160} className="fig-axis" strokeDasharray="none" />
      <line x1={x0} y1={160} x2={x1} y2={160} className="fig-axis" strokeDasharray="none" />
      <path d={path(pts)} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      <T x={x0 + 8} y={60} anchor="start" cls="fig-small">
        data-centre load in the area
      </T>
      <T x={xs(3.3)} y={130} anchor="start" cls="fig-small">
        step of about 1,500 MW: UPS and generators take over
      </T>
      <line x1={xs(3)} y1={30} x2={xs(3)} y2={240} stroke="var(--muted)" strokeDasharray="3 3" />
      <T x={xs(3)} y={22} cls="fig-small">
        line fault, voltage dip
      </T>
      <line x1={x0} y1={175} x2={x0} y2={240} className="fig-axis" strokeDasharray="none" />
      <line x1={x0} y1={240} x2={x1} y2={240} className="fig-axis" strokeDasharray="none" />
      <path d={path(fpts)} fill="none" stroke="var(--fig-motion)" strokeWidth={2.5} />
      <T x={x1} y={178} anchor="end" cls="fig-small">
        frequency rises, then governors bring it back
      </T>
      <T x={x1} y={258} anchor="end" cls="fig-small">
        time in seconds (schematic, not to scale)
      </T>
    </Svg>
  )
}

/** Offline training and online use of a learned surrogate. */
export function SurrogateFlow() {
  return (
    <Svg w={640} h={255} label="Offline, many operating scenarios are solved by the physics-based power flow and the results train a neural network; online, a new case is answered by the network in milliseconds, and cases outside the training range or close to a limit are sent back to the physics solver">
      <T x={20} y={22} anchor="start" cls="fig-text">
        offline (hours to days)
      </T>
      <Box x={95} y={60} w={150}>
        many scenarios
      </Box>
      <Arrow x1={170} y1={60} x2={200} y2={60} />
      <Box x={280} y={60} w={160}>
        physics solver
      </Box>
      <Arrow x1={360} y1={60} x2={390} y2={60} />
      <Box x={465} y={60} w={150}>
        training set
      </Box>
      <Arrow x1={465} y1={80} x2={465} y2={150} />
      <T x={475} y={118} anchor="start" cls="fig-small">
        fit
      </T>
      <T x={20} y={122} anchor="start" cls="fig-text">
        online (milliseconds)
      </T>
      <Box x={95} y={170} w={150}>
        new operating case
      </Box>
      <Arrow x1={170} y1={170} x2={390} y2={170} />
      <Box x={465} y={170} w={150} fill={tint('--fig-field', 18)}>
        neural network
      </Box>
      <Arrow x1={540} y1={170} x2={570} y2={170} />
      <T x={605} y={174} cls="fig-small">
        answer
      </T>
      <path d="M440 190 C420 230 280 230 280 82" fill="none" stroke="var(--fig-current)" strokeWidth={1.5} strokeDasharray="5 3" />
      <T x={370} y={248} cls="fig-small">
        outside the training range or near a limit: check with the solver
      </T>
    </Svg>
  )
}
