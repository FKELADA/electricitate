---
title: The DC machine
type: device
part: electrification
year: 1873
summary: The dynamo with its field winding, seen from the other side. The same machine generates when it is driven and drives when it is supplied, and for a century it was the machine whose speed could be controlled.
prerequisites: [dynamo]
links:
  - { to: dynamo, type: generalises, note: the DC generator is its first use }
  - { to: pearl-street-1882, type: used-in, note: Edison's central station ran on DC machines }
  - { to: lorentz-force-law, type: derives-from, note: the force on the armature conductors }
  - { to: faraday-lenz-law, type: derives-from, note: the back-EMF }
  - { to: induction-motor, type: contemporary-of, note: the rival that finally displaced it in industry }
  - { to: converters, type: led-to, note: power electronics replaced the commutator }
equations: [dc-machine-emf, dc-machine-torque, dc-machine-power, rotational-power, kvl]
problems: [dc-motor-speed]
---

## Story

**A machine that runs both ways.** A generator turns mechanical work into electricity. Lenz had pointed out in 1833 that the reverse must also be possible: pass a current through a generator and it should turn (see [[heinrich-lenz]]). Small electric motors had been built since the 1830s, but they were curiosities, powered by batteries that cost far more than the work they gave back.

The Vienna World Exhibition of 1873 is usually given as the moment the reversibility of the Gramme machine was noticed in public. The commonly told account is that a Gramme dynamo was connected by mistake, or by chance, to the output of another one, and began to turn as a motor. Whether it was an accident or a planned demonstration, and who exactly was involved, is told differently by different authors, so it is better read as a tradition than as a documented scene. <!-- verify: Vienna 1873 Gramme machine used as a motor (Hippolyte Fontaine's role, accident versus demonstration), against Bowers or Hospitalier; also the 1833 Lenz reversibility statement -->

The consequence is clear whatever the circumstances. Once dynamos of good efficiency existed, the electric motor became practical, and electricity could carry power over a distance: generate in one place, use it in another. In the 1880s, DC motors drove tramways, then factory machines.

**The machine's anatomy.** The rotating part, the *armature*, carries the windings in which the EMF is induced. The *commutator* is a ring of copper segments on the shaft, one pair per coil, and *brushes* of carbon press on it. As the armature turns, the brushes pass from one segment to the next and reverse the connection of a coil just as its EMF changes sign. Seen from the terminals, the current in the external circuit keeps one direction while the current inside each coil alternates. This is exactly the function the commutator already had in the [[dynamo]].

The stationary part, the *stator*, creates the field. In small machines it can be a permanent magnet. Otherwise it is a *field winding*, and the way it is fed gives the classic families.

- **Separately excited:** the field winding has its own supply. Field and armature current are independent.
- **Shunt:** the field winding is in parallel with the armature, at the same voltage. The field is nearly constant.
- **Series:** the field winding is in series with the armature and carries the armature current. The field grows with the load.
- **Compound:** both a shunt and a series winding, to combine the two behaviours.

**Why it lasted.** For roughly a hundred years, the DC machine was the machine one chose when the speed had to be varied smoothly: rolling mills, mine hoists, cranes, lifts, trams and railway locomotives. The series motor in particular develops a very large torque at standstill, which is what a train wants at start-up. Its weakness is the commutator. Sparking at the brushes, wear, maintenance, and a limit on voltage and power all restrict it. The [[induction-motor]] has no such parts and won most of the fixed-speed uses. From the 1970s, power electronics ([[converters]]) gave the induction and synchronous machines the speed control that only DC had, and the DC machine retreated to small motors and some traction and legacy drives.

## Formalisation

**Generator and motor are the same equations.** The conductors of the armature cut the field. As conductors in motion in a field, they develop an EMF, the effect of the [[faraday-lenz-law]]. When a current flows in them, there is a force on them, the [[lorentz-force-law]], and hence a torque. Both effects are always present; the only question is which one is "driving". Their ratio is set by the same constant, {{sym:machineConstant}}, which depends on the number of conductors, the number of poles and the geometry. For a given machine and a given field flux {{sym:flux}} per pole, the EMF is proportional to the speed {{sym:angularSpeed}}:

:::equation dc-machine-emf

and the torque {{sym:torque}} is proportional to the armature current {{sym:current}}:

:::equation dc-machine-torque

(Many texts write the flux term and the constant together as a single constant {{sym:machineConstant}}{{sym:flux}}, and write the EMF as E; here the EMF is {{sym:emf}}.)

**Power conversion.** Multiply the first by the current and the second by the speed and the same product appears on both sides:

:::equation dc-machine-power

The left side is the electrical power taken from the circuit by the EMF, the right side is the mechanical power given to the shaft, since a torque at a speed is a power ({{eq:rotational-power}}). This is why the machine is lossless in the ideal case: the field does not store or dissipate that power, it only couples one form to the other. As a generator, the product {{sym:emf}} {{sym:current}} is positive when the current leaves the armature in the direction of the EMF, and the shaft supplies the power. As a motor, the current goes against the EMF, the EMF is then a *back-EMF*, and the shaft receives the power.

**The armature circuit.** Seen from the terminals, the armature is a source EMF behind its winding resistance {{sym:resistance}}. Kirchhoff's voltage law ({{eq:kvl}}) around that loop, for a motor with terminal voltage {{sym:voltage}}, reads

$$u = E + R\,i,$$

with $E$ the EMF above. For a generator, the sign of the current is reversed and $u = E - R\,i$.

**Controlling the speed.** Replace the EMF by {{eq:dc-machine-emf}} and solve for the speed:

$$\omega = \frac{u - R\,i}{K\,\Phi}.$$

Two levers follow.

- *Armature voltage.* At a given torque (hence a given current, by {{eq:dc-machine-torque}}), the speed is almost proportional to the voltage. The flux is kept at its rated value, so the machine delivers its rated torque at any speed up to the base speed: constant torque, and power proportional to speed.
- *Field weakening.* Above the base speed the voltage cannot rise any more. Lowering the flux raises the speed, at the price of a lower torque per ampere. With the armature current held at its rated value, torque falls as speed rises and the power stays constant. Typical industrial drives cover a speed range of a few times the base speed this way.

Until power electronics were available, the voltage itself was the difficulty. The classical answer, the Ward Leonard set (1890s), used a motor-generator group whose generator field was varied to feed a DC motor with an adjustable voltage. <!-- checked (fact-check):  Ward Leonard system, date (about 1891) and principle -->

**Starting.** At standstill, the EMF is zero and the current is limited only by {{sym:resistance}}, which is small. A DC motor connected directly to full voltage would draw a very large current, so a starting resistor, or a controlled voltage ramp, is used.

## Toward the grid

The DC machine is the machine of the first central stations, [[pearl-street-1882]], and of the DC networks of the 1880s. In today's grids, nothing in the generation side is DC any more, but the same equations reappear in another form: the d-axis and q-axis model of an AC machine ([[park-transform]]) brings it to the same structure as a DC machine, with a field and an armature, which is the basis of the vector control of modern drives and inverters.

## Problems

:::problem dc-motor-speed

## Sources

- Z. Gramme, patents and communications to the Académie des sciences, 1870–1873.
- A. E. Fitzgerald, C. Kingsley and S. D. Umans, *Electric Machinery*, McGraw-Hill (several editions): the chapter on DC machines.
- B. Bowers, *A History of Electric Light and Power*, Peter Peregrinus, 1982.
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
