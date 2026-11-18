// Schematics of the Faraday cluster. Directions are physically consistent:
// induced currents follow Lenz's rule, forces follow F = i ℓ × B.
import { useMemo } from 'react'
import {
  AcSource,
  Arrow,
  barMagnetField,
  Capacitor,
  Coil,
  DcSource,
  Dim,
  FieldDot,
  FieldLine,
  Inductor,
  L,
  Magnet,
  Meter,
  MidArrow,
  Resistor,
  Svg,
  Switch,
  T,
  trace,
  Wire,
} from './kit'

const deg = Math.PI / 180

/** Drop the part of a traced line that runs inside a rectangle (a magnet drawn on top of it). */
const outsideBox = (pts: [number, number][], x0: number, y0: number, x1: number, y1: number) => pts.filter(([x, y]) => x < x0 || x > x1 || y < y0 || y > y1)

/** Lines of force of a bar magnet, traced from the field of its two poles. */
export function BarMagnetField() {
  const lines = useMemo(() => {
    const cx = 260
    const cy = 150
    const half = 46
    const field = barMagnetField(cx, cy, half)
    const out: [number, number][][] = []
    for (let k = 0; k < 18; k++) {
      const a = (-160 + (k * 320) / 17) * deg
      if (Math.abs(Math.cos(a)) > 0.999) continue
      const pts = trace(field, cx + half + 6 * Math.cos(a), cy + 6 * Math.sin(a), {
        box: [-200, -200, 720, 500],
        stop: (x, y) => Math.hypot(x - (cx - half), y - cy) < 6,
        step: 2,
        max: 1500,
      })
      out.push(outsideBox(pts, cx - 60, cy - 15, cx + 60, cy + 15))
    }
    return out
  }, [])
  return (
    <Svg w={520} h={300} label="Field lines of a bar magnet, leaving the north pole and returning to the south pole">
      <defs>
        <clipPath id="bmf-clip">
          <rect x={0} y={0} width={520} height={300} />
        </clipPath>
      </defs>
      <g clipPath="url(#bmf-clip)">
        {lines.map((pts, i) => (
          <FieldLine key={i} pts={pts} arrows={[0.3]} />
        ))}
      </g>
      <Magnet x={260} y={150} w={120} h={30} />
      <L x={90} y={50} sym="Bvec" />
    </Svg>
  )
}

/** Faraday's iron ring of 29 August 1831, with today's circuit symbols. */
export function FaradayRing() {
  const cx = 280
  const cy = 150
  const pt = (r: number, a: number): [number, number] => [cx + r * Math.cos(a * deg), cy - r * Math.sin(a * deg)]
  const strokes = (from: number, to: number) =>
    Array.from({ length: Math.round((to - from) / 5) + 1 }, (_, k) => {
      const a = from + k * 5
      const [x1, y1] = pt(62, a - 2)
      const [x2, y2] = pt(98, a + 2)
      return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />
    })
  const [ax1, ay1] = pt(95, 150)
  const [ax2, ay2] = pt(95, 210)
  const [bx1, by1] = pt(95, 30)
  const [bx2, by2] = pt(95, -30)
  return (
    <Svg w={560} h={300} label="An iron ring with two separate windings: A connected to a battery and a switch, B to a galvanometer">
      <path className="fig-iron" fillRule="evenodd" d={`M${cx - 95} ${cy}a95 95 0 1 0 190 0a95 95 0 1 0 -190 0ZM${cx - 65} ${cy}a65 65 0 1 0 130 0a65 65 0 1 0 -130 0Z`} />
      <g className="fig-copper winding">{strokes(140, 220)}</g>
      <g className="fig-copper winding">{strokes(-40, 40)}</g>
      <MidArrow x={cx} y={cy - 80} angle={0} cls="fig-field fig-field-head" size={8} />
      <MidArrow x={cx} y={cy + 80} angle={Math.PI} cls="fig-field fig-field-head" size={8} />
      <L x={cx} y={cy - 108} sym="flux" />
      <T x={cx} y={20} cls="fig-small">
        soft iron ring
      </T>
      {/* primary: winding A, battery, switch */}
      <Wire d={`M${ax1} ${ay1}H70V130`} />
      <DcSource x1={70} y1={170} x2={70} y2={130} />
      <Wire d={`M70 170V${ay2}H100`} />
      <Switch x1={100} y1={ay2} x2={150} y2={ay2} />
      <Wire d={`M150 ${ay2}H${ax2}`} />
      <T x={150} y={cy} cls="fig-big">
        A
      </T>
      {/* secondary: winding B, galvanometer */}
      <Wire d={`M${bx1} ${by1}H490V130`} />
      <Meter x1={490} y1={130} x2={490} y2={170} />
      <Wire d={`M490 170V${by2}H${bx2}`} />
      <T x={410} y={cy} cls="fig-big">
        B
      </T>
    </Svg>
  )
}

