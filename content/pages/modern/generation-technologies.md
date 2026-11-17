---
title: How electricity is generated
type: concept
part: modern
summary: "Every way of making electricity either turns a synchronous machine or goes through a converter. That choice, more than whether the fuel is renewable, decides how the plant behaves on the grid."
prerequisites: [synchronous-machine]
links:
  - { to: thermal-power-plants, type: related }
  - { to: nuclear-power, type: related }
  - { to: hydropower, type: related }
  - { to: wind-power, type: related }
  - { to: photovoltaics, type: related }
  - { to: concentrated-solar-power, type: related }
  - { to: geothermal-power, type: related }
  - { to: marine-energy, type: related }
  - { to: battery-storage, type: related, note: a store, not a source }
  - { to: hvdc, type: related, note: a link, not a source }
  - { to: converters, type: related }
  - { to: low-inertia-grids, type: related }
  - { to: flexibility, type: related }
---

## Story

**One map of the sources.** Almost all electricity in the world is made in one of two ways. In the first, something makes a shaft turn (steam, hot gas, water, wind) and the shaft drives a [[synchronous-machine]]. In the second, a device produces direct current (a solar cell, a battery) or variable-frequency current (a wind turbine with a full converter), and a converter turns it into grid-frequency alternating current (see [[converters]]). This page is a map; each technology has its own page.

**Thermal plants.** Heat from coal, gas, oil, biomass or waste makes steam or hot gas that drives a turbine: see [[thermal-power-plants]]. Combined cycles (a gas turbine followed by a steam turbine) are the most efficient. Nuclear plants are also thermal plants, with fission as the source of heat: see [[nuclear-power]].

**Water.** [[hydropower]] turns the fall of water through a turbine, from a river, a reservoir, or a pumped-storage pair of reservoirs that also acts as a store. Marine energy (tides, waves, currents) is related but far smaller: see [[marine-energy]].

**Wind and sun.** [[wind-power]] and [[photovoltaics]] are the fast-growing sources. They come through converters. [[concentrated-solar-power]] is different: mirrors make heat, and a steam turbine follows, so it is a synchronous plant with the sun as the fuel. [[geothermal-power]] uses heat from the ground, again with a turbine.

**Not sources, but connected.** [[battery-storage]] moves energy in time and [[hvdc]] moves power in space. Neither makes energy, and both connect through converters, so they belong in the same discussion of how plants meet the grid.

## Formalisation

**Two classifications that are often confused.** A plant can be *renewable* or not, which concerns the energy source. It can be *synchronous* or *inverter-based*, which concerns how it connects to the grid. The two are independent, as the figure shows.

:::figure thesis-generation-technologies

Hydro, geothermal, biomass and solar-thermal plants are renewable but turn synchronous machines. Coal, gas and nuclear plants are not renewable and are synchronous. Wind and solar PV are renewable and inverter-based. Batteries and HVDC are neither sources nor synchronous. The second classification is what decides the dynamics: a synchronous machine brings rotating mass ([[swing-equation]]), a large fault current and a response set by its governor and its excitation; a converter brings none of these by itself, and has the behaviour its control gives it (see [[grid-following]] and [[grid-forming]]).

**A compact comparison.** The numbers are typical orders of magnitude, not guarantees; they vary widely with site and design.

| Technology | Capacity factor | Dispatchable | Grid interface | Inertia constant | Ramp capability |
|---|---|---|---|---|---|
| Coal | 40–70 % <!-- verify: capacity factor range of coal plants --> | yes | synchronous | high (4–9 s) | slow, a few % of rating per minute <!-- verify: coal ramp rates 1–4 % per minute --> |
| Gas, combined cycle | 40–60 % <!-- verify --> | yes | synchronous | medium to high | medium, 2–5 % per minute <!-- verify --> |
| Gas turbine (open cycle) | 5–30 % <!-- verify --> | yes | synchronous | low to medium | fast, minutes to full load |
| Nuclear | 80–90 % <!-- verify: world average capacity factor of nuclear, about 80 % or more --> | yes, mostly base load | synchronous | high | slow by design, with exceptions |
| Hydro (reservoir) | 30–50 % <!-- verify --> | yes | synchronous | low (2–4 s) <!-- verify --> | very fast, seconds |
| Wind | 25–45 % onshore, 40–55 % offshore <!-- verify --> | no, curtailable only | converter | none unless emulated | follows the wind |
| Solar PV | 10–25 % <!-- verify --> | no, curtailable only | converter | none unless emulated | follows the sun |
| Geothermal | 70–90 % <!-- verify --> | yes, mostly base load | synchronous | medium | slow |
| Batteries | not a source | yes, within their energy | converter | none unless emulated | very fast, milliseconds to seconds |

**Reading the table.** The capacity factor is the energy produced in a year divided by what the plant would produce at full power all year. It tells how often a plant works, not how good it is. *Dispatchable* means that the operator can choose the output (see [[flexibility]]). The last three columns give the grid role: a synchronous plant stores kinetic energy and responds to frequency by itself; a converter-based plant responds only as it is programmed to.

## Orders of magnitude

**The global mix.** Roughly, fossil fuels make about 60 % of world electricity, hydro about 14 %, nuclear about 9 %, and wind and solar together about 15 % and rising quickly, the rest being biomass, geothermal and others <!-- verify: global electricity mix, fossil about 60 %, hydro about 14 %, nuclear about 9 %, wind+solar about 15 % in 2023–2024 (Ember Global Electricity Review, IEA) -->. Solar and wind are the sources that grow fastest; coal is still the largest single source in the world <!-- verify: coal remains the largest single source of electricity worldwide -->. The shares change every year, so check the latest Ember review.

## Toward the grid

**What the mix does to the grid.** When the share of inverter-based plants rises, the system loses rotating inertia and fault current at the same moment as it gains variability. [[low-inertia-grids]] and [[converter-driven-stability]] follow that thread. Synchronous plants then supply services that were free: inertia, short-circuit power, reactive power and fast reserves. Understanding how each technology is built tells which of these services it can give back, and at what cost. The other pages in this group describe each in turn, starting from the plant and ending at the grid.

## Sources

- International Energy Agency, *World Energy Outlook*, annual (latest edition to check).
- Ember, *Global Electricity Review*, annual (year to check).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- A. Wood, B. Wollenberg, G. Sheblé, *Power Generation, Operation and Control*, Wiley, 3rd ed., 2013.
