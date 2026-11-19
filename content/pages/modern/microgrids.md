---
title: "Microgrids and island systems"
type: concept
part: modern
summary: "A microgrid is a small network of sources and loads that can run connected to the main grid or alone. Alone, it has no big neighbour to set the frequency, so its own grid-forming units must, by droop, and its protection must work with currents that are barely larger than the load."
prerequisites: [grid-forming, protection]
links:
  - { to: grid-forming, type: derives-from, note: someone in the island must set voltage and frequency }
  - { to: battery-storage, type: derives-from, note: the usual grid-forming unit of a modern microgrid }
  - { to: protection, type: related, note: low and changing fault currents }
  - { to: grid-following-forming, type: related }
  - { to: excitation-and-governors, type: derives-from, note: droop is the governor law }
  - { to: low-inertia-grids, type: related, note: an island is the extreme case }
  - { to: black-start-restoration, type: related, note: a microgrid can restart itself }
  - { to: inverter-only-grids, type: prerequisite-for }
  - { to: distribution-network, type: used-in }
  - { to: photovoltaics, type: related }
  - { to: flexibility, type: related }
  - { to: hosting-capacity, type: related }
  - { to: energy-communities, type: related }
  - { to: frequency-stability, type: related }
equations: [governor-droop, droop-low-pass, virtual-inertia-droop, rocof, short-circuit-power]
problems: [microgrid-islanding]
---

## Story

**A grid in miniature.** An island has always been a place where the large grid does not reach: a village in the mountains, an island in the sea, a mine, a ship, a hospital that must not go dark. Their power came from diesel sets, and the diesel sets set the frequency, as any [[synchronous-machine]] does. What changed in the 2000s is the idea of a small network that is *connected* most of the time and is able to *leave*: a microgrid.

**Definition.** The US Department of Energy's Microgrid Exchange Group describes a microgrid as a group of interconnected loads and distributed energy resources within clearly defined electrical boundaries that acts as a single controllable entity with respect to the grid, and that can connect to and disconnect from it <!-- verify: DOE Microgrid Exchange Group definition, 2011 (and its 2012 update); paraphrased, wording to be checked --> . Two things are in the definition: **boundaries** (a point of common coupling, PCC, where the microgrid meets the main grid) and **control** (one entity). The IEEE has standardised the second: IEEE 2030.7 specifies the functions of a microgrid controller, and IEEE 2030.8 how to test it <!-- verify: IEEE 2030.7-2017 (specification of microgrid controllers) and IEEE 2030.8-2018 (testing of microgrid controllers) --> ; IEEE 1547.4 is its guide for intentional islands <!-- verify: IEEE 1547.4-2011, guide for design, operation and integration of distributed resource island systems --> .

**Where the idea came from.** The CERTS microgrid concept, from the Consortium for Electric Reliability Technology Solutions in the United States, proposed in the early 2000s that sources with fast inverter interfaces could share load by droop without a communication link, as generators do <!-- verify: CERTS microgrid concept, R. Lasseter, "MicroGrids", IEEE PES Winter Meeting, 2002 --> . The control of parallel inverters had been worked out for uninterruptible power supplies a decade earlier ([[grid-forming]]). Field systems followed: the Greek island of Kythnos and the Danish island of Bornholm were early European test beds <!-- verify: Kythnos (EU MicroGrids project, 2000s), Bornholm (EcoGrid) as microgrid or island test beds -->, and American Samoa's island of Ta'u, which in 2016–2017 moved to a solar-and-battery system with diesel as a reserve <!-- checked (fact-check): Ta'u, American Samoa, solar PV of about 1.4 MW with batteries of about 6 MWh, Tesla and SolarCity, 2016–2017 -->. In Japan, the Sendai microgrid of a university campus is often cited for having kept supplying its loads in the 2011 earthquake <!-- verify: Sendai microgrid (Tohoku Fukushi University), 2011 Great East Japan earthquake -->.

:::figure fig-microgrid-oneline

## Formalisation

**Two modes and a transition.** *Grid-connected*, the microgrid is a customer of the main grid: voltage and frequency come from outside, and the units inside follow ([[grid-following]]) and inject the power they are told to. *Islanded*, it is alone. If the transition is *planned* (maintenance, a storm warning), the controller ramps the import to zero and opens the PCC at nearly no power. If it is *unplanned*, the PCC opens on a disturbance, the import disappears at once, and the first second decides whether the island survives. The reverse, *reconnection*, must resynchronise: the island's frequency, voltage and angle must match the grid's before the PCC closes.

**What happens when the PCC opens.** The island loses (or gains) whatever the PCC was carrying, a power $\Delta P$ that can be a large share of its rating. As in any grid, the first instants are governed by the swing relation:

:::equation rocof

A small island has a small $S$ and, if it is made of converters, a small {{sym:inertiaConstant}}. Take a microgrid of 1.2 MVA that was importing 200 kW: the problem below finds a fall of about 1.7 Hz/s if the units show 2.5 s of inertia through their control. Anti-islanding and RoCoF protection of the connected units, which sees such a rate as a sign that the grid is gone, may then trip them <!-- verify: RoCoF relay settings of the order of 0.5 to 2 Hz/s in several grid codes --> . Two cures: units that react to the angle at once ([[grid-forming]]), and an energy store able to cover the missing power within milliseconds ([[battery-storage]]).

**Who sets the frequency: droop.** In the island, one or several grid-forming units, usually batteries or diesel sets, set the voltage and frequency, and the others follow. When there are several, they share the load without communicating, by droop, the law of a governor:

