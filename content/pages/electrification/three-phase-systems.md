---
title: Three-phase systems
type: method
part: electrification
year: 1891
summary: "Three voltages a third of a period apart. Constant power, less copper, a rotating field for free: the way the world's electricity is generated and carried."
prerequisites: [phasors]
links:
  - { to: phasors, type: derives-from, note: the voltages are phasors 120° apart }
  - { to: rotating-field, type: related }
  - { to: lauffen-frankfurt-1891, type: related, note: the first large demonstration }
  - { to: transformer, type: related }
  - { to: symmetrical-components, type: prerequisite-for }
  - { to: synchronous-machine, type: prerequisite-for }
equations: [active-power, line-voltage-star, three-phase-power]
problems: [three-phase-load]
---

## Story

**Why three?** Single-phase alternating current has an awkward property: the power it delivers falls to zero twice every cycle, so a single-phase motor gets a pulsating torque and has no natural direction of rotation. Add a second and a third voltage, shifted by a third of a period each, and these problems go away.

Several engineers worked on polyphase systems in the late 1880s, including Tesla in the United States, Ferraris in Italy, and Mikhail Dolivo-Dobrovolsky at AEG in Germany. Dolivo-Dobrovolsky is generally credited with the three-wire three-phase system in the form that became standard <!-- verify: Dolivo-Dobrovolsky's three-phase system patents of 1889 and the credit for the star/delta three-wire system -->. It was shown to work on a large scale at [[lauffen-frankfurt-1891]].

Four reasons explain why three phases won.

- **Constant power.** In a balanced system, the three instantaneous powers add up to a constant, so there is no pulsation in the power or in the torque of a machine.
- **A rotating field for free.** Three fixed coils at 120° fed by the three phases create the [[rotating-field]] with no extra circuit.
- **The neutral carries nothing.** In a balanced load the three currents sum to zero at every instant, so the return conductor carries no current and can be dropped or made small.
- **Less copper.** For the same power delivered at the same voltage between conductors and with the same losses, a three-wire three-phase line needs about three quarters of the copper of a two-wire single-phase one <!-- verify: the 75 % copper ratio and the assumptions (same power, same voltage between conductors, same line loss) -->.

:::figure three-phase-waves

## Formalisation

**Three voltages.** Three phase voltages of the same RMS value {{sym:voltageRms}}, each lagging the previous one by 120°, form a symmetrical set. As [[phasors]] they are three arrows of equal length at 120° from each other. They sum to zero, which is the source of the "no neutral current" property when the load is balanced.

**Star and delta.** The three windings of a generator or a load can be connected in two ways.

- In a *star* (or wye) connection, one end of each winding goes to a common neutral point. The voltage across one winding, from line to neutral, is the *phase voltage* {{sym:voltageRms}}. The voltage between two lines is the *line voltage* {{sym:lineVoltage}}. The line current is the winding current.
- In a *delta* connection, the windings form a triangle. The line voltage is the winding voltage, and the line current is $\sqrt3$ times the winding current.

**Line voltage of a star.** The line voltage is the difference of two phase voltages, say $\underline U_a - \underline U_b$. Two phasors of length {{sym:voltageRms}} at 120° from each other have a difference that is the base of an isosceles triangle whose apex angle is 120° and whose legs have length {{sym:voltageRms}}. The base is 2 {{sym:voltageRms}} sin 60° = √3 {{sym:voltageRms}} long, and it points 30° away from the phase voltage. This gives:

:::equation line-voltage-star

The line voltage is $\sqrt3 \approx 1.73$ times the phase voltage, and leads it by 30°.

**Power.** Each phase is a single-phase circuit, so by {{eq:active-power}} it delivers {{sym:activePower}} = {{sym:voltageRms}} {{sym:currentRms}} cos {{sym:phaseAngle}}. For a balanced load the three phases are identical, so the total is three times that. Writing the phase voltage as {{sym:lineVoltage}}/√3, the factor 3 becomes √3:

:::equation three-phase-power

Here {{sym:currentRms}} is the line current and {{sym:phaseAngle}} the angle between a phase voltage and the current in the same phase. The formula is the same for star and delta. Nothing in it depends on the time: the instantaneous total power of the balanced set is constant and equal to {{sym:activePower}}, because the three pulsating terms at twice the frequency, shifted by 120° from each other, cancel.

**Standard values.** In Europe, the usual low-voltage distribution is 230 V between line and neutral and 400 V between lines (230 × √3 ≈ 398), at 50 Hz. In North America it is 120 V and 208 V at 60 Hz <!-- verify: nominal LV values 230/400 V (50 Hz, IEC 60038) and 120/208 V (60 Hz) for three-phase four-wire systems -->. These are typical figures for the common systems; other values exist.

## Toward the grid

Almost the whole of today's grid is three-phase, from generators to the transmission lines and down to industrial loads. High-voltage overhead lines have three conductors, one per phase, with no return. Unbalanced faults, which are the main cause of the trouble that protection must handle, break the symmetry: they are analysed by splitting the unbalanced set into balanced ones ([[symmetrical-components]]). The generators themselves are the three-phase machines of [[synchronous-machine]].

## Problems

:::problem three-phase-load

## Sources

- C. Steinmetz, *Theory and Calculation of Alternating Current Phenomena*, Electrical World and Engineer, 1897.
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- IEC 60038, *IEC standard voltages*.
