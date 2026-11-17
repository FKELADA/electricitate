---
title: Harmonics and power quality
type: phenomenon
part: modern
summary: "Harmonics are voltage and current components at multiples of the grid frequency, made by every non-linear load and converter; they heat equipment, excite resonances and are limited by standards."
prerequisites: [phasors, converters]
links:
  - { to: converters, type: derives-from, note: rectifiers and PWM inverters are the main sources }
  - { to: power-semiconductors, type: derives-from }
  - { to: phasors, type: derives-from }
  - { to: three-phase-systems, type: derives-from }
  - { to: symmetrical-components, type: derives-from, note: harmonics have positive, negative or zero sequence }
  - { to: resonance, type: derives-from, note: capacitor banks and the grid inductance }
  - { to: transformer, type: related, note: saturation and inrush make harmonics }
  - { to: distribution-network, type: related }
  - { to: facts, type: related, note: SVCs and filters }
  - { to: converter-driven-stability, type: related, note: harmonic stability }
  - { to: protection, type: related, note: harmonics can disturb relays }
equations: [thd-definition, characteristic-harmonics, harmonic-resonance-order]
---

## Story

**A wave that is not a sine.** The ideal AC grid has a voltage that is a pure sine at 50 or 60 Hz. The real one never is. Any load that draws current in a way that is not proportional to the voltage, a rectifier, a saturating transformer, an arc, distorts the current, and the current distorts the voltage across the impedance of the network.

**Fourier, and a language for distortion.** The key tool is Fourier's theorem: a periodic wave is a sum of a **fundamental** at the grid frequency and **harmonics**, sinusoids at integer multiples of it. The harmonic of order $h$ has a frequency $h$ times the fundamental. This turns a messy waveform into a list of amplitudes, one per order, and lets one apply the phasor method ([[phasors]]) to each order separately: a network is a different impedance at each frequency.

**From mercury arcs to LEDs.** Harmonics became an issue with the mercury-arc rectifiers of the early twentieth century (traction, electrochemistry), then with HVDC and the thyristor drives of the 1960s and 70s ([[hvdc]], [[power-semiconductors]]). Today the problem is spread in small pieces: the switched-mode power supply in every computer, LED driver and charger, a few tens of watts each, in the hundreds of millions. The standards that limit them are recent in historical terms, from the 1980s on <!-- verify: first IEEE 519 edition 1981; IEC 61000-3-2 first published 1995 -->.

## Formalisation

**Distortion measured.** For a current with RMS fundamental $I_1$ and harmonic RMS values $I_h$, the **total harmonic distortion** is:

:::equation thd-definition

A voltage has its own THD. A perfect sine has a {{sym:totalHarmonicDistortion}} of zero; a six-pulse rectifier current without filters gives about 25 to 30 % <!-- verify: THD of a six-pulse diode rectifier current, about 25–30 % with a DC reactor, up to 80–100 % without --> and a typical single-phase rectifier with a capacitor, over 80 %. Each component is labelled by its order {{sym:harmonicOrder}}.

**Sources.**

- **Rectifier loads and drives.** A diode bridge or thyristor bridge draws current in pulses. For a converter with a pulse number $n_\mathrm{p}$ (6 for a three-phase bridge, 12 for two bridges with a 30° shift, see [[converters]]), the characteristic harmonics are:

:::equation characteristic-harmonics

For the six-pulse bridge, the 5th, 7th, 11th, 13th and so on, with amplitudes close to $1/h$ of the fundamental. A twelve-pulse unit cancels the 5th and 7th, a 24-pulse one more.

:::figure fig-harmonic-synthesis

