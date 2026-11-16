---
title: Transient stability and the equal-area criterion
type: concept
part: electrification
summary: Can a generator stay in step with the grid after a fault? The equal-area criterion answers for one machine without solving the swing equation, and gives the time protection has to clear the fault.
prerequisites: [swing-equation, power-flow]
links:
  - { to: swing-equation, type: derives-from, note: the equation being integrated }
  - { to: power-flow, type: derives-from, note: the power-angle relation }
  - { to: synchronous-machine, type: related }
  - { to: lyapunov-stability, type: generalises, note: energy functions for larger systems }
  - { to: protection, type: related, note: fast clearing }
  - { to: major-blackouts, type: explains }
equations: [critical-clearing-time, swing-equation-pu, power-transfer, equal-area-criterion, critical-clearing-angle]
problems: [critical-clearing]
labs: [fault-clearing]
---

## Story

A lightning stroke hits a transmission line. A short circuit, a fault, appears. For a fraction of a second the generators nearby can no longer deliver their power to the grid: the electrical power drops, the turbines keep pushing, and the rotors accelerate. Protection then opens the breakers and the line is cleared. Will the rotors fall back in step with the rest of the grid, or will they keep running ahead until the machine loses synchronism and has to be tripped?

That question is transient stability: the ability of the system to remain in synchronism after a large disturbance such as a fault or the loss of a line. It is usually decided in the first swing, within a second or two of the disturbance, before slower controls matter. <!-- verify: "first swing, typically 1-3 s" as the usual study window -->

In the 1920s and 1930s, as networks interconnected and lines got longer, the problem became practical, and engineers developed graphical and analytical methods to answer it. The equal-area criterion is the most elegant of them. Classic accounts were written by E. W. Kimbark and by Crary in the 1940s. <!-- verify: Selden B. Crary, Power System Stability, vol. 1 (1945) and vol. 2 (1947), Wiley; Kimbark, Power System Stability, vol. 1 (1948) -->

## Formalisation

The simplest case is one machine connected through a reactance to an infinite bus: a grid so large that its voltage and frequency are not changed by the machine. The power sent through the reactance depends on the angle between the machine's internal voltage and the grid:

:::equation power-transfer

with {{sym:reactance}} the total reactance and {{sym:loadAngle}} the angle, here the machine's rotor angle. The power is maximal at 90 degrees; call that maximum $P_\mathrm{max}$. In steady state the mechanical power $P_\mathrm{m}$ equals $P_\mathrm{e}$ at an angle $\delta_0$ below 90 degrees. The motion after a disturbance obeys the [[swing-equation]]:

:::equation swing-equation-pu
:::figure power-angle-curve

### The equal-area criterion

During a fault, $P_\mathrm{e}$ falls (to zero for a bolted three-phase fault at the machine terminals). Then $P_\mathrm{m} > P_\mathrm{e}$ and the rotor accelerates: the area between the line $P_\mathrm{m}$ and the fault curve measures the energy it gains. After the fault is cleared, $P_\mathrm{e}$ is back above $P_\mathrm{m}$ and the rotor decelerates, spending that energy. The system is stable on the first swing if the rotor stops before reaching the unstable point on the curve (the angle $\pi - \delta_0$, beyond which $P_\mathrm{e}$ falls again). Stated in terms of power and angle:

:::equation equal-area-criterion

:::proof Where the criterion comes from
Multiply the swing equation by $\mathrm{d}\delta/\mathrm{d}t$ and integrate with respect to time. Since $\dot\delta\,\ddot\delta = \tfrac12\,\mathrm{d}(\dot\delta^2)/\mathrm{d}t$, the left side gives the change of kinetic energy, proportional to $\tfrac12\dot\delta^2$, and the right side gives $\int (P_\mathrm{m} - P_\mathrm{e})\,\mathrm{d}\delta$. The rotor starts at rest with respect to the reference ($\dot\delta = 0$ at $\delta_0$) and, at the first swing's turning point $\delta_\mathrm{max}$, comes to rest again with $\dot\delta = 0$. The net energy change is zero, so $\int_{\delta_0}^{\delta_\mathrm{max}} (P_\mathrm{m} - P_\mathrm{e})\,\mathrm{d}\delta = 0$: the accelerating area (where $P_\mathrm{m} > P_\mathrm{e}$) equals the decelerating area. No time integration is needed.
:::

### The critical clearing angle and time

The longer the fault lasts, the larger the accelerating area. The limit is when the decelerating area available up to $\pi - \delta_0$ just equals it. The angle at which the fault must be cleared for this limit is the critical clearing angle. For the classic case of a fault with zero power transfer:

:::equation critical-clearing-angle

The corresponding critical clearing time is the time the rotor takes to reach that angle. In general it has no closed form and comes from a numerical simulation, but for a fault with zero transfer the acceleration is constant during the fault, and the swing equation integrates twice:

:::equation critical-clearing-time

Typical values show why speed matters: with inertia constants of a few seconds, critical clearing times come out in the range of 100 to 300 ms. Transmission protection is therefore designed to clear faults in about 100 to 150 ms (five to eight cycles on a 50 Hz grid), and often faster on the highest voltage levels. <!-- verify: typical fault clearing times 4-8 cycles / 80-150 ms on transmission; critical clearing time ranges quoted are indicative only -->

A larger inertia constant lengthens the critical clearing time. A heavily loaded machine, with a large $P_\mathrm{m}$ and therefore a large $\delta_0$, leaves less room to decelerate and shortens it.

## Lab

:::lab fault-clearing

## Toward the grid

Transient stability is one branch of the classification on [[stability-classification]]. The classical model used here, and when it is not enough, is discussed on [[machine-model-orders]].

Real networks have hundreds of machines, a fault that changes the network's topology, and controls that act during the swing (exciters and governors). Equal areas then no longer apply directly. The standard tool is time-domain numerical simulation: the swing equations of all machines, coupled to the network equations, are integrated step by step for the fault scenarios of interest, scanning the clearing time. Since the engineer wants to know the stability margin and not only the answer, direct methods based on [[lyapunov-stability|energy functions]] were developed to generalise the equal-area idea.

Loss of transient stability, cascading, is an ingredient of several large disturbances, see [[major-blackouts]]. Faster and more reliable fault clearing is the job of [[protection]]. The power flow before the fault, which fixes $\delta_0$, is computed with the methods of [[power-flow]]. The machine itself is described on the [[synchronous-machine]] page.

## Problems

:::problem critical-clearing

## Sources

- E. W. Kimbark, *Power System Stability*, vol. 1: *Elements of Stability Calculations*, Wiley, 1948.
- S. B. Crary, *Power System Stability*, vol. 1 and 2, Wiley, 1945 and 1947. <!-- verify: dates and titles -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994, chapter 13.
- P. M. Anderson, A. A. Fouad, *Power System Control and Stability*, Iowa State University Press, 1977.
- J. Machowski, J. W. Bialek, J. R. Bumby, *Power System Dynamics*, 2nd ed., Wiley, 2008.
- P. Kundur et al., "Definition and classification of power system stability", *IEEE Transactions on Power Systems*, 19(3), 2004.
