// An interactive worked problem: live givens, answer checking, hints, step-by-step solution.
import { useMemo, useState } from 'react'
import { content, problemEquations } from '../lib/content'
import { canPrefix, displayUnit, formatTex, fromShown, INPUT_PREFIXES, quantityLatex, showTex, toShown, unitLabel } from '../lib/math'
import { checkAnswer, defaultGivens, randomGivens, runProblem, statementParts } from '../lib/problem'
import type { GivenQuantity, ProblemDef } from '../lib/types'
import { LAB } from '../labs/registry'
import { Figure } from './Figure'
import { Md, Tex } from './Tex'

const KIND_LABEL: Record<ProblemDef['kind'], string> = {
  direct: 'Direct application',
  inverse: 'Inverse problem',
  'multi-law': 'Several laws',
  estimation: 'Estimation',
  'real-case': 'Real case',
  historical: 'Historical',
}

function GivenChip({ g, value, onChange }: { g: GivenQuantity; value: number; onChange: (v: number) => void }) {
  const [editing, setEditing] = useState(false)
  const shown = toShown(value, g.show)
  const unitTexStr = g.show ? showTex(g.show) : undefined
  const label = g.show ? `${Number(shown.toPrecision(4))}\\,${unitTexStr}` : formatTex(value, displayUnit(g.symbol))
  if (editing)
    return (
      <span className="given editing">
        <Tex>{`${quantityLatex(g)} =`}</Tex>
        <input
          autoFocus
          defaultValue={String(Number(shown.toPrecision(4)))}
          onBlur={() => setEditing(false)}
          onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          onChange={(e) => {
            const v = Number(e.target.value.replace(',', '.'))
            if (Number.isFinite(v)) onChange(fromShown(v, g.show))
          }}
        />
        {g.show ? <Tex>{unitTexStr!}</Tex> : <span>{unitLabel(displayUnit(g.symbol))}</span>}
      </span>
    )
  return (
    <button className="given" title="Click to change this value" onClick={() => setEditing(true)}>
      <Tex>{`${quantityLatex(g)} = ${label}`}</Tex>
    </button>
  )
}