/** A magnet pushed into a coil: the induced current opposes the approach (Lenz). */
export function MagnetIntoCoil() {
  const x0 = 260
  const len = 160
  const y = 110
  const r = 45
  return (
    <Svg w={560} h={260} label="A bar magnet moving towards a coil connected to a galvanometer; the induced current makes the near face of the coil a north pole">
      <Magnet x={175} y={y} w={110} h={30} />
      <Arrow x1={135} y1={52} x2={225} y2={52} cls="fig-motion" />
      <L x={180} y={32} sym="velocity" />
      <Coil x={x0} y={y} length={len} r={r} turns={8} />
      <Arrow x1={x0 + len - 20} y1={y} x2={x0 + 25} y2={y} cls="fig-induced" />
      <T x={x0 + len / 2} y={y - r - 16} cls="fig-small">
        induced field
      </T>
      {/* Front half of the first turn: the current flows upwards, so this face of the coil is a north pole. */}
      <MidArrow x={x0 + 19} y={y} angle={-Math.PI / 2} cls="fig-current" size={8} />
      <L x={x0 - 12} y={y - 14} sym="current" anchor="end" />
      <Wire d={`M${x0 + 6} ${y + r}V215H305`} />
      <Meter x1={305} y1={215} x2={355} y2={215} />
      <Wire d={`M355 215H${x0 + len - 6}V${y + r}`} />
      <T x={x0 - 6} y={y + r + 16} anchor="end" cls="fig-small">
        this face becomes N
      </T>
    </Svg>
  )
}

/** Faraday's disc (28 October 1831): a copper disc turning in a field parallel to its axle. */
export function FaradayDisc() {
  const cx = 220
  const cy = 160
  const R = 110
  const dots: [number, number][] = []
  for (let x = cx - 100; x <= cx + 100; x += 40)
    for (let y = cy - 100; y <= cy + 100; y += 40) if (Math.hypot(x - cx, y - cy) < R - 12 && !(Math.abs(y - cy) < 25 && x > cx)) dots.push([x, y])
  const arc = (a: number, r = 132): [number, number] => [cx + r * Math.cos(a * deg), cy - r * Math.sin(a * deg)]
  const [ax, ay] = arc(125)
  const [bx, by] = arc(55)
  return (
    <Svg w={520} h={330} label="A copper disc turning clockwise in a magnetic field pointing into the page, with sliding contacts on the axle and on the rim connected to a galvanometer">
      <circle className="fig-copper-fill" cx={cx} cy={cy} r={R} />
      {dots.map(([x, y]) => (
        <FieldDot key={`${x}-${y}`} x={x} y={y} out={false} />
      ))}
      <path className="fig-motion" d={`M${ax} ${ay}A132 132 0 0 1 ${bx} ${by}`} fill="none" />
      <MidArrow x={bx} y={by} angle={Math.atan2(Math.cos(55 * deg), Math.sin(55 * deg))} cls="fig-motion" size={9} />
      <L x={cx} y={14} sym="angularSpeed" />
      <Arrow x1={cx + 45} y1={cy} x2={cx + 95} y2={cy} cls="fig-current" />
      <T x={cx + 70} y={cy - 14} cls="fig-small">
        v × B
      </T>
      <line className="fig-dim" x1={cx} y1={cy} x2={cx - R * Math.cos(40 * deg)} y2={cy + R * Math.sin(40 * deg)} strokeDasharray="4 3" />
      <L x={cx - 38} y={cy + 24} sym="radius" />
      <L x={cx - 82} y={cy - 88} sym="Bvec" />
      <Wire d={`M${cx} ${cy}V300H450V250`} />
      <Meter x1={450} y1={250} x2={450} y2={190} />
      <Wire d={`M450 190V${cy}H${cx + R + 4}`} />
      <rect className="fig-brush" x={cx + R - 2} y={cy - 6} width={10} height={12} />
      <circle className="fig-node" cx={cx} cy={cy} r={5} />
      <L x={478} y={220} sym="emf" anchor="start" />
    </Svg>
  )
}

