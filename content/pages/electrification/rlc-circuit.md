---
title: The RLC circuit
type: concept
part: electrification
summary: Resistor, inductor and capacitor in series. The electrical damped oscillator, and the template for every oscillation mode of a power grid.
prerequisites: [rl-circuit, capacitance]
links:
  - { to: rl-circuit, type: generalises }
  - { to: resonance, type: prerequisite-for }
  - { to: phasors, type: prerequisite-for }
  - { to: small-signal-stability, type: prerequisite-for, note: same eigenvalues }
equations: [capacitor-def, rlc-ode, rlc-natural-frequency, rlc-damping-ratio]
problems: [rlc-critical-damping]
labs: [rlc-explorer]
---

## Story

Add a [[capacitance|capacitor]] to an [[rl-circuit|RL circuit]] and something new appears: the circuit can ring. Energy sloshes back and forth between the magnetic field of the inductor and the electric field of the capacitor, and the resistor slowly turns it into heat. The same equation describes a mass on a spring with friction, a pendulum, and, as Part II shows later, the oscillations of whole power grids.

## Formalisation

With {{sym:charge}} the charge on the capacitor, so that $i = \mathrm{d}q/\mathrm{d}t$, the voltage law gives

:::figure fig-rlc-circuit

:::equation rlc-ode

Looking for free solutions in $\mathrm{e}^{st}$ gives the characteristic equation $Ls^2 + Rs + 1/C = 0$, whose roots are written with two numbers:

:::equation rlc-natural-frequency

:::equation rlc-damping-ratio

$$s_{1,2} = -\zeta\omega_0 \pm \omega_0\sqrt{\zeta^2 - 1}$$

If {{sym:dampingRatio}} < 1 the roots are complex: the circuit oscillates at $\omega_0\sqrt{1-\zeta^2}$ with an amplitude that decays as $\mathrm{e}^{-\zeta\omega_0 t}$. If {{sym:dampingRatio}} ≥ 1 it returns to rest without oscillating.

## Lab

:::lab rlc-explorer

## Toward the grid

These two numbers, the natural frequency and the damping ratio, are the most important in power-system dynamics. Each oscillation mode of a network thousands of kilometres across is characterised by an eigenvalue $s = -\zeta\omega_0 \pm \mathrm{j}\,\omega_0\sqrt{1-\zeta^2}$, exactly like this three-component circuit ([[small-signal-stability]]).

## Problems

:::problem rlc-critical-damping
