---
title: Major blackouts
type: event
part: modern
summary: "A tour of the large blackouts since 1965: how each one started, which stability limit it crossed, and the few lessons that keep coming back."
prerequisites: [stability-classification]
links:
  - { to: transient-stability, type: explains, note: loss of synchronism }
  - { to: voltage-stability, type: explains, note: voltage collapse }
  - { to: frequency-stability, type: explains, note: frequency collapse }
  - { to: stability-classification, type: related }
  - { to: protection, type: related, note: settings and breaker failures }
  - { to: pmu-wams, type: led-to, note: wide-area monitoring }
  - { to: system-operators, type: related, note: coordination between operators }
  - { to: low-inertia-grids, type: related }
  - { to: iberian-blackout-2025, type: led-to }
  - { to: frequency-control, type: related, note: under-frequency load shedding }
labs: [fault-clearing, pv-curve]
---

## What happened

**Why a list.** A large blackout is rare and is never caused by one thing. It is a chain: an initial event the system should have survived, a weakness found or created by the conditions of the day, and a cascade that no one stopped in time. The value of the list is in the pattern. Before the list, a short typology.

**How a grid collapses.** The classification of [[stability-classification]] gives the vocabulary, and each type has a lab and a page here.

:::figure fig-blackout-timeline

:::figure fig-stability-tree

- **Cascading overloads.** One line trips, its flow moves to the neighbours, one of them overloads and trips in turn, and so on. The mechanism is thermal and slow at first (minutes), and fast at the end. Protection does what it was told to do, and that is the problem.
- **Voltage collapse.** The grid cannot supply the reactive power the loads and lines need, so voltages fall, motors stall, more current flows, and voltage falls further. The P–V curve and its nose, in the lab below, show how the margin disappears; see [[voltage-stability]].
- **Loss of synchronism.** Generators in one area swing against those in another and cannot be pulled back. This depends on how long a fault lasts, as the critical clearing time in the other lab shows; see [[transient-stability]].
- **Frequency collapse.** The generation lost is more than the system can make up with its reserves, and the frequency falls through the thresholds where load, and then generating units, are disconnected; see [[frequency-stability]].
- **Extreme weather and fuel.** Storms, heat waves and cold waves can strike generation, lines and demand at once, outside the assumptions of the usual N−1 planning.

:::lab fault-clearing

:::lab pv-curve

## The events, in order

**Northeast United States and Canada, 9 November 1965.** A protective relay on one line from the Niagara area was set to trip at a current within the line's normal loading, and tripped it. The flow moved to the other lines, which tripped in turn, and the cascade left a very large area without power <!-- verify: 1965 blackout: relay setting on a line of the Ontario/Niagara system; extent of the outage and numbers of people affected -->. *Lesson*: a protection setting is a part of the system's design and must be checked against the loading it will see.

**New York, 13 July 1977.** A sequence of lightning strikes on lines, with breakers that did not operate as expected, led to overloads and a loss of generation. The city lost power <!-- verify: New York 13 July 1977: sequence of lightning faults, stuck breaker, loss of the Con Edison system; duration of the outage -->. *Lesson*: breaker failure and reclosing, and the operators' ability to shed load in time to save the city, matter as much as the first event.

**France, 19 December 1978.** On a cold working day with high demand, a heavily loaded line tripped on overload. Without enough reactive power in the east and the north, voltages fell, other lines tripped, and finally the east of the country separated from the grid and a large part of the country lost supply <!-- verify: France 19 December 1978: line overload trip, voltage collapse, separation of the grid, duration and amount of load lost -->. The incident was a voltage collapse of the classic form (see [[voltage-stability]]) and is the origin of the hierarchical voltage control set up by EDF afterwards <!-- verify: link between the 1978 incident and EDF's secondary voltage control; anchors give the control as in France from the late 1970s -->. *Lesson*: voltage needs a plan as well as frequency.

**Western North America, 10 August 1996.** A growing inter-area oscillation of about 0.25 Hz, with hot weather, heavily loaded lines, and a number of line trips <!-- verify: WSCC 10 August 1996: oscillation of about 0.25 Hz, and the line outages preceding it --> led to the separation of the grid into islands. *Lesson*: damping must be monitored in operation, not only calculated in planning (see [[small-signal-stability]]).

**North America, 14 August 2003.** In Ohio, a few lines sagged into trees and tripped while loaded. At the same time, the alarm software in a control centre had stopped working and operators lacked the picture, and the neighbouring operators were not informed <!-- verify: 2003 blackout: alarm and logging software failure at FirstEnergy; line contacts with trees in Ohio; role of MISO --> . As the flows moved, lines tripped on zone 3 distance relays that took the load for a fault (see [[protection]]), and the cascade took about 50 million people off supply <!-- verify: about 50 million people in the US and Canada --> . *Lessons*: situational awareness, vegetation management, review of zone 3 settings and the beginning of mandatory reliability standards and of synchrophasor monitoring ([[pmu-wams]]) <!-- verify: US Energy Policy Act 2005 mandatory reliability standards -->.

**Italy, 28 September 2003.** Italy was importing a large share of its demand. A line from Switzerland tripped after touching a tree, and other lines overloaded and tripped in turn. The connection lost its synchronism and Italy separated from the continent; the generation in Italy did not match its demand, the frequency fell, and the country blacked out <!-- verify: Italy 28 September 2003: Swiss line tripped (tree contact), cascade, loss of synchronism, frequency collapse; duration --> . *Lesson*: a heavily importing area depends on its ties, and the plan for the case where they trip must be ready.

