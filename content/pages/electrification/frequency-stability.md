---
title: Frequency stability
type: concept
part: electrification
summary: When a plant trips, the frequency of the whole synchronous area falls. Inertia sets how fast, the governors where it stops, and the characteristic of the network how far it settles.
prerequisites: [swing-equation, synchronous-machine]
links:
  - { to: stability-classification, type: special-case-of }
  - { to: swing-equation, type: derives-from, note: the energy balance of the whole area }
  - { to: excitation-and-governors, type: related, note: the governor and its droop }
  - { to: frequency-control, type: prerequisite-for, note: reserves and secondary control }
  - { to: low-inertia-grids, type: prerequisite-for }
  - { to: interconnection, type: related, note: one frequency across the whole area }
  - { to: major-blackouts, type: explains }
  - { to: synchronous-machine, type: related }
equations: [power-frequency-characteristic, steady-state-frequency-deviation, rocof, governor-droop]
problems: [frequency-deviation-europe]
labs: [frequency-event]
---

## Story

**One number for the whole continent.** In a synchronous area every generator and every synchronous motor turns in lockstep, so the frequency is the same everywhere, up to small transient differences. It is also the one quantity that says whether generation and load are in balance: if generators put in more than the load takes, the rotating masses speed up; if less, they slow down. Frequency is the grid's pulse.

**What the operator fears.** A large plant that trips takes its power out of the balance in a fraction of a second. The remaining machines have to make it up, at once and from their stored energy, then from their governors, then from reserves. If the imbalance is too large or too fast, the frequency crosses the thresholds where load is disconnected automatically, and if that is not enough, generating units trip on protection and the fall accelerates. Frequency stability is the ability to avoid that outcome.

## Formalisation

**The sequence after the loss of a plant.** Four phases follow, each with its own physics and time scale.

1. **Inertia (first seconds).** Before any control acts, the missing power $\Delta P$ is taken from the kinetic energy of the rotors. The rate of change of frequency (RoCoF) is

:::figure fig-frequency-dip

:::equation rocof

where $H$ and $S$ are the inertia constant and rated power of the machines in the area, summed. As an illustration (assumed numbers, not a measured case): a loss of 1 % of the synchronised power in an area with an average $H$ of 5 s gives $50 \times 0.01 / (2 \times 5) = 0.05$ Hz/s at the start. The RoCoF is at its steepest in the first instants and is read by the grid's protection in some countries as a sign of islanding.

2. **Primary control (seconds to 30 s).** Governors increase the turbine power in proportion to the frequency drop, according to their droop:

:::equation governor-droop

A 5 % droop means a 5 % frequency fall would take a unit from no load to full load; units share a change of load in proportion to their rating over their droop, without any communication ([[excitation-and-governors]]). Governors are not instant: steam and water have to flow. The fall therefore continues until the governors' extra power catches up with the imbalance. The lowest point is the **nadir**. The nadir depends on the inertia, the speed of the governors and the size of the loss, all three; no single formula gives it, which is why it is read from a simulation or from the lab below.

3. **Quasi-steady state (about 30 s onward).** Once the frequency stops moving, the power is balanced again, and the swing equation says the imbalance has been absorbed by the governors and by the self-regulation of the load. With a characteristic of the whole area

:::equation power-frequency-characteristic

where $D$ is the load damping (loads, mostly motors, take a bit less power when the frequency falls, about 1 to 2 per cent per per cent), the deviation settles at

:::equation steady-state-frequency-deviation

Inertia does not appear in it: it controls the speed of the fall, not where it settles.

4. **Secondary control (minutes).** The deviation left by droop is not acceptable in the long run. A central controller, the automatic generation control or frequency restoration, shifts the set points of selected units until the frequency is back at 50 Hz and the scheduled exchanges between areas are respected. Tertiary actions, manual or market-based, then replace the reserves that were used. <!-- verify: ENTSO-E terminology: FCR (primary), aFRR (secondary), mFRR (tertiary), RR; check current names and timing (FCR full activation 30 s, aFRR up to about 5 minutes) -->

