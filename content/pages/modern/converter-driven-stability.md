---
title: Converter-driven stability
type: concept
part: modern
summary: "Converters have control loops that act in milliseconds. Their interaction with the grid's impedance, and with each other, can make a stable network oscillate at frequencies from a few hertz to some kilohertz."
prerequisites: [stability-classification, grid-following-forming]
links:
  - { to: stability-classification, type: special-case-of, note: the fifth class, added in 2020–2021 }
  - { to: grid-following-forming, type: derives-from }
  - { to: modal-analysis, type: related, note: eigenvalues and participation of converter states }
  - { to: model-order-reduction, type: related, note: why phasor models are not enough }
  - { to: small-signal-stability, type: related }
  - { to: low-inertia-grids, type: related }
  - { to: resonance-stability, type: related, note: the older, electromechanical cousin }
  - { to: hvdc, type: related }
  - { to: wind-power, type: related }
  - { to: voltage-control, type: related }
equations: [short-circuit-ratio]
problems: [weak-grid-scr]
---

## Story

**A fifth class.** The classification of power system stability, as set out in 2004, had three classes: rotor angle, voltage and frequency ([[stability-classification]]). In 2020 an IEEE task force proposed to add two: *resonance* and *converter-driven* stability, and the revised paper of 2021 did so. <!-- verify: Hatziargyriou et al., IEEE Trans. Power Systems 36(4), 2021, and the IEEE PES TR-77 report of 2020 adding resonance and converter-driven stability --> The reason was in the field. Oscillations and trips that did not fit the old three classes were showing up in grids with many converters: the rotor angle was not the issue, nor the voltage collapse, nor the frequency. The cause was in the control loops of the converters themselves.

**The idea.** A converter is a box of software acting on a fast power stage. Its control loops have their own dynamics, from tens of hertz for a PLL to some hundreds of hertz for a current loop. The grid it connects to has its own: resonances of lines, cables and capacitors, impedances that change with the topology. If the two interact badly, the whole may be unstable, even if each part would be perfectly stable with a different partner. There is no instability of a converter alone, or of a grid alone: it is a property of the pair.

## Formalisation

**Two families, by speed.** The 2021 paper distinguishes the interactions by their time scale. <!-- verify: the classification of converter-driven stability into fast-interaction and slow-interaction in Hatziargyriou et al. 2021, with the frequency ranges quoted below -->

- **Slow interactions** (below about 10 Hz). The PLL and the outer loops (power, DC-link voltage, voltage control) of grid-following converters interact with the *low strength* of the network. The mechanism was seen in [[grid-following-forming]]: the converter's current moves the voltage that its PLL measures; if the grid is weak, the feedback is strong and the loop can become unstable. Another variant sets plants against each other, or against synchronous machines' control, at sub-synchronous frequencies.
- **Fast interactions** (hundreds of hertz to some kilohertz). The inner current loops, which are fast, meet the electromagnetic resonances of the network: cable and line capacitances against inductances, filters, transformers, other converters' filters. The result is *harmonic instability*, a growing oscillation at a frequency that is neither the fundamental nor an obvious harmonic. It appears in the voltage as a distortion that builds up in tens of milliseconds, often ending with a trip.

**The measure of strength: the short-circuit ratio.** The weakness of a grid, from the converter's point of view, is measured by

:::equation short-circuit-ratio

where $S_mathrm{sc}$ is the short-circuit power at the connection point ([[voltage-control]]) and $P_mathrm{n}$ the rating of the plant. The registry note gives the rules of thumb: above 3, the grid is strong for the plant; below 2, the converter's control loops begin to interact with the grid's impedance and need care, or grid-forming control. Different sources draw the lines at slightly different places, and the ratio has variants (for several plants in the same area, an *effective* or *composite* SCR). <!-- verify: variants of the SCR (ESCR, CSCR, WSCR) and the thresholds in the CIGRE and IEEE literature (for example IEEE 2800 mentioning SCR below 3 as weak) --> It is a screening tool, not a stability criterion. The grid-following converter with fast PLL and high power can fail at an SCR where another tuned differently would not. The problem below applies it.

**Impedance-based analysis in words.** The best-known way to study these interactions is to split the system into two parts at the connection point, the converter and the grid, and describe each by an impedance as a function of frequency. The converter's *output impedance* is shaped by its control: at the frequencies where the control is active it can look like a negative resistance, a source that gives more current as the voltage rises, which is the opposite of passive behaviour. The grid has its own impedance, with peaks at the resonances. The rule, from Middlebrook's work on DC-DC converters and extended to AC by Sun in 2011, is that the interconnection is stable if the ratio of the two impedances satisfies a Nyquist-type condition. <!-- verify: Middlebrook's input-impedance criterion for DC systems (1976) and J. Sun, "Impedance-based stability criterion for grid-connected inverters", IEEE Trans. Power Electronics 26(11), 2011 --> In plain terms: where the converter's impedance is comparable to the grid's, and their phases are about 180° apart, a small perturbation is amplified instead of damped. The advantage is that the converter's impedance can be *measured* by injecting small disturbances, without knowing its internal control, which is often a manufacturer's secret.

