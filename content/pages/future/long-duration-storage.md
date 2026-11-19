---
title: "Long-duration storage: flow batteries, iron–air, heat and seasonal hydrogen"
type: device
part: future
year: 1978 # verify: the Huntorf compressed-air plant (Germany, 1978) is the first large non-hydro long-duration store still working; pumped hydro dates from the 1890s
summary: "Lithium-ion batteries cover seconds to a few hours. For days, weeks and seasons the grid needs stores whose energy part is cheap, even if the power part is not and the round trip is poor. Pumped hydro is the benchmark; flow batteries, iron–air, compressed air, heat and hydrogen are the challengers."
prerequisites: [battery-storage, flexibility]
links:
  - { to: battery-storage, type: generalises, note: the same two ratings, power and energy, at other durations }
  - { to: flexibility, type: used-in, note: weeks to seasons }
  - { to: electrolysers-power-to-x, type: related, note: seasonal hydrogen }
  - { to: hydropower, type: related, note: pumped storage is the benchmark }
  - { to: thermal-power-plants, type: related, note: heat stores feed a steam cycle }
  - { to: low-inertia-grids, type: related, note: synchronous and converter-based stores differ }
  - { to: photovoltaics, type: related, note: the daily and seasonal cycle of solar }
  - { to: wind-power, type: related, note: multi-day lulls }
  - { to: carnot-efficiency, type: related, note: Carnot batteries }
  - { to: all-electric-world, type: related, note: heating raises the winter demand }
equations: [energy-constant-power, round-trip-efficiency, pumped-storage-energy, carnot-efficiency, carnot-heat-pump]
problems: [ldes-pumped-hydro-volume, ldes-seasonal-hydrogen]
---

## Story

**The gap.** A grid battery is sized for one to four hours (see [[battery-storage]]). That is the right answer to the daily cycle of the sun: store the noon surplus, release it at dusk. It is the wrong answer to a windless week in winter, or to the fact that a solar-rich grid has its surplus in summer and its demand peak in winter. As the share of wind and solar grows, the need moves from hours to days and seasons, and the difficulty is no longer power but energy: a large amount, held for a long time, rarely used.

**Pumped hydro came first.** The first pumped-storage plants date from the 1890s, in Italy and Switzerland <!-- verify: first pumped-storage plants, Italy and Switzerland, 1890s -->. They multiplied with large nuclear and coal plants after 1960, which ran best at constant output, and today pumped hydro is the large majority of the world's grid energy storage <!-- verify: pumped hydro about 90 % of global grid storage energy capacity, IEA/IRENA; roughly 160 GW installed -->. The first large compressed-air plant followed at Huntorf, in Germany, in 1978, in a salt cavern <!-- verify: Huntorf CAES, 1978, 290 MW initial, in salt caverns; McIntosh, Alabama, 1991, 110 MW -->.

**The challengers.** Since about 2010 many technologies have been developed to be cheaper than batteries for long durations: flow batteries, whose electrolyte sits in tanks; iron–air batteries, which rust and un-rust iron; thermal stores; liquefied or compressed air; and hydrogen. There is no consensus definition of "long duration": the figure of 8 to 10 hours is common, and some programmes aim at 100 hours and more <!-- verify: US DOE Long Duration Storage Shot (10 h or more); LDES Council definition; Form Energy 100-hour target -->.

## Formalisation

**Power and energy are two separate purchases.** Every store has a part that converts power (inverter, turbine, stack, pump) and a part that holds energy (cells, tank, cavern, reservoir). The energy delivered at constant power is the product of the two ratings:

:::equation energy-constant-power

The ratio of energy to power is the discharge duration. A lithium-ion battery buys its energy and power together, in the same cells, so doubling the duration means doubling the cells: the cost of the energy part is high and the power part nearly free. A flow battery, a cavern or a tank does the reverse: the energy part is cheap and the power part is a large fixed cost (stack, compressor, electrolyser). Written in words, the cost of a store is the cost per kilowatt times its power plus the cost per kilowatt hour times its energy, and which term dominates depends on the duration: short durations are governed by the cost per kilowatt, long durations by the cost per kilowatt hour and by how many times a year it is used. A technology with an expensive power part and a cheap energy part is poor for one hour and the best for a hundred.

:::figure fig-storage-map

:::figure fig-ldes-bands

**Round-trip efficiency and the price of rare use.** The efficiency of a store is the energy out over the energy in:

:::equation round-trip-efficiency

For a store used a few times a year, as a reserve for rare lulls, a low efficiency costs little, since the energy is cheap surplus and little of it is wasted in absolute terms. For one used every day, it matters a great deal. This is why hydrogen, with 30 to 40 % round trip <!-- verify: power-to-hydrogen-to-power round trip 30-40 % --> , is considered for seasons and not for the day.

**Pumped hydro, the benchmark.** The energy delivered by a mass of water falling through the net head {{sym:hydraulicHead}} is:

:::equation pumped-storage-energy

For 400 m and an efficiency of 0.9, a gigawatt hour takes about a million tonnes of water, as the first problem shows. Round trip is 70 to 80 % <!-- verify: pumped hydro round trip 70-80 % --> , lifetimes are many decades, and the machines are synchronous (see [[hydropower]]). The limit is geography: two reservoirs, a height difference, and consent.

**The challengers, one by one.**

