// Three coils, three currents 120° apart: watch the field turn, reverse it, unbalance it.
import { useMemo, useState } from 'react'
import { Tex } from '../components/Tex'
import { content } from '../lib/content'
import { formatPlain, solveEquation } from '../lib/math'
import { RotatingFieldDrawing, useClock } from '../figures/machines'
import { LAB } from './registry'
import { LabFrame, Predict } from './ui'

const PH = ['ph-a', 'ph-b', 'ph-c']

export function ThreePhaseField() {
  const [playing, setPlaying] = useState(true)
  const [swap, setSwap] = useState(false)
  const [ampC, setAmpC] = useState(1)
  const [poles, setPoles] = useState(2)
  const [wt] = useClock(playing, 1.4)
  const amps = [1, 1, ampC]
  const lag = swap ? [0, (4 * Math.PI) / 3, (2 * Math.PI) / 3] : [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]

  // Size of the resulting field over one period, relative to the peak field of one coil.
  const range = useMemo(() => {
    let lo = Infinity
    let hi = 0
    for (let k = 0; k < 360; k++) {
      const t = (k * Math.PI) / 180
      let x = 0
      let y = 0
      for (let p = 0; p < 3; p++) {
        const m = amps[p] * Math.cos(t - lag[p])
        x += m * Math.cos((p * 2 * Math.PI) / 3)
        y += m * Math.sin((p * 2 * Math.PI) / 3)
      }
      const r = Math.hypot(x, y)
      lo = Math.min(lo, r)
      hi = Math.max(hi, r)
    }
    return [lo, hi]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ampC, swap])

  const ns = solveEquation(content.equation.get('synchronous-speed')!, 'synchronousSpeed', { frequency: 50, polePairs: poles })

  // The three currents over one period, with a cursor at the present instant.
  const W = 300
  const H = 90
  const trace = (p: number) =>
    'M' +
    Array.from({ length: 121 }, (_, k) => {
      const t = (k / 120) * 2 * Math.PI
      return `${((k / 120) * W).toFixed(1)} ${(H / 2 - 32 * amps[p] * Math.cos(t - lag[p])).toFixed(1)}`
    }).join('L')

  return (
    <LabFrame meta={LAB.get('three-phase-field')!}>
      <Predict
        question="You swap two of the three supply wires. The field…"
        options={['turns the other way', 'stops turning and only pulses', 'turns twice as fast']}
        answer={0}
        explain={<>The order in which the coils reach their peak is reversed, so the field turns the other way. That is how electricians reverse a three-phase motor.</>}
      />
      <div className="lab-split">
        <RotatingFieldDrawing wt={wt} swap={swap} amps={amps} />
        <svg className="fig-svg" viewBox={`-10 0 ${W + 20} ${H + 20}`} role="img" aria-label="The three phase currents over one period">
          <line className="fig-axis" x1={0} y1={H / 2} x2={W} y2={H / 2} />
          {[0, 1, 2].map((p) => (
            <g key={p} className={`phase-traces ${PH[p]}`}>
              <path d={trace(p)} />
            </g>
          ))}
          <line className="fig-dim" x1={(wt / (2 * Math.PI)) * W} y1={4} x2={(wt / (2 * Math.PI)) * W} y2={H - 4} />
          <text className="fig-text fig-small" x={W / 2} y={H + 14} textAnchor="middle">
            currents in coils a, b, c over one period
          </text>
        </svg>
      </div>
      <div className="lab-controls-row wrap">
        <button className="btn small ghost" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <label className="check">
          <input type="checkbox" checked={swap} onChange={() => setSwap(!swap)} /> Swap phases b and c
        </label>
        <label>
          Current in coil c: {Math.round(ampC * 100)} %
          <input type="range" min={0} max={1.5} step={0.05} value={ampC} onChange={(e) => setAmpC(Number(e.target.value))} />
        </label>
        <label>
          Pole pairs{' '}
          <select value={poles} onChange={(e) => setPoles(Number(e.target.value))}>
            {[1, 2, 3, 4, 6].map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="readout">
        <div>
          Size of the field over a period: from {range[0].toFixed(2)} to {range[1].toFixed(2)} times the peak field of one coil
          {Math.abs(range[1] - range[0]) < 0.01 ? ' (constant: a pure rotating field)' : ' (it wobbles: part of it pulses instead of turning)'}
        </div>
        <div>
          At 50 Hz with {poles} pole pair{poles > 1 ? 's' : ''}: <Tex>{'n_\\mathrm{s}'}</Tex> = {formatPlain(ns, '')} r/s = {Math.round(ns * 60)} rpm
        </div>
      </div>
      <p className="lab-note">
        The drawing is slowed down: a real 50 Hz field turns fifty times a second with one pole pair. Set coil c to 0 % to see what a single-phase supply gives: a field that mostly pulses, which is why single-phase motors need a starting trick.
      </p>
    </LabFrame>
  )
}
