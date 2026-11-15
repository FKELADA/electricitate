---
title: The Joule effect
type: phenomenon
part: electrification
year: 1841
summary: A current heats the conductor it flows through, in proportion to the square of the current. Joule's measurements also helped establish that heat and work are two forms of the same energy.
prerequisites: [ohms-law]
links:
  - { to: ohms-law, type: derives-from }
  - { to: heinrich-lenz, type: contemporary-of, note: found the same law independently in 1842 }
  - { to: poynting-vector, type: related, note: where the energy goes, seen from the field }
  - { to: war-of-the-currents, type: explains, note: the case for high-voltage transmission }
  - { to: transformer, type: led-to, note: raising the voltage lowers the current }
equations: [electric-power, joule-power, sensible-heat, line-loss]
problems: [kettle-joule]
---

## Story

James Prescott Joule, a brewer's son from Salford near Manchester, measured things carefully. In 1840 he reported to the Royal Society that the heat produced by a current in a wire is proportional to the resistance of the wire and to the square of the current. <!-- verify: Joule's paper "On the production of heat by voltaic electricity", read to the Royal Society December 1840, published in Proceedings 1841 -->

In 1842 Heinrich Lenz, working in St Petersburg without knowing of Joule's result, published the same law, which is why Russian-language texts call it the Joule–Lenz law. <!-- verify: Lenz 1842 paper (Annalen der Physik 61) and the exact priority situation -->

Joule did not stop at wires. Through the 1840s he measured how much mechanical work (a falling weight turning a paddle wheel in water, a magneto-electric machine turning against its own current) produced how much heat. Results from such different sources agreed, which supported the idea that heat is not a substance but a form of energy and that a fixed exchange rate links it to mechanical work. This "mechanical equivalent of heat" was one of the experimental pillars of the principle of energy conservation. <!-- verify: dates of Joule's paddle-wheel experiments (first reports 1843-1845, full account 1850) and the value he found -->

The unit of energy carries his name.

:::figure joule-apparatus

## Formalisation

The power that a component receives is the product of the voltage across it and the current through it:

:::equation electric-power

For a resistor, {{eq:ohm-law}} turns this into heating by the current alone:

:::equation joule-power

All of it ends up as heat. The temperature rise of a body of mass {{sym:mass}}, with specific heat {{sym:specificHeat}}, that receives an energy {{sym:energy}} without losing any is given by:

:::equation sensible-heat

Combining the two, an electric kettle is little more than a resistor in a pot ([[kettle-joule|a problem]] works it out).

**The consequence that shaped the grid.** Suppose a line of resistance {{sym:resistance}} must deliver a given power {{sym:power}} at a voltage {{sym:voltage}}. The current is fixed by {{eq:electric-power}}, so it is inversely proportional to the voltage. Putting it into the Joule law gives the power lost in the line:

:::equation line-loss

For the same delivered power, the losses fall as the square of the voltage. Ten times the voltage means a hundred times fewer losses, or, for the same losses, a wire with a hundredth of the copper. (The formula is stated for a purely resistive load; with AC and reactive loads a factor involving the [[phasors|power factor]] appears.)

## Toward the grid

Every cable and every transformer winding is a resistor, so every part of the grid heats up. Part of that is lost energy and part is a limit: insulation ages and overhead conductors sag when hot, so each line and cable has a thermal rating, a maximum current that depends on the weather and the burial or the span. A fuse uses the effect on purpose: a thin element that melts above a set current and opens the circuit.

The loss law explains why Thomas Edison's low-voltage DC distribution could serve only a small area around each station: [[edison-feeder|a feeder problem]] shows how quickly the copper needed grows with distance. It also explains why, once the [[transformer]] made it easy to raise and lower AC voltage, the [[war-of-the-currents|war of the currents]] went the way it did. Today the same reasoning drives the choice between voltage levels, and the interest in HVDC for the longest distances.

The Joule heating can also be read from the field's point of view: the energy enters the wire from the surrounding space, as shown by the [[poynting-vector]].

## Problems

:::problem kettle-joule

## Sources

- J. P. Joule, "On the production of heat by voltaic electricity", *Proceedings of the Royal Society*, 4, 1841.
- J. P. Joule, "On the mechanical equivalent of heat", *Philosophical Transactions of the Royal Society*, 140, 1850.
- H. Lenz, "Ueber die Gesetze der Wärmeentwickelung durch den galvanischen Strom", *Annalen der Physik und Chemie*, 1844 (the 1842 Russian-language report was published in German in 1844). <!-- verify: Lenz publication details and year -->
