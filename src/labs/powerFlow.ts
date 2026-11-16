// Power flow on a small network: Gauss–Seidel, Newton–Raphson (polar), fast decoupled (XB) and DC.
// Implements the registered equations power-flow-equations, gauss-seidel-power-flow, newton-raphson-power-flow,
// fast-decoupled-power-flow and dc-power-flow, in per unit.

export type C = [number, number]
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]]
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]]
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
const conj = (a: C): C => [a[0], -a[1]]
const div = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
const abs = (a: C) => Math.hypot(a[0], a[1])
const polar = (m: number, th: number): C => [m * Math.cos(th), m * Math.sin(th)]

export type BusType = 'slack' | 'PV' | 'PQ'
export interface Bus {
  id: number
  type: BusType
  /** Generation and load, MW and Mvar. */
  pg: number
  pd: number
  qd: number
  /** Voltage set point (slack and PV), pu. */
  vset: number
}
export interface Branch {
  from: number
  to: number
  r: number
  x: number
  /** Total line charging susceptance, pu. */
  b: number
  kind: 'line' | 'transformer'
}
export interface Network {
  name: string
  baseMVA: number
  baseKV: number
  buses: Bus[]
  branches: Branch[]
}

/** WSCC 3-machine, 9-bus system (Anderson and Fouad, 1977), 100 MVA base, 230 kV network. */
export const WSCC9: Network = {
  name: 'WSCC 9-bus',
  baseMVA: 100,
  baseKV: 230,
  buses: [
    { id: 1, type: 'slack', pg: 0, pd: 0, qd: 0, vset: 1.04 },
    { id: 2, type: 'PV', pg: 163, pd: 0, qd: 0, vset: 1.025 },
    { id: 3, type: 'PV', pg: 85, pd: 0, qd: 0, vset: 1.025 },
    { id: 4, type: 'PQ', pg: 0, pd: 0, qd: 0, vset: 1 },
    { id: 5, type: 'PQ', pg: 0, pd: 125, qd: 50, vset: 1 },
    { id: 6, type: 'PQ', pg: 0, pd: 90, qd: 30, vset: 1 },
    { id: 7, type: 'PQ', pg: 0, pd: 0, qd: 0, vset: 1 },
    { id: 8, type: 'PQ', pg: 0, pd: 100, qd: 35, vset: 1 },
    { id: 9, type: 'PQ', pg: 0, pd: 0, qd: 0, vset: 1 },
  ],
  branches: [
    { from: 1, to: 4, r: 0, x: 0.0576, b: 0, kind: 'transformer' },
    { from: 2, to: 7, r: 0, x: 0.0625, b: 0, kind: 'transformer' },
    { from: 3, to: 9, r: 0, x: 0.0586, b: 0, kind: 'transformer' },
    { from: 4, to: 5, r: 0.01, x: 0.085, b: 0.176, kind: 'line' },
    { from: 4, to: 6, r: 0.017, x: 0.092, b: 0.158, kind: 'line' },
    { from: 5, to: 7, r: 0.032, x: 0.161, b: 0.306, kind: 'line' },
    { from: 6, to: 9, r: 0.039, x: 0.17, b: 0.358, kind: 'line' },
    { from: 7, to: 8, r: 0.0085, x: 0.072, b: 0.149, kind: 'line' },
    { from: 8, to: 9, r: 0.0119, x: 0.1008, b: 0.209, kind: 'line' },
  ],
}

export function admittanceMatrix(net: Network): C[][] {
  const n = net.buses.length
  const Y: C[][] = Array.from({ length: n }, () => Array.from({ length: n }, (): C => [0, 0]))
  for (const br of net.branches) {
    const f = br.from - 1
    const t = br.to - 1
    const y = div([1, 0], [br.r, br.x])
    const sh: C = [0, br.b / 2]
    Y[f][f] = add(add(Y[f][f], y), sh)
    Y[t][t] = add(add(Y[t][t], y), sh)
    Y[f][t] = sub(Y[f][t], y)
    Y[t][f] = sub(Y[t][f], y)
  }
  return Y
}

