import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { EquationCard } from '../components/EquationCard'
import { Figure, Portrait } from '../components/Figure'
import { GraphView } from '../components/GraphView'
import { PageNav } from '../components/PageNav'
import { ProblemCard } from '../components/ProblemCard'
import { Md } from '../components/Tex'
import { Lab } from '../labs'
import { LAB } from '../labs/registry'
import { content, titleOf } from '../lib/content'
import { EDGE_INVERSE, EDGE_LABEL, graph, neighbours, nodeById, nodeHref, type GEdge } from '../lib/graph'
import { parseBlocks, parseSections, type Block } from '../lib/refs'
import { NotFound, PartBadge, TYPE_LABEL } from './common'

type Depth = 'story' | 'standard' | 'full'

export function LocalGraph({ id, height = 300, displayWidth = 300, formal = false }: { id: string; height?: number; displayWidth?: number; formal?: boolean }) {
  const { nodes, edges } = useMemo(() => {
    // Article pages show their related pages; equation pages also show equations and problems.
    const near = neighbours(id).filter((n) => formal || n.other.kind === 'page' || n.other.kind === 'planned')
    const ids = new Set([id, ...near.map((n) => n.other.id)])
    return { nodes: graph.nodes.filter((n) => ids.has(n.id)), edges: graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target)) }
  }, [id, formal])
  return <GraphView nodes={nodes} edges={edges} height={height} focus={id} labels="all" displayWidth={displayWidth} />
}

function Relations({ id }: { id: string }) {
  const groups = new Map<string, { edge: GEdge; other: string; outgoing: boolean }[]>()
  for (const n of neighbours(id)) {
    if (n.other.kind === 'equation' || n.other.kind === 'problem') continue
    if (n.edge.type === 'prerequisite-for') continue
    const label = n.outgoing ? EDGE_LABEL[n.edge.type] : EDGE_INVERSE[n.edge.type]
    groups.set(label, [...(groups.get(label) ?? []), { edge: n.edge, other: n.other.id, outgoing: n.outgoing }])
  }
  if (!groups.size) return null
  return (
    <div className="side-block">
      <h4>Relations</h4>
      <dl className="relations">
        {[...groups].map(([label, items]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {items.map((it, i) => {
                const n = nodeById.get(it.other)!
                return (
                  <span key={it.other}>
                    {i > 0 && ' · '}
                    <a className={n.kind === 'planned' ? 'planned' : ''} href={nodeHref(n)}>
                      {n.title}
                    </a>
                    {it.edge.note && <small> ({it.edge.note})</small>}
                  </span>
                )
              })}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Prerequisites({ id }: { id: string }) {
  const page = content.page.get(id)
  const before = page?.prerequisites ?? []
  const after = graph.edges.filter((e) => e.type === 'prerequisite-for' && e.source === id).map((e) => e.target)
  if (!before.length && !after.length) return null
  const link = (p: string) => {
    const n = nodeById.get(p)
    return n ? (
      <a key={p} className={n.kind === 'planned' ? 'planned' : ''} href={nodeHref(n)}>
        {n.title}
      </a>
    ) : (
      p
    )
  }
  return (
    <div className="side-block">
      {before.length > 0 && (
        <>
          <h4>Read first</h4>
          <ul className="plain">{before.map((p) => <li key={p}>{link(p)}</li>)}</ul>
        </>
      )}
      {after.length > 0 && (
        <>
          <h4>Unlocks</h4>
          <ul className="plain">{after.map((p) => <li key={p}>{link(p)}</li>)}</ul>
        </>
      )}
    </div>
  )
}

function BlockView({ b, depth }: { b: Block; depth: Depth }) {
  if (b.kind === 'markdown') return <Md text={b.text} />
  if (b.kind === 'equation') return <EquationCard id={b.id} />
  if (b.kind === 'problem') return <ProblemCard id={b.id} />
  if (b.kind === 'lab') return <Lab id={b.id} />
  if (b.kind === 'figure') return <Figure id={b.id} />
  if (depth === 'story') return null
  return (
    <details className="proof" open={depth === 'full'}>
      <summary>{b.title}</summary>
      {parseBlocks(b.text).map((inner, i) => (
        <BlockView key={i} b={inner} depth={depth} />
      ))}
    </details>
  )
}

function Planned({ id }: { id: string }) {
  const p = content.plannedById.get(id)!
  return (
    <div className="article">
      <header className="article-head">
        <div className="kicker">
          {TYPE_LABEL[p.type]} · <PartBadge part={p.part} /> {p.year ? `· ${p.year < 0 ? `${-p.year} BC` : p.year}` : ''}
        </div>
        <h1>{p.title}</h1>
        <p className="summary">This page is planned but not written yet. Its place in the graph is already known:</p>
      </header>
      <LocalGraph id={id} height={360} displayWidth={700} />
      <Relations id={id} />
    </div>
  )
}

export function Article() {
  const { id = '' } = useParams()
  const [depth, setDepth] = useState<Depth>('standard')
  const page = content.page.get(id)
  if (!page && content.plannedById.has(id)) return <Planned id={id} />
  if (!page) return <NotFound what={`page "${id}"`} />
  const sections = parseSections(page.body)
  return (
    <div className="article-layout">
      <article className="article">
        <PageNav id={id} where="top" />
        <header className={`article-head ${page.portrait ? 'with-portrait' : ''}`}>
          {page.portrait && <Portrait id={page.portrait} />}
          <div className="kicker">
            {TYPE_LABEL[page.type]} · <PartBadge part={page.part} /> {page.years ? `· ${page.years}` : page.year ? `· ${page.year}` : ''}
          </div>
          <h1>{page.title}</h1>
          <p className="summary">{page.summary}</p>
          <div className="depth" role="group" aria-label="Reading depth">
            {(
              [
                ['story', 'Story only'],
                ['standard', 'Standard'],
                ['full', 'Full derivations'],
              ] as const
            ).map(([d, label]) => (
              <button key={d} className={`chip ${depth === d ? 'on' : ''}`} onClick={() => setDepth(d)}>
                {label}
              </button>
            ))}
          </div>
        </header>
        {sections
          .filter((s) => !(depth === 'story' && s.math))
          .map((s, i) => (
            <section key={i} className={`section ${s.math ? 'math' : ''}`}>
              {s.title && <h2>{s.title}</h2>}
              {s.blocks.map((b, j) => (
                <BlockView key={j} b={b} depth={depth} />
              ))}
            </section>
          ))}
        <PageNav id={id} where="bottom" />
      </article>
      <aside className="sidebar">
        <div className="side-block">
          <h4>Neighbourhood</h4>
          <LocalGraph id={id} />
          <a className="small-link" href={`#/graph?focus=${id}`}>
            Open in the constellation →
          </a>
        </div>
        <Prerequisites id={id} />
        <Relations id={id} />
        {page.equations?.length ? (
          <div className="side-block">
            <h4>Equations on this page</h4>
            <ul className="plain">
              {page.equations.map((e) => (
                <li key={e}>
                  <a href={`#/eq/${e}`}>{titleOf(e)}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {page.problems?.length || page.labs?.length ? (
          <div className="side-block">
            <h4>Practise</h4>
            <ul className="plain">
              {page.labs?.map((l) => (
                <li key={l}>
                  ⚡ <a href={`#/lab/${l}`}>{LAB.get(l)?.title}</a>
                </li>
              ))}
              {page.problems?.map((p) => (
                <li key={p}>
                  ✎ <a href={`#/problem/${p}`}>{titleOf(p)}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>
    </div>
  )
}
