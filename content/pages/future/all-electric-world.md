---
title: An all-electric world
type: phenomenon
part: future
summary: "Cars, heating and industry are moving from burning fuel to using electricity. Because electric devices waste less energy, the grid has to carry more electricity but less total energy than the fuels it replaces, and it has to be more flexible and more reliable."
prerequisites: [battery-storage, transmission-network]
links:
  - { to: battery-storage, type: derives-from, note: vehicles and stationary storage }
  - { to: hvdc, type: related, note: moving large amounts of power over long distances }
  - { to: ai-electricity-demand, type: related, note: another new large load }
  - { to: superconducting-grids, type: related, note: more power through the same corridors }
  - { to: low-inertia-grids, type: related }
  - { to: frequency-control, type: related }
  - { to: transmission-network, type: related }
  - { to: distribution-network, type: related }
  - { to: major-blackouts, type: related, note: the cost of failure rises with dependence }
  - { to: iberian-blackout-2025, type: related }
equations: [cop-definition, carnot-heat-pump, energy-constant-power]
problems: [heat-pump-electricity]
---

## Story

**From amber to everything.** This encyclopedia began with amber that attracts straw. The first networks of the 1880s, described in [[early-power-systems]], carried electricity for light, and then for motors and trams. For a century and a half the share of electricity in what people use has grown, slowly, while the fuels that supply heat and transport stayed mostly outside the grid: petrol and diesel in vehicles, gas and oil in boilers, coal and gas in industrial furnaces.

**Where we stand.** Electricity is about a fifth of final energy consumption worldwide, according to the International Energy Agency (IEA). <!-- verify: IEA figure for electricity share of total final consumption, about 20 %, and the year --> Scenarios that reach net-zero emissions around mid-century, such as the IEA's, show that share rising to about half by 2050. <!-- verify: IEA Net Zero by 2050 roadmap (2021, updated 2023): electricity share of final energy in 2050, about 50 % --> These are scenarios and not forecasts: they describe what would have to happen in order to reach a target, and the real path depends on policy, costs and choices that have not been made.

**Why the grid is involved.** If the electricity is produced without burning fuel (wind, sun, water, nuclear), then moving a use from fuel to electricity removes its emissions at the source. This is the reasoning behind electrification. It places a new task on the grid: to carry a larger part of the world's energy than it ever has.

## Formalisation

**More electricity, but not more energy.** The first surprise is in the size. A petrol car turns a minor part of the fuel's energy into motion at the wheels, and the rest leaves as heat from the engine and exhaust. An electric drive turns most of the battery's energy into motion. *Illustrative ranges:* about 25 to 30 % for the engine of a petrol car over a typical cycle, and about 85 to 90 % for the electric motor and its converter, from battery to wheels. <!-- verify: typical tank-to-wheel efficiency of internal-combustion cars (about 20-35 %) and battery-to-wheel for EVs (about 80-90 %); give a source such as the US DOE fueleconomy.gov or the IEA Global EV Outlook --> The electricity must also be produced and delivered, with losses in generation, networks and charging, so the comparison should be made from primary energy to the wheel. Even so, an electric vehicle uses several times less primary energy per kilometre in many scenarios. This is why the total energy used falls as a sector electrifies, even if the electricity needed rises. In the notation of the efficiency {{sym:efficiency}}, the energy supplied for a given useful output is the useful energy divided by {{sym:efficiency}}, so doubling the efficiency halves the energy bought.

:::figure fig-energy-service

**Heat pumps: more than one unit of heat per unit of electricity.** A resistive heater, which converts all its electricity to heat by the Joule effect, cannot do better than one unit of heat for each unit of electricity. A *heat pump* does not make heat; it moves heat from outside, through a refrigeration cycle, to the inside of a building, and the work it takes is the electricity. The measure of it is the coefficient of performance, here the heat delivered to the building over the work supplied:

:::equation cop-definition

