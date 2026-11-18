// Part I figures: charges, fields, currents and waves.
// Directions follow the right-hand rules; the reasoning is noted where it matters.
import { useEffect, useId, useMemo, useState } from 'react'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { Tex } from '../components/Tex'
import {
  Arrow,
  chargeFieldLines,
  ChargeDot,
  Dim,
  DcSource,
  FieldDot,
  FieldLine,
  L,
  MidArrow,
  Svg,
  T,
  Wire,
} from './kit'

/** A traced field line cut wherever `hole` is true (inside a charge, under a label); the arrowhead stays on one piece. */
export function CutFieldLine({ pts, holes, arrow = 0.35, cls = 'fig-field' }: { pts: [number, number][]; holes: (x: number, y: number) => boolean; arrow?: number; cls?: string }) {
  const pieces: { from: number; pts: [number, number][] }[] = []
  pts.forEach((p, i) => {
    if (holes(p[0], p[1])) return
    const last = pieces[pieces.length - 1]
    if (last && last.from + last.pts.length === i) last.pts.push(p)
    else pieces.push({ from: i, pts: [p] })
  })
  const usable = pieces.filter((p) => p.pts.length > 8)
  const at = Math.round(arrow * (pts.length - 1))
  // the arrow goes on the piece that holds the original arrow position, else on the longest piece
  const owner = usable.find((p) => at >= p.from && at < p.from + p.pts.length)
  const home = owner ?? usable.reduce<(typeof usable)[number] | undefined>((a, b) => (!a || b.pts.length > a.pts.length ? b : a), undefined)
  return (
    <>
      {usable.map((p, i) => (
        <FieldLine key={i} pts={p.pts} cls={cls} arrows={p !== home ? [] : owner ? [(at - p.from) / (p.pts.length - 1)] : [0.5]} />
      ))}
    </>
  )
}

/** Boxes (x, y, w, h) around the symbols of ChargeFieldLines, in drawing units. */
const labelBoxes: [number, number, number, number][] = [
  [176, 104, 28, 26],
  [336, 104, 28, 26],
  [476, 26, 28, 28],
]

/** Field lines of two point charges, opposite or alike. */
export function ChargeFieldLines() {
  const [like, setLike] = useState(false)
  const clip = useId()
  const charges = useMemo(
    () => [
      { x: 190, y: 150, q: 1 },
      { x: 350, y: 150, q: like ? 1 : -1 },
    ],
    [like],
  )
  const lines = useMemo(() => chargeFieldLines(charges, [-100, -100, 640, 400], 14), [charges])
  // Lines stop at the edge of each charge and leave a gap around the labels, so nothing runs through a symbol.
  const holes = (x: number, y: number) =>
    charges.some((c) => Math.hypot(x - c.x, y - c.y) < 12) || labelBoxes.some(([bx, by, bw, bh]) => x > bx && x < bx + bw && y > by && y < by + bh)
  return (
    <div className="fig-interactive">
      <Svg w={540} h={300} label={like ? 'Field lines of two equal positive charges, pushing each other apart' : 'Field lines from a positive charge ending on an equal negative charge'}>
        <defs>
          <clipPath id={clip}>
            <rect width={540} height={300} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          {lines.map((pts, i) => (
            <CutFieldLine key={i} pts={pts} holes={holes} />
          ))}
        </g>
        {charges.map((c, i) => (
          <ChargeDot key={i} x={c.x} y={c.y} q={c.q} />
        ))}
        <L x={190} y={118} sym="charge" sub="1" />
        <L x={350} y={118} sym="charge" sub="2" />
        <L x={490} y={40} sym="Evec" />
      </Svg>
      <div className="fig-controls">
        <button className={`chip ${!like ? 'on' : ''}`} onClick={() => setLike(false)}>
          Opposite charges
        </button>
        <button className={`chip ${like ? 'on' : ''}`} onClick={() => setLike(true)}>
          Like charges
        </button>
      </div>
    </div>
  )
}

