---
title: "Electrolysers and power-to-X"
type: device
part: modern
year: 1800 # verify: Nicholson and Carlisle split water with a voltaic pile in 1800; Faraday's laws 1833-1834; first large industrial alkaline plants around 1900-1920s
summary: "An electrolyser uses electricity to split water into hydrogen and oxygen. At a hundred megawatts it is one of the largest converter loads on a grid, and the hydrogen it makes can be stored, burnt, or turned into ammonia, methanol and other fuels, at the price of energy lost at every step."
prerequisites: [converters, battery-storage]
links:
  - { to: converters, type: derives-from, note: a rectifier feeds the cell stacks }
  - { to: flexibility, type: used-in, note: a load that can follow the residual load }
  - { to: all-electric-world, type: related, note: fuels for what cannot take electricity directly }
  - { to: voltaic-pile, type: derives-from, note: the pile that first split water }
  - { to: michael-faraday, type: discovered-by }
  - { to: battery-storage, type: related, note: same round-trip bookkeeping }
  - { to: long-duration-storage, type: related, note: seasonal hydrogen }
  - { to: power-semiconductors, type: derives-from, note: thyristor and IGBT rectifiers }
  - { to: harmonics, type: related, note: rectifier current harmonics }
  - { to: frequency-control, type: related, note: a fast controllable load }
  - { to: carnot-efficiency, type: related, note: the heat of high-temperature electrolysis }
equations: [faraday-electrolysis, electrolysis-cell-voltage, electrolysis-energy, electrolyser-efficiency, round-trip-efficiency, characteristic-harmonics]
problems: [electrolyser-hydrogen-hour]
---

## Story

**A pile splits water.** In 1800, weeks after Volta announced his pile ([[voltaic-pile]]), William Nicholson and Anthony Carlisle used one to decompose water into hydrogen and oxygen <!-- verify: Nicholson and Carlisle, London, May 1800, electrolysis of water with a voltaic pile -->. Michael Faraday ([[michael-faraday]]) measured it in 1833 and 1834: the mass released at an electrode is proportional to the charge that has passed <!-- verify: Faraday's laws of electrolysis, 1833-1834, Experimental Researches in Electricity, 7th and 8th series -->. Industrial electrolysis followed with chlorine, aluminium and, from the early twentieth century, hydrogen for ammonia, close to hydropower stations <!-- verify: large alkaline electrolysis plants for fertiliser ammonia in the 1920s-1960s, e.g. Rjukan in Norway, Aswan in Egypt -->. Cheap natural gas later took over most of that market, and today most hydrogen is made from it.

**The new reason.** Wind and sun make electricity at times when nobody needs it, and some uses cannot take electricity at all: steel from iron ore, fertiliser, ships, aircraft (see [[all-electric-world]]). Electrolysis converts surplus electricity into a chemical, which can be stored for months and carried by pipe or ship. Plants of tens of megawatts are now common and several of a few hundred megawatts have been announced or built <!-- verify: largest operating electrolyser plants, China (Sinopec Kuqa 260 MW, 2023) and others; status of gigawatt-scale projects -->.

## Formalisation

**Faraday's law.** The electrode reaction at the cathode is $2\,\mathrm{H^+} + 2\,\mathrm{e^-} \to \mathrm{H_2}$: each hydrogen molecule takes {{sym:chargeNumber}} = 2 electrons. A mole of electrons carries the Faraday constant {{sym:faradayConstant}} of charge, so the mass of hydrogen released by the charge {{sym:charge}} is:

:::equation faraday-electrolysis

With {{sym:molarMass}} = 2.016 g/mol, 1 A h makes 0.0376 g of hydrogen and a kilogram takes about 26.6 kA h.

**Thermodynamics.** Splitting liquid water at 25 °C takes 285.8 kJ per mole of hydrogen as heat of reaction (the enthalpy, which gives the *higher heating value* of hydrogen), of which 237.1 kJ must come as electricity at the least (the Gibbs energy), the rest being heat that the surroundings can supply <!-- verify: ΔH = 285.8 kJ/mol and ΔG = 237.1 kJ/mol for H2O(l) → H2 + ½O2 at 25 °C, 1 bar -->. Dividing each by the charge per mole, {{sym:chargeNumber}} times {{sym:faradayConstant}}, gives a voltage:

:::equation electrolysis-cell-voltage

For the Gibbs energy it is the **reversible voltage**, 1.23 V. For the enthalpy it is the **thermoneutral voltage**, 1.48 V, at which the electricity supplies all the energy and the cell stays at its temperature. A real cell works above both, because the electrode reactions need an overvoltage to go at a useful speed and the membrane and plates have resistance. The extra voltage is heat.

:::figure fig-polarisation-curve

**Energy per kilogram, and efficiency.** All the cells of a stack are in series and carry the same current. The electricity for a mass of hydrogen is the charge it needs times the cell voltage:

:::equation electrolysis-energy

At 1.48 V this is 39.4 kW h/kg, which is the higher heating value of hydrogen. Every extra tenth of a volt adds 2.7 kW h/kg. Systems are quoted at 50 to 55 kW h/kg including rectifier, pumps, gas drying and cooling <!-- verify: system consumption of commercial alkaline and PEM electrolysers about 50-55 kWh/kg H2 (IEA Global Hydrogen Review) -->. The efficiency of the cell on the heating-value basis is then the thermoneutral voltage over the working voltage:

:::equation electrolyser-efficiency

