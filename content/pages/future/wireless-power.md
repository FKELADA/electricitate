---
title: Can electricity be wireless?
type: concept
part: future
summary: "Power can cross a gap without a wire in two ways: by the magnetic field close to a coil, or by a beam far away. The first works well over distances of the order of the coil size; the second needs very large apertures."
prerequisites: [faraday-lenz-law, inductance, electromagnetic-waves, resonance]
links:
  - { to: faraday-lenz-law, type: derives-from, note: a changing flux in one coil drives a voltage in another }
  - { to: inductance, type: derives-from, note: mutual inductance links the two coils }
  - { to: electromagnetic-waves, type: derives-from, note: the far field is a radiated wave }
  - { to: resonance, type: derives-from, note: resonance raises the efficiency of a weak coupling }
  - { to: transformer, type: related, note: a transformer is a wireless link across a very small gap }
  - { to: poynting-vector, type: related, note: the flow of power in the field }
  - { to: converters, type: related, note: the inverter and rectifier at each end }
  - { to: space-solar-power, type: related, note: the far-field case at the largest scale }
  - { to: all-electric-world, type: related, note: charging vehicles without a plug }
equations: [coupling-coefficient, coaxial-coils-mutual-inductance, loop-inductance, resonant-link-efficiency, friis-transmission, faraday-coil]
problems: [qi-charger-efficiency]
labs: [wireless-link]
---

## Story

**A wireless link already in every grid.** A transformer moves power from one winding to another with no electrical connection between them. Only a magnetic field crosses the gap, and in a good transformer the gap is a few millimetres of insulation and almost all the flux is shared. This is wireless power in the strict sense, and it has been working since the 1880s (see [[transformer]]). The question of this page is what happens when the gap is made larger, up to the size of a room, a road or a sky.

**Tesla's attempts.** Nikola Tesla spent much of his career on the idea of sending power without wires, using resonant circuits and, in his view, the Earth itself as a conductor. He experimented in Colorado Springs in 1899, <!-- verify: Colorado Springs experiments, 1899 to 1900 --> and began building a large tower at Wardenclyffe, on Long Island, in 1901. <!-- verify: Wardenclyffe construction start 1901, abandoned around 1905-1906, demolished 1917 --> The project was never completed and the tower was taken down in 1917. Tesla did not achieve the transmission of useful power over a distance, and the claims that he did are not supported by documented measurements. He did contribute, with others, to the practice of tuned circuits, which come back below.

**Why the question stayed open.** For a century, wireless power meant radio: signals, where a millionth of a watt at the receiver is enough. Power is another matter, because the receiver must collect a useful share of what the transmitter sends. How large that share can be is set by geometry and by losses, and the sections below follow both, first for coils close together, then for beams.

## Formalisation

### Two regimes

**Near field and far field.** Around a source working at wavelength {{sym:wavelength}}, the field has two zones. Close to the source, at distances much smaller than the wavelength, the field is mostly *stored*: energy flows out and back each cycle, and the magnetic field of a coil falls off as the cube of the distance, like that of a magnet. Far away, the field is a *radiated* wave, as in [[electromagnetic-waves]]; it carries energy outward whether or not anything receives it, and its amplitude falls only as the distance. For a small coil the crossover is at about {{sym:wavelength}}/2π. <!-- verify: the usual boundary between zones is about one wavelength divided by two pi for small antennas, and the Fraunhofer distance 2D²/wavelength for large apertures --> At the mains frequency of 50 Hz the wavelength is 6000 km, so every practical distance is near field. At 100 kHz it is 3 km; at 2.45 GHz it is 12 cm.

:::figure fig-near-far-field

The two regimes lead to two different techniques. In the near field, the receiver is part of the transmitter's circuit: it takes power from the stored field, and if it is absent almost nothing is lost, because a coil that does not radiate does not spend energy on empty space. In the far field, the transmitter sends a beam, and the receiver catches what it can.

### Coils: inductive coupling

