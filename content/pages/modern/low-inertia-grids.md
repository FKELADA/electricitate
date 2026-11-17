---
title: Grids without inertia
type: phenomenon
part: modern
summary: "Wind, solar and batteries connect through converters and add power without adding rotating mass. The more of them there are, the faster the frequency moves after a loss, and the less time every control has to act."
prerequisites: [frequency-stability, swing-equation]
links:
  - { to: swing-equation, type: derives-from }
  - { to: frequency-stability, type: derives-from, note: the sequence of inertia, droop and reserves }
  - { to: grid-following-forming, type: related, note: converters that can supply inertia-like behaviour }
  - { to: frequency-control, type: related }
  - { to: battery-storage, type: related, note: fast frequency response }
  - { to: iberian-blackout-2025, type: related }
  - { to: wind-power, type: related }
  - { to: photovoltaics, type: related }
  - { to: protection, type: related, note: RoCoF relays }
  - { to: converter-driven-stability, type: related }
equations: [system-inertia, rocof]
problems: [system-inertia-rocof]
labs: [frequency-event]
---

## Story

**Where inertia came from.** The rotor of every large generator, together with its turbine, weighs tens to hundreds of tonnes and turns at synchronous speed. It holds kinetic energy, and it gives it back, without any decision by anyone, the instant the grid asks for more power than the plant produces. This is the first line of defence of frequency, as described in [[frequency-stability]]. Nobody designed it as a service; it came with the machines.

**What changes.** A wind turbine, a solar plant and a battery connect to the grid through power converters. The electrical frequency at their terminals is whatever the converter's control decides, and it is not tied to the speed of any rotating mass. A wind turbine has a heavy rotor, but a converter between it and the grid hides it. Nothing in the grid's physics makes these plants give energy when the frequency drops, unless their control is made to do it. So as they take the place of synchronous machines, the stored energy of the area shrinks even if the power supplied is the same.

**Not only a matter of share.** The share of power from converters changes hour by hour with wind and sun, and it is not the whole story. Which synchronous units are running matters too: a grid can have much synchronous capacity installed and few units on. What counts is the kinetic energy actually spinning at that moment.

## Formalisation

**The inertia of an area.** Take the energy stored in the rotors of the units online. In the notation of [[synchronous-machine]], a unit with inertia constant {{sym:inertiaConstant}} and rating $S$ stores $H S$ joules. For several groups the area's value is the energy-weighted average:

:::equation system-inertia

A converter-connected plant adds to the rating in the denominator but nothing to the numerator, since its $H$ is zero unless its control emulates it. *Illustration with assumed numbers:* 40 GVA of synchronous machines with $H = 5$ s, and 60 GVA of converter-connected plants. The area's constant is $(5 \times 40 + 0 \times 60)/100 = 2$ s, less than half of the 5 s of the machines alone, although every megawatt is still supplied. The problem below follows this through to the RoCoF.

**RoCoF.** The rate of change of frequency after a loss of power $\Delta P$ is, from the swing equation of the whole area, {{eq:rocof}}. The inertia constant appears in the denominator, so the rate is inversely proportional to it. With the same loss, a fall of $H$ from 5 s to 2 s multiplies the initial rate by 2.5. In the example above and for a loss of 1 % of the rating, the initial rate is $50 \times 0.01 / (2 \times 2) = 0.125$ Hz/s, instead of 0.05 Hz/s. The numbers are illustrative.

:::figure fig-inertia-share

**What a faster RoCoF costs.** There are three consequences.

1. **Less time.** The frequency reaches its limits sooner. The governors of [[frequency-stability]] need seconds to deliver their power, the steam or water has to move, and the drop continues until they catch up. With less inertia the same governors catch up later, relative to the fall, and the *nadir* (the lowest frequency) is lower. The lab below makes this concrete: reduce $H$ and watch the nadir.
2. **RoCoF relays.** Some generators, especially small distributed ones, are fitted with protection that trips them when the rate of change exceeds a threshold, as a way to detect islanding (the unit finds itself alone with a local load, and the frequency drifts). <!-- verify: that RoCoF is used as an anti-islanding (loss-of-mains) protection on distributed generation, and that thresholds historically were of the order of 0.125 to 1 Hz/s depending on country --> In a grid with little inertia, a large loss can exceed that threshold in the whole area, and the relays then disconnect generation that was not at fault, which makes the imbalance worse. This was a concern in Great Britain and Ireland, and led to revised settings. <!-- verify: GB and Ireland revision of RoCoF relay settings (for example the 2019–2022 Accelerated Loss of Mains Change Programme in GB); check the name and dates -->
3. **Measurement.** RoCoF is not a number one reads at an instant: the frequency has to be estimated over a window, usually of 100 ms to 500 ms. A short window gives noise; a long one gives delay. So the converter's own control or the relay deals with a number that is partly a measurement artefact.

**Synthetic inertia and fast frequency response.** Two different ideas are in use, and it is worth keeping them apart.

