---
title: Telegrapher's equations
type: law
part: genesis
year: 1876
years: 1855–1887
summary: Two coupled equations that describe how voltage and current travel along a line whose resistance, inductance, leakage and capacitance are spread over its length.
prerequisites: [inductance, kirchhoff-laws]
links:
  - { to: oliver-heaviside, type: discovered-by, note: full form, 1876 }
  - { to: maxwell-equations, type: derives-from, note: the line is a guide for the field }
  - { to: kirchhoff-laws, type: derives-from, note: applied to one small element }
  - { to: inductance, type: derives-from }
  - { to: electromagnetic-waves, type: related, note: the speed comes out close to c }
  - { to: rlc-circuit, type: generalises, note: R, L, C spread along a line }
  - { to: transmission-lines, type: prerequisite-for }
equations: [telegrapher-pde, line-wave-speed, characteristic-impedance, heaviside-condition, cable-diffusion-time, kvl, kcl, inductor-voltage, capacitor-current, speed-of-light]
problems: [overhead-line-surge, long-cable-signalling]
---

## Story

A telegraph line is a long wire, and a long wire is not a point in a circuit. Switch on a battery at one end and the other end does not respond at once: the signal takes time, and it arrives changed.

In the 1850s this was a commercial question. The first cables laid under the sea were meant to carry messages across the Atlantic, and the Atlantic is some three thousand kilometres wide. In 1855 William Thomson (later Lord Kelvin) treated a cable as a long conductor with resistance and with capacitance to the surrounding sea. Charge has to fill that capacitance through that resistance, and he showed that the process is diffusion, like heat spreading along a rod. The time a signal needs grows as the *square* of the length: his "law of squares". Double the cable and the signal takes four times as long.

In 1857 Gustav Kirchhoff took the other limit. He studied a wire with inductance as well as capacitance, and found a wave equation. For a wire of negligible resistance the waves travel at a speed that he noted was close to that of light. This was before Maxwell's theory; it was one of the hints that electricity and light were related. <!-- verify: Kirchhoff 1857 paper in Annalen der Physik 100; that he found a speed close to c, and the detail of which wire geometry he assumed -->

The first transatlantic cable was laid in August 1858 and carried a message from Queen Victoria to the American president, which took many hours to send. The cable failed after a few weeks. Wildman Whitehouse, the company's electrician, was pushing the signal with large voltages; Thomson, who thought a sensitive receiver was the answer, had designed his mirror galvanometer for that purpose. The cable, as Thomson had predicted, smeared each pulse into a slow rise and fall, so that successive dots ran together. <!-- verify: duration of the first message (about 16 hours), the failure after roughly three weeks, and Whitehouse's high-voltage induction coils -->

A new cable, much better made, was laid by the *Great Eastern* in 1866 and worked. By then the design rules were settled: a thick copper core to lower the resistance, careful insulation, a sensitive receiver. Thomson was knighted for his part in it. <!-- verify: 1866 cable laid by Great Eastern; Thomson's knighthood 1866 -->

Neither Thomson nor Kirchhoff had the whole picture. In 1876 [[oliver-heaviside|Oliver Heaviside]], then a young former telegraph operator, wrote down the equations that carry all four effects at once: resistance, inductance, leakage and capacitance, each spread along the line. They contain Thomson's diffusion and Kirchhoff's waves as two limits, and a third case that nobody had expected: a line that transmits signals without distortion. <!-- verify: Heaviside "On the extra current", Philosophical Magazine 1876, as the first appearance; the form in the Electrician papers of 1885–87 -->

## Formalisation

Cut the line into small slices of length $\Delta x$. Each slice has a series resistance {{sym:resistancePerLength}}$\,\Delta x$ and a series inductance {{sym:inductancePerLength}}$\,\Delta x$, and between the two conductors a leakage conductance {{sym:conductancePerLength}}$\,\Delta x$ and a capacitance {{sym:capacitancePerLength}}$\,\Delta x$. The line is a ladder of such slices.

:::figure line-ladder

The voltage drop along a slice is the sum of the drop across its resistance and the drop across its inductance: {{eq:kvl}} with {{eq:inductor-voltage}}. The current that leaves the slice sideways is what is lost through the leakage and what charges the capacitance: {{eq:kcl}} with {{eq:capacitor-current}}. Divide by $\Delta x$ and let it shrink to zero. The two relations become the telegrapher's equations:

