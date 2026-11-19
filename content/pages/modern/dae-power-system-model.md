---
title: "The power system as differential-algebraic equations"
type: method
part: modern
summary: "A phasor model of a grid has two kinds of equations: differential ones for what has memory (machines and controls) and algebraic ones for what does not (the network). Written together they form a DAE; eliminating the algebraic part around an operating point gives the state matrix whose eigenvalues are the modes."
prerequisites: [synchronous-machine-model, power-flow, network-graph]
links:
  - { to: synchronous-machine-model, type: derives-from }
  - { to: nodal-equations, type: derives-from, note: the network is the algebraic part }
  - { to: power-flow, type: derives-from, note: initialisation from a load flow }
  - { to: numerical-integration, type: used-in }
  - { to: swing-equation, type: derives-from, note: the simplest differential equation of the set }
  - { to: excitation-and-governors, type: derives-from, note: controls add states }
  - { to: network-graph, type: derives-from, note: where the admittance matrix comes from }
  - { to: time-domain-simulation, type: prerequisite-for }
  - { to: small-signal-stability, type: prerequisite-for, note: linearising the DAE gives the state matrix }
  - { to: modal-analysis, type: prerequisite-for }
  - { to: emt-vs-rms, type: related, note: the EMT model has no algebraic network }
  - { to: model-order-reduction, type: related }
  - { to: load-models, type: related, note: loads enter the algebraic equations }
equations: [dae-power-system, dae-state-matrix, nodal-equations, state-space-linearisation]
---

## Story

**Two kinds of physics.** In a power system some things have memory and others do not. A rotor stores kinetic energy, so its speed cannot jump; a field winding stores magnetic energy, so its flux cannot jump; a controller has integrators. These are **states**, and their rates of change obey differential equations ([[swing-equation]], [[synchronous-machine-model]], [[excitation-and-governors]]). The network of lines and transformers, in a phasor model, stores nothing that matters on the time scale of a swing: its electrical transients die in a few cycles and are not in the model. Its equations, Kirchhoff's laws written with the admittance matrix ([[eq:nodal-equations]]), hold at every instant, with no time derivative. These are **algebraic**.

**A history of simplifications.** The early stability studies, done on network calculators, reduced the problem to one machine against an infinite bus, or to a few machines whose loads were converted to constant impedances; the network was then eliminated by *Kron reduction*, leaving only differential equations <!-- verify: Kron reduction (Gabriel Kron, Tensor Analysis of Networks, 1939) used to eliminate the network in classical stability models -->. With digital computers, and with load models that are not constant impedances ([[load-models]]), the network could no longer be eliminated: it was kept as algebraic equations and solved with the differential ones. That is the differential-algebraic form, and it is how the programs used for planning studies have worked since the 1970s <!-- verify: DAE formulation as the basis of modern power-system dynamic programs, e.g. as in Milano's textbook (2010) and Kundur (1994) -->.

## Formalisation

**The form.** Collect the machine, exciter, governor and converter states in a vector {{sym:stateVector}}, and the bus voltages (magnitudes and angles) and other variables without memory in {{sym:algebraicVector}}:

:::equation dae-power-system

The first set gives {{sym:stateFunction}}: for each machine the swing equation (the rotor angle and speed), the flux equations of the rotor windings, the exciter and its regulator, the governor and turbine, and the controls of converters. The second set gives {{sym:algebraicFunction}}: at each bus, the current that the machines and loads inject equals the current that the network carries away ([[network-graph]]), and the stator equations of the machines tie their terminal quantities to their states. Each machine thus couples the two parts: it reads the voltage $\mathbf{y}$ from the network and returns a current that depends on its states $\mathbf{x}$.

:::figure fig-dae-loop

**Why not a plain ODE?** Solving $\mathbf{g} = \mathbf{0}$ for $\mathbf{y}$ and substituting would give $\mathrm{d}\mathbf{x}/\mathrm{d}t = \mathbf{f}(\mathbf{x}, \mathbf{y}(\mathbf{x}))$, an ordinary equation. In practice $\mathbf{g}$ is large, sparse and non-linear (constant-power loads, saturations), so it is *never* solved explicitly for $\mathbf{y}$: the sparse structure is kept and the two parts are solved together by Newton's method, or one after the other, as described in [[time-domain-simulation]]. The Jacobian of $\mathbf{g}$ with respect to $\mathbf{y}$ must be invertible, which is the same as saying that the network equations have a solution at that operating point; when it fails (a voltage collapse, see [[voltage-stability]]) the model has no valid solution, and a simulation stops there.

