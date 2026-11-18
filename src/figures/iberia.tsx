// The Iberian blackout of 28 April 2025, from the ENTSO-E Expert Panel final report (20 March 2026).
// The values are the report's; nothing here is computed.
import type { ReactNode } from 'react'
import { Chart } from './chart'
import { Arrow, Svg, T } from './kit'

function Box({ x, y, w, h, children, fill, dashed }: { x: number; y: number; w: number; h: number; children: ReactNode; fill?: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className="fig-element" style={fill ? { fill } : undefined} strokeDasharray={dashed ? '5 3' : undefined} />
      {children}
    </g>
  )
}

/** Lines of text centred in a box: a title in normal size, then small lines, evenly spaced. */
function Lines({ x, y, title, lines, gap = 16 }: { x: number; y: number; title?: string; lines: string[]; gap?: number }) {
  return (
    <>
      {title && <T x={x} y={y}>{title}</T>}
      {lines.map((l, i) => (
        <T key={l} x={x} y={y + (title ? 21 : 0) + i * gap} cls="fig-small">
          {l}
        </T>
      ))}
    </>
  )
}

/** The Iberian system at 12:32: where the power was produced, and its links. */
export function IberiaSystem() {
  return (
    <Svg w={660} h={356} label="Schematic of the Iberian system at 12:32 on 28 April 2025: Portugal, Spain with a south-west region producing far more than it consumed, France linked by AC lines and an HVDC link, Morocco linked by AC; Spain exporting about 5 GW in total">
      <Box x={10} y={95} w={136} h={150}>
        <Lines x={78} y={150} title="Portugal" lines={['400 kV kept within', '380–420 kV']} />
      </Box>
      <Box x={176} y={36} w={300} h={124}>
        <Lines x={326} y={68} title="Spain: north, centre and east" lines={['demand above local production', '400 kV allowed up to 435 kV']} />
      </Box>
      <Box x={176} y={186} w={300} h={130} fill="var(--accent-soft)">
        <Lines x={326} y={206} title="Spain: south-west" lines={['production 18.7 GW, demand 8.3 GW', 'of which solar PV 12.9 GW, wind 2.8 GW,', 'solar thermal 1.4 GW, nuclear 0.7 GW,', 'combined cycles 0.3 GW']} gap={17} />
      </Box>
      {/* the surplus of the south-west flows north, and out of Spain */}
      <Arrow x1={326} y1={190} x2={326} y2={163} cls="fig-current" head={9} />
      <T x={334} y={177} anchor="start" cls="fig-small">
        large transit north
      </T>
      <Box x={520} y={16} w={130} h={104}>
        <Lines x={585} y={44} title="France" lines={['rest of Continental', 'Europe']} gap={17} />
      </Box>
      <Arrow x1={476} y1={58} x2={518} y2={52} cls="fig-current" />
      <Arrow x1={476} y1={96} x2={518} y2={96} cls="fig-field" />
      <T x={585} y={134} cls="fig-small">
        AC lines (red), HVDC (blue)
      </T>
      <Box x={520} y={250} w={130} h={58}>
        <T x={585} y={279}>Morocco</T>
      </Box>
      <Arrow x1={476} y1={272} x2={518} y2={277} cls="fig-current" />
      <Arrow x1={176} y1={140} x2={148} y2={152} cls="fig-current" />
      <T x={330} y={342} cls="fig-small">
        Spain's total exports ≈ 5 GW · angle ≈ 80° between Carmona (south) and S. Llogaia (French border)
      </T>
    </Svg>
  )
}

/** The last 85 seconds: cumulative generation loss and the separation from Europe. */
export function IberiaSequence() {
  // seconds after 12:32:00, cumulative MW lost (generation lost plus net load increase), from the report's timeline
  const steps: { t: number; mw: number; label: string }[] = [
    { t: 57, mw: 525, label: '12:32:00–57: −525 MW (output drops, small trips, net load up)' },
    { t: 57.1, mw: 880, label: '12:32:57: Granada transformer, −355 MW' },
    { t: 76.6, mw: 1607, label: '12:33:16: Badajoz, −727 MW' },
    { t: 78, mw: 2535, label: '12:33:17–18: five areas, −928 MW' },
  ]
  // the curve as drawn: a ramp to the first value, then steps
  const pts: [number, number][] = [[0, 0]]
  steps.forEach((s, k) => {
    if (k > 0) pts.push([s.t, pts[pts.length - 1][1]])
    pts.push([s.t, s.mw])
  })
  pts.push([85, 2535])
  const events = [
    { t: 79, label: '12:33:19 loss of synchronism begins' },
    { t: 80.5, label: '12:33:20.5 Morocco trips' },
    { t: 81.5, label: '12:33:21.5 AC lines to France open' },
    { t: 84, label: '12:33:24 HVDC trips, collapse' },
  ]
  return (
    <Chart
      h={320}
      label="Cumulative generation lost in Spain from 12:32:00: about 0.5 GW over the first minute, then three steps of 355, 727 and 928 megawatts in twenty seconds, more than 2.5 GW in all; then within five seconds the separation from Morocco and France and the collapse"
      x={{ min: 0, max: 85, ticks: [0, 20, 40, 60, 80], format: (t) => `+${t} s`, unit: 'after 12:32:00' }}
      y={{ min: 0, max: 2800, ticks: [0, 1000, 2000], unit: 'MW lost, cumulative' }}
      series={[{ pts, tone: 'current', width: 2.6 }]}
      marks={steps.map((s) => ({ x: s.t, y: s.mw, tone: 'current', r: 3.5, label: s.label, side: 'left' as const }))}
      vrules={events.map((e) => ({ at: e.t, tone: 'field' as const }))}
      legend="none"
      note="400 kV voltage rising all along: 417.9 kV at 12:32:57, above 435 kV after 12:33:16"
    >
      {(s) => (
        <g>
          {/* the four final events fall within five seconds: listed in the empty upper left, keyed to the blue lines */}
          <T x={s.left + 12} y={s.top + 12} anchor="start" cls="fig-small fig-chart-label">
            then, within five seconds (blue lines):
          </T>
          {events.map((e, i) => (
            <T key={e.label} x={s.left + 22} y={s.top + 30 + i * 15} anchor="start" cls="fig-small">
              {e.label}
            </T>
          ))}
        </g>
      )}
    </Chart>
  )
}

