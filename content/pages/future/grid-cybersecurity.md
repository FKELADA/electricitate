---
title: Cyber-security of the grid
type: concept
part: future
summary: "Once grid control moved onto networks, code became able to operate breakers and, through them, the physics. A few documented attacks show what is possible, and the physics of frequency sets how much damage one kind of attack can do."
prerequisites: [digital-substation, frequency-control]
links:
  - { to: digital-substation, type: derives-from, note: the substation became a computer network }
  - { to: grid-following-forming, type: related, note: converter firmware as an attack surface }
  - { to: pmu-wams, type: related, note: measurements that an attacker may falsify }
  - { to: protection, type: related }
  - { to: frequency-control, type: related, note: what a sudden change of load does to frequency }
  - { to: ai-for-power-systems, type: related }
  - { to: digital-twins, type: related }
equations: [steady-state-frequency-deviation, rocof]
problems: [iot-load-attack]
---

## Story

**From isolated to connected.** For most of the twentieth century a substation was controlled by hardwired relays and operators who went there, and later by a control centre that reached it over dedicated lines with proprietary protocols. Nobody outside the utility could address a breaker. From the 1990s on, the same functions moved to standard computers and to IP networks: it cost less to run, it allowed remote operation and supervision, and it let equipment from several makers work together ([[digital-substation]]). The price was that the control system became reachable from other networks, first the company's office network, and through it, in some cases, the internet.

**A different kind of failure.** Faults, storms and operator errors are random and local. An attack is chosen: it can be timed, aimed at the moment of high demand, and made to look like normal operation. A protection system designed for a faulty line does not have the attacker in its model.

**The proof of principle.** In 2010 a piece of malware named Stuxnet was discovered, which had been built to change the behaviour of specific industrial controllers in a uranium-enrichment plant, so as to damage centrifuges while showing the operators normal values. <!-- verify: Stuxnet discovery in 2010 and its target (Siemens controllers, Natanz centrifuges); name the source (Langner 2011 or Falliere, O Murchu, Chien, Symantec W32.Stuxnet Dossier, 2011) --> It was not aimed at a power grid, but it showed that code can break physical equipment, and that the operator's screen can be made to lie.

:::figure fig-attack-surface

## Formalisation

### What an attacker can reach

The figure shows the main surfaces, from the field to the market. In practice they fall in four groups.

1. **Control centre and SCADA** (supervisory control and data acquisition): the systems that show the state to the operator and send commands to substations.
2. **Substations and protection**: relays and gateways that speak industrial protocols, such as IEC 61850 and IEC 60870-5-104, which were not designed with authentication.
3. **Measurements**: telemetry, state estimation and PMU data ([[pmu-wams]]), on which operators and automatic schemes rely.
4. **The edge**: large numbers of devices connected to the distribution grid or to customers, such as inverters, chargers, heat pumps, smart meters and household appliances, many with remote update or remote control.

### Why the physics matters: a load attack

An attack on the power system is not only an attack on a computer. The effect of the commands is governed by the same laws as any disturbance. A very simple consequence follows. Suppose an attacker could switch on, at once, a total power {{sym:powerImbalance}} of controllable loads. The frequency of the system then moves as for any sudden loss of generation. After the first seconds, once the primary control has acted, the steady deviation is:

:::equation steady-state-frequency-deviation

and the first rate of change, before any control acts, is set by the stored energy of the rotating masses:

:::equation rocof

The first says that the size of the attack, divided by the system's stiffness, sets the new frequency. The second says that a grid with little inertia ([[low-inertia-grids]]) sees the same attack move the frequency faster. Both are the same relations as in [[frequency-control]], applied to a load that somebody chose to switch.

**Why it is credible, with limits.** A single household device uses little: a few kilowatts at most. To make a difference to a national grid, a very large number of devices, all controllable by the same party, would be needed. The question is therefore how many are needed and how much power each one adds, which is the content of the problem below. The key point is that the order of magnitude of {{sym:powerImbalance}} is reached not by one weak point but by the sum of many. Protection against loss of load or generation of this size is the normal business of operators, who keep reserves for the loss of the largest single unit. A coordinated switching of load of a few percent of demand, followed by a second wave, is outside the design of an operator who plans only for one. <!-- verify: that operators size primary reserve for the largest single credible loss (the reference incident), e.g. 3 GW in Continental Europe; and that the study cited below considers repeated switching -->

