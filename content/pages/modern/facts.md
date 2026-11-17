---
title: "FACTS: flexible AC transmission"
type: device
part: modern
year: 1970 # verify: year of the first commercial SVC installations (early 1970s, e.g. thyristor-controlled reactors for arc furnaces); FACTS as a named concept dates from Hingorani, 1988
summary: "FACTS devices use power electronics to steer voltage, impedance or angle on an AC network, so that a line can carry more power, closer to its thermal limit and with better damping."
prerequisites: [power-flow, converters]
links:
  - { to: converters, type: derives-from }
  - { to: power-semiconductors, type: derives-from }
  - { to: voltage-control, type: related, note: SVC and STATCOM are the fast reactive-power resources }
  - { to: power-flow, type: derives-from, note: the three levers come from the power-transfer formula }
  - { to: transmission-network, type: used-in }
  - { to: transmission-lines, type: derives-from }
  - { to: resonance-stability, type: related, note: series compensation can excite sub-synchronous resonance }
  - { to: synchronous-machine, type: related, note: the synchronous condenser is the ancestor and the competitor }
  - { to: low-inertia-grids, type: related, note: synchronous condensers and grid-forming STATCOMs }
  - { to: small-signal-stability, type: related, note: power-oscillation damping }
  - { to: hvdc, type: related, note: the other family of power-electronic transmission }
equations: [statcom-reactive-power, series-compensated-transfer, power-transfer, series-compensation-resonance]
---

## Story

**The problem of the AC line.** An AC line cannot be loaded as freely as a DC cable. Three limits compete: the **thermal limit** (the conductor heats and sags), the **voltage limit** (voltage drops along the line and must stay within a band, see [[voltage-control]]) and the **stability limit** (the angle between the two ends must stay well below 90°, see [[transient-stability]]). Which one binds depends on length: a short line is limited by heat, a medium one by voltage, and a long one by stability, where it may carry much less than its conductors could bear.

**Three levers.** The power transfer between two buses is given by:

:::equation power-transfer

It shows exactly what can be changed: the **voltages** $U_1$ and $U_2$ (shunt compensation holds them up at the middle of the line), the **reactance** $X$ (series compensation reduces it), and the **angle** $\delta$ (a phase shifter imposes one). Every FACTS device acts on one of the three, sometimes on two.

:::figure fig-facts-placement

**Mechanical ancestors.** The idea is older than the thyristor. Switched **capacitor banks** and **shunt reactors** have long adjusted reactive power in steps. **Series capacitors** cancel part of a line's reactance. **Phase-shifting transformers** change the angle with tap changers. **Synchronous condensers**, synchronous machines without a turbine, regulate voltage continuously through their excitation (see [[synchronous-machine]], [[excitation-and-governors]]). Their limits are speed and wear: mechanical switches act in tens or hundreds of milliseconds and cannot be operated thousands of times.

**The thyristor, then the transistor.** The first static VAr compensators (SVC) appeared in the 1970s, first for arc furnaces and then on transmission networks <!-- verify: first commercial SVCs early 1970s (arc-furnace compensation, then utility SVCs by 1974–1979) -->. The name "FACTS" and the programme around it were proposed by Narain Hingorani, then at EPRI, in 1988 <!-- verify: Hingorani, EPRI, FACTS concept 1988 --> and developed with László Gyugyi, who proposed the unified power flow controller (UPFC) <!-- verify: Gyugyi, UPFC concept, around 1991 --> and the voltage-source family. The first large STATCOMs were commissioned in the 1990s <!-- verify: first STATCOMs of ±100 Mvar class in Japan (1991) and the US (Sullivan, TVA, 1995) --> and the first UPFC at Inez (Kentucky) in 1998 <!-- verify: Inez UPFC, AEP, 1998 -->.

## Formalisation

**Thyristor-based devices.** They use thyristors as fast switches, without the ability to switch off at will (see [[power-semiconductors]]).

- **SVC (static VAr compensator).** A **thyristor-controlled reactor (TCR)** is a reactor in series with two anti-parallel thyristors: by delaying their firing, one controls the fundamental current and so the reactive power absorbed, smoothly. A **thyristor-switched capacitor (TSC)** is a capacitor bank switched in whole steps. An SVC combines both and often fixed filters, and holds the bus voltage like a controllable susceptance. Its limit: it is a *variable admittance*, so its reactive current is proportional to the voltage, and its reactive power falls with $U^2$ when the voltage collapses, just when it is most needed. It also makes harmonics (see [[harmonics]]).
- **TCSC (thyristor-controlled series capacitor).** A capacitor in parallel with a TCR, giving a variable series reactance. It raises the transfer, and also changes quickly enough to damp oscillations.

**Voltage-source devices.** These use turn-off devices (IGBT, IGCT, see [[converters]]) in a voltage-source converter, which *makes* a voltage rather than adjusting an impedance.

- **STATCOM (static synchronous compensator).** A converter in shunt, coupled to the bus through a reactance. With the converter's internal voltage $U_\mathrm{c}$ in phase with the bus voltage $U$:

:::equation statcom-reactive-power

Raise $U_\mathrm{c}$ above $U$ and the STATCOM delivers {{sym:reactivePower}}, lower it and it absorbs it. It controls current, so at low voltage it can still deliver its rated current, and its reactive power falls only in proportion to $U$, not $U^2$. It is faster than an SVC, needs fewer and smaller filters, and takes less space, since it has no large banks of capacitors and reactors, only the DC-link capacitor and a coupling reactance. A typical rating is ±100 Mvar and, in the largest units, a few hundred.

:::figure fig-shunt-capability

