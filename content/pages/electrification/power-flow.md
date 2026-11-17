---
title: Power flow
type: method
part: electrification
year: 1956
summary: "Given the loads and the generation, find the voltage at every bus. A nonlinear problem solved every few minutes by system operators, with a family of algorithms (Gauss–Seidel, Newton–Raphson, fast decoupled, DC, backward–forward sweep), each suited to a different network and a different question."
prerequisites: [network-graph, phasors]
links:
  - { to: network-graph, type: derives-from, note: the nodal equations are its starting point }
  - { to: phasors, type: derives-from, note: unknowns are voltage phasors }
  - { to: transmission-network, type: used-in }
  - { to: distribution-network, type: used-in, note: backward–forward sweep on radial feeders }
  - { to: synchronous-machine, type: related, note: generators set P and the voltage magnitude }
  - { to: transient-stability, type: prerequisite-for, note: the pre-fault state comes from a power flow }
  - { to: voltage-stability, type: related, note: the Jacobian becomes singular at the nose of the P–V curve }
  - { to: voltage-control, type: prerequisite-for }
  - { to: ai-for-power-systems, type: prerequisite-for, note: learned surrogates of the power flow }
equations: [nodal-equations, power-flow-equations, power-transfer, voltage-drop-approx, gauss-seidel-power-flow, newton-raphson-power-flow, fast-decoupled-power-flow, dc-power-flow, backward-forward-sweep]
problems: [power-transfer-limit, wscc9-line-flow]
labs: [power-flow-9bus, power-flow-notebook]
---

## Story

Before computers, an operator or a planner who wanted to know how a new line would load the grid used a network analyser, a room-sized physical model of the grid. When digital computers appeared, the first thing engineers asked of them was the same question: given the load at every substation and the output of every power station, what are the voltages, and therefore the flows?

The first successful digital solutions are usually credited to J. B. Ward and H. W. Hale, whose paper "Digital computer solution of power-flow problems" appeared in 1956. <!-- verify: Ward and Hale, AIEE Transactions (Power Apparatus and Systems), vol. 75, 1956; that this is the standard first-digital-load-flow reference -->  Their iterative method was slow to converge on large networks. Through the 1960s, faster formulations followed, and in 1967 W. F. Tinney and C. E. Hart published a Newton–Raphson load flow that used the sparsity of the network matrix (see [[network-graph]]) to converge in a few iterations. <!-- checked (fact-check):  Tinney and Hart, "Power flow solution by Newton's method", IEEE Trans. PAS-86, 1967 -->  Variants of that method are still what commercial software runs today.

The story did not stop there. In 1974 B. Stott and O. Alsaç showed that the Newton matrix could be replaced by two constant, simpler ones, giving the fast decoupled method. <!-- verify: Stott and Alsaç, "Fast decoupled load flow", IEEE Trans. PAS-93(3), 1974 -->  Linear "DC" approximations took over the market and planning tools, and distribution networks, whose lines behave differently from transmission lines, got methods of their own. This page follows that family: what is solved, then how each algorithm solves it, and which one to pick.

## Formalisation

### The problem

**Bus types.** The unknowns are the voltage magnitude and the phase angle at every bus. Each bus is of one of three kinds, depending on what is specified there:

- **PQ bus** (load bus): the active power $P$ and the reactive power $Q$ are given. The magnitude and the angle of the voltage are unknown. Most buses are of this type.
- **PV bus** (generator bus): the active power $P$ and the voltage magnitude $|U|$ are given, because the generator's automatic voltage regulator holds the voltage. The reactive power and the angle are unknown.
- **Slack bus**: one bus is chosen to give the angle reference (zero) and the voltage magnitude. It also absorbs the difference between total generation and total load plus losses, which cannot be known before the solution is found. In practice a large generator or the connection to a neighbouring grid plays this role.

**Counting.** A network with $n$ buses has $2n$ real unknowns (a magnitude and an angle each). The slack bus fixes two of them, a PV bus fixes one, a PQ bus none. Each bus gives two real equations (active and reactive power balance), but the slack bus's equations only define its output afterwards, and a PV bus's reactive equation only defines the generator's reactive power afterwards. What remains is one equation per angle and one per magnitude that is actually unknown: two equations at each PQ bus, one at each PV bus. The system is square.

