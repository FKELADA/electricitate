---
title: Electric-vehicle charging and vehicle-to-grid
type: device
part: modern
year: 2010 # verify: first mass-market battery-electric cars (Nissan Leaf, Mitsubishi i-MiEV) in 2010; CHAdeMO DC fast charging standard 2010
summary: "A car battery of 60 kWh is a store as large as a household uses in two weeks, plugged in for most of the day. How fast it charges sets the load on the street transformer; when it charges, and whether it can also give back, decides whether cars burden the grid or help it."
prerequisites: [three-phase-systems, battery-storage]
links:
  - { to: converters, type: derives-from, note: the onboard charger and the DC charger are converters }
  - { to: battery-storage, type: related, note: the same cells, on wheels }
  - { to: flexibility, type: used-in, note: smart charging and V2G are sources of flexibility }
  - { to: distribution-network, type: related, note: where the cars connect }
  - { to: hosting-capacity, type: related, note: chargers and solar panels share the feeder }
  - { to: smart-meters-demand-response, type: related, note: price signals for charging }
  - { to: electricity-markets, type: related, note: cheap hours are where smart charging goes }
  - { to: three-phase-systems, type: derives-from, note: the 11 kW and 22 kW AC chargers }
  - { to: power-semiconductors, type: related }
  - { to: grid-cybersecurity, type: related, note: charge points are connected devices }
  - { to: all-electric-world, type: related, note: transport as a new load }
  - { to: household-appliances, type: related, note: a charger is the largest appliance of a home }
  - { to: energy-communities, type: related }
equations: [three-phase-power, energy-constant-power, round-trip-efficiency]
problems: [ev-charge-time]
---

## Story

**An old idea, a new battery.** Electric cars are as old as petrol ones: around 1900 they were common in some cities <!-- verify: electric cars held a large share of US car sales around 1900 --> and they lost to the combustion engine as range and the cost of fuel decided the contest. They returned when lithium-ion cells made a car with a range of a hundred kilometres or more affordable: the Nissan Leaf and the Mitsubishi i-MiEV were the first mass-produced models, in 2010 <!-- verify: Nissan Leaf and Mitsubishi i-MiEV mass production 2010–2011 -->. Fast charging came in the same year with the Japanese CHAdeMO connector <!-- verify: CHAdeMO standard 2010, founded by TEPCO, Nissan, Mitsubishi, Fuji Heavy Industries, Toyota -->, and the 2010s brought the European Combined Charging System (CCS) and the Chinese GB/T standard. By the 2020s, battery-electric cars were a significant share of new sales in several countries <!-- verify: share of battery-electric cars in new-car sales in Norway, China and the EU in 2023–2024 (IEA Global EV Outlook) -->.

**The question for the grid.** One car is small: a few kilowatts over a few hours. A million cars are not: with a 50 kWh battery each they hold 50 GWh, about two days of the output of a 1 GW power plant, and if they all charge at 7 kW at the same time, 7 GW. Whether they are a problem or a resource depends on *when* they charge, not on how much they need in a year.

## Formalisation

**AC and DC charging.** A battery stores direct current, so something must convert. With **AC charging** the converter, a rectifier with power-factor correction followed by a DC–DC stage ([[converters]]), is *inside* the car (the onboard charger), and the charge point is little more than a protected, communicating socket. With **DC charging** the converter is in the charging station, which can be much bigger than anything the car could carry, and connects directly to the battery. The charging modes of the standard IEC 61851 formalise this: modes 2 and 3 are AC, mode 4 is DC <!-- verify: IEC 61851-1 charging modes 1–4; mode 4 is DC fast charging -->.

