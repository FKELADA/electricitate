---
title: "Where to put inertia: optimal allocation of virtual inertia"
type: method
part: modern
summary: "Grid-forming converters can be given a virtual inertia and damping. The total matters, but so does where it sits: in a meshed, symmetric network an even split is best, in a radial one the best split is uneven and hard to guess, so it is computed by optimisation on a linearised model."
prerequisites: [swing-equation, grid-forming, low-inertia-grids]
links:
  - { to: grid-forming, type: derives-from, note: its inertia and damping are parameters of the control }
  - { to: low-inertia-grids, type: derives-from, note: the problem it answers }
  - { to: small-signal-stability, type: derives-from, note: the linearised model that evaluates each candidate }
  - { to: swing-equation, type: derives-from }
  - { to: frequency-stability, type: related, note: nadir and RoCoF and settling }
  - { to: frequency-control, type: related, note: what acts after the inertial seconds }
  - { to: modal-analysis, type: related, note: the interactions of grid-forming units }
  - { to: synchronous-condensers, type: related, note: inertia that is physical }
  - { to: battery-storage, type: used-in, note: the energy behind a virtual inertia }
  - { to: impedance-based-stability, type: related }
  - { to: converter-driven-stability, type: related }
  - { to: time-domain-simulation, type: related, note: the check of the optimum }
  - { to: grid-following-forming, type: related }
equations: [swing-equation-damped, damped-swing-step, virtual-inertia-droop, rocof, metric-normalisation, allocation-objective]
problems: [damped-frequency-response, allocation-objective-score]
---

## Story

**A synchronous machine brings its inertia where it stands.** A rotor of a few seconds' inertia sits in a power plant, which sits where a plant was built, near a river, a coast or a mine. Nobody chose its location for the grid's frequency. A [[grid-forming]] converter is different: its inertia and damping are numbers in its control, set by the operator's request, and can be placed at any bus that has a converter and an energy source behind it. The question has become a design question: given a budget of virtual inertia and damping, **to which units should it go?**

**What is known.** After the loss of a plant, the frequency does not move at one speed everywhere: the machines nearest the loss swing first, and the disturbance spreads as a wave through the network. So the *distribution* of inertia, and not only its total, shapes the first seconds. This is a common argument in the literature <!-- verify: Milano et al. 2018, "Foundations and challenges of low-inertia systems", PSCC, as cited in the thesis -->, and several works have set up optimisations of the placement of virtual inertia and damping, with objectives such as the $\mathcal{H}_2$ norm of the response, or time-domain constraints on the RoCoF and the overshoot. Nearly all of them reduce the network to a single equivalent machine plus converters, which hides *where* things are: the electrical distance between units disappears from the model. The thesis of F. Kelada, chapter 5, takes the opposite course and keeps the full network.

**The case of the thesis.** It uses the linearised model of the whole network developed earlier in the thesis, with detailed models of the synchronous machines and of the grid-forming and grid-following converters, as the engine that evaluates each candidate allocation, and a general-purpose optimiser to search. The test network is a modified CIGRE medium-voltage benchmark with two synchronous generators, two grid-forming and two grid-following converters; the grid-following units are the source of the disturbance.

:::figure thesis-inertia-cigre-topology

## Formalisation

**Inertia and damping of a node.** Every bus with an active source, machine or converter, obeys a swing-like law for its phase angle: a coefficient times its second derivative plus another times its first derivative equals the power injected minus the power measured. In per unit and for the speed deviation it is

:::equation swing-equation-damped

with the inertia constant {{sym:inertiaConstant}} and a damping {{sym:loadDamping}}. For a machine, {{sym:inertiaConstant}} is the physical constant of [[swing-equation]]. For a grid-forming converter the same two coefficients are read off its control law: for the droop, for example, the filter cut-off gives the inertia and the droop gives the damping, {{eq:virtual-inertia-droop}}, and the virtual synchronous machine, dVOC and matching control each have their own expression (see [[grid-forming]]). The thesis writes the coefficient of the second derivative as $H_v = 2H$ and the damping as $D_v$, and calls them the *virtual inertia* and *virtual damping*. They are what the optimisation varies: a **budget** of each is fixed, 30 MW s/MVA of $H_v$ and 1000 per unit of $D_v$ in the case study, and the question is the split between the converters.

**What each does to a frequency step.** With a constant imbalance and nothing else acting, the frequency deviation obeys:

:::equation damped-swing-step

:::figure fig-damped-swing-step

The initial slope is the RoCoF, {{eq:rocof}}, set by inertia alone. The final value is set by damping alone. The time between them is $2H/D$. This is the language in which the metrics are written. The *nadir* is the lowest frequency reached (which also depends on the governors, absent from this first-order picture), the *maximum RoCoF* the steepest slope, and one adds the *peak power* that each unit has to inject, since a unit cannot give more than its converter and its energy source allow.

**The metrics and the objective.** The thesis takes four: the nadir and the maximum RoCoF of the synchronous machines, the peak power injected by the machines and the peak power injected by the grid-forming units. Each is *normalised* between zero and an upper bound that the engineer chooses:

:::equation metric-normalisation

In the case study the bounds are 0.03 Hz, 0.15 Hz/s, 0.1 per unit and 0.35 per unit, scaled to the disturbance, the loss of 0.5 per unit (1.25 MW) of one grid-following unit. The objective is the weighted sum, to be minimised:

:::equation allocation-objective