/** Coulomb's torsion balance (1785), schematic front view. */
export function TorsionBalance() {
  return (
    <Svg w={520} h={360} label="Coulomb's torsion balance: a needle hangs from a thin wire inside a glass cylinder; a charged ball on the needle is repelled by a fixed charged ball">
      <rect className="fig-glass" x={150} y={150} width={260} height={180} rx={6} />
      <line className="fig-glass-line" x1={150} y1={150} x2={410} y2={150} />
      <rect className="fig-glass" x={268} y={40} width={24} height={110} />
      <circle className="fig-element" cx={280} cy={32} r={16} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6
        return <line key={k} className="fig-wire" x1={280 + 12 * Math.cos(a)} y1={32 + 12 * Math.sin(a)} x2={280 + 16 * Math.cos(a)} y2={32 + 16 * Math.sin(a)} />
      })}
      <line className="fig-thin-wire" x1={280} y1={48} x2={280} y2={250} />
      <line className="fig-wire" x1={190} y1={250} x2={380} y2={250} />
      <ellipse className="fig-element" cx={384} cy={250} rx={4} ry={10} />
      <circle className="fig-ball" cx={190} cy={250} r={8} />
      <line className="fig-wire" x1={232} y1={150} x2={232} y2={242} />
      <circle className="fig-ball" cx={232} cy={250} r={8} />
      <path className="fig-dim" d="M150 262 Q280 290 410 262" strokeDasharray="4 3" />
      <Arrow x1={182} y1={250} x2={140} y2={250} cls="fig-force" />
      <L x={118} y={228} sym="force" />
      <Dim x1={190} y1={250} x2={232} y2={250} sym="distance" offset={26} />
      <T x={300} y={32} anchor="start" cls="fig-small">
        torsion head (angle read here)
      </T>
      <T x={300} y={100} anchor="start" cls="fig-small">
        thin silver wire
      </T>
      <T x={226} y={180} anchor="end" cls="fig-small">
        fixed ball
      </T>
      <T x={300} y={236} anchor="start" cls="fig-small">
        needle
      </T>
      <T x={280} y={312} cls="fig-small">
        scale around the cylinder
      </T>
    </Svg>
  )
}

/** A closed surface around a charge: the flux of E counts the charge inside. */
export function GaussSphere() {
  const cx = 260
  const cy = 160
  return (
    <Svg w={520} h={320} label="A positive charge at the centre of a spherical closed surface, with the field pointing radially outwards everywhere on it">
      <circle className="fig-surface-dash" cx={cx} cy={cy} r={105} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6
        return <Arrow key={k} x1={cx + 30 * Math.cos(a)} y1={cy + 30 * Math.sin(a)} x2={cx + 140 * Math.cos(a)} y2={cy + 140 * Math.sin(a)} cls="fig-field-arrow" head={7} />
      })}
      <ChargeDot x={cx} y={cy} q={1} />
      <L x={cx - 21} y={cy} sym="charge" />
      <L x={cx + 150} y={cy - 70} sym="Evec" anchor="start" />
      <Dim x1={cx} y1={cy} x2={cx - 74} y2={cy + 74} sym="distance" offset={-12} />
      <T x={cx + 112} y={cy + 100} anchor="start" cls="fig-small">
        closed surface S
      </T>
    </Svg>
  )
}

