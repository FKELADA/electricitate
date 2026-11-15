---
title: The rotating magnetic field
type: concept
part: electrification
year: 1888
summary: Three coils, three currents shifted by a third of a period, and a magnetic field that turns without any moving part.
prerequisites: [faraday-lenz-law]
links:
  - { to: faraday-lenz-law, type: derives-from, note: the induced currents that make it useful }
  - { to: phasors, type: derives-from, note: currents shifted in time }
  - { to: three-phase-systems, type: related, note: the supply that creates it }
  - { to: induction-motor, type: prerequisite-for }
  - { to: synchronous-machine, type: prerequisite-for }
equations: [synchronous-speed]
labs: [three-phase-field]
---

## Story

**A field that turns with nothing moving.** A permanent magnet on a shaft makes a rotating field, but it needs a motor to turn it. In the 1880s two engineers noticed that one can get the same effect with no moving part at all: only coils, fixed in space, and currents that are out of step with each other.

The idea is simple. Put two or three coils around a common centre, with their axes at different angles. Feed them with alternating currents whose peaks do not arrive at the same moment. While one coil's field is fading, another's is growing, and the sum of the fields points in a direction that moves round the circle.

**Two names, one idea.** The Italian physicist Galileo Ferraris, in Turin, studied rotating fields with two coils at right angles and published his results in 1888, after experiments dating from about 1885 <!-- verify: Ferraris' experiments around 1885, lecture to the Turin Academy of Sciences in March 1888; check dates and the two-phase (not three-phase) nature of his set-up -->. The Serbian-American inventor Nikola Tesla filed patents for polyphase motors working on the same principle in 1887, granted in 1888, and presented them to American engineers that year <!-- verify: Tesla's US patents filed October 1887 and granted May 1888, and his AIEE paper of May 1888 -->. The two men appear to have reached the idea independently, and historians still discuss who deserves the priority. Ferraris himself, as far as the record shows, saw his work as a laboratory demonstration and not as a basis for a motor <!-- verify: Ferraris' own view of the practical value of his experiment -->. Tesla and the companies that took up his patents made the motor, which is the subject of [[induction-motor]].

Three coils at 120° became the standard because [[three-phase-systems|three-phase]] supply, which was being developed at the same time, gives exactly this: three currents, each shifted by a third of a period from the next.

:::figure rotating-field-fig

The figure shows the three fixed axes and the resulting field vector at successive instants. The coils do not move. Only the sum of their fields does.

## Formalisation

Take three identical coils whose axes are at 0°, 120° and 240° in the plane. Each carries one current of a three-phase set, with the same peak and the same frequency {{sym:frequency}} but shifted by a third of a period. Each coil makes a field along its own axis, proportional to its current, so with the peak value {{sym:Bpeak}} and {{sym:angularSpeed}} = 2π{{sym:frequency}}:

$$B_a = \hat B\cos\omega t,\qquad B_b = \hat B\cos(\omega t - 120^\circ),\qquad B_c = \hat B\cos(\omega t - 240^\circ).$$

Each field alone only pulsates along a fixed line. Their sum does something else.

:::proof The three pulsating fields add up to a rotating one
Resolve each field into components along $x$ (the axis at 0°) and $y$ (at 90°). The coil $b$ points at 120°, so its components are $B_b\cos 120^\circ = -\tfrac12 B_b$ and $B_b\sin 120^\circ = \tfrac{\sqrt3}{2}B_b$. Coil $c$ points at 240°: $-\tfrac12 B_c$ and $-\tfrac{\sqrt3}{2}B_c$.

The $x$ component is

$$B_x = \hat B\Big[\cos\omega t - \tfrac12\cos(\omega t-120^\circ) - \tfrac12\cos(\omega t-240^\circ)\Big].$$

Since $\cos(\omega t-120^\circ)+\cos(\omega t-240^\circ) = 2\cos(\omega t-180^\circ)\cos 60^\circ = -\cos\omega t$, this becomes

$$B_x = \hat B\Big[\cos\omega t + \tfrac12\cos\omega t\Big] = \tfrac32\hat B\cos\omega t.$$

The $y$ component is

$$B_y = \tfrac{\sqrt3}{2}\hat B\big[\cos(\omega t-120^\circ) - \cos(\omega t-240^\circ)\big].$$

Using $\cos A - \cos B = -2\sin\frac{A+B}{2}\sin\frac{A-B}{2}$, the bracket equals $-2\sin(\omega t-180^\circ)\sin 60^\circ = \sqrt3\sin\omega t$, so

$$B_y = \tfrac32\hat B\sin\omega t.$$

The vector $(B_x, B_y) = \tfrac32\hat B(\cos\omega t, \sin\omega t)$ has a constant length $\tfrac32\hat B$ and points in the direction $\omega t$: it turns at the angular speed $\omega$, counter-clockwise for this order of phases.
:::

So the total field has a constant magnitude, three halves of one coil's peak, and turns at the supply frequency. Swapping any two of the three currents reverses the direction of rotation: this is how a three-phase motor is reversed.

**More poles, slower field.** The winding above has one north and one south pole, that is one pole pair. A winding arranged with {{sym:polePairs}} pole pairs repeats its pattern {{sym:polePairs}} times round the circumference, and the field advances by one pole pair per electrical period. Most machine textbooks write $p$ for the number of pole pairs. Here $p$ is power, so the pole pairs are {{sym:polePairs}}. The field then turns at the synchronous speed:

:::equation synchronous-speed

With {{sym:frequency}} in hertz this gives revolutions per second. At 50 Hz, one pole pair gives 50 rev/s (3000 rev/min), two pole pairs 25 rev/s (1500 rev/min), and so on.

The speed of a rotating field is set by the frequency of the grid and the construction of the winding, and by nothing else. That property is the reason a motor connected to a large grid runs at a speed tied to the grid frequency, and it is the starting point for [[induction-motor|induction]] and [[synchronous-machine|synchronous]] machines.

## Lab

:::lab three-phase-field

## Toward the grid

Every large generator in a power station is, in effect, the rotating field run backwards: a turning magnetic field, set by the speed of the turbine, induces three phase voltages in fixed stator windings ([[synchronous-machine]]). The grid frequency is therefore the electrical image of those speeds, and all synchronous machines on the network share it.

## Sources

- G. Ferraris, "Rotazioni elettrodinamiche prodotte per mezzo di correnti alternate", *Atti della Reale Accademia delle Scienze di Torino* 23 (1888). <!-- verify: exact title, volume and year -->
- N. Tesla, "A new system of alternate current motors and transformers", *Transactions of the AIEE* 5 (1888). <!-- verify: exact title and volume -->
- T. P. Hughes, *Networks of Power: Electrification in Western Society, 1880–1930*, Johns Hopkins University Press, 1983.
