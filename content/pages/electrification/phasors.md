---
title: Phasors and impedance
type: method
part: electrification
year: 1893
summary: Represent a sinusoidal voltage or current by a complex number, and differential equations become algebra. The language of every AC circuit and of power flow.
prerequisites: [rlc-circuit, inductance]
links:
  - { to: complex-numbers, type: derives-from, note: the mathematics of the method }
  - { to: rlc-circuit, type: generalises, note: the steady sinusoidal case of the same circuit }
  - { to: inductance, type: derives-from }
  - { to: resonance, type: prerequisite-for }
  - { to: three-phase-systems, type: prerequisite-for }
  - { to: power-flow, type: prerequisite-for }
  - { to: transmission-lines, type: prerequisite-for }
equations: [electric-power, line-loss, phasor-def, complex-exp-derivative, rms-def, rms-sine, inductive-reactance, capacitive-reactance, series-impedance, phasor-ohm, phase-angle, apparent-power, active-power, reactive-power]
problems: [rl-load-phasor]
---

## Story

By the 1880s alternating current was in use, and engineers who wanted to predict how a coil or a line would behave had to solve differential equations, one circuit at a time. The way out came from realising that, once a circuit has settled, every voltage and current in it oscillates at the same frequency and only their sizes and timing differ. Two numbers per quantity are enough, and two numbers make a complex number.

Charles Proteus Steinmetz, a German-born engineer working at General Electric, laid out the method in a paper read at the International Electrical Congress in Chicago in 1893, "Complex quantities and their use in electrical engineering". In the same congress, Arthur Kennelly presented work on impedance, the complex ratio of voltage to current, a term that Oliver Heaviside had coined earlier. <!-- verify: Steinmetz paper title and Chicago congress 1893 (published 1894 in the AIEE proceedings); Kennelly's paper "Impedance" in Transactions of the AIEE, 1893, and whether it was read at the Chicago congress or at an AIEE meeting; Heaviside's 1886-87 introduction of "impedance" -->

The result was a practical tool that put AC engineering within reach of anyone who could handle complex numbers, and it remains the basis of how steady-state power systems are analysed. Engineers write the imaginary unit as j, because i already stands for current, so $\mathrm{j}^2 = -1$.

## Formalisation

**RMS values.** A sinusoid has a peak value, but heating depends on its square. The root-mean-square (RMS) value is the DC value that would produce the same average heating in a resistor:

:::equation rms-def

For a sine wave it is the peak {{sym:voltagePeak}} divided by the square root of two:

:::equation rms-sine

In this encyclopedia lowercase {{sym:voltage}} and {{sym:current}} are instantaneous values and uppercase {{sym:voltageRms}} and {{sym:currentRms}} are RMS values. A "230 V" socket is an RMS rating; its peak is about 325 V.

**From signals to phasors.** Write a sinusoidal voltage as a real part of a rotating complex number (see [[complex-numbers]] for the mathematics):

:::equation phasor-def

where the complex number $\underline{U}$ has the RMS value as its modulus and the phase of the wave as its argument. This number is the phasor. The factor $\mathrm{e}^{\mathrm{j}\omega t}$ is the same for every quantity in the circuit, so we drop it and keep only the phasors. A derivative with respect to time becomes a multiplication by $\mathrm{j}\omega$, and an integral a division by it. That is {{eq:complex-exp-derivative}}, a consequence of [[leonhard-euler|Euler's]] formula.

:::proof From the differential equation to the impedance
Take the series circuit of the [[rlc-circuit]], now driven by a sinusoidal voltage. Applying KVL ([[kirchhoff-laws]]) to resistor, inductor and capacitor in series gives, for the phasors,

$$\underline{U} = R\,\underline{I} + \mathrm{j}\omega L\,\underline{I} + \frac{1}{\mathrm{j}\omega C}\,\underline{I} = \left[R + \mathrm{j}\left(\omega L - \frac{1}{\omega C}\right)\right]\underline{I}.$$

The bracket is the complex impedance. The differential equation of the RLC circuit has become a single algebraic equation. The two quantities in the bracket are the reactances:

:::equation inductive-reactance

:::equation capacitive-reactance

An inductor opposes a change of current, so its reactance grows with frequency; a capacitor opposes a change of voltage, so its reactance falls with frequency. For a coil, the current lags the voltage by a quarter of a period, for a capacitor it leads.
:::

The size of the impedance and the phase between voltage and current follow from the bracket:

:::equation series-impedance

:::equation phase-angle

The circuit law for AC is Ohm's law with the impedance in place of the resistance:

:::equation phasor-ohm

:::figure phasor-diagram

**Power.** The instantaneous power {{eq:electric-power}} of a sinusoidal circuit oscillates at twice the supply frequency, and its average depends on the phase angle {{sym:phaseAngle}} between voltage and current. Three quantities are used.

The apparent power is the product of the RMS values, expressed in volt-amperes (VA):

:::equation apparent-power

The active power, in watts, is what is actually converted into heat, light or mechanical work:

:::equation active-power

The reactive power, in vars (volt-amperes reactive), is the other component:

:::equation reactive-power

What is reactive power? In an inductor or a capacitor, energy goes in during one part of the cycle and comes back during the next. It sloshes back and forth between the source and the component's magnetic or electric field, twice per period. It does no work on average, so a meter measuring energy does not count it. But the current that carries it flows in the same lines and heats them like any other: the lines, the transformers and the generators have to be sized for the apparent power, not just the active power. (This encyclopedia writes {{sym:reactivePower}} for it, the usual power-system notation.)

The three powers form a right triangle with {{sym:apparentPower}} as the hypotenuse, and $\cos\varphi$ is the power factor.

## Toward the grid

Almost every load on a grid has a lagging power factor: motors and transformers need magnetising current, which is inductive. Two loads delivering the same active power, one at power factor 1 and one at 0.7, differ by about 43% in the current drawn and by about a factor two in the line losses ({{eq:line-loss}}, [[joule-effect]]). That is why utilities charge large industrial customers for reactive power or for a poor power factor, and why capacitor banks are installed near large loads to supply the reactive power locally.

Phasors are also the language of the [[three-phase-systems|three-phase]] analysis, of the models of [[transmission-lines]] (where the capacitance of a long line becomes a reactive power source), and of [[power-flow]], where the unknown voltages are complex numbers. Modern measurement units estimate them in real time directly from waveforms.

## Problems

:::problem rl-load-phasor

## Sources

- C. P. Steinmetz, "Complex quantities and their use in electrical engineering", *Proceedings of the International Electrical Congress, Chicago, 1893*, AIEE, 1894.
- A. E. Kennelly, "Impedance", *Transactions of the American Institute of Electrical Engineers*, 10, 1893.
- R. R. Kline, *Steinmetz: Engineer and Socialist*, Johns Hopkins University Press, 1992. <!-- verify: reference details, and that it covers the 1893 paper -->

