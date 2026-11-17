---
title: Concentrated solar power
type: device
part: modern
year: 1984
summary: "Mirrors focus direct sunlight to heat a fluid, which drives a steam turbine. Heat is easy to store in molten salt, so these plants can produce after sunset, with a synchronous generator, but photovoltaics with batteries has been cheaper."
prerequisites: [photovoltaics]
links:
  - { to: photovoltaics, type: related, note: the other way to use sunlight }
  - { to: thermal-power-plants, type: special-case-of, note: a steam cycle with a solar heat source }
  - { to: synchronous-machine, type: derives-from }
  - { to: flexibility, type: related, note: dispatchable through thermal storage }
  - { to: grid-following, type: related, note: contrast with PV inverters }
  - { to: low-inertia-grids, type: related }
  - { to: battery-storage, type: related, note: the competitor }
  - { to: generation-technologies, type: related }
---

## Story

**Mirrors and a steam turbine.** The idea of using mirrors to make steam is old, with experiments in the nineteenth century (Augustin Mouchot, in France, built solar engines in the 1860s and 1870s) <!-- verify: Augustin Mouchot, solar-powered steam engines, 1860s–1870s -->. The commercial story starts in the Mojave Desert in California, where the SEGS (Solar Electric Generating Systems) plants of parabolic troughs were built from 1984, reaching nine units and 354 MW in total by 1990 <!-- verify: SEGS I in 1984 at Daggett, nine plants, 354 MW total by 1990 -->. Then came a long pause when the support schemes and oil prices changed, and a second wave from about 2007, with plants in Spain and the USA, then Morocco, South Africa, Chile, the United Arab Emirates and China.

**Direct sunlight only.** A mirror can only focus light that arrives in parallel rays from the sun's disc. This is the **direct normal irradiance** (DNI), the sunlight arriving on a surface that always faces the sun, without the part scattered by the sky. Haze, dust and clouds reduce DNI strongly, and a plant needs a clear-sky desert climate, with a yearly DNI of at least about 2000 kW h/m² <!-- verify: typical minimum DNI for CSP viability, about 1800–2000 kWh/m²/year -->. A photovoltaic module on the other hand also uses diffuse light, as in {{eq:pv-module-power}}, and works under a cloudy sky at a reduced output; see [[photovoltaics]]. This difference is why CSP is limited to a belt of sunny regions.

**Four ways to collect.** The collector types differ in how strongly they concentrate:

- **Parabolic trough**: long curved mirrors focus the sun on a tube along the focal line, with oil or molten salt inside. The concentration ratio is of order 70 to 100, and the oil reaches about 390 °C. This is the most common type <!-- verify: trough concentration ~70–100, oil limit ~390 °C -->.
- **Solar tower** (central receiver): thousands of flat mirrors, the *heliostats*, each steered on two axes, point at a receiver at the top of a tower. The concentration is several hundreds, and molten salt can be heated to about 565 °C.
- **Linear Fresnel**: flat mirror strips close to the ground focus on a fixed receiver above; cheaper, but less efficient.
- **Dish–Stirling**: a dish tracks the sun and focuses it on a Stirling engine at its focus, with concentration of over a thousand and a temperature of several hundred degrees. Each unit is only some 10 to 25 kW, and this type has not scaled up commercially <!-- verify: dish-Stirling units 3–25 kW, small commercial deployment -->.

## Formalisation

**Why concentrate.** The receiver loses heat to the air in proportion to its hot surface. With the mirror area many times the receiver area, a small surface can be hot and keep losses low. Concentration raises the working temperature, and the working temperature sets the efficiency of the heat engine behind it:

:::equation carnot-efficiency

Take the cold temperature at 30 °C (303 K). A trough plant at 390 °C (663 K) is limited to $1 - 303/663 \approx 54\,\%$; a tower at 565 °C (838 K) to $1 - 303/838 \approx 64\,\%$. Real steam cycles in these plants achieve about 37 to 42 % <!-- verify: steam turbine gross efficiency of trough (≈37 %) and salt tower (≈42 %) plants -->. When the collector, receiver and parasitic losses are included, the sunlight-to-electricity annual efficiency is about 15 to 20 % for troughs and towers <!-- verify: annual solar-to-electric efficiency of CSP plants, 12–20 % -->, comparable to a PV module's efficiency in the sun (see {{eq:pv-module-power}}), but with storage.

**Thermal storage in molten salt.** Heat is much cheaper to store than electricity. The salt used is "solar salt", a mixture of about 60 % sodium nitrate and 40 % potassium nitrate. It is liquid above about 240 °C and stable up to about 565 °C. A tower plant keeps the salt in two tanks: *cold* at about 290 °C and *hot* at about 565 °C. The sunlight heats the salt as it passes from the cold tank through the receiver to the hot tank, and the turbine draws it from the hot tank at its own pace. The heat stored follows:

:::equation sensible-heat

