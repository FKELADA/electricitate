---
title: Thermal power plants
type: device
part: electrification
year: 1884
summary: "A thermal plant turns heat into shaft work and the shaft into electricity. Thermodynamics caps its efficiency, and its big, heavy turbo-generators give the grid inertia that the plant's slow start-up and limited ramping do not match."
prerequisites: [synchronous-machine]
links:
  - { to: synchronous-machine, type: derives-from, note: the round-rotor turbo-generator }
  - { to: generation-technologies, type: related }
  - { to: swing-equation, type: related, note: high inertia of turbo-generators }
  - { to: excitation-and-governors, type: related }
  - { to: frequency-control, type: used-in }
  - { to: nuclear-power, type: related, note: also a steam cycle }
  - { to: concentrated-solar-power, type: related, note: same cycle, another heat source }
  - { to: geothermal-power, type: related }
  - { to: low-inertia-grids, type: related, note: what is lost when thermal plants close }
  - { to: flexibility, type: related }
  - { to: joule-effect, type: related }
equations: [carnot-efficiency]
---

## Story

**The steam turbine.** Piston steam engines drove the first generators. In 1884 Charles Parsons, in England, patented a multi-stage reaction steam turbine coupled to a dynamo, running at about 18 000 rpm <!-- verify: Parsons 1884 patent, turbo-generator of about 7.5 kW, 18 000 rpm -->. Turbines were smaller, ran faster and vibrated less than piston engines, and they scaled: units of tens of MW before 1920, hundreds by the 1950s, and about 1 GW by the 1970s <!-- verify: unit sizes over time, 1 GW turbo-generators from the 1970s -->. The steam cycle itself is older, from the work of Rankine in the 1850s <!-- verify: Rankine cycle, William Rankine, 1850s -->.

**Gas turbines and combined cycles.** The gas turbine reached the electric grid later. A first plant at Neuchâtel, in Switzerland, ran in 1939 <!-- verify: Neuchâtel 1939, Brown Boveri, 4 MW, first gas turbine for electricity generation -->. Large, efficient units arrived from the 1970s and 1980s, and combined-cycle plants, which use the gas turbine's hot exhaust to make steam, became the standard way to burn gas.

**Today.** Thermal plants (coal, gas, oil, biomass, and nuclear) still produce the large majority of the world's electricity, with fossil fuels about 60 % <!-- verify: Ember/IEA global mix --> (see [[generation-technologies]]). In Europe coal has fallen sharply, replaced by wind, solar and gas, and gas plants now often act as backup for variable sources <!-- verify: EU coal-fired generation decline since about 2010, gas as balancing source -->.

## Formalisation

**A heat engine.** A thermal plant takes heat at a hot temperature $\Theta_\mathrm{h}$, rejects part of it at a cold temperature $\Theta_\mathrm{c}$, and gives the difference as work. The second law caps the efficiency:

:::equation carnot-efficiency

A steam cycle at 600 °C, rejecting heat at about 30 °C, is limited to about 65 %, and real plants reach 40 to 47 % <!-- verify: ultra-supercritical coal plants of 43–47 % net, LHV -->. The lesson is that the hot source must be as hot as the materials allow, and the cold sink as cold as the river, the sea or the air will provide. Every plant that burns, splits or concentrates something to make heat obeys it, including [[nuclear-power]], [[geothermal-power]] and [[concentrated-solar-power]].

:::figure fig-carnot-technologies

**The Rankine cycle.** A steam plant has four steps in a loop. A *feed pump* raises the pressure of liquid water. The *boiler* turns it into steam and superheats it. The *turbine* expands the steam to low pressure, giving work. The *condenser* turns the exhaust steam back to water, at a pressure below atmospheric, using cooling water or air. Raising the steam pressure and temperature raises the efficiency. *Subcritical* plants run below 22 MPa, the critical point of water, *supercritical* above, and *ultra-supercritical* at about 600 °C and 25 to 30 MPa <!-- verify: critical pressure of water 22.1 MPa; USC about 600 °C, 25–30 MPa -->. A *reheat* returns the steam to the boiler partway to raise its temperature again. Feedwater heaters use steam bled from the turbine to warm the water entering the boiler.

**The Brayton cycle and combined cycles.** A gas turbine compresses air, burns fuel in it, and expands the hot gas in a turbine that drives the compressor and a generator. The gas enters the turbine above 1300 °C, but leaves hot, at around 600 °C. A *combined cycle* (CCGT) sends this exhaust to a heat-recovery boiler that feeds a steam turbine, so two cycles share the temperature range. Efficiencies above 60 % are reached <!-- verify: best CCGT efficiency, about 60–64 % net LHV -->. A single gas turbine alone reaches 35 to 40 %.

