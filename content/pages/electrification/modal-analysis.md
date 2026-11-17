---
title: Modal analysis and participation factors
type: method
part: electrification
year: 1982
summary: Linearise the grid, take the eigenvalues of its state matrix, and every oscillation of the system appears as a mode with a frequency, a damping and a list of the machines and controls that make it.
prerequisites: [small-signal-stability, lyapunov-stability]
links:
  - { to: small-signal-stability, type: generalises, note: from one machine on an infinite bus to the whole system }
  - { to: lyapunov-stability, type: derives-from, note: the first (indirect) method }
  - { to: excitation-and-governors, type: used-in, note: placing and tuning the PSS }
  - { to: model-order-reduction, type: related, note: modes tell which states can be removed }
  - { to: pmu-wams, type: related, note: measured modes }
  - { to: interconnection, type: related, note: inter-area modes }
  - { to: swing-equation, type: derives-from }
  - { to: stability-classification, type: used-in, note: the tool of the small-disturbance classes }
  - { to: rlc-circuit, type: generalises, note: the same second-order picture }
equations: [state-space-linearisation, mode-eigenvalue, participation-factor]
problems: [pss-damping]
---

## Story

**From one machine to a continent.** The single machine on an infinite bus of [[small-signal-stability]] has one oscillation, and a formula gives its frequency. A real grid has hundreds of machines, each with its exciter, governor and stabiliser, linked by a network; its linearised model has hundreds or thousands of states and as many modes. Nobody can read the answer off the equations. What operators and planners need is a way to find the few modes that matter, say how well damped they are, and tell what to change to improve them.

**Selective modal analysis.** Computers made the eigenvalue approach possible for large systems in the 1970s and 1980s. In 1982 Ignacio Pérez-Arriaga, George Verghese and Fred Schweppe published "Selective modal analysis with applications to electric power systems", which introduced the participation factor, a number that says how much a given state takes part in a given mode. <!-- verify: Pérez-Arriaga, Verghese, Schweppe, IEEE Trans. PAS 101(9), 1982, pp. 3117-3125; and that the participation factor is first defined there --> It turned a pile of eigenvalues into something an engineer can act on: put the stabiliser where the speed participates most.

## Formalisation

**Step 1: linearise.** Write the system as $\dot{\mathbf{x}} = \mathbf{f}(\mathbf{x})$ with an equilibrium $\mathbf{x}_0$ (the operating point, from a power flow). For small deviations,

:::equation state-space-linearisation

where $\mathbf{A}$ is the Jacobian of $\mathbf{f}$ at $\mathbf{x}_0$. This is Lyapunov's first method ([[lyapunov-stability]]): the equilibrium is stable if all eigenvalues of $\mathbf{A}$ have a negative real part, unstable if one has a positive real part, and the test is silent if the largest real part is zero. The states are angles, speeds, fluxes, controller variables; the algebraic network equations have been eliminated.

**Step 2: eigenvalues and damping.** Each eigenvalue is a mode. Real eigenvalues are monotonic decays or drifts; complex ones come in conjugate pairs and are oscillations:

:::equation mode-eigenvalue

The imaginary part is the angular frequency of the oscillation, the real part the decay rate: it is $-\zeta\omega_0$. The damping ratio {{sym:dampingRatio}} is read straight from the complex plane. A mode whose eigenvalue sits on a ray of constant damping stays at the same ratio whatever its frequency; operators draw such rays at 5 % and 10 % as planning thresholds. <!-- verify: 5 % minimum and 10 % target as common planning criteria; they vary by operator and region -->

:::figure fig-eigenvalue-plane

The figure shows the usual picture: a few modes lie to the left of the 5 % line, well damped; a local mode near 1 to 2 Hz; an inter-area mode near 0.3 Hz close to the line; a control mode on the real axis side; and an unstable mode in the right half-plane, where the time response grows as $\mathrm{e}^{\sigma t}$ with $\sigma > 0$.

**Step 3: eigenvectors and mode shapes.** For each eigenvalue $\underline{\lambda}_i$ there is a right eigenvector $\mathbf{v}_i$, with $\mathbf{A}\mathbf{v}_i = \underline{\lambda}_i\mathbf{v}_i$, and a left eigenvector $\mathbf{w}_i$, with $\mathbf{w}_i^{\mathsf T}\mathbf{A} = \underline{\lambda}_i\mathbf{w}_i^{\mathsf T}$. The free response is a sum of modes, each along its right eigenvector. The right eigenvector is the **mode shape**: it says *how* the states move in that mode. For the speed states of the machines, the shape tells which machines swing against which, and with what relative amplitude and phase. In an inter-area mode, machines in one region have shapes of opposite sign to the machines in another. The left eigenvector says how much each state *excites* the mode (observability or controllability, in a control language).

:::figure fig-mode-shapes

**Step 4: participation factors.** Because the mode shape depends on the units of the states, a large entry may only mean a state is measured in small units. Participation factors fix this by combining both vectors:

:::equation participation-factor

