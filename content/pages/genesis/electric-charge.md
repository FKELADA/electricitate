---
title: Electric charge
type: concept
part: genesis
year: 1747
summary: The property of matter behind every electric effect, which comes in two kinds, is never created or destroyed, and is carried in indivisible units.
links:
  - { to: amber-and-lodestone, type: explains, note: the oldest observation }
  - { to: william-gilbert, type: related, note: first systematic study of electric attraction }
  - { to: benjamin-franklin, type: related, note: the + and − convention }
  - { to: leyden-jar, type: related, note: first way to store charge }
  - { to: coulombs-law, type: prerequisite-for }
  - { to: electric-current, type: prerequisite-for }
equations: [current-def, continuity]
---

## Story

Rub a piece of amber with cloth and it picks up feathers and scraps of straw. The effect was known in ancient Greece, and the Greek word for amber, *elektron*, is the root of every "electric" word we use. For two thousand years it remained a curiosity. [[william-gilbert|William Gilbert]] separated it from magnetism in 1600 and showed that many other materials, glass and sulphur among them, behave like amber ([[amber-and-lodestone|amber and lodestone]]).

In the 1730s the French superintendent of the royal gardens, Charles-François de Cisternay Du Fay, noticed something that did not fit a single "electrical virtue". A rubbed glass rod repels another rubbed glass rod, but attracts a rubbed piece of resin such as amber or copal. There were two kinds of electricity, Du Fay concluded in 1733: *vitreous* and *resinous*. Like kinds repel, unlike kinds attract. <!-- verify: Du Fay's memoirs date from 1733–1734 in the Mémoires de l'Académie royale des sciences; check the year and the terms vitreous/resinous -->

:::figure fig-charge-field-lines

Du Fay thought of two distinct fluids. [[benjamin-franklin|Benjamin Franklin]], in Philadelphia in the late 1740s, proposed something simpler: a single electrical fluid, present in all bodies. A body with an excess of it is charged *plus*, a body with a deficit is charged *minus*, and rubbing does not create anything, it only moves the fluid from one body to the other. <!-- verify: Franklin's single-fluid letters to Collinson date from 1747–1750; check the year to quote -->  The idea contained two lasting things: the signs, and the principle that the total never changes.

Franklin had to guess which body gained fluid. He called glass rubbed with silk positive, and the guess stuck. We now know that the carriers that move in metals are electrons, and that they are what the glass loses, which makes the electron negative. Franklin's convention is the reason current is drawn from plus to minus while the electrons go the other way; no one has ever thought it worth changing.

The fluid turned out to come in grains. In 1897 J. J. Thomson showed in Cambridge that cathode rays are streams of identical particles, much lighter than any atom: the electron. In 1909 Robert Millikan, in Chicago, suspended tiny charged oil droplets in an electric field and found that the charge on each was a whole multiple of one smallest value. <!-- verify: Millikan's oil-drop measurements were carried out in 1909–1913 (with Harvey Fletcher); check the date to attribute -->

## Formalisation

Electric charge, written {{sym:charge}} and measured in coulombs (C), has three properties that the whole subject rests on.

**Two signs.** Charges of the same sign repel, charges of opposite sign attract. The force between two charges at rest is given by [[coulombs-law|Coulomb's law]].

**Conservation.** The total charge of an isolated system never changes. Charge moves from place to place, never appearing or vanishing. In the local form this says that charge leaving a small volume must be flowing through its surface as a current density, which is the continuity equation {{eq:continuity}}. In this encyclopedia it is not a separate postulate: it follows from Maxwell's equations ([[electric-current]]). A current is charge in motion, in the sense of {{eq:current-def}}.

**Quantisation.** Every charge observed in isolation is a whole multiple of the elementary charge $e$, the magnitude of the charge of the electron (and of the proton, with the opposite sign). Since 2019 the SI defines it exactly: $e = 1.602\,176\,634\times10^{-19}$ C. Quarks carry a third or two thirds of $e$, but they never appear alone.

For electrical engineering the grains are irrelevant. One ampere is about $6\times10^{18}$ elementary charges crossing a section every second, so charge behaves as a smooth quantity, and the charge density {{sym:chargeDensity}}, the charge per unit volume, is a perfectly good field.

Where the field of a charge points is the subject of [[electric-field]]; the picture of lines that start on positive charges and end on negative ones is the figure above.

## Toward the grid

A power grid contains no new kind of charge. Every phenomenon of the book is, in the end, about what charges do: they sit on the surface of conductors and create the electric field that holds voltage (see [[capacitance]]), and they flow in wires as current. Conservation of charge is also what forces the same current to flow through every section of a series circuit, the idea behind Kirchhoff's current law.

Static charge is a real nuisance too: an insulated conveyor belt or a flow of oil in a transformer can charge up, and the spark that follows can be destructive. TODO(Fadi): optional example of static charge in power equipment, if wanted.

## Orders of magnitude

- Elementary charge: $1.6\times10^{-19}$ C.
- Charge of a rubbed amber rod: of the order of nanocoulombs.
- Lightning flash: a few coulombs to tens of coulombs. <!-- verify: typical charge transferred in a cloud-to-ground flash, check a source (about 5 C is often quoted) -->
- One ampere for one second: 1 C, about $6\times10^{18}$ electrons.

## Sources

- C. F. de C. Du Fay, memoirs on electricity, *Histoire de l'Académie royale des sciences* (1733–1737).
- B. Franklin, *Experiments and Observations on Electricity, Made at Philadelphia in America*, London, 1751.
- J. J. Thomson, "Cathode rays", *Philosophical Magazine* 44 (1897).
- R. A. Millikan, "On the elementary electrical charge and the Avogadro constant", *Physical Review* 2 (1913).
- J. L. Heilbron, *Electricity in the 17th and 18th Centuries*, University of California Press, 1979.
