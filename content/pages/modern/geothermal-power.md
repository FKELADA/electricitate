---
title: Geothermal power
type: device
part: modern
year: 1904
summary: "Steam or hot water from the Earth's crust drives a turbine. The source is steady, so geothermal plants run almost all year with a synchronous generator, but the low temperature caps their efficiency at about a tenth."
prerequisites: [synchronous-machine]
links:
  - { to: generation-technologies, type: related, note: one of the renewable, synchronous technologies }
  - { to: thermal-power-plants, type: special-case-of, note: a steam or organic cycle with a natural heat source }
  - { to: synchronous-machine, type: derives-from }
  - { to: low-inertia-grids, type: related, note: provides inertia }
  - { to: frequency-control, type: related }
  - { to: flexibility, type: related }
  - { to: all-electric-world, type: related, note: ground-source heat pumps are a different thing }
---

## Story

**Lighting five bulbs at Larderello.** The Larderello region of Tuscany had been known for its natural steam jets and its boric acid industry for a long time. On 4 July 1904 Prince Piero Ginori Conti ran a small steam engine coupled to a dynamo with that steam and lit a few light bulbs <!-- verify: Larderello 1904, Piero Ginori Conti, a dynamo driven by natural steam lit five bulbs (date 4 July 1904) -->. The first commercial power station followed in 1913, with a 250 kW turbine <!-- verify: Larderello 1913, first commercial geothermal plant, 250 kW -->. Larderello is still producing today, and is the oldest geothermal field in use for electricity.

**Where the heat comes from.** The temperature of the Earth's crust rises with depth by about 25 to 30 K per kilometre in ordinary regions <!-- verify: mean continental geothermal gradient 25–30 K/km -->. The heat comes from the slow decay of radioactive elements in the rocks and from the heat left from the formation of the planet. At 3 km, an ordinary region therefore reaches about 100 °C, which is too cold for a good power plant. A good resource needs a much higher gradient: near plate boundaries, volcanoes and rifts, where hot rock or magma lies close to the surface, and where water in permeable rock carries the heat up. Iceland, Kenya's Rift Valley, Indonesia, the Philippines, New Zealand, western USA and Tuscany are of this kind.

**Types of resource and plant.** Plants are grouped by the fluid that comes out of the well:

- **Dry steam** fields, such as Larderello and The Geysers in California, give steam that goes directly to the turbine. They are rare.
- **Flash** plants use water above about 180 °C under pressure. When the pressure falls at the surface, part of it flashes to steam, which drives the turbine <!-- verify: flash plants typically need reservoir temperatures above about 180 °C -->. This is the most common type.
- **Binary** plants use lower temperatures, from about 100 to 180 °C. The geothermal water gives its heat to a second fluid with a low boiling point (an *organic Rankine cycle*, ORC), which drives the turbine and is condensed again. The brine is sent back underground without being released.
- **Enhanced geothermal systems** (EGS) create the resource where the rock is hot but dry or impermeable: water is injected at high pressure to open fractures, and circulates between an injection well and a production well. Oil and gas drilling methods (horizontal wells, multi-stage fracturing) have made this more promising: Fervo Energy has demonstrated EGS wells in Nevada (2023) and is building a larger plant in Utah <!-- verify: Fervo Project Red in Nevada, about 3.5 MW, 2023; Cape Station in Utah, first phase planned about 100 MW from 2026 -->. It remains young, and costs and long-term performance are still being shown.

## Formalisation

**A heat engine fed by a modest temperature.** Every thermal plant is limited by the second law. Heat is taken at an absolute temperature $\Theta_\mathrm{h}$ and rejected at $\Theta_\mathrm{c}$:

:::equation carnot-efficiency

Geothermal sources are cool, so the limit is low. Take a binary plant with brine at 150 °C (423 K) rejecting heat to air at 25 °C (298 K): the limit is $1 - 298/423 \approx 30\,\%$. A steam power plant at 565 °C and 30 °C could reach, in theory, about 64 %. Real engines reach a fraction of the limit, and the net output of a geothermal plant also pays for the well pumps and cooling fans. Net efficiencies are about 10 to 15 % of the heat taken from the brine <!-- verify: typical geothermal plant net conversion efficiency about 10–15 % (DiPippo) -->.

:::figure fig-carnot-technologies

**What the low efficiency means.** The plant needs a lot of heat for each kilowatt-hour: with 12 % efficiency, 1 kW h of electricity means 8.3 kW h of heat, 7.3 kW h of which goes to the cooling system. The heat is free, but wells are expensive, and drilling is the main part of the cost. Cooling is a real constraint in the hot desert climate where many fields lie: hot air lowers $\Theta_\mathrm{h}-\Theta_\mathrm{c}$ and so the output in summer.