**Mutual inductance and coupling.** Two coils, with a current in the first, share part of the flux. The voltage in the second follows Faraday's law for a coil, {{eq:faraday-coil}}, where the flux comes from the first coil. The proportionality between the current in one coil and the flux linked with the other is the mutual inductance {{sym:mutualInductance}}. Compared with the self-inductances $L_1$ and $L_2$ of the coils, it gives a dimensionless number between 0 and 1, the coupling coefficient {{sym:couplingCoefficient}}:

:::equation coupling-coefficient

A value near 1 means that nearly all the flux of one coil goes through the other, as in a transformer with an iron core. A phone on its charging pad has a value of a few tenths, and a vehicle charger across a ground clearance of the order of 15 cm gives of the order of 0.1 to 0.3. These figures are illustrative; they depend on the geometry and on the alignment. <!-- verify: typical k ranges for phone pads (about 0.3 to 0.7) and for vehicle pads (about 0.1 to 0.3) -->

**How the coupling falls with distance.** For two flat circular coils on the same axis, with {{sym:turns}} turns and radius {{sym:radius}}, the mutual inductance follows from the flux of a magnetic dipole through a ring, the same calculation as for a magnet near a coil in [[faraday-lenz-law]]:

:::equation coaxial-coils-mutual-inductance

and the self-inductance of each coil is, for thin windings,

:::equation loop-inductance

Two results follow. Close together, at a distance {{sym:axialPosition}} small compared with the radius, the coupling is a fixed fraction that depends on the coils' shape. Far apart, the denominator grows as the cube of the distance, and so does the coupling's decline: doubling the distance divides {{sym:couplingCoefficient}} by eight. The useful range of an inductive link is therefore measured in *coil diameters*, not in metres. A bigger coil reaches further, but no coil reaches much more than a few of its own diameters. Misalignment acts in the same way: a receiver moved sideways by about one radius loses a large part of the flux, and at some offsets the field lines cross the receiving coil in both directions and the coupling falls to zero. This is why phone pads use magnets or several overlapping coils to keep the alignment, and why vehicle chargers guide the driver over the pad. <!-- verify: lateral misalignment behaviour of coaxial coils (zero of mutual inductance at an offset of the order of the radius for equal coils) and alignment aids in Qi (magnetic alignment in Qi2) -->

### The circuit: resonance

:::figure fig-wpt-circuit

**Why resonance helps.** With a small {{sym:couplingCoefficient}}, the current in the receiving coil is small and, without compensation, most of the voltage applied to the transmitting coil is spent driving its own reactance: the inverter would circulate a large reactive current for a small useful power. The remedy is to make both coils resonant, each with a capacitor chosen to cancel its reactance at the working frequency ([[resonance]]). At resonance the inverter sees only resistances: the small resistance of its own coil, and the receiving circuit reflected through the coupling as an equivalent resistance. The power then divides between the losses in the two coils and the load, in proportion to these resistances.

The losses of a coil are measured by its quality factor {{sym:qualityFactor}}, the ratio of its reactance to its resistance. The product that matters for the link is $k\,Q_\mathrm{f}$, taking the same quality factor for both coils. The maximum efficiency of the link, with the load chosen for best transfer, depends only on this product:

:::equation resonant-link-efficiency

If $k\,Q_\mathrm{f}$ is much greater than 1, the efficiency tends to 1: a weak coupling can be compensated by a high quality factor. If it is much smaller than 1, the efficiency is small and it grows with the square of the product. Half efficiency is reached at a product of about 2.8. A coil of copper wire at a few megahertz can reach a quality factor of the order of a thousand, <!-- verify: Q of the order of 1000 for the MIT coils; Kurs et al. quote values around 2500 for unloaded coils --> so a coupling of 0.01 gives a product of 10 and an efficiency of about 80 %. The rectifier, the inverter and any metal near the coils bring the system efficiency below this bound.

:::figure fig-resonant-link

