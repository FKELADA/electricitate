---
title: A typical distribution network
type: device
part: modern
summary: "The tree of medium- and low-voltage feeders that takes power from the transmission network to every home, and the new loads and generators that are changing how it works."
prerequisites: [three-phase-systems]
links:
  - { to: network-levels, type: related, note: the distribution network is the lower levels }
  - { to: transmission-network, type: derives-from, note: it is fed from the transmission network }
  - { to: household-appliances, type: related, note: the loads at the end of the feeder }
  - { to: system-operators, type: related }
  - { to: transformer, type: used-in }
  - { to: protection, type: used-in }
  - { to: photovoltaics, type: related, note: rooftop solar raises voltages }
  - { to: kirchhoff-laws, type: derives-from }
  - { to: operator-studies, type: used-in, note: the studies a DSO runs on it }
  - { to: load-forecasting-scenarios, type: prerequisite-for, note: estimating the load of feeders without a meter }
  - { to: distribution-voltage-regulation, type: prerequisite-for, note: the voltage plan and the tap changers }
  - { to: hosting-capacity, type: prerequisite-for, note: how much generation a feeder takes }
  - { to: fault-types, type: related, note: the faults the protection must clear }
  - { to: neutral-earthing, type: related, note: how the MV neutral is earthed }
  - { to: earth-fault-protection, type: related, note: settings for the most frequent fault }
equations: [kcl, three-phase-power, series-impedance]
problems: [mv-feeder-current]
---

## Story

**From the backbone to the street.** The [[transmission-network]] ends at *primary substations*, where the voltage is lowered to medium voltage (MV). In France the usual steps are 63 kV or 90 kV to 20 kV <!-- verify: HV/MV primary transformations in France (63/20, 90/20 kV; also 225/20 kV) -->. In the United States a common one is 115 kV to 12.47 kV, with 4 to 35 kV feeders in use <!-- verify: US primary distribution voltages, 12.47 kV (7.2 kV phase to ground) and the 4–35 kV range -->. The primary transformer, typically 20 to 60 MVA, supplies a busbar from which several MV feeders leave <!-- verify: typical rating of HV/MV transformers, 20–60 MVA -->.

:::figure distribution-feeder

**Radial by design.** Unlike the transmission mesh, a distribution network is operated as a tree: each consumer has one path back to the substation. This keeps protection simple, since current flows one way and a fault is cleared by the nearest device upstream, see [[protection]]. In rural areas the feeders are overhead lines, long (tens of kilometres) and cheap. In towns they are underground cables, and arranged in *loops* between two substations or two feeders. The loop is operated *open*: a switch, the *normally open point*, splits it into two radial halves. After a fault, the faulty section is isolated and the open point is moved, so that the customers downstream are re-supplied from the other end <!-- verify: general description of the open-loop operation of French urban MV networks -->.

**Reclosers and indicators.** On overhead feeders most faults are temporary (lightning, a branch). A *recloser* is a circuit breaker that opens on a fault and closes again after a fraction of a second or a few seconds, and only locks out if the fault persists. *Fault passage indicators* are small devices on lines and cables that show whether the fault current passed through them, so crews or remote control can locate the faulty section quickly.

**Secondary substations and the last stretch.** MV/LV transformers bring the voltage to the level of the buildings. In Europe a typical unit is 20 kV/400 V, 250 to 1000 kVA, in a small kiosk or building, serving a few tens to a few hundred customers through several LV feeders <!-- verify: typical rating 250–1000 kVA for French 20 kV/400 V distribution transformers and the number of customers served -->. In North America, a pole-mounted single-phase transformer of 25 to 100 kVA serves a few houses with a split 120/240 V supply <!-- verify: US pole-mounted transformer ratings 25–100 kVA and 120/240 V split-phase service; number of houses per transformer -->. Low-voltage feeders are short, a few hundred metres.

**Neutral and earthing.** The LV neutral is connected to earth in a way that defines the *earthing system*, with consequences for safety and protection. In the TT system, common in France, the consumer has its own earth electrode and residual-current devices protect against shocks. In the TN systems, widespread in the United Kingdom (as TN-C-S), Germany and many other countries, the consumer's metalwork is connected to the neutral of the supply <!-- verify: countries using TT (France, Italy, rural areas) and TN variants (Germany TN-C-S, UK TN-C-S/TT) -->. At MV, the neutral may be earthed through a resistance or a coil, or left isolated, depending on the country and the network <!-- verify: MV neutral earthing practice by country -->.

