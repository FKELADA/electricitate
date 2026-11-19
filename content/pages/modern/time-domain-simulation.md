---
title: "Time-domain simulation: from differential equations to numbers"
type: method
part: modern
summary: "A time-domain simulation starts from a power flow, advances the state of the grid step by step, handles faults and switching as events, and chooses the step as a compromise between accuracy, stability and cost. It is the reference method of stability studies, and the one against which linear analyses are checked."
prerequisites: [numerical-integration, power-flow]
links:
  - { to: rlc-circuit, type: derives-from, note: the first ODE to integrate }
  - { to: numerical-integration, type: derives-from }
  - { to: dae-power-system-model, type: derives-from }
  - { to: transient-stability, type: used-in }
  - { to: power-flow, type: derives-from, note: gives the initial state }
  - { to: emt-vs-rms, type: related, note: two levels of detail for the same loop }
  - { to: dommel-emt-method, type: related, note: the EMT version of the step }
  - { to: small-signal-stability, type: related, note: the linear counterpart }
  - { to: modal-analysis, type: related }
  - { to: impedance-based-stability, type: related }
  - { to: simulation-case-study, type: prerequisite-for }
  - { to: real-time-simulation, type: prerequisite-for }
  - { to: converter-driven-stability, type: used-in, note: where phasor models fall short }
  - { to: stability-classification, type: related }
equations: [dae-power-system, forward-euler, backward-euler, trapezoidal-rule]
---

## Story

**What a simulation answers.** [[small-signal-stability]] asks whether the grid returns to its operating point after a *small* disturbance. A time-domain simulation answers the broader question: what happens, second by second, after a *given* disturbance of any size, a short circuit cleared in 100 ms, a generator tripping, a line switched out. It gives waveforms (angles, frequency, voltages, currents), from which one reads whether machines stay in step ([[transient-stability]]), how deep the frequency falls ([[frequency-stability]]) and how well oscillations are damped. It is the ancestor of every dynamic study and, with the progress of computers, the most general: no linearisation, no approximation of the disturbance.