**Heat from the ground is not always geothermal power.** A *ground-source heat pump* uses the nearly constant temperature of the soil at a few metres to some tens of metres, around 10 to 15 °C, as the cold source for a heat pump. It consumes electricity and delivers heat to a building. It does not generate electricity and it is not geothermal power. Its performance is set by the pump, see {{eq:carnot-heat-pump}} and [[all-electric-world]]. Geothermal *heat*, in contrast, uses hot water directly for district heating, as in Reykjavik, with no heat pump needed.

**A resource that does not run out of fuel.** A well extracts heat faster than the rock replaces it by conduction, so a field can cool down, and the extraction is managed by reinjecting the brine and spacing the wells. This is why geothermal energy is called renewable only if it is managed with care over decades.

## Orders of magnitude

- Gradient: 25 to 30 K per kilometre; good resources 100 K/km or more.
- Binary plants: 100 to 180 °C; flash plants above 180 °C.
- Net electrical efficiency: about 10 to 15 %.
- Capacity factor: typically 70 to 90 %, among the highest of all sources <!-- verify: geothermal capacity factors, IRENA about 70–85 % worldwide -->.
- World capacity: about 15 to 16 GW at the end of 2023 <!-- verify: IRENA Renewable Capacity Statistics, global geothermal about 14.9–16 GW -->, much less than wind (about 1000 GW) or solar PV (over 1500 GW) <!-- verify: global wind and PV capacities end of 2023, order of magnitude -->.
- The largest producers are the United States (about 3.9 GW), Indonesia, the Philippines, Turkey, New Zealand, Mexico, Kenya, Italy and Iceland <!-- verify: ranking and values by country, IRENA / ThinkGeoEnergy -->. In Iceland and Kenya geothermal gives a large part of the electricity (of the order of 25 to 45 %) <!-- verify: share of geothermal in the electricity of Iceland (~30 %) and Kenya (~40–45 %) -->.

## Toward the grid

**A synchronous, baseload source.** A geothermal plant has a steam or ORC turbine on the shaft of a [[synchronous-machine]]. It gives inertia and short-circuit current like a coal or nuclear unit, with a speed governor and an excitation system (see [[excitation-and-governors]]), and the machine responds to the grid frequency as in [[swing-equation]]. In a system that adds converter-connected wind and solar, such units are a source of the inertia that [[low-inertia-grids]] are missing.

**Steady output.** Because the heat source does not vary with weather, the plant produces nearly all the time at nearly full power, a *baseload* profile. The wells and the turbine are expensive and the fuel is free, so the economy pushes to run at the highest output. This has been the usual mode. Plants can however follow a schedule: Kenya, Iceland and New Zealand, and also some American plants, use some geothermal capacity at part load or provide reserve in [[frequency-control]], and EGS developers speak of using the reservoir as a flexible, thermal store <!-- verify: flexible operation of geothermal plants, e.g. Kenya, New Zealand and Fervo's claims of flexibility -->. A geothermal plant lowers the *residual load* seen by the other plants only modestly, since its output is flat. See [[flexibility]].

**Location.** The good fields are where the rock is hot, not where the demand is, so the grid connection may be a weak, long line. Like hydropower, geothermal is a site-based source.

**Induced seismicity and other impacts.** Injecting or extracting fluid changes the pressure in the rock and can cause small earthquakes, mostly too weak to be felt. Strong events have happened with EGS: the project in Basel (Switzerland) was stopped after an earthquake of magnitude 3.4 in December 2006, which caused damage and claims <!-- verify: Basel deep heat mining, 8 December 2006, ML 3.4, stopped -->; a magnitude 5.5 earthquake near Pohang (South Korea) in November 2017 was linked by an investigation panel in 2019 to the nearby EGS project <!-- verify: Pohang, 15 November 2017, Mw 5.5, government-commissioned panel 2019 linked to EGS stimulation -->. Other impacts are local: hydrogen sulphide and carbon dioxide in the gas of some fields (flash plants emit some CO₂, much less per kW h than gas, binary plants emit almost none), water use, land subsidence if the fluid is not reinjected, and the footprint of well pads.

## Sources

- R. DiPippo, *Geothermal Power Plants: Principles, Applications, Case Studies and Environmental Impact*, Butterworth-Heinemann, 4th ed., 2016.
- IRENA, *Renewable Capacity Statistics*, annual.
- IEA, *The Future of Geothermal Energy*, 2024 <!-- verify: IEA report on geothermal published in December 2024 under this title -->.