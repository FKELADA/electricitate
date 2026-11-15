---
title: "Voltage levels: from transmission to distribution"
type: concept
part: modern
summary: "From a generator at 10–27 kV to a socket at 230 V, the voltage is raised and lowered four or five times. Each step answers a question of losses, insulation and who is connected."
prerequisites: [transformer]
links:
  - { to: transformer, type: derives-from, note: every change of level is a transformer }
  - { to: war-of-the-currents, type: derives-from, note: the argument for high voltage }
  - { to: three-phase-systems, type: related }
  - { to: transmission-network, type: prerequisite-for }
  - { to: distribution-network, type: prerequisite-for }
  - { to: system-operators, type: related, note: who runs which level }
equations: [line-loss, transformer-voltage-ratio]
---

## Story

**A staircase of voltages.** Electricity from a power station does not go straight to a home. It climbs a staircase of voltages and then goes down it again, with a transformer at each step. The names and values differ between Europe and North America, but the structure is the same.

1. **Generation, 10 to 27 kV.** A large synchronous generator is wound for a few tens of kilovolts at most, since the insulation in a slot full of copper has little room <!-- verify: typical generator terminal voltages, 10–27 kV for large units -->.
2. **Extra-high-voltage transmission.** A step-up transformer at the plant brings the voltage to 400 kV (and 225 kV) in continental Europe, and to 345, 500 or 765 kV in North America <!-- verify: transmission voltages: Europe 400 and 225 kV (France), North America 345, 500, 765 kV -->. China operates 1,000 kV AC and 1,100 kV DC ultra-high-voltage lines <!-- verify: China 1000 kV AC (Jindongnan–Nanyang–Jingmen, 2009) and ±1100 kV DC (Changji–Guquan, 2019) -->. These lines carry the large flows over hundreds of kilometres ([[transmission-network]]).
3. **High-voltage sub-transmission, 63 to 150 kV in Europe, 69 to 138 kV in North America.** They bring power to regional substations and to large industrial sites <!-- verify: HV levels 63, 90, 150 kV in France; 69, 115, 138 kV in the US -->.
4. **Medium-voltage distribution.** Primary substations step the voltage down to 10 to 33 kV in Europe, typically 20 kV in France, and 12.47 to 34.5 kV in the US <!-- verify: MV levels: 20 kV in France (15 kV also), 12.47, 13.8, 24.9, 34.5 kV in the US -->. Feeders run through towns and countryside ([[distribution-network]]).
5. **Low voltage.** A last transformer, on a pole, in a kiosk or in a basement, gives 400/230 V (three-phase and phase-to-neutral) in Europe and 120/240 V, or 208/120 V in North America, to homes, shops and small businesses ([[household-appliances]]).

:::figure voltage-levels

**What is connected where.** Large power plants feed the transmission level directly. Large wind farms and solar parks connect at high or medium voltage depending on size, and rooftop installations at low voltage. Heavy industry, such as steelworks and railways, is supplied at high voltage or at the top of the medium-voltage range. Small businesses use medium or low voltage, and homes low voltage.

**Why not distribute at 400 kV?** Insulation. At higher voltage, the line needs larger clearances, taller towers, longer insulators, and the substation larger air gaps. A 400 kV line is only worth building for large flows. For a street, the line would be more expensive than the power it carries.

## Formalisation

**Why go up.** A line of resistance R carrying power p at voltage u loses a power given by the loss law:

:::equation line-loss

At the same power, doubling the voltage divides the loss by four. This is the argument that settled the [[war-of-the-currents]]. It still holds at every step: the further the power goes, the higher the voltage must be. Equivalently, for the same loss in percent, a higher voltage allows a smaller conductor section, or a longer line.

**Why come down.** The loss law gives only half of the picture. The other half is cost and safety: the insulation, the clearances and the protection of equipment all grow with the voltage. A level is a compromise between the cost of the losses (and the copper or aluminium) and the cost of the insulation, for a given power and distance. Higher power over longer distance pushes the compromise upward; a lower power over a shorter distance pushes it downward. This is why there are several levels and not one.

**Transformers.** Each change of level is made with a [[transformer]], which in the ideal case has the voltage ratio {{eq:transformer-voltage-ratio}}, the ratio of the numbers of turns. The power is conserved, so the current changes in the opposite direction: stepping the voltage up by 20 divides the current by 20. Transformers work only in alternating current, which is the reason for the whole structure to be AC, and the reason for the [[three-phase-systems]] used at every level. The line voltage {{sym:lineVoltage}} is the one given as the nominal voltage of a three-phase level: "400 kV" means 400 kV between phases.

**Typical sizes.** The usual orders of magnitude of the power carried by one circuit are: a few gigawatts for the highest levels, hundreds of megawatts at 150 to 400 kV, tens of megawatts at 63 to 150 kV, a few megawatts at 20 kV and a few tens of kilowatts at 400 V <!-- verify: order-of-magnitude capacities per level, to be checked against RTE and Enedis sources and given as ranges -->.

## Toward the grid

Power flows were once one way, from the top of the staircase to the bottom. With generation connected at medium and low voltage, flows may go up. The levels also differ in how they are operated: the high levels are meshed and operated by a transmission system operator, the lower ones are mostly radial and operated by distribution operators ([[system-operators]]). Direct-current links ([[hvdc]]) are another way of crossing a level boundary.

## Sources

- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- J. D. Glover, M. S. Sarma, T. J. Overbye, *Power System Analysis and Design*, Cengage, 6th ed., 2017.
- IEC 60038, *IEC standard voltages*; ANSI C84.1, *Electric Power Systems and Equipment – Voltage Ratings (60 Hz)*.
- RTE, *Bilan électrique* and *Schéma décennal de développement du réseau*, annual publications.
