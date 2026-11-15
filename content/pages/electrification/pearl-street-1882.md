---
title: Pearl Street station, 1882
type: event
part: electrification
year: 1882
years: September 1882
summary: "The first large central power station: steam engines, Edison's dynamos and a few hundred lamps in lower Manhattan, at 110 V DC. It showed that electricity could be sold, and where DC stops."
links:
  - { to: dynamo, type: used-in }
  - { to: dc-machine, type: used-in }
  - { to: war-of-the-currents, type: led-to }
  - { to: joule-effect, type: related, note: why it stayed within a mile }
  - { to: ohms-law, type: related }
equations: [ohm-law, joule-power]
---

## Story

**An industry, not a lamp.** Thomas Edison's incandescent lamp, demonstrated in 1879, was only half the project. Lighting a city needed generators, cables, meters and a business that sold electricity like gas. His company chose a district of lower Manhattan, near the newspapers and financial offices, and built the station at 255–257 Pearl Street. <!-- verify: address of the station, 255–257 Pearl Street -->

**4 September 1882.** The station began supplying current to customers on that date. <!-- verify: start of service, 4 September 1882 --> It housed steam boilers and engines driving six large dynamos, nicknamed "Jumbo" after the circus elephant. Each machine weighed about 27 tons and could supply about 1,200 lamps, some 100 kW. <!-- checked: ETHW milestone gives six dynamos, 27 tons, 100 kW, about 1,200 lamps each; one source gives 30 tons --> They were built on the [[dynamo]] principle, with a field winding fed by the machine itself ([[dc-machine]]). The service ran at about 110 V, the voltage suited to Edison's carbon-filament lamps. <!-- verify: nominal 110 V (and not 100 V) --> The network was underground: copper conductors in iron pipes, laid under the streets. On the first day some 80 to 85 customers were connected, with about 400 lamps; by 1884 there were over 500 customers and more than 10,000 lamps. <!-- verify: sources differ slightly (82–85 customers; 508–513 customers in 1884) -->

The system was not the first power station in the world. Edison had opened a smaller station at Holborn Viaduct in London in January 1882, and the Pearl Street one was bigger and more lasting, with steady commercial service. <!-- verify: Holborn Viaduct, January 1882 --> It was damaged by a fire in 1890. <!-- verify: Pearl Street fire, 1890 -->

## Formalisation

Why only a mile? The station supplies lamps at about 110 V. A lamp of a given power draws a fixed current, by {{eq:ohm-law}} applied to its filament. The same current has to flow along a long feeder, whose resistance is proportional to its length. The voltage drop along the feeder, R i, subtracts from the voltage at the customer, and the Joule loss, {{eq:joule-power}}, is the price paid at the plant.

To keep the drop acceptable (a few per cent) at larger distances, the copper cross-section has to grow in proportion, and so does the cost. Beyond about a mile, the copper becomes too expensive for the service to pay. The same power at ten times the voltage would need a tenth of the current, so a hundred times less copper for the same loss: the numbers worked out in [[edison-feeder]] show the scale.

The partial answer was the **three-wire system**, which Edison patented in 1882–83: two 110 V sides sharing a common neutral wire, giving 220 V between the outer conductors while each lamp still sees 110 V. For balanced loads the neutral carries almost nothing, and the copper needed for a given power falls to about three-eighths. <!-- verify: Edison three-wire patent date (1882/1883) and copper saving of about 62.5 % --> Even so, it only extended the reach, and generating stations were set a short distance from their customers.

## Toward the grid

The district station is a model that has not disappeared: generation near consumption, and a network as a business. The limit of the model (low voltage, short reach) is what [[war-of-the-currents]] was about, and what the AC [[transformer]] removed. Today's microgrids and DC buildings are, in a way, Pearl Street rebuilt with power electronics.

## Sources

- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- H. C. Passer, *The Electrical Manufacturers, 1875–1900*, Harvard University Press, 1953.
- J. Jonnes, *Empires of Light*, Random House, 2003.
