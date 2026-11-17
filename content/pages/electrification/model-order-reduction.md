---
title: Model order reduction
type: method
part: electrification
summary: "Grid dynamics span twelve orders of magnitude in time. A model keeps the states of its own time scale, treats the faster ones as algebraic and the slower ones as constants, and must be checked against the full model before it is trusted."
prerequisites: [network-graph, rl-circuit]
links:
  - { to: network-graph, type: derives-from, note: the network equations are the algebraic part that is eliminated or kept }
  - { to: machine-model-orders, type: generalises, note: the same method applied to one synchronous machine }
  - { to: line-models, type: related, note: a line's L and C are fast states, kept or not }
  - { to: modal-analysis, type: related, note: modal truncation reduces a linear model by its eigenvalues }
  - { to: digital-twins, type: used-in, note: a twin needs models fast enough to run alongside the grid }
  - { to: rl-circuit, type: derives-from, note: the RL branch is the simplest example of a fast state }
  - { to: small-signal-stability, type: used-in }
  - { to: transient-stability, type: used-in }
equations: [kron-reduction]
---

## Story

**Too much grid.** A continental grid has tens of thousands of buses and thousands of generators. Each machine has a dozen states or more, each line a few. Writing everything down gives a system of equations that is both huge and *stiff*: some states change in microseconds and others in minutes, and a numerical method must take a step small enough for the fastest one while the study lasts as long as the slowest. Every power-system engineer has to simplify, and the question is how without producing nonsense.

**An old art with a theory.** Network reduction is as old as network analysis: Gabriel Kron's *Tensor Analysis of Networks* (1939) used it to cut away parts of a circuit. <!-- verify: Kron's 1939 book as the origin of the elimination of nodes by the Schur complement in network analysis; common attribution --> For dynamics, the theory of *singular perturbation*, collected in the book of Kokotović, Khalil and O'Reilly (1986), says when a fast state can be replaced by its equilibrium. <!-- verify: Kokotovic, Khalil, O'Reilly, Singular Perturbation Methods in Control, 1986 (SIAM reprint 1999) --> Power-system practice, from the 1960s, built its hierarchy of models by the same logic, see [[machine-model-orders]].

## Formalisation

**Time scales.** The phenomena of a power system sit on a time axis that goes from microseconds to hours:

:::figure fig-time-scales

A lightning surge lasts microseconds, a switching surge milliseconds; the electromagnetic transients of lines and cables, tens of milliseconds. The fast dynamics of stators and of converters are about the cycle (20 ms at 50 Hz). Electromechanical swings, governed by the [[swing-equation]], take seconds; the governors and the AVR, seconds to tens of seconds; tap changers and the thermostatic loads, minutes; the scheduling of generating units, hours. <!-- verify: the orders of magnitude of each band in the time-scale figure; textbook ranges (Kundur ch. 1, fig. 1.1 of CIGRE) --> A study chooses a window on this axis. States much *faster* than the window have already settled; states much *slower* have not started.

**Two operations.** From this follows the central rule, as on the page [[machine-model-orders]]:

- a state *faster* than the study becomes *algebraic*: $\mathrm{d}x/\mathrm{d}t = f$ is replaced by $0 = f$, the state is the solution of an equation at each instant;
- a state *slower* than the study is *frozen*: $x$ is held at its initial value.

**An example: the RL branch.** The circuit of the [[rl-circuit]] has a time constant $\tau = L/R$ given by {{eq:rl-time-constant}}, and obeys {{eq:rl-ode}}. For a line of a few ohms and tens of millihenrys, this is a few milliseconds. In an electromechanical study lasting seconds, the current in this branch settles at once: the derivative of its envelope is put to zero: in phasor form the branch obeys the algebraic relation $\underline{U} = (R + \mathrm{j}\omega L)\,\underline{I}$ at every instant, and with the same logic applied to all branches, the network is described by its phasor equations, the way a power-flow program does. The cost of that is that the branch can no longer carry a transient DC offset, which is exactly what the EMT model keeps.

**The classic mistake.** Mixing up the two operations. Putting $\mathrm{d}x/\mathrm{d}t = 0$ on a state that is *slow* gives an instantaneous state (the field flux that follows the stator current at once), where the truncation of a slow state must give a frozen state. A reduced model that has the wrong one will run, and give a smooth curve of the wrong shape.

**EMT and RMS simulation.** These two ways of simulating follow from the above.

- *Electromagnetic-transient (EMT) simulation* keeps the electrical states of the network (the L of lines and the C of cables, as in the programs derived from Dommel's EMTP, 1969) and of the units (stator flux, converter filters). Its time step must resolve them: tens of microseconds. It is the tool for switching surges, converter interactions and the fast, sub-cycle phenomena. <!-- verify: Dommel, IEEE Trans. PAS 88 (1969), as the origin of EMTP-type simulation; typical EMT time steps 10-100 us -->
- *Electromechanical or RMS (phasor) simulation* treats the network and the stator as algebraic and works with phasors that change slowly: the time step is milliseconds (a quarter to a half of a cycle is typical) and a network of thousands of buses runs faster than real time. It shows the swings, the controls, the slow voltage and frequency dynamics.

:::figure fig-emt-vs-rms

**Consistency.** The two sides must go together. A phasor network goes with an algebraic stator flux; a dynamic network goes with machines whose stator flux is a state. A phasor network with a machine that has its own stator dynamics (or the reverse) is allowed by the programs, but its modes are an artefact of the mix, not the physics of either model. The same holds for converters: a converter model with fast inner loops belongs with an EMT network, while one with ideal current sources belongs with phasors, which is why the converter-driven phenomena of the [[low-inertia-grids]] of today often need an EMT study.

### Reducing the network

**Kron reduction.** If some buses of the network inject no current (junctions, or loads turned into constant admittances), they can be eliminated exactly, at one frequency, by solving them out of the nodal equations:

:::equation kron-reduction

with the subscripts $A$ for the kept buses and $B$ for the eliminated ones. The reduced matrix has an entry between any two kept buses that were connected through the eliminated part: it gets denser as it gets smaller. The result is the network seen by the generators alone, which is what the classical stability study of the previous pages uses. <!-- verify: that classical-model stability studies reduce the network to the generator internal nodes with the loads as constant admittances (Anderson & Fouad; Kundur ch. 13) -->

**External equivalents.** Often a utility knows its own network in detail and a neighbour's only roughly. It then replaces the neighbour (the *external* area) by an equivalent seen from the border buses. For a power flow, *Ward-type* equivalents do this with Kron reduction on the external buses, and add equivalent injections to keep the flows at the border right. <!-- verify: Ward equivalent (J. B. Ward, 1949) as the static external equivalent; name and date -->

**Dynamic equivalents.** The same idea for the dynamics: a group of generators that swing together after a disturbance (a *coherent* group) is replaced by one machine with their summed inertia and a matching model. Podmore (1978) gave a systematic method to find coherent groups and build the equivalent. <!-- verify: R. Podmore, "Identification of coherent generators for dynamic equivalents", IEEE Trans. PAS 97 (1978) --> The equivalent is valid for the disturbances that were used to construct it, and its accuracy beyond them is not guaranteed.

### The control-theory view

When the model is linear, $\Delta\dot{\mathbf{x}} = \mathbf{A}\,\Delta\mathbf{x}$, reduction is a matter of linear algebra.

- *Modal truncation* keeps the eigenvalues (modes) that matter for the study, those that are slow, poorly damped or excited by the disturbance, and drops the others, typically the fast ones. Participation factors ([[modal-analysis]]) show which states belong to which mode, so what is dropped is known.
- *Balanced truncation* keeps the states that are the most *controllable and observable* from the chosen inputs and outputs, and comes with a bound on the error. It treats the model as a black box between inputs and outputs, where modal truncation looks at the physics.

Both preserve the structure less than the physical reductions above do: the reduced states no longer have a meaning as a flux or a speed. For that reason, physical reduction is the one used for models that must be exchanged and read, and the mathematical one for fast computation and control design.

## Toward the grid

**Check before you trust.** No theory gives the error of a reduction for your network. The check is empirical, and cheap: run the reduced and the full model on the same disturbance and compare, the critical clearing time, the damping of the main mode, the voltage at the weak bus. This check was built into the author's tool G2ELin, which offers the same network at several model orders so that they can be compared on the same case. <!-- verify: that G2ELin includes a reduced-versus-full comparison on the user's own network; documentation at https://fkelada-g2elin-docs.static.hf.space --> If the two disagree on what matters to you, the reduction has removed something that mattered.

Reduced models are also what makes a [[digital-twins|digital twin]] of the grid feasible: it must run alongside the real system, and a full EMT model of a continental network cannot. The cost is the same as before: the twin is as good as the reduction that was validated for the question asked. For the model of the lines that sets the network's fast states see [[line-models]]; for how a graph of buses is treated, [[network-graph]].

## Sources

- G. Kron, *Tensor Analysis of Networks*, Wiley, 1939.
- P. Kokotović, H. K. Khalil, J. O'Reilly, *Singular Perturbation Methods in Control: Analysis and Design*, Academic Press, 1986.
- H. W. Dommel, "Digital computer solution of electromagnetic transients in single- and multiphase networks", *IEEE Transactions on Power Apparatus and Systems* 88 (1969).
- R. Podmore, "Identification of coherent generators for dynamic equivalents", *IEEE Transactions on Power Apparatus and Systems* 97 (1978). <!-- verify: title and volume -->
- I. J. Pérez-Arriaga, G. C. Verghese, F. C. Schweppe, "Selective modal analysis with applications to electric power systems", *IEEE Transactions on Power Apparatus and Systems* 101 (1982).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- F. Kelada, G2ELin documentation, https://fkelada-g2elin-docs.static.hf.space.
