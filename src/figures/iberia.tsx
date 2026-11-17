// The Iberian blackout of 28 April 2025, from the ENTSO-E Expert Panel final report (20 March 2026).
import type { ReactNode } from 'react'
import { Arrow, Svg, T } from './kit'

function Box({ x, y, w, h, children, fill, dashed }: { x: number; y: number; w: number; h: number; children: ReactNode; fill?: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className="fig-element" style={fill ? { fill } : undefined} strokeDasharray={dashed ? '5 3' : undefined} />
      {children}
    </g>
  )
}

/** The Iberian system at 12:32: where the power was produced, and its links. */
export function IberiaSystem() {
  return (
    <Svg w={640} h={340} label="Schematic of the Iberian system at 12:32 on 28 April 2025: Portugal, Spain with a south-west region producing far more than it consumed, France linked by AC lines and an HVDC link, Morocco linked by AC; Spain exporting about 5 GW in total">
      <Box x={20} y={90} w={110} h={170}>
        <T x={75} y={170}>
          Portugal
        </T>
        <T x={75} y={190} cls="fig-small">
          400 kV kept within
        </T>
        <T x={75} y={204} cls="fig-small">
          380–420 kV
        </T>
      </Box>
      <Box x={160} y={40} w={300} h={120}>
        <T x={310} y={70}>
          Spain: north, centre and east
        </T>
        <T x={310} y={92} cls="fig-small">
          demand above local production
        </T>
        <T x={310} y={110} cls="fig-small">
          400 kV allowed up to 435 kV
        </T>
      </Box>
      <Box x={160} y={190} w={300} h={110} fill="var(--accent-soft)">
        <T x={310} y={215}>
          Spain: south-west
        </T>
        <T x={310} y={236} cls="fig-small">
          production 18.7 GW, demand 8.3 GW
        </T>
        <T x={310} y={254} cls="fig-small">
          of which solar PV 12.9 GW, wind 2.8 GW,
        </T>
        <T x={310} y={270} cls="fig-small">
          solar thermal 1.4 GW, nuclear 0.7 GW, CCGT 0.3 GW
        </T>
      </Box>
      <Arrow x1={310} y1={190} x2={310} y2={162} cls="fig-current" head={9} />
      <T x={318} y={180} anchor="start" cls="fig-small">
        large transit north
      </T>
      <Box x={500} y={20} w={120} h={90}>
        <T x={560} y={52}>
          France
        </T>
        <T x={560} y={72} cls="fig-small">
          rest of Continental
        </T>
        <T x={560} y={86} cls="fig-small">
          Europe
        </T>
      </Box>
      <Arrow x1={460} y1={60} x2={498} y2={50} cls="fig-current" />
      <Arrow x1={460} y1={90} x2={498} y2={90} cls="fig-field" />
      <T x={480} y={130} cls="fig-small">
        AC lines + HVDC
      </T>
      <Box x={500} y={250} w={120} h={60}>
        <T x={560} y={285}>
          Morocco
        </T>
      </Box>
      <Arrow x1={460} y1={270} x2={498} y2={275} cls="fig-current" />
      <Arrow x1={160} y1={140} x2={132} y2={150} cls="fig-current" />
      <T x={330} y={330} cls="fig-small">
        Spain's total exports ≈ 5 GW · angle ≈ 80° between Carmona (south) and S. Llogaia (French border)
      </T>
    </Svg>
  )
}

const LOSSES: { t: number; mw: number; label: string }[] = [
  { t: 0, mw: 0, label: '' },
  { t: 57, mw: 525, label: '12:32:00–57: −525 MW (output drops, small trips, net load up)' },
  { t: 57.1, mw: 880, label: '12:32:57: Granada transformer, −355 MW' },
  { t: 76.6, mw: 1607, label: '12:33:16: Badajoz, −727 MW' },
  { t: 78, mw: 2535, label: '12:33:17–18: five areas, −928 MW' },
]

/** The last 85 seconds: cumulative generation loss and the separation from Europe. */
export function IberiaSequence() {
  const x0 = 60
  const x1 = 600
  const yb = 250
  const xs = (t: number) => x0 + ((x1 - x0) * t) / 85
  const ys = (mw: number) => yb - (190 * mw) / 2800
  const pts = LOSSES.map((l) => `${xs(l.t).toFixed(1)},${ys(l.mw).toFixed(1)}`)
  const step = `M${xs(0)} ${ys(0)} L${pts.slice(1).join(' L')} L${xs(80)} ${ys(2535)}`
  const events: { t: number; label: string }[] = [
    { t: 79, label: '12:33:19 loss of synchronism begins' },
    { t: 80.5, label: '12:33:20.5 Morocco trips' },
    { t: 81.5, label: '12:33:21.5 AC lines to France open' },
    { t: 84, label: '12:33:24 HVDC trips, collapse' },
  ]
  return (
    <Svg w={640} h={330} label="Cumulative generation lost in Spain from 12:32:00: about 0.5 GW over the first minute, then three steps of 355, 727 and 928 megawatts in twenty seconds, more than 2.5 GW in all; then within five seconds the separation from Morocco and France and the collapse">
      <line className="fig-axis" x1={x0} y1={yb} x2={x1} y2={yb} strokeDasharray="none" />
      <line className="fig-axis" x1={x0} y1={yb} x2={x0} y2={40} strokeDasharray="none" />
      <path d={step} fill="none" stroke="var(--fig-current)" strokeWidth={2.5} />
      {LOSSES.slice(1).map((l, k) => (
        <T key={l.label} x={xs(l.t) - 6} y={ys(l.mw) - 6 - (k === 3 ? 6 : 0)} anchor="end" cls="fig-small">
          {l.label}
        </T>
      ))}
      {events.map((e, k) => (
        <g key={e.label}>
          <line x1={xs(e.t)} y1={yb} x2={xs(e.t)} y2={yb - 20 - k * 6} stroke="var(--fig-field)" strokeWidth={2} />
          <T x={x1} y={276 + k * 13} anchor="end" cls="fig-small">
            {e.label}
          </T>
        </g>
      ))}
      {[0, 20, 40, 60, 80].map((t) => (
        <T key={t} x={xs(t)} y={yb + 16} cls="fig-small">
          {`+${t} s`}
        </T>
      ))}
      <T x={x0 + 6} y={34} anchor="start" cls="fig-small">
        cumulative loss of generation and net load increase in Spain (MW), from 12:32:00
      </T>
      {[1000, 2000].map((m) => (
        <T key={m} x={x0 - 6} y={ys(m) + 4} anchor="end" cls="fig-small">
          {String(m)}
        </T>
      ))}
      <T x={x0 + 6} y={ys(300)} anchor="start" cls="fig-small">
        400 kV voltage rising all along: 417.9 kV at 12:32:57, above 435 kV after 12:33:16
      </T>
    </Svg>
  )
}

