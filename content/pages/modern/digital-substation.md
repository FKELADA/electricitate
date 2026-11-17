---
title: The digital substation (IEC 61850)
type: device
part: modern
summary: "In a digital substation, the copper wires between the yard and the control room are replaced by fibre-optic networks and a standard data model, so that relays, breakers and sensors from different makers can speak to each other."
prerequisites: [transmission-network]
links:
  - { to: protection, type: related, note: relays and breakers are the main users of the network }
  - { to: transmission-network, type: used-in, note: every substation }
  - { to: pmu-wams, type: related, note: time synchronisation and sampled values }
  - { to: phasors, type: related }
  - { to: grid-cybersecurity, type: led-to, note: a substation on a network is exposed to attack }
  - { to: system-operators, type: related, note: SCADA link to the control centre }
equations: []
---

## Story

**Kilometres of copper.** In a conventional substation, every measurement and every command has its own pair of wires. A current transformer in the yard is wired to a relay in the control building, sometimes several hundred metres away; a trip order for a breaker travels on another cable; the breaker's position comes back on a third. A large substation has hundreds of kilometres of such cables <!-- verify: order of magnitude of copper cabling in a conventional substation -->. They are expensive to install, difficult to modify, and must be tested one by one, and a mistake in a connection is found at commissioning.

**A standard for the whole substation.** The IEC 61850 standard, first published in 2003 and 2004 <!-- verify: IEC 61850 first edition 2003–2004; second edition 2010–2013 -->, replaces this with a communication network and a common description of the equipment. The idea is that the *function* (for example, "overcurrent protection") is described separately from the *communication* (the bytes on the wire), and from the *physical device* that runs it. A relay from one maker can then be replaced by one from another, and the data keep their meaning.

## Formalisation

**Two buses.** The standard defines two networks, usually Ethernet over fibre.

- The **station bus** links the intelligent devices of the substation (relays, bay controllers, the gateway to the control centre). It carries the status, the alarms, the commands and the fast messages between the relays.
- The **process bus** moves the *process* itself (the currents, voltages and breaker positions) to the devices that need it. At the yard end, a *merging unit* digitises the signals from the instrument transformers and publishes them as a stream of numbers. A relay in the control room subscribes to this stream.

:::figure fig-substation-buses

**Sampled values.** The numbers published by a merging unit are called *sampled values*. The implementation agreement known as IEC 61850-9-2 LE specifies 80 samples per cycle for protection (4000 per second at 50 Hz) and 256 per cycle for metering <!-- verify: 80 samples per cycle for protection and 256 for power-quality in IEC 61850-9-2 LE and the UCA implementation guideline --> . A voltage measured at one end of the substation is therefore turned into a number stream that every relay can use, with no need for a separate winding on the transformer for each relay. The relay does the same phasor computation as before; see [[phasors]], and for the accuracy of time stamps, [[pmu-wams]].

**GOOSE.** The *Generic Object Oriented Substation Event* is a fast message used between relays. When an event happens (a protection operates, a breaker changes position), the sender publishes a message to a multicast group on the Ethernet, and repeats it at increasing intervals, so that a lost frame does not matter. The receivers do not acknowledge each message. GOOSE replaces the hard-wired signals between relays: for example, a *breaker failure* signal, or a blocking signal between a feeder and the incomer. The standard sets for the transfer time of a trip message a performance class of about 3 ms, or 10 ms for other messages <!-- verify: IEC 61850-5 transfer time class for trip (about 3 ms for type 1A, class P2/P3) --> , which is small compared with the time (a few cycles) a breaker needs to open, and enough for a protection use.

