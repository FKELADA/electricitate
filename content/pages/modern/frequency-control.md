---
title: Frequency control and reserves
type: method
part: modern
summary: "Frequency is held by three layers of reserve, each slower and more precise than the one before: droop within seconds, an automatic central controller within minutes, and scheduled or manual action after that."
prerequisites: [frequency-stability, excitation-and-governors]
links:
  - { to: swing-equation, type: derives-from }
  - { to: frequency-stability, type: derives-from, note: the physics that control acts on }
  - { to: excitation-and-governors, type: used-in, note: primary control is the governor droop }
  - { to: interconnection, type: related, note: tie-lines and control areas }
  - { to: system-operators, type: used-in, note: run by each TSO }
  - { to: low-inertia-grids, type: related }
  - { to: battery-storage, type: related, note: fast reserves }
  - { to: ai-electricity-demand, type: prerequisite-for }
equations: [area-control-error, governor-droop, power-frequency-characteristic, steady-state-frequency-deviation, rocof]
problems: [ace-neighbour-trip]
labs: [frequency-event]
---

## Story

**Three layers.** After a plant trips, three things must happen, in this order, and each by a different mechanism. First the frequency must stop falling. Then it must return to 50 Hz (or 60 Hz). Then the reserves that were used must be replaced, so that the grid is ready for the next event. Operators call these *primary*, *secondary* and *tertiary* control, and each has a different job. <!-- verify: ENTSO-E product names and timing: FCR (primary, full within 30 s), aFRR (secondary, minutes), mFRR and RR (tertiary, about 12.5 to 15 minutes for mFRR); consult the System Operation Guideline (EU) 2017/1485 -->

:::figure fig-reserve-timeline

**Who does what.** Primary control is local and automatic: each unit reacts to the frequency it sees. Secondary control is central and automatic: one controller per area reads the area's exchanges and the frequency, and sends set points. Tertiary control is human or market-driven: the operator or a platform activates offers of generation or demand, minutes ahead. The speed falls and the scope widens from one layer to the next.

## Formalisation

**Primary control (FCR).** The *frequency containment reserve* is the droop response of the governors ([[excitation-and-governors]]):

:::equation governor-droop

Units share a change of load in proportion to rating over droop, without communication. The sum over the whole area gives the characteristic

:::equation power-frequency-characteristic

and, once the frequency stops moving, the quasi-steady deviation

:::equation steady-state-frequency-deviation

Primary control *contains* the deviation but does not remove it: a deviation of 150 mHz remains, for example, after the reference incident described below. The inertia of the first seconds ({{eq:rocof}}) decides how fast it falls; primary control, with the load's damping, decides where it stops. In Continental Europe the reserve must be fully deployed within 30 s, and every unit that provides it must keep the response up for a stated period. <!-- verify: FCR full activation within 30 s and the 15 minutes endurance requirement; check SOGL and the 2023 changes -->

**Secondary control: restoring the frequency and the exchanges.** An interconnected area is made of control areas, each run by an operator and exchanging power with its neighbours along tie-lines. After a loss, *every* area's generation rises by droop. The area where the plant tripped imports more than scheduled; the others export more than scheduled. Frequency is low everywhere. Who should restore the balance? The area that has the problem.

The controller of each area reads the *area control error*:

:::equation area-control-error

with the exchanges measured against schedule, the characteristic {{sym:powerFrequencyCharacteristic}} of that area, and the frequency deviation {{sym:frequencyDeviation}}. The idea is *tie-line bias control*, attributed to Nathan Cohn in the 1950s. <!-- verify: Nathan Cohn and the origin of tie-line bias control (1950s) --> The sign matters. An area that lost a plant has extra imports, so its exchange deviation is negative and, because the frequency is low, the term {{sym:powerFrequencyCharacteristic}} {{sym:frequencyDeviation}} is negative too: the two add and the ACE is large and negative. An area elsewhere has extra exports, positive, but the frequency term, negative, cancels it: its ACE is close to zero. So only the area at fault corrects. This is the *non-intervention rule*: the other areas must not use their own secondary reserves to help in a case that is not theirs. They have already helped through primary control, and if they also helped through secondary, the area at fault would not be pushed to restore its own balance, and the reserves would be spent in the wrong place. Their ACE tells them they need not act.

For this to work, each area's {{sym:powerFrequencyCharacteristic}} in its ACE should be close to its true share of the characteristic. If it is set too low, the area under-reacts; too high, and it over-reacts to a frequency deviation that originates elsewhere. The problem below uses a neighbour's trip to show the numbers. <!-- verify: that the ACE bias in practice is set near the area's share of the network characteristic (K-factor in ENTSO-E terminology) -->

