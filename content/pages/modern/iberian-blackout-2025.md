---
title: The Iberian blackout, 28 April 2025
type: event
part: modern
year: 2025
summary: "At 12:33 on 28 April 2025 mainland Spain and Portugal went dark in about 25 seconds. Not a lack of power but an excess of voltage: an overvoltage spiral, as reconstructed by the ENTSO-E Expert Panel."
prerequisites: [major-blackouts, voltage-control]
links:
  - { to: major-blackouts, type: special-case-of }
  - { to: voltage-control, type: related, note: the failure of dynamic voltage control }
  - { to: low-inertia-grids, type: related, note: inertia was not the cause, according to the report }
  - { to: frequency-stability, type: related }
  - { to: voltage-stability, type: related }
  - { to: converter-driven-stability, type: related, note: the 0.63 Hz forced oscillation }
  - { to: modal-analysis, type: related, note: the 0.2 Hz inter-area mode }
  - { to: pmu-wams, type: related, note: PMU data reconstructed the sequence }
  - { to: interconnection, type: related, note: the links with France and Morocco }
  - { to: grid-following-forming, type: related }
  - { to: protection, type: related, note: overvoltage protection settings }
equations: [shunt-voltage-step, rocof]
---

## Story

**A sunny Monday.** 28 April 2025 was, in the words of the ENTSO-E Expert Panel, a typical spring day in Spain: mild, mostly sunny, with solar output similar to the days before. Renewable production rose through the morning, prices fell, and Spain's exports reached about 5 GW. At 12:33 mainland Spain and Portugal lost their entire supply, the largest blackout in Europe in two decades. A few minutes later only a handful of loads in France had noticed (about 7 MW, and one nuclear plant tripped).

**Two reports.** The Spanish government's analysis committee published its report on 17 June 2025; Red Eléctrica published its own on 18 June. The Expert Panel of ENTSO-E, the European association of transmission operators, published a factual report on 3 October 2025 and its final report, with the root causes and recommendations, on 20 March 2026. This page follows the final report, which collected data from the operators of Spain, Portugal and France, from distribution operators, more than forty generating companies and two inverter manufacturers. All times are Central European Summer Time.

**What it was not.** It was not a shortage of power: Spain was exporting. It was not a cyber attack: the government committee's working group found no evidence of one. And, according to the Expert Panel's simulations, it would not have been prevented by more inertia. It was a voltage problem, the opposite of the classic collapse of [[voltage-stability]]: voltages that rose until the plants protected themselves by tripping.

## What happened

### The system that morning

:::figure fig-iberia-system

**A south-west full of sun.** At 12:32 the south-west of Spain produced 18.7 GW for a local demand of 8.3 GW, 12.9 GW of it from solar PV. The surplus flowed north and to the borders over long 400 kV lines: the angle between Carmona, near Seville, and S. Llogaia, near the French border, was about 80°. Two cross-border lines were out for planned maintenance, among them the Brovales–Alqueva 400 kV tie between Spain and Portugal.

**A wide voltage band, few units to hold it.** Spain operated its 400 kV grid with an upper limit of 435 kV, wider than its neighbours (Portugal kept 380–420 kV). From about 10:30 the voltage became more variable and briefly approached 435 kV. The government committee noted that ten synchronous plants were scheduled for voltage control that day, and that the number connected was the lowest of the year. The renewable plants, under the rules then in force, ran at a **fixed power factor**: they absorbed reactive power in proportion to their active power, and did not respond to the voltage.

**Two oscillations.** Between 12:03 and 12:08 the Iberian system swung at 0.63 Hz. The Expert Panel classifies it as a *forced oscillation* from converter-driven instability ([[converter-driven-stability]]), with its largest amplitude between Carmona and Almaraz, next to an inverter-based plant. Between 12:19 and 12:22 came a classic inter-area oscillation at 0.2 Hz, the east–centre–west mode of Continental Europe ([[modal-analysis]]), which the first may have helped to excite. To damp them, the operators reduced exports to France, coupled lines in the south of Spain and changed the operating mode of the HVDC link with France. It worked, but each of these measures raised the voltage: coupling lines adds their charging capacitance, and lighter flows leave lines below their natural load, where they produce reactive power (see [[line-models]]). Some shunt reactors had also been switched out earlier, during low-voltage spells of the oscillations. At 12:32:00 the 400 kV voltages were below 420 kV and the oscillations had died down.

### The last 85 seconds

:::figure fig-iberia-sequence

