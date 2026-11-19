---
title: Types of fault and the sequence networks
type: method
part: electrification
year: 1918 # verify: Fortescue's paper (AIEE, 1918) is the origin of the method that treats each type of fault as a connection of the sequence networks
summary: "A fault is described by what it imposes on the three phases at one point. Written in sequence components, each kind of fault becomes a simple connection of the positive, negative and zero networks, from which the currents and the voltages of the healthy phases follow."
prerequisites: [symmetrical-components, phasors]
links:
  - { to: symmetrical-components, type: derives-from, note: the sequence networks and the single-phase fault }
  - { to: three-phase-systems, type: derives-from }
  - { to: phasors, type: derives-from }
  - { to: short-circuit-calculation, type: prerequisite-for, note: IEC 60909 gives the magnitudes the sizing needs }
  - { to: neutral-earthing, type: prerequisite-for, note: the zero-sequence impedance is set by the earthing of the neutral }
  - { to: earth-fault-protection, type: prerequisite-for, note: the residual current and voltage of an earth fault }
  - { to: protection, type: used-in, note: relay settings start from these currents }
  - { to: earthing-systems, type: related, note: the low-voltage counterpart }
  - { to: transformer-model, type: related, note: the winding connection sets the zero-sequence path }
  - { to: line-models, type: related, note: zero-sequence impedance of lines and cables }
  - { to: insulation-coordination, type: related, note: overvoltage on the healthy phases }
  - { to: distribution-network, type: used-in }
  - { to: transmission-network, type: used-in }
  - { to: converter-driven-stability, type: related, note: converters shape the negative-sequence current }
equations: [fortescue, slg-fault-current, three-phase-fault-impedant, slg-fault-impedant, pp-fault-impedant, dlg-fault-impedant, three-phase-fault-current-rf, slg-fault-current-rf, pp-fault-current-rf, dlg-earth-current-rf, slg-healthy-phase-voltage, earth-fault-factor]
problems: [fault-currents-impedant-20kv]
---

## Story

**Four shunt faults and two series faults.** A *shunt* fault joins conductors to each other or to earth at one point: the three phases together (with or without earth), one phase to earth, two phases together, two phases together and to earth. A *series* fault opens one or two conductors. Of the shunt faults on overhead lines, most are a single phase to earth, a three-phase fault is a few per cent <!-- verify: proportions of fault types on overhead lines, about 70 to 80 % single phase-to-earth, 10 to 15 % phase-to-phase, 5 to 10 % two-phase-to-earth, 3 to 5 % three-phase, in the protection textbooks -->. Yet the three-phase fault is the one that sizes the equipment, because it is the only one that is symmetrical and it is often the largest.