Often the **lower** heating value, 33.3 kW h/kg, is used instead, which gives numbers about 15 % smaller: a cell at 1.8 V is 82 % efficient on the higher value and 70 % on the lower <!-- verify: LHV of hydrogen 33.3 kWh/kg, HHV 39.4 kWh/kg -->. Check which one a quoted figure means.

**Three technologies.**

- **Alkaline.** Two electrodes in a hot solution of potassium hydroxide at 60 to 80 °C, separated by a porous diaphragm. The oldest and the cheapest, without precious metals, but slower to change load and with a minimum load of some tens of per cent <!-- verify: alkaline electrolysers minimum load about 10-40 % -->.
- **PEM** (proton-exchange membrane). A thin solid acid membrane, at 50 to 80 °C, with platinum-group catalysts (iridium at the anode). Compact, and able to change its power in seconds, which suits variable sources <!-- verify: PEM load change within seconds; iridium supply concern -->.
- **Solid oxide** (SOEC). A ceramic cell at 700 to 850 °C that splits steam instead of liquid water. Part of the energy then comes as heat rather than electricity, so the electricity needed can be well below 39.4 kW h/kg if a heat source is available (the thermoneutral voltage counts both). Still at an early commercial stage <!-- verify: SOEC electricity consumption about 40-45 kWh/kg with steam supplied; stage of commercialisation -->.

## Power-to-X

**Hydrogen is the first step.** From it, three families follow. **Back to power**: a fuel cell or a gas turbine. **Ammonia** (N₂ + 3 H₂ → 2 NH₃, the Haber–Bosch process, with nitrogen from air): about 0.18 kg of hydrogen per kilogram, so some 9 to 10 MW h of electricity per tonne for the hydrogen alone, at 50 to 55 kW h/kg. **Methanol** (CO₂ + 3 H₂ → CH₃OH + H₂O) takes 0.19 kg per kilogram and a source of carbon dioxide; Fischer–Tropsch synthesis gives longer hydrocarbons, the *e-fuels* for aircraft. The stoichiometric numbers are exact, the rest depends on the plant.

:::figure fig-power-to-x-chain

**Round trips.** Electricity to hydrogen takes about two thirds of the energy to arrive, compression or storage takes a little more, and a fuel cell or turbine turns back about half of what is left <!-- verify: electrolysis 65-70 % LHV, compression and storage 90 %, reconversion 50-60 %, round trip 30-40 % -->. The product is the round-trip efficiency of [[battery-storage]], here 30 to 40 %, against 85 to 90 % for a lithium-ion system. Hydrogen is therefore worth its cost where the alternative is no storage at all, in duration (see [[long-duration-storage]]) or in kind (molecules for industry).

## Orders of magnitude

A 100 MW electrolyser makes about 2 tonnes of hydrogen an hour (see the problem), some 48 t a day if it runs flat out. Its stacks work at 1 to 2 A/cm² and, at a hundred megawatts, carry tens of kiloamperes at a DC voltage of several hundred to a few thousand volts <!-- verify: typical DC bus of a large electrolyser, hundreds to a few thousand volts, current tens of kA -->. One kilogram of hydrogen also needs about 9 litres of water.

## Toward the grid

**A large converter load.** An electrolyser is a DC load fed by a rectifier. Two designs coexist. A **thyristor rectifier** is cheap and robust, at the cost of a lagging power factor that worsens as it reduces the voltage, and of the characteristic harmonics of {{eq:characteristic-harmonics}} (a 12 or 24-pulse arrangement cancels the lowest, see [[harmonics]]). A **diode rectifier with a DC–DC chopper**, or an IGBT front end, gives a better power factor and a controllable reactive power (see [[converters]], [[power-semiconductors]]). A grid connection study for hundreds of megawatts has to check harmonics, flicker and reactive power as for any large converter, and resonances with nearby capacitor banks.

**A load that can follow the grid.** The stack's power is set by its current, which a rectifier changes in milliseconds, so the load can follow the residual load of [[flexibility]]: absorbing the midday surplus and reducing in the evening. It can also contribute to frequency control by dropping or rising in proportion to the frequency deviation, a demand-side service of [[frequency-control]]; PEM units have been shown to respond within a second or so, alkaline units more slowly <!-- verify: demonstrated fast frequency response by PEM electrolysers; alkaline ramp rates and minimum load -->. The limits are those of the process: a minimum load, gas purity at low load, stack ageing from frequent cycling, and the economics of a plant that runs only when electricity is cheap.

**Where it sits.** Near the wind or solar plant, it avoids building a line, and lets a congested area export molecules instead of megawatts. Near the consumer, it uses the grid but lowers the cost of pipes. Which one wins depends on the cost of the line against that of the pipe (see [[hvdc]], [[all-electric-world]]).

## Problems

:::problem electrolyser-hydrogen-hour

## Sources

- M. Faraday, "Experimental researches in electricity, 7th series", *Philosophical Transactions of the Royal Society*, 1834.
- A. Godula-Jopek, *Hydrogen Production by Electrolysis*, Wiley-VCH, 2015.
- International Energy Agency, *Global Hydrogen Review*, annual (2023 and later editions).
- IRENA, *Green Hydrogen Cost Reduction: Scaling up Electrolysers to Meet the 1.5 °C Climate Goal*, 2020.
- K. Zeng, D. Zhang, "Recent progress in alkaline water electrolysis for hydrogen production and applications", *Progress in Energy and Combustion Science* 36(3), 2010.
