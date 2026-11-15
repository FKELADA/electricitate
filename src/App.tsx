import { useEffect, useMemo, useState } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ThemeSwitch } from './components/ThemeSwitch'
import { content } from './lib/content'
import { Article } from './views/Article'
import { EquationPage, EquationsIndex } from './views/Equation'
import { Home, PartView } from './views/Home'
import { Constellation, FiguresIndex, LabPage, LabsIndex, Notation, ProblemPage, ProblemsIndex } from './views/Misc'

function ScrollTop() {
  const { pathname } = useLocation()
  // Braces matter: recent browsers make scrollTo return a Promise, which React would take for a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Search() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 2) return []
    const all = [
      ...content.pages.map((p) => ({ href: `/page/${p.id}`, title: p.title, kind: 'page' })),
      ...content.planned.map((p) => ({ href: `/page/${p.id}`, title: p.title, kind: 'planned' })),
      ...content.equations.map((e) => ({ href: `/eq/${e.id}`, title: e.title, kind: 'equation' })),
      ...content.problems.map((p) => ({ href: `/problem/${p.id}`, title: p.title, kind: 'problem' })),
    ]
    return all.filter((x) => x.title.toLowerCase().includes(s)).slice(0, 8)
  }, [q])
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Search…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && results[0]) {
            navigate(results[0].href)
            setQ('')
          }
        }}
      />
      {results.length > 0 && (
        <ul className="search-results">
          {results.map((r) => (
            <li key={r.href}>
              <a href={`#${r.href}`} onClick={() => setQ('')}>
                {r.title} <small>{r.kind}</small>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">⚡</span> Encyclopedia <em>Electricitate</em>
        </NavLink>
        <nav>
          {content.parts.map((p) => (
            <NavLink key={p.id} to={`/part/${p.id}`} className={`nav-part part-${p.id}`}>
              {p.title}
            </NavLink>
          ))}
          <span className="nav-sep" />
          <NavLink to="/graph">Constellation</NavLink>
          <NavLink to="/equations">Equations</NavLink>
          <NavLink to="/problems">Problems</NavLink>
          <NavLink to="/labs">Labs</NavLink>
          <NavLink to="/figures">Figures</NavLink>
          <NavLink to="/notation">Notation</NavLink>
        </nav>
        <Search />
        <ThemeSwitch />
      </header>
      <main>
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
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="footer">
        Encyclopedia Electricitate · written by Fadi Kelada · {content.pages.length} pages written, {content.planned.length} planned, {content.equations.length} equations, {content.problems.length} problems
      </footer>
    </HashRouter>
  )
}