/** The overvoltage spiral. */
export function IberiaSpiral() {
  return (
    <Svg w={660} h={310} label="A loop: plants trip on overvoltage; with them goes the reactive power they were absorbing; the voltage rises further; more plants trip. Feeding the loop: renewable plants at fixed power factor, conventional plants absorbing less than required, shunt reactors switched by hand. Out of the loop: generation lost, frequency falling, loss of synchronism">
      <Box x={236} y={18} w={180} h={50}>
        <T x={326} y={43}>voltage rises</T>
      </Box>
      <Box x={430} y={116} w={200} h={58}>
        <Lines x={530} y={136} lines={[]} title="plants trip on" />
        <T x={530} y={156}>overvoltage protection</T>
      </Box>
      <Box x={236} y={214} w={180} h={58}>
        <T x={326} y={234}>reactive power they</T>
        <T x={326} y={254}>absorbed is lost</T>
      </Box>
      {/* the loop, clockwise: voltage → trips → lost absorption → voltage */}
      <Arrow x1={416} y1={50} x2={500} y2={114} cls="fig-current" head={9} />
      <Arrow x1={470} y1={174} x2={418} y2={226} cls="fig-current" head={9} />
      <Arrow x1={236} y1={242} x2={208} y2={145} cls="fig-current" />
      <Arrow x1={208} y1={145} x2={234} y2={52} cls="fig-current" head={9} />
      <T x={326} y={146}>self-reinforcing</T>
      <Box x={8} y={92} w={186} h={118} dashed>
        <Lines x={101} y={112} lines={['what fed it', 'RES at fixed power factor', 'conventional units below', 'their Q reference', 'shunt reactors switched by hand']} gap={17} />
      </Box>
      <T x={476} y={204} anchor="start" cls="fig-small">
        generation lost → frequency falls
      </T>
      <T x={476} y={220} anchor="start" cls="fig-small">
        → loss of synchronism → collapse
      </T>
      <T x={330} y={296} cls="fig-small">
        some plants tripped before the voltage at their connection point reached the limits they were required to withstand
      </T>
    </Svg>
  )
}

const RESTORATION: { h: number; time: string; label: string }[] = [
  { h: 12 + 43 / 60, time: '12:43', label: 'first 400 kV line energised from France (Argia–Hernani)' },
  { h: 13 + 4 / 60, time: '13:04', label: 'link with Morocco energised' },
  { h: 13 + 35 / 60, time: '13:35', label: 'second line from France (Baixas–Vic)' },
  { h: 15 + 7 / 60, time: '15:07', label: 'all Spanish nuclear plants have external supply' },
  { h: 18 + 36 / 60, time: '18:36', label: 'Portugal receives voltage from Spain' },
  { h: 19 + 32 / 60, time: '19:32', label: 'southern zone (with Morocco) joins the northern zone' },
  { h: 24 + 22 / 60, time: '00:22', label: 'Portuguese transmission grid restored' },
  { h: 28, time: '≈ 04:00', label: 'Spanish transmission grid restored' },
]

/** Restoration milestones, on a vertical time line (time runs down, spacing proportional where it can be). */
export function IberiaRestoration() {
  const top = 46
  const span = 250
  const gap = 27
  const x = 104
  // proportional position, then pushed down to keep at least one text line between events
  const ys: number[] = []
  RESTORATION.forEach((r, k) => {
    const y = top + ((r.h - 12.5) / 15.5) * span
    ys.push(k === 0 ? y : Math.max(y, ys[k - 1] + gap))
  })
  const midnight = (ys[5] + ys[6]) / 2
  const h = ys[ys.length - 1] + 30
  return (
    <Svg w={640} h={h} label="Restoration milestones from 12:43 on 28 April to about 04:00 on 29 April: lines energised from France and Morocco, nuclear plants supplied, Portugal reconnected, the northern and southern zones joined, the transmission grids restored">
      <line x1={x} y1={top - 18} x2={x} y2={h - 12} stroke="var(--fig-field)" strokeWidth={2} />
      <T x={x} y={top - 26} cls="fig-small">
        28 April
      </T>
      <line x1={x - 60} y1={midnight} x2={600} y2={midnight} className="fig-chart-rule" stroke="var(--muted)" data-qa="ignore" />
      <T x={600} y={midnight - 9} anchor="end" cls="fig-small">
        midnight · 29 April
      </T>
      {RESTORATION.map((r, k) => (
        <g key={r.time}>
          <circle cx={x} cy={ys[k]} r={5} fill="var(--fig-field)" stroke="var(--surface)" strokeWidth={1.5} />
          <T x={x - 14} y={ys[k]} anchor="end">
            {r.time}
          </T>
          <T x={x + 14} y={ys[k]} anchor="start" cls="fig-chart-label">
            {r.label}
          </T>
        </g>
      ))}
    </Svg>
  )
}
