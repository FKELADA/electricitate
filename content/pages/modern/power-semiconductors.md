---
title: From mercury arc to silicon
type: device
part: modern
year: 1957
summary: "Every modern converter rests on switches with no moving parts. From the mercury-arc valve to the thyristor, the IGBT and silicon carbide, each generation switched more power, faster and with fewer losses."
prerequisites: [electric-current]
links:
  - { to: converters, type: prerequisite-for, note: the switches that converters are built from }
  - { to: hvdc, type: prerequisite-for }
  - { to: joule-effect, type: derives-from, note: conduction losses are Joule heating }
  - { to: voltaic-pile, type: related }
  - { to: battery-storage, type: related }
equations: [switching-loss]
problems: [igbt-switching-loss]
---

## Story

**A valve for electricity.** Alternating current is easy to transform and transmit, but many uses need direct current, and later a way back. What is needed is a *valve*: a device that conducts in one direction, and ideally can be told when to start conducting. For half a century this was done with a glass bulb of mercury.

**The mercury-arc valve.** In a mercury-arc rectifier an electric arc burns between a pool of liquid mercury (the cathode) and graphite or steel anodes, and the arc passes current only from anode to cathode. Peter Cooper Hewitt demonstrated one in 1902 <!-- verify: Peter Cooper Hewitt's mercury-vapour rectifier, 1902 -->. Adding a control grid made the valve controllable. These valves rectified for railways and electrolysis, and in the 1950s they were the heart of the first commercial high-voltage direct-current link, at Gotland, Sweden, designed by Uno Lamm at ASEA and commissioned in 1954 <!-- verify: Gotland HVDC link 1954, 20 MW, 100 kV, submarine cable, mercury-arc valves --> (see [[hvdc]]). They were large, needed maintenance, and could suffer "arc-backs", where the arc restarts in the wrong direction.

**The transistor and the thyristor.** The transistor was invented at Bell Labs in 1947 by John Bardeen, Walter Brattain and William Shockley <!-- verify: Bell Labs 1947, Bardeen, Brattain, Shockley -->. For power, the decisive device was the thyristor, or silicon controlled rectifier: four layers of silicon that block voltage in both directions until a small pulse at the *gate* turns them on, and then keep conducting until the current falls to zero. General Electric introduced it in 1957 <!-- verify: GE introduced the thyristor (SCR) commercially in 1957 -->. A thyristor can handle thousands of volts and amperes in a package the size of a hockey puck, with no filament, no mercury and a voltage drop of a volt or two. By the 1970s thyristor valves had replaced mercury-arc valves in HVDC.

**Switches you can also turn off.** A thyristor cannot be turned off by its gate: only the circuit can stop it, at a current zero. That is natural for a converter connected to an AC grid, but it is useless for building a DC–DC converter or an inverter that makes its own waveform. The next devices could be switched off on command. The *gate turn-off thyristor* (GTO) came first. The power MOSFET (late 1970s) is a voltage-controlled switch, very fast but limited in voltage <!-- verify: power MOSFETs commercialised in the late 1970s -->. The insulated-gate bipolar transistor (IGBT), developed notably by B. Jayant Baliga at General Electric, combines a MOSFET's easy gate drive with the high-voltage, high-current conduction of a bipolar transistor, and became commercial in the mid-1980s <!-- verify: IGBT, Baliga at GE, commercial in the mid-1980s -->. It is the standard switch of today's inverters, from electric cars to grid converters.

**Wide-bandgap semiconductors.** Silicon carbide (SiC) and gallium nitride (GaN) have a larger *band gap* than silicon: it takes more energy to free an electron, so the material withstands a much higher electric field. Devices can be thinner and faster for the same voltage. SiC MOSFETs have been commercial from about 2011 <!-- verify: first commercial SiC MOSFETs around 2011 -->; GaN is mostly used at lower voltages.

## Formalisation

**Two kinds of loss.** A real switch dissipates heat in two ways.

- **Conduction losses.** When on, it has a voltage drop (about 1 to 3 V for an IGBT, a resistance for a MOSFET), so it dissipates the product of that drop and the current, which for a resistive drop is Joule heating, see {{eq:joule-power}}. They depend on the average current and not on the frequency.
- **Switching losses.** During each turn-on or turn-off the voltage across the switch and the current through it are both non-zero for a short time, so a power $u\,i$ is dissipated, in brief but intense bursts.