The power of AC charging follows from {{eq:three-phase-power}}: on a single phase at 230 V and 16 A it is about 3.7 kW, at 32 A 7.4 kW; on three phases at 400 V and 16 A about 11 kW, at 32 A about 22 kW. Home and workplace chargers are generally 3.7 to 11 kW, public AC points up to 22 kW. DC stations come in several classes, about 50 kW for the first generation, 150 kW as a common standard, and 350 kW or more for ultra-fast chargers <!-- verify: Ionity 350 kW network from 2017–2018; typical DC charger classes 50, 150, 350 kW; megawatt charging for trucks (MCS) up to 3.75 MW --> . The connectors in Europe are Type 2 for AC (IEC 62196-2) and CCS Combo 2 for DC (IEC 62196-3) <!-- verify: IEC 62196-2 Type 2, IEC 62196-3 CCS Combo 2 --> ; Tesla's connector was standardised in North America as SAE J3400 <!-- verify: SAE J3400 (NACS), standardised in 2024 -->.

**Time is energy over power.** At constant power the time to add an energy {{sym:energy}} follows from {{eq:energy-constant-power}}, solved for time. Charging from 20 to 80 % of a 60 kWh battery means 36 kWh, so 3.3 hours at 11 kW, 14 minutes at 150 kW (without losses).

:::figure fig-charging-time-power

Two corrections apply. The energy drawn from the grid exceeds the energy stored, by the efficiency of the chain, {{eq:round-trip-efficiency}} (usually 85 to 95 %, lower at low power when the fixed losses weigh more <!-- verify: AC charging efficiency typically 85–90 %, DC 90–95 % -->). And the power is not constant: a lithium-ion battery is charged at constant current until the voltage reaches its limit, then at constant voltage with a falling current, so the charging power tapers above roughly 80 % and fast chargers are quoted for 10 to 80 %. The ratio of the power to the capacity, the **C-rate**, is 2.5 C for 150 kW on 60 kWh, which the cells tolerate only when warm and not too full. The problem below puts numbers on this.

**Charging as a load profile.** For the network, a charger is a load of a given power, and what counts is how loads *coincide*. The **coincidence factor** is the ratio of the largest simultaneous demand of a group to the sum of their individual maxima. Cars plugged in on arrival at home in the evening charge at the same time as cooking, lighting and heating, so the coincidence is high, and ten 7.4 kW chargers can add around 50 to 70 kW to a street transformer already near its evening peak ([[distribution-network]], [[household-appliances]]).

:::figure fig-ev-charging-profiles

**Smart charging.** Because a car is parked for much longer than it takes to charge, usually 10 to 14 hours against 2 to 5 <!-- verify: typical parking time of private cars (about 95 % of the day parked) and home-charging duration -->, the charging can wait. *Uncontrolled* charging starts at once; *delayed* charging starts at a fixed hour (for example when the off-peak tariff begins); *smart charging*, or V1G, adjusts the power in real time to a price, a local transformer limit, a share of renewable power, or a command from an aggregator ([[smart-meters-demand-response]], [[electricity-markets]]). The charger and the operator talk through a protocol such as OCPP (Open Charge Point Protocol) <!-- verify: OCPP, Open Charge Alliance, versions 1.6 and 2.0.1 -->, and the car and the charger through ISO 15118, which adds authentication (the "plug and charge" of the contract certificate) and the exchange of the driver's departure time and energy need <!-- verify: ISO 15118-2 (2014), ISO 15118-20 (2022) with bidirectional power transfer -->.

**Vehicle-to-grid.** When the converter is bidirectional, the battery can also feed power back. Several variants: *vehicle-to-home* (V2H) supplies a house in an outage, *vehicle-to-load* (V2L) supplies a tool or an appliance, and *vehicle-to-grid* (V2G) exports to the network and takes part in the markets. A V2G fleet can sell energy at peak hours, supply frequency reserve with a response of a fraction of a second, and absorb the midday solar surplus ([[flexibility]], [[frequency-control]]). The pioneering demonstrations used CHAdeMO chargers; the Utrecht project with a V2G car-sharing fleet is one of the first commercial offers in Europe <!-- verify: Utrecht V2G with Renault/Mobilize, We Drive Solar, 2019; first commercial V2G offers in France (Renault 5, Mobilize, 2024–2025) -->. ISO 15118-20 standardises bidirectional power transfer for DC and AC <!-- verify: ISO 15118-20 covers bidirectional power transfer (BPT) -->. The obstacles are not mainly technical: the bidirectional charger costs more, the grid codes for an AC-side inverter in the car are new, and the car's warranty and the price of a kilowatt-hour must make it worthwhile for its owner.

