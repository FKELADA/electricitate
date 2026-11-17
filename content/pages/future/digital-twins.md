---
title: Digital twins of the grid
type: method
part: future
summary: "A digital twin is a model that is kept in step with measurements from the real system and used to decide things. In grids the idea is old, the control-centre state estimator, and what is new is the amount of data and the ambition to run the model in real time."
prerequisites: [small-signal-stability, power-flow]
links:
  - { to: small-signal-stability, type: derives-from, note: the models a twin runs }
  - { to: ai-for-power-systems, type: related }
  - { to: pmu-wams, type: related, note: the measurements that keep the twin in step }
  - { to: power-flow, type: related, note: the static state estimator solves a power-flow-type model }
  - { to: model-order-reduction, type: related, note: which model can run in real time }
  - { to: grid-cybersecurity, type: related, note: a twin can be fooled }
equations: [state-update, kalman-gain, estimate-uncertainty]
problems: [pmu-state-fusion]
---

## Story

**A word from manufacturing.** The term *digital twin* is usually traced to Michael Grieves, who used it around 2002 for product lifecycle management, and to NASA, which adopted it in its roadmaps for spacecraft around 2010. <!-- verify: Grieves, about 2002 (University of Michigan), "mirrored spaces model"; NASA technology roadmap of 2010 using the term digital twin --> The idea is that a model of a machine is not a drawing made once at design time. It is fed by the sensors of the real machine throughout its life, so that it always represents the machine as it is now, worn and repaired, and it can be used to ask what would happen if.

**What it means for a grid.** A grid is not mass-produced, and each one is unique. A grid twin is a model of the network and its equipment, linked to the measurements of the control system, and used for decisions: whether to switch a line, how much to dispatch, whether the loss of one element would leave another overloaded. The *loop* in the figure is what makes it a twin and not a simulation: the model's state is corrected by the measurements, and the model's answers go back to the people or the controls who act on the system.

:::figure fig-twin-loop

**A long ancestry.** None of the pieces is new. Fred Schweppe and his colleagues at MIT proposed power-system *state estimation* around 1970: use the redundant measurements of a control centre (flows, injections, voltages) to find the most probable state of the network, and to detect bad data. <!-- verify: Schweppe, Wildes and Rom, "Power system static-state estimation", IEEE Transactions on Power Apparatus and Systems, 1970 --> Control centres have run a state estimator every few minutes since the 1970s, and contingency analysis on its result. Operator training simulators, which replay a model of the grid so that operators can practise on a disturbance, are older still. What the word "twin" adds is the intention to join these tools with asset data, much faster simulation and a wider reach, down to the distribution grid.

## Formalisation

**Two imperfect sources of the same quantity.** Suppose we want a voltage magnitude $U$ at one bus. The model gives a *prediction* $U_\mathrm{p}$, from the last estimate and the equations of the grid, with an uncertainty described by a standard deviation {{sym:predictionUncertainty}}. A sensor gives a *measurement* $U_\mathrm{m}$, with its own uncertainty {{sym:measurementUncertainty}}. Neither is right, and the question is how to combine them. The best linear combination, in the least-squares sense, takes more of whichever is more certain. The new *estimate* $U_\mathrm{e}$ is the prediction corrected by a fraction of the *innovation*, the gap between what was measured and what was predicted:

:::equation state-update

The fraction is the *Kalman gain* {{sym:kalmanGain}}. It is fixed by the two uncertainties:

:::equation kalman-gain

Read the limits. If the measurement is very noisy ({{sym:measurementUncertainty}} large), the gain tends to 0 and the estimate stays with the prediction. If the model is poor and the measurement is good ({{sym:predictionUncertainty}} large), the gain tends to 1 and the estimate follows the measurement. In between the estimate is closer to the more certain source. The uncertainty of the result, {{sym:estimateUncertainty}}, is smaller than both:

:::equation estimate-uncertainty

Combining two sources always gives something more certain than either of them. This is the whole reason to fuse data. The numbers in the problem below show how much a good model and a good sensor gain together.

:::figure fig-kalman-fusion

**From a scalar to a filter.** What is written above is the scalar case of the filter published by Rudolf Kalman in 1960. <!-- verify: R. E. Kalman, "A new approach to linear filtering and prediction problems", Journal of Basic Engineering, 1960 --> In the full filter the state is a vector (all the bus voltage magnitudes and angles, or the states of generators), the prediction comes from a linear model of how the state changes between two instants, and uncertainties are covariance matrices. The three steps repeat at each time step: predict, measure, correct. For a nonlinear model such as the grid's, the model is linearised around the current estimate, as in [[small-signal-stability]], and the result is the *extended* Kalman filter. Other variants (unscented, ensemble) deal with strong nonlinearity or large states. The formulas above stay the same in spirit.

**Static and dynamic estimation.** The classic state estimator is *static*: at each scan it takes a snapshot of measurements and finds the voltages and angles that fit the power-flow equations best, with a weighted least-squares fit. The model is the one of [[power-flow]]. Its prediction is simply the steady state, and it has no memory of the previous scan. *Dynamic* state estimation uses a model that moves in time, with the dynamics of generators and loads, and so can follow fast changes. Phasor measurement units ([[pmu-wams]]) bring the data for it: synchronised measurements of voltage and current phasors, 25 to 60 per second or more, with a common time reference. <!-- verify: PMU reporting rates (commonly 25/30/50/60 frames per second, up to 100 or 120) --> With such data, the prediction step becomes meaningful, because the next measurement arrives before the system has moved far.

