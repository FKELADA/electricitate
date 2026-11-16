---
title: Small-signal stability and modes
type: concept
part: electrification
summary: Linearise a grid around its operating point and it behaves like a collection of damped oscillators. Their frequency and damping decide whether small disturbances die out or grow.
prerequisites: [swing-equation, rlc-circuit]
links:
  - { to: swing-equation, type: derives-from, note: linearised around the operating point }
  - { to: rlc-circuit, type: generalises, note: same eigenvalues, same second-order picture }
  - { to: lyapunov-stability, type: related, note: the indirect method }
  - { to: interconnection, type: related, note: inter-area modes }
  - { to: resonance, type: related, note: lightly damped modes }
  - { to: pmu-wams, type: related, note: observing the modes }
  - { to: low-inertia-grids, type: related }
equations: [swing-equation-pu, rlc-damping-ratio, synchronizing-coefficient, electromechanical-mode]
problems: [electromechanical-mode-frequency]
---

## Story

A power system is never exactly at rest. Loads change from second to second, generators adjust, lines heat and cool. Small-signal stability asks whether the system, subject to such small disturbances, stays near its operating point or drifts away. Small means that the equations can be linearised around the operating point: they are then those of a set of coupled oscillators, each with a frequency and a damping, and the question becomes one of eigenvalues.

The answer matters because a poorly damped mode can grow slowly, over seconds or minutes, until it saturates controls or trips lines. Oscillation problems have been met in grids ever since interconnection brought distant generators into the same system. The classification and terminology used here follow Kundur and the IEEE/CIGRE definition of 2004.

## Formalisation

Write the system as $\dot{x} = f(x)$, with an equilibrium (the operating point) $x_0$. For small deviations $\Delta x$ the system is approximated by $\Delta\dot{x} = A\,\Delta x$, where $A$ is the Jacobian of $f$ at $x_0$. Its eigenvalues $\lambda$ describe the free motion: each is a mode of the system. As in [[lyapunov-stability]] (the indirect method), the operating point is stable if every eigenvalue has a negative real part.

A complex pair $\lambda = \sigma \pm \mathrm{j}\,\omega_d$ is an oscillation with damped angular frequency $\omega_d$ that decays as $\mathrm{e}^{\sigma t}$ if $\sigma < 0$. It is described by the same two numbers as the [[rlc-circuit]]: the natural frequency $\omega_0 = \sqrt{\sigma^2 + \omega_d^2}$ and the damping ratio

:::equation rlc-damping-ratio

For a mode, {{sym:dampingRatio}} $= -\sigma/\omega_0$ in the same way. Here {{eq:rlc-damping-ratio}} is a statement about a circuit and serves as an analogy: the mathematics of a second-order system is identical, with the roles of inductance, capacitance and resistance taken by inertia, stiffness and damping. A damping ratio of a few per cent is typical for power system modes, and 5 per cent is a common planning limit. <!-- verify: 3-5 % damping ratio as the usual lower acceptable limit for electromechanical modes -->

### The single machine

Linearise the [[swing-equation]] for one machine on an infinite bus (see [[transient-stability]]). A small change $\Delta\delta$ of the angle around $\delta_0$ changes the electrical power by $(\mathrm{d}P_\mathrm{e}/\mathrm{d}\delta)\,\Delta\delta = P_\mathrm{max}\cos\delta_0\,\Delta\delta$. In per unit the slope is the synchronizing coefficient: how strongly the grid pulls the rotor back toward its position.

:::equation synchronizing-coefficient

With it the linearised swing equation reads $(2H/\omega_s)\,\Delta\ddot\delta = -K_s\,\Delta\delta$, a harmonic oscillator, with the natural frequency

:::equation electromechanical-mode

This is the electromechanical mode of the machine: the rotor oscillates against the grid like a mass on a spring, the spring being the synchronizing coefficient and the mass being the inertia. A higher {{sym:inertiaConstant}} lowers the frequency; a stronger network or a lighter load raises {{sym:synchronizingCoefficient}} and so the frequency. As the operating angle $\delta_0$ approaches 90 degrees, {{sym:synchronizingCoefficient}} goes to zero and the mode frequency falls: the loss of the stable equilibrium, a saddle-node bifurcation, is the static limit of stability. Adding the damping term of the [[swing-equation]] makes the oscillation decay.

## Modes of real grids

A real system has as many electromechanical modes as it has generators, grouped in families by the part of the system that oscillates. <!-- verify: Kundur ch. 12 classification: local, inter-area, intra-plant, control and torsional modes -->

- **Local modes**, 1 to 2 Hz: one plant (or a few) swinging against the rest of the system. <!-- verify: ranges 0.8-2 Hz local, 0.1-0.8 Hz inter-area (Kundur: local 1-2 Hz, inter-area 0.1-0.7 Hz) -->
- **Inter-area modes**, 0.1 to 0.8 Hz: groups of machines in one region swinging against groups in another across weak tie lines. They are the slowest, the most widespread, and the hardest to damp.

Both fit the formula above in order of magnitude: the same equation, with inertias and couplings that differ.

Damping is provided by power system stabilisers (PSS): a supplementary control signal added to the generator's voltage regulator, which produces an electrical torque component in phase with the speed deviation. They are tuned mode by mode on the basis of eigenvalue analysis. <!-- verify: PSS standard description (Kundur ch. 12; de Mello and Concordia 1969) -->

### Famous events

On 10 August 1996 the western North American grid (WSCC) broke into islands and about 7.5 million customers lost power. Records show growing oscillations of about 0.25 Hz in the minutes before the break-up, after a series of line outages had weakened the system and a mode lost damping. <!-- checked (fact-check):  WSCC 10 Aug 1996 breakup: ~0.25 Hz oscillation on the California-Oregon Intertie before separation; customers affected; Kosterev, Taylor, Mittelstadt, IEEE TPWRS 14(3), 1999 -->

Sensors on the grid now measure modes continuously: see [[pmu-wams]].

## Toward the grid

The general method, eigenvalues, mode shapes and participation factors, is on [[modal-analysis]]; the damping torque and the stabiliser on [[excitation-and-governors]].

With power electronics, new kinds of oscillations appeared that no longer correspond to a rotor swinging. Converter controls interact with each other and with the network through their own fast loops. The result can be sub-synchronous oscillations (below the grid frequency, with the series-compensated lines of the [[resonance]] page as a classic ingredient) or interactions in the range of tens of hertz or higher. Because converters add no inertia and have their own control dynamics, the eigenvalue picture has to be extended to them: see [[low-inertia-grids]]. <!-- verify: sub-synchronous control interactions in wind farms, e.g. the 2009 Texas (ERCOT) and the 2015 Xinjiang events; check before naming -->

## Problems

:::problem electromechanical-mode-frequency

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 12.
- P. Kundur et al., "Definition and classification of power system stability", *IEEE Transactions on Power Systems*, 19(3), 2004.
- G. Rogers, *Power System Oscillations*, Kluwer, 2000.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- D. Kosterev, C. Taylor, W. Mittelstadt, "Model validation for the August 10, 1996 WSCC system outage", *IEEE Transactions on Power Systems*, 14(3), 1999. <!-- verify: reference -->
