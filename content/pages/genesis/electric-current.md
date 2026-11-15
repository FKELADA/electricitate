---
title: Electric current and charge conservation
type: concept
part: genesis
summary: "Current is charge in motion: how much crosses a section per second, how it spreads through a conductor, and why it never appears or vanishes."
prerequisites: [electric-charge]
links:
  - { to: electric-charge, type: derives-from }
  - { to: voltaic-pile, type: derives-from, note: the first steady source }
  - { to: ohms-law, type: prerequisite-for }
  - { to: amperes-law, type: prerequisite-for }
  - { to: kirchhoff-laws, type: prerequisite-for }
equations: [current-def, continuity]
---

## Story

For most of the eighteenth century, electricity meant *charge at rest*, or charge moving for an instant: a spark, the discharge of a Leyden jar. Experimenters knew that electricity could travel along a wire, but there was no way of sustaining the flow.

The [[voltaic-pile|pile of 1800]] changed this. For the first time, electricity moved steadily, for minutes or hours, through a wire. That was a new thing to study and it needed a word and a measure. The word *current* was borrowed from rivers, and early writers spoke of the "galvanic fluid" flowing from one end of the pile to the other. The measure took longer: the unit, the ampere, honours [[andre-marie-ampere|Ampère]], who made current measurable by its magnetic effect after [[oersted-1820|Ørsted's discovery]].

A convention from this era still catches students out. [[benjamin-franklin|Franklin]] had labelled one kind of electricity positive and the other negative, with no way of knowing which one actually moves in a metal. Current was defined as the flow of positive charge, from the positive terminal to the negative one outside the source. In a metal, it is in fact the electrons that move, and they travel the other way. The convention stayed, since all the physics comes out the same: a flow of negative charge to the left is the same current as a flow of positive charge to the right.

:::figure current-section

## Formalisation

The current through a section of a conductor is the charge {{sym:charge}} that crosses it per unit time {{sym:time}}:

:::equation current-def

One ampere is one coulomb per second.

Current says how much charge crosses a section, not where it goes inside it. For that we use the *current density* {{sym:currentDensity}}, a vector: its direction is the direction of the flow of positive charge, and its magnitude is the current per unit area of a section perpendicular to the flow. The current through any surface is the flux of {{sym:currentDensity}} through it. In a wire of uniform section, the current density is simply the current divided by the area, with the same value across the whole section when the current is steady. The relation between {{sym:currentDensity}} and the electric field that drives it, Ohm's law in its local form, is on [[ohms-law]].

Charge is never created or destroyed. If it leaves a small volume, there must be less of it inside. Written for a point of space, with the charge density {{sym:chargeDensity}}, this says that the outflow of current density, the divergence, equals the rate at which the charge density falls:

:::equation continuity

This is the *continuity equation*. In steady conditions the charge density does not change, so the divergence of {{sym:currentDensity}} is zero: whatever enters a region leaves it. For a circuit, that becomes the statement that the same current flows through every section of a series loop, and later, at a node, that the currents entering sum to the currents leaving ([[kirchhoff-laws]]).

The continuity equation is not an additional law. It is contained in Maxwell's equations: take the divergence of the Ampère–Maxwell law, note that the divergence of a curl is always zero, and replace the divergence of the electric field with the charge density using Gauss's law. The derivation is in the registry, in the equation page of `continuity`: open it from the card above. The result is worth a pause. Maxwell's equations are consistent with charge conservation only *because* of the displacement current term that Maxwell added in the 1860s; without it, they would contradict it ([[displacement-current]]).

## Orders of magnitude

- A charge moves slowly even when the current is large. In a 1 mm² copper wire carrying 1 A, with about 8.5 × 10²⁸ free electrons per cubic metre, the average drift speed of the electrons is about 0.07 mm/s. The electric signal travels at a good fraction of the speed of light; the charge itself barely moves.
- A household appliance draws a few amperes, a lightning stroke tens of kiloamperes for microseconds, a short-circuit fault on a transmission line some tens of kiloamperes for tens of milliseconds.

## Toward the grid

A conductor can carry only so much current before it overheats, so the *current* is what limits a cable, a transformer winding or a line, rather than the power it transmits. This is why the grid transmits power at high voltage: for the same power, a higher voltage means a lower current, and so thinner conductors and smaller losses. The next steps, [[ohms-law|Ohm's law]] and [[kirchhoff-laws|Kirchhoff's laws]], turn the idea of current into the tools of circuit analysis.

## Sources

- A. Volta, letter to J. Banks, 20 March 1800, *Philosophical Transactions of the Royal Society* 90 (1800).
- A.-M. Ampère, *Théorie mathématique des phénomènes électro-dynamiques uniquement déduite de l'expérience*, Paris, 1826.
- J. C. Maxwell, *A Treatise on Electricity and Magnetism*, 1873, vol. 1.
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 13 and 14.
- J. D. Jackson, *Classical Electrodynamics*, 3rd ed., Wiley, 1999, section 6.1 (charge conservation).