- **Single-phase electronics.** LED drivers, computers, phone chargers draw current from a rectifier and a capacitor, in short peaks near the voltage maximum. They make odd harmonics, strongest the 3rd, 5th and 7th.
- **Transformers.** Saturation of the iron makes a magnetising current rich in 3rd and 5th harmonics; energisation (*inrush*) adds a strong 2nd harmonic and a DC offset, and relays use this property to tell inrush from a fault ([[protection]], [[transformer]]).
- **Arc furnaces and welders.** Their current varies randomly, so they give a continuous spectrum with interharmonics, and also flicker.
- **PWM converters.** They make no low-order harmonics in principle, but the switching creates components around multiples of the switching frequency, typically a few kHz, and sidebands around them ([[converters]]). Components between 2 and 150 kHz are called **supraharmonics** <!-- verify: supraharmonics defined as 2–150 kHz (IEC 61000 / CENELEC work) -->; components at frequencies that are not integer multiples are **interharmonics**.

**Sequence.** In a balanced three-phase system a harmonic has a sequence, found with [[symmetrical-components]]: harmonics of order $3k+1$ (1, 4, 7, 10…) rotate forward (**positive** sequence), those of order $3k-1$ (2, 5, 8, 11…) backward (**negative**), and the **triplens** (3, 9, 15…) have the same phase in the three phases, so they are **zero-sequence**. A 5th harmonic therefore makes a field that turns against that of a motor and brakes it; a 7th turns with it. The triplens do not cancel in the neutral conductor of a four-wire system: they add up there, so a neutral can carry more current than the phases. In a delta winding of a transformer, a zero-sequence current circulates in the loop and does not go out on the line, which is why a delta is often used to trap triplens.

**Effects.**

- **Heating.** Harmonic currents add losses in conductors (skin effect makes the resistance grow with frequency) and in transformers (eddy currents grow with the square of the frequency). The **K-factor** rates a transformer for a given harmonic spectrum, and a standard transformer is derated, or replaced by a K-rated one, when the load is rich in harmonics <!-- verify: K-factor as per UL 1561 / IEEE C57.110 -->. Neutrals of four-wire systems can overheat.
- **Capacitors.** The reactance of a capacitor falls as $1/h$, so a harmonic voltage drives a large current in it. The capacitor overheats and ages.
- **Motors and generators.** Negative-sequence harmonics and positive-sequence ones together produce torque pulsations (at six times the fundamental, from the 5th and 7th) and additional rotor losses.
- **Interference and mis-operation.** Harmonics can disturb communication lines, meters, electronic loads and relays; zero-crossing detection, used in some controls, is sensitive to them.

**Resonance with capacitor banks.** The grid seen from a bus is largely inductive; a capacitor bank (for power-factor correction) is capacitive. Together they make a parallel resonance, found at the order:

:::equation harmonic-resonance-order

with $S_\mathrm{sc}$ the short-circuit power at the bus and $Q_\mathrm{c}$ the bank's rating (this is the circuit of [[resonance]], seen from the harmonic source). If $h_\mathrm{r}$ falls on a characteristic harmonic, the harmonic current is amplified by the quality factor of the circuit and the voltage can rise to a multiple of its normal distortion. The danger is that adding a bank, or switching off a line, moves the resonance onto an existing harmonic.

:::figure fig-harmonic-resonance

**Remedies.** They fall in three groups.

- *Avoid making them:* multipulse converters (12, 18, 24 pulses), multilevel converters whose output is close to a sine, PWM rectifiers (active front ends) with an **LCL filter**, and line reactors or DC chokes on diode drives.
- *Capture them:* **passive filters**, a series LC tuned slightly below a harmonic (4.7 for the 5th) which also supplies reactive power; **detuned banks**, capacitors with a series reactor, so that the resonance lies below the lowest harmonic present (typically at order 4.2 or 4.7). **Active filters** measure the harmonic current and inject its opposite with a converter, with no resonance risk and adapting to the load, at a higher cost.
- *Strengthen the grid:* a higher short-circuit power lowers the distortion of the voltage for a given current, and pushes the resonance up.

**Standards.** They limit emission by the equipment and distortion in the network.

