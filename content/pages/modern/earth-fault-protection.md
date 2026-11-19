---
title: Earth-fault protection and the residual current 3I0
type: method
part: modern
summary: "An earth fault leaves a trace the load cannot make: the three phase currents no longer add to zero, and neither do the three voltages. The residual current 3I0 and voltage 3V0 are the quantities on which earth-fault protection is built, from a simple overcurrent relay to directional, wattmetric and admittance methods that depend on the neutral earthing."
prerequisites: [symmetrical-components, fault-types]
links:
  - { to: fault-types, type: derives-from, note: the earth faults whose residual quantities are measured }
  - { to: symmetrical-components, type: derives-from, note: 3I0 and 3V0 are three times the zero-sequence components }
  - { to: neutral-earthing, type: derives-from, note: the earthing sets what the faulted feeder looks like }
  - { to: protection, type: special-case-of, note: the earth-fault part of protection }
  - { to: earthing-systems, type: related, note: the residual-current device at low voltage is a core-balance transformer }
  - { to: short-circuit-calculation, type: related }
  - { to: distribution-network, type: used-in }
  - { to: transmission-network, type: used-in }
  - { to: transformer-model, type: related, note: restricted earth fault of a winding }
  - { to: digital-substation, type: related, note: the measurements travel on a process bus }
  - { to: hosting-capacity, type: related, note: converter-based resources and earth-fault detection }
  - { to: converter-driven-stability, type: related, note: low and unusual fault currents }
equations: [fortescue, residual-current, residual-voltage, slg-fault-current-rf, isolated-neutral-residual-voltage, earth-loop-compensation]
problems: [residual-quantities-isolated]
---

## Story

**A fault the load cannot imitate.** Phase relays are set above the load current, which can be hundreds of amperes. An earth fault in a network with a resistance, an isolated or a compensated neutral, or one that has a large fault resistance, may be far below it ([[fault-types]]). But a load, balanced or not, does not send current into the earth: the three phase currents of a healthy network add to (nearly) zero, and so do the three phase-to-earth voltages. Their sums, which are zero by nature, become the signature of an earth fault, and can be set to pick up at a few amperes, even a fraction of an ampere, whatever the load.

**Why a family of methods.** What the residual quantities look like depends on the neutral earthing ([[neutral-earthing]]): in a solidly earthed network the earth-fault current is large and an overcurrent relay does; in an isolated or compensated network it is small, and capacitive or nearly cancelled, and the relay must tell the faulted feeder from the healthy ones by the *direction* or the *phase* of the residual current, not by its size. This page goes through the methods in order of the sophistication of the network they serve. The numerical relay, which computes the sums and the sequence components and applies the logic, made most of it practicable <!-- verify: numerical relays offering directional, wattmetric and admittance earth-fault elements, from the 1990s -->.

## Formalisation

**The residual quantities.** Summing the three rows of {{eq:fortescue}} with $1 + a + a^2 = 0$ gives three times the zero-sequence component of the currents and of the voltages:

:::equation residual-current

:::equation residual-voltage

They are zero in normal operation, for any balanced load, and are what flows through the earth (3I0) and the displacement of the neutral (3V0, equal to the phase voltage in an isolated network with a solid fault). In the sequence networks of [[fault-types]], 3I0 is also the current that the fault impedance carries, which is why a fault resistance appears as $3R_\mathrm{f}$ in {{eq:slg-fault-current-rf}}. The sums are formed in the instrument transformers or digitally, never by a transform of the three phases.

**How they are measured.** There are three arrangements, shown below. The *Holmgreen* (residual) connection joins the secondaries of the three line current transformers in parallel: the sum of their currents flows in the residual relay, with no extra transformer, but the errors of three CTs add, and a phase fault with a large current can saturate one CT and produce a false residual current, which is why such relays are delayed or stabilised. The *core-balance* transformer is a single ring through which the three conductors of a cable pass: the fluxes add, the secondary is the sum, and it is much more accurate for small currents, the CT being sized for the residual current and not for the load current. Such a ring is also the heart of the residual-current devices of [[earthing-systems]]. The cable screen, which carries a current of its own, must pass back through the ring, or it is not counted. For voltages, the secondaries of three voltage transformers are joined in an *open delta* (broken delta), and the voltage between the open ends is the sum of the three: with windings rated 100/3 V per element, it is 100 V for a solid earth fault in an isolated network <!-- verify: open-delta secondary windings rated 100/3 V or 110/3 V, giving 100 V or 110 V for a solid fault -->.