**The pair of equations as a design tool.** To judge the impact of such an attack, an operator can use the relations above with the known stiffness and inertia of the area: from a given {{sym:powerImbalance}} they give the frequency after the primary response and the initial slope. These are the estimates that decide if under-frequency load shedding would trigger. The estimate is rough, and the dynamic simulation has the last word.

:::problem iot-load-attack

## What has happened

Only facts from public reports are given here. They show what was possible, not how to do it.

**Ukraine, 23 December 2015.** Attackers who had been inside the networks of several distribution companies for months used remote access to operate breakers in the control systems, opening them in a number of substations and cutting supply to about 225,000 customers for some hours. <!-- verify: date, number of distribution companies (three), about 225,000 customers, duration of hours; sources: E-ISAC / SANS ICS, Analysis of the Cyber Attack on the Ukrainian Power Grid, 2016 --> They also disabled backup power at control centres, overwrote firmware in some serial-to-Ethernet converters so that operators could not command them remotely, and tampered with the call centres. <!-- verify: the firmware overwrite of serial-to-Ethernet gateways, the disabling of UPS, and the telephone denial of service, as in the E-ISAC report --> The operators restored supply by operating the breakers manually, which was possible because the grid still had manual means. That detail is often noted as a protection: a system with a manual fallback is harder to take down for long.

**Ukraine, December 2016.** A year later, a transmission substation near Kyiv lost supply for about an hour, after malware later called Industroyer (or CrashOverride) sent commands in the industrial protocols that the equipment itself uses, including IEC 60870-5-101 and -104, IEC 61850 and OPC DA. <!-- verify: date 17 December 2016, Pivnichna substation, outage of about an hour, protocols supported by Industroyer; sources: ESET, Win32/Industroyer, 2017; Dragos, CRASHOVERRIDE, 2017 --> The result was modest; the significance was that the code was general, designed to be reusable against other substations speaking the same standards.

**The Aurora test, 2007.** In a test at Idaho National Laboratory, a diesel generator was destroyed by repeatedly opening and closing its breaker when its rotor was out of phase with the grid, which causes large torques in the shaft. <!-- verify: Aurora generator test at Idaho National Laboratory, 2007, as an experiment by DHS and INL; check the date, the machine and the mechanism as described in public sources --> It is a demonstration of what the physics of [[synchronous-machine]] allows a command to do: breaker control with bad timing can damage a machine.

### Falsifying what the operator sees

The control centre's state estimator uses redundant measurements. It computes the best fit and flags bad data when the residual (the distance between the measurements and the fit) is large. In 2009, Y. Liu, P. Ning and M. K. Reiter showed that an attacker who knows the network model can build a modification of the measurements that is consistent with a different state, and so leaves the residual unchanged. <!-- verify: Liu, Ning, Reiter, False data injection attacks against state estimation in electric power grids, ACM CCS 2009 --> The estimator accepts it as a valid state. The conditions are strong: the attacker must know the topology and have access to enough meters. The lesson is conceptual: a consistency check against *random* errors does not detect a *structured* one. The estimation and its checks are the subject of [[digital-twins]].

:::figure fig-false-data-injection

### The edge: loads and converters

**High-wattage devices.** In 2018 S. Soltan, P. Mittal and H. V. Poor described an attack they called *MadIoT*: if an attacker controlled a botnet of high-power Internet-connected devices such as air conditioners, water heaters and heaters, then switching them together could cause a power imbalance large enough to trigger protection, instability or line overloads, in a simulation of real grid models. <!-- verify: Soltan, Mittal, Poor, BlackIoT: IoT botnet of high wattage devices can disrupt the power grid, USENIX Security 2018; check the exact title and the conclusions about the number of devices (order of a few percent of demand) --> The article is a simulation study, not an event; it is the origin of the problem.

