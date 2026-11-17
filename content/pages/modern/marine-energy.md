---
title: Marine energy
type: device
part: modern
year: 1966
summary: "Tides, currents, waves and temperature differences in the sea can all drive generators. Tides are the most predictable energy source there is, but ocean power is still a niche of about half a gigawatt, with only the tidal barrage mature."
prerequisites: [wind-power]
links:
  - { to: generation-technologies, type: related }
  - { to: wind-power, type: related, note: the same cube law of a turbine in a moving fluid }
  - { to: converters, type: related, note: most devices connect through converters }
  - { to: grid-following, type: related }
  - { to: low-inertia-grids, type: related }
  - { to: hvdc, type: related, note: subsea cables }
  - { to: thermal-power-plants, type: related, note: OTEC is a heat engine with a very small temperature difference }
---

## Story

**La Rance, 1966.** The tidal power station on the Rance estuary, near Saint-Malo in Brittany, was inaugurated in 1966 and has 24 bulb turbines of 10 MW, 240 MW in total <!-- verify: La Rance, inaugurated 1966, 24 × 10 MW = 240 MW -->. A barrage closes the estuary, and the turbines work with the water flowing in both directions, and can also pump. For 45 years it was the largest tidal plant in the world, and it has been running since then, with a yearly output of about 500 GW h <!-- verify: La Rance annual output about 500–540 GWh -->. In 2011 it was overtaken by Sihwa Lake in South Korea, of 254 MW, a tidal station built on a barrage that existed already for flood control <!-- verify: Sihwa Lake Tidal Power Station, 254 MW, commissioned 2011 -->. Few new barrages have followed: they close an estuary, with consequences for sediments, fish and birds.

**Four sources of ocean energy.** The sea offers:

- **Tidal range**: the difference in water level between high and low tide, used with a barrage or a lagoon.
- **Tidal streams**: the currents that the tide pushes through straits and around headlands, used with underwater turbines.
- **Waves**: the energy that wind puts into the surface.
- **Thermal and chemical gradients**: the difference of temperature between warm surface water and cold deep water (OTEC) and the difference of salinity between river and sea water.

The first two come from the motion of the Moon and the Sun and of the Earth, and are predictable years ahead; the others follow the weather or the climate.

## Formalisation

**The energy of a tidal basin: an estimate.** Suppose a basin of area $A$ is filled at high tide and held there, and that the sea outside then falls by the tidal range $R$. If the basin is emptied through turbines, its water mass has its centre of mass lowered by about $R/2$. With the water density $\rho_\mathrm{m} \approx 1025$ kg/m³ the potential energy released is of order

$$W \approx \tfrac{1}{2}\,\rho_\mathrm{m}\,g\,A\,R^{2}.$$

This is an order of magnitude, not a law of the registry: it assumes vertical walls, that the basin empties completely and that the head is fully used. Real stations use only a part of it. For $A = 22$ km² and $R = 8$ m, values of order those of La Rance <!-- verify: La Rance basin area about 22 km², mean tidal range about 8 m, maximum 13 m -->, it gives $W \approx 7\times10^{12}$ J, or about 2 GW h per emptying. With two emptyings a day this is about 4 GW h per day, to be compared to the actual 1.4 GW h per day (500 GW h per year): the real plant uses about a third of the ideal. The factor $R^2$ shows that range is what matters: a site with double the range has four times the energy per tide.

**Tidal streams follow the cube law.** A tidal turbine is a wind turbine under water. The power it captures is the same as for wind:

:::equation wind-turbine-power

:::figure fig-tidal-vs-wind

with the density {{sym:massDensity}} of sea water, about 1025 kg/m³ against 1.2 kg/m³ for air <!-- verify: sea water density 1025 kg/m³, air 1.2 kg/m³ -->. The water is about 840 times denser. For the same power per square metre of rotor, the speeds satisfy $1025\,v_\mathrm{w}^3 = 1.2\,v_\mathrm{a}^3$. A current of $v_\mathrm{w} = 2$ m/s therefore carries as much power per square metre as an air flow of $v_\mathrm{a} = 2\,(1025/1.2)^{1/3} \approx 19$ m/s, a gale. A rotor of 20 m in diameter in a 3 m/s stream captures, at $C_\mathrm{P} = 0.4$, about $\tfrac12 \cdot 1025 \cdot 314 \cdot 27 \cdot 0.4 \approx 1.7$ MW. This is why turbines of 1 to 2 MW with small rotors are practical, and why the rated power is reached at only 2 to 3 m/s. The cube law also means that the output follows the spring–neap cycle (the 14-day alternation of larger and smaller tides) strongly.

