---
title: "Dommel's method: companion models and the EMTP"
type: method
part: modern
year: 1969 # verify: Dommel, "Digital computer solution of electromagnetic transients in single- and multiphase networks", IEEE Trans. Power Apparatus and Systems, PAS-88(4), April 1969
summary: "Dommel's 1969 method applies the trapezoidal rule to every inductor and capacitor, which turns each of them, at each time step, into a resistor in parallel with a current source. The network then becomes a purely resistive circuit, solved by one nodal equation per step. It is the core of the EMTP and of the EMT programs that followed."
prerequisites: [numerical-integration, kirchhoff-laws]
links:
  - { to: numerical-integration, type: derives-from, note: the trapezoidal rule turns L and C into resistors and current sources }
  - { to: kirchhoff-laws, type: derives-from }
  - { to: telegrapher-equations, type: derives-from, note: Bergeron's travelling-wave line model }
  - { to: emt-vs-rms, type: used-in }
  - { to: rl-circuit, type: related, note: the simplest circuit to check the method on }
  - { to: rlc-circuit, type: related }
  - { to: transmission-lines, type: derives-from }
  - { to: time-domain-simulation, type: related, note: the same loop, with instantaneous quantities }
  - { to: dae-power-system-model, type: related, note: the EMT model is a set of ODEs }
  - { to: real-time-simulation, type: prerequisite-for }
  - { to: power-semiconductors, type: related, note: switches are the events that stress the method }
  - { to: converter-driven-stability, type: used-in, note: EMT is the tool for fast converter interactions }
  - { to: protection, type: used-in, note: switching surges and relay studies }
equations: [trapezoidal-rule, companion-inductor, companion-capacitor, emt-nodal, line-travel-time, bergeron-line]
problems: [companion-conductance]
---

## Story

**A program for transients.** Lightning, switching and faults make voltages and currents that change within microseconds, and a phasor cannot describe them (see [[emt-vs-rms]]). Before digital computers, such studies were done on *transient network analysers* built from real components. In 1969 Hermann W. Dommel, then at the Bonneville Power Administration in the United States, published "Digital computer solution of electromagnetic transients in single- and multiphase networks" in *IEEE Transactions on Power Apparatus and Systems* <!-- checked (fact-check): H. W. Dommel, IEEE Trans. PAS, vol. PAS-88, no. 4, pp. 388–399, April 1969; affiliation Bonneville Power Administration at that time -->. Its idea was to avoid solving differential equations at all: make every element algebraic, then use a standard circuit solver.

**The EMTP and its descendants.** The method was developed at BPA into the *Electromagnetic Transients Program* (EMTP), distributed in the 1970s and widely adopted by utilities <!-- checked (fact-check): EMTP developed at BPA from Dommel's method with Scott Meyer and others, released in the 1970s, in the public domain at first -->. Later versions went in several directions: the Alternative Transients Program (ATP), the commercial EMTP-RV, PSCAD and others, all built on the same core, which is also found in the EMT mode of general power-system tools <!-- checked (fact-check): ATP, EMTP-RV, PSCAD, all based on Dommel's algorithm; EMT modes of PowerFactory and others --> (see [[simulation-case-study]]). Dommel's own *EMTP Theory Book*, written at BPA in 1986, remains the standard reference <!-- verify: EMTP Theory Book, BPA 1986; second edition, Microtran, 1992 -->.

## Formalisation

**Companion models.** Take an inductor, $u = L\,\mathrm{d}i/\mathrm{d}t$ ([[inductance]]), and integrate over one step {{sym:timeStep}} by the trapezoidal rule of [[numerical-integration]]:

:::equation trapezoidal-rule

Writing $\mathrm{d}i/\mathrm{d}t = u/L$, the rule gives $i_{n+1} = i_n + \tfrac{h}{2L}(u_n + u_{n+1})$. At the time $t_{n+1}$, the unknown is $u_{n+1}$; everything else is known from the previous step. Rearranged, the inductor behaves, for this step, like a conductance in parallel with a current source:

:::equation companion-inductor

The conductance {{sym:conductance_eq}} depends only on the element and the step. The **history current source** {{sym:currentHistory}} is computed from step $n$, with the old current and voltage; it holds all that the inductor remembers. The capacitor is treated alike, from $i = C\,\mathrm{d}u/\mathrm{d}t$:

:::equation companion-capacitor

:::figure fig-companion-models

A resistor has no memory and stays as it is. A switch is a very small or very large conductance. A voltage source with a series resistance becomes a current source with a parallel one (a Norton equivalent). Whatever the network, it is now a *purely resistive* circuit with current sources, one per element with memory.

**The nodal solution.** Apply Kirchhoff's current law at each node ([[kirchhoff-laws]]), as for the admittance matrix of [[eq:nodal-equations]] but with real numbers and instantaneous values:

:::equation emt-nodal

The matrix {{sym:conductanceMatrix}} contains the resistors and the companion conductances; the right-hand side {{sym:nodeCurrentsInst}} holds the sources and the history currents. After solving, the new currents in each inductor and capacitor are computed and the history sources updated for the next step. With a constant step and unchanged topology the matrix is the same at every step, so it is factorised once; every step then costs only a forward and a backward substitution of a sparse matrix. A switching operation changes a conductance and requires a new factorisation. Dommel also showed how to treat non-linear elements by a *compensation method*, solving a small system for them alone on top of the linear network <!-- checked (fact-check): compensation method for non-linear elements (Dommel 1969) -->.

**Transmission lines: Bergeron.** A line is not a lumped element: a disturbance at one end appears at the other after a travel time {{sym:timeDelay}}, which is a few microseconds per kilometre:

:::equation line-travel-time

A cascade of small R-L-C sections (a pi-line) would be accurate only for a short line, or would need very many sections. Dommel used instead the travelling-wave solution of the [[telegrapher-equations]], presented for water-hammer problems by Louis Bergeron in a book of 1949 <!-- verify: Bergeron, Du coup de bélier en hydraulique au coup de foudre en électricité, Dunod, 1949 -->. Seen from one end, the line is a resistor equal to the characteristic impedance {{sym:characteristicImpedance}}, in parallel with a current source that depends only on what happened at the other end one travel time ago:

:::equation bergeron-line

For a lossless line this is exact: there is no differential equation to integrate, so no numerical error from the line itself. The two ends are not coupled within a step, which allows a large network to be split into subsystems linked only by lines. In exchange, the line cannot be shorter than one step: a 200 km overhead line, with {{sym:timeDelay}} of about 0.67 ms, is fine at 50 µs, a 5 km one is not, and the step must then be shortened or the line replaced by a lumped model. Losses are added by placing resistors at the ends and the middle; the frequency dependence of the conductor and of the ground is handled by more elaborate models, as in the work of José Martí <!-- verify: J. R. Marti, "Accurate modelling of frequency-dependent transmission lines in electromagnetic transient simulations", IEEE Trans. PAS, 101(1), 1982 -->.

**Numerical oscillations.** The trapezoidal rule is A-stable, but it does not damp fast modes: an input that jumps and a mode too fast for the step leave a persistent oscillation, alternating in sign at each step. The classic case is an inductor whose current is cut abruptly, for example when a switch opens:

:::figure fig-trapezoidal-ringing

The cure, proposed by José Martí and Jiming Lin in 1989, is the **critical damping adjustment** (CDA) <!-- verify: J. R. Marti, J. Lin, "Suppression of numerical oscillations in the EMTP", IEEE Trans. Power Systems 4(2), 739–747, 1989 -->. When a program detects a discontinuity (a switch opening or closing), it takes two half steps with backward Euler (critically damped, no oscillation), then goes back to the trapezoidal rule; all companion conductances are recomputed with $h/2$ for the occasion. A cruder remedy is to add a small damping resistor in parallel with inductors or in series with capacitors, which spoils the accuracy somewhat; and many programs let the user choose backward Euler for the whole run in a difficult case, accepting its extra damping and lower accuracy. Switching instants, finally, rarely fall on a step boundary: the program interpolates back to the exact instant, and the interpolated state seeds the new step.

## Orders of magnitude

A 50 µs step is 400 steps per 50 Hz cycle (20 ms). <!-- verify: usual EMT steps 10–100 µs for switching and lightning studies; much smaller for power electronics with high switching frequency --> A reactor of 100 mH becomes 4 kΩ, a capacitor of 10 µF becomes 2.5 Ω (problem below): the matrix mixes very different numbers, and is still solved without trouble because it is sparse and diagonally dominant. The travel time of a line is 3.3 µs/km overhead, and 5 µs/km in a cable.

## Toward the grid

**Why EMT now.** With converters, control loops of a few milliseconds and switching at kilohertz enter the grid; their interactions with the network and with machines, in the range of tens or hundreds of hertz, cannot be seen in phasors ([[converter-driven-stability]], [[resonance-stability]]). Studying them needs EMT programs with detailed converter models, and the step is then set by the converter's switching rather than the network. EMT models of a whole grid are large and slow, which is why model reduction, parallel computing and, for testing real controllers, [[real-time-simulation]] matter.

**The method and its neighbours.** EMT is not the only way to the same results: a state-space model solved with a standard ODE method is possible too, and for stiff systems it needs the implicit rules of [[numerical-integration]]. Dommel's choice of the nodal form, with the circuit solved at each step, suits large networks because it uses the sparsity of the network and handles switching naturally. The loop of events and steps is that of [[time-domain-simulation]].

## Problems

:::problem companion-conductance

## Sources

- H. W. Dommel, "Digital computer solution of electromagnetic transients in single- and multiphase networks", *IEEE Transactions on Power Apparatus and Systems* PAS-88(4), 388–399, 1969.
- H. W. Dommel, *EMTP Theory Book*, Bonneville Power Administration, 1986 (2nd ed., Microtran Power System Analysis Corporation, Vancouver, 1992).
- J. R. Martí, J. Lin (Jiming Lin), "Suppression of numerical oscillations in the EMTP", *IEEE Transactions on Power Systems* 4(2), 1989.
- N. Watson, J. Arrillaga, *Power Systems Electromagnetic Transients Simulation*, IET, 2003 (2nd ed., 2018).
- L. Bergeron, *Du coup de bélier en hydraulique au coup de foudre en électricité*, Dunod, Paris, 1949.
- J. Mahseredjian, V. Dinavahi, J. A. Martinez, "Simulation tools for electromagnetic transients in power systems: overview and challenges", *IEEE Transactions on Power Delivery* 24(3), 2009. <!-- verify: authors, title and year -->
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065
