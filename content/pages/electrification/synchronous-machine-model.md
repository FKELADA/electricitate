---
title: Synchronous machine models
type: method
part: electrification
summary: "The full model of a synchronous generator in the rotor's frame: stator and rotor circuits, eight states, and the handful of reactances and time constants that a short-circuit test reads off. What each reactance is for."
prerequisites: [park-transform, synchronous-machine]
links:
  - { to: park-transform, type: derives-from, note: the equations are written in the rotor's dq frame }
  - { to: synchronous-machine, type: generalises, note: the phasor machine of the basic page is its steady state }
  - { to: machine-model-orders, type: prerequisite-for, note: the lower orders are reductions of this one }
  - { to: per-unit-system, type: related, note: parameters are quoted in per unit on the machine's rating }
  - { to: swing-equation, type: related, note: the mechanical part of the eight states }
  - { to: transient-stability, type: used-in }
  - { to: excitation-and-governors, type: prerequisite-for, note: the exciter drives the field winding of this model }
  - { to: protection, type: used-in, note: breaker duty and relay settings use the subtransient reactance }
equations: [park-voltage-equations, electromagnetic-torque-dq, synchronous-machine-phasor, transient-time-constant, sudden-short-circuit]
problems: [generator-short-circuit]
---

## Story

**One machine, many windings.** A large generator is not one coil in a magnetic field. The stator carries three phase windings. On the rotor there is the field winding, fed with direct current by the exciter, and the damper (or amortisseur) windings: copper bars in the pole faces, joined at the ends, or in a round rotor the solid iron body and its wedges, in which eddy currents flow. Every one of these circuits is magnetically coupled to the others, and the couplings change as the rotor turns.

**From Park to the standards.** The change of variables of [[park-transform]] (1929) made the couplings constant by looking at the stator from the rotor. After Park, Concordia's book of 1951 and the Doherty and Nickle papers of 1926 to 1930 gave the machine its reactances and time constants, the vocabulary still used on nameplates and in grid codes. <!-- verify: Doherty and Nickle AIEE papers 1926-1930 and Concordia 1951 as the source of the transient and subtransient reactance vocabulary --> Later, IEEE Std 1110 collected the modelling practice into a guide that says which parameters to measure and which model structure to choose. <!-- verify: IEEE Std 1110 editions (2002, 2019) and its scope -->

## Formalisation

**The full model.** In the rotor's frame, with the generator sign convention, the stator voltage equations are

:::equation park-voltage-equations

Two kinds of term appear. The derivatives of the stator fluxes are the *transformer voltages*: the stator "transients". The products of the speed {{sym:angularSpeed}} and a flux are the *speed voltages*: the EMF of the rotation, which is where energy is converted.

The fluxes are linear combinations of currents. In words: the d-axis stator flux is made by the stator's own d current (with the inductance $L_\mathrm{d}$), and by the field and the d-axis damper currents, which both link it through a common mutual inductance. The q-axis stator flux is made by the stator's q current and by the q-axis damper currents. There is no field winding on the q axis. Each rotor circuit then has its own voltage equation, a resistance, a flux derivative and, for the field only, the exciter voltage {{sym:fieldVoltage}}.

**Counting the states.** One flux for each stator axis (2), the field (1), the d-axis damper (1), and one or two q-axis dampers (1 or 2), make five or six flux states. Add the speed deviation and the rotor angle, the two states of the [[swing-equation]], and the model has seven or eight states. The usual full model, eight states, has a field winding, one d damper and two q dampers (one for the round rotor's deep eddy currents, one for the surface ones). The torque that couples the electrical part to the mechanical one is

:::figure thesis-sm-dq-circuits

:::equation electromagnetic-torque-dq

the product of a flux in one axis and the current in the other. <!-- verify: the exact damper circuits (one d, two q) in the "full" model follow IEEE 1110 model 2.2 for round-rotor and 2.1 for salient-pole machines -->

**Saturation.** All this assumes a linear magnetic circuit. Real iron saturates: the d-axis magnetising inductance falls as the flux grows, noticeably above rated voltage. The usual treatment keeps the linear model and multiplies the mutual flux by a saturation factor read from the open-circuit characteristic. The q axis, with its larger air gap, saturates less, and models often leave it linear. The consequence for a study is that the operating point at high excitation after a fault is a little weaker than the linear model suggests.

### The steady state

When the currents are balanced and constant, every flux in the dq frame is constant, all derivatives vanish, the dampers carry nothing and what is left is a voltage behind a reactance:

:::equation synchronous-machine-phasor

with {{sym:internalEmf}} set by the field current and {{sym:synchronousReactance}} the d-axis synchronous reactance. The equation is the round-rotor form, with $X_\mathrm{q} = X_\mathrm{d}$. For a salient-pole machine the d and q axes have different reactances ($X_\mathrm{q} \approx 0.6\,X_\mathrm{d}$ for hydro machines) and the phasor diagram must be built in two steps: find the q axis from the voltage behind {{sym:quadratureReactance}}, then split the current along the two axes.

:::figure fig-sm-short-circuit

### Three reactances and how to measure them

Suppose the machine runs unloaded at its rated voltage and a three-phase short circuit is applied at its terminals. The stator current has a decaying DC offset (not drawn in the figure) and an AC part whose envelope falls in two steps:

- Just after the fault the flux in every rotor circuit is trapped, and cannot change at once. The stator sees only the paths where flux can still pass: the leakage paths. The current is $U/X''_\mathrm{d}$ and the *subtransient reactance* {{sym:subtransientReactance}} is small (0.12 to 0.3 per unit). The dampers' induced currents die out with the time constant {{sym:subtransientTimeConstant}}, a few cycles.
- Then the field winding gives way. Its flux decays with {{sym:transientTimeConstant}}, about a second, and the current falls to $U/X'_\mathrm{d}$ with the *transient reactance* {{sym:transientReactance}}.
- In the end the current is $U/X_\mathrm{d}$, set by the synchronous reactance.

The oscillogram of this test is how the reactances and time constants are *measured*: read the AC envelope, extrapolate each exponential back to the instant of the fault, and the three levels follow. The levels and the decays are given by

:::equation sudden-short-circuit

The short-circuit time constant is shorter than the open-circuit time constant {{sym:openCircuitTimeConstant}} of the field winding, in the ratio of the reactances:

:::equation transient-time-constant

The short-circuited stator drains flux from the field winding and so makes it decay faster than when the stator is open. Many datasheets give the open-circuit constants (for example $T'_\mathrm{d0}$ and $T''_\mathrm{d0}$) and a study converts, using this relation. <!-- verify: the subtransient version T''_d = T''_d0 X''_d / X'_d is the usual approximation, not registered here -->

**Typical values.** In per unit on the machine's own rating, as order of magnitude. <!-- verify: ranges below are indicative and follow the textbook tables (Kundur 1994, table 3.2, and Anderson-Fouad); check against the source before publishing -->

| Parameter | Turbo-generator (round rotor) | Hydro-generator (salient poles) |
|---|---|---|
| $X_\mathrm{d}$ | 1.0 to 2.3 | 0.6 to 1.5 |
| $X_\mathrm{q}$ | 1.0 to 2.3 | 0.4 to 1.0 |
| $X'_\mathrm{d}$ | 0.15 to 0.4 | 0.2 to 0.5 |
| $X''_\mathrm{d}$ | 0.12 to 0.25 | 0.15 to 0.35 |
| $T'_\mathrm{d0}$ | 3 to 10 s | 1.5 to 9 s |
| $T''_\mathrm{d}$ | 0.02 to 0.05 s | 0.02 to 0.05 s |

Because they are in per unit, these figures are compared across machines of very different size. To use a nameplate value on the base of a network study, change base as in [[per-unit-system]].

**What each is for.** Choosing a reactance is choosing a time window:

- $X_\mathrm{d}$ *(steady state and capability)*: the reactive power the machine can give and the angle it takes at a given load, the long-term picture with the exciter holding the voltage.
- $X'_\mathrm{d}$ *(first swing)*: the reactance behind which the field flux is held, hence what a stability study uses in the first second. The [[machine-model-orders]] page builds on this.
- $X''_\mathrm{d}$ *(breaker duty and protection)*: the peak current a breaker must interrupt a few cycles after a fault, and what sets the setting of fast relays, is $U/X''_\mathrm{d}$ plus the DC offset, five to ten times the rated current. <!-- verify: "five to ten times" appears in the registry note; confirm with a breaker-duty reference -->

:::proof Why the current falls in steps
Treat the d-axis circuit, with the stator shorted, as a transformer whose secondary windings are the field and the d damper. A short-circuited secondary with no resistance holds the flux linking it. A winding with a small time constant (the damper) gives up its trapped flux first, and the remaining circuit, the field, is left to hold the flux on its own, a slower decay, until the last step, where only the stator's own inductance remains. Each step lowers the reactance seen from the stator: $X''_\mathrm{d} < X'_\mathrm{d} < X_\mathrm{d}$. The rotor circuits form a ladder, and the time constants are ordered in the same way.
:::

## Toward the grid

The full eight-state model is the reference against which the others are judged, and it is what torsional, subsynchronous and fast-control studies need. Most stability studies use a smaller one, chosen by rules explained in [[machine-model-orders]]. Whatever the choice, the nameplate numbers are the same, as are the tests that produced them, which is why a model is trusted only as far as its parameters are measured. With inverter-based plants replacing synchronous machines, the same lesson applies to their models, see [[grid-following-forming]]. For the electrical circuits that connect the machine to the grid see [[transmission-lines]] and the [[network-graph]].

## Problems

:::problem generator-short-circuit

## Sources

- R. H. Park, "Two-reaction theory of synchronous machines", *Transactions of the AIEE* 48 (1929); part II, 52 (1933). <!-- verify: part II volume and year -->
- C. Concordia, *Synchronous Machines: Theory and Performance*, Wiley, 1951.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapters 3 and 4.
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- IEEE Std 1110, *Guide for Synchronous Generator Modeling Practices and Parameter Verification with Applications in Power System Stability Analyses*, 2002 (revised 2019).
