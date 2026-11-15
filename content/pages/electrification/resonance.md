---
title: Resonance
type: phenomenon
part: electrification
summary: When the inductive and capacitive reactances cancel, a circuit responds as strongly as it can. The principle behind radio tuning, and a danger in power systems.
prerequisites: [rlc-circuit, phasors]
links:
  - { to: rlc-circuit, type: derives-from }
  - { to: phasors, type: derives-from, note: the impedance picture }
  - { to: electromagnetic-waves, type: used-in, note: tuning a receiver }
  - { to: wireless-power, type: prerequisite-for }
  - { to: small-signal-stability, type: related, note: lightly damped modes }
equations: [rlc-natural-frequency, rlc-damping-ratio, series-impedance, series-quality-factor]
problems: [radio-tuning]
---

## Story

Push a child on a swing at the right rhythm and small pushes build up a large motion; push at the wrong rhythm and nothing much happens. Any system that can store energy in two forms and pass it back and forth has such a preferred rhythm. In the [[rlc-circuit]] the two forms are the magnetic field of the inductor and the electric field of the capacitor.

Radio is the most famous application. A receiving circuit with an adjustable capacitor (or inductor) can be tuned so that its natural frequency matches that of the station wanted: that station then drives a large response, while the others, at other frequencies, barely make a mark. Tuned circuits were used in the first radio systems at the turn of the twentieth century; Oliver Lodge's "syntonic" tuning patents of 1897 are an early example. <!-- verify: Lodge's syntonic tuning patent, 1897 (UK 11,575 of 1897); dates and attribution of first tuned radio circuits -->

## Formalisation

Take the series circuit under a sinusoidal supply of angular frequency $\omega$. Its impedance from the [[phasors]] page is

:::equation series-impedance

The two reactances have opposite signs and depend on frequency in opposite ways: the inductive one grows with $\omega$, the capacitive one falls. There is one frequency where they are equal and cancel:

$$\omega L = \frac{1}{\omega C} \quad\Longrightarrow\quad \omega = \omega_0 .$$

That frequency is the natural frequency already found for free oscillations:

:::equation rlc-natural-frequency

At $\omega = \omega_0$ the bracket in {{eq:series-impedance}} vanishes and the impedance reduces to the resistance {{sym:resistance}} alone: it is at its minimum. For a given voltage, the current is then at its maximum, $I = U/R$, and in phase with the voltage. The inductor and capacitor voltages are each equal in size to $\omega_0 L\,I$ and opposite in sign, so they cancel in the loop, yet each can be much larger than the source voltage.

How sharp is the peak? That is measured by the quality factor, which compares the reactance at resonance with the resistance:

:::equation series-quality-factor

It is linked to the damping ratio of the free oscillation:

:::equation rlc-damping-ratio

so a high quality factor means light damping, and also a narrow resonance peak: the width of the peak, between the frequencies where the response falls by a factor of $\sqrt{2}$ in power, is $\omega_0/Q_f$. A radio receiver needs a high {{sym:qualityFactor}} to separate neighbouring stations; a circuit that needs to respond to everything equally wants a low one. Many texts write the quality factor as Q; here {{sym:reactivePower}} is the reactive power, so the quality factor carries a subscript.

:::figure resonance-curve

## Toward the grid

In a power system resonance is usually unwanted.

- **Harmonic resonance.** Power-electronic loads inject currents at multiples of 50 or 60 Hz. A capacitor bank installed to correct the power factor forms, with the inductance of the network behind it, a resonant circuit; if its natural frequency falls near a harmonic, the harmonic voltage is amplified and equipment overheats or fails.
- **Ferroresonance.** The inductance of a transformer core is not constant, since the iron saturates. A capacitance in series with it, for example from a long cable, can then produce a resonance that jumps between states and causes severe overvoltages.
- **Subsynchronous resonance.** Series capacitors are used to make long lines carry more power. The line then has a natural electrical frequency below the 50 or 60 Hz supply, which can couple to the torsional vibration of a turbine-generator shaft and, in documented cases, damaged shafts. <!-- verify: the usual cited case is the Mohave plant (Nevada, USA) shaft failures in 1970 and 1971; confirm before naming it -->

The same mathematics, in the form of lightly damped eigenvalues, appears in [[small-signal-stability]]. And in the opposite spirit, resonance is also used on purpose, to transfer energy through a gap between two coils in [[wireless-power]].

## Problems

:::problem radio-tuning

## Sources

- O. J. Lodge, patent on syntonic wireless telegraphy, 1897. <!-- verify: patent number and details -->
- W. H. Hayt, J. E. Kemmerly, S. M. Durbin, *Engineering Circuit Analysis*, McGraw-Hill, any recent edition (series resonance and quality factor).
- IEEE Subsynchronous Resonance Working Group, "Terms, definitions and symbols for subsynchronous oscillations", *IEEE Transactions on Power Apparatus and Systems*, PAS-104, 1985. <!-- verify: title and reference -->
