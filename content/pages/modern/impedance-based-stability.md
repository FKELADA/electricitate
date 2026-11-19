---
title: "Impedance-based stability analysis"
type: method
part: modern
year: 1976 # verify: Middlebrook, "Input filter considerations in design and application of switching regulators", IEEE Industry Applications Society Annual Meeting, 1976
summary: "To know whether two systems joined at a port will oscillate, split them there, describe each by its impedance as a function of frequency, and look at the ratio of the two. The method needs no internal model: only what can be measured at the terminals."
prerequisites: [converter-driven-stability, resonance]
links:
  - { to: converter-driven-stability, type: used-in, note: the main use of the method today }
  - { to: harmonics, type: related, note: harmonic stability is the fast end of the same analysis }
  - { to: resonance, type: derives-from, note: the grid's impedance peaks at its resonances }
  - { to: grid-following, type: used-in, note: the PLL and current loops shape the converter's impedance }
  - { to: grid-forming, type: related, note: a voltage source behind a small impedance }
  - { to: modal-analysis, type: related, note: the white-box alternative with eigenvalues }
  - { to: small-signal-stability, type: related }
  - { to: emt-vs-rms, type: related, note: where impedance scans are computed }
  - { to: time-domain-simulation, type: related, note: the non-linear check }
  - { to: voltage-control, type: related, note: short-circuit power sets the grid impedance }
  - { to: wind-power, type: used-in }
  - { to: hvdc, type: used-in }
  - { to: resonance-stability, type: related }
equations: [middlebrook-minor-loop-gain, constant-power-incremental-resistance, short-circuit-ratio]
problems: [middlebrook-constant-power-load]
---

## Story

**A filter that made a converter unstable.** In the 1970s designers of switching power supplies found a surprise. A regulated converter, perfectly stable alone, started to oscillate once an input filter was put in front of it to keep its ripple off the supply. R. D. Middlebrook explained it in 1976 <!-- checked (fact-check): Middlebrook, "Input filter considerations in design and application of switching regulators", IEEE IAS Annual Meeting, 1976 -->. A converter that regulates its output keeps its power constant, so when its input voltage rises it draws *less* current: seen from the filter, it is a **negative resistance**. Negative resistance gives energy back to a disturbance instead of absorbing it, and a filter has its own resonance to be fed.

**The idea.** Cut the system at the point where the two parts meet. On one side is the **source**, with its output impedance $Z_\mathrm{s}$ (the filter, the cable, the grid). On the other the **load**, with its input impedance $Z_\mathrm{l}$ (the converter). Each can be stable by itself, with an ideal partner; whether they are stable *together* depends on the ratio of the two at every frequency. The method does not need the inside of either: only the impedance as a function of frequency, which can be computed or measured.

**From DC to AC grids.** The criterion was written for DC systems. For three-phase AC it needs the impedances in a rotating frame, as 2×2 matrices (the d and q axes of [[park-transform]]); the extension with a Nyquist-type criterion for grid-connected inverters is due to Jian Sun in 2011 <!-- checked (fact-check): J. Sun, "Impedance-based stability criterion for grid-connected inverters", IEEE Trans. Power Electronics 26(11), 2011 -->. Since then it has become a standard tool for the interactions of [[converter-driven-stability]], in wind farms, in HVDC links and in weak grids, and, because the impedance can be *measured*, a way for a manufacturer to share a model without revealing the control code.

:::figure fig-impedance-view

## Formalisation

**The minor loop gain.** Connect the two. The voltage at the port is the source voltage multiplied by the divider of the two impedances; written as a feedback loop, the response of the interconnection is the response of the source alone, multiplied by one over one plus the minor loop gain {{sym:minorLoopGain}}, which is the ratio of the two impedances:

:::equation middlebrook-minor-loop-gain

Because the two parts are stable alone, the only way the whole can be unstable is through this factor. By the Nyquist criterion, the interconnection is stable if the curve of {{sym:minorLoopGain}} in the complex plane, drawn for all frequencies, does not encircle the point −1. A simple, conservative consequence is that the magnitude of the source impedance stays below that of the load at every frequency: {{sym:minorLoopGain}} smaller than 1 in magnitude is enough, since a curve inside the unit circle cannot encircle −1. If it fails at some frequency, stability is not lost yet: the curve may leave the circle without reaching −1, and the *phase* decides. The danger is a ratio of about one with the two impedances nearly opposite in phase.

**The constant-power load.** A converter whose controls are fast compared with the disturbance keeps its power {{sym:activePower}} at its terminals. Then the current goes as the power over the voltage, and its incremental resistance, the slope of voltage against current, is

:::equation constant-power-incremental-resistance

negative, of magnitude equal to the square of the voltage over the power: 3.6 Ω for 100 kW on a 600 V bus. A source whose impedance peaks above that value at a resonance, with a phase near zero (a parallel resonance is real), against a load at 180°, gives a loop gain of real part below −1: unstable. The lightly damped filter and the 100 kW load of the figure cross; damping the filter, or lowering the power, does not.

:::figure fig-middlebrook-impedances

**Grids and the short-circuit ratio.** On the AC side the source is the grid, and its impedance seen at a bus is, at the fundamental, the Thévenin impedance behind the short-circuit power, {{eq:short-circuit-power}}. A weak grid (a low {{sym:shortCircuitRatio}}, {{eq:short-circuit-ratio}}) has a high impedance, so it raises the loop gain for any given converter. This is the reason why weak grids are the difficult case for [[grid-following]] converters: the grid's impedance grows toward the converter's own. At higher frequencies the grid's impedance has peaks and notches at its cable and filter resonances ([[harmonics]], [[resonance]]), and the interaction becomes a *harmonic stability* problem.

**Several ports and several converters.** With the d and q axes the impedances are matrices, and the criterion applies to the eigenvalues of their product as functions of frequency (the *generalised Nyquist criterion*). With many converters on a network, one can compute the impedance seen from any bus and ask which converter's impedance contributes most to a peak: an *impedance participation* analysis, a cousin of the participation factors of [[modal-analysis]].

**Measurement.** Because the criterion needs only the impedance at the terminals, the impedance can be found by experiment, real or simulated: inject a small perturbation at the port (a sine sweep, or a broadband signal such as a pseudo-random binary sequence), measure the voltage and current responses, and take their ratio frequency by frequency. This *frequency scan* can be run on a hardware prototype, on a plant on site or on an electromagnetic-transient model ([[emt-vs-rms]]). The thesis of F. Kelada places the method in a family: from a physical model, an averaged one, then a linearised one, which is analysed either as a black box by transfer functions and impedances, or as a white box by state space and eigenvalues ([[modal-analysis]]).

:::figure thesis-stability-methods

## Orders of magnitude

A DC bus of 600 V with a 100 kW constant-power load: $-3.6$ Ω. A 20 kV feeder with a short-circuit power of 200 MVA has a Thévenin impedance of 2 Ω, from {{eq:short-circuit-power}}; the same feeder at 100 MVA has 4 Ω. Resonances of a cable and a filter capacitor of 1 mF with 200 µH are near 356 Hz; those of long cable networks and filters in the kilohertz. Current loops of converters have a bandwidth of some hundreds of hertz, so they overlap with those peaks.

## Toward the grid

**What the method can and cannot do.** It is a *small-signal* method: the impedances are those of the linearised system around one operating point, and they change when the point does, with the power, the voltage and the grid's topology. It gives a verdict yes or no at that point, and the margin by how far the Nyquist curve passes from −1. It is not a replacement for time-domain simulation, which includes non-linearities and limits ([[time-domain-simulation]]); the two check each other. A condition needs the two parts to be stable alone, which for a grid is not always evident.

**A multi-vendor system.** In a network where several plants belong to different owners, the grid's impedance as seen by one plant includes the controls of all the others. Grid codes and operators ask for impedance models or measured scans from each plant so as to check the combination <!-- verify: that recent grid codes and operators (for example in Great Britain, Germany, Australia and under IEEE 2800) ask for impedance or EMT models of converter plants --> and so that a plant added today does not destabilise an old one.

**Remedies from the same picture.** If a peak of the source impedance is the problem, damp it (a damping branch in the filter, a different resonance frequency, more resistance). If the load is the problem, reshape it: a converter with a lower control bandwidth, a different PLL, or an active damping that makes its impedance look positive near the resonance. If the grid is weak, add strength: a [[synchronous-condensers|synchronous condenser]], or [[grid-forming]] control, where the converter is a voltage source behind a small impedance and the ratio is small by construction.

## Problems

:::problem middlebrook-constant-power-load

## Sources

- R. D. Middlebrook, "Input filter considerations in design and application of switching regulators", *Proceedings of the IEEE Industry Applications Society Annual Meeting*, 1976. <!-- verify: venue and pages -->
- J. Sun, "Impedance-based stability criterion for grid-connected inverters", *IEEE Transactions on Power Electronics*, 26(11), 2011.
- B. Wen, D. Boroyevich, R. Burgos, P. Mattavelli, Z. Shen, "Analysis of D-Q small-signal impedance of grid-tied inverters", *IEEE Transactions on Power Electronics*, 31(1), 2016. <!-- verify: title, volume, year -->
- L. Harnefors, X. Wang, A. G. Yepes, F. Blaabjerg, "Passivity-based stability assessment of grid-connected VSCs: an overview", *IEEE Journal of Emerging and Selected Topics in Power Electronics*, 4(1), 2016.
- R. W. Erickson, D. Maksimović, *Fundamentals of Power Electronics*, 3rd ed., Springer, 2020 (input filter design and negative input resistance of regulated converters). <!-- verify: edition and year -->
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (classification of the stability-analysis methods; figure reproduced from it).
