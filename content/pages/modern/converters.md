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
  - { to: grid-following, type: prerequisite-for, note: controlled as a current source }
  - { to: grid-forming, type: prerequisite-for, note: controlled as a voltage source }
  - { to: harmonics, type: related, note: switching harmonics and filters }
  - { to: facts, type: prerequisite-for, note: SVC, STATCOM, UPFC }
  - { to: park-transform, type: used-in, note: control in the dq frame }
  - { to: resonance, type: related, note: filters have resonances }
  - { to: model-order-reduction, type: related, note: the averaged model is a reduction }
  - { to: three-phase-systems, type: derives-from }
equations: [buck-converter, boost-converter, pwm-inverter-voltage, six-pulse-converter, dc-link-time-constant]
problems: [pwm-inverter-dc-link]
---

## Story

**Changing the form of electricity.** A power converter takes electric power in one form and delivers it in another: AC to DC (a *rectifier*), DC to AC (an *inverter*), DC to DC at another voltage, or AC to AC at another frequency. Until the 1950s this was done with rotating machines (a motor driving a generator) or mercury-arc valves. Today it is done with semiconductor switches (see [[power-semiconductors]]).

**Two families.** The difference is who decides when a switch turns off.

- **Line-commutated converters.** The switches are thyristors. They can be turned on by the gate but stop only when the current in them falls to zero, which the AC grid does by itself, because its voltage reverses. The converter needs a grid to work, and absorbs reactive power. It is robust and can be built for enormous power, which is why it dominated HVDC for decades.
- **Self-commutated (voltage-source) converters.** The switches are IGBTs or similar, which turn off on command. The converter can synthesise a voltage by itself, with any amplitude and phase within its limits, can work into a very weak grid or a dead one, and controls active and reactive power independently.

**Modulating a voltage.** A self-commutated converter produces its output by switching between a few voltage levels, very fast, and letting a filter smooth the result. The art is in choosing the switching instants, and the usual way is *pulse-width modulation* (PWM), explained below.

**Multilevel converters.** A two-level inverter switches the full DC voltage at each step, which gives large voltage jumps ($\mathrm{d}u/\mathrm{d}t$) and harmonics. A multilevel converter splits the voltage across several levels, so each step is smaller and the output is closer to a sine wave. The *modular multilevel converter* (MMC), proposed by Rainer Marquardt in 2003 <!-- verify: Marquardt, modular multilevel converter, 2003 -->, builds each arm out of many identical sub-modules, each with a capacitor, that can be inserted or bypassed; at the scale of hundreds of modules per arm, the output is nearly sinusoidal without a large filter. See [[hvdc]].

**A family of topologies.** In practice the choice follows the power and the voltage:

- *Two-level* three-phase bridges (six IGBTs) for everything up to a few megawatts at low voltage: solar inverters, battery inverters, the converters of most wind turbines, motor drives, chargers.
- *Three-level neutral-point-clamped* (NPC) bridges, which add a midpoint to the DC link, for medium voltage and large wind turbines, with half the voltage step per switching.
- *Modular multilevel* converters for HVDC and the largest STATCOMs.
- *DC/DC* stages in front of the inverter: a boost converter raises and regulates the voltage of a string of solar modules, a bidirectional one adapts a battery's voltage to the DC link.
- *Back-to-back* pairs (AC/DC/AC) that decouple two AC systems: a variable-speed wind generator from the 50 Hz grid, or two grids of different frequencies.

**The DC link.** Between the source and the inverter sits a capacitor, the *DC link*. It decouples the two sides: the source pushes power in, the inverter takes it out, and the capacitor's voltage shows the balance. If more comes in than goes out, the voltage rises; that is the signal on which the control acts. The capacitor stores remarkably little energy, a few milliseconds of rated power (see below): a converter on its own has almost no inertia, and any it shows must come from the source behind it.

## Formalisation

**The buck converter and the averaging idea.** The simplest converter lowers a DC voltage. A switch connects the input to an inductor for a fraction $D_\mathrm{c}$ of each period $T_\mathrm{sw}$, then the inductor current freewheels through a diode. In steady state, the inductor's average voltage is zero over a period (volt-second balance), and this gives the output as a simple fraction of the input:

:::equation buck-converter

:::figure fig-buck-converter

