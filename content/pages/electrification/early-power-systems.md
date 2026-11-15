---
title: What the first power systems looked like
type: event
part: electrification
year: 1890
years: c. 1880–1930
summary: "Islands, not a grid: each station served its own district at its own voltage and frequency, and it took fifty years to join them."
links:
  - { to: pearl-street-1882, type: related, note: the model of the isolated DC station }
  - { to: war-of-the-currents, type: related }
  - { to: lauffen-frankfurt-1891, type: led-to, note: long-distance AC }
  - { to: three-phase-systems, type: led-to }
  - { to: interconnection, type: led-to }
  - { to: network-levels, type: led-to, note: the levels that emerged from the islands }
  - { to: dynamo, type: used-in }
equations: []
---

## Story

**One station, one district.** The first central stations, such as [[pearl-street-1882]] in New York and the Holborn Viaduct station in London (1882), were built to light the streets and buildings around them. Edison's Holborn Viaduct is sometimes called the first public supply of its kind, and the small hydro-powered supply at Godalming, England, started in 1881 <!-- verify: Godalming 1881 (Siemens water-wheel, street lighting) and Holborn Viaduct January 1882 -->. Each station had its own generators ([[dynamo]]), its own cables and its own customers. Nothing connected it to the next.

**Direct current in the city centre.** The early networks were low-voltage direct current, about 110 V for lamps, with copper limiting the reach to roughly a mile. In several large cities, DC supply survived in the central districts for decades. Some stations had *batteries* of lead-acid cells that took over at night and during light load, so that the engines could be stopped <!-- verify: use of storage batteries in early DC stations, and survival of DC supply in some city centres into the 1950s–1960s (e.g. London, New York) -->.

**AC islands.** After the transformer made high voltage practical ([[war-of-the-currents]]), alternating current spread through the 1890s. But each AC station was again its own island, with its own voltage and frequency. Frequencies in use around 1900 included 25, 40, 50, 60, 100, 125 and 133 Hz and others <!-- verify: list of frequencies in use in the 1890s–1900s (e.g. 25, 40, 50, 60, 133 Hz); 133⅓ Hz at some early Ganz or Westinghouse systems? -->. A lamp load does not care, a motor does. Voltages ranged widely, and one city could hold several incompatible systems.

**Rotary converters.** To connect these worlds, engineers used the *rotary converter*, a machine that turns AC into DC (or the reverse) on a single rotor with both a commutator and slip rings. It fed DC tramways and DC networks from AC stations, and linked 25 Hz and 60 Hz systems in North America <!-- verify: rotary converters for tramway supply and for frequency coupling between 25 Hz and 60 Hz systems -->. A motor-generator set did the same job, at lower efficiency.

**Who owned the network.** In many countries, both private companies and municipalities ran stations, often competing in the same streets. In Britain, many towns ran municipal undertakings next to private companies, with different voltages and frequencies. In the United States, investor-owned utilities came to dominate, with regulation by states from about 1907 <!-- verify: US state regulation of utilities from c. 1907 (New York, Wisconsin) -->. Tramways and railways frequently had their own power stations and their own supply, sometimes at 600 V DC or at a special low frequency such as 16⅔ Hz in parts of Europe <!-- verify: 600 V DC tramways and 16 2/3 Hz railway electrification in Germany, Austria, Switzerland, Sweden, Norway -->.

:::figure dc-vs-ac

**The first connections.** Joining stations has clear advantages: a plant can be shut for maintenance, reserve is shared, and the peaks of different districts do not coincide, so less capacity is needed overall. Regional interconnections appeared in the 1910s and 1920s, with high-voltage lines at 100 kV and above (the first 110 kV line, Lauchhammer–Riesa in Saxony, went into service in 1912; 220 kV lines followed in the second half of the 1920s) <!-- verify: first US 150 kV and 220 kV lines (1910s–1920s) -->. Interconnecting meant agreeing on a frequency: 50 Hz became the standard in most of Europe, and 60 Hz in North America, although old islands at other frequencies lasted a long time. Japan still has both, 50 Hz in the east and 60 Hz in the west, a legacy of equipment bought from two different suppliers in the 1890s <!-- verify: Japan 50/60 Hz split and its origin (AEG for Tokyo, GE for Osaka) -->.

**Britain and France.** In Britain, the Electricity (Supply) Act of 1926 created the Central Electricity Board, which built the *National Grid* of 132 kV lines linking selected stations; construction began in 1927, the first sections ran in 1930, the grid operated as a whole from 1933 and was fully integrated by 1938 <!-- verify: 1926 Act, CEB, 132 kV grid, construction years 1928–1933/1935 and full operation dates -->. In France, a 1919 law and later decrees encouraged regional networks, and a large number of private companies built and operated them. The supply was nationalised in 1946, with the creation of Électricité de France (EDF) <!-- verify: French law of 8 April 1946 nationalising electricity and gas, creation of EDF; 1919 law (loi Cordelier) on concessions -->.

## Toward the grid

The islands of 1890 became, step by step, today's [[interconnection]]: one frequency, one set of voltage levels ([[network-levels]]) and three-phase everywhere ([[three-phase-systems]], first shown at scale at [[lauffen-frankfurt-1891]]). The reasons were economic, not technical: a larger network needs less reserve per customer. The consequence, that a fault can now propagate from one region to another, is a theme of the rest of the story.

## Sources

- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- L. Hannah, *Electricity before Nationalisation: A Study of the Development of the Electricity Supply Industry in Britain to 1948*, Macmillan, 1979.
- A. Beltran and P. Carré, *La fée et la servante: la société française face à l'électricité, XIXe–XXe siècle*, Belin, 1991.