/** Parallel-plate capacitor connected to a DC source. */
export function ParallelPlate() {
  const x0 = 200
  const x1 = 440
  const yt = 90
  const yb = 190
  const xs = Array.from({ length: 7 }, (_, k) => x0 + 20 + k * 33.3)
  return (
    <Svg w={520} h={270} label="Two parallel plates connected to a DC source, the top plate positive, with a uniform field pointing down between them">
      <rect className="fig-plate" x={x0} y={yt - 6} width={x1 - x0} height={6} />
      <rect className="fig-plate" x={x0} y={yb} width={x1 - x0} height={6} />
      {xs.map((x) => (
        <Arrow key={x} x1={x} y1={yt + 6} x2={x} y2={yb - 4} cls="fig-field-arrow" head={7} />
      ))}
      {/* fringing at the edges */}
      <path className="fig-field-path" d={`M${x0 + 4} ${yt + 4} C ${x0 - 30} ${yt + 30}, ${x0 - 30} ${yb - 30}, ${x0 + 4} ${yb - 4}`} />
      <path className="fig-field-path" d={`M${x1 - 4} ${yt + 4} C ${x1 + 30} ${yt + 30}, ${x1 + 30} ${yb - 30}, ${x1 - 4} ${yb - 4}`} />
      {xs.map((x) => (
        <T key={`p${x}`} x={x} y={yt - 16} cls="fig-small sign-pos">
          +
        </T>
      ))}
      {xs.map((x) => (
        <T key={`n${x}`} x={x} y={yb + 18} cls="fig-small sign-neg">
          −
        </T>
      ))}
      <Wire d={`M${x0} ${yt - 3}H80V120`} />
      <DcSource x1={80} y1={160} x2={80} y2={120} />
      <Wire d={`M80 160V${yb + 3}H${x0}`} />
      <L x={60} y={140} sym="voltage" anchor="end" />
      <L x={(x0 + x1) / 2 + 18} y={(yt + yb) / 2} sym="electricField" anchor="start" />
      <Dim x1={x1 + 50} y1={yt} x2={x1 + 50} y2={yb} sym="gap" offset={-10} />
      <L x={(x0 + x1) / 2} y={yt - 40} sym="area" />
    </Svg>
  )
}

/** Volta's pile: repeated zinc, copper and brine-soaked cloth. */
export function VoltaicPile() {
  const cells = 6
  const x = 200
  const w = 120
  const h = 10
  const top = 50
  const layers: { y: number; cls: string }[] = []
  for (let k = 0; k < cells; k++) {
    const y = top + k * 3 * h
    layers.push({ y, cls: 'fig-zinc' }, { y: y + h, cls: 'fig-copper-disc' }, { y: y + 2 * h, cls: 'fig-cloth' })
  }
  const bottom = top + cells * 3 * h
  return (
    <Svg w={520} h={300} label="A column of alternating zinc and copper discs separated by brine-soaked cloth, with a wire from top to bottom">
      {layers.map((l, i) => (
        <rect key={i} className={l.cls} x={x} y={l.y} width={w} height={h - 1} rx={2} />
      ))}
      <Wire d={`M${x + w / 2} ${top}V24H470V${bottom + 30}H${x + w / 2}V${bottom}`} />
      <MidArrow x={470} y={140} angle={Math.PI / 2} cls="fig-current" size={8} />
      <L x={488} y={140} sym="current" anchor="start" />
      <L x={140} y={(top + bottom) / 2} sym="emf" anchor="end" />
      {[
        ['zinc', 0],
        ['copper', 1],
        ['cloth soaked in brine', 2],
      ].map(([label, k], i) => {
        const ly = top + 40 + i * 26
        const layerY = top + (k as number) * h + h / 2
        return (
          <g key={label as string}>
            <line className="fig-dim" x1={x + w + 2} y1={layerY} x2={x + w + 20} y2={ly} />
            <T x={x + w + 24} y={ly} anchor="start" cls="fig-small">
              {label}
            </T>
          </g>
        )
      })}
      <T x={x + w / 2} y={bottom + 50} cls="fig-small">
        each zinc–brine–copper layer adds about one volt
      </T>
    </Svg>
  )
}

/**
 * Ørsted's experiment, seen from above with north at the top. The current flows north in a wire
 * above the needle; below the wire, B points west (ŷ × −ẑ = −x̂), so the north pole swings west.
 */
