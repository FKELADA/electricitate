---
title: Energy communities and peer-to-peer trading
type: concept
part: future
year: 2018 # verify: Directive (EU) 2018/2001 (RED II) created the "renewable energy community"; Directive (EU) 2019/944 the "citizen energy community"
summary: "An energy community lets neighbours share the output of local generation and be billed as if they had consumed it together. The electrons follow the same network as before; what changes is who is credited with them, and so the contracts, the meter data and the network charges."
prerequisites: [electricity-markets, smart-meters-demand-response]
links:
  - { to: electricity-markets, type: derives-from, note: the price the community is trying to beat }
  - { to: smart-meters-demand-response, type: derives-from, note: the interval data that does the allocation }
  - { to: distribution-network, type: related, note: the wires the community still uses }
  - { to: photovoltaics, type: related, note: the typical shared generation }
  - { to: battery-storage, type: related, note: raises the self-consumption rate }
  - { to: hosting-capacity, type: related, note: local use eases the feeder }
  - { to: ev-charging-v2g, type: related }
  - { to: flexibility, type: related, note: a community as an aggregator of local flexibility }
  - { to: microgrids, type: related, note: an energy community is not an island }
  - { to: system-operators, type: related, note: the operator keeps the network and allocates the energy }
  - { to: grid-cybersecurity, type: related }
  - { to: all-electric-world, type: related }
equations: [self-consumption-rate, self-sufficiency-rate]
---

## Story

**Producers next door.** Rooftop solar made it normal for a household to produce electricity. A householder with panels but without a battery uses part of the output on the spot and sells the rest, or gives it away, at a low price; a neighbour who produces nothing buys at the full retail price. Between them, an obvious trade is missing: the surplus of one could supply the other, locally, at a price in between. Regulation, not engineering, had to make that possible.

**Law catches up.** The European Union gave energy communities a legal definition in two texts: the *renewable energy community* in the Renewable Energy Directive of 2018 (RED II), and the *citizen energy community* in the electricity directive of 2019 <!-- verify: Directive (EU) 2018/2001, Article 22 (renewable energy communities) and Article 21 (renewables self-consumers); Directive (EU) 2019/944, Article 16 (citizen energy communities) -->. Member states had to transpose them, and have done so in different ways. France allowed *collective self-consumption* from 2017: several consumers and producers, linked by a legal entity, within a perimeter of the low-voltage network, share the output, and the network operator allocates it <!-- verify: French ordinance 2016-1019 and law 2017-227 on collective self-consumption; perimeter initially behind the same MV/LV substation, extended since (2 km, up to 20 km under conditions) --> . Germany has had *tenant electricity* (Mieterstrom), in which a building's owner sells solar power to its tenants, since 2017 <!-- verify: German Mieterstromgesetz, 2017 -->.

**Peer-to-peer pilots.** In a few pilots, neighbours trade energy directly, often with a ledger on a blockchain: the Brooklyn Microgrid, started in 2016 by LO3 Energy, is the best-known <!-- verify: Brooklyn Microgrid, LO3 Energy, 2016, Park Slope/Gowanus -->; Power Ledger in Australia and Vandebron in the Netherlands, sonnenCommunity in Germany and Piclo in Great Britain are other names <!-- verify: Power Ledger (Australia), Vandebron (NL), sonnenCommunity (DE), Piclo (GB): peer-to-peer or local-matching pilots; check which remain in operation -->. Most are small, and several have been wound down or turned into more conventional services; the technology was never the hard part. The rules on network charges and on who may supply are.

## Formalisation

**Nothing changes in the physics.** The current from a neighbour's panels flows to the nearest consumer by the laws of [[kirchhoff-laws]], through the same feeder, transformer and protection as before. The community has no wire of its own, unless it builds a private network, and no electron is labelled. A "trade" between two members is an *accounting* statement: the energy that went into the grid at one meter during an interval is credited to a consumer behind another meter, in the same interval.