**The data model.** The standard describes every device as a hierarchy: a *physical device* holds *logical devices*, which hold *logical nodes*, which hold *data objects* and their attributes. A logical node is a function with a four-letter name. For example, `XCBR` is a circuit breaker, `PTOC` is a time-overcurrent protection, `MMXU` is a measurement unit, `CSWI` is a switch controller. A breaker position is then always found at the same place, `XCBR.Pos.stVal`, whatever the maker, with the same meaning, in a form that is both a name and a type. This is the *interoperability*: not only a common wire but a common meaning.

**Engineering files.** The substation is described in an XML language called SCL (Substation Configuration description Language). It exists in several file types: one that describes the substation and its single-line diagram, one that describes the capabilities of each device, and one that describes the whole configured system, with the links between publishers and subscribers <!-- verify: SCL file types SSD, ICD, SCD, CID in IEC 61850-6 -->. The engineering becomes a database rather than a stack of wiring diagrams: it can be checked by software, and kept consistent with the real substation.

**Time.** The sampled values of different merging units must be aligned in time, to within a few microseconds, or the differential protection would see a false difference. The time comes from IEEE 1588, the *Precision Time Protocol* (PTP), distributed over the same Ethernet by switches that take part in the protocol. The power-utility profile is standardised as IEEE C37.238 (and IEC/IEEE 61850-9-3) <!-- verify: IEEE C37.238 / IEC/IEEE 61850-9-3 power profile of PTP --> . The accuracy asked for is of the order of 1 µs, which is the same scale as the GPS needs of a PMU. Compare the effect of a timing error of a few tens of microseconds on a phasor in [[pmu-wams]]: for the sampled values, the stakes are the same.

## Toward the grid

**The gains.**

- **Less copper**, and fewer cables to pull, to label and to test. Fibre carries many signals and is immune to electrical noise.
- **Testing in software and in the factory.** Since the configuration is a file, the whole protection scheme can be simulated and tested before the substation is built, and tested again after a change, by injecting sampled values and GOOSE messages without taking the yard out of service.
- **Interoperability**, and a longer life: a relay can be replaced without rewiring.
- **Safety**: no secondary current circuits of a CT to open by mistake, since they stay short within the merging unit at the yard.
- **Information**: the same measurements, at full resolution, are available for monitoring, disturbance recording and for [[pmu-wams]].

**The risks.**

- **Cyber security.** A substation that is linked by a network can be attacked through the network. GOOSE and sampled values are multicast and, by default, not authenticated, since authentication costs time, and a few milliseconds are all there is for a trip. IEC 62351 adds security measures to IEC 61850 (authentication, and optionally encryption), with the issue that cryptography has to meet a latency budget of a few milliseconds <!-- verify: IEC 62351-6 for GOOSE and sampled values security, latency budget -->. See [[grid-cybersecurity]].
- **Latency budgets.** A conventional wire has a fixed, tiny delay. A network has queues, switches and failures. The design must show that, in the worst case, a trip message arrives in a few milliseconds, which is a performance question for the network (priority tagging, VLANs, redundancy protocols such as PRP and HSR) <!-- verify: PRP and HSR redundancy protocols (IEC 62439-3) used in digital substations -->.
- **Dependencies.** A time source, a network, and software configuration become part of the protection chain. A failure of the clock, or an error in the configuration file, can have a common effect on many protections that were independent when each had its own wires. Redundancy must be chosen with this in mind.
- **Skills.** Protection engineers must become, in part, network engineers.

The topic continues in [[protection]] for what the relays do with the data, and in [[grid-cybersecurity]] for the threats.

## Sources

- IEC 61850 series, *Communication networks and systems for power utility automation*.
- IEC 62351 series, *Power systems management and associated information exchange: data and communications security*.
- IEEE Std C37.238, *Power profile for the use of IEEE 1588 in power system applications*.
- K.-P. Brand, C. Brunner, I. Ohrström, *Substation Automation Handbook*, Utility Automation Consulting Lohmann, 2003.
- R. E. Mackiewicz, "Overview of IEC 61850 and benefits", in *IEEE PES Power Systems Conference and Exposition*, 2006.
