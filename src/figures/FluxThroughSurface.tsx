// Interactive: the flux through a tilted surface is the number of field lines that cross it.
import { useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Tex } from '../components/Tex'
import { Arrow, FieldLine, L, Svg, T } from './kit'

export function FluxThroughSurface() {
  const [thetaDeg, setThetaDeg] = useState(40)
  const th = (thetaDeg * Math.PI) / 180
  const cx = 260
  const cy = 165
  const half = 120
  const xs = Array.from({ length: 17 }, (_, k) => 60 + k * 25)
  const reach = half * Math.cos(th)
  const crossing = xs.filter((x) => Math.abs(x - cx) <= reach + 1e-9).length
  const total = xs.filter((x) => Math.abs(x - cx) <= half).length
  // Φ / (B A) from the registered equation, with B = 1 and A = 1.
  const ratio = solveEquation(content.equation.get('flux-uniform')!, 'flux', { B: 1, area: 1, angle: th })
  const [px, py] = [Math.cos(th) * half, Math.sin(th) * half]
  const nLen = 70
  const nx = cx + Math.sin(th) * nLen
  const ny = cy - Math.cos(th) * nLen
  // The surface is perpendicular to the normal n = (sin θ, −cos θ), so it runs along (cos θ, sin θ) on screen.
  // label "normal": beyond the arrow head, pushed away from the surface
  const lx = nx + Math.sin(th) * 28
  const ly = ny - Math.cos(th) * 12 - 2
  return (
    <div className="fig-interactive">
      <Svg w={520} h={300} label={`Uniform vertical field lines through a flat surface tilted by ${thetaDeg} degrees; ${crossing} lines cross it`}>
        {xs.map((x) => {
          const cls = `fig-field ${Math.abs(x - cx) <= reach + 1e-9 ? 'hot' : 'faint'}`
          // A line is cut where the "normal" label sits, so that no stroke runs through the word.
          if (Math.abs(x - lx) > 28) return <FieldLine key={x} pts={[[x, 285], [x, 15]]} arrows={[0.12]} cls={cls} />
          return (
            <g key={x}>
              <FieldLine pts={[[x, 285], [x, ly + 10]]} arrows={[]} cls={cls} />
              <FieldLine pts={[[x, ly - 10], [x, 15]]} arrows={[0.12]} cls={cls} />
            </g>
          )
        })}
        <line className="fig-surface" x1={cx - px} y1={cy - py} x2={cx + px} y2={cy + py} />
        <Arrow x1={cx} y1={cy} x2={nx} y2={ny} cls="fig-normal" />
        <path className="fig-dim" d={`M${cx} ${cy - 45}A45 45 0 0 1 ${cx + 45 * Math.sin(th)} ${cy - 45 * Math.cos(th)}`} fill="none" />
        {thetaDeg > 8 && <L x={cx + 58 * Math.sin(th / 2)} y={cy - 58 * Math.cos(th / 2)} sym="angle" />}
        <T x={lx} y={ly} cls="fig-small">
          normal
        </T>
        <L x={cx + px + 18} y={cy + py} sym="area" anchor="start" />
        <L x={40} y={30} sym="Bvec" />
      </Svg>
      <div className="fig-controls">
        <label>
          <Tex>{'\\theta'}</Tex> = {thetaDeg}°
          <input type="range" min={0} max={90} value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} />
        </label>
        <span>
          <Tex>{`\\Phi = BA\\cos\\theta = ${ratio.toFixed(2)}\\,BA`}</Tex> · {crossing} of {total} lines cross the surface
        </span>
      </div>
    </div>
  )
}
