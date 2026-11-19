---
title: "Numerical integration: Euler, Runge–Kutta, trapezoidal and stiffness"
type: method
part: modern
summary: "A simulation replaces a differential equation by a recipe that steps from one instant to the next. The recipe decides how accurate the answer is and, above all, whether it stays stable: forward Euler blows up on a decaying mode if the step exceeds twice its time constant, while the trapezoidal rule never does."
prerequisites: [rl-circuit, small-signal-stability]
links:
  - { to: rl-circuit, type: derives-from, note: test case with a known solution }
  - { to: small-signal-stability, type: related, note: eigenvalues decide stiffness and stable step sizes }
  - { to: modal-analysis, type: related }
  - { to: leonhard-euler, type: derives-from, note: the first method bears his name }
  - { to: rlc-circuit, type: related, note: a second test case, with oscillating modes }
  - { to: time-domain-simulation, type: prerequisite-for }
  - { to: dommel-emt-method, type: prerequisite-for, note: the trapezoidal rule applied to L and C }
  - { to: lyapunov-stability, type: related, note: the stability of the equation is not that of the method }
equations: [forward-euler, backward-euler, trapezoidal-rule, runge-kutta-4, euler-stability-limit, rl-step-response]
problems: [euler-stable-step]
---

## Story

**Why a recipe.** Most differential equations of a power system have no closed-form solution. The RL circuit is the exception, and the reason it is a good test case: its answer, {{eq:rl-step-response}}, is known exactly, so every numerical method can be compared with it (see [[rl-circuit]]). A numerical method gives up continuous time. It chooses a **step** {{sym:timeStep}}, computes the state at $t_1 = h$, then at $t_2 = 2h$, and so on, each value from the previous ones.

**A short history.** The simplest recipe is due to Leonhard Euler, who described it in his *Institutionum calculi integralis* of 1768 <!-- verify: Euler's tangent method, Institutionum calculi integralis, vol. 1, 1768 --> (see [[leonhard-euler]]). Carl Runge and Martin Kutta gave the first families of higher-order methods around 1900 <!-- verify: Runge 1895 (Mathematische Annalen), Heun 1900, Kutta 1901 (Zeitschrift für Mathematik und Physik) -->. The trapezoidal rule is the oldest quadrature rule of all; applied to differential equations it is known in the numerical solution of heat-flow problems as the Crank–Nicolson scheme, from 1947 <!-- verify: Crank and Nicolson, 1947, Proc. Cambridge Philos. Soc. -->. In the 1950s, chemists met equations whose solutions needed absurdly small steps, and Curtiss and Hirschfelder called them **stiff** <!-- verify: Curtiss and Hirschfelder, "Integration of stiff equations", PNAS 1952 -->. Germund Dahlquist gave the problem its theory in 1963, with the concept of A-stability <!-- checked (fact-check): Dahlquist 1963, BIT 3, "A special stability problem for linear multistep methods" -->.

## Formalisation

**Three one-step recipes.** For $\mathrm{d}\mathbf{x}/\mathrm{d}t = \mathbf{f}(\mathbf{x})$, with {{sym:stateVector_n}} the value at step $n$:

:::equation forward-euler

:::equation backward-euler

:::equation trapezoidal-rule

Forward Euler follows the tangent at the start of the step; backward Euler, the tangent at the end; the trapezoidal rule, the average of the two, which is the area of a trapezoid under $\mathbf{f}$. The last two are **implicit**: the unknown {{sym:stateVector_n1}} is on both sides, so each step solves an equation. For a linear system it is one linear solve; for a non-linear one it takes a Newton iteration. Forward Euler is **explicit**, with no equation to solve, and that is its attraction.

:::proof Where the trapezoid comes from
Integrate $\mathrm{d}\mathbf{x}/\mathrm{d}t = \mathbf{f}$ exactly over one step: $\mathbf{x}_{n+1} = \mathbf{x}_n + \int_{t_n}^{t_{n+1}} \mathbf{f}\,\mathrm{d}t$. Approximating $\mathbf{f}$ by its value at the left end gives the forward Euler rule; by its value at the right end, backward Euler; by the straight line between the two ends, the trapezoid area $\tfrac{h}{2}(\mathbf{f}_n + \mathbf{f}_{n+1})$. The line is a better fit than a constant, which is why the error is one order smaller.
:::

**Runge–Kutta.** Explicit methods can gain accuracy by evaluating $\mathbf{f}$ several times per step. The classical fourth-order method does so four times, at the start, twice in the middle and at the end, and averages with weights 1, 2, 2, 1:

:::equation runge-kutta-4

**Accuracy.** After one step the **local error** of forward and backward Euler is of order $h^2$; that of the trapezoidal rule, $h^3$; that of RK4, $h^5$. Errors accumulate over $T/h$ steps, so the **global error** is one order lower: $h$, $h^2$ and $h^4$. Take the RL decay, $\mathrm{d}i/\mathrm{d}t = -i/\tau$, with $i_0 = 1$ and a step of $0.5\,\tau$. At $t = \tau$ the exact value is $e^{-1} = 0.3679$. Forward Euler gives $0.5^2 = 0.2500$, backward Euler $(1/1.5)^2 = 0.4444$, the trapezoidal rule $0.6^2 = 0.3600$ and RK4 $0.3682$. Halving the step again reduces the error of the first two by about two, that of the trapezoidal rule by four.

