// Filters and legend shared by every graph view (the constellation and each part's map).
import { useMemo, useState } from 'react'
import { EDGE_FAMILY, FAMILY_LABEL, type GEdge, type GNode, type NodeKind } from '../lib/graph'

export const KIND_LABEL: Record<NodeKind, string> = { page: 'Written pages', planned: 'Planned pages', equation: 'Equations', problem: 'Problems' }

const ALL_FAMILIES = Object.keys(FAMILY_LABEL)

export function toggled<T>(set: Set<T>, v: T): Set<T> {
  const n = new Set(set)
  if (n.has(v)) n.delete(v)
  else n.add(v)
  return n
}

/** Which kinds of nodes and which families of relations are shown, and the graph they leave. */
export function useGraphFilters(nodes: GNode[], edges: GEdge[], initialKinds: NodeKind[] = ['page', 'planned', 'equation']) {
  const [kinds, setKinds] = useState<Set<NodeKind>>(new Set(initialKinds))
  const [families, setFamilies] = useState<Set<string>>(new Set(ALL_FAMILIES))
  const filtered = useMemo(() => {
    const kept = nodes.filter((n) => kinds.has(n.kind))
    const ids = new Set(kept.map((n) => n.id))
    return { nodes: kept, edges: edges.filter((e) => ids.has(e.source) && ids.has(e.target) && families.has(EDGE_FAMILY[e.type])) }
  }, [nodes, edges, kinds, families])
  return { kinds, setKinds, families, setFamilies, ...filtered }
}

export function KindFilter({ kinds, setKinds, children }: { kinds: Set<NodeKind>; setKinds: (s: Set<NodeKind>) => void; children?: React.ReactNode }) {
  return (
    <fieldset>
      <legend>Show</legend>
      {(Object.keys(KIND_LABEL) as NodeKind[]).map((k) => (
        <label key={k} className="check">
          <input type="checkbox" checked={kinds.has(k)} onChange={() => setKinds(toggled(kinds, k))} /> <i className={`legend-shape kind-${k}`} /> {KIND_LABEL[k]}
        </label>
      ))}
      {children}
    </fieldset>
  )
}

export function RelationFilter({ families, setFamilies }: { families: Set<string>; setFamilies: (s: Set<string>) => void }) {
  return (
    <fieldset>
      <legend>Relations</legend>
      {Object.entries(FAMILY_LABEL).map(([f, label]) => (
        <label key={f} className="check">
          <input type="checkbox" checked={families.has(f)} onChange={() => setFamilies(toggled(families, f))} /> <i className={`legend-line fam-${f}`} /> {label}
        </label>
      ))}
    </fieldset>
  )
}