- **Synthetic (virtual) inertia** reacts to the *rate of change* of frequency: the plant injects power in proportion to $\mathrm{d}f/\mathrm{d}t$, so that it adds an equivalent of stored energy. Its effect is on the first seconds, and it needs a measurement of the rate.
- **Fast frequency response (FFR)** reacts to the *deviation* of frequency, or to a threshold: the plant delivers a block of power within a fraction of a second to a few seconds, much faster than the primary reserve. <!-- verify: FFR products and their speed in Great Britain (Dynamic Containment), Ireland (FFR) and the Nordic area; check delivery times -->

Batteries are well placed for both. In a grid-following converter both rely on measuring the frequency, with the delay that this implies; in a grid-forming one the response happens as the angle moves, as described in [[grid-following-forming]]. Wind turbines can borrow kinetic energy from their rotors for some seconds, and pay it back afterwards, which produces a dip in power after the support; solar plants need to be curtailed beforehand to have anything to give.

**Synchronous condensers.** A synchronous machine can be run with no turbine at all, just to spin, produce or absorb reactive power, and provide inertia and short-circuit current. Several operators have installed them, or converted retiring generators, for exactly these reasons. <!-- verify: synchronous condensers installed or converted for inertia and short-circuit power (for example in Great Britain, Ireland, South Australia, Germany); check examples --> They are heavy and not cheap, but they provide inertia and strength in the form that the rest of the grid was designed for.

**Operational limits: the Irish example.** Ireland is a synchronous island with little interconnection and a lot of wind, so it met the problem early. EirGrid, the operator, limits the *system non-synchronous penetration* (SNSP), the share of instantaneous demand plus exports supplied by non-synchronous sources. The limit was raised in steps over several years, from 50 % towards 75 %, as studies and the performance of the fleet allowed it, alongside a revision of the RoCoF standard that generators must withstand, to 1 Hz/s. <!-- verify: EirGrid SNSP limit history (50 % to 55, 60, 65, 70 % and 75 %) with dates, and RoCoF standard of 1 Hz/s measured over 500 ms; consult the DS3 programme documents --> This is a typical response: instead of a fixed rule of "no more than so much", the operator identifies which services (inertia, fast response, short-circuit level, voltage control) limit the share, and procures them.

**South Australia, 28 September 2016.** A severe storm took down several transmission lines and the state's wind farms disconnected after a series of voltage dips, and the interconnector to the neighbouring state tripped on overload; the resulting islanded system could not hold its frequency, and supply was lost across the state. <!-- verify: South Australia 28 September 2016 sequence (storm, tower collapses, multiple faults, wind farm protection settings reducing output after repeated voltage dips, Heywood interconnector trip, high RoCoF and loss of the islanded system); consult the AEMO final report of March 2017 --> The operator's report found that the high RoCoF after the loss of the interconnector was too fast for the system to recover, and that the wind farms' protection settings, which reduced their output after repeated voltage dips, were an important cause. <!-- verify: AEMO's findings on RoCoF and on the wind farm settings --> The event is a lesson about converters, not only inertia: how they ride through faults is as important as the stored energy.

**Great Britain, 9 August 2019**, described in [[frequency-stability]], showed the same theme with a different mix: the loss of two sources in a few seconds, with less inertia than in the past, took the frequency down faster than the largest single loss for which the reserves were sized.

## What a grid with only converters needs

Consider the extreme, where at some hours every source is a converter. There are no machines to supply inertia, strength or a voltage reference. The system still needs:

- **A voltage reference.** At least some converters must be grid-forming ([[grid-following-forming]]).
- **Inertia-like behaviour**, from grid-forming control with an energy source behind it, from fast frequency response, or from synchronous condensers.
- **Fault current**, enough for protection to see faults ([[protection]]); converters give it, but only up to their current limit.
- **Voltage control**, which becomes the converters' job too ([[voltage-control]]).
- **Black-start and restoration** from sources that do not depend on the grid being alive.

Real grids have not reached this and may not: the likely path is a mix. Some operating periods, notably in South Australia and Ireland, have already run at very high instantaneous shares of converter-connected generation. <!-- verify: instantaneous non-synchronous shares reached (South Australia and Ireland, values and dates); check AEMO and EirGrid reports -->

## Lab

:::lab frequency-event

## Toward the grid

The phenomenon is a design question, not a prediction of failure. The tools exist: a market for inertia and fast response, grid-forming codes, synchronous condensers and relay settings that are consistent with the new conditions. What remains is to coordinate them, because the limit on converter share is not one number but a function of everything else on the grid at that moment. The same theme returns in [[converter-driven-stability]], where it is the control loops of converters, and not only the absence of rotors, that limit the grid.

## Problems

:::problem system-inertia-rocof

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- AEMO, *Black System South Australia 28 September 2016: final report*, March 2017. <!-- verify: title and date -->
- EirGrid and SONI, *DS3 programme* documents on SNSP and the RoCoF standard. <!-- verify: title and years -->
- National Grid ESO, *Technical report on the events of 9 August 2019*, 2019.
- ENTSO-E, *Future system inertia*, 2015, and *Inertia and rate of change of frequency (RoCoF)*, 2020. <!-- verify: titles and years -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
