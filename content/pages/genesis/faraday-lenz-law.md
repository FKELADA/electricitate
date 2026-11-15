---
title: Faraday–Lenz law
type: law
part: genesis
year: 1831
years: 1831–1845
summary: A changing magnetic flux through a circuit induces an electromotive force, in the direction that opposes the change.
prerequisites: [magnetic-flux, electric-current, biot-savart-law]
links:
  - { to: faraday-1831, type: discovered-by }
  - { to: michael-faraday, type: discovered-by }
  - { to: heinrich-lenz, type: discovered-by, note: the sign }
  - { to: joseph-henry, type: contemporary-of }
  - { to: magnetic-flux, type: derives-from }
  - { to: maxwell-equations, type: led-to }
  - { to: inductance, type: led-to }
  - { to: dynamo, type: used-in }
  - { to: transformer, type: used-in }
equations: [faraday-emf, faraday-coil, maxwell-faraday, faraday-integral, emf-definition, motional-emf, laplace-force, eddy-drag-coefficient]
problems: [coil-ramp, sliding-bar, faraday-disc-1831]
labs: [falling-magnet]
---

## Story

For ten years after [[oersted-1820|Ørsted]] showed that a current deflects a compass needle, the best experimenters in Europe looked for the reverse effect: if electricity makes magnetism, magnetism should make electricity. They placed magnets next to wires and wires next to magnets, and found nothing.

They were looking for a *permanent* effect. [[michael-faraday|Michael Faraday]] found, in the late summer of 1831, that what matters is *change*. A current appears in a circuit only while the magnetism through it is growing or shrinking: when a nearby current is switched on or off, when a magnet is pushed in or pulled out, when a conductor sweeps across the field ([[faraday-1831|the experiments of 1831]]). Faraday called it *induction*, and stated it without a single equation: a current flows when a conductor *cuts* the magnetic curves that iron filings draw around a magnet.

:::figure fig-magnet-into-coil

Three years later in St Petersburg, [[heinrich-lenz|Heinrich Lenz]] gave the rule for the direction: the induced current always opposes the cause that produces it. In 1845 Franz Neumann wrote the law as an equation, and Maxwell later turned it into a statement about fields that holds everywhere in space, conductor or not.

## Formalisation

The law most textbooks call "Faraday's law" is the flux rule. The EMF {{sym:emf}} around a circuit is minus the rate of change of the [[magnetic-flux|magnetic flux]] {{sym:flux}} through it:

:::equation faraday-emf

The minus sign is Lenz's rule. With the circuit oriented by the right-hand rule, the induced current produces a flux of its own that opposes the change of {{sym:flux}}.

In this encyclopedia the flux rule is not the starting point. The canonical form is the local law, the Maxwell–Faraday equation, and every other formulation is developed from it. Follow the "developed from" chain on each equation page to see how.

:::equation maxwell-faraday

Integrating it over any fixed surface and applying Stokes' theorem gives the integral form, then the flux rule, then the form used for coils, and finally the EMF of a conductor moving through a field:

:::equation faraday-integral

:::equation faraday-coil

:::equation motional-emf

:::figure fig-sliding-bar

:::proof Lenz's rule is energy conservation
Take a bar of length {{sym:length}} sliding at speed {{sym:velocity}} on two rails joined by a resistor {{sym:resistance}}, in a uniform field {{sym:B}} perpendicular to the rails. The EMF is {{eq:motional-emf}}, so the current is $i = B\ell v/R$, and the bar carrying this current feels the force {{eq:laplace-force}}, that is $F = B^2\ell^2 v/R$.

If this force pushed the bar forward, the bar would speed up, the current would grow, the force too: the bar would race away while heating the resistor, out of nothing. The force must therefore oppose the motion, which is exactly what the minus sign says. The balance checks out: to keep the speed constant, the operator supplies $Fv = B^2\ell^2v^2/R$, equal to the Joule power $R i^2$. The problem [[sliding-bar]] works through it with numbers.
:::

A changing field creates a circulating electric field *everywhere*, even where there is no wire to reveal it. The wire does not create the effect; it makes it visible. And in a changing field, the electric field is no longer the gradient of a potential: its circulation around a closed loop is not zero. That is why [[kirchhoff-laws|Kirchhoff's voltage law]] needs the flux to stay tidied away inside the inductors.

## Lab

Drop a strong magnet down a copper tube and it falls slowly, as if through honey. No iron, no contact: the tube is not magnetic. Each ring of copper below the magnet sees its flux grow, each ring above sees it shrink, and both carry eddy currents that oppose the motion. Change the tube and the magnet and watch the terminal speed.

:::figure fig-falling-magnet-eddy

:::lab falling-magnet

## Toward the grid

Faraday's law is the working principle of almost every piece of equipment on an electrical network.

- **Generators.** In every thermal, nuclear or hydro power plant, a rotor carrying a magnetic field turns in front of the stator windings, whose flux linkage varies sinusoidally. A coil of {{sym:turns}} turns and area {{sym:area}} turning at {{sym:angularSpeed}} in a field {{sym:B}} sees $\Psi = NBA\cos\omega t$, hence $\mathcal{E} = NBA\omega\sin\omega t$.
- **Transformers.** [[faraday-1831|Faraday's iron ring]] fed with alternating current is a [[transformer]].
- **Lines.** An overhead line is first of all an [[inductance]], about 1 mH per kilometre.
- **Circuit breakers.** Interrupting a fault current of tens of kiloamperes in an inductive circuit means dealing with [[joseph-henry|Henry's spark]] at industrial scale.
- **Measurement.** Current transformers and Rogowski coils, which feed every protection relay on the grid, are Faraday flux meters.

## Orders of magnitude

- Faraday's disc of 1831: a few hundredths of a volt (problem [[faraday-disc-1831]]).
- A large turbo-generator: about 20 kV at its terminals and more than 1 GW, on the same principle.
- Between the two, a factor of about 10¹⁵ in power: a century and a half of electrical engineering.

## Problems

:::problem coil-ramp

:::problem sliding-bar

:::problem faraday-disc-1831

## Sources

- M. Faraday, "Experimental Researches in Electricity, First Series", *Philosophical Transactions of the Royal Society* 122 (1832), read 24 November 1831.
- H. F. E. Lenz, "Über die Bestimmung der Richtung der durch elektrodynamische Vertheilung erregten galvanischen Ströme", *Annalen der Physik und Chemie* 31 (1834).
- F. E. Neumann, "Die mathematischen Gesetze der inducirten elektrischen Ströme", Berlin Academy (1845).
- J. C. Maxwell, "On Faraday's Lines of Force", *Transactions of the Cambridge Philosophical Society* 10 (1856).
- R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, ch. 17 (exceptions to the flux rule).
