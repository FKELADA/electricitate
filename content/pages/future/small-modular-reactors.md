---
title: "Small modular reactors"
type: device
part: future
year: 2020 # verify: Akademik Lomonosov, the first floating nuclear plant, entered commercial operation in 2020
summary: "A small modular reactor produces under 300 MW of electricity and is built mostly in a factory, to be shipped and assembled. Several designs are in operation or under construction; whether they will be cheaper than large reactors is still to be shown. On the grid they are ordinary synchronous plants, only smaller."
prerequisites: [nuclear-power]
links:
  - { to: nuclear-power, type: special-case-of }
  - { to: generation-technologies, type: related }
  - { to: thermal-power-plants, type: derives-from, note: the same steam or gas cycle }
  - { to: synchronous-machine, type: related, note: the turbo-generator }
  - { to: flexibility, type: related, note: load following }
  - { to: frequency-control, type: related, note: a smaller largest unit }
  - { to: low-inertia-grids, type: related, note: synchronous inertia }
  - { to: microgrids, type: related, note: remote and island grids }
  - { to: fusion-power, type: related, note: the other nuclear option under development }
  - { to: electrolysers-power-to-x, type: related, note: heat and power for hydrogen }
equations: [carnot-efficiency, round-trip-efficiency, energy-constant-power]
problems: [smr-thermal-power]
---

## Story

**Small was first.** The first nuclear reactors that produced electricity were small: Obninsk had 5 MW and Calder Hall 50 MW per unit (see [[nuclear-power]]). Plants then grew, to 1 GW and more, because a larger unit cost less per kilowatt. Reactors under 300 MW stayed in submarines and icebreakers, where they were built in a shipyard and had to be compact.

**Why again.** The large reactors built since the 2000s in Europe and the United States ran years late and billions over budget <!-- verify: Olkiluoto 3 (Finland), Flamanville 3 (France), Vogtle 3 and 4 (USA): delays and cost overruns --> . The argument for small reactors is the reverse of economies of scale: build the same unit many times, in a factory, with the learning of a production line, and finance a small, quick project instead of a very large, slow one. Nobody can yet say if it works, as no design has been built in numbers.

**The definition.** The International Atomic Energy Agency (IAEA) calls a reactor *small* below 300 MW of electricity per unit and *medium* from 300 to 700 MW <!-- verify: IAEA definition, small up to 300 MWe, medium up to 700 MWe --> . *Modular* means that a plant is made of several identical modules built in a factory, so power is added one module at a time.

:::figure fig-reactor-sizes

## Formalisation

**The cycle is the same.** An SMR is a thermal plant: a reactor makes heat, a coolant carries it, a turbine and a generator turn it into electricity. The Carnot limit {{eq:carnot-efficiency}} sets what the cycle can reach from its temperatures, and the temperature of the coolant sets the design (see [[thermal-power-plants]]).

- **Light-water SMRs** (pressurised or boiling water, like most large reactors) keep the steam at 280 to 300 °C and the efficiency near 30 to 35 % <!-- verify: light-water SMR net efficiencies 30-35 % -->.
- **High-temperature gas-cooled reactors** use helium and coated-particle fuel, and give heat at 700 °C or more, so a steam cycle with a higher efficiency, near 40 %, and heat for industry <!-- verify: HTR-PM helium outlet about 750 C, efficiency about 42 % -->.
- **Other types**, still in development: sodium-cooled and molten-salt reactors, and micro-reactors of a few megawatts.

**Heat and power.** Two thirds of the heat of a light-water plant is rejected (see the problem). A small reactor on an industrial site can send that heat, or steam taken before the turbine, to a process, to district heating, to desalination or to a high-temperature electrolyser ([[electrolysers-power-to-x]]), which raises its total use of the energy. The energy produced in time is, as for any plant, {{eq:energy-constant-power}}; the heat needed follows from the efficiency, {{eq:round-trip-efficiency}} read as energy out over energy in.

**Passive safety.** Many designs rely on gravity, natural convection and the properties of the materials, not on pumps and electric supplies, to remove the decay heat that a reactor produces after shutdown (about 6 to 7 % of full power at first, see [[nuclear-power]]). A small core makes this easier, because the ratio of surface to volume is large, so heat leaves faster. Some designs put the reactor in a pool or underground, or sealed in a vessel with no pump, so that the loss of external power does not need a diesel generator to hold safe conditions for days <!-- verify: NuScale design: natural circulation, passive decay-heat removal for an indefinite time without AC or DC power; BWRX-300: natural circulation and passive isolation condenser -->. This is a property of design, which regulators decide on; nothing makes a reactor safe "by physics" alone.

## Projects

*The status of each project below changes quickly and must be checked at the time of reading.*

