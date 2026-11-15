# Encyclopedia Electricitate

An encyclopedia of electricity in a new format: a web of ideas you can touch.

- **A graph of typed relations.** Every page (person, event, concept, law, device, method) is a node; links say *how* ideas relate: derives from, prerequisite for, led to, used in… The constellation lays them out from Genesis to the Future, and the path finder answers "how do I get from Coulomb's law to wireless power?".
- **One registry of equations, one notation.** Every equation is written once, with symbols from a single notation table, and traced back to the canonical law it is developed from. The build checks dimensional consistency and every solved form.
- **Worked problems with live numbers.** Textbook-style problems where each step solves a registered equation. Change a value in the statement and the solution follows; draw new values to practise.
- **Labs.** Instant interactive experiments, and real Python notebooks running in the browser (Pyodide).

Four parts: **I · Genesis** (the beginnings), **II · Electrification** (the first networks and circuit theory), **III · Our time** (power electronics, renewables, modern grids), **IV · The future** (AI, cyber-security, wireless power, quantum computing).

The pilot is the Faraday cluster: induction, flux, Lenz, Henry, inductance, RL and RLC circuits.

## Run it

```sh
npm ci
npm run dev     # http://localhost:5206
npm test        # content rules + render smoke test
npm run build
```

Writing content: see [docs/AUTHORING.md](docs/AUTHORING.md).