**Combustion engines.** Diesel and gas reciprocating engines, from tens of kW to about 20 MW per unit, supply islands and isolated grids, back-up power and fast peaking units <!-- verify: large gas/diesel engine units up to about 20 MW -->. Their efficiency (up to about 45 %) holds at part load better than turbines, and they start in minutes.

**Fuels and carbon dioxide.** Coal, natural gas and oil are the main fuels; biomass and waste are burned in the same kind of plant. The emission of CO₂ per kilowatt-hour of electricity depends on the fuel's carbon content and the efficiency: about 0.8 to 1.0 kg/kWh for coal, about 0.35 to 0.4 for a combined-cycle gas plant <!-- verify: lifecycle and direct emission factors, IPCC AR5 / IEA; coal about 0.82–1.0, CCGT 0.35–0.4 kg CO₂/kWh direct -->. Biomass can be carbon-neutral only if what is burned regrows, which is debated and depends on the source.

**The turbo-generator.** A steam turbine runs best at high speed, so the generator on the same shaft is a two-pole *round-rotor* machine: 3000 rpm at 50 Hz, 3600 at 60 Hz (see [[synchronous-machine]]). The rotor is a long steel forging, cooled by hydrogen or water. Its inertia constant {{sym:inertiaConstant}} is high, typically 4 to 9 s [[eq:inertia-constant|(definition)]] <!-- verify: typical H of steam turbo-generators including the turbine, 3–9 s -->, so a 600 MW unit holds the kinetic energy that would supply its own rating for several seconds (see [[swing-equation]]). It is this stored energy that slows the fall of the frequency when a plant trips.

## Orders of magnitude

**Flexibility limits.** A thermal plant cannot be turned down to zero. It has a *minimum stable load*, often 20 to 40 % of rating for coal and 30 to 50 % for a CCGT, below which combustion or the steam conditions become unstable <!-- verify: minimum stable load of coal 20–40 %, CCGT 30–50 % --> . The *ramp rate* is a few percent of rating per minute: about 1 to 4 % for coal, 2 to 5 % for CCGT, and open-cycle gas turbines can reach full load in 10 to 15 minutes <!-- verify: ramp rates of coal, CCGT and OCGT --> . *Start-up* is slow and depends on how hot the steel is: for a large coal unit, about 2 to 4 hours from hot (shut down less than 8 hours), 5 to 8 hours from warm, and up to 10 hours or more from cold (after a weekend or more) <!-- verify: coal start-up times hot/warm/cold --> ; a CCGT takes about 1 hour hot, to 3 hours cold <!-- verify: CCGT start-up times --> . Cycling also wears the plant, through thermal stress. This is why a grid with much wind and solar prefers gas and hydro for the variations, see [[flexibility]].

**Cogeneration.** *Combined heat and power* (CHP) uses the exhaust or extraction steam for district heat or for industry. Total fuel use can reach 80 to 90 % <!-- verify: CHP total efficiency 75–90 % -->, but the plant's electricity then follows heat demand, which limits its use for the grid.

**Carbon capture.** Chemical absorption of CO₂ from the flue gas, followed by compression and storage, can remove about 90 % of the CO₂ of a plant, at the cost of some 10 to 25 % of its output <!-- verify: capture rate about 90 %, energy penalty about 10–25 % of output --> . It remains in limited deployment: only a handful of large power plants have operated with it, such as Boundary Dam in Canada and Petra Nova in the USA, and Petra Nova was stopped in 2020 <!-- verify: Boundary Dam 2014, Petra Nova 2017 start, suspended 2020, restarted 2023 -->. The cost and the storage are the obstacles.

## Toward the grid

**What thermal plants give.** A turbo-generator provides inertia, a large short-circuit current, reactive power and voltage control through its excitation, and primary frequency reserve through its governor (see [[excitation-and-governors]] and [[frequency-control]]). The reserve comes at a price: the plant must run below full output to keep some margin, and its steam control valves must be partly throttled.

**What happens when they leave.** When coal and then gas units close and wind and solar replace them, the inertia, the short-circuit power and the reserves must be found elsewhere: in synchronous condensers, in storage, in grid-forming converters (see [[low-inertia-grids]] and [[grid-forming]]). A closed thermal plant is not only a loss of energy; it is a loss of those services. Hence some plants are kept as *reserve* or converted to synchronous condensers.

## Sources

- M. M. El-Wakil, *Powerplant Technology*, McGraw-Hill, 1984.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
- International Energy Agency, *World Energy Outlook* and *Energy Technology Perspectives*, annual.
- IPCC, *Climate Change 2014: Mitigation of Climate Change* (Annex III, technology-specific cost and performance parameters), Cambridge University Press, 2014.
