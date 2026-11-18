// Part II drawings (and the end of Part I): circuits, machines, lines and energy flow.
import { useEffect, useState } from 'react'
import { Tex } from '../components/Tex'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { Arrow, Capacitor, DcSource, FieldDot, Inductor, L, MidArrow, Resistor, Svg, T, Wire } from './kit'

const eq = (id: string) => content.equation.get(id)!

/** A Leyden jar: glass between two metal coatings, charged through the rod and chain. */
export function LeydenJarDrawing() {
  return (
    <Svg w={460} h={330} label="A glass jar coated inside and outside with metal foil; a brass rod with a ball passes through the lid and touches the inner coating through a chain">
      <path className="fig-glass" d="M170 110 V290 Q170 305 185 305 H275 Q290 305 290 290 V110" fill="none" />
      <rect className="fig-copper-fill" x={164} y={180} width={132} height={128} rx={8} opacity={0.85} />
      <rect className="fig-copper-fill" x={178} y={186} width={104} height={110} rx={5} opacity={0.55} />
      <rect className="fig-element" x={160} y={100} width={140} height={14} rx={3} />
      <line className="fig-wire-thick" x1={230} y1={58} x2={230} y2={170} />
      <circle className="fig-element" cx={230} cy={48} r={13} />
      <path className="fig-wire" d="M230 170 q-6 10 0 20 q6 10 0 20" />
      {[200, 225, 250, 275].map((y) => (
        <T key={`i${y}`} x={200} y={y} cls="fig-small">
          +
        </T>
      ))}
      {[200, 225, 250, 275].map((y) => (
        <T key={`o${y}`} x={306} y={y} cls="fig-small">
          −
        </T>
      ))}
      <T x={360} y={130} anchor="start" cls="fig-small">
        glass
      </T>
      <line className="fig-dim" x1={292} y1={140} x2={355} y2={130} />
      <T x={300} y={322} anchor="middle" cls="fig-small">
        outer coating
      </T>
      <T x={95} y={250} anchor="end" cls="fig-small">
        inner coating
      </T>
      <line className="fig-dim" x1={100} y1={250} x2={182} y2={250} />
      <T x={95} y={60} anchor="end" cls="fig-small">
        brass rod and ball
      </T>
      <Wire d="M244 48 H400 V250 H297" cls="fig-dim" />
      <L x={412} y={150} sym="voltage" anchor="start" />
    </Svg>
  )
}

/** A source feeding R1 in series with R2 // R3: one node, two loops. */
export function KirchhoffNodeLoop() {
  return (
    <Svg w={480} h={260} label="A battery feeds a resistor R1, then a node where the current splits between R2 and R3 in parallel">
      <Wire d="M60 150 V40 H110" />
      <Resistor x1={110} y1={40} x2={200} y2={40} />
      <L x={155} y={16} sym="resistance" sub="1" />
      <Wire d="M200 40 H380 V90" />
      <Wire d="M280 40 V90" />
      <Resistor x1={280} y1={90} x2={280} y2={170} />
      <Resistor x1={380} y1={90} x2={380} y2={170} />
      <L x={300} y={130} sym="resistance" sub="2" anchor="start" />
      <L x={400} y={130} sym="resistance" sub="3" anchor="start" />
      <Wire d="M280 170 V220 H60 V190" />
      <Wire d="M380 170 V220 H280" />
      <DcSource x1={60} y1={190} x2={60} y2={150} />
      <L x={40} y={170} sym="voltage" anchor="end" />
      <circle className="fig-node" cx={280} cy={40} r={5} />
      <circle className="fig-node" cx={280} cy={220} r={5} />
      <MidArrow x={240} y={40} angle={0} cls="fig-current" size={8} />
      <L x={240} y={18} sym="current" />
      <MidArrow x={280} y={75} angle={Math.PI / 2} cls="fig-current" size={8} />
      <L x={262} y={70} sym="current" sub="2" anchor="end" />
      <MidArrow x={380} y={75} angle={Math.PI / 2} cls="fig-current" size={8} />
      <L x={398} y={70} sym="current" sub="3" anchor="start" />
      <T x={300} y={24} anchor="start" cls="fig-small">
        node: KCL
      </T>
      <path className="fig-dim" d="M120 160 A40 40 0 1 1 190 160" fill="none" />
      <MidArrow x={190} y={160} angle={Math.PI * 0.62} cls="fig-arrow" size={6} />
      <T x={155} y={130} cls="fig-small">
        loop: KVL
      </T>
    </Svg>
  )
}

