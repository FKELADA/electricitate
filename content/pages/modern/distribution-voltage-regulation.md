---
title: Voltage regulation in distribution networks
type: method
part: modern
summary: "A distribution operator shares a fixed budget of voltage between the substation, the medium-voltage feeder, the transformer and the street. It holds the budget with tap changers that act on the whole network at once, and increasingly with the reactive power of generators and with coordinated control."
prerequisites: [voltage-control, distribution-network, transformer]
links:
  - { to: voltage-control, type: derives-from, note: the physics of voltage and reactive power; this page is the distribution operator's practice }
  - { to: hosting-capacity, type: derives-from, note: voltage rise is the first limit it protects }
  - { to: distribution-network, type: used-in }
  - { to: transformer, type: used-in, note: on-load and off-load tap changers }
  - { to: transformer-model, type: related }
  - { to: load-forecasting-scenarios, type: derives-from, note: the plan is checked at peak and at minimum load }
  - { to: photovoltaics, type: related, note: generation at the end of the feeder reverses the flow }
  - { to: converters, type: related, note: inverters supply reactive power }
  - { to: grid-following-forming, type: related }
  - { to: smart-meters-demand-response, type: related, note: voltage measurements at the customers }
  - { to: flexibility, type: related }
  - { to: state-estimation, type: derives-from, note: coordinated control needs an estimate of the voltages }
  - { to: operator-studies, type: used-in }
  - { to: power-flow, type: derives-from }
  - { to: per-unit-system, type: related }
equations: [oltc-tap-voltage, line-drop-compensation, voltage-drop-approx]
problems: [oltc-tap-ldc]
---

## Story

**One budget, many hands.** The customer at the end of a low-voltage street must see a voltage within ±10 % of nominal. In Europe that is the rule of EN 50160, which asks for the 10-minute mean to stay within the band for 95 % of the week. <!-- verify: EN 50160 LV: 230 V ±10 % for 95 % of the week, 10-minute mean values; also +10 % / -15 % for 100 % of the time --> In between lie a high-voltage/medium-voltage substation, a feeder of several kilometres, a medium-voltage/low-voltage transformer, and a low-voltage feeder, and each of them drops the voltage when loaded. The distribution operator (DSO) therefore writes a **voltage plan**: it allots to each part a share of the ±10 %, so that the customer at the worst place, at the worst time, stays within it. The physics is that of [[voltage-control]] and the formula for the drop is {{eq:voltage-drop-approx}}; what is different here is that, below the substation, nobody can see the voltage in real time and almost every device acts blindly on its own.

**A hundred years of tap changers.** Until the 1920s, changing a transformer's ratio meant switching it off. The on-load tap changer, which moves from one tap to the next without breaking the current, appeared in Germany in the 1920s, and with it the possibility of an automatic voltage regulator on a substation transformer. <!-- verify: first on-load tap changer (Jansen, Maschinenfabrik Reinhausen) in the 1920s --> The scheme did not change much for decades, because it did not need to: power went one way, and the voltage fell along the feeder. Generation connected at the edges of the network, and a transformer that must serve many feeders with a single tap, turned this into a design problem again.

## Formalisation

**The voltage plan.** Here is an example of how the budget is shared. It is illustrative, not any operator's rule; the values are changes in per cent of the nominal voltage, added to first order.

| Step | Peak load, no generation | Light load, full solar |
|---|---|---|
| HV/MV busbar (set by the regulator) | +3.0 | +2.0 |
| MV feeder | −5.0 | +1.0 |
| MV/LV transformer, off-load tap at +2.5 % | +2.5 | +2.5 |
| Voltage drop in the transformer | −2.0 | 0.0 |
| LV feeder | −6.0 | +3.0 |
| **Voltage at the customer, % of nominal** | **92.5** | **108.5** |

Both end values are inside 90 to 110 %, with a margin of 2.5 and 1.5 points. The plan is a compromise: raising the busbar helps the peak and hurts the light-load case. The DSO checks it at two reference points, the winter peak and the sunny minimum, that come from [[load-forecasting-scenarios]], and it is the same two-sided budget that limits the hosting capacity of a feeder ([[hosting-capacity]]).

**On-load tap changer with an automatic regulator.** A primary (HV/MV) transformer is fitted with an on-load tap changer (OLTC) on its high-voltage winding. A tap changes the number of turns of that winding, and so the secondary voltage, by a step of a percent or two. <!-- verify: typical step 1.25 % to 2 % and range ±10 % to ±16 % for HV/MV OLTC --> Moving by {{sym:tapPosition}} steps, each of relative size {{sym:tapStep}}, from the neutral tap gives:

:::equation oltc-tap-voltage

The regulator, an *automatic voltage regulator* (AVR), measures the busbar voltage and moves the tap to bring it back to its set-point. Two parameters keep it from fussing. The *dead band* is the band around the set-point within which it does nothing; it must be wider than a single step, or each step would carry the voltage right over the band and the regulator would hunt back and forth. The *time delay* makes it wait, typically tens of seconds, before it acts, so that a short dip (a motor start, a fault cleared by a recloser) does not wear the contacts; many regulators shorten the delay when the deviation is large. <!-- verify: typical OLTC regulator time delay 30 to 120 s, inverse-time characteristic; dead band slightly wider than one step --> A tap changer is a mechanical device, and each operation wears its contacts: a regulator that acts too often is costly in maintenance. <!-- verify: OLTC contact life and maintenance intervals, given in operations (tens of thousands to hundreds of thousands) by manufacturers -->

:::figure fig-feeder-tap-deadband

**Line-drop compensation.** The aim is the voltage at the customers, not at the busbar, and the heavier the load the more the feeder drops. The AVR therefore adds a compensator: it measures the current of the transformer, computes the voltage the feeder would drop up to a "load centre", with a resistance and a reactance set on the device (the settings), and subtracts it from the measurement before comparing with the set-point:

:::equation line-drop-compensation

:::figure fig-oltc-ldc-loop

At peak the busbar is thus pushed up, in step with the current, and the voltage at the load centre stays near the set-point. Some operators set the compensation by a simpler rule, *compounding*, which only raises the set-point with the current. <!-- verify: compounding (compoundage) of HV/MV set-point with load in French and other practice --> The settings come from a power-flow study of the feeders served by the transformer ([[power-flow]]).

*Why it fails with generation.* The compensator sees only the *net* flow at the transformer. Take a feeder with solar panels at the far end. At noon the net current is small, whether the load is small or whether the load is large and the sun covers it. The compensator reads a light load and lowers the busbar, while the customers upstream of the panels, who draw their power from the substation, now see a low voltage. When the panels export more than the feeders consume, the flow reverses, the "drop" has the wrong sign, and the compensator does the opposite of what is needed. Moreover, a transformer feeds several feeders with one tap, and one feeder's problem is not another's. These are the limitations that led to the remedies below.

**Taps on the MV/LV transformer.** A distribution transformer of 20 kV/400 V has *off-load* taps, changed by hand when it is de-energised, in steps of 2.5 %: the plan above uses the +2.5 % position. <!-- verify: typical off-load tap range of MV/LV distribution transformers (±2 × 2.5 %), and the 410 V no-load voltage often used in France --> The setting is made once, from the typical load of the street, and left for years; a street that gets a large solar installation can need it changed.

**Step-voltage regulators and capacitors on the MV feeder.** On a long rural feeder, the drop at its end can be more than a tap on the substation can cure without overvoltage near the start. A *step-voltage regulator*, a transformer with taps in autotransformer connection placed along the line, is the standard answer in North America and is used on long overhead lines elsewhere. <!-- verify: line step-voltage regulators, typically ±10 % in 32 steps of 5/8 %, ANSI/IEEE C57.15; use in Australia and rural Europe --> *Capacitor banks*, fixed or switched, reduce the reactive part of the drop in {{eq:voltage-drop-approx}} and the losses; they sit in substations and on feeders. At the interface with the transmission network, the exchange of reactive power is itself limited in many countries, so the DSO's banks help the TSO as well ([[voltage-control]]). <!-- verify: limits on the reactive power exchanged at the TSO-DSO interface (tan φ limits in France, Germany, others) -->

**Reactive power from generators.** Rather than fighting the voltage rise from outside, the DSO asks generators to absorb reactive power. Standards allow four settings for an inverter. *Fixed power factor*, for example 0.95 absorbing, works at all voltages, and wastes capacity when nothing is needed. *cos φ(P)* absorbs only when the output is high, which is when the rise is. *Q(U)* (Volt-VAr) acts on the local voltage and needs no communication. *P(U)* (Volt-Watt) cuts the active power when the voltage is still too high ([[hosting-capacity]]).

:::figure fig-volt-var-curve

The settings must be chosen for the connection point: the remedies are effective on a feeder where the resistance is not far above the reactance, and they cost the inverter some current and so some losses ([[converters]]). Two units on a feeder with Q(U) curves that are too steep interact and oscillate, so neighbouring units are given gentle, coordinated slopes. <!-- verify: Q(U) instability when slopes too steep on weak LV feeders, discussed in EN 50549 and in the literature; check --> The behaviour that a generator must have is written in the grid code of each country ([[grid-following-forming]]).

**Transformers with their own tap changer on the street.** Since the 2010s, some DSOs, notably in Germany and Austria, install MV/LV transformers with an on-load tap changer, often in a few steps, using power electronics or vacuum interrupters. <!-- verify: regulated MV/LV transformers (regelbare Ortsnetztransformatoren, rONT) in Germany and Austria, steps of about 2 to 2.5 % and a total range of about ±4 to ±8 % -->
It lets the transformer treat one street by itself, where the substation tap treats the whole feeder at once. It does not create reactive power or remove current, only shifts the voltage of the whole street ([[transformer]]).

**Coordinated control.** The devices above act on local information and can disagree: a capacitor switches in while an inverter absorbs, a tap moves against another tap. *Coordinated* (or *centralised*) voltage control, known as Volt/Var optimisation (VVO) or integrated Volt/Var control in the literature, gathers measurements from the substation, from some feeders and from smart meters, and sends set-points: the substation voltage, capacitor states, tap positions and reactive power of the larger generators. <!-- verify: Volt/Var optimisation, integrated volt-VAR control (IVVC), and conservation voltage reduction in the US; Enedis Venteea demonstrator (reactive power control of wind farms, 2013-2017) --> Because the measurements are few, it needs an estimate of the voltage everywhere: a *distribution state estimate* that fills the gaps with load profiles and the voltages reported by meters ([[state-estimation]], [[smart-meters-demand-response]]). The controller then chooses settings that keep all voltages in the plan, with the least losses, and respects the limits of the devices. The calculation takes the same form as the planning studies of [[operator-studies]], run in real time.

## Orders of magnitude

HV/MV tap changers have steps of 1.25 to 2 % and ranges of 10 to 16 %; MV/LV off-load taps have steps of 2.5 %; line regulators of 5/8 % per step (all verify above). A regulator waits tens of seconds before it moves. The example of the figure is a 6 % drop at the end of a 15 km medium-voltage feeder with an even load, which two steps of 1.5 % at the busbar bring back inside the limit; the plan assigns 5 to 6 % to each of the medium- and low-voltage feeders, and about 2.5 % to the transformer's off-load tap.

## Toward the grid

**From a fixed plan to an adaptive one.** The plan in the table is static: two reference cases, one tap setting. The questions now are how much of it can be made adaptive. Voltage measurements at the meters allow the tap changers and the inverters to be commanded from a measured state, instead of from the worst case ([[smart-meters-demand-response]]). That is the practical meaning of a "smart grid" for the DSO, and it is where [[flexibility]] meets voltage. The price is a new dependency on communications and on data ([[grid-cybersecurity]]).

**What stays local.** Even with coordination, the fastest actions must be local, because the central loop takes seconds to minutes and a cloud passing over a street takes seconds. The settings of the inverters (a Q(U) curve, a Volt-Watt limit) are the local safety net; the central controller moves the curves, not the voltage ([[converter-driven-stability]]).

## Problems

:::problem oltc-tap-ldc

## Sources

- W. H. Kersting, *Distribution System Modeling and Analysis*, CRC Press, 4th ed., 2017 (voltage regulators and line-drop compensation).
- T. Gönen, *Electric Power Distribution Engineering*, CRC Press, 3rd ed., 2014 (voltage regulation).
- M. H. J. Bollen, F. Hassan, *Integration of Distributed Generation in the Power System*, Wiley-IEEE Press, 2011.
- EN 50160, *Voltage characteristics of electricity supplied by public electricity networks*. <!-- verify: current edition -->
- EN 50549-1, *Requirements for generating plants to be connected in parallel with distribution networks*. <!-- verify: title and edition -->
- ANSI/IEEE C57.15, *Standard requirements, terminology and test code for step-voltage regulators*. <!-- verify: title and edition -->
- IEEE 1547-2018, *Standard for interconnection and interoperability of distributed energy resources with associated electric power systems interfaces*.
- K. Turitsyn, P. Šulc, S. Backhaus, M. Chertkov, "Options for control of reactive power by distributed photovoltaic generators", *Proceedings of the IEEE*, 99(6), 2011. <!-- verify: exact reference -->
