---
title: "Synchronous condensers"
type: device
part: modern
summary: "A synchronous condenser is a synchronous machine that spins without a turbine. Its field current sets the reactive power it exchanges, its rotor stores kinetic energy, and in a short circuit it gives several times its rating: three services that the grid used to get free from power plants."
prerequisites: [synchronous-machine, voltage-control]
links:
  - { to: synchronous-machine, type: derives-from, note: the same machine without a prime mover }
  - { to: synchronous-machine-model, type: derives-from, note: the reactances behind its fault current }
  - { to: excitation-and-governors, type: derives-from, note: the exciter and the voltage regulator set Q }
  - { to: facts, type: related, note: the ancestor and the competitor of the SVC and the STATCOM }
  - { to: low-inertia-grids, type: used-in, note: inertia and short-circuit power returned as a service }
  - { to: voltage-control, type: used-in }
  - { to: swing-equation, type: related, note: its inertia constant }
  - { to: converter-driven-stability, type: used-in, note: raising the short-circuit ratio at weak points }
  - { to: hvdc, type: used-in, note: commutation voltage for line-commutated converters }
  - { to: short-circuit-calculation, type: related }
  - { to: grid-forming, type: related, note: the converter that imitates it }
equations: [condenser-reactive-power, inertia-constant, sudden-short-circuit]
problems: [condenser-excitation, condenser-inertia-rocof]
---

## Story

**An idle machine that is still useful.** Take a synchronous machine and remove its turbine. Connected to the grid, it runs as a motor with no load: it draws a little active power to cover its losses, turns at exactly the synchronous speed, and does nothing mechanical. Yet two things survive. The field current still sets the machine's internal voltage, and with it the reactive power it exchanges with the grid ([[synchronous-machine]]). And the rotor, a heavy mass of steel turning at 3000 or 1500 rpm, still holds kinetic energy. The machine is a **synchronous condenser**, an old name for a *compensator*, because to a power engineer it behaves like a variable capacitor or reactor that never wears out its contacts.

**A twentieth-century workhorse.** Synchronous machines were used from early in the twentieth century to correct the power factor of industrial loads and to hold the voltage at the end of long lines <!-- verify: synchronous condensers used for power-factor correction and voltage support from the early 20th century, widely installed between the 1920s and the 1960s -->. Large units also stood at the converter stations of classic (line-commutated) [[hvdc]] links, because a thyristor converter consumes reactive power and needs an AC voltage to commutate against <!-- verify: synchronous condensers at line-commutated HVDC inverter stations, for example on Nelson River (Manitoba) -->.

**Decline, then return.** From the 1970s the static VAr compensators of [[facts]] took most of the voltage-support market: no rotating parts, faster, less maintenance <!-- verify: SVC displacing synchronous condensers from the 1970s -->. Nobody missed the other services, because every synchronous power plant supplied them without being asked. That changed when those plants began to close. Operators discovered that a grid with plenty of reactive compensation, but few machines, has little inertia and little short-circuit power, and that [[converter-driven-stability]] problems appear where the grid is weak. New synchronous condensers were then ordered for exactly those two services. In Great Britain the system operator's stability pathfinder procured them in Scotland and England <!-- verify: National Grid ESO Stability Pathfinder, phases 1 (contracts announced about 2020) and later, with new synchronous condensers and conversions of retiring plants -->; in South Australia the transmission company installed four units after the state-wide blackout of September 2016 <!-- verify: ElectraNet synchronous condensers at Davenport and Robertstown, commissioned about 2021, four units of about 100 MVA, after the 28 September 2016 blackout -->; German operators have tendered and built several, some by converting retired generators <!-- verify: German TSOs' synchronous condensers, including conversions of decommissioned generators by decoupling the turbine -->.

:::figure thesis-generation-technologies

## Formalisation

**Reactive power by excitation.** In steady state the machine is a voltage source behind its synchronous reactance, {{eq:synchronous-machine-phasor}}. With no turbine the load angle is close to zero, so the internal EMF {{sym:internalEmf}} and the grid voltage {{sym:voltageRms}} lie on the same axis and only the difference drives a current, 90° out of phase with the voltage:

:::equation condenser-reactive-power

Raise the field current and {{sym:internalEmf}} exceeds the grid voltage: the machine is **over-excited** and delivers {{sym:reactivePower}}. Lower it and it is **under-excited** and absorbs it. The stator current is proportional to the difference |{{sym:internalEmf}} − {{sym:voltageRms}}|, so plotted against the field current it has a V shape, with its minimum where nothing is exchanged: the *V-curve*. The drawing uses a synchronous reactance of 1.8 per unit.

:::figure fig-condenser-vcurve

