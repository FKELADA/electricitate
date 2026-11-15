---
title: Gauss's law
type: law
part: genesis
year: 1813
years: 1813–1865
summary: Electric field lines start on positive charges and end on negative ones; the net flux of the field through a closed surface measures the charge inside.
prerequisites: [electric-field]
links:
  - { to: coulombs-law, type: generalises, note: Coulomb's law is its special case for a point charge }
  - { to: electric-field, type: derives-from }
  - { to: capacitance, type: prerequisite-for }
  - { to: maxwell-equations, type: prerequisite-for }
  - { to: james-clerk-maxwell, type: related, note: made it one of the field equations }
equations: [gauss-law-local, gauss-integral, point-charge-field]
---

## Story

Carl Friedrich Gauss was not working on electricity in 1813. He was working on the gravitational attraction of ellipsoids, and in a memoir on that subject he proved a theorem about integrals over a volume and its boundary surface, today called the divergence theorem. <!-- verify: Gauss, "Theoria attractionis corporum sphaeroidicorum ellipticorum homogeneorum methodo nova tractata" (1813): contains the divergence theorem for gravitation; Lagrange (1762) had a special case, Ostrogradsky and Green stated it too, so attribution is shared -->

The same mathematics applies to any force that falls with the square of the distance. That is the case of the electric force of [[coulombs-law|Coulomb's law]], and of magnetism as it was then understood. Gauss gave the general treatment in 1839, in a memoir on attractive and repulsive forces that vary as the inverse square of the distance, written during his work with Wilhelm Weber on terrestrial magnetism. <!-- verify: Gauss, "Allgemeine Lehrsätze in Beziehung auf die im verkehrten Verhältnisse des Quadrates der Entfernung wirkenden Anziehungs- und Abstossungs-Kräfte" (Leipzig, 1840; read 1839); check dates and the claim of electrostatic application -->

In this form the law says something simple and geometric. Draw any closed surface. The net amount of field that crosses it outward depends only on the charge inside the surface, not on how that charge is arranged and not on the charges outside. Charges produce field lines the way sources produce a flow, and the lines can only start or end on charges.

:::figure fig-gauss-sphere

In 1865 [[james-clerk-maxwell|Maxwell]] made it part of his equations of the electromagnetic field (twenty equations at the time), and Oliver Heaviside reduced them to the four vector equations used today in the 1880s. <!-- verify: Heaviside's vector form of the equations, 1884–1885 -->

## Formalisation

In this encyclopedia Gauss's law is the canonical statement of electrostatics. In local form it relates the divergence of the electric field at a point, the rate at which field lines spread out from it, to the density of charge there:

:::equation gauss-law-local

The symbol {{sym:chargeDensity}} is the charge per unit volume and {{sym:eps0}} is the vacuum permittivity. Where there is no charge the divergence is zero: the lines continue without starting or stopping.

Integrate the local law over a volume and apply the divergence theorem. The result is the integral form, usually the one used in calculations:

:::equation gauss-integral

The left side is the flux of the field through the closed surface $S$, and the right side is the charge enclosed, divided by {{sym:eps0}}.

The integral form is most useful when symmetry fixes the direction and magnitude of the field, as in the following derivation.

:::proof The field of a point charge
Take a point charge {{sym:charge}} and a sphere of radius {{sym:distance}} centred on it. By symmetry, the field is radial and has the same magnitude {{sym:electricField}} everywhere on the sphere, so the flux through the sphere is {{sym:electricField}} times the area of the sphere, $4\pi r^2$. Gauss's law in integral form says this flux equals {{sym:charge}}/{{sym:eps0}}. Hence $E\cdot4\pi r^2 = q/\varepsilon_0$, which gives {{eq:point-charge-field}}.

The result confirms what Coulomb measured, and it shows why the exponent is exactly 2: the area of a sphere grows as $r^2$, and the total flux through it must stay the same for every radius, since no charge appears or disappears between spheres.
:::

The same trick gives the field of an infinite plane of charge (a uniform field on each side, independent of distance) and the field outside a spherical charge distribution, which is the same as if all the charge were at the centre. The field inside a hollow conducting shell is zero, the observation that Priestley and Cavendish used long before the law had this name.

The law is also a statement about the field of the whole universe, not only of a lone charge. The charges outside the surface contribute to the field on it, but their contribution to the net flux cancels.

## Toward the grid

The law gives a quick way to estimate the field between and around the conductors of cables. In a coaxial cable or a cylindrical conductor, symmetry lets you apply Gauss's law around the axis, and find the field falling with $1/r$ outside the conductor: the highest field, and the highest risk of breakdown, is at the surface of the inner conductor. This is the reason for the thickness of insulation and the smooth shapes of cable terminations.

Gauss's law is also the first step to [[capacitance]], where the field between two plates sets the charge they store for a given voltage.

## Sources

- C. F. Gauss, "Theoria attractionis corporum sphaeroidicorum ellipticorum homogeneorum methodo nova tractata", *Commentationes Societatis Regiae Scientiarum Gottingensis recentiores* 2 (1813).
- C. F. Gauss, "Allgemeine Lehrsätze in Beziehung auf die im verkehrten Verhältnisse des Quadrates der Entfernung wirkenden Anziehungs- und Abstossungs-Kräfte", Leipzig, 1840.
- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", *Philosophical Transactions of the Royal Society* 155 (1865).
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 4–5.
