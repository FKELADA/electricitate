import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { GraphView } from '../components/GraphView'
import { KindFilter, RelationFilter, useGraphFilters } from '../components/GraphFilters'
import { Tex } from '../components/Tex'
import { byYear, content } from '../lib/content'
import { graph } from '../lib/graph'
import type { PartId } from '../lib/types'
import { NotFound, TYPE_LABEL } from './common'

const ROMAN = ['I', 'II', 'III', 'IV']
// Built by .github/workflows/book.yml from book/ and attached to the book-draft release.
const BOOK_PDF = 'https://github.com/FKELADA/electricitate/releases/download/book-draft/electricitate-book-draft.pdf'

function counts(part: PartId) {
  return {
    written: content.pages.filter((p) => p.part === part).length,
    planned: content.planned.filter((p) => p.part === part).length,
  }
}

export function Home() {
  const pagesOnly = useMemo(() => {
    const nodes = graph.nodes.filter((n) => n.kind === 'page' || n.kind === 'planned')
    const ids = new Set(nodes.map((n) => n.id))
    return { nodes, edges: graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target)) }
  }, [])
  const featured = content.equation.get('faraday-emf')!
  return (
    <div className="home">
      <section className="hero">
        <p className="hero-kicker">Encyclopedia Electricitate</p>
        <h1>Electricity, as a web of ideas you can touch.</h1>
        <p className="lead">
          From rubbed amber to grids without inertia. Every page sits in a graph of typed relations; every equation is written once, with one notation, and traced back to the laws it comes from; every subject has
          worked problems you can re-run with your own numbers, and labs where the equations come alive.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#/page/faraday-lenz-law">
            Start with Faraday's law
          </a>
          <a className="btn ghost" href="#/graph">
            Explore the constellation
          </a>
        </div>
      </section>

      <section className="parts">
        {content.parts.map((p) => {
          const c = counts(p.id)
          return (
            <a key={p.id} className={`part-card part-${p.id}`} href={`#/part/${p.id}`}>
              <span className="part-num">Part {ROMAN[p.number - 1]}</span>
              <h2>{p.title}</h2>
              <span className="part-sub">{p.subtitle}</span>
              <span className="part-era">{p.era}</span>
              <p>{p.summary}</p>
              <span className="part-count">
                {c.written} written · {c.planned} planned
              </span>
            </a>
          )
        })}
      </section>

      <section className="home-graph">
        <h2>The map so far</h2>
        <p>Filled circles are written pages, hollow ones are planned. Hover to follow the relations.</p>
        <GraphView nodes={pagesOnly.nodes} edges={pagesOnly.edges} height={520} byPart labels="auto" />
      </section>

      <section className="pillars">
        <div>
          <h3>One registry of equations</h3>
          <p>
            <Tex>{featured.latex}</Tex> is not written by hand on a page: it is an entry of the registry, developed from the Maxwell–Faraday equation, with its symbols, units and solved forms. The build checks that every
            formulation is dimensionally consistent and that its solved forms agree.
          </p>
          <a href="#/equations">See the derivation forest →</a>
        </div>
        <div>
          <h3>Problems with live numbers</h3>
          <p>Every step of a worked problem solves a registered equation. Change a value in the statement and the solution follows; draw new values to practise the same method.</p>
          <a href="#/problems">All problems →</a>
        </div>
        <div>
          <h3>Labs</h3>
          <p>Instant labs for intuition, and real Python notebooks running in your browser for the numbers.</p>
          <a href="#/labs">All labs →</a>
        </div>
        <div>
          <h3>The book</h3>
          <p>The same content read in order, from amber to the modern grid, as a printable PDF. Draft edition: rebuilt from this site&apos;s registry at every change of the book.</p>
          <a href={BOOK_PDF}>Download the draft edition (PDF) →</a>
        </div>
      </section>
    </div>
  )
}

export function PartView() {
  const { id = '' } = useParams()
  const part = content.part.get(id as PartId)
  const sub = useMemo(() => {
    const nodes = graph.nodes.filter((n) => n.part === id)
    const ids = new Set(nodes.map((n) => n.id))
    return { nodes, edges: graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target)) }
  }, [id])
  const view = useGraphFilters(sub.nodes, sub.edges)
  if (!part) return <NotFound what={`part "${id}"`} />
  const items = [...content.pages.filter((p) => p.part === id).map((p) => ({ ...p, written: true })), ...content.planned.filter((p) => p.part === id).map((p) => ({ ...p, written: false }))].sort(byYear)
  return (
    <div className="article wide">
      <header className={`article-head part-head part-${part.id}`}>
        <div className="kicker">
          Part {ROMAN[part.number - 1]} · {part.era}
        </div>
        <h1>{part.title}</h1>
        <p className="part-sub">{part.subtitle}</p>
        <p className="summary">{part.summary}</p>
      </header>
      <div className="filters">
        <KindFilter kinds={view.kinds} setKinds={view.setKinds} />
        <RelationFilter families={view.families} setFamilies={view.setFamilies} />
      </div>
      <GraphView nodes={view.nodes} edges={view.edges} height={720} labels="pages" />
      <h2>Contents</h2>
      <ol className="timeline">
        {items.map((p) => (
          <li key={p.id} className={p.written ? 'written' : 'planned'}>
            <span className="tl-year">{p.year === undefined ? '' : p.year < 0 ? `${-p.year} BC` : p.year}</span>
            <a href={`#/page/${p.id}`}>{p.title}</a>
            <small>
              {TYPE_LABEL[p.type]}
              {p.written ? '' : ' · planned'}
            </small>
          </li>
        ))}
      </ol>
    </div>
  )
}
