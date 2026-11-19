---
title: Neutral earthing of MV and HV networks
type: concept
part: modern
summary: "How the star point of a medium- or high-voltage network is tied to earth decides the size of an earth-fault current, the rise of the healthy phases and whether the arc goes out by itself. Solid, resistance, isolated and Petersen-coil earthing are four answers to the same trade-off."
prerequisites: [symmetrical-components, fault-types]
links:
  - { to: fault-types, type: derives-from, note: the earth fault through the zero-sequence impedance }
  - { to: symmetrical-components, type: derives-from, note: the zero-sequence network }
  - { to: earthing-systems, type: related, note: the low-voltage counterpart (TN, TT, IT); do not confuse the two }
  - { to: earth-fault-protection, type: prerequisite-for, note: protection depends on the earthing }
  - { to: protection, type: related }
  - { to: distribution-network, type: used-in, note: the choice is made per network }
  - { to: transmission-network, type: used-in, note: solid earthing at high voltage }
  - { to: insulation-coordination, type: related, note: the overvoltage on the healthy phases decides the insulation level }
  - { to: capacitance, type: derives-from, note: the capacitive earth-fault current }
  - { to: resonance, type: derives-from, note: the coil is tuned on the capacitances }
  - { to: line-models, type: related, note: capacitance of lines and cables to earth }
  - { to: transformer-model, type: related, note: the earthing is made at the star point of a transformer or a zigzag coil }
  - { to: short-circuit-calculation, type: related }
  - { to: microgrids, type: related, note: earthing of islanded networks }
equations: [slg-fault-impedant, isolated-neutral-earth-current, isolated-neutral-residual-voltage, petersen-coil-inductance, compensated-residual-current, earth-fault-factor]
problems: [compensated-cable-network]
---

## Story

**The neutral is a choice.** The star point of the transformer that feeds a medium-voltage network can be tied to earth by a wire, by a resistor, by a coil, or not at all. In normal operation it makes no difference: the currents are balanced and nothing flows through it. The difference appears at an earth fault, the most frequent one ([[fault-types]]): the way back for the fault current is through the neutral, or, if there is none, through the capacitances of the lines. So the choice sets the earth-fault current, the voltage that the healthy phases carry, the touch voltages near the fault, whether the arc dies out by itself and what the protection can see. No choice is best for everything, hence the four families.

**A word about names.** This page is about the *source neutral of a network* above 1 kV. The *earthing systems* TN, TT and IT of [[earthing-systems]] concern the exposed metal parts of an *installation*, at low voltage, and the safety of the person who touches them. They are related (an IT system is an isolated neutral), but they answer another question.

**From isolated to compensated.** The first networks left the neutral isolated, which keeps the supply on after a first earth fault. But as networks grew and the capacitive current with them, an earth fault in air could stay alight, then restrike every half-cycle: the *arcing ground*, a source of overvoltages that damaged insulation <!-- verify: arcing grounds and the overvoltages of intermittent earth faults in the early networks, in the books of Willheim and Waters or Lehtonen and Hakola -->. In 1917 the German engineer Waldemar Petersen patented a tunable coil, placed between the neutral and earth, which cancels the capacitive current at the fault, and the arc goes out <!-- checked (fact-check): patent DE 304823 (1917), first coil installed at Pleidelsheim in 1917, first paper 1919 (PAC World, history of earth-fault compensation) -->. The "Petersen coil", "arc-suppression coil" or "ground-fault neutraliser" is still the basis of compensated networks. Solid earthing, meanwhile, took over at high voltage, where it allows lower insulation levels and rapid clearing, and resistance earthing arrived to limit the damage of the faults in cable networks.

## Formalisation

**The zero-sequence view.** In the sequence networks of [[fault-types]], the neutral earthing appears in the zero-sequence impedance seen from the fault: a neutral impedance $Z_\mathrm{n}$ appears as $3Z_\mathrm{n}$, as the fault impedance does in {{eq:slg-fault-impedant}}. Four cases follow, by order of decreasing earth-fault current.

