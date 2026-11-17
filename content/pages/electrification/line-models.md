---
title: Line models
type: method
part: electrification
summary: A line is a distributed circuit. Exact in steady state, a two-port with hyperbolic functions; for most studies, a π circuit or just a reactance; for fast transients, travelling waves. Which one to use depends on the length and on the time scale.
prerequisites: [transmission-lines, telegrapher-equations, phasors]
links:
  - { to: transmission-lines, type: generalises, note: from the short line to the long one }
  - { to: telegrapher-equations, type: derives-from, note: the distributed model that all the others approximate }
  - { to: model-order-reduction, type: special-case-of, note: the π circuit is a reduction of the distributed line }
  - { to: per-unit-system, type: derives-from }
  - { to: transformer-model, type: related }
  - { to: power-flow, type: used-in }
  - { to: hvdc, type: related, note: long cables and the limits of AC }
equations: [propagation-constant, long-line-equations, nominal-pi, phase-constant, ferranti-effect, line-charging-power]
problems: [ferranti-long-line, cable-charging]
---

## Story

**Ferranti's cables.** In about 1890 Sebastian de Ferranti's Deptford station fed London over 10 kV cables, an ambitious scheme for the time. <!-- verify: Deptford, 10 kV, about 1890 (anchor given); that the voltage rise was first met on these cables --> The cables had a large capacitance, and with little load the voltage at the far end came out higher than at the station. The voltage rise at the open end of a line bears his name, and it is a first sign that a line is not just a resistance in series with an inductance.

**Hyperbolic functions.** The exact steady-state solution of the distributed line uses hyperbolic functions of a complex argument. A. E. Kennelly applied them to the long-line problem in his 1912 book, *The Application of Hyperbolic Functions to Electrical Engineering Problems*. Calculating them by hand was laborious, so for a century, engineers worked with approximations by simple circuits, valid to a given length. Those approximations are still the lines of every power-flow program. For fast phenomena, Louis Bergeron's graphical method of 1949, born from water hammer, and then Hermann Dommel's EMTP of 1969, put the travelling wave itself at the centre. <!-- verify: Bergeron 1949 book title and its adaptation to electrical lines; Dommel IEEE Trans. PAS 88 (1969) --> They are on the [[transmission-lines]] and [[telegrapher-equations]] pages for the wave itself.

## Formalisation

### The distributed line

**Per-length parameters.** A uniform line is described by four parameters per unit length: a series resistance {{sym:resistancePerLength}} and inductance {{sym:inductancePerLength}}, and a shunt conductance {{sym:conductancePerLength}} and capacitance {{sym:capacitancePerLength}} (for one phase to neutral, balanced operation). In sinusoidal steady state the [[telegrapher-equations]] have for solutions waves travelling in both directions, whose rate of attenuation and phase change per unit length are given by

:::equation propagation-constant

Its real part is the attenuation and its imaginary part the phase constant {{sym:phaseConstant}}. With the characteristic impedance {{sym:characteristicImpedance}} (the ratio of voltage to current of a wave travelling in one direction), this leads to the exact link between the two ends.

### The exact model

**The long-line two-port.** The voltage and current at the sending end 1 follow from those at the receiving end 2:

:::equation long-line-equations

It is an exact two-port for a uniform line, valid for any length, in sinusoidal steady state. The four coefficients are the ABCD parameters of the line. This is the model to use when length matters in the phasor sense: long overhead lines (several hundred kilometres) and long cables.

**Lossless line.** For a line without resistance, the propagation constant is purely imaginary, and the phase constant is

:::equation phase-constant

For an overhead line at 50 Hz, $\beta$ is about 0.06° per kilometre, so a wavelength is about 6000 km: 300 km is a twentieth of a wavelength, 18° of phase.

### The equivalent π and the nominal π

**Equivalent π.** For simulation, the exact two-port is replaced by a circuit with the same coefficients: a series branch with two shunt branches, one at each end, whose values contain hyperbolic correction factors. It gives exactly the same voltages and currents at the terminals. It is the "equivalent π".

**Nominal π.** When $|\gamma\ell|\ll1$, the correction factors are close to 1, and one can take the series impedance and shunt admittance directly, without them:

:::equation nominal-pi

with half the capacitance at each end. The condition holds for lines shorter than about 250 km at 50 Hz. <!-- verify: validity limit about 250 km for the nominal pi at 50 Hz (textbook rule, 200-250 km) --> It is the model of overhead lines in [[power-flow]]. In per unit, the series impedance of a 400 kV line is $2\times10^{-4}$ pu per kilometre on 100 MVA ([[per-unit-system]]).

:::figure pi-line-model

**Short line.** Below about 80 km at these voltages, the capacitance can be neglected too: a series $R+\mathrm{j}X$ is enough. <!-- verify: short line below about 80 km (textbook rule) --> This is also the right model for most distribution lines, where the capacitance is small and the voltage low.

| Length (overhead line, 50 Hz) | Model |
|---|---|
| below about 80 km | series impedance |
| about 80 to 250 km | nominal π |
| above about 250 km, or long cables | equivalent π or ABCD (exact) |
| fast transients | distributed, travelling waves |

### The line's own reactive power