export function OerstedNeedle() {
  const cx = 260
  const cy = 160
  const a = (-60 * Math.PI) / 180 // needle direction, from north towards west
  const nx = cx + 70 * Math.sin(a)
  const ny = cy - 70 * Math.cos(a)
  const sx = cx - 70 * Math.sin(a)
  const sy = cy + 70 * Math.cos(a)
  const px = -Math.cos(a) * 9
  const py = -Math.sin(a) * 9
  return (
    <Svg w={520} h={320} label="Seen from above: a compass needle under a wire carrying a current northwards turns across the wire, its north pole towards the west">
      <circle className="fig-compass" cx={cx} cy={cy} r={95} />
      <line className="fig-dim" x1={cx} y1={cy - 80} x2={cx} y2={cy + 80} strokeDasharray="5 4" />
      <polygon className="pole-n-fill" points={`${nx},${ny} ${cx + px},${cy + py} ${cx - px},${cy - py}`} />
      <polygon className="pole-s-fill" points={`${sx},${sy} ${cx + px},${cy + py} ${cx - px},${cy - py}`} />
      <circle className="fig-node" cx={cx} cy={cy} r={3} />
      <rect className="fig-bar" x={cx + 60} y={20} width={8} height={280} opacity={0.85} />
      <Arrow x1={cx + 90} y1={230} x2={cx + 90} y2={90} cls="fig-current" />
      <L x={cx + 110} y={160} sym="current" anchor="start" />
      <T x={cx} y={14} cls="fig-small">
        north
      </T>
      <T x={cx - 130} y={cy} anchor="end" cls="fig-small">
        west
      </T>
      <T x={cx + 80} y={310} anchor="start" cls="fig-small">
        wire above the needle
      </T>
    </Svg>
  )
}

/** Field lines around a straight current, seen end-on (current out of the page). */
export function WireField() {
  const cx = 230
  const cy = 160
  return (
    <Svg w={480} h={320} label="Concentric magnetic field circles around a wire carrying a current out of the page, circulating anticlockwise">
      {[45, 85, 125].map((r) => (
        <g key={r}>
          <circle className="fig-field-circle" cx={cx} cy={cy} r={r} />
          {/* current out of the page: B circulates anticlockwise (right-hand rule) */}
          <MidArrow x={cx} y={cy - r} angle={Math.PI} cls="fig-field fig-field-head" size={6} />
          <MidArrow x={cx} y={cy + r} angle={0} cls="fig-field fig-field-head" size={6} />
        </g>
      ))}
      <FieldDot x={cx} y={cy} out r={11} cls="fig-current" />
      <L x={cx + 24} y={cy - 18} sym="current" anchor="start" />
      <L x={cx + 74} y={cy - 74} sym="B" />
      <Dim x1={cx} y1={cy} x2={cx + 125} y2={cy} sym="distance" offset={12} />
      <T x={cx} y={306} cls="fig-small">
        current out of the page (⊙)
      </T>
    </Svg>
  )
}

/** Two parallel currents in the same direction attract. */
export function ParallelWires() {
  const x1 = 180
  const x2 = 320
  return (
    <Svg w={500} h={300} label="Two parallel wires with currents in the same direction; each sits in the other's magnetic field and they attract">
      <line className="fig-wire-thick" x1={x1} y1={20} x2={x1} y2={280} />
      <line className="fig-wire-thick" x1={x2} y1={20} x2={x2} y2={280} />
      <MidArrow x={x1} y={60} angle={-Math.PI / 2} cls="fig-current" size={9} />
      <MidArrow x={x2} y={60} angle={-Math.PI / 2} cls="fig-current" size={9} />
      <L x={x1 - 22} y={60} sym="current" sub="1" anchor="end" />
      <L x={x2 + 22} y={60} sym="current" sub="2" anchor="start" />
      {/* Field of wire 1 at wire 2: ŷ × x̂ = −ẑ (into the page); of wire 2 at wire 1: out of the page. */}
      {[120, 200].map((y) => (
        <g key={y}>
          <FieldDot x={x2 + 26} y={y} out={false} />
          <FieldDot x={x1 - 26} y={y} out />
        </g>
      ))}
      <L x={x2 + 52} y={120} sym="B" sub="1" anchor="start" />
      <Arrow x1={x1 + 4} y1={160} x2={x1 + 48} y2={160} cls="fig-force" />
      <Arrow x1={x2 - 4} y1={160} x2={x2 - 48} y2={160} cls="fig-force" />
      <L x={250} y={140} sym="forcePerLength" />
      <Dim x1={x1} y1={250} x2={x2} y2={250} sym="distance" offset={14} />
    </Svg>
  )
}

