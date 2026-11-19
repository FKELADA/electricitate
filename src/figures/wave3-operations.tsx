// Wave 3, operations: the N-1 example, the security loop, the state-estimation chain, the value of
// redundancy and the table of operator studies. Layout components (OneLine, BlockDiagram, Chart) do the placing;
// numbers come from the registry (solveEquation) wherever a registered equation gives them.
import { content } from '../lib/content'
import { solveEquation } from '../lib/math'
import { BlockDiagram } from './blocks'
import { Chart } from './chart'
import { Svg, T } from './kit'
import { OneLine, type Bus, type Element } from './oneline'

const eq = (id: string) => content.equation.get(id)!
const mw = (v: number) => `${v.toFixed(1)} MW`

/** Three-bus triangle before and after the loss of line 2–3, with the DC flows and the post-contingency flows. */
export function N1LineTrip() {
  // DC power flow, equal reactances x: with injections 120, -40, -80 MW the angles (in MW times x, relative to bus 1) are
  // 0, -53.3 and -66.7; each flow is an angle difference over x. Plain arithmetic, the DC flow's own solution.
  const [p1, p2, p3] = [120, -40, -80]
  const th2 = -(2 * (-p2) + (-p3)) / 3 // angle at bus 2: -(2 P2' + P3') / 3 with the withdrawals P2' = 40, P3' = 80
  const th3 = -((-p2) + 2 * (-p3)) / 3
  void p1
  const f12 = -th2
  const f13 = -th3
  const f23 = th2 - th3
  // PTDFs of a transfer from bus 2 to bus 3 on the intact triangle (equal reactances): the direct line takes 2/3,
  // the way round through bus 1 takes 1/3 (with signs: flow 1→2 is -1/3, flow 1→3 is +1/3)
  const lodf = (ptdf: number) => solveEquation(eq('lodf-from-ptdf'), 'lodf', { ptdf, ptdfSelf: 2 / 3 })
  const post = (pre: number, ptdf: number) => solveEquation(eq('post-contingency-flow'), 'lineFlowPost', { lineFlowPre: pre, lodf: lodf(ptdf), outagedFlowPre: f23 })
  const g12 = post(f12, -1 / 3)
  const g13 = post(f13, 1 / 3)
  const limit = 75

  const buses: Bus[] = [
    { id: '1', at: [170, 104], len: 72, name: '1' },
    { id: '2', at: [78, 244], len: 72, name: '2' },
    { id: '3', at: [262, 244], len: 72, name: '3' },
  ]
  const devices: Element[] = [
    { kind: 'gen', bus: '1', side: 'n', label: '120 MW' },
    { kind: 'load', bus: '2', side: 's', label: '40 MW' },
    { kind: 'load', bus: '3', side: 's', label: '80 MW' },
  ]
  // an open breaker: a hollow square on the dashed line, near each end of the open line (decorative)
  const open = [(78 + 36 + 14), 262 - 36 - 14]
  return (
    <div className="fig-row">
      <OneLine
        w={340}
        h={350}
        label="Before: three buses in a triangle, a 120 MW generator at the top bus and loads of 40 and 80 MW at the others; the three lines carry 53.3, 66.7 and 13.3 MW"
        buses={buses}
        elements={[
          { kind: 'line', from: '1', to: '2', label: mw(f12) },
          { kind: 'line', from: '1', to: '3', label: mw(f13) },
          { kind: 'line', from: '2', to: '3', label: mw(f23) },
          ...devices,
        ]}
        note="all lines below the 75 MW limit"
      >
        <T x={170} y={16} cls="fig-small">
          Before
        </T>
      </OneLine>
      <OneLine
        w={340}
        h={350}
        label="After the loss of the line between buses 2 and 3: that line is open, line 1–2 carries 40.0 MW and line 1–3 carries 80.0 MW, above its 75 MW limit"
        buses={buses}
        elements={[
          { kind: 'line', from: '1', to: '2', label: mw(g12) },
          { kind: 'line', from: '1', to: '3', label: mw(g13), tone: 'current' },
          { kind: 'line', from: '2', to: '3', dashed: true, tone: 'muted' },
          ...devices,
        ]}
        note={`line 1–3: limit ${limit} MW, ${Math.round((g13 / limit) * 100)} %`}
      >
        <T x={170} y={16} cls="fig-small">
          After the loss of line 2–3
        </T>
        {open.map((x) => (
          <rect key={x} data-qa="ignore" className="fig-element" x={x - 5} y={244 - 5} width={10} height={10} fill="var(--bg, #fff)" />
        ))}
      </OneLine>
    </div>
  )
}

