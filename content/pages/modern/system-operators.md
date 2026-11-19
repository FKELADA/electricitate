---
title: "System operators: TSOs, DSOs and who does what"
type: concept
part: modern
summary: "A grid is a physical network and a set of roles. Who runs the wires, who balances the system, who sells the energy: Europe and the United States answer differently."
prerequisites: [network-levels]
links:
  - { to: network-levels, type: derives-from, note: operators are organised by voltage level }
  - { to: transmission-network, type: related, note: run by the TSO }
  - { to: distribution-network, type: related, note: run by the DSO }
  - { to: frequency-control, type: related, note: the TSO's main technical task }
  - { to: interconnection, type: related, note: cross-border exchanges }
  - { to: major-blackouts, type: related, note: why reliability rules exist }
  - { to: operator-studies, type: related, note: the studies each operator runs }
  - { to: load-forecasting-scenarios, type: related, note: load estimation at both levels }
  - { to: distribution-voltage-regulation, type: related, note: the DSO's voltage practice }
  - { to: contingency-analysis, type: related, note: the TSO's security study }
  - { to: state-estimation, type: related }
equations: []
---

## Story

**Wires and market are different things.** Historically, in most countries, one company generated, transported and sold electricity in a region: a vertically integrated utility. The physical grid and the business were one. Three reasons led to a separation in many countries from the 1990s: the wish to introduce competition in generation and retail, the observation that wires are a natural monopoly (nobody builds two lines to the same town), and the need for a neutral party to run a grid used by competing companies.

**Europe: unbundling.** The EU did this in three packages of directives, in 1996 (Directive 96/92/EC), 2003 (2003/54/EC) and 2009 (2009/72/EC) <!-- verify: the three electricity directives and their years: 96/92/EC, 2003/54/EC, 2009/72/EC; a fourth "Clean energy" package followed in 2019 --> . The principle is that the networks, a monopoly, are separated from generation and supply, which are competitive. The third package made this separation stricter for the transmission level: ownership unbundling, or the use of an independent system operator.

**The transmission system operator (TSO).** The TSO runs the high-voltage grid ([[transmission-network]]): RTE in France, Terna in Italy, Amprion, TenneT, 50Hertz and TransnetBW in Germany, National Grid ESO (now NESO) in Great Britain <!-- verify: current names of TSOs, in particular NESO replacing National Grid ESO in 2024 -->. Its duties are:

- **balancing** generation and demand at every instant, and the [[frequency-control]] that follows from it;
- **security of supply**, which means planning the grid so that it withstands the loss of any one element, and operating it with margins;
- **cross-border exchanges**, in coordination with its neighbours ([[interconnection]]);
- **grid development**, by building and renewing lines and substations, according to a regulated ten-year plan.

Their association, ENTSO-E, has 40 members from 36 countries (since 2024) and coordinates network codes, the ten-year network development plan and the operation of the synchronous areas. A TSO does not usually own the power plants, and it does not sell energy to households.

**The distribution system operator (DSO).** The DSO runs the medium- and low-voltage networks ([[distribution-network]]): Enedis in most of France, with some local companies, and several hundred in Germany and thousands in the US <!-- verify: Enedis covers about 95 % of mainland France; number of German DSOs, around 800–900 --> . It connects customers and generators, installs and reads the meters (such as Linky in France), repairs outages and maintains the lines. Its newer role is **active management**: with rooftop solar, heat pumps and electric vehicles, the DSO sees local congestion and voltage problems that did not exist when flows were one way, and it increasingly uses flexibility offered by customers to solve them.

**Other roles.** *Generators* produce and sell. *Suppliers* (retailers) sell to final customers and handle the contract and the bill, without owning the wire. A *balance responsible party* (BRP) commits to the TSO that the injections and withdrawals of its portfolio match over each settlement period, and pays for the imbalance. The *market operator* or *power exchange* (EPEX SPOT, Nord Pool) matches offers and bids, notably for the day-ahead market, where the price is set for each hour or quarter-hour of the next day. *Regulators* approve network tariffs and supervise the operators: CRE in France, national authorities elsewhere, ACER at EU level.

| Role | Does | Examples |
|---|---|---|
| Generator | Produces energy, sells on markets or by contract | EDF, Engie, wind and solar operators |
| TSO | Operates the high-voltage grid, balances, plans development | RTE, Terna, TenneT |
| DSO | Connects, meters, operates and repairs medium and low voltage | Enedis, local DSOs |
| Supplier / retailer | Sells to final customers, handles billing | EDF, TotalEnergies, local suppliers |
| Balance responsible party | Keeps its portfolio balanced, pays imbalances | Large suppliers and traders |
| Market operator | Runs the exchange where energy is traded | EPEX SPOT, Nord Pool |
| Regulator | Sets or approves tariffs, supervises operators | CRE (France), ACER (EU) |

## Formalisation

This page has no equation of its own. It sits on two physical facts that every role must respect. Supply and demand must balance at every instant, or the frequency moves ([[frequency-control]]). And the flows over lines are governed by the network and by Kirchhoff's laws, not by contracts: a market trade between two places is only a financial commitment, while the actual power takes every path available ([[power-flow]]). Much of the work of an operator is making what the market has agreed feasible on the physical network, by redispatch, by limits on cross-border capacity, or by a change of topology.

## Toward the grid

**The United States.** Many US utilities were, and some still are, vertically integrated: one company generates, transmits, distributes and sells in a state, regulated by the state's public utility commission. Interstate wholesale markets and transmission are regulated by the Federal Energy Regulatory Commission (FERC). Since FERC Order 888 (1996) and Order 2000 (1999), a large part of the country is operated by independent system operators (ISOs) or regional transmission organisations (RTOs) <!-- verify: FERC Orders 888 (1996) and 2000 (1999) and their role in ISOs/RTOs -->. PJM, in the Mid-Atlantic and Midwest, MISO, ISO New England, NYISO, CAISO in California and SPP are examples. ERCOT, in Texas, runs a grid that is mostly not synchronously connected to the rest, and so is largely outside FERC jurisdiction. An ISO or RTO operates the transmission and the wholesale markets, similar to a TSO plus a market operator, but does not necessarily own the lines.

Reliability is the job of the North American Electric Reliability Corporation (NERC), which writes mandatory reliability standards under FERC oversight. The mandatory regime was created after the blackout of August 2003 <!-- verify: Energy Policy Act 2005 and FERC certification of NERC as Electric Reliability Organization in 2006 --> ([[major-blackouts]]).

The two models differ in structure but meet the same physical problems. See [[network-levels]] for the voltages that these operators work at.

## What the operator studies

Each role comes with its own set of calculations. A **TSO** works on a meshed network with a few thousand buses, where the main question is security: whether the system survives the loss of any single element ([[contingency-analysis]]), whether it has the inertia and the reserve to hold the frequency ([[frequency-control]]), and whether the voltages stay in range ([[voltage-control]]). It starts from an estimate of the present state ([[state-estimation]]) and from forecasts of load and generation ([[load-forecasting-scenarios]]), and plans the grid for reference scenarios years ahead. A **DSO** works on many thousands of radial feeders with few measurements, where the main questions are how much load and generation each feeder can take ([[hosting-capacity]]), whether the voltage plan holds ([[distribution-voltage-regulation]]), whether the protection sees every fault and how the neutral is earthed ([[neutral-earthing]], [[earth-fault-protection]]), and how often customers lose supply (see [[distribution-network]]). The two meet at the interface, where the DSO's behaviour (reverse flows, reactive power) changes what the TSO sees. [[operator-studies]] sets the two lists side by side.

## Sources

- Directives 96/92/EC, 2003/54/EC and 2009/72/EC of the European Parliament and of the Council, *Official Journal of the European Union*.
- ENTSO-E, *Who we are* and *Network codes*, entsoe.eu.
- S. Hunt, *Making Competition Work in Electricity*, Wiley, 2002.
- FERC, *Order No. 888* (1996) and *Order No. 2000* (1999).
- NERC, *Reliability Standards*, nerc.com.