/** Ampère's law and a charging capacitor: two surfaces on the same loop. */
export function DisplacementCurrentFig() {
  return (
    <Svg w={560} h={300} label="A wire charging a capacitor; a loop around the wire bounds a flat surface crossed by the wire and a bulging surface that passes between the plates instead">
      <Wire d="M20 150H255M305 150H540" />
      <rect className="fig-plate" x={255} y={70} width={8} height={160} />
      <rect className="fig-plate" x={297} y={70} width={8} height={160} />
      {[100, 130, 170, 200].map((y) => (
        <Arrow key={y} x1={266} y1={y} x2={294} y2={y} cls="fig-field-arrow" head={6} />
      ))}
      <MidArrow x={80} y={150} angle={0} cls="fig-current" size={9} />
      <L x={80} y={128} sym="current" />
      <L x={281} y={50} sym="displacementCurrent" />
      {/* the loop C, seen in perspective, and its two surfaces */}
      <path className="fig-surface-fill s1" d="M170 90 A16 60 0 0 1 170 210 A16 60 0 0 1 170 90 Z" />
      <path className="fig-surface-fill s2" d="M170 90 C 230 70, 286 80, 286 150 C 286 220, 230 230, 170 210" />
      <ellipse className="fig-loop" cx={170} cy={150} rx={16} ry={60} />
      <T x={150} y={78} anchor="end" cls="fig-small">
        loop C
      </T>
      <T x={150} y={232} anchor="end" cls="fig-small">
        S₁: crossed by the wire
      </T>
      <T x={236} y={262} cls="fig-small">
        S₂: passes between the plates
      </T>
    </Svg>
  )
}

/** A circling charge in a uniform field into the page (positive charge, anticlockwise). */
export function Cyclotron() {
  const cx = 240
  const cy = 160
  const a = 100
  const dots: [number, number][] = []
  for (let x = 60; x <= 420; x += 45) for (let y = 30; y <= 290; y += 45) if (Math.abs(Math.hypot(x - cx, y - cy) - a) > 18) dots.push([x, y])
  // At the top of the circle the velocity points left: (−x̂) × (−ẑ) = −ŷ, towards the centre.
  return (
    <Svg w={480} h={320} label="A positive charge moving on a circle in a magnetic field pointing into the page; the force always points to the centre">
      {dots.map(([x, y]) => (
        <FieldDot key={`${x}-${y}`} x={x} y={y} out={false} r={5} />
      ))}
      <circle className="fig-path" cx={cx} cy={cy} r={a} />
      <MidArrow x={cx - a} y={cy} angle={Math.PI / 2} cls="fig-motion" size={7} />
      <MidArrow x={cx + a} y={cy} angle={-Math.PI / 2} cls="fig-motion" size={7} />
      <ChargeDot x={cx} y={cy - a} q={1} r={9} />
      <L x={cx + 16} y={cy - a - 18} sym="charge" anchor="start" />
      <Arrow x1={cx - 10} y1={cy - a} x2={cx - 70} y2={cy - a} cls="fig-motion" />
      <L x={cx - 82} y={cy - a - 14} sym="velocity" anchor="end" />
      <Arrow x1={cx} y1={cy - a + 12} x2={cx} y2={cy - a + 62} cls="fig-force" />
      <L x={cx + 14} y={cy - a + 50} sym="force" anchor="start" />
      <Dim x1={cx} y1={cy} x2={cx + a * 0.707} y2={cy + a * 0.707} sym="radius" offset={-12} />
      <L x={430} y={300} sym="B" />
    </Svg>
  )
}

