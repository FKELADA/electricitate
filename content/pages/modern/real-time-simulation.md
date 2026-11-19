---
title: "Real-time simulation and hardware in the loop"
type: method
part: modern
summary: "A real-time simulator computes the grid at the pace of the clock on the wall: every step must be finished before the next one is due. That lets real equipment, a protection relay or a converter's controller, be connected to a simulated grid and tested as if it were on the real one."
prerequisites: [emt-vs-rms, protection]
links:
  - { to: dommel-emt-method, type: derives-from, note: the fixed-step companion models it runs }
  - { to: digital-twins, type: related }
  - { to: protection, type: used-in, note: testing relays and converter controllers }
  - { to: emt-vs-rms, type: derives-from, note: real time almost always means EMT }
  - { to: time-domain-simulation, type: derives-from }
  - { to: converters, type: used-in, note: controller and power hardware in the loop }
  - { to: hvdc, type: used-in, note: control replicas of HVDC links }
  - { to: digital-substation, type: related, note: sampled values and GOOSE messages feed relays }
  - { to: grid-forming, type: used-in, note: testing converter controls before commissioning }
  - { to: grid-following, type: used-in }
  - { to: converter-driven-stability, type: related, note: where hardware tests catch interactions }
  - { to: simulation-case-study, type: related }
  - { to: pmu-wams, type: related, note: PMUs under test }
  - { to: grid-cybersecurity, type: related, note: test beds for attacks on control systems }
equations: [time-step-count, companion-inductor]
problems: [real-time-step-budget]
---

## Story

**A grid on a shelf.** Before a relay is installed in a substation, or a converter's controller on an offshore platform, someone has to be sure that it will do the right thing during a fault. Testing on the real grid is out of the question, and faults are not on demand. The older answer was a physical model: the *transient network analyser*, a room of scaled inductors, capacitors and switches, built from the 1930s, on which relays and controllers could be tried. <!-- verify: transient network analysers (TNA), analogue scale models of power systems used from the 1930s to the 1990s --> It was accurate and expensive, and each new network meant a new set of wires.

**A digital replacement.** The digital version had to compute fast enough to replace the physical model: a step of tens of microseconds of grid time computed within those tens of microseconds. The first commercial real-time digital simulator, the RTDS, was developed at the Manitoba HVDC Research Centre in Winnipeg and appeared in the early 1990s <!-- verify: RTDS developed at the Manitoba HVDC Research Centre, first units around 1989–1993, RTDS Technologies founded 1994 --> for the design of HVDC controls (see [[hvdc]]), whose fast and complicated controls had no other safe test. Other vendors followed, such as OPAL-RT, founded in Montreal in 1997, and Typhoon HIL, founded in 2008, which focuses on power electronics. <!-- verify: OPAL-RT (1997, Montreal), Typhoon HIL (2008), other vendors exist --> Over the years the processors have become faster, so that a bigger network fits in the same step, and programmable logic chips (FPGA) have given steps of a microsecond or below, the scale of a converter's own switching.

**Why now.** The wider use is recent, and it follows [[converter-driven-stability]]. A converter's behaviour is set by software that the owner's engineers wrote, and only partly known to the grid operator. Its interactions with the grid cannot be tested one by one on the real system. A real-time simulator running an EMT model ([[emt-vs-rms]]) of the surrounding grid, connected to the real controller, is the closest test to the real thing before it is switched on.

## Formalisation

**Fixed step and a hard deadline.** An offline simulation can take longer on a hard step, to iterate or to cut the step, and nobody notices. A real-time one cannot. It uses a fixed step {{sym:duration}} and must finish all its computations in at most that much wall-clock time, step after step. With {{eq:time-step-count}}, a test of a given length takes {{sym:simulationStepCount}} steps, each with the same deadline: a step of 50 µs is 20 000 per second. If a step is late, the simulation falls behind the clock, and the device under test sees a grid that no longer corresponds to its own time. This is an *overrun*, and the simulator has to flag it as a failure of the test, not hide it.

:::figure fig-real-time-step

**What runs inside.** The same companion models as in an offline EMT program ([[dommel-emt-method]]): every inductance and capacitance replaced by a resistance and a current source updated each step, as in {{eq:companion-inductor}}, and a network solved as linear algebraic equations. The model must be shaped for the deadline. A **transmission line** helps: a travelling wave takes some time to cross it, longer than a step on a line of a few tens of kilometres, so that its two ends can be computed independently. The network is cut at such lines into subsystems that run on separate processor cores, in parallel. The model must also have a constant matrix, as far as possible: a change of topology means a new factorisation, which has to fit in the step. <!-- verify: line propagation delay used to decouple subnetworks across processor cores in real-time simulators --> Converters with their individual switching are the difficult part: a switching that happens between two steps must be rounded to a step, which introduces errors unless the step is very short or the switching is interpolated. This is where FPGA solvers, with steps below a microsecond or a few microseconds, are used. <!-- verify: FPGA-based solvers with steps from about 250 ns to 2 µs for power electronics -->

**Hardware in the loop (HIL).** A real device is placed in the loop with the simulated grid. The simulator computes voltages and currents that the device would see; they are converted to analogue signals (D/A), the device reacts, its outputs (trip commands, switching signals, measured currents) are read back (A/D) and fed into the model for the next step.