**Solidly earthed.** The neutral is joined directly to earth. The zero-sequence impedance is small and the earth fault current is of the order of the three-phase current or above, kiloamperes at medium voltage. The healthy phases hardly rise ({{eq:earth-fault-factor}} gives 1 at $X_0 = X_1$), which saves insulation and is why it is the rule at high and extra-high voltage, where "effective earthing" lets surge arresters and transformer insulation be sized for less than the line voltage <!-- verify: effective earthing with earth-fault factor not above 1.4 and the saving of insulation at 110 kV and above -->. The price is a large fault current, a large touch and step voltage near the fault, and fast tripping on every earth fault, even a transient one.

**Resistance (or reactance) earthed.** An impedance between neutral and earth limits the current to a chosen value, and the fault current becomes resistive. A resistor limits it to a few hundred amperes, up to a thousand or two <!-- verify: typical limits 300 A for overhead and 1000 A or more for cable networks at 20 kV in France; 1000 A in UK 11 kV --> so that the damage at the fault, the touch voltage and the stress on the cables are limited, while the current is large enough to be measured and to trip a relay selectively. The resistive current damps the transient overvoltages, and a low-resistance neutral is common in industrial networks and in cable networks of cities. A reactance does the same but does not damp, and is used less.

**Isolated neutral.** No connection. After a solid fault on phase a, the healthy phases b and c charge through their capacitances to earth and the fault carries the sum of their currents, 90° ahead of the voltage:

:::equation isolated-neutral-earth-current

:::figure fig-isolated-neutral-phasors

The current is a capacitive one, the same whichever phase, and the network keeps working: the line voltages, which feed the loads, are unchanged. But the potentials to earth are not. The neutral is displaced by the phase voltage and the two healthy phases rise to the line voltage, √3 times their normal value ({{eq:earth-fault-factor}} tends to √3 when $X_0$ grows without limit), so the insulation must be rated for it, and the situation can be kept for some hours only <!-- verify: continued operation allowed during an earth fault in isolated and compensated networks, typically up to 2 hours in the Nordic and German practice -->. If the fault has a resistance, the displacement of the neutral, the *residual voltage*, falls:

:::equation isolated-neutral-residual-voltage

For 60 km of 20 kV cable ($C_0 = 15\ \mu$F) the residual voltage is halved by a fault resistance of 120 Ω and falls to 14 % at 500 Ω. It is by this voltage that the fault is detected ([[earth-fault-protection]]), so a large network, with a large $C_0$, sees only the lower fault resistances. The capacitive current is of the order of 3 A per kilometre of 20 kV cable and 0.05 A per kilometre of overhead line, so it is the cable that makes it grow. An arc in air extinguishes by itself at a current zero if this current is small, a few amperes to some tens of amperes according to the voltage <!-- verify: limits of the capacitive earth-fault current for self-extinction of the arc, around 5 to 10 A and up to several tens of amperes depending on the voltage level and the standard -->; above this, the arc persists or restrikes, and intermittent earth faults raise overvoltages of a few times the phase voltage on the network <!-- verify: overvoltage factors of 2.5 to 3.5 reached by intermittent (restriking) earth faults in isolated networks, Peters and Slepian theory -->.

**Compensated (resonant) earthing.** A coil of inductance $L_\mathrm{p}$ between neutral and earth carries, at the fault, the current $U/\omega L_\mathrm{p}$ that lags the voltage by 90°, in opposition to the capacitive current. They cancel when the coil is tuned on the three capacitances in parallel:

:::equation petersen-coil-inductance

:::figure fig-petersen-compensation

What remains at the fault is the *residual current*, the difference of the two when tuning is not perfect:

:::equation compensated-residual-current

plus an active part that tuning cannot remove, from the losses of the coil and of the network, and harmonic currents, some 2 to 5 % of the capacitive current <!-- verify: active and harmonic part of the residual current of a compensated network, typically 2 to 5 % of the capacitive current -->. Because the capacitance changes when lines are switched in and out, the coil must be re-tuned: with taps, a plunger core moved by a motor, or several coils in parallel, with an automatic controller that finds the resonance by watching the neutral displacement. A network is run slightly *detuned*, with the coil current a little above the capacitive current, to stay away from resonance, which would raise the neutral voltage in normal operation through the small unbalance of the line capacitances <!-- verify: usual detuning of 5 to 10 % overcompensation --> . Then a resistor in parallel with the coil, switched in for a moment after the fault, raises the active component that some protections need. The arc goes out by itself, even for a capacitive current of hundreds of amperes, since what remains is small and the voltage across the gap recovers slowly <!-- verify: self-extinction of the arc in compensated networks for large capacitive currents, thanks to the small residual current and the slow rise of the recovery voltage -->. A network that is partly cable, as in the problem, can be run this way as long as the coil tracks the network.

