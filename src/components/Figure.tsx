import { FIGURE_COMPONENTS } from '../figures'
import { content } from '../lib/content'
import { Md } from './Tex'

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

export function Credit({ id }: { id: string }) {
  const f = content.figure.get(id)
  if (!f?.credit) return null
  const c = f.credit
  return (
    <small className="fig-credit">
      {c.artist}
      {c.date ? `, ${c.date}` : ''} · {c.license} ·{' '}
      <a href={c.source} target="_blank" rel="noreferrer">
        source
      </a>
    </small>
  )
}

export function Figure({ id, compact = false }: { id: string; compact?: boolean }) {
  const f = content.figure.get(id)
  if (!f) return <div className="broken fig-missing">Unknown figure {id}</div>
  const Drawing = f.component ? FIGURE_COMPONENTS[f.component] : undefined
  return (
    <figure className={`fig kind-${f.kind} ${compact ? 'compact' : ''}`}>
      <div className="fig-body">
        {f.file ? <img src={asset(f.file)} alt={f.alt} loading="lazy" /> : Drawing ? <Drawing /> : <div className="broken fig-missing">Missing drawing {f.component}</div>}
      </div>
      <figcaption>
        <Md inline text={f.caption} />
        <Credit id={id} />
      </figcaption>
    </figure>
  )
}

/** Portrait in a person page's header. */
export function Portrait({ id }: { id: string }) {
  const f = content.figure.get(id)
  if (!f?.file) return null
  return (
    <figure className="portrait">
      <img src={asset(f.file)} alt={f.alt} />
      <figcaption>
        <Credit id={id} />
      </figcaption>
    </figure>
  )
}
