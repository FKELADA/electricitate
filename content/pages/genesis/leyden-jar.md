---
title: The Leyden jar
type: device
part: genesis
year: 1745
summary: A glass jar lined with metal inside and out, the first capacitor, which for the first time let experimenters store electric charge and release it all at once.
prerequisites: [electric-charge]
links:
  - { to: electric-charge, type: related, note: first way to store a large amount of charge }
  - { to: capacitance, type: led-to, note: the jar is the prototype capacitor }
  - { to: benjamin-franklin, type: led-to, note: his analysis of the jar }
  - { to: coulombs-law, type: prerequisite-for, note: quantitative measurements followed }
  - { to: william-gilbert, type: derives-from, note: electrics and non-electrics }
equations: [capacitor-def, parallel-plate-capacitance, capacitor-energy]
problems: [capacitor-plates]
---

## Story

By the 1740s, friction machines could produce sparks of a few millimetres, but the electricity vanished into the air almost as soon as it was made. Experimenters wanted to keep it. A common idea was to electrify water in a bottle, held by hand, through a wire or chain from the machine, with the thought that glass would stop the "electric fluid" from escaping.

Ewald Georg von Kleist, dean of the cathedral of Kammin in Pomerania, tried it in October 1745: a nail in a medicine bottle partly filled with water, held in the hand and connected to a machine. When he touched the nail with his free hand, he got a violent shock. He described it to correspondents, but the first reports were incomplete and nobody else could reproduce it. <!-- verify: Kleist's discovery dated October 1745 (letter of 4 Nov. 1745 to Lieberkühn); check, and the reason others failed (holding the jar properly) -->

In Leiden in the Netherlands, Pieter van Musschenbroek, a professor, and his colleagues were trying the same thing, and in January 1746 Musschenbroek reported a shock, in a jar held by Andreas Cunaeus, a lawyer, a visitor who is also credited with the independent discovery. <!-- verify: Cunaeus's role and the date (late 1745 / January 1746); check Heilbron and Dibner --> The device was named after the city: the Leyden jar. Within months, demonstrators were running it through chains of people holding hands, and in France the abbé Nollet sent a shock through a line of monks. <!-- verify: Nollet's chain of monks, about 1746, hundreds of people (number often quoted varies); check -->

:::figure leyden-jar-drawing

The jar works because it contains two conductors separated by an insulator. In its later form it is a glass jar coated with tin foil inside and out, with a metal rod and chain connecting the inner coating to a knob. Charge the inner coating from a machine, and the outer coating, connected to the ground, collects the opposite charge. The glass between them keeps the two apart until someone provides a path, a hand, a wire or an arc, and the whole charge goes across at once.

[[benjamin-franklin|Benjamin Franklin]] and his colleagues in Philadelphia took the jar apart. They found that the charge is carried by the glass, or, better said, by the two coatings facing each other across it. In one famous experiment, they charged a jar, took out the metal pieces and found that these had very little charge; they then rebuilt the jar from a new coating and the shock came back with the original strength. <!-- verify: Franklin's "dissectible" jar experiment, c. 1748; check Franklin to Collinson, 1748 or Experiments and Observations, letter IV --> They also noticed that the two sides of a charged jar behave oppositely: what the inside gains, the outside loses, which fitted their idea of positive and negative electricity. Franklin also connected jars in a "battery", a word he used, with all the inner coatings joined and all the outer ones joined, to multiply the charge. <!-- verify: Franklin used "electrical battery" for a row of jars in 1749 letter; check -->

The jar was the first practical electric component. It powered the experiments on lightning and on the speed of electricity, and its discharge was the most violent source of current available until [[voltaic-pile|Volta's pile]], fifty-five years later, gave a gentle but steady one. Its physics was clarified step by step: how much charge it holds at a given voltage, which is the idea of [[capacitance]], and how the force between charges behaves, which [[coulombs-law|Coulomb]] measured in 1785.

## Formalisation

What does the jar store? A charge, as measured by the quantity {{sym:charge}}, proportional to the voltage {{sym:voltage}} between the coatings. The constant of proportionality is the capacitance {{sym:capacitance}}, a property of the geometry:

:::equation capacitor-def

For two large parallel coatings of area {{sym:area}} separated by a gap {{sym:gap}}, the capacitance follows from Gauss's law and the uniform field between the plates:

:::equation parallel-plate-capacitance

A jar is a cylinder, not a flat plate, but a thin wall makes it almost the same. The formula assumes vacuum or air. Glass, with a relative permittivity of about 5 to 7, multiplies the result by that number, so a thin glass wall is why a jar holds so much more than the same coatings with air between them. <!-- verify: relative permittivity of the glass used in Leyden jars, roughly 4 to 8 depending on composition --> To try a flat version with numbers, see the problem [[capacitor-plates]].

The energy of a charged jar is stored in the field between the coatings and is released in the spark:

:::equation capacitor-energy

The energy goes as the square of the voltage, which is why a jar is more dangerous at high voltage than its small charge would suggest.

## Orders of magnitude

- A typical jar of about 1 L has a capacitance of the order of 1 nF (a rough estimate: foil of about 300 cm² on glass 2 mm thick, with relative permittivity of about 6 gives about 0.8 nF). <!-- verify: order of magnitude of a historical jar capacitance; check against a measured example -->
- Charged to a few tens of kV, say 30 kV, it holds $q = Cu \approx 30\ \mu\text{C}$ and about 0.5 J.
- Half a joule is small: it lifts a 50 g mass by about 1 m. But released in a spark in a microsecond or so, it is a peak power of the order of hundreds of kilowatts. <!-- verify: discharge time of a small jar through a short wire (microseconds), check or soften -->

## Problems

:::problem capacitor-plates

## Sources

- E. G. von Kleist, letters of November–December 1745; P. van Musschenbroek, letter to R. A. F. de Réaumur, January 1746, in *Mémoires de l'Académie royale des sciences* (1746).
- B. Franklin, *Experiments and Observations on Electricity*, London, 1751 (letters to Collinson, 1747–1749).
- J. L. Heilbron, *Electricity in the 17th and 18th Centuries*, University of California Press, 1979, ch. 13.
- B. Dibner, *Early Electrical Machines*, Burndy Library, 1957.
