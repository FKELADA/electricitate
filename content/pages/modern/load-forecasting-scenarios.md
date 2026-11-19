---
title: Load estimation and reference scenarios
type: method
part: modern
summary: "Networks are built for a peak that nobody has measured yet and run on a load that nobody knows in advance. Operators estimate it from temperature, calendar and history, for the next hour and for the next thirty years, and size feeders from the energy their customers buy."
prerequisites: [load-models, distribution-network, transmission-network]
links:
  - { to: load-models, type: derives-from, note: the models describe how a load reacts to voltage and frequency; here, how large it is }
  - { to: distribution-network, type: used-in, note: sizing of feeders and transformers }
  - { to: transmission-network, type: used-in, note: adequacy and development plans }
  - { to: system-operators, type: used-in, note: TSOs and DSOs both estimate load, at different scales }
  - { to: operator-studies, type: used-in, note: the first input of most studies }
  - { to: smart-meters-demand-response, type: related, note: measured curves replace standard profiles }
  - { to: hosting-capacity, type: prerequisite-for, note: minimum and maximum load bound the hosting capacity }
  - { to: distribution-voltage-regulation, type: prerequisite-for, note: the voltage plan is checked at peak and at minimum load }
  - { to: frequency-control, type: related, note: day-ahead and intraday forecasts set the reserves }
  - { to: electricity-markets, type: related, note: the day-ahead forecast is the demand side of the auction }
  - { to: photovoltaics, type: related, note: solar output is subtracted from the load, leaving the residual load }
  - { to: ev-charging-v2g, type: related, note: a load whose timing is not independent }
  - { to: all-electric-world, type: related, note: heat pumps and vehicles change the shape and the size of the load }
  - { to: ai-for-power-systems, type: related, note: machine learning for forecasting }
  - { to: contingency-analysis, type: related, note: the study cases are built from the reference load }
  - { to: flexibility, type: related }
equations: [thermosensitive-load, coincidence-factor, group-peak-normal, coincidence-factor-n, velander-formula]
problems: [cold-spell-peak, feeder-peak-households]
---

## Story

**A number nobody has.** A grid is built for the largest load it will ever carry and operated, minute by minute, for a load that has not happened yet. Neither is measured in advance, so both are estimated. The question changes with the horizon. For the next hour, the operator needs to know how much generation to hold in reserve ([[frequency-control]]). For the next day, the market needs a volume to match ([[electricity-markets]]). For the next winter, the transmission operator must know whether there will be enough generation and imports on the coldest evening. For the next thirty years, someone has to decide which lines and plants to build, and for what society.

| Horizon | Question it answers | Typical method |
|---|---|---|
| Minutes to hours | Reserves, balancing | The latest measurements, recent history, machine learning |
| Day ahead | Market volume, generation schedule | Weather forecast, similar days, regression or machine learning |
| Weeks to months | Maintenance, fuel, hydro management | Calendar and weather scenarios |
| One to ten years | Adequacy, reinforcement of networks | Reference conditions, probabilistic simulation |
| Decades | Where to invest | Scenarios of economy, electrification and climate |

**Two operators, two questions.** A transmission operator has the load in large, smooth lumps: a region, a country, measured every few seconds. A distribution operator has thousands of feeders, each serving a few hundred customers, most of them without a measurement of their own. The first problem is mainly one of weather, the second one of statistics. This page takes the two in turn, after the shared question of what moves the load.

## Formalisation

**What drives the load.** Four things account for most of the variation of a national load.

- *Temperature.* Where heating is electric, a colder day means a higher load. France has an unusually high share of electric heating, and RTE estimates the winter sensitivity at about 2.4 GW for each degree of cold (2.3 GW in its 2012 assessment, 2.4 GW in its review of winter 2018–19). <!-- checked (fact-check): RTE winter 2018-2019 synthesis, 2400 MW/°C; Bilan prévisionnel 2012, 2300 MW/°C --> Air conditioning does the same in summer, in Italy, Spain, Texas or Australia, with a smaller slope in Europe.
- *Daylight.* It decides when lights and, in the morning and evening, heating are switched on. Rooftop solar also hides part of the load from the transmission operator, which then sees the *residual load* ([[photovoltaics]]).
- *The calendar.* Working day, weekend, public holiday, school holiday, the day after a bridge. The weekly rhythm is the strongest after temperature.
- *The economy.* Industry and services follow activity; a recession lowers the load for years.

Below the heating threshold, the load is a straight line in temperature, to a good approximation:

:::equation thermosensitive-load

:::figure fig-load-vs-temperature

**Methods.** Three families of methods are in common use, often together.

