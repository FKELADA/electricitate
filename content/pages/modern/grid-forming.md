---
title: Grid-forming converters
type: concept
part: modern
summary: "A grid-forming converter makes its own voltage, with its own frequency and angle, and lets the current follow. Droop, virtual synchronous machines, virtual oscillators and matching control are four ways of setting that angle, and they can all be tuned to behave alike."
prerequisites: [converters, swing-equation, grid-following]
links:
  - { to: converters, type: derives-from, note: the same power stage, controlled as a voltage source }
  - { to: swing-equation, type: derives-from, note: every grid-forming law can be written in its form }
  - { to: excitation-and-governors, type: derives-from, note: droop, as in a governor }
  - { to: grid-following-forming, type: special-case-of, note: one of the two modes }
  - { to: grid-following, type: related, note: the other mode }
  - { to: synchronous-machine, type: related, note: the behaviour it imitates }
  - { to: low-inertia-grids, type: used-in, note: where it matters most }
  - { to: converter-driven-stability, type: related }
  - { to: frequency-stability, type: related }
  - { to: battery-storage, type: used-in }
  - { to: hvdc, type: used-in }
  - { to: small-signal-stability, type: related, note: how the interactions are found }
equations: [droop-low-pass, virtual-inertia-droop, governor-droop, dc-link-time-constant, rocof]
problems: [gfm-droop-filter]
---

## Story

**A voltage source again.** A grid-forming (GFM) converter behaves, seen from the grid, as a voltage source behind an impedance: it sets the amplitude, frequency and angle of its own voltage and lets the network take the current it needs. That is what a [[synchronous-machine]] does, and why for a century nobody needed a word for it. The word was needed when converters, which are [[grid-following]] by default, began to replace the machines.

**From islands to grids.** The idea first matured where there was no grid to follow: uninterruptible power supplies running in parallel, and microgrids. In the 1990s, droop control let several inverters share a load without communicating, as governors do <!-- verify: Chandorkar, Divan, Adapa, "Control of parallel connected inverters in standalone AC supply systems", IEEE Trans. Industry Applications, 1993 -->. Around 2007 came the *virtual synchronous machines* (the VISMA and the European VSYNC project) <!-- verify: VISMA (Beck, Hesse, 2007) and VSYNC (EU FP6, 2007) -->, and in 2011 Zhong and Weiss's *synchronverter*, which runs a full machine model in the controller. Virtual oscillator control, and its dispatchable version (dVOC) with a rigorous stability proof, followed in the late 2010s, and so did *matching control*, which ties the frequency to the DC-link voltage. <!-- verify: dVOC (Colombino, Groß, Brouillon, Dörfler, IEEE TAC 2019; Seo et al. 2019); matching control (Arghir, Jouini, Dörfler, Automatica 2018) -->

**Into the grid codes.** Since the early 2020s grid operators have written grid-forming requirements: the Great Britain grid code (GC0137) and its stability market, Australian specifications, and ENTSO-E's work on a European requirement. <!-- verify: GB GC0137 approved 2022; AEMO Voluntary Specification for Grid-forming Inverters (2023); ENTSO-E grid-forming capability report and the revision of the RfG network code --> Large batteries in grid-forming mode were among the first to show it at scale, in Australia and Great Britain. <!-- verify: Hornsdale Power Reserve grid-forming upgrade and its inertia services (AEMO, 2022–2023); Blackhillock (GB) 2024–2025 -->

:::figure thesis-gfl-gfm-sources

## Formalisation

**The structure.** The power stage is the same as that of a grid-following converter, and so are most of the control blocks. What changes is where the angle comes from. The figure, from the thesis by F. Kelada, shows the usual cascade: an outer *power controller* that produces the angle and the voltage magnitude, an inner *voltage loop* that holds the voltage across the filter capacitor at that reference, and an inner *current loop*, identical to the grid-following one, under it. A grid-angle measurement is optional; the converter can start and run without it.