**From analogue to digital.** Until the 1960s, networks were studied on analogue models, the *network analysers* and *transient network analysers*, miniature copies of the grid built with real inductors, capacitors and resistors <!-- verify: transient network analysers (TNA) used for switching-surge studies until digital programs replaced them in the 1970s–1980s -->. Digital programs took over as computers allowed it. Two lines were born. One computes instantaneous voltages and currents with a small step, for lightning and switching (the line of Dommel's EMTP, see [[dommel-emt-method]]). The other computes slower electromechanical dynamics, with phasors, for stability: it is the line of Stott's survey of power-system dynamic response calculations, 1979 <!-- verify: B. Stott, "Power system dynamic response calculations", Proc. IEEE 67(2), 219–241, 1979 -->. Their difference of modelling (instantaneous or phasor) is discussed in [[emt-vs-rms]]; the loop below is the same.

:::figure thesis-stability-methods

## Formalisation

**The equations.** The model to integrate is the differential-algebraic system {{eq:dae-power-system}} of [[dae-power-system-model]]. The figure, from the thesis by F. Kelada, places simulation among the other methods: it solves the non-linear model *directly*, whereas the linear methods start by linearising it around an operating point.

**Step 0: where to begin.** A study usually starts from a steady state, so the simulation must begin with every derivative at zero: $\mathbf{f}(\mathbf{x}_0, \mathbf{y}_0) = \mathbf{0}$. The operating point $\mathbf{y}_0$ comes from a [[power-flow]], which supplies bus voltages and the power of each machine. The machine states $\mathbf{x}_0$ are then deduced: the rotor angle from the internal voltage behind the machine's reactance, the exciter states from the voltage reference that balances the field voltage, the governor from the mechanical power. Done carelessly, the system starts out of equilibrium and drifts during the first seconds, which can be mistaken for a result. A good test is to simulate 5 s with no disturbance and check that nothing moves.

:::figure fig-time-step-loop

**Events.** The disturbance is not a smooth function of time: a fault *starts* at $t_\mathrm{f}$, a breaker opens at $t_\mathrm{c}$, a controller reaches a limit. These are **discontinuities**. A step that straddles one is wrong, whatever the method, because the methods of [[numerical-integration]] assume a smooth right-hand side. The solver therefore treats events as scheduled (a fault at a fixed time) or detected (a limit crossed within a step), and in both cases shortens the step to end exactly on the event. After the event the **states** are continuous (a rotor's angle, an inductor's current cannot jump), but the **algebraic variables** jump: bus voltages fall as the short circuit appears. They are recomputed by solving $\mathbf{g}(\mathbf{x}, \mathbf{y}) = \mathbf{0}$ again with the new network, and integration resumes.

**Step size.** A fixed step is simple and standard for EMT programs, whose network matrix then needs factorising only once. For stability studies a **variable step** pays off: after a fault the dynamics are fast, then they relax, and the step can grow tenfold. The controller compares two estimates of the same step (a full step against two half steps, or two methods of different order) and accepts it if their difference is below a tolerance, otherwise halves it. The step is limited from above by accuracy and, for explicit methods, by stability ({{eq:forward-euler}} is stable only below twice the shortest time constant), and from below by cost.

**Explicit or implicit.** An explicit method is cheap per step and needs a small one when the system is stiff. An implicit method ({{eq:backward-euler}}, {{eq:trapezoidal-rule}}) solves a system of equations at each step, usually by Newton's method, whose Jacobian has the same sparsity as the network. On a stiff power system it can take steps many times longer than an explicit method's stability limit allows, which more than makes up for the cost. For this reason implicit trapezoidal integration is the usual choice in large-scale programs <!-- verify: trapezoidal rule commonly used in transient-stability programs, e.g. PSS/E and PowerFactory offer it; Stott 1979 -->.

**Simultaneous or partitioned.** The unknowns $\mathbf{x}$ and $\mathbf{y}$ can be solved together or in turn.

- *Simultaneous* (or *implicit*): discretise the differential equations with an implicit rule, put them with the algebraic ones into one non-linear system in $(\mathbf{x}_{n+1}, \mathbf{y}_{n+1})$, solve by Newton. Robust, and accurate to the order of the method, but each iteration involves one large Jacobian.
- *Partitioned* (or *alternating*): integrate the machines with the network voltages held at their last values, then solve the network equations with the new machine states, and repeat. Each part is small and simple, but the interface introduces a one-step lag; it can cost accuracy and even stability, notably with fast controls and converters, unless one iterates to convergence at each step.

**Checking the answer.** A simulation can be verified three ways: against a *known solution* (an RL circuit, a machine against an infinite bus); by *halving the step* and seeing that the result no longer changes; and against the *eigenvalues* of the linearised model ([[modal-analysis]]), whose frequencies and damping must match those seen in the small-signal part of the waveform. The thesis uses this last test to validate its linearised model of converters against EMT simulations, as in the figure below, where the two agree for a large DC-link capacitance and diverge as it shrinks, because the linear model is valid only near the operating point.

:::figure thesis-emt-vs-linear-dc-link

## Orders of magnitude

A stability study simulates 10 to 20 s <!-- verify: typical transient stability window 10–20 s, longer for frequency or voltage studies --> at steps of 5 to 10 ms, so 1000 to 4000 steps, over a model of thousands of machines and tens of thousands of buses. An EMT study of a switching surge covers 50 to 500 ms at 10 to 50 µs, which is 10 000 steps or more. The cost per step grows with the number of nodes; the cost of a study with the number of steps. A fault is typically cleared in 4 to 6 cycles <!-- verify: typical fault clearing time 80–120 ms at 50 Hz (4–6 cycles), shorter on EHV --> and a frequency study of a loss of generation looks at 30 s to several minutes.

## Toward the grid

**Models must fit the question.** A phasor simulation cannot see what takes place faster than about one cycle, and low-inertia grids are creating that kind of phenomenon: control interactions of converters, whose time constants are a few milliseconds, can be unstable while an RMS model shows a healthy grid. The thesis gives an example, a current loop that is too slow in a grid-forming converter ([[grid-forming]], [[converter-driven-stability]]), found in EMT and invisible in RMS. The discipline is to use phasors for the wide, slow questions and EMT for the narrow, fast ones, and to know where one stops being valid ([[emt-vs-rms]]).

**Simulating a real event.** [[simulation-case-study]] walks through a fault on a real network, step by step. Reconstructing a real disturbance, such as [[iberian-blackout-2025]], asks the model to capture what the operators saw, which is the hardest test of all.

**Faster than real time, or at real time.** Hardware in the loop plugs a physical controller into a simulation that must keep step with the clock ([[real-time-simulation]]), and a [[digital-twins|digital twin]] runs one alongside the real grid.

## Sources

- B. Stott, "Power system dynamic response calculations", *Proceedings of the IEEE* 67(2), 1979.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- F. Milano, *Power System Modelling and Scripting*, Springer, 2010.
- H. W. Dommel, N. Sato, "Fast transient stability solutions", *IEEE Transactions on Power Apparatus and Systems* 91(4), 1972. <!-- verify: title and issue -->
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (figures reproduced from it).
- N. Watson, J. Arrillaga, *Power Systems Electromagnetic Transients Simulation*, IET, 2003.