The limits are real. Over-excited, the stator current (and the field current) reach their rating; under-excited, the machine approaches its stability limit, where the load angle would grow, and the rating there is smaller, often a third to a half of the over-excited one <!-- verify: under-excited capability of synchronous machines smaller than over-excited, about a third to a half -->. The voltage regulator ([[excitation-and-governors]]) closes the loop: it raises the field when the grid voltage sags. And there is a free first reaction: the flux in the rotor cannot change at once, so in the first cycles the machine delivers reactive current without any control action.

**Short-circuit power.** After a fault the machine does not wait for its regulator. The current starts at the subtransient level and decays through the transient to the synchronous one, {{eq:sudden-short-circuit}}. At the first instant it is the phase voltage over the subtransient reactance {{sym:subtransientReactance}}, which is 0.15 to 0.25 per unit (see [[synchronous-machine-model]]), so four to seven times the rated current:

:::figure fig-sm-short-circuit

A converter gives 1.1 to 1.5 times its rating, because its semiconductors cannot take more ([[grid-forming]]). The condenser's contribution is what keeps the voltage up during the fault and lets protection see it ([[protection]], [[short-circuit-calculation]]). In the language of [[converter-driven-stability]], it raises the short-circuit power at the point, and so the ratio {{sym:shortCircuitRatio}} of the plants nearby.

**Inertia.** The rotor's kinetic energy is half its moment of inertia {{sym:momentOfInertia}} times the square of its speed, and the inertia constant {{sym:inertiaConstant}} expresses it in seconds of rated power:

:::equation inertia-constant

For a condenser {{sym:inertiaConstant}} is about 1 to 2 s, a little less than for a large generator, because there is no turbine on the shaft <!-- verify: inertia constant of synchronous condensers about 1 to 2 s without a flywheel, in line with the range quoted by manufacturers and operators -->. A flywheel on the shaft raises it several times, at the price of more losses and a heavier machine <!-- verify: flywheels added to synchronous condensers in recent projects, for example in Great Britain, to raise inertia -->. What matters for frequency is the energy, the inertia constant times the rating: 150 MJ for a 100 MVA unit with {{sym:inertiaConstant}} = 1.5 s, which would cover 1 GW of lost generation for 0.15 s. The second problem below puts ten of them in an area.

## Practicalities

A condenser is started like a large motor, with a small pony motor or a static frequency converter, since it cannot start across the line without a heavy inrush <!-- verify: start-up of synchronous condensers by a static frequency converter or pony motor -->. Its losses, windings, bearings and cooling, are of the order of one to two per cent of its rating <!-- verify: condenser losses about 1 to 2 % of rating --> and it needs maintenance and a place in the substation. It supplies only reactive power, so a 100 Mvar machine is dispatched for what it adds to the grid's strength and not for energy. Ratings of tens to a few hundred MVA are typical <!-- verify: rating range of recent synchronous condensers, about 50 to 300 MVA -->.

## Orders of magnitude

A 100 MVA, 11 kV condenser with {{sym:synchronousReactance}} = 1.8 per unit needs an internal EMF of 2.8 times the grid voltage to deliver its rating, and 0.46 times to absorb 30 Mvar. At the first instant of a terminal fault it gives some 4 to 7 times its rated current. Ten of them, 1 GVA, add under 4 % to the inertia constant of a 20 GVA area: a condenser is mostly bought for fault current and voltage.

## Toward the grid

**Against the STATCOM.** The two are compared on [[facts]]. A STATCOM is faster in voltage control, has no rotating parts and can be placed in a hall; a condenser gives the grid what a machine does by physics rather than by control: a voltage source, a high fault current, stored energy. Many projects pair the two, the condenser for strength and the STATCOM for speed.

**Against grid-forming converters.** A [[grid-forming]] battery imitates the same three behaviours with a converter and an energy source: its inertia and damping are parameters, its current is limited, its energy is the battery's. How many of each are needed, and where, is the question of [[inertia-allocation]] and [[low-inertia-grids]]. The condenser is the reference against which those controls are judged.

**Questions of the grid code.** The operator pays for what the condenser provides, not for a megawatt hour, and so the services (inertia, short-circuit level, reactive power, black start support) need to be defined and procured separately, as in the British and Australian programmes.

## Problems

:::problem condenser-excitation

:::problem condenser-inertia-rocof

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (synchronous machine characteristics, reactive power and voltage control).
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics: Stability and Control*, 2nd ed., Wiley, 2008.
- N. G. Hingorani, L. Gyugyi, *Understanding FACTS*, IEEE Press, 2000 (synchronous condenser as the reference compensator).
- National Grid ESO, *Stability Pathfinder* (reports and tender documents), 2019 onward. <!-- verify: title, dates and phases -->
- ElectraNet, *South Australian system strength and inertia: synchronous condenser project*, 2019–2021. <!-- verify: title and dates -->
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (classification of generation technologies; the synchronous machine models; figure reproduced from it).
