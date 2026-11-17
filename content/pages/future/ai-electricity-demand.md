---
title: The electricity demand of AI
type: phenomenon
part: future
year: 2024
summary: "Data centres, and the AI training and inference that now fill them, are a small but fast-growing and geographically concentrated load. Their size is debated; their behaviour, large blocks that can move in seconds, is a new problem for operators."
prerequisites: [power-flow, transmission-network]
links:
  - { to: frequency-control, type: related, note: large, fast load changes act on frequency }
  - { to: ai-for-power-systems, type: related }
  - { to: all-electric-world, type: related }
  - { to: power-flow, type: related }
  - { to: transmission-network, type: related, note: where the large loads connect }
  - { to: battery-storage, type: related, note: on-site batteries and flexibility }
equations: [power-usage-effectiveness, energy-constant-power, steady-state-frequency-deviation]
problems: [data-centre-energy]
---

## Story

**A load that is small and not evenly spread.** Computing has always used electricity. What has changed in the last few years is the pace: the training and the daily use of large AI models need many specialised processors (graphics processing units and similar accelerators) running together, and each rack of them draws far more power than the servers of a decade ago. Data centres are built or extended in order to host them, and they are asked to connect to the grid in months, while the lines and substations that supply them take years.

**Why it is on the agenda of grid engineers.** Not because of the global total, which is still a few percent of world electricity at most, but for three other reasons. The load is *concentrated*, in a few regions and often in a single substation area. It is *large per site*: one campus can ask for hundreds of megawatts, comparable to a large industrial plant or a small city. And it is *new*: a transmission operator that has planned for flat or falling demand for fifteen years suddenly receives connection requests that exceed its forecast.

**Two uncertainties to keep apart.** Estimates of data-centre consumption vary widely. Part of the variation is *measurement*: operators publish little, so the present value is itself estimated. Part is *projection*: how many accelerators will be installed, how efficient they will be, and how much of the demand will be met by software efficiency. This page gives published figures with their sources, and says which kind of number each one is.

## Formalisation

### The power chain of a data centre

A data centre is a building of computers with a power supply and a cooling system attached. Electricity enters from the grid at medium or high voltage, is stepped down by transformers, passes through an *uninterruptible power supply* (UPS, batteries that carry the load for the seconds or minutes before generators start), and is distributed to racks, where power supplies convert it to the low DC voltages that chips use. Nearly all of the electricity ends as heat, which the cooling system (chillers, fans, pumps, sometimes liquid cooling of the chips) has to remove, and which uses electricity in turn.

:::figure fig-data-centre-chain

### PUE

The standard measure of overhead is the *power usage effectiveness*, defined as the ratio of the energy entering the facility to the energy used by the IT equipment itself:

:::equation power-usage-effectiveness

A PUE of 1 would mean that everything goes to computing; the excess over 1 is what goes to cooling, power conversion losses, lighting and the like. The best hyperscale sites report values of about 1.1, while surveys of the industry as a whole have given averages of roughly 1.5 to 1.6. <!-- verify: best hyperscale PUE around 1.1 (e.g. operator-published figures from Google or Meta) and Uptime Institute global survey averages of about 1.5-1.6; check year of each survey --> The metric has limits. It says nothing about how much computation is obtained per kilowatt-hour of IT energy, and it can be improved by moving energy from the facility to the IT side (for example, with fans inside servers rather than in the room). It also ignores water use, which for evaporative cooling is a separate and important constraint.

### Energy from power

The energy a site uses over a period follows from its power and the time:

:::equation energy-constant-power

This holds when the power is constant. A real data centre has a load that is nearly constant for a training run and varies for inference with the time of day. *Illustration with assumed numbers:* a site with an IT load of 100 MW and a PUE of 1.3 draws 130 MW from the grid. Over a year of 8760 h at that constant power, it uses 130 MW × 8760 h, which is about 1.14 TWh. The problem below works through a case of this kind.

## Phenomena

### Training and inference

**Training** builds the model. It runs on a cluster of thousands of accelerators, for weeks, at a high and nearly constant power. **Inference** is the use of the model to answer queries. Each query needs far less energy than training, but there are very many of them, and their number is the part that grows with adoption. Published estimates differ on which of the two dominates over a model's life, and the answer depends on how widely the model is used. <!-- verify: that estimates of the training/inference split differ and that inference is argued to be the larger share for widely used models; cite a source -->

### Global figures

The International Energy Agency published a report, *Energy and AI*, in April 2025. It estimates that data centres used about 415 TWh of electricity in 2024, roughly 1.5 % of world electricity consumption, and projects about 945 TWh by 2030 in its base case. <!-- verify all: IEA, Energy and AI, April 2025: about 415 TWh in 2024, about 1.5 % of global electricity, about 945 TWh by 2030 in the base case; check the wording, and the share of the United States, China and Europe in the 2024 figure --> The projection is a scenario, not a forecast: the report itself gives other cases, with a higher and a lower growth, and the spread comes from assumptions about hardware, efficiency and demand. Treat the 2024 figure as an estimate with an uncertainty of its own, and the 2030 figure as a conditional one.

### Concentration

