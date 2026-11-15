---
title: Coulomb's law
type: law
part: genesis
year: 1785
summary: The force between two point charges at rest is proportional to the product of the charges and inversely proportional to the square of their distance.
prerequisites: [electric-charge]
links:
  - { to: charles-augustin-coulomb, type: discovered-by }
  - { to: electric-charge, type: derives-from }
  - { to: gauss-law, type: derives-from, note: in this registry, the force follows from the field }
  - { to: electric-field, type: prerequisite-for }
equations: [coulomb-force, point-charge-field, force-on-charge]
problems: [hydrogen-coulomb]
labs: [charges-field]
---

## Story

By the 1750s experimenters knew that electric charges attract and repel, but not how the force changes with distance. Guesses abounded, and the obvious model was the other great action at a distance, Newton's gravitation, which weakens with the square of the distance.

In 1767 Joseph Priestley gave an indirect argument for it. Franklin had told him that a hollow metal vessel, charged, showed no electricity inside, and that a cork ball hung inside felt nothing. Priestley remembered that the same is true of gravity inside a hollow shell, and wrote that the electric force might therefore follow the same law. It was an inference from an analogy, not a measurement. <!-- verify: Priestley, History and Present State of Electricity (1767), the passage on Franklin's experiment with the cup; check the details and Priestley's wording before quoting -->

Henry Cavendish went further and measured. Around 1771–1773 he charged a sphere inside a hollow shell made of two hemispheres, joined them, and checked with an electrometer whether any charge had passed to the inner sphere once the shell was earthed. He found none to within the limits of his instrument, and concluded that the force varies as the distance to a power within about 2 per cent of $-2$. He never published it. His manuscripts were edited by James Clerk Maxwell in 1879, more than a century later. <!-- verify: dates of Cavendish's experiment (c. 1771–1773) and his exponent limit (about 1/50), from Maxwell's 1879 edition -->

The public measurement came from [[charles-augustin-coulomb|Charles-Augustin Coulomb]]. In memoirs presented to the Académie royale des sciences in 1785 he reported measurements made with a torsion balance he had designed: a light horizontal needle hung from a very fine silver wire, with a charged ball at one end. A second charged ball brought near pushed the needle round and twisted the wire, and the wire's torsion, proportional to the angle, balanced the electric force. Turning the top of the wire by a known amount brought the balls closer, and he could read off the force at several distances.

:::figure fig-torsion-balance

The measurement was hard for good reasons. The forces are tiny, much smaller than the weight of the balls, so he needed a very sensitive balance with almost no friction. Charge leaks away through humid air within minutes, so the readings had to be fast. And to compare different charges he used a trick: touching a charged ball with an identical uncharged one shares the charge equally between them, halving it. <!-- verify: Coulomb's charge-halving method and his distance measurements (repulsion at three separations) in the 1785 first memoir -->

His result was that the repulsion between two small charged bodies varies inversely as the square of the distance, and that the force is proportional to each of the charges. The unit of charge, the coulomb, was named after him by the electrical congress of 1881. <!-- verify: unit named at the International Electrical Congress in Paris, 1881 -->

## Formalisation

For two point charges at rest, separated by a distance {{sym:distance}}, the force on each, along the line joining them, is:

:::equation coulomb-force

A positive force means repulsion (same signs), a negative one attraction. The constant {{sym:eps0}}, the vacuum permittivity, fixes the strength of electric forces in SI units. The law is symmetric: each charge pulls or pushes the other with the same force, in the opposite direction.

In this encyclopedia Coulomb's law is not the starting point. The canonical statement is Gauss's law, one of Maxwell's equations ([[gauss-law]]), and Coulomb's law is derived from it in two steps. Gauss's law, applied to a sphere around a point charge, gives the field of that charge:

:::equation point-charge-field

and the force on a second charge in that field is the electric part of the Lorentz force:

:::equation force-on-charge

Combining them gives {{eq:coulomb-force}}. History ran the other way: Coulomb measured the force, and Gauss and Maxwell generalised it into a local law that holds for any distribution of charge.

The resemblance with Newton's gravitation is striking. In both cases the force falls with the square of the distance and is proportional to a property of each body (mass in one case, charge in the other). The differences matter as much: gravity is always attractive, while electric forces can attract or repel and are able to cancel almost exactly. The electric force between two protons is far greater than their gravitational attraction, and yet the world is not electrically dominated, because matter is made of almost equal amounts of positive and negative charge.

:::figure fig-charge-field-lines

The same law explains why the field of two opposite charges looks as it does: the force on a small positive test charge is the vector sum of the forces from each charge, and the lines in the figure trace its direction.

## Lab

Place a few charges, move them, and look at the force and the field around them. Try an electric dipole, then two like charges, and look for the points where the force on a test charge vanishes.

:::lab charges-field

## Toward the grid

Around a high-voltage conductor the electric field is a map of the force that would act on any charge nearby. The field is strongest at the surface of the conductor, particularly where the surface is curved sharply, and weakens with distance. Air can only withstand a limited field before it breaks down and conducts.

That is the reason for the long strings of insulators on a transmission tower: they keep the line at a distance from the grounded steel, and their ridged shape lengthens the surface path along which a spark could creep, particularly in rain or pollution. It is also why high-voltage lines use bundles of several conductors instead of a single thick one: that lowers the field at the surface. Detail belongs to [[transmission-lines]] and to the discussion of the field in [[electric-field]].

## Orders of magnitude

- Two charges of 1 C, 1 m apart: about $9\times10^9$ N, roughly the weight of a million tonnes.
- That is why a coulomb is a very large static charge: no one can collect it on an object, since the repulsion between its parts would break the object apart, or ionise the air around it long before.
- Static charges encountered in practice are of the order of nanocoulombs to microcoulombs, and forces between them are fractions of a newton to a few newtons.
- Inside the hydrogen atom, the electron and proton attract each other with about $8\times10^{-8}$ N, small in absolute value but enormous relative to the electron's mass (problem [[hydrogen-coulomb]]).

## Problems

:::problem hydrogen-coulomb

## Sources

- J. Priestley, *The History and Present State of Electricity*, London, 1767.
- H. Cavendish, manuscripts published in J. C. Maxwell (ed.), *The Electrical Researches of the Honourable Henry Cavendish*, Cambridge, 1879.
- C.-A. Coulomb, "Premier mémoire sur l'électricité et le magnétisme" and "Second mémoire…", *Histoire de l'Académie royale des sciences* (1785, published 1788).
- J. L. Heilbron, *Electricity in the 17th and 18th Centuries*, University of California Press, 1979.
- C. S. Gillmor, *Coulomb and the Evolution of Physics and Engineering in Eighteenth-Century France*, Princeton University Press, 1971.