**Choosing the frequency.** The quality factor is the coil's reactance divided by its resistance, and the reactance grows with frequency, so a higher frequency raises it, until other losses take over: the skin and proximity effects push the current to the surface of the wire and raise its resistance, the switching losses of the inverter grow ([[power-semiconductors]]), and the ferrite cores that guide the flux heat up. Coils are therefore wound with litz wire, many fine insulated strands twisted together. Practical systems settle on a compromise: around 100 to 200 kHz for phones, 85 kHz for vehicles, and 6.78 MHz, an industrial frequency band, for systems that aim at a looser coupling. <!-- verify: Qi range 87–205 kHz, SAE J2954 nominal 85 kHz (79–90 kHz band), AirFuel Resonant at 6.78 MHz ISM band -->

**Compensation topologies.** The capacitor can be placed in series or in parallel with each coil, giving four basic arrangements (series–series, series–parallel, parallel–series, parallel–parallel), and higher-power chargers add an inductor to form an LCC network. The choice decides whether the receiver behaves as a voltage or a current source, how the resonant frequency depends on the coupling and the load, and how safely the transmitter behaves when no receiver is present. <!-- verify: the four basic compensation topologies and the use of LCC compensation in vehicle chargers; cite a review such as Zhang and Mi, IEEE Trans. Vehicular Technology, 2016 --> One effect is common to all: when two resonators are coupled more strongly than their losses (roughly $k\,Q_\mathrm{f} \gg 1$), the single resonance splits into two, above and below the original frequency, and a transmitter that stays at the original frequency delivers *less* power as the receiver comes closer. Controllers track the operating point for that reason. <!-- verify: frequency splitting in over-coupled resonant links -->

**A demonstration.** In 2007, a group at MIT (Kurs and co-workers) lit a 60 W lamp from a distance of about 2 m, with two resonant coils of about 60 cm in diameter working near 10 MHz, at an efficiency of about 40 %. <!-- verify: Kurs, Karalis, Moffatt, Joannopoulos, Fisher, Soljacic, Science 317, 83 (2007): 60 W, 2 m, about 40 %, about 10 MHz, coil diameter 60 cm --> The distance is about three to four times the coil diameter. The result showed that a range of a few diameters is possible with high-Q resonators, and that it does not require a precise alignment, but it did not remove the limit set by the coupling: beyond several diameters, the product $k\,Q_\mathrm{f}$ is too small. The lab below lets you find that limit.

**Capacitive coupling.** The dual of the inductive link uses two pairs of metal plates and the electric field between them. Plates of useful size have small capacitances, so capacitive links need high frequencies and high voltages; they are thin and light, and are used where a flat interface matters, such as some industrial and robotic applications. <!-- verify: capacitive power transfer applications and power levels -->

## Lab

:::lab wireless-link

## Products

**Phones and small devices.** The Qi standard of the Wireless Power Consortium, first published in 2010, <!-- verify: Wireless Power Consortium founded 2008, Qi first published 2010 --> covers pads from a few watts to 15 W and more, using coils a few centimetres wide at a frequency of the order of 100 to 200 kHz. <!-- verify: Qi operating frequency range 87 to 205 kHz --> Two practical problems shape the design. A coin or a key on the pad sits in the same alternating field and heats by eddy currents, so the transmitter must detect *foreign objects*, for example by comparing the power it sends with the power the phone reports receiving. And a misaligned phone sees a weaker coupling, so the pad and the phone exchange messages to adjust the power. The problem below works out the coupling and the best efficiency of such a pair of coils. Measured efficiencies from the wall to the battery are lower than this coil-to-coil limit, because the rectifier, the converters and the phone's metal parts all take their share. <!-- verify: typical wall-to-battery efficiency of Qi chargers (of the order of 60 to 80 %) -->