Seasonal values of 3 to 4 are commonly quoted for good air-source units in temperate climates, which means 3 to 4 kWh of heat delivered per kWh of electricity. <!-- verify: seasonal performance factors for air-source heat pumps in European climates (about 3 to 4), IEA "The Future of Heat Pumps" 2022 --> The physical limit for any machine that pumps heat from a cold source at temperature $\Theta_\mathrm{c}$ to a warm sink at $\Theta_\mathrm{h}$, both in kelvin, is the Carnot value:

:::equation carnot-heat-pump

Two things follow. First, the limit is set above all by the *temperature lift*, the difference between the two temperatures, which sits in the denominator. Heating a house at 293 K (20 °C) from outdoor air at 273 K (0 °C) allows a Carnot COP of $293/20 \approx 14.7$, and the same house with outdoor air at 263 K ($-10$ °C) allows $293/30 \approx 9.8$. *Illustration:* real machines reach a fraction of the limit, about a third to a half, which gives 5 to 7 and 3 to 5. The numbers are round, and the trend is the point. <!-- verify: typical fraction of Carnot reached by commercial air-source heat pumps (about 0.3 to 0.5) --> Second, the colder the day, the lower the COP, and the more electricity is needed at the very moment when the building needs the most heat. This is the root of the winter peak problem below. A heat pump that delivers heat at lower temperature, for instance for a floor-heating system at 35 °C instead of radiators at 60 °C, has a smaller temperature difference to bridge and so a higher COP.

:::figure fig-heat-pump-cop

The problem below converts a heat demand into electricity at two outdoor temperatures. Over a year, the average heat pump drawing 1 kWh of electricity delivers more than 3 kWh of heat, but at the coldest hour it may deliver 2. In energy terms heat pumps reduce the demand; in power terms, they concentrate it. The energy of a load drawing a constant power is {{eq:energy-constant-power}}, and for planning, the product of the average power and the hours says nothing of the peak.

## What gets electrified

**Transport.** Cars, vans, buses, and increasingly trucks, with batteries; trains and trams with overhead lines already. Aviation and long-distance shipping are harder: batteries are too heavy for long flights, and the likely routes involve fuels made with electricity. <!-- verify: that electrolysis-based fuels (hydrogen, ammonia, synthetic fuels) are the main candidate for aviation and shipping in IEA scenarios -->

**Buildings.** Heat pumps for space heating and hot water, electric cooking, and also air conditioning, which is already electric and grows with warmer climates.

**Industry.** Low-temperature heat (below about 200 °C) can be produced by industrial heat pumps. Higher temperatures need electric furnaces, boilers, or other electric heating techniques, where available. <!-- verify: temperature ranges for industrial heat pumps (about 100 to 200 °C commercially, higher in development) --> Steelmaking is a large case: *electric arc furnaces* melt scrap with electricity, and for steel from iron ore one route uses hydrogen to reduce the ore, with the hydrogen produced by *electrolysis* of water. Electrolysis is a way to make a fuel for uses that cannot take electricity directly, and it costs energy: a fraction of the electricity is lost in the conversion. <!-- verify: electrolyser efficiency, about 60-70 % on a lower-heating-value basis --> So electrolytic hydrogen is more useful where there is no alternative, and wasteful where there is.

## What the grid must become

**More energy, but less than the energy it replaces.** The electricity demand grows, by the amount that the electric devices need, and not by the amount of the fuels they displace. Growth rates of several per cent a year for decades in some scenarios mean building generation, networks and storage on a scale not seen since the postwar decades. <!-- verify: IEA projections of global electricity demand growth to 2030 and 2050, and whether to include a figure -->

**More peak.** Energy is not the hard part; power is. Two examples. A *cold snap* makes every heat pump in a region draw its maximum at once, at a lower COP, on the coldest evening. *Evening charging* of vehicles, when people come home, overlaps with the existing evening peak. A network sized for the peak of today could not take the peak of a society which has electrified, without reinforcement of cables and transformers in [[distribution-network]] and the substations behind them. Meanwhile new loads of another kind arrive, as described in [[ai-electricity-demand]].