**One method for all of them.** Before [[symmetrical-components|Fortescue's method]] (1918) <!-- verify: Fortescue, AIEE, 1918 --> each unbalanced fault was a coupled problem in three phases. In sequence components the problem splits: the network is replaced by a positive, a negative and a zero network, each seen from the fault point, and the fault only says how to join them. The textbooks of the 1930s, Wagner and Evans first, give the connection for each type of fault <!-- verify: Wagner and Evans, Symmetrical Components, 1933, with the sequence-network connections for the types of fault -->, and the same table is still taught today. This page does the same, and adds the fault impedance, which the first calculation neglects and the real fault does not.

## Formalisation

**The method.** For each fault we write the *boundary conditions* at the fault point in phase quantities (which currents are zero, which voltages are equal), transform them with {{eq:fortescue}} into conditions on the sequence currents and voltages, and read off the connection of the networks that satisfies them. We assume the network is at no load before the fault, so that the only source is the voltage {{sym:voltageRms}} of phase a at the fault point (the Thévenin voltage), the sequence networks are passive, and the impedance seen from the fault is $Z_1$, $Z_2$ and $Z_0$ for the three sequences. The fault impedance $Z_\mathrm{f}$ is an arc, a contact with the ground, or the resistance of an earth electrode. Its place depends on the fault, as the figures show: in each phase for the three-phase fault, in the earth path for the earth faults, between the two phases for the phase-to-phase fault. In the magnitude forms below the sequence impedances are reactances $X$ and only the fault impedance is a resistance $R_\mathrm{f}$.

:::figure sequence-phasors

**Three-phase fault.** The three phases are joined, directly or through an impedance of the same value in each. Whether or not the junction is earthed does not matter: the system is balanced, and nothing flows to earth. The currents and voltages at the fault are a positive-sequence set, so only the positive network is involved, closed on the fault impedance:

:::equation three-phase-fault-impedant

:::figure fig-seq-three-phase

Bolted ($Z_\mathrm{f} = 0$) the fault voltage is zero and the current is $U/Z_1$. With a fault impedance each phase is at the voltage across its own $Z_\mathrm{f}$, a fraction $Z_\mathrm{f}/(Z_1 + Z_\mathrm{f})$ of the pre-fault voltage; there is no healthy phase. The "three-phase-to-earth" fault is the same fault with a connection to earth at the junction, and gives the same currents.

**Single phase-to-earth fault.** Phase a touches earth, directly or through an impedance. The currents of b and c are zero, so the three sequence currents are equal; the sequence networks are in series, and for the solid fault:

:::equation slg-fault-current

The fault impedance carries the whole of the current of phase a, that is three times the sequence current, so the networks see three times its value. Through an impedance in the earth path:

:::equation slg-fault-impedant

:::figure fig-seq-slg

The zero-sequence impedance sits in the denominator, so the earth-fault current depends on the neutral earthing as the other faults never do ([[neutral-earthing]]). The voltages of the healthy phases are those of the sequence networks at the fault, and follow from the same current:

:::equation slg-healthy-phase-voltage

**The impedant earth fault.** When the fault impedance is large, a tree against a line, a conductor that has broken and lies on dry ground or asphalt, the contact has a resistance of hundreds of ohms to several kilohms <!-- verify: typical resistance of high-impedance faults, from a few hundred ohms to several kilohms depending on the ground, in the literature of high-impedance fault detection -->. The magnitude form shows what happens:

:::equation slg-fault-current-rf

When $3R_\mathrm{f}$ is large next to the reactances, the current is the phase voltage over the fault resistance, whatever the network. At 20 kV and 500 Ω this is 23 A, far less than the load current of a feeder, which can be several hundred amperes, and often under the pick-up of the phase relays (see the problem). The fault is *impedant*: it is hard to see, and dangerous, since the conductor on the ground may be live and the arc may start fires. That is why earth faults get a dedicated protection set much lower than the phase relays: [[earth-fault-protection]].

**Phase-to-phase fault.** Two phases are joined, through an impedance or not, with no earth. There is no zero-sequence current, the currents of the two phases are opposed, and the positive and negative networks are in series, closed on the impedance between the phases:

:::equation pp-fault-impedant

:::figure fig-seq-pp

The current is driven by the line voltage and limited by two sequence impedances instead of one. With equal positive and negative impedances it is $\sqrt{3}/2 = 0.87$ times the three-phase fault current. The healthy phase a keeps its pre-fault voltage; the faulted phases b and c are, bolted, at minus half of it, in phase opposition to a, and with a fault impedance they move apart by the voltage across it.

**Two-phase-to-earth fault.** Two phases are joined and earthed through an impedance. The currents of b and c return through the earth as $3 I_0$. The positive network feeds the negative network in parallel with the zero network in series with $3Z_\mathrm{f}$:

:::equation dlg-fault-impedant

:::figure fig-seq-dlg

The current in the earth is a part of the fault current only, the rest going through the negative network. With a small zero-sequence impedance it is large and the phases carry more than in the phase-to-phase fault; with a large one it is small and the fault behaves like a phase-to-phase fault. Its magnitude with a resistance is:

:::equation dlg-earth-current-rf

For equal positive and negative reactances and a bolted fault, the voltage of the healthy phase is $3k/(1 + 2k)$ times the pre-fault voltage, with $k = X_0/X_1$, so that it can rise by up to 50 %.

**Series faults.** A broken conductor is the dual of a shunt fault. With *one* conductor open, no current flows in it, and the three sequence networks are in parallel across the break; with *two* conductors open, the one remaining carries the current of all three sequences, and the networks are in series, so a current flows only if the zero-sequence path (the earth return) allows it. In both, the impedances are those seen from the two ends of the break, load included, and the source is the voltage that existed across the break before it opened. A series fault produces negative-sequence and zero-sequence currents with no short circuit at all: the current falls instead of rising, so overcurrent relays do not see it, while motors and generators heat and earth-fault relays may see a residual current. A broken conductor that falls on the ground becomes an impedant earth fault.

:::figure fig-seq-open-one

:::figure fig-seq-open-two

**Simultaneous and cross-country faults, and arcs.** Real faults are not always one of the six. A *cross-country* fault is two earth faults on different phases at different places; it is a short circuit that closes through the earth, and it is typical in networks with an isolated or compensated neutral, where the first earth fault does not trip anything and the second finds the first still there. An *evolving* fault starts as one type and ends as another, as the arc spreads to the other phases. For them the method works with the same sequence networks, with the two fault points joined by a connection that is more complicated and is usually solved by a program rather than by hand. An *arc* is not a resistor: its voltage is nearly constant, of the order of a kilovolt per metre of arc <!-- verify: arc voltage gradient of the order of 1 kV per metre in air arcs --> and it may extinguish and restrike, which makes the current intermittent and non-sinusoidal; empirical formulae give an equivalent resistance that grows with the arc length and falls with the current <!-- verify: Warrington's arc resistance formula for arcs in air -->. For the calculation, an equivalent resistance is used, as in {{eq:slg-fault-current-rf}}.

**The healthy phases during an earth fault.** The voltage of a healthy phase to earth rises when another phase touches earth, by an amount that depends on the ratio $X_0/X_1$. The *earth-fault factor* is the highest voltage on a healthy phase divided by the voltage before the fault; the insulation of equipment must withstand it for the duration of the fault, and it is the criterion of "effective earthing":

:::equation earth-fault-factor

:::figure fig-earth-fault-factor

It is 1 for $X_0 = X_1$, 1.25 for $X_0 = 3 X_1$, and tends to √3, the full line voltage, when the neutral is isolated. Networks whose factor does not exceed 1.4 are called *effectively earthed*, the usual meaning for transmission networks <!-- verify: effective earthing defined by an earth-fault factor not above 1.4, X_0/X_1 not above 3 and R_0/X_1 not above 1 (IEC 60071-1 and IEEE C62.92) -->, which allows lower-rated surge arresters and graded insulation ([[insulation-coordination]]).

**Comparison.** With the sequence impedances neglecting resistance and with $X_1 = X_2$, and the fault bolted, the currents are shown by the first figure, in units of the three-phase current as functions of $X_0/X_1$. The summary table gives the formulas, the equation references and what each fault involves.

| Fault | Networks involved | Current, with a fault impedance | Healthy phase |
|---|---|---|---|
| Three-phase | positive | {{eq:three-phase-fault-impedant}} | none |
| Phase-to-earth | positive, negative and zero in series | {{eq:slg-fault-impedant}} | {{eq:slg-healthy-phase-voltage}} |
| Phase-to-phase | positive and negative in series | {{eq:pp-fault-impedant}} | unchanged |
| Two-phase-to-earth | positive, then negative ∥ (zero + $3Z_\mathrm{f}$) | {{eq:dlg-fault-impedant}} | up to 1.5 times |

:::figure fig-fault-current-vs-z0

The second figure puts the fault resistance on the horizontal axis, for the 20 kV bus of the problem. Up to a few ohms the order is set by the sequence impedances; beyond that the resistance decides, and the faults involving the earth, with their $3R_\mathrm{f}$, give the smallest currents.

:::figure fig-fault-current-vs-rf

## Orders of magnitude

On a 20 kV bus with $X_1 = X_2 = 1.2\ \Omega$ and $X_0 = 3.6\ \Omega$, the bolted currents are 9.6 kA (three-phase), 8.3 kA (phase-to-phase), 5.8 kA (phase-to-earth) and 4.1 kA (earth current of two-phase-to-earth). With a fault resistance of 10 Ω they fall to 1.1, 1.9, 1.1 and 0.6 kA. In a compensated or isolated network the earth fault is a few amperes to a few hundred amperes, set by the line capacitances. A fault resistance of 500 Ω limits a 20 kV earth fault to some tens of amperes.

## Toward the grid

The table assumes that the sources behave like machines, with a negative-sequence impedance close to the positive. Converters do not: they control their current, often to be positive-sequence only, and their negative-sequence behaviour is a matter of control ([[converter-driven-stability]]), so the phase-to-phase and two-phase-to-earth currents of a network with many converters are smaller and different from the table. Their zero-sequence behaviour depends on the transformer that connects them, and the earthing of the network. Faults with a high impedance are the ones that will worry the operator of a network with little fault current, for the margin between the fault current and the load current becomes narrower; the protection of such faults is the next page, [[earth-fault-protection]], and the magnitudes of the normal ones are those of [[short-circuit-calculation]].

## Problems

:::problem fault-currents-impedant-20kv

## Sources

- C. L. Fortescue, "Method of symmetrical co-ordinates applied to the solution of polyphase networks", *Transactions of the AIEE*, 37(2), 1918.
- C. F. Wagner and R. D. Evans, *Symmetrical Components*, McGraw-Hill, 1933.
- P. M. Anderson, *Analysis of Faulted Power Systems*, IEEE Press, 1995.
- J. L. Blackburn, *Symmetrical Components for Power Systems Engineering*, CRC Press, 1993.
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994.
- IEC 60909-0, *Short-circuit currents in three-phase a.c. systems, Part 0: Calculation of currents*, 2016.
- IEC 60071-1, *Insulation co-ordination, Part 1: Definitions, principles and rules* (definition of the earth-fault factor). <!-- verify: edition and the definition of the earth fault factor -->
- IEEE Std C62.92.1, *Guide for the Application of Neutral Grounding in Electrical Utility Systems, Part I: Introduction*. <!-- verify: number, title and year -->
