---
title: Space-based solar power
type: device
part: future
year: 1968
summary: "A satellite in high orbit would collect sunlight almost without interruption and beam it to a ground receiver as microwaves. Small transmissions in space have been demonstrated; gigawatt systems exist only on paper."
prerequisites: [wireless-power, electromagnetic-waves]
links:
  - { to: wireless-power, type: derives-from, note: the far-field beam and the Friis equation }
  - { to: photovoltaics, type: related, note: the collecting side of the satellite }
  - { to: electromagnetic-waves, type: related, note: frequency, wavelength and the atmospheric window }
  - { to: all-electric-world, type: related, note: the demand such a source would serve }
equations: [goubau-parameter, beam-collection-efficiency, wave-relation]
problems: [ssp-rectenna]
---

## Story

**The proposal.** In 1968, Peter Glaser, an engineer at Arthur D. Little, published in *Science* the idea of a satellite in geostationary orbit that would collect sunlight with large arrays and send the power to Earth as a microwave beam. <!-- verify: P. E. Glaser, "Power from the Sun: its future", Science 162, 1968 --> The idea is simple to state. Above the atmosphere there are no clouds, no night for most of the year, and no weather, so a given area of solar panel produces much more energy than on the ground. The difficulty is everything between the panel and the socket.

**The 1970s reference system.** After the oil crisis of 1973, NASA and the US Department of Energy studied the concept in some detail. The reference system of 1979 had satellites in geostationary orbit, each delivering about 5 GW to the ground, with a transmitting antenna of about 1 km in diameter, a frequency of 2.45 GHz and a rectenna on the ground of about 10 km by 13 km. <!-- verify: DOE/NASA Satellite Power System Concept Development and Evaluation Program, reference system 1978-1980: 5 GW at the ground, 60 satellites, 1 km antenna, 10 km by 13 km rectenna, 2.45 GHz; check the figures --> The study found no physical obstacle, but concluded that the cost of launch and of assembly in orbit was far too high. The programme ended in 1980 or soon after. <!-- verify: end of the NASA/DOE programme --> Interest returned at intervals: with studies by NASA in 1995 and 1999, <!-- verify: NASA Fresh Look Study 1995-1997 and SERT 1999-2000 --> by JAXA in Japan, and, since the 2010s, with the fall of launch prices and of the price of solar cells.

## Formalisation

**Why orbit.** The solar irradiance above the atmosphere, at the mean Earth-Sun distance, is about 1361 W/m² (the solar constant, {{sym:irradiance}}). <!-- verify: total solar irradiance of about 1361 W/m2 --> On the ground the same panel receives much less on average, because of the atmosphere, clouds, the angle of the sun and the night. In geostationary orbit, at about 36 000 km altitude, a satellite sits in the Earth's shadow only for a short time each day in the weeks around the equinoxes, up to about 70 minutes, <!-- verify: maximum eclipse duration in GEO, about 70 minutes, around the equinoxes, for about 45 days each season --> and for the rest of the year it is in sunlight. A panel there can have a capacity factor several times higher than on the ground, <!-- verify: ratio of orbital to ground capacity factor; often quoted as around 5 to 10 --> and, with the right orientation, it delivers the same power through the day, without storage.

**The chain of efficiencies.** Power passes through several stages, and the overall efficiency {{sym:efficiency}} is their product. The numbers below are illustrative, of the order given in the studies, and not those of a particular design:

1. **Photovoltaic conversion** in orbit, 20 to 30 % of the sunlight on the panel. <!-- verify: space-grade multijunction cells 30 % or more; check -->
2. **DC to microwave** conversion at the transmitter, 70 to 85 %.
3. **Beam collection**, the share of the transmitted power that reaches the receiving aperture, which can be above 90 % if the apertures are large enough (see below).
4. **Rectenna**, microwave to DC, 80 to 90 %. <!-- verify: rectenna efficiency at 2.45 GHz, 80 to 90 % at high power density; lower at low density -->
5. **Inverter and grid connection**, about 95 %.

