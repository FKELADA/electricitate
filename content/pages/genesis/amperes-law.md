---
title: Ampère's circuital law
type: law
part: genesis
year: 1826
summary: The circulation of the magnetic field around a closed loop equals the current threading it, times the permeability of vacuum.
prerequisites: [electric-current, biot-savart-law]
links:
  - { to: andre-marie-ampere, type: discovered-by }
  - { to: biot-savart-law, type: related, note: two descriptions of the field of steady currents }
  - { to: displacement-current, type: led-to, note: Maxwell fixes the limit }
  - { to: inductance, type: prerequisite-for }
equations: [ampere-integral, wire-field, solenoid-field]
problems: [power-line-field]
---

## Story

In his work of 1820–1826, [[andre-marie-ampere|Ampère]] showed that the magnetic effects of currents can be described by forces between current elements, in a theory published in full in 1826. What textbooks now call Ampère's law, a statement about the field of a current around a closed loop, is not written in this form in his memoir. It is the modern way of expressing the same content. <!-- verify: the line-integral form of "Ampère's law" is due to Maxwell (Treatise, 1873) and not to Ampère himself; check the exact attribution -->

The form is simple and powerful. Walk around any closed loop in space, and add up the component of the magnetic field along your path. The total depends only on how much current passes through the loop, not on its shape or on the currents outside.

For a long wire, that gives the answer of Biot and Savart in a line. For a tightly wound coil, it gives the uniform field inside a solenoid, the coil to which Ampère gave its name.

:::figure fig-wire-field

## Formalisation

For steady currents, the circulation of {{sym:Bvec}} around a closed path {{sym:length}} equals {{sym:mu0}} times the current {{sym:current}} through the loop:

:::equation ampere-integral

In this encyclopedia the law is derived from the canonical Ampère–Maxwell equation by dropping the term that vanishes when nothing changes in time, then applying Stokes' theorem. So the circuital law is the *steady-current* version of a more general equation, and not the other way around.

The law is useful when symmetry says that the field has the same size all along the chosen loop, so that the integral reduces to a product. Two cases:

:::equation wire-field

A long straight wire: by symmetry the field circles the wire with the same strength at all points of a circle of radius {{sym:distance}}, and the loop is that circle. This is also what the [[biot-savart-law|Biot–Savart law]] gives after integration along the wire, with more effort.

:::equation solenoid-field

A long solenoid with {{sym:turnsPerLength}} turns per unit length: the loop is a rectangle, half inside and half outside the coil, and it encloses a number of turns proportional to its length.

The problem [[power-line-field]] applies the wire field to a power line.

### The limit

Ampère's law holds only for *steady* currents. The failure is easy to see. Surround a wire that charges a capacitor with a loop. The surface bounded by the loop can be a disc that the wire crosses, or a bag-shaped surface that passes between the plates, where no charge flows. The first surface has a current through it, the second has none, and yet they share the same loop, and the same circulation. The law gives two different answers for one loop.

Maxwell saw the problem, in the early 1860s, and repaired it by adding a term: a changing electric field acts like a current in producing a magnetic field. That is the [[displacement-current|displacement current]], and with it the law is complete, and electromagnetic waves become possible.

## Toward the grid

The same law says what happens in an inductor, a transformer or a machine: the current in a coil sets up the magnetic field in the magnetic circuit, in much the way a voltage sets up a current in an electrical circuit. This is the starting point of the study of [[inductance]], where the flux produced by a current is measured by one number, the inductance.

## Sources

- A.-M. Ampère, *Théorie mathématique des phénomènes électro-dynamiques, uniquement déduite de l'expérience*, Paris, 1826.
- J. C. Maxwell, "On Physical Lines of Force", *Philosophical Magazine* (1861–1862); *A Treatise on Electricity and Magnetism*, 1873.
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 13 and 18.
- O. Darrigol, *Electrodynamics from Ampère to Einstein*, Oxford University Press, 2000.
