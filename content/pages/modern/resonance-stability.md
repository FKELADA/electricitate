---
title: Sub-synchronous resonance
type: phenomenon
part: modern
year: 1970
summary: "A series capacitor in a long line forms an electrical resonance below the grid frequency. If it matches a torsional mode of a turbine shaft, or the control of a wind turbine, the oscillation grows until something breaks or trips."
prerequisites: [resonance, synchronous-machine]
links:
  - { to: stability-classification, type: special-case-of, note: the resonance class }
  - { to: resonance, type: derives-from, note: the series LC circuit }
  - { to: rlc-circuit, type: derives-from }
  - { to: synchronous-machine, type: related, note: the turbine-generator shaft }
  - { to: transmission-lines, type: related, note: long lines are compensated }
  - { to: converter-driven-stability, type: related, note: the modern cousin, with converter controls }
  - { to: wind-power, type: related, note: DFIG turbines }
  - { to: small-signal-stability, type: related }
equations: [series-compensation-resonance]
problems: [ssr-series-compensation]
---

## Story

**Why a capacitor in a line.** The power that a long AC line can carry is limited by its reactance: the power-angle relation of [[transient-stability]] has the reactance in the denominator. A capacitor connected in series with the line cancels a part of the reactance, so the line behaves as a shorter one, with a higher transfer limit and a smaller voltage drop. This is *series compensation*, expressed as the percentage of the line's reactance that the capacitor cancels, 30 to 70 % being typical. <!-- verify: typical series compensation levels (30 to 70 %); also given in the registry note --> It is often cheaper than building a new line.

**The catch.** A series capacitor and the inductance of the generators, transformers and line form a series resonant circuit ([[resonance]]). Its natural frequency is *below* the grid frequency. Nothing wrong with that, until the turbine-generator shaft joins in.

**Mohave, 1970 and 1971.** At the Mohave generating station in Nevada, a coal-fired plant connected to the grid through series-compensated lines, a shaft failure occurred in December 1970 and another in October 1971, with damage to the generator shaft. <!-- verify: Mohave Generating Station (Nevada), shaft damage on 9 December 1970 and 26 October 1971, and the link to the series-compensated 500 kV lines; consult Hall and Farmer, IEEE Trans. PAS 1971-1972, or the IEEE SSR Working Group's first benchmark papers --> The cause, found in the following investigation, was an oscillation between the electrical resonance of the compensated line and a torsional mode of the shaft. The phenomenon was given the name *sub-synchronous resonance* (SSR). <!-- verify: that the Mohave events were the first to lead to the identification of SSR; also the date of the first IEEE definition of terms --> It was a surprise: nobody had expected a problem of this kind from adding a capacitor.

## Formalisation

**The electrical resonance.** The series circuit of the machine, the transformer, the line and the capacitor has a natural frequency obtained from $f_\mathrm{er} = 1/(2\pi\sqrt{LC})$. Writing the inductance and the capacitance with their reactances at the nominal frequency gives

:::equation series-compensation-resonance

with {{sym:inductiveReactance}} the total series reactance of generator, transformer and line, and {{sym:capacitiveReactance}} that of the capacitor. The ratio $X_C/X_L$ is the degree of compensation, referred to the whole path to the generator, and not only to the line; this is why a given percentage of line compensation can give a higher value at the generator. At 50 Hz and a ratio of 0.3, $f_\mathrm{er} = 50 \times \sqrt{0.3} = 27$ Hz; at 0.7, $50 \times \sqrt{0.7} = 42$ Hz. At 60 Hz the corresponding values are 33 and 50 Hz. The resonance is always below the grid frequency, hence *sub-synchronous*. The problem below puts numbers on a case.

**What the rotor sees.** A current at $f_\mathrm{er}$ in the stator winding, in a three-phase machine, produces a magnetic field that turns at that frequency relative to the stator. Seen from the rotor, which turns at synchronous speed, the field has a frequency of $f - f_\mathrm{er}$: a *complementary* frequency, 23 Hz for $f_\mathrm{er} = 27$ Hz at 50 Hz. <!-- verify: the complementary frequency f − f_er seen by the rotor and the corresponding torque pulsation; standard in Anderson, Agrawal, Van Ness, Subsynchronous Resonance in Power Systems, 1990 --> The result is a pulsating electrical torque on the rotor at that frequency.

:::figure fig-ssr-system

**The shaft.** A turbine-generator is a long shaft with several masses (high-pressure, intermediate-pressure and low-pressure turbine sections, generator, exciter), joined by elastic shaft sections. Such a chain of masses has *torsional* modes, each with its own frequency, usually from about 10 to 50 Hz for large steam units. <!-- verify: typical torsional mode frequencies of a large steam turbine-generator (about 10 to 50 Hz, several modes) --> The modes are lightly damped, since the steel has little internal friction and the mechanical damping is small. If the torque pulsation has a frequency close to one of them, the shaft is excited like a swing pushed in rhythm.

Three mechanisms are distinguished, in the usual taxonomy. <!-- verify: taxonomy from IEEE Subsynchronous Resonance Working Group: "Terms, definitions and symbols for subsynchronous oscillations", IEEE Trans. PAS 104(6), 1985 -->