**The switching-loss model.** If the voltage and current cross linearly and overlap, the energy lost in one on–off cycle is about half of $U\,I\,t_\mathrm{sw}$, and there are $f_\mathrm{sw}$ cycles per second:

:::figure fig-switching-waveforms

:::equation switching-loss

The model is for *hard switching*, where the switch has to take the full voltage and current at once. Real datasheets give the turn-on and turn-off energies as curves, measured at a given voltage, current and temperature, and the model should be read as an order of magnitude with $t_\mathrm{sw}$ an effective value. A kilovolt IGBT module switching 1 kA with an effective $t_\mathrm{sw}$ of 1 µs, at 1 kHz, loses about 0.5 kW from switching, to which conduction losses add of the order of a kilowatt <!-- verify: order of magnitude, derived from the model; no source needed beyond the equation -->.

**Why frequency matters.** The filter that smooths the output of a converter is smaller the higher the switching frequency (see [[converters]]). Passive components are heavy and expensive, so one would like to switch fast. But the equation says that losses grow in proportion. The designer chooses $f_\mathrm{sw}$ to balance filter cost against losses and cooling. Typical choices: a few kHz for megawatt-scale IGBT converters, tens of kHz for SiC converters <!-- verify: typical switching frequencies, 1–3 kHz for high-power IGBT converters, 10–100 kHz for SiC -->, and only a few hundred hertz per device in HVDC converters, where each module switches rarely.

**Ratings.** A semiconductor has three limits. The *blocking voltage* it can withstand when off, the *current* it can carry (peak and average) and the *junction temperature* it can bear, about 125 to 175 °C for silicon <!-- verify: maximum junction temperature, 125–175 °C for silicon IGBTs --> and higher for SiC. Orders of magnitude for single devices: IGBTs of 1.2 to 6.5 kV and up to a few kA in a module; thyristors of 8 kV and 5 kA or more, used in line-commutated HVDC <!-- verify: thyristors of 8 kV / 5 kA class, in HVDC valves (order of magnitude) -->. For higher ratings, devices are put in series and parallel.

**Packages.** *Modules* put several chips on a ceramic substrate, wire-bonded, inside a plastic housing, with a baseplate for cooling. They are cheap and fail by open circuit, which is bad for series connection. *Press-pack* devices are clamped in a stack under mechanical pressure and conduct from both faces, so they can be cooled from both sides, and when they fail they fail as a short circuit, which allows a series string to keep running. That is why they are used in high-voltage converters and thyristor valves.

**Cooling.** Everything dissipated is heat in a chip of a few square centimetres, so cooling decides the rating. The thermal path chip → substrate → baseplate → heat sink is described by thermal resistances, in kelvin per watt, so a loss $P$ raises the junction temperature by $R_\mathrm{th}\,P$ over the coolant. High-power converters use water with glycol (deionised water in HVDC valves) and large thermal buffers.

## Toward the grid

**A converter is a set of switches.** Everything in the following pages depends on this page. A [[converters|converter]] is a bridge of switches controlled by a processor. [[hvdc|HVDC]] stations are stacks of thyristors or IGBTs. Wind turbines and solar inverters are converters, and so are batteries' interfaces ([[wind-power]], [[photovoltaics]], [[battery-storage]]).

**Losses and efficiency.** A well-designed converter of a few megawatts loses 1 to 2 % of its power, in the semiconductors and the filters; an HVDC station loses about 0.5 to 1 % <!-- verify: converter loss of ≈1–2 % for MW-scale converters, ≈0.7 % per HVDC station -->. Each percent is heat that must be removed.

**No stored energy.** A semiconductor switch has no mass and no inertia. A converter changes its output in microseconds, much faster than a synchronous machine can, but it holds no kinetic energy and its current is limited to about 1 to 1.5 times its rating, whereas a synchronous machine can supply five to ten times its rated current for a short time. This difference underlies the questions of [[low-inertia-grids]] and [[grid-following-forming]].

## Problems

:::problem igbt-switching-loss

## Sources

- B. J. Baliga, *Fundamentals of Power Semiconductor Devices*, Springer, 2008.
- N. Mohan, T. M. Undeland, W. P. Robbins, *Power Electronics: Converters, Applications and Design*, Wiley, 3rd ed., 2003.
- U. Lamm, "The HVDC story" and ABB/ASEA documentation on the Gotland link.
- J. Lutz, H. Schlangenotto, U. Scheuermann, R. De Doncker, *Semiconductor Power Devices*, Springer, 2nd ed., 2018.
