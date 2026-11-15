---
title: The voltaic pile
type: device
part: genesis
year: 1800
summary: A stack of zinc and copper discs separated by brine-soaked cardboard, the first source of a steady electric current.
prerequisites: [electric-charge]
links:
  - { to: alessandro-volta, type: discovered-by }
  - { to: electric-current, type: led-to, note: a steady current becomes available }
  - { to: oersted-1820, type: led-to, note: the battery Ørsted used }
  - { to: battery-storage, type: related }
equations: [electric-power]
---

## Story

Before 1800, electricity came in sparks. Friction machines and Leyden jars stored charge and released it in a flash. A flash is a poor tool for studying anything that flows: it is over before one can measure it.

That changed with a letter. On 20 March 1800, [[alessandro-volta|Alessandro Volta]] wrote from Como to Joseph Banks, president of the Royal Society in London, to describe an apparatus of his own making. The letter, in French, was read to the Society in the summer and printed in the *Philosophical Transactions* the same year. <!-- verify: letter dated 20 March 1800 to Banks; read to the Royal Society on 26 June 1800; published in Phil. Trans. 90 (1800) -->

The apparatus was simple. Volta compared it to the electric organ of the torpedo fish and called it an *artificial electric organ*. <!-- verify: "organe électrique artificiel" and the comparison with the torpedo --> It is a pile: a disc of zinc, a disc of copper (or silver), then a disc of cardboard or cloth soaked in brine, and again zinc, copper, cardboard, as many times as one likes. Touch the top and bottom with wet fingers and you feel a shock. Join them with a wire and a current flows through it, and keeps flowing for as long as the pile lasts.

:::figure fig-voltaic-pile

The idea behind it came from Volta's long argument with Luigi Galvani over frogs' legs that twitched when touched by two different metals. Galvani thought the animal itself produced the electricity. Volta thought the contact of two different metals was the cause and the frog merely a sensitive detector. The pile was his proof: no animal in it, only metals and a damp conductor, and it works better than any frog. (Today we know that Volta was right about the metals and Galvani right that nerves carry electricity. The pile's energy, however, comes from a chemical reaction at the metals and not from their contact alone.)

The news spread with remarkable speed. In London, William Nicholson and Anthony Carlisle built a pile within weeks of seeing Volta's letter and, in the spring of 1800, noticed bubbles forming at the wires dipped in water. They had split water into hydrogen and oxygen: the first electrolysis. <!-- verify: Nicholson and Carlisle, early May 1800, publication in Nicholson's Journal 1800 -->  Humphry Davy at the Royal Institution took it up and pushed it far further. With very large piles he decomposed molten and moist compounds and, in 1807, isolated potassium and then sodium.

For physics the consequence was larger still. For the first time experimenters had a current they could switch on, hold steady and carry along a wire. Twenty years later, [[oersted-1820|Ørsted]] used a battery of this kind to move a compass needle.

## Formalisation

What does a pile actually supply? Not charge, which the wires already contain, but *energy per unit charge*. This is the electromotive force (EMF) {{sym:emf}}: the work that the chemistry of the cell does on each coulomb it pushes around the circuit. The volt is a joule per coulomb.

With a current {{sym:current}} flowing, the pile delivers the power given by {{eq:electric-power}}, where {{sym:voltage}} is the voltage across its terminals. Part of {{sym:emf}} is lost inside the pile itself, which has a resistance, so the terminal voltage drops as the load grows.

One pair of metals gives only a fraction of a volt to about one volt, depending on the metals and the liquid. That is why Volta stacked pairs: they add up like cells in series. A tall pile gave the shock that a single pair could not. <!-- verify: order of magnitude of the EMF of a single zinc-copper-brine pair (about one volt or less) -->

A steady current needs a closed path: through the wire and back through the pile. This closed path is what we call a *circuit*. See [[electric-current]] for what flows in it.

## Toward the grid

The pile is the ancestor of every battery. A modern lithium-ion cell uses other materials, but the layout is the same: two electrodes, an electrolyte between them, and an EMF set by the chemistry. Grid-scale [[battery-storage|batteries]] are, in the end, large stacks of cells connected in series and in parallel, which is exactly how Volta stacked his discs.

## Sources

- A. Volta, "On the electricity excited by the mere contact of conducting substances of different kinds", *Philosophical Transactions of the Royal Society* 90 (1800), 403–431 (letter of 20 March 1800 to Sir Joseph Banks).
- W. Nicholson, A. Carlisle, "Account of the new electrical or galvanic apparatus of Sig. Alex. Volta, and experiments performed with the same", *Journal of Natural Philosophy, Chemistry and the Arts* 4 (1800).
- G. Pancaldi, *Volta: Science and Culture in the Age of Enlightenment*, Princeton University Press, 2003.
- J. L. Heilbron, *Electricity in the 17th and 18th Centuries*, University of California Press, 1979.
