---
title: Grid-following and grid-forming inverters
type: concept
part: modern
summary: "An inverter can behave as a current source that follows the grid's voltage, or as a voltage source that sets it. The first needs a strong grid to lean on; the second can help build one."
prerequisites: [converters, synchronous-machine]
links:
  - { to: converters, type: derives-from, note: the power stage is the same in both modes }
  - { to: synchronous-machine, type: related, note: grid-forming control imitates its behaviour }
  - { to: excitation-and-governors, type: related, note: droop, as in a governor }
  - { to: low-inertia-grids, type: related, note: where grid-forming matters most }
  - { to: converter-driven-stability, type: prerequisite-for }
  - { to: frequency-stability, type: related }
  - { to: park-transform, type: used-in, note: control is written in the rotating dq frame }
  - { to: battery-storage, type: used-in }
  - { to: wind-power, type: used-in }
  - { to: photovoltaics, type: used-in }
equations: [governor-droop, rocof]
---

## Story

**Two ways to connect a converter.** A converter that links a solar farm, a battery or a wind turbine to the grid has to decide what it is, electrically. There are two answers.

A **grid-following** converter behaves as a controlled *current source*. It measures the voltage at its terminals, finds the phase of that voltage, and injects a current at the right angle to it. It needs a voltage to follow: without one it does not know where to put the current.

A **grid-forming** converter behaves as a *voltage source* behind an impedance. It makes its own voltage, with its own frequency and angle, and lets the current be whatever the network demands. This is what a synchronous generator does, and it is why the old grid worked without anyone writing down the idea.

Almost every converter on the grid today, by number and by capacity, is grid-following. It was the simpler choice, and when converters were a few percent of the generation it was a sound one: the synchronous machines supplied the voltage, the frequency and the strength, and the converters injected their power on top.

:::figure fig-gfl-gfm

**The question that arrived with scale.** When converters supply most of the energy at some hours, someone has to provide the voltage reference. A current source cannot, since it only follows. Grid-forming control is the answer that has been taken up in research since the 2000s and in grid codes since the early 2020s. <!-- verify: grid-forming research dates (virtual synchronous machines, VISMA about 2007; synchronverter, Zhong and Weiss, 2011) --> The Great Britain grid code modification GC0137, from about 2022, was among the first to set out requirements for grid-forming converters. <!-- verify: GB grid code modification GC0137 and its year (about 2022) -->

## Formalisation

**Grid-following: a PLL and a current loop.** The control has two parts.

- A *phase-locked loop* (PLL) measures the terminal voltage in the rotating frame of the [[park-transform]] and adjusts its own angle until the quadrature component of the voltage is zero. The angle it settles on is the grid's phase. Its bandwidth, typically of a few hertz to some tens of hertz, is a design compromise: faster tracks the grid better, slower rejects noise. <!-- verify: typical PLL bandwidths (a few Hz to tens of Hz) -->
- A fast *inner current loop*, with a bandwidth of hundreds of hertz, makes the current follow set points $i_d$ and $i_q$ in that frame. The direct component sets the active power, the quadrature one the reactive power. An outer loop above it turns a requested power, a DC-link voltage or a voltage set point into those current references. The [[eq:park-space-vector]] is the transformation behind it.

The consequence is that the converter has no frequency of its own and no voltage of its own. If the grid is strong, the PLL locks on easily and all is well. If the grid is weak, meaning its impedance is high, the injected current itself moves the voltage that the PLL is trying to measure, and the two loops fight. This is the origin of the weak-grid instability treated in [[converter-driven-stability]].

**Grid-forming: set the frequency, let the current follow.** The control instead imposes a voltage magnitude and an angle at the converter's internal node. The frequency and angle come from a law that links them to the power that the converter delivers. The laws available in the literature, all of which G2ELin implements, are five. <!-- verify: that G2ELin's five grid-forming laws are droop, droop behind a filter, dVOC, virtual synchronous machine, matching control; check the G2ELin documentation -->

1. **Droop.** The frequency falls as active power rises, and the voltage falls as reactive power rises. The frequency law is that of a governor, {{eq:governor-droop}}, with the roles reversed: here the converter *chooses* its frequency from its power, instead of reading a speed. Several units with droop share a load change in proportion to their ratings, without communication, exactly as the synchronous machines do.
2. **Droop behind a filter.** The same, with a low-pass filter on the measured power. It gives the angle a time constant and so a form of inertia, at the price of an extra mode.
3. **Virtual synchronous machine (VSM).** The control integrates a swing equation, with a chosen inertia and damping, and sometimes the stator and field dynamics too. The converter then swings against the grid like a machine, with an inertia that is a parameter and not a mass. The same family includes the *synchronverter*.
4. **Dispatchable virtual oscillator control (dVOC).** The converter's output is made to behave as a nonlinear oscillator that synchronises with the grid and with other oscillators, with a stability argument that does not rely on a time-scale separation between loops. <!-- verify: dVOC introduced by Gros, Colombino, Schiffer, Dörfler et al. around 2016; check origin and the claim about time-scale separation -->
5. **Matching control.** The angle is tied to the DC-link voltage: the same signal that is sagging when the DC side lacks energy slows the converter down. The DC link plays the role of the rotor's kinetic energy. <!-- verify: matching control (Arghir, Jouini, Dörfler, 2018) and the DC-voltage to frequency relation -->

