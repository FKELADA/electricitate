---
title: "Supergrids: intercontinental HVDC"
type: concept
part: future
summary: "Over a thousand kilometres an AC line is limited by angle, and a DC link by its losses and its price. Supergrid proposals join sun, wind and water across time zones and continents, with links of several thousand kilometres. Physics allows them; the price, the supply chain and the politics decide."
prerequisites: [hvdc, interconnection]
links:
  - { to: hvdc, type: derives-from }
  - { to: interconnection, type: generalises, note: from neighbours to continents }
  - { to: offshore-grids, type: related, note: the subsea building blocks }
  - { to: transmission-lines, type: derives-from }
  - { to: line-models, type: derives-from, note: why AC needs compensation over distance }
  - { to: joule-effect, type: derives-from, note: why a higher voltage cuts losses }
  - { to: power-flow, type: related, note: the angle limit of AC }
  - { to: frequency-stability, type: related, note: a multi-gigawatt bipole is a large infeed }
  - { to: low-inertia-grids, type: related }
  - { to: superconducting-grids, type: related, note: DC cables with almost no loss }
  - { to: wind-power, type: related }
  - { to: photovoltaics, type: related }
  - { to: concentrated-solar-power, type: related, note: the Desertec idea }
  - { to: long-duration-storage, type: related, note: the alternative to long-distance trade }
  - { to: electricity-markets, type: related }
  - { to: system-operators, type: related }
  - { to: climate-resilient-grids, type: related }
equations: [hvdc-line-loss, link-cost, break-even-distance, power-transfer]
problems: [hvdc-link-loss]
---

## Story

**The idea is old.** The sun is always shining somewhere and the wind always blowing, and the best sites are far from the cities. A long enough line would make a continent into one power plant. Before HVDC the idea was limited by physics: AC lines of that length would not carry the power (see [[transmission-lines]]). HVDC removed the limit ([[hvdc]]) and the proposals began.

**Proposals.** *Desertec*, a concept of 2009 and the industrial initiative that followed, imagined concentrated solar plants and wind in North Africa and the Middle East supplying Europe through DC links <!-- verify: Desertec Industrial Initiative (Dii) founded in Munich in 2009; most founding shareholders left by 2014–2015; Dii refocused as a consultancy --> ([[concentrated-solar-power]]). The *Asia Super Grid*, proposed after the Fukushima accident in 2011, would join Mongolian wind and solar to China, Korea and Japan <!-- verify: Asia Super Grid proposal by SoftBank (Masayoshi Son) in 2011, and the later Renewable Energy Institute studies of the Northeast Asia grid --> . China's State Grid proposed a *Global Energy Interconnection* in 2015 <!-- verify: Global Energy Interconnection initiative, State Grid Corporation of China, Liu Zhenya, 2015 -->. *Xlinks*, a Morocco to Great Britain project, would bring about 3.6 GW from solar and wind farms in Morocco through four subsea HVDC cables of about 3,800 to 4,000 km, which would be the longest in the world <!-- checked (fact-check): Xlinks Morocco–UK Power Project: 3.6 GW delivered, about 3,800 km, ±525 kV cables, status after the UK government's June 2025 decision not to give it support under the CfD scheme --> . The UK government decided in 2025 not to support it in the contracts for difference scheme, and the promoters have kept looking for another route <!-- checked (fact-check): UK government decision of June 2025 on the Xlinks project, and later developments --> . *Sun Cable* planned a 4,000 km link from solar plants in northern Australia to Singapore; the company went into administration in 2023 <!-- verify: Sun Cable, Australia–Asia PowerLink, about 4,200 km, 3 GW to Singapore; administration January 2023 and its later status -->.

**What exists.** Links of a few hundred kilometres are an ordinary business: NorNed (Norway to the Netherlands, 580 km, 700 MW, 2008), NordLink (Norway to Germany, 623 km, 1.4 GW, 2021) and the North Sea Link (Norway to Great Britain, about 720 km, 1.4 GW, 2021) <!-- checked (fact-check): NorNed 580 km 700 MW 2008; NordLink 623 km 1400 MW 2021; North Sea Link 720 km 1400 MW 2021 --> . On land China has gone much further: ±800 kV links of 6 to 8 GW over some 2000 km from the 2010s, and the ±1100 kV, 12 GW link from Changji to Guquan of about 3,300 km, commissioned in 2019 <!-- checked (fact-check): Xiangjiaba–Shanghai ±800 kV 6.4 GW about 1,900 km (2010); Changji–Guquan ±1100 kV 12 GW about 3,300 km (2019) --> ([[hvdc]]). A supergrid is these links, made longer and joined.

## Formalisation

**Why AC stops.** The power of a line between two buses is {{eq:power-transfer}}, with $X$ the reactance of the line. It is proportional to the length's inverse, at a given angle $\delta$, since $X$ grows with length ($X'$ is about 0.3 Ω/km at 765 kV <!-- verify: series reactance of a 765 kV overhead line, about 0.3 Ω/km -->). A 765 kV single circuit at 30° carries about 1 GW over 1000 km, and about half of that at 15°. Series compensation, as in [[facts]], doubles it, at a cost. A DC link has no angle to hold:

:::figure fig-ac-dc-capability

**The loss of a DC link.** Its conductors heat, as in [[joule-effect]], by an amount that depends on the voltage between them:

:::equation hvdc-line-loss

