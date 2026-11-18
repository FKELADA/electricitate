---
title: The synchronous machine
type: device
part: electrification
summary: A rotor carrying a DC field, a three-phase stator, and a rotating field locked to the frequency of the grid. The generator of almost every power plant, and the source of the grid's inertia.
prerequisites: [three-phase-systems, rotating-field]
links:
  - { to: dynamo, type: derives-from, note: the same coil, with slip rings instead of a commutator }
  - { to: rotating-field, type: derives-from }
  - { to: three-phase-systems, type: derives-from }
  - { to: power-flow, type: prerequisite-for, note: the generator is a voltage source behind a reactance }
  - { to: swing-equation, type: prerequisite-for }
  - { to: park-transform, type: prerequisite-for, note: the rotor-frame model of the machine }
  - { to: low-inertia-grids, type: related, note: what happens when the rotating mass disappears }
  - { to: grid-following-forming, type: related, note: inverters asked to behave like it }
equations: [synchronous-speed, power-transfer, rotational-power, newton-rotation, inertia-constant]
problems: [inertia-turbine]
---

## Story

**A dynamo without the commutator.** The [[dynamo]] makes an alternating EMF in its coils and then rectifies it with a commutator. Leave the commutator out and the machine delivers the alternating current directly. The step to a practical alternator was taken in the 1880s, with Ferranti, Gordon, Mordey and Westinghouse among the builders, and in the 1890s with the large polyphase machines of the first hydroelectric plants. <!-- verify: names and dates of the first industrial alternators; Niagara Falls machines, 1895, as the first large polyphase generators (Hughes, Networks of Power) -->

One layout became universal for large machines: the field on the rotor and the power winding on the stator. It means that the large current flows in a fixed winding, which is easy to insulate for high voltage, and only the small DC field current goes through slip rings (or, in brushless machines, through a rotating rectifier).

**What it is.** The *rotor* carries the field winding fed with DC, or, in smaller machines, permanent magnets. It is turned by a turbine or an engine. The *stator* carries three windings placed 120° apart (electrical), in which the rotating flux of the rotor induces three voltages, one per phase, shifted by a third of a period: a [[three-phase-systems|three-phase]] set. The word *synchronous* is the key property. Connected to a grid, the machine can only run at one speed, the one that matches the frequency of the grid.

:::figure thesis-sm-cross-section

**Why it locks.** The three stator currents create their own [[rotating-field]]. In steady operation, the rotor field and the stator field turn together at the same speed. If they did not, the angle between them would keep growing, and the torque would average to zero over a turn. So the machine produces a steady torque only at the *synchronous speed*, which is why a loaded generator cannot be run at another speed while connected.

**Turbo-generators and hydro machines.** The synchronous speed depends on the frequency and on the number of pole pairs. Steam and gas turbines are efficient at high speed, so the large turbo-generators have one pole pair, and run at 3000 rpm in 50 Hz systems and 3600 rpm at 60 Hz. Large steam turbines of nuclear plants often use two pole pairs, at 1500 or 1800 rpm. Hydraulic turbines turn slowly, so hydro generators have many pole pairs, often tens, with large diameter and short length: a machine with 30 pole pairs turns at 100 rpm at 50 Hz. <!-- verify: nuclear turbo-generators of 1500 rpm in 50 Hz (four poles); hydro generators with several tens of pole pairs, typical speed range --> Whatever the machine, the electricity comes out at the same frequency.

:::figure thesis-sm-plant

## Formalisation

**Speed and frequency.** The rotating field of a winding with {{sym:polePairs}} pole pairs, carrying currents at frequency {{sym:frequency}}, turns at

:::equation synchronous-speed

with {{sym:synchronousSpeed}} in revolutions per second (multiply by 60 for rpm). One pole pair gives 50 rev/s, or 3000 rpm, for 50 Hz. Most machine texts write p for the number of pole pairs; here p is power.

