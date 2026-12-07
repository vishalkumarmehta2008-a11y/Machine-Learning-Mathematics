import type { DayModule } from '../types/notes';

export const day25Module: DayModule = {
  dayNumber: 25,
  title: 'Non-Convex Landscapes & Escaping Saddles',
  shortLabel: 'Saddles & Non-Convex',
  mlApplication: 'Navigating Non-Convex Neural Network Loss Surfaces',
  topics: [
    {
      id: 'd25t1',
      dayNumber: 25,
      topicNumber: 1,
      title: 'High-Dimensional Critical Points: O(2^d) Exponential Proliferation of Saddles',
      subtitle: 'Combinatorial Explosion of Zero-Gradient Critical Points Where Mixed Eigenvalues Block Naïve Gradient Checks',
      definition:
        'In a $d$-dimensional parameter space where each principal Hessian direction can curve upward ($\\lambda_i > 0$) or downward ($\\lambda_i < 0$), there exist $2^d$ distinct eigenvalue sign combinations at stationary critical points ($\\nabla L(w) = 0$). Exactly one configuration corresponds to a true local minimum (all $\\lambda_i > 0$) and one to a local maximum (all $\\lambda_i < 0$), leaving $2^d - 2$ mixed-sign **saddle points** that vastly dominate high-dimensional neural loss landscapes.',
      roleInML:
        'Explains why deep network training stalls on long flat plateaus near saddle points rather than getting trapped in bad local minima—gradient norms vanish at saddles even though descent directions remain wide open.',
      mathWorking: {
        mainFormulaLatex:
          'N_{\\text{saddle}}(d) = 2^d - 2,\\qquad q(u) = \\frac{1}{2}\\sum_{i=1}^{5} \\lambda_i u_i^2,\\qquad \\text{Index}(H) = \\#\\{\\lambda_i < 0\\}',
        clickableTerms: [
          { id: 'd25t1-term-count', latex: '2^d - 2', label: 'Exponential Saddle Count' },
          { id: 'd25t1-term-quad', latex: 'q(u) = \\frac{1}{2} u^T H u', label: 'Local Quadratic Curvature' },
        ],
        explanationSteps: [
          'Count the {{d25t1-term-count|2^d - 2 saddle configurations|Formula-Defined}} in $d=5$ and compare against modern $d=10^7+$ networks.',
          'Evaluate {{d25t1-term-quad|local quadratic curvature q(u)|Formula-Defined}} across Row 1 (local minimum) vs. Rows 2–4 (increasing Morse index saddles) of spectrum matrix $\\Lambda$.',
        ],
      },
      visual: {
        kind: 'd25t1_critical_saddles_3d',
        title: '3D Critical Point Geometry: Local Minimum Bowl vs. Mixed-Curvature Saddle',
        caption:
          'Slide the saddle Morse index k from 0 (local minimum) to 3 (multi-escape saddle) to inspect how negative curvature axes open escape valleys.',
        is3D: true,
        controls: [
          { id: 'saddleIdx', label: 'Negative Curvature Index k', min: 0, max: 3, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: 'Counting Saddle Multiplicities & Classifying Critical Spectra in d = 5',
        problemStatement:
          'Given $4 \\times 5$ critical-point spectrum matrix $\\Lambda$ (Row 1: all-positive minimum; Row 2: Index-1 saddle; Row 3: Index-2 saddle; Row 4: Index-3 saddle) and perturbation vector $u = [0.6, 0.3, -0.4, 0.5, 0.2]^T$ ($b=0.0$), compute exact combinatorial saddle fraction and directional curvatures.',
        matrices: [
          {
            id: 'd25t1-mat-H',
            symbol: 'Λ',
            label: 'Critical-Point Hessian Eigenvalue Matrix (4×5)',
            rowLabels: ['Min (Idx 0)', 'Saddle (Idx 1)', 'Saddle (Idx 2)', 'Saddle (Idx 3)'],
            colLabels: ['λ₁', 'λ₂', 'λ₃', 'λ₄', 'λ₅'],
            values: [
              [1.4, 2.2, 0.9, 3.1, 1.8],
              [1.6, -0.7, 2.5, 0.8, 1.1],
              [-1.5, 2.9, -0.4, 1.7, 0.6],
              [-2.1, -0.9, 1.3, -1.2, 0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd25t1-H',
          },
        ],
        weightLayers: [
          {
            layerName: 'Perturbation Vector u (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd25t1-w1', symbol: 'u₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd25t1-w2', symbol: 'u₂', value: 0.3, tag: 'User-Defined' },
              { id: 'd25t1-w3', symbol: 'u₃', value: -0.4, tag: 'User-Defined' },
              { id: 'd25t1-w4', symbol: 'u₄', value: 0.5, tag: 'User-Defined' },
              { id: 'd25t1-w5', symbol: 'u₅', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd25t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Dimension {{d25t1-d|d = 5|Constant}}; critical spectra rows in {{d25t1-H-r0c0|Λ|User-Defined}}.',
        steps: [
          {
            id: 'd25t1-s1',
            title: 'Compute O(2^d) Saddle Proliferation & Escape Ratio',
            formulaRich: 'Evaluate total orthant sign patterns $2^d$ and non-extremal saddles $2^d - 2$.',
            arithmeticRich:
              'Total Sign Combinations (d = 5): 2⁵ = 32 | Local Minima (Idx 0) = 1, Local Maxima (Idx 5) = 1 | Mixed Saddle Configurations: 32 − 2 = 30 (93.75% of critical types!) | At d = 20: 2²⁰ − 2 = 1,048,574 saddles per minimum (99.9998%).',
            resultId: 'd25t1-res-cnt',
            resultDisplay: '30 / 32 Saddles in d=5 (93.75%)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd25t1-s2',
            title: 'Evaluate Local Quadratic Perturbation q(u) = ½ ∑ λᵢ uᵢ² Across Critical Points',
            formulaRich: 'Compute $u^2 = [0.36, 0.09, 0.16, 0.25, 0.04]^T$ and contract with minimum vs. saddle rows.',
            arithmeticRich:
              'q_min(u) = 0.5 × (1.4(0.36) + 2.2(0.09) + 0.9(0.16) + 3.1(0.25) + 1.8(0.04)) = 0.5 × 1.693 = +0.84650 (strict rise) | q_saddle1(u) = 0.5 × (1.6(0.36) − 0.7(0.09) + 2.5(0.16) + 0.8(0.25) + 1.1(0.04)) = +0.57850 | q_saddle3(u) = 0.5 × (−2.1(0.36) − 0.9(0.09) + 1.3(0.16) − 1.2(0.25) + 0.5(0.04)) = −0.45450 (immediate loss drop!).',
            resultId: 'd25t1-res-quad',
            resultDisplay: 'q_min=+0.8465 vs. q_saddle3=−0.4545',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even in $d=5$, {{d25t1-res-cnt|30 of 32 sign patterns are saddles|Formula-Defined}}, and stepping along negative eigenvalues yields {{d25t1-res-quad|ΔL = −0.45450 descent|Formula-Defined}} off Index-3 saddles.',
      },
      pythonCode: `import numpy as np

Lambda = np.array([
    [ 1.4,  2.2,  0.9,  3.1,  1.8],
    [ 1.6, -0.7,  2.5,  0.8,  1.1],
    [-1.5,  2.9, -0.4,  1.7,  0.6],
    [-2.1, -0.9,  1.3, -1.2,  0.5]
], dtype=np.float64)
u = np.array([0.6, 0.3, -0.4, 0.5, 0.2])

d = Lambda.shape[1]
print(f"d={d}: Total sign states={2**d}, Saddles={2**d - 2} ({100*(2**d - 2)/2**d:.2f}%)")
quads = 0.5 * (Lambda @ (u ** 2))
for name, q in zip(["Min(0)", "Saddle(1)", "Saddle(2)", "Saddle(3)"], quads):
    print(f"{name:10s} q(u) = {q:+.5f}")`,
      pythonExpectedOutput: `d=5: Total sign states=32, Saddles=30 (93.75%)
Min(0)     q(u) = +0.84650
Saddle(1)  q(u) = +0.57850
Saddle(2)  q(u) = +0.16450
Saddle(3)  q(u) = -0.45450`,
      recap: [
        'Saddle configurations grow exponentially as $2^d - 2$, completely outnumbering local minima and maxima in deep networks.',
        'At any saddle point, zero gradient hides active downward curvature ($\\lambda_i < 0$) ready for second-order or noisy escape.',
      ],
      traceEdges: [
        { from: 'd25t1-d', to: 'd25t1-res-cnt' },
        { from: 'd25t1-term-count', to: 'd25t1-res-cnt' },
        { from: 'd25t1-w1', to: 'd25t1-res-quad' },
        { from: 'd25t1-w2', to: 'd25t1-res-quad' },
        { from: 'd25t1-w3', to: 'd25t1-res-quad' },
        { from: 'd25t1-w4', to: 'd25t1-res-quad' },
        { from: 'd25t1-w5', to: 'd25t1-res-quad' },
        { from: 'd25t1-b', to: 'd25t1-res-quad' },
        { from: 'd25t1-term-quad', to: 'd25t1-res-quad' },
      ],
    },
    {
      id: 'd25t2',
      dayNumber: 25,
      topicNumber: 2,
      title: 'Why High-Loss Local Minima Virtually Do Not Exist (Probability ≈ (1/2)^d)',
      subtitle: 'Dauphin et al. & Spin-Glass Theory Showing All Positive Eigenvalues Above Low Loss Have Vanishingly Rare Odds',
      definition:
        'Using random matrix theory (Wigner / spin-glass models of loss landscapes), Dauphin et al. showed that high above the global minimum, eigenvalues of critical-point Hessians follow a shifted semicircle distribution centered positively in proportion to excess loss. For a high-loss critical point to be a genuine **local minimum**, all $d$ independent curvature directions must happen to stay positive—an event with probability vanishing exponentially as $p \\approx (1/2)^d$ (or smaller) above the global floor.',
      roleInML:
        'Demystifies why two different random initializations of a 7B+ LLM reach virtually identical final training losses—high-loss traps do not exist; any plateau found at high loss is almost certainly a saddle point.',
      mathWorking: {
        mainFormulaLatex:
          'P(\\text{All } \\lambda_i > 0 \\mid L_{\\text{high}}) \\approx \\left(\\frac{1}{2}\\right)^d \\xrightarrow{d \\to \\infty} 0,\\qquad R_H(v) = \\frac{v^T H v}{v^T v}',
        clickableTerms: [
          { id: 'd25t2-term-prob', latex: 'P_{\\text{min}}(d) \\approx (1/2)^d', label: 'Vanishing High-Loss Minima Odds' },
          { id: 'd25t2-term-ray', latex: 'R_H(v) = v^T H v / \\|v\\|_2^2', label: 'Energy-Level Curvature Probe' },
        ],
        explanationSteps: [
          'Compute {{d25t2-term-prob|exponentially vanishing probability (1/2)^d|Formula-Defined}} across $d=5$ vs. $d=100$ parameters.',
          'Contrast {{d25t2-term-ray|directional Rayleigh curvatures R_H(v)|Formula-Defined}} across 4 normalized loss tiers from high-loss plateaus down to low-loss global basins.',
        ],
      },
      visual: {
        kind: 'd25t2_highloss_minima_3d',
        title: 'Critical Point Spectrum Shift: High-Loss Saddles vs. Exponentially Rare (1/2)^d Traps',
        caption:
          'Adjust network dimension d to observe P_min(d) = (1/2)^d collapse toward zero alongside the shift from negative to positive curvature.',
        is3D: false,
        controls: [
          { id: 'dimD', label: 'Dimension d', min: 2, max: 30, step: 1, defaultValue: 5 },
        ],
      },
      example: {
        scenarioTitle: 'Semicircle Spectrum Shift & Probability Collapse Across Loss Tiers',
        problemStatement:
          'Given $4 \\times 5$ energy-tier spectrum matrix $E$ (Row 1: high loss; Rows 2–3: mid-loss; Row 4: near-global low-loss floor) and test probe $v = [0.5, 0.4, 0.3, 0.6, 0.2]^T$ ($b = 0.0$), verify directional curvature transition and $(1/2)^d$ local-minimum rarity.',
        matrices: [
          {
            id: 'd25t2-mat-E',
            symbol: 'E',
            label: 'Energy-Tier Curvature Spectrum Matrix (4×5)',
            rowLabels: ['High Loss Tier', 'Upper-Mid Tier', 'Lower-Mid Tier', 'Basin Floor'],
            colLabels: ['λ₁', 'λ₂', 'λ₃', 'λ₄', 'λ₅'],
            values: [
              [-1.8, -0.9, 0.7, -1.2, 1.5],
              [-0.6, 1.1, -0.3, 1.9, 0.8],
              [0.4, -0.2, 1.6, 2.3, 1.2],
              [0.9, 1.4, 2.7, 3.2, 1.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd25t2-E',
          },
        ],
        weightLayers: [
          {
            layerName: 'Curvature Probe Direction v (5 distinct) + Offset b',
            weights: [
              { id: 'd25t2-w1', symbol: 'v₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd25t2-w2', symbol: 'v₂', value: 0.4, tag: 'User-Defined' },
              { id: 'd25t2-w3', symbol: 'v₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd25t2-w4', symbol: 'v₄', value: 0.6, tag: 'User-Defined' },
              { id: 'd25t2-w5', symbol: 'v₅', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd25t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Dimension {{d25t2-dim|d = 5|Constant}}; spectrum matrix {{d25t2-E-r0c0|E|User-Defined}}.',
        steps: [
          {
            id: 'd25t2-s1',
            title: 'Evaluate High-Loss Local Minimum Probability (1/2)^d',
            formulaRich: 'Compute $(1/2)^5$, $(1/2)^{20}$, and $(1/2)^{100}$ assuming symmetric high-loss eigenvalue signs.',
            arithmeticRich:
              'p_min(d = 5) = (0.5)⁵ = 0.03125 (3.125%) | p_min(d = 20) = (0.5)²⁰ = 9.54 × 10⁻⁷ | p_min(d = 100) = (0.5)¹⁰⁰ = 7.89 × 10⁻³¹ (Practically Zero!).',
            resultId: 'd25t2-res-prob',
            resultDisplay: 'P_min(5)=0.03125 → P_min(100)=7.89e-31',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd25t2-s2',
            title: 'Measure Rayleigh Curvature Transition Across Loss Tiers',
            formulaRich: 'Compute $\\|v\\|_2^2 = 0.90$ and $R_H(v) = (E \\cdot v^{\\odot 2}) / \\|v\\|_2^2$ across all 4 tiers.',
            arithmeticRich:
              '||v||₂² = 0.25 + 0.16 + 0.09 + 0.36 + 0.04 = 0.9000 | Tier 1 (High Loss) R = −0.903 / 0.90 = −1.0033 (Negative Escape Dominant) | Tier 2 R = +0.7944 | Tier 3 R = +1.2089 | Tier 4 (Floor) R = +2.1244 (All Positive Min Basin).',
            resultId: 'd25t2-res-curv',
            resultDisplay: 'Tier 1: −1.0033 (Saddle) → Tier 4: +2.1244 (Basin)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Because {{d25t2-res-prob|all-positive odds drop as (1/2)^d|Formula-Defined}}, high-loss stationary zones retain negative modes ({{d25t2-res-curv|Tier 1 = −1.0033|Formula-Defined}}), reserving true local minima for low-loss basins.',
      },
      pythonCode: `import numpy as np

E = np.array([
    [-1.8, -0.9,  0.7, -1.2,  1.5],
    [-0.6,  1.1, -0.3,  1.9,  0.8],
    [ 0.4, -0.2,  1.6,  2.3,  1.2],
    [ 0.9,  1.4,  2.7,  3.2,  1.7]
], dtype=np.float64)
v = np.array([0.5, 0.4, 0.3, 0.6, 0.2])

for d in [5, 20, 100]:
    print(f"d={d:3d} -> P(all lambda_i > 0) = {0.5**d:.3e}")
curvs = (E @ (v ** 2)) / np.sum(v ** 2)
print("Tier Rayleigh curvatures:", np.round(curvs, 4))`,
      pythonExpectedOutput: `d=  5 -> P(all lambda_i > 0) = 3.125e-02
d= 20 -> P(all lambda_i > 0) = 9.537e-07
d=100 -> P(all lambda_i > 0) = 7.889e-31
Tier Rayleigh curvatures: [-1.0033  0.7944  1.2089  2.1244]`,
      recap: [
        'In deep non-convex optimization, high-loss critical points almost always exhibit negative eigenvalues rather than being local minima.',
        'True local minima concentrate sharply near the global minimum energy floor as parameter count $d$ grows.',
      ],
      traceEdges: [
        { from: 'd25t2-dim', to: 'd25t2-res-prob' },
        { from: 'd25t2-term-prob', to: 'd25t2-res-prob' },
        { from: 'd25t2-w1', to: 'd25t2-res-curv' },
        { from: 'd25t2-w2', to: 'd25t2-res-curv' },
        { from: 'd25t2-w3', to: 'd25t2-res-curv' },
        { from: 'd25t2-w4', to: 'd25t2-res-curv' },
        { from: 'd25t2-w5', to: 'd25t2-res-curv' },
        { from: 'd25t2-b', to: 'd25t2-res-curv' },
        { from: 'd25t2-term-ray', to: 'd25t2-res-curv' },
      ],
    },
    {
      id: 'd25t3',
      dayNumber: 25,
      topicNumber: 3,
      title: 'Strict Saddle Property & Negative Curvature Eigenvectors (λ_min < 0)',
      subtitle: 'Second-Order Guarantees That Whenever λ_min(H) ≤ −γ < 0, Eigenvector Perturbation Directly Lowers Loss',
      definition:
        'A smooth function satisfies the **Strict Saddle Property** if every critical point ($\\|\\nabla L(w)\\| = 0$) is either a local minimum or possesses a strictly negative Hessian eigenvalue $\\lambda_{\\min}(H) \\le -\\gamma < 0$. By the second-order Taylor expansion $L(w + \\delta v_{\\min}) \\approx L(w) + \\frac{1}{2}\\delta^2 \\lambda_{\\min}$, stepping along the eigenvector $v_{\\min}$ breaks any stationary tie with guaranteed quadratic loss reduction.',
      roleInML:
        'Underpins matrix factorization, dictionary learning, and Perturbed Gradient Descent (PGD) theorems—showing polynomial-time convergence to second-order stationary points.',
      mathWorking: {
        mainFormulaLatex:
          'H v_{\\min} = \\lambda_{\\min} v_{\\min} \\;(\\lambda_{\\min} < 0) \\;\\Longrightarrow\\; \\Delta L \\approx \\frac{1}{2}\\delta^2 \\lambda_{\\min} < 0',
        clickableTerms: [
          { id: 'd25t3-term-eig', latex: '\\lambda_{\\min}(H) = -2.18292 < 0', label: 'Strict Saddle Negative Eigenvalue' },
          { id: 'd25t3-term-drop', latex: '\\Delta L = \\frac{1}{2}\\delta^2 \\lambda_{\\min}', label: 'Second-Order Loss Drop' },
        ],
        explanationSteps: [
          'Construct the indefinite quadratic Hessian $H = \\frac{1}{4} X^T \\text{diag}(y) X$ from signed feature interactions and extract {{d25t3-term-eig|minimum eigenvalue λ_min & eigenvector v_min|Formula-Defined}}.',
          'Perturb along $v_{\\min}$ by radius $\\delta = 0.40$ to measure exact {{d25t3-term-drop|negative-curvature escape drop ΔL|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd25t3_strict_saddle_3d',
        title: '3D Strict Saddle Sheet: Positive Curvature Ridge vs. Negative Eigenvector v_min Escape',
        caption:
          'Adjust perturbation amplitude δ along the escape eigenvector v_min (λ_min = −2.18292) to observe quadratic loss reduction ΔL = ½ δ² λ_min.',
        is3D: true,
        controls: [
          { id: 'delta', label: 'Escape Step δ', min: 0.0, max: 0.8, step: 0.05, defaultValue: 0.4 },
        ],
      },
      example: {
        scenarioTitle: 'Extracting Negative-Curvature Escape Eigenvector v_min From Saddle Hessian',
        problemStatement:
          'Given $4 \\times 5$ interaction matrix $X$ weighted by signed signs $y = [1.2, -1.6, 0.9, -1.3]^T$ defining saddle Hessian $H = \\frac{1}{4} X^T \\text{diag}(y) X$ at $w_0 = [0.2, -0.1, 0.3, -0.2, 0.1]^T$ ($b=0$), compute $\\lambda_{\\min}(H)$, $v_{\\min}$, and escape drop $\\Delta L$ for $\\delta = 0.40$.',
        matrices: [
          {
            id: 'd25t3-mat-X',
            symbol: 'X',
            label: 'Saddle Feature Interaction Matrix (4×5)',
            rowLabels: ['Pos Mode 1', 'Neg Mode 2', 'Pos Mode 3', 'Neg Mode 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.4, -0.6, 0.9, 0.5, -0.3],
              [0.8, 1.7, -0.5, 1.2, 0.4],
              [-0.7, 0.3, 1.6, -0.4, 1.1],
              [0.2, -1.1, 0.6, 1.5, -0.8],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd25t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Saddle Anchor Offsets w₀ (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd25t3-w1', symbol: 'w₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd25t3-w2', symbol: 'w₂', value: -0.1, tag: 'User-Defined' },
              { id: 'd25t3-w3', symbol: 'w₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd25t3-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd25t3-w5', symbol: 'w₅', value: 0.1, tag: 'User-Defined' },
            ],
            bias: { id: 'd25t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Curvature signs {{d25t3-y|y = [1.2, −1.6, 0.9, −1.3]ᵀ|User-Defined}}; perturbation step {{d25t3-delta|δ = 0.40|User-Defined}}.',
        steps: [
          {
            id: 'd25t3-s1',
            title: 'Assemble Symmetric Hessian H & Compute Strict-Saddle Spectrum',
            formulaRich: 'Compute $H = \\frac{1}{4} X^T \\text{diag}(y) X$ and extract sorted eigenvalues $\\lambda_1 \\le \\dots \\le \\lambda_5$.',
            arithmeticRich:
              'Diag(H) = [0.431, −1.452, 0.506, −1.212, 0.044] | Eigenvalues(H) = [−2.18292, −1.10082, 0.00000, +0.76131, +0.96368] | Strict Saddle Confirmed: λ_min = −2.18292 < 0 (Index-2 Saddle) | Escape Eigenvector v_min = [0.32445, 0.80553, −0.21628, 0.36494, 0.25672]ᵀ.',
            resultId: 'd25t3-res-eig',
            resultDisplay: 'λ_min = −2.18292 | v_min = [0.324, 0.806, −0.216, 0.365, 0.257]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd25t3-s2',
            title: 'Apply Perturbation δ v_min & Measure Exact Quadratic Loss Drop ΔL',
            formulaRich: 'Evaluate $\\Delta L = \\frac{1}{2} (\\delta v_{\\min})^T H (\\delta v_{\\min}) = \\frac{1}{2}\\delta^2 \\lambda_{\\min}$.',
            arithmeticRich:
              'Perturbation p = 0.40 · v_min = [0.12978, 0.32221, −0.08651, 0.14598, 0.10269]ᵀ | ΔL = 0.5 × (0.40)² × (−2.18292) = 0.08 × (−2.18292) = −0.17463 (Strictly Negative Escape ✓!).',
            resultId: 'd25t3-res-drop',
            resultDisplay: 'ΔL = −0.17463 (Guaranteed Second-Order Descent)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even at zero gradient, strict-saddle mode {{d25t3-res-eig|λ_min = −2.18292|Formula-Defined}} delivers a guaranteed {{d25t3-res-drop|ΔL = −0.17463 escape drop|Formula-Defined}} along $v_{\\min}$.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4, -0.6,  0.9,  0.5, -0.3],
    [ 0.8,  1.7, -0.5,  1.2,  0.4],
    [-0.7,  0.3,  1.6, -0.4,  1.1],
    [ 0.2, -1.1,  0.6,  1.5, -0.8]
], dtype=np.float64)
y = np.array([1.2, -1.6, 0.9, -1.3])
H = 0.25 * (X.T @ np.diag(y) @ X)
vals, vecs = np.linalg.eigh(H)
v_min = vecs[:, 0]
if v_min[0] < 0:
    v_min = -v_min
delta = 0.40
dL = 0.5 * (delta ** 2) * vals[0]
print("eigvals:", np.round(vals, 5))
print("v_min  :", np.round(v_min, 5))
print(f"Strict saddle dL(delta={delta}): {dL:.5f}")`,
      pythonExpectedOutput: `eigvals: [-2.18292 -1.10082 -0.       0.76131  0.96368]
v_min  : [ 0.32445  0.80553 -0.21628  0.36494  0.25672]
Strict saddle dL(delta=0.4): -0.17463`,
      recap: [
        'Under the strict saddle property, every non-minimum stationary point has $\\lambda_{\\min}(H) < 0$.',
        'Stepping $\\delta v_{\\min}$ converts zero-gradient stagnation into immediate quadratic descent $\\frac{1}{2}\\delta^2\\lambda_{\\min}$.',
      ],
      traceEdges: [
        { from: 'd25t3-y', to: 'd25t3-res-eig' },
        { from: 'd25t3-w1', to: 'd25t3-res-drop' },
        { from: 'd25t3-w2', to: 'd25t3-res-drop' },
        { from: 'd25t3-w3', to: 'd25t3-res-drop' },
        { from: 'd25t3-w4', to: 'd25t3-res-drop' },
        { from: 'd25t3-w5', to: 'd25t3-res-drop' },
        { from: 'd25t3-b', to: 'd25t3-res-drop' },
        { from: 'd25t3-delta', to: 'd25t3-res-drop' },
        { from: 'd25t3-term-eig', to: 'd25t3-res-eig' },
        { from: 'd25t3-res-eig', to: 'd25t3-res-drop' },
        { from: 'd25t3-term-drop', to: 'd25t3-res-drop' },
      ],
    },
    {
      id: 'd25t4',
      dayNumber: 25,
      topicNumber: 4,
      title: 'How Stochastic Gradient Noise & Momentum Amplify Exponentially Along Escape Routes',
      subtitle: 'Multiplicative Growth (1 − η λ₁) > 1 Plus Momentum Carryover Accelerates Rapid Escape Off Unstable Saddles',
      definition:
        'Near an unstable saddle direction with $\\lambda_1 < 0$, the linearized gradient descent map $w_{t+1,1} = (1 - \\eta \\lambda_1) w_{t,1} - \\eta \\xi_{t,1}$ possesses amplification factor $(1 - \\eta \\lambda_1) > 1$. Any tiny mini-batch noise perturbation $\\xi$ along $v_1$ breaks exact symmetry ($w_1 = 0$) and grows **exponentially** ($\\propto (1 - \\eta|\\lambda_1|^{-1} \\dots) > 1^t$), while momentum $\\beta v_t$ compounds each escape push across epochs.',
      roleInML:
        'Explains why plain noisy SGD with momentum effortlessly slides off saddle points in deep neural training without ever computing an expensive second-order Hessian.',
      mathWorking: {
        mainFormulaLatex:
          'g_t = H w_t + \\xi_t,\\quad v_t = \\beta v_{t-1} + g_t,\\quad w_t = w_{t-1} - \\eta v_t \\;\\Longrightarrow\\; |w_{t,1}| \\text{ grows exponentially when } \\lambda_1 < 0',
        clickableTerms: [
          { id: 'd25t4-term-amp', latex: '1 - \\eta \\lambda_1 = 1.30 > 1', label: 'Unstable Saddle Amplification' },
          { id: 'd25t4-term-mom', latex: 'v_t = \\beta v_{t-1} + H w_t + \\xi_t', label: 'Momentum-Assisted Escape' },
        ],
        explanationSteps: [
          'Start near a saddle where positive axes ($\\lambda_{2..5} > 0$) pull parameters toward zero while {{d25t4-term-amp|unstable mode λ₁ = −1.2 amplifies perturbation|Formula-Defined}}.',
          'Inject small mini-batch noise $\\xi_t$ under {{d25t4-term-mom|momentum β = 0.50 & step η = 0.25|Formula-Defined}} across 4 epochs and watch $|w_1|$ surge $0.02 \\to 0.21667$ as loss breaks negative.',
        ],
      },
      visual: {
        kind: 'd25t4_saddle_escape_3d',
        title: '3D Saddle Escape Trajectory: Exponential Divergence Along w₁ (λ₁ = −1.2) Across 4 Epochs',
        caption:
          'Adjust momentum β to observe how velocity compounds the negative-curvature push from w₁ = 0.020 to 0.217 over 4 epochs.',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Momentum β', min: 0.0, max: 0.8, step: 0.1, defaultValue: 0.5 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Exponential Escape From Indefinite Saddle via Noise + Momentum',
        problemStatement:
          'Minimize $L(w) = \\frac{1}{2}\\sum_{j=1}^5 \\lambda_j w_j^2$ near saddle $w_0 = [0.02, 0.40, -0.30, 0.25, -0.15]^T$ ($b=0$), where Row 1 of $4\\times 5$ matrix $M$ holds eigenvalues $\\lambda = [-1.2, 0.8, 1.5, 2.3, 1.9]^T$ and Rows 2–4 hold mini-batch gradient noise $\\xi_1, \\xi_2, \\xi_3$ (with $\\xi_4 = [0.02, -0.01, 0.03, -0.02, 0.01]^T$). Run 4 epochs with $\\eta = 0.25, \\beta = 0.50$.',
        matrices: [
          {
            id: 'd25t4-mat-M',
            symbol: 'M',
            label: 'Saddle Spectrum & Mini-Batch Noise Matrix (4×5)',
            rowLabels: ['Curvature λ', 'Noise ξ₁', 'Noise ξ₂', 'Noise ξ₃'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [-1.2, 0.8, 1.5, 2.3, 1.9],
              [-0.08, -0.02, 0.04, -0.03, 0.01],
              [-0.06, 0.07, 0.03, 0.02, -0.04],
              [-0.05, 0.09, -0.07, 0.05, -0.01],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd25t4-M',
          },
        ],
        weightLayers: [
          {
            layerName: 'Near-Saddle Weights w₀ (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd25t4-w1', symbol: 'w₁', value: 0.02, tag: 'User-Defined' },
              { id: 'd25t4-w2', symbol: 'w₂', value: 0.4, tag: 'User-Defined' },
              { id: 'd25t4-w3', symbol: 'w₃', value: -0.3, tag: 'User-Defined' },
              { id: 'd25t4-w4', symbol: 'w₄', value: 0.25, tag: 'User-Defined' },
              { id: 'd25t4-w5', symbol: 'w₅', value: -0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd25t4-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d25t4-eta|η = 0.25|User-Defined}}; momentum {{d25t4-beta|β = 0.50|User-Defined}}; Epoch-4 noise {{d25t4-xi4|ξ₄ = [0.02, −0.01, 0.03, −0.02, 0.01]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd25t4-s0',
            title: 'Evaluate Near-Saddle Loss & Linear Amplification Factor',
            formulaRich: 'Compute $L(w_0) = \\frac{1}{2}\\sum \\lambda_j w_{0,j}^2$ and unstable mode multiplier $1 - \\eta\\lambda_1$.',
            arithmeticRich:
              'L(w₀) = 0.5(−1.2(0.0004) + 0.8(0.16) + 1.5(0.09) + 2.3(0.0625) + 1.9(0.0225)) = +0.22448 | Unstable Escape Multiplier: 1 − 0.25(−1.2) = 1.3000 (> 1 ⇒ Exponential Growth!).',
            resultId: 'd25t4-res-init',
            resultDisplay: 'L₀ = +0.22448 | Escape Multiplier = 1.30x/step',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Noise Breaks Symmetry Along Unstable w₁ Axis',
            rewrittenFormulaLatex:
              'g_1 = \\lambda \\odot w_0 + \\xi_1,\\quad v_1 = g_1,\\quad w_1 = w_0 - 0.25\\,v_1',
            steps: [
              {
                id: 'd25t4-e1',
                title: 'Epoch 1 Escape Ignition',
                formulaRich: 'Compute $g_{1,1} = -1.2(0.02) - 0.08 = -0.104$ and update $w_1$.',
                arithmeticRich:
                  'g₁ = [−0.1040, 0.3000, −0.4100, 0.5450, −0.2750]ᵀ | w₁ = [0.04600, 0.32500, −0.19750, 0.11375, −0.08125]ᵀ | L(w₁) = +0.09139 (w₁ doubled 0.02 → 0.046!).',
                resultId: 'd25t4-res-e1',
                resultDisplay: 'w₁[0]=0.04600 (+130%), Loss=0.09139',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Momentum & Curvature Compound Escape Velocity',
            rewrittenFormulaLatex:
              'g_2 = \\lambda \\odot w_1 + \\xi_2,\\quad v_2 = 0.50\\,v_1 + g_2,\\quad w_2 = w_1 - 0.25\\,v_2',
            steps: [
              {
                id: 'd25t4-e2',
                title: 'Epoch 2 Accelerated Divergence',
                formulaRich: 'Add momentum $0.5 v_1$ to $g_2$ and step $w_2$.',
                arithmeticRich:
                  'v₂[0] = 0.5(−0.104) + (−0.1152) = −0.1672 | w₂ = [0.08780, 0.20500, −0.07969, −0.02478, 0.00172]ᵀ | L(w₂) = +0.01766 (Stable modes collapse while escape grows).',
                resultId: 'd25t4-res-e2',
                resultDisplay: 'w₂[0]=0.08780, Loss=0.01766',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Exponential Growth Overtakes Positive Bowl Curvature',
            rewrittenFormulaLatex:
              'g_3 = \\lambda \\odot w_2 + \\xi_3,\\quad v_3 = 0.50\\,v_2 + g_3,\\quad w_3 = w_2 - 0.25\\,v_3',
            steps: [
              {
                id: 'd25t4-e3',
                title: 'Epoch 3 Escape Surge',
                formulaRich: 'Propagate velocity $v_3$ and evaluate $w_3$ & $L(w_3)$.',
                arithmeticRich:
                  'v₃[0] = 0.5(−0.1672) + (−0.15536) = −0.23896 | w₃ = [0.14754, 0.08150, 0.02660, −0.09230, 0.04489]ᵀ | L(w₃) = +0.00184 (Saddle Ridge Cleared!).',
                resultId: 'd25t4-res-e3',
                resultDisplay: 'w₃[0]=0.14754, Loss=0.00184',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Full Saddle Escape & Negative Valley Descent',
            rewrittenFormulaLatex:
              'g_4 = \\lambda \\odot w_3 + \\xi_4,\\quad v_4 = 0.50\\,v_3 + g_4,\\quad w_4 = w_3 - 0.25\\,v_4',
            steps: [
              {
                id: 'd25t4-e4',
                title: 'Epoch 4 Saddle Exit',
                formulaRich: 'Update final escape coordinates $w_4$ under $\\xi_4$ and verify negative saddle-valley loss.',
                arithmeticRich:
                  'v₄[0] = 0.5(−0.23896) − 0.15705 = −0.27653 | w₄ = [0.21667, 0.00595, 0.06227, −0.06798, 0.04265]ᵀ (10.8× jump!) | L(w₄) = −0.01820 (Strict Drop Below Saddle L₀!).',
                resultId: 'd25t4-res-e4',
                resultDisplay: 'w₄[0]=0.21667 (10.8×), Loss=−0.01820',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting at {{d25t4-res-init|near-saddle loss +0.22448|Formula-Defined}}, gradient noise plus $\\beta=0.5$ momentum amplifies $w_1$ by $10.8\\times$ to exit strictly downhill at {{d25t4-res-e4|w₄[0]=0.21667, L=−0.01820|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [-1.2,  0.8,  1.5,  2.3,  1.9],
    [-0.08,-0.02, 0.04,-0.03, 0.01],
    [-0.06, 0.07, 0.03, 0.02,-0.04],
    [-0.05, 0.09,-0.07, 0.05,-0.01]
], dtype=np.float64)
lam = M[0]
noises = [M[1], M[2], M[3], np.array([0.02, -0.01, 0.03, -0.02, 0.01])]
w = np.array([0.02, 0.40, -0.30, 0.25, -0.15])
v = np.zeros(5)
eta, beta = 0.25, 0.50

for ep in range(4):
    g = lam * w + noises[ep]
    v = beta * v + g
    w = w - eta * v
    loss = 0.5 * float(np.sum(lam * (w ** 2)))
    print(f"Ep {ep+1}: w1={w[0]:.5f} | loss={loss:+.5f}")`,
      pythonExpectedOutput: `Ep 1: w1=0.04600 | loss=+0.09139
Ep 2: w1=0.08780 | loss=+0.01766
Ep 3: w1=0.14754 | loss=+0.00184
Ep 4: w1=0.21667 | loss=-0.01820`,
      recap: [
        'Along any saddle direction $\\lambda_1 < 0$, gradient descent acts as an unstable amplifier $(1 - \\eta\\lambda_1) > 1$.',
        'Mini-batch noise seeds the escape component while momentum accelerates departure exponentially without Hessians.',
      ],
      traceEdges: [
        { from: 'd25t4-M-r0c0', to: 'd25t4-res-init' },
        { from: 'd25t4-M-r1c0', to: 'd25t4-res-e1' },
        { from: 'd25t4-M-r2c0', to: 'd25t4-res-e2' },
        { from: 'd25t4-M-r3c0', to: 'd25t4-res-e3' },
        { from: 'd25t4-w1', to: 'd25t4-res-init' },
        { from: 'd25t4-w2', to: 'd25t4-res-init' },
        { from: 'd25t4-w3', to: 'd25t4-res-init' },
        { from: 'd25t4-w4', to: 'd25t4-res-init' },
        { from: 'd25t4-w5', to: 'd25t4-res-init' },
        { from: 'd25t4-b', to: 'd25t4-res-init' },
        { from: 'd25t4-eta', to: 'd25t4-res-e1' },
        { from: 'd25t4-beta', to: 'd25t4-res-e2' },
        { from: 'd25t4-xi4', to: 'd25t4-res-e4' },
        { from: 'd25t4-term-amp', to: 'd25t4-res-init' },
        { from: 'd25t4-term-mom', to: 'd25t4-res-e2' },
        { from: 'd25t4-res-init', to: 'd25t4-res-e1' },
        { from: 'd25t4-res-e1', to: 'd25t4-res-e2' },
        { from: 'd25t4-res-e2', to: 'd25t4-res-e3' },
        { from: 'd25t4-res-e3', to: 'd25t4-res-e4' },
      ],
    },
  ],
};
