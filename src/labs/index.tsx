import type { ComponentType } from 'react'
import { ChargesField } from './ChargesField'
import { FallingMagnet } from './FallingMagnet'
import { FaultClearing } from './FaultClearing'
import { RlcExplorer } from './RlcExplorer'
import { RlNotebook } from './RlNotebook'
import { ThreePhaseField } from './ThreePhaseField'

export const LAB_COMPONENTS: Record<string, ComponentType> = {
  'charges-field': ChargesField,
  'falling-magnet': FallingMagnet,
  'rlc-explorer': RlcExplorer,
  'rl-notebook': RlNotebook,
  'three-phase-field': ThreePhaseField,
  'fault-clearing': FaultClearing,
}

export function Lab({ id }: { id: string }) {
  const C = LAB_COMPONENTS[id]
  return C ? <C /> : <div className="broken">Unknown lab {id}</div>
}
