---
title: A typical transmission network
type: device
part: modern
summary: "The meshed high-voltage backbone of a country: lines, substations and a control centre built so that the loss of any one element goes unnoticed by consumers."
prerequisites: [three-phase-systems]
links:
  - { to: network-levels, type: related, note: the transmission network is the top level }
  - { to: distribution-network, type: led-to, note: it feeds the distribution networks below }
  - { to: system-operators, type: related, note: who runs it }
  - { to: three-phase-systems, type: derives-from }
  - { to: transformer, type: used-in, note: power and instrument transformers in every substation }
  - { to: telegrapher-equations, type: derives-from, note: the line model }
  - { to: hvdc, type: related }
  - { to: protection, type: used-in }
  - { to: contingency-analysis, type: related, note: the N-1 criterion, computed }
  - { to: state-estimation, type: related, note: the picture the control centre works from }
  - { to: operator-studies, type: related, note: all the studies, by time horizon }
equations: [three-phase-power, reactive-power, telegrapher-pde]
problems: [transmission-line-current]
---

## Story

**A mesh, not a tree.** The transmission network carries bulk power from large plants and interconnectors to the distribution networks near the consumers. In Europe it operates at roughly 220 to 400 kV, in North America at roughly 230 to 765 kV <!-- verify: typical transmission voltage classes in Europe (220, 380/400 kV) and North America (230, 345, 500, 765 kV) -->. Unlike a distribution network, which is a tree, it is meshed: substations are joined by several lines, so power can reach any point by more than one path.

The reason is security. Operators plan so that the loss of any single element (a line, a transformer, a generator) leaves every consumer supplied and no other element overloaded. This is the **N−1 criterion**. A tree cannot satisfy it, because cutting a branch cuts off everything downstream. The price of the mesh is that power flows by itself along all paths, in proportion to their impedances, and cannot be directed freely (see [[power-flow]]).

:::figure transmission-mesh

**Substations.** A substation is the node where lines, transformers and sometimes generators meet at a *busbar*, a set of heavy conductors. The layout of the busbars decides how much can be switched without interrupting supply. A *double busbar* lets a bay be moved from one bar to the other; *breaker-and-a-half* uses three breakers for two circuits and keeps both in service when a breaker is out for maintenance <!-- verify: breaker-and-a-half description (three breakers per two circuits) -->. The main equipment is:

- **circuit breakers**, which interrupt fault currents (tens of kiloamperes) within a few cycles, see [[protection]];
- **disconnectors**, which isolate equipment visibly once the current is already interrupted, and cannot open a load;
- **power transformers**, which link voltage levels, see [[transformer]]; typical units are 100 to 1000 MVA <!-- verify: typical rating range of 400/225 kV and 400/150 kV transformers -->;
- **instrument transformers**, which scale currents and voltages down to values that protection relays and meters can read;
- **shunt reactors and capacitor banks**, which absorb or supply reactive power to keep voltages within limits.

**Overhead lines.** Most of the length of a transmission network is overhead. A 400 kV circuit carries three phases, each made of a *bundle* of 2 to 4 sub-conductors a few tens of centimetres apart <!-- verify: 2–4 sub-conductors per phase on 380/400 kV lines -->. Bundling lowers the electric field at the surface of the conductor, which reduces corona losses and noise, and lowers the line's inductance. Steel lattice pylons carry one or two circuits, with one or two *earth wires* above them that intercept lightning. The thermal rating of one 400 kV circuit is roughly 1.5 to 2.5 kA, depending on the conductor and the weather <!-- verify: thermal rating range of a 400 kV circuit, 1.5–2.5 kA -->.

**Underground cables.** Cables are used in cities, under water and where overhead lines are refused. A cable has its conductors close to an earthed screen, so its capacitance per unit length is some twenty to forty times that of an overhead line (a few hundred nF/km against about 10 nF/km). In alternating current this capacitance draws a charging current all along the cable, which uses up its rating and raises the voltage. Beyond a few tens of kilometres at high voltage, compensation is needed, or a direct-current link ([[hvdc]]).