with $c_p \approx 1.5$ kJ/(kg K) for this salt <!-- verify: specific heat of solar salt about 1.5 kJ/kg/K -->. For a temperature span of $\Delta T = 275$ K, one kilogram holds about 410 kJ, or 0.115 kW h of heat. At a cycle efficiency of 40 % this is 0.046 kW h of electricity per kilogram, so a plant must store about 22 000 tonnes of salt for each gigawatt-hour of electricity. A tower plant of 110 MW with ten hours of storage is of order 1.1 GW h, hence tens of thousands of tonnes. Trough plants that use oil in the collectors can reach only about 390 °C, so their salt is warmed over a smaller span of about 100 K, and they need more salt for the same energy: the Andasol plants in Spain, 50 MW with 7.5 hours of storage, hold about 28 500 tonnes each <!-- verify: Andasol 1: 50 MW, 7.5 h, about 28 500 t of salt, about 1 GWh thermal -->.

**The cost of storage.** The tanks, the salt and the heat exchangers are cheap per kilowatt-hour compared with batteries when the duration is long, hence the interest of 8 to 17 hours of storage. The salt must however be kept above its freezing point, with heat tracing in the pipes at night, and a loss of heat in the tanks is a loss of a few percent a day at most.

## Toward the grid

**A dispatchable solar plant.** With storage, a CSP plant is decoupled from the sun: it can run through a cloud, and it can shift the output to the evening, when demand is high and PV is gone. This is the profile that the "duck curve" asks for (see [[photovoltaics]] and [[flexibility]]). A plant with ten hours of storage can also be turned down and up at a defined rate, and provide reserve. The commercial value of that dispatchability is the argument for CSP.

**A synchronous generator.** A CSP plant ends in a steam turbine and a synchronous machine (see [[synchronous-machine]], [[excitation-and-governors]]). It brings inertia, a high short-circuit current and voltage control, while a PV plant is a converter that follows the grid ([[grid-following]]) with no rotating mass and a limited fault current ([[low-inertia-grids]]). In a region with much PV, CSP with storage is a source of inertia that is also solar. The same thermal plant limits however: the steam turbine takes minutes to start (faster with a warm start from hot storage), and has a minimum load.

**Notable plants, and some difficulties.**

- *Andasol* (Spain, 2008 onwards): the first European trough plants with molten-salt storage <!-- verify: Andasol 1 commissioned in 2008, Andasol 3 in 2011 -->.
- *Noor Ouarzazate* (Morocco): a complex of about 510 MW in three stages, troughs with 3 and 7 hours of storage and a tower with about 7 hours <!-- verify: Noor I 160 MW trough 3 h, Noor II 200 MW trough 7 h, Noor III 150 MW tower 7 h -->.
- *Crescent Dunes* (Nevada, USA): a 110 MW salt tower with 10 hours of storage, started in 2015. It had a leak in a salt tank in 2016, long periods of shutdown and a bankruptcy of its developer in 2019 <!-- verify: Crescent Dunes 110 MW, 10 h; salt tank leak 2016; SolarReserve bankruptcy 2019 -->.
- *Ivanpah* (California, USA): three direct-steam towers, 392 MW in total, without storage, from 2014. It had a lower output than expected in its first years and burns gas to start up each morning <!-- verify: Ivanpah 392 MW, 2014, gas use for start-up, output below projections -->.
- *Cerro Dominador* (Chile): a 110 MW salt tower with 17.5 hours of storage, combined with a PV plant, in service from about 2021 <!-- verify: Cerro Dominador 110 MW tower, 17.5 h storage, 100 MW PV, commissioning 2021 -->.

**Cost and slow growth.** In the same years the price of PV modules fell by roughly an order of magnitude, and lithium-ion batteries followed (see [[battery-storage]]). A PV plant with four hours of batteries now delivers an evening output at a lower price than most CSP plants can offer, even if it has no inertia of its own. Deployment of CSP therefore stayed slow, at about 7 GW worldwide in the mid-2020s <!-- verify: IRENA / SolarPACES global CSP capacity about 6.5–7 GW in 2023; new projects in China and the Middle East -->, a tiny fraction of the PV capacity. Its niche is in long-duration storage (eight hours or more) and in grids where synchronous capacity is valued. How much that is worth is a question for system operators ([[system-operators]]) and for market design.

## Sources

- K. Lovegrove, W. Stein (eds.), *Concentrating Solar Power Technology: Principles, Developments and Applications*, Woodhead Publishing, 2nd ed., 2021.
- IRENA, *Renewable Power Generation Costs*, annual, and *Renewable Capacity Statistics*, annual.
- NREL, *Concentrating Solar Power Projects* database (SolarPACES).
- U. Herrmann, B. Kelly, H. Price, "Two-tank molten salt storage for parabolic trough solar power plants", *Energy* 29, 2004 <!-- verify: Herrmann, Kelly, Price, Energy 29 (5–6), 2004, about the Andasol storage design -->.
