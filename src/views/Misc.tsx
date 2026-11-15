import { useEffect, useMemo, useState } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { Figure } from '../components/Figure'
import { GraphView } from '../components/GraphView'
import { ProblemCard } from '../components/ProblemCard'
import { Tex } from '../components/Tex'
import { Lab } from '../labs'
import { LAB, LABS } from '../labs/registry'
import { content, problemEquations, titleOf } from '../lib/content'
import { EDGE_FAMILY, FAMILY_LABEL, graph, nodeById, nodeHref, shortestPath, type NodeKind } from '../lib/graph'
import { unitLabel } from '../lib/math'
import type { PartId } from '../lib/types'
import { NotFound, PartBadge, TYPE_LABEL } from './common'

export function ProblemPage() {
  const { id = '' } = useParams()
  const p = content.problem.get(id)
  if (!p) return <NotFound what={`problem "${id}"`} />
  const pages = content.pages.filter((pg) => pg.problems?.includes(id))
  return (
    <div className="article">
      <div className="kicker">
        <PartBadge part={p.part} />
        {pages.length ? (
          <>
            {' · from '}
            {pages.map((pg, i) => (
              <span key={pg.id}>
                {i > 0 && ', '}
                <a href={`#/page/${pg.id}`}>{pg.title}</a>
              </span>
            ))}
          </>
        ) : null}
      </div>
      <ProblemCard id={id} standalone />
    </div>
  )
}