/** The sliding bar on rails, seen from above. */
export function SlidingBar() {
  const dots: [number, number][] = [
    ...[110, 160, 210, 260, 310].flatMap((x) => [110, 150].map((y): [number, number] => [x, y])),
    ...[110, 160, 210, 260].map((x): [number, number] => [x, 190]),
    ...[470, 510].flatMap((x) => [150, 190].map((y): [number, number] => [x, y])),
  ]
  return (
    <Svg w={560} h={290} label="A conducting bar sliding to the right on two rails joined by a resistor, in a field pointing out of the page; the induced current flows clockwise and the force on the bar points left">
      {dots.map(([x, y]) => (
        <FieldDot key={`${x}-${y}`} x={x} y={y} out />
      ))}
      <L x={128} y={92} sym="B" />
      <Wire d="M60 70H530M60 230H530" cls="fig-rail" />
      <Resistor x1={60} y1={230} x2={60} y2={70} />
      <L x={44} y={150} sym="resistance" anchor="end" />
      <rect className="fig-bar" x={354} y={58} width={12} height={184} rx={2} />
      <MidArrow x={210} y={70} angle={0} cls="fig-current" size={8} />
      <MidArrow x={360} y={150} angle={Math.PI / 2} cls="fig-current" size={8} />
      <MidArrow x={210} y={230} angle={Math.PI} cls="fig-current" size={8} />
      <MidArrow x={60} y={98} angle={-Math.PI / 2} cls="fig-current" size={8} />
      <L x={210} y={50} sym="current" />
      <Arrow x1={372} y1={105} x2={440} y2={105} cls="fig-motion" />
      <L x={406} y={86} sym="velocity" />
      <Arrow x1={350} y1={200} x2={286} y2={200} cls="fig-force" />
      <L x={316} y={218} sym="force" />
      <Dim x1={360} y1={70} x2={360} y2={230} sym="length" offset={-22} />
    </Svg>
  )
}

function Loop({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <Svg w={440} h={250} label={label}>
      {children}
    </Svg>
  )
}

/** Series RL circuit switched onto a DC source. */
export function RlCircuit() {
  return (
    <Loop label="A DC source, a switch, a resistor and an inductor in series; the current flows clockwise">
      <Wire d="M60 110V50H90" />
      <Switch x1={90} y1={50} x2={150} y2={50} />
      <T x={120} y={22} cls="fig-small">
        t = 0
      </T>
      <Wire d="M150 50H190" />
      <Resistor x1={190} y1={50} x2={280} y2={50} />
      <L x={235} y={26} sym="resistance" />
      <Wire d="M280 50H380V90" />
      <Inductor x1={380} y1={90} x2={380} y2={170} />
      <L x={398} y={130} sym="inductance" anchor="start" />
      <Wire d="M380 170V210H60V150" />
      <DcSource x1={60} y1={150} x2={60} y2={110} />
      <L x={42} y={130} sym="sourceVoltage" anchor="end" />
      <MidArrow x={220} y={210} angle={Math.PI} cls="fig-current" size={8} />
      <L x={220} y={230} sym="current" />
    </Loop>
  )
}

/** Series RLC circuit driven by a source of EMF. */
export function RlcCircuit() {
  return (
    <Loop label="A source, a resistor, an inductor and a capacitor in series">
      <Wire d="M60 110V50H150" />
      <Resistor x1={150} y1={50} x2={250} y2={50} />
      <L x={200} y={26} sym="resistance" />
      <Wire d="M250 50H380V90" />
      <Inductor x1={380} y1={90} x2={380} y2={170} />
      <L x={398} y={130} sym="inductance" anchor="start" />
      <Wire d="M380 170V210H250" />
      <Capacitor x1={250} y1={210} x2={190} y2={210} />
      <T x={228} y={186} cls="fig-small">
        +
      </T>
      <T x={212} y={186} cls="fig-small">
        −
      </T>
      <L x={220} y={234} sym="capacitance" />
      <L x={262} y={234} sym="charge" anchor="start" />
      <Wire d="M190 210H60V150" />
      <AcSource x1={60} y1={150} x2={60} y2={110} />
      <L x={34} y={130} sym="emf" anchor="end" />
      <MidArrow x={105} y={50} angle={0} cls="fig-current" size={8} />
      <L x={105} y={30} sym="current" />
    </Loop>
  )
}

