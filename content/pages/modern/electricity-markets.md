---
title: "Electricity markets: merit order, marginal price and negative prices"
type: concept
part: modern
year: 1990 # verify: the first competitive wholesale markets date from Chile (1982), England and Wales (1990) and Norway (1991)
summary: "A wholesale electricity market sorts power plants by their marginal cost and pays all of them the cost of the last one needed. This simple rule explains why prices follow gas, why they fall when the wind blows, and why they can even go below zero."
prerequisites: [frequency-control, system-operators]
links:
  - { to: flexibility, type: related, note: prices are the signal that makes flexibility pay }
  - { to: system-operators, type: related, note: the operator runs the balancing market and the network constraints }
  - { to: frequency-control, type: related, note: balancing markets buy FCR, aFRR and mFRR }
  - { to: interconnection, type: related, note: market coupling uses the cross-border lines }
  - { to: transmission-network, type: related, note: congestion splits the price }
  - { to: wind-power, type: related, note: zero marginal cost, subsidies per MWh }
  - { to: photovoltaics, type: related }
  - { to: thermal-power-plants, type: related, note: gas and coal set the price most of the time }
  - { to: nuclear-power, type: related }
  - { to: battery-storage, type: related, note: arbitrage between cheap and dear hours }
  - { to: smart-meters-demand-response, type: related, note: dynamic tariffs pass the price to the customer }
  - { to: energy-communities, type: related }
  - { to: iberian-blackout-2025, type: related, note: voltage control was not paid for by the market }
equations: [clearing-price, residual-load]
---

## Story

**A market for something that cannot wait.** Until the 1980s, electricity almost everywhere was supplied by a single utility that planned, built and ran everything, and charged a regulated tariff. Then came the idea that generation, unlike the wires, could be opened to competition: Chile in 1982, England and Wales in 1990, Norway in 1991, then much of Europe, Australia and parts of the United States <!-- verify: Chile 1982 (first), England and Wales 1990 (electricity pool), Norway 1991 (Energy Act), Nord Pool 1993 -->. The theoretical groundwork, *spot pricing*, was laid by Fred Schweppe and his colleagues at MIT in the 1980s <!-- verify: Schweppe, Caramanis, Tabors, Bohn, Spot Pricing of Electricity, 1988 -->.

**What is special about electricity.** The good cannot be stored cheaply (see [[battery-storage]]), supply must equal demand at every instant ([[frequency-control]]), and it travels along a network with limits and losses ([[power-flow]]). So an electricity market is not one market but a sequence of them, closer and closer to real time, run by or alongside the [[system-operators]], with the physics always having the last word.

**The 2021–2022 lesson.** When gas prices soared in 2021–2022, wholesale electricity prices in Europe rose with them, even in countries where most power came from nuclear, hydro or wind <!-- verify: European wholesale electricity price crisis 2021–2022, driven by gas prices after the Russian invasion of Ukraine -->. This surprised the public, but follows from the rule below: the price is set by the most expensive unit needed, not by the average one.

## Formalisation

**The merit order.** Each generator offers its energy at a price that, in a competitive market, equals its **marginal cost** {{sym:marginalCost}}: the cost of one more megawatt-hour from a plant already running. That is fuel, carbon allowances and variable maintenance; the plant's construction cost is *sunk* for this decision. Wind and solar, with no fuel, offer near zero, nuclear a little above (fuel is cheap), then combined-cycle gas, coal, and last the gas turbines that run a few hours a year. Sorting the offers from cheapest to dearest gives the **merit order**, a staircase of marginal cost against cumulative capacity.

:::figure fig-merit-order

**Marginal pricing.** The market operator accepts offers from the bottom of the staircase until the demand is covered. The last unit accepted, the **marginal unit**, sets the **clearing price** {{sym:marketPrice}}, and every accepted unit is paid that price:

:::equation clearing-price

