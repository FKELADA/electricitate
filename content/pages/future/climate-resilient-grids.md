---
title: "Grids in a changing climate: heat, wildfires and floods"
type: phenomenon
part: future
summary: "A grid is designed for the weather of the past. Heat lowers what lines and transformers can carry, fire and floods destroy them, and storms test them all at once. Resilience means designing for the weather to come."
prerequisites: [transmission-lines, joule-effect]
links:
  - { to: transmission-lines, type: related, note: heat sets the thermal limit of a line }
  - { to: major-blackouts, type: related, note: Texas 2021 and other weather-driven events }
  - { to: flexibility, type: related, note: demand response and storage as resilience }
  - { to: joule-effect, type: derives-from, note: I²R heats the conductor }
  - { to: transformer, type: related, note: insulation ageing with temperature }
  - { to: distribution-network, type: related, note: where most weather outages happen }
  - { to: microgrids, type: related, note: islanding as an adaptation }
  - { to: protection, type: related, note: wildfire-safe protection settings }
  - { to: photovoltaics, type: related, note: efficiency falls with temperature }
  - { to: generation-technologies, type: related, note: thermal plants need cooling water }
  - { to: digital-twins, type: related, note: monitoring for dynamic ratings }
  - { to: all-electric-world, type: related, note: more dependence on the grid, more to lose }
equations: [conductor-heat-loss, conductor-ampacity, joule-power]
problems: [line-heat-wave-derating]
---

## Story

**Designed for the past.** Lines, transformers and substations are built for decades and sized for the climate recorded when they were designed: the hottest day, the strongest wind, the highest flood. Those records are being exceeded more often <!-- verify: IPCC AR6 WG2 (2022) on the increase in frequency and intensity of heat extremes and in conditions favourable to fire, and on infrastructure exposure -->. At the same time, more of daily life depends on electricity (see [[all-electric-world]]). A blackout in a heat wave, with air conditioning off, is a health problem and not only an inconvenience.

**Heat.** Four effects add up. First, a conductor carries less in warm air, as shown below. Second, it sags more when hot: the metal expands, and the lowest point of the span descends towards the ground or the trees, so a heavily loaded line on a hot day is closest to its clearance limit. Third, transformers age faster: the paper insulation of the windings decays more quickly the hotter it gets, and failure of the insulation is the usual end of a transformer's life. Fourth, generation suffers too: thermal power plants reject their heat to rivers or the sea and have to cut output when the water is too warm, as happened to some nuclear and gas plants in Europe in the summer of 2022 <!-- verify: French nuclear output reductions due to river temperature limits, summer 2022 --> ([[generation-technologies]]); solar panels lose about 0.3 to 0.5 % of their output per kelvin of cell temperature <!-- verify: crystalline silicon temperature coefficient of power about −0.3 to −0.5 %/K --> ([[photovoltaics]]). Meanwhile demand peaks, since cooling is the main load of a hot afternoon in many regions <!-- verify: air conditioning as main driver of summer peak demand, e.g. in the US and the Gulf -->.

**Fire.** Lines can start fires, and fires can destroy lines. On 8 November 2018 the Camp Fire destroyed the town of Paradise, California, and killed 85 people <!-- verify: Camp Fire, 8 Nov 2018, Paradise CA, 85 deaths -->; the investigators attributed it to a failed component on a Pacific Gas & Electric transmission line <!-- verify: CAL FIRE investigation: Camp Fire caused by PG&E transmission line (a worn C-hook on a tower, Caribou–Palermo 115 kV line) --> and the utility entered bankruptcy in 2019 <!-- verify: PG&E Chapter 11 filing, January 2019 -->. In response utilities in California began to switch lines off in advance when wind and dryness make ignition likely: *public safety power shutoffs* (PSPS). The October 2019 shutoffs left several hundred thousand customers, millions of people, without power for days <!-- verify: PG&E PSPS of 9–12 October 2019, about 730 000 customers, about 2 million people -->. Cutting power to avoid a fire is a trade of one risk for another, and that is what a resilience plan must weigh.

**Water and storms.** Floods reach substations, which are often low, near rivers or the coast, and sea-water short-circuits equipment. In October 2012, Hurricane Sandy flooded substations in New York, and millions lost power across the region <!-- verify: Hurricane Sandy, October 2012, Con Edison East River substation flood, millions of customers in the Northeast without power --> . Wind brings down poles and lines, and storm surges and lightning add to it. In February 2021 the opposite extreme, severe cold in Texas, froze generation and gas supply and forced days of load shedding (see [[major-blackouts]]) <!-- verify: Texas winter storm Uri, February 2021, as in major-blackouts; FERC–NERC joint report -->. Heat, fire, flood and cold are different stresses, but all of them hit the same assets at the same time as demand moves.

## Formalisation

**What limits a line.** A conductor warms until the heat it makes equals the heat it loses. The heat made per metre is the Joule heating of its resistance per metre, {{eq:joule-power}}. The heat lost is carried away by air, in proportion to the temperature difference:

:::equation conductor-heat-loss

Balancing the two gives the largest current the line can carry without exceeding its allowed conductor temperature, its *ampacity*:

:::equation conductor-ampacity

:::figure fig-ampacity-ambient