/** Cross-section of a magnet falling in a conducting tube, with the eddy currents above and below it. */
export function FallingMagnetEddy() {
  const ax = 180
  return (
    <Svg w={360} h={390} label="Cross-section of a magnet falling down a copper tube; rings below the magnet and rings above carry eddy currents in opposite directions">
      <line className="fig-axis" x1={ax} y1={10} x2={ax} y2={153} />
      <line className="fig-axis" x1={ax} y1={227} x2={ax} y2={350} />
      <rect className="fig-copper-fill" x={110} y={20} width={12} height={320} />
      <rect className="fig-copper-fill" x={238} y={20} width={12} height={320} />
      <Magnet x={ax} y={190} w={72} h={34} angle={Math.PI / 2} />
      {[
        [95, false],
        [125, false],
        [255, true],
        [285, true],
      ].map(([y, below]) => (
        <g key={y as number}>
          <FieldDot x={116} y={y as number} out={below as boolean} r={5} cls="fig-current" />
          <FieldDot x={244} y={y as number} out={!below} r={5} cls="fig-current" />
        </g>
      ))}
      <T x={300} y={110} cls="fig-small">
        flux falls
      </T>
      <T x={300} y={270} cls="fig-small">
        flux rises
      </T>
      <Arrow x1={300} y1={165} x2={300} y2={225} cls="fig-motion" />
      <L x={318} y={195} sym="velocity" anchor="start" />
      <Arrow x1={60} y1={225} x2={60} y2={165} cls="fig-force" />
      <L x={46} y={195} sym="force" anchor="end" />
      <L x={ax + 16} y={140} sym="magneticMoment" anchor="start" />
      <Dim x1={ax} y1={340} x2={238} y2={340} sym="radius" offset={14} />
    </Svg>
  )
}

/** A winding of N turns, each linked by the same flux. */
export function CoilFluxLinkage() {
  const x0 = 160
  const len = 200
  const y = 115
  return (
    <Svg w={520} h={250} label="A coil of N turns with the same flux passing through every turn">
      {[95, 115, 135].map((yy) => (
        <FieldLine
          key={yy}
          pts={[
            [50, yy],
            [470, yy],
          ]}
          arrows={[0.12, 0.88]}
        />
      ))}
      <Coil x={x0} y={y} length={len} r={48} turns={7} />
      <L x={490} y={115} sym="flux" />
      <L x={244} y={44} sym="turns" />
      <T x={270} y={44} anchor="start" cls="fig-small">
        turns in series
      </T>
      <Wire d={`M${x0 + 8} ${y + 48}V215H110`} />
      <Wire d={`M${x0 + len - 8} ${y + 48}V215H410`} />
      <MidArrow x={135} y={215} angle={Math.PI} cls="fig-current" size={8} />
      <L x={100} y={215} sym="current" anchor="end" />
    </Svg>
  )
}

/** A small magnet (point dipole) on the axis of a ring: the geometry of the falling-magnet model. */
export function DipoleRing() {
  const lines = useMemo(() => {
    const field = barMagnetField(140, 160, 14)
    return Array.from({ length: 14 }, (_, k) => {
      const a = (-150 + (k * 300) / 13) * deg
      return outsideBox(
        trace(field, 154 + 4 * Math.cos(a), 160 + 4 * Math.sin(a), {
          box: [0, 0, 480, 320],
          stop: (x, yy) => Math.hypot(x - 126, yy - 160) < 4,
          step: 1.5,
          max: 2000,
        }),
        117,
        152,
        163,
        168,
      )
    })
  }, [])
  return (
    <Svg w={480} h={330} label="A small magnet on the axis of a ring of radius a, at a distance z from the plane of the ring">
      <line className="fig-axis" x1={20} y1={160} x2={117} y2={160} />
      <line className="fig-axis" x1={163} y1={160} x2={460} y2={160} />
      {lines.map((pts, i) => (
        <FieldLine key={i} pts={pts} arrows={[0.25]} cls="fig-field faint" />
      ))}
      <ellipse className="fig-ring" cx={320} cy={160} rx={16} ry={80} />
      <Magnet x={140} y={160} w={46} h={16} />
      <L x={140} y={136} sym="magneticMoment" />
      <L x={320} y={62} sym="flux" />
      <Dim x1={140} y1={265} x2={320} y2={265} sym="axialPosition" offset={10} />
      <Dim x1={350} y1={160} x2={350} y2={80} sym="radius" offset={-12} />
    </Svg>
  )
}
