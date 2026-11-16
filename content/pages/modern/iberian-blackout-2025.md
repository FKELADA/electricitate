---
title: The Iberian blackout, 28 April 2025
type: event
part: modern
year: 2025
summary: "On 28 April 2025 mainland Spain and Portugal lost supply within seconds, after overvoltages and generation disconnections. What the official reports establish, and what they leave open."
prerequisites: [major-blackouts]
links:
  - { to: major-blackouts, type: special-case-of }
  - { to: voltage-control, type: related, note: voltage plan and dynamic voltage control }
  - { to: low-inertia-grids, type: related }
  - { to: frequency-stability, type: related }
  - { to: voltage-stability, type: related }
  - { to: pmu-wams, type: related, note: recorded data used in the analysis }
  - { to: interconnection, type: related, note: the link with France }
  - { to: grid-following-forming, type: related }
equations: [shunt-voltage-step, rocof]
---

> **Caution on this page.** The event is recent, the investigations were still producing documents when this page was written, and the facts below are given as *the reports describe them*. Every figure and every claim is flagged for checking against the primary sources before publication. Where the reports do not say, this page says so.

## What happened

**The system that morning.** The Iberian peninsula is a quasi-island: it is joined to the rest of the European synchronous area mainly through France, with limited capacity compared with its size <!-- verify: capacity of the Spain–France interconnection, low relative to demand; the figure in the reports or ENTSO-E --> (including the HVDC INELFE link, see [[hvdc]]). On 28 April 2025, a spring day, according to the reports, demand was low and the share of solar power was high, so that a small number of conventional plants were on-line <!-- verify: demand level, solar share (percent), number of synchronous units connected at 12:00 and 12:30, per the Spanish government report (June 2025) -->. Fewer synchronous machines means less inertia (see {{eq:rocof}}) and fewer sources of voltage control that respond by themselves, which is the topic of [[low-inertia-grids]] and [[voltage-control]].

Spain's grid operator, Red Eléctrica (REE), and Portugal's, REN, run the voltage by a plan: some plants are scheduled to absorb or produce reactive power, with a target for the voltage at the nodes <!-- verify: Spanish voltage control procedure (P.O. 7.4) and the "reinforced" mode, per REE communications -->.

**The sequence, according to the reports.** The following is a summary of what the reports describe, not a derivation. All times are CEST.

1. *Oscillations earlier in the day.* According to the reports, oscillations of power and frequency were observed in the morning, with a frequency of the order of a hertz, and a slower one near 0.2 Hz, an inter-area mode of the kind described in [[small-signal-stability]] <!-- verify: oscillation frequencies and times (e.g. about 0.6 Hz local mode and 0.2 Hz inter-area mode) in the Spanish report and the ENTSO-E factual report -->. The operator took measures to reduce them, which, according to the reports, included changes to the operating configuration <!-- verify: what REE did before 12:00 (modes of operation, coupling of lines, reduced exchange) -->.
2. *Voltage rise.* Shortly before 12:33, voltages in the south of Spain rose, according to the reports <!-- verify: location and size of the voltage rise before the collapse -->. A rise of voltage is what happens when there is more reactive power produced or less absorbed than needed, and lightly loaded lines produce reactive power, the effect of the line capacitance (see [[transmission-lines]]).
3. *Disconnections.* Generating plants disconnected one after the other, some on overvoltage protection, and the loss of generation caused still higher voltage at some nodes, as the reports describe a cascade of disconnections <!-- verify: sequence, number and type of plants (solar, wind, conventional) and the MW lost in the seconds before the collapse -->. Each disconnection changes the reactive balance, and the change of voltage for a given reactive power is the step in {{eq:shunt-voltage-step}}: the weaker the grid (the lower its short-circuit power), the bigger the step.

:::equation shunt-voltage-step

4. *Loss of synchronism with France.* As the generation fell and the imports from France increased, the interconnection tripped, according to the reports, and the peninsula lost synchronism with the continent <!-- verify: tripping of the interconnection lines with France and the time; exact order versus the generation loss -->.
5. *Collapse.* The frequency of the peninsula fell, and the under-frequency load shedding did not prevent the collapse. Within seconds, mainland Spain and Portugal were without power, at about 12:33 <!-- verify: time of collapse about 12:33 CEST; duration in seconds from the first disconnection -->.

