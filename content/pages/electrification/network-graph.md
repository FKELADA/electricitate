---
title: The network as a graph
type: method
part: electrification
summary: Buses are nodes, lines and transformers are edges. Kirchhoff's laws become matrix equations, and the grid is described by one sparse matrix, the bus admittance matrix.
prerequisites: [kirchhoff-laws, phasors]
links:
  - { to: kirchhoff-laws, type: derives-from, note: KCL at every bus, written in matrix form }
  - { to: phasors, type: derives-from, note: the unknowns are complex phasors }
  - { to: power-flow, type: prerequisite-for, note: the admittance matrix is its starting point }
  - { to: transmission-network, type: used-in, note: the high-voltage grid as a graph }
  - { to: interconnection, type: used-in, note: adding a tie line adds an edge }
equations: [kcl, kvl, nodal-equations]
---

## Story

A power grid is a drawing of lines and substations, but for a computer it is a table of who is connected to whom. The idea of reducing a circuit to its connections, and of ignoring its geometry, is old: Kirchhoff's 1847 paper on the "linear distribution of galvanic currents" already treated a network by its topology, and graph theory grew in part out of that work. <!-- verify: that Kirchhoff's 1847 paper is usually cited as a founding text of the graph-theoretic view of circuits (spanning trees) -->

For power systems the method mattered when networks became too large to solve by hand. In the late 1920s and the 1930s, engineers built analogue "network analysers", scale models of a grid made of adjustable resistors, inductors and capacitors, to study load sharing. From the 1950s digital computers took over, and the natural way to feed them a network was a matrix. The bus admittance matrix described below is still the first object created by every load-flow, short-circuit and stability program. <!-- verify: period of network analysers (first AC network analyser at MIT around 1929) and the move to digital computers in the 1950s -->

The encyclopedia you are reading has the same shape. Its pages are nodes, the links between them are edges, and the page you are on is a vertex in the graph shown on the home page.

## Formalisation

**Buses and branches.** A power system is a set of $n$ nodes, called buses: a bus is a substation busbar, a generator terminal or a load point. They are joined by $b$ branches, the lines and transformers. Each branch goes from one bus to another and has a direction chosen arbitrarily, only to fix the sign of its current.

**Incidence matrix.** The topology is stored in the node-branch incidence matrix $A$, with $n$ rows and $b$ columns. Entry $A_{kl}$ is $+1$ if branch $l$ leaves bus $k$, $-1$ if it enters it, and $0$ otherwise. Each column has exactly one $+1$ and one $-1$. This matrix holds the whole drawing, and nothing else.

**KCL and KVL as matrix statements.** Let $\mathbf{i}_b$ be the vector of branch currents and $\mathbf{I}$ the vector of {{sym:nodeCurrents}} injected into the buses by generators and loads. The current law ({{eq:kcl}}) at every bus is a single product:

$$A\,\mathbf{i}_b = \mathbf{I}.$$

For voltages, let {{sym:nodeVoltages}} be the vector of bus voltage phasors, measured against a reference (the ground). The voltage across each branch is the difference of the two bus voltages at its ends, which is exactly what the transpose of $A$ computes:

$$\mathbf{u}_b = A^{\mathsf T}\,\mathbf{U}.$$

Defined this way, the voltage law ({{eq:kvl}}) holds automatically around every loop. This is the whole content of KVL in the node formulation: potentials are single-valued, so there is nothing more to impose.

**Branch admittances.** In steady state each branch has an impedance (see [[phasors]]), and it is convenient to work with its inverse, the admittance $y_l = 1/Z_l$, in siemens. Ohm's law for the phasors gives $\mathbf{i}_b = \mathrm{diag}(y_l)\,\mathbf{u}_b$. Putting the three relations together:

$$\mathbf{I} = A\,\mathrm{diag}(y_l)\,A^{\mathsf T}\,\mathbf{U}.$$

The product in the middle is the bus admittance matrix {{sym:admittanceMatrix}}, and the result is the nodal equations:

:::equation nodal-equations

**Building the matrix branch by branch.** In practice nobody multiplies these matrices. The same result comes from a simple recipe, which is also how a program assembles it. Start from a matrix of zeros and, for each branch of admittance $y_{ik}$ between buses $i$ and $k$:

- add $y_{ik}$ to the diagonal entries $Y_{ii}$ and $Y_{kk}$;
- subtract $y_{ik}$ from the off-diagonal entries $Y_{ik}$ and $Y_{ki}$.

So the diagonal entry of a bus is the sum of the admittances of all branches attached to it (plus any shunt admittance to ground, such as the capacitance of a line), and the off-diagonal entry between two buses is minus the admittance of the branch joining them, or zero if there is none. A branch connected between two buses leaves its signature in four places, and the matrix is symmetric when there are no phase-shifting transformers.

:::figure network-graph-fig

**Sparsity.** Look at what this implies. A bus in a transmission grid is connected to a handful of neighbours, typically two to five, however large the grid is. Row $k$ of $\mathbf{Y}$ therefore has only a few non-zero entries, and a matrix for thousands of buses is almost entirely zeros: the number of non-zero entries grows roughly in proportion to the number of buses, not to its square. Sparse storage and sparse factorisation make the equations of a continental grid solvable in a fraction of a second. This property is the technical reason that grid computations scale at all.

**What the equations say.** The nodal equations are linear in the voltages, if the injected currents are known. The matrix $\mathbf{Y}$ is singular if no bus is tied to ground, which reflects the fact that only voltage differences matter: one bus must be chosen as reference. The inverse, the impedance matrix, is full, which is why $\mathbf{Y}$ is the matrix that is stored. For the actual operation of a grid there is a catch: generators and loads are specified in power, not in current, which makes the problem nonlinear. That is the subject of [[power-flow]].

## Toward the grid

Every study of the high-voltage grid ([[transmission-network]]) starts from this model. Connecting two areas by a tie line, an event discussed in [[interconnection]], adds one branch to the graph and changes four entries of $\mathbf{Y}$. Outages are handled the same way: removing a line subtracts its contribution, which is the starting point of the N−1 security checks done by every operator. The weights of the graph also matter for structure: the strongly connected parts, the weak ties between them and the radial feeders all appear in the pattern of the matrix.

## Sources

- G. Kirchhoff, "Ueber die Auflösung der Gleichungen, auf welche man bei der Untersuchung der linearen Vertheilung galvanischer Ströme geführt wird", *Annalen der Physik und Chemie*, 72, 1847.
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994 (the bus admittance matrix and its formation).
- A. J. Wood, B. F. Wollenberg and G. B. Sheblé, *Power Generation, Operation, and Control*, 3rd ed., Wiley, 2013.
