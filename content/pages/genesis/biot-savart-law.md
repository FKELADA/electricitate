---
title: Biot–Savart law
type: law
part: genesis
year: 1820
summary: The magnetic field of a current, built up from the contribution of each small element of wire.
prerequisites: [electric-current, oersted-1820]
links:
  - { to: oersted-1820, type: derives-from }
  - { to: amperes-law, type: related }
  - { to: magnetic-flux, type: prerequisite-for }
  - { to: faraday-lenz-law, type: prerequisite-for }
equations: [biot-savart, wire-field]
problems: [power-line-field]
---

## Story

Once [[oersted-1820|Ørsted's needle]] had shown that a current acts on a magnet, the next question was *how much*, and *at what distance*. In Paris, Jean-Baptiste Biot, a physicist, and Félix Savart, a young physician and experimenter, took on this question in the autumn of 1820. <!-- verify: Biot (1774–1862) and Savart (1791–1841) roles and dates -->

Their method was elegant. They placed a small magnetised needle near a long straight wire carrying a current and set it oscillating, like a pendulum. The faster it swings, the stronger the force on it. By timing the oscillations at different distances from the wire, they measured how the force changed. Two results stood out: the force on the needle is perpendicular to the plane containing the needle and the wire, and it falls off *as the inverse of the distance* to the wire. They reported this to the Académie des sciences at the end of October 1820. <!-- verify: date of the communication (30 October 1820) and the oscillation method -->

A long wire is only one shape. For any other circuit, one must cut it into small elements. Biot reported that Pierre-Simon Laplace had shown that the measured result for the straight wire could be obtained by adding up contributions from each tiny piece of the wire, each acting with a force falling as the inverse square of its distance. <!-- verify: Laplace's role is reported by Biot in his Précis élémentaire de physique expérimentale, 3rd ed. 1824; check the exact attribution and wording --> That is the law named after Biot and Savart, in the differential form that Laplace suggested.

:::figure fig-wire-field

## Formalisation

The law gives the magnetic field {{sym:Bvec}} created at a distance {{sym:distance}} by a small element {{sym:length}} of a wire carrying a current {{sym:current}}:

:::equation biot-savart

The cross product says that the field circles the wire, as Ørsted's needle showed. The field of a whole circuit is the sum, in other words an integral, of the contributions of its elements.

History ran from experiment to law. In this encyclopedia, the logic runs the other way. The Biot–Savart law is not a starting point: it follows from the magnetostatic part of Maxwell's equations, the two laws for the divergence of the magnetic field and the curl of the magnetic field with steady currents. The derivation is on the equation page, with each step marked by the law it uses.

The best-known result of the law is the field of a long straight wire, the very case measured in 1820:

:::equation wire-field

This formula can be obtained in two ways. One is to integrate the Biot–Savart law along an infinite wire. The other, much shorter, is to use [[amperes-law|Ampère's circuital law]] together with the symmetry of the problem. In the registry, the second route is the one recorded (the formula is derived from Ampère's law), but both give the same answer, as they must: they are the same physics.

The field falls as 1/{{sym:distance}}: twice as far, half as strong. That is the 1820 result, and a good reason for a power-line engineer to know it. See the problem [[power-line-field]].

## Toward the grid

Every conductor of the grid creates a magnetic field around it, following this law, and the field of a three-phase line depends on how the conductors are placed. The fields are one reason for the clearances and the spacing of lines. They also decide the mutual inductance between conductors, and thus how a fault on one phase appears on the others.

## Sources

- J.-B. Biot, F. Savart, "Note sur le magnétisme de la pile de Volta", *Annales de chimie et de physique* 15 (1820), 222–223.
- J.-B. Biot, *Précis élémentaire de physique expérimentale*, 3rd ed., Paris, 1824.
- J. D. Jackson, *Classical Electrodynamics*, 3rd ed., Wiley, 1999, chapter 5.
- O. Darrigol, *Electrodynamics from Ampère to Einstein*, Oxford University Press, 2000.
