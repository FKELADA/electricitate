---
title: Synchrophasors and wide-area monitoring
type: method
part: modern
summary: "A phasor measurement unit time-stamps the phasor of a voltage or current with GPS, so that measurements taken hundreds of kilometres apart can be compared as if taken at the same instant."
prerequisites: [phasors]
links:
  - { to: phasors, type: derives-from }
  - { to: power-flow, type: related, note: the angles that power flow predicts are now measured }
  - { to: system-operators, type: used-in, note: control-room monitoring }
  - { to: small-signal-stability, type: used-in, note: observing oscillation modes }
  - { to: major-blackouts, type: related, note: wide-area monitoring spread after 2003 }
  - { to: iberian-blackout-2025, type: related }
  - { to: digital-substation, type: related, note: sampled values and time synchronisation }
  - { to: grid-cybersecurity, type: related, note: GPS spoofing }
  - { to: ai-for-power-systems, type: led-to }
equations: [tve-definition, tve-phase-error, phase-shift-time, tve-timing-error]
problems: [pmu-gps-error]
---

## Story

**The problem of the common clock.** A phasor (see [[phasors]]) describes a sinusoid by its magnitude and its angle. The magnitude can be measured anywhere. The angle only makes sense relative to a reference, and, to compare two substations 500 km apart, both must refer to the *same* reference. Before the 1980s, there was no cheap way to do so. Operators saw voltage magnitudes and power flows every few seconds from SCADA, but not the angle between two ends of the network, which is exactly what carries the stress of a heavily loaded line.

**Phadke and Thorp.** The idea of measuring the positive-sequence phasor with a precise time stamp is credited to Arun Phadke and James Thorp, at Virginia Tech, whose first prototypes date from the 1980s <!-- verify: Phadke and Thorp at Virginia Tech, first PMU prototypes in the 1980s; first commercial unit about 1992 -->. Their work became possible when the GPS satellites provided a time reference accurate to a microsecond almost everywhere. The first commercial units appeared in the 1990s.

**Standards.** IEEE 1344 (1995) was the first standard, followed by IEEE C37.118 (2005), split and revised in 2011 into C37.118.1 (measurement) and C37.118.2 (communication), then by the joint IEC/IEEE 60255-118-1 (2018) <!-- verify: IEEE 1344 (1995), C37.118 (2005, 2011), IEC/IEEE 60255-118-1 (2018) -->. These standards define the measurement, its accuracy class and the data frames, so that units from different makers can be mixed.

## Formalisation

**What a PMU measures.** A PMU samples the voltage and the current on all three phases, typically thousands of times per second, and estimates from them the *positive-sequence* phasor (see [[symmetrical-components]]) at the nominal frequency, together with the frequency and its rate of change. The estimate is referred to the UTC second, so that a phasor with the angle 0° would have its maximum exactly at the start of the second. A phasor of the same signal measured elsewhere can then be subtracted directly.

**Time stamping.** The time comes from a GPS receiver (or another satellite system, or a time distribution over the network, see [[digital-substation]]). The receiver gives one pulse per second whose timing is good to about a microsecond <!-- verify: GPS timing accuracy of the order of 1 µs -->. Each PMU report carries a time stamp and the phasor.

**How accurate must it be?** The standard measures the error by the *total vector error*, which combines both parts of the error into one figure:

:::figure fig-tve-circle

:::equation tve-definition

If only the angle is wrong, the error is the chord between two points of a circle:

:::equation tve-phase-error

A phase error is the same as a timing error, since a sinusoid delayed by a time {{sym:duration}} is rotated by an angle that grows with the frequency:

:::equation phase-shift-time

So a timing error alone gives:

:::equation tve-timing-error

The consequence is that a limit of 1 % of TVE, which is the steady-state limit of the standard <!-- verify: 1 % TVE limit in steady state in IEEE C37.118.1 / IEC/IEEE 60255-118-1 -->, corresponds to a phase error of about 0.57° and a timing error of about 32 µs at 50 Hz. At 50 Hz one millisecond is 18°. Each microsecond is 0.018°. Milliseconds are therefore far too coarse, and this is why the clock matters so much, and why the problem below asks what happens when the clock is off.

