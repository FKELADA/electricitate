---
title: AI for power systems
type: method
part: future
summary: "Machine learning is already routine in load and renewable forecasting, and is being tested as a fast substitute for power-flow and stability calculations. It trades guarantees for speed, and it is only as good as the cases it has seen."
prerequisites: [power-flow, pmu-wams]
links:
  - { to: power-flow, type: generalises, note: surrogates learn the mapping that the power-flow equations define }
  - { to: pmu-wams, type: derives-from, note: synchronised measurements are the data that make learning possible }
  - { to: digital-twins, type: related }
  - { to: grid-cybersecurity, type: related, note: learned detectors, and learned models that can be fooled }
  - { to: quantum-computing-grids, type: related }
  - { to: frequency-control, type: related }
  - { to: small-signal-stability, type: related, note: dynamic security assessment }
equations: [power-flow-equations, dc-power-flow]
---

## Story

**An old idea.** Artificial intelligence in power systems did not start with deep learning. In the 1980s, control centres and universities built *expert systems*: programs holding the rules of experienced operators, used for alarm processing, fault diagnosis and restoration planning. <!-- verify: expert systems for alarm processing, fault diagnosis and restoration in power systems in the 1980s --> In the late 1980s and the 1990s, small neural networks were trained for short-term load forecasting and for security assessment, that is, for judging whether the grid would survive the loss of a line or a generator. <!-- verify: early neural-network applications to load forecasting and security assessment, 1989-1995; a survey such as Hatziargyriou or Niebur would be a source --> They worked on small cases, and their use stayed limited. The ideas that are now back (learn from examples, answer quickly) are the same. What changed is the amount of data, the computing power and the software tools.

**Why it comes back now.** Three things have moved. First, grids produce more data: PMUs ([[pmu-wams]]) report the voltage phasor tens of times per second, and smart meters and substation recorders add much more. Second, the uncertainty has grown: wind and solar output depends on weather, and the load is no longer a one-way flow at the distribution level. Third, operators have to run more studies, faster, than a few people with fixed rules can do. A method that gives a quick answer to "is this operating point safe?" is attractive for that reason.

**What this page is, and is not.** It is a map of the uses, with their limits. It is not a claim that a learned model replaces the physics. In every use below the physics of the earlier pages still defines what is true; the learned model is an approximation of a calculation that physics already makes possible but may make too slow.

:::figure fig-ai-grid-map

## Formalisation

**The calculation that is repeated.** The state of the grid in steady state is found by solving the power-flow equations ([[power-flow]]):

:::equation power-flow-equations

The unknowns are the voltage magnitudes and angles at the buses. The equations are nonlinear, so they are solved by iteration (Newton–Raphson), and each iteration solves a large linear system. One solution of a transmission grid with thousands of buses takes a fraction of a second to a few seconds on a modern computer. That is cheap for one case. It becomes expensive when the question needs many cases: every single outage (the *N-1* criterion: the grid must survive the loss of any one element), pairs of outages, thousands of load and generation scenarios for planning, or the optimal power flow that is solved every few minutes in a market.

**The linear shortcut already in use.** For some studies the problem is simplified by assuming flat voltages, small angle differences and no losses. The result is the DC power flow:

:::equation dc-power-flow

It is linear, so it is fast and always has a solution, but it ignores voltage magnitudes and reactive power. It is an *engineered* approximation, with known assumptions. A machine-learned surrogate is a second kind of shortcut: one with no formula behind it, whose accuracy is measured by testing.

**What a surrogate is.** Let $x$ be the inputs (the loads and generation at each bus, and the topology) and $y$ what is wanted (the voltages, the line flows, or a yes/no on security). A surrogate is a function $\hat{y} = f_\theta(x)$, usually a neural network with parameters $\theta$, fitted so that $\hat{y}$ is close to $y$ on a set of cases for which the real calculation has been run. The cost is moved from the moment of use to the moment of training: producing the cases and fitting the network takes hours or days, and then one evaluation takes milliseconds.

:::figure fig-surrogate-flow

**What is traded away.** Three things.

1. **Guarantees.** A power-flow solution can be checked: put it back in the equations and look at the residual. A network output may violate the equations slightly, and nothing in it says by how much. Some methods add the equations to the training loss (*physics-informed* neural networks), or project the output onto the feasible set, which reduces the violation but does not make the result a proof.
2. **Coverage.** The surrogate is reliable near the cases it was trained on. A topology, a load pattern or a mix of generation that is far from them can give a wrong answer with no warning.
3. **Generality.** A model trained for one grid does not carry over to another, or even to the same grid after a new line is built, unless it is retrained.

In return, the speed makes studies possible that are otherwise out of reach, as long as the surrogate is used to *screen* (rank, filter, propose) and the full calculation confirms what matters.

## The main uses

**Forecasting: the deployed use.** The most widespread use of machine learning in grids is the forecast of load, of wind and solar production, and of prices, from a few hours to several days ahead. Historical series, weather forecasts and calendar variables go in, a forecast comes out, often with a range of likely values. Operators and market participants use it every day, and its value is direct: a better forecast of solar output means fewer reserves held in case of error, and an earlier start of the units that are really needed. Many forecasting systems combine physical weather models with statistical or learned corrections. <!-- verify: that most operational renewable forecasting combines numerical weather prediction with statistical or machine-learning post-processing --> The improvement from a learned model over a simple baseline is modest in calm conditions and larger during fast weather changes, which are also the most useful to forecast.