**The equations.** The power injected at bus $k$ is the product of its voltage with the conjugate of the current it injects, and that current is given by the nodal equations (the network is linear in currents):

:::equation nodal-equations

Putting the two together gives the power flow equations:

:::equation power-flow-equations

**Why it is nonlinear.** If every bus injected a known current, we would solve $\mathbf{I} = \mathbf{Y}\,\mathbf{U}$ with one matrix inversion. But a load is characterised by the power it consumes, not by its current, and the injected current at bus $k$ is $\underline{I}_k = (P_k - \mathrm{j}Q_k)/\underline{U}_k^{*}$, where the star marks the complex conjugate. The power at each bus is then the product of the voltage and the conjugate of a current that is itself a combination of all the other voltages. The equations are quadratic in the unknowns, they have no closed solution in general, and they must be solved by iteration. There may be no solution at all (the grid is asked for more than it can deliver), or several, of which only one is physically normal: the high-voltage one.

### Building the admittance matrix

Every method below starts from the matrix {{sym:admittanceMatrix}} of the network. It is built bus by bus, by inspection, from the branch data:

- **Off-diagonal term** $(k, m)$: minus the admittance of the branch connecting buses $k$ and $m$ (zero if there is none). Parallel lines add their admittances.
- **Diagonal term** $k$: the sum of the admittances of all branches attached to bus $k$, plus the shunt admittance at the bus (capacitor banks, reactors, a load modelled as constant impedance), plus half the line-charging susceptance of every attached line, from the $\pi$ model of [[line-models]].
- **Transformers** are branches with the leakage admittance referred to one side. When the ratio is not the nominal one (a tap changer, or a phase shifter with a complex ratio), the branch is no longer symmetric: the tap enters the diagonal term on one side as its square, and the off-diagonal term as the tap itself. Everything is in per unit (see [[per-unit-system]]), so that an ordinary ratio simply disappears.

**Sparsity.** A bus is connected to two or three others on average, wherever the grid is. So a row of the matrix has three or four non-zero entries out of thousands. A grid of 10 000 buses has a matrix of $10^8$ entries of which fewer than 0.1 % are non-zero. All the efficient methods exploit this: they store only the non-zeros and take care not to create new ones when solving.

### Active power follows angles, reactive power follows magnitudes

Consider the simplest network: two buses with voltages $U_1$ and $U_2$, separated by a reactance $X$ (a line with negligible resistance), with phase difference $\delta$ between them. The power transferred is:

:::equation power-transfer

The voltages here are per phase, hence the factor 3 for the three phases. The result carries a physical picture that explains much of power-system behaviour. The active power depends on the sine of the angle difference: to push more active power through a line, the angle at the sending end must be advanced with respect to the receiving end, which the generators do by turning the rotor slightly ahead (see [[synchronous-machine]]). The reactive power, by contrast, flows from the bus of higher voltage magnitude towards the one of lower magnitude. So, to a good approximation, $P$ is controlled by angles and $Q$ by magnitudes. This decoupling holds well in high-voltage grids, where the reactance is much larger than the resistance. Two of the algorithms below are built on it.

The same picture gives the voltage drop along a line of resistance {{sym:resistance}} and reactance {{sym:reactance}}, as the difference between the magnitudes at the two ends:

:::equation voltage-drop-approx

:::figure power-angle-curve

The sine in {{eq:power-transfer}} has a maximum at $\delta = 90^\circ$. No more than that can pass through the line, and beyond it an increase of the angle reduces the power. This is the steady-state stability limit; in practice lines are operated well below it, and the dynamic behaviour near the limit is the subject of [[transient-stability]].

### Gauss–Seidel

**The idea.** Solve the equation of bus $k$ for its own voltage, and treat the voltages of the other buses as known. That gives a formula for a new $\underline{U}_k$. Sweep over all buses, one after the other, and repeat. Each bus is updated from the newest values of its neighbours:

:::equation gauss-seidel-power-flow

Plain Gauss updates every bus from the values of the previous sweep only; Jacobi is the same idea with all buses updated at once. Gauss–Seidel, which reuses a fresh value as soon as it exists, converges about twice as fast and needs no extra memory.

**The iteration, in steps.**