- **Akademik Lomonosov** (Russia). A floating plant with two KLT-40S reactors of 35 MW each, based on icebreaker reactors, connected to the grid at Pevek, in Chukotka, in December 2019, in commercial operation in 2020 <!-- verify: Akademik Lomonosov, 2 x 35 MWe, grid connection December 2019, commercial operation May 2020, Pevek -->.
- **HTR-PM** (China). A high-temperature pebble-bed gas-cooled plant at Shidaowan, in Shandong: two reactor modules feed one steam turbine of 210 MW. Connected to the grid in December 2021, in commercial operation since December 2023 <!-- verify: HTR-PM 2 x 250 MWt, one 210 MWe turbine, grid connection December 2021, commercial operation December 2023 -->.
- **BWRX-300** (Canada). A boiling-water reactor of 300 MW by GE Vernova Hitachi, chosen for the Darlington site in Ontario. The nuclear regulator granted a licence to construct the first unit in April 2025; the utility plans up to four, the first for about the end of 2029 <!-- checked (fact-check): CNSC licence to construct one BWRX-300 at Darlington, April 2025 (valid to 2035); OPG plans four units; first unit targeted for end of 2029 (World Nuclear News) -->.
- **NuScale** (United States). A 77 MW module that sits in a pool, with a design approved by the US regulator, but its first project in Idaho, for a group of utilities, was cancelled in 2023 because of rising cost <!-- checked (fact-check): NuScale US460 77 MWe standard design approval, NRC May 2025; UAMPS Carbon Free Power Project cancelled November 2023; any new project as of late 2026 -->.
- **Others.** In China, Linglong One, a 125 MW pressurised-water module at Changjiang, in Hainan, has been under construction since 2021 and had passed its non-nuclear steam tests by late 2025, without yet reaching commercial operation <!-- checked (fact-check): IAEA PRIS lists it under construction (May 2026); CNNC cold functional test October 2025. Re-check before publishing: ACP100 / Linglong One, 125 MWe, Changjiang, Hainan, construction start July 2021, expected operation date -->; in Britain, Rolls-Royce SMR was selected in 2025 for a first programme <!-- verify: Rolls-Royce SMR selected by Great British Energy - Nuclear, June 2025, 470 MWe design; check status -->.

## Orders of magnitude

A light-water SMR of 300 MW electric has a core of about 900 MW thermal (see the problem), refuels every two years or more and fits on a few hectares <!-- verify: BWRX-300 site footprint and refuelling interval -->, against 1 600 MW electric and a large site for an EPR. Costs per kilowatt are not given here: published estimates differ by large factors, and the only firm cost figures come from the first plants, which cost more than the targets <!-- verify: cost overruns and escalation reported for NuScale UAMPS project (price per MWh) and for the first Darlington unit -->.

## Toward the grid

**An ordinary plant, but smaller.** From the grid side an SMR is a synchronous generator behind a step-up transformer, as in the single-line drawing below. It does not need grid-forming control: it is itself a machine with inertia, short-circuit current and a voltage regulator ([[synchronous-machine]], [[low-inertia-grids]]). It differs from a large reactor on three points.

:::figure fig-smr-grid-connection

**The biggest unit is smaller.** The largest single loss that a grid must cover sets its reserves ([[frequency-control]]). A 1 600 MW reactor is a hard case for a small system; a unit of 77 or 300 MW is one a smaller grid or an island can carry. Several modules on the same bus add up, and modules can be taken out one at a time for refuelling, so the plant never stops entirely. But a common-cause fault on the shared switchyard still removes them together, so the loss to be covered is that of the whole plant, not of a module.

**Flexibility is claimed, not shown.** Designers state that SMRs can change power quickly to follow wind and solar ([[flexibility]]). Large French reactors do, within limits (see [[nuclear-power]]). Whether an SMR does so economically is an operating and cost question: a plant whose cost is mostly fixed wants to run flat out.

**Where they fit.** At the site of a retired coal plant, which has the transformer, the switchyard and the lines, and a cooling source. In remote grids, mines, and industrial sites that need both heat and power ([[microgrids]]). In a country that wants to add nuclear in steps. On a strong grid, where a large unit is accepted, the argument is weaker.

## Problems

:::problem smr-thermal-power

## Sources

- International Atomic Energy Agency, *Advances in Small Modular Reactor Technology Developments*, a supplement to the IAEA Advanced Reactors Information System (ARIS), biennial.
- OECD Nuclear Energy Agency, *Small Modular Reactors: Challenges and Opportunities*, 2021.
- Z. Zhang et al., "Current status and technical description of Chinese 2 × 250 MWth HTR-PM demonstration plant", *Nuclear Engineering and Design* 239(7), 2009.
- J. R. Lamarsh, A. J. Baratta, *Introduction to Nuclear Engineering*, Prentice Hall, 3rd ed., 2001.
- World Nuclear Association, *Small Nuclear Power Reactors*, information paper, regularly updated.
