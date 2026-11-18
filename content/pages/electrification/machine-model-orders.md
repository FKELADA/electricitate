---
title: From eight states to two
type: method
part: electrification
summary: A synchronous machine can be modelled with eight states or with two. Each step down makes some states algebraic and freezes others; knowing which, and what is lost, tells you which model fits which study.
prerequisites: [synchronous-machine-model, swing-equation]
links:
  - { to: synchronous-machine-model, type: derives-from, note: the eight-state model is the starting point }
  - { to: model-order-reduction, type: special-case-of, note: the general method, applied to one machine }
  - { to: swing-equation, type: generalises, note: the classical model is the swing equation with a constant EMF }
  - { to: transient-stability, type: used-in, note: first-swing studies use the classical model }
  - { to: small-signal-stability, type: used-in, note: the AVR and damping need the one-axis model or better }
  - { to: excitation-and-governors, type: related, note: controllers keep their states at every level }
  - { to: modal-analysis, type: related, note: modes can be classified by the kind of state that takes part }
equations: [flux-decay-model, classical-model]
problems: [classical-model-power]
---

## Story

**Smaller models for bigger grids.** In the 1960s and 1970s, a stability study on a computer of the time meant integrating the equations of a hundred machines for a few seconds, many times. The full machine model was out of reach, and, more to the point, unnecessary: the swing of a rotor lasts a second, while the stator's own transients vanish in a few cycles. Engineers kept the states that matter on the time scale of the study, and removed the others. The classical models of the textbooks, such as those of Anderson and Fouad (1977), and the one-axis models used in the programs of the period are the result. <!-- verify: dating of the use of classical and one-axis models in 1960s-70s stability programs; Anderson & Fouad 1977 as a reference for the hierarchy -->

**A naming scheme.** IEEE Std 1110 names the model structures by their order and by the number of damper circuits on each axis: "model 1.0" for one field winding and no damper, "2.1" and "2.2" for two circuits on the d axis and one or two on the q axis, and so on. <!-- verify: exact IEEE Std 1110 naming (model 1.0, 1.1, 2.1, 2.2, 3.3...) and what the two digits mean --> It is a way of saying, on a datasheet, which parameters the model needs.

:::figure thesis-sm-full-model

## Formalisation

**Two operations, not one.** To go from a model with $n$ states to one with fewer, you can do two different things to a state $x$ whose equation is $\mathrm{d}x/\mathrm{d}t = f$:

- if $x$ is *faster* than the study, its equation becomes $0 = f$: it is solved at each instant as an algebraic relation (singular perturbation: the state follows its equilibrium instantly);
- if $x$ is *slower* than the study, it is *frozen* at its initial value, $x \equiv x_0$ (truncation: it has no time to move).

Confusing the two is the classic mistake. Setting $\mathrm{d}\psi_\mathrm{fd}/\mathrm{d}t = 0$ for the field flux gives a winding whose flux responds *instantly* to every change in the stator current, the opposite of the classical model, in which the field flux is *frozen*. Both are "derivative equal to zero", but one means "infinitely fast" and the other "infinitely slow".

:::figure fig-model-orders

**Order 8 to 6: stator flux algebraic.** The stator flux derivatives in {{eq:park-voltage-equations}} are the fastest states of the machine, with time constants of a few milliseconds (the stator's $L/R$ and the network's). On the time scale of rotor swings they are over. Setting them to zero turns two differential equations into algebraic ones; the stator current is then found with the network equations at each step. This is the *subtransient* model, of order six: field, d damper and two q dampers, speed, angle. It is the one of Sauer and Pai (1998) and of Anderson and Fouad. <!-- verify: attribution of the sixth-order subtransient model to Sauer & Pai / Anderson & Fouad -->