1. Start from a flat start: every voltage magnitude is 1 per unit and every angle 0, except at PV buses, where the magnitude is the set point.
2. Sweep over the buses in order, skipping the slack bus. At a PQ bus, apply the update above.
3. At a PV bus, first estimate its reactive power from the power equation with the current voltages, then apply the update, then reset the magnitude to the set point and keep the new angle.
4. Optionally multiply each correction by an acceleration factor, typically between 1.4 and 1.6, which over-relaxes the step.
5. Stop when the largest change of any voltage between two sweeps is below a tolerance, for instance $10^{-6}$ per unit. Otherwise sweep again.

**Reactive limits.** A generator cannot supply any reactive power. If the estimate in step 3 leaves its limits, the bus is switched from PV to PQ with the limit as its reactive power, and the voltage is no longer held. If the voltage later returns inside the range, the bus can be switched back.

**Behaviour.** Convergence is linear: the error shrinks by a roughly constant factor per sweep. A sweep is very cheap (a handful of multiplications per branch), but each bus only "hears" its neighbours, so information crosses a large network slowly: tens of sweeps on a small grid, hundreds or thousands on a large one, and the count grows with the number of buses. It is the method of the first digital programs and is still sometimes used for its simplicity and its tiny memory use. It struggles with heavy loading, with long radial chains, with a very small series impedance next to large ones, and with a bus connected to the slack by a branch of low impedance. Convergence is then very slow or fails, and a failure is hard to tell from a grid that has no solution.

### Newton–Raphson

**The idea.** Linearise all the power equations at once around the current estimate, solve the linear system for a correction to every angle and magnitude, and repeat. In the polar form the unknowns are the angles at all non-slack buses and the magnitudes at the PQ buses:

:::equation newton-raphson-power-flow

The matrix of derivatives is the Jacobian. It has four blocks: the sensitivity of active power to angles (the largest in magnitude), of active power to magnitudes, of reactive power to angles, and of reactive power to magnitudes. Its structure is that of the network: a non-zero where two buses are connected, a zero elsewhere. Its entries are cheap to compute from the values already needed for the mismatches.

**The iteration, in steps.**

1. Flat start, as above (magnitudes 1 per unit, angles 0, PV set points imposed).
2. Compute the injected active power at every non-slack bus and the reactive power at every PQ bus from the power flow equations, and subtract from the specified values: these are the mismatches.
3. If the largest mismatch is below the tolerance, for instance $10^{-6}$ per unit (about 0.1 MW on a 100 MVA base), stop.
4. Otherwise build the Jacobian, solve the linear system for the corrections, and add them to the angles and magnitudes.
5. Check the reactive power of every PV bus. If one is beyond its limit, turn it into a PQ bus at that limit, which adds one unknown and one equation, and go back to step 2.

**How the linear system is solved.** The solve is done by LU factorisation: the matrix is written as the product of a lower and an upper triangular matrix, then the correction follows by two cheap triangular solves. Factorising a sparse matrix creates new non-zeros (fill-in), and how many depends on the order in which the buses are eliminated. In 1967, Tinney and Walker proposed ordering schemes that eliminate first the buses with the fewest connections, which keeps fill-in small; this is the reason Newton's method became practical on large grids. <!-- verify: W. F. Tinney and J. W Walker, "Direct solutions of sparse network equations by optimally ordered triangular factorization", Proc. IEEE 55(11), 1967 -->  The approach is still in use in modern solvers, with more refined orderings.

**Behaviour.** Convergence is quadratic: close to the solution, the number of correct digits roughly doubles at each step. From a flat start, 3 to 6 iterations reach $10^{-8}$ per unit on almost any network that has a solution, and the number hardly changes with the size of the grid. Each iteration costs a factorisation, which is much more than a Gauss–Seidel sweep, but the total is far lower on anything but the smallest cases. For a grid of thousands of buses the factorisation takes milliseconds to tens of milliseconds on a modern computer.

**Failure modes.** Newton–Raphson converges well when it starts near the solution and badly when it does not: a poor starting point, very high R/X ratios, or a network with a very small number of voltage-controlling buses may lead to oscillation or divergence. The most instructive failure is physical. As the load increases, the solution approaches the nose of the P–V curve (see [[voltage-stability]]), where the maximum loadability is reached. At the nose the Jacobian becomes singular: no small change of voltage can supply a small change of load, and the linear system has no usable solution. Near it the iteration is slow, and beyond it there is no solution at all. A power flow that fails to converge on a stressed case therefore often carries a message: the case is infeasible. To follow the solution through the nose and measure the distance to it, the load is increased in steps while the solution is predicted and then corrected, with the loading itself added as one more unknown. This is the continuation power flow, and it makes the Jacobian regular again at the nose.

