---
title: Nuclear power
type: device
part: modern
year: 1954
summary: "A nuclear plant is a steam plant whose heat comes from fission. Its units are among the largest on the grid, with high inertia and a large single contingency, and its operation depends on a reliable grid connection for its own safety."
prerequisites: [thermal-power-plants]
links:
  - { to: thermal-power-plants, type: derives-from, note: the same steam cycle }
  - { to: synchronous-machine, type: related, note: 1500 or 1800 rpm turbo-generators }
  - { to: generation-technologies, type: related }
  - { to: frequency-control, type: related, note: the largest unit sets the reserve }
  - { to: swing-equation, type: related }
  - { to: flexibility, type: related, note: load following }
  - { to: iberian-blackout-2025, type: related, note: plants tripped and their auxiliaries }
  - { to: major-blackouts, type: related }
  - { to: low-inertia-grids, type: related }
equations: [mass-energy, carnot-efficiency]
---

## Story

**First electricity from the atom.** The Soviet plant at Obninsk, of 5 MW, was connected to the grid in 1954 <!-- verify: Obninsk AM-1 reactor, 5 MW electrical, grid connection June 1954 -->. Calder Hall, in Cumberland, England, a gas-cooled reactor, started to supply the grid in 1956 <!-- verify: Calder Hall first power 1956, opened by the Queen in October 1956, 50 MW per unit, plutonium production too -->. Shippingport, in Pennsylvania, USA, the first full-scale pressurised-water plant for civil use, followed in 1957 <!-- verify: Shippingport 1957, 60 MW -->. Fleets grew quickly in the 1970s and 1980s, in the USA, France, the USSR, Japan and elsewhere.

**Two accidents.** At Chernobyl, in Ukraine, on 26 April 1986, an RBMK reactor was destroyed during a test, in an explosion and fire that released radioactive material over a large part of Europe <!-- verify: Chernobyl 26 April 1986, RBMK unit 4 -->. At Fukushima Daiichi, in Japan, on 11 March 2011, an earthquake and tsunami cut off power to the plant and its cooling, and three reactors melted their cores <!-- verify: Fukushima Daiichi 11 March 2011, three reactors with core melt --> . Both led to new safety rules, and to a pause or phase-out of nuclear programmes in some countries, such as Germany, which closed its last reactors in April 2023 <!-- verify: Germany's last three reactors closed 15 April 2023 -->.

**Today.** About 440 reactors operate in some 30 countries <!-- verify: number of operable reactors about 410–440 per IAEA PRIS --> . They produce about 9 % of the world's electricity <!-- verify: nuclear share of world electricity about 9 %, IAEA/Ember -->, and about 70 % in France <!-- verify: nuclear share in France about 65–70 % -->.

## Formalisation

**Fission.** When a nucleus of uranium-235 absorbs a neutron, it splits into two lighter nuclei and two or three neutrons, and about 200 MeV is released <!-- verify: about 200 MeV per fission --> . The products weigh slightly less than the starting nucleus and neutron, and the difference of mass appears as energy:

:::equation mass-energy

A gram of fissioned material gives some 1 MWd of heat, as much as about 3 tonnes of coal. This is why the fuel is a small part of the cost and the logistics.

**Chain reaction.** If, on average, one of the neutrons released goes on to cause another fission, the reaction is steady (*critical*). More, and the power grows; fewer, and it dies. Neutrons from fission are fast, but uranium-235 splits more easily with slow ones, so a *moderator* (light water, heavy water, graphite) slows them down. Control rods that absorb neutrons adjust the balance.

**Delayed neutrons.** About 0.65 % of the neutrons from fission of uranium-235 are not emitted at once but seconds later, by the decay of some fission products <!-- verify: delayed neutron fraction about 0.65 % for U-235 -->. Without them, the chain would respond in a fraction of a millisecond, too fast for any control. With them, the reactor is controllable on a time scale of seconds and minutes. As long as the reactor needs the delayed neutrons to stay critical (it is *below prompt critical*), the power changes slowly, which is what makes control rods work.

**Reactor types.**

- *PWR* (pressurised water): water at about 155 bar keeps it liquid at 300 °C, and a steam generator makes steam in a second loop. Most common worldwide <!-- verify: PWR about two-thirds of reactors -->.
- *BWR* (boiling water): the water boils in the core and steam goes to the turbine directly.
- *PHWR* (CANDU): heavy-water moderated, natural uranium fuel, refuelled online.
- *RBMK*: graphite-moderated, water-cooled, of Soviet design, the type of Chernobyl.
- *Gas-cooled*: carbon dioxide coolant and graphite moderator (Magnox, AGR) in the UK.
- *Fast reactors*: no moderator, liquid-metal coolant such as sodium; can breed fuel. Few have operated commercially.

