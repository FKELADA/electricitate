---
title: "Lyapunov's stability theory"
type: method
part: electrification
year: 1892
summary: A way to prove that a system returns to equilibrium without solving its equations, by finding an energy-like function that can only decrease. The mathematical backbone of stability analysis.
prerequisites: [swing-equation]
links:
  - { to: transient-stability, type: generalises, note: the equal-area criterion as an energy argument }
  - { to: small-signal-stability, type: related, note: the indirect method is linearisation }
  - { to: swing-equation, type: used-in }
  - { to: ai-for-power-systems, type: led-to, note: learned Lyapunov functions }
  - { to: digital-twins, type: related }
equations: [swing-equation-pu, power-transfer]
---

## Story

When is an equilibrium stable? The question is older than electricity: a ball at the bottom of a bowl returns after a push, a ball on top of a hill does not. For a pendulum or a planet the answer can be found by solving the equations. For most systems, a power grid among them, solving is impossible or too expensive. Aleksandr Mikhailovich Lyapunov gave in 1892 a method that avoids solving: look at a suitable energy-like quantity and show that it only goes down. <!-- verify: Lyapunov's doctoral thesis "The general problem of the stability of motion", Kharkov, 1892; French translation 1907 -->

His thesis, written in Kharkov (now Kharkiv), laid out two approaches that bear his name and are still the foundation of stability theory in control engineering. Over the twentieth century they spread from mechanics into control, and from the 1960s, into the study of electric power systems.

## Formalisation

Take a system $\dot{x} = f(x)$ with an equilibrium $x^*$, that is $f(x^*) = 0$. In the sense of Lyapunov the equilibrium is

- **stable** if trajectories that start close enough to $x^*$ stay close to it;
- **asymptotically stable** if, in addition, they converge to it;
- **unstable** otherwise.

Mere stability allows an undamped oscillation around the equilibrium; asymptotic stability needs damping.

### The indirect method: linearise

Near $x^*$ the system behaves like its linearisation $\dot{x} = A\,(x - x^*)$, where $A$ is the matrix of partial derivatives of $f$ (the Jacobian) at the equilibrium. If every eigenvalue of $A$ has a negative real part, the equilibrium is asymptotically stable; if one has a positive real part, it is unstable. With a zero real part the test is inconclusive. This is the method behind [[small-signal-stability]], where eigenvalues are the modes of oscillation, exactly as in the [[rlc-circuit]]. It tells us about small disturbances only.

### The direct method: an energy-like function

The direct method needs no linearisation. Find a function $W(x)$ that is zero at the equilibrium, positive elsewhere in a region around it, and whose derivative along trajectories, $\dot{W} = \nabla W \cdot f(x)$, is never positive. Then the equilibrium is stable; if $\dot{W} < 0$ away from it, asymptotically so. No trajectory has to be computed: only $W$ and $f$ are needed. The difficulty is to find a good $W$. For mechanical and electrical systems the total energy is the natural candidate, which is why such functions are often called energy functions.

The method also provides more than a yes or no. The set of starting points from which the system returns to the equilibrium is the region of attraction. Any level set $\{W \le c\}$ inside the region where $\dot{W} \le 0$ is a guaranteed subset of it, so the method gives a conservative estimate of how large a disturbance can be.

## An example: one machine on an infinite bus

Take the machine of [[transient-stability]], with the [[swing-equation]] written for the angle $\delta$ and the speed deviation $\omega = \dot\delta$. The electrical power is given by {{eq:power-transfer}}, with maximum $P_\mathrm{max}$. In a convenient scaling the equations are $\dot\delta = \omega$ and $M\dot\omega = P_\mathrm{m} - P_\mathrm{max}\sin\delta - D\omega$, where $M$ stands for the inertia coefficient $2HS/\omega_s$ of {{eq:swing-equation-pu}} and $D$ is the (model) damping coefficient. A natural energy function, kinetic plus potential, is, up to an additive constant,

$$W(\delta, \omega) = \tfrac12 M\omega^2 - P_\mathrm{m}\,\delta - P_\mathrm{max}\cos\delta .$$

The first term is the kinetic energy of the rotor. The remaining ones are a potential energy: its slope in $\delta$ is $P_\mathrm{max}\sin\delta - P_\mathrm{m}$, the net electrical-minus-mechanical power. This is a function of this page's own model, not a law of the registry.

:::proof The energy decreases along trajectories
Differentiate along solutions: $\dot{W} = M\omega\dot\omega - P_\mathrm{m}\dot\delta + P_\mathrm{max}\sin\delta\,\dot\delta = \omega\,(M\dot\omega - P_\mathrm{m} + P_\mathrm{max}\sin\delta)$. Using the equation of motion, the bracket equals $-D\omega$, so $\dot{W} = -D\omega^2 \le 0$. Without damping ($D = 0$) the energy is conserved, which is the statement behind the equal-area criterion; with damping it decays.
:::

The potential part has a well, with the stable equilibrium $\delta_s$ at its bottom ($P_\mathrm{max}\sin\delta_s = P_\mathrm{m}$, with $\delta_s < \pi/2$), and a hill top at the unstable equilibrium $\pi - \delta_s$. The rotor, after a fault, is like a ball that has been given kinetic energy. If its total energy is less than the height of the hill top, it cannot leave the well: the system is stable. This is the equal-area criterion seen from the energy side.

:::figure energy-well

The critical energy, the value of $W$ at the unstable equilibrium, defines the stability boundary, and the system is transiently stable if the energy at the instant the fault is cleared lies below it.

## Toward the grid

Multi-machine systems have no closed-form energy as simple as this. In the 1970s and 1980s the transient energy function methods were developed for them, in the work of M. A. Pai, A. A. Fouad, V. Vittal and others, as an alternative to simulating every case. <!-- verify: attribution of transient energy function methods (Pai; Fouad and Vittal; also Athay, Podmore, Virmani, 1979; earlier Magnusson 1947 and Aylett 1958) --> The difficulty is to find the controlling unstable equilibrium, and to handle models with losses and with converter controls, for which no good energy function is known. Numerical time-domain simulation remains the workhorse.

Today the same question is being revisited with data. Neural networks can be trained to represent a Lyapunov-like function, with the decrease condition checked afterwards: see [[ai-for-power-systems]]. In a [[digital-twins|digital twin]] of the grid, such functions could provide a stability margin in real time.

## Sources

- A. M. Lyapunov, *The General Problem of the Stability of Motion* (in Russian), Kharkov Mathematical Society, 1892; French translation in *Annales de la Faculté des Sciences de Toulouse*, 1907. <!-- verify: publication details and dates -->
- H. K. Khalil, *Nonlinear Systems*, 3rd ed., Prentice Hall, 2002, chapter 4.
- M. A. Pai, *Energy Function Analysis for Power System Stability*, Kluwer, 1989.
- A. A. Fouad, V. Vittal, *Power System Transient Stability Analysis Using the Transient Energy Function Method*, Prentice Hall, 1992.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