/** Two windings on one iron core, linked by one flux. */
export function TransformerCore() {
  const turns = (x0: number, y0: number, n: number, h: number) =>
    Array.from({ length: n }, (_, k) => {
      const y = y0 + (k * h) / (n - 1)
      return <line key={k} x1={x0 - 8} y1={y + 4} x2={x0 + 68} y2={y - 4} />
    })
  return (
    <Svg w={520} h={300} label="A rectangular iron core; the primary winding on the left leg has more turns than the secondary on the right leg; one flux circulates in the core">
      <path className="fig-iron" d="M130 40 H390 V260 H130 Z M190 100 V200 H330 V100 Z" fillRule="evenodd" />
      <g className="fig-copper winding">{turns(130, 80, 11, 140)}</g>
      <g className="fig-copper winding">{turns(330, 110, 5, 80)}</g>
      <path className="fig-field" d="M160 70 H360 V230 H160 Z" fill="none" strokeDasharray="6 4" />
      <MidArrow x={260} y={70} angle={0} cls="fig-field fig-field-head" size={7} />
      <MidArrow x={260} y={230} angle={Math.PI} cls="fig-field fig-field-head" size={7} />
      <L x={260} y={52} sym="flux" />
      <Wire d="M122 84 H50 M122 216 H50" />
      <Wire d="M398 106 H470 M398 194 H470" />
      <circle className="fig-element" cx={50} cy={84} r={4} />
      <circle className="fig-element" cx={50} cy={216} r={4} />
      <circle className="fig-element" cx={470} cy={106} r={4} />
      <circle className="fig-element" cx={470} cy={194} r={4} />
      <Arrow x1={40} y1={206} x2={40} y2={96} cls="fig-arrow" head={7} />
      <L x={30} y={150} sym="voltage" sub="1" anchor="end" />
      <Arrow x1={480} y1={184} x2={480} y2={116} cls="fig-arrow" head={7} />
      <L x={490} y={150} sym="voltage" sub="2" anchor="start" />
      <MidArrow x={90} y={84} angle={0} cls="fig-current" size={8} />
      <L x={90} y={64} sym="current" sub="1" />
      <MidArrow x={430} y={106} angle={0} cls="fig-current" size={8} />
      <L x={430} y={86} sym="current" sub="2" />
      <L x={115} y={150} sym="turns" sub="1" anchor="end" />
      <L x={405} y={150} sym="turns" sub="2" anchor="start" />
      <T x={260} y={150} cls="fig-small">
        iron core
      </T>
    </Svg>
  )
}

/** End view of a coil turning between two poles. */
export function RotatingCoil() {
  const cx = 250
  const cy = 150
  const r = 80
  const th = (35 * Math.PI) / 180 // angle between the field and the coil's normal
  const c = (a: number): [number, number] => [cx + r * Math.cos(a), cy - r * Math.sin(a)]
  const [x1, y1] = c(th - Math.PI / 2)
  const [x2, y2] = c(th + Math.PI / 2)
  const [nx, ny] = c(th)
  return (
    <Svg w={500} h={300} label="End view of a coil between a north pole on the left and a south pole on the right; the coil's normal makes an angle with the field and the coil turns anticlockwise">
      <rect className="fig-magnet-n" x={40} y={60} width={60} height={180} fill="var(--fig-north)" stroke="currentColor" />
      <rect className="fig-magnet-s" x={400} y={60} width={60} height={180} fill="var(--fig-south)" stroke="currentColor" />
      <T x={70} y={150} cls="fig-big">
        N
      </T>
      <T x={430} y={150} cls="fig-big">
        S
      </T>
      {[80, 120, 180, 220].map((y) => (
        <g key={y} className="fig-field">
          <line x1={108} y1={y} x2={392} y2={y} />
          <MidArrow x={150} y={y} angle={0} cls="fig-field fig-field-head" size={6} />
        </g>
      ))}
      <L x={360} y={100} sym="B" />
      <line className="fig-wire-thick" x1={x1} y1={y1} x2={x2} y2={y2} />
      <circle className="fig-node" cx={cx} cy={cy} r={4} />
      {/* turning anticlockwise: the lower-right side moves up, v × B points into the page */}
      <FieldDot x={x1} y={y1} out={false} r={10} cls="fig-current" />
      <FieldDot x={x2} y={y2} out r={10} cls="fig-current" />
      <Arrow x1={cx} y1={cy} x2={nx + 10 * Math.cos(th)} y2={ny - 10 * Math.sin(th)} cls="fig-normal" />
      <path className="fig-dim" d={`M${cx + 45} ${cy} A45 45 0 0 0 ${cx + 45 * Math.cos(th)} ${cy - 45 * Math.sin(th)}`} />
      <L x={cx + 70} y={cy - 14} sym="angle" />
      <path className="fig-motion" d={`M${cx - 110 * Math.cos(0.5)} ${cy + 110 * Math.sin(0.5)} A110 110 0 0 0 ${cx + 110 * Math.cos(0.5)} ${cy + 110 * Math.sin(0.5)}`} />
      <MidArrow x={cx + 110 * Math.cos(0.5)} y={cy + 110 * Math.sin(0.5)} angle={-0.5 - Math.PI / 2 + Math.PI} cls="fig-motion" size={8} />
      <L x={cx + 112} y={cy + 72} sym="angularSpeed" anchor="start" />
    </Svg>
  )
}

