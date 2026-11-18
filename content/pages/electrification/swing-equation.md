---
title: The swing equation
type: law
part: electrification
summary: "The equation of motion of a synchronous machine's rotor. Mechanical power in, electrical power out, and the difference accelerates the rotor: the starting point of all power-system dynamics."
prerequisites: [synchronous-machine, rl-circuit]
links:
  - { to: synchronous-machine, type: derives-from, note: the rotor whose motion it describes }
  - { to: rl-circuit, type: related, note: inertia is to frequency what inductance is to current }
  - { to: transient-stability, type: prerequisite-for }
  - { to: small-signal-stability, type: prerequisite-for }
  - { to: interconnection, type: used-in, note: one frequency for the whole grid }
  - { to: low-inertia-grids, type: prerequisite-for }
  - { to: frequency-control, type: prerequisite-for }
equations: [newton-rotation, rotational-power, inertia-constant, swing-equation-si, swing-equation-pu, rocof]
problems: [rocof-loss-of-plant]
---

## Story

A large generator is a heavy steel rotor, often several tens of tonnes, turning at 1500 or 3000 revolutions per minute on a 50 Hz grid. Like any heavy spinning body it resists changes of speed. While the turbine pushes the rotor forward with exactly the power the grid draws from the generator, the speed stays constant. When the two differ, even for a moment, the rotor speeds up or slows down.

The equation that says how fast is called the swing equation, because it describes how a rotor "swings" about its steady position after a disturbance. It is the first equation of power-system dynamics: [[transient-stability]], [[small-signal-stability]] and frequency control are all studies of its solutions. It is Newton's second law, in rotational form, written with the habits of power engineers. The classical treatments are those of Kimbark, of Anderson and Fouad, of Kundur and of Machowski, Bialek and Bumby (see Sources).

## Formalisation

For a rotating mass the law of motion relates the angular acceleration to the net torque. With {{sym:momentOfInertia}} the moment of inertia of the whole shaft (turbine plus rotor), {{sym:torque}} the torque and {{sym:angularSpeed}} the angular speed:

:::equation newton-rotation

Here the subscript m is the mechanical torque of the turbine, which accelerates the rotor, and e is the electromagnetic torque of the generator, which brakes it. The power transmitted by a torque on a shaft turning at {{sym:angularSpeed}} is

:::equation rotational-power

Multiplying {{eq:newton-rotation}} by the speed and using {{eq:rotational-power}} on each side gives the swing equation in SI units, with $P_\mathrm{m}$ the mechanical power from the turbine and $P_\mathrm{e}$ the electrical power delivered to the grid:

:::equation swing-equation-si

The kinetic energy stored in the rotor is $\tfrac12 J\omega^2$. Engineers compare it with the machine's rated apparent power {{sym:apparentPower}}. The ratio is the inertia constant, in seconds:

:::equation inertia-constant

Read it as: the time for which the stored energy could supply the rated power on its own. Typical values are about 2 to 9 s, from compact gas turbines to large steam turbo-generators. <!-- verify: typical H range 2-9 s (brief); Kundur tabulates roughly 2-9 s for thermal and 2-4 s for hydro units -->

### The angle as unknown