The converter is a switched, non-linear circuit, but, as seen from the output at frequencies far below $f_\mathrm{sw}$, it acts as a variable transformer with ratio $D_\mathrm{c}$, which is adjustable. This **averaged model** drops the switching details and keeps the slow dynamics. Formally, it moves the fast switching dynamics to an algebraic relation: the same step as in [[model-order-reduction]], with the fast part (the ripple at $f_\mathrm{sw}$) eliminated and the slow part kept. The model holds for frequencies up to about a tenth of the switching frequency <!-- verify: rule of thumb, averaged model valid up to about f_sw/10 -->.

**The boost converter.** Exchange the positions of the switch and the diode and the same cell raises the voltage instead of lowering it. While the switch is closed the inductor stores energy from the input; when it opens, the inductor's current is forced through the diode into the output, adding its voltage to the input's. The volt-second balance gives:

:::equation boost-converter

:::figure fig-boost-converter

This is the stage between a string of solar modules and the inverter: by varying $D_\mathrm{c}$ it moves the modules' operating voltage along their I–V curve, which is how the *maximum power point tracker* works (see [[photovoltaics]]), while the inverter holds the DC-link voltage.

**From a buck to an inverter.** A leg of an inverter is two switches in a half-bridge, one connecting the output to the positive DC rail and the other to the negative. If the duty cycle follows a sine wave, $D_\mathrm{c}(t) = \tfrac{1}{2}(1 + m_\mathrm{a}\sin\omega t)$, then the average output is a sine wave too. In sine–triangle PWM the duty cycle is found by comparing a sine reference of relative amplitude $m_\mathrm{a}$ with a triangular carrier at $f_\mathrm{sw}$. The result:

:::figure fig-three-phase-bridge

:::equation pwm-inverter-voltage

The fundamental peak is proportional to the modulation index and to half of the DC voltage $U_\mathrm{dc}$. The index is at most 1 in the linear range, which fixes the **DC-link voltage** needed for a given AC voltage: a three-phase 400 V (line-to-line, RMS) grid needs a DC link of about 650 V with plain sine–triangle PWM, since the peak per phase is $400\sqrt{2/3} \approx 327$ V and $U_\mathrm{dc} \ge 2\cdot 327 = 653$ V. Adding a third harmonic to the reference, or using space-vector modulation, gains about 15 %. This is the reasoning of the problem below.

**Harmonics and filters.** The switched output contains, besides the fundamental, harmonics around multiples of the switching frequency, and the converter feeds them to the grid unless it is filtered. An inductor (L filter) is the simplest remedy; an LCL filter (inductor, capacitor, inductor) attenuates faster, 60 dB per decade instead of 20 <!-- verify: LCL filter roll-off of 60 dB/decade versus 20 dB/decade for an L filter -->, with smaller components. But an LC filter has a **resonance**, at $1/(2\pi\sqrt{LC})$ (see [[resonance]]), which the converter's control can excite. Hence damping, either passive (a resistor) or active (in the control). Grid codes limit the harmonic content (the total harmonic distortion, THD, of the current to a few per cent) <!-- verify: typical THD limit of 5 % in grid codes, IEEE 519 / IEC 61000 series -->.

**Line-commutated converters: the six-pulse bridge.** A three-phase thyristor bridge connects the DC side, for each sixth of a cycle, to the largest line-to-line voltage of the AC side. Its average DC voltage with the thyristors fired after a delay angle $\alpha_\mathrm{f}$ is:

:::equation six-pulse-converter

At $\alpha_\mathrm{f}=0$ (a diode bridge) the DC voltage is $1.35\,U_\mathrm{L}$. Increasing the delay lowers the voltage, and beyond 90° the average voltage becomes negative while the current keeps its sign: the power flows from DC to AC, and the bridge inverts. The model neglects the *commutation overlap*: the current does not pass instantly from one thyristor to the next, because the grid's inductance opposes it, and this reduces the voltage and forces the converter to draw reactive power, about half of its active power or more at normal angles <!-- verify: a LCC consumes reactive power equal to about 50–60 % of its active power -->. The bridge also injects current harmonics of order $6k\pm1$ on the AC side and voltage harmonics of order $6k$ on the DC side, which large stations suppress with twelve-pulse arrangements (two bridges fed by transformers with a 30° phase shift) and filters.