This is a *uniform-price* auction (pay-as-clear). Cheap units earn the difference between the price and their own cost, the **inframarginal rent**, which is what pays for their fixed costs. With this rule the best strategy of a competitive bidder is to offer its true marginal cost, since a lower bid risks selling at a loss and a higher one risks not being used, and the price paid does not depend on its own bid. The same price signals what one more megawatt-hour costs the system, and so what a consumer who reduces demand saves it.

**Why the price follows gas.** In many European hours the marginal unit is a gas plant, so the price follows the gas price and the carbon price, even when gas supplies a minor share. The same logic works against fuel: what the dispatchable units must cover is the residual load, {{eq:residual-load}}, and when wind and solar cover the whole demand the marginal unit is a renewable and the price drops to near zero.

**The sequence of markets.**

- **Forward markets** (years to days ahead) let producers and suppliers fix prices and hedge risk.
- **Day-ahead.** An auction closes around midday on the day before, and gives a price for each period of the next day; in Europe it is run jointly across countries <!-- checked (fact-check): SDAC gate closure 12:00 CET, results about 12:45; 15-minute market time unit from 1 October 2025 -->.
- **Intraday.** Continuous trading, close to delivery, lets participants correct forecast errors of wind, solar and demand <!-- verify: XBID cross-border continuous intraday trading launched in June 2018 -->.
- **Balancing.** The transmission operator buys the reserves ([[frequency-control]]: FCR, aFRR, mFRR) and pays for the energy that restores the balance; those who deviated from their schedule pay the **imbalance price**. European platforms now exchange balancing energy across borders <!-- verify: PICASSO (aFRR) and MARI (mFRR) platforms under the EU electricity balancing guideline, Regulation (EU) 2017/2195 -->.

**Why prices go negative.** A price below zero means that producers pay to inject. This happens when many units prefer to produce rather than stop, even at a negative price, for three reasons.

1. *Support per MWh.* A producer paid a fixed premium per produced MWh, through a feed-in premium or a certificate, loses it by stopping, so it offers down to minus the premium. Wind and solar with such support can then bid below zero <!-- verify: support schemes paying per MWh produced lead to negative bids; many schemes now suspend support during negative prices, e.g. German EEG rules for new plants -->.
2. *Inflexible plants.* A thermal plant has a minimum stable output and costs to stop and restart; a combined heat and power plant must run for the heat. It may be cheaper to pay for a few hours than to shut down.
3. *Aggregate inflexibility.* When the [[flexibility]] of the rest of the system, storage, exports and demand, is used up, the surplus can only be cut: the price falls until enough units curtail. Hence a floor to the price in the rules of each market (−500 €/MWh in the European day-ahead coupling until May 2026, −600 €/MWh since; the limits move automatically after extreme prices <!-- checked (fact-check): SDAC harmonised minimum −500 €/MWh, −600 €/MWh from trading day 28 May 2026 (NEMO Committee); maximum raised from 3000 to 4000 €/MWh in May 2022, current maximum to confirm in ACER decision -->).

Negative prices were first seen in Germany in 2008 <!-- verify: first negative price on the EEX day-ahead market, October 2008 --> and have become more frequent with solar power: Germany had several hundred negative hours in 2024 <!-- checked (fact-check): 457 hours of negative day-ahead prices in Germany in 2024 (Bundesnetzagentur/SMARD) -->. They are a signal to build storage, flexible loads and exports, and to stop support when prices are negative.

:::figure fig-residual-load-day

**Capacity markets.** A price capped at some thousands of euros may be too low to pay a plant that runs only a few hours a year, the **missing money** problem. Some countries add a **capacity mechanism**, which pays for availability, in €/kW per year, in exchange for a duty to be available at times of scarcity: Great Britain's capacity market since 2014 and France's mechanism since 2017 are examples <!-- verify: GB Capacity Market first auction 2014; French capacity mechanism in force from the 2016–2017 delivery year -->. Others, such as Germany, keep an energy-only market with a strategic reserve <!-- verify: Germany: energy-only market with a capacity reserve and strategic reserves -->.

