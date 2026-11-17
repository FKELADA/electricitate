---
title: Flexibility
type: concept
part: modern
summary: "Flexibility is the ability of the power system to adjust generation or consumption to keep supply and demand in balance, from seconds to seasons; it becomes the scarce resource as wind and solar grow."
prerequisites: [frequency-control]
links:
  - { to: frequency-control, type: derives-from, note: the fastest part of flexibility }
  - { to: system-operators, type: used-in, note: operators buy and activate it }
  - { to: low-inertia-grids, type: related }
  - { to: all-electric-world, type: related, note: electrification adds flexible loads and needs more flexibility }
  - { to: battery-storage, type: related }
  - { to: hydropower, type: related }
  - { to: interconnection, type: related }
  - { to: hvdc, type: related }
  - { to: ai-electricity-demand, type: related, note: data centres as a load that is flexible or not }
  - { to: wind-power, type: related }
  - { to: photovoltaics, type: related }
  - { to: thermal-power-plants, type: related }
  - { to: distribution-network, type: related, note: local flexibility for distribution operators }
  - { to: transmission-lines, type: related, note: dynamic line rating depends on the line's thermal behaviour }
equations: [residual-load]
---

## Story

**Balance is the first law of the grid.** Electricity cannot be stored cheaply in large quantities, so at every instant generation must equal consumption plus losses. For a century, the work of keeping this balance fell on a few controllable power plants: demand was the thing to be followed, and generation the thing that was moved (see [[frequency-control]]).

**The new difficulty.** Wind and solar power ([[wind-power]], [[photovoltaics]]) are not controlled in the same way. Their output follows the weather and the sun. A system with a large share of them still has to be balanced, but now the variable part is on both sides. The word *flexibility* came into use in the 2000s and 2010s to name what is needed: the capability to change generation or consumption, fast enough and for long enough, to follow what remains once the variable renewables are accounted for <!-- verify: date of the spread of the term; the IEA and ENTSO-E use it widely from the 2010s -->.

**The duck curve.** In 2013 the California ISO (CAISO) published a chart of the net load of a spring day in the following years: a belly in the middle of the day, when solar covers much of demand, and a steep rise at sunset, when solar falls and demand peaks <!-- verify: CAISO "duck chart", 2012–2013, forecast of net load for 2020 --> . The shape looked like a duck, and the name stuck. It made a general point concrete: it is not the load that matters, but what is left after variable generation, and above all how fast that changes.

## Formalisation

**Definition.** Flexibility is the ability of the power system to adjust the injection or the withdrawal of power to keep the balance, over all time scales, from seconds to seasons, at an acceptable cost and without violating the limits of the network. It has no single unit: it is described by what can be changed (MW), how fast (MW/min), for how long (MWh), and after what notice.

**The quantity to follow.** The residual load is the demand left for dispatchable resources once the variable renewables have been taken off:

:::equation residual-load

:::figure fig-residual-load-day

Its swings, not those of the load alone, set the need for flexibility. Three features matter: the **range** (peak minus trough), the **ramp** (the largest change over one hour or three), and the **frequency** of the swings. A system with 40 % of solar can see its residual load drop to near zero or negative at midday, and rise by a third or more of the peak demand within three hours in the late afternoon <!-- verify: general order of magnitude, as in the CAISO duck curve, about 13 GW three-hour ramp forecast for 2020 -->. When the residual load goes negative, the surplus has to be exported, stored, consumed or **curtailed**.

**Time scales.** Flexibility is needed at every scale, and different resources serve each.

- **Seconds.** The inertia of rotating machines and synthetic inertia, then the fast frequency control, FCR, are the first lines of action (see [[low-inertia-grids]], [[frequency-control]]). Batteries and flexible loads are well suited.
- **Minutes to hours.** Frequency restoration, balancing and then intraday adjustment. Fast gas turbines, hydropower, batteries and demand response operate here.
- **Days.** Day-ahead scheduling and the daily cycle of solar power: storage over a few hours, shifting of loads, pumped hydro.
- **Weeks to seasons.** Wind lulls over several days, the seasonal imbalance (heating demand in winter, more solar in summer): this needs long-duration storage such as hydrogen, hydropower reservoirs, and dispatchable plants kept for rare events.

:::figure thesis-frequency-control-timescales

**Sources of flexibility.**

- **Dispatchable plants.** Gas turbines and combined cycles, coal, biomass, and especially hydropower, which can change its output in seconds to minutes ([[hydropower]], [[thermal-power-plants]]). Nuclear plants, designed for baseload, can also follow load: in France, a large part of the fleet modulates its output daily <!-- verify: load-following of the French nuclear fleet, ramp capability of several percent of nominal power per minute, as in IEA / NEA reports -->. A plant's flexibility is judged by its minimum stable output, its ramp rate and its start-up time and cost.
- **Storage.** [[battery-storage]] for seconds to a few hours; pumped hydro for hours to days and in the biggest installations, the largest reserves of energy in the grid; hydrogen and other chemical storage for the longest durations, at a lower round-trip efficiency.
- **Demand response.** Consumers change their use of power. Industrial processes (electrolysis, aluminium, cement and paper, cold storage), the thermal inertia of buildings with **heat pumps**, the **smart charging** of electric vehicles, and vehicle-to-grid (**V2G**), in which the car's battery sends power back. Large **data centres** ([[ai-electricity-demand]]) are a load that could shift or reduce, but whose own needs for continuity limit this <!-- verify: data-centre flexibility, an active topic with pilot projects -->.
- **Networks and interconnection.** Linking areas spreads the variability over a wider region, so that the surplus of one is the deficit of another ([[interconnection]], [[hvdc]]). It is often the cheapest flexibility, as long as the lines are free.
- **Sector coupling.** Converting electricity to heat (**power-to-heat**, electric boilers, heat pumps with a hot-water tank) or to gas (**power-to-gas**: hydrogen by electrolysis, then methane) uses a surplus and stores energy in another form.
- **Curtailment.** Reducing the output of wind and solar is also a form of flexibility, the cheapest one at small shares: some energy is thrown away to avoid building capacity for the rarest moments. It becomes costly when it grows.

**Flexibility of the network itself.** A congested line is also a limit on flexibility, because power cannot go where it is needed. Three ways to loosen it: **dynamic line rating** (the thermal limit of a line depends on wind and temperature, and is on average higher than the static rating; see [[transmission-lines]]), **topology changes** (opening or closing breakers to redistribute flows) and **flexible connection agreements**, in which a new generator or load accepts being curtailed when the network is constrained, in exchange for a quicker connection <!-- verify: flexible connection agreements, used by UK distribution operators --> . FACTS and HVDC controllers add to this ([[facts]]).

**Markets and products.** Flexibility is bought through different products, which differ by time scale. Examples: **balancing** products (FCR, aFRR, mFRR in the European system, see [[frequency-control]]) bought by the transmission operator; **capacity mechanisms**, paying for the availability of resources in rare scarcity events; and **local flexibility markets**, where distribution operators buy the right to reduce or shift a load or generation in a zone to avoid a reinforcement <!-- verify: examples of local flexibility markets in Europe, such as those of UK Power Networks / Piclo Flex, Enedis, or the Nordic projects --> . The roles of [[system-operators]] are therefore changing: transmission and distribution operators must coordinate on who uses which resource.

**Metrics.** To compare resources, the following quantities are used.

- **Ramp rate**, in MW/min, or in % of the rated power per minute.
- **Power range**, from the minimum to the maximum output (for a plant, its minimum stable level).
- **Duration and energy**, how long a change can be held, in MWh.
- **Activation time**, from the signal to the full response, and the **notice** needed.
- **Cost**, including start-up and the effect on equipment life.

**Adequacy and flexibility.** *Adequacy* asks whether there is enough capacity to cover the peak. *Flexibility* asks whether the system can follow the changes in between. A system can be adequate and not flexible, for example when the capacity is made up of plants with slow ramps. The two are linked by the same data but need different indicators, and planners now study both <!-- verify: ENTSO-E Mid-term Adequacy Forecast / European Resource Adequacy Assessment treat flexibility needs explicitly -->.

## Orders of magnitude

A pumped hydro plant of 1 GW with 8 h of storage holds 8 GWh. A grid battery of 100 MW and 1 h holds 100 MWh. A large electric-vehicle fleet of 1 million cars with 50 kWh each represents 50 GWh, of which only a fraction can be used at a given time. A gas turbine can ramp at several percent of its rating per minute, a combined cycle a bit less, a coal plant 1 to 3 % per minute <!-- verify: typical ramp rates, gas turbine 8–10 %/min, CCGT 2–5 %/min, coal 1–3 %/min -->. A battery responds in about 100 ms.

## Toward the grid

**Flexibility is the other half of low inertia.** A [[low-inertia-grids|grid with little inertia]] needs fast flexibility in seconds, which converters can provide. A grid with a lot of weather-driven generation needs slower flexibility over hours to seasons, which they cannot provide alone. The two needs are linked but need different resources.

**Where it comes from.** In an [[all-electric-world]], heating, transport and industry become electric, and much of that load can be moved in time. This turns what looks like extra demand into a source of flexibility, provided it is equipped with communication, controls and prices that make it respond. The converter plays the same enabling role on the demand side as on the generation side.

**Who pays.** The value of flexibility depends on the system around it, and the same battery can serve different needs in turn. Markets and regulation, more than technology, decide how much of the potential is used.

## Sources

- International Energy Agency (IEA), *Status of Power System Transformation 2018: Advanced Power Plant Flexibility*, IEA, Paris, 2018. <!-- verify: exact title and year -->
- P. D. Lund, J. Lindgren, J. Mikkola, J. Salpakari, "Review of energy system flexibility measures to enable high levels of variable renewable electricity", *Renewable and Sustainable Energy Reviews* 45, 2015.
- California ISO, *What the duck curve tells us about managing a green grid*, fact sheet, 2016. <!-- verify: title and year -->
- ENTSO-E, *European Resource Adequacy Assessment* and *Mid-term Adequacy Forecast*, annual editions. <!-- verify: titles -->
