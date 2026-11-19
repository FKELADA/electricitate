---
title: Protection and circuit breakers
type: device
part: modern
summary: "A fault must be found and cut within a few cycles, and only the faulty part must be removed. Relays decide, circuit breakers act, and the settings of both are a compromise between speed, selectivity and safety."
prerequisites: [inductance, three-phase-systems]
links:
  - { to: inductance, type: derives-from }
  - { to: transmission-network, type: used-in, note: every substation holds relays and breakers }
  - { to: sudden-short-circuit, type: derives-from, note: the current the breaker must interrupt }
  - { to: symmetrical-components, type: derives-from, note: earth-fault currents }
  - { to: digital-substation, type: led-to, note: relays and breakers talk over IEC 61850 }
  - { to: transient-stability, type: related, note: clearing time decides whether machines stay in step }
  - { to: major-blackouts, type: related, note: wrongly set relays have spread blackouts }
  - { to: superconducting-grids, type: led-to }
  - { to: fault-types, type: related, note: the currents of each type of fault }
  - { to: earth-fault-protection, type: led-to, note: the residual current and the earth-fault relays }
  - { to: neutral-earthing, type: related, note: the earthing sets the earth-fault current }
equations: [idmt-standard-inverse, short-circuit-power, slg-fault-current]
problems: [relay-grading]
labs: [fault-clearing]
---

## Story

**A short circuit is a fact of life.** Lightning, a tree, a bird, a crane or a failed insulator will sooner or later join two conductors of a line. The current then rises to many times the load current, limited only by the impedance of the network. Left alone it burns the conductors, damages transformers and generators, and pulls the voltage down over a wide area. Protection is the system that detects the fault and removes only the faulty element, fast.

**From fuse to relay.** The oldest protection is the fuse: a wire that melts. It is cheap and needs no auxiliary supply, but it works once and cannot be coordinated finely. Electromechanical relays followed, then static ones, and from the 1980s numerical relays, which sample the currents and voltages and compute on them <!-- verify: numerical relays introduced in the 1980s -->. The principle of differential protection goes back to Merz and Price (1904) <!-- verify: Merz–Price differential protection, 1904 --> and the distance relay to the 1920s <!-- verify: distance relays 1920s -->. The Buchholz relay, which detects gas in a transformer's oil, dates from 1921 <!-- verify: Buchholz relay, 1921 -->. Relay standards are in the IEC 60255 series.

**Four requirements.** A protection scheme is judged on four properties, and they pull against each other.

- **Selectivity**: only the faulty element is disconnected, so that the loss of supply is as small as possible.
- **Speed**: the shorter the fault, the less damage, and the more likely the generators stay in step (see [[transient-stability]] and the lab below).
- **Sensitivity**: faults with small currents, such as a high-resistance earth fault, must still be seen.
- **Reliability**, in two halves: *dependability* is the probability that the protection operates when it should; *security* is the probability that it does not operate when it should not. Raising one tends to lower the other. A relay that trips on everything is dependable and insecure.

Because a relay can fail, protection is *redundant*: a main protection and a backup, with separate instrument transformers, batteries and sometimes separate breakers for the most important elements.

## Formalisation

**Seeing the network: instrument transformers.** Relays do not connect to 400 kV. A *current transformer* (CT) gives a secondary current of 1 A or 5 A proportional to the line current, and a *voltage transformer* (VT) a secondary voltage of about 100 V <!-- verify: standard secondary ratings 1 A / 5 A for CTs and 100–120 V for VTs -->. Their weak point is the CT's iron core: with a very large current, and especially with a DC component, it saturates and the secondary current is distorted, which can blind or confuse the relay.

**What the fault current is.** The size of the current sets the settings. A three-phase fault at a bus fed through the Thévenin impedance of the grid has the short-circuit power {{eq:short-circuit-power}}, which is a standard measure of grid strength. Near a generator the current is not constant: it starts at the subtransient value and decays to the steady value, as in [[eq:sudden-short-circuit]]. Earth faults need the sequence networks, as in {{eq:slg-fault-current}} (see [[symmetrical-components]]): the zero-sequence reactance, set by transformer connections and by how the neutral is earthed, decides how large the earth-fault current is.

**Overcurrent protection.** The simplest relay measures the current and operates when it exceeds a *pick-up* $I_\mathrm{s}$. With a *definite-time* relay the delay is fixed. With an *inverse-time* relay (the family is called IDMT, inverse definite minimum time) the delay falls as the current rises. The standard inverse curve of IEC 60255-151 is the equation below <!-- verify: IEC 60255-151 standard inverse constants k_r = 0.14 and exponent 0.02 -->.

:::equation idmt-standard-inverse

:::figure fig-idmt-curves

**Grading.** On a radial feeder, a fault at the end is seen by every relay upstream. They must not all trip. The relay closest to the fault gets the lowest {{sym:timeMultiplierSetting}}, and each relay upstream gets a larger one, so that the nearest relay and its breaker clear the fault first, and the next one waits as a backup. The gap between successive relays, the *grading margin*, must cover the breaker's opening time, the relay's overshoot and the errors: typically 0.3 to 0.4 s <!-- verify: typical grading margin 0.3–0.4 s for IDMT relays -->. The price is that the relays near the source are the slowest, and they see the largest currents. That is why the radial overcurrent scheme does not suit a meshed transmission network.

**Differential protection.** Kirchhoff's current law is the most selective relay possible: the sum of the currents entering a protected zone (a busbar, a transformer, a generator, a line) must be zero. If the sum is not zero, the current goes somewhere inside the zone. The relay compares the currents at the ends and operates on the difference, with a restraint that grows with the through current so that CT errors do not trip it. Because it responds only to faults inside its zone, it can be instantaneous. Transformers need extra logic, because the inrush current at energisation looks like a fault, and a harmonic content (mostly the second) identifies it.