**Zones and nodes.** The simple price above holds where the network is not congested. When a line is full, prices differ on either side. North American markets (PJM, CAISO, ERCOT) compute a price at each bus, the **locational marginal price** (nodal pricing), which includes the cost of losses and congestion <!-- verify: nodal pricing in PJM, CAISO, ERCOT, NYISO, ISO-NE, MISO -->. Europe uses **bidding zones**, large areas with one price, and manages congestion inside a zone by **redispatch**, paid separately; Germany and Austria were split into two zones in 2018 <!-- verify: Germany–Austria bidding zone border introduced on 1 October 2018 -->.

**The European market coupling.** The day-ahead markets of most European countries are solved together by a single algorithm, **EUPHEMIA** (Pan-European Hybrid Electricity Market Integration Algorithm). It takes all the bids of every market operator and the capacity of every border and finds the prices and flows that maximise the total *social welfare* (the value to buyers minus the cost to sellers), including complex orders such as blocks and linked bids <!-- verify: EUPHEMIA, maximises social welfare, handles block, linked block and PUN orders; named in the CACM regulation -->. Coupling started in North-West Europe in 2014 and now spans most of the Union <!-- verify: NWE price coupling launched 4 February 2014; SDAC covers about 27 countries -->. Since 2022 the Core region allocates the cross-border capacity by **flow-based** calculation, with a model of the network instead of fixed capacities per border <!-- verify: flow-based market coupling in the Core region live since 8 June 2022 -->. When the cross-border capacity is not binding, two zones get the same price; when it is, the cheaper one is exporting and the dearer one importing.

## Orders of magnitude

A large system uses several tens of gigawatts; the fictional stack above has 95 GW. A combined-cycle gas plant at 40 €/MWh gas and 80 €/t CO₂ has a marginal cost around 100 €/MWh (fuel 40/0.55 ≈ 73, carbon 0.37 t/MWh × 80 ≈ 30), a coal plant around 140 (25/0.38 + 0.9 × 80). Wholesale prices of 30 to 100 €/MWh were normal in the 2010s, and above 400 €/MWh on average in some months of 2022 <!-- verify: order of magnitude of European wholesale prices in the 2010s (30–60 €/MWh) and in 2022 (monthly averages above 400 €/MWh in some countries) -->. A household pays three to five times the wholesale price, because the rest is networks, taxes and supply costs.

## Toward the grid

**The market sees the network only through limits.** A market makes a schedule; the physics decides whether the network can carry it. The operator checks the result, corrects it by redispatch, and pays for it. A market that ignores voltage and reactive power can reach an operating point nobody has planned, one of the questions raised after the [[iberian-blackout-2025]].

**What it means for the converters.** Wind and solar sell energy at a marginal cost of zero but supply no inertia, frequency or voltage control by themselves, services that the market must now price separately ([[low-inertia-grids]], [[grid-forming]]). The more variable the production, the more the price signal for flexibility matters: batteries ([[battery-storage]]), flexible demand ([[smart-meters-demand-response]]), electric vehicles ([[ev-charging-v2g]]) and communities ([[energy-communities]]) all live on price differences between hours.

**Limits of the rule.** Marginal pricing leaves fixed costs to the rents of the hours when the price is high. In a system with a large share of wind and solar, those hours are fewer, and long-term investment needs contracts, auctions for renewable plants or capacity payments on top. Designing them is the main business of market reform today.

## Sources

- D. S. Kirschen, G. Strbac, *Fundamentals of Power System Economics*, 2nd ed., Wiley, 2019.
- S. Stoft, *Power System Economics: Designing Markets for Electricity*, Wiley-IEEE Press, 2002.
- F. C. Schweppe, M. C. Caramanis, R. D. Tabors, R. E. Bohn, *Spot Pricing of Electricity*, Kluwer, 1988.
- NEMO Committee, *EUPHEMIA Public Description*, public document, regularly updated. <!-- verify: title and current version -->
- Commission Regulation (EU) 2015/1222 on capacity allocation and congestion management (CACM), 2015, and Regulation (EU) 2019/943 on the internal market for electricity, 2019.
- ACER, *Market Monitoring Report* on wholesale electricity markets, annual editions. <!-- verify: title -->