:::figure fig-euler-vs-trapezoid

**Stability: the real question.** Accuracy says how fast the error shrinks as $h$ goes to zero; stability says what happens at a *given* step. Apply forward Euler to the decay: each step multiplies the current by $1 - h/\tau$, so the numerical solution decays only if $|1 - h/\tau| < 1$:

:::equation euler-stability-limit

Above it, the current alternates in sign and grows: a perfectly stable circuit gives an unstable simulation. The trapezoidal rule multiplies by $(1 - h/2\tau)/(1 + h/2\tau)$ and backward Euler by $1/(1 + h/\tau)$, whose magnitudes are below one for every positive $h$: they are **A-stable**, stable whenever the true solution is. RK4's limit is $h \approx 2.79\,\tau$ <!-- verify: RK4 stability interval on the negative real axis, about −2.785 (Hairer, Nørsett, Wanner) -->, only a little better.

:::figure fig-amplification-factor

**Stiffness.** A system with a fast mode of time constant $\tau_\mathrm{f}$ and a slow one $\tau_\mathrm{s}$ is **stiff** when $\tau_\mathrm{s} \gg \tau_\mathrm{f}$. The fast mode dies out in a few $\tau_\mathrm{f}$ and is then invisible, but an explicit method must still keep $h < 2\tau_\mathrm{f}$ to survive, so it crawls through a long slow phase at a tiny step. In general the limit is set by the eigenvalue of largest magnitude of the linearised system ([[modal-analysis]]): $h < 2/|\lambda|_\mathrm{max}$ on the real axis, as in {{eq:euler-stability-limit}} with $\tau = 1/|\lambda|$. An implicit A-stable method lets the step follow the *slow* mode and what the user wants to see. A power system is very stiff: a rotor's swing takes a second, a stator or line transient a millisecond.

**Not all A-stable methods are equal.** For a very large step, backward Euler multiplies by nearly zero (**L-stable**): the unresolved fast mode is wiped out. The trapezoidal rule multiplies by nearly −1: it keeps the unresolved mode alive with alternating sign, a **numerical oscillation**. Dahlquist also proved that no A-stable multistep method has an order above two, and that the trapezoidal rule is the best of that order <!-- checked (fact-check): Dahlquist's second barrier (1963): A-stable linear multistep methods have order at most 2; trapezoidal rule has the smallest error constant -->. The consequences for circuits are the subject of [[dommel-emt-method]].

## Orders of magnitude

An EMT program steps at 10 to 100 µs, the shortest time constants of the network; a phasor (RMS) program at 5 to 10 ms, with the network's fast dynamics removed from the model. <!-- verify: typical steps, EMT 10–100 µs; RMS 5–10 ms or a quarter cycle --> For a 100 mH reactor with 10 Ω, $\tau = 10$ ms and forward Euler's limit is 20 ms. In a system with a 1 ms and a 1 s mode, explicit methods need steps below 2 ms to cover 1 s: 500 steps where a few dozen would do.

## Toward the grid

**Methods in use.** Phasor simulators for stability studies have long favoured the implicit trapezoidal rule, with the network equations solved together with the dynamics or in alternation; explicit Runge–Kutta variants remain in use when stiffness is moderate. <!-- verify: trapezoidal rule as the standard implicit method in power-system stability programs (Dommel and Sato 1972; Stott 1979) --> EMT programs use the trapezoidal rule almost exclusively, for its A-stability and its simple companion form ([[dommel-emt-method]]), with remedies against its oscillations. The overall loop is described in [[time-domain-simulation]], the equations being solved in [[dae-power-system-model]].

**Methods against methods.** A simulation hides the eigenvalues; a linearised model shows them ([[small-signal-stability]], [[lyapunov-stability]]). The two views check each other: the eigenvalue of largest magnitude tells which step an explicit method needs, and an unstable simulation at a small step reveals an unstable mode of the model, not of the method.

## Problems

:::problem euler-stable-step

## Sources

- E. Hairer, S. P. Nørsett, G. Wanner, *Solving Ordinary Differential Equations I: Nonstiff Problems*, Springer, 2nd ed., 1993.
- E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, Springer, 2nd ed., 1996.
- J. C. Butcher, *Numerical Methods for Ordinary Differential Equations*, Wiley, 3rd ed., 2016.
- G. Dahlquist, "A special stability problem for linear multistep methods", *BIT Numerical Mathematics* 3, 1963.
- C. F. Curtiss, J. O. Hirschfelder, "Integration of stiff equations", *Proceedings of the National Academy of Sciences* 38, 1952.
- L. Euler, *Institutionum calculi integralis*, vol. 1, St Petersburg, 1768.
- B. Stott, "Power system dynamic response calculations", *Proceedings of the IEEE* 67(2), 1979.
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065
