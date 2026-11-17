---
title: Grid-following converters
type: concept
part: modern
summary: "A grid-following converter measures the grid's phase with a phase-locked loop and injects a controlled current at the right angle. Simple, precise and everywhere, but it needs a voltage to follow, and a weak grid makes that voltage move under its own current."
prerequisites: [converters, park-transform]
links:
  - { to: converters, type: derives-from, note: the same power stage, controlled as a current source }
  - { to: park-transform, type: derives-from, note: control in the rotating dq frame }
  - { to: grid-following-forming, type: special-case-of, note: one of the two modes }
  - { to: grid-forming, type: related, note: the other mode }
  - { to: converter-driven-stability, type: prerequisite-for, note: PLL and weak-grid instability }
  - { to: photovoltaics, type: used-in }
  - { to: wind-power, type: used-in }
  - { to: battery-storage, type: used-in }
  - { to: hvdc, type: used-in }
  - { to: frequency-control, type: related, note: fast frequency response after measurement }
  - { to: voltage-control, type: related, note: Q(U) and fault current injection }
  - { to: protection, type: related, note: limited fault current }
equations: [dq-active-power, dq-reactive-power, short-circuit-ratio]
problems: [gfl-current-references]
---

## Story

**A current source with a clock it borrows.** A grid-following (GFL) converter decides how much current to inject and at what angle to the grid voltage, and lets the grid decide the voltage. To place its current it needs to know, at every instant, where the grid's voltage is in its cycle. It reads that from the grid itself, with a *phase-locked loop* (PLL), and follows it. Hence the name.

**Why almost every converter works this way.** When the first wind farms and solar plants were connected, in the 1990s and 2000s, they were a few percent of the generation. The synchronous machines held the voltage and the frequency, and what the grid wanted from the newcomers was simple: inject the available power, stay connected, do not disturb. A current-controlled converter does exactly that, with precise and fast control of its active and reactive power and a natural protection of its own semiconductors, since it limits its current by construction. The technique came from motor drives, where the vector control of the 1970s and 1980s had already been perfected. <!-- verify: vector (field-oriented) control of drives, Blaschke 1971–1972, widespread in the 1980s --> Today the overwhelming majority of the converters on the grid, by number and by power, are grid-following. <!-- verify: share of grid-following among installed inverter-based resources, ESIG 2022 / NERC -->

**The question that came with scale.** A converter that follows needs something to follow. When converters supply most of the power at some hours, or sit at the end of a long line where the grid is weak, the voltage they follow starts to move under their own current, and the loop that tracks it can become unstable. That is the origin of the weak-grid problems described below and on [[converter-driven-stability]], and the reason for [[grid-forming]] control.

:::figure thesis-gfl-gfm-sources

## Formalisation

**Three blocks.** The control of a GFL converter, drawn below from the thesis by F. Kelada, has three parts working in the rotating frame of the [[park-transform]]: a synchronisation unit (the PLL) that gives the angle θ of the frame, a fast inner current loop, and slower outer loops that produce the current references.

:::figure thesis-gfl-control

**Power in the dq frame.** In a frame turning with the grid voltage, the three phase quantities become constants in steady state. The active power is then a simple sum of products:

:::equation dq-active-power

and the reactive power the cross term:

:::equation dq-reactive-power

If the d axis is aligned with the voltage, so that $u_q = 0$, the active power depends only on $i_d$ and the reactive power only on $i_q$. Two independent knobs. Keeping $u_q$ at zero is the PLL's job.

:::figure dq-frame

**The phase-locked loop.** The PLL transforms the measured voltage into the dq frame at its own angle. If its angle lags the grid's, the voltage appears with a positive q component; a PI controller (the *loop filter*) turns that into a frequency correction, and an integrator (the *oscillator*) turns the frequency into the angle. At lock, $u_q = 0$, the PLL turns at the grid's frequency and its angle is the grid's phase. The PLL also gives the frequency measurement used by the plant's frequency functions.

:::figure thesis-srf-pll

:::proof The PLL as a second-order loop
For small angle errors, $u_q \approx \hat{u}\,(\theta_\mathrm{g} - \theta_\mathrm{PLL})$, where $\hat{u}$ is the voltage amplitude. With a PI loop filter $K_\mathrm{p} + K_\mathrm{i}/s$ and the integrator $1/s$, the closed loop from the grid's angle to the PLL's is
$$\frac{\theta_\mathrm{PLL}}{\theta_\mathrm{g}} = \frac{\hat{u}K_\mathrm{p}\,s + \hat{u}K_\mathrm{i}}{s^2 + \hat{u}K_\mathrm{p}\,s + \hat{u}K_\mathrm{i}},$$
a second-order system with natural frequency $\omega_\mathrm{n} = \sqrt{\hat{u}K_\mathrm{i}}$ and damping ratio $\zeta = \tfrac{1}{2}K_\mathrm{p}\sqrt{\hat{u}/K_\mathrm{i}}$ (compare [[rlc-circuit]]). The gains are chosen for a bandwidth of a few hertz to a few tens of hertz and $\zeta \approx 0.7$. Note that the amplitude $\hat{u}$ appears in the gains: when the voltage sags, the PLL slows down.
:::