:::equation telegrapher-pde

Notation: the voltage {{sym:voltage}} is the voltage between the two conductors at a point of the line, and the current {{sym:current}} flows along the line. Both depend on position and time. Many textbooks write $V$ for voltage and drop the prime on the per-length quantities, writing $R$, $L$, $G$, $C$ for what are here {{sym:resistancePerLength}}, {{sym:inductancePerLength}}, {{sym:conductancePerLength}}, {{sym:capacitancePerLength}}.

The ladder is not a new law. It is [[maxwell-equations|Maxwell's equations]] applied to two conductors, with the fields summarised by the per-length values: {{sym:inductancePerLength}} stands for the magnetic energy stored around the conductors, {{sym:capacitancePerLength}} for the electric energy between them, and {{sym:resistancePerLength}} and {{sym:conductancePerLength}} for losses.

Three special cases give the three historical results.

**The lossless line.** If {{sym:resistancePerLength}} and {{sym:conductancePerLength}} are negligible, the two equations combine into the wave equation, and disturbances travel at

:::equation line-wave-speed

together with a fixed ratio between voltage and current in a wave moving in one direction, the characteristic impedance:

:::equation characteristic-impedance

For an overhead line the inductance is about 1 mH/km (see [[inductance]]) and the capacitance about 11 nF/km. The product is about $1.1\times10^{-11}$ s²/km², and the speed comes out near $3\times10^{5}$ km/s: the speed of light {{eq:speed-of-light}}, within a few per cent. That is no coincidence. The wave travels in the air around the conductors, and the electrical constants of the air set both quantities (see [[electromagnetic-waves]]). The same numbers give {{sym:characteristicImpedance}} of about 300 Ω. <!-- verify: typical overhead-line capacitance of about 11 nF/km and the resulting Zc near 300 ohm (real lines range from about 250 to 450 ohm depending on geometry) -->

**The cable.** In a submarine cable the inductance and the leakage are small compared with the resistance and the capacitance. Then the equations reduce to a diffusion equation, and the time for a signal to cross a length {{sym:length}} is of order

:::equation cable-diffusion-time

proportional to {{sym:length}}$^2$: Thomson's law of squares.

**The distortionless line.** In general, a pulse sent along a lossy line decays and also changes shape, since different frequencies travel at different speeds and are attenuated differently. Heaviside saw that there is one choice for which the shape is kept:

:::equation heaviside-condition

The condition says that the time constant of the series branch equals that of the shunt branch. The pulse still decays, but without changing shape, and the speed is the same for every frequency. Real cables had far too little inductance to satisfy it, so Heaviside proposed adding some.

## Toward the grid

The same equations describe a power line, only the time scale changes. When a switch opens, or lightning strikes a conductor, a pulse of voltage and current leaves the point of the event and runs along the line at close to the speed of light, with ratio {{sym:characteristicImpedance}} between its voltage and its current. At the end of the line, where the impedance changes, part of it is reflected. A reflected surge can add to the incoming one and stress the insulation. Surge arresters, the shielding wires at the top of towers and the design of substations all rest on this picture.

The same description lies behind fault location by travelling waves, which times the arrival of the pulse at the two ends. For lines at 50 or 60 Hz, a few hundred kilometres long, the same equations in their sinusoidal form give the model of the [[transmission-lines|transmission line]], where the effect of the length on voltage and reactive power appears. <!-- verify: that travelling-wave fault location is in commercial use on high-voltage lines (yes, in several relays; confirm wording) -->

## Problems

:::problem overhead-line-surge

:::problem long-cable-signalling

## Sources

- W. Thomson, "On the theory of the electric telegraph", *Proceedings of the Royal Society of London* 7 (1855).
- G. Kirchhoff, "Ueber die Bewegung der Elektricität in Drähten", *Annalen der Physik und Chemie* 100 (1857).
- O. Heaviside, "On the extra current", *Philosophical Magazine* (1876); "Electromagnetic induction and its propagation", *The Electrician* (1885–87), reprinted in *Electrical Papers*, 1892.
- B. J. Hunt, *The Maxwellians*, Cornell University Press, 1991, ch. 5 (Heaviside, the telegraph and the line).
- D. M. Pozar, *Microwave Engineering*, Wiley, chapter on transmission-line theory.
