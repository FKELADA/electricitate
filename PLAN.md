# Plan

Working title: **Electricity: From Amber to the Modern Grid**

Decided 2026-11-16: the book is the linear edition of Encyclopedia Electricitate. It follows the encyclopedia's four parts and its content; the order is adapted for continuous reading. The exact chapter list and the pages each chapter adapts are in [book.yaml](book.yaml). This file records the reasoning. (The earlier French plan, with its 23 chapters and the Iberian blackout prologue and epilogue, is in git history.)

Audience: a scientifically literate reader (first-year university or curious engineer) who wants to see, equation by equation, how the laws of electromagnetism become the models grid operators use today. The story can be read without the derivations, and the derivations are complete without the story.

## Principles

1. **Two threads.** A historical thread (who, when, against whom) and a mathematical thread in which each equation is derived from earlier ones. When chronology and logic diverge, the book follows logic and says so.
2. **One source.** Equations, symbols, derivations, worked problems and figures come from the encyclopedia's registries (`tools/export.mjs`). A law met historically before its ancestors (Coulomb, Biot–Savart, continuity) is stated as an experimental law, then derived once Maxwell's equations are in place.
3. **Historical rigour.** No invented quotes or anecdotes. Legends are flagged as legends.

## Structure (27 chapters)

**Part I · Genesis** (Antiquity–1890)
1. Amber and lodestone
2. Measuring a force
3. The pile and the current
4. Ørsted's needle and Ampère's currents
5. Ohm and Joule
6. Faraday and induction
7. Maxwell's synthesis

Ohm and Joule move here from the encyclopedia's Part II: they need only current, and Faraday's chapter uses them.

**Part II · Electrification** (1820–1960)
8. Kirchhoff and circuits in time
9. Heaviside and the telegraph
10. Dynamos and motors
11. The war of the currents
12. Complex numbers and phasors
13. The rotating field and three-phase power
14. Lines and networks
15. Fortescue and Park
16. The synchronous machine and the swing equation
17. Stability
18. Interconnected grids

Heaviside moves here from Part I: the telegrapher's equations are built on Kirchhoff and on inductance and capacitance. Phasors (Steinmetz, 1893) come before three-phase (1888–1891) because three-phase maths needs them.

**Part III · Our time.** 19 How a grid is built today. Then the stubs, until the encyclopedia pages exist: 20 Power electronics and HVDC, 21 Wind, sun and storage, 22 Grids without inertia, 23 Protection and the digital substation, 24 Major blackouts.

**Part IV · The future.** Stubs: 25 Intelligence and security, 26 Beyond the wire, 27 An all-electric world.

**Appendices.** A Toolbox (mechanics, energy, angular frequency), B Units and notation (generated), C Timeline (generated).

## Writing order

1. Chapters 1–19, adapted from the written encyclopedia pages (`writer` agents from the packs, reviewed in the main session).
2. Figures: export the encyclopedia's SVG drawings to PDF for the book.
3. Parts III and IV, as the encyclopedia pages are written.
4. Open questions for Fadi: the prologue and epilogue (the 28 April 2025 Iberian blackout) of the earlier plan could return once the "Major blackouts" page exists; a personal preface paragraph; `notebook` boxes.
