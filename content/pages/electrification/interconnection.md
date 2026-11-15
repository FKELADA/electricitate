---
title: Interconnected grids
type: phenomenon
part: electrification
year: 1930
summary: Joining separate grids into one synchronous system shares reserves and smooths demand, and ties every machine to a single frequency. A generator trip in one country is felt, within seconds, in all.
prerequisites: [transmission-lines, swing-equation]
links:
  - { to: transmission-lines, type: derives-from, note: tie lines are what join the areas }
  - { to: transmission-network, type: used-in }
  - { to: system-operators, type: related, note: who runs the interconnected system }
  - { to: swing-equation, type: derives-from, note: the common frequency follows the sum of all machines }
  - { to: small-signal-stability, type: related, note: inter-area oscillations }
  - { to: frequency-control, type: prerequisite-for }
  - { to: early-power-systems, type: related, note: isolated local grids came first }
  - { to: major-blackouts, type: explains, note: disturbances propagate across tie lines }
equations: [rocof]
problems: [rocof-loss-of-plant]
---

## Story

The first power stations of the 1880s each served a few streets (see [[early-power-systems]]). As networks grew, neighbouring utilities began to link them. The reasons were practical: a utility with a broken-down generator could be helped by its neighbour, a large unit could be built once instead of twice, and a region with hydropower could supply a region with thermal plants and vice versa.

In the 1920s and 1930s, interconnections across regions and countries became common, and in the years around 1930 the idea of a national, then continental, grid took hold. <!-- verify: the date 1930 as the key year; e.g. the British "National Grid" (Grid Scheme) legislation of 1926 and first operation in 1933, the German Reich network of the late 1920s -->  After the Second World War, Western European countries decided to operate their systems together. The UCPTE (Union for the Coordination of the Production and Transmission of Electricity) was founded in 1951 to coordinate the exchange across borders. <!-- checked (fact-check):  UCPTE founding year 1951 -->  Its successor responsibilities passed to ENTSO-E, the European association of transmission system operators, founded in 2008 and operational in 2009. <!-- checked (fact-check):  UCPTE renamed UCTE in 1999 and merged into ENTSO-E in 2009; ENTSO-E established December 2008 -->  See [[system-operators]].

## Formalisation

**Why interconnect.** Three arguments recur.

- *Shared reserves.* Every system needs spare capacity to cover the loss of its largest unit. Linked areas can share it, so each needs less than if it stood alone.
- *Economy.* Cheap generation in one area can serve demand in another, and larger markets use the cheapest plants first.
- *Smoothing.* Demand peaks at slightly different times in different regions, and wind or solar output that is low in one place may be high in another. The larger the area, the smaller the relative variation of demand minus renewables.

**Synchronous areas.** A set of AC grids connected without converters forms a synchronous area: all of its generators rotate in step and share the same electrical frequency. The main synchronous areas in the world are Continental Europe (50 Hz, from Portugal and Spain to Poland, the Balkans and, since 2025, the Baltic states), the Nordic area, Great Britain, and Ireland with Northern Ireland, all in Europe and all separate from each other; and in North America the Eastern Interconnection, the Western Interconnection and ERCOT (Texas), plus Québec, at 60 Hz. <!-- checked (fact-check):  the list of synchronous areas, frequencies, and the date of the synchronisation of the Baltic states with Continental Europe (February 2025) -->  Areas can be joined by [[hvdc]] links, which exchange power without tying the frequencies together.

**Frequency is a common signal.** In a synchronous area, the rotors of all the machines are locked together by the electrical network: this is the picture of the [[swing-equation]]. If the mechanical power delivered by the turbines equals the electrical power drawn by the loads (plus losses), the speed is constant and the frequency stays at its nominal value. If it does not, the stored kinetic energy of all the rotating machines is the buffer, and the frequency changes at a rate that depends on the imbalance and on the total inertia:

:::equation rocof

Here {{sym:frequencyRate}} is the rate of change of frequency, {{sym:powerImbalance}} the power imbalance, {{sym:inertiaConstant}} the inertia constant of the area and {{sym:apparentPower}} its rated power. This rate is the same everywhere in the area, in the first moments, whichever machine was lost: the frequency is a single signal shared by all, and it tells every operator whether generation is short or in excess. The only difference between a small and a large grid is the size of $S$ and so how much the same loss is felt.

An illustrative case: a loss of 1% of the rated power in an area with an inertia constant of 5 s and a nominal frequency of 50 Hz gives about 0.05 Hz/s, so the frequency falls by 0.5 Hz in ten seconds if nothing reacts. In reality, generators with governors increase their output within seconds, and the frequency stabilises, which is the subject of [[frequency-control]].

For Continental Europe the design basis is a reference incident of 3 GW, the simultaneous loss of two large units, and the reserves are sized to contain the frequency deviation within given limits after it. <!-- verify: the 3 GW reference incident in Continental Europe (3000 MW) and the associated maximum instantaneous frequency deviation (800 mHz) and quasi-steady state deviation (200 mHz) -->  The same loss that is a minor event for the 50 Hz grid of the whole continent would be catastrophic for an isolated island grid, which is a reason why interconnection raises security. It is also the reason why low-inertia grids, with few rotating machines, are harder to operate.

**Inter-area oscillations.** The price of coupling machines is that they can oscillate against each other. Groups of generators in one region can swing against groups in another, through the tie lines that join them, at frequencies below 1 Hz (typically 0.1–0.8 Hz). These modes are poorly damped when the ties are long, weak and heavily loaded. The theory is that of [[small-signal-stability]]. A well-known case is the oscillation of the Continental European system at about 0.2 Hz, between the Iberian and the south-eastern parts. <!-- verify: Continental European inter-area modes, the 0.2 Hz east-west mode and the Iberian-Peninsula mode; cite a source or remove -->

## Toward the grid

A single event can cross borders. The disturbances of past [[major-blackouts]] spread along tie lines and split interconnected systems into islands, and the frequency of each island then drifted up or down according to its own balance. Operators therefore watch the flows on the ties between areas, keep reserves in each area, and agree on how fast power must be shed or added. Frequency measurement is the quickest way to know the balance of the whole area, and for that reason modern systems measure it at many points.

## Problems

:::problem rocof-loss-of-plant

## Sources

- ENTSO-E, *Continental Europe Synchronous Area Framework Agreement* and *Frequency Stability Evaluation Criteria for the Synchronous Zone of Continental Europe*. <!-- verify: exact title and year of these documents -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (frequency, inter-area modes).
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
