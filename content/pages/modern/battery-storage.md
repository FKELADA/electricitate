---
title: Battery energy storage
type: device
part: modern
summary: "A grid battery is rated in power and in energy, two different numbers. Because its converter reacts in milliseconds, it became the fastest tool for balancing frequency."
prerequisites: [converters]
links:
  - { to: converters, type: derives-from }
  - { to: voltaic-pile, type: related, note: the first battery, two centuries earlier }
  - { to: frequency-control, type: used-in, note: fast frequency response and FCR }
  - { to: grid-following-forming, type: related, note: grid-forming batteries }
  - { to: low-inertia-grids, type: related }
  - { to: photovoltaics, type: related }
  - { to: wind-power, type: related }
equations: [battery-energy, round-trip-efficiency, energy-constant-power]
problems: [battery-duration]
---

## Story

**From the pile to the grid.** Volta's pile (1800, see [[voltaic-pile]]) was a primary battery: used once. The first rechargeable one was the lead-acid battery of Gaston Planté, in 1859 <!-- verify: Planté's lead-acid battery, 1859 -->, still the most widely produced battery in the world, in cars and in backup supplies. Lithium-ion cells were commercialised by Sony in 1991 <!-- verify: Sony commercialised the lithium-ion cell in 1991 -->, after work by John Goodenough, Stanley Whittingham and Akira Yoshino, who shared the Nobel Prize in Chemistry in 2019 <!-- verify: Nobel Prize in Chemistry 2019 to Goodenough, Whittingham, Yoshino -->. Mass production for phones, then electric vehicles, cut the cost of cells by around an order of magnitude over a decade or so, making grid-scale batteries possible.

**Hornsdale.** In South Australia, after the blackout of 2016 (see [[major-blackouts]]), the Hornsdale Power Reserve was built in 2017, with 100 MW and 129 MW h at opening <!-- verify: Hornsdale Power Reserve, 2017, 100 MW / 129 MW h at opening, later expanded to 150 MW / 193.5 MW h -->. It showed, in public, that a battery could respond to a trip of a power plant in a fraction of a second, and it earned much of its revenue from frequency services. Many projects followed, in California, Great Britain, Germany and elsewhere.

## Formalisation

**Energy and power are different.** A battery has a voltage {{sym:voltageRms}} (about 3.2 to 3.7 V per Li-ion cell, added in series) and a capacity of charge {{sym:charge}} (ampere-hours). The energy it stores is, to a good approximation, the average voltage times the charge delivered:

:::equation battery-energy

A cell of 3.6 V and 5 A h stores 18 W h (note that 1 A h is 3600 C). The **power** that the battery can deliver is a different limit, set by the current the cells and converter can carry. Grid batteries therefore carry two ratings: **MW**, how fast, and **MW h**, how long. The ratio is the *duration*, obtained from the energy at constant power:

:::equation energy-constant-power

A 100 MW / 129 MW h battery can deliver its full power for 1.29 h. Most grid batteries have a duration of one to four hours <!-- verify: typical grid battery durations of 1–4 h -->. For the same energy, a shorter duration means more power and more expense on converters.

**C-rate.** The current of a cell is also given as a multiple of its capacity: 1C discharges it in one hour, 2C in half an hour, 0.25C in four hours. High C-rates heat the cell (Joule losses, $R\,i^2$) and shorten its life.

**Round-trip efficiency.** Energy is lost in charging and discharging, in the converter and in the auxiliary loads (cooling). The *round-trip efficiency* is what comes out over what went in:

:::equation round-trip-efficiency

About 85 to 90 % for lithium-ion systems, including their converters; 70 to 80 % for pumped hydro; 30 to 40 % for hydrogen produced by electrolysis and burnt, or used in a fuel cell, again <!-- verify: round-trip efficiencies: Li-ion 85–90 %, pumped hydro 70–80 %, power-to-hydrogen-to-power 30–40 % -->.

**Chemistries.**

- **Lead-acid**: cheap, mature, heavy, short cycle life (a few hundred to a couple of thousand cycles) and limited depth of discharge <!-- verify: lead-acid cycle life of a few hundred to ~1500 cycles -->.
- **Lithium-ion NMC** (nickel–manganese–cobalt): high energy density, widely used in vehicles and in many grid systems; more sensitive to heat, with thermal runaway risks that call for careful design.
- **Lithium iron phosphate (LFP)**: lower energy density and voltage, but safer, with a longer life of several thousand cycles and no cobalt. It has become dominant for stationary storage <!-- verify: LFP's growing share of stationary storage installations in the 2020s -->.
- **Flow batteries** (for example vanadium): the energy is stored in tanks of liquid electrolyte, pumped through a cell stack. Power (the stack) and energy (the tanks) are sized independently, and the life is long, but the density is low and the system complex. It suits long durations.

**Cycling and ageing.** A battery loses capacity in two ways: with each charge–discharge cycle (depending on depth of discharge, C-rate and temperature) and with time, even unused (*calendar* ageing), faster when hot and when stored fully charged. The end of life is commonly taken as 70 to 80 % of the initial capacity <!-- verify: end of life defined at 70–80 % of initial capacity -->. Operators hold the state of charge in a middle band and manage the temperature to extend life. The cost of ageing is part of the economics of every service below.

## Toward the grid

**What a battery does for the grid.**

- **Fast frequency response and frequency containment reserve (FCR).** A battery with a converter can change its power in tens to hundreds of milliseconds, much faster than a turbine's governor. In Europe FCR must be fully delivered within 30 s <!-- verify: ENTSO-E FCR full activation within 30 s -->; a battery can do it nearly at once, and a small energy store suffices because it only needs to deliver for 15 to 30 minutes. See [[frequency-control]] and [[low-inertia-grids]].
- **Energy arbitrage**: buying when prices are low (midday solar, windy night) and selling when high (the evening peak, see the duck curve in [[photovoltaics]]).
- **Congestion and voltage support**: relieving a line at peak, absorbing or supplying reactive power with the converter.
- **Black start**: restarting a dead network, since a voltage-source converter does not need a grid to run.
- **Grid-forming operation**: a battery whose converter *sets* the voltage and frequency, as a synchronous machine does, and thereby supports weak grids; it is a natural platform for [[grid-following-forming]]. The energy behind it is what supplies the extra power during the first seconds.

**Compared with pumped hydro and hydrogen.** Pumped hydro stores energy as water lifted to a reservoir: very large (GW h to tens of GW h), long-lived (decades), with synchronous machines that bring inertia, but needing geography. Hydrogen stores energy for weeks or seasons, at a low round-trip efficiency. Batteries sit in between: short to medium duration, any site, modular, and fast. They complement the other two rather than replace them, as the storage need grows with the share of wind and solar.

:::figure fig-storage-map

## Problems

:::problem battery-duration

## Sources

- D. Linden, T. B. Reddy (eds.), *Handbook of Batteries*, McGraw-Hill, 3rd ed., 2002.
- Y. Yang, S. Bremner, C. Menictas, M. Kay, "Battery energy storage system size determination in renewable energy systems: a review", *Renewable and Sustainable Energy Reviews* 91, 2018.
- Nobel Prize in Chemistry 2019, scientific background on lithium-ion batteries (The Royal Swedish Academy of Sciences).
- AEMO, *Hornsdale Power Reserve* performance reports (2018 and later).
- IEA, *Batteries and Secure Energy Transitions*, 2024.
