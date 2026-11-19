---
title: "Short-circuit calculation (IEC 60909)"
type: method
part: modern
year: 1988 # verify: first edition of IEC 909 (later renumbered 60909) published in 1988; revised 2001 (60909-0) and 2016
summary: "To size breakers, bus-bars and protection one needs the largest and smallest current a fault can drive. IEC 60909 gets it by replacing the whole network with one voltage source at the fault, behind the impedance seen from there, and then adds a factor for the first peak."
prerequisites: [symmetrical-components, synchronous-machine-model]
links:
  - { to: symmetrical-components, type: derives-from, note: unbalanced faults are three sequence networks in series }
  - { to: synchronous-machine-model, type: derives-from, note: subtransient reactance of machines }
  - { to: protection, type: used-in, note: breaker ratings and relay settings }
  - { to: transformer-model, type: derives-from, note: u_k and the correction factor of transformers }
  - { to: per-unit-system, type: related }
  - { to: voltage-control, type: related, note: short-circuit power as a measure of strength }
  - { to: converter-driven-stability, type: related, note: low fault current of converters }
  - { to: grid-forming, type: related, note: current limits }
  - { to: synchronous-condensers, type: related, note: a source of fault current on purpose }
  - { to: superconducting-grids, type: related, note: fault-current limiters }
  - { to: transmission-network, type: used-in }
  - { to: distribution-network, type: used-in }
  - { to: earthing-systems, type: related, note: the earth-fault current depends on the earthing of the neutral }
  - { to: rl-circuit, type: derives-from, note: the DC component decays with L/R }
  - { to: fault-types, type: related, note: each type of fault, bolted and through a fault impedance }
  - { to: neutral-earthing, type: related, note: the zero-sequence impedance of an MV or HV network }
  - { to: earth-fault-protection, type: related, note: seeing the small earth faults }
equations: [initial-short-circuit-current, short-circuit-peak-factor, peak-short-circuit-current, slg-fault-current, three-phase-fault-impedant, slg-fault-impedant, pp-fault-impedant, dlg-fault-impedant, short-circuit-power, sudden-short-circuit]
problems: [short-circuit-20kv-bus]
---

## Story

**What a fault asks of the equipment.** A short circuit is the worst current the network can produce, and every device on its path must carry it or interrupt it: breakers (to open on it), bus-bars (their electrodynamic forces try to bend them), cables (they heat), transformers and earthing systems. The relays that detect it need to know both the *largest* current, to dimension the equipment, and the *smallest*, to be sure they will still see it. One calculation answers both, and it has to be standard, since a manufacturer's rating and an engineer's study must speak of the same number.

**From national rules to one standard.** Before 1988 each country had its own method <!-- verify: national methods before IEC 909, for example VDE 0102 in Germany and the ANSI/IEEE C37 series in North America -->. The IEC standard of 1988, now **IEC 60909**, chose a method that is the same for every voltage level and does not need a load-flow solution first <!-- verify: IEC 909:1988, renumbered 60909-0:2001, second edition 2016 -->: it replaces the network by an *equivalent voltage source* at the fault and uses conservative factors in place of the real pre-fault state. It is not the only method: the North American practice, based on ANSI/IEEE C37, uses a different treatment of the X/R ratio and the machines' decay, and a time-domain simulation can give the exact answer for a given case.

## Formalisation

**The equivalent voltage source.** Superposition says that the change in the network caused by a fault is the same as if a voltage source, equal to the voltage that was there before the fault with its sign reversed, were applied at the fault point, with the other sources turned off. IEC 60909 takes this as the starting point and fixes the voltage to be that of the network, scaled by a *voltage factor* {{sym:voltageFactor}} that takes up the tolerance of the real voltage. The initial symmetrical current for a three-phase fault is then Ohm's law with the short-circuit impedance {{sym:impedance}} of the network seen from the fault, a phase voltage over a phase impedance:

:::equation initial-short-circuit-current

:::figure fig-ik-equivalent

