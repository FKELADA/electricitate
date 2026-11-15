import { useParams } from 'react-router-dom'
import { FORM_LABEL, SymbolChips } from '../components/EquationCard'
import { Figure } from '../components/Figure'
import { LiveEquation } from '../components/LiveEquation'
import { Md, Tex } from '../components/Tex'
import { LABS } from '../labs/registry'
import { content, derivedChildren, pagesUsingEquation, problemsUsingEquation, titleOf } from '../lib/content'
import { LocalGraph } from './Article'
import { NotFound } from './common'

/** The chain an equation is developed from, down to canonical laws and definitions. */
export function DerivationTree({ id, depth = 0, seen = new Set<string>() }: { id: string; depth?: number; seen?: Set<string> }) {
  const eq = content.equation.get(id)
  if (!eq) return null
  const repeated = seen.has(id)
  seen.add(id)
  return (
    <li className={`tree-node form-${eq.form}`}>
      <a href={`#/eq/${id}`} className="tree-eq">
        <Tex>{eq.latex}</Tex>
      </a>
      <span className="tree-meta">
        {eq.title} <span className={`badge form-${eq.form}`}>{FORM_LABEL[eq.form]}</span>
        {repeated && eq.derivedFrom?.length ? <small> (see above)</small> : null}
      </span>
      {!repeated && eq.derivedFrom?.length ? (
        <ul>
          {eq.derivedFrom.map((p) => (
            <DerivationTree key={p} id={p} depth={depth + 1} seen={seen} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export function EquationPage() {
  const { id = '' } = useParams()
  const eq = content.equation.get(id)
  if (!eq) return <NotFound what={`equation "${id}"`} />
  const children = derivedChildren(id)
  const pages = pagesUsingEquation(id)
  const problems = problemsUsingEquation(id)
  const labs = LABS.filter((l) => l.uses.includes(id))
  return (
    <div className="article-layout">
      <article className="article">
        <header className="article-head">
          <div className="kicker">
            Equation · <span className={`badge form-${eq.form}`}>{FORM_LABEL[eq.form]}</span>
          </div>
          <h1>{eq.title}</h1>
        </header>
        <div className="eq-hero">
          <Tex display>{eq.latex}</Tex>
        </div>
        <SymbolChips ids={eq.symbols} />
        {eq.note && <Md text={eq.note} />}
        {eq.figure && <Figure id={eq.figure} />}
        {eq.assumptions?.length ? (
          <div className="assumptions">
            <strong>Valid when</strong>
            <ul>
              {eq.assumptions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {eq.relation && (
          <section className="section">
            <h2>Live</h2>
            <LiveEquation eq={eq} />
          </section>
        )}

        {eq.derivation?.length ? (
          <section className="section">
            <h2>Derivation</h2>
            <ol className="derivation">
              {eq.derivation.map((s, i) => (
                <li key={i}>
                  <Tex display>{s.latex}</Tex>
                  <p>
                    <Md inline text={s.why} />
                    {s.uses?.length ? (
                      <span className="uses-inline">
                        {' '}
                        Uses{' '}
                        {s.uses.map((u, k) => (
                          <span key={u}>
                            {k > 0 && ', '}
                            <a href={`#/eq/${u}`}>{titleOf(u)}</a>
                          </span>
                        ))}
                        .
                      </span>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className="section">
          <h2>{eq.derivedFrom?.length ? 'Developed from' : 'Where it sits'}</h2>
          {eq.derivedFrom?.length ? (
            <ul className="tree">
              <DerivationTree id={id} />
            </ul>
          ) : (
            <p>
              This is a {eq.form === 'canonical' ? 'canonical law' : 'definition'}: a starting point of the registry. Other formulations are developed from it.
            </p>
          )}
          {children.length > 0 && (
            <>
              <h3>Leads to</h3>
              <ul className="plain eq-list">
                {children.map((c) => (
                  <li key={c.id}>
                    <a href={`#/eq/${c.id}`}>
                      <Tex>{c.latex}</Tex>
                    </a>{' '}
                    {c.title}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
        {eq.history && (
          <section className="section">
            <h2>History</h2>
            <Md text={eq.history} />
          </section>
        )}
      </article>
      <aside className="sidebar">
        <div className="side-block">
          <h4>Neighbourhood</h4>
          <LocalGraph id={id} formal />
        </div>
        {pages.length > 0 && (
          <div className="side-block">
            <h4>Explained on</h4>
            <ul className="plain">
              {pages.map((p) => (
                <li key={p.id}>
                  <a href={`#/page/${p.id}`}>{p.title}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {problems.length + labs.length > 0 && (
          <div className="side-block">
            <h4>Used in</h4>
            <ul className="plain">
              {labs.map((l) => (
                <li key={l.id}>
                  ⚡ <a href={`#/lab/${l.id}`}>{l.title}</a>
                </li>
              ))}
              {problems.map((p) => (
                <li key={p.id}>
                  ✎ <a href={`#/problem/${p.id}`}>{p.title}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  )
}

/** All equations as a forest: canonical laws and definitions at the roots. */
export function EquationsIndex() {
  const roots = content.equations.filter((e) => !e.derivedFrom?.length)
  const Branch = ({ id, path }: { id: string; path: string[] }) => {
    const eq = content.equation.get(id)!
    const kids = derivedChildren(id).filter((k) => !path.includes(k.id))
    return (
      <li className={`tree-node form-${eq.form}`}>
        <a href={`#/eq/${id}`} className="tree-eq">
          <Tex>{eq.latex}</Tex>
        </a>
        <span className="tree-meta">
          {eq.title} <span className={`badge form-${eq.form}`}>{FORM_LABEL[eq.form]}</span>
          {kids.length === 0 && !eq.relation ? null : eq.relation ? <small className="live-tag"> live</small> : null}
        </span>
        {kids.length > 0 && (
          <ul>
            {kids.map((k) => (
              <Branch key={k.id} id={k.id} path={[...path, id]} />
            ))}
          </ul>
        )}
      </li>
    )
  }
  return (
    <div className="article wide">
      <header className="article-head">
        <h1>Equations</h1>
        <p className="summary">
          Every equation on the site lives in one registry, written with one notation. The roots are the canonical laws and definitions; every other formulation is developed from them, and each branch below reads "is developed into". An equation with several parents appears under each.
        </p>
      </header>
      <ul className="tree forest">
        {roots.map((r) => (
          <Branch key={r.id} id={r.id} path={[]} />
        ))}
      </ul>
    </div>
  )
}