/** A line as a ladder of small elements. */
export function LineLadder() {
  const sec = [40, 190, 340]
  return (
    <Svg w={520} h={220} label="A transmission line drawn as a chain of identical sections, each with a series resistance and inductance and a shunt conductance and capacitance">
      {sec.map((x, k) => (
        <g key={k}>
          <Resistor x1={x} y1={50} x2={x + 60} y2={50} />
          <Inductor x1={x + 60} y1={50} x2={x + 120} y2={50} />
          <Wire d={`M${x + 120} 50 H${x + 150}`} />
          <Wire d={`M${x + 150} 50 V70 M${x + 130} 70 H${x + 170}`} />
          <Resistor x1={x + 130} y1={70} x2={x + 130} y2={160} />
          <Capacitor x1={x + 170} y1={70} x2={x + 170} y2={160} />
          <Wire d={`M${x + 130} 160 H${x + 170} M${x + 150} 160 V180`} />
          <circle className="fig-node" cx={x + 150} cy={50} r={3.5} />
        </g>
      ))}
      <Wire d="M20 180 H500" />
      <Wire d="M20 50 H40" />
      <L x={70} y={28} sym="resistancePerLength" />
      <L x={130} y={28} sym="inductancePerLength" />
      <L x={160} y={115} sym="conductancePerLength" anchor="end" />
      <L x={188} y={115} sym="capacitancePerLength" anchor="start" />
      <Arrow x1={25} y1={170} x2={25} y2={62} cls="fig-arrow" head={6} />
      <L x={14} y={116} sym="voltage" anchor="end" />
      <MidArrow x={30} y={50} angle={0} cls="fig-current" size={7} />
      <L x={30} y={30} sym="current" />
      <T x={260} y={206} cls="fig-small">
        each section is a short length dx of line: R′dx, L′dx in series, G′dx, C′dx across
      </T>
    </Svg>
  )
}

/** Energy enters a resistive wire from the side. */
export function PoyntingWire() {
  const y0 = 150
  return (
    <Svg w={520} h={320} label="A resistive wire carrying a current to the right; the electric field points along the wire, the magnetic field circles it, and the Poynting vector points into the wire from all sides">
      <rect className="fig-copper-fill" x={60} y={y0 - 16} width={400} height={32} rx={4} />
      <MidArrow x={260} y={y0} angle={0} cls="fig-current" size={9} />
      <L x={260} y={y0 + 32} sym="current" />
      {[90, 430].map((x) => (
        <g key={x}>
          <Arrow x1={x - 25} y1={y0 - 34} x2={x + 25} y2={y0 - 34} cls="fig-field" head={7} />
          <Arrow x1={x - 25} y1={y0 + 34} x2={x + 25} y2={y0 + 34} cls="fig-field" head={7} />
        </g>
      ))}
      <L x={430} y={y0 - 54} sym="Evec" />
      {[90, 260, 430].map((x) => (
        <g key={x}>
          <FieldDot x={x} y={y0 - 80} out />
          <FieldDot x={x} y={y0 + 80} out={false} />
        </g>
      ))}
      <L x={282} y={y0 - 80} sym="Bvec" anchor="start" />
      {[175, 345].map((x) => (
        <g key={x}>
          <Arrow x1={x} y1={y0 - 135} x2={x} y2={y0 - 22} cls="fig-energy" head={10} />
          <Arrow x1={x} y1={y0 + 135} x2={x} y2={y0 + 22} cls="fig-energy" head={10} />
        </g>
      ))}
      <L x={360} y={y0 - 112} sym="poyntingVec" anchor="start" />
      <T x={260} y={308} cls="fig-small">
        ⊙ out of the page above the wire, ⊗ into it below
      </T>
    </Svg>
  )
}

