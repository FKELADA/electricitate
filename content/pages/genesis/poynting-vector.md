---
title: Poynting vector and the flow of energy
type: concept
part: genesis
year: 1884
summary: Electromagnetic energy travels through the field, not inside the wire; the Poynting vector gives its direction and its power per unit area.
prerequisites: [maxwell-equations]
links:
  - { to: maxwell-equations, type: derives-from, note: energy balance of the two curl equations }
  - { to: oliver-heaviside, type: contemporary-of, note: same result, 1884–85 }
  - { to: electromagnetic-waves, type: explains, note: intensity of a wave }
  - { to: joule-effect, type: explains, note: where the heat comes from }
  - { to: ohms-law, type: related }
  - { to: wireless-power, type: prerequisite-for }
equations: [poynting-def, em-energy-density, poynting-theorem, plane-wave-intensity, wire-field, plane-wave-ratio, electric-power]
problems: [sunlight-field]
---

## Story

Where does the energy go when a battery lights a lamp? The natural answer is that it runs along the wire, pushed by the current, and arrives in the filament. That answer is wrong, or at least incomplete, and the correction was published in 1884 by John Henry Poynting, then professor of physics at Mason College in Birmingham. <!-- verify: Poynting's post at Mason College, Birmingham, in 1884; paper read to the Royal Society in December 1884 and printed in Phil. Trans. 1885 (vol. 175) -->

Poynting's starting point was [[james-clerk-maxwell|Maxwell's]] idea that energy is stored in the field itself, in the electric and magnetic fields filling space. If energy lives in the field, then it moves with the field, and the question "where does it travel" has an answer in space, not just in the metal. Working from [[maxwell-equations|Maxwell's equations]] he found a vector that gives, at each point, the direction and rate of the flow of energy.

The result is surprising. In a circuit, the energy that heats a resistor does not come in through the ends of the wire. It enters from the side, through the space around it, carried by the electric field along the wire and the magnetic field circling it. The wire is a guide. The battery makes fields, the fields carry the energy, and the resistor is where it is converted into heat.

Oliver Heaviside reached the same result independently in 1884–85 and made much use of it, writing the energy flow in the vector form we use today. The vector is nevertheless named after Poynting, who got there first. <!-- verify: Heaviside's independent derivation dated 1884–85 (The Electrician) and the attribution of the modern vector form to him --> See [[oliver-heaviside|Heaviside]] for the rest of his work.

## Formalisation

The Poynting vector is built from the electric field {{sym:Evec}} and the magnetic flux density {{sym:Bvec}}:

:::equation poynting-def

It points where the energy goes, perpendicular to both fields, and its magnitude is the power crossing a unit area perpendicular to it. Its unit is W/m². Do not confuse the vector {{sym:poyntingVec}} (bold) with the apparent power {{sym:apparentPower}} of an AC circuit, which has a similar letter and is a different quantity.

The energy stored in the field, per unit volume, is:

:::equation em-energy-density

The two vectors are related by an energy balance, **Poynting's theorem**, which follows from the Maxwell–Faraday and Ampère–Maxwell equations:

:::equation poynting-theorem

Read it term by term. The first term is the rate at which the energy stored in the field, {{sym:energyDensity}}, changes in a volume. The second is the flux of {{sym:poyntingVec}} out of its surface: energy leaving. The right-hand side is the work done by the field on the moving charges, $\mathbf{J}\cdot\mathbf{E}$, per unit volume, with {{sym:currentDensity}} the current density. In a resistive conductor this is the [[joule-effect|Joule heating]]. Energy stored changes, energy flows out, energy goes to charges: it is the conservation of energy, written locally.

:::proof Energy enters a resistor wire through its side
Take a straight wire of length $\ell$ and radius $a$, carrying a steady current $i$, with a voltage $u$ between its ends. Let the axis be $z$, with the current along $+z$.

Inside the wire, and just outside it, the electric field along the wire is uniform: $E = u/\ell$, directed along $+z$. At the surface, the magnetic field circles the wire; by {{eq:wire-field}} with $r=a$, its magnitude is $B = \mu_0 i/(2\pi a)$, in the azimuthal direction.

The vector product $\mathbf{E}\times\mathbf{B}$ of an axial and an azimuthal vector is radial. With $\hat z\times\hat\varphi=-\hat r$, it points *inward*. Its magnitude is, from {{eq:poynting-def}}:

$$S=\frac{EB}{\mu_0}=\frac{1}{\mu_0}\cdot\frac{u}{\ell}\cdot\frac{\mu_0 i}{2\pi a}=\frac{u\,i}{2\pi a\,\ell}.$$

The side surface of the wire has area $2\pi a\,\ell$. The power flowing in through it is

$$P_\text{in}=S\cdot 2\pi a\,\ell = u\,i.$$

This is exactly the electric power {{eq:electric-power}} dissipated in the wire, and with Ohm's law it equals $R i^2$. The energy that the wire turns into heat does not come down its length from the battery: it comes in through its surface, from the space around.

:::figure poynting-wire

The calculation neglects the ends and the small radial component of the electric field that the charges on the surface of a real circuit create. That component tilts the Poynting vector so that part of the energy flows along the wire's neighbourhood to reach the resistor. The total power is unchanged.
:::

For an electromagnetic wave in vacuum, the fields satisfy {{eq:plane-wave-ratio}} and the average power per unit area, the intensity {{sym:powerFluxDensity}}, is given by

:::equation plane-wave-intensity

with {{sym:electricField}} the RMS value of the electric field. Light carries energy and, as the formula shows, the energy is in the field.

## Orders of magnitude

- Sunlight above the atmosphere: about 1.36 kW/m². The RMS electric field that goes with it is about 0.7 kV/m, and the magnetic flux density about 2.4 µT. These are the fields of a wave, and are not dangerous. <!-- verify: arithmetic E_rms = sqrt(mu0 c S) with S = 1361 W/m2, B = E/c -->
- A resistor wire: the same flux {{eq:electric-power}} as the circuit's power, here through the lateral surface; a thin wire of a few millimetres with several watts gives an intensity of the order of 10⁴ W/m² at its surface. <!-- verify: order of magnitude, e.g. u i = 10 W through 2*pi*a*l with a = 1 mm, l = 0.2 m gives about 8e3 W/m2 -->

## Problems

:::problem sunlight-field

## Sources

- J. H. Poynting, "On the transfer of energy in the electromagnetic field", *Philosophical Transactions of the Royal Society* 175 (1884, published 1885).
- O. Heaviside, "Electromagnetic induction and its propagation", *The Electrician* (1885), in *Electrical Papers*, 1892.
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 27 (field energy and momentum).
- D. J. Griffiths, *Introduction to Electrodynamics*, 4th ed., Cambridge, 2017, sect. 8.1.
