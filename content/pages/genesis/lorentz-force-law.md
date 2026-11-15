---
title: Lorentz force
type: law
part: genesis
year: 1895
summary: "A charge in electric and magnetic fields feels a force qE + qv×B: the electric part pushes it along the field, the magnetic part bends its path."
prerequisites: [coulombs-law, electric-field]
links:
  - { to: coulombs-law, type: derives-from, note: the electric part }
  - { to: oliver-heaviside, type: related }
  - { to: faraday-lenz-law, type: related, note: the motional EMF is a Lorentz force }
  - { to: induction-motor, type: prerequisite-for }
equations: [lorentz-force, force-on-charge, laplace-force, cyclotron-radius]
problems: [electron-circle]
---

## Story

By the 1880s the laws of [[coulombs-law|Coulomb]], [[amperes-law|Ampère]] and [[faraday-lenz-law|Faraday]] described how fields are produced and how they change, but there was no single statement of what fields *do* to a charge. Forces on currents were known (Ampère, 1820s) and so were forces on charges at rest (Coulomb, 1785). The case of a charge moving through a magnetic field, the one that fits both, was what was missing.

[[oliver-heaviside|Oliver Heaviside]] wrote the magnetic force on a moving charge in 1889, in a study of the field of a charge in motion. <!-- verify: Heaviside 1889, Phil. Mag. 27, "On the electromagnetic effects due to the motion of electrification through a dielectric" --> Hendrik Lorentz put the electric and magnetic forces together, as the force on a charge from the fields of Maxwell's theory, in his theory of electrons, in 1892 and in a fuller form in 1895. <!-- verify: Lorentz 1892 (Archives néerlandaises) and 1895 (Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern); who first wrote the complete expression -->

The first great application was the cathode ray. In a glass tube evacuated and connected to a high voltage, a beam of unknown nature crossed the tube. A magnet bent it: the beam was made of charged particles. In 1897 J. J. Thomson balanced the bending due to a magnetic field with that due to an electric field and measured the ratio of charge to mass of the particles, much larger than for any ion. These were electrons, the first elementary particle identified. <!-- verify: Thomson 1897, Philosophical Magazine 44, 293: method with crossed E and B, and the conclusion about a charge-to-mass ratio far larger than for hydrogen ions -->

:::figure fig-cyclotron

## Formalisation

A charge {{sym:charge}} moving at velocity {{sym:velocityVec}} in an electric field {{sym:Evec}} and a magnetic field {{sym:Bvec}} feels the force:

:::equation lorentz-force

In this registry, the Lorentz force is one of the canonical laws, like Maxwell's four equations: it cannot be derived from them, and the two sets together describe all of classical electromagnetism.

The two parts are very different. The electric part is Coulomb's law seen from the charge's side: the field {{sym:Evec}} pushes the charge along itself, with no condition on motion.

:::equation force-on-charge

The magnetic part is perpendicular to both the velocity and the field. It can never speed a charge up or slow it down, since it is always at right angles to the motion, and does no work. It only bends the path.

For a straight conductor of length {{sym:length}} carrying a current {{sym:current}}, the sum of this force on all moving charges gives the force on the wire, the *Laplace force*:

:::equation laplace-force

For a charge entering a uniform field perpendicular to its velocity, the path is a circle, because the force is always perpendicular to the motion, with the radius {{sym:radius}}:

:::equation cyclotron-radius

A faster or heavier particle needs a larger radius; a stronger field gives a smaller one. This is the working principle of the cyclotron, of the mass spectrometer, and of Thomson's tube. The problem [[electron-circle]] puts numbers on it.

## Toward the grid

Every electric motor is a Lorentz force at work. In the rotor of a motor, the conductors carry current across a magnetic field, and the Laplace force on each of them, multiplied by the radius, gives the torque. The generator is the same law read in the other direction: the conductor moves, the magnetic force pushes the charges along the wire, and an EMF appears ([[faraday-lenz-law]]). The [[induction-motor]], which drives most of industry, is built on this.

## Sources

- O. Heaviside, "On the electromagnetic effects due to the motion of electrification through a dielectric", *Philosophical Magazine* 27 (1889), 324–339. <!-- verify: page range -->

- H. A. Lorentz, *Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern*, Leiden, 1895.
- J. J. Thomson, "Cathode rays", *Philosophical Magazine* 44 (1897), 293–316.
- J. D. Jackson, *Classical Electrodynamics*, 3rd ed., Wiley, 1999, chapters 11 and 12.
- O. Darrigol, *Electrodynamics from Ampère to Einstein*, Oxford University Press, 2000.
