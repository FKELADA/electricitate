---
title: Complex numbers and Euler's formula
type: method
part: electrification
year: 1748
summary: "A number that rotates: Euler's formula ties the exponential to sine and cosine, and turns derivatives into multiplications, the trick behind every AC calculation."
prerequisites: []
links:
  - { to: phasors, type: prerequisite-for, note: the method built on this page }
  - { to: leonhard-euler, type: discovered-by, note: the formula, 1748 }
  - { to: rlc-circuit, type: related, note: the differential equation that this tames }
  - { to: power-flow, type: prerequisite-for }
  - { to: resonance, type: prerequisite-for }
equations: [euler-formula, complex-exp-derivative, phasor-def, inductive-reactance]
---

## Story

The square root of a negative number first appeared in print as a nuisance. In the sixteenth century, Girolamo Cardano and then Rafael Bombelli found that the formula for cubic equations, applied to certain cubics that have three perfectly good real solutions, passes through square roots of negative numbers on the way. Bombelli showed in 1572 that one could calculate with these "impossible" quantities by following simple rules, and that the strange intermediate steps cancelled to give the real answer. <!-- verify: Cardano's Ars Magna 1545; Bombelli's L'Algebra 1572 and his rules for calculating with square roots of negative numbers -->

For two centuries they remained suspect. Leonhard Euler used them freely, and in his *Introductio in analysin infinitorum* of 1748 he set out the relation that links the exponential function to sine and cosine (see [[leonhard-euler]]). It turns a rotation into an exponential.

What was missing was a picture. Caspar Wessel, a Norwegian surveyor, published in 1799 the idea that these numbers can be drawn as points of a plane, and Jean-Robert Argand did the same in 1806. Carl Friedrich Gauss used the plane in his own work and, in 1831, put the name "complex number" into circulation. <!-- verify: Wessel 1799 (Danish Academy, 1797 read); Argand 1806; Gauss's use of "complex" in 1831 -->

The last step was an engineering one. In 1893, Charles Proteus Steinmetz showed in Chicago that sinusoidal voltages and currents can be handled as complex numbers, and Arthur Kennelly worked in the same direction on impedance. This is the story told on the [[phasors]] page; here we build the mathematics it uses. <!-- verify: Steinmetz's paper, International Electrical Congress, Chicago, 1893 -->

## Formalisation

**The imaginary unit.** Mathematicians write $i$. Electrical engineers write {{sym:imaginaryUnit}}, because $i$ is already the current. It is defined by $\mathrm{j}^2 = -1$. A complex number is $z = a + \mathrm{j}b$, with real part $a$ and imaginary part $b$.

**The complex plane.** Draw $a$ along a horizontal axis and $b$ along a vertical one: $z$ is a point, or an arrow from the origin. Its length $|z| = \sqrt{a^2+b^2}$ is the modulus; the angle from the real axis is the argument. Adding two numbers adds the arrows. Multiplying two numbers multiplies the moduli and adds the arguments: a product scales and rotates. In particular, multiplying by $\mathrm{j}$ rotates by a quarter of a turn (90°), and doing it twice gives a half turn, which is the multiplication by $-1$.

**Euler's formula.** For a real angle {{sym:angle}}:

:::equation euler-formula

:::figure complex-plane

The right side is the point of the unit circle at that angle, so the left side is a unit-length number that rotates as the angle grows. Its real part is the cosine and its imaginary part the sine.

**A rotating arrow.** Let the angle grow with time, {{sym:angle}} $= \omega t$, with {{sym:angularSpeed}} the angular speed and {{sym:time}} the time. Then $\mathrm{e}^{\mathrm{j}\omega t}$ is an arrow of length one turning at a steady rate, once per period. Its projection on the real axis is $\cos\omega t$: a point going round a circle casts a shadow that oscillates as a cosine. That is the picture of an alternating quantity.

**Why derivatives become multiplications.** Differentiate the rotating arrow:

:::equation complex-exp-derivative

The derivative is the same arrow, multiplied by $\mathrm{j}\omega$. The factor $\omega$ scales it; the factor $\mathrm{j}$ rotates it by a quarter of a turn, forwards. So the rate of change of a sinusoid is the same sinusoid, scaled by $\omega$ and ahead by a quarter of a period. This is the same statement as $\frac{\mathrm{d}}{\mathrm{d}t}\cos\omega t = -\omega \sin\omega t = \omega\cos(\omega t + \pi/2)$, but without the trigonometry. Integrating divides by $\mathrm{j}\omega$.

**The phasor.** A sinusoidal voltage of RMS value {{sym:voltageRms}} and phase {{sym:phaseAngle}} is the real part of a complex number times the rotating arrow:

:::equation phasor-def

The complex number $\underline{U}$, of modulus {{sym:voltageRms}} and argument {{sym:phaseAngle}}, is the phasor. The factor $\sqrt{2}$ converts the RMS value back to the peak. Since the rotating factor is the same everywhere in a linear circuit at steady state, it is dropped and the phasors are handled alone.

:::proof Worked illustration: an inductor
For an inductor, $u = L\,\mathrm{d}i/\mathrm{d}t$ (see [[inductance]]). Write the current as $i(t) = \mathrm{Re}(\sqrt{2}\,\underline{I}\,\mathrm{e}^{\mathrm{j}\omega t})$. Differentiating multiplies by $\mathrm{j}\omega$, so the voltage is the real part of $\sqrt{2}\,\mathrm{j}\omega L\,\underline{I}\,\mathrm{e}^{\mathrm{j}\omega t}$. Comparing with the definition of the voltage phasor:

$$\underline{U} = \mathrm{j}\omega L\,\underline{I}.$$

The differential equation has become a product. The modulus $\omega L$ is the inductive reactance, {{eq:inductive-reactance}}, and the factor $\mathrm{j}$ says that the voltage leads the current by a quarter of a period. The same steps for a capacitor and a resistor give the complete AC law of the [[phasors]] page.
:::

## Toward the grid

Every AC calculation on a power system is done in complex numbers. Impedances of lines, transformers and loads are complex; voltages and currents at each node are phasors; the apparent power is a complex number whose real part is the active power and imaginary part the reactive power. [[power-flow]] solves for the complex voltage at each bus of a network, protection settings are expressed in impedances, and the sharp peak of a circuit at its natural frequency ([[resonance]]) falls out of the complex impedance in a line or two. Behind all this stands a formula from 1748.

## Sources

- L. Euler, *Introductio in analysin infinitorum*, 2 vols., Lausanne, 1748.
- R. Bombelli, *L'Algebra*, Bologna, 1572.
- C. Wessel, "Om directionens analytiske betegning", *Nye Samling af det Kongelige Danske Videnskabernes Selskabs Skrifter*, 1799. <!-- verify: title, journal and year -->
- C. P. Steinmetz, "Complex quantities and their use in electrical engineering", *Proceedings of the International Electrical Congress, Chicago, 1893*, AIEE, 1894.
- P. J. Nahin, *An Imaginary Tale: The Story of √−1*, Princeton University Press, 1998.
