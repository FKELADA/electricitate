import { content } from '../lib/content'
import type { PageType, PartId } from '../lib/types'

export const TYPE_LABEL: Record<PageType, string> = {
  person: 'Person',
  event: 'Event',
  concept: 'Concept',
  law: 'Law',
  device: 'Device',
  method: 'Method',
  phenomenon: 'Phenomenon',
}

export function PartBadge({ part }: { part: PartId }) {
  const p = content.part.get(part)!
  return (
    <a className={`part-badge part-${part}`} href={`#/part/${part}`}>
      Part {['I', 'II', 'III', 'IV'][p.number - 1]} · {p.title}
    </a>
  )
}

export function NotFound({ what }: { what: string }) {
  return (
    <div className="article">
      <h1>Not found</h1>
      <p>There is no {what} in the encyclopedia yet.</p>
      <a href="#/">Back to the start</a>
    </div>
  )
}