/** The overvoltage spiral. */
export function IberiaSpiral() {
  return (
    <Svg w={640} h={300} label="A loop: plants trip on overvoltage; with them goes the reactive power they were absorbing; the voltage rises further; more plants trip. Feeding the loop: renewable plants at fixed power factor, conventional plants absorbing less than required, shunt reactors switched by hand. Out of the loop: generation lost, frequency falling, loss of synchronism">
      <Box x={230} y={20} w={180} h={50}>
        <T x={320} y={50}>
          voltage rises
        </T>
      </Box>
      <Box x={430} y={120} w={190} h={50}>
        <T x={525} y={142}>
          plants trip on
        </T>
        <T x={525} y={158}>
          overvoltage protection
        </T>
      </Box>
      <Box x={230} y={210} w={180} h={50}>
        <T x={320} y={232}>
          reactive power they
        </T>
        <T x={320} y={248}>
          absorbed is lost
        </T>
      </Box>
      <Arrow x1={410} y1={50} x2={500} y2={118} cls="fig-current" head={9} />
      <Arrow x1={500} y1={172} x2={412} y2={235} cls="fig-current" head={9} />
      <Arrow x1={230} y1={235} x2={200} y2={140} cls="fig-current" />
      <Arrow x1={200} y1={140} x2={228} y2={50} cls="fig-current" head={9} />
      <T x={320} y={145}>
        self-reinforcing
      </T>
      <Box x={10} y={95} w={180} h={110} dashed>
        <T x={100} y={116} cls="fig-small">
          what fed it
        </T>
        <T x={100} y={136} cls="fig-small">
          RES at fixed power factor
        </T>
        <T x={100} y={152} cls="fig-small">
          conventional units below
        </T>
        <T x={100} y={166} cls="fig-small">
          their Q reference
        </T>
        <T x={100} y={184} cls="fig-small">
          shunt reactors switched by hand
        </T>
      </Box>
      <T x={525} y={196} cls="fig-small">
        generation lost → frequency falls
      </T>
      <T x={525} y={212} cls="fig-small">
        → loss of synchronism → collapse
      </T>
      <T x={320} y={290} cls="fig-small">
        some plants tripped before the voltage at their connection point reached the limits they were required to withstand
      </T>
    </Svg>
  )
}

const RESTORATION: { h: number; label: string }[] = [
  { h: 12 + 43 / 60, label: '12:43 first 400 kV line energised from France (Argia–Hernani)' },
  { h: 13 + 4 / 60, label: '13:04 link with Morocco energised' },
  { h: 13 + 35 / 60, label: '13:35 second line from France (Baixas–Vic)' },
  { h: 15 + 7 / 60, label: '15:07 all Spanish nuclear plants have external supply' },
  { h: 18 + 36 / 60, label: '18:36 Portugal receives voltage from Spain' },
  { h: 19 + 32 / 60, label: '19:32 southern zone (with Morocco) joins the northern zone' },
  { h: 24 + 22 / 60, label: '00:22 Portuguese transmission grid restored' },
  { h: 28, label: '≈ 04:00 Spanish transmission grid restored' },
]

/** Restoration milestones. */
export function IberiaRestoration() {
  const x0 = 40
  const x1 = 600
  const xs = (h: number) => x0 + ((x1 - x0) * (h - 12.5)) / 16
  return (
    <Svg w={640} h={300} label="Restoration milestones from 12:43 on 28 April to about 04:00 on 29 April: lines energised from France and Morocco, black-start islands, nuclear plants supplied, Portugal reconnected, the northern and southern zones joined, the transmission grids restored">
      <Arrow x1={x0} y1={40} x2={x1 + 20} y2={40} />
      {[13, 16, 19, 22, 25, 28].map((h) => (
        <T key={h} x={xs(h)} y={28} cls="fig-small">
          {`${String(h % 24).padStart(2, '0')}:00`}
        </T>
      ))}
      {RESTORATION.map((r, k) => (
        <g key={r.label}>
          <line x1={xs(r.h)} y1={40} x2={xs(r.h)} y2={62 + k * 28} stroke="var(--fig-field)" />
          <circle cx={xs(r.h)} cy={40} r={4} fill="var(--fig-field)" />
          <T x={r.h > 22 ? xs(r.h) - 6 : xs(r.h) + 6} y={66 + k * 28} anchor={r.h > 22 ? 'end' : 'start'} cls="fig-small">
            {r.label}
          </T>
        </g>
      ))}
    </Svg>
  )
}