**Waves.** A wave carries power per metre of crest, of order 10 to 50 kW/m in good ocean sites <!-- verify: typical annual mean wave power 20–70 kW/m on Atlantic coasts of Europe -->. Devices include the *oscillating water column* (the waves push air through a turbine in a chamber), *point absorbers* (a buoy that heaves against a fixed reference) and *attenuators* such as the Pelamis, a floating chain of hinged cylinders that was tested in Scotland and Portugal around 2004–2008, and whose developer went into administration in 2014 <!-- verify: Pelamis P1/P2, Agucadoura Portugal 2008, EMEC Orkney, Pelamis Wave Power administration in 2014 -->. Hundreds of designs have been tested, and no one dominates. The sea is a hard place: the largest wave in a decade may be 10 times the average, and the structure must survive it at an acceptable cost. Wave energy remains mostly at the prototype stage.

**OTEC and salinity.** Ocean thermal energy conversion runs a heat engine between the warm tropical surface water, about 25 °C, and the cold water pumped from 1000 m depth, about 5 °C. The limit is, from the Carnot relation:

:::equation carnot-efficiency

$1 - 278/298 \approx 6.7\,\%$ with absolute temperatures. After the pumping of large water flows through the long cold-water pipe, a net efficiency of 2 to 3 % remains <!-- verify: OTEC net efficiency of the order of 2–3 % -->. The energy is there, but the machines and pipes must be huge for each megawatt, so plants have been pilot size only. Salinity-gradient power (osmotic power) uses the energy released when fresh and salt water mix through a membrane; a pilot plant was run by Statkraft in Norway from 2009 and stopped in 2013 <!-- verify: Statkraft osmotic power prototype at Tofte, 2009–2013 -->.

## Orders of magnitude

- Tidal range of 5 to 10 m is "good" for a barrage; the Bay of Fundy exceeds 15 m <!-- verify: Bay of Fundy largest tides, over 15 m -->.
- Tidal streams of 2.5 to 3.5 m/s are attractive; the energy density at 3 m/s is about 14 kW per m² of flow <!-- verify: ½ × 1025 × 27 ≈ 13.8 kW/m² -->.
- Installed marine energy: about 0.5 GW worldwide, of which most is the two big barrages, La Rance (240 MW) and Sihwa (254 MW) <!-- verify: IEA-OES/IRENA, global ocean energy capacity about 0.5 GW (2023) -->. This is about a thousandth of the installed wind capacity.

## Toward the grid

**Predictability, the great virtue.** The tide can be forecast years ahead, to a precision of centimetres and minutes. No other renewable resource offers this. The weakness is the timing: output follows the Moon's day of 24 h 50 min, not the human day, with two cycles per day, so that the peak moves later every day, and the output varies between springs and neaps over two weeks. A single site can not supply a firm profile, but several sites with different phases (the tide arrives at different times around the coast) make a smoother total. For the operator ([[system-operators]]), the tidal output is a perfectly known part of the generation schedule.

**Mostly converters.** Barrage turbines of La Rance are bulb units with synchronous generators. For many newer devices, the speed of the turbine varies with the flow, the waves are irregular and the output oscillates at the wave period (seconds), so devices connect through back-to-back converters (see [[converters]]). They are then *grid-following* sources ([[grid-following]]) with no inertia of their own, and with fault current limited by the converter, and they are not a help to [[low-inertia-grids]] unless they are asked to be grid-forming. The wave period creates a power fluctuation of its own that needs smoothing, by the inertia of the rotor or by a storage on the DC link.

**Cables and environment.** The devices are far from the load, in a place with corrosion, marine growth, storms, and difficult maintenance. The export is by a subsea cable, AC for short distances and [[hvdc]] for long ones, with the cost and the failures of cables as a risk. MeyGen, in the Pentland Firth in Scotland, the first large tidal stream array, began its first phase of four 1.5 MW turbines in 2016 <!-- verify: MeyGen phase 1A, four turbines of 1.5 MW, first power in November 2016, Pentland Firth -->; it showed that the technology can deliver, and also the high cost per kilowatt-hour of small series. For the near future, marine energy will matter regionally (islands, estuaries), not globally.

## Sources

- R. H. Charlier, C. W. Finkl, *Ocean Energy: Tide and Tidal Power*, Springer, 2009 <!-- verify: title and year -->.
- Ocean Energy Systems (IEA-OES), *Annual Report*, various years.
- IRENA, *Renewable Capacity Statistics*, annual, and *Innovation Outlook: Ocean Energy Technologies*, 2020 <!-- verify: IRENA Innovation Outlook: Ocean Energy Technologies, 2020 -->.
- J. Twidell, T. Weir, *Renewable Energy Resources*, Routledge, 3rd ed., 2015 (basin energy and wave power estimates).
