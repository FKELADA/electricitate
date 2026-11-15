---
title: Ohm's law
type: law
part: electrification
year: 1827
summary: The current through a conductor is proportional to the voltage across it. The first law of circuits, and the first one to be badly received.
prerequisites: [electric-current]
links:
  - { to: kirchhoff-laws, type: prerequisite-for }
  - { to: joule-effect, type: led-to }
  - { to: rl-circuit, type: prerequisite-for }
equations: [ohm-local, resistance-conductor, ohm-law, electric-power, joule-power]
---

## Story

Georg Simon Ohm, a schoolteacher in Cologne, measured how the current from a thermocouple changed with the length of wire connected to it. In 1827 he published *Die galvanische Kette, mathematisch bearbeitet* ("The galvanic circuit investigated mathematically"), modelled on Fourier's theory of heat (1822): current flows along a wire as heat flows along a bar, driven by a difference of "electroscopic force" as heat is driven by a difference of temperature.

:::figure portrait-georg-simon-ohm

The book was badly received in Germany, where theory was suspected of replacing experiment, and Ohm struggled for years to get a university post. Recognition came from abroad: the Royal Society awarded him its Copley Medal in 1841. The unit of resistance was named after him in 1881.

## Formalisation

The canonical form in this encyclopedia is the local law: in a linear conductor, the current density {{sym:currentDensity}} is proportional to the electric field.

:::equation ohm-local

For a uniform wire, integrating over its section and along its length gives the resistance, then the circuit law used everywhere:

:::equation resistance-conductor

:::equation ohm-law

The power delivered to any component is the voltage times the current; for a resistor, Ohm's law turns it into the Joule heating.

:::equation electric-power

:::equation joule-power

## Toward the grid

Joule losses are why power is transmitted at high voltage: for a given power, raising the voltage tenfold divides the current by ten and the losses by a hundred. That argument decided the [[war-of-the-currents|war of the currents]] in favour of AC and the [[transformer]].

## Sources

- G. S. Ohm, *Die galvanische Kette, mathematisch bearbeitet*, Berlin, 1827.