:::equation governor-droop

Every unit sees the same frequency, so each one delivers the share given by its rating divided by its droop: the stiffer, the larger. The converter version uses the same law, with a filter on the measured power:

:::equation droop-low-pass

:::figure fig-microgrid-droop

and the filter *is* an inertia: {{eq:virtual-inertia-droop}} (see [[grid-forming]]). Droop leaves the frequency below nominal once the load has changed, so a slower **secondary control** restores it, and a **tertiary control** decides the economic dispatch and the exchange with the main grid. This three-level hierarchy is the one of [[frequency-control]], applied to a small system <!-- verify: hierarchical control of microgrids in primary, secondary and tertiary levels (Guerrero, Vasquez, Matas, de Vicuña, Castilla, IEEE Trans. Industrial Electronics, 2011) -->. For the voltage, a voltage droop on reactive power plays the same role; it works well where lines are inductive, and needs a *virtual impedance* in low-voltage networks where the lines are resistive, so that active and reactive power decouple <!-- verify: virtual impedance in resistive low-voltage microgrids (Guerrero et al.; Rocabert et al., IEEE Trans. Power Electronics, 2012) -->.

:::figure thesis-gfm-droop

**Protection with small currents.** In the connected mode the main grid feeds a fault with a current of many kiloamperes, and overcurrent relays are set to it. In the island, the sources are inverters that give about 1.1 to 1.5 times their rated current and then limit it ([[grid-following]], [[grid-forming]]), or small synchronous machines. The short-circuit power of the island is, from {{eq:short-circuit-power}}, only a few times the load: a fault might not even raise the current above the load current, and the relays set for the connected mode do not see it. Remedies are *adaptive* settings that change with the mode, relays that use voltage or directional elements instead of current alone, differential protection of feeders, and a source able to give fault current for a short time: a diesel set, a synchronous condenser, or an oversized inverter <!-- verify: protection approaches for inverter-dominated microgrids (adaptive, differential, voltage-based, fault-current boosting) -->. See [[protection]] and [[short-circuit-calculation]].

## Orders of magnitude

Microgrids range from tens of kilowatts (a farm, a clinic) to tens of megawatts (a campus, a military base, an island): the same control, at different scale. Droops of 2 to 5 %, as for governors. Fault current of the inverter units: 1.1 to 1.5 times their rating. RoCoF in a 1 MVA island after a loss of 15 % of its power with 2 to 3 s of inertia: about 1.2 to 1.9 Hz/s (from {{eq:rocof}}, $50 \times 0.15 / (2H)$), against a few hundredths of a hertz per second in a continental grid. Time to take over after the PCC opens: tens to hundreds of milliseconds for a grid-forming battery, seconds for a diesel set.

## Toward the grid

**What a microgrid gives the main grid.** Seen from the main grid, a microgrid is a *flexible customer* that can shave its peak, supply services, or disappear when asked ([[flexibility]]). Seen by its owner, it is insurance against outages, and a way to host more solar than the local network alone would take ([[hosting-capacity]]). Groups of neighbours that share local production lead to [[energy-communities]].

**Island systems at scale.** The same questions return, larger, in island grids of tens to hundreds of megawatts, such as King Island in Tasmania or Kauai in Hawaii <!-- verify: King Island (Tasmania, Hydro Tasmania) and Kauai (KIUC, Hawaii) as island grids with high renewable shares; their sizes in MW -->: how much of the supply can be inverter-based, which unit forms the grid, how to start it after a blackout? They are the subject of [[inverter-only-grids]] and [[black-start-restoration]]. A microgrid is also the first place where grid-forming control is tested in real conditions, before it enters the [[low-inertia-grids]] of continental systems.

**A caution.** A microgrid that islands in an emergency must have been designed, tested and rehearsed for it. An island that is not able to hold its voltage, or a mixed island where a grid-following plant has no grid-forming neighbour, will collapse a second after it forms.

## Problems

:::problem microgrid-islanding

## Sources

- US Department of Energy, Office of Electricity, *Microgrid Exchange Group* and its microgrid definition, 2011–2012. <!-- verify: title, year and wording -->
- IEEE Std 2030.7-2017, *Specification of Microgrid Controllers*; IEEE Std 2030.8-2018, *Testing of Microgrid Controllers*. IEEE Std 1547.4-2011, *Guide for Design, Operation, and Integration of Distributed Resource Island Systems with Electric Power Systems*.
- R. H. Lasseter, "MicroGrids", *IEEE Power Engineering Society Winter Meeting*, 2002. <!-- verify: title and year -->
- J. M. Guerrero, J. C. Vasquez, J. Matas, L. G. de Vicuña, M. Castilla, "Hierarchical control of droop-controlled AC and DC microgrids: a general approach toward standardization", *IEEE Transactions on Industrial Electronics*, 58(1), 2011.
- M. C. Chandorkar, D. M. Divan, R. Adapa, "Control of parallel connected inverters in standalone AC supply systems", *IEEE Transactions on Industry Applications*, 29(1), 1993.
- J. Rocabert, A. Luna, F. Blaabjerg, P. Rodríguez, "Control of power converters in AC microgrids", *IEEE Transactions on Power Electronics*, 27(11), 2012.
- F. Kelada, J. Buire, N. HadjSaid, "Comparative study of decentralized grid-forming converter controls for inverter-based microgrids", IEEE PES General Meeting, 2023. doi:10.1109/PESGM52003.2023.10252590.