### Fast decoupled

**The idea.** In a high-voltage grid, active power depends mainly on angles and reactive power mainly on magnitudes, as seen above. In the Jacobian, the two off-diagonal blocks are then small and can be dropped. The two remaining blocks can be simplified with the assumptions of small angles and magnitudes near 1 per unit, until they no longer depend on the state. The result is two constant matrices:

:::equation fast-decoupled-power-flow

$\mathbf{B}^\prime$ is built from the branch reactances alone (resistances, shunts and taps are ignored); $\mathbf{B}^{\prime\prime}$ from the branch susceptances, with the shunts but ignoring the angle shifters. Two variants exist, called XB and BX after the decisions made on resistance in each matrix. They differ in the details and, on common networks, both converge; the choice depends on the case. <!-- verify: XB and BX versions, Van Amerongen 1989 (compare with Stott and Alsaç 1974 original) -->

**The iteration, in steps.**

1. Build $\mathbf{B}^\prime$ and $\mathbf{B}^{\prime\prime}$ once and factorise each of them once, using the same ordering ideas as above.
2. Flat start. Compute the active-power mismatches, divide them by the voltage magnitudes, solve for the angle corrections and update the angles. This is the "P–θ half-iteration".
3. With the new angles, compute the reactive-power mismatches, divide by the magnitudes, solve for the magnitude corrections and update the magnitudes. This is the "Q–V half-iteration".
4. Stop when the largest P and Q mismatch is below the tolerance (for instance $10^{-6}$ per unit). Otherwise repeat from step 2. PV buses and reactive limits are handled as in Newton–Raphson, by changing the set of buses in the Q–V half-iteration (which means refactorising the matrix when a switch occurs).

**Behaviour.** The mismatches are still computed exactly, so the result is the same as Newton–Raphson's: only the road changes. The convergence is linear but fast: typically 6 to 10 full iterations for the same tolerance, with each half-iteration costing only two triangular solves with factors that already exist. It became the usual method when thousands of cases must be solved quickly. <!-- verify: that fast decoupled is still the standard choice for contingency screening on high-voltage grids -->

**Failure modes.** The approximations are those of the assumption: reactance much larger than resistance. In networks where branch resistance is comparable to the reactance (subtransmission, distribution, cables), the dropped terms are no longer small, and the method converges slowly or not at all. It is also not suited to heavily loaded cases, where angle differences are large.

### DC power flow

**The idea.** Go further than the previous method and assume that every voltage magnitude is 1 per unit, every resistance zero and every angle difference small, so that $\sin\delta \approx \delta$. For a branch, the active power becomes proportional to the angle difference:

:::equation dc-power-flow

This looks like Ohm's law with angle as "voltage" and active power as "current". The name "DC" is a misnomer, since it has nothing to do with direct current; it only describes this analogy. Written for every branch and combined with the power balance at every bus, it gives a system that is linear in the angles.

**The solution, in steps.**

1. Build the susceptance matrix of the network from the branch reactances only (the same as $\mathbf{B}^\prime$ above, up to details) and remove the row and column of the slack bus.
2. Take the specified active power at every bus (generation minus load) as the right-hand side.
3. Solve the linear system once: this gives all the angles. No iteration, no tolerance, no initial guess, and no failure to converge.
4. Compute each branch flow as the angle difference divided by the reactance.

**Sensitivities.** Because the problem is linear, the flow on a branch is a weighted sum of the injections. The weight of a bus for a branch is the power transfer distribution factor (PTDF): the share of an extra megawatt injected at that bus, and taken out at the slack, that flows over the branch. Taking out a line is also a linear operation (line outage distribution factors), so a whole N−1 screening is a few matrix products. PTDFs are the basis of flow-based market coupling in Europe, where the exchange capacity between zones is described by the sensitivities of the critical branches to the zonal positions. <!-- verify: flow-based market coupling in Central Western Europe went live in 2015; PTDF-based -->