const BANDS: [number, string][] = [
  [3e3, 'power and audio frequencies'],
  [3e8, 'radio'],
  [3e11, 'microwaves'],
  [4e14, 'infrared'],
  [7.9e14, 'visible light'],
  [3e16, 'ultraviolet'],
  [Infinity, 'X-rays and beyond'],
]

/** A plane electromagnetic wave: E vertical, B in depth, travelling at c. Frequency slider. */
export function EmWave() {
  const [logf, setLogf] = useState(8) // 100 MHz
  const [phase, setPhase] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      setPhase((p) => (p + ((now - last) / 1000) * 2.5) % (2 * Math.PI))
      last = now
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  const f = 10 ** logf
  const c = solveEquation(content.equation.get('speed-of-light')!, 'speedOfLight', {})
  const lam = solveEquation(content.equation.get('wave-relation')!, 'wavelength', { speedOfLight: c, frequency: f })
  const band = BANDS.find(([max]) => f < max)![1]
  const x0 = 60
  const len = 400
  const y0 = 150
  const waves = 2.5
  const pts = (fn: (x: number, s: number) => [number, number]) =>
    Array.from({ length: 201 }, (_, k) => {
      const x = (k / 200) * len
      return fn(x0 + x, Math.sin((2 * Math.PI * waves * x) / len - phase))
    })
  const ePts = pts((x, s) => [x, y0 - 70 * s])
  // B lies in the horizontal plane, drawn with an oblique projection (depth to the lower left).
  const bPts = pts((x, s) => [x - 40 * s, y0 + 28 * s])
  const lamPx = len / waves
  const path = (p: [number, number][]) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`
  return (
    <div className="fig-interactive">
      <Svg w={520} h={290} label="A plane electromagnetic wave: the electric field oscillates vertically, the magnetic field horizontally, both perpendicular to the direction of travel">
        <line className="fig-axis" x1={x0} y1={y0} x2={x0 + len + 20} y2={y0} />
        <path className="fig-wave-e" d={path(ePts)} />
        <path className="fig-wave-b" d={path(bPts)} />
        {Array.from({ length: 21 }, (_, k) => {
          const i = k * 10
          return <line key={k} className="fig-wave-e-stem" x1={ePts[i][0]} y1={y0} x2={ePts[i][0]} y2={ePts[i][1]} />
        })}
        <Arrow x1={x0 + len - 10} y1={y0} x2={x0 + len + 40} y2={y0} cls="fig-motion" />
        <L x={x0 + len + 30} y={y0 - 22} sym="speedOfLight" />
        <L x={x0 + 20} y={y0 - 90} sym="Evec" />
        <L x={x0 - 30} y={y0 + 46} sym="Bvec" />
        <Dim x1={x0 + lamPx * 0.25} y1={y0 + 85} x2={x0 + lamPx * 1.25} y2={y0 + 85} sym="wavelength" offset={12} />
      </Svg>
      <div className="fig-controls">
        <button className="btn small ghost" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <label>
          <Tex>f</Tex> = {formatPlain(f, 'Hz')}
          <input type="range" min={1.7} max={17} step={0.05} value={logf} onChange={(e) => setLogf(Number(e.target.value))} />
        </label>
        <span>
          <Tex>{'\\lambda = c/f'}</Tex> = {formatPlain(lam, 'm')} · {band}
        </span>
      </div>
    </div>
  )
}
