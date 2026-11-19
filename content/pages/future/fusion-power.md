---
title: "Fusion power"
type: device
part: future
year: 1920 # verify: Eddington proposed in 1920 that stars are powered by fusion of hydrogen; fusion in the laboratory (D-D) by Oliphant, Harteck and Rutherford, 1934
summary: "Fusion joins light nuclei, and the mass lost in the process is released as energy. Deuterium and tritium give 17.6 MeV per reaction, millions of times more per kilogram than any chemical fuel. Making it happen on Earth needs a plasma hotter than the centre of the Sun, held by superconducting magnets or by lasers, and no fusion plant yet puts electricity on a grid."
prerequisites: [nuclear-power]
links:
  - { to: nuclear-power, type: related, note: fission is the other nuclear route }
  - { to: mass-energy, type: derives-from, note: the energy comes from the mass defect }
  - { to: superconducting-grids, type: related, note: superconducting magnets }
  - { to: thermal-power-plants, type: related, note: neutrons heat a blanket that drives a steam cycle }
  - { to: synchronous-machine, type: related, note: the turbo-generator of a plant }
  - { to: small-modular-reactors, type: related, note: the other nuclear option under development }
  - { to: converters, type: related, note: the pulsed power supplies of the magnets }
  - { to: flexibility, type: related, note: a pulsed or steady plant on the grid }
  - { to: all-electric-world, type: related, note: the long-term demand it is meant to meet }
  - { to: michael-faraday, type: related, note: the central solenoid is a transformer }
equations: [mass-energy, carnot-efficiency]
problems: [fusion-dt-gram]
---

## Story

**Where the stars get their energy.** In 1920 Arthur Eddington suggested that stars shine because they turn hydrogen into helium, which weighs a little less than the hydrogen it came from, the difference being released as energy <!-- verify: Eddington 1920 Presidential Address / Observatory paper on the source of stellar energy; Bethe's carbon cycle and proton-proton chain, 1938-1939 -->. Fusion of heavy hydrogen was observed in a laboratory in 1934 <!-- verify: Oliphant, Harteck, Rutherford, Cavendish Laboratory, 1934, deuterium-deuterium fusion -->. After the Second World War several countries began secret programmes for controlled fusion, and in 1958 they published them at the Geneva conference on the peaceful uses of the atom <!-- verify: second Atoms for Peace conference, Geneva, September 1958, declassification of controlled-fusion research -->.

**Two ideas for holding a plasma.** The Princeton physicist Lyman Spitzer proposed the stellarator in 1951 <!-- verify: Spitzer, Princeton, stellarator, 1951 -->. The Soviet *tokamak* (a Russian acronym for a toroidal chamber with magnetic coils) was developed by Igor Tamm, Andrei Sakharov and colleagues in the 1950s; in 1968 the Kurchatov Institute reported temperatures that were later confirmed by a British team, and the design spread around the world <!-- verify: T-3 tokamak results announced 1968, confirmed with laser scattering by a British team in 1969 -->.

**Ignition.** On 5 December 2022 the National Ignition Facility (NIF), in California, fired 2.05 MJ of laser energy at a capsule of deuterium–tritium and got 3.15 MJ of fusion energy out, the first time that a laboratory fusion experiment released more than was delivered to the target <!-- checked (fact-check): NIF 5 December 2022, 2.05 MJ in, 3.15 MJ out; later shots with higher yield, e.g. 8.6 MJ in 2025 -->. The lasers drew far more electricity from the grid than that, so it was a scientific milestone, not a power plant <!-- verify: NIF laser wall-plug energy per shot about 300 MJ -->.

## Formalisation

**The reaction.** The easiest fusion reaction joins deuterium (D, a proton and a neutron) and tritium (T, a proton and two neutrons) into helium-4 and a neutron.

:::figure fig-dt-reaction

The masses of the four particles, taken from tables, show that the products weigh 0.375 % less than the reactants. The lost mass is released as energy:

:::equation mass-energy