/** The security-analysis loop of a control centre. */
export function SecurityLoop() {
  return (
    <BlockDiagram
      w={760}
      h={360}
      cell={[190, 110]}
      origin={[100, 60]}
      label="Flow chart: the state estimate feeds a contingency list, a fast DC screening passes the worst cases to a full AC load flow, and a check asks whether any limit is violated; if not the loop repeats at the next cycle, if so remedial actions are chosen and the study is re-run with the action applied"
      nodes={[
        { id: 'state', at: [0, 0], text: 'State estimate', sub: 'now' },
        { id: 'list', at: [1, 0], text: 'Contingency list' },
        { id: 'screen', at: [2, 0], text: 'DC screening', sub: 'distribution factors' },
        { id: 'ac', at: [3, 0], text: 'AC load flow', sub: 'on the worst cases' },
        { id: 'check', at: [3, 1], text: 'Limit violated?' },
        { id: 'ok', at: [2, 1], text: 'Secure', span: 1, sub: 'repeat at the next cycle' },
        { id: 'rem', at: [3, 2], text: 'Remedial actions', sub: 'redispatch, topology', tone: 'current' },
      ]}
      edges={[
        { from: 'state', to: 'list' },
        { from: 'list', to: 'screen' },
        { from: 'screen', to: 'ac' },
        { from: 'ac', to: 'check' },
        { from: 'check', to: 'ok', fromSide: 'w', toSide: 'e', text: 'no' },
        { from: 'check', to: 'rem', fromSide: 's', toSide: 'n', text: 'yes' },
        { from: 'rem', to: 'state', fromSide: 'w', toSide: 's', lane: 2, text: 're-run with the action applied', at: 0.55 },
      ]}
    />
  )
}

/** From measurements to a state estimate: topology, observability, WLS, bad-data detection. */
export function StateEstimationChain() {
  return (
    <BlockDiagram
      w={790}
      h={350}
      cell={[160, 100]}
      origin={[75, 80]}
      label="A chain of blocks: measurements from SCADA and PMUs, a topology processor, an observability check, the weighted least-squares estimator, bad-data detection, then the state and the applications; a network model feeds the topology processor and the estimator, and bad-data detection sends a re-estimation back to the estimator"
      nodes={[
        { id: 'meas', at: [0, 0], text: 'Measurements', sub: 'SCADA, PMUs' },
        { id: 'topo', at: [1, 0], text: 'Topology', sub: 'breaker status' },
        { id: 'obs', at: [2, 0], text: 'Observability', sub: 'check' },
        { id: 'est', at: [3, 0], text: 'WLS estimator', sub: 'iterations' },
        { id: 'bad', at: [4, 0], text: 'Bad-data test', sub: 'remove, repeat' },
        { id: 'state', at: [4, 1], text: 'State estimate', sub: 'V and angle, all buses' },
        { id: 'app', at: [4, 2], text: 'Applications', sub: 'contingency, OPF' },
        { id: 'model', at: [2, 1], text: 'Network model', sub: 'and parameters' },
      ]}
      edges={[
        { from: 'meas', to: 'topo' },
        { from: 'topo', to: 'obs' },
        { from: 'obs', to: 'est' },
        { from: 'est', to: 'bad' },
        { from: 'bad', to: 'state' },
        { from: 'state', to: 'app' },
        { from: 'model', to: 'topo', fromSide: 'w', toSide: 's' },
        { from: 'model', to: 'est', fromSide: 'e', toSide: 's' },
        { from: 'bad', to: 'est', fromSide: 'n', toSide: 'n', lane: -0.5, text: 're-estimate without it' },
      ]}
    />
  )
}