**Initialisation.** A study starts from equilibrium: $\mathbf{f}(\mathbf{x}_0, \mathbf{y}_0) = \mathbf{0}$ and $\mathbf{g}(\mathbf{x}_0, \mathbf{y}_0) = \mathbf{0}$. The [[power-flow]] gives the bus voltages and the active and reactive power of each machine, so it gives $\mathbf{y}_0$ and the algebraic part of the problem; each machine's states are then found by working backwards, from the terminal voltage and current to the rotor angle, the field current and the controllers' references. All the derivatives vanish at that point, and anything left over means an inconsistent initialisation.

**Linearisation.** For small deviations around $(\mathbf{x}_0, \mathbf{y}_0)$, expand both sets to first order, with $\mathbf{f}_x$, $\mathbf{f}_y$, $\mathbf{g}_x$, $\mathbf{g}_y$ the Jacobian matrices (matrices of partial derivatives). The algebraic equation gives $\Delta\mathbf{y} = -\mathbf{g}_y^{-1}\mathbf{g}_x\,\Delta\mathbf{x}$, and substituting it in the differential equation leaves the ordinary linear system of [[modal-analysis]], $\Delta\dot{\mathbf{x}} = \mathbf{A}\,\Delta\mathbf{x}$, with:

:::equation dae-state-matrix

The eigenvalues of $\mathbf{A}$ are the system's modes: the real part of each gives its decay (negative means stable), the imaginary part its frequency, and together they give the damping ratio ([[small-signal-stability]], [[lyapunov-stability]]). The term $\mathbf{f}_y\,\mathbf{g}_y^{-1}\,\mathbf{g}_x$ is the effect of the network on the machines: without it one would study each machine alone, and with it the inter-area modes appear, where machines swing against each other through the lines.

**One model, two uses.** The same equations serve two ends. Integrated step after step, they give the non-linear response to any disturbance ([[time-domain-simulation]], [[numerical-integration]]). Linearised, they give modes, participation factors and sensitivities, for the whole grid in a single computation. The thesis uses both on the same network model, so that each checks the other, as in the figure below: for a large DC-link capacitance the linear model reproduces the simulated DC voltage, and for a small one the non-linearities show.

:::figure thesis-emt-vs-linear-dc-link

**The EMT model is an ODE.** Replacing the phasor network by its instantaneous equations, with a differential equation for every inductor and capacitor, removes the algebraic part, apart from the loops of purely resistive elements: the whole model has states only (though a large number of them, and very fast ones). That is the starting point of [[dommel-emt-method]], where the differential equations of the network are turned into algebraic ones at each time step. See [[emt-vs-rms]].

## Orders of magnitude

A machine with its exciter and governor has between 6 and 15 states depending on its model <!-- verify: typical model order of a generator with excitation and governor, e.g. 6th-order machine, 3rd-order exciter, 2–3 states governor -->; a large planning model has thousands of machines and tens of thousands of buses, and so tens of thousands of states and, with two real variables per bus, as many algebraic ones. The state matrix {{sym:stateMatrix}} is then a sparse matrix of that order, but only the modes in a range of interest (0.1 to 2 Hz for electromechanical oscillations) are computed, with specialised eigenvalue methods rather than a full decomposition. <!-- verify: electromechanical modes 0.1–2 Hz, inter-area 0.1–1 Hz (see facts page) -->

## Toward the grid

**Converters are in the model too.** Their controls add states (PLL, current and voltage loops, droop) and their ports add algebraic equations. They have fast loops, so the DAE gets stiffer, and the phasor assumption behind it gets weaker ([[converter-driven-stability]], [[grid-forming]]). A thesis finding is that some interactions only appear when the network's own dynamics are kept in the model.

**Reducing the model.** A model with tens of thousands of states is too big for some analyses: [[model-order-reduction]] keeps the states that matter for the question asked.

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- F. Milano, *Power System Modelling and Scripting*, Springer, 2010.
- E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, Springer, 2nd ed., 1996.
- G. Kron, *Tensor Analysis of Networks*, Wiley, 1939.
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (the linearised and EMT models of the same network; figure reproduced from it).