For one reaction that is 17.6 MeV <!-- verify: D-T reaction Q = 17.59 MeV, alpha 3.52 MeV and neutron 14.07 MeV -->. Because momentum is conserved the light neutron takes four fifths, 14.1 MeV, and the helium nucleus one fifth, 3.5 MeV. One gram of the mixture gives 337 GJ, about 94 MW h (see the problem), against about 24 kJ for a gram of coal <!-- verify: energy content of coal about 24 MJ/kg -->.

:::figure fig-fuel-energy-density

**Why it is hard.** Two nuclei repel each other (Coulomb's law, [[coulombs-law]]) and fuse only if they come very close. In a plasma they do so by thermal motion, so the gas has to be at 10 to 20 keV, which is 100 to 200 million kelvin <!-- verify: optimal D-T temperature about 10-20 keV, i.e. 100-200 million K -->. No material wall can touch it, so it is held by a magnetic field, a plasma being made of charged particles that follow field lines ([[lorentz-force-law]]).

**The Lawson criterion.** For a plasma to be self-heating, the power of the helium nuclei that stay inside (the alpha particles, 3.5 MeV each) has to cover the losses. John Lawson showed in 1955 that this needs a large enough product of three quantities: the number density of the fuel, its temperature, and the *energy confinement time*, the time it takes the plasma to lose its energy if heating stops <!-- verify: J. D. Lawson, Harwell, 1955 report, published 1957 in Proc. Phys. Soc. B 70, 6 -->. For D–T near 15 keV the *triple product* must exceed about $3\times10^{21}$ keV s m⁻³ <!-- verify: ignition triple product about 3e21 keV s/m^3 for D-T --> . A magnetic plasma gets there by a thin plasma (about $10^{20}$ particles per cubic metre, a few millionths of the density of air) held for seconds. An inertial one gets there by the opposite, a fuel compressed to about a thousand times the density of the liquid for a tenth of a nanosecond <!-- verify: NIF hot-spot fuel compressed to about 100 g/cm3, burn time about 100 ps -->. The ratio of fusion power out to heating power in is the gain *Q*; ignition is the limit where the plasma heats itself.

**Three routes.**

- **Tokamak.** A toroidal field from external coils, plus a poloidal field made by a current in the plasma itself, driven like the secondary of a transformer by a central solenoid ([[faraday-lenz-law]]). Pulsed by nature, as a solenoid cannot ramp forever.
- **Stellarator.** The twist comes from the shape of the coils alone: no plasma current, so no pulse limit, but a complicated three-dimensional geometry. Wendelstein 7-X, in Greifswald, Germany, is the largest one <!-- verify: Wendelstein 7-X, first plasma 2015, largest stellarator -->.
- **Inertial confinement.** Lasers or X-rays compress a capsule of fuel, as at NIF, at a repetition rate of about one full-energy shot a day at most <!-- verify: NIF shot rate, about one full-energy shot per day or less --> and about ten a second needed in a plant <!-- verify: inertial fusion energy plant repetition rate of order 10 Hz -->.

:::figure fig-tokamak

**ITER.** The international tokamak at Cadarache, in France, is designed to produce 500 MW of fusion power from 50 MW of heating, that is Q = 10, for pulses of some hundreds of seconds <!-- verify: ITER design Q = 10, 500 MW, pulses of 400 s -->. Construction began around 2010, and the original first plasma of 2025 slipped; a re-baselined schedule presented in 2024 puts the start of research operation in 2034, full magnetic energy in 2036 and deuterium–tritium operation in 2039 <!-- checked (fact-check): ITER 2024 baseline: start of research operation 2034, full magnetic energy 2036, D-T operation 2039; extra cost about EUR 5 billion; check for any later re-baseline as of late 2026 -->. It makes no electricity.

**Magnets.** The field in a tokamak is made by superconducting coils, as in [[superconducting-grids]] but at far higher field. ITER's coils use niobium–tin and niobium–titanium cooled to 4 K with liquid helium <!-- verify: ITER magnets Nb3Sn (TF, CS) and NbTi (PF) at about 4 K -->. The fusion power density in a plasma at a given pressure grows as the fourth power of the magnetic field, so a stronger field allows a much smaller machine; this is the argument for the high-temperature superconductors, which carry the current at around 20 K and have given test coils of 20 T <!-- verify: fusion power density scales as B^4 at fixed normalised pressure; Commonwealth Fusion Systems / MIT 20 T HTS coil test, 2021; SPARC first-plasma target -->.

## Orders of magnitude

A 1 GW electric plant, at a thermal efficiency of 35 to 40 %, would produce some 2.5 to 3 GW of fusion power. Burning at that rate it needs about 0.5 kg of tritium and 0.3 kg of deuterium a day, since each gram of fuel gives 94 MW h of heat (check: 3 GW × 24 h = 72 GW h, divided by 94 MW h per gram, is 770 g). The deuterium comes from seawater, where it is about one hydrogen atom in 6 500 <!-- verify: deuterium abundance 0.0156 % of hydrogen atoms (1 in 6 400) -->. Tritium is radioactive, with a half-life of 12.3 years, and does not occur in quantity: it must be bred from lithium inside the plant by the neutrons themselves <!-- verify: tritium half-life 12.3 y; breeding n + Li-6 -> T + He-4 in the blanket -->.

## Toward the grid

**A thermal plant with a strange boiler.** About four fifths of the energy leaves as neutrons, which stop in a *blanket* of lithium-bearing material around the plasma. That heats a coolant, which makes steam, and a turbine and a [[synchronous-machine]] do the rest ([[thermal-power-plants]]), limited by {{eq:carnot-efficiency}} like every steam plant. To the grid it would look like a large synchronous plant of about a gigawatt, with inertia, short-circuit current and a single-unit loss that sets the reserve ([[frequency-control]]). The blanket also has to breed the plant's own tritium: a plant that cannot breed cannot run.

**Pulsed loads.** A tokamak has the opposite problem on the side of its power supplies. The magnet and heating systems draw power in pulses: ITER's own pulsed power reaches several hundred megawatts for tens of seconds, with a large swing in reactive power that its grid connection has to compensate with static VAr compensators <!-- verify: ITER pulsed power demand peaks of order 500 MW, reactive-power compensation with SVCs; steady-state demand about 120 MW -->. A power plant would in addition recirculate a fraction of its own output to heat the plasma and run the cryogenics. A pulsed plant would need a heat store between the blanket and the turbine to keep the output steady, or accept a cyclic output (see [[flexibility]]).

**What is real.** Plasmas of tens of megawatts of fusion power have been produced for seconds in JET, in Britain <!-- verify: JET 1997 16 MW (Q about 0.67); JET final D-T campaign, record 69 MJ in about 5 s, announced 2024 -->, and the gain has passed one in an inertial experiment. No device has made net electricity, no plant has a blanket that breeds tritium, and the costs are unknown. Several private companies aim at demonstration devices in the early 2030s <!-- verify: private fusion companies and stated timelines, e.g. Commonwealth Fusion Systems ARC, Helion, as of late 2026 --> ; these are announcements. For planning, fusion belongs in scenarios of the second half of the century, not in a decade's capacity plan.

## Problems

:::problem fusion-dt-gram

## Sources

- J. D. Lawson, "Some criteria for a power producing thermonuclear reactor", *Proceedings of the Physical Society B* 70(1), 1957.
- J. Wesson, *Tokamaks*, Oxford University Press, 4th ed., 2011.
- J. P. Freidberg, *Plasma Physics and Fusion Energy*, Cambridge University Press, 2007.
- ITER Organization, *ITER Research Plan* and the 2024 baseline documents, iter.org.
- H. Abu-Shawareb et al. (Indirect Drive ICF Collaboration), "Lawson criterion for ignition exceeded in an inertial fusion experiment", *Physical Review Letters* 129, 075001, 2022.
- International Atomic Energy Agency, *World Fusion Outlook*, annual.