/** Uncertainty of the weighted mean of m equal measurements: sigma / sqrt(m). */
export function EstimateVsRedundancy() {
  const s = 500 // standard deviation of one measurement, V
  // m measurements of equal weight W = 1/s^2: the registry's weight, summed m times, in the uncertainty of the weighted mean.
  // The equation has three weight slots; m equal weights are m times one weight, so the sum is passed as three shares of m W / 3.
  const w1 = solveEquation(eq('weight-from-sigma'), 'measurementWeight', { measurementUncertainty: s })
  const sigmaE = (m: number) => solveEquation(eq('wls-estimate-uncertainty'), 'estimateUncertainty', { measurementWeight_1: (m * w1) / 3, measurementWeight_2: (m * w1) / 3, measurementWeight_3: (m * w1) / 3 })
  return (
    <Chart
      label="Standard deviation of the weighted mean of equal measurements against their number: 500 volts for one, 250 for four, 125 for sixteen, falling as one over the square root of the number"
      x={{ min: 1, max: 20, ticks: [1, 5, 10, 15, 20], unit: 'number of equal measurements' }}
      y={{ min: 0, max: 520, ticks: [0, 100, 200, 300, 400, 500], sym: 'estimateUncertainty', unit: 'V' }}
      series={[{ fn: sigmaE, tone: 'field', legend: 'equal measurements of 500 V' }]}
      marks={[
        { x: 1, y: sigmaE(1), tone: 'field', label: 'one measurement', side: 'right' },
        { x: 4, y: sigmaE(4), tone: 'field', label: 'four: half the error', side: 'right' },
        { x: 16, y: sigmaE(16), tone: 'field', label: 'sixteen: a quarter', side: 'above' },
      ]}
    />
  )
}

const WRAP = 21 // characters per line in a table cell
function wrap(text: string, n = WRAP): string[] {
  const out: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > n) {
      out.push(line)
      line = word
    } else line = line ? line + ' ' + word : word
  }
  if (line) out.push(line)
  return out
}

/** Matrix of studies against time horizons, for the transmission and the distribution operator. */
export function OperatorHorizons() {
  const heads = ['Years ahead', 'Months to years', 'Day ahead to weeks', 'Real time', 'After the event']
  const subs = ['planning', 'each connection', 'operational planning', 'seconds to hours', 'analysis']
  const rows: { name: string; cells: string[] }[] = [
    {
      name: 'TSO',
      cells: [
        'Scenarios, network development, cost-benefit',
        'Short circuit, stability, harmonics, connection code',
        'Outage planning, congestion forecast, capacity calculation, voltage plan',
        'State estimation, N-1, frequency and voltage control, protection',
        'Event analysis, model validation, restoration plans',
      ],
    },
    {
      name: 'DSO',
      cells: [
        'Load and generation scenarios, reinforcement',
        'Hosting capacity, short circuit, protection settings',
        'Switching plan, forecast of local congestion',
        'Voltage regulation, flexibility, fault location and restoration',
        'Outage statistics, reliability indices',
      ],
    },
  ]
  const x0 = 58
  const cw = 148
  const gap = 6
  const hh = 50
  const rh = 96
  const w = x0 + 5 * (cw + gap)
  const h = 14 + hh + 2 * (rh + gap) + 8
  const cx = (i: number) => x0 + i * (cw + gap)
  return (
    <Svg w={w} h={h} label="Table of five columns, from planning years ahead to the analysis after an event, and two rows, for the transmission and the distribution operator, each cell naming the studies done at that horizon">
      {heads.map((t, i) => (
        <g key={t}>
          <rect className="fig-element fig-block" x={cx(i)} y={10} width={cw} height={hh} rx={8} style={{ stroke: 'var(--fig-field)' }} />
          <T x={cx(i) + cw / 2} y={10 + hh / 2 - 8}>
            {t}
          </T>
          <T x={cx(i) + cw / 2} y={10 + hh / 2 + 10} cls="fig-small">
            {subs[i]}
          </T>
        </g>
      ))}
      {rows.map((r, j) => {
        const y = 10 + hh + gap + j * (rh + gap)
        return (
          <g key={r.name}>
            <T x={x0 / 2 - 4} y={y + rh / 2}>
              {r.name}
            </T>
            {r.cells.map((c, i) => {
              const lines = wrap(c)
              return (
                <g key={i}>
                  <rect className="fig-element" x={cx(i)} y={y} width={cw} height={rh} rx={8} />
                  {lines.map((l, k) => (
                    <T key={k} x={cx(i) + cw / 2} y={y + rh / 2 + (k - (lines.length - 1) / 2) * 16} cls="fig-small">
                      {l}
                    </T>
                  ))}
                </g>
              )
            })}
          </g>
        )
      })}
    </Svg>
  )
}