**Distance protection.** A line's impedance is proportional to its length, so a relay can estimate the distance to the fault by dividing the measured voltage by the measured current. The relay computes the *impedance seen*, and compares it with *zones*: zone 1 covers about 80 to 85 % of the line and is instantaneous; zone 2 covers the whole line and part of the next, with a delay of a few tenths of a second; zone 3 reaches further and serves as a remote backup, with a longer delay <!-- verify: typical zone reaches 80–85 % (zone 1), line plus 50 % of the next (zone 2), and delays of ~0.3 s and ~1 s -->. The 80 % reach leaves a margin because the measurement is not perfect. The remaining 20 % of the line is cleared at both ends by a communication scheme between the relays, called a *teleprotection* scheme.

:::figure fig-distance-zones

A weakness of the distance relay is that a heavily loaded line, or a voltage collapse, also lowers the impedance seen: the relay mistakes a stressed system for a fault. This matters for zone 3, as the blackouts below show.

**Directional and earth-fault elements.** On a meshed network, the current of a fault can come from either side, so overcurrent relays are given a *directional* element that compares the phase of the current with a voltage reference. *Earth-fault* relays use the zero-sequence current and are set much lower than the phase relays, since an earth-fault current may be smaller than the load current, particularly in systems earthed through an impedance. How the residual current is measured and how the relays tell a faulted feeder from the others in earthed, isolated and compensated networks is the subject of [[earth-fault-protection]]; the faults themselves are described on [[fault-types]], and the choice of the neutral on [[neutral-earthing]].

## The circuit breaker

**Interrupting at current zero.** A breaker has to open a circuit carrying tens of kiloamperes, in an inductive network. When the contacts part, an arc forms, which is a hot, conducting plasma. The breaker cannot break such a current by force. It waits for the natural zero of the alternating current, twice per cycle, and uses that moment to cool and de-ionise the gap so that the recovery voltage that follows does not restrike the arc.

**Technologies.** Oil breakers use the gas produced by the arc in oil. Air-blast breakers blow compressed air across it. *Sulphur hexafluoride* (SF₆) breakers, introduced from the 1950s and 1960s <!-- verify: SF6 circuit breakers from the 1950s–60s --> and dominant at high voltage, use a gas that captures free electrons, and so recovers its insulation quickly. *Vacuum* breakers, common up to a few tens of kilovolts, have no gas to ionise. SF₆ is a very strong greenhouse gas, and its replacement by alternatives is under way <!-- verify: SF6 global warming potential and the EU phase-down regulation -->.

**Ratings.** A breaker is rated by its rated voltage, its normal current, and above all its *short-circuit breaking current*, in kA, typically 40 to 63 kA at 400 kV <!-- verify: typical short-circuit breaking current ratings 40–63 kA at 400 kV -->. This number must exceed the largest fault current that can appear at its location. Each new plant connected raises the short-circuit power, and so can push existing breakers over their limits.

**The DC offset.** If a fault starts at a moment when the voltage is near zero, the current in the inductive loop cannot jump, so it contains a decaying direct component on top of the AC. The first peak can reach nearly twice the AC peak <!-- verify: factor of about 2 (up to 1.8–2.5 with the standard factor κ) on the first peak -->. The breaker must withstand this peak (its *making* capacity), and, because the DC component can delay the current zeros, interrupt a current that is asymmetric.

**When the breaker does not open.** If a breaker fails to open after its relay has tripped it, a *breaker failure* scheme starts a timer, and, if the current is still flowing, trips all the neighbouring breakers that feed the bus. Remote backup of this kind clears the fault, at the cost of a larger outage.

**Auto-reclosing.** Most faults on overhead lines are temporary: a lightning flashover, a branch. Once the line is open, the arc dies out, and the line can be reclosed after a dead time of a fraction of a second to a few seconds. This keeps the line in service in most cases. On a permanent fault, the second trip is final. High-speed reclosing is also a stability issue, since the line returns while the generators may be far apart in angle.

## Toward the grid

**Protection is also a vulnerability.** Relays are set for the worst credible fault, and they can fail to account for what the network does in stressed conditions. In the North American blackout of 14 August 2003, several lines in Ohio tripped on their own load: the high current and low voltage made the impedance seen enter zone 3 <!-- verify: 2003 blackout, tripping of lines on zone 3 operations (final report, US–Canada Power System Outage Task Force 2004) -->. Such operations are examined on [[major-blackouts]]. Since then, utilities have reviewed zone 3 settings, and standards have added a load-encroachment limit.

**New challenges.** Converter-based plants limit their fault current to about 1 to 1.5 times the rated current <!-- verify: converter fault current limit of about 1.1–1.5 pu -->, and its sequence content depends on the control. Relays that rely on large and well-shaped currents, such as those of overcurrent or distance schemes, may be slower or blind. Weak grids with a low short-circuit power (see [[converter-driven-stability]]) make this worse. Relays and breakers are also now connected by a network, which is the subject of [[digital-substation]].

## Problems

:::problem relay-grading

## Sources

- IEC 60255 series, in particular IEC 60255-151, *Measuring relays and protection equipment: functional requirements for over/under current protection*.
- Network Protection & Automation Guide, Alstom (now GE), 2011.
- J. L. Blackburn and T. J. Domin, *Protective Relaying: Principles and Applications*, CRC Press, 4th ed., 2014.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- U.S.–Canada Power System Outage Task Force, *Final Report on the August 14, 2003 Blackout*, 2004.