What they share is that the angle is an output of an energy-like balance, not of a measurement of the voltage.

**Which is a current source, which is a voltage source, in a fault.** A power transistor tolerates only a little over its rated current, often 1.1 to 1.5 times, and for a very short time. <!-- verify: typical short-term current overload capability of power converters, about 1.1 to 1.5 pu --> A synchronous machine, by contrast, delivers five to ten times its rated current in a short circuit ([[synchronous-machine]]). So every converter must limit its current, and the way it does so differs.

- A grid-following converter simply clips its current references. The current stays near its limit during the fault and the terminal voltage collapses to whatever the network imposes. This is easy to control, but it provides little fault current to help the protection see the fault ([[protection]]).
- A grid-forming converter keeps its voltage as long as the current is within the limit. When the limit is reached, something has to give: the usual solutions are a *virtual impedance* that lowers the voltage as the current rises, a limiter on the current in the dq frame, or a switch to current control for the duration of the fault. Each of these breaks the pure voltage-source picture, and designing the transition so that the angle does not run away is an open question of the field. <!-- verify: that the transition during current limiting and the post-fault resynchronisation are described as open issues in recent literature (for example in the work of Rocabert, Pico, and others) -->

**Why a voltage source helps a weak grid.** Take a source behind an impedance $Z$. Its voltage is fixed by itself, so a change of its current changes the voltage at its terminals only by $Z$ times that change. The converter does not need a stiff grid to define a voltage: it contributes to the stiffness. A grid-following converter connected at a point where the short-circuit ratio is low can be driven into instability by its own PLL; a grid-forming one is better behaved there, down to very low ratios, because the angle is set without a measurement that the current disturbs. (The ratio is $\mathrm{SCR}$, defined in [[converter-driven-stability]].)

**Why it helps a low-inertia grid.** After a loss of generation, the first seconds are governed by the RoCoF relation, {{eq:rocof}}: the speed of the frequency change is set by the missing power and the stored energy. A grid-forming converter with a VSM law or a matching law responds in its first milliseconds to a change of the angle, so it gives or takes power as soon as the frequency moves, in proportion to the rate of change. This is real inertia in effect, even if the energy comes from the DC side. A grid-following converter with a *synthetic inertia* function measures the frequency first, then reacts, with a delay of tens to hundreds of milliseconds. <!-- verify: typical response delay of frequency-measurement-based synthetic inertia (tens to hundreds of ms) --> The two are compared on [[low-inertia-grids]].

**Where does the energy come from?** A converter only passes on the energy that it has at hand. A battery has plenty, a wind turbine has its rotor and the wind, and a PV plant has only the sunlight of that moment: it can provide the grid-forming behaviour only if it runs below its maximum power, with a reserve, or with storage on the DC side. The inertia of a grid-forming unit is thus not free; it has a cost in energy and in rating.

## Orders of magnitude

A modern converter's current limit is of the order of 1.1 to 1.2 pu in transmission-scale plants. <!-- verify: typical current limit of large converters, about 1.1 to 1.2 pu --> Droop gains are chosen so that a full change of power corresponds to a frequency change of a few percent, like governors (see [[excitation-and-governors]]), often 2 to 5 %.

## Toward the grid

Grid codes now ask for grid-forming capability, first of storage and HVDC converters ([[hvdc]]), then of wind and solar plants where it is technically feasible. A few large batteries operated in grid-forming mode have demonstrated the behaviour in real systems since the late 2010s, for instance in Australia. <!-- verify: grid-forming battery demonstrations (Hornsdale Power Reserve upgrade, South Australia, 2021–2022; ESCRI); check names and dates -->

The trade-offs should not be hidden. Grid-forming plants need a bit more rating, a margin of energy, and a careful control of current limits. Several grid-forming units in the same area can interact with each other, so that their parameters are no longer a private matter of each owner; the codes therefore specify behaviour, not control structure. And grid-forming control does not remove the need for study: the fast interactions of [[converter-driven-stability]] are changed by it, not cancelled. Hybrid grids, with grid-following and grid-forming plants together, are the likely situation for several decades; how many grid-forming units are needed, and where, is the question that planners and operators now ask.

## Sources

- R. Rosso, X. Wang, M. Liserre, X. Lu, S. Engelken, "Grid-forming converters: control approaches, grid-synchronization, and future trends: a review", *IEEE Open Journal of Industry Applications*, 2021. <!-- verify: title, authors, year -->
- Q.-C. Zhong, G. Weiss, "Synchronverters: inverters that mimic synchronous generators", *IEEE Transactions on Industrial Electronics*, 58(4), 2011. <!-- verify: title and volume -->
- J. Rocabert, A. Luna, F. Blaabjerg, P. Rodríguez, "Control of power converters in AC microgrids", *IEEE Transactions on Power Electronics*, 27(11), 2012. <!-- verify: title and volume -->
- National Grid ESO, *Grid Code modification GC0137: minimum specification required for provision of GB grid forming (GBGF) capability*, 2021–2022. <!-- verify: title and dates -->
- N. Hatziargyriou et al., "Definition and classification of power system stability, revisited and extended", *IEEE Transactions on Power Systems*, 36(4), 2021.
- G2ELin documentation, https://fkelada-g2elin-docs.static.hf.space.