**Interconnectors.** Lines to neighbouring countries make the mesh continental. Synchronous AC ties join networks that run at the same frequency; HVDC links join networks that do not, or that are separated by sea.

**The control centre.** The network is operated from a control centre. SCADA (supervisory control and data acquisition) collects measurements and breaker positions from the substations and sends commands. The energy management system (EMS) uses them in a *state estimator*, which computes the most likely voltages at every node from redundant, noisy measurements, and then runs contingency analysis: what would happen if each element were lost now. See [[system-operators]].

**Orders of magnitude.** In France, RTE operates about 106 000 km of lines and some 2 800 substations (2024). Lines are 10 to 300 km long. A large network is loaded to a fraction of its thermal limit in normal operation, so that it can absorb the loss of a neighbour.

## Formalisation

**A line is a distributed circuit.** At 50 or 60 Hz a line of 300 km is a noticeable fraction of the wavelength (about 6000 km at 50 Hz), so it cannot be treated as a point. It is described per unit length by {{sym:resistancePerLength}}, {{sym:inductancePerLength}} and {{sym:capacitancePerLength}} (and a small conductance), in the model of the [[telegrapher-equations]]: {{eq:telegrapher-pde}}. For a 400 kV overhead line, typical values are a few hundredths of an ohm per kilometre for the resistance, about 0.3 to 0.4 Ω/km for the series reactance and about 10 nF/km for the capacitance <!-- verify: typical 400 kV line parameters per km: R′ ≈ 0.02–0.04 Ω, X′ ≈ 0.3–0.4 Ω, C′ ≈ 10–13 nF -->. The line is therefore mostly inductive, which matters below.

**Current of a large plant.** A balanced three-phase flow is described by {{eq:three-phase-power}}, where {{sym:lineVoltage}} is the line-to-line voltage, {{sym:currentRms}} the line current and {{sym:phaseAngle}} the angle between voltage and current. A 1 GW plant at 400 kV and unity power factor sends a line current near 1.4 kA, close to the rating of one circuit. The problem below works this out and shows how the number of circuits follows from it.

**Why reactive power matters.** Lines and transformers are inductive, so carrying current through them consumes reactive power, {{eq:reactive-power}}, and the flow of reactive power is tied to the voltage drop along the line. Reactive power does no work, but it loads the conductors with current, and it cannot be carried far without large voltage deviations. It is therefore produced locally, by generators, capacitor banks, or power electronics, and the voltage is held within about ±5 % at 400 kV <!-- verify: typical operating voltage band at 400 kV (e.g. 380–420 kV, ±5 %) --> by [[voltage-control]].

## What the operator studies

The control centre and the planning office run a handful of calculations on a model of this network ([[operator-studies]] lists them all by time horizon). **N−1 security** asks, for every element on a list, what the flows and voltages would be if it were lost, and what to do now so that the answer is acceptable: it is computed with the DC power flow for speed and the AC load flow for accuracy ([[contingency-analysis]]). It starts from the **state estimate**, the best fit of voltages to the redundant, noisy telemetry ([[state-estimation]]). **Short-circuit studies** give the fault current at every substation, which fixes the rating of the breakers and the settings of the protection ([[short-circuit-calculation]], [[protection]]). **Stability studies** check that angles, voltages and frequency stay in bounds after a fault or a loss of plant ([[transient-stability]], [[voltage-stability]], [[frequency-control]]). **Capacity calculation** turns all of this into the power that markets may exchange across each corridor and border without breaking N−1 ([[electricity-markets]], [[interconnection]]).

## Problems

:::problem transmission-line-current

## Sources

- RTE, *Bilan électrique* and network descriptions, annual publications.
- ENTSO-E, *Operation Handbook* and *Transmission System Operation* publications.
- J. D. Glover, M. S. Sarma, T. J. Overbye, *Power System Analysis and Design*, Cengage, 6th ed., 2017.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
