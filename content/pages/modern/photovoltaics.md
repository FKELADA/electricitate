---
title: Photovoltaics
type: device
part: modern
summary: "A solar cell is a diode that makes current from light. Its I–V curve has a single best operating point that a converter must find, and millions of rooftop installations have changed how distribution networks behave."
prerequisites: [converters]
links:
  - { to: converters, type: derives-from }
  - { to: distribution-network, type: related, note: rooftop PV changes the flows }
  - { to: voltage-control, type: related, note: voltage rise on feeders }
  - { to: grid-following-forming, type: related }
  - { to: battery-storage, type: related, note: moving the midday surplus }
  - { to: low-inertia-grids, type: related }
  - { to: joule-effect, type: related }
equations: [shockley-diode, pv-cell-model, pv-module-power]
problems: [pv-open-circuit]
---

## Story

**Electricity from light.** Edmond Becquerel observed in 1839 that light falling on an electrode in a solution produced a current <!-- verify: Becquerel 1839, photovoltaic effect in an electrolytic cell -->. For a century it was a curiosity. The silicon solar cell was made at Bell Labs in 1954 by Daryl Chapin, Calvin Fuller and Gerald Pearson, with an efficiency of about 6 % <!-- verify: Bell Labs 1954, Chapin, Fuller, Pearson, ≈6 % efficiency -->. Space gave it its first market: the Vanguard 1 satellite carried solar cells in 1958 <!-- verify: Vanguard 1, 1958, solar cells on board -->, where weight mattered more than cost.

**The collapse of cost.** For decades, solar power was far too expensive for the grid. Then mass production, first in Germany with feed-in tariffs and then in China, moved the module price down by about two orders of magnitude between the 1970s and the 2020s <!-- verify: learning curve of PV modules, roughly 99 % cost decline from 1976 to 2019 (Our World in Data / IRENA) -->. Solar is now often the cheapest source of new energy, and the number of installations, from rooftops to plants of several hundred megawatts, is large.

**How a cell works.** A solar cell is a thin slice of silicon in which one layer has been doped to carry extra electrons (n-type) and the other to be short of them (p-type). At the junction between the two, there is a built-in electric field. A photon of enough energy lifts an electron across the band gap, and the field sweeps it to one side while the hole it leaves goes to the other. Collected at the terminals, these charges are a current. Light of less energy than the gap passes through; light of more energy loses the excess as heat. These two losses, and others, limit a single-junction cell: the Shockley–Queisser limit (1961) is about 33 % for silicon-like gaps <!-- verify: Shockley–Queisser 1961, about 33 % for a single junction at the optimum gap (≈1.34 eV) -->. Commercial modules reach 20 to 23 %.

## Formalisation

**The cell is a diode.** In the dark, the cell is a p–n junction, whose current–voltage law is Shockley's (1949):

:::equation shockley-diode

It is tiny in reverse, and rises exponentially in forward bias. At 25 °C the thermal voltage is about 26 mV for an ideal junction; real cells have an ideality factor above 1, folded into $U_\mathrm{T}$ in the registry.

**The cell in light.** Light adds a photocurrent $I_\mathrm{ph}$, proportional to the irradiance {{sym:irradiance}}, flowing in the opposite direction to the diode's forward current:

:::equation pv-cell-model

Two points are easily read from it. At short circuit ($U=0$) the diode carries nothing and $I = I_\mathrm{ph}$: the current is simply proportional to the light, about 40 mA/cm² for silicon <!-- verify: short-circuit current density of a silicon cell, about 35–42 mA/cm² at 1000 W/m² -->. At open circuit ($I=0$) the diode takes all the photocurrent, giving $U_\mathrm{oc} = U_\mathrm{T}\ln(I_\mathrm{ph}/I_0 + 1)$, of 0.6 to 0.7 V for silicon, and logarithmic in the light, so it varies little with irradiance. The model neglects the series and shunt resistances of the cell, which round the knee and cost a few percent.

:::figure fig-pv-iv-curve

