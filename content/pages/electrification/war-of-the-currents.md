---
title: The war of the currents
type: event
part: electrification
year: 1888
years: 1882–1896
summary: Edison's direct current against Westinghouse and Tesla's alternating current. The physics was one line of algebra; the fight was also about money, patents and fear.
links:
  - { to: transformer, type: related, note: what made AC win }
  - { to: pearl-street-1882, type: derives-from }
  - { to: joule-effect, type: derives-from, note: the line loss }
  - { to: three-phase-systems, type: led-to }
  - { to: induction-motor, type: related }
  - { to: hvdc, type: led-to, note: the irony }
equations: [line-loss]
problems: [edison-feeder]
---

## Story

**Two systems.** By 1885, Thomas Edison's company supplied direct current at about 110 V from central stations, as in [[pearl-street-1882]]. The voltage was dictated by the lamps and the generators ran at that voltage, so the stations could serve only a district of about a mile. George Westinghouse, an inventor-industrialist from Pittsburgh, backed the other approach: alternating current, which the [[transformer]] could step up for transmission and down for use. He bought the American rights to the Gaulard–Gibbs system in 1885 and set up the first Westinghouse AC systems from 1886. <!-- verify: Westinghouse acquisition of Gaulard-Gibbs US rights, 1885 -->

**Tesla's motor.** AC lacked a motor. In 1888 Nikola Tesla presented his polyphase induction motor ([[induction-motor]]) and Westinghouse licensed his patents the same year. <!-- verify: Tesla's AIEE lecture May 1888 and the Westinghouse licence, 1888 -->

**The campaign.** Edison had commercial reasons, a large DC business, to resist. In 1888 Harold P. Brown, an electrical engineer who had links with Edison's company, publicly attacked AC as dangerous, and staged public demonstrations in which animals were killed with alternating current. <!-- verify: Brown's 1888 campaign, the demonstrations, and his link with Edison (funding, laboratory access); keep the wording factual --> New York State, looking for a more humane method of execution, adopted the electric chair, and the first person executed by it, William Kemmler, died at Auburn Prison in August 1890. The execution was botched. Westinghouse would not supply generators for it; Brown obtained three second-hand Westinghouse machines, with help from Edison's laboratory and the Thomson-Houston company. <!-- verify: Kemmler execution date (6 August 1890) and place (Auburn); account of how the generators were obtained; whether it was botched, to be stated neutrally --> Whether the electric chair was designed to discredit AC is debated; what is certain is that the opponents of AC and the press made the association.

**The turning point.** Two events settled it. The 1893 World's Columbian Exposition in Chicago was lit by Westinghouse AC. <!-- verify: Westinghouse won the Chicago 1893 lighting contract --> And in 1893 the Niagara Falls Power Company chose polyphase AC for its first station, after an international commission: the power started to flow in 1895 and reached Buffalo, some 20 to 25 miles away, in November 1896. <!-- verify: Niagara Adams station: choice of AC in 1893, first generation 1895, Buffalo transmission 16 November 1896, distance about 20 miles --> Edison's own company, merged in 1892 into General Electric, was by then building AC equipment too. <!-- verify: Edison General Electric / Thomson-Houston merger into General Electric, 1892 -->

:::figure dc-vs-ac

## Formalisation

The physics under the quarrel fits in one line. A line of resistance R carrying a power p at a voltage u has a current i = p/u, so the Joule loss {{eq:joule-power}} is

:::equation line-loss

For the same power and the same wire, doubling the voltage divides the loss by four; multiplying it by ten divides it by one hundred. A DC station, whose voltage is fixed by the lamps, either accepts large losses or uses very thick copper, and in both cases stays local. AC, passed through a transformer at each end, could carry the same power at a voltage ten or a hundred times higher. The worked case is [[edison-feeder]]:

:::problem edison-feeder

## Toward the grid

AC won for a technical reason, not because it was "safer". High voltage is dangerous, in AC as in DC. It won because only AC could change voltage with a passive, efficient, maintenance-free device, with no moving parts. Rotating machines for DC-to-DC conversion existed but were costly and lossy.

The irony is that the argument is no longer valid. Power electronics can now convert DC voltage efficiently, and for very long lines and undersea cables, high-voltage DC has again become the better choice: there is no cable capacitance current, no need for synchronism between the two ends, and fewer lines. See [[hvdc]]. The war is not over; the two currents now share the grid.

## Sources

- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
- J. Jonnes, *Empires of Light: Edison, Tesla, Westinghouse, and the Race to Electrify the World*, Random House, 2003.
- R. Moran, *Executioner's Current: Thomas Edison, George Westinghouse, and the Invention of the Electric Chair*, Knopf, 2002.
- W. B. Carlson, *Tesla: Inventor of the Electrical Age*, Princeton University Press, 2013.
