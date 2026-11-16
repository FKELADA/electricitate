---
title: Transformer models
type: method
part: electrification
summary: From the ideal transformer to the one impedance the network model keeps. Which circuit to use for which study, what the two tests measure, and what the linear model leaves out.
prerequisites: [transformer, per-unit-system]
links:
  - { to: transformer, type: generalises, note: adds losses, leakage and magnetising current to the ideal device }
  - { to: per-unit-system, type: derives-from, note: nameplate values and the disappearing ratio }
  - { to: symmetrical-components, type: related, note: the zero-sequence path depends on the winding connection }
  - { to: voltage-stability, type: used-in, note: on-load tap changers act on the voltage }
  - { to: induction-machine-model, type: prerequisite-for, note: the induction motor equivalent circuit is a transformer with a moving secondary }
  - { to: power-flow, type: used-in, note: the series branch and the tap ratio }
equations: [transformer-referred-impedance, short-circuit-impedance, copper-loss-scaling, transformer-efficiency]
problems: [transformer-short-circuit, transformer-efficiency-load]
---

## Story

**One device, four levels of detail.** The [[transformer]] page treats the ideal case: no losses, perfect coupling, a voltage ratio equal to the turns ratio. A real transformer has resistance in its windings, flux that does not link both windings, and a core that needs some current to be magnetised. Which of these defects matters depends on the question. For the efficiency of a distribution transformer, the losses matter. For a short-circuit current, only the leakage matters. For a stability study, the transformer is almost a single reactance.

**Heritage.** The equivalent circuit was set out in the 1890s, in the same years as the induction motor equivalent circuit, by Steinmetz among others, who brought the complex-number method to AC engineering. <!-- verify: Steinmetz 1890s transformer equivalent circuit and induction motor circuit; the complex method of 1893 is the anchor, the transformer circuit's attribution is to be checked --> The circuit below is the one still in textbooks.

## Formalisation

### From the ideal transformer to the T circuit

**The T-equivalent circuit.** Start from the ideal transformer and add what the real one has:

:::figure fig-transformer-equivalent

- the *winding resistances* $R_1$ and $R_2$, one per winding;
- the *leakage reactances* $X_1$ and $X_2$, from the flux that links only one winding;
- the *magnetising branch*, a reactance $X_\mathrm{m}$ for the core flux, in parallel with a resistance $R_\mathrm{fe}$ for the core losses (hysteresis and eddy currents).

The secondary is drawn *referred* to the primary. A secondary impedance $Z$ seen from the primary side is

:::equation transformer-referred-impedance

with $N_1$ and $N_2$ the numbers of turns. Primed quantities ($R'_2$, $X'_2$) in the figure are the secondary's values multiplied by this ratio squared. In per unit with base voltages in the turns ratio, the factor disappears ([[per-unit-system]]).

### The tests

**Open circuit.** Apply the rated voltage to one winding, the other open. The current is the magnetising current, small, typically 0.5 to 2 % of the rated current, and the power is the iron loss $P_\mathrm{fe}$. <!-- verify: magnetising current 0.5-2 % of rated current for power transformers --> This identifies the parallel branch.

**Short circuit.** Short-circuit one winding and raise the voltage on the other until the rated current flows. That voltage, as a fraction of the rated voltage, is the *short-circuit voltage* {{sym:shortCircuitVoltage}}, on the nameplate in percent. The power measured is the load loss $P_\mathrm{k}$. The magnetising branch carries almost no current at this low voltage and can be ignored: the test identifies the series branch. With the transformer's rated power $S_\mathrm{b}$ and the voltage $U_\mathrm{b}$ of the side considered, the series impedance is

:::equation short-circuit-impedance

Large transformers have $u_\mathrm{k}$ of 10 to 20 %, almost all reactance, because the resistance is much smaller than the leakage reactance. This is intentional: the impedance limits the fault current to about $1/u_\mathrm{k}$ times the rated current, 5 to 10 times. <!-- verify: fault-current limiting ratio of a transformer, 1/uk -->

### Losses and efficiency

**Two kinds of loss.** The iron losses $P_\mathrm{fe}$ depend on the voltage, which is almost constant: they are there day and night. The load (copper) losses grow with the square of the current, hence of the load at constant voltage:

:::equation copper-loss-scaling

The efficiency, the output power divided by the input power, is

:::equation transformer-efficiency

