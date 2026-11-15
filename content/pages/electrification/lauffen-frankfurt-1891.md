---
title: Lauffen–Frankfurt, 1891
type: event
part: electrification
year: 1891
years: summer 1891
summary: A three-phase line of about 175 km from a waterfall on the Neckar to an exhibition in Frankfurt. It showed that alternating current could carry power across a country.
links:
  - { to: three-phase-systems, type: related, note: first large-scale demonstration }
  - { to: transformer, type: used-in, note: step-up and step-down }
  - { to: war-of-the-currents, type: related }
  - { to: rotating-field, type: related }
  - { to: transmission-lines, type: led-to }
equations: [line-loss]
---

## Story

**The exhibition.** In 1891, Frankfurt am Main held an International Electrotechnical Exhibition <!-- verify: dates of the exhibition (opened May 1891, closed October 1891) -->. The organisers wanted something no previous exhibition had shown: electric power produced far away and carried to the show. The engineer Oskar von Miller, who had been involved in the earlier Munich electrical exhibition, was one of the people behind the plan.

**The line.** The source was a hydroelectric plant at a cement works in Lauffen am Neckar, about 175 km from Frankfurt <!-- verify: line length, commonly given as 175 km (some sources 170 or 178 km) -->. A three-phase generator there fed step-up transformers, and the line crossed the country on poles to Frankfurt, where transformers stepped the voltage down again to power lamps and a three-phase motor driving an artificial waterfall <!-- verify: the load at the exhibition: about 1000 lamps and a 100 hp motor running a waterfall -->.

The equipment came from two firms. Mikhail Dolivo-Dobrovolsky of AEG designed much of the three-phase apparatus, including motors and transformers, and Charles Brown of Maschinenfabrik Oerlikon in Switzerland built the generator and transformers <!-- verify: who built what: generator and transformers from Oerlikon (Brown), motors and system design from AEG (Dolivo-Dobrovolsky); roles of AEG and Oerlikon -->.

**The numbers.** The line voltage was of the order of 15 kV in the first tests, and was raised later in the exhibition to about 25 kV <!-- verify: line voltage values (15 kV, 25 kV) and the date of the higher-voltage trials --> . The measured efficiency, from the generator terminals to the load terminals, was about 75 % at the best operating point <!-- verify: efficiency figure, commonly given as about 75 % (some sources 77 %); check the measurement report and the conditions -->. Voltages of this size were unheard of for a working system at the time.

**What it settled.** Many engineers had doubted that alternating current could be used for long distances and for motors. The test answered both questions with a working installation, and showed a three-phase motor and lamps fed from the same line. It is generally seen as the moment when long-distance AC transmission became credible, in the middle of the [[war-of-the-currents]].

:::figure lauffen-dynamo-1891

## Formalisation

**Why the high voltage mattered.** A line of resistance {{sym:resistance}} that carries the power {{sym:power}} at the voltage {{sym:voltage}} wastes

:::equation line-loss

For a given power, the current is {{sym:power}}/{{sym:voltage}}, so the loss, which is {{sym:resistance}} times current squared, falls as the square of the voltage. Doubling the voltage divides the loss by four. Raising the voltage by a factor 10 cuts it by a factor 100.

This is how a line of 175 km could be made to work. At the low voltage of a lamp circuit, the current needed for any useful power over such a distance would have required very heavy conductors or wasted most of the power. At 15–25 kV, the same power travels with a current a hundred times smaller than at a few hundred volts, and the loss is ten thousand times smaller. Producing and using such voltages safely only became possible because of the [[transformer]]: step the voltage up at the plant, down at the load. Direct current of the time had no equivalent, since it could not be transformed.

The use of the [[three-phase-systems|three-phase]] arrangement saved conductors and produced a [[rotating-field]] for the motors at the receiving end. The line itself, with its inductance and capacitance spread along its length, is a [[transmission-lines|transmission line]], whose behaviour needs the telegrapher equations rather than a single resistance.

## Sources

- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- O. von Miller, accounts of the 1891 Frankfurt exhibition and the Lauffen–Frankfurt transmission. <!-- verify: find a precise primary source (the official report of the exhibition, 1892, or von Miller's own report) -->
- TODO(Fadi): add a verified biography of Dolivo-Dobrovolsky.
