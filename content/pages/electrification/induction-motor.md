---
title: The induction motor
type: device
part: electrification
year: 1888
summary: A motor with no electrical connection to its rotor. It turns because a rotating field drags it along, and it never quite keeps up.
prerequisites: [rotating-field]
links:
  - { to: rotating-field, type: derives-from }
  - { to: faraday-lenz-law, type: derives-from, note: currents induced in the rotor }
  - { to: lorentz-force-law, type: derives-from, note: force on the rotor currents }
  - { to: three-phase-systems, type: related, note: the supply }
  - { to: war-of-the-currents, type: related }
  - { to: wind-power, type: led-to, note: induction generators }
equations: [laplace-force, synchronous-speed, slip]
problems: [induction-motor-slip]
---

## Story

**A motor with one set of wires.** A direct-current motor needs brushes and a commutator to feed its rotor. They spark, wear out and need maintenance. The induction motor has nothing of the sort: current is supplied only to the fixed part, the stator, and the rotor receives its energy across the air gap, as the secondary of a [[transformer]] does.

In 1888 Nikola Tesla patented motors of this type, working on the [[rotating-field|rotating field]], and the Westinghouse company bought his patents and worked to bring them to market <!-- verify: Westinghouse purchase of Tesla's patents in 1888 and the timeline of the first commercial motors -->. Their interest was clear: a robust motor that runs on alternating current extended the reach of the AC network (see [[war-of-the-currents]]).

**The industrial form.** The motor that conquered industry was a three-phase machine with a "squirrel-cage" rotor: a cylinder of iron laminations holding bars of copper or aluminium, joined at both ends by rings. It was developed by Mikhail Dolivo-Dobrovolsky, an engineer at AEG in Berlin, between 1889 and 1891 <!-- verify: dates of Dolivo-Dobrovolsky's first three-phase squirrel-cage motor (1889) and the 1891 Lauffen-Frankfurt demonstration; his role relative to Tesla's patents -->. The same man appears in the story of [[lauffen-frankfurt-1891]]. A rotor with no winding, no brushes and no connection is about as simple and sturdy as a motor can be, which is why this design is still the default industrial choice.

:::figure squirrel-cage

## Formalisation

**Three steps.** The stator creates a field that turns at the synchronous speed {{sym:synchronousSpeed}}:

:::equation synchronous-speed

Suppose the rotor turns more slowly, at {{sym:rotorSpeed}}. Then, seen from the rotor, the field sweeps past its bars. By [[faraday-lenz-law|Faraday's law]] an EMF appears in each bar, and since the bars are closed by the end rings, currents circulate in them. These currents sit in a magnetic field, so each bar feels a force, given by

:::equation laplace-force

The force is directed along the rotation of the field. By Lenz's law, it acts to reduce the relative motion that caused it: the rotor is dragged after the field. The torque is the sum of these forces times the rotor radius.

**Slip.** The rotor can never reach {{sym:synchronousSpeed}}. The relative speed is expressed as a fraction of the synchronous speed, called the slip {{sym:slip}}:

:::equation slip

At standstill the rotor has {{sym:slip}} = 1. At the synchronous speed, {{sym:slip}} = 0.

**Why no torque at synchronous speed.** If the rotor did turn at {{sym:synchronousSpeed}}, the field would no longer move relative to the bars. The flux through each loop of the cage would be constant, there would be no induced EMF, no rotor current, no force, and so no torque. The motor needs a small speed difference to make its torque, and the slip is exactly that difference. At no load the slip is a fraction of a percent, and at full load it is typically a few per cent <!-- verify: typical full-load slip of a standard industrial induction motor (about 1-5 %) -->. A motor on a 50 Hz supply with two pole pairs has {{sym:synchronousSpeed}} = 25 rev/s, so it turns at slightly less than 1500 rev/min.

The rotor currents have a frequency of $s f$, which is very low in normal running. That is why the rotor iron can be laminated without much loss, and why the rotor behaves, electrically, like the secondary of a transformer whose frequency changes with the load.

## Toward the grid

Its equivalent circuit, torque–slip curve and model orders, and why motors stall after a voltage dip, are on [[induction-machine-model]]; motors as part of the load, on [[load-models]].

Motors are the largest single load on a grid: pumps, fans, compressors, conveyor belts. Estimates say that electric motors use about half or more of the electricity consumed worldwide, most of it in induction machines <!-- verify: share of global electricity used by electric motors; commonly cited as about 45-50 % (IEA), check source and year -->. So the behaviour of induction motors during a voltage dip or a frequency change matters directly to the stability of the network.

If the rotor is driven faster than {{sym:synchronousSpeed}}, the slip becomes negative and the machine acts as a generator: the torque reverses and power flows back to the grid. Early wind turbines used this directly, a squirrel-cage induction generator connected to the grid through a gearbox ([[wind-power]]). Such a generator needs reactive power from the grid to magnetise itself, which is a theme of later pages.

## Problems

:::problem induction-motor-slip

## Sources

- N. Tesla, "A new system of alternate current motors and transformers", *Transactions of the AIEE* 5 (1888). <!-- verify: exact title and volume -->
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- A. E. Fitzgerald, C. Kingsley and S. D. Umans, *Electric Machinery*, McGraw-Hill (chapter on induction machines).
