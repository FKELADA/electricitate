---
title: "Offshore wind and multi-terminal HVDC grids"
type: device
part: modern
year: 2009 # checked (fact-check): BorWin1, the first HVDC connection of an offshore wind farm, commissioned 2009
summary: "Offshore wind farms close to shore connect by AC cable. Further out, the cable's own charging current fills it, and the connection must be DC. Joining several such links into a meshed DC grid is the next step, and it hinges on one problem: breaking a DC fault current."
prerequisites: [hvdc, wind-power]
links:
  - { to: hvdc, type: derives-from }
  - { to: wind-power, type: derives-from }
  - { to: protection, type: related, note: DC circuit breakers }
  - { to: line-models, type: derives-from, note: charging power of a cable }
  - { to: transmission-lines, type: related }
  - { to: converters, type: derives-from, note: the modular multilevel converter }
  - { to: power-semiconductors, type: derives-from }
  - { to: grid-forming, type: related, note: the offshore converter sets the farm's voltage }
  - { to: inductance, type: derives-from, note: the rate of rise of a DC fault current }
  - { to: interconnection, type: related, note: hybrid interconnectors }
  - { to: supergrids, type: prerequisite-for }
  - { to: low-inertia-grids, type: related, note: an HVDC link carries no inertia }
  - { to: transmission-network, type: used-in }
  - { to: frequency-stability, type: related, note: a 2 GW link is a large infeed }
equations: [cable-critical-length, line-charging-power, apparent-power-pythagoras, inductor-voltage, hvdc-line-loss]
problems: [offshore-cable-reach, dc-fault-current-rise]
---

## Story

**Near shore, AC.** The first offshore wind farm, Vindeby in Denmark in 1991, had eleven turbines of 450 kW a couple of kilometres off the coast <!-- checked (fact-check): Vindeby, Denmark, 1991, 11 turbines of 450 kW, 2–3 km offshore --> and was connected by an ordinary AC submarine cable. Horns Rev 1, in 2002, was the first of the "large" farms, 160 MW at 14 to 20 km from the coast, with an offshore transformer platform and a 150 kV AC cable <!-- checked (fact-check): Horns Rev 1, 2002, 160 MW, 150 kV AC, distance from shore -->. Wind is stronger and steadier at sea ([[wind-power]]), so farms went further out, and the cable stopped working as a cable should.

**Then DC.** The first offshore wind farm connected by HVDC was BorWin1 in the German North Sea: 400 MW, ±150 kV, with voltage-source converters ("HVDC Light") on a platform at sea and onshore, and about 200 km of cable, much of it under the sea <!-- checked (fact-check): BorWin1, 400 MW, ±150 kV, ABB, 2009, about 200 km of cable in all (the offshore/onshore split differs between sources) -->. Larger links followed: DolWin1 with 800 MW at ±320 kV <!-- verify: DolWin1, 800 MW, ±320 kV, 2015 --> and, since the early 2020s, a standard of 2 GW at ±525 kV adopted by the Dutch-German operator TenneT for its new connections, with platforms that weigh many thousands of tonnes <!-- verify: TenneT 2 GW programme / 2 GW standard platform, ±525 kV, first projects due around 2028–2030 -->. These are all point-to-point: one farm, one link, one landing point.

**Towards a grid.** Several farms and several countries could share a network, the way onshore AC lines do: fewer cables, a use for the cable when the wind is calm, and trade between countries. A few DC grids have been built on land: Nan'ao (three terminals, ±160 kV, 2013) and Zhoushan (five terminals, ±200 kV, 2014) off the coast of China <!-- verify: Nan'ao 3-terminal ±160 kV VSC (2013), Zhoushan 5-terminal ±200 kV VSC (2014), China -->, and, the largest, Zhangbei: a four-terminal ±500 kV VSC network commissioned in 2020 to bring wind, solar and pumped-hydro power to Beijing, with DC circuit breakers on its lines <!-- checked (fact-check): Zhangbei ±500 kV four-terminal VSC-HVDC grid, 2020, terminals Zhangbei, Kangbao, Fengning, Beijing; DC breakers; State Grid; capacities --> . No meshed DC grid is operating at sea yet. The offshore step so far has been the *hybrid interconnector*, a cable that joins two countries and also takes a wind farm's power, such as the Kriegers Flak combined grid solution between Denmark and Germany in the Baltic <!-- verify: Kriegers Flak combined grid solution, DK–DE, 2020, 400 MW -->.

:::figure fig-hvdc-bipole

## Formalisation

**Why AC runs out.** A cable has ten to thirty times the capacitance of an overhead line ([[line-models]]), and so produces reactive power in proportion to its length:

:::equation line-charging-power

At 220 kV and 0.18 µF/km, about 2.7 Mvar for each kilometre, against 0.6 for a 400 kV overhead line. That current passes through the cable, and takes part of its rating, which is a limit on $S$. The active power left is:

:::equation apparent-power-pythagoras

and it falls to zero at the length where the charging power alone fills the rating:

:::equation cable-critical-length

:::figure fig-hvac-cable-reach

For the cable of the figure, which is the one of the first problem, that is 139 km; at 80 km 82 % of the rating can be used. Reactors at both ends double the reach, but there is a cost in space and weight on an offshore platform. In practice AC is used up to some 80 to 100 km <!-- verify: practical limit of HVAC offshore connections of the order of 80–100 km (compare the hvdc page) -->. A DC cable has no charging current in steady state, and its loss is the Joule loss of its two conductors:

:::equation hvdc-line-loss

with $U_\mathrm{dc}$ the voltage between them. Doubling the voltage cuts this loss by four, which is why the offshore standard moved from ±150 kV to ±320 kV and then to ±525 kV as the power per link grew. See [[hvdc]], and [[supergrids]] for the same relation over thousands of kilometres.

**Control of the offshore network.** The offshore converter is the only source of voltage in the farm's AC network: it sets the frequency and the voltage, the wind turbines follow it ([[grid-following]]), and the converter is therefore a grid-forming unit ([[grid-forming]]). Seen from the onshore grid, the link behaves like a controllable load or a source, and carries no inertia ([[low-inertia-grids]]). A *supplementary control* can make a link, or the farm's turbines through it, vary the power with the onshore frequency.

**Point-to-point versus multi-terminal.** A DC grid has a voltage everywhere and a power flow that follows the converters' orders, not the angles ([[power-flow]]). One converter at least must hold the DC voltage; the others control their power. If it is lost, another must take over, so the control is a droop on the DC voltage, in the spirit of the frequency droop of AC systems ([[excitation-and-governors]]).

**The DC fault problem.** A short circuit across a DC cable is seen by every converter on the network. An AC current has a zero crossing a hundred times a second where an air gap can interrupt it. A DC current has none. The only thing that limits its rise, at first, is the inductance in the loop:

:::equation inductor-voltage

with the full DC voltage across it, the current rises by $U/L$, thousands of amperes per millisecond in the problem below. A modular multilevel converter with half-bridge sub-modules cannot block this: even with all its transistors turned off, the AC grid drives current into the fault through the freewheeling diodes <!-- verify: half-bridge MMC cannot block DC fault current via anti-parallel diodes; full-bridge and hybrid MMC can -->. There are three ways out:

- **Accept the outage**, as in a point-to-point link: the converters stop, the AC breakers open, the link restarts after the fault is cleared. It is simple, and acceptable only if one link is not the main supply of a region.
- **Converters that can block**: full-bridge or hybrid MMC, which can bring the voltage across the fault to zero. They cost more and lose more.
- **DC circuit breakers** at the ends of every cable, which isolate the faulty cable and keep the rest running. They must interrupt a rising current within a few milliseconds, and absorb the energy stored in the inductance. Three kinds exist: *mechanical* breakers with a resonant circuit that forces a zero crossing; *solid-state* ones with semiconductors, which are fast and have high conduction losses; and *hybrid* ones, with a fast mechanical switch in a branch with low losses and a semiconductor branch that takes over to break the current <!-- checked (fact-check): ABB announced the first hybrid HVDC breaker in November 2012, current interrupted within about 5 ms, 9 kA class; later breakers at Zhangbei at 500 kV level -->.

:::figure fig-dc-grid-offshore

## Orders of magnitude

AC cables of 220 kV and 300 to 400 MVA reach 80 to 100 km before charging current takes most of their rating. DC links of 400 MW to 2 GW at ±150 to ±525 kV, with a line loss of about 3 % per 1000 km as in [[hvdc]] (for a 100 km export cable, a few tenths of a percent) plus 0.5 to 1 % in each station. A DC fault: 3.2 kA/ms at 320 kV across an assumed 0.1 H, so 10 kA in under 3 ms. A hybrid DC breaker: a few milliseconds to open.

## Toward the grid

**A 2 GW infeed.** The loss of one 2 GW link is the largest single loss for many systems. The reference incident of Continental Europe is 3 GW, and smaller systems have a smaller allowance for their largest loss: a 2 GW link is a large share of the problem of [[frequency-stability]], and grid codes ask HVDC links to ride through faults and to limit their ramps. **Standardisation** is the second obstacle: a multi-vendor DC grid needs a common voltage level, control interface and protection scheme, which the manufacturers do not yet share. **Regulation** is the third: who owns a cable that serves two countries and a wind farm? See [[interconnection]].

**The long view.** Offshore grids are the building blocks of the long links of [[supergrids]], and a first use of grid-forming control at transmission scale ([[grid-forming]]).

## Problems

:::problem offshore-cable-reach

:::problem dc-fault-current-rise

## Sources

- C. Meyer, M. Höing, A. Peterson, R. W. De Doncker, "Control and design of DC grids for offshore wind farms", *IEEE Transactions on Industry Applications*, 43(6), 2007.
- D. Van Hertem, M. Ghandhari, "Multi-terminal VSC HVDC for the European supergrid: obstacles", *Renewable and Sustainable Energy Reviews*, 14(9), 2010.
- J. Häfner, B. Jacobson, "Proactive hybrid HVDC breakers: a key innovation for reliable HVDC grids", CIGRE Bologna Symposium, 2011. <!-- verify: title, venue, year -->
- CIGRE Working Group B4.57 and B4.58, technical brochures on the development and operation of multi-terminal DC grids. <!-- verify: numbers and titles -->
- TenneT, *2 GW Program* (platform standard), project documentation. <!-- verify: title and year -->
- N. Flourentzou, V. G. Agelidis, G. D. Demetriades, "VSC-based HVDC power transmission systems: an overview", *IEEE Transactions on Power Electronics*, 24(3), 2009.
