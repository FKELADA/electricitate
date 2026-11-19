---
title: Symmetrical components
type: method
part: electrification
year: 1918
summary: Any unbalanced three-phase set is the sum of three balanced ones. The method that turns a lopsided fault into three simple networks, and that still sits behind every short-circuit calculation.
prerequisites: [three-phase-systems, phasors]
links:
  - { to: three-phase-systems, type: derives-from, note: the balanced set it decomposes into }
  - { to: phasors, type: derives-from }
  - { to: park-transform, type: related, note: another linear change of variables on the three phases }
  - { to: protection, type: prerequisite-for, note: fault currents set the relay settings }
  - { to: distribution-network, type: used-in, note: unbalance and earth faults }
  - { to: transmission-network, type: used-in }
  - { to: fault-types, type: prerequisite-for, note: every type of fault as a connection of the sequence networks }
  - { to: neutral-earthing, type: prerequisite-for, note: the zero-sequence impedance is set by the earthing }
  - { to: earth-fault-protection, type: prerequisite-for, note: the residual current is three times the zero sequence }
equations: [rotation-operator, fortescue, slg-fault-current]
problems: [slg-fault]
---

## Story

**The problem.** [[three-phase-systems]] are easy as long as the three phases are alike: one phase is enough to compute, and the others follow with a shift of 120°. A fault breaks the symmetry. A line touching the earth, two lines touching each other, a conductor that breaks: each of these treats the three phases differently. The three-phase network, with its mutual couplings, becomes a problem with a coupled set of equations, and doing it by hand in the early twentieth century was laborious.

**Fortescue, 1918.** Charles LeGeyt Fortescue, an engineer at Westinghouse, presented a paper to the American Institute of Electrical Engineers in 1918 entitled "Method of symmetrical co-ordinates applied to the solution of polyphase networks". <!-- checked (fact-check):  Fortescue, AIEE annual convention, Atlantic City, 28 June 1918; Transactions AIEE 37 (1918), Part II, pp. 1027-1140; Westinghouse affiliation --> His idea was that any set of unbalanced phasors can be written as the sum of balanced sets. For three phases there are three of them: one set whose three phasors are equal (zero sequence), one set of three equal phasors 120° apart in the normal order (positive sequence), and one with the opposite order (negative sequence). Each can be treated like a balanced three-phase problem, on one phase only. The paper also covers more phases than three, but it is the three-phase case that stayed.

The motivation was practical. Fortescue was interested in the behaviour of machines and lines under unbalanced conditions, and the method gave a way to handle the induction motor with unbalanced voltages. It then became the standard method for faults and protection. The standard reference textbooks of the 1930s, notably those of Wagner and Evans (1933) and of Clarke (1943), spread it through the profession. <!-- verify: Wagner and Evans, Symmetrical Components, McGraw-Hill, 1933; the claim that Fortescue was motivated by induction motor operation under unbalance; that the paper treats n-phase systems; that Clarke's 1943 book is a standard reference for the method -->

## Formalisation

**The rotation operator.** To write the method, we need the number that turns a phasor by 120°:

:::equation rotation-operator

Its properties follow from the fact that it is a rotation by a third of a turn: $a^3 = 1$, and $1 + a + a^2 = 0$, the sum of three equal arrows at 120° from each other. This is also the reason a balanced set has no neutral current.

**The decomposition.** Let $U_a$, $U_b$, $U_c$ be the three phase phasors, arbitrary. Define three sequence components, each one a phasor: $U_0$ (zero), $U_1$ (positive) and $U_2$ (negative). The three phases are recovered by

:::equation fortescue

In words: phase a is the sum of the three components. Phase b receives the positive component turned by $a^2$ (it lags a by 120°, as in the normal sequence) and the negative component turned by $a$ (it leads, because the order is reversed). Phase c is the opposite. The zero-sequence component is the same in all three phases. The relation is linear and invertible: from three given phase phasors, one computes the three sequence components, with the same $a$ (with a factor 1/3). It is a change of basis, in the same spirit as the [[park-transform]], but with a fixed basis (the three sequences) instead of a rotating frame.

:::figure sequence-phasors

**Sequence networks.** What makes the method useful is that, for a network that is itself symmetrical (lines, transformers and machines identical in the three phases), the three sequences do not interact. Each sequence has its own equivalent circuit, called a *sequence network*, with its own impedance: $X_1$, $X_2$ and $X_0$ in the notation of fault studies (reactances, as the resistances are neglected in a first calculation).

