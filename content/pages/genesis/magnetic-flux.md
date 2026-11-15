---
title: Magnetic flux
type: concept
part: genesis
summary: How much magnetic field passes through a surface. Faraday's "number of lines of force" made precise.
prerequisites: [biot-savart-law]
links:
  - { to: faraday-lenz-law, type: prerequisite-for }
  - { to: inductance, type: prerequisite-for }
  - { to: michael-faraday, type: related, note: lines of force }
equations: [magnetic-flux-def, flux-uniform, dipole-axial-flux]
problems: [coil-ramp]
---

## Story

Sprinkle iron filings around a magnet and they draw curves from one pole to the other. Faraday called them *lines of force* and reasoned with them as if they were real: a current is induced when a wire cuts them, and the more lines a circuit encloses, the more strongly the magnet acts on it. The magnetic flux is the modern, exact version of "the number of lines that pass through a circuit".

:::figure fig-bar-magnet-field

## Formalisation

Take a closed contour C and any surface S of area {{sym:area}} drawn on it, oriented by the right-hand rule. The flux of the magnetic field {{sym:Bvec}} through it is

:::equation magnetic-flux-def

It does not depend on which surface is drawn, because the divergence of {{sym:Bvec}} is zero: the difference between two surfaces on the same contour is the flux through a closed surface, which is zero. Field lines neither start nor end anywhere, so "the number of lines through a circuit" is unambiguous. The unit is the weber, 1 Wb = 1 T·m² = 1 V·s.

:::figure fig-flux-through-surface

In the most common case, a uniform field and a flat surface, the integral reduces to a product:

:::equation flux-uniform

:::proof The flux of a small magnet through a ring
For a magnet small enough to be treated as a point dipole of moment {{sym:magneticMoment}}, placed on the axis of a ring of radius {{sym:radius}} at a distance {{sym:axialPosition}}, the field is not uniform and the integral has to be done properly. The shortcut is reciprocity: the flux of the dipole through the ring equals the flux the ring would send through the dipole. That only needs the field of a ring on its own axis, which Biot–Savart gives directly.

{{eq:dipole-axial-flux}}

:::figure fig-dipole-ring

This is the starting point of the falling-magnet lab on the [[faraday-lenz-law]] page.
:::

## Problems

:::problem coil-ramp