- **SSSC (static synchronous series compensator).** A converter that injects a voltage in series with the line, in quadrature with the current, so behaving like a capacitor or inductor of controllable value. It does not form a resonance with the line, unlike a physical capacitor.
- **UPFC (unified power flow controller).** A STATCOM and an SSSC sharing a DC link: the series part injects a voltage of any magnitude and angle, and the shunt part supplies its active power. It can control active power, reactive power and voltage at the same time <!-- verify: UPFC controls P, Q and voltage simultaneously, Gyugyi 1992 -->. Few have been built, because of cost and complexity.
- **IPFC (interline power flow controller).** Several SSSCs on different lines sharing a DC link, so that one line gives active power to another.

**Series compensation.** Adding a series capacitor of reactance $X_C$ to a line of reactance $X_L$ gives:

:::equation series-compensated-transfer

:::figure fig-compensated-power-angle

A compensation of 50 % ($X_C = 0.5\,X_L$) doubles the maximum transfer at the same angle. Practical levels are 20 to 70 % <!-- verify: typical series compensation 20–70 % --> and are used on long lines in North America, Brazil, Sweden and elsewhere. The price is a new **electrical resonance** with the inductance of the line and the generators, at a sub-synchronous frequency:

{{eq:series-compensation-resonance}}

If this frequency matches a torsional mode of a turbine-generator shaft, the shaft can be excited and even damaged: this is **sub-synchronous resonance** ([[resonance-stability]]). The mitigations are filters, supplementary controllers, and, with a TCSC or SSSC, adding damping to the electrical mode.

**Power-oscillation damping.** Inter-area oscillations of 0.1 to 1 Hz (see [[small-signal-stability]]) can be damped by modulating the power or voltage of a FACTS device with a signal from a remote measurement (see [[pmu-wams]]), as a power system stabiliser does through the excitation of a generator ([[excitation-and-governors]]). The principle: act on the reactive power or the series reactance at the right phase so that the swing is opposed.

## Orders of magnitude

A well-chosen SVC or STATCOM of 100 to 300 Mvar can raise the stable transfer of a long corridor by tens of percent <!-- verify: order of magnitude, ten to some tens of percent depending on the case -->. A STATCOM reacts within about a cycle, an SVC within two to three cycles, and a mechanically switched capacitor in a fraction of a second at best. <!-- verify: response times of STATCOM (about one cycle) and SVC (two to three cycles) --> A 50 % series compensation doubles the maximum transfer of the same line, at the same angle. For comparison, the power-angle limit of the line is reached at 90°, and operation is usually kept below 30° to 40°.

## Toward the grid

**FACTS and HVDC.** FACTS keep the AC network and make it behave better; [[hvdc]] replaces a part of it by a controllable DC link. A VSC-HVDC station is itself a STATCOM with a DC side. Both belong to the same family of converters.

**Synchronous condensers are coming back.** With the retirement of synchronous power plants, the grid loses three services that came with them: reactive power and voltage control, short-circuit power and inertia (see [[low-inertia-grids]]). A synchronous condenser, a [[synchronous-machine]] spinning without a turbine, supplies all three: its rotating mass adds to inertia and its subtransient reactance provides a high fault current. This is why several operators, in Great Britain, Germany, Australia and elsewhere, have installed new ones <!-- verify: recent synchronous condenser programmes in Great Britain (Scottish stability pathfinder), Germany, Australia (South Australia, ElectraNet) -->. A fly-wheel is sometimes added to raise the inertia.

**STATCOM versus synchronous condenser.** A STATCOM is faster and more compact, with no rotating parts, but its current is limited to about 1 to 1.2 times the rating, so it gives little fault current, and it brings no inertia of its own. A synchronous condenser gives a fault current of 5 to 8 times its rating in the first cycle <!-- verify: synchronous condenser fault current of 5–8 times rated current in the first cycle --> and a real inertia (about 1 to 2 s of {{sym:inertiaConstant}} for a large unit <!-- verify: H of synchronous condensers of 1–2 s, more with a flywheel -->), but it needs maintenance and it responds more slowly in voltage. The choice depends on the weakness of the grid at the point, measured by the short-circuit ratio (see [[low-inertia-grids]]). Many projects now pair the two.

**Grid-forming STATCOMs.** A STATCOM with a grid-forming control (see [[grid-forming]]) and an energy store on its DC side, sometimes called an *E-STATCOM* <!-- verify: "E-STATCOM" term and the first grid-forming STATCOM projects (e.g. in Great Britain and Australia) -->, can supply reactive power, a voltage reference and, thanks to its energy store, a fast frequency response, bringing together features of the STATCOM and of the [[battery-storage]] system. It is one answer to the question of how to give a converter-dominated grid the services of the machines it replaces.

**Interactions.** Power electronic devices interact with each other and with the network's resonances: a STATCOM control with a bandwidth that is too high in a weak grid can be unstable (see [[converter-driven-stability]]). Studies of FACTS must therefore include electromagnetic transients, not only phasor models.

## Sources

- N. G. Hingorani, L. Gyugyi, *Understanding FACTS: Concepts and Technology of Flexible AC Transmission Systems*, IEEE Press, 2000.
- R. M. Mathur, R. K. Varma, *Thyristor-Based FACTS Controllers for Electrical Transmission Systems*, Wiley-IEEE Press, 2002.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (chapters on reactive power and voltage control, and on sub-synchronous resonance).
- N. G. Hingorani, "Flexible AC transmission", *IEEE Spectrum* 30(4), 1993.
- L. Gyugyi, "Unified power-flow control concept for flexible AC transmission systems", *IEE Proceedings C* 139(4), 1992.
