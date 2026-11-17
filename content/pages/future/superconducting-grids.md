---
title: Superconducting cables and fault-current limiters
type: device
part: future
year: 1911
summary: "Below a critical temperature some materials carry direct current with no resistance at all. Cooling a cable to liquid-nitrogen temperature buys very high current density, at the price of a refrigerator that must run for as long as the cable does."
prerequisites: [ohms-law, joule-effect]
links:
  - { to: ohms-law, type: related, note: superconductors have zero DC resistance }
  - { to: joule-effect, type: related, note: the loss that a superconductor removes }
  - { to: protection, type: related, note: fault-current limiters }
  - { to: transmission-network, type: related }
  - { to: distribution-network, type: related, note: dense cities and medium-voltage rings }
  - { to: all-electric-world, type: related, note: more power through the same corridors }
equations: [carnot-refrigerator, cop-definition, joule-power]
problems: [hts-cable-cooling]
---

## Story

**Mercury at 4.2 K.** In 1911 Heike Kamerlingh Onnes, in Leiden, measured the electrical resistance of mercury cooled with liquid helium. Near 4.2 K it dropped to a value too small to measure. <!-- verify: Kamerlingh Onnes, Leiden, 1911, mercury, about 4.2 K --> He had liquefied helium three years earlier, which is what made the experiment possible. The effect is called *superconductivity*, and the temperature below which it appears is the *critical temperature*.

**A hard material to use.** For seventy-five years the known superconductors needed liquid helium, an expensive and scarce coolant. They found their uses in laboratory magnets and medical scanners, not in power grids. In 1986 Georg Bednorz and Alex Müller reported superconductivity in a ceramic oxide of copper near 35 K, and in 1987 a compound of yttrium, barium, copper and oxygen (YBCO) was shown to superconduct at about 92 K. <!-- verify: Bednorz and Müller 1986 (about 35 K, La-Ba-Cu-O); YBCO at about 92 K reported in 1987 --> That is above 77 K, the boiling point of liquid nitrogen at atmospheric pressure. Nitrogen is cheap and abundant, and these *high-temperature superconductors* (HTS) are the ones that matter for cables. "High" is relative: 92 K is still about -181 °C.

**Why a grid would want it.** A conductor with no resistance has no {{eq:joule-power}} loss, and it can carry a current density far above that of copper. A cable of small cross-section can then carry the power of a much larger conventional one. In a city, where every new corridor means digging, that is the interesting property.

## Formalisation

**What "zero" means.** A superconductor has zero resistance for direct current, below its critical temperature, critical current density and critical magnetic field. Outside any one of the three limits the material leaves the superconducting state. For alternating current the picture is not as clean: the changing magnetic field makes losses inside the tapes (hysteresis and eddy currents), small compared with copper but not zero. These AC losses are a heat source inside the cold region, and they matter for the design.

**Heat in and heat out.** Whatever heat gets into the cold region, from the cryostat walls, the terminations, the AC losses and the pumping of the coolant, must be removed by a refrigerator working between the cold temperature $\Theta_\mathrm{c}$ and the surroundings $\Theta_\mathrm{h}$. The measure of a refrigerator is its *coefficient of performance* ({{sym:coefficientOfPerformance}}, COP): the heat removed from the cold side per unit of work supplied.

:::equation cop-definition

For a refrigerator, the best value any machine can have, whatever its design, is the Carnot limit:

:::equation carnot-refrigerator

Take the cold side at 70 K and the surroundings at 300 K. *Illustration with round numbers:* the Carnot value is $70/(300-70) \approx 0.30$, so at best one watt of work removes 0.3 W of heat. Real cryocoolers at this temperature reach a fraction of the Carnot value, commonly stated as 10 % to 30 %, so the electrical power needed per watt of heat removed is about 10 to 30 W. <!-- verify: typical fraction of Carnot reached by large cryocoolers at 65-80 K; check against a cryogenics reference or a cable project report --> The figure is the central cost of the technology: every watt that leaks into the cable costs ten or more at the wall plug. The problem below puts numbers on a short cable.

