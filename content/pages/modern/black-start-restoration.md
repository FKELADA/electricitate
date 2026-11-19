---
title: "Black start and grid restoration"
type: method
part: modern
summary: "After a total blackout nothing can start by itself: power stations need power to start. Restoration begins with a few units that can, builds a skeleton network from them, and adds loads in small blocks, because every step brings its own physics: line charging, transformer inrush, frequency dips and the synchronisation of islands."
prerequisites: [frequency-stability, line-models]
links:
  - { to: major-blackouts, type: related, note: restoration follows each of them }
  - { to: iberian-blackout-2025, type: related, note: top-down and bottom-up restoration, 2025 }
  - { to: hydropower, type: used-in, note: the classic black-start source }
  - { to: grid-forming, type: related, note: batteries and converters that can energise a dead grid }
  - { to: battery-storage, type: used-in }
  - { to: line-models, type: derives-from, note: charging power and the Ferranti rise }
  - { to: excitation-and-governors, type: derives-from, note: droop sets how big a block a unit can take }
  - { to: thermal-power-plants, type: related, note: steam units need hours, and power for their own auxiliaries }
  - { to: nuclear-power, type: related, note: needs outside supply for cooling }
  - { to: transformer, type: related, note: inrush when energised }
  - { to: voltage-control, type: related }
  - { to: frequency-stability, type: related }
  - { to: low-inertia-grids, type: related, note: a small island has little inertia }
  - { to: microgrids, type: related, note: a microgrid is a small restoration island }
  - { to: pmu-wams, type: related, note: synchronisation and observability }
  - { to: interconnection, type: related, note: support from the neighbours }
  - { to: system-operators, type: used-in }
equations: [line-charging-power, ferranti-effect, governor-droop, rocof, power-transfer]
problems: [black-start-line-energising, black-start-load-pickup]
---

## Story

**A grid that has to start from nothing.** A power station needs electricity to run: pumps, fans, control systems, the excitation of the generator, the motors that open the gates of a dam. When the whole grid is down, the stations that are still intact are stuck, each waiting for a neighbour. Restoration needs a way out of that circle. A **black-start unit** is a plant that can start without any outside supply and energise a dead network part by part. The ENTSO-E network code on emergency and restoration, in force since 2017, makes operators of each country identify them and plan the sequence <!-- checked (fact-check): Commission Regulation (EU) 2017/2196, network code on electricity emergency and restoration, in force December 2017; "black start" definition -->.

**Who can start alone.** *Hydro plants* are the classic answer: a small battery or diesel set opens the gates and water does the rest, so a unit can be turning and exciting within minutes ([[hydropower]]). *Gas turbines* and *diesel sets* start from their own batteries or small diesel engines. *Steam plants*, coal, gas or nuclear, cannot: their auxiliaries need tens of megawatts, which is a few percent of the plant's rating <!-- verify: auxiliary consumption of a large steam unit, about 5–8 % of its output, tens of MW --> , and a unit that tripped hot restarts more easily than one that cooled for many hours. A nuclear plant, in particular, needs an outside supply to cool its reactor safely: after the Iberian blackout, the first goal was to bring external supply back to all the Spanish ones, achieved within about two and a half hours ([[iberian-blackout-2025]]). *Batteries*, with grid-forming inverters ([[grid-forming]]), are the new members of the family: they start in milliseconds, need no fuel and no water, and have begun to be contracted as black-start services in Great Britain and Australia <!-- verify: first commercial black-start services from grid-forming batteries (e.g. Great Britain under National Grid ESO's procurement, Australia) and the dates --> . The Distributed ReStart project in Great Britain (2020 to 2022) tested restoration from wind, solar, batteries and small hydro connected to distribution networks <!-- verify: National Grid ESO, SP Energy Networks and SSEN "Distributed ReStart" project, 2020–2022, results and partners -->.

**Two directions.** *Bottom-up* restoration starts from black-start units and builds islands that grow until they are joined. *Top-down* restoration starts from a healthy neighbouring grid, which energises the tie lines and gives the first load. Both were used in 2003 in Italy, after the country lost its connections to the continent and the frequency collapsed on 28 September <!-- checked (fact-check): Italy blackout 28 September 2003, loss of the Swiss line, separation from the continent --> (see [[major-blackouts]]): lines from the neighbouring countries were re-energised and Italian plants restarted, and supply was back within the day <!-- checked (fact-check): Italy 2003 restoration both top-down from the neighbours and bottom-up, supply restored within about a day (UCTE final report) -->, and in Spain and Portugal in 2025: lines from France and Morocco were energised within an hour or two, while hydro and gas plants started their islands, several of which did not hold. By the final report's figures, Portugal's transmission grid was fully restored after about 12 hours and Spain's after about 16 ([[iberian-blackout-2025]]).

:::figure fig-restoration-sequence

:::figure fig-iberia-restoration

## Formalisation

**Skeleton network.** The plan is a sequence, written in advance: start the unit, energise a *cranking path* (a line, often 110 to 220 kV, with the least reactive power and the fewest transformers) to the auxiliaries of a large plant, restart that plant, extend the network, and only then pick up load. The skeleton is chosen for how few things can go wrong on it. Four physical limits then govern each step.

