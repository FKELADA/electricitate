---
title: State estimation
type: method
part: modern
summary: "The control centre never sees the grid, only noisy and redundant numbers from it. State estimation turns them into one consistent set of voltages by weighted least squares, and finds the measurements that are wrong."
prerequisites: [power-flow]
links:
  - { to: power-flow, type: derives-from, note: the measurement functions are the load-flow equations }
  - { to: transmission-network, type: used-in, note: the EMS of every control centre }
  - { to: contingency-analysis, type: prerequisite-for, note: starts from the estimated state }
  - { to: operator-studies, type: related, note: the first of the real-time studies }
  - { to: pmu-wams, type: related, note: PMUs bring synchronised phasors }
  - { to: digital-twins, type: related, note: the same idea of fusing a model with measurements }
  - { to: digital-substation, type: related, note: where the measurements come from }
  - { to: system-operators, type: related }
  - { to: grid-cybersecurity, type: related, note: false data injection against estimators }
  - { to: ai-for-power-systems, type: related }
equations: [wls-objective, weight-from-sigma, wls-normal-equations, wls-weighted-mean, wls-estimate-uncertainty]
problems: [weighted-voltage-estimate]
---

## Story

**The problem of the missing picture.** A control centre receives, every few seconds, thousands of numbers from substations: line flows, bus injections, some voltage magnitudes, breaker positions. They are measured with instrument transformers, converted, transmitted and sometimes wrong. A voltage reading may be off by a percent, a channel may be stuck, a breaker may be reported closed when it is open, and some points have no meter at all. Yet every other study of the operator ([[contingency-analysis]], optimal dispatch, voltage control) needs a *complete and consistent* set of voltages and angles for the whole network, as if a load flow had been solved on its present state.

**Schweppe's idea.** The state of a network, its voltage magnitude and angle at every bus, is what determines every flow and injection. Measurements are more numerous than the unknowns, and each carries an error. Fred Schweppe, then at the Massachusetts Institute of Technology <!-- verify: Schweppe's affiliation at MIT at the time --> , proposed at the end of the 1960s to treat this as a statistical estimation problem: find the state that best explains all the measurements, weighting each by its accuracy <!-- verify: F. C. Schweppe and J. Wildes, "Power system static-state estimation, Part I: Exact model", IEEE Trans. Power Apparatus and Systems PAS-89(1), 120-125, January 1970, followed by Parts II and III (with D. B. Rom) --> . The first state estimators entered the energy management systems (EMS) of control centres in the 1970s <!-- verify: first operational state estimators in control centres in the early to mid 1970s --> , alongside the security functions of [[contingency-analysis]]. Today every TSO runs one, typically every minute or so, and some run it every few seconds <!-- verify: typical state-estimation cycle, a few seconds to a few minutes --> .

**What is measured.** *SCADA* (supervisory control and data acquisition) provides active and reactive power flows on lines and transformers, injections at buses, voltage magnitudes, and the position of every breaker and disconnector, each refreshed every few seconds. *Phasor measurement units* ([[pmu-wams]]) add synchronised voltage and current phasors, with angles, at tens of samples per second <!-- verify: PMU reporting rates of 25 or 50 frames per second in Europe, 30 or 60 in North America -->. Because a PMU measures the state variables directly, a measurement function that contains only phasors, written in rectangular coordinates, is linear. Some control centres add *pseudo-measurements*: a forecast of a load where no meter exists, given a large variance, to fill a gap.

:::figure fig-se-chain

## Formalisation

**The model.** Let $m$ be the number of measurements and $n$ the number of unknowns: one voltage magnitude and one angle per bus, less one angle taken as the reference, so $n = 2N - 1$ for $N$ buses. Each measurement {{sym:measurement}} is the value $h_i$ that the network equations compute from the state {{sym:estimationState}}, plus a random error of zero mean and standard deviation {{sym:measurementUncertainty}}. The function $h_i$ is the flow or injection as a function of the voltages ([[power-flow]]). A good measurement has a small standard deviation, a poor one a large one.

**The estimator.** The weighted least-squares (WLS) estimate is the state that minimises the sum of squared residuals, each weighted by the inverse of its variance:

:::equation wls-objective

with the weight of each measurement given by

:::equation weight-from-sigma

A precise measurement weighs more, in proportion to the inverse square of its error. With independent Gaussian errors this is also the maximum-likelihood estimate.

**The scalar case.** When every measurement reads the same quantity, here one voltage, the minimum of the objective is the weighted mean:

:::equation wls-weighted-mean

and the precisions add up:

:::equation wls-estimate-uncertainty

so that the estimate is better than the best of the measurements. The problem below works it numerically. The curve below plots the result when all the measurements have the same weight: the error falls as $1/\sqrt{m}$.

:::figure fig-estimate-vs-redundancy

**Several unknowns: the normal equations.** The functions $h_i$ are nonlinear (they contain sines and cosines of angles, {{eq:power-flow-equations}}), so the estimator proceeds like Newton–Raphson, by linearising around the current estimate. At each iteration one solves

:::equation wls-normal-equations