:::figure fig-impedance-view

**State-space analysis.** The other way is to write everything with equations and compute eigenvalues, as in [[modal-analysis]]. Participation factors then tell which states (a PLL angle, a current-controller integrator, a line current) drive each mode. The modes of a converter-rich grid sit in the same complex plane as the electromechanical ones, but at much higher frequency and often with weak damping:

:::figure fig-eigenvalue-plane

**Why phasor models are not enough.** The fast interactions involve the network's own dynamics (L and C), which a phasor (RMS) simulation replaces by algebraic equations and thereby removes. The rule of consistency that applies to a model reduction ([[model-order-reduction]]) shows what is lost: to see an interaction between a converter's current loop and a line resonance, the model must keep the fast states, the line currents and capacitor voltages, and the simulation must be electromagnetic-transient (EMT), with a time step of microseconds. The slow interactions may be reproduced by a phasor model if it includes the PLL and the outer loops, but in a weak grid the quasi-stationary approximation of the network is itself doubtful. Tools that linearise EMT models, such as G2ELin (documentation at https://fkelada-g2elin-docs.static.hf.space), make the eigenvalue analysis available on these models.

## Examples

**West Murray, Australia, 2019.** In the West Murray zone of the Australian National Electricity Market, solar farms in a weak part of the grid had oscillations at sub-synchronous frequency in 2018 and 2019, and the operator reduced the output of the plants in the area until the controls were retuned. <!-- verify: West Murray (Victoria and New South Wales) sub-synchronous oscillations, year (2018–2019), frequency (about 20 Hz?), the plants concerned and the remedy; consult AEMO's reports on system strength and the Murray River zone -->

**Offshore wind and HVDC hubs.** Offshore wind farms connected through HVDC converters, in German North Sea clusters for example, have shown oscillations in the range of some hundreds of hertz to kilohertz at commissioning, involving the converters' control and the cables' resonances, and were cured by retuning. <!-- verify: German offshore HVDC connections (BorWin1 and others) and the reported harmonic-resonance or oscillation incidents of about 2013 onward; the frequency range; the remedies --> An early example of an interaction of the same kind was seen in the Chinese Xinjiang region with direct-drive wind turbines on weak grids. <!-- verify: Hami (Xinjiang) sub-synchronous oscillations with direct-drive wind farms, about 2015 -->

**Mitigation.** There is no single cure; the usual means are:

- **Retune the controls:** lower the PLL bandwidth, slow the outer loop, add damping or active filtering, change the delays. This is a compromise with performance, and it may need to be redone as the grid changes.
- **Use grid-forming control**, for some or all converters, so that the converter provides a voltage reference instead of depending on one ([[grid-following-forming]]).
- **Add strength:** synchronous condensers, which raise the short-circuit power at the point, or reinforcing the network.
- **Grid code requirements:** to supply impedance models or EMT models of each plant, and to demonstrate stability in weak-grid conditions. <!-- verify: that recent codes (IEEE 2800-2022, GB, Australia) require EMT models and weak-grid performance; check -->

## Toward the grid

Converter-driven stability turns the grid into a multi-vendor control system. The impedance seen at a point depends on the controls of plants owned by different parties, and an interaction can be created by a new plant for an old one. The consequences for the study process are not small: more EMT studies, models from manufacturers that are accurate and shareable, and tools that can scale to large networks. The relation to its older cousin, the resonance between a series capacitor and a turbine shaft, is traced in [[resonance-stability]]. The relation to the inertia problem is in [[low-inertia-grids]]: the two are sides of the same transition, the first about how fast the frequency moves, the second about whether the control loops that replace the machines are stable together.

## Problems

:::problem weak-grid-scr

## Sources

- N. Hatziargyriou et al., "Definition and classification of power system stability, revisited and extended", *IEEE Transactions on Power Systems*, 36(4), 2021.
- IEEE PES, *Stability definitions and characterization of dynamic behavior in systems with high penetration of power electronic interfaced technologies*, PES-TR77, 2020. <!-- verify: title and number -->
- J. Sun, "Impedance-based stability criterion for grid-connected inverters", *IEEE Transactions on Power Electronics*, 26(11), 2011.
- L. Harnefors, X. Wang, A. G. Yepes, F. Blaabjerg, "Passivity-based stability assessment of grid-connected VSCs: an overview", *IEEE Journal of Emerging and Selected Topics in Power Electronics*, 4(1), 2016. <!-- verify: title, volume, year -->
- AEMO, reports on system strength and on oscillations in the West Murray zone, 2019–2020. <!-- verify: titles and dates -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
