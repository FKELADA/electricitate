---
title: The transformer
type: device
part: electrification
year: 1885
years: 1831–1886
summary: Two windings on one iron core. Alternating current in one makes alternating voltage in the other, in the ratio of the turns. The device that let electricity travel far at high voltage and arrive at a safe one.
prerequisites: [faraday-lenz-law]
links:
  - { to: inductance, type: derives-from }
  - { to: faraday-1831, type: derives-from, note: the iron ring }
  - { to: joule-effect, type: related, note: why high voltage }
  - { to: war-of-the-currents, type: led-to }
  - { to: lauffen-frankfurt-1891, type: led-to }
  - { to: three-phase-systems, type: led-to }
equations: [faraday-coil, transformer-voltage-ratio, ampere-integral, transformer-current-ratio, electric-power, rms-sine, transformer-emf]
problems: [distribution-transformer]
---

## Story

**The ring, again.** The first transformer is Faraday's iron ring of 1831 (see [[faraday-1831]]): two windings on one core, a battery on one and a galvanometer on the other. Faraday saw it as a physics experiment. In the following decades, induction coils (Ruhmkorff's, for instance) used the same principle to make high-voltage sparks from a battery and a vibrating contact, but nobody thought of them as a way to distribute power.

**Gaulard and Gibbs.** In 1882–84 the Frenchman Lucien Gaulard and the Englishman John Dixon Gibbs developed a "secondary generator": an open iron core, with the primaries of several units connected in series on a line and each secondary feeding lamps. They showed it at Turin in 1884, with a line some 40 km long. The system worked but its units were hard to regulate: the open core leaked flux and the series connection made each load affect all the others. <!-- verify: dates (1882 patent, Turin exhibition 1884), line length of about 40 km (Lanzo?), series connection -->

**Budapest, 1884–85.** At the Ganz works, three engineers, Károly Zipernowsky, Ottó Bláthy and Miksa Déri, redesigned it. They used a closed iron core, so that nearly all the flux links both windings, and connected the primaries in *parallel* across a constant voltage, so that each load is independent of the others. The patent dates from 1885, and a system lit more than a thousand lamps at the Budapest national exhibition of that year. The word "transformer" is credited to Bláthy. <!-- verify: ZBD patent 1885; approx. 1,000 lamps at the 1885 Budapest exhibition; the credit for the word "transformer" to Bláthy -->

**Great Barrington, 1886.** George Westinghouse had bought the American rights to the Gaulard–Gibbs system. His engineer William Stanley improved it into a parallel-connected, closed-core design, and in 1886 installed a small AC system at Great Barrington, Massachusetts, in which a transformer stepped the line voltage down to feed shops and offices. It is usually taken as the first AC distribution in the United States. <!-- verify: Stanley, Great Barrington, 1886 (March?); first practical AC system in the US; voltage of the line -->

## Formalisation

Wind {{sym:turns}} = N₁ turns on one leg of a closed iron core, and N₂ turns on another (or on top of the first). An ideal core carries a single flux Φ, the same through every turn of both windings. Each turn therefore sees the same EMF, and Faraday's law for a coil, {{eq:faraday-coil}}, applied to each winding gives the ratio of the voltages:

:::equation transformer-voltage-ratio

The primary voltage is imposed by the source; the secondary voltage follows from the turns. Nothing here needs a current.

**Currents.** For the current ratio, take Ampère's law, {{eq:ampere-integral}}, along a path inside the core. With an ideal core (infinite permeability), the field needed to carry the flux is zero, so the total current enclosed by the path, N₁ i₁ − N₂ i₂ (with i₂ counted as leaving the secondary, as in the drawing), must be zero. The *ampere-turns* of the two windings cancel:

:::equation transformer-current-ratio

Combine the two ratios and the power follows: with {{eq:electric-power}} on each side,

$$u_1 i_1 = u_2 i_2,$$

the power drawn from the source equals the power delivered to the load. An ideal transformer neither makes nor loses energy; it trades voltage for current. A real one loses a few per cent (a fraction of a per cent in the largest units) in the winding resistance, the iron and the leakage flux. <!-- verify: typical efficiency of large power transformers, above 99 % -->

**The 4.44 formula.** The engineer wants to know how much iron and copper a given voltage needs. For a sinusoidal flux of peak density B̂ in a core section A, the winding EMF is a sine wave, like that of the rotating coil of the [[dynamo]], with a peak of 2π f N B̂ A. The RMS value is the peak divided by √2, {{eq:rms-sine}}:

:::equation transformer-emf

This is the "4.44 formula" (2π/√2 ≈ 4.44). It sets the design rule: for a given voltage, a bigger section A or a higher frequency lets you use fewer turns. Core flux density is limited by iron saturation (about 1.5 to 1.7 T for silicon steel), so the section is dictated by voltage and frequency. <!-- verify: saturation flux density of silicon steel, 1.5–1.7 T -->

:::figure transformer-core

## Toward the grid

Its equivalent circuit, the nameplate data that feed network studies and its losses are on [[transformer-model]]; the per-unit values it is described in, on [[per-unit-system]].

Joule heating in the line, [[joule-effect]], goes as the square of the current. To carry a given power, the engineer wants a high voltage and a low current on the line, but a low voltage at the plug. The transformer does both: step the voltage up at the power station, transmit, step it down near the consumer.

It works only on a changing flux. With a steady current in the primary, the flux is constant, and the secondary voltage is zero, exactly as in Faraday's ring. A DC system of the 1880s could not use transformers, and had to generate at the voltage the customer used. That asymmetry is the heart of the [[war-of-the-currents]]. The proof on a large scale came in 1891, with the line of about 175 km from Lauffen to Frankfurt <!-- verify: Lauffen–Frankfurt distance, about 175 km --> ([[lauffen-frankfurt-1891]]), and the three-phase systems that followed ([[three-phase-systems]]).

## Problems

:::problem distribution-transformer

## Sources

- M. Faraday, "Experimental Researches in Electricity, First Series", *Philosophical Transactions of the Royal Society* 122 (1832).
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- Ganz Company, Zipernowsky–Bláthy–Déri patent, 1885, and the account in F. Uppenborn, *Geschichte der Transformatoren*, Munich, 1888.