**The maximum power point.** The cell's output power $U\,I$ is zero at both ends of the curve, and has a maximum near the knee, at about 80 to 85 % of $U_\mathrm{oc}$ <!-- verify: voltage at maximum power ≈ 0.8–0.85 of open-circuit voltage for silicon -->. The ratio of that power to the product $U_\mathrm{oc}I_\mathrm{sc}$ is the *fill factor*, typically 0.75 to 0.85. Where the maximum lies depends on the light and on the temperature, so the converter connected to the module continuously searches for it, a function called **maximum power point tracking** (MPPT). The simplest algorithm perturbs the operating voltage by a small step and watches whether the power rises ("perturb and observe"); more elaborate ones follow the curve's slope or sweep the whole curve to cope with partial shading.

**Temperature.** The saturation current $I_0$ rises quickly with temperature, so the open-circuit voltage falls by about 2 mV per kelvin per cell, while the current rises very slightly. The result is that the power falls by about 0.3 to 0.4 % for each kelvin above 25 °C <!-- verify: PV power temperature coefficient of −0.3 to −0.4 %/K for crystalline silicon -->. A module in the sun at 60 °C therefore loses about 12 % of its nominal power.

**Module and plant.** A module connects 60 to 72 cells (or half-cells) in series, to reach about 30 to 40 V; modules are connected in series into *strings* of about 1000 to 1500 V DC, and strings in parallel. A bypass diode across each group of cells lets the current go around one that is shaded. The output at the DC side is then:

:::equation pv-module-power

with {{sym:efficiency}} defined at standard test conditions (1000 W/m² and 25 °C cell temperature). A 2 m² module at 21 % in full sun gives about 420 W. A year of operation yields, in southern Europe, about 1500 kW h per kW installed, a capacity factor of about 17 % <!-- verify: specific yield of about 1500 kW h/kWp/year in southern Europe, capacity factor ≈ 15–20 % -->; in northern Europe about 900 to 1000 kW h.

**The inverter.** The DC power of strings is converted to AC by an inverter (see [[converters]]), which also does the MPPT. A **string inverter** serves a few strings, a central inverter a large block. The inverter is typically *grid-following* (see [[grid-following-forming]]): it measures the grid voltage and injects a current in phase with it, in proportion to the sunshine. Its apparent power is often 10 to 30 % smaller than the DC peak of the modules attached to it, since a panel rarely produces its peak.

## Toward the grid

**Rooftop PV and distribution networks.** Most low-voltage networks were designed for power flowing from the substation to the customers. When rooftop PV exceeds the local load at midday, the flow reverses, and the voltage rises along the feeder in the direction of the flow. The voltage at the end of a feeder may exceed the upper limit (typically +10 % of nominal in the European standard EN 50160) <!-- verify: EN 50160 voltage range of ±10 % at LV terminals --> because the line is mainly resistive at low voltage, where the voltage rise is approximately proportional to $R\,P$. Remedies: inverters that absorb reactive power or curtail power when the voltage is high (volt–var and volt–watt), on-load tap changers, and storage. See [[distribution-network]] and [[voltage-control]]. Reverse flows also confuse protection that was set for one-way fault currents, see [[protection]].

**The duck curve.** On a sunny spring day, a grid with a lot of solar has a *net load* (the load minus the solar output) which falls steeply at midday, then rises sharply at sunset, as demand rises and solar disappears. California's operator CAISO published such a curve, called the "duck curve", around 2012 <!-- verify: CAISO duck curve, first published about 2012–2013 -->. The evening ramp, of several GW per hour, must be supplied by flexible plants, hydro or [[battery-storage]], and the midday low, at times, requires the curtailment of solar, or its sale at negative prices.

**No inertia, little short-circuit current.** Like wind, solar contributes no rotating mass and limits its fault current to little more than its rating, a point developed in [[low-inertia-grids]] and [[converter-driven-stability]].

## Problems

:::problem pv-open-circuit

## Sources

- S. M. Sze, K. K. Ng, *Physics of Semiconductor Devices*, Wiley, 3rd ed., 2007.
- W. Shockley, H. J. Queisser, "Detailed balance limit of efficiency of p–n junction solar cells", *Journal of Applied Physics* 32, 1961.
- D. M. Chapin, C. S. Fuller, G. L. Pearson, "A new silicon p–n junction photocell for converting solar radiation into electrical power", *Journal of Applied Physics* 25, 1954.
- A. Smets et al., *Solar Energy: The Physics and Engineering of Photovoltaic Conversion, Technologies and Systems*, UIT Cambridge, 2016.
- CAISO, *What the duck curve tells us about managing a green grid*, 2016.