:::figure fig-hts-cable

**Cable design.** A typical HTS power cable is built in layers. <!-- verify: general layout, which varies between manufacturers (coaxial three-phase, single-phase, warm or cold dielectric) --> A central *former* supports the superconducting tapes wound around it. The tapes are thin ceramic layers on a metal substrate, and they carry the phase current. Around them is a dielectric, often paper or polymer soaked in liquid nitrogen, then a second layer of tapes that carries the return or screening current, and the whole assembly sits inside a *cryostat*: two concentric steel tubes with a vacuum and multilayer insulation between them. Liquid nitrogen is pumped through the cable and returned through a second channel or the same tube, and cooled again by a refrigeration station. The cable ends need *terminations*, where the cold conductor meets the warm grid, and they are the main source of heat leaks, together with the cryostat walls.

**Three effects on the network.** First, the current rating of a given corridor can rise several times. Second, the cable has very low series resistance, so it takes a larger share of the flow in a meshed grid than a copper cable of the same route would, a point that the load flow of [[power-flow]] has to represent. Third, the operating voltage can be lower for the same power: with a higher current at medium voltage, a 110 kV link may be replaced by a 10 kV or 20 kV one, which removes a transformer stage. <!-- verify: that HTS cables are proposed to replace a voltage level, for example 110 kV by medium voltage, in the Essen and Munich projects -->

## Projects

**AmpaCity, Essen.** A 1 km three-phase cable at 10 kV, rated for about 40 MW, installed by the utility RWE with Nexans, connecting two substations in the centre of Essen, Germany, and commissioned in 2014. <!-- verify: AmpaCity, Essen, 1 km, 10 kV, about 40 MW, 2014, RWE and Nexans; operation period and whether it was a fault-current-limiting design --> It replaced a 110 kV connection in the plan, which would have needed a substation. The project is generally described as the longest HTS cable in a public network at its time. <!-- verify: whether this claim is accurate and how the source phrases it -->

**LIPA, Long Island.** A 138 kV cable of about 600 m, in operation from 2008 in the network of the Long Island Power Authority in New York, with American Superconductor as the supplier. <!-- verify: LIPA project, 138 kV, length (about 600 m), 2008, American Superconductor; the dates of operation and when it was taken out of service --> It was the first at transmission voltage in a utility network, as far as the sources say. <!-- verify: "first" claim -->

**SuperLink, Munich.** A planned HTS link of about 12 to 15 km at 110 kV between substations in Munich, proposed by the city utility SWM. <!-- verify: SuperLink Munich, length, voltage, status as of 2026 (planning, approval, construction) --> If built, it would be the longest of its kind. It is a plan and not yet an operating cable, and its schedule has changed.

Other projects exist in South Korea, Japan and China, with various lengths and voltages. <!-- verify: examples in Korea (KEPCO Jeju, Shingal), Japan, Shanghai --> The lesson from all of them is the same: the technology works at the scale of a kilometre, and the number of installations is small.

## Fault-current limiters

**The problem.** When a short circuit occurs, the current in a grid with strong sources can exceed what the breakers can interrupt. As a grid is reinforced and new generation connects, the *fault level* rises. The usual remedies are to split the network into smaller parts, or to replace the equipment, which is expensive. A *fault-current limiter* (FCL) holds the current down only during a fault, so it does not penalise normal operation.

**How a superconducting one works.** In normal operation a superconducting element carries the load current with no resistance, and so almost no voltage drop. If a fault pushes the current above the *critical current*, the material *quenches*: it passes from the superconducting to the resistive state, and a resistance appears in series with the fault, within a fraction of a cycle. <!-- verify: quench times of the order of a millisecond in resistive SFCLs --> The resistance limits the current, and the circuit breaker, which is slower, then clears the fault. After the fault is cleared the element must be cooled back, which takes from seconds to minutes. This is a rare case where a device acts as a protection without any sensor and control: the physics of the material does it. See [[protection]] for how a limiter fits among the other devices.