:::figure thesis-gfm-control

**Droop.** The simplest law, and the oldest, lowers the frequency as the delivered power rises, exactly like a governor, {{eq:governor-droop}}, with the roles reversed: the converter chooses its frequency from its power instead of measuring a speed. The voltage magnitude falls with the reactive power in the same way. The power measurement passes a low-pass filter, which gives:

:::equation droop-low-pass

:::figure thesis-gfm-droop

**The virtual synchronous machine.** Here the controller integrates a [[swing-equation]] with a chosen inertia $J$ and damping $D_\mathrm{p}$, and an excitation law for the voltage. In the synchronverter the internal EMF is computed as in a round-rotor machine; in the dq frame it reduces to a d-axis voltage reference. The converter then swings against the grid like a machine, with an inertia that is a parameter, not a mass.

:::figure thesis-synchronverter

**Dispatchable virtual oscillator control.** dVOC makes each converter a nonlinear oscillator that synchronises with the others through the network, much as coupled pendulum clocks do. Its stability can be proved for networks of such oscillators without assuming that the loops are separated in time. Written for inductive lines and near the operating point, its frequency follows the power error normalised by the squared voltage: a droop again, with a gain $\eta$.

:::figure thesis-dvoc

**Matching control.** In a machine, a shortage of mechanical power slows the rotor, and the speed is the signal. In a converter, a shortage of power on the DC side makes the DC-link voltage sag. Matching control takes that voltage as the signal: the frequency is set in proportion to the DC voltage. The DC capacitor plays the role of the rotor, and the energy balance is respected by construction.

:::figure thesis-matching-control

**One form for all four.** The four laws look different, but once a measurement filter is placed where needed each can be rearranged into the form of a swing equation with damping: a coefficient times the rate of change of the frequency equals the power error minus a coefficient times the frequency deviation. This is the tuning framework proposed in the thesis and published by Kelada, Buire and HadjSaid (2023). Identifying the coefficients gives each law's equivalent inertia and damping. For the droop:

:::figure thesis-gfm-equivalence

:::equation virtual-inertia-droop

The consequence is practical. A system operator can specify a *response* (an inertia constant, a damping, a droop) and each manufacturer can meet it with its own control law: the droop's filter cut-off, the VSM's $J$, dVOC's $\eta$ and filter, matching control's gain $K_\theta$ are all fixed by the same two numbers. Simulated side by side in the thesis, the four controllers tuned this way gave nearly identical frequency and voltage responses to a load step. It also gives the droop a physical reading: its filter *is* its inertia.

:::figure fig-gfm-inertia-response

**The inner loops.** The voltage loop holds the voltage across the filter capacitor; its references come from the outer law. The current loop under it is the same as in a grid-following converter. For the cascade to work, each loop must be about ten times faster than the one above, which is a design constraint, not a law of nature: the thesis shows that when the current loop of a grid-forming unit is made too slow, it can interact with the fast dynamics of the network and of the stator flux of nearby synchronous machines, producing high-frequency oscillations that a classic phasor (RMS) model cannot see. See [[converter-driven-stability]].

**Current limits.** A semiconductor tolerates only a little over its rated current, typically 1.1 to 1.5 times and for a short time <!-- verify: short-term overcurrent capability of grid converters about 1.1–1.5 pu -->, where a machine gives five to ten times in a short circuit. A voltage source, by nature, lets the current be what the network demands, so something must give when a fault comes. The common solutions are a *virtual impedance* that lowers the internal voltage as the current rises, a current limiter in the dq frame, or a temporary switch to current control. Each one breaks the pure voltage-source picture for the duration, and the unit must then resynchronise without losing its angle: as the thesis's comparison table notes, a grid-forming converter at its current or energy limit falls back to a grid-following behaviour.

**Where does the energy come from?** A converter only passes on the energy at hand. Its own DC capacitor holds very little:

:::equation dc-link-time-constant