**The inner current loop.** The current through the converter's filter inductance obeys, in the dq frame, two first-order equations coupled by terms $\omega L_\mathrm{f} i$ (the rotation of the frame). The current controller cancels the coupling, feeds the measured grid voltage forward, and leaves a PI controller on each axis. Its bandwidth is high, typically several hundred hertz to a kilohertz, limited by the switching frequency and by the filter's resonance. <!-- verify: typical inner current loop bandwidths of grid-connected VSCs, a few hundred Hz to about 1 kHz -->

:::figure thesis-gfl-current-loop

**The outer loops.** Above the current loop, the d-axis reference usually comes from a controller of the DC-link voltage: if the source (solar modules behind a [[converters|boost stage]], a wind turbine's generator-side converter) pushes more power into the DC link, its voltage rises and the controller raises $i_d$ to export it. The q-axis reference comes from a reactive-power set point, a power factor, or a voltage law $Q(U)$. Both references are clipped to keep the total current within the converter's rating; during a fault, grid codes usually ask for reactive current first. <!-- verify: grid codes prioritise reactive current during faults (e.g. German VDE-AR-N 4120/4130, ENTSO-E RfG) -->

**Time-scale separation.** The design relies on each loop being much faster than the one above it: current loop about ten times faster than the outer loops, PLL in between. As long as this holds, each loop can be tuned as if the faster ones were perfect. Many of the troubles described below are cases where the separation breaks down, usually because the grid itself adds a dynamic in the same range.

:::figure thesis-dynamics-timescales

**Weak grids.** Seen from the converter, the grid is a voltage source behind its Thévenin impedance. Its strength at the point of connection is measured by the short-circuit ratio:

:::equation short-circuit-ratio

When the ratio is high, the converter's current hardly moves the voltage, and the PLL measures a steady phase. When it is low, the voltage at the terminals is in part the converter's own current times the grid impedance. The PLL then follows a phase that its own action moves, the outer loops see a plant whose gain depends on the operating point, and above a certain power the loops become unstable, often as an oscillation of a few hertz to a few tens of hertz. A slower PLL helps, at the price of slower tracking; the design rules typically ask for special studies below an SCR of about 3, and many grid-following controls struggle below 1.5 to 2. <!-- verify: SCR thresholds for grid-following stability, about 3 for "weak" and 1.5–2 as a practical limit, NERC Integrating IBRs into Low Short Circuit Strength Systems (2017) --> See [[converter-driven-stability]].

**Frequency support without inertia.** A GFL plant does not react to a frequency change by itself: its current is set by its references. It can be made to help, as in the thesis's scheme below: read the frequency from the PLL, filter it, and outside a dead band add a reserve to the power set point. This is *fast frequency response*, or with a derivative term *synthetic inertia*. It can be fast (a few hundred milliseconds) but always comes after a measurement, and a solar or wind plant can raise its output only if it was running below its available power. <!-- verify: fast frequency response delivery times of a few hundred ms (e.g. Hornsdale, AEMO; ERCOT FFR within 0.5 s) -->

:::figure thesis-gfl-frequency-support

## Orders of magnitude

A 2 MW solar inverter on a 690 V bus injects about 1700 A per phase at full power; its current loop settles in a few milliseconds, its PLL in tens of milliseconds, its DC-voltage loop in about a hundred. During a fault its current stays near 1.0 to 1.2 per unit, against 5 to 10 per unit for a synchronous machine. <!-- verify: typical fault current contribution of GFL inverters, about 1.1–1.5 pu -->

## Toward the grid

**What the grid gets, and what it does not.** A grid-following plant gives precise, fast, controllable power. It does not give a voltage reference, inertia in its own right, or large fault currents. As long as enough synchronous machines or [[grid-forming]] converters provide those, grid-following plants are an excellent way to connect [[photovoltaics]], [[wind-power]] and [[battery-storage]]. Grid codes now ask more of them: ride-through of faults and frequency excursions, reactive current during faults, active-power reduction above 50.2 Hz, and fast frequency response where needed.

**Lessons from incidents.** Several disturbances showed what happens when many grid-following plants react in the same way to the same event: in the 2016 South Australian blackout, wind farms' protection settings tripped them after repeated faults; in the 2016 Blue Cut fire event in California, about 1.2 GW of solar inverters ceased injecting because they misread the frequency during a fault. <!-- verify: AEMO final report on the 28 September 2016 South Australia blackout; NERC 1,200 MW Fault Induced Solar Photovoltaic Resource Interruption Disturbance Report (Blue Cut fire, 16 August 2016) --> The fixes were in the settings and in the codes, not in the principle; but they show that the control of thousands of small units is now a matter of system security. See [[major-blackouts]] and [[iberian-blackout-2025]].

## Problems

:::problem gfl-current-references

## Sources

- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (chapter on the modelling of inverter-based resources; figures reproduced from it).
- J. Rocabert, A. Luna, F. Blaabjerg, P. Rodríguez, "Control of power converters in AC microgrids", *IEEE Transactions on Power Electronics*, 27(11), 2012.
- A. Yazdani, R. Iravani, *Voltage-Sourced Converters in Power Systems: Modeling, Control, and Applications*, Wiley-IEEE Press, 2010.
- F. Milano, F. Dörfler, G. Hug, D. J. Hill, G. Verbič, "Foundations and challenges of low-inertia systems", Power Systems Computation Conference (PSCC), 2018.
- NERC, *Integrating Inverter-Based Resources into Low Short Circuit Strength Systems*, Reliability Guideline, 2017.
- Energy Systems Integration Group (ESIG), *Grid-Forming Technology in Energy Systems Integration*, 2022.