**The European reference.** For Continental Europe, ENTSO-E sizes its reserves for a **reference incident** of 3000 MW (two large units tripping together). The rules aim to keep the maximum dynamic deviation, the nadir, within 800 mHz and the quasi-steady deviation within 200 mHz, with the primary reserve (FCR) fully deployed within 30 s. <!-- verify: ENTSO-E Continental Europe operational parameters: reference incident 3000 MW, maximum instantaneous deviation 800 mHz, maximum steady-state deviation 200 mHz, FCR full activation within 30 s --> The characteristic is planned at about 19.5 GW/Hz. <!-- verify: 19.5 GW/Hz network characteristic used in planning; check the current value --> With that figure the reference incident settles at about $3000 / 19\,500 \approx 0.15$ Hz, inside the 0.2 Hz limit. Try the numbers in the problem below.

**Load damping and its limits.** Self-regulation is a free gift of the load, which explains part of why networks survive: but it depends on the type of load. Resistive loads contribute almost nothing; induction motors contribute a lot; loads behind power electronics with constant-power control contribute nothing, and the trend is against it. See [[load-models]].

**Under-frequency load shedding.** If the frequency falls well past the nadir limit, automatic relays disconnect blocks of load in steps. In Continental Europe the first step is generally around 49 Hz, with further steps below, shedding some tens of percent of the demand overall. <!-- verify: ENTSO-E Network Code on Emergency and Restoration: first UFLS step at about 49 Hz, total shed 45 % of load at 48 Hz or similar; check before quoting numbers --> The principle is the same as under-voltage shedding in [[voltage-stability]]: give up a part to save the whole. It is a protection of last resort, not a regular control.

**Islanding, and the other direction.** When a system splits, each island has its own balance. The island that was exporting power now has too much generation: the frequency rises, and units must curtail or trip on over-frequency. The importing island has too little and its frequency falls. Whether each island survives depends on whether its governors and shedding schemes can cope with the imbalance that the split created.

**Two real events.** On 4 November 2006 a planned line outage in northern Germany, followed by a chain of overloads, split the Continental European system into three areas. The western area, with a large generation deficit, saw its frequency fall to about 49 Hz and load shedding restore it, while the north-east area, with excess generation, saw it rise. <!-- verify: 4 November 2006 split: cause (Ems river crossing line disconnection, Conneforde-Diele), three areas, western frequency near 49 Hz, north-eastern near 51.4 Hz; consult the UCTE final report 2007 before quoting --> On 9 August 2019 in Great Britain, after a lightning strike on a transmission line, a gas-fired plant and an offshore wind farm tripped in quick succession, the frequency fell to about 48.8 Hz and low-frequency demand disconnection cut supply to about 1.1 million customers. <!-- verify: GB 9 August 2019 event: sequence (lightning, Hornsea, Little Barford), lowest frequency about 48.8 Hz, about 1.1 million customers disconnected; consult the Ofgem/E3C and National Grid ESO reports --> The reserves held at the time were sized for the largest single loss; the event involved more than one. <!-- verify: that the reserve sizing followed the largest single loss (secured loss) and the event exceeded it -->

## Lab

:::lab frequency-event

## Toward the grid

The picture above assumes that the rotating inertia is large and slow. As synchronous generators are replaced by inverter-based sources, $H$ falls, the RoCoF after the same loss grows and the nadir comes sooner, so that governors, or what replaces them, have less time. The grid then needs fast frequency response from batteries, from wind turbines and from demand, and the relays tuned for a given RoCoF have to be revisited: see [[low-inertia-grids]] and [[frequency-control]].

Frequency is the large-scale signal, and the voltage problem of [[voltage-stability]] is the local one; the two are linked through generator limits and load behaviour, as the classification in [[stability-classification]] points out. The oscillatory side of the same machines, much faster than the frequency fall, is the subject of [[small-signal-stability]] and [[modal-analysis]]. The energy balance underneath is the [[swing-equation]].

## Problems

:::problem frequency-deviation-europe

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 11.
- ENTSO-E, *Continental Europe Operation Handbook* and the System Operation Guideline (EU) 2017/1485. <!-- verify: regulation number and the load-frequency control and reserves requirements -->
- UCTE, *Final report: system disturbance on 4 November 2006*, 2007. <!-- verify: title and date -->
- National Grid ESO, *Technical report on the events of 9 August 2019*, 2019; Ofgem and BEIS, E3C reports. <!-- verify: titles and dates -->
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- P. Kundur et al., "Definition and classification of power system stability", *IEEE Transactions on Power Systems*, 19(3), 2004.
