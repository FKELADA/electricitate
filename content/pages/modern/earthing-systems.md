---
title: "Earthing systems: TN, TT and IT"
type: concept
part: modern
summary: "An earthing system says how the source's neutral and the metal parts of an installation are tied to the ground. It decides what an insulation fault looks like: a short circuit (TN), a small leak through the soil (TT), or almost nothing (IT), and so which device must clear it."
prerequisites: [three-phase-systems, kirchhoff-laws]
links:
  - { to: protection, type: related, note: breakers and fuses and residual-current devices }
  - { to: distribution-network, type: used-in, note: the system is chosen per installation }
  - { to: three-phase-systems, type: derives-from, note: the star point and the neutral }
  - { to: ohms-law, type: derives-from, note: the fault loop }
  - { to: symmetrical-components, type: related, note: the zero-sequence path of an earth fault }
  - { to: short-circuit-calculation, type: related, note: single-phase fault currents }
  - { to: insulation-coordination, type: related, note: the earth electrode also takes lightning }
  - { to: household-appliances, type: used-in, note: why the plug has an earth pin }
  - { to: transformer, type: related, note: the source is a transformer secondary }
  - { to: ev-charging-v2g, type: related, note: DC leakage and the type of residual-current device }
equations: [fault-loop-current, tt-touch-voltage, rcd-earth-resistance-limit]
problems: [tt-earth-fault-rcd]
---

## Story

**What goes wrong.** Take a washing machine with a metal case. The insulation of one conductor inside it ages and fails, and the live conductor touches the case. Nothing seems to happen: the machine works, the case sits at the potential of the live wire, and the first person who touches it and a tap closes the circuit through their body. The current that matters for a person is small: the effects start at a few milliamperes and the heart is at risk from some tens of milliamperes in a fraction of a second <!-- verify: IEC 60479 thresholds, perception at about 0.5 mA, let-go limits around 10 mA, ventricular fibrillation risk from about 30 mA for durations of the order of a second -->. The conventional limit for a touch voltage that may be sustained is 50 V in dry conditions, and 25 V in wet or special places <!-- verify: IEC 60364 conventional touch voltage limits 50 V a.c. and 25 V in special locations -->.

