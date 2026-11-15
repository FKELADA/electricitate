---
title: Electromagnetic waves
type: phenomenon
part: genesis
year: 1887
years: 1862–1888
summary: Electric and magnetic fields can sustain each other and travel through empty space at the speed of light; Maxwell predicted it, Hertz produced it.
prerequisites: [maxwell-equations, displacement-current]
links:
  - { to: maxwell-equations, type: derives-from }
  - { to: displacement-current, type: derives-from }
  - { to: james-clerk-maxwell, type: discovered-by, note: predicted the waves }
  - { to: wireless-power, type: led-to }
  - { to: poynting-vector, type: related }
  - { to: transmission-lines, type: related }
equations: [wave-equation, speed-of-light, wave-relation, plane-wave-ratio]
problems: [speed-of-light-1856]
---

## Story

In 1861 and 1862, working out his mechanical model of the field ([[displacement-current|the displacement current]]), [[james-clerk-maxwell|Maxwell]] found that the medium he had imagined should carry transverse waves. Their speed depended only on two numbers that electrical experiments had measured: the ratio between the electromagnetic and the electrostatic unit of charge. In the 1856 measurement of Wilhelm Weber and Rudolf Kohlrausch, this ratio came out near $3.1\times10^{8}$ m/s. <!-- verify: Weber–Kohlrausch 1856, value about 3.107e8 m/s -->

The speed of light had been measured independently, by Hippolyte Fizeau with a toothed wheel in 1849, at about $3.15\times10^{8}$ m/s. <!-- verify: Fizeau 1849, 3.15e8 m/s (about 315 000 km/s) -->

The two numbers, one from charges and currents in the laboratory, the other from light travelling over a few kilometres, agreed to within a few per cent. Maxwell concluded that light is itself an electromagnetic wave. In 1865, in "A Dynamical Theory of the Electromagnetic Field", he reached the same result from the field equations alone, with no model of vortices.

The prediction stayed a theory for twenty years. Between 1886 and 1888, at the Technische Hochschule in Karlsruhe, Heinrich Hertz built the first deliberate transmitter and receiver. <!-- verify: Karlsruhe 1886–1888, Hertz's first spark experiments in 1886, waves in 1887 --> The transmitter was an induction coil that made sparks jump across a gap between two metal rods; each spark set the circuit oscillating at a very high frequency and radiated. The receiver was a plain loop of wire with a small gap, placed some metres away: tiny sparks appeared across it in step with the transmitter, with no wire between them.

Hertz then showed that these waves behave like light. They are reflected by a metal sheet. The incoming and reflected waves add into a standing pattern, with nodes and antinodes in the receiver's sparks, from which he measured the wavelength. Together with the frequency of his circuit, this gave the speed of the waves, which he found to be comparable to that of light. <!-- verify: Hertz's speed measurement and how it was obtained (wavelength from standing waves, frequency from circuit); avoid overstating accuracy --> He also showed that they can be refracted and polarised. Hertz saw no practical use: he died in 1894, aged 36.

Others took the idea to signalling within a few years. In the 1890s several inventors in different countries built wireless telegraphs on this principle, and by 1901 signals crossed the Atlantic. <!-- verify: transatlantic signal 1901, wording without priority claims --> Radio broadcasting, radar and mobile telephony followed, all on the same equations.

## Formalisation

In empty space there is no charge and no current. Take the curl of the Maxwell–Faraday equation, substitute the Ampère–Maxwell law, and use Gauss's law for the divergence of {{sym:Evec}}: each component of the electric field obeys the wave equation.

:::equation wave-equation

This is the equation of a wave moving at a speed {{sym:speedOfLight}} whose square is the inverse of the coefficient. Comparing coefficients gives the speed in terms of the two constants {{sym:mu0}} and {{sym:eps0}}:

:::equation speed-of-light

Numerically, with $\varepsilon_0 \approx 8.854\times10^{-12}$ F/m and $\mu_0 \approx 1.2566\times10^{-6}$ H/m, this is about $2.998\times10^{8}$ m/s, the speed of light in vacuum. Without the displacement current, the wave equation could not be obtained: the factor $\varepsilon_0$ comes from it.

:::figure fig-em-wave

A sinusoidal plane wave has a frequency {{sym:frequency}} and a wavelength {{sym:wavelength}}, tied by one relation:

:::equation wave-relation

In such a wave the electric and magnetic fields are in phase, perpendicular to each other and to the direction of travel. Their amplitudes are related by:

:::equation plane-wave-ratio

The electric field is therefore {{sym:speedOfLight}} times the magnetic field in SI units: a magnetic field of 1 µT goes with an electric field of about 300 V/m.

## Toward the grid

At 50 Hz the wavelength is $c/f = 3\times10^{8}/50 = 6000$ km (5000 km at 60 Hz). A transmission line of a few hundred kilometres is therefore short compared with the wavelength: at any instant, the voltage and the current are nearly the same along the whole line, and it can be handled with lumped resistances, inductances and capacitances, as in [[rlc-circuit|RLC circuits]]. In a real line the waves travel a little slower than {{sym:speedOfLight}}, but the order of magnitude holds.

The wave aspect is still there. For very long lines, for cables, and for fast transients such as lightning or switching, the line behaves as a wave guide: voltage and current travel as waves, are reflected at the ends and can add up to overvoltages. This is the subject of the [[telegrapher-equations|telegrapher's equations]] and of [[transmission-lines]]. And the energy that a line carries does not flow inside the wires but in the fields around them, a point made precisely by the [[poynting-vector|Poynting vector]].

## Problems

:::problem speed-of-light-1856

## Sources

- J. C. Maxwell, "On Physical Lines of Force", *Philosophical Magazine* (1861–1862).
- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", *Philosophical Transactions of the Royal Society* 155 (1865).
- W. Weber and R. Kohlrausch, "Ueber die Elektricitätsmenge, welche bei galvanischen Strömen durch den Querschnitt der Kette fliesst", *Annalen der Physik* 99 (1856), 10–25.
- H. Fizeau, "Sur une expérience relative à la vitesse de propagation de la lumière", *Comptes rendus* 29 (1849), 90–92.
- H. Hertz, *Untersuchungen über die Ausbreitung der elektrischen Kraft*, Leipzig, 1892 (collected papers of 1887–1890); English translation *Electric Waves*, 1893.
- J. Buchwald, *The Creation of Scientific Effects: Heinrich Hertz and Electric Waves*, University of Chicago Press, 1994.