a few milliseconds of rated power, against several seconds for a machine's rotor. Any inertia a grid-forming unit shows for longer than that must come from the source behind it: a battery (plenty), a wind turbine's rotor, a supercapacitor, or a solar plant run below its available power. Inertia from a converter is real, but not free.

## Orders of magnitude

Droops of 2 to 5 %, like governors. An emulated inertia constant of a few seconds needs, through {{eq:virtual-inertia-droop}}, a power filter of a fraction of a hertz: with a 5 % droop, $H = 5$ s means $\omega_\mathrm{f} = 2$ rad/s. Voltage loops of tens to a hundred hertz, current loops of hundreds of hertz to a kilohertz.

## Toward the grid

**What it changes.** After a loss of generation, the first seconds are governed by the RoCoF relation, {{eq:rocof}}. A grid-forming unit reacts to the change in its angle from the first milliseconds, before any measurement of frequency is possible, and so slows the fall like a rotor does. At a weak point of the grid, it supports the voltage instead of following it, and works at short-circuit ratios where a grid-following unit fails. It can also start a dead grid (black start) and hold an island.

**What it does not change.** Grid-forming control does not remove the need for studies; it changes the interactions. The thesis found two kinds worth knowing:

- *Slow interactions between grid-forming units.* High active-power droops in several grid-forming units close to one another can produce slow, poorly damped oscillations between them, and the risk grows with their number and proximity. At low short-circuit ratios, grid-forming units can produce such oscillations too, and retuning the voltage regulators of nearby machines helps.
- *Where the inertia sits matters.* In an optimisation of where to place emulated inertia and damping, the best allocation depended strongly on the topology: spread evenly in a meshed, symmetric grid, but uneven and counter-intuitive in a radial one, so that it is better computed than guessed.

**A shared parameter space.** Since the units interact, their parameters are no longer a private matter of each owner. Grid codes therefore specify behaviour (response to phase jumps, to frequency ramps, to voltage steps, the equivalent inertia and damping) rather than a control structure, which is exactly what an equivalence between control laws makes possible. Hybrid grids, with grid-following and grid-forming units side by side with synchronous machines, are the situation for decades to come; how many grid-forming units are needed, and where, is the question planners now ask. See [[grid-following-forming]] and [[low-inertia-grids]].

## Problems

:::problem gfm-droop-filter

## Sources

- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (modelling of grid-forming controls, tuning framework, slow and fast interactions, inertia allocation; figures reproduced from it).
- F. Kelada, J. Buire, N. HadjSaid, "Comparative study of decentralized grid-forming converter controls for inverter-based microgrids", IEEE PES General Meeting, 2023. doi:10.1109/PESGM52003.2023.10252590.
- Q.-C. Zhong, G. Weiss, "Synchronverters: inverters that mimic synchronous generators", *IEEE Transactions on Industrial Electronics*, 58(4), 2011.
- M. Colombino, D. Groß, J.-S. Brouillon, F. Dörfler, "Global phase and magnitude synchronization of coupled oscillators with application to the control of grid-forming power inverters", *IEEE Transactions on Automatic Control*, 64(11), 2019.
- C. Arghir, T. Jouini, F. Dörfler, "Grid-forming control for power converters based on matching of synchronous machines", *Automatica*, 95, 2018.
- R. Rosso, X. Wang, M. Liserre, X. Lu, S. Engelken, "Grid-forming converters: control approaches, grid-synchronization, and future trends: a review", *IEEE Open Journal of Industry Applications*, 2, 2021.
- Energy Systems Integration Group (ESIG), *Grid-Forming Technology in Energy Systems Integration*, 2022.
- G2ELin, an open-access power-system linearisation and EMT simulation tool that implements the four grid-forming laws above, https://github.com/FKELADA/G2ELin; documentation at https://fkelada-g2elin-docs.static.hf.space.
- National Grid ESO, *GC0137: Minimum specification required for provision of GB grid forming (GBGF) capability*, 2022. <!-- verify: title and date -->