The load is not spread like the population. In the United States, northern Virginia is the largest data-centre region in the world, and its utility and the regional transmission operator have had to plan for a very large increase in connected load. <!-- verify: Northern Virginia as the largest data-centre market; Dominion Energy and PJM load forecasts including data centres --> In Ireland, data centres accounted for about a fifth of the country's metered electricity consumption in recent years, according to the national statistics office. <!-- verify: Ireland Central Statistics Office, data centre metered electricity consumption share (about 21 % in 2023); check year and figure --> The operator there has introduced rules on where new data centres can connect and what they must provide, because the Dublin area's grid could not supply more. <!-- verify: EirGrid moratorium on new data-centre connections in the Dublin area, and the Commission for Regulation of Utilities decision of 2021-2022 on a data-centre connection policy; check dates and wording -->

**Queues.** In many regions the time from a connection request to energisation is several years, because it needs new lines, transformers and generation, and because a large number of requests are speculative: the same project may be requested at several sites. <!-- verify: that connection queues and duplicate or speculative requests are a reported problem for data-centre load in the US; cite a utility or regulator source --> A queue that counts every request overstates the real growth, which is another reason for caution with load forecasts.

### How the load behaves

A conventional industrial load changes slowly, and a population of homes averages out. A data centre is different in two ways.

**Sudden loss of load.** Data centres protect their computers with UPS systems and generators, and are set to disconnect from the grid and run on their own supply if the grid voltage is disturbed. If many are in the same area, a fault on a transmission line can cause them all to disconnect at once. An incident review by NERC, the North American reliability organisation, describes such an event in July 2024 in Northern Virginia: after a line fault, about 1,500 MW of data-centre load switched to backup together, and the sudden loss of load had to be absorbed by the grid. <!-- verify: NERC incident review of the July 2024 northern Virginia event, about 1,500 MW of data-centre load transferred to backup after a 230 kV line fault; check the month, size and name of the report --> From the grid's side it is the mirror of the loss of a generator: a surplus of power in a region, with a frequency and voltage effect. In a large interconnection like the eastern North American system, 1,500 MW is small compared with the total, so the frequency effect is limited; in a smaller grid, or in a region with weak voltage support, the same event would be more serious. The frequency relations are in [[frequency-control]]:

:::figure fig-load-loss-event

:::equation steady-state-frequency-deviation

*Illustration with assumed numbers:* in a system whose frequency response is 1 000 MW per 0.1 Hz, a loss of 1 500 MW of load would raise the frequency by about 0.15 Hz, if the response is the only thing acting. The numbers are illustrative and are not from the incident.

**Fast swings.** Training clusters can change their power quickly: the accelerators work together in steps, and the power can fall when a step ends, or when a job stops or restarts, then rise again. Swings of tens of percent of the site's power within seconds have been reported, with a possible match to the natural frequency of nearby generators, which would be a stress on them. <!-- verify: reports of fast power swings in AI training clusters and their potential interaction with generator torsional modes; cite a source, such as a NERC or hyperscaler publication of 2024-2025 -->

### Flexibility

The same load that creates the problem also holds part of the answer. Part of the computation does not need to be done at a given time, and can be moved to when the grid has a surplus, or to another region. Data centres hold batteries and generators that can in principle support the grid, if the contracts and the control allow it ([[battery-storage]]). Some utilities and system operators have started to offer faster connection to a site that accepts to be curtailed at times of stress, and some pilots have been reported. <!-- verify: flexible data-centre connection pilots and proposals (for example, studies of curtailment-tolerant load by Duke University, 2025); check before citing --> A plan that counts only the maximum load of a site misses this; one that counts on flexibility without a contract does the opposite.

## Toward the grid

**Established.** A fast-growing, concentrated load has been connected in a few regions. The sudden-loss event has been documented. Operators and regulators have started to add requirements: ride-through (staying connected in a disturbance), reporting and rules for connection.

**Plausible.** Sites with their own generation and storage, designed to be partly independent of the grid. More requirements for ride-through and for the power ramp rate. Compute scheduled according to the grid's state, for a part of the load.

**Uncertain.** The size of the demand in 2030 and later. Efficiency gains in hardware and software could, as in earlier periods of computing, absorb a large part of the growth, or the volume could grow faster than efficiency. Anyone quoting a single number for 2030 or 2035 is making a bet, and this page does not.

Whatever the total, the grid problem is local, quick and concrete: connecting several hundred megawatts at one place, and keeping the system stable when it moves. The learned models of [[ai-for-power-systems]] will, in an ironic loop, be used to operate a grid that the AI load is straining.

## Problems

:::problem data-centre-energy

## Sources

- International Energy Agency, *Energy and AI*, April 2025. <!-- verify: title and date -->
- NERC, incident review on the July 2024 loss of data-centre load in northern Virginia. <!-- verify: exact title, date and whether it is the Incident Review or a Level 2 alert -->
- Uptime Institute, *Global Data Center Survey* (annual), average PUE series. <!-- verify: title and years -->
- Central Statistics Office (Ireland), *Data Centres Metered Electricity Consumption*, annual releases. <!-- verify: title and years -->
- C. Belady et al., *PUE: A Comprehensive Examination of the Metric*, The Green Grid, 2012. <!-- verify: authors and year; also ISO/IEC 30134-2 for the standardised definition -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (frequency response to a sudden imbalance).
