// Smoke test: every route renders without throwing (server-side, no browser needed).
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { LABS } from '../src/labs/registry'
import { content } from '../src/lib/content'
import { Article } from '../src/views/Article'
import { EquationPage, EquationsIndex } from '../src/views/Equation'
import { Home, PartView } from '../src/views/Home'
import { Figure } from '../src/components/Figure'
import { FIGURE_COMPONENTS } from '../src/figures'
import { Constellation, FiguresIndex, LabPage, LabsIndex, Notation, ProblemPage, ProblemsIndex } from '../src/views/Misc'

function render(path: string) {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/part/:id" element={<PartView />} />
        <Route path="/page/:id" element={<Article />} />
        <Route path="/eq/:id" element={<EquationPage />} />
        <Route path="/equations" element={<EquationsIndex />} />
        <Route path="/problem/:id" element={<ProblemPage />} />
        <Route path="/problems" element={<ProblemsIndex />} />
        <Route path="/lab/:id" element={<LabPage />} />
        <Route path="/labs" element={<LabsIndex />} />
        <Route path="/graph" element={<Constellation />} />
        <Route path="/notation" element={<Notation />} />
        <Route path="/figures" element={<FiguresIndex />} />
      </Routes>
    </MemoryRouter>,
  )
}

const paths = [
  '/',
  '/equations',
  '/problems',
  '/labs',
  '/graph',
  '/notation',
  '/figures',
  ...content.parts.map((p) => `/part/${p.id}`),
  ...content.pages.map((p) => `/page/${p.id}`),
  ...content.planned.slice(0, 5).map((p) => `/page/${p.id}`),
  ...content.equations.map((e) => `/eq/${e.id}`),
  ...content.problems.map((p) => `/problem/${p.id}`),
  ...LABS.map((l) => `/lab/${l.id}`),
]

describe('routes render', () => {
  for (const path of paths) {
    it(path, () => {
      const html = render(path)
      expect(html.length).toBeGreaterThan(200)
      expect(html).not.toContain('Not found')
      expect(html).not.toContain('class="wl broken"')
      expect(html, 'unprocessed wiki-link').not.toMatch(/\[\[[\w:-]+/)
      expect(html).not.toContain('katex-error')
      expect(html).not.toContain('fig-missing')
      expect(html).not.toContain('fig-label-missing')
    })
  }
})

describe('figures render', () => {
  for (const f of content.figures) {
    it(`${f.id} labels exactly the symbols it declares`, () => {
      const html = renderToString(
        <MemoryRouter>
          <Figure id={f.id} />
        </MemoryRouter>,
      )
      expect(html).not.toContain('fig-missing')
      expect(html).not.toContain('NaN')
      if (f.component) {
        expect(FIGURE_COMPONENTS[f.component], f.component).toBeDefined()
        const used = [...new Set([...html.matchAll(/data-sym="([\w-]+)"/g)].map((m) => m[1]))].sort()
        expect(used).toEqual([...(f.symbols ?? [])].sort())
      }
    })
  }
})