- **IEC 61000-3-2** (equipment up to 16 A per phase) and **IEC 61000-3-12** (16 to 75 A) limit the harmonic current of a single device.
- **IEEE 519-2022** limits the voltage distortion at the point of common coupling and the current of the customer, depending on the short-circuit ratio of the point <!-- verify: IEEE Std 519-2022 revision of 2014; limits depend on the ratio Isc/IL and voltage level -->.
- **EN 50160** sets the characteristics of the voltage supplied by public networks, including a THD of at most 8 % and limits for each harmonic <!-- verify: EN 50160, THD ≤ 8 % on 95 % of 10-min values over a week -->.
- **IEC 61000-2-2** gives *compatibility levels* for public low-voltage networks, to which both the emission limits and the immunity of equipment are referred <!-- verify: IEC 61000-2-2 compatibility levels, 8 % THD -->.

**Power quality beyond harmonics.** Harmonics are one of several disturbances. **Voltage dips** (a drop to between 90 % and 1 % of the nominal voltage for 10 ms to 1 min, mostly caused by faults) are the most costly for industry <!-- verify: dip definition in EN 50160 / IEC 61000-4-30 -->. **Swells** are brief rises. **Flicker** is a variation of light flux caused by fast voltage fluctuations, as from arc furnaces. **Unbalance** is the presence of negative-sequence voltage, mostly caused by single-phase loads such as railways. Each has its own indices and limits in the same standards.

:::figure thesis-dynamics-timescales

## Orders of magnitude

A 6 Mvar bank at a bus of 150 MVA of short-circuit power resonates at order 5. A 100 kW diode-bridge drive with a DC reactor has a current THD of the order of 30 %, two to three times more without one. In a low-voltage network, limits are of order 5 % to 8 % for the voltage THD, the 3rd harmonic being limited to about 5 % and the 5th to 6 % <!-- verify: EN 50160 individual limits 5 % for h=3, 6 % for h=5, 5 % for h=7 -->. A 2 kHz switching frequency makes components around 2, 4, 6 kHz and their sidebands.

## Toward the grid

**Converters change the picture.** The power plants that dominated the grid made nearly sinusoidal voltages, and most harmonics came from loads. Now large inverters ([[photovoltaics]], [[wind-power]], [[hvdc]], [[battery-storage]]) are sources of harmonics around their switching frequency, and also *sinks* or *amplifiers*, because their control makes the impedance they present to the grid depend on the frequency. A resonance between the cable capacitance of a wind park and the grid inductance, for example, can be excited by the converters' own control.

**Where harmonics sit in time.** The figure shows how the time scales of power-system dynamics are arranged, from the switching of PWM converters and harmonics at the fastest end to the governors at the slowest. Harmonics are at the electromagnetic end: they need models with a time step of microseconds and the full network impedance, not the phasor models used for stability.

**Harmonic stability.** The interactions between converters' controls and the network in this range, from a few hundred hertz to a few kilohertz, are a class of instability in their own right, **harmonic stability** or *converter-driven stability* ([[converter-driven-stability]]): a small disturbance grows, when the converter's control and the network impedance together have negative resistance at some frequency. Contrary to classic harmonic studies, which assume a fixed source of current, they require an impedance model of the converter. Where a grid is weak, the margin is small.

**Flexible devices.** SVCs and TCRs are themselves harmonic sources, and are usually installed with filters ([[facts]]). Active filters, STATCOMs and grid-forming inverters can do the opposite and reduce distortion, at the price of a rating used for it.

## Sources

- J. Arrillaga, N. R. Watson, *Power System Harmonics*, Wiley, 2nd ed., 2003.
- R. C. Dugan, M. F. McGranaghan, S. Santoso, H. W. Beaty, *Electrical Power Systems Quality*, McGraw-Hill, 3rd ed., 2012.
- *IEEE Std 519-2022, IEEE Standard for Harmonic Control in Electric Power Systems*, IEEE, 2022.
- EN 50160, *Voltage characteristics of electricity supplied by public electricity networks*, CENELEC.
- IEC 61000-3-2, IEC 61000-3-12, IEC 61000-2-2, *Electromagnetic compatibility (EMC)*, IEC.