**Electric vehicles.** Stationary charging pads under a parked car use the same physics at a higher power. The SAE J2954 recommended practice defines power classes, up to about 11 kW for light vehicles, with a working frequency of 85 kHz. <!-- verify: SAE J2954 power classes (3.7, 7.7, 11 kW), 85 kHz, year of publication 2020 --> Efficiencies from the grid to the battery of the order of 90 % have been reported for such systems, a few points lower than a plug. <!-- verify: reported end-to-end efficiencies of about 90 % for 11 kW pads --> The advantage is convenience and automation: a vehicle can charge without a driver, for instance at a taxi rank or a bus stop. For the grid, a charger that needs no human action is one that can be scheduled, which is how charging becomes flexible load ([[all-electric-world]]).

:::figure fig-ev-pad

**Dynamic charging.** Coils buried in a road can feed a vehicle in motion. Pilot sections have been built in several countries, with lengths of hundreds of metres to a few kilometres. <!-- verify: dynamic wireless charging pilots (for example Sweden, Italy, France, Michigan, South Korea) with lengths and dates; name only those confirmed --> They address the cost of the battery: a vehicle that charges along the way can carry a smaller one. The cost of the road infrastructure per kilometre is high, the coils must be switched on only under a vehicle, and for the moment these are tests, not networks.

**Machines and implants.** Wireless links power automated guided vehicles in factories, rotating parts where slip rings would wear, and sealed equipment under water. At the other end of the scale, small coils couple through skin to power or recharge medical implants, at milliwatts to watts.

## Far field: beams

**The Friis equation.** To send power over a distance much greater than the wavelength, the transmitter radiates a beam, and a receiving aperture collects part of it. For a transmitting aperture of area $A_\mathrm{t}$ and a receiving one of area $A_\mathrm{r}$, at distance {{sym:distance}} apart, in free space and in the far field:

:::equation friis-transmission

The received fraction is the product of the two areas divided by the square of the wavelength and of the distance. The distance appears squared: if it doubles, the received power falls to a quarter. This is the spreading of a beam, the same law that governs the intensity of a wave as it expands ([[poynting-vector]]). A shorter wavelength helps, and so do larger apertures. A high collection requires apertures whose product of areas is large compared with the square of the wavelength times the distance; when it is, the far-field formula no longer applies and the beam-collection efficiency of [[space-solar-power]] takes over.

*Illustration:* two dishes of 3 m diameter (about 7 m² each) at 5.8 GHz (wavelength about 5.2 cm), 1 km apart, collect $7 \times 7 / (0.052^2 \times 1000^2) \approx 2$ % of the transmitted power. At 100 m they would be in the near-beam regime and could collect most of it.

**Microwave power transmission.** William C. Brown, at Raytheon, demonstrated in 1964 a small helicopter held aloft by a microwave beam. <!-- verify: W. C. Brown, 1964 demonstration of a microwave-powered helicopter, at Raytheon; frequency (2.45 GHz) and altitude --> The receiver was a rectenna: an array of antennas, each followed by a diode that rectifies the microwaves into DC. Brown also led the 1975 experiment at the Goldstone site in California, where 30 kW of DC were obtained from a beam over a distance of about 1.5 km, at a reported efficiency of about 80 % from microwave to DC at the rectenna. <!-- verify: Goldstone 1975, 30 kW DC, 1.54 km, 82 % rectenna efficiency; check against Brown 1984 --> The rectenna is not the problem, then; the beam collection over the distance is, which is what the Friis equation gives.

**Light instead of microwaves.** A laser beam has a wavelength about a hundred thousand times shorter than a microwave beam, so its apertures can be small. The price is the conversion: a laser turns electricity into light, and a photovoltaic receiver tuned to the laser's colour turns it back, each with a modest efficiency, and the beam is scattered by fog and must be switched off if anything crosses it. Demonstrations have sent hundreds of watts over a kilometre or more. <!-- verify: laser power beaming demonstrations (e.g. US DARPA PRAD 2025, over 800 W over 8.6 km; earlier NASA and LaserMotive demonstrations); check figures -->

**Harvesting the airwaves.** At the smallest scale, sensors and tags harvest the radio signals around them, or a dedicated reader's field, as RFID tags do. The power is microwatts to milliwatts, enough for a sensor that wakes up rarely, not for a lamp.

## Comparison