## The model side

**Which model to run.** The measurements are only half of a twin; the other half is a model that is both close enough and fast enough. A full electromagnetic-transient (EMT) model of a large grid, with the switching of converters represented, can be too heavy to run in real time. A phasor (RMS) model is much faster and is what stability studies use, but it does not show phenomena at higher frequencies, such as the interactions in [[converter-driven-stability]]. The choice depends on the question: a twin for scheduling needs a static model, one for oscillation monitoring a small-signal model, one for converter control studies perhaps an EMT model of a small area. Reduced models, built with the techniques of [[model-order-reduction]], let a twin run faster than real time on a part of the network, and keep the neighbouring areas as equivalents. A reduced model is accurate only for the questions it was reduced for, and a twin must say which those are.

**Keeping the twin consistent.** The model has parameters (line impedances, transformer taps, generator data, load composition) and a topology (which breakers are open). All can be wrong. Topology errors in particular produce errors in state estimation that are hard to tell from bad measurements. Maintaining the data of a large grid in step with the real one, after each project, repair and change of setting, is a large and continuing task, probably the greatest part of the cost of a twin.

## Uses

- **What-if studies.** Try a switching, a maintenance outage or an operating-point change on the model before applying it to the grid.
- **Contingency screening.** Take the present estimate, remove each element in turn, and check for overloads and voltage violations. Results come from the model at the current state, not from a day-ahead forecast.
- **Asset health.** Compare what a transformer or a line should do, according to the model, with what its sensors show, and treat a drift as a sign of ageing or a fault. <!-- verify: that this is an active use at utilities (for example transformer digital twins) and not only in vendors' literature -->
- **Operator training.** Replay real disturbances, now with data from the real event.
- **Cyber-security.** The twin compares physics with data, and an inconsistency can reveal tampering. The reverse is also true: an attacker who can feed the twin false data that are consistent with the model could make operators believe the grid is in a state it is not. The false-data attacks on state estimation described in [[grid-cybersecurity]] are of this kind.

**European initiatives.** Several transmission system operators and ENTSO-E have started work on digital twins, or on "digital twin of the grid" platforms, as part of their plans for data exchange and simulation. <!-- verify: any specific, citable initiative before naming it (for example ENTSO-E digital twin or "Digital Twin of the European grid" activity, EU-funded projects such as Interconnect or similar); name and dates --> What they mean by the term differs from one project to another, and it is as well to check the definition in each case.

## Limits

**Model error.** The twin is as good as its model. A good fit to past data says nothing about conditions that have not yet occurred, and the situations that matter most, in rare events, are those where the model's assumptions are tested.

**Data quality.** Measurements have errors, delays, missing values and sometimes wrong time stamps. A twin must detect and handle them, and the estimator's *bad data* tests (residual tests) assume that most measurements are good.

**Cost and ownership.** Data come from many parties: transmission and distribution operators, generators, customers. Models of converter plants are often confidential manufacturer models, which makes a faithful twin difficult.

**A word.** "Digital twin" is also a marketing term. A useful question for any system called one is: which measurements correct which model, how often, and who or what acts on the result?

## Toward the grid

**Real today.** State estimators and contingency analysis in every transmission control centre. Dynamic and PMU-based estimation in monitoring, in parts of some networks. Operator training simulators. Offline studies of events from recorded data, as with the Iberian blackout ([[iberian-blackout-2025]]).

**Plausible.** Estimation in the distribution grid, where measurements are scarce and a model must stand in for them, and combined models of transmission, distribution and flexible resources. Combining a twin with the methods of [[ai-for-power-systems]], for instance learned surrogates that make what-if studies fast, with the physical model as a check.

**Speculative.** A single live twin of a whole continental system, used for automatic control without a person in the loop. Nothing demonstrated at that scale exists, and the questions of data sharing and trust would come before the technical ones.

## Problems

:::problem pmu-state-fusion

## Sources

- F. C. Schweppe, J. Wildes, D. B. Rom, "Power system static-state estimation, Parts I, II and III", *IEEE Transactions on Power Apparatus and Systems*, 1970. <!-- verify: title, parts and year -->
- R. E. Kalman, "A new approach to linear filtering and prediction problems", *Transactions of the ASME, Journal of Basic Engineering*, 1960. <!-- verify -->
- A. Abur and A. Gómez Expósito, *Power System State Estimation: Theory and Implementation*, Marcel Dekker, 2004. <!-- verify: publisher and year -->
- M. Grieves, writings on product lifecycle management and the digital twin, from 2002 on. <!-- verify: a precise reference, for example the white paper "Digital Twin: Manufacturing Excellence through Virtual Factory Replication", 2014 -->
- A. G. Phadke and J. S. Thorp, *Synchronized Phasor Measurements and Their Applications*, Springer, 2008. <!-- verify: edition and year -->