:::equation rocof

**Restoration.** The restoration began with the black-start units and with the interconnections with France and with Morocco, which helped to energise the grid <!-- verify: sources of restoration (black start hydro and gas, interconnections with France and Morocco) per REE/REN communications -->. The power came back in stages, and, according to REE and REN, most of the supply was back during the following day, with the last customers reconnected a little later <!-- verify: time of 100 % supply restoration in Spain and Portugal, per REE and REN press communications -->.

## Why: what is established, and what is not

**The documents.** The Spanish government published a report in June 2025 <!-- verify: title, authors and date of the Spanish government's report on the 28 April 2025 blackout (June 2025) -->. The ENTSO-E expert panel published a factual report in October 2025 <!-- verify: title and date of the ENTSO-E expert panel factual report, October 2025; a final report may follow --> . REE and REN published their communications <!-- verify: titles and dates of the REE and REN communications -->.

**What the reports agree on.** Both documents point, as public summaries describe them, to a lack of *dynamic voltage control*: the system had too little capacity to absorb reactive power, and plants that were meant to control voltage did not do it enough or in time <!-- verify: this central conclusion, as formulated in the Spanish government report and in the ENTSO-E factual report; check the exact wording -->. The ENTSO-E report is described as *factual*: it sets out the sequence and the measurements, and its conclusions on causes are more cautious than a causal analysis <!-- verify: scope of the ENTSO-E factual report versus the final report with recommendations -->.

**Causes that were discussed.** In public discussions, and in the reports, one finds the following explanations. For each, whether it is *established* is for the primary sources.

- *Insufficient voltage control*, because of too few synchronous units scheduled to control voltage, and because renewable plants did not provide the required control <!-- verify: share of the responsibility between the operator's scheduling and the plants' behaviour, as in the reports -->.
- *Oscillations*, which may have changed the operating state of the system and interacted with control <!-- verify: whether the oscillations are linked to the final sequence in the reports -->.
- *Protection settings*, with plants tripping at voltages inside what the grid code asks them to ride through <!-- verify: any finding that plants tripped below the required overvoltage withstand -->.
- *Low inertia*, which sets how fast the frequency moves, but which, according to our reading, is not the initiating cause: the sequence started with the voltage <!-- verify: statements in the reports about the role of inertia -->.
- *Cyber attack*. According to the investigations, no evidence of a cyber attack was found <!-- verify: statements of the Spanish government report and ENTSO-E about the exclusion of cyber attack; do not state without source -->. 

**What is not established on this page.** The exact order of the first events, the number and type of plants that disconnected first and why, and the share of each factor in the collapse, are for the primary reports. This page does not infer more than they do. If a number or a causal claim is not in them, it is not here.

**What was changed.** According to the communications, the operator moved to a stronger voltage-control mode, with more synchronous units scheduled, and the regulator and ministries proposed rules to make renewable plants take part in voltage control <!-- verify: reinforced operation mode by REE after the blackout; the Spanish royal decree-law/regulatory changes on voltage control by renewables; ENTSO-E recommendations --> . The longer-term themes are the grid-forming capability of converters ([[grid-following-forming]]), the voltage plan ([[voltage-control]]) and the interconnection capacity.

## Toward the grid

**A voltage story more than a frequency story.** The earlier events of the list on [[major-blackouts]] were mostly about overloads and frequency. This one, in the way the reports describe it, was about voltage, in a system where the units that traditionally hold it were few. The two lessons of the page on voltage are therefore central: the operating margin of a weak, lightly loaded grid is the reactive power it can absorb, and the control must be fast, since the step of a switched element is large (see {{eq:shunt-voltage-step}}) and the protection of the plants acts in a fraction of a second.

## Sources

- Spanish Government, report on the electricity blackout of 28 April 2025, June 2025 (title to be checked).
- ENTSO-E Expert Panel, *Iberian Peninsula blackout of 28 April 2025: factual report*, October 2025 (title to be checked).
- Red Eléctrica (REE) and REN, communications and operational reports on the incident, 2025 (titles to be checked).