:::figure fig-holmgreen-core-balance

**Non-directional earth-fault overcurrent, 50N/51N.** The relay operates when the residual current exceeds a threshold, instantaneously (50N) or with an inverse delay (51N, with the curves of [[protection]]). The threshold must be above the false residual currents of the measurement and above the capacitive current that the feeder itself would send into a fault elsewhere, and below the smallest earth-fault current to be seen. This works when the earth-fault current is large (solid or low-resistance earthing, hundreds of amperes), and is graded in time as the phase relays are. In an isolated network the faulted feeder carries the capacitive current of *all the others* and the healthy feeders only their own; if one feeder is long enough, its own capacitive current exceeds the setting that must detect a fault on a short one, and the relay is no longer selective. In a compensated network the current in the faulted feeder is nearly cancelled: the method does not work.

**Directional earth-fault, 67N.** The relay needs a reference to say whether the fault is in front or behind: the residual voltage. For a fault in front, the residual current leaving the bus through the feeder returns through the zero-sequence impedance of the source behind the relay, driven by the residual voltage of the bus: so the current is opposite to this voltage, delayed by the angle of that impedance. The relay therefore uses the polarising quantity $-3V_0$, and operates if the residual current lies on one side of a line through the origin, called the zero-torque line, which is at right angles to the *characteristic angle* chosen for the network ([[symmetrical-components]] gives the sign conventions of the sequence components). For a fault behind, the current is the opposite and the relay restrains.

:::figure fig-67n-characteristic

The characteristic angle follows the neutral earthing: with a solid or low-impedance earthing the source impedance is inductive, and a current lagging $-3V_0$ by 60° to 80° is a fault in front; with a resistance, about 0°; in an isolated network the faulted feeder carries the capacitive current of the rest of the network, so it *leads* $-3V_0$ by 90°, while the healthy feeders, each loaded by its own capacitance, lag it by 90°. The relay then measures the reactive component of the residual current (the "sin φ" criterion).

**Wattmetric and admittance methods for compensated networks.** In a compensated network the capacitive and the inductive currents cancel, and what remains in the faulted feeder is small and mostly active (the losses). Its reactive part is unreliable, since it depends on the tuning. So the relay uses the *active* component, the part in phase with $-3V_0$, via a wattmetric (zero-sequence power) element, often by raising it momentarily with the resistor in parallel with the coil (a "cos φ" criterion) <!-- verify: wattmetric or cos phi method for compensated networks, with a parallel resistor to raise the active current, as in German and Nordic practice -->. The *admittance* method divides the residual current by the residual voltage, $Y_0 = I_0/(-V_0)$ with the measured sign: for a healthy feeder it is its own line admittance, with a positive susceptance; for the faulted feeder it is *minus* the admittance of the rest of the network, coil included, whatever the tuning. The relay compares it to a characteristic in the conductance–susceptance plane <!-- verify: admittance method, neutral admittance criteria and its independence from the tuning of the coil -->.

**Transient methods.** At the fault instant, the capacitances of the healthy phases charge in a damped oscillation of some hundreds of hertz or more <!-- verify: frequency of the earth-fault transient, hundreds of hertz to a few kilohertz in cable networks -->, in which the coil, being an inductance, takes no part. The first half-cycle of the residual current and voltage then have the same relative polarity in the faulted feeder as in an isolated network, and the opposite one in the healthy ones, whatever the coil <!-- verify: transient (first half-wave) earth-fault direction methods in compensated networks, polarity criterion -->. Transient methods use it, and are the way to find *intermittent* (restriking) faults, which the steady-state methods miss since the fault is there only for a moment.