**Converters.** Solar inverters, batteries and wind turbines are computers with firmware, often with remote monitoring and updates from the manufacturer's cloud ([[grid-following-forming]]). A fleet of them from one maker, at gigawatt scale, is in effect a single control channel. A compromise of that channel, or of a signed update, could in principle change many plants together. This has been a topic of reports and studies in Europe and the United States. <!-- verify: public reports about remote-access vulnerabilities in solar inverters and about the concentration of inverter makers; do not cite details without a source --> Several operators now treat the remote access paths of inverters as part of the system's security.

## Defences

**Segmentation and defence in depth.** Divide the network into zones, allow only the flows that are needed between them, and assume that one layer will fail. The control network should not be reachable from the internet or from the office network without controlled gateways.

**Standards.** IEC 62351 adds authentication and encryption to the power-system protocols, such as IEC 61850 and IEC 60870-5. <!-- verify: IEC 62351 scope --> In North America the NERC CIP standards (critical infrastructure protection) set mandatory requirements for the bulk power system. <!-- verify: NERC CIP standards, mandatory for the bulk electric system --> In the European Union, the NIS2 directive sets cyber-security requirements on operators of essential services, and a network code on cybersecurity for electricity, adopted under Regulation (EU) 2019/943, adds rules specific to cross-border flows. <!-- verify: NIS2 Directive (EU) 2022/2555; the Network Code on Cybersecurity for the electricity sector, its adoption and date of entry into force --> The generic standard IEC 62443 covers industrial automation systems. <!-- verify: IEC 62443 scope -->

**Physics-based detection.** Because commands must in the end move real quantities, the physics gives a second check: if a breaker is reported open and a current flows, or a command is reported accepted and the voltage does not change, something is wrong. Learned detectors ([[ai-for-power-systems]]) and the comparison of a model with measurements ([[digital-twins]]) are applications of this idea. An attacker who also knows the physics can try to match it, which is why it complements and does not replace the other defences.

**Resilience by design.** Manual fallback, enough reserve and well-set automatic load shedding (under-frequency) limit what any single attack can do. The Ukrainian operators of 2015 restored supply by hand, partly because their grid had not been fully automated. <!-- verify: that manual operation of breakers allowed restoration in 2015 and that this is attributed to the grid's partial automation in public analyses -->

## Toward the grid

**Real today.** Attacks on the grid's control systems exist, have caused short outages, and are public. A body of standards and law is in force and growing.

**Plausible.** Larger attacks combining several vectors: control centres, a fleet of converters from one maker, and loads. The damage depends more on the system's reserves, fallbacks and the speed of recovery than on the attack alone.

**Not shown.** A long and wide blackout from a cyber attack alone has not, to the knowledge of this page, been documented. <!-- verify: that no cyber attack has so far caused a long-lasting, wide-area outage of a large interconnected grid; the Ukrainian outages lasted hours in limited areas --> That is not an assurance for the future. The point of the physical relations above is to let engineers state what size of disturbance their system can tolerate, and design it, as they do for any other credible event.

## Sources

- E-ISAC and SANS ICS, *Analysis of the Cyber Attack on the Ukrainian Power Grid: Defense Use Case*, 2016. <!-- verify: title, authors, date -->
- ESET, *Win32/Industroyer: A new threat for industrial control systems*, 2017; Dragos, *CRASHOVERRIDE: Analysis of the Threat to Electric Grid Operations*, 2017. <!-- verify: titles and dates -->
- Y. Liu, P. Ning, M. K. Reiter, "False data injection attacks against state estimation in electric power grids", *ACM CCS*, 2009; extended in *ACM TISSEC*, 2011. <!-- verify: venues and years -->
- S. Soltan, P. Mittal, H. V. Poor, "BlackIoT: IoT botnet of high wattage devices can disrupt the power grid", *USENIX Security Symposium*, 2018. <!-- verify: title, venue, year -->
- R. Langner, "Stuxnet: Dissecting a cyberwarfare weapon", *IEEE Security & Privacy*, 2011. <!-- verify: title and year -->
- NERC, *Critical Infrastructure Protection (CIP) Reliability Standards*; IEC 62351; IEC 62443; Directive (EU) 2022/2555 (NIS2). <!-- verify: current versions -->
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
