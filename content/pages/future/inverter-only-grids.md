---
title: "Grids without synchronous machines"
type: concept
part: future
summary: "In a grid made only of converters, four services that came free with the generators must be provided on purpose: inertia, synchronising torque, fault current and a voltage reference. Three of them can be done with grid-forming control and an energy source. The fault current, set by the semiconductors, is the hard one."
prerequisites: [grid-forming, low-inertia-grids]
links:
  - { to: grid-forming, type: derives-from, note: the requirement, not an option }
  - { to: low-inertia-grids, type: generalises, note: the limit case, no inertia at all from machines }
  - { to: microgrids, type: related, note: where it is done today }
  - { to: grid-following-forming, type: related }
  - { to: grid-following, type: related, note: cannot form a grid alone }
  - { to: converter-driven-stability, type: related, note: fast interactions between controls }
  - { to: synchronous-machine, type: related, note: the services to be replaced }
  - { to: synchronous-condensers, type: related, note: the machine that stays, without a turbine }
  - { to: protection, type: related, note: faults without fault current }
  - { to: battery-storage, type: used-in }
  - { to: black-start-restoration, type: related }
  - { to: frequency-stability, type: related }
  - { to: small-signal-stability, type: related }
  - { to: inertia-allocation, type: related, note: where to put the inertia }
  - { to: emt-vs-rms, type: related, note: phasor models are not enough }
equations: [rocof, virtual-inertia-droop, dc-link-time-constant, short-circuit-ratio, synchronizing-coefficient]
problems: [inverter-island-inertia]
---

## Story

**An old assumption.** Every power-system textbook before 2010 assumes that the grid is made of synchronous machines, and that the converters at its edge are small enough to be followers. The machines gave the grid its frequency, its voltage and its stiffness, without being asked. The question of this page is what remains if the machines go: a grid where, at some hours or all the time, **every source is a converter**.

**Where it is already done.** Small systems have gone first. On King Island, in Bass Strait, Hydro Tasmania ran wind, solar, a battery, a flywheel and diesel sets together, and for periods stopped the diesel altogether <!-- verify: King Island Renewable Energy Integration Project (Hydro Tasmania), about 2010; diesel-off operation, components and ratings --> . On Kauai, in Hawaii, the island utility has operated for periods on solar and batteries only <!-- verify: KIUC, Kauai, periods of operation without synchronous generators, with grid-forming battery inverters; dates --> . Larger grids have raised their limits step by step: Ireland and Northern Ireland allow instantaneous shares of non-synchronous generation of about three-quarters of demand, and aim higher <!-- verify: EirGrid DS3 programme, SNSP limit raised to 75 % (EirGrid, March 2022; the page should not say 2021) and target of 95 % --> ; South Australia has met all of its demand from wind and solar for short periods, with synchronous condensers installed to keep a minimum short-circuit level <!-- verify: South Australia reached 100 % of demand from wind and solar (including rooftop PV) around October 2021; synchronous condensers at Davenport and Robertstown (ElectraNet, 2021) --> ; and Great Britain's operator has set itself the goal of running the whole system carbon-free, at least for some hours, which means without gas-fired machines <!-- verify: NESO ambition of zero-carbon operation in 2025 --> . None of these large systems runs without *any* synchronous machine: a few units, or condensers, are kept for the services below. The research and field tests of the last years ask what it takes to remove them <!-- verify: U.S. DOE UNIFI consortium (2022) for grid-forming specifications; AEMO's engineering roadmap to 100 % renewables, 2022 -->.

:::figure fig-machine-services

## Formalisation

**1. Inertia.** After a loss of power the frequency moves at the rate of the swing relation:

:::equation rocof

With no machine, $H$ is what the converters' control and their energy source provide. A grid-forming converter shows an inertia through its power-measurement filter, {{eq:virtual-inertia-droop}} ([[grid-forming]]), but a filter is only a control law. Its own DC link holds a few milliseconds of rated power:

:::equation dc-link-time-constant

so the energy must come from behind: a battery, the rotor of a wind turbine, the headroom of a solar plant. The problem below sizes an island of 25 MVA: to keep the fall under 0.5 Hz/s after a loss of 3 MW, the units must together show $H = 6$ s, a filter of about 0.33 Hz and an energy of 18 MJ. A small price in cells, if the converters are big enough to deliver it (see [[battery-storage]]).

:::figure fig-island-rocof

**2. Synchronising torque.** Two machines stay in step because of the slope of their power-angle curve: if a rotor drifts ahead, the electrical power it delivers rises, and brakes it back ([[small-signal-stability]]). That slope is:

:::equation synchronizing-coefficient

It comes from the physics of the machine and its reactance. A converter has no rotor and no physical angle to hold; its angle is whatever its control integrates. A droop makes it behave in the same way, since the frequency is lowered when the power rises and the angle is the integral of the frequency, so that the same feedback appears: the unit keeps in step because its control law says so. This is a property to be *designed* and *tested*, and its bandwidth must be well below that of the voltage and current loops under it ([[converter-driven-stability]]). The thesis of F. Kelada shows that when several grid-forming units are close to one another, high droops can produce slow, poorly damped oscillations between them.

:::figure thesis-gfl-gfm-sources

**3. Fault current.** A synchronous machine gives five to eight times its rating in a short circuit, for a fraction of a second, with no control. A converter's semiconductors tolerate only about 1.1 to 1.5 times, and so the fault current of an all-inverter grid is of the order of the load current <!-- verify: converter short-circuit current about 1.1–1.5 pu; synchronous machine 5–8 pu --> . The short-circuit ratio of a point, {{eq:short-circuit-ratio}}, would then be at most about 1 to 1.5 for the whole fleet, since the short-circuit power is only that of the converters' current limits; a grid-following plant needs 2 to 3 or more. Protection that waits for a large current does not see faults any more ([[protection]]). Operators call this **system strength** and now put a minimum on it <!-- verify: AEMO "system strength" requirements and the minimum fault levels in the National Electricity Market, 2022 --> ; the solutions are synchronous condensers ([[synchronous-condensers]]), oversized converters, and protection based on voltage, on direction, on communication or on differential principles.

**4. A voltage reference.** A grid-following converter ([[grid-following]]) needs a voltage to follow, which its PLL measures. If no unit forms one, nothing is left to follow. At least some units must be grid-forming; how many depends on the grid. Studies suggest a share of the order of a few tens of percent of the converter capacity, spread so that no weak point depends on a distant unit <!-- verify: studies of the minimum share of grid-forming converters (NREL, ESIG 2022, AEMO), commonly cited from 20 to 40 % --> , but the answer is a question of the network and not a number.

**Time scales.** Without the slow dynamics of rotors, the dynamics that remain are those of controls, tens of milliseconds to a second, and they overlap with each other. A phasor model, which assumes the network is in a quasi-steady state, can miss interactions that appear in the electromagnetic transient domain ([[emt-vs-rms]]).

:::figure thesis-dynamics-timescales

## Orders of magnitude

Converter current in a fault: 1.1 to 1.5 times rating, against 5 to 8 for a machine. DC-link energy: about 3 ms of rated power, against 2 to 9 s for a rotor. Inertia requirement for an island: a few seconds, so energy of a few seconds of the largest credible loss. Droop 2 to 5 %. Voltage loop of tens of hertz and current loops of hundreds, so a separation of about ten between loops.

## Toward the grid

**A hybrid for a long time.** The realistic path is not a step from machines to none, but a long mix, in which the share of converters at any hour rises and synchronous machines, and the synchronous condensers that replace them, hold a shrinking but essential role. What a grid code can do is to say what must be *provided*, inertia, fault current, a reference, and let any technology compete to provide it ([[grid-following-forming]], [[inertia-allocation]]).

**The next question.** If the services of machines can be replaced one by one, the grid of the future is no longer a set of machines tied by physics, but a set of software tied by agreement: tuned, tested and updated. That asks for common models, EMT-capable simulation, verified behaviour under fault, and, for a very large system, for the answer to a question not yet settled in practice: what happens at a system the size of a continent when the last machine is gone? See [[low-inertia-grids]] and [[microgrids]], where the first answers are found.

## Problems

:::problem inverter-island-inertia

## Sources

- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065.
- B. Kroposki et al., "Achieving a 100% renewable grid: operating electric power systems with extremely high levels of variable renewable energy", *IEEE Power and Energy Magazine*, 15(2), 2017.
- Energy Systems Integration Group, *Grid-Forming Technology in Energy Systems Integration*, 2022.
- AEMO, *Engineering Roadmap to 100% Renewables*, 2022. <!-- verify: title and year -->
- J. Matevosyan et al., "Grid-forming inverters: are they the key for high renewable penetration?", *IEEE Power and Energy Magazine*, 17(6), 2019.
- R. Rosso, X. Wang, M. Liserre, X. Lu, S. Engelken, "Grid-forming converters: control approaches, grid-synchronization, and future trends: a review", *IEEE Open Journal of Industry Applications*, 2, 2021.