:::figure fig-sfcl-current

**Use.** Resistive and shielded-core designs have been tested in distribution and medium-voltage networks, and a few have operated in utilities. <!-- verify: examples of operating SFCLs, for example the Nexans CURL 10 in Ampacity and Boxberg, the SuperOx and Moscow 220 kV, the Nexans 'SFCL' at Altdorf, Southern California Edison; check each before naming --> The market is small, and non-superconducting alternatives (power-electronic limiters, fast switches with series reactors) compete.

**Superconducting generators.** The same material can be used in machine windings. A demonstration called EcoSwing placed a 3.6 MW wind-turbine generator with HTS field windings on a turbine in Denmark in 2018. <!-- verify: EcoSwing, 3.6 MW, Thyborøn, Denmark, 2018, project partners --> The attraction is a lighter nacelle for offshore turbines. It remained a demonstration.

## Where it makes sense

The cost of cold means that a superconducting link is attractive only when the saving elsewhere is large:

- **Dense cities**, where a new corridor needs tunnels or street works and the cable's high power in a small trench is worth more than its cooling.
- **Replacing a voltage level**, where one HTS cable at medium voltage removes a substation and its transformers.
- **High power in a narrow tunnel or on a constrained route**, such as the connection of a large industrial site.
- **A high load factor.** The refrigerator runs all the time at roughly constant power, so it is best paid for by a cable that carries a lot of energy.

It does not make sense for a lightly loaded line, where the cooling power exceeds the losses that were avoided, and for long overhead routes, where cooling would have to be spread over hundreds of kilometres. <!-- verify: that long-distance HTS cables (over about 100 km) remain at the concept stage, apart from proposals such as the SuperNode or the Chicago-area concepts --> The reliability of the refrigerators and the repair time of a damaged cryostat also matter to an operator, who has to provide for the cable being out for longer than a copper one.

## Toward the grid

**Real today.** Cables of about a kilometre at distribution voltages, in service in a handful of networks. Superconducting fault-current limiters in demonstration and some utility use. HTS magnets in industry and medicine.

**Plausible.** Cables of ten kilometres or so at 110 kV in a major city, such as the Munich plan, if the costs and the reliability of cold systems prove acceptable. Wider use of limiters where fault levels keep rising. Tape prices have fallen as production of HTS wire has grown, in part because of fusion magnet programmes. <!-- verify: trend in price of REBCO tape and the role of fusion programmes -->

**Speculative.** Continental-scale superconducting transmission, or the cables imagined for combining energy carriers in a single cryogenic line, for instance with liquid hydrogen. These have been studied and no more. In the setting of [[all-electric-world]], where cities need much more power than today through the same corridors, the first applications of this kind are the ones to follow.

## Problems

:::problem hts-cable-cooling

## Sources

- H. Kamerlingh Onnes, communications from the Leiden laboratory on the resistance of mercury, 1911. <!-- verify: exact reference (Comm. Phys. Lab. Univ. Leiden, no. 120b, 122b, 124c) -->
- J. G. Bednorz and K. A. Müller, "Possible high Tc superconductivity in the Ba-La-Cu-O system", *Zeitschrift für Physik B*, 1986. <!-- verify -->
- M. K. Wu et al., "Superconductivity at 93 K in a new mixed-phase Y-Ba-Cu-O compound system", *Physical Review Letters*, 1987. <!-- verify: title, year, and the temperature given -->
- CIGRE, technical brochures on HTS cables and on superconducting fault-current limiters. <!-- verify: brochure numbers and years -->
- M. Stemmle et al., "Ampacity project: worldwide first superconducting cable and fault current limiter installation in a German city center", 2013. <!-- verify: authors, title, venue, year -->
- SWM, public information on the SuperLink project, Munich. <!-- verify: source and date -->
- M. N. Wilson, *Superconducting Magnets*, Oxford University Press, 1983, for the basics of critical current and quench. <!-- verify: title, publisher and year; consider a more recent textbook on applied superconductivity -->
