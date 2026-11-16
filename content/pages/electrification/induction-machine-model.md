---
title: Induction machine models
type: method
part: electrification
summary: "The induction motor seen as a transformer with a variable load resistance gives its torque-slip curve in one line. Its maximum torque falls with the square of the voltage, which is why motors stall after a voltage dip."
prerequisites: [induction-motor, phasors]
links:
  - { to: induction-motor, type: generalises, note: the circuit model of the machine described on that page }
  - { to: transformer-model, type: related, note: the same equivalent circuit, with a moving secondary }
  - { to: load-models, type: prerequisite-for, note: motors are the dynamic part of a load }
  - { to: voltage-stability, type: explains, note: stalling motors and delayed voltage recovery }
  - { to: park-transform, type: derives-from, note: the dq model uses the same frame }
  - { to: wind-power, type: prerequisite-for, note: doubly-fed generators are induction machines with a converter on the rotor }
  - { to: synchronous-machine-model, type: related, note: the same dq structure, with no field winding }
equations: [induction-torque, breakdown-slip, breakdown-torque]
problems: [induction-motor-stall]
---

## Story

**Steinmetz's circuit.** The induction motor was invented in the 1880s, by Ferraris and Tesla, and its working was soon understood through the analogy with the transformer: a stator winding that carries the supply, and a rotor winding in which currents are induced. C. P. Steinmetz, who introduced the complex-number method for AC in 1893, drew the equivalent circuit of the machine in the 1890s. <!-- verify: Steinmetz's induction motor equivalent circuit in the 1890s, publication (Trans. AIEE 1897?) --> The circuit, with a resistance that depends on the speed, is still the one in the textbooks.

**Why it matters for the grid.** Induction motors drive pumps, fans, compressors and the air conditioners that a large share of the load of many networks consists of. They are not a passive resistance: they have a speed, and can stop. That behaviour is why an accurate load model matters, see [[load-models]].

## Formalisation

**The equivalent circuit.** Per phase, the machine is a transformer with a stator branch (resistance and leakage reactance), a magnetising branch in parallel, and a rotor branch. In the rotor branch, the only element that depends on the speed is the resistance, which appears as $R_2/s$, where {{sym:slip}} is the slip defined in {{eq:slip}}. The reason: the rotor sees the field at the slip frequency, and the electrical power crossing the air gap, $R_2 I^2/s$, includes the rotor's heating ($R_2 I^2$) and the mechanical power (the rest). Write the load resistance of a transformer as $R_2/s$ and you have the mechanical power in it.

:::figure fig-induction-circuit

**The torque.** Neglect the stator resistance and the magnetising branch, a good approximation for the shape of the curve if not for exact values, and the torque follows from the current in the rotor branch and the power across the air gap, divided by the synchronous speed:

:::equation induction-torque

with {{sym:torque}} the torque, {{sym:voltageRms}} the phase voltage, $R_2$ the rotor resistance seen from the stator, $X$ the total leakage reactance and $\omega_\mathrm{s}$ the synchronous angular speed of {{eq:synchronous-speed}}. Plotted against slip it gives the curve of the figure:

:::figure fig-torque-slip

Four features of the curve matter:

- *Zero at synchronous speed* ($s = 0$): no relative motion, no induced current, no torque.
- *Stable operation at low slip*: near full load the slip is a few per cent, and the torque is nearly proportional to the slip. If the load increases, the speed falls, the slip grows and the torque grows to match.
- *The peak*, the breakdown torque, at the slip

:::equation breakdown-slip

and with the value

:::equation breakdown-torque

- *Starting* ($s = 1$): torque is finite, often 1.5 to 2.5 times the rated torque for a standard cage motor, and the current is five to eight times rated. <!-- verify: typical starting torque and current ratios for cage motors (IEC 60034-12 design classes) -->

Above the peak the slope is the other way. If the load torque rises past the peak, the speed falls, the torque falls with it, and the motor decelerates to standstill: it *stalls*.