**Behaviour and use.** There is no reactive power, no voltage and no loss in the result, and the flows are typically wrong by a few percent, more on lightly loaded lines (where reactive flows are the larger part) and when resistance is high. It is nevertheless the basis of market clearing, of transmission expansion planning, of N−1 screening of thousands of cases, and of the linear constraints in the optimal power flow. It is also often used to give a good starting point to the full methods.

### Distribution networks: backward–forward sweep

**The idea.** A distribution feeder is a tree: one source at the substation and no loops, or very few. The resistance of its lines is of the same order as the reactance (R/X around 1, and larger on small cables), so the decoupling of the fast decoupled method does not hold. Rather than build a matrix, the method exploits the tree. Given an estimate of the voltages, convert each load into a current. Then:

:::equation backward-forward-sweep

**The iteration, in steps.**

1. Set every voltage to the substation voltage.
2. Backward sweep: from the ends of the feeder towards the substation, compute the load current at each bus from its power and its present voltage, and add the currents of the branches below it.
3. Forward sweep: from the substation outwards, subtract the voltage drop of each branch from the voltage of its upstream bus.
4. Stop when the largest voltage change between two iterations is below the tolerance (for instance $10^{-6}$ per unit); otherwise return to step 2.

**Behaviour.** Each sweep touches every branch once, with no matrix. A few iterations suffice for a normal feeder. Loops can be handled by cutting them at a few points and treating the cut currents as extra unknowns. The method becomes slow near the loading limit of the feeder, and unbalanced three-phase feeders need the phases handled separately.

### Newer methods

Several other approaches are active. The holomorphic embedding method, proposed by A. Trias in 2012, writes the voltages as a power series in an auxiliary parameter and sums it, with a guarantee of finding the normal solution if one exists and of signalling clearly when none does. <!-- verify: Trias, "The holomorphic embedding load flow method", IEEE PES General Meeting, 2012; claims of the guarantee and its practical status -->  Optimisation-based formulations replace the equations by a minimisation of the mismatch, which gives the closest feasible point when there is no exact solution. Probabilistic power flow carries distributions of the loads and of wind and solar production, instead of single values, and returns distributions of flows and voltages. Finally, neural networks and other learned surrogates predict the solution directly, at a cost of a few matrix products (see [[ai-for-power-systems]]).

### Which method for which study

| Method | Iterations, typical | Cost per iteration | R/X ≈ 1? | Gives Q and \|U\|? | Typical use |
|---|---|---|---|---|---|
| Gauss–Seidel | tens to hundreds | very low, no matrix | slow | yes | teaching, small cases |
| Newton–Raphson | 3 to 6 | factorise a sparse matrix | yes | yes | the reference: operation, planning, stability initial state |
| Fast decoupled | 6 to 10 | two triangular solves (factors reused) | no | yes | many cases: contingency analysis |
| DC power flow | 1 (linear) | one solve | not applicable (R ignored) | no | markets, N−1 screening, flow-based coupling |
| Backward–forward sweep | 3 to 10 | one pass over the branches | yes | yes | radial distribution feeders |

The rule of thumb that follows: use Newton–Raphson when the question is exact and the grid is meshed, fast decoupled when thousands of nearly identical cases must be run on a high-voltage grid, DC when only active flows matter, and the sweep when the grid is a tree with high resistance.

## A real network

The WSCC 9-bus system is the standard small test case: three generators, nine buses and three loads of 125 + j50, 90 + j30 and 100 + j35 MVA. It was published by P. M. Anderson and A. A. Fouad in 1977, <!-- verify: Anderson and Fouad, Power System Control and Stability, Iowa State University Press, 1977, as the original source of the 9-bus case; the system is named after the Western Systems Coordinating Council --> and became the reference case of the Western Systems Coordinating Council (WSCC), the regional reliability council for western North America of the time. It is small enough to follow by hand and meshed enough to show the differences between the methods.

:::figure fig-wscc9

:::lab power-flow-9bus

The lab solves the system with Gauss–Seidel, Newton–Raphson, fast decoupled and DC, and plots the largest mismatch against the iteration number. What to look for:

