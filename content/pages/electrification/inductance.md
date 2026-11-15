---
title: Inductance
type: concept
part: electrification
year: 1832
summary: How much flux a circuit links per ampere of its own current. The electrical inertia of a circuit.
prerequisites: [faraday-lenz-law, magnetic-flux]
links:
  - { to: joseph-henry, type: discovered-by, note: self-induction }
  - { to: faraday-lenz-law, type: derives-from }
  - { to: rl-circuit, type: prerequisite-for }
  - { to: rlc-circuit, type: prerequisite-for }
  - { to: transformer, type: prerequisite-for }
  - { to: transmission-lines, type: used-in }
equations: [flux-linkage, inductance-def, inductor-voltage, inductor-energy]
problems: [line-fault-energy]
---

## Story

[[joseph-henry|Joseph Henry]] noticed in 1832 that opening a circuit containing a long coil produced a spark much brighter than the battery alone could explain. Faraday studied the same "extra current" in 1834. A coil opposes changes in its own current: it induces in itself an EMF that tries to keep the current as it was. The coefficient that measures this is the inductance, and its unit is the henry.

## Formalisation

A winding of {{sym:turns}} turns that each link the flux {{sym:flux}} links in total the flux linkage {{sym:fluxLinkage}}:

:::equation flux-linkage

The field of a current is proportional to the current (Biot–Savart), and so is the flux it creates, as long as no saturated iron is involved. The ratio is the inductance {{sym:inductance}}, which depends only on the geometry and the materials:

:::figure fig-coil-flux-linkage

:::equation inductance-def

Faraday's law applied to the winding's own flux gives the voltage across an inductor, and the power it absorbs gives the energy stored in its magnetic field:

:::equation inductor-voltage

:::equation inductor-energy

An inductance resists changes of current as a mass resists changes of speed. The analogy is exact ({{sym:inductance}} plays the mass, {{sym:current}} the speed, {{sym:energy}} the kinetic energy), and it returns in the [[swing-equation]], where the inertia of the generators resists changes of frequency.

## Toward the grid

- An overhead line has about 1 mH/km, a reactance of about 0.3 Ω/km at 50 Hz, much more than its resistance. This is why active power flows follow voltage angles and reactive power follows voltage magnitudes.
- Breakers must dissipate the energy stored in the faulted circuit's inductance. See the problem below.

## Problems

:::problem line-fault-energy
