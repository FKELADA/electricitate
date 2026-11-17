---
title: Wind power
type: device
part: modern
summary: "A wind turbine captures a share of the kinetic power of the air, which grows with the cube of the wind speed. The way its generator is connected to the grid decides what it does for the grid."
prerequisites: [converters]
links:
  - { to: converters, type: derives-from }
  - { to: induction-machine-model, type: related, note: doubly-fed and squirrel-cage generators }
  - { to: induction-motor, type: related }
  - { to: grid-following-forming, type: related, note: how a turbine's converter behaves toward the grid }
  - { to: hvdc, type: related, note: offshore connections }
  - { to: low-inertia-grids, type: related }
  - { to: converter-driven-stability, type: related }
  - { to: synchronous-machine, type: related }
equations: [wind-turbine-power]
problems: [wind-turbine-output]
---

## Story

**Old machines.** Windmills have ground grain and pumped water for a thousand years. The first turbine to make electricity was built by Charles Brush in Cleveland in 1888 <!-- verify: Brush's 1888 wind turbine in Cleveland, Ohio, about 12 kW -->. In 1941 the Smith–Putnam turbine, in Vermont, delivered 1.25 MW to the grid, the largest for decades <!-- verify: Smith–Putnam, Grandpa's Knob, Vermont, 1941, 1.25 MW -->. The design that established modern wind power was Danish: Johannes Juul's turbine at Gedser, built in 1957, with three blades facing the wind, an induction generator connected straight to the grid, and a fixed speed <!-- verify: Gedser turbine, Johannes Juul, 1957, 200 kW, three blades, upwind --> and known as the "Danish concept".

**The oil shocks and the cost curve.** Interest returned after the 1970s, first in Denmark and California, then in Germany and Spain through feed-in tariffs. Rotor diameters grew from tens of metres to over 200 m, and unit ratings from tens of kW to 15 MW offshore in the 2020s <!-- verify: offshore turbines of 14–15 MW in service in the 2020s, rotor diameters above 220 m -->. The cost of the energy fell enough that wind is, in many places, the cheapest new source.

**What the wind gives.** The wind is variable on every time scale: gusts of seconds, fronts of hours, seasons. A turbine sees a wind speed that changes constantly, and the electrical system has to absorb the result. A farm's average output over a year is a fraction of its rating, the *capacity factor*.

## Formalisation

**The power in the wind.** Air of density {{sym:massDensity}} crossing a rotor disc of area {{sym:area}} at speed {{sym:velocity}} carries a kinetic power $\tfrac{1}{2}\rho_\mathrm{m} A v^3$. The rotor captures a share {{sym:powerCoefficient}} of it:

:::equation wind-turbine-power

Three consequences follow.

- **The cube.** Doubling the wind speed multiplies the power by eight. A place with a mean wind speed of 8 m/s is much better than one with 6 m/s: the ratio is $(8/6)^3 \approx 2.4$.
- **The square of the diameter.** The area grows with the square of the blade length, which is why turbines have grown so large.
- **A limit on the coefficient.** A rotor cannot stop the air behind it, so it cannot capture everything: $C_\mathrm{P} \le 16/27 \approx 0.59$, the Betz limit (Albert Betz, 1920) <!-- verify: Betz limit 16/27, Albert Betz, 1920 (Betz published in 1920 and 1926; Lanchester and Joukowsky had found it earlier) -->. Good turbines reach 0.45 to 0.50 <!-- verify: peak C_P of modern turbines of 0.45–0.50 -->.

For air at 1.225 kg/m³, a rotor of 150 m diameter (17 700 m²) at 12 m/s with $C_\mathrm{P} = 0.45$ would capture about 8.4 MW, which is why such a turbine is rated in the same range (see the problem).

:::figure fig-wind-power-curve

**The power curve.** The curve above shows the electrical output against wind speed, in four regions:

- **Below cut-in** (about 3 to 4 m/s) the turbine does not run <!-- verify: typical cut-in speed 3–4 m/s -->.
- **Between cut-in and rated speed** (about 11 to 13 m/s) the output grows with the cube of the speed, with the controller holding $C_\mathrm{P}$ near its maximum by adjusting the rotor speed.
- **Between rated and cut-out** the output is held constant at the rated power. The blades are turned about their axis (*pitch control*) to spill wind, so that $C_\mathrm{P}$ falls as $v^3$ rises. Without it, the generator, converter and tower would be overloaded.
- **Above cut-out** (about 25 m/s) the turbine is stopped and feathered for safety <!-- verify: typical cut-out speed ≈25 m/s -->.

**Capacity factor.** The energy over a year divided by what the rated power would give in the same time. For onshore turbines it is typically 25 to 35 %, and for offshore turbines 40 to 55 % <!-- verify: typical capacity factors onshore 25–35 %, offshore 40–55 % -->. Its low value is why a wind farm of 1 GW produces on average closer to 0.3 to 0.5 GW, and why installed capacity and the energy it supplies are different things, see [[battery-storage]] for the same distinction between MW and MW h.

**Four generations of electrical design.** The same rotor can be connected to the grid in four ways, with very different behaviour.

1. **Fixed speed** (Danish concept): a squirrel-cage induction generator connected straight to the grid, through a gearbox. The speed varies by a percent or so, so the turbine cannot follow the wind speed, and gusts go straight to the grid as power fluctuations. The generator draws reactive power, supplied by capacitors. It reacts to voltage dips like an induction motor, see [[induction-machine-model]].
2. **Variable slip**: a wound-rotor induction machine with a variable resistor in the rotor circuit, allowing a speed range of a few percent above synchronous.
3. **Doubly-fed induction generator (DFIG)**: a wound-rotor induction machine whose stator is connected to the grid and whose rotor is fed through a partial-rated converter (about 30 % of the rating). The speed range is around ±30 % of synchronous, the converter handles only the *slip power*, and the turbine controls active and reactive power independently. The stator is directly coupled to the grid, so its currents rise in a fault; the converter must be protected, usually by a *crowbar* that short-circuits the rotor.
4. **Full converter**: a synchronous (often permanent-magnet) or induction generator whose whole output goes through a back-to-back converter. The generator is decoupled from the grid, the speed range is wide, and the grid sees only the converter (see [[converters]]). A gearless direct-drive version suits large offshore turbines.

:::figure fig-wind-turbine-types

Types 3 and 4 dominate new installations <!-- verify: DFIG and full-converter turbines make up nearly all new large turbines since the 2000s -->. In types 3 and 4 the inertia of the rotor is *hidden* behind the converter: the machine keeps its kinetic energy but the grid does not feel it, unless the control is designed to release it (see [[low-inertia-grids]]).

**Wake effects.** A turbine extracts energy, and behind it the wind is slower and more turbulent. A downstream turbine in the wake produces less, and suffers more mechanical stress. In a farm, wake losses cost typically 5 to 15 % of the energy, depending on the spacing and layout <!-- verify: typical wake losses of 5–15 % in large offshore wind farms -->. Spacing between turbines of five to ten rotor diameters is common.

**Grid code requirements.** Large wind farms are no longer allowed to disconnect at the first disturbance. Grid codes require:

- **Fault ride-through**: staying connected during a voltage dip, down to a low voltage for a given duration, and in many codes supplying reactive current during the dip to help the voltage recover <!-- verify: grid codes require low-voltage and high-voltage ride-through, with reactive current injection during faults -->;
- **Reactive power capability**: operation in a band of power factors (a typical requirement is 0.95 lagging to 0.95 leading), and voltage control on request <!-- verify: typical power-factor range 0.95 lead/lag in grid codes -->;
- **Frequency response**: reducing output when the frequency is high, and in some grids providing it when the frequency is low, if the turbine is run below its maximum (*deloaded*);
- **Fast active-power control** and, more recently, **grid-forming** capability (see [[grid-following-forming]]).

## Toward the grid

**Variable and non-synchronous.** Wind farms produce when the wind blows, not when the load wants. Their output is forecast, scheduled with reserves behind it. And because types 3 and 4 are connected through converters, a high share of wind displaces synchronous machines and with them the inertia and the short-circuit power of the system. That is the starting point of [[low-inertia-grids]] and [[converter-driven-stability]].

**Offshore.** Far from shore, farms are connected by AC cables or, beyond about 80 to 100 km, by [[hvdc]]. The wind is stronger and steadier, the capacity factor higher, but installation, maintenance and connection cost more.

## Problems

:::problem wind-turbine-output

## Sources

- T. Burton, N. Jenkins, D. Sharpe, E. Bossanyi, *Wind Energy Handbook*, Wiley, 2nd ed., 2011.
- A. Betz, "Das Maximum der theoretisch möglichen Ausnützung des Windes durch Windmotoren", *Zeitschrift für das gesamte Turbinenwesen*, 1920.
- V. Akhmatov, *Induction Generators for Wind Power*, Multi-Science Publishing, 2005.
- ENTSO-E, *Network Code on Requirements for Grid Connection of Generators* (Regulation (EU) 2016/631).
- IEA Wind and IRENA, annual statistics on capacity factors.
