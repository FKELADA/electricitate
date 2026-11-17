---
title: Quantum computing and the grid
type: method
part: future
summary: "Quantum computers could, in principle, speed up some of the calculations a grid operator needs, and they would break the cryptography that protects its communications. So far only small test cases have been run, and no advantage for a grid problem has been shown."
prerequisites: [power-flow]
links:
  - { to: power-flow, type: related, note: the linear systems inside Newton-Raphson are a target of quantum algorithms }
  - { to: ai-for-power-systems, type: related, note: the other family of methods promised for the same bottlenecks }
  - { to: digital-twins, type: related, note: a twin that must run faster than real time }
  - { to: grid-cybersecurity, type: related, note: quantum computers threaten today's public-key cryptography }
equations: [dc-power-flow, newton-raphson-power-flow]
---

## Story

**A different kind of machine.** A classical computer stores bits, each 0 or 1. A quantum computer stores *qubits*, physical systems (a superconducting circuit, a trapped ion, a photon) that can be prepared in a combination of the two states. The idea of building a computer from quantum systems goes back to Richard Feynman and others in the early 1980s, as a way to simulate quantum physics, which classical machines handle badly. <!-- verify: Feynman 1981 lecture "Simulating physics with computers"; Manin 1980, Benioff 1980 --> It became a field of computer science in 1994, when Peter Shor showed an algorithm that factors large integers in a time that grows only polynomially with their size, while the best known classical methods need far more. <!-- verify: Shor 1994, "Algorithms for quantum computation: discrete logarithms and factoring", FOCS --> Since then, the effort has been to build machines large and accurate enough to run such algorithms.

**Why a power engineer should care.** For two reasons that point in opposite directions. Some computations of grid operation are costly, and quantum algorithms are proposed for them. And a large quantum computer would break the public-key cryptography that protects the communications of the grid. The first is a possibility that has not been demonstrated; the second is a risk with a known remedy, which has to be carried out in advance.

## Formalisation

**Qubits and superposition.** One qubit is described by two complex numbers, called amplitudes, one for each of the states 0 and 1; the squares of their magnitudes are the probabilities of the two outcomes of a measurement and sum to 1. For $n$ qubits there are $2^n$ amplitudes, one for each string of $n$ bits. With 50 qubits that is about $10^{15}$ amplitudes, more than a classical computer can store in a naive way. This is where the promise comes from. <!-- verify: 2^50 is about 1.1e15 -->

**The catch.** A measurement of the $n$ qubits returns only $n$ bits, a single string chosen at random with the probabilities given by the amplitudes, and it destroys the superposition. A quantum algorithm does not try every answer and read the best one. It manipulates the amplitudes with a sequence of operations so that interference makes the wanted answers likely and the others unlikely, and then it measures. This works only for problems that have a suitable structure, and few are known. In addition, present machines are noisy: qubits lose their state in microseconds to seconds, and the operations are imperfect. Error correction, which uses many physical qubits to protect one logical qubit, needs numbers well beyond the hundreds to few thousands of qubits that exist today. <!-- verify: state of the art in qubit numbers and error rates as of the date of writing; avoid naming a record unless confirmed -->

## Where the grid is hard

**Unit commitment.** The operator must choose which generators to start for the next day, hour by hour, at least cost, with minimum up and down times, ramp limits and network constraints. Each on-or-off decision is an integer variable, so this is a mixed-integer program, and the number of combinations grows exponentially with the number of units. Classical solvers handle national-size problems in practice, using branch-and-bound and decomposition, but time limits are a real constraint, and uncertainty from wind and sun makes the problem larger.

**Contingency analysis.** To operate securely, the operator must check that the loss of any single element, or of several, leaves the grid within its limits. A large grid has thousands of elements, and multiple outages grow combinatorially. Each case needs a power flow, which is why the screening is done with fast approximations such as the DC power flow:

:::equation dc-power-flow

**Linear systems inside power flow.** The Newton-Raphson method for the AC power flow ([[power-flow]]) repeats an update at each iteration:

:::equation newton-raphson-power-flow

The step in this equation requires solving a linear system whose matrix is the Jacobian, with one row and one column per unknown, so thousands to hundreds of thousands. The Jacobian is sparse, because each bus is connected to a few others, and classical sparse solvers use that structure well. The cost of one solve is moderate, but the operator needs many: for each contingency, each scenario of renewable output, each time step, each iteration. Faster solutions would help in the planning studies and in [[digital-twins]] that must run faster than real time.

:::figure fig-quantum-workflow

## Quantum algorithms proposed

**Linear systems: HHL.** In 2009 Aram Harrow, Avinatan Hassidim and Seth Lloyd gave a quantum algorithm for solving a linear system, $A x = b$, whose cost grows only with the logarithm of the size $n$, against a polynomial in $n$ for classical methods. <!-- verify: Harrow, Hassidim, Lloyd, "Quantum algorithm for linear systems of equations", Physical Review Letters 103, 150502 (2009) --> It looks like a direct match for the step of the Newton-Raphson iteration. The caveats are serious, and they are well known:

- **Loading the data.** The vector $b$ must be prepared as a quantum state. In general this costs time that can cancel the gain, unless the data have a special structure or come from another quantum process.
- **Reading the answer.** The result is a quantum state that holds the solution in its amplitudes. A measurement gives only a sample, and to read all $n$ components one repeats the algorithm about $n$ times, which loses the gain. The algorithm is useful if one wants a property of the solution, such as a weighted sum, not the whole solution. A power flow needs the whole solution, voltages at every bus.
- **Conditioning.** The cost grows with the condition number of the matrix, a measure of how close it is to singular. Power flow Jacobians become ill-conditioned near the limit of voltage stability ([[voltage-stability]]), exactly where accurate solutions matter.
- **Sparsity.** Classical algorithms are also fast for sparse systems, and some quantum-inspired classical algorithms have removed part of the gain claimed for certain problems. <!-- verify: Tang 2018 dequantisation of the recommendation systems algorithm and later results; state only what is confirmed for linear systems -->

So HHL is a proof that a quantum speed-up exists for a class of problems. Whether the problems of power flow are in that class is an open question.

**Combinatorial problems: QUBO and QAOA.** Unit commitment and other discrete problems can be written as a *quadratic unconstrained binary optimisation* (QUBO): find the string of bits that minimises a quadratic function. Two approaches target this form. *Quantum annealers*, sold by D-Wave, are special-purpose machines that look for low-energy states of a spin model. *Gate-based* machines run the Quantum Approximate Optimization Algorithm (QAOA) of Farhi, Goldstone and Gutmann, 2014, which alternates two operations with parameters tuned by a classical optimiser. <!-- verify: Farhi, Goldstone, Gutmann, "A Quantum Approximate Optimization Algorithm", arXiv 1411.4028, 2014 --> Constraints of real problems (power balance, ramps) have to be added as penalty terms, which makes the problem larger and harder to tune.

**What has been run.** Published studies of power-system problems on quantum hardware or simulators, such as small unit commitment problems with a handful of generators, DC or AC power flow of grids of a few buses, and fault detection, have been limited to test cases of a few to a few dozen variables. <!-- verify: representative published studies with sizes; for example unit commitment on a quantum annealer with up to about 10 units; name them only if confirmed --> On these, a classical solver gives the exact answer in milliseconds. No published study known to the author of this page has shown a quantum machine solving a grid problem faster or better than the best classical method. <!-- verify: no demonstrated quantum advantage for a power-system problem as of the date of writing; check recent reviews --> The results are demonstrations of the formulation, not of an advantage.

**The hybrid workflow.** Near-term machines are used with a classical computer that does most of the work. The classical side prepares the problem, chooses the parameters, sends a short circuit to the quantum processor, receives samples, updates the parameters and repeats. Anything that is big in the grid, such as the full network model, stays classical. The figure above shows the loop. The cost of the repeated calls and of the noise often outweighs the benefit.

## The other side: cryptography

**What Shor's algorithm breaks.** The public-key schemes in use today, RSA, and Diffie-Hellman and elliptic-curve cryptography, rely on the difficulty of factoring or of the discrete logarithm. Shor's algorithm solves both in polynomial time on a quantum computer large enough. Such a computer would need thousands of logical qubits, so possibly millions of physical ones, and does not exist now. <!-- verify: resource estimates for breaking RSA-2048, for example Gidney and Ekera 2019 (about 20 million physical qubits, 8 hours), Gidney 2025 (under a million); give only a confirmed range --> Its arrival date is uncertain.

**Why it matters now.** Equipment installed in a substation today may stay for 30 to 40 years. Secure communications between control centres and substations, firmware signing for inverters and relays, and the certificates of the protocols that [[grid-cybersecurity]] describes all depend on public-key cryptography. An adversary can also record encrypted traffic today and decrypt it later, a strategy called *harvest now, decrypt later*, which matters for data that must stay secret for years. Symmetric ciphers such as AES are less affected, and a larger key size is a sufficient answer to the known quantum attack. <!-- verify: Grover's algorithm gives a quadratic speed-up against symmetric keys, so 256-bit keys remain adequate -->

**Post-quantum cryptography.** The response is to use algorithms thought to resist both classical and quantum computers. After a public competition begun in 2016, the US National Institute of Standards and Technology (NIST) published its first three standards in August 2024: ML-KEM for key establishment, and ML-DSA and SLH-DSA for digital signatures. <!-- verify: NIST FIPS 203, 204, 205, published 13 August 2024; competition launched 2016 --> Migration in utilities is slow for the reasons that make everything slow there: long equipment lifetimes, constrained devices with little memory, protocols with fixed message sizes, and certification. The practical advice in public guidance is to inventory what uses public-key cryptography and to design new equipment to be updatable. <!-- verify: guidance from NIST, ENISA, or national agencies, with titles and dates -->

## Outlook

**Real today:** quantum hardware with tens to a few hundred noisy qubits, small demonstrations on grid test cases, and standardised post-quantum cryptography.

**Plausible:** useful quantum speed-ups for specific subroutines, such as the simulation of quantum materials for batteries and devices, and for certain optimisation problems, if error-corrected machines of sufficient size are built. Whether grid problems are among them is open.

**Speculative:** quantum computers that give the operator a faster power flow or unit commitment than the best classical solvers on grids of real size. There is no evidence for it now, and classical solvers and the methods of [[ai-for-power-systems]] keep improving, so the bar moves.

The sober course for a grid operator is to do the second part first: plan the migration of cryptography, which has a known remedy, and to follow the first part with attention but without waiting for it.

## Sources

- R. P. Feynman, "Simulating physics with computers", *International Journal of Theoretical Physics*, 1982. <!-- verify: year and volume -->
- P. W. Shor, "Algorithms for quantum computation: discrete logarithms and factoring", *Proceedings of the 35th Annual Symposium on Foundations of Computer Science*, 1994. <!-- verify -->
- A. W. Harrow, A. Hassidim, S. Lloyd, "Quantum algorithm for linear systems of equations", *Physical Review Letters*, 2009. <!-- verify -->
- E. Farhi, J. Goldstone, S. Gutmann, "A quantum approximate optimization algorithm", arXiv:1411.4028, 2014. <!-- verify -->
- S. Aaronson, "Read the fine print", *Nature Physics*, 2015, on the caveats of quantum machine learning and HHL. <!-- verify: title, journal and year -->
- NIST, *FIPS 203, 204 and 205*, August 2024. <!-- verify -->
- M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information*, Cambridge University Press, 2000.
- A. J. Wood, B. F. Wollenberg, G. B. Sheblé, *Power Generation, Operation, and Control*, 3rd ed., Wiley, 2013.
