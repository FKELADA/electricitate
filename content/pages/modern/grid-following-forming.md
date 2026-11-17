---
title: Grid-following versus grid-forming
type: concept
part: modern
summary: "An inverter can behave as a current source that follows the grid's voltage, or as a voltage source that sets it. The first needs a strong grid to lean on; the second can help build one. This page compares them; each has its own page."
prerequisites: [converters, synchronous-machine]
links:
  - { to: converters, type: derives-from, note: the power stage is the same in both modes }
  - { to: grid-following, type: generalises, note: the current-source mode in detail }
  - { to: grid-forming, type: generalises, note: the voltage-source mode in detail }
  - { to: synchronous-machine, type: related, note: grid-forming control imitates its behaviour }
  - { to: excitation-and-governors, type: related, note: droop, as in a governor }
  - { to: low-inertia-grids, type: related, note: where grid-forming matters most }
  - { to: converter-driven-stability, type: prerequisite-for }
  - { to: frequency-stability, type: related }
  - { to: park-transform, type: used-in, note: control is written in the rotating dq frame }
  - { to: battery-storage, type: used-in }
  - { to: wind-power, type: used-in }
  - { to: photovoltaics, type: used-in }
equations: [short-circuit-ratio, virtual-inertia-droop, rocof]
---

## Story

**Two ways to connect a converter.** A converter that links a solar farm, a battery or a wind turbine to the grid has to decide what it is, electrically. There are two answers.

A **[[grid-following]]** converter behaves as a controlled *current source*. It measures the voltage at its terminals, finds its phase with a phase-locked loop, and injects a current at the right angle to it. It needs a voltage to follow.

A **[[grid-forming]]** converter behaves as a *voltage source* behind an impedance. It makes its own voltage, with its own frequency and angle, and lets the current be whatever the network demands. This is what a synchronous generator does, and it is why the old grid worked without anyone writing down the idea.

:::figure fig-gfl-gfm

Almost every converter on the grid today is grid-following. It was the simpler choice, and when converters were a few percent of the generation it was a sound one: the synchronous machines supplied the voltage, the frequency and the strength, and the converters injected their power on top. When converters supply most of the energy at some hours, someone has to provide the voltage reference, and a current source cannot. Grid-forming control is the answer studied since the 2000s and written into grid codes since the early 2020s.

## Formalisation

**The two equivalent circuits.** During a transient, a grid-following converter keeps its current phasor: it is a Norton equivalent. A grid-forming converter keeps its voltage phasor: a Thévenin equivalent. In steady state, with the controls settled, both can be drawn either way.

:::figure thesis-gfl-gfm-sources

**What each assumes.** The comparison below, from the thesis by F. Kelada, puts the difference in one line: the grid-following converter assumes a stiff *AC* side (a voltage to follow), the grid-forming one a stiff *DC* side (energy to draw on). Each mode is only as good as the assumption it rests on.

:::figure thesis-gfl-vs-gfm-table

**Side by side.**

| | Grid-following | Grid-forming |
|---|---|---|
| Seen from the grid | Current source (Norton) | Voltage source (Thévenin) |
| Angle from | A PLL measuring the grid voltage | A power or energy balance (droop, VSM, dVOC, matching) |
| First reaction to a frequency change | None until measured, then by control (tens to hundreds of ms) | Immediate, through the angle, as a rotor |
| Weak grid (low {{sym:shortCircuitRatio}}) | Loops interact with the grid impedance; studies needed below about 3 | Supports the voltage; works at lower ratios, with its own slow interactions |
| Fault current | Clipped near rated current, easy to control | Limited by a virtual impedance or a current limiter; resynchronisation to manage |
| Inertia | Only synthetic, after measurement | Emulated, {{eq:virtual-inertia-droop}}, if energy is available behind the DC link |
| Black start, islands | No | Yes |
| Maturity | Decades, everywhere | Growing quickly; first large plants since about 2020 |

**Strength.** The short-circuit ratio summarises how stiff the grid is at the point of connection:

:::equation short-circuit-ratio

A grid-following converter connected where the ratio is low can be driven into instability by its own PLL; a grid-forming one contributes to the stiffness instead of drawing on it.

**Inertia.** After a loss of generation, the first seconds are governed by {{eq:rocof}}. A grid-forming converter responds in its first milliseconds to the change of its angle, and gives or takes power in proportion to the rate of change. A grid-following converter with a *synthetic inertia* function measures the frequency first, then reacts. Both need energy: a battery has plenty, a solar plant only the margin it keeps below its available power.

## Toward the grid

**Not one or the other.** Grids will be hybrid for decades: synchronous machines, grid-following plants and grid-forming plants side by side. The questions that planners now ask are how much grid-forming capability is needed, where it should be placed, and how its parameters should be set so that the units do not interact badly with one another, since several grid-forming units close together can produce slow oscillations between them. Grid codes therefore specify behaviour (response to phase jumps, frequency ramps, voltage steps, equivalent inertia and damping) rather than a control structure.

**Where each fits.** Grid-following remains the right choice for most solar and wind plants on a strong grid, where it is cheap, precise and well understood. Grid-forming is first required of storage and HVDC converters, then of plants at weak points, and of any system that must run with few or no synchronous machines: islands, microgrids, and large grids at their sunniest and windiest hours. See [[low-inertia-grids]] and [[converter-driven-stability]].

## Sources

- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (figures and comparison table reproduced from it).
- J. Rocabert, A. Luna, F. Blaabjerg, P. Rodríguez, "Control of power converters in AC microgrids", *IEEE Transactions on Power Electronics*, 27(11), 2012.
- R. Rosso, X. Wang, M. Liserre, X. Lu, S. Engelken, "Grid-forming converters: control approaches, grid-synchronization, and future trends: a review", *IEEE Open Journal of Industry Applications*, 2, 2021.
- Energy Systems Integration Group (ESIG), *Grid-Forming Technology in Energy Systems Integration*, 2022.
- N. Hatziargyriou et al., "Definition and classification of power system stability, revisited and extended", *IEEE Transactions on Power Systems*, 36(4), 2021.