| Method | Typical distance | Power | Efficiency | Status |
|---|---|---|---|---|
| Transformer (shared iron core) | millimetres | up to GVA | above 99 % | the grid itself |
| Inductive pad (phone) | a few mm | 5–15 W and more | coil link above 90 %, wall to battery lower | mass market |
| Inductive pad (vehicle) | 10–25 cm | 3.7–11 kW, more for buses | about 90 % grid to battery | early market |
| Resonant coils, loose coupling | a few coil diameters | watts to kW | falls quickly with distance | niche, demonstrations |
| Microwave beam | 1 km and more | kW in experiments | set by apertures (Friis) | demonstrations |
| Laser beam | up to km | hundreds of W | limited by conversions | demonstrations |

The figures are orders of magnitude for illustration, from the sources and verify notes above.

## Safety

Any wireless link puts a field where people may be. The International Commission on Non-Ionizing Radiation Protection (ICNIRP) publishes limits for exposure, both in the near-field magnetic range, relevant to charging pads, and in the microwave range, relevant to beams. <!-- verify: ICNIRP guidelines 2010 for 1 Hz to 100 kHz, and 2020 for 100 kHz to 300 GHz --> A vehicle charger must stay within the limits around the car, including for a person with an implant, and it must detect a cat or a can under the vehicle. A power beam must have a power density at ground level low enough to be compatible with the limits, which sets the minimum size of the receiving aperture, and it must be steered off or switched off if it loses its target.

## Toward the grid

**So can electricity be wireless?** Over short distances, yes, and efficiently: from a few millimetres to a few diameters of the coils, at efficiencies of 85 to 95 % in good conditions. That is real today in phones and, on a small scale, in vehicle chargers. Over long distances, only with very large apertures, for the reason in the Friis equation. A wireless replacement for a transmission line, which carries hundreds of megawatts over hundreds of kilometres, is not plausible with known physics: the apertures would have to be kilometres across at both ends, and the wire is far cheaper. The grid will keep its wires.

**Where the wireless link matters for the grid** is at its edges. Wireless charging of vehicles changes the shape of the load of a car park or a street, and allows controlled charging without human action, which connects to [[all-electric-world]]. The beam idea at its largest scale is the proposal to collect solar power in orbit, the subject of [[space-solar-power]].

## Problems

:::problem qi-charger-efficiency

## Sources

- N. Tesla, patents and lectures on wireless transmission, 1891 to 1900s; for the Wardenclyffe project, M. Cheney, *Tesla: Man Out of Time*, 1981. <!-- verify: the Cheney biography and its year; add a more critical historical study if available -->
- A. Kurs, A. Karalis, R. Moffatt, J. D. Joannopoulos, P. Fisher, M. Soljacic, "Wireless power transfer via strongly coupled magnetic resonances", *Science* 317, 2007. <!-- verify: authors, volume and pages -->
- W. C. Brown, "The history of power transmission by radio waves", *IEEE Transactions on Microwave Theory and Techniques*, 1984. <!-- verify: title, volume and year -->
- H. T. Friis, "A note on a simple transmission formula", *Proceedings of the IRE*, 1946. <!-- verify: title and year -->
- J. C. Maxwell, *A Treatise on Electricity and Magnetism*, 1873, for the mutual inductance of coaxial circles. <!-- verify: article number in the Treatise -->
- S. Y. R. Hui, W. Zhong, C. K. Lee, "A critical review of recent progress in mid-range wireless power transfer", *IEEE Transactions on Power Electronics*, 2014. <!-- verify: authors, title, year -->
- Wireless Power Consortium, *Qi specification*. SAE International, *J2954: Wireless Power Transfer for Light-Duty Plug-in/Electric Vehicles and Alignment Methodology*. <!-- verify: titles and revision years -->
- ICNIRP, *Guidelines for limiting exposure to time-varying electric and magnetic fields*, 2010, and *Guidelines for limiting exposure to electromagnetic fields (100 kHz to 300 GHz)*, 2020. <!-- verify: titles and years -->
