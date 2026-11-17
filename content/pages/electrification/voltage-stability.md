---
title: Voltage stability
type: concept
part: electrification
summary: A load fed through a reactance can only draw so much power. Past the tip of the P–V "nose" no operating point exists, and the voltage collapses, often while it still looks normal.
prerequisites: [power-flow, transmission-lines]
links:
  - { to: stability-classification, type: special-case-of }
  - { to: load-models, type: derives-from, note: the load's response to voltage decides the margin }
  - { to: voltage-control, type: related, note: reactive reserves and tap changers }
  - { to: transformer-model, type: related, note: on-load tap changers }
  - { to: induction-machine-model, type: related, note: motor stalling }
  - { to: power-flow, type: derives-from }
  - { to: transmission-lines, type: related }
  - { to: major-blackouts, type: explains }
  - { to: iberian-blackout-2025, type: related, note: the opposite problem, overvoltage }
  - { to: frequency-stability, type: contemporary-of }
equations: [nose-curve, maximum-loadability]
problems: [nose-curve-limit]
labs: [pv-curve]
---

## Story

**A quiet kind of failure.** In a rotor-angle problem the machines drift apart and the signs are visible within a second. A voltage collapse is slower and stranger. The voltage sags a little, the loads react by drawing more current to keep their power, the sag deepens, and after seconds or minutes a whole region is at a fraction of its normal voltage. No short circuit is needed to start it: a line trip or a rising load will do.

**The incidents.** The problem moved from curiosity to a design criterion through a series of events. Classic cases are France on 19 December 1978 and again on 12 January 1987 (the west of the country), Sweden on 27 December 1983, and Tokyo on 23 July 1987. <!-- verify: dates and locations of the four incidents (France 19 Dec 1978 and 12 Jan 1987, Sweden 27 Dec 1983, Tokyo 23 Jul 1987); do not quote durations or megawatts without checking Kundur ch. 14 and Van Cutsem and Vournas --> In each of them a heavily loaded grid, a loss of equipment and a shortage of reactive power combined, and operators lost the voltage faster than they could restore it. Since then, utilities that plan their networks for the voltage margin, and not only for the thermal limits of lines, have been the norm rather than the exception. <!-- verify: statement that voltage margins became a standard planning criterion after these events -->

## Formalisation

**The mechanism in one circuit.** Take the simplest picture: a source of fixed phase voltage $U_1$ behind a reactance $X$ feeding a load of power $P$ at unity power factor. The voltage $U_2$ at the load is found from

:::figure fig-two-bus-load

:::equation nose-curve

Plot $U_2$ against $P$ and you get a curve shaped like a nose: for a small load there are two solutions, a high voltage (the normal operating point) and a low one (a theoretical solution at huge current that no one wants); as the load grows they approach and merge at the tip. Beyond the tip there is no solution at all: the network cannot deliver that power at any voltage.

:::figure fig-nose-curve

**The tip.** Maximising the delivered power gives the maximum loadability:

:::equation maximum-loadability

At the tip the voltage is $U_1/\sqrt{2}$, about 71 % of the source voltage. The maximum is only half of what the same reactance can carry between two ends held at the same voltage, because the far end is not held; the load pulls its own voltage down as it draws more.

**Why the collapse is a dynamic process.** The curve is a static picture. What drives the system along it is the load that tries to restore its power. Think of a constant-power load (a motor held at its speed, a thermostat-controlled heater, a load behind a transformer with a tap changer): when the voltage falls the current rises to keep $P$ constant, which increases the drop in the reactance, which lowers the voltage again. On the stable (upper) branch this feedback converges. At the tip the feedback has no fixed point left, and the voltage runs away. A load that follows the voltage as a constant impedance, in contrast, relaxes its power as the voltage falls and never reaches such a collapse. So the **load model decides the margin** more than most engineers expect: see [[load-models]].

**The margin.** The distance, in megawatts or per cent, between the present load and the tip is the loadability margin. It is computed by raising the load step by step, in a continuation of power-flow solutions, until the Jacobian becomes singular: the P–V curve for a real network. The Q–V curve is its companion: the reactive power that a fictitious compensator at a bus must inject to hold a chosen voltage. The bottom of the Q–V curve gives the reactive-power margin: the amount of extra reactive support available before the bus loses its operating point. <!-- verify: definitions of P-V and Q-V margins as used by utilities (e.g. Kundur ch. 14; Van Cutsem and Vournas 1998) -->

**Power factor and compensation.** A lagging load (inductive, the usual case) needs reactive power as well, which increases the current and the drop, and brings the tip earlier, at a lower load than the unity-power-factor result of {{eq:maximum-loadability}}. Shunt capacitors, in contrast, supply the reactive power locally and move the tip to a higher load. The trap is that the tip then lies at a voltage that looks normal: with strong compensation the voltage may stay near its nominal value up to a point very close to the nose, and then collapse with little warning. A voltage reading alone is therefore a poor indicator of the margin. Capacitors also give less reactive power as the voltage falls, since their output goes with the square of the voltage: they help least when needed most.

:::proof A numeric feel for the nose
Take a source of $U_1 = 1$ per unit and a reactance $X$ such that $3U_1^2/X = 1$ per unit of power. The tip is at $P_\mathrm{max} = 0.5$ and $U_2 = 0.71$. At half of that load, $P = 0.25$, the two solutions of the nose-curve equation give a high voltage near 0.97 and a low one near 0.26. The high solution is close to nominal, which is why operators see nothing wrong until the margin is almost gone. (Values rounded; the lab below lets you check them.)
:::

### Short term and long term

Two time scales are distinguished in the classification. <!-- verify: Kundur 2004 definitions of short-term (seconds) and long-term (minutes) voltage stability -->

**Short-term** (a few seconds): fast-acting loads that restore their power at once or stall when the voltage drops. Induction motors, whose breakdown torque falls with the square of the voltage ([[induction-machine-model]]), may slow down and draw a large current, which deepens the dip. Air-conditioner compressors are a known case. Converter-based loads and the terminals of HVDC links with line-commutated converters, which need a strong AC voltage, belong here too. The model needs the dynamics of the motors and of the converters; the study is a time-domain simulation.

**Long-term** (many minutes): slow restoring mechanisms. The on-load tap changers of distribution transformers raise the secondary voltage in steps with a delay of tens of seconds ([[transformer-model]]), which restores the load's voltage but increases the demand on the transmission side. Thermostats bring a load back to its energy need after a drop. Generators held by their over-excitation limiters (OEL), which protect the field winding after a minute or so of high current, lose their voltage control at once and add to the loss of reactive power. The study can be done with static methods (power-flow continuation) or with a long-term simulation.

### Countermeasures

- **Reactive reserves** close to the loads: synchronous machines held below their limits, synchronous condensers, static var compensators and STATCOMs. What counts is reserve that remains *available* at the moment of need, not total capacity: see [[voltage-control]].
- **Tap-changer blocking** (or a reversal) when the transmission voltage is low, so that the distribution transformers stop dragging the system down.
- **Under-voltage load shedding** as the last line: a controlled loss of some load saves the rest, in the same logic as under-frequency shedding in [[frequency-stability]].
- **Margin monitoring** and operating limits derived from the margin, with a few per cent of safety. <!-- verify: typical margin figures in operating rules; omit numbers if not sourced -->

## Lab

:::lab pv-curve

## Toward the grid

The same physics works in reverse. At light load, long lines and especially cables produce more reactive power than they consume ([[transmission-lines]]), and the voltage rises. Without enough absorption (reactors, machines operating under-excited) it can exceed the insulation limits and trip equipment, which is a stability problem too: the case of the Iberian blackout of 28 April 2025 is discussed in [[iberian-blackout-2025]]. Voltage stability and rotor-angle stability meet when low voltages cut the power that generators can deliver, so that a collapse can end in loss of synchronism: see [[stability-classification]] and [[transient-stability]].

With inverter-based generation the reactive support moves from machines to converters, whose current limit holds them back during faults and sags; the margin has to be studied with their controls in the model.

## Problems

:::problem nose-curve-limit

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 14.
- T. Van Cutsem, C. Vournas, *Voltage Stability of Electric Power Systems*, Kluwer, 1998.
- P. Kundur et al. (IEEE/CIGRE Joint Task Force), "Definition and classification of power system stability", *IEEE Transactions on Power Systems*, 19(3), 2004.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- IEEE Task Force on Load Representation for Dynamic Performance, "Load representation for dynamic performance analysis", *IEEE Transactions on Power Systems*, 8(2), 1993. <!-- verify: issue number and page range -->
