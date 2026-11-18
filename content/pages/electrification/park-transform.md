---
title: The Park transform
type: method
part: electrification
year: 1929
summary: Look at the three-phase quantities from a frame that turns with the rotor, and the sinusoids become constants. A change of viewpoint from synchronous machine theory that now sits inside every inverter and drive.
prerequisites: [complex-numbers, three-phase-systems]
links:
  - { to: synchronous-machine, type: explains, note: made its sinusoidal equations constant-coefficient }
  - { to: complex-numbers, type: derives-from, note: space vectors are complex numbers }
  - { to: three-phase-systems, type: derives-from }
  - { to: symmetrical-components, type: related, note: another linear change of variables on the three phases }
  - { to: grid-following-forming, type: prerequisite-for, note: the control frame of every inverter }
  - { to: converters, type: used-in }
equations: [park-space-vector, rotation-operator]
---

## Story

**A problem of the rotor.** Take a synchronous machine with salient poles, as in a hydro generator. Its rotor is not round: along the pole axis the magnetic path is short, between poles it is long. As a consequence the inductance seen by a stator winding depends on the rotor angle, and the rotor turns. Write down the equations of the three stator windings and of the rotor circuits, and they contain inductances that vary with time, and products of sines of rotating angles. Even for a steady operating point the equations are hard to solve.

**Two reactions.** The French engineer André Blondel had proposed, in the 1890s, to split the armature reaction of such a machine into two components, one along the pole axis and one across it, each with its own reactance: the *two-reaction theory*. <!-- verify: Blondel's two-reaction theory, date (about 1895-1899) and first publication --> It was a way of reasoning with phasors.

**Park, 1929.** In 1929, Robert H. Park of General Electric (later at Westinghouse) published "Two-reaction theory of synchronous machines: generalized method of analysis, part I" in the *Transactions of the AIEE*. <!-- checked (fact-check):  Park, AIEE Transactions 48 (1929), pp. 716-727; part II in 1933; Park's affiliation at the time --> He did it with a *transformation of variables*. Instead of working with the three armature currents and voltages, he projected them onto two axes fixed to the rotor, the *direct* axis (d, along the pole) and the *quadrature* axis (q, a quarter of a turn ahead), plus a third component for the part common to the three phases. In those new variables, the inductances no longer depend on the rotor angle, and the equations become ones with constant coefficients.

The transformation was not entirely new in nature, since it combines Blondel's two axes with the idea of projecting rotating quantities, and similar transformations were used by others, notably the *Clarke transform* (alpha-beta), a projection of the three phases onto two axes that stay fixed to the stator, described by Edith Clarke in the 1940s. <!-- verify: Clarke transform, E. Clarke, Circuit Analysis of A-C Power Systems, vol. I, 1943 --> Park's contribution was to make the axes turn with the rotor, which is what removes the time dependence.

**Another life.** From the 1970s and 1980s, with the development of inverters and drives, the same transformation became the basis of *vector control* (or *field-oriented control*), proposed for induction machines by Blaschke and Hasse in the early 1970s. <!-- verify: Blaschke (Siemens, 1971) and Hasse (1969) as the origin of field-oriented control --> It is applied today in practically every motor drive and every grid-connected inverter, which treat the machine or the grid in a frame turning at the electrical frequency.

## Formalisation

**Space vectors.** At each instant, three quantities {{sym:voltage}} (or currents, or fluxes) $u_a$, $u_b$, $u_c$ can be combined into one complex number, the *space vector*. To do this, use the rotation operator

:::equation rotation-operator

which turns a complex number by 120° ([[complex-numbers]]). The bracket of the equation below, with $a$ applied to the second phase and $a^2$ to the third, places the three phases at 0°, 120° and 240° in the complex plane. For a balanced sinusoidal set of peak value {{sym:voltagePeak}} and angular frequency {{sym:angularSpeed}}, this vector is simply a number of constant modulus {{sym:voltagePeak}} that rotates at {{sym:angularSpeed}}, with a phase fixed by the phase of $u_a$: the three alternating quantities become one rotating arrow. The factor 2/3 makes its modulus equal to the peak phase voltage (an "amplitude-invariant" convention; others use $\sqrt{2/3}$, which keeps power invariant).

**The rotating frame.** The Park transform looks at this vector from a frame that turns at the angle $\theta$ (the angle of the rotor, or of the chosen reference): multiply the vector by $e^{-j\theta}$. The real part is the *d component* and the imaginary part the *q component*.

:::equation park-space-vector
Here $\theta$ is the angle of the d axis from the axis of phase a. This is what the symbol {{sym:imaginaryUnit}} in {{eq:rotation-operator}} is for: both steps are rotations in the complex plane, one by a fixed 120°, the other by an angle that grows with time.

:::figure dq-frame

:::figure thesis-sm-cross-section

**What it buys.**

- *Constants.* If $\theta$ turns at the same speed as the balanced set, the vector does not move in the new frame. The d and q components are constants (DC quantities) in steady state, where the phase quantities are sinusoids. Linear controllers, such as the PI regulators used in drives, can drive a DC error to zero. They cannot do this for a sinusoid without a steady error.
- *Independent control.* In a synchronous machine with the d axis on the rotor flux, the d component of the stator current acts on the flux and the q component on the torque, so the two can be controlled separately, as in the armature and field of a [[dc-machine]]. In a grid-connected inverter, the d and q components of the current are, with the d axis on the grid voltage, proportional to active and reactive power.
- *Constant inductances.* In the rotor frame, the salient-pole machine's inductances become fixed values $L_d$ and $L_q$, the direct- and quadrature-axis inductances, giving the d- and q-axis reactances of the [[synchronous-machine]].

**The angle.** Everything depends on knowing $\theta$. For a machine, it is measured (encoder) or estimated. For an inverter connected to a grid, it comes from a *phase-locked loop*, a control loop that adjusts the angle $\theta$ until the q component of the measured voltage is zero, so that the d axis is aligned with the voltage. The behaviour of this loop is central to the stability of converter-dominated grids: see [[grid-following-forming]].

**Related transforms.** The Park transform is one of a family of linear changes of variable on the three phases. The Clarke transform keeps the axes on the stator. The [[symmetrical-components]] transform is another: instead of axes, it separates the set into positive, negative and zero sequences, and is the tool for unbalanced faults.
## Toward the grid

Converters ([[converters]]) between a battery, a wind turbine or a solar array and the grid are controlled in the dq frame. The structure of an inverter's control, an inner current loop in dq followed by an outer loop on power or voltage, and a PLL, is a direct descendant of Park's paper. When engineers study grid stability with a high share of converters, they model these loops in the dq frame.

## Sources

- R. H. Park, "Two-reaction theory of synchronous machines: generalized method of analysis, Part I", *Transactions of the AIEE* 48 (1929).
- A. Blondel, *Synchronous Motors and Converters*, McGraw-Hill, 1913 (translation of the two-reaction theory). <!-- verify: this Blondel reference (title, publisher, year, English translation) -->.
- E. Clarke, *Circuit Analysis of A-C Power Systems*, vol. I, Wiley, 1943.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 3.
- F. Blaschke, "Das Verfahren der Feldorientierung", *Siemens-Zeitschrift* 45 (1971).
