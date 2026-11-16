// Python in the browser (Pyodide): editable code, printed output and plots.
import { useRef, useState, type ReactNode } from 'react'
import { Plot, type Series } from '../components/Plot'
import { LAB } from './registry'
import { LabFrame } from './ui'

const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'

const PRELUDE = `
_series = []
def plot(x, y, label=""):
    _series.append({"x": [float(v) for v in x], "y": [float(v) for v in y], "label": str(label)})
`

const CODE = `import numpy as np

# Registered equations: rl-ode, rl-time-constant, rl-step-response
L, R, Us = 0.5, 10.0, 12.0        # H, ohm, V
tau = L / R                       # time constant (rl-time-constant)

dt = tau / 5                      # try tau/50, tau, 1.5*tau, 2.5*tau
t = np.arange(0, 6 * tau, dt)

# Explicit Euler on  L di/dt + R i = Us  (rl-ode solved for di/dt)
i = np.zeros_like(t)
for k in range(len(t) - 1):
    di_dt = (Us - R * i[k]) / L
    i[k + 1] = i[k] + dt * di_dt

exact = Us / R * (1 - np.exp(-t / tau))   # rl-step-response

print(f"tau = {tau * 1e3:.1f} ms, final current = {Us / R:.2f} A")
print(f"largest error of Euler: {np.max(np.abs(i - exact)):.4f} A")

plot(t * 1e3, exact, "exact solution")
plot(t * 1e3, i, f"Euler, dt = {dt * 1e3:.0f} ms")
`

type Py = {
  runPythonAsync: (code: string) => Promise<unknown>
  loadPackage: (p: string[]) => Promise<void>
  setStdout: (o: { batched: (s: string) => void }) => void
  setStderr: (o: { batched: (s: string) => void }) => void
  globals: { get: (n: string) => { toJs: (o: object) => unknown } }
}
declare global {
  interface Window {
    loadPyodide?: (o: { indexURL: string }) => Promise<Py>
  }
}

let pyPromise: Promise<Py> | null = null
function loadPy(): Promise<Py> {
  if (pyPromise) return pyPromise
  pyPromise = new Promise<Py>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = `${PYODIDE}pyodide.js`
    s.onload = async () => {
      try {
        const py = await window.loadPyodide!({ indexURL: PYODIDE })
        await py.loadPackage(['numpy'])
        resolve(py)
      } catch (e) {
        reject(e)
      }
    }
    s.onerror = () => reject(new Error('Could not load Python (Pyodide). Check your connection.'))
    document.head.appendChild(s)
  })
  pyPromise.catch(() => (pyPromise = null))
  return pyPromise
}

export function Notebook({ id, code: initial, xLabel, yLabel, note }: { id: string; code: string; xLabel: string; yLabel: string; note: ReactNode }) {
  const [code, setCode] = useState(initial)
  const [status, setStatus] = useState<'idle' | 'loading' | 'running' | 'ready'>('idle')
  const [out, setOut] = useState('')
  const [series, setSeries] = useState<Series[]>([])
  const lines = useRef<string[]>([])

  async function run() {
    try {
      setStatus(pyPromise ? 'running' : 'loading')
      const py = await loadPy()
      setStatus('running')
      lines.current = []
      py.setStdout({ batched: (s) => lines.current.push(s) })
      py.setStderr({ batched: (s) => lines.current.push(s) })
      await py.runPythonAsync(PRELUDE)
      await py.runPythonAsync(code)
      const raw = py.globals.get('_series').toJs({ dict_converter: Object.fromEntries }) as Series[]
      setSeries(raw)
      setOut(lines.current.join('\n'))
    } catch (e) {
      setOut([...lines.current, String(e instanceof Error ? e.message : e)].join('\n'))
    } finally {
      setStatus('ready')
    }
  }

  return (
    <LabFrame meta={LAB.get(id)!}>
      <div className="notebook">
        <div className="cell">
          <div className="cell-bar">
            <span>In [ ]</span>
            <button className="btn small" onClick={run} disabled={status === 'loading' || status === 'running'}>
              {status === 'loading' ? 'Loading Python (≈10 MB, first time only)…' : status === 'running' ? 'Running…' : '▶ Run'}
            </button>
            <button className="btn small ghost" onClick={() => setCode(initial)}>
              Reset code
            </button>
          </div>
          <textarea spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} rows={code.split('\n').length + 1} />
        </div>
        {out && <pre className="cell-out">{out}</pre>}
        {series.length > 0 && <Plot series={series} xLabel={xLabel} yLabel={yLabel} />}
        <p className="lab-note">{note}</p>
      </div>
    </LabFrame>
  )
}

export function RlNotebook() {
  return (
    <Notebook
      id="rl-notebook"
      code={CODE}
      xLabel="time (ms)"
      yLabel="current (A)"
      note={<>Python runs in your browser (Pyodide), nothing is sent to a server. Euler's method is stable only for dt &lt; 2τ: try 2.5τ and watch it explode.</>}
    />
  )
}