- **Newton–Raphson** reaches 10⁻⁶ per unit in 3 iterations from a flat start (mismatches of about 1.6, 0.19, 0.002 and 3 × 10⁻⁷), and the mismatch on the plot falls steeply, each step squaring the previous error roughly (a straight line going down faster and faster on a log scale).
- **Fast decoupled** needs 5 iterations here, and the curve is a straight line on the log scale: constant factor per iteration.
- **Gauss–Seidel** takes 136 sweeps without acceleration and 63 with a factor of 1.6. Try values between 1.0 and 1.8: too small is slow, too large oscillates or diverges.
- **DC** gives its answer in one step, but the flows differ from the others by a few percent, and there is no voltage, no reactive power and no loss to read.

All three AC methods land on the same solution, the one published by Anderson and Fouad: bus 2 at 9.3° and bus 3 at 4.7° ahead of the slack, the lowest voltage 0.996 per unit at load bus 5, and the slack generator producing 71.6 MW and 27.0 Mvar to cover the rest of the load and the losses (4.6 MW). Line 7–8 carries 76.4 MW. The DC power flow puts it at 76.0 MW and the slack at 67.0 MW: a few percent off on every flow, and the losses missing altogether.

The same Newton–Raphson, written in Python that you can edit, is in the notebook below. Change the loads, the tolerance or the starting point, and see when it stops converging.

:::lab power-flow-notebook

The check by hand uses the computed solution on line 7–8. Take the voltage magnitudes and the angle difference from the lab, compute the flow with the exact formula for a line, and then with the DC approximation:

:::problem wscc9-line-flow

## Toward the grid

Operators run power flows constantly, on a model of the grid that is updated from measurements. A state estimator first turns the redundant, noisy measurements of the control room into the most likely voltages of the whole grid, and the power flow then takes over from that state to answer what-if questions: what if this line trips, what if this plant is replaced by another, what if the wind blows more here and less there. The estimator and the power flow share the same network model and the same admittance matrix, which is why the quality of one depends on the other.

The most common use is security analysis, called contingency analysis: after finding the present state, the program takes out each line, transformer or generator in turn (the N−1 criterion) and checks whether any line is overloaded or any voltage out of limits. A grid of a few thousand elements means a few thousand power flows; the fast decoupled and DC methods exist largely because of this volume, and a full Newton–Raphson study is then run only on the worst cases. If a violation is found, the operator must act in advance, by redispatching generation for example. In real time, the whole loop (state estimation, contingencies, remedial actions) runs every few minutes, as the security tool of the control room. See [[transmission-network]].

Adding an objective to the power flow, such as minimum cost of generation, and constraints on every flow and voltage, gives the optimal power flow. A version of it, with a DC network model, determines electricity prices in many markets, and in Europe the market coupling of national zones relies on network constraints of this kind. The full AC version is solved when the voltages and the reactive power matter.

The power flow is also the point from which other studies start: the initial operating state of a [[transient-stability|stability study]] comes from one, and the reactive-power side is the subject of [[voltage-control]]. Researchers now train machine-learning surrogates that give approximate solutions much faster than the iterative methods (see [[ai-for-power-systems]]), with the difficulty that the full problem must still be respected near its limits. As converter-connected generation and active distribution networks multiply, the sweep and the Newton method meet in the same studies, with feeders and transmission grids calculated together.

## Problems

:::problem power-transfer-limit

## Sources

- J. B. Ward and H. W. Hale, "Digital computer solution of power-flow problems", *AIEE Transactions (Power Apparatus and Systems)*, 75, 1956.
- W. F. Tinney and C. E. Hart, "Power flow solution by Newton's method", *IEEE Transactions on Power Apparatus and Systems*, PAS-86, 1967.
- W. F. Tinney and J. W. Walker, "Direct solutions of sparse network equations by optimally ordered triangular factorization", *Proceedings of the IEEE*, 55(11), 1967. <!-- verify: authors, title, volume and year -->
- B. Stott and O. Alsaç, "Fast decoupled load flow", *IEEE Transactions on Power Apparatus and Systems*, PAS-93, 1974. <!-- verify: year and volume -->
- B. Stott, "Review of load-flow calculation methods", *Proceedings of the IEEE*, 62(7), 1974. <!-- verify: volume, issue and year -->
- A. Trias, "The holomorphic embedding load flow method", *IEEE Power and Energy Society General Meeting*, 2012. <!-- verify: title, venue and year -->
- P. M. Anderson and A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977.
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
