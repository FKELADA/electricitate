---
title: "Simulating a fault on a real network, step by step"
type: method
part: modern
summary: "Take the nine-bus test network of the power-flow page, give its machines their dynamics, apply a three-phase fault and clear it by tripping a line. Six steps from data to results, with what to expect from an RMS run, what an EMT run adds, and how to find the critical clearing time by scanning."
prerequisites: [power-flow, transient-stability, emt-vs-rms]
links:
  - { to: time-domain-simulation, type: derives-from }
  - { to: emt-vs-rms, type: derives-from }
  - { to: power-flow, type: derives-from }
  - { to: transient-stability, type: explains }
  - { to: iberian-blackout-2025, type: related, note: what simulations of a real event must capture }
  - { to: dae-power-system-model, type: derives-from, note: the equations integrated in step five }
  - { to: numerical-integration, type: derives-from }
  - { to: swing-equation, type: derives-from }
  - { to: machine-model-orders, type: derives-from, note: the choice of machine model }
  - { to: synchronous-machine-model, type: derives-from }
  - { to: protection, type: related, note: the line trip that clears the fault }
  - { to: converter-driven-stability, type: related, note: what EMT adds when converters are present }
  - { to: grid-forming, type: related }
  - { to: real-time-simulation, type: related }
equations: [nodal-equations, power-flow-equations, classical-model, swing-equation-pu, critical-clearing-time, dae-power-system, trapezoidal-rule]
problems: [critical-clearing]
---

## Story

**From the formula to the run.** On [[transient-stability]], one machine and one line give a closed formula for the critical clearing time. A real network has several machines, a fault that changes its topology, and controls. There is no formula, and the answer comes from a simulation. This page walks through one, so that each term of the other pages has its place: [[power-flow]] gives the starting point, the nodal equations ({{eq:nodal-equations}}) give the network, the [[swing-equation]] gives the machines, and [[numerical-integration]] moves them forward in time.

**The network.** We reuse the one of the power-flow page, the WSCC nine-bus system of Anderson and Fouad (1977) <!-- verify: Anderson and Fouad, Power System Control and Stability, 1977, as the source of the 9-bus case --> (figure below): three generators, three transformers, six lines and three loads of 125 + j50, 90 + j30 and 100 + j35 MVA. It is small enough to follow, and it is the network on which the thesis of F. Kelada checks its EMT simulations. <!-- verify: WSCC 9-bus network used in the thesis's EMT validation (thesis-emt-current-loop-instability) -->

:::figure fig-wscc9

:::figure fig-simulation-workflow

## Formalisation