**Accounting by interval.** The accounting needs time-stamped data, which is why it relies on [[smart-meters-demand-response]]: for each interval (15 or 30 minutes), the operator knows what each member took and what each producer fed in. The generation is shared according to **allocation keys**: static (a fixed share per member) or dynamic (proportional to each member's consumption in that interval, or by priority). Whatever is not consumed by members, or not covered by the generation, passes through the member's supplier as usual. Two ratios describe the result.

:::equation self-consumption-rate

:::equation self-sufficiency-rate

Here the energy consumed locally, {{sym:energy}} with the subscript "self", is the sum over the intervals of the smaller of the generation and the consumption, a bookkeeping step, since the community cannot use more than it produces or more than it consumes in any interval.

:::figure fig-community-balance

**What the community is really offered.** Three things can differ from the standard retail bill:

- **The energy price.** Local generation is priced between the feed-in price the producer would get and the retail price the consumer would pay, so both gain. The reference is the wholesale price, [[electricity-markets]], and dynamic tariffs ([[smart-meters-demand-response]]) make a local price competitive only in some hours.
- **Network charges.** Some countries reduce the network tariff on energy consumed within the community, on the grounds that it does not travel far through the network <!-- verify: France: reduced TURPE (network tariff) for collectively self-consumed energy; the principle that local use pays less network fees is debated -->. This is the largest financial effect, and the most debated: the network's costs are mostly fixed and do not fall when energy travels a shorter distance, so the savings of the community must be paid by the other customers, which is a question of fairness and of cost recovery.
- **Services to the system.** A community with batteries, [[ev-charging-v2g|electric-vehicle charging]] and heat pumps can act as an **aggregator** of local flexibility, to reduce peaks on the local transformer, or to offer reserve ([[flexibility]]). This is a source of value that does not depend on the sharing of the energy at all.

**What would change the physics.** A community that builds a *private network*, or an island with its own storage, is a [[microgrids|microgrid]]: different from an accounting community. A cable of its own can bypass the public network, but takes on its protection, its voltage and its security of supply.

## Orders of magnitude

Take a community of 20 households with a shared solar plant of 60 kW peak, as drawn above: the plant makes about 450 kWh on a clear day, the households consume about as much over 24 hours, but only the part that coincides with the sun, a bit over 40 % of each (to be computed from the figure), is used locally. Doubling the plant would raise the self-sufficiency rate and lower the self-consumption rate: the two move in opposite directions as the generation grows. A battery of the size of a few hours of the average load moves the evening demand into the day and can bring both ratios up. A typical European household consumes a few thousand kWh per year, so a 20-house community uses a few tens of MWh a year in total.

## Toward the grid

**A fixed cost to be shared.** If members consume less from the grid, the network charges collected per kWh fall while the network's costs do not. For this reason, the regulators who authorise energy communities take care of the design of the network tariff, which in some countries is moving from a price per kWh to a fixed charge and a charge based on power (kW) <!-- verify: trend of network tariffs towards capacity or power-based charges in Europe -->.

**Communities as a lever.** Local use of solar power is a way to reduce the flow on a feeder and so raise its [[hosting-capacity]]. A community with a battery behind the transformer, or with controllable chargers, is a ready-made flexible resource for the [[distribution-network]]. Whether this materialises depends less on technology than on the willingness of the operator to buy the flexibility and of the regulators to let communities supply it, which is a matter for [[system-operators]].

**Trust and security.** A community depends on the meter data being correct and private, on contracts the members understand, and on a secure platform for allocation and billing ([[grid-cybersecurity]]). Which is why many projects choose a simple allocation done by the operator over a technically ambitious ledger.

## Sources

- Directive (EU) 2018/2001 on the promotion of the use of energy from renewable sources (RED II), 2018, and Directive (EU) 2019/944 on common rules for the internal market for electricity, 2019.
- REScoop.eu, *Energy communities in the EU*, public reports. <!-- verify: title of a specific REScoop publication -->
- T. Sousa, T. Soares, P. Pinson, F. Moret, T. Baroche, E. Sorin, "Peer-to-peer and community-based markets: A comprehensive review", *Renewable and Sustainable Energy Reviews* 104, 2019.
- Y. Parag, B. K. Sovacool, "Electricity market design for the prosumer era", *Nature Energy* 1, 2016.
- Commission de régulation de l'énergie (CRE), deliberations on collective self-consumption and network tariffs. <!-- verify: specific deliberation numbers if cited -->