:::figure fig-hil-loop

Two kinds exist, and they differ in how much power is involved.

- **Controller HIL (CHIL).** Only signals pass between the simulator and the device: low-voltage measurements in, gate signals or references out. This is the usual way to test a controller, a protection relay (secondary voltages and currents of a few volts or amperes at most) or a plant controller. The device is the real hardware, the software of the real product.
- **Power HIL (PHIL).** The power stage of the device, a converter, a battery or a motor, is connected too, through a **power amplifier** that reproduces the simulated voltage at the device's terminals at the real power, and measures the current. The amplifier replaces the simulated network at the interface. It has a bandwidth and a delay of its own, and the loop made up of the amplifier and the simulated impedance can itself become unstable, depending on the interface algorithm and on the ratio between the impedance of the simulated side and of the device. <!-- verify: Ren, Steurer, Baldwin, IEEE Trans. Industry Applications 44(4), 2008, interface algorithms and stability of PHIL -->

**Delays.** Every step of the loop adds delay: at least one step (the value computed in step $k$ is applied at step $k+1$), plus the converters and the amplifier. A delay is a phase lag, and the lag grows with frequency: a delay of 50 µs is 0.9° at 50 Hz but 18° at 1 kHz, and a converter's current loop has a bandwidth of that order. A test bench with a delay comparable to that of the real world is a faithful one; with too long a delay it can introduce an instability that the real grid would not have, or hide one that it would.

## Orders of magnitude

Steps of 10 to 100 µs for a processor-based EMT simulation, a microsecond or less for FPGA models of converters. <!-- verify: indicative step sizes --> A loop delay of one or two steps, 50 to 150 µs at 50 µs. Models of the order of hundreds of nodes per simulator rack, or more with several cores, beyond which the model is reduced or the network equivalenced ([[model-order-reduction]]). A converter controller test lasts seconds to minutes of simulated time, a protection test a few hundred milliseconds per case, and a test campaign thousands of such cases, which can be scripted.

## Toward the grid

**Protection.** A relay decides in one or two cycles whether to trip ([[protection]]). With a real-time simulator, a relay is tested with the real fault currents of the network in which it will be installed, including the DC offset ([[emt-vs-rms]]) and the saturation of current transformers, on thousands of fault locations, types and resistances, and with the actual network that the relay protects, not a textbook one. Digital substations ([[digital-substation]]) can feed a relay over the network by *sampled values* and *GOOSE* messages (IEC 61850), so that the test bench sends digital messages instead of analogue signals.

**Converter controls and HVDC replicas.** The controls and protection of an HVDC link are a complex piece of software and hardware, and they are specific to each link. A manufacturer builds a replica of them to be tested against a real-time model of the network. Several operators keep a replica of the control and protection systems of the links they own, connected to a real-time simulator, to study interactions with the surrounding grid, to test a change of software before it goes on site, to train operators, and to analyse an incident. <!-- verify: that TSOs keep control and protection replicas of their HVDC links (for example RTE, Statnett, National Grid, TenneT); replicas supplied by the manufacturer to the owner --> The same applies to grid-forming and grid-following controllers ([[grid-forming]], [[grid-following]]) of large batteries and wind or solar plants: verifying a plant's control in a model of the weak part of the grid where it will be connected is an increasingly usual part of the connection process, and the grid's operator may ask for it.

**Digital twins.** A real-time simulator of a part of the grid, fed with measurements from the substation or from PMUs ([[pmu-wams]]), is one form of a [[digital-twins|digital twin]]: a model that runs alongside the real system and that can be used to test a decision on the replica before applying it to the original. Today, most such twins are offline or near real time, and fewer than the name suggests are connected to the control room. <!-- verify: state of digital twins of grids in operation, see digital-twins page -->

**Limits.** A real-time test is no better than the model in it: the grid, its parameters, and the device's own model if the device is simulated. It cannot find what the model leaves out (a resonance that was not modelled, a neighbour that was not represented). The manufacturer's model of a converter may be a black box with a fixed time step of its own. And the loop's delays and the amplifier of a PHIL setup can themselves limit what the test can say.

## Problems

:::problem real-time-step-budget

## Sources

- M. O. Faruque et al., "Real-time simulation technologies for power systems design, testing, and analysis", *IEEE Power and Energy Technology Systems Journal*, 2(2), 2015. <!-- verify: authors, title, volume and year -->
- W. Ren, M. Steurer, T. L. Baldwin, "Improve the stability and the accuracy of power hardware-in-the-loop simulation by selecting appropriate interface algorithms", *IEEE Transactions on Industry Applications*, 44(4), 2008. <!-- verify: title, volume and year -->
- H. W. Dommel, "Digital computer solution of electromagnetic transients in single and multiphase networks", *IEEE Transactions on Power Apparatus and Systems*, PAS-88(4), 1969.
- N. Watson, J. Arrillaga, *Power Systems Electromagnetic Transients Simulation*, IET, 2003.
- IEC 61850, *Communication networks and systems for power utility automation* (sampled values, GOOSE).