**Reporting rates.** SCADA gives one value every 2 to 10 seconds <!-- verify: typical SCADA scan period 2–10 s -->. A PMU reports at a rate locked to the nominal frequency: in 50 Hz systems at 10, 25 or 50 frames per second, and in the 2018 standard up to 100 frames per second <!-- verify: reporting rates at 50 Hz (10, 25, 50 and 100 frames/s) and at 60 Hz (up to 120) in C37.118.1a / 60255-118-1 -->. At these rates, an electromechanical oscillation of 0.2 to 2 Hz, which is invisible to SCADA, is directly visible.

**The data chain.** PMUs send their frames over IP networks to a *phasor data concentrator* (PDC), which aligns the frames of many PMUs by their time stamps, handles the missing or late data, and passes the aligned set on to applications. PDCs are often arranged in tiers: substation or utility level, then regional or national, then wide-area. Latency from the measurement to the control room is of the order of a hundred milliseconds to a second, which is adequate for monitoring and for slow control, not for protection <!-- verify: typical PMU-to-control-room latency 50 ms to 1 s -->.

:::figure fig-pmu-architecture

**Applications.**

- **Oscillation monitoring.** The signals are analysed for the frequency and damping of electromechanical modes (see [[small-signal-stability]] and [[modal-analysis]]), with alarms when the damping falls. An inter-area mode of 0.2 to 0.7 Hz can be tracked all day.
- **Angle monitoring.** The angle difference between two ends of a corridor is a direct, model-free measure of the stress on it, and can be used as an alarm threshold or before reclosing a line.
- **Islanding and separation detection.** A system that splits into two parts shows two different frequencies, and angle differences that grow quickly. PMUs can detect this within a fraction of a second, and give the operators a clear picture of the islands to resynchronise them.
- **Post-event analysis.** The time-aligned records of many sites give a common timeline, which no event recorder with its own clock can do. This is the main use in the investigations of disturbances, see [[major-blackouts]].
- **State estimation.** The classic state estimator (see [[transmission-network]]) solves a nonlinear problem from power and magnitude measurements. Phasor measurements are linear in the state, so they improve both the speed and the accuracy, and allow a *linear* estimator.

## Toward the grid

**After the blackouts.** The report on the North American blackout of 14 August 2003 pointed to a lack of wide-area visibility, and the use of synchrophasors grew afterwards, with large national programmes, such as in the United States in 2009–2014 <!-- verify: US Smart Grid Investment Grant PMU deployment, around 2009–2014 --> and in China, India and Europe. Investigations of the European disturbance of 4 November 2006 used synchronised recordings from many countries to rebuild the sequence of events <!-- verify: role of synchronised measurements in the UCTE final report on the 4 November 2006 disturbance --> and so did the investigation of the Iberian blackout of 28 April 2025, in which the oscillations were analysed from recorded data <!-- verify: use of PMU or high-resolution recordings in the 2025 Iberian blackout reports (Spanish government and ENTSO-E panel) -->. See [[iberian-blackout-2025]].

**With converters.** The analysis of inverter-based resources, whose behaviour is faster than the classic electromechanical modes, will require measurement at a higher rate than 50 frames per second. The point-on-wave measurements and the sampled values of a digital substation are part of the answer.

**Cyber and GPS risks.** A PMU is only as trustworthy as its clock. GPS signals are weak and can be jammed or *spoofed*, that is, replaced by a false signal that shifts the time. A shift of 30 µs is enough to give 1 % of TVE, and a shift of a millisecond looks like a large angle difference, so that an operator or an automatic action might be misled <!-- verify: published studies of GPS spoofing attacks on PMUs (e.g. Zhang et al. 2012, Jiang et al. 2013) -->. Defences include several time sources, a local oscillator for holdover, a check of the PMU's time against its neighbours, and encryption of the data stream. See [[grid-cybersecurity]].

## Problems

:::problem pmu-gps-error

## Sources

- A. G. Phadke and J. S. Thorp, *Synchronized Phasor Measurements and Their Applications*, Springer, 2nd ed., 2017.
- IEEE Std C37.118.1-2011 and C37.118.2-2011; IEC/IEEE 60255-118-1:2018.
- U.S.–Canada Power System Outage Task Force, *Final Report on the August 14, 2003 Blackout*, 2004.
- UCTE, *Final Report: System Disturbance on 4 November 2006*, 2007.
- ENTSO-E Expert Panel, *Iberian Peninsula blackout of 28 April 2025: factual report*, October 2025.
