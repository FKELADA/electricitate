---
title: "Wide-bandgap semiconductors: SiC, GaN and diamond"
type: device
part: future
summary: "Silicon carbide and gallium nitride withstand about ten times the electric field of silicon. Their power devices are thinner, have far lower on-resistance and switch faster, so converters can run at higher frequency with smaller filters."
prerequisites: [power-semiconductors, converters]
links:
  - { to: power-semiconductors, type: generalises, note: the next generation of the same switches }
  - { to: converters, type: used-in, note: smaller filters, higher frequency, higher efficiency }
  - { to: solid-state-transformers, type: prerequisite-for, note: medium-frequency stages need fast kilovolt switches }
  - { to: converter-driven-stability, type: related, note: faster switching allows faster control loops }
  - { to: joule-effect, type: derives-from, note: conduction losses }
  - { to: electric-field, type: derives-from, note: the critical field is the limit }
  - { to: gauss-law, type: derives-from, note: the field profile in the drift layer }
  - { to: hvdc, type: related }
  - { to: battery-storage, type: related, note: the converters of storage plants }
  - { to: ev-charging-v2g, type: used-in }
  - { to: photovoltaics, type: used-in, note: inverters }
  - { to: wind-power, type: used-in }
equations: [drift-layer-thickness, specific-on-resistance, switching-loss]
problems: [wbg-drift-layer]
---

## Story

**A limit set by the crystal.** Silicon has dominated electronics since the 1950s, and power electronics since the thyristor ([[power-semiconductors]]). A power switch must do two opposite things: block a high voltage when off, and conduct a high current with little loss when on. Both depend on a layer of lightly doped semiconductor, the *drift layer*. The thickness it needs is set by the highest electric field the crystal can bear before an avalanche of charge carriers starts, the *critical field*. Silicon's is about 0.3 MV/cm <!-- verify: critical field of silicon about 0.3 MV/cm -->. That limit is physical, not a matter of better engineering.

**The band gap.** In a semiconductor, electrons occupy a *valence band* and must gain an energy equal to the *band gap* to move to the *conduction band* and conduct. A wider gap means that it takes a stronger field to start the avalanche, and that fewer carriers are freed by heat. The gaps are about 1.12 eV for silicon, 3.26 eV for the 4H polytype of silicon carbide (SiC), 3.4 eV for gallium nitride (GaN) and 5.5 eV for diamond <!-- verify: band gaps Si 1.12 eV, 4H-SiC 3.26 eV, GaN 3.4 eV, diamond about 5.5 eV (Baliga; Millán et al. 2014) -->. The critical field is roughly 2.5 MV/cm for SiC, 3.3 MV/cm for GaN and about 10 MV/cm for diamond <!-- verify: critical fields 4H-SiC 2.2–3 MV/cm, GaN 3.3 MV/cm, diamond about 10 MV/cm -->. SiC also conducts heat about three times better than silicon, which helps to evacuate the losses <!-- verify: thermal conductivity SiC about 3.7–4.9 W/(cm K), silicon about 1.5 -->.

**From laboratory to product.** SiC Schottky diodes were sold from 2001 <!-- verify: first commercial SiC Schottky diode, Infineon, 2001 -->, SiC MOSFETs from about 2010 to 2011 <!-- verify: first commercial SiC MOSFETs, Rohm 2010 and Cree 2011 -->. The first mass-market electric car with a SiC traction inverter was the Tesla Model 3, from 2017 <!-- verify: Tesla Model 3 (2017), SiC MOSFET power modules from STMicroelectronics in the inverter -->. GaN transistors, lateral devices grown on silicon wafers, arrived in fast chargers for phones and laptops from the late 2010s <!-- verify: GaN fast chargers on the market from about 2018–2019 --> and are sold for up to about 650 V <!-- verify: commercial GaN power transistors rated up to about 650–700 V -->. Diamond remains a research subject: wafers are small and doping is hard.

## Formalisation

**Why a high field gives a thin layer.** To block a given voltage, the electric field falls from its peak at the junction to zero across the drift layer; the voltage is the area under that triangle. Setting the peak to the critical field gives:

:::equation drift-layer-thickness

At 1200 V, silicon needs about 80 µm, SiC about 10 µm.

**Why a thin layer has a low resistance.** The thinner the layer, the shorter the path for the current, and the more heavily it can be doped (the field rises faster), so more carriers carry the current. The two effects multiply:

:::equation specific-on-resistance

The critical field enters as its cube and the blocking voltage as its square. A material with ten times silicon's critical field has, at the same voltage, a specific on-resistance hundreds of times lower, even though its mobility is a little lower. The problem below gives about 150 mΩ·cm² for silicon and 0.5 mΩ·cm² for SiC at 1200 V. These are ideal limits; real devices have other resistances (channel, substrate, contacts) and are several times above them <!-- verify: real SiC MOSFETs at 1200 V reach a few mΩ·cm², several times the ideal limit -->.

:::figure fig-wbg-on-resistance

