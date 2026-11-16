---
title: Transmission lines
type: device
part: electrification
summary: A long overhead line has resistance, inductance and capacitance spread along its length. Its behaviour, from the voltage drop to the rise of voltage at no load, follows from a few numbers and one natural load, the surge impedance loading.
prerequisites: [telegrapher-equations, phasors]
links:
  - { to: telegrapher-equations, type: derives-from, note: the distributed model of the line }
  - { to: phasors, type: derives-from, note: steady-state analysis with complex impedances }
  - { to: transmission-network, type: used-in }
  - { to: power-flow, type: prerequisite-for, note: lines are the branches of the network model }
  - { to: hvdc, type: related, note: the alternative when AC lines reach their limits }
  - { to: interconnection, type: prerequisite-for }
equations: [characteristic-impedance, voltage-drop-approx, surge-impedance-loading, power-transfer]
problems: [line-voltage-drop, sil-400kv]
---

## Story

The first long-distance lines of the 1880s and 1890s were short by today's standards, and the engineers could treat them as a resistance. As voltages rose and lines stretched to hundreds of kilometres, something unexpected happened: at no load, the voltage at the far end could be higher than at the source. The effect is named after Sebastian Ziani de Ferranti, who ran into it on the cables of his Deptford power station in London in the 1880s and 1890s. <!-- verify: Ferranti effect attributed to Ferranti's 1887-1890 Deptford system; check date and exact attribution -->

The reason lies in the capacitance between the conductors and ground, which charges and discharges every cycle and draws a current even when nothing is connected at the end. A line, in other words, is not only a conductor but also an inductor and a capacitor spread along its length. The mathematics of that distributed picture was worked out by Heaviside (see [[telegrapher-equations]]), and engineers learned to reduce it to a handful of numbers.

## Formalisation

**Per-kilometre parameters.** A line is described per unit length by four quantities: the series resistance {{sym:resistancePerLength}} and inductance {{sym:inductancePerLength}}, and the shunt capacitance {{sym:capacitancePerLength}} and conductance {{sym:conductancePerLength}}. The shunt conductance, which represents leakage through insulators and corona, is small and is generally neglected. For a high-voltage overhead line, typical values are of the order of 0.02–0.05 Ω/km for the resistance, 0.3–0.4 Ω/km for the series reactance $\omega L'$ at 50 Hz, and 9–14 nF/km for the capacitance. <!-- verify: typical 400 kV overhead line parameters (R' about 0.02-0.05 ohm/km, X' about 0.3-0.4 ohm/km, C' about 9-14 nF/km) -->  The inductance is set by the geometry of the conductors: bundling several sub-conductors per phase lowers it and raises the capacitance.

**The π model.** In steady state, a line of length $\ell$ is represented between its two ends by the total series impedance $Z = (R' + \mathrm{j}\omega L')\,\ell$ and half of the total shunt capacitance placed at each end, with admittance $\mathrm{j}\omega C'\ell/2$. This is the π (pi) model, named after its shape, and it is the branch element used in the [[network-graph|network model]]. It is accurate for short lines (below about 80 km, where the shunt capacitance is often dropped altogether) and for medium lines (up to about 250 km). <!-- verify: usual length limits for the short/medium/long classification (about 80 km and 250 km) -->

:::figure pi-line-model

**Voltage drop.** For a short line carrying active power {{sym:activePower}} and reactive power {{sym:reactivePower}} at line voltage {{sym:lineVoltage}}, the difference of voltage magnitudes between the ends is approximately:

:::equation voltage-drop-approx

On a high-voltage line the reactance is several times larger than the resistance, so the voltage drop is governed mostly by the reactive power flowing through the line. Drawing reactive power from the far end, as an inductive load does, makes the voltage sag; supplying it raises the voltage. This is the reason why voltage control is so closely tied to reactive power (see [[power-flow]]).

**Long lines and the Ferranti effect.** For lines of several hundred kilometres the lumped π model is no longer accurate, and one uses the distributed solution of the telegrapher equations: the voltage and current along the line are waves that travel at a speed close to that of light. For a lossless line open at the receiving end, the solution is short enough to give directly.

:::proof The receiving-end voltage of an open line
With $R' = G' = 0$, the phase constant is $\beta = \omega\sqrt{L'C'}$, which is $\omega$ divided by the wave speed of the line. The voltage along an open line, whose current at the far end is zero, is a standing wave, and the receiving-end voltage is related to the sending-end voltage by

$$U_r = \frac{U_s}{\cos(\beta\ell)}.$$

At 50 Hz and a wave speed close to $3\times10^{5}$ km/s, $\beta \approx 0.001$ rad/km. For a 300 km line, $\beta\ell \approx 0.31$ rad, $\cos(\beta\ell) \approx 0.95$, and the voltage at the open end is about 5% higher than at the source. The effect grows with the square of the length and becomes severe for lines longer than 500 km. (The exact figures depend on the line.)
:::

Operators control the rise with shunt reactors connected to the line, which absorb the reactive power that the capacitance generates.

**Characteristic impedance and natural load.** The ratio of voltage to current of a wave travelling on a lossless line is the characteristic impedance:

:::equation characteristic-impedance

with {{sym:characteristicImpedance}} typically 250–400 Ω for an overhead line, and much less (about 30–60 Ω) for a cable, which has more capacitance and less inductance. <!-- verify: typical characteristic impedance ranges for overhead lines (250-400 ohm) and cables (30-60 ohm) -->  If a line is terminated by a resistance equal to $Z_c$, no wave is reflected and the voltage has the same magnitude along the whole line. The power delivered to this load is the surge impedance loading (SIL):

:::equation surge-impedance-loading

At this load, the reactive power generated by the shunt capacitance equals the reactive power absorbed by the series inductance, so the line neither produces nor consumes reactive power on balance, and the voltage profile is flat. Below the SIL the capacitance wins: the line produces reactive power, and the voltage rises along it. Above the SIL the inductance wins: the line consumes reactive power, and the voltage drops. For a 400 kV line, the SIL is of the order of 400–600 MW, so a line is regularly operated above or below it. As a rule, short lines are limited by their thermal rating, which can be well above the SIL, and long lines by voltage drop or stability, at a few times the SIL or less. <!-- verify: that SIL of a 400 kV line is about 400-600 MW, and the rule of thumb on thermal vs stability limits as a function of length (the "St Clair curve") -->

## Toward the grid

The exact long-line equations, the π models and their range of validity, the Ferranti effect and cable charging are developed on [[line-models]].

The parameters above are what the [[transmission-network]] model contains for every overhead line and cable. The limits of AC lines are also the reason why very long or submarine connections use direct current ([[hvdc]]): a long AC cable has so much capacitance that its charging current takes up a large part of its capacity, and the length at which it takes all of it is only some tens to a hundred or so kilometres. <!-- verify: critical length of AC submarine cables --> And the strength of the electrical link between two areas, a line's reactance in {{eq:power-transfer}}, decides how much power can be exchanged between them: see [[power-flow]] and [[interconnection]].

## Problems

:::problem line-voltage-drop

:::problem sil-400kv

## Sources

- O. Heaviside, *Electrical Papers*, Macmillan, 1892 (the distributed-line theory).
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994 (line models, chapters on transmission-line parameters and relations).
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
