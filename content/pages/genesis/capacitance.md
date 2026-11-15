---
title: Capacitance
type: concept
part: genesis
year: 1745
years: 1745–1747
summary: A capacitor stores charge, and therefore energy, in the electric field between two conductors; its capacitance is the charge per volt.
prerequisites: [electric-field]
links:
  - { to: gauss-law, type: derives-from }
  - { to: electric-field, type: derives-from }
  - { to: leyden-jar, type: related, note: the first capacitor }
  - { to: rlc-circuit, type: prerequisite-for }
  - { to: displacement-current, type: prerequisite-for }
equations: [capacitor-def, uniform-field-voltage, parallel-plate-capacitance, capacitor-current, capacitor-energy]
problems: [capacitor-plates]
---

## Story

In October 1745 Ewald Georg von Kleist, a cleric in Cammin in Pomerania, held a glass vial of water with a nail through its cork, charged the nail from an electrostatic machine, and touched it with the other hand. He felt a violent shock. <!-- verify: Kleist, October 1745, Cammin; check the details of his set-up --> A few months later in Leiden, Pieter van Musschenbroek and his colleagues, working independently, got the same result with a glass jar of water and a wire, and Musschenbroek's letter describing a shock that he would not repeat "for the kingdom of France" spread the news all over Europe. <!-- verify: Musschenbroek's experiment (Jan 1746) and the often-quoted remark about the kingdom of France; check it is documented rather than legend --> The device became known as the *Leyden jar* ([[leyden-jar]]): the first capacitor, a way to store far more charge than a rubbed body could keep by itself.

Nobody understood where the charge was kept. The natural guess was that it was in the water. [[benjamin-franklin|Franklin]], from 1747 on, took a jar apart and showed that the charge actually resides in the glass: the water and the metal outside can be replaced by other conductors, and the same shock comes. <!-- verify: Franklin's experiment with the dissected Leyden jar (letters of 1747–1749 to Collinson; Experiments and Observations); check the year --> He also saw that the jar holds equal and opposite charges on its two sides: positive on one, negative on the other, which is why a jar cannot be charged unless the outer coating can supply or take away charge, for instance by being held in the hand or earthed.

A flat sheet of glass coated with metal on each face, the "Franklin square", behaved just as the jar did, and showed that the shape of the container did not matter, only the two conducting surfaces and the thin insulator between them. <!-- verify: Franklin's flat glass "plate" experiments, c. 1748 -->

## Formalisation

Two conductors, with charge $+q$ on one and $-q$ on the other, have a potential difference (a voltage) between them. Doubling the charge doubles the field everywhere, so the voltage doubles. The ratio of the two does not depend on either, only on the geometry of the conductors. It is the **capacitance** {{sym:capacitance}} of the pair:

:::equation capacitor-def

The unit is the farad (F), the coulomb per volt. The farad is a large unit: real capacitors are measured in microfarads, nanofarads or picofarads.

The simplest case is two parallel plates of area {{sym:area}} separated by a small gap {{sym:gap}}, so that the field between them is almost uniform. The voltage across a uniform field is:

:::equation uniform-field-voltage

Gauss's law ([[gauss-law]]) on a box around one plate gives the field in terms of the charge on it, and the capacitance follows:

:::equation parallel-plate-capacitance

:::figure fig-parallel-plate

Capacitance grows with the area and falls with the gap, which fits the idea of storing charge: a larger plate holds more charge at the same field, and a thin gap needs less voltage for the same field. Filling the gap with an insulator, a *dielectric*, increases the capacitance by a factor that depends on the material; the formula above is for vacuum or air. Edge effects are neglected, so the formula holds when the plates are much larger than the gap.

The charge on the plate is {{sym:charge}} = {{sym:capacitance}}{{sym:voltage}}, so when the voltage changes, a current flows in the circuit to bring or remove charge. Differentiating gives the relation used in circuit analysis:

:::equation capacitor-current

The capacitor does not conduct a direct current, but it passes alternating current more easily the faster the voltage changes. It also stores energy, in the electric field of the gap:

:::equation capacitor-energy

This is the electric twin of the energy stored in an [[inductance]]. Together they make oscillations possible: the energy swings back and forth between the electric field of a capacitor and the magnetic field of an inductor, the subject of the [[rlc-circuit]].

There is a puzzle in the charging of a capacitor: the current flows in the wires, but no charge crosses the gap. Maxwell's resolution is the [[displacement-current]].

## Toward the grid

**Reactive power.** Capacitors are widely used on power networks. Loads such as motors draw reactive power that makes the current lag behind the voltage, and capacitor banks installed in substations and factories supply it locally, which reduces the current on the line and the losses. See [[voltage-control]].

**Cables and lines.** Any two conductors separated by an insulator form a capacitor, and a power cable is a long one: the core and the sheath, with insulation between, have a capacitance of the order of 100 to 300 nF per km, depending on voltage level and design, so a long underground cable draws a considerable charging current even without a load. <!-- verify: typical capacitance per km of HV cables (order of 0.1–0.3 µF/km); check a source -->  An overhead line has a much smaller capacitance, but it matters at high voltage and long distance. This is developed in [[transmission-lines]].

**Smoothing and storage.** In power electronics, capacitors on the DC side of converters smooth the voltage and store energy for a fraction of a cycle.

## Orders of magnitude

- A Leyden jar: of the order of a nanofarad. <!-- verify: order of magnitude of a Leyden jar capacitance (about 1 nF), check a source -->
- Two plates of 1 m² separated by 1 mm of air: about 9 nF. This follows from {{eq:parallel-plate-capacitance}} with {{sym:eps0}} $= 8.85\times10^{-12}$ F/m.
- A 1 F capacitance with plates 1 mm apart would need an area of about 100 km² of plates, in vacuum: hence the use of dielectrics, folded films and, for supercapacitors, porous electrodes.

## Problems

:::problem capacitor-plates

## Sources

- E. G. von Kleist, letters of 1745–1746, in J. G. Krüger, *Geschichte der Erde*, 1746; see Heilbron below.
- P. van Musschenbroek, letter to R.-A. F. de Réaumur, 1746, *Histoire de l'Académie royale des sciences* (1746).
- B. Franklin, *Experiments and Observations on Electricity, Made at Philadelphia in America*, London, 1751.
- J. L. Heilbron, *Electricity in the 17th and 18th Centuries*, University of California Press, 1979.