It is typically above 99 % for large transformers, and its maximum is reached when the load losses equal the iron losses. For a utility, whose transformer sits energised all year while loaded only part of the time, this is why modern designs trade a larger core for lower no-load losses, and why transformers are sized to run near that optimum on average, not at full load. <!-- verify: efficiency above 99 % for large power transformers; maximum efficiency where P_cu = P_fe is a textbook result -->

### The simplified circuits

**Which circuit for which study.** Since the magnetising current is small, the parallel branch can be moved to the primary terminals (the *approximate*, or cantilever, circuit), with little error. For network studies it can be dropped altogether, and the transformer is a series impedance $R + \mathrm{j}X$, usually $X \gg R$ for a power transformer. This is the model of [[power-flow]], short-circuit and stability calculations.

| Study | Model |
|---|---|
| Efficiency, no-load behaviour, losses | T or approximate circuit |
| Short-circuit currents, voltage drop | series impedance |
| Power flow, stability (phasors) | series impedance, ratio in per unit |
| Inrush, ferroresonance, lightning | non-linear EMT model with core saturation |

### Taps and phase shifters

**Tap changers.** A transformer has windings with taps, which let the turns ratio change by a few percent. An *on-load tap changer* does it under current, in steps of about 1 to 1.5 % over a total of about ±10 to ±15 %, and is the grid's slow voltage regulator: a control keeps the voltage on the secondary side inside a band by moving the ratio. <!-- verify: usual tap step 1-1.5 % and range of +-10 to +-15 % --> When the ratio differs from the nominal one (the *off-nominal* ratio), the transformer is no longer a series impedance alone. A π circuit models it: the series branch carries the impedance divided by the ratio, and the two shunt branches, of opposite signs, depend on how far the ratio is from nominal and vanish when it is nominal. Tap changers matter for [[voltage-stability]]: after a voltage drop they restore the voltage at the load, which restores the load's power but also raises the current in the network, and in unfavourable cases this speeds up a collapse.

**Phase-shifting transformers.** If the ratio is made *complex*, the voltage on the secondary is shifted in phase as well. A phase-shifting transformer adds a controlled angle between its two sides and thereby controls the active power flowing in a meshed network, as the angle drives the flow in [[power-flow]].

### Connections, vector groups and the zero sequence

**Dyn11.** A three-phase transformer connects its windings in star (Y) or delta (D). The usual name on a plate, for example Dyn11, reads: primary in delta, secondary in star with the neutral brought out, and a secondary voltage that leads the primary by 30° (the "11" is an hour on a clock face: each hour is 30°, and 11 o'clock is 30° before 12). <!-- verify: Dyn11 phase displacement, LV leading HV by 30 degrees (IEC 60076-1 clock notation) -->
 The phase shift of 30° is invisible in single-phase per-unit calculations, but has to be tracked in a meshed network.

**Zero sequence.** In the [[symmetrical-components]] method, the positive and negative sequences see the same series impedance. The zero sequence does not: its path depends on the connection. A delta winding traps zero-sequence currents, and a grounded star lets them flow. The zero-sequence impedance, and with it the earth-fault current, is then a property of the connection, not just of the leakage.

### What the linear model leaves out

**Saturation and inrush.** All of the above assume a linear core. Above the rated voltage the core saturates and the magnetising current rises sharply and distorts, with harmonics. When a transformer is energised, the flux can start with an offset and drive the core far into saturation: the *inrush current* can reach several times the rated current, for several cycles, with a high second harmonic. <!-- verify: inrush up to 5-10 times rated current, high second-harmonic content --> The phasor model cannot show it. Such phenomena, as well as ferroresonance and lightning overvoltages, belong to electromagnetic-transient (EMT) studies, where the core's magnetisation curve is part of the model and the time step is microseconds.

## Toward the grid

The same circuit, with a moving secondary, is the model of the induction motor ([[induction-machine-model]]). The series reactance of a transformer is also the main element of the grid connection of a power plant. In a stability study, the transformer is a constant series reactance with a control on its ratio; the slow dynamics of tap changers, a minute or more per cycle of operation, appear in [[voltage-stability]]. Then [[line-models]] come next in the network.

## Problems

:::problem transformer-short-circuit
:::problem transformer-efficiency-load

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapters 6 and 7.
- A. E. Fitzgerald, C. Kingsley, S. D. Umans, *Electric Machinery*, McGraw-Hill (6th ed., 2003), chapter on transformers. <!-- verify: edition -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- C. P. Steinmetz, "Complex quantities and their use in electrical engineering", *Proceedings of the International Electrical Congress*, Chicago, 1893. <!-- verify: title and venue -->
