---
title: Hydropower
type: device
part: electrification
year: 1882
summary: "Falling water drives a turbine and a many-poled synchronous generator. Hydro is the oldest large source of electricity and still the flexible backbone of many grids, with fast starts and the only mature bulk storage, pumped storage."
prerequisites: [synchronous-machine]
links:
  - { to: synchronous-machine, type: derives-from, note: salient-pole generators }
  - { to: generation-technologies, type: related }
  - { to: excitation-and-governors, type: related, note: the governor and the water column }
  - { to: swing-equation, type: related }
  - { to: frequency-control, type: used-in, note: fast reserves }
  - { to: battery-storage, type: related, note: pumped storage is the other store }
  - { to: pearl-street-1882, type: contemporary-of }
  - { to: war-of-the-currents, type: related, note: Niagara }
  - { to: low-inertia-grids, type: related }
equations: [hydro-power, synchronous-speed]
---

## Story

**The first hydro plant.** Water wheels drove mills for two thousand years. The first hydroelectric plant is usually dated to 1882, on the Fox River at Appleton, Wisconsin, the Vulcan Street plant, with a small DC dynamo lighting a house and a paper mill <!-- verify: Vulcan Street Plant, Appleton, Wisconsin, September 1882, about 12.5 kW, DC; sometimes called the first hydroelectric central station in North America -->. It opened in the same year as [[pearl-street-1882]].

**Turbines.** The modern water turbine came before electricity. Benoît Fourneyron built a reaction turbine in the 1820s and 1830s <!-- verify: Fourneyron, outward-flow turbine, 1827 first, 1832 prize -->. James B. Francis, in Lowell, Massachusetts, developed the inward-flow turbine that bears his name in the 1840s <!-- verify: Francis turbine, 1849 -->. Lester Pelton invented the impulse wheel for high heads in California in the 1870s <!-- verify: Pelton wheel, patented 1880 -->, and Viktor Kaplan, in Brno, devised the adjustable-blade propeller turbine for low heads around 1913 <!-- verify: Kaplan turbine, patent 1913 -->.

**Niagara.** The Adams power station at Niagara Falls started in 1895, with generators designed by Westinghouse around Tesla's polyphase patents, and then sent power to Buffalo, some 35 km away, in 1896 <!-- verify: Adams Station 1895, Westinghouse 5000 hp two-phase generators, transmission to Buffalo 1896 -->. It was a landmark in the [[war-of-the-currents]]: polyphase alternating current could carry a waterfall's power to a distant city. Hydro then gave many countries their first grids.

**Giants.** Large dams followed: Hoover (1936), Itaipu on the Brazil–Paraguay border (14 GW, 1984 onward) and the Three Gorges dam in China (22.5 GW, completed about 2012) <!-- verify: Itaipu 14 GW, first units 1984; Three Gorges 22.5 GW, 2012; Hoover 1936 -->. Three Gorges is the largest power station in the world by installed capacity.

## Formalisation

**The power of water.** A mass flow of water falls through a net head, the height difference less the losses in the pipe (penstock). Each second a volume {{sym:volumeFlowRate}} falls through {{sym:hydraulicHead}}, and the electric power at the generator terminals is:

:::equation hydro-power

with {{sym:efficiency}} the combined efficiency of turbine and generator, 0.85 to 0.95 for a large plant <!-- verify: hydro plant overall efficiency of 85–95 % -->. A flow of 100 m³/s through 100 m of head, at 90 %, gives about 88 MW.

**Types of plant.** A *run-of-river* plant has little storage and takes whatever flows; its output follows the river. A *reservoir* plant stores water behind a dam, and the operator chooses when to use it: this is a dispatchable plant. *Pumped storage* has two reservoirs, one above the other, and moves water up when power is cheap and down when it is dear. By head: low (under about 30 m, run-of-river, Kaplan), medium (30 to 300 m, Francis) and high (above about 300 m, Pelton) <!-- verify: usual head ranges of Kaplan, Francis, Pelton turbines -->.

**Turbines match head and flow.** Low head with a large flow suits the Kaplan, a propeller whose blades turn to follow the flow. The Francis, the most common, takes water radially inward through guide vanes and fits a wide range. At high head and small flow the Pelton wheel has a jet that hits buckets on a wheel, driven by pressure converted wholly to speed. The same equation applies to all: what changes is the shape that wastes the least.

:::figure fig-turbine-selection