function AnswerBox({ p, qi, run }: { p: ProblemDef; qi: number; run: ReturnType<typeof runProblem> }) {
  const q = p.questions[qi]
  const quantity = run.quantities[q.answer]
  const unit = displayUnit(quantity.symbol)
  const [text, setText] = useState('')
  const [factor, setFactor] = useState(1)
  const [result, setResult] = useState<{ ok: boolean; message?: string } | null>(null)
  const [hints, setHints] = useState(0)
  return (
    <div className="question">
      <div className="q-ask">
        <strong>{q.label}</strong> <Md inline text={`Find ${q.ask}.`} />
      </div>
      <div className="q-answer">
        <Tex>{`${quantityLatex(quantity)} ${q.magnitude ? '\\;(\\text{size})' : ''} =`}</Tex>
        <input
          value={text}
          inputMode="decimal"
          placeholder="your answer"
          onChange={(e) => {
            setText(e.target.value)
            setResult(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && check()}
        />
        {canPrefix(unit) ? (
          <select value={factor} onChange={(e) => setFactor(Number(e.target.value))}>
            {INPUT_PREFIXES.map((x) => (
              <option key={x.factor} value={x.factor}>
                {x.label}
                {unitLabel(unit)}
              </option>
            ))}
          </select>
        ) : (
          <span className="q-unit">{unitLabel(unit)}</span>
        )}
        <button className="btn small" onClick={check}>
          Check
        </button>
        {q.hints?.length ? (
          <button className="btn small ghost" disabled={hints >= q.hints.length} onClick={() => setHints(hints + 1)}>
            Hint {hints < q.hints.length ? `${hints + 1}/${q.hints.length}` : ''}
          </button>
        ) : null}
      </div>
      {result && (
        <div className={`feedback ${result.ok ? 'ok' : 'ko'}`}>
          {result.ok ? '✓ Correct.' : `✗ ${result.message ?? 'Not quite. Try a hint, or open the solution.'}`}
        </div>
      )}
      {q.hints?.slice(0, hints).map((h, i) => (
        <div key={i} className="hint">
          <Md inline text={h} />
        </div>
      ))}
    </div>
  )

  function check() {
    const v = Number(text.replace(',', '.'))
    if (!Number.isFinite(v)) return setResult({ ok: false, message: 'Type a number (for example 2.83 or 2.83e-3).' })
    setResult(checkAnswer(p, qi, run, v * factor))
  }
}

export function ProblemCard({ id, standalone = false }: { id: string; standalone?: boolean }) {
  const p = content.problem.get(id)
  const [givens, setGivens] = useState(() => (p ? defaultGivens(p) : {}))
  const [variant, setVariant] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const run = useMemo(() => (p ? runProblem(p, givens) : null), [p, givens])
  if (!p || !run) return <div className="problem broken">Unknown problem {id}</div>
  const uses = problemEquations(p)
  const lab = p.lab ? LAB.get(p.lab) : undefined
  const given = new Map(p.given.map((g) => [g.name, g]))

  return (
    <article className={`problem ${standalone ? 'standalone' : ''}`} key={variant}>
      <header>
        <div>
          <span className="problem-kicker">
            Problem · {KIND_LABEL[p.kind]} · {'★'.repeat(p.difficulty)}
            {'☆'.repeat(3 - p.difficulty)}
            {p.minutes ? ` · ~${p.minutes} min` : ''}
          </span>
          <h3>
            <a href={`#/problem/${p.id}`}>{p.title}</a>
          </h3>
        </div>
        <div className="problem-tools">
          <button className="btn small ghost" title="Same problem, new numbers" onClick={() => (setGivens(randomGivens(p)), setVariant(variant + 1), setShowSolution(false))}>
            🎲 New values
          </button>
          <button className="btn small ghost" onClick={() => (setGivens(defaultGivens(p)), setVariant(variant + 1), setShowSolution(false))}>
            Reset
          </button>
        </div>
      </header>
      <p className="statement">
        {statementParts(p.statement).map((part, i) =>
          'text' in part ? (
            <Md key={i} inline text={part.text} />
          ) : (
            <GivenChip key={`${i}-${variant}`} g={given.get(part.given)!} value={givens[part.given]} onChange={(v) => setGivens({ ...givens, [part.given]: v })} />
          ),
        )}
      </p>
      {p.figure && <Figure id={p.figure} compact />}
      <div className="uses">
        Uses{' '}
        {uses.map((e) => (
          <a key={e} className="eq-chip" href={`#/eq/${e}`} title={content.equation.get(e)?.title}>
            <Tex>{content.equation.get(e)!.latex}</Tex>
          </a>
        ))}
      </div>
      {p.questions.map((_, qi) => (
        <AnswerBox key={`${qi}-${variant}-${JSON.stringify(givens)}`} p={p} qi={qi} run={run} />
      ))}
      <button className="btn" onClick={() => setShowSolution(!showSolution)}>
        {showSolution ? 'Hide the solution' : 'Show the step-by-step solution'}
      </button>
      {showSolution && (
        <ol className="solution">
          {run.steps.map((s) => (
            <li key={s.index}>
              <Md inline text={s.text} />
              {s.eq && (
                <div className="step-eq">
                  <a href={`#/eq/${s.eq}`} title="Registered equation">
                    <Tex>{s.eqLatex!}</Tex>
                  </a>
                  <span className="step-eq-name">{content.equation.get(s.eq)?.title}</span>
                </div>
              )}
              {s.symbolic && (
                <div className="step-math">
                  <Tex display>{s.symbolic}</Tex>
                  {s.numeric && <Tex display>{s.numeric}</Tex>}
                  {s.result && (
                    <div className="step-result">
                      <Tex>{s.result}</Tex>
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
          {p.checks?.length ? (
            <li className="checks">
              <strong>Sanity checks</strong>
              <ul>
                {p.checks.map((c, i) => (
                  <li key={i}>
                    <Md inline text={c} />
                  </li>
                ))}
              </ul>
            </li>
          ) : null}
        </ol>
      )}
      {p.whatIf && (
        <div className="whatif">
          <strong>What if…?</strong> <Md inline text={p.whatIf} />
          {lab && (
            <>
              {' '}
              <a href={`#/lab/${lab.id}`}>Open the lab: {lab.title} →</a>
            </>
          )}
        </div>
      )}
      {!p.whatIf && lab && (
        <div className="whatif">
          <a href={`#/lab/${lab.id}`}>Explore further in the lab: {lab.title} →</a>
        </div>
      )}
    </article>
  )
}