1. **12:32:00 to 12:32:57: a slow drift.** Voltages at many nodes rose. Large renewable plants in Spain reduced their output by about 500 MW in total; because they held a fixed power factor, they also absorbed less reactive power. The net load seen from the transmission grid rose by about 317 MW, partly from small rooftop PV inverters disconnecting on overvoltage and partly from loads that draw more at higher voltage ([[load-models]]). Another 208 MW of wind and solar units dropped or tripped, for reasons not established.
2. **12:32:57: Granada.** A 400/220 kV transformer near Granada tripped on overvoltage protection on its 220 kV side, disconnecting 355 MW of PV, wind and solar-thermal plants that were also absorbing 165 Mvar. The 400 kV voltage there was 417.9 kV, below the limit. Its loss added a step to the voltage.
3. **12:33:16: Badajoz.** Two sets of trips at two 400 kV substations near Badajoz removed 727 MW of PV and solar thermal, on overvoltage protection, at an estimated 432.4 kV.
4. **12:33:17 to 12:33:18: everywhere in the south and west.** 928 MW of wind and solar tripped in Segovia, Huelva, Badajoz, Sevilla and Cáceres. Most trip causes could not be established; the Panel found that some plants' overvoltage settings were below the voltages they were required to withstand. In all, more than 2.5 GW had been lost since 12:32:00, and the voltage in the south was rising sharply, dragging up Portugal's too.
5. **12:33:19: loss of synchronism.** With generation falling, the frequency fell and the angle to the rest of Europe grew. Spain and Portugal began to lose synchronism with the Continent. Load shedding and the defence plans of both countries operated as designed between 12:33:19 and 12:33:22, but could not save the system.
6. **12:33:20.473** the link to Morocco tripped on underfrequency; **12:33:21.535** the AC lines between France and Spain opened on loss-of-synchronism protection, which kept the disturbance out of the rest of Europe. The peninsula was an island, still losing generation. The RoCoF stayed within 1 Hz/s until 12:33:20.56, by which time the frequency was already near 49 Hz.
7. **12:33:23.960** the HVDC link to France, still exporting in constant-power mode, tripped. Voltage and frequency collapsed in both countries.

### Why the voltage ran away

:::figure fig-iberia-spiral

The mechanism is a positive feedback. A plant that trips on overvoltage takes with it the reactive power it was absorbing; the voltage at the plants nearby rises; more of them trip. The size of each step is the ratio of reactive power to grid strength:

:::equation shunt-voltage-step

The loss of 165 Mvar of absorption at Granada, or of the larger amounts in the next twenty seconds, was a large fraction of what a lightly loaded southern grid could take. Nothing reacted fast enough to stop it. The Panel's root cause tree lists, without ranking them:

- the reactive power of several conventional units, under the rule (Operational Procedure 7.4) that asked them to follow a reference, reached that reference in less than 75 % of the hourly samples; the rule set no requirement on dynamic behaviour and no penalty;
- the renewable plants' fixed power factor, by which they did not respond to voltage, and by which any drop in their output also cut their reactive absorption;
- shunt reactors switched by hand, which takes minutes; in the last episode the dispatchers had no time to act;
- protection settings at some plants below the required withstand voltages, and the small margin, in Spain's wide voltage band, between the operating limit and the voltage at which generators may disconnect;
- the design of voltage control in some shared local generation networks, behind the transmission connection point, not aligned with system needs;
- the two oscillations and the measures taken against them, which raised the voltage.

Simulations by the Panel show that larger reactive margins could have let the system run at lower voltage and survive. The analysis of inertia shows that even a much higher inertia would not have avoided the loss of synchronism, because the cascade of generator trips removed the synchronising torque too fast. The frequency is how the collapse ended, not how it began:

:::equation rocof

## Restoration

:::figure fig-iberia-restoration

Both operators started their restoration plans at once. The grid was rebuilt from two directions: *top-down*, by energising lines from France (Argia–Hernani at 12:43, Baixas–Vic at 13:35) and from Morocco (from 13:04, resynchronised at 14:34 after a trip), and *bottom-up*, from hydro and gas plants able to start without external supply. Several black-start attempts failed, or their islands did not hold; those areas were re-energised later from a neighbouring zone. By 15:07 all Spanish nuclear plants had external supply for their auxiliaries. At 18:36 a 220 kV line from Spain brought continental frequency back to Portugal; at 19:32 the southern zone, connected with Morocco, was synchronised with the northern one. The Portuguese transmission grid was fully restored at 00:22 on 29 April, the Spanish one at about 04:00: about 12 and 16 hours. The Panel noted problems with voice communication at several distribution operators and generators, and poor observability of the distribution grids used in bottom-up restoration.

## Lessons

**Voltage control must be dynamic, and everyone's job.** A grid where most of the generation sits behind converters running at a fixed power factor has lost most of its automatic voltage control. Since the incident Spain has moved to a reinforced operating mode with more synchronous units scheduled, and the procedure that lets renewable plants control voltage (PO 7.4 for asynchronous plants) has been brought into force; the Panel's recommendations go further, to automatic switching of reactive devices, requirements on dynamic reactive behaviour, and protection settings coordinated with withstand requirements across Europe. These are the themes of [[voltage-control]] and [[grid-following-forming]].

**A grid can fail upwards.** Textbooks teach voltage collapse; Iberia showed the opposite, a cascade of overvoltages at light load in a grid rich in cables, long unloaded lines and converters. The margin that mattered was the reactive power the system could still absorb.

**Data.** Without PMUs across Europe ([[pmu-wams]]) the sequence could not have been reconstructed to the millisecond; without fault recorders at many plants, the cause of most trips could not be established at all.

## Sources

- ENTSO-E Expert Panel, *Grid Incident in Spain and Portugal on 28 April 2025: Final Report*, 20 March 2026; chapter 1 (summary), sections 1.2–1.5, figures 1-4, 1-7, 1-12, 1-15, 1-16.
- ENTSO-E Expert Panel, *Factual report* on the grid incident in Spain and Portugal on 28 April 2025, 3 October 2025.
- Government of Spain, Comité para el análisis de las circunstancias que concurrieron en la crisis de electricidad del 28 de abril de 2025, report (non-confidential version), 17 June 2025; summary in the press release of the Ministry for the Ecological Transition (MITECO), 17 June 2025.
- Red Eléctrica, report under Operational Procedure 9, 18 June 2025.