export function ProblemsIndex() {
  return (
    <div className="article wide">
      <header className="article-head">
        <h1>Problems</h1>
        <p className="summary">Textbook-style problems where every step solves a registered equation. Change any value in the statement and the whole solution follows; draw new values to practise the same method.</p>
      </header>
      <div className="cards">
        {content.problems.map((p) => (
          <a key={p.id} className={`card part-edge-${p.part}`} href={`#/problem/${p.id}`}>
            <span className="card-kicker">
              {'★'.repeat(p.difficulty)}
              {'☆'.repeat(3 - p.difficulty)} · {p.kind}
            </span>
            <strong>{p.title}</strong>
            <span className="card-eqs">
              {problemEquations(p).map((e) => (
                <Tex key={e}>{content.equation.get(e)!.latex}</Tex>
              ))}
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function LabPage() {
  const { id = '' } = useParams()
  if (!LAB.has(id)) return <NotFound what={`lab "${id}"`} />
  const pages = content.pages.filter((pg) => pg.labs?.includes(id))
  return (
    <div className="article">
      {pages.length > 0 && (
        <div className="kicker">
          From{' '}
          {pages.map((pg) => (
            <a key={pg.id} href={`#/page/${pg.id}`}>
              {pg.title}
            </a>
          ))}
        </div>
      )}
      <Lab id={id} />
    </div>
  )
}

export function LabsIndex() {
  return (
    <div className="article wide">
      <header className="article-head">
        <h1>Labs</h1>
        <p className="summary">Interactive experiments. Instant labs run immediately; notebook labs run real Python in your browser.</p>
      </header>
      <div className="cards">
        {LABS.map((l) => (
          <a key={l.id} className="card" href={`#/lab/${l.id}`}>
            <span className="card-kicker">⚡ {l.tier === 'instant' ? 'Instant' : 'Python notebook'}</span>
            <strong>{l.title}</strong>
            <span>{l.summary}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function FiguresIndex() {
  const groups = [
    ['Portraits', content.figures.filter((f) => f.kind === 'portrait' || f.kind === 'photo')],
    ['Schematics and computed figures', content.figures.filter((f) => f.kind === 'schematic' || f.kind === 'computed')],
  ] as const
  return (
    <div className="article wide">
      <header className="article-head">
        <h1>Figures</h1>
        <p className="summary">
          Schematics are drawn from one kit, with labels taken from the notation registry; computed figures are traced from the equations themselves. Every image carries its credit and licence.
        </p>
      </header>
      {groups.map(([title, list]) => (
        <section key={title}>
          <h2>{title}</h2>
          <div className={title === 'Portraits' ? 'fig-grid portraits' : 'fig-grid'}>
            {list.map((f) => (
              <div key={f.id} id={f.id}>
                <h3>{f.title}</h3>
                <Figure id={f.id} compact />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export function Notation() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'center' })
  }, [hash])
  const usedIn = (s: string) => content.equations.filter((e) => e.symbols.includes(s))
  return (
    <div className="article wide">
      <header className="article-head">
        <h1>Notation</h1>
        <p className="summary">
          One symbol, one meaning, on the whole site. Every equation, problem and lab draws its symbols from this table, and the build fails if two quantities share a notation. Other notations found in the literature are listed so you can translate.
        </p>
      </header>
      <table className="notation">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Quantity</th>
            <th>SI unit</th>
            <th>Also written</th>
            <th>Equations</th>
          </tr>
        </thead>
        <tbody>
          {content.symbols.map((s) => (
            <tr key={s.id} id={s.id} className={hash === `#${s.id}` ? 'target' : ''}>
              <td className="sym-cell">
                <Tex>{s.latex}</Tex>
              </td>
              <td>
                {s.page ? <a href={`#/page/${s.page}`}>{s.name}</a> : s.name}
                {s.description && <small>{s.description}</small>}
                {s.value !== undefined && <small>= {s.value} {unitLabel(s.unit)}</small>}
              </td>
              <td>{unitLabel(s.displayUnit ?? s.unit) || '—'}</td>
              <td>
                {s.aliases?.map((a) => (
                  <span key={a.latex} className="alias" title={a.where}>
                    <Tex>{a.latex}</Tex> <small>{a.where}</small>
                  </span>
                ))}
              </td>
              <td className="count">
                {usedIn(s.id).map((e) => (
                  <a key={e.id} href={`#/eq/${e.id}`} title={e.title}>
                    ●
                  </a>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const KIND_LABEL: Record<NodeKind, string> = { page: 'Written pages', planned: 'Planned pages', equation: 'Equations', problem: 'Problems' }

export function Constellation() {
  const [params, setParams] = useSearchParams()
  const focus = params.get('focus') ?? undefined
  const [parts, setParts] = useState<Set<PartId>>(new Set(content.parts.map((p) => p.id)))
  const [kinds, setKinds] = useState<Set<NodeKind>>(new Set(['page', 'planned', 'equation']))
  const [families, setFamilies] = useState<Set<string>>(new Set(Object.keys(FAMILY_LABEL)))
  const [from, setFrom] = useState(focus ?? 'coulombs-law')
  const [to, setTo] = useState('wireless-power')
  const [byPart, setByPart] = useState(true)

  const { nodes, edges } = useMemo(() => {
    const nodes = graph.nodes.filter((n) => parts.has(n.part) && kinds.has(n.kind))
    const ids = new Set(nodes.map((n) => n.id))
    const edges = graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target) && families.has(EDGE_FAMILY[e.type]))
    return { nodes, edges }
  }, [parts, kinds, families])

  const path = useMemo(() => (from && to ? shortestPath(from, to) : null), [from, to])
  const highlight = useMemo(() => new Set(path ?? (focus ? [focus] : [])), [path, focus])
  const toggle = <T,>(set: Set<T>, v: T, setter: (s: Set<T>) => void) => {
    const n = new Set(set)
    if (n.has(v)) n.delete(v)
    else n.add(v)
    setter(n)
  }
  const pageOptions = graph.nodes.filter((n) => n.kind === 'page' || n.kind === 'planned').sort((a, b) => a.title.localeCompare(b.title))

  return (
    <div className="constellation">
      <header className="article-head">
        <h1>Constellation</h1>
        <p className="summary">
          Every page, planned page and equation, laid out from Genesis (left) to the Future (right). Hover a node to see its relations, click to open it. Drag to move, scroll to zoom.
        </p>
      </header>
      <div className="filters">
        <fieldset>
          <legend>Parts</legend>
          {content.parts.map((p) => (
            <label key={p.id} className={`check part-${p.id}`}>
              <input type="checkbox" checked={parts.has(p.id)} onChange={() => toggle(parts, p.id, setParts)} /> {p.title}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Show</legend>
          {(Object.keys(KIND_LABEL) as NodeKind[]).map((k) => (
            <label key={k} className="check">
              <input type="checkbox" checked={kinds.has(k)} onChange={() => toggle(kinds, k, setKinds)} /> <i className={`legend-shape kind-${k}`} /> {KIND_LABEL[k]}
            </label>
          ))}
          <label className="check">
            <input type="checkbox" checked={byPart} onChange={() => setByPart(!byPart)} /> Order by part
          </label>
        </fieldset>
        <fieldset>
          <legend>Relations</legend>
          {Object.entries(FAMILY_LABEL).map(([f, label]) => (
            <label key={f} className="check">
              <input type="checkbox" checked={families.has(f)} onChange={() => toggle(families, f, setFamilies)} /> <i className={`legend-line fam-${f}`} /> {label}
            </label>
          ))}
        </fieldset>
      </div>
      <GraphView nodes={nodes} edges={edges} height={1000} byPart={byPart} highlight={highlight} labels="pages" />
      <section className="pathfinder">
        <h2>Find a path</h2>
        <p>How do you get from one idea to another? The shortest chain of relations, in either direction.</p>
        <div className="path-controls">
          <select value={from} onChange={(e) => (setFrom(e.target.value), setParams({}))}>
            {pageOptions.map((n) => (
              <option key={n.id} value={n.id}>
                {n.title}
              </option>
            ))}
          </select>
          <span>→</span>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {pageOptions.map((n) => (
              <option key={n.id} value={n.id}>
                {n.title}
              </option>
            ))}
          </select>
        </div>
        {path ? (
          <ol className="path">
            {path.map((p) => {
              const n = nodeById.get(p)!
              return (
                <li key={p} className={`part-edge-${n.part}`}>
                  <a className={n.kind === 'planned' ? 'planned' : ''} href={nodeHref(n)}>
                    {titleOf(p)}
                  </a>{' '}
                  <small>{n.type ? TYPE_LABEL[n.type] : n.kind}</small>
                </li>
              )
            })}
          </ol>
        ) : (
          <p>No path yet: these two ideas are not connected.</p>
        )}
      </section>
    </div>
  )
}