- **Vanadium flow battery.** Electrolyte of vanadium in four oxidation states, in sulphuric acid, pumped through a stack where it exchanges electrons across a membrane. Energy is in the tank volume, power in the stack, so they scale independently. A single cell gives about 1.2 to 1.6 V, there is no capacity loss from cycling, and the life is 20 years or more, but the energy density is low (some tens of watt hours per litre) and vanadium is a costly metal <!-- verify: vanadium cell voltage about 1.4 V; energy density 15-25 Wh/L; first demonstrations by Skyllas-Kazacos at UNSW in the 1980s; Dalian 100 MW / 400 MWh in China, 2022-2024 -->.
- **Iron–air.** On discharge, iron breathes in oxygen from the air and rusts; on charge, the rust is reduced back to iron. The materials are iron, water and air, with a cell voltage near 1.2 V and a round trip well below lithium-ion. A US company, Form Energy, has built a first utility pilot of 100 hours duration, 1.5 MW for 150 MWh at a Minnesota co-operative, which ran well behind schedule <!-- checked (fact-check): Form Energy iron-air, Great River Energy, Cambridge MN, 1.5 MW / 100 h; reported over a year behind schedule in October 2026; energisation date not confirmed -->. Each kilowatt hour is cheap in materials, but the kilowatt part is as expensive as any low-efficiency system.
- **Compressed air.** Air is compressed into a salt cavern or tank and released through a turbine. The first plants reheat the expanding air with gas, so they burn fuel (diabatic). *Adiabatic* designs store the heat of compression and use it again, reaching a round trip of 60 to 70 % in design <!-- verify: round trip of diabatic CAES about 40-55 %, adiabatic about 60-70 % in design; Zhangjiakou, China, 300 MW adiabatic plant -->. Liquid-air variants cool the air until it liquefies.
- **Thermal and Carnot batteries.** Electricity heats a store (molten salt, sand, rock, water), and a heat engine turns it back, or a heat pump charges the store and a steam cycle discharges it. With the same two temperatures, the Carnot factors of the heat pump, {{eq:carnot-heat-pump}}, and of the engine, {{eq:carnot-efficiency}}, multiply to one, so an ideal store loses nothing; real machines reach 50 to 70 % <!-- verify: round trip of Carnot batteries about 50-70 %, e.g. Siemens Gamesa ETES pilot in Hamburg, 130 MWh -->. The heat engine is a steam cycle with a synchronous generator that brings inertia.
- **Seasonal hydrogen.** Electrolysis ([[electrolysers-power-to-x]]), a salt cavern, and a fuel cell or turbine. The cost of storing a further kilowatt hour is very low (a cavern holds hundreds of gigawatt hours <!-- verify: capacity of salt caverns for hydrogen, order of hundreds of GWh -->), but the power parts (electrolyser and turbine) are a large cost for a plant that works a few weeks a year.

:::figure fig-carnot-battery

## Orders of magnitude

A gigawatt hour is 1 GW for an hour, 250 MW for four hours, or 10 MW for four days. A wind lull of a week over a country that needs 50 GW on average, with half covered by other sources, would call for some 4 TWh of storage, over a hundred times the energy of the largest pumped-storage plants <!-- verify: largest pumped-storage reservoirs hold some tens of GWh (Bath County, USA, about 24 GWh) -->. The second problem shows the other side: two days at 200 MW through hydrogen means spending 28 GW h of surplus to get back 9.6. All these numbers depend on the system: the need is set by how rare and how long the worst lull is, which is a statistical question (see [[flexibility]]).

## Toward the grid

**Which machine is on the grid.** Pumped hydro, compressed air with a turbine and a Carnot battery with a steam turbine connect through synchronous generators, which bring inertia and short-circuit current ([[low-inertia-grids]]). Flow batteries, iron–air and fuel cells connect through converters, and need grid-forming control to give the same support ([[grid-forming]]). The store's technology therefore changes what it gives the grid in the first seconds, while its duration decides what it gives over the following weeks.

**Who needs it.** Daily shifting is served by [[battery-storage]], and storage that lasts a day or two reduces the need for fast-ramping fossil plants. Beyond a few days, alternatives are many: dispatchable plants burning a stored fuel, interconnection over distance ([[hvdc]]), demand flexibility ([[all-electric-world]]), and oversizing wind and solar. Long-duration storage has to beat each of them at the cost of the energy it holds, not at the cost of its power rating.

## Problems

:::problem ldes-pumped-hydro-volume

:::problem ldes-seasonal-hydrogen

## Sources

- International Energy Agency, *Energy Storage* tracking report, and *Batteries and Secure Energy Transitions*, 2024.
- International Renewable Energy Agency, *Electricity Storage and Renewables: Costs and Markets to 2030*, 2017.
- A. Dunn, H. Kamath, J.-M. Tarascon, "Electrical energy storage for the grid: a battery of choices", *Science* 334, 2011.
- US Department of Energy, *Long Duration Storage Shot*, 2021.
- P. Denholm, W. Cole, N. Blair, *Moving Beyond 4-Hour Li-Ion Batteries: Challenges and Opportunities for Long(er)-Duration Energy Storage*, NREL, 2023.
- M. Skyllas-Kazacos et al., "Progress in flow battery research and development", *Journal of The Electrochemical Society* 158(8), 2011.