- The *positive* network is the usual one, with the generator EMFs. $X_1$ is the usual reactance.
- The *negative* network has no sources. For static elements such as lines and transformers $X_2 = X_1$, since the order of the phases makes no difference. For rotating machines, $X_2$ is different, because the rotor turns with respect to the negative field at twice the synchronous speed.
- The *zero* network is where the grounding enters. In zero sequence the three currents are equal and in phase, so they need a return path, the earth or the neutral, and elements such as lines have a quite different $X_0$, often two to four times $X_1$ for overhead lines. <!-- verify: ratio X0/X1 for overhead lines, typically 2 to 4 (Grainger and Stevenson, or Kundur) -->

**Single-line-to-ground fault.** Take a fault of phase a to earth, the most frequent fault of all. The conditions at the fault point are that the voltage of phase a is zero, and the currents in the healthy phases are zero. Written in sequence components, these conditions mean that the three sequence currents are equal, and that the three sequence networks are connected in series at the fault. The current in the faulty phase is then three times the sequence current. For a prefault phase voltage {{sym:voltageRms}} and neglecting resistances:

:::equation slg-fault-current

With the earthing impedance and the fault resistance, a term $3Z_f$ is added in the denominator. <!-- verify: that the fault impedance Z_f enters as 3 Z_f in series with X1 + X2 + X0 --> The other faults, three-phase, phase-to-phase and two-phase-to-earth, are other connections of the same three networks, and the voltage rise of the healthy phases follows from them: they are all worked out, with the fault impedance, on [[fault-types]].

This shows why earth faults are different from phase faults. The denominator contains the zero-sequence reactance $X_0$, which is set by the earthing of the neutral points and by the transformer connections, not by the network between the machines. If the neutral is solidly earthed, $X_0$ is small and the earth fault current is of the order of the three-phase fault current, even greater when $X_0 < X_1$ <!-- verify: that SLG current can exceed the three-phase one when X0 < X1 (with X1 = X2) -->. If the neutral is earthed through a resistance or a reactance, or by a Petersen coil (a reactor tuned to the line capacitance), $X_0$ becomes large and the fault current is limited to a few tens or hundreds of amperes. If the neutral is isolated, the current closes only through the capacitances of the lines. Distribution networks choose among these according to the permitted touch voltages and the need to keep supplying during an earth fault; see [[distribution-network]], and [[neutral-earthing]] for the four choices and their consequences.

**Negative sequence in machines.** A negative-sequence current in the stator creates a field that rotates in the opposite direction to the rotor. The rotor then sees a field of twice the supply frequency, which induces currents at double frequency in its iron and its wedges, and heats them. The rotor of a turbo-generator has a limited capacity for this, usually given as a constant for $I_2^2 t$. <!-- verify: I2^2 t limit as the standard way of stating the negative-sequence capability of generators (IEC 60034-1 / IEEE C50.13) --> Likewise, negative-sequence currents make a motor run hot and produce a pulsating torque at twice the frequency. Protection relays therefore measure the negative-sequence current, which is a sensitive indicator of an open phase or an unbalanced fault.

**Unbalance in distribution.** In low-voltage networks, single-phase loads (houses, chargers, rooftop solar) are never perfectly shared among the three phases. The result is a small negative-sequence voltage. The *voltage unbalance factor* is the ratio $U_2/U_1$ of negative to positive sequence voltages. Standards such as EN 50160 limit it to 2 % at the supply terminals for 95 % of the time <!-- verify: EN 50160 voltage unbalance limit, 2 % (up to 3 % in some networks), 95 % of the week, 10-minute values -->.

## Toward the grid

Symmetrical components remain the language of fault analysis for [[transmission-network|transmission]] and distribution networks, and of protection ([[protection]]): distance and directional relays use sequence quantities to decide whether a fault is in front or behind them. In networks with many converters, fault currents are limited by the inverter control and the sequence networks no longer look like those of a rotating machine; protection engineers have to rethink what $X_1$, $X_2$ and $X_0$ mean for these sources.

## Problems

:::problem slg-fault

## Sources

- C. L. Fortescue, "Method of symmetrical co-ordinates applied to the solution of polyphase networks", *Transactions of the AIEE* 37 (1918).
- C. F. Wagner and R. D. Evans, *Symmetrical Components*, McGraw-Hill, 1933.
- J. J. Grainger and W. D. Stevenson, *Power System Analysis*, McGraw-Hill, 1994.
- P. Kundur, *Power System Stability and Control*, McGraw-Hill, 1994.