**The steam cycle.** A nuclear plant has the same Rankine cycle as a coal plant (see [[thermal-power-plants]]), but with steam at only about 280 to 300 °C, to protect the fuel cladding and keep the pressure low. By {{eq:carnot-efficiency}} this gives a lower efficiency than modern fossil plants: 33 to 37 % <!-- verify: nuclear plant net efficiency 32–37 % --> . A large part of the heat is rejected to a river, the sea or cooling towers.

**The turbo-generator.** The steam is wetter and at lower pressure, so the turbine has a very large volume flow. It runs at *half speed*: 1500 rpm at 50 Hz and 1800 at 60 Hz, with four-pole generators (see [[synchronous-machine]]). The machines are large, to 1.6 GW for an EPR, one of the largest single generating units in the world <!-- verify: EPR 1.6 GW net, Taishan 1.75 GW gross; Flamanville 3 connected December 2024 -->. Their inertia constant is high, in the same range as other steam units.

## Orders of magnitude

**Load following.** Nuclear plants are built for base load, but in France, where nuclear is the main source, they adjust their output. EDF has described reactors which can move between about 100 % and 20 to 50 % of rated power, at rates of up to about 5 % per minute, sometimes twice a day <!-- verify: EDF load-following capabilities, 100 % to 20 % and back, 5 % per minute, per OECD-NEA 2011 report --> . The reactor can do this, but the cost is more wear and fuel management constraints, and the effect is greater late in the fuel cycle. The OECD-NEA report on load following covers the practice in France and Germany. See [[flexibility]].

**Small modular reactors.** SMRs, of up to a few hundred MW per module, factory-built, are promised as cheaper and quicker to build. As of the mid-2020s only a few are in operation, in Russia (a floating plant) and China (HTR-PM) <!-- verify: Akademik Lomonosov 2020 floating plant, HTR-PM Shidaowan grid connection 2021–2023; other SMR projects under construction or licensing --> . Their costs and schedules remain to be shown.

## Toward the grid

**The largest contingency.** A 1.6 GW unit is the largest single loss the grid may have to face. Operators size their primary reserves from it: in the Continental European system, the reference incident is 3 GW <!-- verify: ENTSO-E reference incident of 3 GW in Continental Europe -->. A smaller grid may find a single reactor a very large share of its load. See [[frequency-control]]. A large inertia helps hold the frequency in the first seconds after a trip (see [[swing-equation]]).

**A plant that needs the grid.** A reactor continues to produce decay heat after shutdown, about 6 to 7 % of full power at first, and falling to around 1 % within hours <!-- verify: decay heat about 6–7 % at shutdown, about 1 % after some hours -->. It needs electric power for pumps to remove it. This comes from the grid (the *off-site power*), and, if that fails, from on-site diesel generators. So the grid connection of a nuclear plant is a safety function, and operators of the grid must keep a high reliability of supply to the plant and warn of any threat to it. Pumps and auxiliaries are also sensitive to frequency and voltage, and the plant is tripped by its protections when the grid leaves a narrow band, which makes a nuclear fleet vulnerable to disturbances and, as part of a blackout, more difficult to restart. During the Iberian blackout in 2025, the Spanish reactors shut down safely, their auxiliaries ran on diesel generators until the restored grid could supply them again, and restoring that supply was one of the priorities of the operators; the units themselves returned to service only over the following days <!-- verify: Iberian blackout 28 April 2025, timing of the return to service of the Spanish reactors -->, see [[iberian-blackout-2025]] and [[major-blackouts]].

**Inertia without flexibility.** Nuclear is not renewable, but it is low-carbon, with high, synchronous inertia, a large short-circuit current and steady output. In a low-inertia grid ([[low-inertia-grids]]), that is a useful combination. The flexible operation of many plants, to follow wind and solar, is a matter of design and cost, not of the physics of the reactor.

## Sources

- J. R. Lamarsh, A. J. Baratta, *Introduction to Nuclear Engineering*, Prentice Hall, 3rd ed., 2001.
- International Atomic Energy Agency, *Power Reactor Information System (PRIS)*, online database.
- OECD Nuclear Energy Agency, *Technical and Economic Aspects of Load Following with Nuclear Power Plants*, 2011.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