**Order 6 to 5, to 4.** Dropping the second q-axis damper gives order five, dropping the d-axis damper too gives order four, with two voltages behind a transient reactance, one on each axis (the *two-axis* model). The two-axis model keeps the field and one q-axis circuit (the voltage $E'_\mathrm{d}$), but no longer the fast d-axis damper: part of the damping that the amortisseur windings provide is lost from here on, and the lower orders lose the rest. Some programs add an artificial damping term to the swing equation to make up for it.

**Order 4 to 3: the one-axis (flux-decay) model.** The q-axis circuits are fast (they have no field winding, only dampers or the rotor body, with time constants of a fraction of a second), so they become algebraic too. What is left is the field flux, now written as a voltage behind $X'_\mathrm{d}$, and the two states of the swing equation:

:::equation flux-decay-model

The voltage $E'$ is proportional to the field flux. It is driven by the exciter voltage {{sym:fieldVoltage}}, and it is lowered by the d-axis stator current, which demagnetises the rotor, in proportion to $X_\mathrm{d} - X'_\mathrm{d}$. It evolves with the open-circuit time constant {{sym:openCircuitTimeConstant}}, 5 to 10 s: this is the flux decay of the name.

**Order 3 to 2: the classical model.** If the study is a first swing, about a second, the field winding with its 5 to 10 s has not moved. The state $E'$ is frozen:

:::equation classical-model

The machine is a constant voltage behind the transient reactance, and its motion is the [[swing-equation]] alone, {{eq:swing-equation-pu}}. The [[transient-stability]] page's equal-area criterion is the classical model in action, with the reactance {{sym:transientReactance}} added to the network's.

### What each level can and cannot show

| Order | Algebraic (fast) | Frozen (slow) | Shows | Does not show |
|---|---|---|---|---|
| 8 | none | none | everything below, plus stator transients, DC offset | nothing within the model |
| 6 | stator flux | none | damper action, subtransient effects | stator transients |
| 5, 4 | stator flux, some dampers | none | the two-axis dynamics | some damper effects |
| 3 | stator flux, all dampers | none | field's slow drift, the AVR, voltage control | damping from dampers, fast control |
| 2 | stator flux, all dampers | field flux | first swing, angle | the AVR, the field's drift, damping |

The consequences for a study follow from this table.

- The classical model shows neither the AVR nor damping. It cannot say whether a voltage regulator will help or hurt a swing. A study of the damping of oscillations (see [[small-signal-stability]]) needs at least the one-axis model with the exciter.
- The one-axis model shows the slow drift of the field flux and the exciter's response, which is what the voltage-stability and several-second studies need.
- Subtransient models are required when fast phenomena matter: torsional interaction with a turbine shaft, subsynchronous resonance next to a series capacitor, fast converter or exciter controls with an inner loop of a few cycles. <!-- verify: that subsynchronous resonance and torsional studies need the subtransient (or EMT) model; usual textbook statement (Kundur 1994, ch. 15) -->

**Controllers keep their states.** The AVR, the stabiliser and the governor (see [[excitation-and-governors]]) are the same dynamic blocks in every level; reducing the machine does not remove them. What changes is how they couple to the machine.

**The pairing rule.** The machine and the network must be reduced consistently. A phasor ("RMS") network, which has algebraic equations, goes with an algebraic stator flux (order 6 and below). A network that keeps its inductances and capacitances as states (electromagnetic transients, see [[model-order-reduction]]) goes with machines that keep their stator flux (order 8). Keeping one and not the other produces spurious modes, not real physics. The mix of a phasor network with a stator that has its own dynamics, or the reverse, is possible but neither one nor the other.

**A comparison in words.** Take a fault near a generator and look for the critical clearing time, the longest time the fault may last. With the classical model, the field flux is frozen: the machine cannot weaken or strengthen, and no regulator acts. With a detailed model, the stator current of the fault demagnetises the machine a little (the field flux falls, as in {{eq:flux-decay-model}}) while a fast exciter pushes the field voltage up. Which of the two effects wins determines whether the classical model is optimistic or pessimistic: a fast, high-ceiling exciter tends to make the classical model conservative, a slow exciter or a heavily loaded machine with significant demagnetisation makes it optimistic. <!-- verify: direction of the classical-model error on critical clearing time versus AVR speed; the answer depends on the case, and a worked reference (Kundur ch. 13, Sauer-Pai) should be checked --> The right answer, in practice, is not to trust the direction: compare on your network.

:::proof Why the classical model's field flux can be frozen
The field flux obeys a first-order equation with time constant {{sym:openCircuitTimeConstant}}, 5 to 10 s. Over an interval $\Delta t$ of 1 s, a first-order state moves by a fraction of order $\Delta t / T'_\mathrm{d0}$ of the step applied to it, 10 to 20 %. That is an upper bound for the open circuit. With the stator loaded the effective constant is shorter, in the ratio of {{eq:transient-time-constant}}, about 1 s, so the field flux does change within a swing. The classical model is a first approximation: acceptable for a rapidly cleared fault, less so for a long study.
:::

## Toward the grid

A modern study keeps the machine model as simple as the question allows. Screening the stability of thousands of contingencies uses order 2 or 3; a plant's grid-code compliance study uses a validated order 4 to 6 with its exciter and stabiliser; a torsional study returns to eight. The same ladder exists for inverter-based plants, whose states are the converter's filter currents, DC-link voltage and control loops, and in the same way the fast ones are made algebraic. The method in general is on the page [[model-order-reduction]], and the machine behind it on [[synchronous-machine-model]]. The author's open-access tool G2ELin carries a catalogue of these levels (8, 6, 5, 4, 3, 2) so that the same network can be linearised at each. <!-- verify: G2ELin catalogue of synchronous machine orders as described; documentation at https://fkelada-g2elin-docs.static.hf.space -->

## Problems

:::problem classical-model-power

## Sources

- P. M. Anderson, A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977.
- P. W. Sauer, M. A. Pai, *Power System Dynamics and Stability*, Prentice Hall, 1998.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapters 3, 13 and 15.
- IEEE Std 1110, *Guide for Synchronous Generator Modeling Practices and Parameter Verification with Applications in Power System Stability Analyses*, 2002 (revised 2019).
- P. Kokotović, H. K. Khalil, J. O'Reilly, *Singular Perturbation Methods in Control: Analysis and Design*, Academic Press, 1986.
