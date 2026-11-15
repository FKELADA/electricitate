---
title: The induction experiments of 1831
type: event
part: genesis
year: 1831
years: 29 August – 24 November 1831
summary: An iron ring, a magnet pushed into a coil and a spinning copper disc. Ten weeks in which Faraday found that changing magnetism makes electricity.
links:
  - { to: michael-faraday, type: discovered-by }
  - { to: faraday-lenz-law, type: led-to }
  - { to: oersted-1820, type: derives-from }
  - { to: transformer, type: led-to, note: the ring }
  - { to: dynamo, type: led-to, note: the disc }
equations: [faraday-disc]
problems: [faraday-disc-1831]
---

## Story

**A clue nobody understood.** In 1824 Arago had noticed that a spinning copper disc drags a magnetised needle hung above it, although copper is not magnetic. Nobody could explain this "magnetism of rotation". Faraday would give the key seven years later: the disc carries induced currents.

**The iron ring, 29 August 1831.** Faraday had a ring of soft iron forged, about fifteen centimetres across. On one half he wound several layers of insulated copper wire (side A); on the other half a second winding (side B), connected to a galvanometer placed far enough away that the wires themselves could not move its needle. He connected winding A to a battery.

:::figure fig-faraday-ring

The needle moved, but it did not stay deflected: it swung, then came back to rest while the battery was still connected. When Faraday broke circuit A, the needle moved again, the other way. The current in B existed only while the current in A was *being established* or *dying away*. A steady current induces nothing; a changing one does. That is why ten years of experiments with motionless magnets had found nothing.

**The magnet and the coil, 17 October.** Faraday got rid of the battery. He thrust a bar magnet into a cylindrical coil connected to the galvanometer: the needle swung. He pulled it out: it swung the other way. Left motionless inside the coil, the magnet produced nothing. Magnetism alone, with no current to begin with, produces electricity, provided it moves.

:::figure fig-magnet-into-coil

**The disc, 28 October.** He spun a copper disc between the poles of the Royal Society's large horseshoe magnet and collected the current with two sliding contacts, one on the axle, one on the rim. As long as the disc turned, the galvanometer showed a steady current: the first electromagnetic generator, and at the same stroke the explanation of Arago's rotation magnetism.

:::figure fig-faraday-disc

**24 November 1831.** Faraday read the first series of his *Experimental Researches in Electricity* to the Royal Society. The ring, the coil and the magnet, the disc, and the word that stayed, *induction*, are all there. There is no equation.

## Formalisation

Seen with today's tools, the ring is two coupled circuits: the primary (battery, switch, winding A) and the secondary (winding B, galvanometer) share no electrical contact. They are linked only by the flux that circulates in the iron, which is what the [[inductance|mutual inductance]] measures. The secondary has no source; its only driver is the changing current of the primary. As soon as that current is steady, the induced current decays to zero, exactly as Faraday saw.

The disc is harder: its circuit does not change shape and the field is constant, so the flux rule seems to predict nothing. The answer comes from the definition of the EMF, the force on the charges carried around by the disc:

:::equation faraday-disc

## Problems

:::problem faraday-disc-1831

## Sources

- M. Faraday, "Experimental Researches in Electricity, First Series", *Philosophical Transactions of the Royal Society* 122 (1832).
- *Faraday's Diary*, ed. T. Martin, vol. I, 1932 (entries of 29 August, 17 and 28 October 1831).
