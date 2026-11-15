---
title: Power flow
type: method
part: electrification
year: 1956
summary: Given the loads and the generation, find the voltage at every bus. A nonlinear problem solved every few minutes by system operators, and the basis of almost every other grid calculation.
prerequisites: [network-graph, phasors]
links:
  - { to: network-graph, type: derives-from, note: the nodal equations are its starting point }
  - { to: phasors, type: derives-from, note: unknowns are voltage phasors }
  - { to: transmission-network, type: used-in }
  - { to: synchronous-machine, type: related, note: generators set P and the voltage magnitude }
  - { to: transient-stability, type: prerequisite-for, note: the pre-fault state comes from a power flow }
  - { to: voltage-control, type: prerequisite-for }
  - { to: ai-for-power-systems, type: prerequisite-for, note: learned surrogates of the power flow }
equations: [nodal-equations, power-transfer, voltage-drop-approx]
problems: [power-transfer-limit]
---

## Story

Before computers, an operator or a planner who wanted to know how a new line would load the grid used a network analyser, a room-sized physical model of the grid. When digital computers appeared, the first thing engineers asked of them was the same question: given the load at every substation and the output of every power station, what are the voltages, and therefore the flows?

The first successful digital solutions are usually credited to J. B. Ward and H. W. Hale, whose paper "Digital computer solution of power-flow problems" appeared in 1956. <!-- verify: Ward and Hale, AIEE Transactions (Power Apparatus and Systems), vol. 75, 1956; that this is the standard first-digital-load-flow reference -->  Their iterative method was slow to converge on large networks. Through the 1960s, faster formulations followed, and in 1967 W. F. Tinney and C. E. Hart published a Newton–Raphson load flow that used the sparsity of the network matrix (see [[network-graph]]) to converge in a few iterations. <!-- checked (fact-check):  Tinney and Hart, "Power flow solution by Newton's method", IEEE Trans. PAS-86, 1967 -->  Variants of that method are still what commercial software runs today.

## Formalisation

**The problem.** The unknowns are the voltage magnitude and the phase angle at every bus. Each bus is of one of three kinds, depending on what is specified there:

- **PQ bus** (load bus): the active power $P$ and the reactive power $Q$ are given. The magnitude and the angle of the voltage are unknown. Most buses are of this type.
- **PV bus** (generator bus): the active power $P$ and the voltage magnitude $|U|$ are given, because the generator's automatic voltage regulator holds the voltage. The reactive power and the angle are unknown.
- **Slack bus**: one bus is chosen to give the angle reference (zero) and the voltage magnitude. It also absorbs the difference between total generation and total load plus losses, which cannot be known before the solution is found. In practice a large generator or the connection to a neighbouring grid plays this role.

**Why it is nonlinear.** The nodal equations of the network are linear:

:::equation nodal-equations

If every bus injected a known current, we would solve $\mathbf{I} = \mathbf{Y}\,\mathbf{U}$ with one matrix inversion. But a load is characterised by the power it consumes, not by its current, and the injected current at bus $k$ is $\underline{I}_k = (P_k - \mathrm{j}Q_k)/\underline{U}_k^{*}$, where the star marks the complex conjugate. The power at each bus is then the product of the voltage and the conjugate of a current that is itself a combination of all the other voltages. The equations are quadratic in the unknowns, they have no closed solution in general, and they must be solved by iteration.

**Iterative methods.** The Gauss–Seidel method updates one bus voltage at a time from its neighbours, using the latest values. It is simple and needs little memory, but the number of iterations grows with the size of the grid. Newton–Raphson linearises all the equations around the current estimate and solves the resulting sparse system for a correction, using a matrix of derivatives (the Jacobian). Each iteration costs more, but convergence is quadratic and typically takes under ten iterations even for very large grids. The fast-decoupled variant exploits the physical picture below to reuse a constant matrix.

**Active power follows angles, reactive power follows magnitudes.** Consider the simplest network: two buses with voltages $U_1$ and $U_2$, separated by a reactance $X$ (a line with negligible resistance), with phase difference $\delta$ between them. The power transferred is:

:::equation power-transfer

The voltages here are per phase, hence the factor 3 for the three phases. The result carries a physical picture that explains much of power-system behaviour. The active power depends on the sine of the angle difference: to push more active power through a line, the angle at the sending end must be advanced with respect to the receiving end, which the generators do by turning the rotor slightly ahead (see [[synchronous-machine]]). The reactive power, by contrast, flows from the bus of higher voltage magnitude towards the one of lower magnitude. So, to a good approximation, $P$ is controlled by angles and $Q$ by magnitudes. This decoupling holds well in high-voltage grids, where the reactance is much larger than the resistance.

The same picture gives the voltage drop along a line of resistance {{sym:resistance}} and reactance {{sym:reactance}}, as the difference between the magnitudes at the two ends:

:::equation voltage-drop-approx

:::figure power-angle-curve

The sine in {{eq:power-transfer}} has a maximum at $\delta = 90^\circ$. No more than that can pass through the line, and beyond it an increase of the angle reduces the power. This is the steady-state stability limit; in practice lines are operated well below it, and the dynamic behaviour near the limit is the subject of [[transient-stability]].

**DC power flow.** If we also assume that the voltage magnitudes are all close to 1 per unit and the angle differences small, then $\sin\delta \approx \delta$ and the active-power equations become linear in the angles: $P$ flows in proportion to the angle difference divided by the reactance, a relation that looks just like Ohm's law with angle as "voltage" and active power as "current". The name "DC" is a misnomer, since it has nothing to do with direct current; it only describes this analogy. The approximation ignores reactive power and losses, but it is fast, it never fails to converge and it is the basis of most market and planning tools.

## Toward the grid

Operators run power flows constantly, on a model of the grid that is updated from measurements. The most common use is security analysis: after finding the present state, the program takes out each line, transformer or generator in turn (the N−1 criterion) and checks whether any line is overloaded or any voltage out of limits. If so, the operator must act in advance, by redispatching generation for example. See [[transmission-network]].

Adding an objective to the power flow, such as minimum cost of generation, and constraints on every flow and voltage, gives the optimal power flow. A version of it, with a simplified network model, determines electricity prices in many markets, and in Europe the market coupling of national zones relies on network constraints of this kind.

The power flow is also the point from which other studies start: the initial operating state of a [[transient-stability|stability study]] comes from one, and the reactive-power side is the subject of [[voltage-control]]. Researchers now train machine-learning surrogates that give approximate solutions much faster than the iterative methods (see [[ai-for-power-systems]]), with the difficulty that the full problem must still be respected near its limits.

## Problems

:::problem power-transfer-limit

## Sources

- J. B. Ward and H. W. Hale, "Digital computer solution of power-flow problems", *AIEE Transactions (Power Apparatus and Systems)*, 75, 1956.
- W. F. Tinney and C. E. Hart, "Power flow solution by Newton's method", *IEEE Transactions on Power Apparatus and Systems*, PAS-86, 1967.
- B. Stott and O. Alsaç, "Fast decoupled load flow", *IEEE Transactions on Power Apparatus and Systems*, PAS-93, 1974. <!-- verify: year and volume -->
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
