---
title: Load models
type: method
part: electrification
summary: How the demand of millions of devices reacts to voltage and frequency. The weakest link of stability studies, because the load changes by the hour and nobody measures it everywhere.
prerequisites: [power-flow, induction-motor]
links:
  - { to: induction-machine-model, type: derives-from, note: motors are the dynamic part of the load }
  - { to: voltage-stability, type: prerequisite-for, note: the load's response to voltage decides whether the voltage holds }
  - { to: power-flow, type: used-in, note: static load is the P and Q at each bus }
  - { to: induction-motor, type: derives-from }
  - { to: frequency-stability, type: related, note: load damping, the frequency dependence of the load }
  - { to: converters, type: related, note: power-electronic loads behave as constant power }
  - { to: transformer-model, type: related, note: on-load tap changers restore the voltage seen by the load }
equations: [exponential-load, zip-load]
problems: [load-voltage-dip]
labs: [pv-curve]
---

## Story

**The part nobody designs.** A generator has a nameplate, a test report and an engineer who knows it. A load is thousands of unknown devices: heaters, lights, motors, electronic power supplies, in proportions that change with the hour, the season and the weather. A power system study needs one equation for what happens at a bus when the voltage drops, and nobody can read it from a datasheet.

**Why it became a concern.** For a long time, the usual practice was to represent the load as constant power for power flow and as constant impedance for dynamic studies, simple assumptions that gave conservative or at least manageable results in the studies of the time. <!-- verify: historical practice of constant-impedance load in transient stability programs; the IEEE Task Force 1993 paper discusses it --> From the 1980s, voltage collapse incidents (France in 1978 and 1987, Sweden in 1983, Tokyo in 1987) showed that the answer depends on the load's behaviour. <!-- verify: dates and places as in the standard list of voltage-collapse incidents (Van Cutsem & Vournas 1998, chap. 1) --> The IEEE Task Force on Load Representation for Dynamic Performance published recommendations in 1993 and standard models in 1995, and Karlsson and Hill proposed in 1994 an exponential recovery model. <!-- verify: IEEE TF Trans. Power Syst. 8 (1993), 1995 paper; Karlsson & Hill, IEEE Trans. Power Syst. 9 (1994) --> From the 2000s, large utilities, notably in the western United States, developed *composite* load models, with a motor part and an electronic part. <!-- verify: WECC composite load model, development in the 2000s (first versions about 2002-2012) -->

## Formalisation

### Static models

**What static means.** A static load follows the voltage at once: its power is an algebraic function of the voltage {{sym:voltageRms}} (and frequency), with no state of its own. The most common form is the exponential model:

:::equation exponential-load

with $P_0$ the power at the reference voltage $U_0$ (generally the voltage before the disturbance), and the exponent {{sym:loadVoltageExponent}}. The same form, with another exponent, is used for reactive power. Three cases are easy to remember:

- $\alpha = 2$: *constant impedance*. A resistive heater: halve the voltage and the power falls to a quarter.
- $\alpha = 1$: *constant current*.
- $\alpha = 0$: *constant power*. Regulated devices, as the load seen through a tap changer or a converter.

:::figure fig-load-characteristics

A real mix is in between, with measured exponents for active power of about 0.5 to 1.8 for residential load, and larger for reactive power, 2 to 6, from the magnetising currents of motors and transformers. <!-- verify: exponent ranges quoted in the equation note (IEEE TF 1993 / Kundur) -->

**ZIP.** Instead of one exponent, the ZIP model sums the three pure cases, weighted by shares {{sym:zipShare}} that add to 1:

:::equation zip-load

with $\kappa_\mathrm{Z}$, $\kappa_\mathrm{I}$ and $\kappa_\mathrm{P}$ the constant-impedance, constant-current and constant-power shares. The model is a polynomial in the voltage, handy for fitting, and the shares have a meaning. Its weakness is at low voltage: a constant-power part keeps drawing the same power as the voltage falls, which requires an ever larger current, and a real device would have tripped long before. Programs switch to a constant-impedance form below a threshold voltage, often about 0.7 pu. <!-- verify: typical switching voltage below which constant-power parts become constant impedance, 0.6-0.8 pu --> The same is done for [[power-flow]], where a constant-power load makes the equations lose their solution at the nose of the P-V curve.

**Frequency.** A static model can also include a factor $(1+k_f\,\Delta f)$, with $k_f$ of the order of 0 to 3 for active power; this is the load damping of the swing equation, for [[frequency-stability]].

### Dynamic models

**Motors.** About 60 % of the electrical energy of a large grid goes to motors, in industry, in air conditioners and in pumps. <!-- verify: share of motor load in electricity consumption, often quoted about 60-70 % of industrial consumption; the figure for the whole grid is to be sourced --> An induction motor holds its speed with the slip, and when the voltage drops its maximum torque, which scales with the voltage squared, can fall below the load torque: it slows down, draws a large reactive current, and may stall ([[induction-machine-model]]). A motor load is therefore modelled with its equivalent circuit and mechanical equation, with a small number of states: the rotor speed and, in a detailed model, the fluxes.

**Exponential recovery.** Many loads are restored after a voltage change: thermostats and heaters keep running until the temperature is right, and the tap changers of the distribution transformers bring the voltage back to the load. The load's power then falls with the voltage, and recovers, with a time constant of tens of seconds to minutes. The Karlsson and Hill model describes this recovery by a state variable that relaxes towards a steady-state characteristic with a time constant $T_\mathrm{p}$, and a transient characteristic that follows the voltage at once. <!-- verify: the structure of the Karlsson-Hill model: transient and steady-state exponents with a recovery time constant --> The point is that after the first moments the load returns to its pre-disturbance power at a *lower* voltage, and so the load can drive the voltage down further.

### Composite models

**Several loads at one bus.** A substation feeds a mix: motors of several types, electronic devices, resistive load, and the distribution feeders with their own impedance and voltage regulation. A composite load model puts them in parallel behind an equivalent feeder impedance. The WECC composite load model, developed from the 2000s for the western North American grid, combines motors (three-phase and single-phase air conditioners, with stalling and restarting), an electronic part, and a static part. <!-- verify: WECC composite load model components: motors A-D, electronic, static; development period --> It was designed to reproduce *fault-induced delayed voltage recovery*, the slow recovery of voltage after a fault caused by the stalling of air-conditioner compressors. <!-- verify: FIDVR as the driver of the WECC composite model -->

### Power-electronic loads

**Constant power, and more.** LED lights, computers, heat pumps and electric-vehicle chargers have a converter between the grid and the load. A regulated converter keeps its output power fixed as the voltage varies: seen from the grid, it is a constant-power load, $\alpha = 0$, the least favourable for voltage stability, at least until its own protection trips. Its fast control can also make it ride through a dip, or disconnect all at once, and the exact behaviour depends on the device. The share of such loads is growing, so that the load of the next decades is not that of the studies from the 1990s.

## Toward the grid

**The weakest link.** Of all the components of a study, the load model is the one with the greatest uncertainty: no manufacturer tests it, the composition changes with the hour and the season, and the parameters have to be inferred from measurements of disturbances. Two studies with identical networks and generators can give different answers if the loads are different, and in the worst case an optimistic load model leads to a margin that is not there. This is why operators tend to use conservative load models for the stability limits, and why research on measurement-based and aggregated load identification continues.

For [[voltage-stability]], the load model is the second half of the problem: the network supplies the power that the voltage allows ([[line-models]], [[transformer-model]]), and the load asks for what its characteristic demands. The operating point is where they meet, and the lab below shows how it disappears.

:::lab pv-curve

## Problems

:::problem load-voltage-dip

## Sources

- IEEE Task Force on Load Representation for Dynamic Performance, "Load representation for dynamic performance analysis", *IEEE Transactions on Power Systems* 8 (1993).
- IEEE Task Force on Load Representation for Dynamic Performance, "Standard load models for power flow and dynamic performance simulation", *IEEE Transactions on Power Systems* 10 (1995). <!-- verify: volume 10, 1995 -->
- D. Karlsson, D. J. Hill, "Modelling and identification of nonlinear dynamic loads in power systems", *IEEE Transactions on Power Systems* 9 (1994). <!-- verify: title -->
- T. Van Cutsem, C. Vournas, *Voltage Stability of Electric Power Systems*, Kluwer, 1998.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 7.
