---
title: Hosting capacity and distribution planning
type: method
part: modern
year: 2004 # verify: the term "hosting capacity" was introduced by Math Bollen around 2004–2005 for the amount of distributed generation a network can accept
summary: "The hosting capacity of a feeder is the amount of solar panels or other generation it can take before some limit is crossed. On a low-voltage feeder the first limit to be reached is usually the voltage at the end, because a power flowing against the load raises it."
prerequisites: [distribution-network, voltage-control]
links:
  - { to: distribution-network, type: derives-from, note: the radial tree it applies to }
  - { to: voltage-control, type: derives-from, note: voltage rise sets the limit }
  - { to: photovoltaics, type: related, note: the generation to be hosted }
  - { to: flexibility, type: related, note: flexible connections }
  - { to: protection, type: related, note: fault levels and anti-islanding }
  - { to: transformer, type: related, note: on-load tap changers, thermal limit of the transformer }
  - { to: power-flow, type: derives-from }
  - { to: smart-meters-demand-response, type: related, note: meter data to find the limits }
  - { to: ev-charging-v2g, type: related, note: a load that can raise the hosting capacity or lower it }
  - { to: battery-storage, type: related }
  - { to: energy-communities, type: related }
  - { to: converters, type: related, note: inverters can absorb reactive power }
  - { to: harmonics, type: related, note: power quality limits }
equations: [voltage-drop-approx, pv-hosting-limit]
problems: [pv-hosting-lv-feeder]
---

## Story

**A network built for one direction.** The distribution network ([[distribution-network]]) was designed as a tree: power goes down from the substation to the customers, the voltage falls along each feeder, and the transformer is set so that the last house, at the lowest voltage, is still within limits while the first, at the highest, is not above them. Distributed generation reverses this. In Germany, Australia and elsewhere, rooftop panels were added in their hundreds of thousands during the 2010s, each small and each owner free to connect <!-- verify: scale of rooftop PV deployment in Germany and Australia in the 2010s (millions of systems by the early 2020s) -->, and operators found that on sunny afternoons the voltage at the end of a street could exceed the limit, the lines could carry more current than they were rated for, or the flow could climb back through the transformer into the medium-voltage network.

**A question for the planner.** Before connecting a plant, the operator asks: will the network still respect its limits? The answer, in megawatts or kilowatts, was named the **hosting capacity** by Math Bollen, in a framework that compares every limit, voltage, current, protection and quality, with the generation that would cross it, and takes the lowest as the capacity <!-- verify: M. H. J. Bollen, F. Hassan, Integration of Distributed Generation in the Power System, Wiley-IEEE Press, 2011; the term appears in Bollen's work from about 2004 -->. It became a routine tool: several operators publish **hosting capacity maps** of their feeders <!-- verify: hosting capacity maps published by distribution operators, e.g. in California (IOU maps), Enedis capacity-reservation maps (Caparéseau), UK DNOs -->, so that a developer can see where connection is easy and where it is not.

## Formalisation

**Voltage rise.** The first limit on a low-voltage feeder is usually the voltage. For a short line the drop between the two ends is, from {{eq:voltage-drop-approx}} (see [[voltage-control]]), proportional to a combination of the active and reactive power drawn at the end. With generation exceeding the load, the net active power drawn is negative, and the "drop" becomes a rise. The standard EN 50160 allows ±10 % of the nominal voltage at the customer ([[distribution-network]]) <!-- verify: EN 50160 LV voltage ±10 % --> and the operator shares that budget between the transformer's setting, the voltage drop under load and the rise under generation: a typical rule gives distributed generation about 3 % of rise on a low-voltage feeder <!-- verify: VDE-AR-N 4105 and similar codes limit the voltage rise due to generators on the LV network to 3 %; practice varies by country -->.

:::figure fig-feeder-voltage-profile

The figure shows the effect on a 400 m feeder with an evenly spread load: the voltage profile bends the other way and its maximum moves from the start to the end. Setting the permitted rise, a value of {{sym:voltageDrop}} with its sign reversed, in the voltage-drop approximation, with the load at the end drawing active power {{sym:activePower}} and the panels exporting it, while the inverters take reactive power {{sym:reactivePower}}, gives the power the end of the feeder can host (in the equation, the subscripts "pv", "load" and "max" tell the three apart):

:::equation pv-hosting-limit

Three things follow, and each is a lever. The load adds one for one: panels that supply a neighbour, a heat pump or a charger do not raise the voltage. The resistance {{sym:resistance}} divides the whole: a thicker cable, or a shorter feeder, raises the capacity in proportion. And the reactive term, the product of the reactance {{sym:reactance}} and the reactive power {{sym:reactivePower}}, helps, but on low-voltage cables the resistance is greater than the reactance, so reactive power is a weak lever there, compared with a high-voltage line where the reactance is several times the resistance and reactive power is the lever ([[voltage-control]]). The problem below does the calculation.

**Other limits.** Voltage is only one of five.