**Two ideas.** The first is to *bond* the exposed metal parts together, and *earth* them, so that no two parts one can touch at once differ by much. The second is to decide how the fault current returns to the source and to arrange for a device to cut off the supply quickly. The ways of doing it are the **earthing systems** of IEC 60364 <!-- verify: IEC 60364-1 and 60364-4-41 as the references for earthing systems and protection against electric shock -->. They are named with two letters taken from the French: the first says how the *source* is related to earth, T for *terre* (directly earthed) or I for *isolé* (isolated, or earthed through a high impedance); the second says how the *exposed conductive parts* of the installation are earthed, T for *terre* (by their own electrode) or N for *neutre* (by a connection to the source's neutral) <!-- verify: origin of the letters T, N, I from the French terre, neutre, isolé -->.

## Formalisation

**TN: a fault is a short circuit.** In a TN system the star point of the source is earthed, and the exposed parts are connected to it by a protective conductor (PE). A fault from a phase to a frame then closes a loop of metal only: phase conductor out, protective conductor back.

:::figure fig-earthing-tn

Its current is limited by the loop impedance {{sym:impedance}}, which includes the source's own impedance and the conductors:

:::equation fault-loop-current

It is large (tens or hundreds of amperes in a 230 V installation, with a loop impedance of a few tenths of an ohm to some ohms) and an ordinary breaker or fuse clears it, provided the current exceeds the value that trips it in the time that the standard requires: 0.4 s for final circuits of 230/400 V, and up to 5 s for distribution circuits <!-- verify: IEC 60364-4-41 maximum disconnection times for TN systems, 0.4 s at 230 V phase-to-earth for final circuits up to 32 A, 5 s for distribution circuits -->. This sets a maximum *length* of cable for each breaker, because the loop impedance grows with it. There are three variants, according to what the neutral conductor N and the protective conductor PE do:

- **TN-S**: N and PE separate all the way from the source to the load.
- **TN-C**: a single conductor, PEN, plays both roles all the way. It saves a conductor, but a break in it can put the line voltage on the frames, and residual-current devices cannot work.
- **TN-C-S**: PEN upstream, split into N and PE at the origin of the installation. Common on public networks in several countries <!-- verify: TN-C-S used in the UK as PME, and widely in Germany and elsewhere -->.

**TT: a fault is a small leak through the soil.** In a TT system the source and the installation each have their own earth electrode, and there is no wire between the two. The fault current closes through the ground, through the two electrodes in series:

:::figure fig-earthing-tt

The frame then sits at the voltage across the installation's electrode, a divider of the phase voltage:

:::equation tt-touch-voltage

With electrodes of 10 Ω and 40 Ω on a 230 V network this is 184 V, while the current is only 4.6 A, a fraction of the trip current of the breaker, as the problem below shows. The breaker does not see the fault, and the frame stays at a dangerous voltage. So TT *requires* a **residual-current device** (RCD). It sums, in a ring-shaped transformer, the currents in all the live conductors; in a healthy circuit they cancel, and any current that leaves through a fault, a frame or a person shows up as a difference, which trips it at its rated residual current. It sets the largest earth resistance that can be accepted:

:::equation rcd-earth-resistance-limit

For 50 V and 300 mA that is 167 Ω; for 30 mA, 1.67 kΩ. A modest electrode will do, which makes TT cheap to build for houses, and it is a *local* arrangement: the neighbour's fault does not appear on my frame.

**IT: the first fault is almost nothing.** In an IT system the source is isolated from earth (or earthed through a high impedance), and the frames are earthed locally.

:::figure fig-earthing-it

After a first fault from a phase to a frame there is no return path to the source except the small capacitances of the cables to earth, so the current is a few milliamperes at most, and no one is endangered. The supply is *not* interrupted. An **insulation monitoring device**, which typically injects a small signal between the network and earth and watches the resistance of the insulation, gives an alarm, and maintenance has time to find the fault. A second fault, on another phase, would be a short circuit through the earthing wires, and would trip the protection: the second fault must be avoided, which is why the first is to be located and cleared.

## Which, and where

**Why IT in hospitals and plants.** The point of IT is *continuity*. In operating theatres, a supply that trips at the first fault would switch off life-support equipment, and the standard asks for an IT arrangement in the most critical medical rooms, with an isolating transformer and a monitoring device <!-- verify: IEC 60364-7-710 requirement of a medical IT system for medical locations of group 2 -->. The same logic applies in some process industries, in mines and on ships, where an interruption costs more than a maintenance visit.

**Where the others are used.** TT is the usual arrangement for homes and small buildings supplied from the public low-voltage network in France and in several other countries; TN-S and TN-C-S are common in the United Kingdom and Germany <!-- verify: TT as the usual arrangement of public networks in France, Belgium, Italy and others; TN-C-S in the UK; TN-S in Germany -->. A TN system has the advantage of a loop of low impedance, so every protective device is an overcurrent device; its disadvantage is that a fault current of hundreds of amperes flows in the building's metalwork. A single site can use several systems, if its parts are separated by transformers.

**Medium voltage and the zero sequence.** The same question is put for the neutrals of medium-voltage networks, earthed directly, through an impedance, through a tuned coil, or isolated, and the answer sets the zero-sequence impedance of the network, and with it the earth-fault current of {{eq:slg-fault-current}} ([[symmetrical-components]]).

## Orders of magnitude

A phase voltage of 230 V; a safe touch voltage of 50 V; trip currents of 30 mA (personal protection) and 300 mA (fire and equipment protection); loop impedances of 0.1 to 2 Ω in TN; electrodes of 10 to 100 Ω in TT. A first-fault current in IT of a few mA, from cables of a few hundred metres. Loop current in TN with 0.4 Ω: 575 A.

## Toward the grid

**New loads, new leaks.** Converters, such as those of an [[ev-charging-v2g|electric-vehicle charger]], can produce *DC* leakage currents that blind an ordinary residual-current device: the standards distinguish several types of device according to the shape of the fault current they detect, and chargers are required to include DC protection <!-- verify: RCD types AC, A and B (or A with 6 mA DC detection) and their requirements for EV charging -->. **Lightning and the earth electrode** are the next topic, in [[insulation-coordination]]: the same electrode that holds a frame at a safe voltage takes the surge current of a stroke. **The system in the grid.** At the scale of the [[distribution-network]] the earthing of neutrals sets how a fault current is seen by [[protection]].

## Problems

:::problem tt-earth-fault-rcd

## Sources

- IEC 60364-1, *Low-voltage electrical installations, Part 1: Fundamental principles, assessment of general characteristics, definitions*, and IEC 60364-4-41, *Protection against electric shock*. <!-- verify: titles, editions and years -->
- IEC 60364-7-710, *Requirements for special installations or locations: Medical locations*. <!-- verify: number and title -->
- IEC TS 60479-1, *Effects of current on human beings and livestock, Part 1: General aspects*. <!-- verify: number, title, edition -->
- Schneider Electric, *Cahier technique* on earthing systems in low-voltage networks (the "Earthing systems in LV" booklet). <!-- verify: author, number, year; do not cite until checked -->
- NF C 15-100 (France) and BS 7671 (United Kingdom), national installation standards implementing the IEC 60364 series. <!-- verify: numbers and editions -->
