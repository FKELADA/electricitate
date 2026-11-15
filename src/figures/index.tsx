import type { ComponentType } from 'react'
import { FluxThroughSurface } from './FluxThroughSurface'
import {
  BarMagnetField,
  CoilFluxLinkage,
  DipoleRing,
  FallingMagnetEddy,
  FaradayDisc,
  FaradayRing,
  MagnetIntoCoil,
  RlcCircuit,
  RlCircuit,
  SlidingBar,
} from './schematics'

/** Drawn figures, by component id (referenced from content/figures/*.yaml). */
export const FIGURE_COMPONENTS: Record<string, ComponentType> = {
  BarMagnetField,
  FluxThroughSurface,
  FaradayRing,
  MagnetIntoCoil,
  FaradayDisc,
  SlidingBar,
  RlCircuit,
  RlcCircuit,
  FallingMagnetEddy,
  CoilFluxLinkage,
  DipoleRing,
}
