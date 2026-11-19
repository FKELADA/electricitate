---
title: "Solid-state transformers and DC distribution"
type: device
part: future
summary: "A solid-state transformer replaces one big block of iron at 50 Hz by converters and a small transformer at several kilohertz. It trades efficiency and simplicity for size, control, and a DC port."
prerequisites: [transformer, converters]
links:
  - { to: transformer, type: generalises, note: the same galvanic isolation and voltage change, done at medium frequency }
  - { to: converters, type: derives-from, note: three stages of AC-DC and DC-AC conversion }
  - { to: ai-electricity-demand, type: related, note: 800 V DC in data centres }
  - { to: power-semiconductors, type: derives-from, note: the switches that make it possible }
  - { to: wide-bandgap-semiconductors, type: derives-from, note: silicon carbide allows kilovolt-class, kilohertz-class stages }
  - { to: hvdc, type: related, note: the same converters, at lower voltage }
  - { to: distribution-network, type: used-in }
  - { to: faraday-lenz-law, type: derives-from, note: why the core section falls as 1/f }
  - { to: harmonics, type: related, note: a converter-fed load is isolated from the grid's distortion }
  - { to: protection, type: related, note: converters limit their own fault current }
  - { to: ev-charging-v2g, type: used-in }
  - { to: microgrids, type: used-in }
equations: [transformer-emf, transformer-area-scaling, switching-loss]
problems: [sst-core-scaling]
---

## Story

**An old device, a new idea.** The [[transformer]] is among the most reliable machines of the grid: no moving parts, efficiency of 99 % or more, a life of decades. It does one thing, change AC voltage and isolate two circuits, and it does it at the grid frequency. A *solid-state transformer* (SST) does the same job through power electronics, and so can do more: regulate the voltage, supply or absorb reactive power, block the harmonics of a load from the grid, limit a fault current, and offer a DC port. The cost is a series of converters in place of a block of iron.

**Origins.** The idea of a high-frequency link between two converters goes back to William McMurray at General Electric around 1970 <!-- verify: McMurray, GE, high-frequency link converter, US patent 3,517,300 (1970) -->, and a "solid-state transformer" concept was proposed in a US study of 1980 <!-- verify: W. McMurray 1970 and J. L. Brooks, "Solid state transformer concept development", Naval Civil Engineering Laboratory, 1980 -->. The dual-active-bridge converter, the usual middle stage, was described by De Doncker, Divan and Kheraluwala in 1991 <!-- verify: De Doncker, Divan, Kheraluwala, IEEE Trans. Industry Applications 27(1), 1991 -->. Practical designs waited for switches that block kilovolts and switch fast, silicon carbide in particular (see [[wide-bandgap-semiconductors]]). Huber and Kolar's 2016 history traces how the concepts evolved <!-- verify: Huber, Kolar, IEEE Industrial Electronics Magazine 10(3), 2016 -->.

**The chain.** The usual SST has three stages, as in the figure: a rectifier turns the medium-voltage AC into a DC link, an inverter makes a high-frequency square wave from it, and a medium-frequency (MF) transformer steps it down and isolates; a second rectifier gives a low-voltage DC bus, from which an inverter can supply 50 Hz AC and a DC port can supply DC loads or storage.

:::figure fig-sst-chain

## Formalisation

**Why a higher frequency makes the core smaller.** The EMF equation of a winding fixes how much iron a voltage needs:

:::equation transformer-emf

For a given voltage {{sym:voltageRms}} and number of turns {{sym:turns}}, the product of frequency, peak flux density and section is constant: raise {{sym:frequency}} and the section {{sym:area}} falls in proportion, as the figure shows (the flux needed to produce the same EMF is smaller if it changes faster, by [[faraday-lenz-law]]). Comparing two designs:

:::equation transformer-area-scaling

:::figure fig-mft-core-scaling

From 50 Hz to 10 kHz the frequency is multiplied by 200. The core is not made 200 times smaller, for two reasons. The iron losses (hysteresis and eddy currents) grow with frequency, so MF cores use nanocrystalline alloys or ferrites, which saturate at 0.5 to 1.2 T instead of 1.7 T, and run at a lower {{sym:Bpeak}} still <!-- verify: nanocrystalline and ferrite cores for MFTs, saturation flux density about 1.2 T and 0.4–0.5 T respectively -->. And a transformer is more than a core: at medium voltage the insulation between the windings must withstand tens of kilovolts, in a small volume, and keep partial discharges away. In practice the weight and volume gain is real but a factor of a few, not hundreds <!-- verify: reported mass and volume reductions of MF transformers against 50 Hz ones, order of a few to ten -->.

**What the other side of the trade looks like.** A converter loses energy at each switching, in proportion to the frequency, {{eq:switching-loss}}, so the frequency cannot be raised at will. Conduction losses of the many semiconductors add to it. A good SST reaches efficiencies of 97 to 98.5 %, against 99 % or more for a conventional distribution transformer <!-- verify: SST efficiencies 97–98.5 % against ≥ 99 % for distribution transformers (Huber, Kolar 2019; She, Huang, Burgos 2013) -->, and each percent is heat to evacuate from a compact enclosure.

**The medium-frequency stage.** In the dual active bridge, two full bridges are joined by the MF transformer and its leakage inductance. Each bridge makes a square wave; the power flows from the bridge that leads in phase to the one that lags, and its direction and size are set by the phase shift between them. This works in both directions and, with the right switching moment, with low switching losses (soft switching). Many modules are connected in series on the medium-voltage side and in parallel on the low-voltage side, since no single switch blocks 10 or 20 kV: a modular structure that also gives redundancy.

## Orders of magnitude

A conventional 16.7 Hz railway transformer needs three times the section of a 50 Hz one, at the same voltage and flux density: $50/16.7 \approx 3$. A 10 kV winding of 500 turns needs about 560 cm² of core at 50 Hz and 1.6 T, and about 11 cm² at 10 kHz and 0.4 T, in the problem below. In a data centre a 1 MW rack at 54 V draws about 18 500 A, against 1250 A at 800 V: a fifteen-fold lower current, and a 220-fold lower Joule loss in the same copper, {{eq:joule-power}} (see [[joule-effect]]).

## Toward the grid

**Traction.** The first applications that paid for themselves were on the railways, where weight matters most. A railway locomotive at 15 kV and 16.7 Hz, as in Germany, Austria, Switzerland, Norway and Sweden, carries a transformer of several tonnes <!-- verify: 15 kV 16.7 Hz electrification in Germany, Austria, Switzerland, Norway, Sweden; 25 kV 50 Hz elsewhere -->. A "power electronic traction transformer" built by ABB was tested on a locomotive in the early 2000s <!-- verify: ABB PETT, trial on a shunting locomotive in Geneva, 2001 -->, and several manufacturers have studied or built MF traction converters since. The gain is mass and efficiency, not control.

**Data centres and DC distribution.** An AI data centre receives medium-voltage AC and distributes 50 Hz AC to racks, with several conversions on the way (transformer, UPS, power distribution, power supplies in each server). A DC bus avoids some of them and carries the same power at a lower current. The Open Compute Project and others studied 380 V DC for years <!-- verify: 380 V DC distribution demonstrated for data centres (ETSI, Open Compute, EMerge Alliance) -->; in 2025 NVIDIA proposed an 800 V DC architecture for racks of a megawatt, fed from the medium voltage by solid-state transformers or rectifiers, for deployment from 2027 <!-- verify: NVIDIA 800 VDC architecture for AI factories, announced 2025, targeting 1 MW racks, deployment from 2027 -->. The reasons are in [[ai-electricity-demand]]: rack power rises faster than copper can follow at 54 V.

**On the grid.** On a distribution network, an SST with a DC port could connect solar panels, batteries and [[ev-charging-v2g]] stations without extra converters, and regulate the voltage of its low-voltage side independently of the medium-voltage side ([[distribution-network]], [[microgrids]]). Because it is a converter, it limits its own fault current, to about 1.5 to 2 times its rating <!-- verify: SST fault current limited to about 1.5–2 pu by the converters --> instead of passing on the grid's full short-circuit current: good for the breakers, hard for the [[protection]] that expects a large current. A converter is also limited in overload, whereas an oil transformer can carry well above its rating for hours thanks to its thermal mass <!-- verify: IEEE C57.91 emergency loading of oil transformers, about 150 % for hours -->.

**What holds them back.** Cost, first; a conventional transformer is cheap, and it is hard for an SST to match it. Reliability, second: a transformer has no semiconductors, an SST has hundreds, with DC-link capacitors and gate drives, and a failure must not take the whole unit with it, so modules are redundant. Third, standards and experience: utilities have decades of loading and maintenance practice for oil transformers. The SST is therefore chosen where its extra functions or the weight are worth the price: traction, data centres, EV fast-charging, and some feeder-regulation pilots.

## Problems

:::problem sst-core-scaling

## Sources

- S. Huber, J. W. Kolar, "Solid-state transformers: on the origins and evolution of key concepts", *IEEE Industrial Electronics Magazine*, 10(3), 2016.
- X. She, A. Q. Huang, R. Burgos, "Review of solid-state transformer technologies and their application in power distribution systems", *IEEE Journal of Emerging and Selected Topics in Power Electronics*, 1(3), 2013.
- R. W. A. A. De Doncker, D. M. Divan, M. H. Kheraluwala, "A three-phase soft-switched high-power-density DC/DC converter for high-power applications", *IEEE Transactions on Industry Applications*, 27(1), 1991.
- N. Mohan, T. M. Undeland, W. P. Robbins, *Power Electronics: Converters, Applications and Design*, Wiley, 3rd ed., 2003.
- NVIDIA, "Why scaling AI compute performance requires a new power architecture" (800 VDC architecture), NVIDIA technical blog, 2025. https://blogs.nvidia.com/blog/800-vdc-power-architecture-ai-factory
