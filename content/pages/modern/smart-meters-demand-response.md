---
title: Smart meters and demand response
type: device
part: modern
year: 2001 # verify: Enel's Telegestore roll-out in Italy began in 2001, the first mass deployment of smart meters in Europe
summary: "A smart meter records how much energy a customer uses, interval by interval, and talks to the network operator. That data makes it possible to price electricity by the hour and to pay customers who shift or cut their load, at the price of new questions about privacy and security."
prerequisites: [distribution-network]
links:
  - { to: distribution-network, type: derives-from, note: the meter sits at the end of the low-voltage feeder }
  - { to: flexibility, type: used-in, note: demand response is one of the sources of flexibility }
  - { to: grid-cybersecurity, type: related, note: millions of connected devices are an attack surface }
  - { to: electricity-markets, type: related, note: dynamic tariffs pass the wholesale price on }
  - { to: hosting-capacity, type: related, note: meter data shows where the voltage limits are reached }
  - { to: energy-communities, type: used-in, note: the meter data is what allocates energy between members }
  - { to: ev-charging-v2g, type: related, note: smart charging is demand response on wheels }
  - { to: household-appliances, type: related, note: the loads that can be moved }
  - { to: battery-storage, type: related }
  - { to: all-electric-world, type: related, note: heat pumps and cars make loads that are worth moving }
  - { to: frequency-control, type: related, note: fast demand response can supply reserve }
  - { to: ai-for-power-systems, type: related, note: forecasting and disaggregation of meter data }
equations: [energy-power]
---

## Story

**From the dial to the data.** For a century, a household meter was an induction disc driven by the voltage and current coils, with a counter of kilowatt-hours that a person read once or twice a year ([[induction-motor]] explains the principle: a rotating field drags a disc). The utility knew how much a customer used in total, never *when*. Large customers already had interval meters; households did not, because the equipment cost more than the information was worth.

**The first large roll-outs.** Enel in Italy replaced about 32 million meters with remotely read ones from 2001 on, the first mass deployment in Europe <!-- checked (fact-check): Enel Telegestore, about 32 million meters, first installed in 2001, roll-out to 2006 -->. The European Union's third energy package of 2009 asked member states to equip at least 80 % of consumers by 2020 wherever a cost–benefit analysis was positive <!-- checked (fact-check): Directive 2009/72/EC, Annex I, 80 % by 2020 subject to a positive economic assessment -->. In France, Enedis installed the Linky meter from 2015 and completed the programme at about 35 million meters <!-- checked (fact-check): Linky roll-out from December 2015, about 35 million meters, programme completed at the end of 2021 (EDF universal registration document 2022) -->. Sweden, Finland, Spain and the United Kingdom followed their own paths.

**What it was for.** The first reasons were operational: remote reading and connection without a visit, fewer estimated bills, detection of theft and of outages. The reasons that matter for the grid came later: with interval data, a tariff can follow the price of electricity ([[electricity-markets]]), the operator can see the voltage at the end of a feeder ([[hosting-capacity]]), and a customer can be paid to move load.

## Formalisation

**What the meter measures.** A smart meter digitises the voltage and current of each phase many times per cycle and computes, in a chip, the quantities of [[phasors]] and [[three-phase-systems]]: active energy and, usually, reactive energy, RMS voltage and current, and sometimes power quality events. It integrates the instantaneous power to give the energy over an interval:

:::equation energy-power

The meter stores one value per interval (typically 15 or 30 minutes, in some systems 10) <!-- verify: Linky stores a load curve with a 30-minute default step and can be configured for 10 minutes; European meters 15 or 30 minutes -->. Fifteen-minute readings make 96 a day and 35 040 a year per customer, a small volume of data, but one that tells a great deal.

**What it communicates.** Meters send their data, and receive commands (a tariff change, a contactor opening), through a communication chain with several hops. In the Linky system, the meter talks over the low-voltage lines themselves (power-line communication, G3-PLC) to a concentrator in the secondary substation, which forwards through the mobile network to the operator <!-- verify: Linky uses G3-PLC between meter and concentrator, then GPRS/3G/4G to the information system -->. Others use radio mesh networks or mobile networks directly. Metering protocols follow the IEC 62056 series (DLMS/COSEM) <!-- verify: IEC 62056 DLMS/COSEM is the standard for meter data exchange -->. A local output on the meter feeds a display or a home energy manager in the house.

**Tariffs that move load.** The tariff is the lever, and the meter is what makes finer tariffs possible.

- **Time-of-use (ToU).** A fixed price per time band, for example cheaper at night. France has had peak and off-peak rates for decades, with the water heater switched to the off-peak hours by a relay <!-- verify: French heures creuses tariff, since the 1960s, off-peak switching of water heaters -->.
- **Critical peak pricing.** A high price on a few announced days, which gets a strong response when the system is tight. EDF's Tempo tariff, with colour-coded days, is one example <!-- verify: EDF Tempo tariff, since the 1990s, blue/white/red days -->.
- **Dynamic or real-time tariffs.** The retail price follows the day-ahead wholesale price hour by hour or quarter-hour: Spain's regulated tariff, and suppliers in the Nordic countries, the Netherlands and Great Britain offer it <!-- verify: dynamic tariffs in Spain (PVPC), Nordics, Netherlands, GB (Octopus Agile) -->. It rewards charging a car or heating water when wind and solar are plentiful and the price is low.