**Breakdown torque goes as $U^2$.** The breakdown torque is independent of the rotor resistance, which only moves the peak along the slip axis, and proportional to the square of the voltage. A dip of the voltage to 70 % of its value leaves about half of the breakdown torque. A motor that was running at 60 % of its breakdown torque then is above the peak, and, as the voltage returns, finds a torque too small to accelerate its load. It stalls, and a stalled motor draws five to seven times its normal current at a very low power factor, which holds the voltage down.

**Stalling, and the grid.** Where many motors of the same kind are connected, a fault that depresses the voltage for a short time can stall many of them at once. The stalled motors draw a large reactive current, and the voltage cannot recover after the fault is cleared. The phenomenon is called *fault-induced delayed voltage recovery* (FIDVR), and was observed in networks with a large share of small single-phase air-conditioner compressors, which stall within a few cycles of a dip. <!-- verify: FIDVR definition and the role of residential air-conditioner compressors (reports from US utilities, e.g. Southern California Edison and NERC FIDVR reports of the 2000s-2010s) --> The remedy is in the protection of the motors, tripping the stalled ones, and in the models: a static load model keeps drawing its power at the same impedance and never stalls, so a network study with it misses the event. This is why dynamic motor models are part of the standard composite load model. <!-- verify: composite load model with a motor fraction (WECC composite load model); name and structure -->

### The dq model and its orders

The same change of variables as for the synchronous machine, [[park-transform]], applies to the stator and the rotor windings of an induction machine. With no field winding, both are short-circuited windings and the model is simpler to write:

- *Fifth order*: the stator fluxes in d and q, the rotor fluxes in d and q, and the rotor speed. The full model, as the order 8 of the [[synchronous-machine-model]] is for the synchronous machine. It keeps the stator and rotor electrical transients.
- *Third order*: the stator fluxes are made algebraic, a singular perturbation as in [[machine-model-orders]]. The rotor fluxes (as one complex voltage behind a transient reactance) and the speed remain. This is the model of phasor-domain stability programs.
- *First order*: both electrical states are algebraic and only the mechanical equation remains, the torque being given by the steady-state circuit above, with the voltage and the slip at the instant considered. The model shows the stall and the restart of a motor: the speed $\omega$ changes slowly enough, of the order of 0.1 to 1 s, for the electrical part to be treated as in equilibrium. It does not show the current surge at the first instant of a dip. <!-- verify: typical mechanical time constants of motor plus load of 0.1 to 1 s and the claim about the first-order model's limitation -->

As for the synchronous machine, the choice follows the time scale and the network model: the third-order model goes with a phasor network, the fifth with an electromagnetic-transient one.

**Doubly-fed generators.** Wind turbines often use a *doubly-fed induction generator* (DFIG), a wound-rotor induction machine whose rotor is fed through a converter. The stator is connected directly to the grid and the rotor voltage is controlled in the dq frame: the same equations, with an applied rotor voltage that is no longer zero. See [[wind-power]]. The converter lets the machine run at a speed away from synchronism and gives it the voltage and current control a plain cage motor lacks.

## Toward the grid

Motors take something like half or more of the electricity used in industry. <!-- verify: share of electricity used by electric motors in industry, an IEA estimate (about two thirds) --> They are the dynamic part of the load that the operator wants to know when asking whether a voltage dip is survivable: [[voltage-stability]] shows what happens when the load, stalled motors included, asks the network for more than it can give. In planning, a motor's breakdown torque, its inertia and its load curve decide the voltage dip it will ride through. The model on this page, with the torque curve and a few dozen lines of code, reproduces the stall.

## Problems

:::problem induction-motor-stall

## Sources

- C. P. Steinmetz, "Theory and calculation of alternating current phenomena", 1897 and later editions. <!-- verify: the Steinmetz reference and its date -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapters 3 and 7.
- P. C. Krause, O. Wasynczuk, S. D. Sudhoff, *Analysis of Electric Machinery and Drive Systems*, 2nd ed., Wiley-IEEE Press, 2002. <!-- verify: edition and year -->
- IEEE Task Force on Load Representation for Dynamic Performance, "Load representation for dynamic performance analysis", *IEEE Trans. Power Systems* 8 (1993).
- T. Van Cutsem, C. Vournas, *Voltage Stability of Electric Power Systems*, Springer, 1998.
