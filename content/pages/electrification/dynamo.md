---
title: The dynamo
type: device
part: electrification
year: 1866
years: 1832–1871
summary: A coil turned in a magnetic field, a commutator to straighten the current, and in 1866 a machine that feeds its own magnet. The device that turned mechanical work into industrial electricity.
links:
  - { to: faraday-lenz-law, type: derives-from }
  - { to: faraday-1831, type: derives-from, note: the copper disc }
  - { to: dc-machine, type: led-to }
  - { to: pearl-street-1882, type: led-to }
  - { to: synchronous-machine, type: led-to, note: the same coil, without the commutator }
equations: [faraday-coil, flux-uniform, angular-frequency, rotating-coil-emf, rotating-coil-peak-emf]
problems: [dynamo-peak-emf]
---

## Story

**From the disc to the coil.** Faraday's copper disc of 1831 (see [[faraday-1831]]) was already a generator, but a feeble one: one conductor, a low voltage, a current that sliding contacts struggled to carry. The next step was to replace the disc by coils of many turns, so that every turn adds its own EMF to the total.

**Pixii, 1832.** In Paris, the instrument maker Hippolyte Pixii built a machine in which a horseshoe magnet, turned by a hand crank, spun in front of two fixed coils wound on iron. The current it delivered reversed twice per turn. Pixii's machine is usually credited with the first commutator, a two-part rotating switch that reverses the connections at the right moment so that the external circuit always sees the current in the same direction. The idea of the commutator is attributed to Ampère. <!-- verify: Ampère's suggestion of the commutator to Pixii, and Pixii's 1832 date, against a reliable history (e.g. Hospitalier or Bowers) -->

**Magnetos.** For the next thirty years, generators were "magneto-electric machines": permanent magnets and many coils, built by Saxton, Clarke and others, and in the 1850s by the Compagnie l'Alliance in Paris for arc lighting. They worked, but permanent magnets are weak and weaken with age. The output could only grow by making the machine bigger and heavier. <!-- verify: Alliance company, 1850s, arc-light generators -->

**The self-excited machine, 1866–67.** The key idea was to replace the permanent magnet by an electromagnet and to power its winding with the machine's own output. A trace of residual magnetism in the iron gives a small first current, which strengthens the field, which raises the current, and the machine builds itself up to its working voltage. Several people reached this in the same few months, which makes attribution delicate. Werner Siemens in Berlin, and his brother William in London, described such a machine in January and February 1867; Charles Wheatstone presented a similar one to the Royal Society in February 1867; Samuel Alfred Varley had patented the principle in 1866. The Danish engineer Søren Hjorth had patented a self-exciting machine as early as 1854. <!-- verify: dates and order of the Siemens (Berlin Academy, 17 January 1867; Royal Society paper 14 February 1867?), Wheatstone (Royal Society, 14 February 1867?) and Varley (British patent, December 1866?) announcements; Hjorth patent 1854 --> Siemens called his machine a "dynamo-electric machine", and the shortened word *dynamo* stayed.

**Gramme, 1871.** The Belgian Zénobe Gramme, working in Paris, wound the armature as a closed ring of iron wire with a coil around it, connected at regular intervals to the segments of the commutator. Every part of the winding is always in use, and the output is almost steady instead of pulsing. Antonio Pacinotti had described a ring armature in 1860, but his machine had not been taken up. <!-- verify: Gramme ring presented to the Académie des sciences in July 1871; Pacinotti ring 1860 --> Gramme machines were the first to be built in large numbers for industry (electroplating, then arc lighting). In the 1880s, drum armatures replaced the ring, and the machine that Edison's engineers built for [[pearl-street-1882]] was in this family.

## Formalisation

Take a flat coil of {{sym:turns}} turns and area {{sym:area}}, turning at angular speed {{sym:angularSpeed}} in a uniform field {{sym:B}}. The flux through each turn depends on the angle between the field and the normal of the coil, which grows as θ = ωt, with {{eq:angular-frequency}} relating ω to the rotation frequency. Faraday's law for a coil, {{eq:faraday-coil}}, then gives the EMF.

:::figure rotating-coil

:::proof From flux to EMF
For a uniform field, the flux through one turn is given by {{eq:flux-uniform}}. When the coil's normal makes an angle θ with the field, the flux is

$$\Phi = B A \cos\theta = B A \cos\omega t.$$

Differentiating, and multiplying by the number of turns as in {{eq:faraday-coil}}:

$$\frac{\mathrm{d}\Phi}{\mathrm{d}t} = -B A \omega \sin\omega t, \qquad e = -N\frac{\mathrm{d}\Phi}{\mathrm{d}t} = N B A \omega \sin\omega t.$$
:::

The result is a sine wave whose frequency is the rotation frequency:

:::equation rotating-coil-emf

Its amplitude, the peak value, is the product of the four things the designer controls: turns, field, area and speed.

:::equation rotating-coil-peak-emf

Every term of the product is a design lever. Doubling the speed doubles the voltage; so does doubling the number of turns. That is why dynamo builders wound ever more turns and drove them ever faster.

**The commutator.** The coil's EMF alternates. The commutator reverses the connections each time the EMF changes sign, so the voltage at the terminals keeps one polarity but still pulses between zero and the peak, twice per turn. With the many coils of a Gramme ring or a drum armature, the pulsations of the different coils overlap and the output is nearly smooth. Remove the commutator, bring the two ends out by slip rings, and the same machine delivers alternating current: the [[synchronous-machine]]. The DC variant, with its field winding, is the subject of [[dc-machine]].

## Toward the grid

Everything in the electrical industry between 1870 and 1900 hangs on this machine: arc lighting, electroplating, then Edison's incandescent lamps and the first central station, [[pearl-street-1882]]. Its limit was the commutator: it can only handle a modest voltage, which kept DC systems local, and led to the quarrel described in [[war-of-the-currents]].

## Problems

:::problem dynamo-peak-emf

## Sources

- M. Faraday, "Experimental Researches in Electricity, First Series", *Philosophical Transactions of the Royal Society* 122 (1832).
- W. Siemens, "On the conversion of dynamic into electrical force without the aid of permanent magnetism", *Proceedings of the Royal Society* 15 (1867).
- C. Wheatstone, "On the augmentation of the power of a magnet by the reaction thereon of currents induced by the magnet itself", *Proceedings of the Royal Society* 15 (1867).
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- B. Bowers, *A History of Electric Light and Power*, Peter Peregrinus, 1982.