1. *Regression on temperature.* The simplest model fits {{eq:thermosensitive-load}} to years of history, separately for each hour and day type, with a cooling branch for the summer. Buildings store heat, so the model is usually fed with a *smoothed* temperature that averages the last hours and days rather than the instantaneous value. <!-- verify: use of an exponentially smoothed temperature in load forecasting at RTE and other operators; check the term "température lissée" -->
2. *Similar days.* Look in the archive for the days of the same type and nearly the same weather, and take their average, scaled to the present level. It is easy to explain to an operator and strong on special days, such as 1 January.
3. *Machine learning.* Gradient-boosted trees and neural networks take the temperature forecast, the calendar and the recent load, and learn the curve from history. They capture interactions that a straight line misses, at the price of explanation and of care at the extremes, where there is little history. A forecast is more useful as a *distribution* than as a number: quantiles of the load tell the operator how much reserve the uncertainty costs. <!-- verify: T. Hong, S. Fan, "Probabilistic electric load forecasting: a tutorial review", International Journal of Forecasting 32(3), 2016 -->

:::figure fig-reference-week

**Peak load under reference and extreme conditions.** Designing for the average winter would leave the system short every second year, and designing for the worst conceivable cold would be extravagant. Planners therefore fix two reference conditions. The first is the *normal* temperature, taken from several decades of weather data and adjusted for the warming trend. The second is a *cold* winter, commonly defined as one that is colder than a year in ten. <!-- verify: RTE Bilan prévisionnel uses a 1-in-10 cold wave (about one winter in ten) as the reference extreme; check the definition -->
The extra peak of the cold winter is the sensitivity times the extra cold, as the first problem below shows. France's record demand, about 102 GW, was reached in the cold spell of February 2012. <!-- verify: French peak consumption record 102,098 MW on 8 February 2012 -->

The question the reference conditions feed is *adequacy*: with the plants, imports, storage and demand response that are expected, how often will supply fall short? The usual measure is the *loss-of-load expectation* (LOLE), the average number of hours per year in which demand cannot be met, computed by simulating many years of weather, load and plant outages (a Monte Carlo study) and counting the hours of shortage. It is an expectation, not a worst case. France's criterion is a LOLE of at most three hours per year, and other countries set their own. <!-- verify: French reliability criterion of 3 hours of loss of load expectation per year (Code de l'énergie, decree of 2006); European ERAA also uses LOLE standards set per country -->

**Long-term reference scenarios.** For the decades ahead there is no history to extrapolate, so operators write *scenarios*: internally consistent stories of consumption, generation and technology, each a plausible future rather than a forecast. The European TSOs and gas operators publish them together in the Ten-Year Network Development Plan (TYNDP), with scenarios that differ in how much energy comes from central or local sources and how fast the decarbonisation goes. <!-- verify: ENTSO-E and ENTSOG TYNDP scenarios (TYNDP 2022 and 2024: National Trends, Distributed Energy, Global Ambition) --> RTE does the same for France, with its *Bilan prévisionnel* (a multi-year adequacy report) and the *Futurs énergétiques 2050* study, which compared several scenarios built around different mixes of nuclear and renewable energy. <!-- verify: RTE Futurs énergétiques 2050 published in October 2021, six scenarios with different shares of nuclear and renewables; Bilan prévisionnel 2023-2035 published in September 2023 --> The scenarios share one feature that matters here: all of them assume more electric use, as heating, transport and industry move away from fossil fuels ([[all-electric-world]]), and a load shape changed by heat pumps, vehicles and solar panels ([[flexibility]]). A "reference scenario" is the one on which the studies of the next section are done; the others test how robust the answer is.

**The distribution side: load without a meter.** A DSO knows how many customers each MV/LV transformer serves, their contracts and, from billing, the energy each one used in the year. It rarely knows the demand of each feeder at each hour. What it must find is the *peak*, to choose the cable and transformer, and to check the voltage drop ([[distribution-voltage-regulation]]). The classical route has three steps. First, turn each customer's annual energy into a curve, using a standard *load profile* of the customer's class (domestic, small business, and so on). <!-- verify: standard load profiles of French DSO (Enedis profils, e.g. RES1 to RES11, PRO1 to PRO6) as used for settlement and for planning; check the names --> Second, add the curves. Third, correct for the fact that the individual peaks do not coincide.

The correction has a name. The *diversity factor* is the sum of the individual maximum demands divided by the maximum demand of the group, and it is always at least 1. Its inverse is the *coincidence factor*; the group's peak divided by the number of customers is the *after-diversity maximum demand* (ADMD). <!-- verify: definitions of diversity factor, coincidence factor and ADMD as in Willis, Power Distribution Planning Reference Book, and in Kersting -->

:::equation coincidence-factor