the product of the $k$-th entries of $\mathbf{v}_i$ and $\mathbf{w}_i$, a dimensionless number. For each mode the factors over all states sum to 1. A state with a participation near 1 *is* the mode; one near 0 does not matter. This answers practical questions: to damp a mode, add a stabiliser on the machine whose speed participates most; to simplify the model, remove states that participate in no mode of interest ([[model-order-reduction]]).

**What kind of state participates.** In a real study, it is useful to sort the modes by the kind of state with the largest participation. The categories used in the G2ELin tool, an open linearisation and EMT tool built at G2ELab, are: *synchronisation* (rotor swing, the droop angle of a grid-forming converter, a phase-locked loop), *control* (AVR, PSS, governor, converter loops), *unit electrical* (fluxes, damper windings, filters, DC link) and *network* (bus voltages, branch currents). <!-- verify: classification as described in the G2ELin documentation, https://fkelada-g2elin-docs.static.hf.space --> A mode dominated by rotor states and speeds is the classic electromechanical one; a mode of the voltage regulator is a control mode; a lightly damped one at a high frequency that involves branch currents is a network mode, and shows that a model with a dynamic network was needed. Sorting by kind also checks consistency: a phasor network combined with dynamic stator flux gives spurious network modes.

**The modes of a power system.** The practical families, with frequencies in the usual ranges: <!-- verify: frequency ranges from Kundur ch. 12 (local about 1-2 Hz, inter-area about 0.1-0.8 Hz, torsional about 10-50 Hz) -->

- **Local modes**, 1 to 2 Hz: one plant against the rest of the system. The formula {{eq:electromechanical-mode}} gives the order of magnitude from inertia and synchronizing coefficient, and {{eq:electromechanical-damping}} the damping from {{sym:dampingCoefficient}}.
- **Inter-area modes**, about 0.1 to 0.8 Hz: groups of machines against other groups through weak ties. Hard to damp and to model well, since many machines take part with similar participation.
- **Control modes**: exciters, governors, converter controls, with poorly tuned loops. They show up as real or complex eigenvalues far from the rotor swing.
- **Torsional modes**: the shaft of a turbine-generator, a chain of masses, at frequencies of tens of hertz, linked to [[resonance-stability]].

**A real event.** In the 10 August 1996 breakup of the western North American grid (WSCC), recordings show a growing oscillation at about 0.25 Hz in the minutes before the system separated: an inter-area mode that lost its damping after a series of outages. <!-- verify: WSCC 10 August 1996, about 0.25 Hz, Kosterev, Taylor and Mittelstadt, IEEE Trans. Power Systems 14(3), 1999 --> Modal analysis of the pre-event configuration is exactly what would show the margin eroding.

**Sensitivity and root locus, in words.** An eigenvalue depends on every parameter. Its sensitivity to a parameter says in which direction it moves when the parameter changes; plotting the eigenvalue as the parameter varies (a gain, a time constant, a line reactance) gives the *root locus*. Tuning a stabiliser is this exercise: increase its gain until the poorly damped mode crosses the 10 % line, stop before a control mode on the same path crosses into the right half-plane. The participation factor is itself a sensitivity: the derivative of the eigenvalue with respect to a diagonal entry of $\mathbf{A}$, as the definition says.

**The limits.** The method is blind to anything outside its small-disturbance premise. A fault, the loss of a large unit, the saturation of a limiter or a protection trip is a large change, and the system may then not be in the neighbourhood of the equilibrium that the linear model describes: for that, time simulation ([[transient-stability]]) or a direct energy method. Eigenvalues also say nothing about how large a disturbance the system can still absorb. And the answer holds *at one operating point*: each loading, topology and dispatch has its own state matrix, so a study scans many.

## Toward the grid

Measured modes are now tracked in operation, from synchrophasors that give oscillation frequency and damping in real time: see [[pmu-wams]]. Some operators issue warnings or re-dispatch when a mode's damping falls below a threshold. A concern for the future is that converters add new states, in controls and in phase-locked loops, that bring modes at frequencies with no rotor involved. These need a participation analysis too, and a model that includes them: see [[stability-classification]], [[converter-driven-stability]] and [[low-inertia-grids]]. For a machine and its regulator, the reference tool is the [[excitation-and-governors]] page, where the stabiliser is tuned in this way.

## Problems

:::problem pss-damping

## Sources

- I. J. Pérez-Arriaga, G. C. Verghese, F. C. Schweppe, "Selective modal analysis with applications to electric power systems, part I: heuristic introduction", *IEEE Transactions on Power Apparatus and Systems*, 101(9), 1982. <!-- verify: part I and issue number -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 12.
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- D. Kosterev, C. Taylor, W. Mittelstadt, "Model validation for the August 10, 1996 WSCC system outage", *IEEE Transactions on Power Systems*, 14(3), 1999.
- F. P. deMello, C. Concordia, "Concepts of synchronous machine stability as affected by excitation control", *IEEE Transactions on Power Apparatus and Systems*, 88(4), 1969. <!-- verify: issue number -->
- G2ELin documentation, https://fkelada-g2elin-docs.static.hf.space.
