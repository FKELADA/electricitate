---
title: Classifying power system stability
type: concept
part: electrification
year: 2004
summary: "Stability is not one property but a family: rotor angle, voltage, frequency, and since 2020 also resonance and converter-driven. The classes say which mechanism, which time scale and which model to use for a given study."
prerequisites: [swing-equation, lyapunov-stability]
links:
  - { to: lyapunov-stability, type: derives-from, note: the mathematical notion of stability of an equilibrium }
  - { to: transient-stability, type: generalises, note: rotor angle, large disturbance }
  - { to: small-signal-stability, type: generalises, note: rotor angle, small disturbance }
  - { to: voltage-stability, type: generalises }
  - { to: frequency-stability, type: generalises }
  - { to: resonance-stability, type: generalises, note: planned }
  - { to: converter-driven-stability, type: generalises, note: planned }
  - { to: modal-analysis, type: used-in, note: the tool for the small-disturbance classes }
  - { to: major-blackouts, type: explains, note: real events mix several classes }
  - { to: swing-equation, type: related }
equations: [state-space-linearisation, swing-equation-pu]
---

## Story

**One word, many failures.** A grid that "loses stability" can mean very different things. A generator pulled out of step after a fault, a city whose voltage sags until the motors stall, a whole synchronous area whose frequency falls after the loss of a plant, a wind farm that starts oscillating against a series-compensated line: each has a different cause, speed and cure. Engineers needed names to keep them apart.

**The early years.** In the 1920s the AIEE literature already separated steady-state stability (can a machine carry a slowly growing load?) from transient stability (can it survive a fault?). <!-- verify: steady-state vs transient stability distinction in AIEE papers of the 1920s (Evans and Wagner, Doherty, Park and others); check authors and years before naming any --> Voltage collapse only forced itself into the picture much later, with the incidents of the late 1970s and 1980s, see [[voltage-stability]].

**The definitions.** An IEEE working group proposed a definition and a classification in 1982. <!-- verify: IEEE Working Group on Terms and Definitions, "Definitions and Classification of Power System Stability", IEEE Trans. PAS 101 (1982)? check exact attribution and year --> In 2004 a joint IEEE/CIGRE task force led by Prabha Kundur published the version still in common use, with three classes: rotor angle, voltage, frequency. In 2020 an IEEE PES task force report, republished in 2021 by Nikos Hatziargyriou and co-authors, added two more, resonance and converter-driven stability, because inverter-based generation brought dynamics that none of the older classes covered.

## Formalisation

**The definition.** Power system stability is the ability of the system, for a given initial operating condition, to regain a state of equilibrium after being subjected to a physical disturbance, with most system variables bounded so that practically the entire system remains intact. The last words matter: a generator tripped by protection, or a feeder that is switched off, is acceptable; the loss of a whole area is not.

This is the notion of [[lyapunov-stability]] with an engineering qualifier. Two things follow. Stability depends on the **operating point** (the same grid is stable at light load and unstable at heavy load) and on the **disturbance** (stable against a small one, perhaps not against a large one). For a small disturbance the system can be linearised, {{eq:state-space-linearisation}}, and the eigenvalues of $\mathbf{A}$ decide; for a large one, the nonlinear equations must be integrated or an energy argument used. That single distinction splits several classes in two.

**The classes.** Three questions sort the failures: which variable is in trouble (angle, voltage, frequency, an oscillation), how big is the disturbance, and how fast does it unfold. The tree below follows the 2004 and 2020 documents.

:::figure fig-stability-tree

**Rotor angle stability** concerns the ability of synchronous machines to stay in step. The mechanism is the balance of electrical and mechanical torque of each rotor, the [[swing-equation]], {{eq:swing-equation-pu}}. It is split into the *small-disturbance* case ([[small-signal-stability]]: oscillations that grow or die out, seconds to tens of seconds; measure: damping ratio of the modes) and the *transient* case ([[transient-stability]]: the first swing after a fault, about one to three seconds; measure: critical clearing time). The typical driving element is the generator with its excitation. The model is the electromechanical one: swing equations plus the network in phasor form.