Why does it fall as the group grows? If the demands of the homes at the moment of the group's peak are independent, with a mean and a spread, the sum has a mean that grows with the number of customers {{sym:customerCount}} and a random part that grows only as its square root. The design peak sits a few standard deviations above the mean:

:::equation group-peak-normal

Dividing by the number of customers and by the individual maximum gives the coincidence factor against the size of the group:

:::equation coincidence-factor-n

:::figure fig-coincidence-factor

For a handful of homes, the factor is near 1; for a hundred, it settles near the ratio of the average demand at the peak to the individual maximum. The model assumes that homes behave independently. Customers who respond to the same signal, such as a cold evening, a time-of-use tariff or a charging timer, are not independent, and the real peak is higher than the formula gives. Electric vehicles are the clearest case ([[ev-charging-v2g]]).

**Velander's formula.** Distribution engineers long ago found that the peak of a group of customers of one class is well described by two terms, one proportional to the annual energy {{sym:energy}} and one proportional to its square root. The formula is named after the Swedish engineer S. Velander. <!-- verify: Velander's formula P = k1 W + k2 sqrt(W), attributed to S. Velander (Sweden), first published in the 1920s or 1950s; check the reference --> It is the group-peak relation above, rewritten with the energy in place of the number of customers:

:::equation velander-formula

The first term is the mean demand at the peak, the second the random margin. The coefficients depend on the customer class and are fitted from measurements; the formula needs no knowledge of the individual peaks, only the energy on the bills, which is why it became a standard tool of network planning. With 3,500 kWh per home per year, and the mean and spread of the example above, {{sym:velanderLinear}} comes out near 3.4 × 10⁻⁴ kW per kWh/year and {{sym:velanderRoot}} near 0.05 kW per square root of kWh/year. These numbers come from the assumed demands of the problem below, not from a survey.

**What smart meters change.** With a meter that records every 15 or 30 minutes at every home ([[smart-meters-demand-response]]), most of this guessing is replaced by measurement. The peak of each transformer can be read from the sum of its customers' curves, the coefficients of the formula can be fitted on the feeder itself, and the effect of a new heat pump or charger can be seen in a few months. What remains is to protect privacy, and to plan for loads that do not yet exist.

## Orders of magnitude

A one-degree-colder winter evening adds about 2.4 GW in France: nearly two nuclear reactors of 1.3 GW. <!-- verify: unit size of French nuclear reactors, 900, 1300 and 1450 MW --> A group of 120 homes has a peak of about 1.5 kW per home against 6 kW for the largest single home: a coincidence factor near a quarter, in the example of the problem. At a power factor of 0.95 that street needs about 185 kVA, so a 250 kVA transformer is enough. The LOLE criterion of three hours a year corresponds to about 0.03 % of the hours.

## Toward the grid

**Peaks and valleys.** The studies of the next pages need both ends of the load. The maximum load decides whether lines, transformers and generation are large enough ([[contingency-analysis]]), and the voltage drop at peak sets the lower end of the voltage plan. The *minimum* load, on a spring afternoon with the sun at its highest, decides the overvoltage and the reverse flows, and so the hosting capacity ([[hosting-capacity]]). Planners therefore keep a small set of reference cases, for example winter peak, summer minimum and a cloudless spring day, rather than one.

**A shifting target.** The shape of the load is changing under the planners' feet. Heat pumps raise the cold-weather peak and make it more sensitive to temperature, because their performance falls as it gets colder; electric vehicles add an evening load; rooftop solar removes the midday one. Historical regression on the last ten years is therefore no longer enough, and the best forecasts combine a model of the physics (temperature, daylight) with the measured behaviour of each class of customer. The work of the operator in this area is described in [[operator-studies]].

## Problems

:::problem cold-spell-peak

:::problem feeder-peak-households

## Sources

- T. Hong, S. Fan, "Probabilistic electric load forecasting: a tutorial review", *International Journal of Forecasting*, 32(3), 2016.
- R. J. Hyndman, G. Athanasopoulos, *Forecasting: Principles and Practice*, OTexts, 3rd ed., 2021, open access at otexts.com/fpp3.
- H. L. Willis, *Power Distribution Planning Reference Book*, CRC Press, 2nd ed., 2004 (load curves, coincidence and diversity).
- W. H. Kersting, *Distribution System Modeling and Analysis*, CRC Press, 4th ed., 2017 (diversity factor, coincidence factor).
- RTE, *Bilan prévisionnel de l'équilibre offre-demande d'électricité en France* and *Futurs énergétiques 2050*, rte-france.com. <!-- verify: titles and editions -->
- ENTSO-E and ENTSOG, *Ten-Year Network Development Plan: scenarios report*, entsoe.eu. <!-- verify: edition -->
- ENTSO-E, *European Resource Adequacy Assessment (ERAA)*, entsoe.eu. <!-- verify: edition -->
