---
title: Electric field and potential
type: concept
part: genesis
year: 1845
summary: The electric field is the force a charge would feel per unit charge, and the potential is its integral, the quantity that a voltmeter measures.
prerequisites: [coulombs-law]
links:
  - { to: coulombs-law, type: derives-from }
  - { to: michael-faraday, type: related, note: lines of force }
  - { to: gauss-law, type: prerequisite-for }
  - { to: capacitance, type: prerequisite-for }
equations: [point-charge-field, force-on-charge, potential-gradient, point-charge-potential]
labs: [charges-field]
---

## Story

[[coulombs-law|Coulomb's law]] says how two charges act on each other across empty space, and for several decades that was how electricity was thought about: forces acting at a distance between particles, as in Newton's gravitation. [[michael-faraday|Michael Faraday]] could not accept it. From the 1830s he explained electric and magnetic effects through *lines of force* that fill the space around bodies, curved lines that run from charge to charge, and that pull along their length and push each other apart sideways. <!-- verify: Faraday's use of "lines of force" for electricity (Experimental Researches, series 11 and 12, 1837–1838; and the 1852 paper "On the physical character of the lines of magnetic force") -->

He had no mathematics to put into them, and for many physicists they were a way of speaking. Meanwhile, others were making the quantitative side precise. For gravitation, and then for electricity, Laplace and Poisson had shown that all the force at a point could be derived from a single function of position, which George Green in 1828 named the *potential*. <!-- verify: Green's "An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism" (1828) introduced the term potential function; Laplace and Poisson's earlier work -->

In 1855–1856 [[james-clerk-maxwell|James Clerk Maxwell]] joined the two views in "On Faraday's Lines of Force": the lines are real, they have a direction and a density at each point, and a precise mathematical object describes them, the *field*. This is the change of viewpoint that makes everything after it possible. The charge does not act on a distant charge. It modifies the space around it, and the space acts on the other charge.

:::figure fig-charge-field-lines

## Formalisation

The **electric field** at a point is the force that a small positive test charge placed there would feel, divided by its charge. Turned around, a charge {{sym:charge}} in a field {{sym:electricField}} feels the force:

:::equation force-on-charge

The field of a point charge, at a distance {{sym:distance}} from it, is radial and decreases with the square of the distance:

:::equation point-charge-field

The field of several charges is the vector sum of the fields of each, which is the superposition principle. In this registry the point-charge field is derived from [[gauss-law|Gauss's law]], and the field is the root: Coulomb's law, as a force between two charges, follows from the two equations above.

In electrostatics, nothing changes in time, and the Maxwell–Faraday equation reduces to a statement that the field has no circulation. A field with that property is the gradient of a scalar function, the **potential** {{sym:potential}}:

:::equation potential-gradient

The minus sign makes the field point from high to low potential, the way a ball rolls downhill. Where the potential changes rapidly with position, the field is strong. The potential has a physical meaning only through differences, and a difference of potential between two points is the voltage between them. The potential of a point charge, taking zero far away, is:

:::equation point-charge-potential

Lines of equal potential, the equipotentials, always cross the field lines at a right angle. The surface of a conductor in equilibrium is an equipotential, which is why field lines leave it perpendicular to its surface.

The limits of the equation are as important as the equation: the relation {{eq:potential-gradient}} holds only for static fields. In a changing magnetic field the electric field has a circulation, and a voltage depends on the path: see [[faraday-lenz-law]].

## Lab

Move charges around and watch the field and the equipotentials change. Check that the field is stronger where the lines come closer together, and that it is zero at the midpoint between two equal charges.

:::lab charges-field

## Toward the grid

The field matters wherever there is high voltage. Around a conductor at high potential, the field is strongest where the surface is the most curved: on thin wires, sharp edges, bolts and nuts. Air stays an insulator up to a field of roughly 3 MV/m near sea level; above that, it breaks down. <!-- verify: dielectric strength of air, about 3 MV/m (3 kV/mm) for uniform fields at standard conditions -->

On a high-voltage line, when the field at the surface of the conductor exceeds a threshold a little below that, a faint discharge appears in the air around the wire. It is called *corona*, and it hisses and crackles, particularly in damp weather, and wastes some power. To reduce it, line designers use conductors of larger diameter, or bundles of two to four conductors in parallel, which behaves as a single thicker conductor from the point of view of the field. Corona and the choice of clearances are discussed with the [[transmission-lines]].

## Sources

- M. Faraday, *Experimental Researches in Electricity*, series 11–12 (1837–1838).
- G. Green, *An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism*, Nottingham, 1828.
- J. C. Maxwell, "On Faraday's Lines of Force", *Transactions of the Cambridge Philosophical Society* 10 (1856).
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 1–4.