**Unipolar against bipolar.** Above about 600 V a silicon MOSFET has too high a resistance <!-- verify: silicon power MOSFETs competitive only up to about 600–900 V -->, so the silicon device at 1200 V is the IGBT, which floods its drift layer with carriers of both signs to lower the resistance. That works, but when it turns off the stored carriers must be removed, which makes a *tail current* and slow switching losses ([[power-semiconductors]]). A SiC MOSFET at 1200 V is unipolar: its resistance is low enough and its switching has no tail.

**Switching losses and frequency.** The loss in a hard-switched device, {{eq:switching-loss}}, grows in proportion to the switching frequency. A smaller chip has smaller capacitances to charge and a shorter transition, so SiC reduces the energy per switching, here assumed as 2 mJ against 10 mJ for the silicon IGBT at 100 A and 600 V, which corresponds, in the equation, to a transition time falling from 333 ns to 67 ns. A given cooling limit is then reached at a frequency five times higher.

:::figure fig-wbg-losses

**Why frequency matters for control.** A faster switching frequency lets the control act faster. The figure from the thesis shows the link for the inner current loop of a converter: the faster its settling time, the higher the bandwidth, and the switching frequency must be about ten times that bandwidth. The 10 kHz of a high-voltage converter allows a settling time near 0.7 ms, and the 50 kHz that a medium-voltage converter might use allows about 0.14 ms. Wide-bandgap devices push this bound up, and with it the speed of the control that [[converter-driven-stability]] cares about.

:::figure thesis-switching-frequency-bandwidth

## Orders of magnitude

A silicon IGBT module switches at 1 to 3 kHz in megawatt converters; a SiC one at 10 to 100 kHz <!-- verify: typical switching frequencies, as on the power-semiconductors page -->. SiC MOSFET modules of 1.2 and 1.7 kV are widespread, 3.3 kV and 6.5 kV are on the market, and 10 to 15 kV devices have been demonstrated <!-- verify: SiC MOSFETs and modules of 3.3 kV and 6.5 kV commercial; 10–15 kV demonstrated (Wolfspeed/Cree, others) -->. A fast SiC edge rises at 50 V/ns or more <!-- verify: SiC dv/dt 50–100 V/ns -->: an inductive loop of a few tens of nanohenries then shows voltage spikes, a cable acts as a transmission line (see [[transmission-lines]]), and motor windings suffer, so the gate drive and layout matter as much as the chip.

## Toward the grid

**Electric vehicles.** An inverter in a car is limited by weight, cost and cooling. A SiC inverter loses less at partial load, which is where a car is driven, and so spares battery, which pays for the higher cost of the chip <!-- verify: SiC inverter efficiency gain at partial load, claimed vehicle range gain of a few percent -->. The same logic applies to [[ev-charging-v2g]] stations: GaN in the on-board charger, SiC in the DC fast charger.

**Solar and storage.** Inverters of [[photovoltaics]] and [[battery-storage]] use SiC to reach efficiencies above 98 % <!-- verify: SiC-based PV and storage inverters with peak efficiency above 98 %, commonly 98.5–99 % --> and to cut the size of their filters and cooling. A smaller filter also means a smaller energy buffer, which matters for [[grid-forming]] control, where the converter must act as a voltage source.

**Medium voltage.** The prize is at medium voltage, where silicon needed several levels, or many modules in series, to switch 10 kV at kilohertz. SiC MOSFETs at 10 kV and more allow simpler converters and are the enabling technology of the [[solid-state-transformers]] and of medium-voltage DC networks. For transmission-level [[hvdc]], silicon IGBT modules in modular multilevel converters, switching rarely, remain the standard; SiC would add cost where the frequency is not the limit.

**Limits.** SiC crystals are hard to make, and wafers cost several times more than silicon ones <!-- verify: SiC wafer cost against silicon, several times --> . The gate oxide limits the reliability, and the chip survives a short circuit for a shorter time than a silicon one, so protection must be faster. For the grid, the question is not the device alone, but whether the system gains more than the extra cost of the switch.

## Problems

:::problem wbg-drift-layer

## Sources

- B. J. Baliga, *Fundamentals of Power Semiconductor Devices*, Springer, 2008 (the drift-layer analysis and the specific on-resistance limit).
- B. J. Baliga, "Power semiconductor device figure of merit for high-frequency applications", *IEEE Electron Device Letters*, 10(10), 1989.
- J. Millán, P. Godignon, X. Perpiñà, A. Pérez-Tomás, J. Rebollo, "A survey of wide bandgap power semiconductor devices", *IEEE Transactions on Power Electronics*, 29(5), 2014.
- T. Kimoto, J. A. Cooper, *Fundamentals of Silicon Carbide Technology: Growth, Characterization, Devices and Applications*, Wiley-IEEE Press, 2014.
- X. She, A. Q. Huang, Ó. Lucía, B. Ozpineci, "Review of silicon carbide power devices and their applications", *IEEE Transactions on Industrial Electronics*, 64(10), 2017.
- F. Kelada, *Study of dynamics and stability in low inertia power systems with high penetration of inverter-based resources*, PhD thesis, Université Grenoble Alpes, 2024. https://theses.fr/2024GRALT065 (the figure on switching frequency and current-loop bandwidth).