Taking 25 %, 80 %, 90 %, 85 % and 95 % gives about 15 % from sunlight on the array to AC on the grid. That is no worse than a ground solar plant, but the cost per square metre of collecting area is far greater, because the array has to be launched and assembled. The case for space solar rests on the continuity of the supply, not on the efficiency.

:::figure fig-ssp-chain

**Why the apertures are so large.** The Friis equation of [[wireless-power]] says that the collected power depends on the product of the two apertures divided by the square of the product of wavelength and distance. A dimensionless combination of the same quantities, the Goubau parameter {{sym:goubauParameter}}, summarises it. It is the square root of the product of the transmitting area and the receiving area, divided by the wavelength and by the distance:

:::equation goubau-parameter

The wavelength follows from the frequency {{sym:frequency}} by {{eq:wave-relation}}, with the speed of light in the place of the speed. At 2.45 GHz the wavelength is about 12 cm; at 5.8 GHz, about 5 cm. For a beam with a smoothly tapered power distribution on the transmitter, the fraction of the power that falls on the receiving aperture depends only on {{sym:goubauParameter}}: <!-- verify: Goubau and Schwering 1961, collection efficiency for optimum (Gaussian-like) aperture illumination, eta = 1 - exp(-tau^2); check applicability to the registered equation -->

:::equation beam-collection-efficiency

At {{sym:goubauParameter}} equal to 1, the collection efficiency is 63 %; at 2, it is 98 %; at 3, more than 99.98 %. A design therefore aims for a value of about 2 or more. With a wavelength of 12 cm and a distance of 36 000 km, the product of the wavelength and the distance is about 4.3 million m². For a value of 2, the square root of the product of the areas must be about 8.6 million m², that is 8.6 km². Two circular apertures of equal size would each need an area of 8.6 km², a diameter of about 3.3 km. A transmitter of about 1 km and a rectenna of 10 km or more, as in the 1979 reference system, give a value of the same order, with the sizes split unevenly. The transmitter is kept smaller because it must be launched and assembled, and the receiver can be larger because it sits on the ground. The numbers here are an illustration; the problem below works through a version.

:::figure fig-ssp-beam

**Frequency.** The choice is a balance. A shorter wavelength allows smaller apertures for the same {{sym:goubauParameter}}. But the atmosphere absorbs and scatters more at higher frequencies, and rain affects the beam above a few gigahertz. 2.45 GHz and 5.8 GHz lie in bands reserved for industrial, scientific and medical uses and in a window where the atmosphere is nearly transparent. <!-- verify: ISM bands 2.45 and 5.8 GHz; atmospheric attenuation at those frequencies, including rain --> The rectenna technology is also mature at these frequencies.

**Safety and power density.** The beam would cross the atmosphere with a power density at its centre that, in the old reference design, was about 23 mW/cm² at the rectenna centre, falling below 1 mW/cm² at its edge. <!-- verify: 1979 reference design power densities (23 mW/cm2 at centre, 1 mW/cm2 at the edge) --> The rectenna site would be fenced, and the beam would pass over a limited area. Pointing a beam of this size relies on a pilot signal from the ground that the satellite locks on to; with no pilot, the phased array defocuses. <!-- verify: retrodirective phased-array concept with a pilot beam --> This is a design concept, and no system of this size has been built.

## What has been demonstrated

**Ground and aircraft tests.** Brown's helicopter (1964) and the Goldstone transmission over about 1.5 km (1975) are described in [[wireless-power]]. In Japan, small tests of microwave transmission from a ground transmitter to a receiver, with some hundreds of watts over tens of metres, took place in the 2010s. <!-- verify: JAXA and Kyoto University demonstrations, for example 1.8 kW over 55 m in 2015 --> They show that the rectenna and the phased array work. They do not show the transmission over a distance of tens of thousands of kilometres.

