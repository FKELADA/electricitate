---
title: What system operators compute
type: concept
part: modern
summary: "A grid operator spends its days on calculations: what to build, whom to connect, what to switch tomorrow, what to do now, and what went wrong. A map of the studies, by how far ahead they look."
prerequisites: [system-operators]
links:
  - { to: system-operators, type: derives-from, note: the TSO and DSO whose studies these are }
  - { to: transmission-network, type: related, note: the TSO's grid }
  - { to: distribution-network, type: related, note: the DSO's grid }
  - { to: state-estimation, type: prerequisite-for, note: the first real-time study }
  - { to: contingency-analysis, type: prerequisite-for, note: the security study }
  - { to: load-forecasting-scenarios, type: related, note: long-term planning starts from scenarios }
  - { to: hosting-capacity, type: related, note: connection study of the DSO }
  - { to: short-circuit-calculation, type: related, note: connection and protection studies }
  - { to: fault-types, type: related, note: the faults a short-circuit study assumes }
  - { to: neutral-earthing, type: related, note: earth-fault currents depend on it }
  - { to: earth-fault-protection, type: related }
  - { to: power-flow, type: related, note: the basic calculation behind most studies }
  - { to: transient-stability, type: related }
  - { to: small-signal-stability, type: related }
  - { to: voltage-stability, type: related }
  - { to: frequency-control, type: related }
  - { to: voltage-control, type: related }
  - { to: distribution-voltage-regulation, type: related }
  - { to: harmonics, type: related }
  - { to: insulation-coordination, type: related }
  - { to: protection, type: related }
  - { to: emt-vs-rms, type: related, note: choosing the model for each stability study }
  - { to: simulation-case-study, type: related }
  - { to: black-start-restoration, type: related, note: a restoration plan is studied before it is needed }
  - { to: electricity-markets, type: related, note: capacity calculation and redispatch }
equations: []
problems: []
---

## Story

**Studies before decisions.** Nobody can try a change on the real grid: a line cannot be added to see if it helps, a fault cannot be applied to see if the protection copes. The operator therefore computes, on a model, and decides on the result. Each question has its own tool, its own accuracy and, above all, its own deadline: a seconds-long answer for a control room, a year-long study for a new connection, a decade for a development plan. The *time horizon* is the best way to organise them.

**A TSO and a DSO ask similar questions.** The transmission system operator ([[system-operators]]) runs a meshed high-voltage grid whose main risks are stability, overloads after a loss, and cross-border exchanges ([[transmission-network]]). The distribution system operator runs a radial medium- and low-voltage grid whose main risks are voltage and overloads from new loads and generation, and protection that must still see a fault ([[distribution-network]]). The tools overlap (a load flow is a load flow) but the questions are not the same.

:::figure fig-operator-horizons

**Long-term planning (years ahead).** What will the grid have to carry in 10 or 20 years, and where should it be reinforced? The study starts from *scenarios* of load and generation (electrification, heat pumps, electric vehicles, new wind and solar plants, [[load-forecasting-scenarios]]), solves load flows and security checks on the resulting networks, and compares the reinforcements by cost and benefit (avoided congestion, losses, outages). TSOs publish a ten-year network development plan, coordinated at European level <!-- verify: ENTSO-E Ten-Year Network Development Plan (TYNDP), every two years --> ; a DSO plans its primary substations and feeders in the same way. The calculations are repeated for many scenarios, so speed and approximate models matter ([[power-flow]], [[hvdc]], [[offshore-grids]]).

**Connection studies (months to years, per project).** A generator, an industrial plant or a storage unit that asks to connect triggers a study of its effect on the grid, and of the grid's effect on it. The usual set: *short-circuit levels* before and after the connection, because the new equipment adds fault current and the existing breakers must still interrupt it ([[short-circuit-calculation]], [[fault-types]]), and the *neutral earthing* and earth-fault protection that decide how a single-phase fault behaves ([[neutral-earthing]], [[earth-fault-protection]], [[earthing-systems]]); *steady-state voltage and loading* with the new injection, which for the DSO is the question of [[hosting-capacity]]; *dynamic behaviour*, notably whether the new plant, if it is converter-based, is stable and meets the grid code ([[transient-stability]], [[small-signal-stability]], [[converter-driven-stability]], [[grid-following-forming]]); *harmonic emission* against the planning levels ([[harmonics]]); and *insulation coordination* for new substations and cables, which fixes the withstand of equipment against lightning and switching surges ([[insulation-coordination]]).

**Operational planning (days to weeks).** The operator decides what to disconnect for maintenance and when, a puzzle, since every outage weakens the network (an outage plan is checked against N−1, [[contingency-analysis]]). The *day-ahead congestion forecast* takes the market schedule and the forecasts of load, wind and sun, and finds the lines that would overload; the operator may then redispatch generation or change the topology, at a cost ([[electricity-markets]]). The *capacity calculation* tells the market how much power may cross each border or corridor without breaking N−1 <!-- verify: coordinated capacity calculation in the EU, flow-based method (CACM Regulation 2015/1222) --> . The *voltage plan* fixes set points for generators, transformers and shunt devices for the next day ([[voltage-control]]). All of these are load flows and N−1 studies repeated on forecast states, which is why a shared network model matters ([[interconnection]]).

**Real time (seconds to hours).** The control centre estimates the state of the network from its measurements ([[state-estimation]]), runs the contingency list from that state ([[contingency-analysis]]), and keeps the frequency and the voltages within their bands ([[frequency-control]], [[voltage-control]], [[frequency-stability]]). Dynamic security assessment may be run on the critical cases. Protection ([[protection]]) acts on a faster scale again, without the operator: milliseconds, set by studies made long before. Wide-area monitoring ([[pmu-wams]]) adds a view of oscillations and angle stress. At distribution level, the real-time tasks are voltage regulation ([[distribution-voltage-regulation]]), the use of flexibility ([[flexibility]]), and fault location and supply restoration by reconfiguration.

**After the event.** After a disturbance the operator reconstructs what happened from the recordings of PMUs and disturbance recorders, replays it in a simulation and compares the two. A model that cannot reproduce a real event is wrong somewhere, and the comparison is how models are validated ([[emt-vs-rms]], [[simulation-case-study]]). Large events are analysed by inquiry committees ([[major-blackouts]]), and the findings change the standards. A part of this work is preparing for the worst: the restoration plan of [[black-start-restoration]] is itself studied and rehearsed in simulation.

| Horizon | Question | TSO | DSO |
|---|---|---|---|
| Years ahead | What to build? | Scenarios, development plan, cost-benefit | Load and generation scenarios, reinforcement |
| Months to years | May this connect? | Short circuit, stability, harmonics | Hosting capacity, short circuit, protection |
| Day ahead to weeks | What to switch, what to limit? | Outage plan, congestion forecast, capacity calculation | Switching plan, local congestion forecast |
| Real time | Is it safe now? | State estimation, N−1, control, protection | Voltage regulation, flexibility, reconfiguration |
| After the event | What happened? | Event analysis, model validation | Outage statistics, reliability |

## Formalisation

This page has no equation of its own, since its subject is how the equations of the other pages are used. Three calculations carry most of the studies: the **load flow** ([[power-flow]]) gives the steady state; the **short-circuit calculation** ([[short-circuit-calculation]]) gives the fault currents that equipment must withstand and protection must detect; and the **time-domain simulation** ([[time-domain-simulation]]) gives the evolution after a disturbance, in RMS or in electromagnetic transients depending on the question ([[emt-vs-rms]]). A study is almost always one of these, repeated over a list of cases (scenarios, outages, faults, operating points), and the art is in the list: which cases to compute, and which approximation can stand in for the full model when the list is long. The DC power flow screens N−1 cases ([[contingency-analysis]]), a sequence component network simplifies the faults ([[symmetrical-components]]), and the phasor model replaces the transient one when the dynamics of interest are slow.

## Orders of magnitude

A European TSO's real-time chain, from measurement to a security verdict, runs every few minutes <!-- verify: typical cycle of EMS applications, one to fifteen minutes --> ; a day-ahead study is done in the morning for the next day, and a connection study takes months, mostly in waiting for data and agreeing the assumptions. A long-term plan covers ten years or more <!-- verify: ten-year horizon of the network development plans --> , with a handful of scenarios and thousands of operating points per scenario. In every case the cost of an error is asymmetric: a margin that is too large wastes money and curtails renewable energy, a margin that is too small risks a blackout.

## Toward the grid

Each horizon feeds the next. Planning decides the network that operational planning has to work with, the connection studies fix the models that real-time analysis uses, and the post-event analysis corrects the models for all the others. The same models, the same assumptions and the same data (a *common grid model* shared among TSOs for the cross-border studies <!-- verify: ENTSO-E Common Grid Model methodology --> ) have to hold from one to the next. With a growing share of converter-connected equipment, the models of what to study are changing as fast as the grid: electromagnetic-transient models for the control interactions that RMS models miss, probabilistic scenarios in place of a few deterministic ones, and a digital twin ([[digital-twins]]) that would keep a model synchronised with the real grid.

## Sources

- A. J. Wood, B. F. Wollenberg, G. B. Sheblé, *Power Generation, Operation, and Control*, Wiley, 3rd ed., 2013.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- ENTSO-E, *Ten-Year Network Development Plan* and *Operation Handbook*, entsoe.eu.
- Commission Regulation (EU) 2015/1222 establishing a guideline on capacity allocation and congestion management; Commission Regulation (EU) 2017/1485 on system operation.