:::figure fig-tariff-load-shift

**Demand response.** The ability of a customer to change consumption in response to a price or a signal. It comes in two forms. In **implicit** demand response, the customer reacts to a tariff as above. In **explicit** demand response, the customer, directly or through an aggregator, offers a reduction on the market, and is paid for it as a generator would be <!-- verify: explicit vs implicit demand response as defined by ACER and the European Commission -->. The resources are those listed in [[flexibility]]: heating and cooling (thanks to the thermal inertia of buildings), water heaters, industrial processes, [[ev-charging-v2g|electric-vehicle charging]], and the control of [[household-appliances]] by timer. The load is **shifted** (moved to another hour, with the energy unchanged) or **curtailed** (reduced and not recovered); shifting needs a store, either a thermal one (a hot-water tank), a battery or a process that can wait.

**Aggregators.** A single household offers a few kilowatts, below the minimum size of a market, so an **aggregator** pools thousands of them and bids the total on the energy, balancing or capacity market. The European electricity directive of 2019 gives customers the right to contract an independent aggregator <!-- checked (fact-check): Directive (EU) 2019/944, Article 17, independent aggregation -->. In France, load reductions have been sold on the wholesale market since the NEBEF mechanism of 2014, and the capacity mechanism accepts demand response <!-- verify: NEBEF (Notification d'Échange de Blocs d'Effacement), 2014; participation of demand response in the French capacity mechanism --> and in the United States FERC orders 745 (2011) and 2222 (2020) opened the wholesale markets to demand response and aggregated resources <!-- checked (fact-check): FERC Order 745 (2011), Order 2222 (2020) -->. The difficulty is the **baseline**: to pay for a reduction, one must estimate what the consumption would have been without it, which is estimated, not measured, and open to gaming.

**Privacy.** An interval curve reveals when people are at home, asleep or away, and, with a little signal processing, which appliances are running. Non-intrusive load monitoring was proposed by George Hart in 1992 <!-- verify: G. W. Hart, "Nonintrusive appliance load monitoring", Proceedings of the IEEE, 80(12), 1992 -->. This is why the data of a person is protected in Europe by the GDPR, and why the granularity collected for the operator's needs, rather than for a supplier's, is regulated and often depends on the customer's consent <!-- verify: in France the CNIL framework for Linky load-curve collection (consent for the 30-minute curve, daily index by default) -->.

**Cyber-security.** A meter is a computer connected to a network, with a contactor that can cut the supply, millions of copies, and a long life. Compromising the head-end system would allow someone to switch off a region's households at once, or to falsify billing. The defences are authenticated and encrypted communications, signed firmware updates, hardware security modules in the meter, and monitoring ([[grid-cybersecurity]]). A fleet of controllable loads, whether meters, chargers or heat pumps, raises the same concern: if an attacker could switch them together, the swing would be a power imbalance the grid must be able to absorb ([[frequency-control]]).

## Orders of magnitude

A European household uses roughly 3 000 to 5 000 kWh a year, about 0.35 to 0.6 kW on average <!-- verify: typical household consumption in the EU, around 3,500–4,000 kWh a year; much higher with electric heating -->. A heat pump of 2 to 3 kW or a car charger of 3.7 to 11 kW are the loads that make a difference. One million households each moving 0.6 kW take 600 MW off an evening peak, as much as a large power plant. A smart meter draws about 1 to 2 W itself, and stores a few years of 30-minute data in a few hundred kilobytes <!-- verify: meter consumption on the order of 1–2 W (about 10–15 kWh a year) -->.

## Toward the grid

**Visibility at the edge.** Meters measure the voltage at the end of the feeder, where it is highest with solar panels in the afternoon and lowest at the evening peak. That data tells the operator where [[hosting-capacity]] is reached, which feeders to reinforce, and where flexibility is worth buying. It makes the low-voltage network observable for the first time.

**Demand as a resource.** A flexible load is a source of reserve without a turbine: heat pumps, boilers and chargers can follow the residual load ([[flexibility]]) and, being fast, provide frequency reserve. This depends on the communication, the aggregation and the market rules rather than on the equipment, and on customers who accept to let someone else control part of their consumption, which they do for money or comfort.

**Limits.** Shifting load costs comfort or convenience, so what is saved is small for each household; the benefit comes from the large number. The effect is strongest on loads that already have an energy store: a hot-water tank is a battery that nobody calls one. And if everyone moves to the same cheap hour, a new peak appears at the cheap hour: the price signals must be differentiated, by time and place.

## Sources

- IEC 62056 series, *Electricity metering data exchange: the DLMS/COSEM suite*.
- G. W. Hart, "Nonintrusive appliance load monitoring", *Proceedings of the IEEE* 80(12), 1992.
- Enedis, *Le compteur Linky: documentation technique*, public documentation. <!-- verify: title and where Enedis publishes the Linky technical specifications (Enedis-NOI-CPT) -->
- Directive 2009/72/EC and Directive (EU) 2019/944 on common rules for the internal market for electricity.
- J. Torriti, *Peak Energy Demand and Demand Side Response*, Routledge, 2015.
- P. Palensky, D. Dietrich, "Demand side management: demand response, intelligent energy systems, and smart loads", *IEEE Transactions on Industrial Informatics* 7(3), 2011.