A value above 1 for any normalised metric breaks its bound, and that allocation is **infeasible**. In its examples the thesis gives all the penalty weights the value 1. The problem is therefore: choose the virtual inertia and damping of every grid-forming unit so as to minimise the objective, with each budget fixed, every normalised metric at most 1, and each unit's parameters between a minimum and a maximum. Because the metrics come from simulating the response, they are non-linear functions of the allocation, and the optimiser needs many evaluations.

:::figure thesis-inertia-optimisation-flowchart

The loop is the one in the figure: start from a guess, run the linearised model for the disturbance, check the bounds and compute the objective, let the optimiser (the *sqp* algorithm of MATLAB's `fmincon`, preferred to the default interior-point method because it converged slightly faster) move the allocation, and repeat. The thesis reports about two hours per case on an ordinary laptop. It remarks that this is possible only because the evaluation uses the *linearised* model: using the time-domain simulation inside the loop would not be practical.

## What the thesis found

**By hand first.** Nine allocations were tried by hand on each topology, with the two inertias summing to the budget: the first five changed the inertia between the two units (5 and 25, up to 25 and 5 MW s/MVA) with the damping at 500 each, the last four changed the damping, in steps from 100 and 900 up to 900 and 100, at 15 each. In the meshed network the even split came out best, and the extremes worst; some allocations broke a bound (one the RoCoF bound, two the bound on the converters' peak power).

:::figure thesis-inertia-allocation-objective

Three observations hold across the cases. The virtual damping matters more than the virtual inertia for the *nadir* of the machines. The RoCoF depends on both, more strongly on the damping in radial networks. And the peak power of the grid-forming units, which can jump if the damping is concentrated in one unit, dominates the objective and is what makes most allocations infeasible.

**Then by optimisation.** On the three topologies the thesis reports:

- *Meshed, symmetric.* Both grid-forming units are at the same electrical distance from the disturbance and from the machines. The optimum is close to the even split: the same inertia and damping everywhere.
- *Radial, from the same nodes.* The unit nearer to the disturbance profits from *more damping*, and the unit nearer to the machines from *more inertia*; the optimiser, started from the even split, left it for an allocation close to the best of the manual trials. The nadirs and RoCoFs of the machines improved.
- *Random radial, with the grid-forming units in the middle, between machines and disturbances on both sides.* A near-even distribution was best again. Comparing it with the previous case shows how hard it is to guess: the intuition "the closest unit should get the most" held in one and not in the other.

**The conclusions of the chapter.** The best allocation depends strongly on the topology and the position of the units; it depends less on where the disturbance comes from; it is homogeneous in meshed symmetric networks, and counter-intuitive in radial ones, where it has to be computed; too much damping at one point is harmful; and a linearised model, rather than time-domain simulation, is the practical way to evaluate the metrics inside an optimisation.

## Orders of magnitude

Large synchronous generators have an inertia constant of 2 to 9 s ([[swing-equation]]); an emulated one is limited by the energy behind the converter ([[grid-forming]], {{eq:virtual-inertia-droop}}). In an assumed island of 5 GVA with {{sym:inertiaConstant}} = 4 s and damping 2, a loss of 250 MW gives a RoCoF of $-0.31$ Hz/s and, after 5 s and before any governor, a deviation of 0.89 Hz; doubling the inertia halves the slope and brings it to 0.58 Hz. The settled value (1.25 Hz) does not change: it is the damping's.

## Toward the grid

**What operators can do with it.** Grid-forming specifications written by operators ([[grid-forming]]) ask for a *response*, not for numbers at each unit. The result here is the other half: given the response needed, where it should come from. A detailed linearised model of the real network, of the kind that G2ELin builds (documentation at https://fkelada-g2elin-docs.static.hf.space), is the engine such a procedure needs, with the caveat that a linear model is valid only near its operating point.

**Limits of the study.** The case studies are small (six sources), medium voltage, with one disturbance each and weights of 1; the objective has the shape of the example and not the only possible one. It does not include the governors' response over longer times, the energy limits of the sources, or the interactions of the units between themselves: the thesis finds that high active-power droops in neighbouring units can produce poorly damped oscillations ([[modal-analysis]]), which a complete study would check. See also [[converter-driven-stability]] and [[synchronous-condensers]], where inertia comes with a machine instead.

**The general lesson.** Inertia, once the same everywhere in a synchronous grid as a consequence of its rigid coupling, becomes a *located* resource in a converter-dominated one: a quantity with a price and a position, which a planner must allocate.

## Problems

:::problem damped-frequency-response

:::problem allocation-objective-score

## Sources

- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024, chapter 5 (optimal allocations of virtual inertia and damping). https://theses.fr/2024GRALT065 (method, case studies and findings summarised here; figures reproduced from it).
- F. Kelada, J. Buire, N. HadjSaid, "Comparative study of decentralized grid-forming converter controls for inverter-based microgrids", IEEE PES General Meeting, 2023. doi:10.1109/PESGM52003.2023.10252590 (the equivalence between the control laws, used to read off $H_v$ and $D_v$).
- F. Milano, F. Dörfler, G. Hug, D. J. Hill, G. Verbič, "Foundations and challenges of low-inertia systems", *Power Systems Computation Conference (PSCC)*, 2018. <!-- verify: title and venue -->
- B. K. Poolla, S. Bolognani, F. Dörfler, "Optimal placement of virtual inertia in power grids", *IEEE Transactions on Automatic Control*, 62(12), 2017. <!-- verify: title, volume and year; cited in the thesis as the $\mathcal{H}_2$ placement work -->
- The other works on placement and tuning reviewed in the thesis (Venkatraman et al., 2021; Markovic et al., 2020; Groß et al., 2017; Hidalgo-González et al., 2018) are listed in its bibliography. <!-- verify: full references before citing individually -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