This is a simplified model. The real standard, IEEE 738, also accounts for the sun, which heats the conductor, for its radiation, and for the wind's speed and direction, which changes {{sym:thermalConductancePerLength}} a great deal: a strong wind across the line can nearly double the capacity <!-- verify: IEEE 738: effect of wind speed on conductor ampacity, order of magnitude -->. But the main dependence is as shown. Because the current goes with the square root of the margin, a loss of 15 K in margin costs about 16 % in the example of the problem below.

**Sag.** A span of length $L$ with a sag $D$ has a conductor length slightly larger than $L$. A parabolic approximation gives a rise of sag of about $3L^2\alpha\,\Delta T/(16D)$ for a temperature rise $\Delta T$ and linear expansion coefficient $\alpha$ <!-- verify: parabolic-sag approximation, elastic and creep effects neglected -->. For a 300 m span with 8 m of sag, an aluminium-based conductor ($\alpha \approx 19\times10^{-6}$ /K <!-- verify: expansion coefficient of ACSR about 19e-6 /K -->) heated by 50 K sags about 2 m more. That is why clearances, not the temperature of the metal, often limit the rating.

**Ageing of a transformer.** The guide IEEE C57.91 models the rate of ageing of the winding insulation as an Arrhenius law of the hot-spot temperature, relative to a reference of 110 °C <!-- verify: IEEE C57.91 relative ageing F_AA = exp(15000/383 − 15000/(θ_H+273)), reference hot spot 110 °C for thermally upgraded paper -->. It roughly doubles for every 6 to 7 K, as drawn below: a transformer that runs 10 K hotter during a heat wave uses up its insulation several times faster.

:::figure fig-transformer-ageing

## Orders of magnitude

With the assumptions of the figure, the ampacity of a conductor limited to 80 °C is about 1300 A at 0 °C, 1035 A at 30 °C and 866 A at 45 °C, which for a 400 kV three-phase line (apparent power $\sqrt{3}\,U I$) is about 900 MVA, 717 MVA and 600 MVA. Allowing 100 °C in an emergency gives about 18 % more at 30 °C. In practice, utility ratings are often fixed, one for summer and one for winter, based on conservative weather assumptions <!-- verify: seasonal static line ratings are common practice --> ; the difficulty is that the hot, windless afternoon is also the day of the peak.

## Toward the grid

**Dynamic line rating.** Instead of a fixed summer rating, a line can be rated from the weather it actually sees, by measuring conductor temperature, sag, tension or the local wind. It often shows a higher capacity than the static one, since the assumed weather is conservative, and a lower one on a hot, windless day, which is useful to know <!-- verify: DLR typically gives 10–30 % above static rating most of the time, sometimes below --> . The United States adopted a rule in 2021 requiring transmission providers to use ambient-adjusted ratings, and to move towards dynamic ones <!-- verify: FERC Order No. 881 (December 2021), ambient-adjusted ratings by July 2025, with a further rulemaking on DLR --> . Monitoring and modelling ([[digital-twins]]) make this possible.

**Hardening.** Raise or protect substation equipment against floods; replace wooden poles by steel or composite ones; cover conductors or bury them in fire-prone areas; clear vegetation; switch to faster, more sensitive protection in high-risk weather ([[protection]]). *Undergrounding* removes the exposure to wind and fire, but costs several times more than overhead lines, is harder to repair after a flood and does not remove the heat problem, since cables are cooled by soil, not air <!-- verify: undergrounding costs, order of 3–10 times overhead for distribution, more at transmission level -->.

**Flexibility and islands.** If damage cannot be avoided, it can be contained: sectionalising the network to localise a fault, adding batteries and local generation behind a [[microgrids|microgrid]] controller that can run as an island, and making demand more flexible ([[flexibility]]). Resilience is about how fast the grid recovers, not only about the number of outages; this ties to the black-start and restoration plans discussed in [[major-blackouts]].

**Planning.** The unit of risk changes. Instead of a typical year and a rare 1-in-10 event, planners must test the grid against correlated extremes (a heat wave across a continent, a drought that lowers hydro and cooling water, a wildfire season) and put a price on the loss of supply. The answer will vary by region: hot and dry, wet and flooded, cold and icy.

## Problems

:::problem line-heat-wave-derating

## Sources

- IEEE Std 738-2012, *IEEE Standard for Calculating the Current-Temperature Relationship of Bare Overhead Conductors*.
- IEEE Std C57.91-2011, *IEEE Guide for Loading Mineral-Oil-Immersed Transformers and Step-Voltage Regulators*.
- US Department of Energy, *U.S. Energy Sector Vulnerabilities to Climate Change and Extreme Weather*, 2013.
- IPCC, *Climate Change 2022: Impacts, Adaptation and Vulnerability* (Working Group II contribution to the Sixth Assessment Report), Cambridge University Press, 2022.
- FERC, NERC and regional entities, *The February 2021 Cold Weather Outages in Texas and the South Central United States*, joint report, 2021. <!-- verify: title and date -->
- CAL FIRE, *Camp Fire Incident Investigation Report*, 2019. <!-- verify: exact title and date -->
- FERC, *Order No. 881: Managing Transmission Line Ratings*, 2021. <!-- verify: title and date -->