**Battery degradation.** The usable energy of a lithium-ion battery fades with *calendar* ageing (time, temperature and high state of charge) and *cycle* ageing (the energy cycled, depth and rate of discharge). Each kWh sent to the grid adds to the throughput and so to the wear, in proportion to the cycled energy: a V2G service must pay at least the cost of this wear. Studies disagree, finding that well-managed V2G (shallow cycles, mid-range state of charge) can add little wear, and sometimes less than driving, since a car that is parked at 100 % ages from calendar effects <!-- verify: Uddin et al., Energy 133, 2017 and Wang et al., 2016 on V2G and battery lifetime; results depend on the model and the cell chemistry -->. The conclusions depend on the cell chemistry, and the calculation of the compensation is the economic core of V2G ([[battery-storage]]).

## Orders of magnitude

A typical car uses 15 to 20 kWh per 100 km, so one hour of charging adds about 65 km at 11 kW (at 17 kWh/100 km), and 10 minutes at 150 kW adds about 150 km. A household uses about 10 kWh a day on average, a car driven 40 km a day about 7 kWh, so a car adds 70 % to the household's use in a day, but takes a much larger share of its peak power. One million cars charging at 7 kW at the same time ask for 7 GW, less than a tenth of the peak of a country like France <!-- verify: French peak demand around 85–100 GW (record 102 GW in February 2012) -->, while spreading the 7 kWh that a car uses on an average day over an eight-hour night gives about 1 GW. A battery of 60 kWh with an efficiency of 90 % brings 54 kWh back to the grid, at most, during a V2G event.

## Toward the grid

**The feeder first.** The constraints of charging fall first on the low-voltage network: the cable, the transformer and the voltage drop at the evening peak ([[hosting-capacity]]). Smart charging that follows a local limit is a cheaper answer than a bigger transformer, and can combine with solar panels that charge the car at noon.

**The system next.** Charging that follows the price and the residual load ([[flexibility]]) moves energy to the hours of surplus, and ISO 15118 and market rules make it automatic. A fleet that charges at the same hour in response to the same price signal, however, makes a new peak at the cheap hour, an effect called *rebound*: the signals must differ by area and by hour.

**Security.** Millions of connected chargers, with a power of several gigawatts, are a possible target: an attacker who could switch them together would make a power step of the size of a power plant ([[grid-cybersecurity]], [[frequency-control]]). Authentication in ISO 15118 and the rules on charge-point security aim to prevent it.

## Problems

:::problem ev-charge-time

## Sources

- International Energy Agency (IEA), *Global EV Outlook*, annual editions, Paris.
- IEC 61851-1, *Electric vehicle conductive charging system: general requirements*; IEC 62196 series, *Plugs, socket-outlets, vehicle connectors and vehicle inlets: conductive charging of electric vehicles*.
- ISO 15118 series, *Road vehicles: vehicle to grid communication interface* (parts 2 and 20).
- W. Kempton, J. Tomić, "Vehicle-to-grid power fundamentals: calculating capacity and net revenue", *Journal of Power Sources* 144(1), 2005.
- C. Guille, G. Gross, "A conceptual framework for the vehicle-to-grid (V2G) implementation", *Energy Policy* 37(11), 2009.
- J. Vetter et al., "Ageing mechanisms in lithium-ion batteries", *Journal of Power Sources* 147, 2005.
