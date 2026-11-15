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
]

export const LAB = new Map(LABS.map((l) => [l.id, l]))
