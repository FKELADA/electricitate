---
title: Rectifiers, inverters and PWM
type: device
part: modern
summary: "Converters turn AC into DC and back by switching. Averaging a fast-switching circuit gives a simple model, the one that grid studies use."
prerequisites: [power-semiconductors, inductance]
links:
  - { to: power-semiconductors, type: derives-from }
  - { to: inductance, type: derives-from, note: inductors average the switched voltage }
  - { to: hvdc, type: prerequisite-for }
  - { to: wind-power, type: prerequisite-for }
  - { to: photovoltaics, type: prerequisite-for }
  - { to: battery-storage, type: prerequisite-for }
  - { to: grid-following-forming, type: prerequisite-for }
  - { to: resonance, type: related, note: filters have resonances }
  - { to: model-order-reduction, type: related, note: the averaged model is a reduction }
  - { to: three-phase-systems, type: derives-from }
equations: [buck-converter, pwm-inverter-voltage, six-pulse-converter]
problems: [pwm-inverter-dc-link]
---

## Story

**Changing the form of electricity.** A power converter takes electric power in one form and delivers it in another: AC to DC (a *rectifier*), DC to AC (an *inverter*), DC to DC at another voltage, or AC to AC at another frequency. Until the 1950s this was done with rotating machines (a motor driving a generator) or mercury-arc valves. Today it is done with semiconductor switches (see [[power-semiconductors]]).

**Two families.** The difference is who decides when a switch turns off.

- **Line-commutated converters.** The switches are thyristors. They can be turned on by the gate but stop only when the current in them falls to zero, which the AC grid does by itself, because its voltage reverses. The converter needs a grid to work, and absorbs reactive power. It is robust and can be built for enormous power, which is why it dominated HVDC for decades.
- **Self-commutated (voltage-source) converters.** The switches are IGBTs or similar, which turn off on command. The converter can synthesise a voltage by itself, with any amplitude and phase within its limits, can work into a very weak grid or a dead one, and controls active and reactive power independently.

**Modulating a voltage.** A self-commutated converter produces its output by switching between a few voltage levels, very fast, and letting a filter smooth the result. The art is in choosing the switching instants, and the usual way is *pulse-width modulation* (PWM), explained below.

**Multilevel converters.** A two-level inverter switches the full DC voltage at each step, which gives large voltage jumps ($\mathrm{d}u/\mathrm{d}t$) and harmonics. A multilevel converter splits the voltage across several levels, so each step is smaller and the output is closer to a sine wave. The *modular multilevel converter* (MMC), proposed by Rainer Marquardt in 2003 <!-- verify: Marquardt, modular multilevel converter, 2003 -->, builds each arm out of many identical sub-modules, each with a capacitor, that can be inserted or bypassed; at the scale of hundreds of modules per arm, the output is nearly sinusoidal without a large filter. See [[hvdc]].

## Formalisation

**The buck converter and the averaging idea.** The simplest converter lowers a DC voltage. A switch connects the input to an inductor for a fraction $D_\mathrm{c}$ of each period $T_\mathrm{sw}$, then the inductor current freewheels through a diode. In steady state, the inductor's average voltage is zero over a period (volt-second balance), and this gives the output as a simple fraction of the input:

:::equation buck-converter

:::figure fig-buck-converter

The converter is a switched, non-linear circuit, but, as seen from the output at frequencies far below $f_\mathrm{sw}$, it acts as a variable transformer with ratio $D_\mathrm{c}$, which is adjustable. This **averaged model** drops the switching details and keeps the slow dynamics. Formally, it moves the fast switching dynamics to an algebraic relation: the same step as in [[model-order-reduction]], with the fast part (the ripple at $f_\mathrm{sw}$) eliminated and the slow part kept. The model holds for frequencies up to about a tenth of the switching frequency <!-- verify: rule of thumb, averaged model valid up to about f_sw/10 -->.

**From a buck to an inverter.** A leg of an inverter is two switches in a half-bridge, one connecting the output to the positive DC rail and the other to the negative. If the duty cycle follows a sine wave, $D_\mathrm{c}(t) = \tfrac{1}{2}(1 + m_\mathrm{a}\sin\omega t)$, then the average output is a sine wave too. In sine–triangle PWM the duty cycle is found by comparing a sine reference of relative amplitude $m_\mathrm{a}$ with a triangular carrier at $f_\mathrm{sw}$. The result:

:::figure fig-three-phase-bridge

:::equation pwm-inverter-voltage