1. **Induction-generator effect.** At the sub-synchronous frequency $f_\mathrm{er}$, the rotor's slip is negative and large, and so is its apparent resistance, *negative*. If the negative rotor resistance is larger in magnitude than the resistance of the electrical network, the circuit is self-excited. It involves only the electrical side, and no shaft dynamics. The oscillation grows without any mechanical mode being necessary.
2. **Torsional interaction.** The mechanism of the story: the electrical resonance, through the complementary frequency, matches a torsional mode, and the oscillation of the shaft modulates the stator voltage in a way that sustains the current. It is a feedback loop between a mechanical oscillator and an electrical one; it is unstable when the electrical damping at the torsional frequency is negative and larger than the mechanical damping. <!-- verify: instability condition (net damping at torsional frequency negative); statement can be checked in Kundur, chapter 15 -->
3. **Transient torque amplification.** Not an instability but a response. After a large disturbance, such as a line fault and its clearing, the transient current in a series-compensated circuit contains the sub-synchronous resonant frequency. The corresponding torque can be several times the usual short-circuit torque, and if it coincides with a torsional mode, the shaft is strained beyond its fatigue limit, even if the oscillation then dies out. Repeated events accumulate fatigue.

In all three, the model needed is not the phasor model: the network's L and C dynamics at sub-synchronous frequency must be kept, along with the shaft's mass-spring chain. The classical study is a frequency scan (the impedance seen from the generator against frequency, looking for resonances), then eigenvalue analysis with the detailed shaft, and EMT simulation for the final check ([[modal-analysis]]).

**Sub-synchronous control interaction (SSCI).** In the 2000s the problem came back with a different actor. A doubly-fed induction generator (DFIG) wind turbine has a converter on the rotor circuit and a controller that reacts to currents. A wind farm connected through a series-compensated line, with the compensation raised after a fault that isolates part of the network, can have its controller interact with the electrical resonance, with no torsional mode involved. In Texas in October 2009, a wind farm connected to a series-compensated line that was radially connected after a fault saw sub-synchronous oscillations that grew within a short time and damaged converter equipment and the wind turbines' crowbar circuits. <!-- verify: Texas (ERCOT) October 2009 event, the Zorillo–Gulf wind farm and the series-compensated 345 kV line after a fault; the quantity of damage; consult Adams, Carter, Huang, "Analysis of the SSCI event in Texas", 2012 or similar --> The mechanism is electrical, with the converter's control acting as a negative resistance at the resonance frequency, the same effect as in the induction-generator case but with the controller as the cause. It belongs also to [[converter-driven-stability]], and the same impedance-based analysis applies.

## Countermeasures

The remedies, in rough order of simplicity, are:

- **Avoid the critical compensation levels.** Choose the degree of compensation, and the number of capacitor segments in service, so that $f - f_\mathrm{er}$ falls away from the torsional modes, with a margin. This was the first response to Mohave, and it limits the size of the compensation.
- **Filters.** A blocking filter, a parallel resonant circuit in series with the generator, tuned to the torsional frequency, opposes the passage of the sub-synchronous current. Dynamic filters and bypass filters have been used. <!-- verify: blocking filters and dynamic filters used for SSR at Mohave and other plants; check the types and dates -->
- **Torsional relays and generator tripping.** Protection that detects the torsional oscillation of the shaft and trips the unit or bypasses the capacitor. A last resort, which protects the shaft but not the supply.
- **The NGH damper.** A damping circuit of Narain Hingorani, with a thyristor-controlled resistor connected across the series capacitor, which damps the oscillation of the capacitor voltage after a disturbance. <!-- verify: NGH SSR damping scheme (N. G. Hingorani), its principle with a resistor and thyristor across the capacitor and its first applications (about 1980) -->
- **FACTS devices.** A thyristor-controlled series capacitor (TCSC) or a STATCOM can be controlled, with a supplementary signal, to damp the sub-synchronous modes; a TCSC with a suitable control also offers a variable compensation that is passive to SSR in some ranges. <!-- verify: use of TCSC and STATCOM supplementary damping controls for SSR; the property of TCSC in "inductive vernier" mode; check Kundur and Padiyar -->
- **Retune the converter control** in the SSCI case, add a damping loop in the DFIG controller, or reduce the bandwidth of the current loop; and use studies at the planning stage to define the allowed combinations.

## Toward the grid

Series compensation remains in use where long lines carry big flows, for instance in North America, Brazil and India, and now it is often combined with wind farms and HVDC, which makes the study of sub-synchronous interactions a routine part of connection studies. <!-- verify: that series compensation is widely used in North America, Brazil and India and SSR/SSCI studies are standard for new connections -->

The lesson of Mohave carries well beyond that plant: an interaction between a mechanical and an electrical oscillator can occur in a system where each part is stable, and can only be found by modelling both. The same attitude, applied to controllers instead of shafts, is the one asked for in [[converter-driven-stability]].

## Problems

:::problem ssr-series-compensation

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 15.
- P. M. Anderson, B. L. Agrawal, J. E. Van Ness, *Subsynchronous Resonance in Power Systems*, IEEE Press, 1990. <!-- verify: title, year -->
- IEEE Subsynchronous Resonance Working Group, "Terms, definitions and symbols for subsynchronous oscillations", *IEEE Transactions on Power Apparatus and Systems*, 104(6), 1985. <!-- verify: title, volume, year -->
- IEEE SSR Working Group, "Reader's guide to subsynchronous resonance", *IEEE Transactions on Power Systems*, 7(1), 1992. <!-- verify: title, volume, year -->
- J. Adams, C. Carter, S.-H. Huang, "ERCOT experience with sub-synchronous control interaction and proposed remediation", IEEE PES Transmission and Distribution Conference, 2012. <!-- verify: title and year -->
- N. Hatziargyriou et al., "Definition and classification of power system stability, revisited and extended", *IEEE Transactions on Power Systems*, 36(4), 2021.