where {{sym:measurementJacobian}} is the Jacobian of the measurement functions (sparse, as the network is), {{sym:weightMatrix}} the diagonal matrix of the weights, {{sym:measurementVector}} the vector of the measurements, and {{sym:stateCorrection}} the correction to add to the state {{sym:estimationState}}. The matrix $\mathbf{H}^{\top}\mathbf{W}\mathbf{H}$ is the *gain matrix*. The iteration is started from a flat profile (all magnitudes 1 per unit, all angles 0) and normally converges in a few steps. If the measurement functions are linear, as in the DC approximation ({{eq:dc-power-flow}}) or with a purely PMU-based measurement set, the first step is the answer, with no iteration. The estimate does not satisfy the measurements exactly: the differences between each measurement and the value computed from the final state are the *residuals*, and they are the raw material of the next step.

**Observability and redundancy.** The gain matrix can be inverted only if the measurements are enough to determine every state variable, that is, if the network is *observable*. That needs at least $n$ measurements, well placed: a bus with no flow or injection measurement near it is unobservable however many measurements are elsewhere. The ratio $m/n$ is the *redundancy*; a typical value is 1.5 to 3 <!-- verify: usual redundancy ratio of state estimators, about 1.5 to 3 --> . Redundancy is what lets the estimator filter noise and detect errors. A *critical* measurement is one whose loss makes the network unobservable, and one whose error cannot be detected, since it is matched exactly.

**Bad-data detection.** The value of the objective at the minimum is a random variable. If the errors are Gaussian and the model is right, {{sym:wlsCost}} follows a chi-square distribution with $m - n$ degrees of freedom <!-- verify: chi-square test of the objective with m-n degrees of freedom (Wood and Wollenberg; Abur and Expósito) -->. If it exceeds a threshold, chosen for a small false-alarm probability (for 10 degrees of freedom, 18.3 at 5 %), something is wrong. To find what, the residual of each measurement is *normalised* by its own expected standard deviation; the largest one over a threshold (commonly 3) is declared bad, removed (or corrected), and the estimator is run again: the *largest normalised residual* test <!-- verify: largest normalised residual test and the usual threshold of 3 --> . This works for isolated errors. Two bad measurements that agree with each other, or an error on a critical measurement, can pass unnoticed, which is why measurement redundancy and diversity matter.

**Topology errors.** The network model is only as good as the breaker statuses used to build it. A breaker shown closed that is open produces residuals on every measurement around it, which look like many bad data at once. The *topology processor* builds the bus-branch model from the statuses; *topology error* detection looks for the pattern of residuals that a wrong status would produce, and generalised state estimation includes some breaker states among the unknowns <!-- verify: generalised state estimation, breaker states as state variables (Monticelli and Garcia, 1990s) --> .

## Orders of magnitude

A national transmission model has some thousands of buses, so $n$ is of the order of 10⁴ and the estimator solves a sparse system of that size in well under a second <!-- verify: typical size of a national TSO model, thousands of buses; solution time of the WLS estimator --> . Instrument transformers and meters have accuracies of 0.2 to 1 % of reading; a PMU, of the order of 0.1 % in magnitude and a fraction of a degree in angle (the timing error of the GPS clock sets the limit on the angle, see [[pmu-gps-error]]) <!-- verify: typical accuracy classes of instrument transformers (0.2, 0.5, 1) and PMU total vector error limit of 1 % in IEEE C37.118 --> .

## Toward the grid

The state estimate is the input of the control centre's applications. **Contingency analysis** ([[contingency-analysis]]) takes it as the starting operating point; **optimal power flow** and redispatch adjust from it; **voltage control** ([[voltage-control]]) reads it; the *network model* shared between TSOs for day-ahead studies is built from archived estimates ([[operator-studies]]). Its quality therefore sets the margins that operators must keep. It also raises a security question: an attacker who knows the network model can craft false measurements that satisfy the equations, and so pass the bad-data tests (*false data injection*), a theme of [[grid-cybersecurity]]. Machine learning is being tried for fast or distribution-level estimation where measurements are sparse ([[ai-for-power-systems]]), and the Kalman filter used in [[digital-twins]] is the dynamic version of the same weighted average.

## Problems

:::problem weighted-voltage-estimate

## Sources

- F. C. Schweppe, J. Wildes, "Power system static-state estimation, Part I: Exact model", *IEEE Transactions on Power Apparatus and Systems* PAS-89(1), 1970.
- F. C. Schweppe, D. B. Rom, "Power system static-state estimation, Part II: Approximate model", *IEEE Transactions on Power Apparatus and Systems* PAS-89(1), 1970.
- A. Abur, A. Gómez Expósito, *Power System State Estimation: Theory and Implementation*, Marcel Dekker, 2004.
- A. Monticelli, *State Estimation in Electric Power Systems: A Generalized Approach*, Kluwer, 1999.
- A. J. Wood, B. F. Wollenberg, G. B. Sheblé, *Power Generation, Operation, and Control*, Wiley, 3rd ed., 2013.
- IEEE, *IEEE Standard for Synchrophasor Measurements for Power Systems*, IEEE Std C37.118.1-2011.