/** Injected complex power at every bus (power-flow-equations). */
export function injections(Y: C[][], V: C[]): C[] {
  return V.map((vk, k) => {
    let I: C = [0, 0]
    for (let m = 0; m < V.length; m++) I = add(I, mul(Y[k][m], V[m]))
    return mul(vk, conj(I))
  })
}

function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c]
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  const x = Array.from({ length: n }, () => 0)
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n]
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]
    x[r] = s / M[r][r]
  }
  return x
}

export interface PfResult {
  method: string
  V: C[]
  /** Largest power mismatch (pu) after each iteration, starting with the flat start. */
  history: number[]
  iterations: number
  converged: boolean
}

function setup(net: Network) {
  const Y = admittanceMatrix(net)
  const Ssp: C[] = net.buses.map((b) => [(b.pg - b.pd) / net.baseMVA, -b.qd / net.baseMVA])
  const pv = net.buses.flatMap((b, i) => (b.type === 'PV' ? [i] : []))
  const pq = net.buses.flatMap((b, i) => (b.type === 'PQ' ? [i] : []))
  const pvpq = [...pv, ...pq]
  const flat = (): C[] => net.buses.map((b) => [b.type === 'PQ' ? 1 : b.vset, 0])
  const mismatch = (V: C[]) => {
    const S = injections(Y, V)
    let m = 0
    for (const i of pvpq) m = Math.max(m, Math.abs(S[i][0] - Ssp[i][0]))
    for (const i of pq) m = Math.max(m, Math.abs(S[i][1] - Ssp[i][1]))
    return m
  }
  return { Y, Ssp, pv, pq, pvpq, flat, mismatch }
}

/** Gauss–Seidel with an acceleration factor (gauss-seidel-power-flow). */
export function gaussSeidel(net: Network, accel = 1.6, tol = 1e-6, maxIt = 2000): PfResult {
  const { Y, Ssp, pvpq, flat, mismatch } = setup(net)
  const V = flat()
  const history = [mismatch(V)]
  let it = 0
  while (history[history.length - 1] > tol && it < maxIt) {
    it++
    for (const k of pvpq) {
      let sum: C = [0, 0]
      for (let m = 0; m < V.length; m++) if (m !== k) sum = add(sum, mul(Y[k][m], V[m]))
      let q = Ssp[k][1]
      if (net.buses[k].type === 'PV') q = mul(V[k], conj(add(sum, mul(Y[k][k], V[k]))))[1]
      const vNew = div(sub(div([Ssp[k][0], -q], conj(V[k])), sum), Y[k][k])
      if (net.buses[k].type === 'PV') {
        V[k] = polar(net.buses[k].vset, Math.atan2(vNew[1], vNew[0]))
      } else {
        V[k] = add(V[k], mul([accel, 0], sub(vNew, V[k])))
      }
    }
    history.push(mismatch(V))
  }
  return { method: 'Gauss–Seidel', V, history, iterations: it, converged: history[history.length - 1] <= tol }
}

/** Newton–Raphson in polar form (newton-raphson-power-flow). */
export function newtonRaphson(net: Network, tol = 1e-6, maxIt = 20): PfResult {
  const { Y, Ssp, pq, pvpq, flat, mismatch } = setup(net)
  const V = flat()
  const n = V.length
  const history = [mismatch(V)]
  let it = 0
  while (history[history.length - 1] > tol && it < maxIt) {
    it++
    const I = V.map((_, k) => {
      let s: C = [0, 0]
      for (let m = 0; m < n; m++) s = add(s, mul(Y[k][m], V[m]))
      return s
    })
    const Vn = V.map((v) => div(v, [abs(v), 0]))
    // dS/dθ = j diag(V) conj(diag(I) − Y diag(V)),  dS/d|V| = diag(V) conj(Y diag(Vn)) + conj(diag(I)) diag(Vn)
    const dTh: C[][] = []
    const dVm: C[][] = []
    for (let k = 0; k < n; k++) {
      dTh.push([])
      dVm.push([])
      for (let m = 0; m < n; m++) {
        const a = sub(k === m ? I[k] : [0, 0], mul(Y[k][m], V[m]))
        dTh[k].push(mul([0, 1], mul(V[k], conj(a))))
        const b = mul(V[k], conj(mul(Y[k][m], Vn[m])))
        dVm[k].push(k === m ? add(b, mul(conj(I[k]), Vn[k])) : b)
      }
    }
    const J: number[][] = []
    for (const k of pvpq) J.push([...pvpq.map((m) => dTh[k][m][0]), ...pq.map((m) => dVm[k][m][0])])
    for (const k of pq) J.push([...pvpq.map((m) => dTh[k][m][1]), ...pq.map((m) => dVm[k][m][1])])
    const S = injections(Y, V)
    const F = [...pvpq.map((k) => S[k][0] - Ssp[k][0]), ...pq.map((k) => S[k][1] - Ssp[k][1])]
    const dx = solveLinear(J, F)
    pvpq.forEach((k, i) => {
      V[k] = polar(abs(V[k]), Math.atan2(V[k][1], V[k][0]) - dx[i])
    })
    pq.forEach((k, i) => {
      V[k] = polar(abs(V[k]) - dx[pvpq.length + i], Math.atan2(V[k][1], V[k][0]))
    })
    history.push(mismatch(V))
  }
  return { method: 'Newton–Raphson', V, history, iterations: it, converged: history[history.length - 1] <= tol }
}

