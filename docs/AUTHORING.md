# Authoring guide

## The four parts

| id | Part | Scope |
|---|---|---|
| `genesis` | I · Genesis | Beginnings: charge, Coulomb, Volta, Ørsted, Ampère, Faraday, Maxwell, Heaviside (to ~1890) |
| `electrification` | II · Electrification | The first networks and all basic circuit theory: Ohm, Kirchhoff, RL/RLC, machines, transformer, AC, phasors, three-phase, Fortescue, Park, power flow, classical stability |
| `modern` | III · Our time | Power electronics, HVDC, renewables, storage, inverters, low-inertia grids, protection, digital substations, blackouts |
| `future` | IV · The future | AI, cyber-security, wireless power, quantum computing, superconductors, digital twins |

A page belongs to one part. Links freely cross parts; the graph shows those crossings.

## Notation (`content/symbols/*.yaml`)

```yaml
- id: emf                 # used in expressions and {{sym:emf}}
  latex: '\mathcal{E}'    # must be unique across the registry
  name: electromotive force (EMF)
  unit: V                 # SI, mathjs syntax; '' = dimensionless; used for dimension checks
  displayUnit: rad/s      # optional, when readers expect another unit name
  aliases: [{ latex: 'e', where: 'IEC 60027' }]
  sample: [0.01, 100]     # range used by the checks and by the live calculator
  value: 1.2566e-6        # constants only
```

Conventions already fixed: `u` voltage (v is speed), `i` current, lowercase = instantaneous and uppercase = DC or RMS, `Ψ` flux linkage, `a` radius and `r` distance, `𝔪` magnetic moment (m is mass), `τ` time constant, `ζ` damping ratio, upright `d` in derivatives.

## Equations (`content/equations/*.yaml`)

```yaml
- id: faraday-coil
  title: Faraday's law for a coil of N turns
  form: derived            # canonical | definition | derived | model | solution
  latex: '\mathcal{E} = -N\frac{\mathrm{d}\Phi}{\mathrm{d}t}'
  symbols: [emf, turns, fluxRate]          # every symbol's LaTeX must appear in `latex`
  derivedFrom: [faraday-emf, flux-linkage] # required unless canonical or definition
  assumptions: [...]
  derivation:                              # steps; `uses` must be listed in derivedFrom
    - { latex: '...', why: '...', uses: [faraday-emf] }
  page: faraday-lenz-law                   # the page that introduces it
  relation: { lhs: emf, rhs: '-turns * fluxRate' }   # makes it live
  solve:                                   # explicit solved forms (first key = primary)
    emf: '-turns * fluxRate'
    turns: '-emf / fluxRate'
    fluxRate: '-emf / turns'
```

When a formulation is more common than the canonical one (the flux rule versus Maxwell–Faraday, `u = R i` versus `J = σE`), register it as `derived`, with the chain back to the canonical form. Never shortcut the chain.

The tests check, for each live equation: dimensional consistency of `relation` (with the SI units), that every solved form agrees with the relation (random round trips), and that every formula typesets.

## Pages (`content/pages/<part>/<id>.md`)

Frontmatter: `title, type (person|event|concept|law|device|method|phenomenon), part, year, years, summary, prerequisites, links [{to, type, note}], equations, problems, labs`. Link types: `derives-from, prerequisite-for, generalises, special-case-of, discovered-by, led-to, contemporary-of, used-in, explains, related`.

Body, split by `## ` sections. Usual sections: **Story**, **Formalisation** (hidden in "story only" mode), **Lab**, **Toward the grid**, **Orders of magnitude**, **Problems**, **Sources**.

| Syntax | Result |
|---|---|
| `[[page-id]]`, `[[page-id\|text]]` | Link to a page, a planned page or a problem |
| `[[eq:id]]` | Link to an equation page |
| `{{sym:id}}` | A registered symbol, typeset |
| `{{eq:id}}` | A registered equation, inline |
| `:::equation id` | Equation card (with "make it live") |
| `:::problem id` / `:::lab id` | Embedded problem / lab |
| `:::proof Title` … `:::` | Collapsible derivation |
| `$…$`, `$$…$$` | Free LaTeX, only for expressions that aren't registry entries |

## Problems (`content/problems/<id>.yaml`)

`statement` uses `{{name}}` for givens (rendered as editable values). `given` entries are `{ name, symbol, sub?, value (SI), show? (cm, km, kA, mH, uF, mH/km…), random?: [min, max, step] }`. `steps` are:

- `kind: use`, `eq`, `solveFor`, `bind` (equation symbol → local expression), `as: { name, symbol, sub? }`. `as.symbol` must equal `solveFor`.
- `kind: define`, `expr`, `latex`, `as`: geometry or bookkeeping only (areas, ratios of a uniform ramp…), never physics.

`questions` point to a local quantity (`answer`), with `hints`, `tolerance`, `magnitude`, and `mistakes` (expressions of typical wrong answers with a targeted message). Problem kinds: `direct, inverse, multi-law, estimation, real-case, historical`.

## Labs (`src/labs/`)

Add metadata to `registry.ts` (`uses` = registered equations), a component, and an entry in `index.tsx`. Compute with `solveEquation(content.equation.get(id), unknown, values)`. Start with a `Predict` question. Tier `instant` for JS, `notebook` for Pyodide.