**Sensitive and high-impedance faults.** For a fault with a large resistance the residual voltage and current fall, as in {{eq:isolated-neutral-residual-voltage}}: with a pick-up of 10 % of the phase voltage, an isolated network of $C_0 = 15\ \mu$F detects faults up to about 700 Ω, and a larger network, fewer. "Sensitive" earth-fault relays are set at a small fraction of the CT rating, a core-balance transformer making this possible. Below that lies the *high-impedance fault*: a conductor that has fallen on dry ground, a tree. Its current is tens of amperes or less, intermittent and rich in harmonics, with a randomness that distinguishes it from a switching event, and the techniques try to find this signature (the harmonic content, the arc's nonlinearity, the time pattern) in the current <!-- verify: high-impedance fault detection by harmonics and randomness, in the literature and in commercial relays --> or, more recently, with learning methods ([[ai-for-power-systems]]). Isolating the faulted feeder remains hard, and some utilities detect a downed conductor by the loss of voltage on the load side.

**Distance protection and the zero sequence.** A distance relay works out the impedance seen along the line with the phase quantities, which, for an earth fault, would measure $(Z_0 + 2Z_1)/3$, not the positive-sequence impedance that gives the distance. The relay corrects it by adding to the phase current the residual current multiplied by a factor $k_0$:

:::equation earth-loop-compensation

The factor is set for each line from its sequence impedances, is complex, and is usually between 0.5 and 2 in magnitude <!-- verify: typical magnitude of the zero-sequence compensation factor k_0 of overhead lines -->. It is wrong when the zero-sequence impedance of the line is not what it is meant to be, which happens with a parallel line (mutual coupling) or an infeed at a remote end, and these errors set the reach of the first zone of the relay.

**Restricted earth fault, in transformers.** A differential protection is not sensitive to an earth fault near the neutral of a star winding, where the current is small compared with the through-current. A *restricted earth fault* (REF) relay compares the residual current of the three phase CTs of the winding, $3I_0$, with the current in the neutral CT: for a fault outside, both are equal and opposite and cancel; for a fault in the winding, between the CTs, they do not. It protects only this winding, hence "restricted", and it is fast. Such a relay can be of the low-impedance type, with a restraint, or of the high-impedance type, with a resistor which stabilises it against a saturated CT.

**ANSI/IEEE device numbers.**

| Code | Function |
|---|---|
| 50N, 50G | instantaneous overcurrent on the residual (N) or ground (G) current |
| 51N, 51G | time overcurrent on the residual or ground current |
| 67N, 67G | directional earth-fault overcurrent |
| 59N | overvoltage on the residual voltage (neutral displacement) |
| 21N | distance relay for earth faults |
| 64REF | restricted earth fault <!-- verify: ANSI code of the REF function, 64REF in several relay manuals, also 87N --> |

<!-- verify: the descriptions of 50N, 50G, 51N, 51G, 67N, 59N, 21N in IEEE Std C37.2 -->

## Orders of magnitude

A solid earth fault in an isolated 20 kV cable network of 60 km gives $3V_0$ = 3 × 11.5 kV = 34.6 kV and 163 A. With a fault of 500 Ω, as in the problem, 14 % of both: $3V_0$ of 4.9 kV and 23 A. The open delta gives 100 V for a solid fault, and a residual-voltage relay is typically set to a small fraction of it, 10 to 30 V <!-- verify: usual pick-up of residual voltage relays, 5 to 30 % of the open-delta voltage --> . A core-balance ring detects currents from a fraction of an ampere to several amperes <!-- verify: sensitivity of core-balance current transformers for earth-fault relays --> .

## Toward the grid

**Fewer rotating sources, a different 3I0.** The earth-fault current is set by the zero-sequence impedance of the network (the transformers and the lines), but the positive and negative sequence currents injected by converters are limited by their control ([[converter-driven-stability]]). Methods based on the direction of the residual current are robust to this; distance relays, which use $k_0$ and the phase quantities, can be affected. **Distributed resources and cables.** Cable networks grow the capacitive current, and with it the number of networks that need compensation and the wattmetric and transient methods ([[neutral-earthing]]), while the sensitivity needed to catch high-impedance faults pushes the measurement towards the digital merged-unit and process-bus architectures ([[digital-substation]]). The settings are as much a question of the network as of the relay, which is why the neutral and the protection are studied together.

## Problems

:::problem residual-quantities-isolated

## Sources

- IEEE Std C37.2, *IEEE Standard for Electrical Power System Device Function Numbers, Acronyms, and Contact Designations*. <!-- verify: edition -->
- IEC 60255-151, *Measuring relays and protection equipment, Part 151: Functional requirements for over/under current protection*, 2009. <!-- verify: edition -->
- Network Protection & Automation Guide, Alstom (now GE), 2011.
- J. L. Blackburn and T. J. Domin, *Protective Relaying: Principles and Applications*, CRC Press, 4th ed., 2014.
- M. Lehtonen and T. Hakola, *Neutral Earthing and Power System Protection*, ABB Transmit Oy, 1996. <!-- verify: authors, title, publisher and year -->
- P. M. Anderson, *Analysis of Faulted Power Systems*, IEEE Press, 1995.
- C. L. Fortescue, "Method of symmetrical co-ordinates applied to the solution of polyphase networks", *Transactions of the AIEE*, 37(2), 1918.
