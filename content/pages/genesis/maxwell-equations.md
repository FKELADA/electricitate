---
title: Maxwell's equations
type: law
part: genesis
year: 1865
years: 1865–1890
summary: Four local equations for the electric and magnetic fields, with the Lorentz force, that contain the whole of classical electricity and magnetism.
prerequisites: [gauss-law, faraday-lenz-law, amperes-law, displacement-current]
links:
  - { to: james-clerk-maxwell, type: discovered-by }
  - { to: gauss-law, type: generalises }
  - { to: faraday-lenz-law, type: generalises }
  - { to: amperes-law, type: generalises }
  - { to: coulombs-law, type: generalises }
  - { to: oliver-heaviside, type: related, note: the modern four-equation form }
  - { to: electromagnetic-waves, type: led-to }
equations: [gauss-law-local, gauss-magnetism, maxwell-faraday, ampere-maxwell, lorentz-force]
---

## Story

In 1865, in "A Dynamical Theory of the Electromagnetic Field", [[james-clerk-maxwell|Maxwell]] collected what was known about electricity and magnetism into twenty equations in twenty unknowns. They were written in components, with no vector notation, and mixed the fields with potentials. The *Treatise* of 1873 gave them again in a similar form. <!-- verify: 20 equations and 20 variables in 1865; same count in the Treatise of 1873 -->

The four short equations used today are the work of the following generation. In the 1880s Oliver Heaviside (see [[oliver-heaviside]]) in England and Heinrich Hertz in Germany rewrote the theory in terms of the electric and magnetic fields only, using vector notation that Gibbs and Heaviside had made practical, and arrived at four equations. <!-- verify: Heaviside 1884–1885 and Hertz 1890 as the origin of the four-equation form; Gibbs' role --> They removed the potentials as essential ingredients and made the structure visible: two equations for divergence, two for curl, and a symmetry between electricity and magnetism that is only broken by the absence of magnetic charges.

What the equations did next is the real story. They predicted [[electromagnetic-waves|waves]] travelling at the speed of light. Hertz produced them in 1887. Radio, radar, optics and the whole of electrical engineering rest on the four lines below.

## Formalisation

This encyclopedia uses the four local equations, in vacuum with sources, and the Lorentz force as its roots. Each of them was a law on its own, with its own history: the table below says which. Every other equation on the site, from Coulomb's law to the circuit laws of Part II, is developed from them: see [the derivation forest](#/equations). Historically Coulomb came first and Maxwell last; logically, it is the other way round.

**Gauss's law.** The electric field {{sym:Evec}} starts on charges. Its divergence at a point is the charge density {{sym:chargeDensity}} divided by {{sym:eps0}}:

:::equation gauss-law-local

**Gauss's law for magnetism.** There are no magnetic charges: the magnetic field {{sym:Bvec}} has no sources and no sinks, its lines close on themselves. This is why the flux through a circuit does not depend on the surface chosen.

:::equation gauss-magnetism

**Maxwell–Faraday law.** A magnetic field that changes in time creates an electric field that circulates, whether or not there is a conductor to carry a current.

:::equation maxwell-faraday

**Ampère–Maxwell law.** A magnetic field circulates around a current and around a changing electric field. The second term, the [[displacement-current|displacement current]], is Maxwell's addition and is what allows waves.

:::equation ampere-maxwell

The equations tell where the fields come from. To know what they do to a particle, we need the force that the fields exert on a charge {{sym:charge}} moving at velocity {{sym:velocity}}:

:::equation lorentz-force

The four equations together with this force describe the behaviour of all classical charges and fields.

| Equation | Historical law it contains |
|---|---|
| Gauss's law | [[coulombs-law\|Coulomb's law]] (1785) and Gauss's theorem |
| Gauss's law for magnetism | The absence of isolated magnetic poles |
| Maxwell–Faraday | [[faraday-lenz-law\|Faraday's induction]] (1831) with Lenz's sign |
| Ampère–Maxwell | [[amperes-law\|Ampère's circuital law]] (1826), plus Maxwell's displacement current (1861–1865) |

Written like this, the equations hold in vacuum, where the only sources are the charges and currents that we count explicitly. In matter, two more fields, the electric displacement $\mathbf{D}$ and the magnetic field strength $\mathbf{H}$, account for the polarisation and magnetisation of materials; they come later, with the pages on dielectrics and magnetic materials.

:::figure fig-em-wave

Remove the sources from the equations and what is left describes fields that carry on without charges and currents: an [[electromagnetic-waves|electromagnetic wave]].

## Sources

- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", *Philosophical Transactions of the Royal Society* 155 (1865).
- J. C. Maxwell, *A Treatise on Electricity and Magnetism*, 2 vols., Oxford, 1873.
- O. Heaviside, *Electromagnetic Theory*, 3 vols., London, 1893–1912.
- H. Hertz, "Über die Grundgleichungen der Elektrodynamik für ruhende Körper", *Annalen der Physik* 40 (1890). <!-- verify: title and year -->
- B. J. Hunt, *The Maxwellians*, Cornell University Press, 1991.
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 18.
