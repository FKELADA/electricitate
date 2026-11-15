import { useState } from 'react'
import { content, splitVar } from '../lib/content'
import { unitLabel } from '../lib/math'
import type { EquationDef } from '../lib/types'
import { LiveEquation } from './LiveEquation'
import { Tex } from './Tex'

export const FORM_LABEL: Record<EquationDef['form'], string> = {
  canonical: 'Canonical law',
  definition: 'Definition',
  derived: 'Derived form',
  model: 'Model',
  solution: 'Solution',
}

export function SymbolChips({ ids }: { ids: string[] }) {
  return (
    <div className="sym-chips">
      {[...new Set(ids.map((id) => splitVar(id).symbol))].map((id) => {
        const s = content.symbol.get(id)
        if (!s) return null
        return (
          <a key={id} className="sym-chip" href={`#/notation#${id}`} title={s.description ?? s.name}>
            <Tex>{s.latex}</Tex>
            <span>{s.name}</span>
            {s.value === undefined && (s.displayUnit ?? s.unit) ? <small>{unitLabel(s.displayUnit ?? s.unit)}</small> : null}
            {s.value !== undefined ? <small>constant</small> : null}
          </a>
        )
      })}
    </div>
  )
}

export function EquationCard({ id, compact = false, openLive = false }: { id: string; compact?: boolean; openLive?: boolean }) {
  const eq = content.equation.get(id)
  const [live, setLive] = useState(openLive)
  if (!eq) return <div className="eq-card broken">Unknown equation {id}</div>
  return (
    <figure className={`eq-card form-${eq.form}`}>
      <figcaption>
        <a href={`#/eq/${eq.id}`} className="eq-title">
          {eq.title}
        </a>
        <span className={`badge form-${eq.form}`}>{FORM_LABEL[eq.form]}</span>
      </figcaption>
      <div className="eq-display">
        <Tex display>{eq.latex}</Tex>
      </div>
      {!compact && <SymbolChips ids={eq.symbols} />}
      {!compact && eq.derivedFrom?.length ? (
        <div className="eq-from">
          Developed from{' '}
          {eq.derivedFrom.map((p, i) => (
            <span key={p}>
              {i > 0 && ', '}
              <a href={`#/eq/${p}`}>{content.equation.get(p)?.title ?? p}</a>
            </span>
          ))}
        </div>
      ) : null}
      {eq.relation && (
        <div className="eq-actions">
          <button className={`btn small ${live ? 'on' : ''}`} onClick={() => setLive(!live)}>
            {live ? 'Close calculator' : 'Make it live'}
          </button>
          <a className="btn small ghost" href={`#/eq/${eq.id}`}>
            Derivation{eq.figure ? ', figure' : ''} and uses
          </a>
        </div>
      )}
      {live && eq.relation && <LiveEquation eq={eq} />}
    </figure>
  )
}
