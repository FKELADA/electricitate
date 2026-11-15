---
title: Displacement current
type: concept
part: genesis
year: 1861
years: 1861–1865
summary: A changing electric field acts as a magnetic source, just like a current; without it Ampère's law contradicts the conservation of charge.
prerequisites: [amperes-law, capacitance]
links:
  - { to: james-clerk-maxwell, type: discovered-by }
  - { to: amperes-law, type: derives-from, note: the law it corrects }
  - { to: capacitance, type: derives-from }
  - { to: maxwell-equations, type: led-to }
  - { to: electromagnetic-waves, type: led-to }
equations: [ampere-maxwell-integral, displacement-current-def, continuity, ampere-maxwell]
problems: [displacement-capacitor]
---

## Story

Charge a capacitor through a wire. A current {{sym:current}} flows in the wire, and by [[amperes-law|Ampère's law]] it circles the wire with a magnetic field. Now draw a loop around the wire and ask for the current "enclosed" by the loop. Ampère's law says that the answer does not depend on which surface you stretch across the loop.

Take a flat disc: the wire crosses it, so the enclosed current is {{sym:current}}. Take instead a bag-shaped surface, bounded by the same loop, that passes between the capacitor plates: no wire crosses it, because the gap is empty, so the enclosed current is zero. Same loop, same magnetic field, two different answers.

:::figure fig-displacement-current

Charge is piling up on the plates, and that is the clue. Between the plates there is an electric field, and it grows as the plates charge. Maxwell saw that Ampère's law was incomplete: a changing electric field has to count as a current too.

He reached this in "On Physical Lines of Force" (1861–1862), where the magnetic field is a set of rotating vortices in a medium, and the electric field is an elastic deformation of that medium. In this picture a changing electric field is a movement of the medium, which Maxwell called a displacement, and he added its rate of change to the current as a new term. Neither the vortices nor the medium survived. In his paper of 1865, [[maxwell-equations|the equations]] stand on their own, and the term remains.

Two consequences matter. First, the equations become consistent with the conservation of charge (see below). Second, an electric field that changes creates a magnetic field, and a magnetic field that changes creates an electric field ([[faraday-lenz-law|Faraday's law]]): the two can sustain each other far from any charge or wire, and travel as an [[electromagnetic-waves|electromagnetic wave]]. Maxwell computed its speed in the same paper from electrical measurements and found the speed of light.

## Formalisation

The corrected law in its local form is the [[maxwell-equations|Ampère–Maxwell equation]]:

:::equation ampere-maxwell

The first term on the right is the current density {{sym:currentDensity}}; the second is the displacement current density, $\varepsilon_0\,\partial\mathbf{E}/\partial t$. Take the flux through a surface bounded by a contour {{sym:capacitance}} and apply Stokes' theorem to get the integral form:

:::equation ampere-maxwell-integral

The second term inside the bracket has the dimension of a current. It is called the displacement current:

:::equation displacement-current-def

It is not a flow of charge, but it creates a magnetic field exactly as a current does. In the capacitor of the figure the magnetic field is the same on both surfaces: on the disc, {{sym:current}} is the wire current and the displacement current is zero (the field is in the gap, not at the wire); on the bag, the wire current is zero and the displacement current equals {{sym:current}}. Both give the same circulation of the field around the loop.

:::proof Without the new term, charge conservation fails
Charge is conserved: the charge leaving a small volume is the current through its surface, so the equation of continuity must hold.

:::equation continuity

Now take the divergence of Ampère's law without the new term, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$. The divergence of a curl is always zero, so $\nabla\cdot\mathbf{J} = 0$ would hold at every instant: no charge could ever accumulate anywhere. That is false in a charging capacitor, where $\partial\rho/\partial t \neq 0$ on the plates.

With the displacement current, the same operation gives

$$0 = \nabla\cdot(\nabla\times\mathbf{B}) = \mu_0\nabla\cdot\mathbf{J} + \mu_0\varepsilon_0\frac{\partial}{\partial t}\nabla\cdot\mathbf{E}.$$

Replacing $\nabla\cdot\mathbf{E}$ by $\rho/\varepsilon_0$ ([[gauss-law|Gauss's law]]) gives the continuity equation above. The new term is exactly what the conservation of charge requires. (Maxwell's own route was the vortex model, not this argument, which is the modern way to see it.)
:::

## Toward the grid

In a power system the displacement current is not a curiosity. Every cable is a long, thin capacitor: its insulation carries a displacement current, which is the charging current that a long underground cable draws even when it supplies no load. Even for an overhead line, the capacitance between the conductors and the ground sets how much reactive power the line produces and where its voltage rises (the Ferranti effect).

## Problems

:::problem displacement-capacitor

## Sources

- J. C. Maxwell, "On Physical Lines of Force", *Philosophical Magazine*, Parts I–IV (1861–1862); the displacement current appears in Part III (1862). <!-- verify: Part III, January–February 1862 -->
- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", *Philosophical Transactions of the Royal Society* 155 (1865).
- D. J. Griffiths, *Introduction to Electrodynamics*, 4th ed., Cambridge, 2017, section 7.3.
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 18.
- J. Buchwald, *From Maxwell to Microphysics*, University of Chicago Press, 1985.