The fundamental peak is proportional to the modulation index and to half of the DC voltage $U_\mathrm{dc}$. The index is at most 1 in the linear range, which fixes the **DC-link voltage** needed for a given AC voltage: a three-phase 400 V (line-to-line, RMS) grid needs a DC link of about 650 V with plain sine–triangle PWM, since the peak per phase is $400\sqrt{2/3} \approx 327$ V and $U_\mathrm{dc} \ge 2\cdot 327 = 653$ V. Adding a third harmonic to the reference, or using space-vector modulation, gains about 15 %. This is the reasoning of the problem below.

**Harmonics and filters.** The switched output contains, besides the fundamental, harmonics around multiples of the switching frequency, and the converter feeds them to the grid unless it is filtered. An inductor (L filter) is the simplest remedy; an LCL filter (inductor, capacitor, inductor) attenuates faster, 60 dB per decade instead of 20 <!-- verify: LCL filter roll-off of 60 dB/decade versus 20 dB/decade for an L filter -->, with smaller components. But an LC filter has a **resonance**, at $1/(2\pi\sqrt{LC})$ (see [[resonance]]), which the converter's control can excite. Hence damping, either passive (a resistor) or active (in the control). Grid codes limit the harmonic content (the total harmonic distortion, THD, of the current to a few per cent) <!-- verify: typical THD limit of 5 % in grid codes, IEEE 519 / IEC 61000 series -->.

**Line-commutated converters: the six-pulse bridge.** A three-phase thyristor bridge connects the DC side, for each sixth of a cycle, to the largest line-to-line voltage of the AC side. Its average DC voltage with the thyristors fired after a delay angle $\alpha_\mathrm{f}$ is:

:::equation six-pulse-converter

At $\alpha_\mathrm{f}=0$ (a diode bridge) the DC voltage is $1.35\,U_\mathrm{L}$. Increasing the delay lowers the voltage, and beyond 90° the average voltage becomes negative while the current keeps its sign: the power flows from DC to AC, and the bridge inverts. The model neglects the *commutation overlap*: the current does not pass instantly from one thyristor to the next, because the grid's inductance opposes it, and this reduces the voltage and forces the converter to draw reactive power, about half of its active power or more at normal angles <!-- verify: a LCC consumes reactive power equal to about 50–60 % of its active power -->. The bridge also injects current harmonics of order $6k\pm1$ on the AC side and voltage harmonics of order $6k$ on the DC side, which large stations suppress with twelve-pulse arrangements (two bridges fed by transformers with a 30° phase shift) and filters.

**What the grid study sees.** A grid-connected converter has layers of dynamics: switching (microseconds), the current control loop (about a millisecond), the DC-link voltage or power control (tens of milliseconds), the synchronisation loop with the grid (tens of milliseconds to a second), and the outer power or frequency control. In an electromagnetic-transient (EMT) study the switching can be replaced by the averaged model and the inner loops kept; in an RMS (phasor) stability study the faster loops are also eliminated and the converter appears as a controlled current source, with limits, following the grid angle through its synchronisation loop (see [[grid-following-forming]]). In both cases, the averaged model is used because switching at 2 kHz and a time step of 100 µs do not go together.

## Toward the grid

**The converter is the interface.** Almost everything that is new on the grid connects through one: [[hvdc]] links, [[wind-power]], [[photovoltaics]], [[battery-storage]], and loads such as drives and electric-vehicle chargers. What they do for the grid is not a property of the machine behind them but of the converter's **control**: the same hardware can follow the grid voltage or form it. That is the subject of [[grid-following-forming]], and the origin of the stability questions of [[converter-driven-stability]].

**Limits.** A converter's current is limited by its switches, to about its rating or slightly more. During a fault it cannot supply the very large currents of a synchronous machine, so protections that rely on high fault currents have to be reconsidered, see [[protection]].

## Problems

:::problem pwm-inverter-dc-link

## Sources

- N. Mohan, T. M. Undeland, W. P. Robbins, *Power Electronics: Converters, Applications and Design*, Wiley, 3rd ed., 2003.
- D. G. Holmes, T. A. Lipo, *Pulse Width Modulation for Power Converters*, IEEE Press / Wiley, 2003.
- J. Arrillaga, Y. H. Liu, N. R. Watson, N. J. Murray, *Self-Commutating Converters for High Power Applications*, Wiley, 2009.
- A. Lesnicar, R. Marquardt, "An innovative modular multilevel converter topology suitable for a wide power range", IEEE Power Tech Conference, Bologna, 2003.
- E. W. Kimbark, *Direct Current Transmission*, Vol. 1, Wiley, 1971.