**Excitation and the equivalent circuit.** The DC current in the field winding sets the flux of the rotor, and with it the EMF induced in the stator at a given speed. It is the same law as in the dynamo ({{eq:rotating-coil-peak-emf}}), with the field current as the control. This EMF, call it $E_f$ (per phase, RMS), is not what appears at the terminals. In steady state, the stator winding has a reactance that accounts for the machine's own armature reaction and leakage flux: the *synchronous reactance* {{sym:reactance}}. The standard model is a voltage source $E_f$ in series with {{sym:reactance}} (the winding resistance is small and neglected), connected to the terminal voltage $U$ of the grid.

Two things follow.

- *Voltage and reactive power.* The excitation controls $E_f$. With the machine connected to a stiff grid, whose voltage is imposed, raising the excitation makes the machine supply reactive power, and lowering it makes it absorb some. This is the machine's contribution to voltage control, performed by an automatic voltage regulator that adjusts the field current.
- *Active power.* The shaft power is controlled by the turbine, through its fuel or water flow. It does not depend on the excitation, to first approximation.

**The load angle.** Under load, the rotor does not lag behind the stator field by zero. It lags by an angle, the *load angle* {{sym:loadAngle}}, between the rotor axis (the EMF $E_f$) and the stator voltage. A machine on no load has δ ≈ 0. The more power it delivers, the larger the angle. Power flowing through a reactance between two voltages whose phasors are δ apart is given by

:::equation power-transfer

where {{sym:activePower}} stands for the total active power of the three phases, $U_1$ and $U_2$ are the two phase voltages ($E_f$ and the grid voltage) and {{sym:reactance}} the reactance between them. The same law governs a transmission line, which is why the page on [[power-flow]] meets it again. For the machine it is the *power–angle law*: with fixed voltages, the electrical power rises with δ up to a maximum at 90°. Beyond that angle, a further increase in angle would reduce the power: the machine loses synchronism. In practice generators operate at load angles of the order of 30° to 60°, well below the maximum. <!-- verify: typical full-load angles of generators (30-60 degrees), for a round-rotor machine -->

**Rotating mass.** The rotor of a turbo-generator, with its turbine shaft, is a heavy body spinning at 3000 rpm. Its power is torque times speed ({{eq:rotational-power}}) and its motion obeys Newton's law for rotation:

:::equation newton-rotation

where {{sym:momentOfInertia}} is the moment of inertia of all the rotating parts, $T_m$ the mechanical torque of the turbine and $T_e$ the electromagnetic torque of the generator. When the two are equal, the speed is constant. When they differ, the speed changes at the rate set by {{sym:momentOfInertia}}: the larger it is, the more slowly the speed, and therefore the frequency, moves.

The *inertia constant* compares the kinetic energy stored in the rotor with the machine's rated apparent power {{sym:apparentPower}}:

:::equation inertia-constant

It is expressed in seconds: it is the time the machine could supply its rated power from the energy stored in its rotor. Typical values are of the order of 2 to 9 s, from compact gas turbines to large steam sets. <!-- verify: usual range of H for synchronous generators, about 2 to 9 s (Kundur, Power System Stability and Control) --> Combining the two equations, with the electrical torque replaced by the power through the power–angle law, gives the dynamics of the rotor angle and hence of the grid's frequency: the [[swing-equation]].

## Toward the grid

The full dq model of the machine, its reactances and time constants, and the short-circuit test that measures them are on [[synchronous-machine-model]]; the reduced models used in stability studies on [[machine-model-orders]]; its regulators on [[excitation-and-governors]].

Because every large generator is a synchronous machine, the whole interconnected system behaves as one: all rotors turn at the same electrical speed, and their combined inertia damps frequency changes after any loss of load or generation. This is a by-product of physics, not a designed service. When generators are replaced by wind, solar and storage connected through inverters, this rotating mass is no longer there by itself ([[low-inertia-grids]]), and inverters have to be controlled to imitate, partly, what the synchronous machine did naturally ([[grid-following-forming]]). To study the machine with currents and fluxes at the stator, the quantities are expressed in the rotor frame, as explained in [[park-transform]].

## Problems

:::problem inertia-turbine

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- A. E. Fitzgerald, C. Kingsley and S. D. Umans, *Electric Machinery*, McGraw-Hill (several editions).
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
