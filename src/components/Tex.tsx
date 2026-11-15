import { useMemo } from 'react'
import { renderMarkdown, tex } from '../lib/markdown'

export function Tex({ children, display = false, className }: { children: string; display?: boolean; className?: string }) {
  const html = useMemo(() => tex(children, display), [children, display])
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

export function Md({ text, inline = false, className }: { text: string; inline?: boolean; className?: string }) {
  const html = useMemo(() => renderMarkdown(text, inline), [text, inline])
  if (inline) return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  return <div className={className ?? 'prose'} dangerouslySetInnerHTML={{ __html: html }} />
}
