# Electricity: from amber to the modern grid

A book in progress, and the printed edition of [Encyclopedia Electricitate](https://github.com/FKELADA/Encyclopedia-electricitate). It tells the history of electricity in the order of the discoveries, from the rubbed amber of the Greeks to today's interconnected grids. At each step it derives the equations one by one: Coulomb, Ohm, Faraday, Maxwell, then lines, phasors, symmetrical components, the synchronous machine, power flow and power-system stability.

The book and the encyclopedia share one notation and one set of equations, derivations and worked problems, generated from the encyclopedia's registries. The structure is in [book.yaml](book.yaml).

## Building

You need a recent TeX distribution (TeX Live 2024 or later) with LuaLaTeX and biber, Node 22, and the encyclopedia checked out next to this folder (`npm ci` there).

```sh
node tools/export.mjs   # regenerate generated/ from the encyclopedia
node tools/check.mjs    # equation order, page coverage, ids
latexmk                 # build/main.pdf
```

## Layout

| Folder | Contents |
|---|---|
| `chapters/` | one file per chapter (`NN-<id>.tex`) |
| `appendices/` | toolbox (mechanics and energy), notation, timeline |
| `generated/` | equations, problems, figures and tables generated from the encyclopedia (do not edit) |
| `preamble/book.sty` | fonts (Libertinus), registry macros, boxes |
| `tools/` | the exporter and the checker |
| `docs/WRITING.md` | how a chapter is written |

Each chapter weaves the story (who, when, against which ideas) with the formalisation (each equation derived from earlier ones), with boxes for portraits, derivations, worked examples, orders of magnitude and what each law becomes in today's grid.
