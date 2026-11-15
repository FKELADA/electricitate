---
title: The RL circuit
type: concept
part: electrification
summary: A resistor and an inductor in series. The first differential equation of circuit theory, and the simplest model of electrical inertia.
prerequisites: [ohms-law, inductance, kirchhoff-laws]
links:
  - { to: inductance, type: derives-from }
  - { to: ohms-law, type: derives-from }
  - { to: rlc-circuit, type: prerequisite-for }
  - { to: faraday-1831, type: explains, note: the primary of Faraday's ring }
equations: [kvl, rl-ode, rl-time-constant, rl-step-response]
problems: [rl-switch-on]
labs: [rl-notebook]
---

## Story

The primary of [[faraday-1831|Faraday's iron ring]] was an RL circuit: a battery, a switch, and a winding with its own resistance and inductance. When the switch closes, the current does not jump to the value that [[ohms-law|Ohm's law]] predicts. It rises, quickly at first, then more and more slowly. Every relay, every motor winding, every transformer being energised does the same.

## Formalisation

Going around the loop, [[kirchhoff-laws|Kirchhoff's voltage law]] is itself developed from Faraday's law, once the changing flux is tidied away inside the inductor:

:::equation kvl

With a DC source {{sym:sourceVoltage}}, a resistance {{sym:resistance}} and an inductance {{sym:inductance}} in series:

:::figure fig-rl-circuit

:::equation rl-ode

This is a first-order linear differential equation. Dividing by {{sym:resistance}} shows a time constant:

:::equation rl-time-constant

and the solution, starting from zero current, is

:::equation rl-step-response

After one time constant the current has reached 63 % of its final value; after five, more than 99 %.

## Lab

Solve the same equation numerically in Python, in your browser, and compare it with the exact solution. Change the time step and watch the numerical method go wrong.

:::lab rl-notebook

## Problems

:::problem rl-switch-on
