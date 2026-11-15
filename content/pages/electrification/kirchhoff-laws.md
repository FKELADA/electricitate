---
title: Kirchhoff's laws
type: law
part: electrification
year: 1845
summary: Charge does not pile up at a node and the voltages around a loop cancel. Two rules that turn any circuit into a set of linear equations.
prerequisites: [ohms-law, electric-current]
links:
  - { to: ohms-law, type: generalises, note: from one component to a whole network }
  - { to: electric-current, type: derives-from, note: KCL is conservation of charge }
  - { to: faraday-lenz-law, type: derives-from, note: KVL is Faraday's law with no changing flux }
  - { to: network-graph, type: prerequisite-for }
  - { to: telegrapher-equations, type: prerequisite-for, note: what happens when the lumped picture fails }
  - { to: rl-circuit, type: prerequisite-for }
  - { to: power-flow, type: prerequisite-for }
equations: [continuity, kcl, faraday-integral, kvl, ohm-law, series-resistance, parallel-resistance, voltage-divider]
problems: [series-parallel-network]
---

## Story

In 1845 Gustav Kirchhoff was a student at the University of Königsberg, in his early twenties, in the circle of the physicist Franz Neumann. He wanted to know how current distributes itself in a conductor that branches, and he found two rules that needed nothing but Ohm's idea. His 1845 note dealt with currents spreading through plates; the full statement for networks of wires followed in 1847. <!-- verify: 1845 Annalen der Physik paper on current in a plane/circular disc; 1847 paper on linear distribution of galvanic currents as the full network statement; Kirchhoff's age (born 1824) -->

The first rule is about junctions. Current flowing into a point of the circuit must flow out again: charge is neither created nor stored there. The second is about loops. Walk around any closed path of a circuit and add up the voltage differences you meet: you end up where you started, at the same potential, so the sum is zero.

Kirchhoff went on to other things. With Robert Bunsen he founded spectroscopy around 1859, showing that each element has its own spectral lines, and the same year he stated the law of thermal radiation that led to the black-body problem and, later, to quantum theory. <!-- verify: 1859-1860 dates for Kirchhoff-Bunsen spectroscopy and Kirchhoff's law of thermal radiation -->

## Formalisation

The two laws are older than Maxwell's equations, but in this encyclopedia they are consequences of them. The names below are the usual ones: KCL for the current law, KVL for the voltage law.

**Current law.** Charge conservation is the continuity equation:

:::equation continuity

Integrate it over a small volume around a node of the circuit. Wires carry current in, the node is a point where charge cannot accumulate (a capacitor plate is a component, not a node), so what flows in equals what flows out:

:::equation kcl

Here each current is counted positive when it leaves the node, and the sum runs over every wire attached to it.

**Voltage law.** Faraday's law in integral form relates the circulation of the electric field around a closed path to the changing flux through it:

:::equation faraday-integral

If no changing magnetic flux links the loop outside the components themselves, the right-hand side is zero. The circulation then splits into one voltage drop per component, and we get:

:::equation kvl

KVL fails when that assumption fails. A loop pierced by a changing flux, for example the secondary of a transformer or a long loop of wire near a lightning strike, has a non-zero circulation. In a circuit this is usually handled by drawing the flux effect as an inductor: the loop is then back to a lumped circuit where KVL holds again, with the extra element included. See [[faraday-lenz-law]] and [[rl-circuit]]. At high frequencies or over long distances, even this picture breaks down, and one needs the distributed model of the [[telegrapher-equations]].

**Why they matter.** With {{eq:ohm-law}} for each resistor, a circuit with $b$ branches gives $b$ unknown currents. KCL provides independent equations at the nodes, KVL one per independent loop, and together they give exactly $b$ linear equations. Solving a network is solving a linear system. That is the whole method, and it is what a computer does for a grid with thousands of nodes.

**Series and parallel.** Applying the two laws to the simplest arrangements gives the rules every student learns. Resistors carrying the same current add their voltages (KVL), so in series:

:::equation series-resistance

Resistors sharing the same voltage add their currents (KCL), so in parallel:

:::equation parallel-resistance

A series pair across a voltage {{sym:voltage}} splits it in proportion to the resistances: this is the voltage divider, used in everything from sensors to measurement transformers.

:::equation voltage-divider

:::figure kirchhoff-node-loop

## Toward the grid

A power system is a circuit with a very large number of nodes (the buses) and branches (the lines and transformers). Writing KCL at every bus and Ohm's law on every branch gives the network equations, whose structure depends only on how the buses are connected: that is the idea of [[network-graph|the network as a graph]]. With alternating currents the same two laws hold for [[phasors]] and the unknowns are complex; the nonlinear version, where loads are given in power rather than current, is the [[power-flow]] problem solved daily by system operators.

## Problems

:::problem series-parallel-network

## Sources

- G. Kirchhoff, "Ueber den Durchgang eines elektrischen Stromes durch eine Ebene, insbesondere durch eine kreisförmige", *Annalen der Physik und Chemie*, 64 (vol. 140 in the continuous numbering), 1845.
- G. Kirchhoff, "Ueber die Auflösung der Gleichungen, auf welche man bei der Untersuchung der linearen Vertheilung galvanischer Ströme geführt wird", *Annalen der Physik und Chemie*, 72, 1847.
- G. Kirchhoff and R. Bunsen, "Chemische Analyse durch Spectralbeobachtungen", *Annalen der Physik und Chemie*, 110, 1860.