What we actually track is not the speed but an angle. Let {{sym:loadAngle}} be the angle of the rotor relative to a reference frame turning at the synchronous angular speed $\omega_s = 2\pi f_s$ (the grid's nominal frequency). While the rotor turns exactly at $\omega_s$, the angle {{sym:loadAngle}} is constant. If the rotor runs faster, it grows. The speed deviation is therefore $\mathrm{d}\delta/\mathrm{d}t = \omega - \omega_s$. Substituting this and {{eq:inertia-constant}} into {{eq:swing-equation-si}}, and working in the neighbourhood of synchronous speed so that $\omega \approx \omega_s$ multiplies the acceleration, gives the form used in practice:

:::equation swing-equation-pu
Power is divided by {{sym:apparentPower}}, so the right-hand side is in per unit of the machine rating. With {{sym:loadAngle}} in radians and time in seconds, a larger {{sym:inertiaConstant}} means a smaller acceleration for the same power imbalance.

:::figure thesis-sm-swing

:::proof Why the approximation near synchronous speed is harmless
Write $\omega = \omega_s + \mathrm{d}\delta/\mathrm{d}t$. In {{eq:swing-equation-si}} the factor $\omega$ multiplies $\mathrm{d}\omega/\mathrm{d}t = \mathrm{d}^2\delta/\mathrm{d}t^2$. Speed deviations in a stable power system stay within a few per cent of $\omega_s$, so $\omega \approx \omega_s$ to that accuracy. With $J = 2HS/\omega_s^2$ from {{eq:inertia-constant}} (evaluated at $\omega_s$), $J\omega_s\,\mathrm{d}^2\delta/\mathrm{d}t^2 = (2HS/\omega_s)\,\mathrm{d}^2\delta/\mathrm{d}t^2 = P_\mathrm{m} - P_\mathrm{e}$. Dividing by {{sym:apparentPower}} gives {{eq:swing-equation-pu}}.
:::

### Reading the equation

Mechanical power comes from the turbine and is almost constant over a few seconds, since the governor and the steam or water valve react slowly. The electrical power $P_\mathrm{e}$ is set by the grid, and depends strongly on {{sym:loadAngle}} through the power-transfer law (see [[power-flow]] and [[transient-stability]]). That coupling is what makes the equation non-trivial: the angle decides the power, and the power decides how the angle moves.

Real machines also experience damping torques, from damper windings and from the load's own response to frequency. A common model adds a term proportional to the speed deviation on the left-hand side, $D\,\mathrm{d}\delta/\mathrm{d}t$, with $D$ a damping coefficient. This term is a model addition, not part of the law: it summarises effects that the pure mechanical picture ignores, and its value is difficult to measure. <!-- verify: damping term D as a standard classical-model addition (Kundur, Machowski) -->

### From one machine to the whole grid

An interconnected grid in which all machines stay in step has one common frequency. Adding the swing equations of all machines, the system behaves as one equivalent rotor with total stored energy $H S$ (the sum over machines, written with a single {{sym:inertiaConstant}} and {{sym:apparentPower}} for the system). If a power imbalance {{sym:powerImbalance}} appears at once, for example when a plant trips, the frequency starts to change at a rate:

:::equation rocof

This is the rate of change of frequency, often abbreviated ROCOF. Its size is set by the imbalance relative to the stored energy. It is the quantity that frequency protection and frequency control have to deal with in the first seconds, before governors have time to act. The worked example below uses it for a real-sized plant loss, and the [[interconnection]] page shows what it means for a whole continent.

### Inertia is to frequency what inductance is to current

Compare the swing equation with the [[rl-circuit]]. There the voltage across an inductor is $u = L\,\mathrm{d}i/\mathrm{d}t$: a voltage imbalance makes the current change, at a rate set by the inductance. Here a power imbalance makes the frequency change, at a rate set by the inertia. Neither the current in an inductor nor the frequency of a grid can jump. Both give the system a memory that buys time for control to act.

## Toward the grid

What the swing equation means for the frequency of a whole grid after the loss of a plant is on [[frequency-stability]].

This role of inertia is the reason that [[low-inertia-grids]] are a concern. Inverter-connected wind, solar and storage have no rotor tied to the grid frequency, so replacing synchronous machines lowers the system's total {{sym:inertiaConstant}}, and the same imbalance produces a faster change of frequency. How the grid then restores the balance is the subject of [[frequency-control]].

## Problems

The loss of a generating plant on a large grid is the typical use of {{eq:rocof}}:

:::problem rocof-loss-of-plant

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 3 (synchronous machine) and chapter 13 (rotor angle stability).
- P. M. Anderson, A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977; 2nd ed., IEEE Press / Wiley, 2003.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics: Stability and Control*, 2nd ed., Wiley, 2008.
- E. W. Kimbark, *Power System Stability*, vol. 1, Wiley, 1948.
