// Markdown with the encyclopedia's inline syntax (see refs.ts), rendered to HTML.
import katex from 'katex'
import { marked } from 'marked'
import { content } from './content'

export function tex(latex: string, display = false): string {
  return katex.renderToString(latex, { displayMode: display, throwOnError: false, strict: false, output: 'html' })
}

function linkTo(id: string, label?: string): string {
  const page = content.page.get(id)
  if (page) return `<a class="wl" href="#/page/${id}">${label ?? page.title}</a>`
  const planned = content.plannedById.get(id)
  if (planned) return `<a class="wl planned" title="Planned page" href="#/page/${id}">${label ?? planned.title}</a>`
  const problem = content.problem.get(id)
  if (problem) return `<a class="wl wl-problem" href="#/problem/${id}">${label ?? problem.title}</a>`
  return `<span class="wl broken">${label ?? id}</span>`
}

export function renderMarkdown(text: string, inline = false): string {
  const slots: string[] = []
  // Private-use characters mark the slots, so Markdown leaves them alone.
  const hold = (html: string) => `${slots.push(html) - 1}`
  const src = text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m: string) => hold(tex(m, true)))
    .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, pre: string, m: string) => pre + hold(tex(m)))
    .replace(/\{\{sym:([\w-]+)\}\}/g, (_, id: string) => {
      const s = content.symbol.get(id)
      return hold(s ? `<a class="sym" href="#/notation#${id}" title="${s.name}">${tex(s.latex)}</a>` : id)
    })
    .replace(/\{\{eq:([\w-]+)\}\}/g, (_, id: string) => {
      const e = content.equation.get(id)
      return hold(e ? `<a class="eqref" href="#/eq/${id}" title="${e.title}">${tex(e.latex)}</a>` : id)
    })
    // `\|` is accepted as the separator, as Markdown tables require.
    .replace(/\[\[eq:([\w-]+)(?:\\?\|([^\]]+))?\]\]/g, (_, id: string, label?: string) =>
      hold(`<a class="wl eq" href="#/eq/${id}">${label ?? content.equation.get(id)?.title ?? id}</a>`),
    )
    .replace(/\[\[([\w-]+)(?:\\?\|([^\]]+))?\]\]/g, (_, id: string, label?: string) => hold(linkTo(id, label)))
  const html = inline ? (marked.parseInline(src, { async: false }) as string) : (marked.parse(src, { async: false }) as string)
  return html.replace(/(\d+)/g, (_, i: string) => slots[Number(i)])
}
