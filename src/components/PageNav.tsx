// Previous / next page in reading order, shown at the top and the bottom of every article.
import { content, readingOrder } from '../lib/content'

export function PageNav({ id, where }: { id: string; where: 'top' | 'bottom' }) {
  const i = readingOrder.findIndex((p) => p.id === id)
  if (i < 0) return null
  const prev = readingOrder[i - 1]
  const next = readingOrder[i + 1]
  const partTitle = (part: string) => content.part.get(part as never)?.title ?? part
  const crosses = (p?: (typeof readingOrder)[number]) => p && p.part !== readingOrder[i].part
  return (
    <nav className={`page-nav ${where}`} aria-label="Previous and next pages">
      {prev ? (
        <a className="page-nav-prev" href={`#/page/${prev.id}`} title={prev.title}>
          <span className="page-nav-arrow">←</span>
          <span>
            <small>{crosses(prev) ? `Previous · ${partTitle(prev.part)}` : 'Previous'}</small>
            <span className="page-nav-title">{prev.title}</span>
          </span>
        </a>
      ) : (
        <span />
      )}
      <small className="page-nav-count">
        {i + 1} / {readingOrder.length}
      </small>
      {next ? (
        <a className="page-nav-next" href={`#/page/${next.id}`} title={next.title}>
          <span>
            <small>{crosses(next) ? `Next · ${partTitle(next.part)}` : 'Next'}</small>
            <span className="page-nav-title">{next.title}</span>
          </span>
          <span className="page-nav-arrow">→</span>
        </a>
      ) : (
        <span />
      )}
    </nav>
  )
}
