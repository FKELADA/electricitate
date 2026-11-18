# Encyclopedia Electricitate

An interactive encyclopedia of electricity, in English (French later). Pages are nodes of a typed knowledge graph; every equation lives in one registry with one notation; each subject has worked problems with live numbers and labs (instant JS, or Python in the browser via Pyodide). Vite + React 19 + TypeScript, KaTeX, mathjs, d3-force. Static site, HashRouter, `base: './'`.

Fadi is the only author for now. Visitor contributions are planned for later: keep the content in plain files so a review workflow (PRs) can be added without changing the model.

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install exact dependencies (Node 22, see `.nvmrc`) |
| `npm run dev` | Dev server on **http://localhost:5206** (fixed in `vite.config.ts`) |
| `npm test` | Content rules (`tests/content.test.ts`) and a render smoke test of every route (`tests/render.test.tsx`) |
| `npm run typecheck` / `npm run lint` | TypeScript / oxlint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run figures:check` | Layout check of every drawing in headless Chrome (dev server running): overlapping labels, labels outside the frame, lines through labels; `-- --shots` saves PNGs. See "Figures" in `docs/AUTHORING.md` |

Before committing: `npm run typecheck && npm run lint && npm test`. To look at a page without a browser extension: headless Chrome, `chrome.exe --headless=new --screenshot=out.png --window-size=1300,2000 --virtual-time-budget=10000 "http://localhost:5206/#/figures"`. On Windows run vitest from PowerShell: from Git Bash it can fail with "Cannot read properties of undefined (reading 'config')" (drive-letter casing).

## Where things are

- `content/parts.yaml`: the four parts (genesis, electrification, modern, future).
- `content/symbols/*.yaml`: the notation registry. `content/equations/*.yaml`: the equation registry.
- `content/pages/<part>/<id>.md`: written pages (frontmatter = graph metadata). `content/outline.yaml`: planned pages, shown faded in the graph; writing `<id>.md` replaces the planned entry.
- `content/figures/*.yaml`: figures (portraits with credit and licence in `public/figures/`, drawings in `src/figures/` built from `kit.tsx`).
- `content/problems/*.yaml`: worked problems. `src/labs/`: labs (`registry.ts` = metadata, one component per lab).
- `src/lib/`: `content.ts` (loader), `math.ts` (evaluation, units, LaTeX), `problem.ts` (problem engine), `graph.ts`, `refs.ts` (authoring syntax), `markdown.ts`.
- `src/views/`, `src/components/`: the UI. `docs/AUTHORING.md`: how to write content. Read it before adding any.

## Rules (hard)

1. **One notation.** Every symbol is defined once in `content/symbols/`, with one meaning on the whole site (tests fail on a clash). Other notations go in `aliases`. Prose uses `{{sym:id}}`, never hand-typed LaTeX for a registered quantity.
2. **Reusable equations.** Equations are written once, in `content/equations/`, and embedded by id (`:::equation id`, `{{eq:id}}`). Never write a law's formula by hand in a page, problem or lab.
3. **Derivations are explicit.** Only `canonical` laws and `definition`s may stand alone. Every other formulation (`derived`, `model`, `solution`), including the "more common" textbook form, lists `derivedFrom` and, ideally, `derivation` steps whose `uses` are in `derivedFrom`.
4. **Problems and labs compute only through the registry**: problem steps are `use: <equation>` (or `define` for geometry and bookkeeping); labs call `solveEquation` and declare `uses` in `src/labs/registry.ts`.
5. **Figures use the kit and the registry**: drawings are built from `src/figures/kit.tsx`, label only registered symbols (`<L sym>`), and declare them; images are public domain or openly licensed, with credit, licence and source. Ask Fadi before downloading any image.
6. Historical rigour, as in the book: no invented quotes or anecdotes, legends flagged as such, every source cited.
7. Original problem statements and figures only (textbook problem *types* are fine, their wording is not).