**Dynamic security assessment.** After a fault, will the generators stay in step ([[small-signal-stability]] is the linear case; transient stability is the large-disturbance one)? Answering requires time-domain simulation, which is far slower than a power flow. The usual machine-learning scheme is to run thousands of simulations offline, label each as stable or unstable, and train a classifier on features of the pre-fault operating point. In operation, the classifier screens the present operating point in milliseconds. The question of *which* cases to simulate matters as much as the model: the training set should concentrate near the stability boundary, where the answer changes, rather than far inside the safe region. <!-- verify: that active or boundary-focused sampling for training sets in dynamic security assessment is an established research topic -->

**State estimation and anomaly detection.** The control centre does not measure the state; it estimates it from redundant, noisy measurements ([[digital-twins]]). Learned models are used to detect bad data, to detect that a measurement or a breaker status is wrong, and to flag unusual behaviour in PMU streams, such as oscillations or a sensor fault. The same idea serves security: a detector trained on normal behaviour can raise an alarm on abnormal behaviour ([[grid-cybersecurity]]). The risk is symmetrical, since the learned detector is itself a target that an attacker can study.

**Reinforcement learning for control and operation.** In reinforcement learning an agent acts on an environment, receives a reward, and learns a policy by trial. For the grid the environment is a simulator, because nobody lets an untrained agent act on a real network. A visible example is the *Learning to Run a Power Network* (L2RPN) competition series, run by the French transmission operator RTE with partners from 2019, in which agents act on topology and redispatch to keep a simulated grid within limits. <!-- verify: L2RPN competitions, organiser RTE with partners, first edition 2019, and the Grid2Op simulation environment --> Results show that agents can learn useful, quick actions in simulation. They do not show that an agent is ready to run a real grid: the rewards are simplified, the scenarios are limited, and a real operator is accountable for every action.

**Graph neural networks.** A grid is a graph: buses are nodes, lines and transformers are edges. A *graph neural network* repeats a simple step: each node updates its state from its own state and its neighbours', and after a few rounds each node has information from the region around it. This matches the structure of the power-flow problem, where the voltage at a bus depends on its neighbours through the network admittance. It also lets one model, in principle, handle grids of different sizes and shapes, which a fixed-size network cannot. Research reports good accuracy for power-flow and optimal-power-flow surrogates on test grids. <!-- verify: graph neural networks for power flow and optimal power flow reported on standard IEEE test cases; cite one survey --> The concerns of the previous section remain: speed is gained and the guarantee is lost.

## The limits

**Data.** Models learn from past operation, which is mostly normal. The events that matter most to a grid operator (cascading outages, blackouts such as [[iberian-blackout-2025]]) are rare, and no two are alike. There are very few such cases to train on. Simulation can produce more, but only of the kinds of event the simulator represents.

**Distribution shift.** The grid changes: new converters, new loads such as [[ai-electricity-demand]], new operating rules. A model trained on last year's behaviour may be wrong on this year's, and it does not warn. Monitoring the model's own error and retraining are an operational task, with a cost that is often left out of the first estimate.

**Explainability and accountability.** An operator who must decide to curtail a line or shed load needs a reason that can be checked and, if needed, defended afterwards. "The network said so" is weak. Methods that point at the inputs that drove an output exist, but they describe the model, not the physics. This is one reason why the physical model stays in the loop for the final check.

**The operator stays in the loop.** The practical position today is of a *decision support* tool: the learned model proposes, ranks or alerts, and a person, or a conventional and verified algorithm, decides and acts. Fully autonomous control with learned policies is, for transmission grids, research and not practice. <!-- verify: that no TSO currently operates its grid with a fully autonomous learned policy; state as consensus of the literature, not as a verified survey -->

## Toward the grid

**Real today.** Forecasting of load and renewables, in daily operation almost everywhere. Learned bad-data and anomaly detection in monitoring, in pilots and some products. Optimisation and planning tools that use machine learning for parts of the computation.

**Plausible within years.** Surrogates used to screen contingencies and operating points inside the control-room tools, always with the full calculation behind them; graph-based models trained on a grid's own simulator; more use of learned models in distribution grids, where there is more data and the consequences of one error are smaller.

**Speculative.** Autonomous agents operating a real transmission grid; one general model for all grids; a learned model replacing the simulation of fast electromagnetic phenomena in a converter-dominated system. These are being researched, and none has been shown at the scale and reliability that an operator needs.

A last remark. The grid has a feature that favours learning, which is a precise simulator for every part of it. It also has a feature that counts against it, which is that errors are costly and rare events dominate the risk. The most sensible use of AI in power systems is therefore the one that uses the simulator to make the learned model, and the learned model to make the simulator go further.

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (for the stability problems that the classifiers screen).
- A. J. Wood, B. F. Wollenberg, G. B. Sheblé, *Power Generation, Operation, and Control*, 3rd ed., Wiley, 2013 (power flow, security analysis, state estimation).
- T. Hong, P. Pinson, S. Fan, H. Zareipour, A. Troccoli, R. J. Hyndman, "Probabilistic energy forecasting: Global Energy Forecasting Competition 2014 and beyond", *International Journal of Forecasting*, 2016. <!-- verify: authors, title and year -->
- M. Marot et al., on the L2RPN competitions and Grid2Op, 2019 onwards. <!-- verify: exact papers, authors and years -->
- M. Raissi, P. Perdikaris, G. E. Karniadakis, "Physics-informed neural networks", *Journal of Computational Physics*, 2019. <!-- verify: title, journal and year -->
- IEEE PES Task Force on machine learning in power systems, survey papers on dynamic security assessment, 2010s-2020s. <!-- verify: that such a task force and survey exist; replace with a precise reference or remove -->