:::figure fig-neutral-earthing-options

| Earthing | Earth-fault current | Healthy phases | The arc | Protection |
|---|---|---|---|---|
| Solid | kA, as the three-phase fault | about 1.0 to 1.4 times | persistent | simple, fast tripping |
| Resistance | hundreds of A, chosen | up to √3 | persistent, damped | overcurrent, selective |
| Isolated | capacitive, a few A to hundreds of A | √3 | self-extinguishing if small | voltage, directional |
| Compensated | a few A to tens of A, residual | √3 | self-extinguishing, even if large | wattmetric, transient |

## Orders of magnitude

For 60 km of 20 kV cable the capacitive current is 163 A and the coil is 0.225 H, which carries 1.9 MVA while the fault lasts; for 60 km of overhead line the current is around 3 A. A resistor of 40 Ω at 20 kV passes about 290 A at the phase voltage of 11.5 kV. The usual limits of the healthy-phase voltage are 1.4 (effective earthing) and √3 (isolated).

**Practice by country** differs, and changes. In France the 20 kV networks are earthed through an impedance that limits the earth-fault current, and the overhead networks are moving to compensated neutral <!-- verify: neutral earthing of the French 20 kV distribution, by impedance limiting to 300 A (overhead) or 1000 A (cable), and the conversion of rural overhead networks to compensated neutral by Enedis -->. In Germany, medium-voltage networks are mostly compensated, with some low-resistance earthing in the cities <!-- verify: share of compensated and low-resistance networks in German MV --> and the Nordic countries have extensive compensated or isolated networks <!-- verify: Norway, Sweden and Finland MV practice -->. In the United Kingdom, resistance earthing is common at 11 kV and 33 kV, with solid earthing at 132 kV and above; in North America, distribution feeders have a multi-grounded neutral conductor, which is solid earthing, and industrial plants use resistance <!-- verify: UK MV practice and North-American multi-grounded four-wire distribution -->.

## Toward the grid

**Cables change the question.** Undergrounding raises the capacitive current, and a network that was isolated or lightly compensated becomes one where the residual current has to be dealt with by a larger coil or a different neutral. Power electronics offers a third path: a converter connected to the neutral that injects the missing current and cancels the *whole* residual current, active part included <!-- verify: residual current compensation by a converter (e.g. the ground-fault neutraliser of Swedish Neutral, and similar products), first installations in Sweden and later in Germany --> . For the protection engineer the choice of neutral decides which of the techniques of [[earth-fault-protection]] works. And the choice is made per network: a [[microgrids|microgrid]] that can run islanded must be given a neutral of its own. The faults whose currents these choices set are those of [[fault-types]], and the calculation of the *largest* current, for the equipment, is [[short-circuit-calculation]].

## Problems

:::problem compensated-cable-network

## Sources

- W. Petersen, German patent DE 304823, 1917, and his first paper on earth-fault compensation, 1919. <!-- verify: exact title and journal of the 1919 paper before citing it -->
- R. Willheim and M. Waters, *Neutral Grounding in High-Voltage Transmission*, Elsevier, 1956.
- M. Lehtonen and T. Hakola, *Neutral Earthing and Power System Protection*, ABB Transmit Oy, 1996. <!-- verify: authors, title, publisher and year -->
- IEEE Std C62.92 series, *Guide for the Application of Neutral Grounding in Electrical Utility Systems*. <!-- verify: parts and years -->
- IEC 60071-1, *Insulation co-ordination, Part 1: Definitions, principles and rules* (earth-fault factor). <!-- verify: edition -->
- P. M. Anderson, *Analysis of Faulted Power Systems*, IEEE Press, 1995.
- J. L. Blackburn and T. J. Domin, *Protective Relaying: Principles and Applications*, CRC Press, 4th ed., 2014.