**1. Charging power and voltage rise.** An unloaded line or cable is a capacitor. It produces reactive power:

:::equation line-charging-power

about 0.6 Mvar per kilometre at 400 kV for an overhead line, ten times that or more for a cable ([[line-models]]). A lone generator must absorb it, and a machine can only absorb reactive power in a limited, under-excited range. Besides, the voltage at the open end of a line is higher than at the sending end:

:::equation ferranti-effect

:::figure fig-ferranti-profile

the rise is about 2 % on a 200 km line (2.4 % for the line of the problem below) and 10 % at 400 km. Restoration plans energise short sections first, keep shunt reactors connected, and add the load as soon as possible, because a load absorbs the reactive power the lines produce. This is the same physics that drove the voltages up in Iberia in 2025.

**2. Inrush of transformers.** Closing a breaker on a transformer can make its core saturate for the first cycles, and the magnetising current then reaches several times the rated current, with a strong second harmonic, and decays over seconds <!-- verify: transformer inrush peak of 5–10 times rated current, decaying in seconds, rich in second harmonic -->. From a strong grid it is a nuisance; from a single generator it distorts the voltage, can trip protections and can excite resonances ([[harmonics]]). Remedies: energise from the low-voltage side where the source is, controlled closing at a chosen point on the wave, and for converter sources a *soft energisation*, ramping the voltage up from zero so that the flux builds up slowly. A converter, limited to about 1.1 to 1.5 times its rating ([[grid-forming]]), cannot deliver the inrush that a machine does.

**3. Load blocks.** A small island has little inertia and a limited governor reserve. A block of load causes a settled frequency fall, from the droop of the unit,

:::equation governor-droop

and an initial rate of fall, from the swing relation:

:::equation rocof

:::figure fig-black-start-block

The first instants matter as much as the settled value; the problem below takes an assumed 50 MW gas turbine (60 MVA, $H = 3$ s) that can accept a block of 20 MW at a 5 % droop within a 1 Hz fall, and still sees 2.8 Hz/s at the instant of connection. Restoration therefore uses blocks of a few percent to some tens of percent of the largest unit's rating, and waits between them. **Cold-load pickup** adds a difficulty: after hours without supply, thermostats, heat pumps and motors all start together and the demand is a multiple of the normal one <!-- verify: cold load pickup 2–3 times the normal demand, decaying over tens of minutes to hours -->.

**4. Synchronising islands.** Two islands energised separately have different frequencies and angles. Closing the breaker that joins them forces them into step, and the power that flows is the one of {{eq:power-transfer}}, with $\delta$ the angle at closing: a large angle means a large surge. Synchronism-check relays allow the closure only within limits on the differences of voltage, frequency and angle, of the order of a few percent, 0.1 to 0.2 Hz and 10° to 20° <!-- verify: typical synchro-check settings: ΔU a few percent, Δf about 0.1–0.2 Hz, Δδ about 10–20° -->. PMUs show operators the angle between regions ([[pmu-wams]]).

## Orders of magnitude

A cranking power of 1 to a few MW to start a gas turbine or a hydro unit. Reactive power of lines, 0.6 Mvar/km at 400 kV, 3 Mvar/km for a 225 kV cable. Blocks of load of 5 to 30 % of the unit rating. Restoration times of an entire country: hours to a day or more; 12 and 16 hours for Portugal and Spain in 2025.

## Toward the grid

**Why it is harder now.** Fewer synchronous plants are online, so fewer can cheaply form a skeleton, and many of the sources that are available are small and spread over distribution networks, which the transmission operator cannot see well: the Iberian report noted exactly these limits in the observability of distribution grids and in voice communication ([[iberian-blackout-2025]]). Converters raise the other problems of a weak, low-inertia island ([[low-inertia-grids]]): their current limit, their control interactions ([[converter-driven-stability]]), their need for a grid-forming unit. The answer is to design for it: specify black-start capability for batteries and some renewable plants, rehearse restoration, and test the plan.

**Practice.** Operators test black-start units every year, and run exercises with their neighbours: a plan that has never been tried will not work on the day. A microgrid ([[microgrids]]) is a restoration island at small scale and a good place to learn the sequence.

## Problems

:::problem black-start-line-energising

:::problem black-start-load-pickup

## Sources

- M. M. Adibi (ed.), *Power System Restoration: Methodologies and Implementation Strategies*, IEEE Press, 2000.
- IEEE Task Force on Power System Restoration, "Power system restoration: a bibliography" and related papers, *IEEE Transactions on Power Systems*, 1980s–2000s. <!-- verify: exact references -->
- European Commission, Regulation (EU) 2017/2196 establishing a network code on electricity emergency and restoration, 2017.
- UCTE, *Final Report of the Investigation Committee on the 28 September 2003 Blackout in Italy*, 2004.
- ENTSO-E Expert Panel, *Grid Incident in Spain and Portugal on 28 April 2025: Final Report*, 20 March 2026 (restoration in section 1.5).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- National Grid ESO, *Distributed ReStart* project reports, 2020–2022. <!-- verify: title and dates -->
