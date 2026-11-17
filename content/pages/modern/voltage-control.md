---
title: Voltage and reactive power control
type: method
part: modern
summary: "Voltage is a local quantity, held within a few percent by producing and absorbing reactive power close to where it is needed, from generators, tap changers, capacitors, reactors and converters, coordinated in three levels."
prerequisites: [power-flow, transmission-lines]
links:
  - { to: power-flow, type: derives-from }
  - { to: voltage-stability, type: related, note: what happens when the control runs out of margin }
  - { to: transmission-network, type: used-in }
  - { to: distribution-network, type: used-in }
  - { to: excitation-and-governors, type: related, note: the generator's AVR }
  - { to: transformer, type: used-in, note: on-load tap changers }
  - { to: line-models, type: related }
  - { to: iberian-blackout-2025, type: related, note: overvoltages at light load }
  - { to: grid-following-forming, type: related }
  - { to: photovoltaics, type: related, note: Volt-VAr control }
  - { to: system-operators, type: used-in }
equations: [short-circuit-power, shunt-voltage-step, voltage-drop-approx, nose-curve]
problems: [capacitor-bank-step]
labs: [pv-curve]
---

## Story

**Frequency is global, voltage is local.** In a synchronous area the frequency is the same at every point and is set by the balance of active power of the whole area; one reserve anywhere helps everywhere ([[frequency-control]]). Voltage is not like that. It varies from bus to bus, it follows the flow of *reactive* power, and reactive power does not travel well: sending it far means a large voltage change along the way. So voltage has to be controlled where it is measured, by sources placed close to it, and each region more or less controls its own.

**Why reactive power matters.** The network consumes and produces reactive power by its very nature. A loaded line, being inductive, absorbs it. A lightly loaded line or a cable, being capacitive, produces it. Motors and transformers absorb it. If at some bus there is a surplus of reactive power, the voltage rises, and if a deficit, it falls. The rule that links them is the voltage-drop relation, in which reactive power changes the voltage across a mostly inductive line, as seen in [[power-flow]] and [[transmission-network]].

## Formalisation

**The voltage drop along a line.** For a short line with series resistance and reactance, the drop is approximately

:::equation voltage-drop-approx

In transmission networks, $X$ is several times larger than $R$, so the term in $Q$ dominates: reactive power sets the voltage, as active power sets the angle. In low-voltage distribution networks, $R$ is comparable to $X$ or larger, so active power also moves the voltage, a fact with consequences for PV below. The formula is for small angles and short lines; for the full picture, the P–V curve of [[eq:nose-curve]] shows how the voltage at the end of a line falls as the load grows, up to a maximum power beyond which no operating point exists ([[voltage-stability]]). The lab below shows it.

**Grid strength.** A bus where a small change of reactive power gives a small change of voltage is a *strong* bus. The measure is the short-circuit power:

:::equation short-circuit-power

A large short-circuit power is a small Thévenin impedance. At 400 kV the short-circuit power in Europe is typically tens of gigavolt-amperes; at 20 kV it is a few hundred megavolt-amperes. <!-- verify: typical short-circuit power at 400 kV (10 to 60 GVA) and at 20 kV (a few hundred MVA); also given in the registry note --> Connect a source or a load of reactive power $Q$ and the voltage moves by a fraction that is the ratio of the two:

:::equation shunt-voltage-step

The assumption is a grid whose impedance is mostly reactive and a change of $Q$ alone. A 100 Mvar capacitor bank switched on a 5 GVA bus raises the voltage by $100/5000 = 2$ %. Grid codes limit this step, to a few percent for planned switching, so a bank of that size is sometimes split in two or more steps. <!-- verify: typical grid-code or utility limit on voltage step at capacitor switching (about 2 to 3 %; also given in the registry note) --> The problem below works out how large a step a bank can have at a given bus.

**The reactive power balance.** At the scale of a region, the balance is made of sources and sinks of reactive power.

- *Overhead lines* absorb reactive power as the square of the current and produce some by their capacitance as the square of the voltage. At a load equal to the *surge impedance loading*, the two cancel; above, the line is a net consumer, below, a net producer. See [[transmission-lines]].
- *Cables* produce a lot, because their capacitance is some twenty to forty times that of an overhead line ([[transmission-network]]).
- *Loads*, especially induction motors, absorb; and transformers absorb their leakage losses.
- *Generators* can produce or absorb within their capability curve, limited by the field current when overexcited, the stator current, and the stability limit when underexcited ([[synchronous-machine]]).

**The means.** Each means of control has its speed, its range and its cost.

- **Generators' automatic voltage regulator (AVR).** The fastest and the biggest source, acting in a fraction of a second and with a range of the order of 0.3 to 0.5 pu of the rated power on each unit. <!-- verify: typical reactive range of a synchronous generator, about ±0.3 to 0.5 pu of rated MVA --> It holds the generator's terminal (or a compounded) voltage ([[excitation-and-governors]]).
- **On-load tap changers (OLTC)** on transformers. They change the ratio in steps of about 1 % or less, in seconds to tens of seconds, within a range of ±10 % or so. <!-- verify: typical OLTC step (about 1.25 %, 17 to 33 positions) and range (±10 to 15 %) --> They move voltage between levels but do not create reactive power; they *shift* it from one side to the other, and a long chain of them can hasten a collapse ([[voltage-stability]]).
- **Capacitor banks and shunt reactors.** Switched in blocks, by breakers, in seconds or minutes. A bank gives $Q$ proportional to the square of the voltage, so it gives less just when the voltage is low, which is a weakness. Reactors do the opposite: they absorb at high voltage, a use common on long lines and cables.
- **Static var compensators (SVC)** and **STATCOMs.** An SVC uses thyristor-switched capacitors and reactors, from the 1970s; a STATCOM uses a voltage-source converter, from the 1990s ([[converters]]). <!-- verify: dates of first SVC (1970s) and STATCOM (1990s) installations --> Both act in tens of milliseconds, and a STATCOM can hold its current at low voltage, so that it gives its full reactive current when the grid needs it most.
- **Converters of wind, solar, batteries and HVDC.** They have a reactive capability within their current limit, and give it without the active power being involved if the control allows. Grid codes require them to take part in voltage control and, since the capability depends on the active power operating point, specify the shape of the allowed area ([[grid-following-forming]]).

**The hierarchy.** Dozens of generators, hundreds of capacitors and many tap changers cannot be set by hand each minute, and they must not fight one another. The answer is a hierarchy of three levels, with the same logic as for frequency but without a global variable. <!-- verify: that the three-level structure of voltage control is the standard description, as in the CIGRE and IEEE literature -->

1. **Primary:** each generator's AVR and each local device hold a local set point, within seconds.
2. **Secondary:** the network is divided into zones. In each, a *pilot bus*, a node representative of the zone's voltage, is held at its target by a regulator, which sends reactive power set-points to the generators of the zone in proportion to their margins, over minutes. This is the scheme that EDF introduced in France, following studies of the late 1970s and after the voltage-collapse incident of 19 December 1978, and now run by RTE. <!-- verify: EDF/RTE secondary voltage control (réglage secondaire de tension), its introduction in the early 1980s, the study period of the late 1970s, relation to the incidents of 1978 and 1987, and the term pilot bus (nœud pilote) --> The time constant of the secondary level is chosen to be larger than that of the primary one, so that the two do not interact.
3. **Tertiary:** the operator, or an optimal-power-flow program, computes the best targets for the pilot buses and for the discrete devices (banks, reactors, taps), taking into account losses and security, every few minutes to every hour.

:::figure fig-voltage-hierarchy

**The voltage plan.** The operator sets, in advance, the voltage targets at the main buses for each season and load condition, within the operating limits. The aim is to keep voltages in a band of about ±5 % at 400 kV, high enough to limit losses and low enough to keep margin before equipment limits. <!-- verify: typical operating band at 400 kV (e.g. 380 to 420 kV) and the use of higher targets at peak load and lower at light load; for France, the RTE ranges --> The target moves with the season: lower at night and in summer when the lines are lightly loaded and produce reactive power, higher at peak load.

**Overvoltages at light load.** The problem of the last decades is the opposite of the classical one. A lightly loaded, meshed network with many cables produces reactive power, and the voltage rises; generators that were absorbing it in the past may be offline, replaced by converters that are not asked to do so, and reactors are limited in number. The risks are of equipment damage and of generators tripping on overvoltage protection, which removes their reactive contribution and makes the next step worse. This pattern was central in the sequence of 28 April 2025 on the Iberian peninsula, described in [[iberian-blackout-2025]]. <!-- verify: that overvoltage was central in the Iberian sequence (Spanish government report June 2025; ENTSO-E expert panel factual report October 2025) -->

**Distribution networks with PV.** In a low-voltage feeder, a solar installation that injects active power *raises* the voltage at its connection point, because $R$ is not small compared with $X$ in {{eq:voltage-drop-approx}}. At midday, with high production and low load, the voltage can exceed the limit (the European standard EN 50160 allows ±10 % on the supply voltage at the customer). <!-- verify: EN 50160 limit of ±10 % of nominal voltage (95 % of 10-minute means over a week) --> The inverter can counter this by absorbing reactive power as the voltage rises: a **Volt-VAr** curve, in which the reactive power set-point is a function of the local voltage, with a dead band in the middle. A second curve, **Volt-Watt**, curtails the active power if needed. Both need no communication, which is an advantage for a large number of small installations; they take a share of the inverter's current, however, and the settings must be coordinated along the feeder so that they do not oscillate. <!-- verify: Volt-VAr and Volt-Watt curves as in IEEE 1547-2018 and in the European network code RfG / national rules --> See [[distribution-network]].

## Lab

:::lab pv-curve

## Toward the grid

Voltage control, traditionally the work of generators near the load, is moving to converters and devices spread all over the network, with fewer synchronous machines to hold the voltage. The questions that follow are practical: which plants must provide voltage control, how fast and for how long, how their capability varies with the active power they produce, and who pays. The coordination is also changing: secondary voltage control, once designed around a few large generators, must now use many smaller sources. And voltage and frequency, although separate in the textbook, meet in fast converter controls ([[converter-driven-stability]]). The margin beyond which control can no longer hold, the tip of the nose curve, is the subject of [[voltage-stability]].

## Problems

:::problem capacitor-bank-step

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 11.
- T. Van Cutsem, C. Vournas, *Voltage Stability of Electric Power Systems*, Springer, 1998.
- J. P. Paul, J. Y. Léost, J. M. Tesseron, "Survey of the secondary voltage control in France: present realization and investigations", *IEEE Transactions on Power Systems*, 2(2), 1987. <!-- verify: authors, title, volume and year of this paper on EDF secondary voltage control; unchecked -->
- ENTSO-E, *Expert panel factual report on the 28 April 2025 blackout*, October 2025. <!-- verify: title and date -->
- Spanish government, *Report on the 28 April 2025 blackout*, June 2025. <!-- verify: title and date -->
- EN 50160, *Voltage characteristics of electricity supplied by public electricity networks*. <!-- verify: current edition -->