The share lost is $R'\ell P / U_\mathrm{dc}^2$: proportional to the distance and the power, and falling with the *square* of the voltage. A ±800 kV bipole at 6 GW over 1000 km, with 0.015 Ω/km for both conductors (an assumed value), loses 3.5 % in the line, and about 1 % in each converter station <!-- verify: converter station losses about 0.7–1 % each --> . At ±525 kV and 2 GW with 0.016 Ω/km it loses 2.9 %, as the problem below finds. *Illustration with assumed numbers:* a 1.8 GW bipole at ±525 kV over 3,800 km with the same 0.016 Ω/km loses 9.9 % in the line, so that some 12 % would be lost end to end. This is why the voltage went from ±500 kV to ±800 kV and ±1100 kV: for the same power, the current falls and the loss with the square of it. Cables, which have less conductor section than lines, lose more per kilometre.

**Cost and break-even.** A link costs a part that does not depend on length, mostly its stations at the ends, and a part per kilometre:

:::equation link-cost

AC terminals are cheap and its lines dear (more circuits, compensation stations); DC converters are expensive and its lines cheaper (two conductors, smaller towers). The link is DC beyond the distance where the two costs are equal:

:::equation break-even-distance

:::figure fig-ac-dc-break-even

With the assumed round numbers of the figure it is 750 km, in the 600 to 800 km usually quoted for overhead lines, with capitalised losses lowering it ([[hvdc]]). For submarine cables the physical limit of [[offshore-grids]], the charging current, brings it down to 50 to 100 km, as in [[hvdc]].

**Time zones and weather.** The sun moves 15° of longitude each hour: two sites 3,800 km apart in latitude, like Morocco and Great Britain, have nearly the same solar noon, so for solar power the gain is mostly the better resource, not the time shift. A link from the Gulf to Europe, or from Mongolia to Japan, shifts the peak by one to three hours <!-- verify: time difference between Mongolia and Japan about 1 h, Morocco and the UK none, Gulf to Europe 1–3 h, by longitude --> . Weather is a better argument: wind in two regions 1,000 km apart is partly uncorrelated, which smooths the sum ([[wind-power]]).

## Orders of magnitude

DC lines: 3 to 4 % per 1000 km, 1 % per station. Power per bipole: 2 GW on cables at ±525 kV, 6 to 12 GW on overhead lines at ±800 to ±1100 kV. Break-even with AC: 600 to 800 km for overhead lines, 50 to 100 km for cables. Cost of a link of several GW and 1000 km: of the order of a billion euros or more, mostly in the stations and cables <!-- verify: order of magnitude of project costs of HVDC links of 1–3 GW and 600–1000 km -->. Time to build: 8 to 15 years from idea to energisation for a subsea link of this size <!-- verify: typical development time of long HVDC interconnectors, 10+ years, e.g. NordLink and North Sea Link -->.

## Toward the grid

**A large infeed.** A single bipole of 2 to 3.6 GW is already the size of the reference incident of Continental Europe (3 GW), and larger than the largest loss that smaller systems are built for. Its loss, as an AC fault on the converter or a failure of a cable, is a frequency problem ([[frequency-stability]]) and, for a grid that has few synchronous machines, an acute one ([[low-inertia-grids]]). Hence rules of the kind that the largest single infeed must not exceed what the receiving system can survive, and arrangements such as two bipoles in parallel <!-- verify: operators' limits on the largest infeed (e.g. the 3 GW reference incident of Continental Europe) and bipole arrangements -->.

**Geopolitics, soberly.** A supergrid ties the electricity security of one country to the infrastructure and the decisions of others. An exporter gains a market and an importer a supplier, so that the dependence runs both ways, but it is not symmetric: the importer can build other sources, and the exporter cannot move its cable. Long links cross the territory or waters of several states, and need treaties, permits and a stable regulatory regime over decades. Subsea infrastructure is exposed: damage to Baltic cables and pipelines in 2023 and 2024 showed how little it takes to cut a link <!-- verify: Balticconnector damage October 2023; Estlink 2 power cable damage December 2024; causes under investigation --> . And the equipment itself, converters and high-voltage cables, comes from a handful of manufacturers, with order books that fill years ahead <!-- verify: limited number of HVDC cable and converter suppliers, order books until the 2030s -->. None of this makes supergrids impossible. It means they will be built where an agreement already exists, between partners who trade already, and in steps: a link, then a second, then a network. The same trade-offs apply to the alternative, local storage and flexibility ([[long-duration-storage]], [[flexibility]]), whose costs are decreasing.

## Problems

:::problem hvdc-link-loss

## Sources

- E. W. Kimbark, *Direct Current Transmission*, Vol. 1, Wiley, 1971.
- J. Arrillaga, *High Voltage Direct Current Transmission*, IET, 2nd ed., 1998.
- G. Czisch, *Scenarios for a Future Electricity Supply: Cost-Optimised Variations on Supplying Europe and its Neighbours with Electricity from Renewable Energies*, IET, 2011. <!-- verify: title and publisher -->
- D. Van Hertem, M. Ghandhari, "Multi-terminal VSC HVDC for the European supergrid: obstacles", *Renewable and Sustainable Energy Reviews*, 14(9), 2010.
- Z. Liu, *Global Energy Interconnection*, Academic Press, 2015. <!-- verify: author, title, publisher and year -->
- Xlinks, *Morocco–UK Power Project* documents, and UK Department for Energy Security and Net Zero, decision of June 2025. <!-- verify: titles and dates -->
- CIGRE, technical brochures of Study Committee B4 (HVDC and power electronics).
