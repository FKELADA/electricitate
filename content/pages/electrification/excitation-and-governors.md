---
title: Excitation systems, stabilisers and governors
type: device
part: electrification
summary: "A generator is more than its rotor: an exciter and voltage regulator set its voltage, a stabiliser damps its swings, and a governor sets its power. Each helps and each can hurt, depending on the speed at which it acts."
prerequisites: [synchronous-machine-model, small-signal-stability]
links:
  - { to: synchronous-machine-model, type: derives-from, note: the exciter drives the machine's field winding }
  - { to: small-signal-stability, type: explains, note: AVR and PSS shape the damping of the electromechanical modes }
  - { to: frequency-stability, type: used-in, note: governors are the first line of defence after a loss of generation }
  - { to: frequency-control, type: prerequisite-for, note: primary control is governor droop }
  - { to: machine-model-orders, type: related, note: controllers keep their states in every machine model }
  - { to: swing-equation, type: related }
  - { to: transient-stability, type: used-in, note: a fast exciter raises the synchronising torque during the first swing }
  - { to: low-inertia-grids, type: related, note: converters now provide some of these functions }
equations: [avr-model, governor-droop, damping-torque]
problems: [droop-sharing]
---

## Story

**Exciters.** The field winding of a generator needs direct current, a few thousand amperes for a large unit. The first machines took it from a small DC generator on the same shaft, a *DC exciter*. These were slow, with brushes and commutators to maintain. In the middle of the twentieth century, *AC exciters* replaced them: a small alternator on the shaft, whose output is rectified, sometimes in rotating diodes without brushes. Later, *static exciters* took the power from the generator's own terminals through a transformer and thyristor rectifiers, with no rotating part and a response time of a few hundredths of a second. <!-- verify: sequence and approximate dates of DC, AC (brushless) and static exciters; IEEE 421.5 classes DC, AC and ST -->

**A standard for the models.** The three families are described by block diagrams in IEEE Std 421.5, first issued as a recommended practice in 1981 and revised in 1992, 2005 and 2016. <!-- verify: IEEE Std 421.5 edition years --> A study picks the model that matches the plant; the simplest is the one below.

**The paradox of the fast exciter.** In 1952, W. G. Heffron and R. A. Phillips linearised a machine with a voltage regulator and found a set of constants (K1 to K6) that relate the electrical torque to the angle and to the flux. <!-- verify: Heffron and Phillips, AIEE 1952, "Effect of a modern amplidyne voltage regulator on underexcited operation of large turbine generators" --> In 1969, F. P. deMello and C. Concordia explained the paradox: a fast regulator with a high gain *raises* the synchronising torque, so that the machine holds on better after a large disturbance, but it can *reduce the damping torque* until it becomes negative, and the oscillations grow. They proposed to add a signal to the regulator to restore the damping: the *power system stabiliser* (PSS). <!-- verify: deMello & Concordia, IEEE Trans. PAS 88 (1969), pp. 316-329 -->

## Formalisation

**The voltage regulator.** The AVR (automatic voltage regulator) compares the terminal voltage with a reference, amplifies the error and feeds the exciter. The simplest model, a static exciter of the reduced IEEE ST1A type, is a first-order lag with a high gain:

:::equation avr-model

With {{sym:avrGain}} of 100 to 400 and a time constant of a few hundredths of a second, the terminal voltage stays within a fraction of a percent of the reference. The model has limits that are not drawn: the exciter's ceiling voltage (a few times rated), which a large disturbance reaches at once, and the minimum, which bounds the field voltage below.

:::figure thesis-sm-avr

**Synchronising and damping torque.** After a small disturbance the electrical power of a machine changes by a component in phase with the angle, which pulls the rotor back, and a component in phase with the speed, which damps it. This is the view of Heffron and Phillips and of deMello and Concordia:

:::equation damping-torque

The synchronising coefficient {{sym:synchronizingCoefficient}} sets the frequency of the oscillation, and the damping coefficient {{sym:dampingCoefficient}} the damping ratio, see {{eq:electromechanical-damping}} and {{eq:electromechanical-mode}}. With a constant field flux (the classical model) there is only the first term: the machine is an undamped spring, plus whatever the dampers provide. The fast AVR, by holding the voltage up when the angle grows, adds electrical power in step with the angle, so that {{sym:synchronizingCoefficient}} grows, but the delays of the field and the exciter put it out of phase with the speed, and the damping part becomes negative. The effect is largest for a heavily loaded machine connected to a weak network by a long line. <!-- verify: that negative damping from a high-gain AVR is largest for heavy load and weak connections (deMello & Concordia; Kundur ch. 12) -->

:::figure fig-avr-pss-loop

**The stabiliser.** The PSS takes a measure of the rotor's speed (or of the accelerating power, or of the frequency), passes it through a *washout* filter (a high-pass that removes the steady value, so that the stabiliser acts only on oscillations), then through one or two *phase-lead* stages that compensate the lag of the exciter and the field, and a gain. The output is added to the AVR's input. It thus creates an electrical torque in phase with the speed, positive damping, at the frequency of the modes of interest, 0.2 to 2 Hz. The standard multi-band model of IEEE Std 421.5, the PSS2B, uses two inputs (speed and power) and several filter bands to cover local and inter-area modes. <!-- verify: PSS2B structure, its two inputs and its filter bands, in IEEE 421.5-2005 --> Setting the lead needs a model of the machine, the exciter and the network at the mode's frequency, or a field test, and a badly tuned stabiliser can do harm: too little lead gives no damping, too much lag hurts the synchronising torque.

:::figure thesis-sm-pss

**Limiters.** A regulator that kept the voltage whatever happened would burn the field winding or push the machine out of step. *Over-excitation limiters* reduce the field current after a delay, when it exceeds the thermal limit of the winding. *Under-excitation limiters* stop the field from being reduced beyond the point at which the machine would lose synchronism or its end region would overheat. They act in the seconds to minutes after a disturbance and are central to the voltage-stability studies, in which the over-excitation limiter, by taking away the machine's voltage support, is often the event that triggers a collapse. <!-- verify: over-excitation limiter action as a trigger of voltage instability (Van Cutsem & Vournas 1998; Kundur ch. 14) -->

### Governors

**Droop.** The governor measures the speed and adjusts the valve of the turbine, steam, water or gas. A governor that held the speed exactly (*isochronous*) would, in a grid with several machines, fight with the others, each trying to impose its speed. So the governors are given a *droop*: the speed falls slightly as the output rises.

:::equation governor-droop

A droop of 5 % means that a 5 % fall in frequency, 2.5 Hz at 50 Hz, would take the unit from no load to full load. Every unit under droop control shares a change of load in proportion to its rating divided by its droop, with no communication between them: this is *primary control*, and the sum of these droops, with the load's own response, is the network characteristic of [[frequency-stability]]. After primary control, the frequency has not returned to its nominal value; secondary control, a slower loop from the operator, does that, see [[frequency-control]].

:::figure thesis-sm-governor

**Steam, hydro, gas.** The turbine dictates the speed at which the governor can act.

- *Steam* turbines: the valves act on steam that is stored in the boiler, headers and reheater, and the high-pressure stage responds at once while the reheater adds a lag of several seconds to the low-pressure stages. The power response to a valve step is a fast jump followed by a slow rise.
- *Hydro* turbines: the water in the penstock has inertia. Opening the gate to increase power first *reduces* the power for a moment, because the water pressure at the turbine falls before the flow accelerates. This *non-minimum-phase* response is why the hydro governor uses a *temporary* (transient) droop, large and fast-fading, in addition to the permanent one: it prevents the governor from over-correcting while the water catches up. <!-- verify: temporary droop of the order of 0.3-1.0 pu with a reset time of several seconds (Kundur ch. 3, 9) -->
- *Gas* turbines: the models in the standard libraries combine a speed governor, a temperature limiter (the machine reduces its fuel above its exhaust temperature limit) and an acceleration limiter. At low ambient temperature, the limits are slack; at high temperature the output is capped, and the unit cannot always deliver the primary reserve expected of it. <!-- verify: this description of gas turbine temperature-limited response; typical gas turbine models (Rowen 1983) -->

The governor loop is much slower than the exciter loop, with time constants from seconds to tens of seconds. It acts on the speed deviation, where the AVR acts on the voltage, and the two loops interact little; that is the reason they appear in two separate blocks of the machine model.

## Toward the grid

Whenever a generator is replaced by an inverter-based source, the functions on this page must be re-created by control. Voltage regulation, damping of oscillations and frequency response are now defined as requirements in grid codes, and a converter delivers them by software: see [[low-inertia-grids]] and [[grid-following-forming]]. For a synchronous machine the same functions are the states of the machine model that [[machine-model-orders]] leaves intact in every reduction. Their parameters, not the rotor's, are often what decides the damping of a network's electromechanical modes, see [[small-signal-stability]]. The primary control of this page is the first stage of the frequency response studied in [[frequency-stability]].

## Problems

:::problem droop-sharing

## Sources

- W. G. Heffron, R. A. Phillips, "Effect of a modern amplidyne voltage regulator on underexcited operation of large turbine generators", *AIEE Transactions* 71 (1952). <!-- verify: title, volume, year -->
- F. P. deMello, C. Concordia, "Concepts of synchronous machine stability as affected by excitation control", *IEEE Transactions on Power Apparatus and Systems* 88 (1969).
- IEEE Std 421.5, *Recommended Practice for Excitation System Models for Power System Stability Studies*, 1981 (revised 1992, 2005, 2016).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapters 8, 9 and 12.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