/** Voltage and current of an RL load, with the voltage triangle. */
export function PhasorDiagram() {
  const [R, setR] = useState(10)
  const [Lmh, setLmh] = useState(50)
  const U = 230
  const w = solveEquation(eq('angular-frequency'), 'angularSpeed', { frequency: 50 })
  const XL = solveEquation(eq('inductive-reactance'), 'inductiveReactance', { angularSpeed: w, inductance: Lmh / 1000 })
  const Z = solveEquation(eq('series-impedance'), 'impedance', { resistance: R, inductiveReactance: XL, capacitiveReactance: 0 })
  const I = solveEquation(eq('phasor-ohm'), 'currentRms', { voltageRms: U, impedance: Z })
  const phi = solveEquation(eq('phase-angle'), 'phaseAngle', { inductiveReactance: XL, capacitiveReactance: 0, resistance: R })
  const P = solveEquation(eq('active-power'), 'activePower', { voltageRms: U, currentRms: I, phaseAngle: phi })
  const ox = 60
  const oy = 70
  const k = 340 / U // pixels per volt
  const ux = ox + U * k
  // The current lags: drawn clockwise from the voltage (downwards on screen).
  const ix = Math.cos(phi)
  const iy = Math.sin(phi)
  const Ilen = Math.min(260, 40 + I * 6)
  const ur = U * Math.cos(phi) * k
  return (
    <div className="fig-interactive">
      <Svg w={480} h={300} label="Phasor diagram: the voltage along the horizontal axis, the current lagging below it by the phase angle, and the voltage split into a part in phase with the current and a part ninety degrees ahead">
        <Arrow x1={ox} y1={oy} x2={ux} y2={oy} cls="fig-arrow" head={10} />
        <L x={ux + 8} y={oy - 16} sym="voltageRms" anchor="start" />
        <Arrow x1={ox} y1={oy} x2={ox + Ilen * ix} y2={oy + Ilen * iy} cls="fig-current" head={10} />
        <L x={ox + Ilen * ix - iy * 14} y={oy + Ilen * iy + ix * 14} sym="currentRms" />
        <line className="fig-dim" x1={ox} y1={oy} x2={ox + ur * ix} y2={oy + ur * iy} strokeDasharray="5 4" />
        <line className="fig-dim" x1={ox + ur * ix} y1={oy + ur * iy} x2={ux} y2={oy} strokeDasharray="5 4" />
        <T x={ox + (ur * ix) / 2 - 8} y={oy + (ur * iy) / 2 + 14} anchor="end" cls="fig-small">
          R·I
        </T>
        <T x={(ox + ur * ix + ux) / 2 + 10} y={(oy + ur * iy + oy) / 2 + 6} anchor="start" cls="fig-small">
          X<tspan baselineShift="sub" fontSize="9">L</tspan>·I
        </T>
        <path className="fig-dim" d={`M${ox + 50} ${oy} A50 50 0 0 1 ${ox + 50 * ix} ${oy + 50 * iy}`} />
        <L x={ox + 66 * Math.cos(phi / 2)} y={oy + 66 * Math.sin(phi / 2)} sym="phaseAngle" anchor="start" />
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>R</Tex> = {R} Ω
          <input type="range" min={1} max={60} step={1} value={R} onChange={(e) => setR(Number(e.target.value))} />
        </label>
        <label>
          <Tex>L</Tex> = {Lmh} mH
          <input type="range" min={0} max={200} step={1} value={Lmh} onChange={(e) => setLmh(Number(e.target.value))} />
        </label>
        <span>
          230 V, 50 Hz · <Tex>I</Tex> = {formatPlain(I, 'A')} · <Tex>{'\\varphi'}</Tex> = {((phi * 180) / Math.PI).toFixed(1)}° · <Tex>P</Tex> = {formatPlain(P, 'W')}
        </span>
      </div>
    </div>
  )
}

