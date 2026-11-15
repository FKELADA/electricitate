import type { ReactNode } from 'react'
import { useState } from 'react'
import { Tex } from '../components/Tex'
import { EquationCard } from '../components/EquationCard'
import type { LabMeta } from './registry'

export function Slider({
  label,
  value,
  min,
  max,
  step,
  log = false,
  format,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  log?: boolean
  format: (v: number) => string
  onChange: (v: number) => void
}) {
  const toPos = (v: number) => (log ? Math.log10(v) : v)
  const fromPos = (p: number) => (log ? 10 ** p : p)
  return (
    <label className="slider">
      <span className="slider-label">
        <Tex>{label}</Tex>
        <output>{format(value)}</output>
      </span>
      <input
        type="range"
        min={toPos(min)}
        max={toPos(max)}
        step={log ? (toPos(max) - toPos(min)) / 200 : (step ?? (max - min) / 200)}
        value={toPos(value)}
        onChange={(e) => onChange(Number(fromPos(Number(e.target.value)).toPrecision(3)))}
      />
    </label>
  )
}

/** Predict before you explore: the most effective step for learning. */
export function Predict({ question, options, answer, explain }: { question: string; options: string[]; answer: number; explain: ReactNode }) {
  const [pick, setPick] = useState<number | null>(null)
  return (
    <div className="predict">
      <strong>Predict first.</strong> {question}
      <div className="predict-options">
        {options.map((o, i) => (
          <button key={o} className={`chip ${pick === i ? (i === answer ? 'right' : 'wrong') : ''}`} disabled={pick !== null} onClick={() => setPick(i)}>
            {o}
          </button>
        ))}
      </div>
      {pick !== null && <div className="predict-explain">{pick === answer ? '✓ ' : '✗ '}{explain}</div>}
    </div>
  )
}

export function LabFrame({ meta, children }: { meta: LabMeta; children: ReactNode }) {
  const [showEq, setShowEq] = useState(false)
  return (
    <section className={`lab tier-${meta.tier}`}>
      <header>
        <span className="lab-kicker">⚡ Lab · {meta.tier === 'instant' ? 'instant' : 'Python notebook'}</span>
        <h3>
          <a href={`#/lab/${meta.id}`}>{meta.title}</a>
        </h3>
        <p>{meta.summary}</p>
      </header>
      {children}
      <footer>
        <button className="btn small ghost" onClick={() => setShowEq(!showEq)}>
          {showEq ? 'Hide' : 'Show'} the equations this lab computes with ({meta.uses.length})
        </button>
        {showEq && (
          <div className="lab-eqs">
            {meta.uses.map((e) => (
              <EquationCard key={e} id={e} compact />
            ))}
          </div>
        )}
      </footer>
    </section>
  )
}