**Anatomy of a grid-connected converter.** Put together, a converter connected to the grid has three parts, drawn below from the thesis by F. Kelada: the DC source with its capacitor, the switching bridge with its filter (an inductor, a capacitor, then the transformer or the line), and the control, which measures currents and voltages, expresses them in the rotating frame of the [[park-transform]], and sends modulation signals back to the bridge through the PWM. In the dq frame the averaged bridge is simple: on the AC side it makes the voltage $m\,U_\mathrm{dc}/2$ that the modulation asks for, and on the DC side it draws the current that balances the power, $i_\mathrm{dc} = \tfrac{3}{4}(m_d i_d + m_q i_q)$ for a two-level bridge with the amplitude-invariant transform, which is the power balance {{eq:dq-active-power}} divided by $U_\mathrm{dc}$.

:::figure thesis-vsc-generic

The figure leaves one block undefined: the control, and in particular the angle θ that it gives to the transforms. Where that angle comes from is the difference between a [[grid-following]] converter (measured from the grid by a phase-locked loop) and a [[grid-forming]] one (produced by the converter itself from a power balance).

**The DC link as an energy buffer.** The energy in the capacitor, expressed like the inertia constant of a machine in seconds of rated power, is:

:::equation dc-link-time-constant

A few milliseconds, against several seconds for a synchronous machine's rotor. The DC-link voltage must therefore be controlled continuously, either by the inverter (the usual choice in a grid-following solar inverter, which exports whatever arrives) or by the source side (a battery's DC/DC stage, with the inverter in grid-forming mode). The thesis compared a detailed model of the source (PV or battery with its boost stage) with a simple first-order lag on the DC current, and found that, with the time constant chosen well, the two give practically the same response to irradiance and load steps; the simple model is enough for grid studies.

**What the grid study sees.** A grid-connected converter has layers of dynamics: switching (microseconds), the current control loop (about a millisecond), the DC-link voltage or power control (tens of milliseconds), the synchronisation loop with the grid (tens of milliseconds to a second), and the outer power or frequency control. In an electromagnetic-transient (EMT) study the switching can be replaced by the averaged model and the inner loops kept; in an RMS (phasor) stability study the faster loops are also eliminated and the converter appears as a controlled current source, with limits, following the grid angle through its synchronisation loop (see [[grid-following-forming]]). In both cases, the averaged model is used because switching at 2 kHz and a time step of 100 µs do not go together.

:::figure thesis-dynamics-timescales

The figure shows why these layers matter to the grid: the converter's outer loops, PLL and DC-side dynamics now sit in the same range, tens of milliseconds to a second, as the excitation, stabilisers and swing of synchronous machines, while its inner loops overlap with the network's own electromagnetic transients. That overlap is the origin of [[converter-driven-stability]]; the switching harmonics and the filter resonances at the left end are the subject of [[harmonics]].

## Toward the grid

**The converter is the interface.** Almost everything that is new on the grid connects through one: [[hvdc]] links, [[wind-power]], [[photovoltaics]], [[battery-storage]], and loads such as drives and electric-vehicle chargers. What they do for the grid is not a property of the machine behind them but of the converter's **control**: the same hardware can follow the grid voltage or form it. That is the subject of [[grid-following]] and [[grid-forming]] (compared on [[grid-following-forming]]), and the origin of the stability questions of [[converter-driven-stability]]. Converters also serve the grid directly, without any source behind them: the static compensators and power-flow controllers of [[facts]].

**Limits.** A converter's current is limited by its switches, to about its rating or slightly more. During a fault it cannot supply the very large currents of a synchronous machine, so protections that rely on high fault currents have to be reconsidered, see [[protection]].

## Problems

:::problem pwm-inverter-dc-link

## Sources

- N. Mohan, T. M. Undeland, W. P. Robbins, *Power Electronics: Converters, Applications and Design*, Wiley, 3rd ed., 2003.
- D. G. Holmes, T. A. Lipo, *Pulse Width Modulation for Power Converters*, IEEE Press / Wiley, 2003.
- J. Arrillaga, Y. H. Liu, N. R. Watson, N. J. Murray, *Self-Commutating Converters for High Power Applications*, Wiley, 2009.
- A. Lesnicar, R. Marquardt, "An innovative modular multilevel converter topology suitable for a wide power range", IEEE Power Tech Conference, Bologna, 2003.
- E. W. Kimbark, *Direct Current Transmission*, Vol. 1, Wiley, 1971.
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (converter model, DC-source modelling, time scales; figures reproduced from it).
- S. Bacha, I. Munteanu, A. I. Bratcu, *Power Electronic Converters Modeling and Control*, Springer, 2014.