/** Fast decoupled, XB version (fast-decoupled-power-flow). One iteration = one P–θ and one Q–U half-step. */
export function fastDecoupled(net: Network, tol = 1e-6, maxIt = 100): PfResult {
  const { Y, Ssp, pq, pvpq, flat, mismatch } = setup(net)
  const V = flat()
  const n = V.length
  const Bp: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  for (const br of net.branches) {
    const f = br.from - 1
    const t = br.to - 1
    Bp[f][f] += 1 / br.x
    Bp[t][t] += 1 / br.x
    Bp[f][t] -= 1 / br.x
    Bp[t][f] -= 1 / br.x
  }
  const B1 = pvpq.map((k) => pvpq.map((m) => Bp[k][m]))
  const B2 = pq.map((k) => pq.map((m) => -Y[k][m][1]))
  const history = [mismatch(V)]
  let it = 0
  while (history[history.length - 1] > tol && it < maxIt) {
    it++
    let S = injections(Y, V)
    const dth = solveLinear(B1, pvpq.map((k) => (Ssp[k][0] - S[k][0]) / abs(V[k])))
    pvpq.forEach((k, i) => (V[k] = polar(abs(V[k]), Math.atan2(V[k][1], V[k][0]) + dth[i])))
    S = injections(Y, V)
    const dv = solveLinear(B2, pq.map((k) => (Ssp[k][1] - S[k][1]) / abs(V[k])))
    pq.forEach((k, i) => (V[k] = polar(abs(V[k]) + dv[i], Math.atan2(V[k][1], V[k][0]))))
    history.push(mismatch(V))
  }
  return { method: 'Fast decoupled', V, history, iterations: it, converged: history[history.length - 1] <= tol }
}

/** DC power flow: one linear solve of B θ = P (dc-power-flow written at every bus). Magnitudes are 1 pu. */
export function dcPowerFlow(net: Network): PfResult {
  const { Ssp, pvpq, flat } = setup(net)
  const n = net.buses.length
  const Bp: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  for (const br of net.branches) {
    const f = br.from - 1
    const t = br.to - 1
    Bp[f][f] += 1 / br.x
    Bp[t][t] += 1 / br.x
    Bp[f][t] -= 1 / br.x
    Bp[t][f] -= 1 / br.x
  }
  const th = solveLinear(
    pvpq.map((k) => pvpq.map((m) => Bp[k][m])),
    pvpq.map((k) => Ssp[k][0]),
  )
  const V = flat().map((): C => [1, 0])
  pvpq.forEach((k, i) => (V[k] = polar(1, th[i])))
  return { method: 'DC', V, history: [], iterations: 1, converged: true }
}

/** Active power leaving bus `from` on a branch, from an AC solution (pu). */
export function branchFlow(br: Branch, V: C[]): number {
  const f = br.from - 1
  const t = br.to - 1
  const y = div([1, 0], [br.r, br.x])
  const I = add(mul(y, sub(V[f], V[t])), mul([0, br.b / 2], V[f]))
  return mul(V[f], conj(I))[0]
}

export const angleOf = (v: C) => Math.atan2(v[1], v[0])
export const magnitudeOf = abs
