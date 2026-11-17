// Lab metadata (no React here, so the content tests can import it).
export interface LabMeta {
  id: string
  title: string
  tier: 'instant' | 'notebook'
  summary: string
  /** Registered equations the lab computes with. */
  uses: string[]
}

export const LABS: LabMeta[] = [
  {
    id: 'charges-field',
    title: 'Charges and their field',
    tier: 'instant',
    summary: 'Drag point charges, watch their field lines, and measure the field with a probe.',
    uses: ['point-charge-field', 'force-on-charge', 'gauss-integral'],
  },
  {
    id: 'falling-magnet',
    title: 'A magnet falling through a copper tube',
    tier: 'instant',
    summary: 'Drop a magnet in a tube and watch the eddy currents brake it to a crawl.',
    uses: ['eddy-drag-coefficient', 'terminal-velocity-linear', 'linear-drag', 'newton-second-law'],
  },
  {
    id: 'rlc-explorer',
    title: 'Ringing and damping in an RLC circuit',
    tier: 'instant',
    summary: 'Change R, L and C and see the step response go from ringing to sluggish.',
    uses: ['rlc-ode', 'rlc-natural-frequency', 'rlc-damping-ratio'],
  },
  {
    id: 'rl-notebook',
    title: 'The RL circuit in Python',
    tier: 'notebook',
    summary: 'Solve the RL equation numerically in your browser and compare with the exact solution.',
    uses: ['rl-ode', 'rl-time-constant', 'rl-step-response'],
  },
  {
    id: 'three-phase-field',
    title: 'The rotating field of three phases',
    tier: 'instant',
    summary: 'Three coils, three currents a third of a period apart: watch the field turn, reverse it, and unbalance it.',
    uses: ['synchronous-speed'],
  },
  {
    id: 'fault-clearing',
    title: 'Clear the fault in time',
    tier: 'instant',
    summary: 'A generator, a three-phase fault and a clearing time: watch the rotor swing back or fall out of step, and the two areas of the equal-area criterion.',
    uses: ['swing-equation-si', 'power-transfer', 'inertia-constant', 'critical-clearing-angle', 'critical-clearing-time'],
  },
  {
    id: 'frequency-event',
    title: 'Lose a power plant',
    tier: 'instant',
    summary: 'A synchronous area loses generation: inertia sets the RoCoF, the governors arrest the fall at the nadir, droop and load self-regulation set where it settles.',
    uses: ['rocof', 'governor-droop', 'power-frequency-characteristic', 'steady-state-frequency-deviation'],
  },
  {
    id: 'pv-curve',
    title: 'Climb the nose curve',
    tier: 'instant',
    summary: 'A load fed through a reactance: raise the load or trip a line and watch the operating point slide to the tip of the P–V curve, and beyond.',
    uses: ['nose-curve', 'maximum-loadability'],
  },
  {
    id: 'power-flow-9bus',
    title: 'Solve a real network four ways',
    tier: 'instant',
    summary: 'The WSCC 9-bus system solved by Gauss–Seidel, Newton–Raphson, fast decoupled and DC power flow: iterations, convergence and the error of the DC approximation.',
    uses: ['power-flow-equations', 'gauss-seidel-power-flow', 'newton-raphson-power-flow', 'fast-decoupled-power-flow', 'dc-power-flow', 'base-impedance'],
  },
  {
    id: 'power-flow-notebook',
    title: 'Newton–Raphson in Python',
    tier: 'notebook',
    summary: 'Build the admittance matrix of the 9-bus system, form the Jacobian and iterate, in editable Python that runs in your browser.',
    uses: ['power-flow-equations', 'newton-raphson-power-flow'],
  },
  {
    id: 'wireless-link',
    title: 'How far can a coil send power?',
    tier: 'instant',
    summary: 'Two resonant coils: change their size, turns, spacing and quality factor, and watch the coupling fall as the cube of the distance and the efficiency follow k·Q.',
    uses: ['loop-inductance', 'coaxial-coils-mutual-inductance', 'coupling-coefficient', 'resonant-link-efficiency'],
  },
]

export const LAB = new Map(LABS.map((l) => [l.id, l]))
