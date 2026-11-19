---
title: "EMT and RMS simulation: two views of the same grid"
type: method
part: modern
summary: "An EMT simulation integrates the instantaneous voltages and currents of every phase, with steps of microseconds; an RMS (phasor) simulation keeps only the slowly varying amplitude of the fundamental, with steps of milliseconds. The first sees everything and costs a lot; the second is cheap and blind to what is fast. Converters are why both are needed again."
prerequisites: [phasors, rl-circuit, park-transform]
links:
  - { to: line-models, type: derives-from, note: lumped and travelling-wave lines }
  - { to: park-transform, type: derives-from, note: the dq frame behind phasor models }
  - { to: model-order-reduction, type: special-case-of, note: RMS drops the network's fast dynamics }
  - { to: converter-driven-stability, type: used-in, note: why converters push studies back to EMT }
  - { to: time-domain-simulation, type: derives-from }
  - { to: grid-forming, type: used-in }
  - { to: dommel-emt-method, type: derives-from, note: how an EMT program turns L and C into resistors and sources }
  - { to: numerical-integration, type: derives-from }
  - { to: dae-power-system-model, type: derives-from, note: the equations an RMS program integrates }
  - { to: transient-stability, type: prerequisite-for, note: the classical use of RMS simulation }
  - { to: simulation-case-study, type: prerequisite-for, note: both views on one network }
  - { to: real-time-simulation, type: prerequisite-for }
  - { to: harmonics, type: related, note: invisible to a phasor model }
  - { to: resonance-stability, type: related, note: sub-synchronous effects need EMT }
  - { to: grid-following, type: used-in }
  - { to: rl-circuit, type: derives-from, note: the offset of a fault current }
equations: [nodal-equations, dae-power-system, companion-inductor, companion-capacitor, park-space-vector, fault-current-offset, dc-offset-time-constant, time-step-count]
problems: [emt-rms-step-count, fault-offset-decay]
---

## Story

**One grid, two pictures.** A short circuit, a line trip, a converter that changes its set point: to see what happens next, an engineer writes the equations of the network and the machines and integrates them in time ([[time-domain-simulation]]). Two families of programs do it, and the difference is in what they call "the voltage". An **EMT** (electromagnetic transient) program computes the instantaneous voltage of each phase, the 50 Hz sine itself, step by step. An **RMS** or **phasor** program, also called a *transient stability* program, computes only its amplitude and phase, two numbers that change slowly.

**Why two.** The first digital program for EMT, by Hermann Dommel at the Bonneville Power Administration in the late 1960s, became the EMTP <!-- verify: Dommel, "Digital computer solution of electromagnetic transients in single and multiphase networks", IEEE Trans. PAS-88(4), 1969; EMTP developed at BPA with W. Scott Meyer --> (see [[dommel-emt-method]]). It was made for switching surges and lightning, phenomena of microseconds to milliseconds. The stability programs came from a different question: after a fault, will the generators stay in step ([[transient-stability]])? That is a matter of seconds, of rotor angles and of the slow power flow between machines. For that, the fast detail of the network is not needed, and a model that skips it can simulate a whole interconnection, thousands of buses, on the computers of the time. Each family grew its own tools, models and engineers.

**Converters bring them back together.** In a grid of synchronous machines the two time scales are well apart: the network adjusts in a few milliseconds, the machines in seconds. A power converter has control loops that act in a fraction of a millisecond, on the very time scale that the RMS model removes. The two scales now overlap, and phenomena that a phasor model cannot represent have appeared in real grids ([[converter-driven-stability]]). This page explains what each view keeps, what it drops, and how they are combined.

:::figure thesis-simulation-tools

## Formalisation

**EMT: the network is a set of differential equations.** Every inductance and every capacitance keeps its own equation, {{eq:inductor-voltage}} and {{eq:capacitor-current}}, written per phase, and each line is a lumped $\pi$ section or, for a long line, a travelling-wave model ([[line-models]], [[telegrapher-equations]]). Integrating them with an implicit rule turns each inductance and capacitance into a resistance with a current source, whose value depends on the previous step: {{eq:companion-inductor}} and {{eq:companion-capacitor}}. The whole network then reduces, at each step, to a system of linear algebraic equations for the node voltages, with a matrix that stays constant as long as the step and the topology do. The step must be a fraction of the shortest time constant to be represented: 10 to 100 µs is usual, and a few microseconds when converters switch at several kilohertz. <!-- verify: usual EMT time steps 10–100 µs; smaller for switching converters (a few µs) -->

**RMS: the network is an algebraic equation.** In a phasor model, voltages and currents are complex numbers at the fundamental frequency, and the network is the matrix equation:

:::equation nodal-equations

It has no derivative. The only differential equations left are those of the machines, their controls and the loads, so the whole system is a set of differential-algebraic equations, as in {{eq:dae-power-system}} ([[dae-power-system-model]]). Since the network is solved as if it were always in sinusoidal steady state, the model is called *quasi-static*. The step can then be 1 to 10 ms, up to half a cycle of 50 Hz, which no waveform model could afford, and the matrix is the one of the [[power-flow]].

**The link: the dq frame.** A balanced three-phase set becomes, in a frame turning at the synchronous speed, two constant numbers: the d and q components of the space vector ([[park-transform]]):

:::equation park-space-vector

In that frame a steady 50 Hz sine is a constant, and the "amplitude and phase" of a phasor model are its polar form. An RMS model is, in effect, the dq model of the machines and the network with the stator and network flux derivatives set to zero: the transient of the stator and of the lines, which die out in a few milliseconds, is assumed to be over. <!-- verify: classical statement that transient-stability models neglect stator and network transients (Kundur 1994, chapters 3 and 13) --> This is a model-order reduction, the elimination of the fast states of a system ([[model-order-reduction]]), and it is exactly what makes the step ten to a hundred times longer.

**What the RMS view cannot see.** It has no instantaneous waveform, so it misses everything that is not an amplitude and a phase at the fundamental:

- **The DC offset.** A fault on an inductive loop is not a clean sine: the current starts from zero and cannot jump, so a decaying exponential adds to the sine.

:::equation fault-current-offset

The offset decays with the time constant of the loop:

:::equation dc-offset-time-constant

:::figure fig-fault-current-emt-rms

- **Harmonics and unbalance**, from converters, saturation or arcs ([[harmonics]]), and the behaviour of the negative-sequence and zero-sequence networks beyond a simple model ([[symmetrical-components]]).
- **Fast converter controls.** Current loops, phase-locked loops, voltage loops and their delays, all of hundreds of hertz to kilohertz, are either removed or replaced by their steady-state gain. Their interactions with each other and with the network cannot appear.
- **Sub-synchronous and other resonances.** The electrical resonance of a series-compensated line, at a frequency below 50 Hz, does not exist in a model with a network that has no dynamics ([[resonance-stability]], [[facts]]).
- **Switching and travelling waves.** Overvoltages, lightning, energisation, the individual switching of a converter: only EMT.

**What EMT costs.** Number of steps is simulated time over step, {{eq:time-step-count}}: ten seconds at 50 µs is 200 000 steps, against 1 000 at 10 ms for a phasor model. Each EMT step also solves a larger network (three phases, every inductance and capacitance, controls with their small time constants). A phasor program runs an interconnection of thousands of buses; a detailed EMT model is, by default, limited to a region of a few hundred, or to a simplified equivalent of the rest. <!-- verify: indicative scale of detailed EMT models, a few hundred buses, against thousands for RMS -->

:::problem emt-rms-step-count

**Why converter-dominated grids go back to EMT.** The question is a matter of time scales. A grid-forming or grid-following converter ([[grid-forming]], [[grid-following]]) has an inner current loop, a few milliseconds or less in settling time, in series with a filter and the network's own inductances. The thesis of F. Kelada finds, with a linearised model, that slowing the current loop of the converters beyond a threshold makes a fast mode unstable, and then confirms it with an EMT simulation of the WSCC and CIGRE test networks, where the oscillation grows at the predicted settings. A phasor model of the same networks cannot show it, since the interaction takes place in the part of the network that it has made static. <!-- verify: thesis result, instability at current-loop settling times of about 0.6–0.75 ms in the WSCC and CIGRE networks; the RMS model cannot represent it -->

:::figure thesis-emt-current-loop-instability

The same thesis notes a second, quieter reason. A linear model is valid only near its operating point (see [[small-signal-stability]]), and as parameters approach the limit, non-linearities matter and the simulation departs from the linear prediction:

:::figure thesis-emt-vs-linear-dc-link

The usual division of labour is therefore: a linear model, or an RMS study, finds where to look; an EMT simulation confirms, with every non-linearity included.

**Between the two.** Several compromises exist.

- **Hybrid simulation (co-simulation).** The network is cut in two at a chosen interface. A region of interest, around a converter or an HVDC link, is simulated in EMT; the rest, with its thousands of buses, in RMS. At each exchange step, the EMT side sees the RMS side as an equivalent source (a Thévenin or Norton equivalent at the fundamental), and the RMS side sees the EMT region as a phasor extracted from its waveforms. The difficulty lies in the interface: the different steps, the harmonics that return, and the stability of the coupling. <!-- verify: interfacing techniques for transient stability and EMT programs, Jalili-Marandi et al., IEEE Trans. Power Delivery 24(4), 2009 -->
- **Dynamic phasors.** Instead of one phasor, the waveform is described by a small set of time-varying Fourier coefficients (the fundamental, sometimes a few harmonics, or the shifted-frequency band of a resonance). The step can remain larger than in EMT, while the network keeps some of its dynamics. <!-- verify: generalised averaging, Sanders, Noworolski, Liu, Verghese, IEEE Trans. Power Electronics 6(2), 1991; dynamic phasors applied to power systems, Mattavelli et al., 1999 -->
- **EMT models in the grid codes.** One consequence of all this is a requirement, now written in some grid codes, that the owner of a converter-based plant supply an EMT model of it in addition to the RMS one, so that the operator can study it in its region. <!-- verify: EMT-model requirements in grid codes (for example GB, Australia, ENTSO-E network codes) -->

## Orders of magnitude

Step: 10 to 100 µs for EMT, 1 to 10 ms for RMS. Duration: a fraction of a second to a few seconds for EMT, tens of seconds to minutes for RMS. Phenomena covered: from kilohertz (and above) for EMT, from about 0.1 to 5 Hz of electromechanical swings for RMS. DC offset: a time constant of tens of milliseconds on a transmission line (X/R of 10 to 20), a cycle or less on a distribution cable. First peak of an asymmetrical fault current: up to about 1.8 to 2 times the amplitude of the AC part.

## Toward the grid

**Who uses which.** Planning and operation studies of whole interconnections (frequency, rotor-angle stability, voltage) are run in RMS, since there is no other way to simulate thousands of buses. EMT is used for insulation coordination, protection, HVDC and FACTS, converter control design, and the connection studies of wind and solar plants in weak grids. The case of an interconnection with a high share of converters needs both, and a way to move from one to the other: the question "where must this area be in EMT?" is itself a study.

**What each hides.** A study that finds no problem in RMS has found no problem in what RMS represents. The reverse holds for EMT: a model that is correct but local says nothing about the swings of the interconnection. Neither is "the right one". The right tool is the one whose assumptions are not violated by the question, as in [[simulation-case-study]], which follows one fault in both. For tests with real hardware, the EMT model must run in a fixed, short step, which is the topic of [[real-time-simulation]]; and the thesis's own tool, G2ELin, combines an EMT simulation with a linearised model of the same network, so that the two methods check each other.

## Problems

:::problem fault-offset-decay

## Sources

- H. W. Dommel, "Digital computer solution of electromagnetic transients in single and multiphase networks", *IEEE Transactions on Power Apparatus and Systems*, PAS-88(4), 1969.
- N. Watson, J. Arrillaga, *Power Systems Electromagnetic Transients Simulation*, IET, 2003.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (chapters 3 and 13: stator and network transients neglected in stability studies).
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (comparison of simulation tools, EMT validation of the linearised model; figures reproduced from it).
- V. Jalili-Marandi, V. Dinavahi, K. Strunz, J. A. Martinez, A. Ramirez, "Interfacing techniques for transient stability and electromagnetic transient programs", *IEEE Transactions on Power Delivery*, 24(4), 2009. <!-- verify: authors, title, volume and year -->
- S. R. Sanders, J. M. Noworolski, X. Z. Liu, G. C. Verghese, "Generalized averaging method for power conversion circuits", *IEEE Transactions on Power Electronics*, 6(2), 1991. <!-- verify: title, volume and year -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics: Stability and Control*, 2nd ed., Wiley, 2008.
- G2ELin, an open-access tool combining EMT simulation and linearisation, https://github.com/FKELADA/G2ELin.