The factor is chosen for the case at hand: the *maximum* current (to size equipment) uses the largest value, 1.05 in low-voltage networks of 6 % tolerance, 1.10 for the 10 % tolerance of some low-voltage networks and for medium and high voltage; the *minimum* current (to set relays) uses the smallest, 0.95 in low voltage and 1.00 above <!-- verify: IEC 60909-0 voltage factors c_max 1.05 / 1.10 and c_min 0.95 / 1.00 for low voltage, c_max 1.10 and c_min 1.00 for medium and high voltage -->. The impedance {{sym:impedance}} collects, in ohms and at the voltage of the fault, the grid (from its short-circuit power), each transformer (from its short-circuit voltage {{sym:shortCircuitVoltage}}, see [[transformer-model]]), each line, and each machine with its subtransient reactance ({{eq:sudden-short-circuit}} at the first instant). The standard multiplies the impedances of transformers and of generators by correction factors, to account for the way the real operating state differs from the assumed one <!-- verify: correction factors K_T for network transformers and K_G, K_S for generators and power-station units in IEC 60909-0 -->. The short-circuit power of the bus, {{eq:short-circuit-power}}, is the same thing seen in volt-amperes.

### The other kinds of fault

A three-phase fault is symmetrical. The others are not, and are computed from the three sequence networks of [[symmetrical-components]] connected according to the type of fault. For a fault from one phase to earth they are in series:

:::equation slg-fault-current

where the zero-sequence reactance depends on the earthing of the neutral (see [[neutral-earthing]] for medium and high voltage and [[earthing-systems]] for low voltage). The phase-to-phase fault, with the sequence impedances of the positive and the negative equal, gives $\sqrt{3}/2$ times the three-phase current <!-- verify: I''_k2 = (sqrt(3)/2) I''_k3 when Z1 = Z2 -->, which is why the three-phase current is usually the largest, unless the zero-sequence impedance is smaller than the positive. The table gives the four shunt faults, with the current of the bolted fault and, where an equation exists, the one with a fault impedance $Z_\mathrm{f}$. In the standard the voltage that drives each of them is the equivalent source $c\,U_\mathrm{n}/\sqrt{3}$ in place of the pre-fault phase voltage.

| Fault | Sequence networks | Current |
|---|---|---|
| Three-phase | positive | {{eq:initial-short-circuit-current}}; with $Z_\mathrm{f}$, {{eq:three-phase-fault-impedant}} |
| Phase-to-phase | positive and negative in series | {{eq:pp-fault-impedant}} |
| Phase-to-earth | positive, negative and zero in series | {{eq:slg-fault-current}}; with $Z_\mathrm{f}$, {{eq:slg-fault-impedant}} |
| Two-phase-to-earth | positive in series with negative ∥ zero | {{eq:dlg-fault-impedant}} |

The standard computes the largest current of each type (with the voltage factor $c_\mathrm{max}$, for the equipment) and the smallest (with $c_\mathrm{min}$, for the relays) <!-- verify: IEC 60909-0 gives the initial symmetrical currents I''_k3, I''_k2, I''_k2E and I''_k1, with c_max and c_min -->. Calculations for equipment use *bolted* faults. Relays must also see the *impedant* ones, through an arc or the soil: a fault resistance of 10 Ω cuts the current of a 20 kV bus with the data of the problem on [[fault-types]] from 6 to 10 kA to about 1 kA, and one of hundreds of ohms (a tree, a conductor on dry ground) leaves less than the load current of a feeder, the case of high-impedance faults. The details of each type, with its connection of the networks, its voltages on the healthy phases and its currents with a fault impedance, are on [[fault-types]]; the protection that sees them is [[earth-fault-protection]].

**The DC component and the peak.** The initial symmetrical current is the RMS value of the AC part. But a fault arrives at a random instant, and the current in an inductive circuit cannot jump: it is the sum of the AC part and a DC component that decays with the time constant $L/R$ of the circuit ([[rl-circuit]]). At worst the two add in the first half-cycle, and the peak reaches a multiple of the AC peak that depends on the ratio of resistance to reactance of the impedance seen from the fault:

:::equation short-circuit-peak-factor

:::figure fig-peak-factor

The peak current, which loads the bus-bars with force and which a breaker must be able to *make* on, is then

:::equation peak-short-circuit-current

:::figure fig-asymmetric-fault-current

For a network that is meshed the choice of $R/X$ is not unique, and the standard gives three methods, the safest of which uses the ratio at the fault point multiplied by a safety factor <!-- verify: IEC 60909-0 methods a, b and c for the peak factor in meshed networks, with the factor 1.15 for method b -->. Close to generators the current decays during the first cycles, as in the figure of the machine, and the *breaking current* $I_\mathrm{b}$ (what the breaker must interrupt, a few tens of milliseconds after the fault) is lower than the initial one: far from generators it is equal to it, and nearer a factor, given by curves, reduces it <!-- verify: breaking current I_b = mu I''_k near a generator, mu from the standard's curves; I_b = I''_k far from generators -->. The *steady-state* current $I_\mathrm{k}$, after the transients, matters to thermal effects, together with a *thermal equivalent* current.

:::figure fig-sm-short-circuit

## Orders of magnitude

A 400 kV bus with a short-circuit power of 60 GVA has an initial current of $60\times10^{9}/(\sqrt{3}\cdot 400\times10^{3})$ = 87 kA; the largest breakers are rated 50 to 63 kA, so such a bus is split or limited <!-- verify: ratings of 400 kV breakers up to 63 kA, and of 20 kV switchgear 16 to 25 kA, low-voltage 10 to 100 kA -->. On a 20 kV bus with {{sym:impedance}} = 0.8 Ω and $R/X$ = 0.1, the problem below finds 15.8 kA and a peak of 39 kA. The peak factor goes from 2 (pure reactance) to 1 (pure resistance); at $R/X$ = 0.05 it is 1.86, at 0.3 it is 1.42. Transmission networks have the smaller ratios and cables the larger.

## Toward the grid

**Converters change the arithmetic.** The standard assumes that every source behaves like a machine, a voltage behind a reactance. A converter limits its current to about 1.1 to 1.5 times its rating ([[grid-forming]]), and its response is a matter of control, not of the physics of a rotor. The 2016 edition and later work take it into account for wind and solar plants <!-- verify: IEC 60909-0:2016 provisions for converter-connected power plants (type 3 and 4 wind turbines, PV) and the IEC technical report on the subject -->, and grid codes specify the fault current that each plant must inject. As conventional plants retire, the short-circuit power falls: that is *system strength* in the language of operators, and it hinders protection, which counts on a few times the rated current to trip, and the converters' own control ([[converter-driven-stability]]).

**Remedies and limits.** Short-circuit power can be raised where it is wanted, with [[synchronous-condensers]], or limited where it is too high, with series reactors, split busbars, or fault-current limiters ([[superconducting-grids]]). The calculation is a snapshot: the same network has many topologies, and the study must find the one that gives the worst case for each device. The current, finally, is what [[protection]] works with: the largest value sizes the breakers, the smallest sets the relays.

## Problems

:::problem short-circuit-20kv-bus

## Sources

- IEC 60909-0, *Short-circuit currents in three-phase a.c. systems, Part 0: Calculation of currents*, 2nd ed., 2016; a 3rd edition appeared in 2026. <!-- verify: title; check what the 2026 edition changes before citing its values -->
- IEC 60909-1 to -4 and IEC TR 60909-x (examples, data and application guides). <!-- verify: parts and numbers -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics: Stability and Control*, 2nd ed., Wiley, 2008 (short-circuit currents of machines).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- C. L. Fortescue, "Method of symmetrical co-ordinates applied to the solution of polyphase networks", *Transactions of the AIEE*, 37(2), 1918.
- IEEE Std C37.010 (application of AC high-voltage circuit breakers) and C37.5 for the North American method. <!-- verify: standard numbers and titles -->