**Step 1. The data.** Three kinds are needed. *Network:* the series and shunt admittance of every line and transformer, in per unit on a common base ([[per-unit-system]]), which build the admittance matrix of {{eq:nodal-equations}}. *Machines:* for each generator, an inertia constant {{sym:inertiaConstant}} and a reactance, at least; and, if the study asks for it, the time constants, the exciter and the governor ([[synchronous-machine-model]], [[excitation-and-governors]]). *Loads:* a power at each bus and, as the next steps assume, a *model* of how it varies with voltage ([[load-models]]). For the WSCC case, the usual machine data are inertia constants of about 23.6 s, 6.4 s and 3.0 s for the three generators and transient reactances of 0.06, 0.12 and 0.18 per unit. <!-- verify: WSCC 9-bus dynamic data (H = 23.64, 6.4, 3.01 s on the machine base; X'd = 0.0608, 0.1198, 0.1813 pu) as in Anderson and Fouad; the values differ between published versions -->

**Step 2. The power flow.** The pre-fault state comes from the power flow ([[power-flow]], with {{eq:power-flow-equations}}). For this case it gives the voltages the power-flow page lists: bus 2 at 9.3° and bus 3 at 4.7° ahead of the slack, a lowest voltage of 0.996 per unit at bus 5, and the slack generator at 71.6 MW. The other two generators carry 163 MW and 85 MW, <!-- verify: WSCC 9-bus generator set points P2 = 163 MW, P3 = 85 MW --> which, with the loads and the losses of 4.6 MW, balance: $71.6 + 163 + 85 \approx 315 + 4.6$.

**Step 3. Initialisation.** A simulation must start at rest, with every derivative at zero. The power flow gives each generator's terminal voltage and current; from them every state is computed backwards. For the classical machine model, the internal voltage {{sym:transientEmf}} is the terminal voltage plus the drop across the transient reactance, and the initial rotor angle is its angle, so that the electrical power {{eq:classical-model}} equals the mechanical power. The mechanical power is set equal to it, and the loads, converted to the chosen model, are in balance. With more detailed machines, the same idea sets the flux, the field voltage and the exciter and governor states. A first check that is worth doing: run the simulation without any event for a few seconds. Nothing must move. If something drifts, the initialisation is wrong, not the physics.

**Step 4. The event.** A scenario is a list of timed events, as on [[transient-stability]]. A usual one: at $t = 1$ s, a three-phase fault at bus 7, at the end of the line 5–7, then the tripping of that line by the protection at 100 ms, which clears the fault ([[protection]]), and the simulation goes on for 10 s. <!-- verify: usual WSCC 9-bus scenario (fault at bus 7 on line 5–7, cleared by opening it); the clearing time here is chosen in the range of 100–150 ms of transmission protection --> A bolted fault is a very small impedance to ground at the bus, which in the nodal equations is a change of one diagonal term, so the admittance matrix is modified. Clearing the line is another change: the line's admittance is removed. In an RMS program each change means a new matrix; the program re-solves the algebraic network and the new voltages jump, instantly, at the change. In an EMT program the change is a switch in the circuit, and the currents of the inductances continue, which is what produces the offset of [[emt-vs-rms]].

**Step 5. Integration.** The program solves, at every step, the machine equations and the network equations together:

:::equation dae-power-system

The standard in RMS programs is an implicit rule of second order, the trapezoidal rule ({{eq:trapezoidal-rule}}), with steps of 5 to 10 ms and shorter steps around an event. <!-- verify: typical RMS step and event handling --> For each step, the machine states and the bus voltages are found together by Newton iterations, as in the power flow, since the algebraic part is nonlinear (loads of constant power, machines with saturation). An EMT program has no algebraic network equation: it solves the same system of the companion models of [[dommel-emt-method]] with steps 100 times shorter. For the same 10 s, one is 1 000 steps and the other 200 000 (see the problem on [[emt-vs-rms]]).

**Step 6. Reading the results.** The raw output is time series: rotor angles, speeds, bus voltages, line flows, the frequency. What matters is a few judgements on them.

- *Rotor angles.* Compare each machine's angle with that of the others or with the centre of inertia. If they swing together and come back, the system is stable; if one runs away from the others, it has lost synchronism. For a single machine, the same curves are in the figure, from the swing equation {{eq:swing-equation-pu}}.

:::figure fig-sim-clearing-swings

- *Critical clearing time.* Repeat the run with a longer clearing time each time. The longest one for which the system stays stable is the **critical clearing time**, found by bisection between a stable and an unstable run, usually within a few milliseconds. For one machine, {{eq:critical-clearing-time}} gives it by hand and is a check on the program. The margin between the real clearing time of the protection and this one is the measure of safety. <!-- TODO(Fadi): run the 9-bus case in G2ELin with a three-phase fault at bus 7 cleared by tripping line 5–7, and record the critical clearing time and the maximum rotor-angle excursions (RMS model) to quote here -->
- *Voltage and frequency.* During the fault, the voltages near it fall; the dip that follows the trip decides whether motors and converters stay connected, which is the subject of [[voltage-stability]] and the grid codes' fault ride-through requirements.

## Orders of magnitude

A transmission fault cleared in 100 to 150 ms, against a critical clearing time of a few hundred milliseconds for a machine of moderate loading. A first-swing peak of the angle of several tens of degrees. The RMS run of the nine-bus case takes seconds of computation on a laptop; an interconnection of thousands of buses runs about as fast as the real time. <!-- verify: indicative computation speed claims; replace with measured values -->

## Toward the grid

**RMS against EMT on this case.** For the pure machine network of the nine-bus system, the two give the same rotor angles over the first seconds, up to the details of the fault, since the electromechanical swings are slow and the quasi-static assumption holds. They differ in the first cycles: the EMT run shows the DC offset and the fast transients of the network, and the RMS run does not. <!-- TODO(Fadi): superimpose the RMS and EMT rotor angles of the same run in G2ELin and check this claim, then quote the difference at the first peak -->

**When the answer changes.** Put converters into the network, as the thesis does in its version of this test network: the swings can look acceptable in a phasor model, but the EMT simulation shows a growing oscillation when the converters' current loop is too slow. <!-- verify: thesis result for the WSCC network (current-loop settling time of 0.75 ms), and that an RMS model does not show it -->

:::figure thesis-emt-current-loop-instability

The two runs are not in contradiction. They answer different questions with different models, and the RMS model had assumed away the part of the network where the interaction takes place ([[converter-driven-stability]], [[grid-forming]]). The conclusion for a study: run the RMS model for the swings, the linear model for where to look, and the EMT model to confirm.

**A real event.** The same discipline applies to the reconstruction of a real incident. For the blackout of April 2025 ([[iberian-blackout-2025]]), the ENTSO-E Expert Panel rebuilt the event from recorded data and ran simulations to test hypotheses, among them that more inertia would not have prevented it. <!-- verify: Expert Panel simulations and their conclusion on inertia (final report, 20 March 2026) --> What such a simulation must represent is not the swing of the rotors but the voltage: the dynamic response of the voltage controls of the plants, the reactive power of the lines and of the converters, and the protection settings that tripped units one after another. A model with the wrong control or protection would have given the wrong story; a model that cannot represent them could not have given the right one. The case study above is small, but its six steps (data, power flow, initialisation, event, integration, reading) are those of the large ones, and the risk is also the same: a result is only as good as the data and the model behind it. The same models, run in a fixed step, are what test real equipment ([[real-time-simulation]]).

## Problems

The hand check that goes with step 6, for one machine against an infinite bus, is the problem of [[transient-stability]]: its critical clearing time is the number the program's bisection must reproduce on the same simplified case.

:::problem critical-clearing

## Sources

- P. M. Anderson, A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977 (the nine-bus system and its data).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (chapter 13, transient stability simulation).
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- F. Milano, *Power System Modelling and Scripting*, Springer, 2010.
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (EMT confirmation of the linearised model on the WSCC and CIGRE networks; figure reproduced from it).
- ENTSO-E Expert Panel, *Final report on the 28 April 2025 blackout in the Iberian Peninsula*, 20 March 2026. <!-- verify: title, date and chapter on simulations -->
- G2ELin, an open-access tool for EMT simulation and linearisation, https://github.com/FKELADA/G2ELin.