**The generator.** Water turbines turn slowly, from about 60 to 750 rpm. By {{eq:synchronous-speed}}, a 50 Hz machine at 100 rpm needs 30 pole pairs, so the rotor is a wide wheel of *salient* poles, not the round cylinder of a steam turbo-generator (see [[synchronous-machine]]). Its inertia constant is lower than that of a steam machine, typically 2 to 4 s <!-- verify: hydro generator H of 2–4 s, rising with slow, large-diameter rotors --> though a large diameter gives a high moment of inertia. Hydro generators are rated from a few MW to about 1 GW per unit <!-- verify: largest hydro units around 1 GW, Baihetan 1 GW -->.

**The water column.** The governor must open and close the gates, but the water in the penstock has mass. To accelerate it, the pressure at the turbine must first fall. So when the gate opens, the turbine power *first drops* and then rises: a non-minimum-phase response, with a right-half-plane zero. A governor tuned as for a steam turbine would be unstable, so hydro governors use a large *temporary droop* with a slow reset: a high droop at fast changes and the normal droop (about 5 %) in the steady state. The details are in [[excitation-and-governors]] and in the IEEE working group model. The result is that hydro units give fast, but not instantaneous, primary reserve: a unit already spinning changes its output within seconds to tens of seconds, and one at standstill can reach full load within a few minutes, where a cold thermal plant needs hours. <!-- verify: hydro start-up from standstill to full load in about 1–5 minutes; pumped-storage mode changes in minutes -->

**Black start.** A hydro unit needs little auxiliary power: station batteries or a small diesel set are enough to open the gates and excite the generator, and the water does the rest. It is the usual first plant to restart a dead grid, since it needs no external electricity (see [[major-blackouts]]).

## Orders of magnitude

**Pumped storage.** About 70 to 80 % of the energy used to pump comes back <!-- verify: pumped storage round-trip efficiency 70–80 % --> (see {{eq:round-trip-efficiency}} and [[battery-storage]]). It makes up the largest part of the world's grid-scale storage capacity, with about 200 GW <!-- verify: pumped storage about 160–200 GW worldwide, IHA --> and holds hours of energy. Variable-speed designs use a doubly-fed induction machine or a full converter, so the pump can take a controlled power and the unit can give fast frequency response in both modes. Goldisthal, in Germany, was among the first in Europe with 2 of 4 units doubly-fed, in 2003 <!-- verify: Goldisthal 1060 MW, commissioned 2002–2004, two variable-speed units -->.

**Share.** Hydro provides about 14 to 15 % of the world's electricity, the largest renewable source <!-- verify: hydro share of world electricity, about 14–15 %, IHA, Ember -->.

**Costs.** A dam floods land and can displace people: Three Gorges is reported to have displaced over a million <!-- verify: Three Gorges resettlement, about 1.3 million people -->. It changes river flow, blocks fish and sediment, and a reservoir with decaying vegetation can emit methane, especially in the tropics <!-- verify: reservoir methane emissions in tropical reservoirs -->. Dam failures, such as Banqiao in China in 1975, caused very large loss of life <!-- verify: Banqiao 1975, tens of thousands dead, estimates vary --> . Droughts reduce output. On the other side, hydro has low emissions over its life and long plant lifetimes of many decades.

## Toward the grid

**Flexibility and reserves.** Reservoir hydro is the best flexible resource of many grids (Norway, Switzerland, Austria, Brazil, Canada, the Alps for Europe). It follows load, supplies frequency containment reserve and restoration reserve (see [[frequency-control]]), absorbs wind and solar surpluses when its reservoirs allow, and provides reactive power and voltage control.

**Inertia.** With a lower inertia constant than steam units, but with many large units, hydro still provides a significant part of the inertia of grids where it dominates. Its fast power change is a counter to a falling frequency (see [[swing-equation]], [[low-inertia-grids]]). Pumped storage in pumping mode is also a load that can be shed in seconds.

**A changing role.** As wind and solar replace thermal plants, hydro is asked to ramp more often and to start more often, which wears the machines. The old plants become the *firming* resource of a renewable grid: see [[generation-technologies]] and [[flexibility]].

## Sources

- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994 (chapter on prime movers and governing: hydraulic turbines).
- IEEE Working Group on Prime Mover and Energy Supply Models for System Dynamic Performance Studies, "Hydraulic turbine and turbine control models for system dynamic studies", *IEEE Trans. Power Systems* 7(1), 1992.
- International Hydropower Association, *Hydropower Status Report*, annual (year to check).
- J. Raabe, *Hydro Power: The Design, Use, and Function of Hydromechanical, Hydraulic, and Electrical Equipment*, VDI-Verlag, 1985.
