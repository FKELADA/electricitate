---
title: "Geomagnetic storms and induced currents"
type: phenomenon
part: future
summary: "A storm on the Sun can shake the Earth's magnetic field, and by Faraday's law that induces voltages along power lines. The resulting quasi-DC currents saturate transformers, which then absorb reactive power and make harmonics. In 1989 this blacked out Quebec in about 90 seconds."
prerequisites: [faraday-lenz-law, transformer]
links:
  - { to: faraday-lenz-law, type: derives-from, note: a changing field induces an electric field in the ground }
  - { to: transformer, type: related, note: DC currents saturate cores }
  - { to: major-blackouts, type: related, note: Quebec, 13 March 1989 }
  - { to: magnetic-flux, type: derives-from, note: the core's flux and its saturation }
  - { to: transmission-lines, type: related, note: long lines make the biggest voltage sources }
  - { to: three-phase-systems, type: related, note: why the neutral carries the sum }
  - { to: earthing-systems, type: related, note: grounded neutrals give the current its path }
  - { to: harmonics, type: related, note: the distorted magnetising current }
  - { to: voltage-control, type: related, note: the extra reactive demand }
  - { to: protection, type: related, note: relays and SVCs that trip on harmonics }
  - { to: hvdc, type: related, note: DC links in the same field }
  - { to: digital-twins, type: related, note: forecasting and real-time monitoring }
equations: [faraday-integral, gic-loop-current, ohm-law]
problems: [gic-two-substations]
---

## Story

**From the Sun to the ground.** The Sun sometimes throws out a *coronal mass ejection* (CME), a cloud of magnetised plasma of billions of tonnes. If it is aimed at Earth it arrives after one to three days <!-- verify: CME transit time Sun–Earth, typically 1–3 days, fastest about 17 hours in 1859 -->, and presses on the Earth's magnetic field. Electric currents in the ionosphere and the magnetosphere then change, and the magnetic field at the ground varies by hundreds of nanotesla in minutes, a *geomagnetic storm* <!-- verify: ground magnetic variations of hundreds of nT in minutes in strong storms, against a steady field of about 50 000 nT at mid-latitudes -->. Against the steady field of about 50 000 nT the change is small, but it is fast, and Faraday's law responds to the rate of change.

**Faraday does the rest.** A changing magnetic field comes with an electric field, by [[faraday-lenz-law]]. In the ground, a conductor, that electric field, the *geoelectric field*, drives currents. Its size depends on how fast the field changes and on the ground: it is larger on resistive rock, such as the igneous rock of the Canadian Shield, than on conductive sediments <!-- verify: geoelectric fields are larger over resistive igneous rock (Canadian Shield, Scandinavia) than over conductive sediments -->, and near coasts. Typical figures are around 1 V/km in a strong storm, and several V/km in extreme ones <!-- verify: geoelectric field values in strong storms, order 1–10 V/km (Pulkkinen et al. 2012, 2017; NERC benchmark of 8 V/km in TPL-007) -->. A volt per kilometre is nothing to a person, but a line of hundreds of kilometres is a source of hundreds of volts, in series with a circuit that has a very low resistance.

**A telegraph, first.** The first victims were telegraph operators. On 1 September 1859 Richard Carrington saw a flare on the Sun, and within a day a huge storm disturbed telegraph systems in Europe and North America, with sparks and shocks, and some operators worked with their batteries disconnected <!-- verify: Carrington flare 1 Sept 1859 (Carrington, MNRAS 1860); storm of 1–2 September 1859 and telegraph effects (Boteler 2006) -->. The "Carrington event" is the reference extreme for a storm, and an event of that size today would meet a network of hundreds of thousands of kilometres of long lines <!-- verify: Carrington-class events, return period estimates of 1 in 100 to 1 in 500 years, wide range -->.

**Quebec, 1989.** At 02:44 on 13 March 1989, a storm brought down the Hydro-Québec grid in about 90 seconds, leaving some six million people without power for about nine hours <!-- verify: Hydro-Québec 13 March 1989, collapse in about 92 seconds, 6 million customers, about 9 hours (Bolduc 2002) -->. Quebec has resistive rock and long 735 kV lines carrying hydro from the north, the ideal circumstances <!-- verify: Hydro-Québec 735 kV network on the Canadian Shield, long lines from the north -->. The static VAr compensators of the network, which absorb or supply reactive power (see [[voltage-control]]), tripped on the harmonic distortion, the voltage fell, and the network separated <!-- verify: seven SVCs tripped on harmonics (Bolduc 2002) -->. On the same night a step-up transformer at a nuclear plant in New Jersey was damaged <!-- verify: Salem nuclear plant step-up transformer damaged, 13 March 1989 -->. After the Halloween storms of October 2003 a regional blackout hit Malmö, Sweden, for a few tens of minutes, and transformers were damaged in South Africa <!-- verify: Malmö blackout 30 October 2003 (Wik et al. 2008); Eskom transformer damage, late 2003 -->. In May 2024 the strongest storm in two decades, rated G5 by NOAA, caused auroras at low latitudes, but no large outage <!-- checked (fact-check): 10–11 May 2024 storm, G5 on the NOAA scale, first since October 2003; no grid collapse reported -->; operators had been warned, by NOAA's first severe-storm watch in about two decades and a call with the grid reliability coordinators <!-- checked (fact-check): NOAA watch and coordination call, CBS News 2024 -->.

:::figure fig-gic-loop

## Formalisation

**The loop.** A line between two substations, each with a transformer whose neutral is grounded, forms a circuit through the ground. Faraday's law, integrated on the loop:

:::equation faraday-integral

gives an induced voltage that acts along the line. The ground path is broad and a good conductor, so it carries no voltage of its own, and in a uniform field the voltage in the line is the field times the line length. The changes take seconds to minutes, so inductances are negligible, and Ohm's law decides:

:::equation gic-loop-current

With 1 V/km, 200 km and 3 Ω, the *geomagnetically induced current* (GIC) is 67 A (see the problem). It splits into one third in each phase of a transformer, and it reverses when the field does. Long, high-voltage lines matter most: the induced voltage grows with the length, while the resistance of the loop, with several conductors in parallel and big windings, stays at a few ohms.

**What a transformer does with a DC current.** A transformer's core carries an alternating flux that stays below the knee of its magnetisation curve. A quasi-DC current in a winding adds a constant offset to the flux, which a core cannot decay. Over each cycle, in one direction the peak flux crosses the knee and the core saturates, and the magnetising current, normally a fraction of a percent of the rated current <!-- verify: transformer no-load magnetising current, typically 0.2–2 % of rated current -->, becomes a sharp spike (see [[transformer]], [[magnetic-flux]]):

:::figure fig-gic-saturation

This *half-cycle saturation* has three consequences. First, the spikes are rich in harmonics, even and odd, which flow into the network, heat other equipment and trip relays and capacitor banks ([[harmonics]], [[protection]]). Second, the magnetising current is inductive: the transformer absorbs reactive power, roughly in proportion to the GIC and to the voltage <!-- verify: reactive power absorbed by a transformer under GIC, roughly proportional to GIC and to voltage -->, and when many transformers do so at once the voltage sags across a whole region ([[voltage-control]]). Third, the flux is pushed outside the core, into the tank and structure, where it heats them: hot spots can damage the insulation, and a transformer's life is shortened even if it does not fail at once. The design matters: a three-limb core offers a high-reluctance path to the DC flux and is less sensitive, while single-phase units and five-limb or shell-type cores are more sensitive <!-- verify: three-limb transformers less susceptible to GIC than single-phase banks, shell-type and five-limb cores -->.

## Orders of magnitude

A moderate storm gives a geoelectric field of a few tenths of a volt per kilometre; a severe one, a few volts per kilometre. With a 200 km, 3 Ω loop, the neutral current is then 20 A and 300 A for 0.3 and 4.5 V/km. In an actual network the GICs are computed on the whole meshed network of resistances, since the field also drives currents through the shorter lines and transformers nearby, and the largest values are at the ends of the long lines and in the substations at the edge of the network ([[network-graph]]). A transformer can saturate on a few tens of amperes of DC in its neutral <!-- verify: order of magnitude of GIC that saturates a large transformer -->, which is small against its rated current of hundreds of amperes, but large against its normal magnetising current.

## Toward the grid

**Mitigation.** *Design*: build transformers that tolerate a DC flux, or fit a *neutral-blocking device*: a capacitor in the neutral blocks DC, with a bypass that closes when a fault current needs a path to ground <!-- verify: neutral-blocking capacitors in transformer neutrals, with fault bypass; used in North America -->. A resistor in the neutral does less, but raises the loop resistance in the equation above. *Operation*: when a storm is forecast, operators postpone maintenance, bring more generation and reactive reserve online, reduce the loading of the most exposed transformers and switch off sensitive protection settings. *Monitoring*: GIC sensors in neutrals, and magnetometers, feed real-time models ([[digital-twins]]).

**Forecasting.** The Sun is watched by satellites, and CMEs can be seen leaving it. A spacecraft at the first Lagrange point, about 1.5 million km from Earth, measures the solar wind roughly 15 to 60 minutes before it arrives <!-- verify: DSCOVR and ACE at L1, lead time 15–60 minutes -->. National agencies, such as NOAA's Space Weather Prediction Center, issue warnings on a scale from G1 to G5. The uncertain part is the direction of the magnetic field in the cloud (the southward component) when it arrives, which sets how strong the storm will be and is only known late.

**Standards.** In the United States, the NERC standard TPL-007 requires owners of the bulk power system to assess their network against a benchmark storm and to mitigate the risk <!-- verify: NERC TPL-007-1 (2016), later versions; benchmark geoelectric field 8 V/km --> . The solar cycle peaks about every 11 years, and the current one reached its maximum in 2024 to 2025 <!-- verify: solar cycle 25 maximum, 2024–2025 -->, but a big storm can happen at any time of it.

**A different risk.** Unlike a heat wave ([[climate-resilient-grids]]), a geomagnetic storm hits widely and quickly, and equipment such as large transformers has lead times of a year or more <!-- verify: lead time for large power transformers, 1–2 years or more -->. As in many of the [[major-blackouts]], the danger is not one fault but many components stressed at once, over a whole region.

## Problems

:::problem gic-two-substations

## Sources

- R. Pirjola, "Review on the calculation of surface electric and magnetic fields and of geomagnetically induced currents in ground-based technological systems", *Surveys in Geophysics*, 26, 2005.
- L. Bolduc, "GIC observations and studies in the Hydro-Québec power system", *Journal of Atmospheric and Solar-Terrestrial Physics*, 64(16), 2002.
- D. H. Boteler, R. J. Pirjola, H. Nevanlinna, "The effects of geomagnetic disturbances on electrical systems at the Earth's surface", *Advances in Space Research*, 22(1), 1998.
- A. Pulkkinen et al., "Geomagnetically induced currents: science, engineering, and applications readiness", *Space Weather*, 15, 2017.
- M. Wik et al., "Space weather events in July 1982 and October 2003 and the effects of geomagnetically induced currents on Swedish technical systems", *Annales Geophysicae*, 26, 2008.
- R. C. Carrington, "Description of a singular appearance seen in the Sun on September 1, 1859", *Monthly Notices of the Royal Astronomical Society*, 20, 1860.
- M. Lehtinen, R. Pirjola, "Currents produced in earthed conductor networks by geomagnetically-induced electric fields", *Annales Geophysicae*, 3, 1985.
- NERC, *Reliability Standard TPL-007: Transmission System Planned Performance for Geomagnetic Disturbance Events*. <!-- verify: current version -->
- NOAA Space Weather Prediction Center, event summary and service assessment of the May 2024 geomagnetic storm. <!-- verify: exact title -->