const AXIS = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]
const PHASE_CLS = ['ph-a', 'ph-b', 'ph-c']

/** The three pulsating fields of three coils at 120°, and their sum, at electrical angle wt. */
export function RotatingFieldDrawing({ wt, swap = false, amps = [1, 1, 1] }: { wt: number; swap?: boolean; amps?: number[] }) {
  const cx = 220
  const cy = 170
  const R = 75
  // Phase b and c currents lag by 120° and 240°; swapping two supply wires exchanges them.
  const lag = swap ? [0, (4 * Math.PI) / 3, (2 * Math.PI) / 3] : [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]
  const comps = AXIS.map((a, k) => {
    const m = amps[k] * Math.cos(wt - lag[k])
    return { a, m, x: m * Math.cos(a), y: m * Math.sin(a) }
  })
  const sx = comps.reduce((s, c) => s + c.x, 0)
  const sy = comps.reduce((s, c) => s + c.y, 0)
  const pt = (x: number, y: number) => [cx + R * x, cy - R * y] as const
  return (
    <Svg w={440} h={340} label="Three coil axes at 120 degrees; each coil's field pulses along its axis, and the sum is a field of constant size that turns">
      <circle className="fig-field-circle" cx={cx} cy={cy} r={R * 1.5} strokeDasharray="4 4" />
      {AXIS.map((a, k) => {
        const [x, y] = pt(1.95 * Math.cos(a), 1.95 * Math.sin(a))
        const [xb, yb] = pt(-1.95 * Math.cos(a), -1.95 * Math.sin(a))
        return (
          <g key={k}>
            {/* the axis stops at the edge of the coil box, so the letter is not struck through */}
            <line className="fig-axis" x1={xb} y1={yb} x2={pt(1.7 * Math.cos(a), 1.7 * Math.sin(a))[0]} y2={pt(1.7 * Math.cos(a), 1.7 * Math.sin(a))[1]} />
            <rect className={`fig-element ${PHASE_CLS[k]}`} x={x - 13} y={y - 13} width={26} height={26} rx={4} />
            <T x={x} y={y} cls="fig-small">
              {'abc'[k]}
            </T>
          </g>
        )
      })}
      {comps.map((c, k) => {
        const [x, y] = pt(c.x, c.y)
        return Math.abs(c.m) > 0.03 ? <Arrow key={k} x1={cx} y1={cy} x2={x} y2={y} cls={`fig-phase ${PHASE_CLS[k]}`} head={7} /> : null
      })}
      {Math.hypot(sx, sy) > 0.03 && <Arrow x1={cx} y1={cy} x2={pt(sx, sy)[0]} y2={pt(sx, sy)[1]} cls="fig-arrow fig-field-sum" head={12} />}
      <L x={pt(sx, sy)[0] + 10 * Math.sign(sx || 1)} y={pt(sx, sy)[1] - 30} sym="Bvec" anchor={sx >= 0 ? 'start' : 'end'} />
    </Svg>
  )
}

export function useClock(playing: boolean, speed: number) {
  const [wt, setWt] = useState(0)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      setWt((p) => (p + ((now - last) / 1000) * speed) % (2 * Math.PI))
      last = now
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing, speed])
  return [wt, setWt] as const
}

/** Figure version: play, pause and scrub. */
export function RotatingFieldFig() {
  const [playing, setPlaying] = useState(false)
  const [wt, setWt] = useClock(playing, 1.5)
  return (
    <div className="fig-interactive">
      <RotatingFieldDrawing wt={wt} />
      <div className="fig-controls">
        <button className="btn small ghost" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <label>
          <Tex>{'\\omega t'}</Tex> = {Math.round((wt * 180) / Math.PI)}°
          <input type="range" min={0} max={6.28} step={0.01} value={wt} onChange={(e) => setWt(Number(e.target.value))} />
        </label>
      </div>
    </div>
  )
}
