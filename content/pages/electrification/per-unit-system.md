---
title: The per-unit system
type: method
part: electrification
summary: Divide every voltage, current, power and impedance by a base value and the numbers of a network become comparable, the transformers vanish from the circuit, and a 1000 MVA generator looks like a 10 MVA one.
prerequisites: [transformer, phasors, three-phase-systems]
links:
  - { to: transformer, type: derives-from, note: the base voltages follow its turns ratio }
  - { to: phasors, type: derives-from }
  - { to: three-phase-systems, type: derives-from, note: three-phase bases, line voltage and star equivalent }
  - { to: transformer-model, type: prerequisite-for, note: nameplate impedances are given in per unit }
  - { to: line-models, type: prerequisite-for }
  - { to: power-flow, type: used-in, note: network data are stored in per unit }
  - { to: synchronous-machine-model, type: used-in, note: reactances Xd, X'd, X''d are quoted in per unit }
equations: [base-impedance, per-unit-impedance, per-unit-base-change]
problems: [pu-transformer-base-change]
---

## Story

**A network of many scales.** A power system contains a 1000 MVA generator, a 40 MVA transformer, a 400 kV line and a 400 V motor. Written in ohms and amperes, the data of such a network are a jumble: the same physical current appears as 1.4 kA on one side of a transformer and 140 A on the other, and a reactance of 50 Ω means something very different at 400 kV than at 20 kV.

**One idea, an old one.** Express each quantity as a fraction of a reference value of the same kind, its *base*. The result has no unit, hence the name *per unit* (pu); multiply by 100 for percent. The practice is old and was not invented by one person: it grew with the hand calculation of networks, and it became a necessity with the *network analysers*, the AC calculating boards of the late 1920s and the 1930s, on which a whole grid was reproduced with small scaled-down components and the voltages and currents were read off meters. <!-- verify: AC network analyser (calculating board) first built about 1929 (MIT / General Electric / Westinghouse); the link with per-unit practice is plausible but not documented here --> Such a board has one voltage level and one scale, so every machine and every line had to be reduced to a common base first. Per unit is the same reduction done on paper.

**Why it stayed.** When digital computers took over network calculation from the 1950s, the per-unit data stayed: manufacturers quote nameplate values in it, standards give typical ranges in it, and engineers have a feel for the numbers. <!-- verify: per-unit data format retained in the first digital load-flow and short-circuit programs of the 1950s-60s --> A reactance of 0.15 pu says "a small drop" at a glance; 3.7 Ω says nothing until you know the voltage.

## Formalisation

### Choosing the bases

**Two free bases, the others follow.** The four quantities voltage, current, power and impedance are tied by two relations ($S = \sqrt3\,U I$ and $U = \sqrt3\,Z I$ for line values), so only two bases are free. The usual choice is the base power {{sym:basePower}} and the base voltage {{sym:baseVoltage}}, both three-phase and line-to-line. The base current is then $I_\mathrm{b} = S_\mathrm{b}/(\sqrt3\,U_\mathrm{b})$, and the base impedance follows:

:::equation base-impedance

This is the impedance that, in each phase of a star, draws the base power at the base voltage. Take $U_\mathrm{b}=400$ kV and $S_\mathrm{b}=100$ MVA: the base impedance is 1600 Ω and the base current 144 A.

**A single base power, a base voltage per zone.** The base power is chosen once for the whole network, 100 MVA being a common choice. The base voltage is chosen per voltage zone, usually the nominal line voltage of that zone. Across a transformer it changes in the ratio of the turns: a transformer with a 400/20 kV ratio links a zone with base 400 kV to one with base 20 kV. That is the whole trick, and it has a consequence: with such bases, the ideal transformer has a ratio of 1 in per unit and disappears from the diagram. The factor $(N_1/N_2)^2$ of [[transformer-model|the referred impedance]] is absorbed in the base impedances.

:::figure fig-per-unit-zones

**The impedance in per unit.** An impedance {{sym:impedance}} in ohms becomes

:::equation per-unit-impedance

with {{sym:baseImpedance}} the base impedance of the zone where it sits. Three-phase balanced systems are handled as one phase, so the same per-unit number holds for a phase-to-neutral or a line-to-line calculation, and a power in pu is the same for one phase and for three.

### Nameplate base and system base

**Why a change of base.** A manufacturer gives a machine's impedance on its own rating: a 600 MVA generator with $X''_\mathrm{d}=0.18$ means 0.18 of its own base impedance, set by its 600 MVA and its rated voltage. In a network study, all the impedances must sit on the common system base. The ohmic value is the same whatever the base, which gives

:::equation per-unit-base-change

A machine five times bigger than the base power has, on the system base, an impedance five times smaller than on its own base: it is stiffer, because the same fraction of a larger rating is a smaller impedance. The voltage ratio matters only when the rated voltage differs from the zone's base voltage, for instance a generator rated 21 kV on a 20 kV bus.

:::proof Why the base change works in two lines
The impedance in ohms does not know about bases. Equal parts: $Z = Z_\mathrm{pu}^\mathrm{old}Z_\mathrm{b}^\mathrm{old} = Z_\mathrm{pu}^\mathrm{new}Z_\mathrm{b}^\mathrm{new}$. Divide, write each base impedance as $U_\mathrm{b}^2/S_\mathrm{b}$, and the voltage and power ratios of the equation appear, the voltage one squared because the impedance is a voltage over a current and the current base is itself proportional to $S_\mathrm{b}/U_\mathrm{b}$.
:::

### What the numbers look like

The point of the system is that very different devices end up with similar values. Orders of magnitude, on their own rating (typical ranges, to be taken as indications):

| Quantity | Typical range (pu) |
|---|---|
| Generator synchronous reactance {{sym:synchronousReactance}} | 1 to 2 |
| Generator transient reactance {{sym:transientReactance}} | 0.2 to 0.4 |
| Generator subtransient reactance {{sym:subtransientReactance}} | 0.15 to 0.25 |
| Transformer short-circuit voltage {{sym:shortCircuitVoltage}} | 0.04 to 0.20 |
| 400 kV overhead line, reactance per km, on 100 MVA | about $2\times10^{-4}$ |
| 400 kV line of 100 km, reactance, on 100 MVA | about 0.02 |

<!-- verify: typical ranges of generator reactances and transformer uk (Kundur 1994, chap. 3 and 6; IEEE Std 1110) -->
<!-- verify: line reactance about 0.3 ohm/km at 400 kV, i.e. 0.3/1600 pu per km on 100 MVA; check against a standard line type -->

The line row is a calculation, not a nameplate value: a line reactance of about 0.3 Ω/km divided by 1600 Ω. A 100 km line is a few hundredths of a pu on 100 MVA, while a 600 MVA generator's 0.18 pu becomes 0.03 pu on the same base: a long line and a large generator are of the same order, and that is precisely what the common base lets you see.

**Reading the voltage and the base current.** The bus voltages are normally kept near 1.0 pu, usually between 0.95 and 1.05. A line current of 0.5 pu is half the base current, whichever side of the transformer you look at.

**Two traps.** First, a base change applies to the impedance as a *number*: do not apply it to an impedance already in ohms. Second, the base voltages must follow the transformer ratios *as built*. If a transformer is rated 400/21 kV and the low-voltage zone is chosen at 20 kV, the ratio of the bases is not the ratio of the nameplate, and the transformer shows up in the diagram with an off-nominal ratio.

## Toward the grid

Every network study on the grid today starts in per unit: [[power-flow]] data files, short-circuit calculations, the dynamic models of [[synchronous-machine-model|synchronous machines]]. A converter-based generator is given its current limit in pu of its rated current, and its short-circuit contribution, often limited to 1.1 to 1.5 pu of rated current, becomes a design parameter. <!-- verify: converter current limit about 1.1-1.5 pu in grid-code fault-current requirements; varies by grid code -->

The transformer's own equivalent circuit, which makes full use of the per-unit system, is on the next page: [[transformer-model]]. The same bases are used for lines ([[line-models]]).

## Problems

:::problem pu-transformer-base-change

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 6 (per-unit systems).
- J. D. Glover, M. S. Sarma, T. J. Overbye, *Power System Analysis and Design*, Cengage, 5th ed., 2012, chapter 3. <!-- verify: edition and chapter -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- IEEE Std 1110, *Guide for synchronous generator modeling practices and parameter verification*, 2019 (typical generator reactances).
