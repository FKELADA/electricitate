---
title: HVDC transmission
type: device
part: modern
year: 1954
summary: "High-voltage direct current carries bulk power over long distances, under the sea and between grids that are not synchronised, at the price of converter stations at both ends."
prerequisites: [converters]
links:
  - { to: converters, type: derives-from }
  - { to: power-semiconductors, type: derives-from }
  - { to: transmission-network, type: related, note: HVDC links are part of the transmission system }
  - { to: joule-effect, type: derives-from, note: why a higher voltage cuts losses }
  - { to: war-of-the-currents, type: related, note: DC comes back }
  - { to: interconnection, type: related }
  - { to: transmission-lines, type: related, note: cable capacitance limits AC }
  - { to: wind-power, type: related, note: offshore wind connections }
equations: [six-pulse-converter, joule-power]
problems: [hvdc-converter-voltage]
---

## Story

**DC lost, then came back.** The [[war-of-the-currents]] was won by alternating current, because it could be transformed to high voltage and carried far. Direct current had the opposite problem: no transformer. But the engineers who built power systems knew that DC has real advantages on a long line, if only one could change its voltage electronically.

**Gotland, 1954.** The first commercial HVDC link joined the Swedish island of Gotland to the mainland: a submarine cable of about 96 km, 20 MW at 100 kV, with mercury-arc valves designed by Uno Lamm at ASEA <!-- verify: Gotland link 1954, 20 MW, 100 kV, about 96 km submarine cable, ASEA, Uno Lamm -->. It proved that a stable, controllable DC link could be built.

**Thyristor valves and large links.** From the 1970s thyristors replaced mercury arcs, and links grew in power and voltage. Some milestones: the Pacific DC Intertie, from the Columbia River to Los Angeles, in 1970 <!-- verify: Pacific DC Intertie commissioned 1970, initially ±400 kV mercury-arc valves, upgraded since -->; Itaipu, bringing Brazilian hydropower to São Paulo, at ±600 kV in the 1980s <!-- verify: Itaipu HVDC ±600 kV, 1980s -->; and the ±1100 kV, 12 GW link from Changji to Guquan in China, commissioned in 2019 <!-- verify: Changji–Guquan ±1100 kV, 12 GW, 2019 -->.

**Voltage-source HVDC.** In 1997 a 3 MW test link at Hellsjön, Sweden, used IGBTs in a voltage-source converter, sold by ABB as "HVDC Light" <!-- verify: Hellsjön 1997, ABB HVDC Light, 3 MW -->. With the modular multilevel converter ([[converters]]), first used commercially on the Trans Bay Cable in San Francisco in 2010 <!-- verify: MMC first used on Trans Bay Cable, 2010, 400 MW -->, voltage-source HVDC became the technology of choice for offshore wind and for interconnectors, such as INELFE between France and Spain (2015, two links of 1000 MW) <!-- verify: INELFE France–Spain, 2015, 2 × 1000 MW, VSC -->.

## Formalisation

**Why direct current.** There are four reasons, in this order of importance for a given project.

- **Long cables.** An AC cable has a high capacitance and draws a charging current along its whole length, which uses up its rating (see [[transmission-network]] and [[transmission-lines]]). Beyond about 50 to 100 km, an AC submarine cable carries ever less useful power <!-- verify: practical limit of HVAC submarine cables of the order of 50–100 km -->. DC has no charging current in steady state, so length is not limited by it.
- **Long overhead lines.** A DC line needs two conductors (pole and return) instead of three, and smaller towers; it has no reactive power to compensate and no skin effect. The extra cost of converters is fixed, the saving on lines grows with length: the **break-even distance** is roughly 600 to 800 km for overhead lines and 50 to 100 km for cables <!-- verify: break-even distances, ≈600–800 km overhead, ≈50–100 km cable -->.
- **Asynchronous connections.** Two AC grids with different frequencies (50 and 60 Hz in Japan) or that must remain independent cannot be joined by an AC line. A DC link, or *back-to-back* station (rectifier and inverter in the same building, no line), joins them while keeping them independent: a disturbance in one does not travel into the other, except through the power the link is told to carry.
- **Controllability.** The power of a DC link is *ordered*, not determined by the angles of the networks as in AC (see [[power-flow]]). It can be used to relieve congested corridors, or to damp oscillations.

**Losses and voltage.** For a given power, the current falls as the voltage rises, and the line's Joule loss falls with the square of the current:

:::equation joule-power

