# Livre-Electricite

The book edition of Encyclopedia Electricitate (the root of this repo; the book lives in `book/`): the same content, read in order, for readers who prefer books. English first (French later). LaTeX (LuaLaTeX, KOMA `scrbook`). Fadi is the author; Claude co-writes.

The encyclopedia is the source of truth for content. The book adds order, transitions and flow; equations, symbols, worked problems and figures are generated from the encyclopedia's registries, so the two never diverge. Commands below run from `book/`.

## Commands

| Command | What it does |
|---|---|
| `node tools/export.mjs` | Regenerates `generated/` (registry, problems, figures, notation, timeline, chapter list) and the adaptation packs `build/sources/NN-<chapter>.md`. Needs `npm ci` done in the encyclopedia. Creates stubs for new chapters of `book.yaml`. |
| `node tools/figures.mjs [fig-id …]` | Renders the encyclopedia's drawn figures (React SVG) to `generated/img/<id>.pdf` with headless Chrome; no id = all. A drawing without its PDF prints as "[Drawing …: export pending]". Run it for new drawings, then `export` again. |
| `node tools/check.mjs` | Book rules LaTeX can't check: every encyclopedia page placed, no parachuted equation, references and ids valid |
| `latexmk` | Builds `build/main.pdf` (LuaLaTeX + biber, see `.latexmkrc`) |
| `cd build && TEXINPUTS="..;" lualatex registry-test.tex` | Typesets every equation, derivation, figure and problem of the registry (after `export`), to catch syntax LaTeX doesn't accept |

TeX Live 2026 is at `C:\texlive\2026`. Before committing: `node tools/export.mjs && node tools/check.mjs && latexmk`, with `grep '^!' build/main.log` empty and no `\deffig{…}{…}{}` (figure with no file) left in `generated/figures.tex`; render missing drawings with `tools/figures.mjs` first. Re-run `export` whenever the encyclopedia changes, and commit `generated/`.

## Where things are

- `book.yaml`: parts, chapters and the encyclopedia pages each chapter adapts (`pages`; `planned` = not written in the encyclopedia yet). `equationHomes` overrides the chapter where an equation is first displayed. **Change the structure here**, then `export`.
- `docs/WRITING.md`: how to write a chapter (macros, shape, rules). Read it before writing.
- `chapters/NN-<id>.tex`, `appendices/`, `preamble/book.sty` (fonts, registry macros, boxes), `main.tex`.
- `generated/` (committed, never edited by hand): `registry.tex`, `problems/*.tex`, `figures.tex`, `img/`, `notation.tex`, `timeline.tex`, `chapters.tex`.
- `tools/`: `export.mjs`, `check.mjs`. `archive/fr/`: the earlier French pilot of the Faraday chapter. `bibliography.bib`.

## Rules

- **One notation, one equation registry**: `\sym{id}`, `\eqn{id}`, `\derive{id}`, `\eqi{id}`, `\eqr{id}`, `\problem{id}`, `\fig{id}`. Never type a registered quantity or law by hand. A missing equation or symbol is added to the encyclopedia's registry (with its tests), not to the book.
- **No parachuted equation**: each displayed equation's `derivedFrom` is displayed earlier, or in Appendix A (toolbox). A law met historically before its ancestors is stated with `\eqn` and derived later with `\derive` (`check.mjs` enforces that the derivation comes).
- **No invented quotes, dates or anecdotes.** Facts come from the encyclopedia pages (already fact-checked) or from a cited source; otherwise `\todo{check: …}`. Legends are presented as legends.
- The `notebook` box ("Engineer's notebook") is for Fadi's own experience: Claude never writes it, at most `\todo{notebook: …}`.
- Style: careful British English, short sentences in the narrative, a storyteller's tone without emphasis; no reader-addressed "you". Units with `\qty`.
- Chapters are written by `writer` agents from the adaptation packs, then reviewed, checked and compiled in the main session (see Fido-Ecosystem's model routing).