**Charging power.** The capacitance of the line produces reactive power, and at a fixed voltage the amount is proportional to the length:

:::equation line-charging-power

For a 400 kV overhead line this is about 0.6 Mvar per kilometre, so 100 km produces about 60 Mvar. For a cable, which has a much higher capacitance because the conductors are close together and surrounded by insulation, the figure is ten times larger or more. In terms of loading, a line has a *surge impedance loading*, the power it carries when the load is the characteristic impedance: the reactive power produced by its capacitance is then equal to the one absorbed by its inductance, and the voltage profile is flat. Typically, a 400 kV overhead line has a surge impedance loading of a few hundred megawatts. <!-- verify: SIL of 400 kV line, about 400-600 MW --> Loaded below it, the line produces reactive power and the voltage rises; above it, the line consumes reactive power and the voltage drops.

**The Ferranti effect.** In the extreme case of a lossless line open at the receiving end, the exact model gives

:::figure fig-ferranti-profile

:::equation ferranti-effect

with $U_1$ at the sending end, $U_2$ at the open end. With $\beta\ell$ equal to 18° (300 km at 50 Hz) the ratio is about 1.05, a 5 % rise. Long lines of this kind are equipped with *shunt reactors*, which absorb the charging power, and operators energise lines with care to avoid overvoltages. The effect is the greater the longer and the lighter loaded the line, and the closer to resonance, which would come at $\beta\ell = 90°$, a quarter wavelength (about 1500 km at 50 Hz).

**Why cables need compensation.** Ten times 0.6 Mvar/km is already 6 Mvar per kilometre: 50 km of 400 kV cable produce some 300 Mvar. The current needed just to charge the cable takes up a large part of its thermal capacity, and beyond a critical length the cable carries nothing but its own charging current. <!-- verify: order of magnitude of the critical length of HVAC cables, about 100 km or less at 400 kV --> Hence shunt reactors along the route, and, for long submarine links, [[hvdc]], which has no charging current in steady state.

### Dynamic versus quasi-stationary networks

**The network's own states.** A line has an inductance and a capacitance, so its current and voltage obey differential equations: $L\,\mathrm{d}i/\mathrm{d}t$ and $C\,\mathrm{d}u/\mathrm{d}t$. Two options:

- *Keep them*. The network is a dynamic system with its own fast states, with time constants of milliseconds or less. With the machines' stator fluxes and the converters' filters kept as well, this is an electromagnetic-transient (EMT) simulation, with time steps of microseconds, needed for switching surges, lightning, harmonics, resonances and the fast interactions of converters.
- *Make them algebraic* ($\mathrm{d}/\mathrm{d}t \to 0$, replaced by phasor relations at the system frequency). This is a quasi-stationary (phasor, or RMS) network, with the network equations the algebraic ones of [[power-flow]], and a time step of milliseconds. It is a singular-perturbation reduction ([[model-order-reduction]]): the states that are faster than the study become algebraic.

The consistency rule: a phasor network must go with units whose stator flux is also algebraic. A model keeping only one of the two produces spurious modes. Which to choose is determined by the phenomenon: the electromechanical swings of generators, of the order of a second, do not need the network's dynamics, but the interaction of a converter's control with a grid resonance in the range of tens to hundreds of hertz does.

### Travelling waves and frequency dependence

**Bergeron's method.** For a lossless line, the solution in the time domain is a pair of waves that travel without distortion: the voltage and current at one end at time $t$ come from those at the other end at time $t-\tau$, with $\tau$ the travel time. This is the idea behind Bergeron's method, which the EMTP uses, with the line reduced to a current source and a resistance at each end, with a history term, and with losses lumped in at a few places. It handles reflections, which are the origin of the overvoltages on switching or lightning.

**Frequency-dependent models.** In reality, resistance and inductance depend on frequency (skin effect, return through earth), so a wave is distorted as it travels. Frequency-dependent line models represent this, with the response fitted by rational functions. They are used for fast transients, and are of no use in a phasor study at a single frequency.

## Toward the grid

The π circuit is the line of every power-flow program and of every stability study in phasors; the exact model is used for long lines and cables, and the travelling-wave models for switching and fault transients. As the share of converters rises, studies in the range from a few hertz to a few kilohertz, where the network dynamics interact with controls, are more and more done in EMT, with the network kept dynamic. This is the case for tools such as G2ELin, which offers both linearised and EMT models of a network. <!-- verify: G2ELin capability statement, check docs at https://fkelada-g2elin-docs.static.hf.space -->

## Problems

:::problem ferranti-long-line
:::problem cable-charging

## Sources

- A. E. Kennelly, *The Application of Hyperbolic Functions to Electrical Engineering Problems*, University of London Press, 1912. <!-- verify: publisher -->
- L. Bergeron, *Du coup de bélier en hydraulique au coup de foudre en électricité*, Dunod, 1949. <!-- verify: publisher -->
- H. W. Dommel, "Digital computer solution of electromagnetic transients in single- and multiphase networks", *IEEE Transactions on Power Apparatus and Systems* 88 (1969).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 6.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- P. Kokotović, H. Khalil, J. O'Reilly, *Singular Perturbation Methods in Control*, SIAM, 1999 (first published 1986).