- **Thermal.** The cable, the line or the transformer has a current limit (see [[joule-effect]]). A transformer of 250 kVA that serves 100 homes cannot take 400 kW of solar panels at noon, even if the voltage holds. The limit counts the largest net flow, in either direction.
- **Reverse power flow.** When the local generation exceeds the local load the flow climbs back through the transformer. That can upset equipment designed for one direction: the line-drop compensation of voltage regulators and the directional settings of protections.
- **Protection** ([[protection]]). New generation can change the fault current and blind the relay that should see a fault at the end of a feeder, or cause *sympathetic* trips of healthy feeders. Inverters add little fault current, which is good for the equipment but makes faults harder to detect. A generator must also stop feeding an island that has lost the network (anti-islanding).
- **Power quality** ([[harmonics]]). Inverters emit harmonics and, when single-phase units are unevenly spread across the three phases, create a voltage unbalance ([[symmetrical-components]]); flicker comes from rapid variations of output.

**Remedies.** They can be ordered from the cheapest.

1. **Reactive power from inverters.** An inverter can absorb reactive power when its terminal voltage is high, a *Volt-VAr* characteristic, written as Q(U), or at a fixed power factor that depends on its active power, cos φ(P) <!-- verify: Q(U) and cos φ(P) are required or permitted by the European standard EN 50549 and VDE-AR-N 4105 -->. It needs no new hardware, only a settings file, but costs the inverter some current and so some losses, and its effect is limited by the ratio X/R of the feeder. See [[converters]].

:::figure fig-volt-var-curve

2. **Active-power curtailment.** Reduce the inverter's output when the voltage exceeds a limit, a *Volt-Watt* characteristic, or cap the export at a fraction of the rating. Germany's 70 % rule for small installations, between 2009 and 2022, is the best known case <!-- verify: German EEG 70 % feed-in limit for small PV systems, introduced in 2009 and abolished in 2022 --> and the energy lost is small, because the peak occurs a few hours a year: cutting the top 30 % of the power loses a few percent of the energy <!-- verify: curtailing the peak at 70 % of the rated power of a PV plant loses about 3 % of the annual energy, order of magnitude -->.
3. **Flexible connection.** A new generator accepts a connection with a limited export, adjustable in real time, in exchange for a quicker, cheaper connection than a reinforcement. Several operators in Great Britain and Australia offer it ([[flexibility]]) <!-- verify: flexible connections / flexible exports in GB DNOs and Australian networks -->.
4. **Tap changers.** An on-load tap changer on the primary transformer ([[transformer]]) can lower the voltage of the whole MV network and the LV feeders below it, but cannot treat one feeder that rises while its neighbour falls; some operators now install LV transformers with on-load taps <!-- verify: distribution transformers with on-load tap changers (OLTC) for LV networks, in Germany and Austria -->.
5. **Storage and loads** ([[battery-storage]], [[ev-charging-v2g]], [[smart-meters-demand-response]]). A battery or a flexible load that absorbs power at noon reduces the net export. A shared battery at the end of a feeder is the classic case.
6. **Reinforcement.** A larger cable, a second feeder or a larger transformer: the conventional answer, expensive and slow, but permanent. Planning now compares it with the options above, and increasingly chooses a mix.

## Orders of magnitude

A low-voltage feeder in Europe is a few hundred metres, with a total resistance of a few tenths of an ohm and a hosting capacity for solar panels of a few tens of kilowatts at the end; in a built-up area, with plenty of load, much more <!-- verify: order of magnitude of LV hosting capacity, tens of kW per feeder depending on length and cable cross-section -->. The reactance of a low-voltage cable is about a third of its resistance in the problem below; on overhead lines, the ratio is closer to one. A residential rooftop installation is 3 to 10 kW, so a few houses can reach the limit at the end of a long street.

## Toward the grid

**Planning with uncertainty.** The limit depends on how generation and load coincide, and a deterministic worst case (no load, full sun) is conservative. *Stochastic* hosting-capacity methods run many scenarios of load and weather, and fix a capacity that is respected with a given probability <!-- verify: stochastic hosting capacity methods, e.g. Monte Carlo, discussed in Bollen and Hassan 2011 and EPRI work -->. Smart-meter data ([[smart-meters-demand-response]]) lets planners replace assumptions with measurements.

**From a fixed limit to a negotiated one.** A hosting capacity is not a fixed fact of nature but an outcome of settings (inverter curves, tap positions), rules (the voltage band) and market choices (who pays for reinforcement). Making it dynamic, by monitoring the voltage and commanding the inverters, is the way flexibility ([[flexibility]]) and the network meet, and also the way [[energy-communities]] and electric vehicles share a feeder without breaking it.

## Problems

:::problem pv-hosting-lv-feeder

## Sources

- M. H. J. Bollen, F. Hassan, *Integration of Distributed Generation in the Power System*, Wiley-IEEE Press, 2011.
- W. H. Kersting, *Distribution System Modeling and Analysis*, CRC Press, 4th ed., 2017.
- EN 50160, *Voltage characteristics of electricity supplied by public electricity networks*.
- EN 50549-1, *Requirements for generating plants to be connected in parallel with distribution networks*. <!-- verify: title and edition -->
- VDE-AR-N 4105, *Generators connected to the low-voltage network: technical minimum requirements for the connection to and parallel operation with the low-voltage distribution network*. <!-- verify: title and edition -->
- J. Smith, M. Rylander, L. Rogers, R. Dugan, "It's all in the plan: tools and strategies to help utilities proactively plan for solar PV", *IEEE Power and Energy Magazine* 13(2), 2015. <!-- verify: exact reference -->