The controller is typically an integrator that sends out a request to units in the area in proportion to their participation factors. It is slow by design, with a time constant of minutes, because it must not interact with primary control. The product is *aFRR*, automatic frequency restoration reserve, and it should restore the frequency and the exchanges within about 15 minutes. <!-- verify: aFRR full activation time (within 5 minutes) and the restoration of frequency within 15 minutes in the SOGL -->

**Tertiary control and replacement.** After the first minutes the units that provided FCR and aFRR have moved off their set points. Tertiary control, *mFRR* (manual frequency restoration reserve) and *replacement reserve*, brings other units to take over, so that the first two layers recover their margins. In most markets these are offers sent to a platform; the operator accepts them as needed. The timescale of mFRR activation in Europe is about 12.5 to 15 minutes. <!-- verify: mFRR activation time of 12.5 to 15 min (the 12.5 min figure under the MARI platform design), RR about 30 minutes or more -->

**Time error correction.** A frequency kept at 50 Hz *on average* is not enough for clocks that count cycles. If the frequency has stayed a little low for a day, an electric clock based on the grid has lost some seconds. Continental Europe therefore tracks the accumulated *time deviation* against the true time and, beyond a threshold, asks for a small offset of the frequency target in the opposite direction (a few mHz) for a while. <!-- verify: time deviation thresholds and offsets (±20 s limits, 49.99/50.01 Hz targets) in the ENTSO-E rules --> It is a small control, usually invisible, that shows how a shared frequency becomes a shared clock.

**Balancing markets.** Reserves are paid for being available (capacity) and for the energy they deliver. Operators buy FCR, aFRR and mFRR in auctions and, in the European single market, exchange balancing energy through platforms, so that a cheap offer in one country serves another. The consequence is that the reserve is no longer simply the margin of large power stations; batteries, wind farms and demand can provide it, if they can respond fast enough and keep it up. <!-- verify: European balancing platforms (PICASSO for aFRR, MARI for mFRR, TERRE for RR); check names and states -->

**Deterministic frequency deviations.** The frequency is not flat even without incidents. Markets trade by the hour, or by 15 minutes, and generation schedules change in steps at the hour while demand moves smoothly. A scheduled power step of the order of a few gigawatts leaves a deviation at each change of hour, in the morning and evening in particular, which the reserves then correct. <!-- verify: deterministic frequency deviations at the hourly schedule changes in Continental Europe (ENTSO-E studies, about 2018 onwards), with the sizes and the mitigation measures such as shorter ramps and 15-minute products -->

**Dimensioning: the reference incident.** The amount of FCR is set by the largest incident the system must survive without load shedding. In Continental Europe this is 3000 MW, two large units, giving a quasi-steady deviation of 200 mHz at most and a dynamic one of 800 mHz. <!-- verify: reference incident 3000 MW; limits 800 mHz and 200 mHz; FCR dimensioning 3000 MW for the whole synchronous area, shared among countries in proportion to production and consumption --> With a characteristic of about 19.5 GW/Hz, the settled deviation is $3000/19\,500 = 0.15$ Hz. <!-- verify: network characteristic of about 19.5 GW/Hz in planning --> The inertia sets how fast; it is the reserve that sets how far.

**With less inertia.** The sequence of layers does not change, but the first layer is under more pressure: lower $H$ means a faster fall and a lower nadir for the same reserve ([[low-inertia-grids]]). So some operators have introduced faster products, delivered in a second or less, and require the providers to measure frequency fast, with the response time as part of the contract.

## Lab

:::lab frequency-event

## Toward the grid

The layers are being rebuilt from the bottom. Batteries make fast reserves cheap, and demand response and converters can add to them, but they have limits: a battery has a state of charge, which has to be managed so that it can respond in both directions, and a plant that responds to the frequency measurement is only as fast as its measurement and its control. Meanwhile the mix of plants that supply the slower layers is changing, as thermal units retire. Questions of how much reserve, of which speed, with which endurance, are the main design questions of frequency control for the coming years. A new load, for instance the data centres considered in [[ai-electricity-demand]], can also change the incident that sets the reserve.

## Problems

:::problem ace-neighbour-trip

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 11.
- N. Cohn, *Control of Generation and Power Flow on Interconnected Systems*, Wiley, 1966. <!-- verify: title, year -->
- ENTSO-E, *Continental Europe Operation Handbook*, policy 1 (load-frequency control and performance). <!-- verify: title and policy numbering -->
- Commission Regulation (EU) 2017/1485 (System Operation Guideline). <!-- verify: regulation number -->
- ENTSO-E, *Deterministic frequency deviations: 2nd stage report*, 2019. <!-- verify: title, year -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
