// The WSCC 9-bus system solved four ways: Gauss–Seidel, Newton–Raphson, fast decoupled and DC.
import { useMemo, useState } from 'react'
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { Plot } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame, Predict, Slider } from './ui'
import { WSCC9, angleOf, branchFlow, dcPowerFlow, fastDecoupled, gaussSeidel, injections, admittanceMatrix, magnitudeOf, newtonRaphson, type PfResult } from './powerFlow'

const eq = (id: string) => content.equation.get(id)!
const deg = (r: number) => (r * 180) / Math.PI
/** Fixed decimals without a stray minus sign on zero. */
const fx = (v: number, d: number) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d)

export function PowerFlow9Bus() {
  const [accel, setAccel] = useState(1.6)
  const [loadScale, setLoadScale] = useState(1)
  const [show, setShow] = useState<'nr' | 'fd' | 'gs' | 'dc'>('nr')
  const net = useMemo(
    () => ({ ...WSCC9, buses: WSCC9.buses.map((b) => ({ ...b, pd: b.pd * loadScale, qd: b.qd * loadScale, pg: b.type === 'PV' ? b.pg * loadScale : b.pg })) }),
    [loadScale],
  )
  const runs = useMemo(() => {
    const nr = newtonRaphson(net)
    const fd = fastDecoupled(net)
    const gs = gaussSeidel(net, accel)
    const dc = dcPowerFlow(net)
    return { nr, fd, gs, dc }
  }, [net, accel])
  const r: PfResult = runs[show]
  const S = injections(admittanceMatrix(net), r.V)

  // Branch flows: AC from the selected solution, DC from the registered branch equation on the DC angles (in SI, then MW).
  const zb = solveEquation(eq('base-impedance'), 'baseImpedance', { baseVoltage: net.baseKV * 1e3, basePower: net.baseMVA * 1e6 })
  const uNom = (net.baseKV * 1e3) / Math.sqrt(3)
  const flows = net.branches.map((br) => {
    const dcMw =
      solveEquation(eq('dc-power-flow'), 'activePower', {
        voltageRms: uNom,
        reactance: br.x * zb,
        loadAngle: angleOf(runs.dc.V[br.from - 1]) - angleOf(runs.dc.V[br.to - 1]),
      }) / 1e6
    return { br, ac: branchFlow(br, runs.nr.V) * net.baseMVA, dc: dcMw }
  })

  const series = (['nr', 'fd', 'gs'] as const).map((k) => ({
    x: runs[k].history.map((_, i) => i),
    y: runs[k].history.map((h) => Math.log10(Math.max(h, 1e-12))),
    label: `${runs[k].method}: ${runs[k].converged ? `${runs[k].iterations} iterations` : 'no convergence'}`,
  }))

  return (
    <LabFrame meta={LAB.get('power-flow-9bus')!}>
      <Predict
        question="From a flat start (all voltages 1 per unit, all angles 0), how many iterations does Newton–Raphson need to bring every mismatch below 10⁻⁶ per unit on this network?"
        options={['3 to 5', '20 to 50', 'more than 100']}
        answer={0}
        explain={<>Quadratic convergence: the number of correct digits roughly doubles at each step once the estimate is close. Gauss–Seidel, which only uses each bus's neighbours, needs tens to hundreds.</>}
      />
      <div className="lab-controls">
        <Slider label="\text{load}" value={loadScale} min={0.5} max={2.2} step={0.05} format={(v) => `${Math.round(v * 100)} % of the base case`} onChange={setLoadScale} />
        <Slider label="\alpha_\mathrm{GS}" value={accel} min={1} max={1.9} step={0.05} format={(v) => `Gauss–Seidel acceleration ${v.toFixed(2)}`} onChange={setAccel} />
        <div className="seg">
          {(['nr', 'fd', 'gs', 'dc'] as const).map((k) => (
            <button key={k} className={`chip ${show === k ? 'on' : ''}`} onClick={() => setShow(k)}>
              {runs[k].method}
            </button>
          ))}
        </div>
      </div>
      <Plot series={series} xLabel="iteration" yLabel="log₁₀ largest mismatch (pu)" height={230} />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>bus</th>
              <th>type</th>
              <th>|U| (pu)</th>
              <th>angle (°)</th>
              <th>P injected (MW)</th>
              {show !== 'dc' && <th>Q injected (Mvar)</th>}
            </tr>
          </thead>
          <tbody>
            {net.buses.map((b, i) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.type}</td>
                <td>{fx(magnitudeOf(r.V[i]), 4)}</td>
                <td>{fx(deg(angleOf(r.V[i])), 2)}</td>
                <td>{show === 'dc' ? fx((b.pg - b.pd) + (i === 0 ? flows.filter((f) => f.br.from === 1).reduce((s, f) => s + f.dc, 0) : 0), 1) : fx(S[i][0] * net.baseMVA, 1)}</td>
                {show !== 'dc' && <td>{fx(S[i][1] * net.baseMVA, 1)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        <table className="data">
          <thead>
            <tr>
              <th>branch</th>
              <th>AC flow (MW)</th>
              <th>DC flow (MW)</th>
              <th>error</th>
            </tr>
          </thead>
          <tbody>
            {flows.map(({ br, ac, dc }) => (
              <tr key={`${br.from}-${br.to}`}>
                <td>
                  {br.from}–{br.to} {br.kind === 'transformer' ? '(transformer)' : ''}
                </td>
                <td>{fx(ac, 1)}</td>
                <td>{fx(dc, 1)}</td>
                <td>{Math.abs(ac) > 1 ? `${fx(((dc - ac) / Math.abs(ac)) * 100, 1)} %` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lab-note">
        Data of Anderson and Fouad (1977): 100 MVA base, 230 kV network, generators 2 and 3 at 163 and 85 MW, bus 1 the slack. The load slider scales the
        three loads and the two scheduled generators together; push it up and watch Gauss–Seidel slow down and, near the limit of the network, every method
        struggle. AC flows are those of the Newton–Raphson solution (the AC methods agree to 10⁻⁶); DC flows come from {'P = 3U²δ/X'} on each branch.
        Reactive limits of the generators are not enforced.
      </p>
    </LabFrame>
  )
}