**Voltage limits.** Customers must receive a voltage within given bounds. In Europe, EN 50160 requires the LV voltage to be within ±10 % of the nominal 230 V for 95 % of the week (10-minute mean values) <!-- verify: EN 50160 LV voltage limits (±10 % for 95 % of the week, +10 %/−15 % for 100 %) -->. In the United States, ANSI C84.1 sets Range A at about −5 % to +5 % of 120 V (114 to 126 V) at the service point <!-- verify: ANSI C84.1 Range A service-voltage limits, 114–126 V on a 120 V base -->.

**New challenges.** The tree was designed for one-way flow and slowly growing consumption. That is changing.

- **Rooftop solar** injects power at the end of LV feeders, where it raises the voltage; on a sunny day the highest voltage can be at the customer rather than at the substation, and the flow can reverse up through the transformer ([[photovoltaics]]).
- **Electric vehicle charging** adds loads of 3 to 22 kW, concentrated in the evening <!-- verify: typical home charging power, 3.7–22 kW -->.
- **Heat pumps** electrify heating, raising winter peaks.
- **Smart meters** measure voltage and consumption in near real time, and give the operator visibility on the LV level that it did not have before.

These new loads and sources raise questions about voltage control and protection that the original design did not anticipate. They are the daily work of the distribution system operator ([[system-operators]]).

## Formalisation

**Currents add at a busbar.** At a primary substation, all the MV feeders leave from the same busbar. Charge does not accumulate on a busbar, so the current in the incoming transformer is the sum of the currents of the outgoing feeders, each with its own phase ([[kirchhoff-laws]]): {{eq:kcl}}. This is a phasor sum, not an arithmetic sum, but for loads of similar power factor the difference is small. It is how an operator checks, from the transformer reading, that the feeders add up.

**Current of a 20 kV feeder.** With {{eq:three-phase-power}}, a feeder serving 5 MW at 20 kV and a power factor near 0.95 carries roughly 150 A per phase. Comparing this with the thermal limit of the cable or conductor, typically a few hundred amperes, shows why feeders are limited to a few MW to a few tens of MW <!-- verify: typical MV feeder capacity in France, about 5–10 MW overhead and up to 10–15 MW underground -->. The problem below does the calculation with live numbers.

**Voltage drop.** Each feeder section has a series impedance of resistance and reactance, with magnitude given by {{eq:series-impedance}} for a series R-L circuit. A current through it produces a voltage drop along the feeder. To a first approximation, the drop is proportional to the current, the length and the impedance per unit length, and depends on the power factor: on MV and LV lines the resistance is comparable to or larger than the reactance, so active power drives the drop (the converse of the transmission network). Injecting power at the end, as solar panels do, has the opposite sign and raises the voltage. The precise treatment belongs to [[power-flow]].

## What the operator studies

A distribution operator (DSO, see [[system-operators]]) runs a small set of studies on this tree, again and again, for each feeder and each connection request. [[operator-studies]] puts them next to the ones of a transmission operator.

- **Load estimation.** Most feeders have no measurement at each hour, so the peak of a feeder is estimated from the energy billed to its customers, standard load profiles and a coincidence factor, today improved by smart-meter data ([[load-forecasting-scenarios]]).
- **The voltage plan.** The ±10 % allowed at the customer is shared between the substation, the medium-voltage feeder, the transformer and the street, and checked at peak load and at minimum load with generation ([[distribution-voltage-regulation]]).
- **Hosting capacity.** How much generation or new load a feeder can take before the voltage, the current, the protection or the quality limit is crossed ([[hosting-capacity]]).
- **Short-circuit and earth-fault protection settings.** The fault current at each point, from the grid's short-circuit power and the impedances along the feeder, decides which relay sees which fault ([[fault-types]], [[short-circuit-calculation]]). Most faults on a medium-voltage feeder involve earth, so the settings of the earth-fault protection depend on how the neutral is earthed ([[neutral-earthing]], [[earth-fault-protection]]).
- **Reliability.** Two indices summarise how often and how long customers lose supply: SAIFI, the average number of interruptions per customer per year, and SAIDI, the average total duration of interruptions per customer per year, usually in minutes. <!-- verify: SAIDI and SAIFI definitions as in IEEE 1366; in France the average outage time per customer (critère B) is of the order of an hour per year, excluding exceptional events --> The studies above, with the layout of the loops and the speed of fault location ([[protection]]), are what the DSO changes to move them.

## Problems

:::problem mv-feeder-current

## Sources

- Enedis, *Référentiel technique* and network descriptions; ENTSO-E and CEER publications on distribution.
- EN 50160, *Voltage characteristics of electricity supplied by public electricity networks*.
- ANSI C84.1, *American National Standard for Electric Power Systems and Equipment: Voltage Ratings (60 Hz)*.
- W. H. Kersting, *Distribution System Modeling and Analysis*, CRC Press, 4th ed., 2017.
