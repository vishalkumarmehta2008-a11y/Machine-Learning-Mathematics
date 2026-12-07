import type { DayModule } from '../types/notes';

export const day41Module: DayModule = {
  dayNumber: 41,
  title: 'Markov Chains, Transition Kernels & Ergodicity: Chapman-Kolmogorov, Detailed Balance & DDPM Forward Noising',
  shortLabel: 'Markov Chains & DDPM Forward Kernels',
  mlApplication:
    'Powers Denoising Diffusion Probabilistic Models (DDPM forward Markov chains), MCMC posterior samplers, PageRank / Graph Random Walks, and reinforcement learning MDP transition dynamics.',
  topics: [
    {
      id: 'd41t1',
      dayNumber: 41,
      topicNumber: 1,
      title: 'Markov Property & Row-Stochastic Transition Kernels P_ij = P(X_{t+1}=j | X_t=i)',
      subtitle: 'Memoryless Conditional Independence & Probability-Conserving Row-Stochastic Pushforward μ^{(1)} = μ^{(0)}P',
      definition:
        'A discrete-time stochastic process $(X_t)_{t\\ge 0}$ satisfies the **First-Order Markov Property** if the future depends on the past only through the present state: $P(X_{t+1}=j \\mid X_t=i, X_{t-1},\\dots,X_0) = P(X_{t+1}=j \\mid X_t=i) = P_{ij}$. Its transition matrix $P \\in [0,1]^{S\\times S}$ is **row-stochastic** ($P_{ij} \\ge 0$ and $\\sum_{j=1}^S P_{ij} = 1$ for every row $i$, equivalently $P\\mathbf{1} = \\mathbf{1}$), evolving state distributions via row-vector pushforward $\\mu^{(t+1)} = \\mu^{(t)} P$.',
      roleInML:
        'Models token-to-token transitions, MDP environment dynamics $P(s\'\\mid s,a)$, graph random walks, and step-by-step corruption kernels in diffusion models.',
      mathWorking: {
        mainFormulaLatex:
          'P(X_{t+1}=j \\mid X_{0:t}) = P_{X_t, j},\\qquad \\sum_{j=1}^S P_{ij} = 1,\\qquad \\mu^{(1)}_j = \\sum_{i=1}^S \\mu^{(0)}_i P_{ij}',
        clickableTerms: [
          { id: 'd41t1-term-row', latex: '\\sum_j P_{ij} = 1', label: 'Row-Stochastic Mass Conservation' },
          { id: 'd41t1-term-push', latex: '\\mu^{(1)} = \\mu^{(0)} P', label: 'One-Step Marginal Pushforward' },
        ],
        explanationSteps: [
          'Verify {{d41t1-term-row|row-stochastic normalization P·1 = 1|Formula-Defined}} across the 5-state reversible transition kernel and inspect initial state vector $\\mu^{(0)}$.',
          'Push $\\mu^{(0)}$ forward by one Markov step via {{d41t1-term-push|matrix-vector product μ^(1) = μ^(0) P|Formula-Defined}} and observe Shannon entropy rise from `1.18150` to `1.57986` nats.',
        ],
      },
      visual: {
        kind: 'd41t1_markov_kernel_3d',
        title: 'One-Step Markov Distribution Pushforward μ⁽¹⁾ = μ⁽⁰⁾P & Mass Conservation',
        caption:
          'Adjust initial state-1 concentration p₀ to watch the row-stochastic transition kernel P redistribute probability mass across all 5 states while preserving total mass = 1.00000.',
        is3D: false,
        controls: [
          { id: 'p0', label: 'Initial State s₁ Mass p₀', min: 0.10, max: 0.90, step: 0.05, defaultValue: 0.55 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Row-Stochastic Conservation & 1-Step Marginal Pushforward μ^(1) = μ^(0)P',
        problemStatement:
          'Given $4 \\times 5$ matrix $M$ storing rows $s_1, s_2, s_3$ of a 5-state reversible Markov kernel $P$ (with $P_{4\\cdot} = [0.0625, 0.1750, 0.2125, 0.5375, 0.0125]$ and $P_{5\\cdot} = [0.60, 0.10, 0.10, 0.10, 0.10]$) and initial distribution $\\mu^{(0)} = [0.55, 0.25, 0.12, 0.05, 0.03]$ in Row 4, verify row-stochastic conservation and compute $\\mu^{(1)} = \\mu^{(0)} P$.',
        matrices: [
          {
            id: 'd41t1-mat-M',
            symbol: 'M',
            label: 'Markov Kernel Rows s₁–s₃ & Initial State Distribution μ^(0) (4×5)',
            rowLabels: ['Row P(s₁→·)', 'Row P(s₂→·)', 'Row P(s₃→·)', 'Init μ^(0)'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
              [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
              [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
              [0.5500, 0.25001, 0.1200, 0.0500, 0.0300],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd41t1-M',
          },
        ],
        givenValuesRich:
          'Transition rows {{d41t1-p|P_{1..3} (Rows 1–3)|User-Defined}} plus $P_4, P_5$; initial distribution {{d41t1-mu0|μ^(0) (Row 4)|User-Defined}}.',
        steps: [
          {
            id: 'd41t1-s1',
            title: 'Verify Row-Stochastic Mass Conservation P·1 = 1',
            formulaRich: 'Sum outgoing transition probabilities $\\sum_{j=1}^5 P_{ij}$ across every state $i$.',
            arithmeticRich:
              'Row s₁: 0.20+0.15+0.10+0.25+0.30 = 1.00000 | Row s₂: 0.075+0.325+0.225+0.350+0.025 = 1.00000 | Row s₃: 0.04+0.18+0.42+0.34+0.02 = 1.00000 | ∑ μ^(0) = 1.00000.',
            resultId: 'd41t1-res-row',
            resultDisplay: 'All Row Sums = 1.00000 (Valid Kernel ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd41t1-s2',
            title: 'Compute One-Step Pushforward μ^(1) = μ^(0) P & Entropy Gain',
            formulaRich: 'Evaluate $\\mu^{(1)}_j = \\sum_{i=1}^5 \\mu^{(0)}_i P_{ij}$ and Shannon entropy $H(\\mu) = -\\sum \\mu_j \\ln \\mu_j$.',
            arithmeticRich:
              'μ^(1) = [0.15467, 0.19710, 0.17528, 0.29568, 0.17728] (sum = 1.00000) | H(μ^(0)) = 1.18150 nats → H(μ^(1)) = 1.57986 nats (+0.39836 nats mixing spread).',
            resultId: 'd41t1-res-push',
            resultDisplay: 'μ^(1) = [0.1547, 0.1971, 0.1753, 0.2957, 0.1773]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Row-stochastic structure {{d41t1-res-row|P·1 = 1|Formula-Defined}} guarantees exact probability conservation under {{d41t1-res-push|one-step pushforward μ^(1) = μ^(0) P|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
])
mu0 = np.array([0.55, 0.25, 0.12, 0.05, 0.03])
mu1 = mu0 @ P
H0 = -float(np.sum(mu0 * np.log(mu0)))
H1 = -float(np.sum(mu1 * np.log(mu1)))
print("Row sums:", P.sum(axis=1).tolist())
print("mu1:", np.round(mu1, 5).tolist(), "| H0->H1:", round(H0, 5), "->", round(H1, 5))`,
      pythonExpectedOutput: `Row sums: [1.0, 1.0, 1.0, 1.0, 1.0]
mu1: [0.15467, 0.1971, 0.17528, 0.29568, 0.17728] | H0->H1: 1.1815 -> 1.57986`,
      recap: [
        'The Markov property collapses full history conditioning $P(X_{t+1}\\mid X_{0:t})$ down to the current state $P(X_{t+1}\\mid X_t)$.',
        'Every row of a transition matrix sums to 1 ($P\\mathbf{1} = \\mathbf{1}$), ensuring state distributions evolve by linear multiplication $\\mu^{(t+1)} = \\mu^{(t)} P$.',
      ],
      traceEdges: [
        { from: 'd41t1-p', to: 'd41t1-res-row' },
        { from: 'd41t1-mu0', to: 'd41t1-res-row' },
        { from: 'd41t1-term-row', to: 'd41t1-res-row' },
        { from: 'd41t1-res-row', to: 'd41t1-res-push' },
        { from: 'd41t1-term-push', to: 'd41t1-res-push' },
      ],
    },
    {
      id: 'd41t2',
      dayNumber: 41,
      topicNumber: 2,
      title: 'Chapman-Kolmogorov Equation & Multi-Step Matrix Powers P^{(m+n)} = P^{(m)} P^{(n)}',
      subtitle: 'Summing Over All Intermediate Paths k to Turn Multi-Step Stochastic Evolution Into Matrix Exponentiation P^n',
      definition:
        'The **Chapman-Kolmogorov Equation** states that the probability of transitioning from state $i$ to state $j$ in $m+n$ steps equals the sum over every possible intermediate state $k$ at time $m$: $P^{(m+n)}_{ij} = \\sum_{k=1}^S P^{(m)}_{ik} P^{(n)}_{kj}$. In matrix notation, multi-step transition kernels compose by standard matrix multiplication $P^{(m+n)} = P^{(m)} P^{(n)}$, so the $n$-step transition matrix is simply the matrix power $P^{(n)} = P^n$ and $\\mu^{(n)} = \\mu^{(0)} P^n$.',
      roleInML:
        'Enables fast $n$-step rollout evaluation in reinforcement learning, multi-hop graph diffusion kernels ($P^k$ in Graph Neural Networks), and closed-form $t$-step jumps in diffusion models.',
      mathWorking: {
        mainFormulaLatex:
          'P^{(m+n)}_{ij} = \\sum_{k=1}^S P^{(m)}_{ik}\\,P^{(n)}_{kj} \\iff P^{(n)} = P^n,\\qquad \\mu^{(n)} = \\mu^{(0)} P^n',
        clickableTerms: [
          { id: 'd41t2-term-ck', latex: '(P^2)_{ij} = \\sum_k P_{ik} P_{kj}', label: 'Chapman-Kolmogorov Path Sum' },
          { id: 'd41t2-term-pow', latex: '\\mu^{(2)} = \\mu^{(0)} P^2 = \\mu^{(1)} P', label: 'Associative Multi-Step Pushforward' },
        ],
        explanationSteps: [
          'Sum over all 5 intermediate states $k \\in \\{s_1,\\dots,s_5\\}$ to compute {{d41t2-term-ck|two-step transition rows (P²)₁· and (P²)₃·|Formula-Defined}}.',
          'Verify {{d41t2-term-pow|associativity μ^(0) P² = (μ^(0) P) P = μ^(2)|Formula-Defined}} and observe rows of $P^n$ contract toward a common consensus row.',
        ],
      },
      visual: {
        kind: 'd41t2_chapman_kolmogorov_3d',
        title: 'Chapman-Kolmogorov Matrix Powers Pⁿ: Row Convergence Toward Consensus',
        caption:
          'Increase step horizon n from 1 to 8 to watch distinct rows (Pⁿ)_{s₁,·} and (Pⁿ)_{s₃,·} contract toward the identical stationary row π*.',
        is3D: false,
        controls: [
          { id: 'stepsN', label: 'Step Horizon n', min: 1, max: 8, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Chapman-Kolmogorov 2-Step Path Sums (P²)_{1,j} & Associative Pushforward μ^(2)',
        problemStatement:
          'Using the 5-state reversible kernel $P$ from Topic 1, $4 \\times 5$ table $M$ records 2-step transition rows $(P^2)_{1,\\cdot}$ (Row 1) and $(P^2)_{3,\\cdot}$ (Row 2), one-step marginal $\\mu^{(1)}$ (Row 3), and two-step marginal $\\mu^{(2)} = \\mu^{(0)} P^2$ (Row 4). Verify $(P^2)_{1,1} = \\sum_{k=1}^5 P_{1k} P_{k1}$ and confirm $\\mu^{(1)} P = \\mu^{(0)} P^2$.',
        matrices: [
          {
            id: 'd41t2-mat-M',
            symbol: 'M',
            label: '2-Step Kernel Rows (P²)₁·, (P²)₃· & Evolving Marginals μ^(1), μ^(2) (4×5)',
            rowLabels: ['Row (P²)₁·', 'Row (P²)₃·', '1-Step μ^(1)', '2-Step μ^(2)'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [0.25088, 0.17050, 0.17888, 0.30088, 0.09888],
              [0.06435, 0.20260, 0.29665, 0.40170, 0.03470],
              [0.15467, 0.19710, 0.17528, 0.29568, 0.17728],
              [0.17757, 0.18828, 0.21399, 0.34390, 0.07626],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd41t2-M',
          },
        ],
        givenValuesRich:
          'Two-step kernel rows {{d41t2-p2|(P²)₁· & (P²)₃· (Rows 1–2)|Formula-Defined}}; evolving marginals {{d41t2-mu|μ^(1) & μ^(2) (Rows 3–4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd41t2-s1',
            title: 'Decompose 2-Step Return Probability (P²)_{1,1} Across All 5 Intermediate Paths',
            formulaRich: 'Evaluate $(P^2)_{1,1} = \\sum_{k=1}^5 P_{1k}\\,P_{k1}$.',
            arithmeticRich:
              'k=1: 0.20×0.20 = 0.04000 | k=2: 0.15×0.075 = 0.01125 | k=3: 0.10×0.04 = 0.00400 | k=4: 0.25×0.0625 = 0.01563 | k=5: 0.30×0.60 = 0.18000 | Sum = 0.25088.',
            resultId: 'd41t2-res-p2',
            resultDisplay: '(P²)₁₁ = 0.25088 (Exact 5-Path Sum ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd41t2-s2',
            title: 'Verify Associative Pushforward μ^(0) P² = μ^(1) P = μ^(2)',
            formulaRich: 'Compare direct 2-step jump $\\mu^{(0)} P^2$ against iterative step $\\mu^{(1)} P$.',
            arithmeticRich:
              'μ^(0) P² = [0.17757, 0.18828, 0.21399, 0.34390, 0.07626] = μ^(1) P (Max difference = 0.00000) | Row L₁ gap ||(P²)₁· − (P²)₃·||₁ shrinks from 1.24000 (n=1) to 0.43625 (n=2).',
            resultId: 'd41t2-res-mu2',
            resultDisplay: 'μ^(2) = [0.1776, 0.1883, 0.2140, 0.3439, 0.0763]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Chapman-Kolmogorov sums all intermediate paths to give {{d41t2-res-p2|(P²)₁₁ = 0.25088|Formula-Defined}} and guarantees {{d41t2-res-mu2|exact associative matrix-power evolution μ^(2) = μ^(0) P²|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
])
mu0 = np.array([0.55, 0.25, 0.12, 0.05, 0.03])
P2 = P @ P
mu2_direct = mu0 @ P2
mu2_iter = (mu0 @ P) @ P
print("P2[0]:", np.round(P2[0], 5).tolist())
print("mu2:", np.round(mu2_direct, 5).tolist(), "| diff:", float(np.max(np.abs(mu2_direct - mu2_iter))))`,
      pythonExpectedOutput: `P2[0]: [0.25088, 0.1705, 0.17888, 0.30088, 0.09888]
mu2: [0.17757, 0.18828, 0.21399, 0.3439, 0.07626] | diff: 0.0`,
      recap: [
        'Chapman-Kolmogorov ($P^{(m+n)} = P^{(m)} P^{(n)}$) turns multi-step probabilistic path marginalization into matrix multiplication.',
        'As $n$ grows, every row of $P^n$ contracts toward the same stationary row vector $\\pi^*$.',
      ],
      traceEdges: [
        { from: 'd41t2-p2', to: 'd41t2-res-p2' },
        { from: 'd41t2-term-ck', to: 'd41t2-res-p2' },
        { from: 'd41t2-mu', to: 'd41t2-res-mu2' },
        { from: 'd41t2-res-p2', to: 'd41t2-res-mu2' },
        { from: 'd41t2-term-pow', to: 'd41t2-res-mu2' },
      ],
    },
    {
      id: 'd41t3',
      dayNumber: 41,
      topicNumber: 3,
      title: 'Stationary Distributions (π = πP), Ergodicity & Detailed Balance (π_i P_ij = π_j P_ji)',
      subtitle: 'Perron-Frobenius Left Eigenvector λ₁ = 1, Reversible Flux Equilibrium & Geometric Spectral-Gap Mixing',
      definition:
        'A probability vector $\\pi^*$ is a **Stationary Distribution** if $\\pi^* P = \\pi^*$ (a left eigenvector of $P$ with eigenvalue $\\lambda_1 = 1$). By the **Ergodic Theorem (Perron-Frobenius)**, every irreducible, aperiodic finite Markov chain has a unique stationary $\\pi^* > 0$, and $\\|\\mu^{(t)} - \\pi^*\\|_{\\text{TV}} = \\frac{1}{2}\\sum_i |\\mu^{(t)}_i - \\pi^*_i| = O(|\\lambda_2|^t) \\to 0$ regardless of $\\mu^{(0)}$. Furthermore, if **Detailed Balance (Reversibility)** holds—$\\pi^*_i P_{ij} = \\pi^*_j P_{ji}$ for all $(i,j)$—then $\\pi^*$ is guaranteed stationary because $\\sum_i \\pi^*_i P_{ij} = \\sum_i \\pi^*_j P_{ji} = \\pi^*_j \\sum_i P_{ji} = \\pi^*_j$!',
      roleInML:
        'Theoretical foundation of Metropolis-Hastings, Gibbs sampling, Langevin MCMC, and score-based diffusion corrector steps.',
      mathWorking: {
        mainFormulaLatex:
          '\\pi^*_i P_{ij} = \\pi^*_j P_{ji} \\implies (\\pi^* P)_j = \\pi^*_j,\\qquad D_{\\text{TV}}(\\mu^{(t)}, \\pi^*) = \\frac{1}{2}\\sum_{i=1}^S |\\mu^{(t)}_i - \\pi^*_i| \\le C\\,|\\lambda_2|^t',
        clickableTerms: [
          { id: 'd41t3-term-db', latex: '\\pi^*_i P_{ij} = \\pi^*_j P_{ji}', label: 'Detailed Balance Pairwise Flux' },
          { id: 'd41t3-term-tv', latex: 'D_{\\text{TV}}(\\mu^{(t)}, \\pi^*) \\to 0', label: 'Ergodic Total-Variation Decay' },
        ],
        explanationSteps: [
          'Verify {{d41t3-term-db|pairwise detailed balance π*_i P_ij = π*_j P_ji|Formula-Defined}} on $\\pi^* = [0.10, 0.20, 0.25, 0.40, 0.05]$ to prove $\\pi^* P = \\pi^*$.',
          'Track {{d41t3-term-tv|Total Variation distance TV(μ^(t), π*)|Formula-Defined}} collapse from `0.50000` at $t=0$ down to `0.00297` at $t=8$ controlled by second eigenvalue $\\lambda_2 = 0.48777$.',
        ],
      },
      visual: {
        kind: 'd41t3_stationary_balance_3d',
        title: 'Ergodic Mixing Convergence: Geometric Total Variation Decay TV(μ⁽ᵗ⁾, π*) → 0',
        caption:
          'Drag transition step t from 0 to 10 to watch Total Variation distance decay exponentially toward 0 as the chain forgets its initial condition μ⁽⁰⁾.',
        is3D: false,
        controls: [
          { id: 'stepT', label: 'Evolution Step t', min: 0, max: 10, step: 1, defaultValue: 4 },
        ],
      },
      example: {
        scenarioTitle: 'Proving Detailed Balance π*_i P_ij = π*_j P_ji & Auditing Geometric TV Mixing Decay',
        problemStatement:
          'Given $4 \\times 5$ matrix $M$ containing the unique stationary distribution $\\pi^* = [0.10, 0.20, 0.25, 0.40, 0.05]$ (Row 1) and evolving marginals $\\mu^{(3)}, \\mu^{(4)}, \\mu^{(8)}$ (Rows 2–4) for the 5-state kernel $P$, verify pairwise detailed balance fluxes $\\pi^*_i P_{ij} = \\pi^*_j P_{ji}$ and compute Total Variation decay $D_{\\text{TV}}(\\mu^{(t)}, \\pi^*)$.',
        matrices: [
          {
            id: 'd41t3-mat-M',
            symbol: 'M',
            label: 'Stationary Distribution π* & Converging Marginals μ^(3), μ^(4), μ^(8) (4×5)',
            rowLabels: ['Stationary π*', '3-Step μ^(3)', '4-Step μ^(4)', '8-Step μ^(8)'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [0.10000, 0.20000, 0.25000, 0.40000, 0.05000],
              [0.12573, 0.19455, 0.23354, 0.37723, 0.06896],
              [0.11906, 0.19725, 0.24273, 0.38395, 0.05701],
              [0.10190, 0.19967, 0.24912, 0.39825, 0.05107],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd41t3-M',
          },
        ],
        givenValuesRich:
          'Stationary equilibrium {{d41t3-pi|π* = [0.10, 0.20, 0.25, 0.40, 0.05] (Row 1)|Formula-Defined}}; multi-step marginals {{d41t3-mut|μ^(3), μ^(4), μ^(8) (Rows 2–4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd41t3-s1',
            title: 'Verify Reversible Detailed Balance π*_i P_ij = π*_j P_ji & Invariance π* P = π*',
            formulaRich: 'Check bidirectional probability flux $\\pi^*_i P_{ij}$ vs. $\\pi^*_j P_{ji}$ across state pairs.',
            arithmeticRich:
              'Pair (s₁,s₂): 0.10×0.15 = 0.01500 = 0.20×0.075 | Pair (s₂,s₃): 0.20×0.225 = 0.04500 = 0.25×0.18 | Pair (s₃,s₄): 0.25×0.34 = 0.08500 = 0.40×0.2125 | Pair (s₁,s₅): 0.10×0.30 = 0.03000 = 0.05×0.60 → π* P = π*!',
            resultId: 'd41t3-res-db',
            resultDisplay: 'π*_i P_ij = π*_j P_ji ∀(i,j) (Reversible ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd41t3-s2',
            title: 'Compute Geometric Total Variation Collapse TV(μ^(t), π*)',
            formulaRich: 'Evaluate $D_{\\text{TV}}(\\mu^{(t)}, \\pi^*) = \\frac{1}{2}\\sum_{i=1}^5 |\\mu^{(t)}_i - \\pi^*_i|$ for $t \\in \\{0, 1, 2, 3, 4, 8\\}$.',
            arithmeticRich:
              'TV(t=0) = 0.50000 → TV(t=1) = 0.18195 → TV(t=2) = 0.10383 → TV(t=3) = 0.04469 → TV(t=4) = 0.02607 → TV(t=8) = 0.00297 (−99.4% error collapse at rate λ₂ ≈ 0.48777).',
            resultId: 'd41t3-res-tv',
            resultDisplay: 'TV: 0.50000 → 0.02607 (t=4) → 0.00297 (t=8)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pairwise {{d41t3-res-db|detailed balance π*_i P_ij = π*_j P_ji|Formula-Defined}} locks in stationary equilibrium $\\pi^*$, while ergodicity drives {{d41t3-res-tv|exponential TV decay down to 0.00297|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
])
pi = np.array([0.10, 0.20, 0.25, 0.40, 0.05])
flux = np.diag(pi) @ P
mu = np.array([0.55, 0.25, 0.12, 0.05, 0.03])
tvs = {}
for t in range(9):
    if t in (0, 3, 4, 8):
        tvs[t] = round(0.5 * float(np.sum(np.abs(mu - pi))), 5)
    mu = mu @ P
print("Detailed balance max asym:", float(np.max(np.abs(flux - flux.T))))
print("TV decay:", tvs)`,
      pythonExpectedOutput: `Detailed balance max asym: 0.0
TV decay: {0: 0.5, 3: 0.04469, 4: 0.02607, 8: 0.00297}`,
      recap: [
        'Detailed balance ($\\pi_i P_{ij} = \\pi_j P_{ji}$) equates forward and reverse state fluxes, immediately implying global stationarity $\\pi P = \\pi$.',
        'Irreducible, aperiodic chains mix geometrically at rate $|\\lambda_2|^t$, forgetting arbitrary starting distributions.',
      ],
      traceEdges: [
        { from: 'd41t3-pi', to: 'd41t3-res-db' },
        { from: 'd41t3-term-db', to: 'd41t3-res-db' },
        { from: 'd41t3-mut', to: 'd41t3-res-tv' },
        { from: 'd41t3-res-db', to: 'd41t3-res-tv' },
        { from: 'd41t3-term-tv', to: 'd41t3-res-tv' },
      ],
    },
    {
      id: 'd41t4',
      dayNumber: 41,
      topicNumber: 4,
      title: 'Markov Chains in ML: DDPM Forward Diffusion Noising Kernel & Stationary Isotropic Prior',
      subtitle: '4-Step Variance-Preserving Gaussian Markov Chain q(x_t | x_{t-1}) = N(√(1−β_t) x_{t-1}, β_t I) Converging to N(0, I)',
      definition:
        '**Denoising Diffusion Probabilistic Models (DDPM, Ho et al. 2020)** define a continuous-state forward Markov chain with Gaussian transition kernel $q(x_t \\mid x_{t-1}) = \\mathcal{N}\\!\\big(x_t; \\sqrt{1-\\beta_t}\\,x_{t-1},\\; \\beta_t I\\big)$. By the **Chapman-Kolmogorov Gaussian convolution identity** plus **Kingma-Welling reparameterization**, setting $\\alpha_t = 1 - \\beta_t$ and cumulative product $\\bar{\\alpha}_t = \\prod_{s=1}^t \\alpha_s$ collapses the $t$-step Markov chain into a single closed-form jump: $q(x_t \\mid x_0) = \\mathcal{N}\\!\\big(x_t; \\sqrt{\\bar{\\alpha}_t}\\,x_0,\\; (1-\\bar{\\alpha}_t)I\\big)$, whose ergodic stationary limit as $\\bar{\\alpha}_t \\to 0$ is pure isotropic noise $\\mathcal{N}(0, I)$!',
      roleInML:
        'Allows diffusion models (Stable Diffusion, Sora, Imagen, Flux) to sample noisy training latents $x_t$ at any arbitrary timestep $t \\in \\{1,\\dots,1000\\}$ in $O(1)$ without unrolling $t$ sequential Markov steps.',
      mathWorking: {
        mainFormulaLatex:
          'q(x_t\\mid x_{t-1}) = \\mathcal{N}\\!\\big(\\sqrt{1-\\beta_t}\\,x_{t-1},\\,\\beta_t I\\big) \\implies x_t = \\sqrt{\\bar{\\alpha}_t}\\,x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\,\\bar{\\epsilon},\\quad \\bar{\\alpha}_t = \\prod_{s=1}^t (1-\\beta_s)',
        clickableTerms: [
          { id: 'd41t4-term-step', latex: 'q(x_t\\mid x_{t-1}) = \\mathcal{N}(\\sqrt{\\alpha_t}x_{t-1}, (1-\\alpha_t)I)', label: '1-Step Variance-Preserving Kernel' },
          { id: 'd41t4-term-jump', latex: 'q(x_t\\mid x_0) = \\mathcal{N}(\\sqrt{\\bar{\\alpha}_t}x_0, (1-\\bar{\\alpha}_t)I)', label: 'Closed-Form Chapman-Kolmogorov Jump' },
        ],
        explanationSteps: [
          'Unroll {{d41t4-term-step|4 forward Markov diffusion steps t = 1..4|Formula-Defined}} across variance schedule $\\beta = [0.08, 0.14, 0.22, 0.32]$ starting from clean signal $x_0 = 2.00000$.',
          'Verify {{d41t4-term-jump|variance preservation (SignalScale² + NoiseVar ≡ 1.00000)|Formula-Defined}} and watch SNR $= \\bar{\\alpha}_t/(1-\\bar{\\alpha}_t)$ decay from `11.50000` down to `0.72311`.',
        ],
      },
      visual: {
        kind: 'd41t4_ddpm_noising_3d',
        title: 'DDPM Forward Markov Chain: Signal Retention ᾱ_t vs. Noise Variance (1 − ᾱ_t)',
        caption:
          'Adjust terminal noise rate β₄ to observe variance-preserving complementary curves ᾱ_t + (1 − ᾱ_t) ≡ 1.0 as the forward chain destroys signal toward N(0, I).',
        is3D: false,
        controls: [
          { id: 'betaMax', label: 'Step-4 Noise Rate β₄', min: 0.15, max: 0.65, step: 0.01, defaultValue: 0.32 },
        ],
      },
      example: {
        scenarioTitle: '4-Step DDPM Forward Markov Noising Rollout & Closed-Form q(x_t | x_0) Verification',
        problemStatement:
          'Track a clean feature $x_0 = 2.00000$ through 4 forward DDPM Markov transitions with noise schedule $\\beta_{1:4} = [0.08, 0.14, 0.22, 0.32]$ stored in $4 \\times 5$ schedule table $M$ (columns $t=0,1,2,3,4$). Across 4 epochs (diffusion steps $t=1..4$), compute cumulative $\\bar{\\alpha}_t = \\prod_{s=1}^t (1-\\beta_s)$, conditional mean $\\mu_t = \\sqrt{\\bar{\\alpha}_t} x_0$, noise variance $\\sigma_t^2 = 1 - \\bar{\\alpha}_t$, and Signal-to-Noise Ratio $\\text{SNR}_t = \\bar{\\alpha}_t / (1-\\bar{\\alpha}_t)$.',
        matrices: [
          {
            id: 'd41t4-mat-M',
            symbol: 'M',
            label: 'DDPM Forward Markov Schedule β_t, ᾱ_t, Conditional Mean & SNR Table M (4×5)',
            rowLabels: ['Noise β_t', 'Cumul ᾱ_t', 'Mean √ᾱ_t·x₀', 'NoiseVar 1−ᾱ_t'],
            colLabels: ['t=0', 't=1', 't=2', 't=3', 't=4'],
            values: [
              [0.00001, 0.08000, 0.14000, 0.22000, 0.32000],
              [1.00000, 0.92000, 0.79120, 0.61714, 0.41965],
              [2.00000, 1.91833, 1.77899, 1.57116, 1.29561],
              [0.00002, 0.080001, 0.20880, 0.38286, 0.58035],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd41t4-M',
          },
        ],
        givenValuesRich:
          'Clean signal {{d41t4-x0|x₀ = 2.00000|User-Defined}}; schedule {{d41t4-beta|β_{1:4} = [0.08, 0.14, 0.22, 0.32] (Row 1)|User-Defined}}; cumulative {{d41t4-abar|ᾱ_t (Row 2)|Formula-Defined}}.',
        steps: [
          {
            id: 'd41t4-s1',
            title: 'Verify Variance-Preserving Identity ᾱ_t + (1 − ᾱ_t) ≡ 1.00000',
            formulaRich: 'For unit-variance data $\\text{Var}(x_0)=1$, check $\\text{Var}(x_t) = \\bar{\\alpha}_t \\text{Var}(x_0) + (1 - \\bar{\\alpha}_t)$.',
            arithmeticRich:
              't=1: 0.92000 + 0.08000 = 1.00000 | t=2: 0.79120 + 0.20880 = 1.00000 | t=3: 0.61714 + 0.38286 = 1.00000 | t=4: 0.41965 + 0.58035 = 1.00000.',
            resultId: 'd41t4-res-vp',
            resultDisplay: 'ᾱ_t + σ²_t ≡ 1.00000 ∀t (Variance-Preserving ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Markov Step t = 1 (β₁ = 0.08)',
            rewrittenFormulaLatex: '\\bar{\\alpha}_1 = 1 - \\beta_1,\\quad q(x_1\\mid x_0) = \\mathcal{N}(\\sqrt{\\bar{\\alpha}_1}x_0,\\, 1-\\bar{\\alpha}_1)',
            steps: [
              {
                id: 'd41t4-e1-s1',
                title: 'Apply First Gaussian Markov Transition Kernel',
                formulaRich: 'Compute $\\bar{\\alpha}_1 = 0.92$, mean $\\mu_1 = \\sqrt{0.92}(2.0)$, and $\\text{SNR}_1 = \\bar{\\alpha}_1/(1-\\bar{\\alpha}_1)$.',
                arithmeticRich:
                  'ᾱ₁ = 0.92000 | μ₁ = 0.95917 × 2.0 = 1.91833 | Noise Var = 0.08000 | SNR₁ = 0.92 / 0.08 = 11.50000.',
                resultId: 'd41t4-res-e1',
                resultDisplay: 't=1: ᾱ₁=0.92000 | μ₁=1.91833 | SNR₁=11.50000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Markov Step t = 2 (β₂ = 0.14)',
            rewrittenFormulaLatex: '\\bar{\\alpha}_2 = \\bar{\\alpha}_1(1 - \\beta_2),\\quad \\mu_2 = \\sqrt{\\bar{\\alpha}_2}\\,x_0',
            steps: [
              {
                id: 'd41t4-e2-s1',
                title: 'Compose 2-Step Gaussian Convolution Kernel',
                formulaRich: 'Multiply $\\bar{\\alpha}_2 = 0.92 \\times 0.86$ and update $\\mu_2, \\sigma_2^2, \\text{SNR}_2$.',
                arithmeticRich:
                  'ᾱ₂ = 0.79120 | μ₂ = √0.79120 × 2.0 = 1.77899 | Noise Var = 0.20880 | SNR₂ = 0.79120 / 0.20880 = 3.78927.',
                resultId: 'd41t4-res-e2',
                resultDisplay: 't=2: ᾱ₂=0.79120 | μ₂=1.77899 | SNR₂=3.78927',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Markov Step t = 3 (β₃ = 0.22)',
            rewrittenFormulaLatex: '\\bar{\\alpha}_3 = \\bar{\\alpha}_2(1 - \\beta_3),\\quad \\mu_3 = \\sqrt{\\bar{\\alpha}_3}\\,x_0',
            steps: [
              {
                id: 'd41t4-e3-s1',
                title: 'Compose 3-Step Gaussian Convolution Kernel',
                formulaRich: 'Multiply $\\bar{\\alpha}_3 = 0.79120 \\times 0.78$ and evaluate $\\mu_3, \\sigma_3^2, \\text{SNR}_3$.',
                arithmeticRich:
                  'ᾱ₃ = 0.61714 | μ₃ = √0.61714 × 2.0 = 1.57116 | Noise Var = 0.38286 | SNR₃ = 0.61714 / 0.38286 = 1.61189.',
                resultId: 'd41t4-res-e3',
                resultDisplay: 't=3: ᾱ₃=0.61714 | μ₃=1.57116 | SNR₃=1.61189',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Markov Step t = 4 (β₄ = 0.32)',
            rewrittenFormulaLatex: '\\bar{\\alpha}_4 = \\bar{\\alpha}_3(1 - \\beta_4),\\quad x_4 = \\sqrt{\\bar{\\alpha}_4}x_0 + \\sqrt{1-\\bar{\\alpha}_4}\\,\\bar{\\epsilon}',
            steps: [
              {
                id: 'd41t4-e4-s1',
                title: 'Reach Noise-Dominated Regime (SNR₄ < 1) & Verify O(1) Closed-Form Sample',
                formulaRich: 'Multiply $\\bar{\\alpha}_4 = 0.61714 \\times 0.68$ and evaluate single-jump sample at $\\bar{\\epsilon} = -0.50$.',
                arithmeticRich:
                  'ᾱ₄ = 0.41965 | μ₄ = 1.29561 | Noise Var = 0.58035 > Signal | SNR₄ = 0.72311 | Direct jump x₄(ε̄=−0.5) = 1.29561 + √0.58035(−0.5) = 0.91471.',
                resultId: 'd41t4-res-e4',
                resultDisplay: 't=4: ᾱ₄=0.41965 | SNR₄=0.72311 | x₄=0.91471',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Chapman-Kolmogorov Gaussian convolution preserves {{d41t4-res-vp|unit total variance ᾱ_t + (1−ᾱ_t) = 1|Formula-Defined}} while collapsing multi-step Markov noising into {{d41t4-res-e4|an O(1) jump with ᾱ₄ = 0.41965 and SNR₄ = 0.72311|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x0 = 2.0
betas = np.array([0.08, 0.14, 0.22, 0.32])
alphas = 1.0 - betas
alpha_bars = np.cumprod(alphas)
for t, ab in enumerate(alpha_bars, 1):
    mu_t = np.sqrt(ab) * x0
    var_t = 1.0 - ab
    snr_t = ab / var_t
    print(f"t={t}: alpha_bar={ab:.5f} | mean={mu_t:.5f} | var={var_t:.5f} | SNR={snr_t:.5f}")`,
      pythonExpectedOutput: `t=1: alpha_bar=0.92000 | mean=1.91833 | var=0.08000 | SNR=11.50000
t=2: alpha_bar=0.79120 | mean=1.77899 | var=0.20880 | SNR=3.78927
t=3: alpha_bar=0.61714 | mean=1.57116 | var=0.38286 | SNR=1.61189
t=4: alpha_bar=0.41965 | mean=1.29561 | var=0.58035 | SNR=0.72311`,
      recap: [
        'Scaling by $\\sqrt{1-\\beta_t}$ while injecting variance $\\beta_t$ keeps total variance invariant ($\\bar{\\alpha}_t + (1-\\bar{\\alpha}_t) = 1$).',
        'Closed-form $q(x_t\\mid x_0) = \\mathcal{N}(\\sqrt{\\bar{\\alpha}_t}x_0, (1-\\bar{\\alpha}_t)I)$ lets diffusion training sample any noise level $t$ in $O(1)$ time.',
      ],
      traceEdges: [
        { from: 'd41t4-x0', to: 'd41t4-res-vp' },
        { from: 'd41t4-beta', to: 'd41t4-res-vp' },
        { from: 'd41t4-abar', to: 'd41t4-res-vp' },
        { from: 'd41t4-term-step', to: 'd41t4-res-e1' },
        { from: 'd41t4-res-vp', to: 'd41t4-res-e1' },
        { from: 'd41t4-res-e1', to: 'd41t4-res-e2' },
        { from: 'd41t4-res-e2', to: 'd41t4-res-e3' },
        { from: 'd41t4-res-e3', to: 'd41t4-res-e4' },
        { from: 'd41t4-term-jump', to: 'd41t4-res-e4' },
      ],
    },
  ],
};
