---
title: "Insulation coordination and lightning"
type: method
part: modern
summary: "Insulation coordination chooses how much voltage each piece of equipment must withstand, given the overvoltages it will meet and the arresters that limit them. Lightning surges are travelling waves, and the way they reflect at a change of impedance decides where the danger is."
prerequisites: [transmission-lines, telegrapher-equations]
links:
  - { to: transmission-lines, type: derives-from, note: travelling waves }
  - { to: telegrapher-equations, type: derives-from, note: the wave equation and the characteristic impedance }
  - { to: protection, type: related, note: arresters and shielding wires }
  - { to: line-models, type: related, note: surges need an EMT model }
  - { to: emt-vs-rms, type: related }
  - { to: transformer, type: used-in, note: its winding is the insulation most at risk }
  - { to: transmission-network, type: used-in }
  - { to: distribution-network, type: used-in }
  - { to: earthing-systems, type: related, note: the footing and the electrode take the surge current }
  - { to: voltage-control, type: related, note: temporary overvoltages such as the Ferranti effect }
  - { to: resonance-stability, type: related, note: switching and resonant overvoltages }
  - { to: benjamin-franklin, type: related, note: the lightning rod }
  - { to: oliver-heaviside, type: related, note: the theory of waves on lines }
equations: [surge-reflection-impedance, surge-transmitted-voltage, lightning-impulse-waveform, characteristic-impedance]
problems: [surge-at-cable-junction]
---

## Story

**A wave on a wire.** A lightning stroke on a line, or on its shield wire near it, injects a current of some tens of kiloamperes for tens of microseconds <!-- verify: typical lightning stroke current of the order of 30 kA median, with a front of a few microseconds and a tail of tens of microseconds -->. It does not appear as a steady voltage on the line: it travels along it, as a wave, at nearly the speed of light, carrying a voltage equal to its current times the line's characteristic impedance ([[telegrapher-equations]], {{eq:characteristic-impedance}}). A stroke on a line sends half of its current each way. For a 400 Ω overhead line, a stroke of 20 kA gives two waves of 10 kA, so 4 MV each, far above anything the insulation could withstand; in practice the voltage is limited because the insulator flashes over first. What the engineer asks is not whether surges will come, but what happens to the equipment when they do.

**An old defence and a new discipline.** Benjamin Franklin proposed the lightning rod in the 1750s to carry a stroke to the ground without damage ([[benjamin-franklin]]). <!-- verify: Franklin's lightning rod, 1750s --> On an overhead line the equivalent is the *shield wire* (or *ground wire*) run above the phase conductors, earthed at every tower, which intercepts the strokes that would otherwise hit the conductors and carries their current to earth through the tower. The discipline of **insulation coordination**, as it is now defined in IEC 60071, came from the need to choose, for each element of a network, the insulation level that it must withstand, so that the probability of a failure is acceptable and the cost of the insulation is not wasteful <!-- verify: IEC 60071-1 (definitions, principles and rules) and 60071-2 (application guide), current edition of part 1: 2019 (checked, fact-check); North American equivalent IEEE Std 1313.1 -->. The key is to *coordinate*: it would be absurd to give a transformer ten times the insulation of the arrester that protects it, or to have an arrester that lets through more than the transformer can take.

## Formalisation

**Four kinds of overvoltage.** The standard sorts them by shape and duration <!-- verify: IEC 60071-1 classes of voltages and overvoltages: continuous power-frequency, temporary, slow-front, fast-front, very-fast-front -->.

- *Temporary* overvoltages, at the power frequency or near it, lasting from a fraction of a second to hours: a phase-to-earth fault raises the voltage of the healthy phases, a sudden loss of load makes generators speed up, a long unloaded line rises by the Ferranti effect ([[voltage-control]]), a resonance sustains harmonics ([[resonance-stability]]).
- *Slow-front* or *switching* overvoltages, with fronts of tens to thousands of microseconds, created by closing or opening a line, a capacitor bank or a transformer.
- *Fast-front* or *lightning* overvoltages: fronts of about a microsecond, tails of tens of microseconds.
- *Very-fast-front* transients, of tens of nanoseconds, in gas-insulated substations, in switching disconnectors.

**Standard impulses.** Insulation is tested with standard waveforms rather than recorded ones. The lightning impulse, with a front time of 1.2 µs and a time to half value of 50 µs, is a double exponential, the discharge of an impulse generator:

:::equation lightning-impulse-waveform

:::figure fig-lightning-impulse

The switching impulse is the same idea, 250/2500 µs <!-- verify: standard switching impulse 250/2500 us in IEC 60060-1 -->. The values that the equipment must withstand are listed in the standard against its highest voltage $U_\mathrm{m}$: for 420 kV, for example, one of 1300, 1425 or 1550 kV lightning impulse, and one of about 1000 kV switching impulse <!-- verify: IEC 60071-1 standard withstand voltages for Um = 420 kV: lightning impulse 1300, 1425, 1550 kV; switching impulse 850, 950, 1050 kV -->. In North America the lightning withstand is called the *basic insulation level* (BIL), and the switching one the *basic switching impulse level* (BSL) <!-- verify: BIL and BSL terms in IEEE Std C57 and 1313.1 -->.