**Continental Europe, 4 November 2006.** A line over the river Ems in Germany was switched off on purpose, for a ship to pass, and the operators had not checked the consequence well enough <!-- verify: 4 November 2006: planned disconnection of a 380 kV line over the Ems; insufficient N−1 check and coordination --> . Lines overloaded and tripped, and the synchronous area split in three parts, with a large power deficit in the west and a surplus in the north-east. Under-frequency load shedding in the deficit area and the reduction of generation in the surplus area restored the balance, and the system was resynchronised within a short time <!-- verify: duration and extent of the 2006 split; load shed in the western area; time to resynchronise --> . *Lessons*: coordination between operators of different countries, and the value of the automatic defence plan.

**India, 30–31 July 2012.** Two days in a row, the northern grid, and then the northern, eastern and north-eastern grids, collapsed. Heavy flows on weak interconnections, low frequency and a lack of frequency discipline were the context <!-- verify: India 30–31 July 2012: overdrawing by states, tripping of 400 kV Bina–Gwalior line, and the loss of the northern, eastern and north-eastern regions --> . The number of people affected was larger than 600 million <!-- verify: more than 600 million people in the second event --> . *Lesson*: discipline of the participants and a good defence plan.

**South Australia, 28 September 2016.** Storms brought down transmission towers, and several faults occurred within a short time. A number of wind farms reduced their output after a series of faults, because of settings in their control, and the power import over the interconnector grew, and tripped on its own protection. The island, with its high share of wind, lost synchronism with the rest and the frequency fell faster than the load shedding could act <!-- verify: South Australia 2016: tower failures, wind-farm ride-through settings (consecutive voltage dips), Heywood interconnector trip, RoCoF; AEMO final report 2017 --> . *Lesson*: converter plants must ride through faults, and low inertia makes the time to act short ([[low-inertia-grids]]).

**Great Britain, 9 August 2019.** A lightning strike caused a line fault. In the next moments a gas plant and an offshore wind farm both disconnected, which was more than the reserve secured against, and the frequency fell to about 48.8 Hz <!-- verify: GB 9 August 2019: Little Barford and Hornsea disconnected after the lightning strike; frequency about 48.8 Hz --> . Low-frequency demand disconnection operated and about 1.1 million customers lost supply <!-- verify: about 1.1 million customers --> . *Lesson*: the largest loss to cover can be two unrelated plants triggered by the same event, and the settings of plants matter.

**Texas, February 2021 (winter storm Uri).** The storm brought extreme cold. Gas production and plants of all types froze, and demand rose, and operators had to shed load for days to stop the frequency from falling <!-- verify: Texas February 2021: widespread generator outages in the cold, extent and duration of load shedding, number of customers, deaths — do not add figures without sources --> . *Lesson*: not a cascade of the network but a failure of fuel and of plants beyond N−1; adequacy under extreme weather, and the winterisation of plants.

**Iberian Peninsula, 28 April 2025.** Treated on its own page, [[iberian-blackout-2025]].

## Why: the recurring lessons

**Situational awareness.** In 2003 and in several others, operators did not know the state of the system. State estimation, alarms and wide-area monitoring are the answer.

**Vegetation.** Trees under or near lines are the starting point of two of the events above. A line that sags from heating touches a tree it cleared when cold.

**Protection settings.** Relays set for the day-to-day network can contribute to the cascade, as zone 3 relays did in 2003, and as a relay set too low did in 1965.

**Coordination between operators.** Disturbances cross borders and control areas faster than the phone calls. The 2006 split led to better coordination and to a joint framework for the operation of the European grid.

**Defence plans.** Automatic measures reduce the blackout to a smaller event: *under-frequency load shedding* (stages of load disconnected at preset frequencies), *controlled islanding* (cutting the system on purpose into parts that can survive), tripping of generation in surplus areas, and *emergency voltage control*.

**Restoration and black start.** After a blackout the system is rebuilt from the bottom. A *black-start* unit (a hydro plant, a gas turbine with a diesel engine) can start without a supply from the grid, then energise a line to a bigger plant, which then picks up the load step by step, so that frequency and voltage stay within limits. Inrush currents, voltage rise on lightly loaded lines (see [[transmission-lines]]) and the cold-load pickup limit the speed. A restoration takes hours to days. The plan for it must be written and exercised.

## Sources

- P. Kundur et al., "Definition and classification of power system stability", *IEEE Trans. Power Systems* 19(3), 2004.
- U.S.–Canada Power System Outage Task Force, *Final Report on the August 14, 2003 Blackout in the United States and Canada*, 2004.
- UCTE, *Final Report: System Disturbance on 4 November 2006*, 2007.
- AEMO, *Black System South Australia 28 September 2016: final report*, 2017.
- National Grid ESO / Ofgem, reports on the power outage of 9 August 2019.
- G. Andersson et al., "Causes of the 2003 major grid blackouts in North America and Europe, and recommended means to improve system dynamic performance", *IEEE Trans. Power Systems* 20(4), 2005.
- T. Van Cutsem and C. Vournas, *Voltage Stability of Electric Power Systems*, Springer, 1998.
