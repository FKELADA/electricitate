import type { ComponentType } from 'react'
import { ChargesField } from './ChargesField'
import { FallingMagnet } from './FallingMagnet'
import { FaultClearing } from './FaultClearing'
import { FrequencyEvent } from './FrequencyEvent'
import { PvCurve } from './PvCurve'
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
  'frequency-event': FrequencyEvent,
  'pv-curve': PvCurve,
}

export function Lab({ id }: { id: string }) {
  const C = LAB_COMPONENTS[id]
  return C ? <C /> : <div className="broken">Unknown lab {id}</div>
}