**Reflection and transmission.** What makes lightning dangerous in a substation is *where* the wave ends up. A wave travelling on a line of characteristic impedance {{sym:characteristicImpedance}} and meeting another impedance $Z_2$ (a cable, a transformer, the end of the line) splits into a reflected and a transmitted wave. Continuity of voltage and current at the junction gives the reflection coefficient:

:::equation surge-reflection-impedance

and, since the transmitted voltage is the incident one plus the reflected one:

:::equation surge-transmitted-voltage

:::figure fig-reflection-factors

An open end (the limit of a very high impedance, which is what a transformer's winding looks like to a steep front) gives a reflection of +1: the wave returns with the same sign and the voltage there is *twice* the incident one. A short circuit gives −1: the voltage at the end is zero. A cable of 30 to 60 Ω at the end of a line of 300 to 500 Ω reflects most of the wave with a negative sign and transmits a small fraction <!-- verify: typical surge impedance of overhead lines 300 to 500 ohm and of cables 30 to 60 ohm; the registry note on the characteristic impedance gives the same ranges -->. The problem below puts numbers on both. A wave reflected from the end travels back, meets the incoming wave behind it and adds to it: with a steep front and a long line, the sum at the equipment can be much more than the arrester's protective level.

**Surge arresters.** An arrester is a non-linear resistor connected between the line and earth. Modern ones are stacks of zinc-oxide (ZnO) blocks whose resistance falls by orders of magnitude when the voltage passes a threshold: below it, a leakage current of milliamperes; above it, the surge current flows to earth and the voltage is *clamped* at the *protective level* $U_\mathrm{p}$, at a stated discharge current (10 or 20 kA are common ratings) <!-- verify: ZnO arresters, nominal discharge currents of 5, 10 and 20 kA, gapless design replacing silicon-carbide arresters with series gaps from about the 1970s to 1980s -->. The coordination rule is that the withstand level of the equipment exceeds $U_\mathrm{p}$ by a margin, which the standard sets from the probability and the uncertainty of the data <!-- verify: IEC 60071-2 coordination factor and safety factors, typically a margin of 15 to 25 % -->. Because of the reflections, the voltage at the equipment is higher than at the arrester, by an amount that grows with the *distance* between them and with the steepness of the front: arresters are installed as close as possible to the transformer terminals.

**Shielding, and the two ways a line fails.** A stroke can hit the phase conductor despite the shield wire (*shielding failure*), which happens when the shielding angle is too wide for the height of the tower, or the tower top (*back-flashover*): the stroke current raises the tower's potential, mainly by its current times the footing resistance, and if that exceeds what the insulator string can withstand it flashes over from the tower to the conductor. The footing resistance, set by the earthing electrode of the tower ([[earthing-systems]]), is therefore a design quantity of the line. Typical shielding angles for high-voltage lines are about 20° to 30° <!-- verify: typical shielding angles of EHV and HV overhead lines, 20 to 30 degrees, smaller for higher towers -->.

## Orders of magnitude

A lightning impulse of 1.2/50 µs peaks after 2.1 µs and falls to half after 50 µs; the double exponential's time constants are 0.405 µs and 68.2 µs. A 420 kV network has a lightning withstand level of 1300 to 1550 kV, about four times its peak phase-to-earth voltage (343 kV), and a protective level of the arrester at least a margin lower. A surge of 800 kV reaching a cable of 40 Ω from a 400 Ω line gives 145 kV on the cable and a reflection of −655 kV; at a transformer seen as 20 kΩ the voltage is 1.57 MV.

## Toward the grid

**Cables and transformers.** A cable-line junction changes the surge impedance about tenfold, as in the problem above, and the capacitance of long cables gives resonances that can excite switching overvoltages when they are energised. **Converters.** Switching in converters and HVDC links produces fast fronts and resonant overvoltages, and a converter's fault current limit is of little help to a surge: arresters and filters keep that role ([[hvdc]]). **Simulation.** None of this can be seen in a phasor model: surge studies need the *distributed* line model and a time step of tens of nanoseconds to microseconds ([[line-models]], [[emt-vs-rms]]). **The climate.** More intense storms, higher towers for new lines and new wind turbines, which attract strokes to their blades, put new demands on shielding and on the earthing of tall structures <!-- verify: lightning on wind turbines as a design and maintenance issue; no figure quoted -->.

## Problems

:::problem surge-at-cable-junction

## Sources

- IEC 60071-1, *Insulation co-ordination, Part 1: Definitions, principles and rules*; IEC 60071-2, *Part 2: Application guide*. <!-- verify: editions and years -->
- IEC 60060-1, *High-voltage test techniques, Part 1: General definitions and test requirements*. <!-- verify: edition -->
- IEEE Std 1313.1, *IEEE Standard for Insulation Coordination: Definitions, Principles, and Rules*; IEEE Std C62.22, *Guide for the Application of Metal-Oxide Surge Arresters*. <!-- verify: numbers, titles and editions -->
- A. R. Hileman, *Insulation Coordination for Power Systems*, Marcel Dekker, 1999. <!-- verify: publisher and year -->
- CIGRE Working Group 33.01, *Guide to procedures for estimating the lightning performance of transmission lines*, Technical Brochure 63, 1991. <!-- verify: number, title and year -->