**Voltage stability** concerns the ability to keep acceptable voltages at all buses. The mechanism is the load restoring its power while the network can no longer supply it. Small-disturbance and large-disturbance versions exist, and the time scale runs from a few seconds (induction motors, power electronics) to many minutes (tap changers, thermostatic load). The measure is a loadability margin, the extra load before the tip of the P–V curve. The model needs the loads, the reactive-power limits of generators and the transformer tap controls: see [[voltage-stability]], [[load-models]].

**Frequency stability** concerns the ability to keep the frequency within limits after a large imbalance of generation and load. The mechanism is the rotating inertia and the governors. The time scale is seconds (short-term, up to the nadir) to minutes (long-term: boilers, secondary control, load shedding). The measures are the rate of change of frequency, the nadir and the quasi-steady deviation. The model is a single-mass (system frequency) model in its simplest form: see [[frequency-stability]], [[frequency-control]].

**Resonance stability** (2020 addition) concerns oscillations that exchange energy with a resonance of the network or of a shaft. *Torsional* interaction is a generator shaft excited by a series-compensated line; *electrical* resonance is a network resonance excited by a converter. The time scale is tens of milliseconds to seconds, the measure is the damping of a mode at a sub-synchronous frequency, and the model must include the network dynamics. Planned: [[resonance-stability]].

**Converter-driven stability** (2020 addition) concerns the interaction of converter controls with each other and with the network. *Fast* interaction (controls and network, hundreds of hertz to a few kilohertz) and *slow* interaction (outer loops, phase-locked loops, DC-voltage control, within the first tens of hertz) are the two sub-classes. <!-- verify: frequency ranges quoted for fast and slow converter-driven interactions; check the 2021 paper's wording --> The driving element is the inverter. The model needs the converter's control loops, and for the fast case electromagnetic transients. Planned: [[converter-driven-stability]].

**Which model for which class.** The classes line up with the time scales of the modelling levels. The electromechanical (phasor, RMS) model, with algebraic network and stator flux, serves rotor angle, voltage and frequency studies. The electromagnetic (EMT) model, which keeps the network and unit electrical states, is needed for the fast classes, resonance and the fast converter interactions. Using the wrong level is a classic mistake: a phasor simulation cannot show a 20 Hz converter interaction because the states that carry it have been removed by assumption.

:::proof Why not just one stability number?
A single number would hide the mechanism. The critical clearing time of a machine says nothing about the loadability margin of a load area, and a damping ratio of 5 % says nothing about the nadir of the frequency. Each class has a measure with its own unit, because each is a different slice of the same nonlinear system: a different set of states matters, a different time window, a different disturbance. Studying them separately is what keeps each study small enough to solve.
:::

**A convenience, not a law of nature.** The classes are an aid for analysis. A real collapse mixes them. A voltage collapse in a heavily loaded area can end with generators losing synchronism, because the low voltages cut the power they can deliver; a frequency excursion can trip units on under-voltage and spread. Operators need the vocabulary, but forensic reports of large events usually follow a sequence through several classes: see [[major-blackouts]].

## Toward the grid

The 2021 extension reflects what changed on the grid. A system dominated by synchronous machines has dynamics set by rotating masses and the speed of the exciters; one with many inverters has dynamics set by control algorithms, which can be tuned and also mis-tuned, and whose time scales reach down to the microsecond. The older classes remain valid, but their models change: inertia falls, short-circuit power falls and with it the strength of the network ([[low-inertia-grids]]).

The practical consequence is that a stability study now begins by choosing the class and the model level, then the tool: eigenvalue analysis for the small-disturbance classes ([[modal-analysis]]), time-domain simulation for the large ones, EMT for the fast ones. Open tools such as G2ELin, by Fadi Kelada at G2ELab, offer both linearisation and EMT on the same model, which makes this choice explicit. <!-- verify: G2ELin documentation at https://fkelada-g2elin-docs.static.hf.space; cite only what the docs state -->

## Sources

- P. Kundur et al. (IEEE/CIGRE Joint Task Force), "Definition and classification of power system stability", *IEEE Transactions on Power Systems*, 19(3), 2004.
- N. Hatziargyriou et al., "Definition and classification of power system stability – revisited & extended", *IEEE Transactions on Power Systems*, 36(4), 2021 (IEEE PES technical report PES-TR77, 2020).
- IEEE Working Group on Terms and Definitions, 1982 report. <!-- verify: exact title, authors and journal of the 1982 definition paper -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 2.
- P. M. Anderson, A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
