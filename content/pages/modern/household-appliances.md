---
title: Electricity at home
type: phenomenon
part: modern
summary: "What reaches a socket, and what a home does with it: from a 5 W lamp to a 11 kW car charger, power and energy in everyday numbers."
prerequisites: [joule-effect]
links:
  - { to: joule-effect, type: derives-from, note: a kettle or an oven is a resistor }
  - { to: distribution-network, type: related, note: where the home's supply comes from }
  - { to: network-levels, type: related }
  - { to: three-phase-systems, type: related, note: the 400 V three-phase option }
  - { to: photovoltaics, type: related, note: a home that also produces }
  - { to: battery-storage, type: related, note: and stores }
equations: [energy-constant-power, electric-power]
problems: [household-day-energy]
---

## Story

**What arrives at the door.** At the end of the [[distribution-network]], a home is connected at low voltage. The details differ between continents, but the idea is the same: a few kilowatts of power are available, shared among all the appliances, at a voltage low enough to be handled by non-specialists.

In Europe, a home is usually supplied with single-phase alternating current at 230 V and 50 Hz. Larger homes, or those with heavy loads such as electric heating or a fast car charger, may have a three-phase supply: 400 V between phases and 230 V between each phase and neutral (see [[three-phase-systems]]). The limit of what the home may draw is a contract, not a physical property: in France the *puissance souscrite* is typically 6 to 12 kVA for a single-phase supply, and a breaker at the meter enforces it <!-- verify: typical subscribed power in France, 3 to 12 kVA single-phase, 9 to 36 kVA three-phase -->.

In North America, the utility transformer outside the house gives a *split-phase* supply: two live conductors at 120 V each with respect to a centre-tapped neutral, 240 V between them, at 60 Hz. Lamps and sockets use 120 V; the dryer, the oven and the car charger use 240 V. The service rating is typically 100 to 200 A, that is, about 24 to 48 kVA at 240 V <!-- verify: typical US residential service ratings (100, 150, 200 A) -->.

**Power or energy?** Two quantities are easily mixed up. *Power*, in watts, is how fast energy is being used at a given moment. *Energy*, in joules or, more often at home, in kilowatt-hours (1 kWh = 3.6 MJ), is the total used over a duration. For an appliance drawing a constant power {{sym:power}} during a time {{sym:time}}, the energy {{sym:energy}} is given by {{eq:energy-constant-power}}. A 2 kW kettle running for three minutes uses 0.1 kWh. The meter, and the bill, count energy; the fuse, the cable and the breaker care about power.

**Peak and average.** The same home does not use the same power all day. A fridge draws a few hundred watts when its compressor runs and nothing in between: its average is much lower than its rating. A kettle draws 2 to 3 kW, ten times more than a fridge, but only for a few minutes a day. So the kettle is the greater load on the breaker, and the fridge the greater load on the bill. The grid sees the same thing at a larger scale: it must be sized for the evening peak, when many homes cook, heat and charge at once, even though the average is far below it ([[network-levels]]).

**Why resistive loads are simple.** A kettle, a toaster, an oven element or an electric shower is a resistor: all the electric power {{eq:electric-power}} becomes heat by the [[joule-effect]]. Others, such as a heat pump, move heat instead of creating it, and deliver two to four times more heat than the electric energy they consume. A power electronics supply (phone charger, TV, laptop) converts the voltage first and then feeds a small, well-controlled load.

## Orders of magnitude

Typical values, for a European or North American home. They vary a lot with the model, the age and the use; ranges are indicative.

| Appliance | Typical power | Typical energy |
|---|---|---|
| LED lamp | 5–10 W | 0.02–0.05 kWh per evening (4–5 h) |
| Phone charger | 5–20 W while charging, under 0.5 W idle | 0.01–0.02 kWh per full charge |
| Laptop | 30–65 W | 0.1–0.4 kWh per day of use |
| Television (LED, 40–55 in) | 50–150 W | 0.2–0.6 kWh per day (4 h) |
| Fridge-freezer | 80–150 W while the compressor runs, 30–60 W average | 0.3–0.8 kWh per day |
| Washing machine | 0.5–2.2 kW peak (heating phase) | 0.5–1.2 kWh per cycle |
| Dishwasher | 1.2–2.4 kW peak | 0.8–1.5 kWh per cycle |
| Electric oven | 2–3 kW | 1–2 kWh per hour of use |
| Kettle | 2–3 kW | 0.1–0.2 kWh per litre boiled |
| Induction hob | 1.5–3.7 kW per zone, up to 7 kW in total | 0.5–1.5 kWh per meal |
| Electric shower | 5–10 kW | 1–2 kWh per shower |
| Electric water heater (tank, 150–300 L) | 1.5–3 kW | 3–8 kWh per day for a family |
| Heat pump (air-to-water or air-to-air) | 1–5 kW electric | 5–30 kWh per day in winter, depends heavily on climate and house |
| Electric-vehicle charger, home | 3.7–11 kW (AC, single or three-phase) | 10–60 kWh per charge |
| Standby loads (box, TV in standby, chargers) | 20–60 W for the whole home | 0.5–1.5 kWh per day |

<!-- verify: every row of the table is a typical-range estimate from manufacturer and agency data (ADEME, EU energy labels, US DOE); check the heat pump, water heater and shower rows against a source, and the standby total -->

:::figure appliance-powers

**Annual consumption.** A household in the European Union uses, on average, in the order of 3,000 to 4,500 kWh of electricity a year. French homes, many of which are heated electrically, are in the upper part of that range, and often above it <!-- verify: EU average household electricity use (Eurostat) and French average (RTE / Enedis / SDES) --> . In the United States, the average home uses about 10,000 to 11,000 kWh a year, because of larger homes, more air conditioning and more electric heating and water heating <!-- verify: US average residential consumption (EIA, around 10,500 to 10,800 kWh per year in the early 2020s) -->. Dividing by 8,760 hours in a year, 4,000 kWh corresponds to a continuous average of about 460 W: the average home runs at much less than a single kettle.

## Toward the grid

A home is no longer only a load. A rooftop installation of [[photovoltaics]] makes it a producer at midday, and a battery ([[battery-storage]]) lets it shift energy to the evening. An electric vehicle or a heat pump adds a few kilowatts that can be moved in time. The distribution operator, who built the network for a one-way flow and a modest average load, now has to accommodate both ([[distribution-network]]).

## Problems

:::problem household-day-energy

## Sources

- ADEME, *Guide pratique: la consommation d'électricité des appareils domestiques*, ADEME, various editions.
- Eurostat, *Energy consumption in households*, Statistics Explained.
- U.S. Energy Information Administration, *Residential Energy Consumption Survey (RECS)*.
- IEC 60038, *IEC standard voltages*.
- D. J. C. MacKay, *Sustainable Energy – Without the Hot Air*, UIT Cambridge, 2009.