**More flexibility.** The same devices offer the means to cope with it. A battery in a vehicle is a store, and charging can be delayed and spread over the night (*smart charging*), or reversed (*vehicle-to-grid*, the car as a source). <!-- verify: vehicle-to-grid status, which markets and regulations allow it, and its battery-wear trade-off --> A heated building is a store of heat. Hot-water tanks, and industrial processes that can wait, offer more. The idea is to make demand follow supply. In [[battery-storage]] the stationary storage is discussed. In [[frequency-control]] and [[low-inertia-grids]], what matters is that all this flexible load and storage can respond in seconds, not only over hours, and must be controlled in a way that is secure and does not create a new synchronised peak when thousands of devices react to the same signal.

**More transmission.** Wind and sun are far from cities in many countries, and a larger share of the energy comes from them. [[hvdc]] links, and AC reinforcement of [[transmission-network]], bring the power in. Building a line takes a decade in many countries, and the lines are often the slowest part. When the right of way is the scarce resource, solutions that carry more power through the same corridor, from uprating existing lines to the superconducting cables of [[superconducting-grids]] in the densest cities, come into play.

**More distribution capacity.** Most of the new devices connect at the low-voltage level, where the networks were designed for a smaller load and, in many places, for flows in one direction. Rooftop solar adds flows in the other direction. The distribution grid, which was the passive end, becomes active, and needs measurements and control that it did not have: the subject of [[digital-twins]] at that level.

**More reliability.** When transport, heating, communication, water pumping and industry depend on a single carrier, an outage stops all of them together. A house heated by gas and lit by electricity can still be heated in a power cut, and a house with a heat pump cannot. The cost of failure grows with dependence, which is the lesson of [[major-blackouts]] and of the Iberian event ([[iberian-blackout-2025]]), where the loss of supply for hours stopped trains, traffic lights and pumps. It argues for resilient design: backup supply for essential services, black-start capability, and the ability of homes and neighbourhoods to ride through. <!-- verify: effects of the 28 April 2025 blackout on transport and services, as stated in the reports; check before relying on this sentence -->

## Outlook

**Real today.** Electric cars are a large and growing share of sales in some countries, heat pumps are the main new heating technology in several, and electric arc furnaces make a large part of the steel in some regions. <!-- verify: EV share of new car sales (IEA Global EV Outlook), heat pump sales trends, EAF share of steel production by region --> Smart charging and demand response exist in pilots and in tariffs.

**Plausible.** Electricity near half of final energy in a few decades in some regions, if the policies and the networks follow. Aggregated flexible loads providing frequency services. Electrolytic hydrogen in a few industrial uses.

**Speculative.** Complete electrification of aviation and long-haul shipping with batteries. Widespread vehicle-to-grid as a main balancing resource. How fast any of this goes is uncertain, and the scenarios of the IEA and others differ.

**An arc.** From amber that attracted straw to a society that runs on electrons, the thread of this encyclopedia is that each step in understanding electricity let a new use grow, and each new use asked for more of the grid. The physics in these pages does not change with the use. The laws of [[ohms-law]], the swing equation and the equations of the line apply to a heat pump as they did to a lamp, and the work for the engineers of the coming decades is to apply them at a larger scale and with less margin for error.

## Problems

:::problem heat-pump-electricity

## Sources

- IEA, *Net Zero by 2050: A Roadmap for the Global Energy Sector*, 2021, and its 2023 update. <!-- verify: titles and years -->
- IEA, *World Energy Outlook*, latest edition, for electricity's share of final consumption. <!-- verify: edition and the figure used -->
- IEA, *The Future of Heat Pumps*, 2022. <!-- verify: title and year -->
- IEA, *Global EV Outlook*, annual. <!-- verify: edition -->
- D. J. C. MacKay, *Sustainable Energy: Without the Hot Air*, UIT Cambridge, 2008, for the comparison of heat pumps, electric cars and combustion engines. <!-- verify: that the book covers these comparisons, and the pages -->
- ENTSO-E Expert Panel, *Grid Incident in Spain and Portugal on 28 April 2025: Final Report*, 20 March 2026.