A 3 GW bipole at ±500 kV carries a current of about 3 kA per pole, and one at ±800 kV about 1.9 kA, so the resistive loss in the line is cut by almost 60 % for the same conductors. The loss of a long HVDC line is of the order of 3 % per 1000 km, plus about 0.7 % in each converter station <!-- verify: ≈3 % per 1000 km line loss, ≈0.6–0.8 % per converter station for LCC HVDC -->.

**Line-commutated converters (LCC, "classic").** The station is a stack of six-pulse bridges (see [[converters]]). The DC voltage of one bridge, in terms of the AC line voltage $U_\mathrm{L}$ at the converter transformer's valve side and the firing angle $\alpha_\mathrm{f}$:

:::equation six-pulse-converter

The rectifier, at the sending end, fires at a small angle (about 15°) to maximise the voltage, while the inverter at the other end operates beyond 90° so that its average voltage opposes the line current. The line current is set by the difference of the two voltages divided by the line's resistance, so *a small voltage change gives a large current change*: the control adjusts the angles quickly to keep the current at its order. Because the inverter's thyristors need a grid voltage to commutate, an LCC cannot start a dead network without help, and a fault in the AC grid at the inverter can cause *commutation failure*, a short interruption of power <!-- verify: commutation failure as the main weakness of LCC inverters in weak or faulted AC grids -->. LCCs consume reactive power, about half of the active power, supplied by filters and capacitor banks. Two bridges in series, fed from transformers with a 30° phase shift, make a twelve-pulse unit, and most stations place several in series.

**Voltage-source converters (VSC) and MMC.** These use turn-off devices, so they make their own AC voltage and do not depend on the grid. They control active and reactive power independently, can black-start a network, and do not suffer commutation failure. The cost is higher losses (about 1 % per station or less with MMC) <!-- verify: MMC station losses of about 0.8–1 % --> and, until recently, lower ratings. Their DC side does not reverse the voltage when the power reverses, but the current, which makes multi-terminal systems with cable links simpler.

**Configurations.** A *monopole* has one conductor, with the return through the ground, the sea or a metallic return. A *bipole* has two poles, of opposite polarity, and if one is lost the other still carries half of the power (or more with overload). A *symmetric monopole* (used with VSC) has two conductors at ±U, without a ground return. *Back-to-back* stations join two grids with no line. Cables used in LCC links must withstand the polarity reversal that is needed to reverse the power, so special cables (mass-impregnated paper, or extruded types for VSC) are used.

:::figure fig-hvdc-bipole

**Multi-terminal and DC grids.** More than two stations on a common DC line are feasible. The difficulty is **faults**: a short circuit on a DC line makes all converters discharge into it, and since the current has no natural zero crossing, a breaker cannot rely on it. AC breakers do not work; DC breakers exist (mechanical with resonant circuits, solid-state, or hybrid), but they are expensive and still few. Another option is *fault-blocking* converters (full-bridge MMC) which can stop the current themselves. Projects for DC grids in the North Sea face the question of standardisation: voltage levels, control, protection.

**Offshore wind.** Wind farms far from shore (above 80 to 100 km) are connected by HVDC, with an offshore platform that rectifies the AC of the farm. Germany's North Sea connections, with 900 MW class links, are typical <!-- verify: German North Sea HVDC grid connections of 900 MW and 2 GW class, ±320 kV / ±525 kV -->. The farm's converter fixes the frequency and voltage of the offshore network, a case of **grid-forming** control (see [[grid-following-forming]]).

## Toward the grid

**A link is a controllable tie.** An HVDC link is invisible to the swing of machines: it does not carry synchronising power, so two areas connected only by DC do not share inertia. The link can still be given a *supplementary control* that makes it deliver extra power in proportion to the frequency difference, "synthetic inertia" across the link, see [[low-inertia-grids]].

**Interaction with the AC grid.** An LCC is not tolerant of weak AC grids. VSC and MMC converters have their own control interactions with the AC network: the same stability issues as other converters apply, see [[converter-driven-stability]].

## Problems

:::problem hvdc-converter-voltage

## Sources

- E. W. Kimbark, *Direct Current Transmission*, Vol. 1, Wiley, 1971.
- J. Arrillaga, *High Voltage Direct Current Transmission*, IET, 2nd ed., 1998.
- CIGRE, technical brochures of Study Committee B4 (HVDC and power electronics).
- N. Flourentzou, V. G. Agelidis, G. D. Demetriades, "VSC-based HVDC power transmission systems: an overview", IEEE Trans. Power Electronics 24(3), 2009.
- ABB / Hitachi Energy, *HVDC reference lists*.
