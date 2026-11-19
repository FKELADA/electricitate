---
title: "Security analysis: N-1 and N-k contingencies"
type: method
part: modern
summary: "Before a line or a generator trips, the control centre has already computed what happens when it does. The N-1 rule, its screening with distribution factors, and the actions that keep the grid safe."
prerequisites: [power-flow, transmission-network]
links:
  - { to: power-flow, type: derives-from, note: every contingency is a load flow with an element removed }
  - { to: transmission-network, type: used-in, note: the meshed grid is built to pass N-1 }
  - { to: state-estimation, type: derives-from, note: the study starts from the estimated state }
  - { to: operator-studies, type: related, note: where it sits among the operator's studies }
  - { to: system-operators, type: related, note: the TSO is responsible for security }
  - { to: protection, type: related, note: protection clears the fault that creates the contingency }
  - { to: facts, type: related, note: phase shifters and other controllable devices are remedial actions }
  - { to: transient-stability, type: related, note: dynamic security assessment }
  - { to: voltage-stability, type: related, note: a post-contingency limit }
  - { to: time-domain-simulation, type: used-in, note: dynamic security assessment is run by simulation }
  - { to: major-blackouts, type: related, note: cascading failures are beyond N-1 }
  - { to: electricity-markets, type: related, note: redispatch costs follow from security limits }
  - { to: pmu-wams, type: related, note: wide-area monitoring }
equations: [ptdf-definition, lodf-from-ptdf, post-contingency-flow, dc-power-flow]
problems: [lodf-three-bus]
---

## Story

**One element may fail, and nobody should notice.** A transmission grid is run so that the loss of any single line, transformer, generator or busbar section, at any moment, leaves every consumer supplied, every other element within its limits and the system stable. This is the **N−1 criterion**: N is the number of elements, and the grid must survive with N−1 of them. It is why the transmission network is meshed ([[transmission-network]]), why a plant is never loaded to the limit of the line that leaves it, and why a secure operating point is not the same as a feasible one.

**Where the rule comes from.** The idea of operating against the loss of the next element goes back to the early interconnected systems. In North America the blackout of 9 November 1965 in the north-east of the United States and Ontario <!-- verify: Northeast blackout 9 November 1965 --> led to the creation of a reliability council, later the North American Electric Reliability Council (NERC), in 1968 <!-- verify: NERC founded 1968 as the National Electric Reliability Council --> ([[major-blackouts]]), and to planning and operating standards built on single-contingency criteria, today the NERC reliability standards (the TPL series for planning) <!-- verify: NERC TPL-001 transmission planning standard and its contingency categories --> . In operations, the idea of a security function in the control centre, which classifies the system as normal, alert or emergency and checks the contingencies in real time, owes much to Tomás Dy Liacco, who described it in the late 1960s and 1970s <!-- checked (fact-check): T. E. Dy Liacco, "The adaptive reliability control system", IEEE Trans. PAS-86, 1967; the 1974 Proc. IEEE paper still to confirm --> . In Europe the rule is written in the System Operation Guideline, Commission Regulation (EU) 2017/1485 <!-- verify: Regulation (EU) 2017/1485 of 2 August 2017, System Operation Guideline --> , which asks each TSO to keep the system within its limits after any contingency of a list.

**The contingency list.** The guideline distinguishes three classes <!-- checked (fact-check): Regulation (EU) 2017/1485, art. 3: ordinary contingency (loss of one branch or injection), exceptional (several elements lost through a common cause), out-of-range (several elements without a common cause, or a loss beyond the reference incident) --> . *Ordinary* contingencies are the loss of one element: a line, a transformer, a generator, a reactive device. *Exceptional* ones are rarer but credible, and each TSO decides which to include: the simultaneous loss of two circuits on the same tower (a common-mode failure), the fault of a busbar that takes everything connected to it, a breaker that fails to open and so trips its neighbours. *Out-of-range* contingencies, such as several unrelated failures at once, are not covered by the rule. The list is the set of cases the operator commits to survive.

**N−1−1 and N−2.** After the first loss, the operator has time (some tens of minutes) to re-dispatch, switch or call on flexibility before a second element is lost. Planning standards therefore also study **N−1−1**, two outages one after the other with adjustments between them <!-- verify: NERC TPL-001 category P6, two overlapping single contingencies --> . **N−2** is two elements lost at the same time; for a double-circuit line the second circuit is lost with the first, and the remaining network sees both gone. **N−k** is the general case. It matters because cascades start with a second failure: an overload from the first trip, a protection that misoperates, a hidden failure ([[major-blackouts]]).

:::figure fig-n1-line-trip

## Formalisation

**What is computed.** For each contingency on the list, the study removes the element from the model of the network, solves the load flow ([[power-flow]]) from the current operating point (the estimated state, see [[state-estimation]]), and compares every current, voltage and angle with its limit. Limits after the contingency are often looser than in normal operation, since an overload can be tolerated for a limited time (a few minutes to tens of minutes for an overhead line) <!-- verify: temporary admissible transmission loading allowed for a limited time, typically 10 to 20 minutes, in the SO GL and ENTSO-E practice --> . The answer for one case is a list of violations: overloaded branches, voltages outside the band, buses that do not converge.

**An AC load flow per case is too slow.** A large transmission grid has thousands of buses and a contingency list with hundreds to thousands of entries <!-- verify: order of magnitude of contingency list size for a national TSO model --> . Solving each by Newton–Raphson every few minutes is possible with today's computers, but not for several operating points at once or for the day-ahead forecast, so the lists are first **screened** with the DC power flow ({{eq:dc-power-flow}}), which is linear: no iteration, no convergence failure. Its flows are good to a few percent, enough to rank the cases. Those near a limit are recomputed with the AC load flow, and a case that does not converge is itself a warning.

**Sensitivity factors.** Because the DC flow is linear, how a transfer divides among the lines does not depend on its size. The **power transfer distribution factor** is defined by {{eq:ptdf-definition}}: the share {{sym:ptdf}} of a transfer {{sym:transferPower}} between the two terminals of line m that flows on line ℓ. The share of m on itself is {{sym:ptdfSelf}}, and the rest, one minus this, takes the other paths. If line m is lost, it is as if a transfer had been injected at its terminals that makes m carry exactly that transfer, and a short derivation, in the proof below, gives the **line outage distribution factor**:

:::equation lodf-from-ptdf

:::proof From PTDFs to the LODF
The derivation is in the equation card: replace the outage by a fictitious transfer sized so that line m carries exactly it, solve for the transfer, and use linearity to add its effect to the pre-outage flow of line ℓ. The only trick is the first step, that with m in place its flow is its old flow plus its share of the transfer: $P_m^0 + \mathrm{PTDF}_{mm} P_\mathrm{t} = P_\mathrm{t}$.
:::

One matrix factorisation gives all the PTDFs, so the post-outage flow of every line for every outage follows from a table, by one multiplication each:

:::equation post-contingency-flow

where {{sym:lineFlowPre}} is the flow of line ℓ before, {{sym:outagedFlowPre}} the flow of the lost line m, and {{sym:lineFlowPost}} the flow afterwards. A factor of +1 means that the line takes all the flow of the lost one; a negative factor unloads it. A **ranking** orders the contingencies by their worst overload (or by a performance index, a weighted sum of the loadings) so that the most severe are examined first. A line m with {{sym:ptdfSelf}} equal to 1 is a *bridge*: its loss splits the network, the formula breaks down, and the study turns to islanding.

:::figure fig-security-loop

**Remedial actions.** A violation is answered by an action. *Preventive* actions are taken before the contingency, so that the post-contingency state is acceptable: re-dispatching generation (which has a cost, paid in the market, see [[electricity-markets]]), changing the topology (splitting a busbar, opening a line to push flow elsewhere), setting a phase-shifting transformer or an HVDC link ([[hvdc]], [[facts]]), or reducing a cross-border exchange. *Curative* actions are taken after the contingency, within the time the overloaded element tolerates: the same levers, with a fixed procedure, or an automatic **special protection scheme** that trips generation or load, or runs a controllable device, on detecting the event <!-- verify: definition of special protection schemes (remedial action schemes in NERC usage) --> . Curative actions are cheaper than preventive ones when the contingency is unlikely, since they cost nothing unless it happens, but they are only acceptable if they are certain to work in time.

**Beyond steady state.** An outage that leaves every flow within its limit can still be unstable: the angles may swing apart ([[transient-stability]]), the voltage may collapse ([[voltage-stability]]) or the frequency may leave its band. **Dynamic security assessment** runs time-domain simulations ([[time-domain-simulation]]) of the critical contingencies, off-line for stability limits that are then applied as flow or generation constraints, or on-line from the estimated state.

**Risk rather than rule.** The N−1 rule treats a 0.1 % and a 10 % event alike, once it is on the list. *Probabilistic security* assigns to each contingency a probability (from the failure rate of the equipment and the weather) and to each violation a consequence (energy not supplied, cost), and manages the risk, probability times consequence, or the expected cost of the preventive actions against the expected cost of the outages <!-- verify: probabilistic security assessment and risk-based approaches in the GARPUR project, an EU research project --> . It is used in research and planning more than in real time, where the deterministic rule is simple, auditable and what the regulation prescribes.

## Orders of magnitude

A large TSO runs a contingency study every few minutes on a model of some thousands of buses <!-- verify: typical cycle of real-time contingency analysis, one to fifteen minutes --> . The margin that N−1 imposes is easiest to see on two identical parallel circuits: when one is lost, the other carries everything, so the pair may be loaded to at most the rating of one circuit, half of its combined capacity. With more circuits in the mesh the loss is shared, and the margin is smaller. The worked problem shows a case where it is not enough.

## Toward the grid

Contingency analysis is the biggest customer of the state estimate and the reason an operator wants an accurate model: the margin it reserves is the cost of its uncertainty. It also sets the *capacity* made available to markets, since the cross-border capacity calculation is an N−1 computation with the exchanges as variables ([[operator-studies]]). In distribution, the networks are radial and operated open, so N−1 is met by reconfiguration (closing the normally open switch after a fault) rather than by redundancy ([[distribution-network]]). With converter-based generation the contingencies change too: with less inertia, the same loss of generation moves the frequency faster ([[low-inertia-grids]]), and the list has to include the loss of converter-connected plant and its control.

## Problems

:::problem lodf-three-bus

## Sources

- A. J. Wood, B. F. Wollenberg, G. B. Sheblé, *Power Generation, Operation, and Control*, Wiley, 3rd ed., 2013 (security analysis, PTDF and LODF).
- B. Stott, J. Jardim, O. Alsaç, "DC power flow revisited", *IEEE Transactions on Power Systems* 24(3), 2009.
- T. E. Dy Liacco, "Real-time computer control of power systems", *Proceedings of the IEEE* 62(7), 1974.
- Commission Regulation (EU) 2017/1485 of 2 August 2017 establishing a guideline on electricity transmission system operation, *Official Journal of the European Union*.
- NERC, *TPL-001, Transmission System Planning Performance Requirements*, nerc.com.
- ENTSO-E, *Operation Handbook* and *Common Grid Model* documents, entsoe.eu.
- UCTE, *Final Report, System Disturbance on 4 November 2006*, 2007 (a European disturbance studied in terms of the N−1 rule).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (security and stability assessment).