**In orbit.** The California Institute of Technology launched in January 2023 a prototype, the Space Solar Power Demonstrator (SSPD-1), carrying three experiments, among them MAPLE, a microwave array that sent power to a receiver on the same spacecraft and a signal to a receiver on the ground. <!-- verify: SSPD-1 launched 3 January 2023 (Transporter-6); MAPLE transmitted power wirelessly in space and a signal was detected at Caltech in Pasadena in 2023 --> The power transferred was of the order of watts at most, and the energy detected on the ground was extremely small. <!-- verify: amounts of power in MAPLE; the ground detection was a signal, not useful power --> It tested the lightweight flexible array and the steering of a beam by phasing, which are essential for a large system.

**Plans.** The Japanese space agency JAXA has had a roadmap for space solar power for years, with an in-orbit demonstration planned. <!-- verify: JAXA SSPS roadmap and the OHISAMA project, with a planned demonstration of power transmission from low orbit around 2025 --> In Europe, the European Space Agency ran the SOLARIS study from 2022 to assess feasibility and costs, and the results were presented around 2023 to 2025. <!-- verify: ESA SOLARIS preparatory programme, 2022 onward; its findings and any decision at the 2022 ministerial council --> In China and the United States, research groups have proposed designs and testbeds. <!-- verify: Chinese Bishan / Omegalink concept, and the US Air Force Research Laboratory SSPIDR / Arachne project; confirm names and status before keeping this sentence -->

**The gap.** What has been shown is milliwatts to watts in space, and kilowatts on the ground over tens of metres. What is proposed is gigawatts at 36 000 km. That is a factor of about a billion in power and of about a million in distance, and nothing in between has been built.

## Toward the grid

**Cost.** Everything depends on the cost per kilogram in orbit, on the mass per square metre of the array, and on assembling structures of kilometre size in space with robots. <!-- verify: cost studies, such as the 2008 and 2019 estimates, and the current launch prices per kilogram; leave out figures that are not confirmed --> Studies since 2010 claim that the target could be reached, but they depend on launch prices that are still reductions to come, and on large production series. Sober reading: a technical possibility, not an economic one today.

**Competition.** A ground solar plant with storage supplies the evening with batteries that are falling in price ([[battery-storage]], [[photovoltaics]]). Space solar must be cheaper than that, as well as cheaper than other low-carbon sources such as wind and nuclear power. Its remaining advantage is a source that does not vary with weather or season, which has value in a grid with high shares of renewables.

**What it would be to the grid.** A 1 GW to 5 GW rectenna is a large DC source at one point. It would connect through converters, as in [[hvdc]] or [[converters]], and would add no inertia, in the sense of [[low-inertia-grids]]. The grid that it would feed is the one in [[all-electric-world]], with a demand that is greater than today.

**Status.** In summary:

- **Real today:** microwave power transfer at short range, rectennas, phased arrays, small in-orbit tests.
- **Plausible:** pilot satellites of kilowatts to a megawatt in the 2030s, if funding is found. <!-- verify: any announced timeline; remove if not supported -->
- **Speculative:** gigawatt systems in geostationary orbit that are competitive with ground sources.

## Problems

:::problem ssp-rectenna

## Sources

- P. E. Glaser, "Power from the Sun: its future", *Science*, 1968. <!-- verify: volume 162, pages, year -->
- US Department of Energy and NASA, *Satellite Power System: Concept Development and Evaluation Program, Reference System Report*, 1978 to 1979. <!-- verify: exact title and number -->
- G. Goubau and F. Schwering, "On the guided propagation of electromagnetic wave beams", *IRE Transactions on Antennas and Propagation*, 1961. <!-- verify: title, journal and year -->
- W. C. Brown, "The history of power transmission by radio waves", *IEEE Trans. Microwave Theory and Techniques*, 1984. <!-- verify -->
- European Space Agency, *SOLARIS* study documentation, 2022 to 2025. <!-- verify: reports available and their titles -->
- Caltech Space Solar Power Project, announcements and papers on SSPD-1 and MAPLE, 2023 to 2024. <!-- verify: titles and years of the publications -->
- JAXA, space solar power systems roadmap and publications. <!-- verify -->
