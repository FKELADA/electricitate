// Newton–Raphson power flow of the WSCC 9-bus system in Python (Pyodide), editable.
import { Notebook } from './RlNotebook'

const CODE = `import numpy as np

# WSCC 9-bus system (Anderson & Fouad, 1977), per unit on 100 MVA.
# Registered equations: power-flow-equations, newton-raphson-power-flow
#          from to   r       x       b (total)
branches = [(1, 4, 0.0,    0.0576, 0.0),
            (2, 7, 0.0,    0.0625, 0.0),
            (3, 9, 0.0,    0.0586, 0.0),
            (4, 5, 0.010,  0.085,  0.176),
            (4, 6, 0.017,  0.092,  0.158),
            (5, 7, 0.032,  0.161,  0.306),
            (6, 9, 0.039,  0.170,  0.358),
            (7, 8, 0.0085, 0.072,  0.149),
            (8, 9, 0.0119, 0.1008, 0.209)]
n = 9
Y = np.zeros((n, n), complex)                 # admittance matrix
for f, t, r, x, b in branches:
    f, t = f - 1, t - 1
    y = 1 / complex(r, x)
    Y[f, f] += y + 0.5j * b; Y[t, t] += y + 0.5j * b
    Y[f, t] -= y;            Y[t, f] -= y

P = np.array([0, 1.63, 0.85, 0, -1.25, -0.90, 0, -1.00, 0])   # specified injections
Q = np.array([0, 0,    0,    0, -0.50, -0.30, 0, -0.35, 0])
pv, pq = [1, 2], [3, 4, 5, 6, 7, 8]           # bus 1 (index 0) is the slack
pvpq = pv + pq
Vm = np.array([1.04, 1.025, 1.025] + [1.0] * 6)   # flat start
Va = np.zeros(n)

mismatch_history = []
for it in range(10):
    V = Vm * np.exp(1j * Va)
    I = Y @ V
    S = V * np.conj(I)                        # power-flow-equations
    F = np.r_[S.real[pvpq] - P[pvpq], S.imag[pq] - Q[pq]]
    mismatch_history.append(np.max(np.abs(F)))
    print(f"iteration {it}: largest mismatch {mismatch_history[-1]:.2e} pu")
    if mismatch_history[-1] < 1e-8:
        break
    # Jacobian, polar form: dS/dVa and dS/dVm
    dS_dVa = 1j * np.diag(V) @ np.conj(np.diag(I) - Y @ np.diag(V))
    dS_dVm = np.diag(V) @ np.conj(Y @ np.diag(V / Vm)) + np.conj(np.diag(I)) @ np.diag(V / Vm)
    J = np.block([ [dS_dVa.real[np.ix_(pvpq, pvpq)], dS_dVm.real[np.ix_(pvpq, pq)]],
                  [dS_dVa.imag[np.ix_(pq, pvpq)],   dS_dVm.imag[np.ix_(pq, pq)]]])
    dx = np.linalg.solve(J, F)                # newton-raphson-power-flow
    Va[pvpq] -= dx[:len(pvpq)]
    Vm[pq]   -= dx[len(pvpq):]

for k in range(n):
    print(f"bus {k+1}: {Vm[k]:.4f} pu  {np.degrees(Va[k]):6.2f} deg")
print(f"slack output: {S[0].real*100:.1f} MW, {S[0].imag*100:.1f} Mvar")

plot(range(len(mismatch_history)), np.log10(mismatch_history), "Newton-Raphson")
`

export function PowerFlowNotebook() {
  return (
    <Notebook
      id="power-flow-notebook"
      code={CODE}
      xLabel="iteration"
      yLabel="log₁₀ largest mismatch (pu)"
      note={
        <>
          Python runs in your browser (Pyodide). Try a load of 2.5 times the base case (multiply P and Q of buses 5, 6, 8 and the scheduled P of buses 2 and
          3): Newton–Raphson needs more iterations, then fails when no solution exists. Replace the Jacobian by its value at the first iteration to see
          convergence drop from quadratic to linear.
        </>
      }
    />
  )
}
