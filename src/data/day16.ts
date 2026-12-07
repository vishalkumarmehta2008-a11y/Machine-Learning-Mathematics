import type { DayModule } from '../types/notes';

export const day16Module: DayModule = {
  dayNumber: 16,
  title: "Convex Sets, Convex Functions & Jensen's Inequality",
  shortLabel: 'Convexity & Jensen',
  mlApplication: 'Variational Lower Bounds & Convex Surrogate Losses',
  topics: [
    {
      id: 'd16t1',
      dayNumber: 16,
      topicNumber: 1,
      title: 'Convex Sets (Line Segment Closure) & Convex Functions (Chord Above Graph)',
      subtitle: 'Geometric Closure and Global Basin Guarantees Without Spurious Local Minima',
      definition:
        'A set $\\mathcal{C} \\subseteq \\mathbb{R}^d$ is convex if for any $u, v \\in \\mathcal{C}$ and weight $\\lambda \\in [0, 1]$, the segment point $z = \\lambda u + (1 - \\lambda) v$ stays inside $\\mathcal{C}$. A function $f: \\mathcal{C} \\to \\mathbb{R}$ is convex if every secant chord lies on or above the function graph: $f(\\lambda u + (1 - \\lambda) v) \\le \\lambda f(u) + (1 - \\lambda) f(v)$.',
      roleInML:
        'Logistic Regression, Ridge Regression, L1 Lasso, SVM hinge loss, and KL divergence optimization are strictly convex over $\\mathbb{R}^d$ or probability simplices $\\Delta^{n-1}$: every local minimum is guaranteed to be the unique global minimum.',
      mathWorking: {
        mainFormulaLatex:
          'z = \\lambda u + (1 - \\lambda) v \\in \\mathcal{C}, \\qquad f\\big(\\lambda u + (1 - \\lambda) v\\big) \\le \\lambda f(u) + (1 - \\lambda) f(v)',
        clickableTerms: [
          { id: 'd16t1-term-z', latex: 'z = \\lambda u + (1-\\lambda)v', label: 'Convex Interpolation' },
          { id: 'd16t1-term-chord', latex: '\\lambda f(u) + (1-\\lambda)f(v)', label: 'Secant Chord Height' },
        ],
        explanationSteps: [
          'Interpolate parameter vector {{d16t1-term-z|z = λu + (1-λ)v|Formula-Defined}} inside convex domain $\\mathbb{R}^5$.',
          'Evaluate quadratic energy $f(w) = \\frac{1}{2}\\|Xw\\|_2^2$ at $u$, $v$, and $z$ to verify $f(z)$ lies strictly below the {{d16t1-term-chord|chord height|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd16t1_convex_chord_3d',
        title: '3D Convex Paraboloid Surface & Secant Chord Lying Strictly Above f(z)',
        caption:
          'Slide mixing fraction λ ∈ [0, 1] along the line segment connecting u and v to inspect the convex slack Gap = Chord − f(z) ≥ 0.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Segment Mix λ', min: 0.0, max: 1.0, step: 0.1, defaultValue: 0.4 },
        ],
      },
      example: {
        scenarioTitle: 'Chord-Above-Graph Verification for Linear Least-Squares Loss f(w) = ½||Xw||₂²',
        problemStatement:
          'Verify Jensen chord convexity for $f(w) = \\frac{1}{2}\\|Xw\\|_2^2$ on unique $4 \\times 5$ data matrix $X$ between anchor weights $u = [1.0, 0.5, -0.5, 0.2, 0.4]^T$ and $v = [-0.2, 1.1, 0.7, -0.6, 0.8]^T$ at mix parameter $\\lambda = 0.4$.',
        matrices: [
          {
            id: 'd16t1-mat-X',
            symbol: 'X',
            label: 'Convex Feature Matrix (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.4, -0.6, 0.9, 1.1, -0.3],
              [-0.8, 1.7, 0.2, -1.2, 0.7],
              [0.5, 1.0, -1.5, 0.4, 1.6],
              [1.9, -0.9, 0.3, 0.8, -1.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd16t1-X',
          },
        ],
        givenValuesRich:
          'Endpoints {{d16t1-u|u = [1.0, 0.5, -0.5, 0.2, 0.4]ᵀ|User-Defined}} and {{d16t1-v|v = [-0.2, 1.1, 0.7, -0.6, 0.8]ᵀ|User-Defined}}; segment weight {{d16t1-lam|λ = 0.4|User-Defined}}.',
        steps: [
          {
            id: 'd16t1-s1',
            title: 'Compute Endpoint Losses f(u), f(v) and Convex Blend z = 0.4u + 0.6v',
            formulaRich: 'Evaluate $Xu$, $Xv$, their half-squared norms, and interpolated point $z$.',
            arithmeticRich:
              'Xu = [0.75, -0.01, 2.47, 1.02]ᵀ → f(u) = 0.5(0.5625 + 0.0001 + 6.1009 + 1.0404) = 3.8520 | Xv = [-1.21, 3.45, 0.99, -2.52]ᵀ → f(v) = 0.5(1.4641 + 11.9025 + 0.9801 + 6.3504) = 10.3486 | z = 0.4u + 0.6v = [0.28, 0.86, 0.22, -0.28, 0.64]ᵀ.',
            resultId: 'd16t1-res-end',
            resultDisplay: 'f(u) = 3.8520, f(v) = 10.3486, z = [0.28, 0.86, 0.22, -0.28, 0.64]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd16t1-s2',
            title: 'Verify Convexity Inequality: f(z) ≤ 0.4 f(u) + 0.6 f(v)',
            formulaRich: 'Compare midpoint height $f(z)$ against secant chord height.',
            arithmeticRich:
              'Xz = [-0.426, 2.066, 1.582, -1.104]ᵀ → f(z) = 0.5(0.1815 + 4.2684 + 2.5027 + 1.2188) = 4.0857 | Secant Chord = 0.4(3.8520) + 0.6(10.3486) = 1.5408 + 6.2092 = 7.7499 | Convexity Gap = 7.7499 - 4.0857 = +3.6642 ≥ 0 (Strictly Below Chord!).',
            resultId: 'd16t1-res-chord',
            resultDisplay: 'f(z) = 4.0857 ≤ Chord = 7.7499 (Gap +3.6642)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Interpolating endpoints {{d16t1-res-end|f(u)=3.85, f(v)=10.35|Formula-Defined}} yields curve point strictly below secant line {{d16t1-res-chord|4.0857 ≤ 7.7499|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4, -0.6,  0.9,  1.1, -0.3],
    [-0.8,  1.7,  0.2, -1.2,  0.7],
    [ 0.5,  1.0, -1.5,  0.4,  1.6],
    [ 1.9, -0.9,  0.3,  0.8, -1.1]
], dtype=np.float64)
u = np.array([1.0, 0.5, -0.5, 0.2, 0.4])
v = np.array([-0.2, 1.1, 0.7, -0.6, 0.8])
lam = 0.4
f = lambda w: float(0.5 * np.sum((X @ w)**2))

z = lam * u + (1 - lam) * v
print("f(u):", round(f(u), 4), "f(v):", round(f(v), 4))
print("f(z):", round(f(z), 4), "<= Chord:", round(lam*f(u) + (1-lam)*f(v), 4))`,
      pythonExpectedOutput: `f(u): 3.852 f(v): 10.3486
f(z): 4.0857 <= Chord: 7.7499`,
      recap: [
        'Convex sets contain the entire line segment connecting any two member points.',
        'Convex functions curve upward so every chord lies above the surface graph.',
      ],
      traceEdges: [
        { from: 'd16t1-X-r0c0', to: 'd16t1-res-end' },
        { from: 'd16t1-u', to: 'd16t1-res-end' },
        { from: 'd16t1-v', to: 'd16t1-res-end' },
        { from: 'd16t1-lam', to: 'd16t1-res-end' },
        { from: 'd16t1-res-end', to: 'd16t1-res-chord' },
      ],
    },
    {
      id: 'd16t2',
      dayNumber: 16,
      topicNumber: 2,
      title: 'First-Order Tangent Lower Bound & Second-Order Hessian Condition (∇²f ⪰ 0)',
      subtitle: 'Proving Global Supporting Planes & Non-Negative Eigenvalue Curvature for Smooth Functions',
      definition:
        'A differentiable function $f$ is convex iff its first-order Taylor hyperplane globally underestimates the surface everywhere: $f(w_1) \\ge f(w_0) + \\nabla f(w_0)^T (w_1 - w_0)$. Twice-differentiable $f$ is convex iff its Hessian matrix is positive semidefinite everywhere: $\\nabla^2 f(w) \\succeq 0$ (all eigenvalues $\\lambda_i \\ge 0$).',
      roleInML:
        'First-order convexity powers cutting-plane methods, online convex regret proofs, and Mirror Descent; Hessian PSD guarantees ($X^T X \\succeq 0$) certify that linear, logistic, and ridge objectives bend strictly upward in every parameter direction.',
      mathWorking: {
        mainFormulaLatex:
          'f(w_1) \\ge f(w_0) + \\nabla f(w_0)^T (w_1 - w_0), \\qquad H = \\nabla^2 f(w) = X^T X \\succeq 0',
        clickableTerms: [
          { id: 'd16t2-term-tan', latex: 'f(w_0) + g_0^T \\Delta w', label: 'Supporting Tangent Plane' },
          { id: 'd16t2-term-psd', latex: 'H = X^T X \\succeq 0', label: 'PSD Hessian Curvature' },
        ],
        explanationSteps: [
          'Evaluate linear supporting hyperplane {{d16t2-term-tan|f(w₀) + g₀ᵀΔw|Formula-Defined}} at anchor $w_0$ and prove true loss $f(w_1)$ sits strictly above it.',
          'Compute eigenvalues of {{d16t2-term-psd|H = XᵀX|Formula-Defined}} to prove $\\lambda_i \\ge 0$ globally.',
        ],
      },
      visual: {
        kind: 'd16t2_tangent_hessian_3d',
        title: '3D Convex Bowl vs. Supporting First-Order Tangent Hyperplane Always Below Surface',
        caption:
          'Move shift Δw away from tangent anchor w₀ to verify that convex curvature ½ΔwᵀHΔw ≥ 0 keeps the surface above the plane everywhere.',
        is3D: true,
        controls: [
          { id: 'step', label: 'Perturbation Scale α', min: -1.5, max: 1.5, step: 0.25, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'First-Order Tangent Lower Bound & PSD Hessian Eigenvalue Verification',
        problemStatement:
          'For convex loss $f(w) = \\frac{1}{2} w^T (X^T X) w$ on unique $4 \\times 5$ matrix $X$, verify the tangent plane lower bound between $w_0 = [0.6, -0.4, 0.2, 0.5, -0.1]^T$ and $w_1 = [1.0, -0.2, 0.5, 0.3, 0.2]^T$, and compute all eigenvalues of $H = X^T X$ proving $H \\succeq 0$.',
        matrices: [
          {
            id: 'd16t2-mat-X',
            symbol: 'X',
            label: 'Design Matrix Defining Hessian H = XᵀX (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.3, -0.5, 0.7, 1.5, -0.4],
              [-0.9, 1.8, 0.1, -1.0, 0.6],
              [0.4, 0.9, -1.6, 0.3, 1.4],
              [2.0, -1.1, 0.2, 0.8, -1.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd16t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Expansion Anchor Weights w₀ (5 distinct weights) + Bias Anchor b',
            weights: [
              { id: 'd16t2-w1', symbol: 'w₀,₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd16t2-w2', symbol: 'w₀,₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd16t2-w3', symbol: 'w₀,₃', value: 0.2, tag: 'User-Defined' },
              { id: 'd16t2-w4', symbol: 'w₀,₄', value: 0.5, tag: 'User-Defined' },
              { id: 'd16t2-w5', symbol: 'w₀,₅', value: -0.1, tag: 'User-Defined' },
            ],
            bias: { id: 'd16t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Target point {{d16t2-w1t|w₁ = [1.0, -0.2, 0.5, 0.3, 0.2]ᵀ|User-Defined}}; displacement {{d16t2-dw|Δw = w₁ - w₀ = [0.4, 0.2, 0.3, -0.2, 0.3]ᵀ|Formula-Defined}}.',
        steps: [
          {
            id: 'd16t2-s1',
            title: 'Compute Gradient g₀ = XᵀXw₀ & Tangent Lower Bound T₁(w₁)',
            formulaRich: 'Evaluate $f(w_0)$, $g_0 = X^T(Xw_0)$, and tangent plane $f(w_0) + g_0^T \\Delta w$.',
            arithmeticRich:
              'Xw₀ = [1.91, -1.80, -0.43, 2.20]ᵀ → f(w₀) = 5.9565 | g₀ = Xᵀ(Xw₀) = [8.331, -7.002, 2.285, 6.296, -5.086]ᵀ | g₀ᵀΔw = 8.331(0.4) - 7.002(0.2) + 2.285(0.3) + 6.296(-0.2) - 5.086(0.3) = 3.3324 - 1.4004 + 0.6855 - 1.2592 - 1.5258 = -0.1675 | Tangent T₁ = 5.9565 - 0.1675 = 5.7890.',
            resultId: 'd16t2-res-tan',
            resultDisplay: 'Tangent Lower Bound T₁ = 5.7890',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd16t2-s2',
            title: 'Verify f(w₁) ≥ T₁(w₁) and Check All Eigenvalues of H = XᵀX ≥ 0',
            formulaRich: 'Compare exact $f(w_1)$ against tangent bound $5.7890$ and confirm $H \\succeq 0$.',
            arithmeticRich:
              'Xw₁ = [2.22, -1.39, -0.05, 2.26]ᵀ → f(w₁) = 0.5(4.9284 + 1.9321 + 0.0025 + 5.1076) = 5.9265 ≥ 5.7890 (Excess Curvature = +0.1375 ≥ 0) | Eigenvalues(XᵀX) = [16.1328, 4.8683, 1.3640, 0.8049, 0.0000] (All λᵢ ≥ 0 ⇒ H ⪰ 0 globally!).',
            resultId: 'd16t2-res-hess',
            resultDisplay: 'f(w₁) = 5.9265 ≥ 5.7890; λ(H) ≥ 0 (PSD)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'First-order hyperplane {{d16t2-res-tan|T₁ = 5.7890|Formula-Defined}} strictly underestimates true loss {{d16t2-res-hess|5.9265 (H ⪰ 0)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.3, -0.5,  0.7,  1.5, -0.4],
    [-0.9,  1.8,  0.1, -1.0,  0.6],
    [ 0.4,  0.9, -1.6,  0.3,  1.4],
    [ 2.0, -1.1,  0.2,  0.8, -1.2]
], dtype=np.float64)
w0 = np.array([0.6, -0.4, 0.2, 0.5, -0.1])
w1 = np.array([1.0, -0.2, 0.5, 0.3, 0.2])

H = X.T @ X
f = lambda w: float(0.5 * w @ H @ w)
g0 = H @ w0
t1 = f(w0) + float(g0 @ (w1 - w0))
eigs = np.sort(np.linalg.eigvalsh(H))[::-1]
print("Tangent bound:", round(t1, 4), "<= f(w1):", round(f(w1), 4))
print("Hessian eigs :", np.round(eigs, 4))`,
      pythonExpectedOutput: `Tangent bound: 5.789 <= f(w1): 5.9265
Hessian eigs : [16.1328  4.8683  1.364   0.8049 -0.    ]`,
      recap: [
        'Every convex surface sits globally on or above all of its tangent planes.',
        '$H = \\nabla^2 f \\succeq 0$ guarantees non-negative directional curvature everywhere.',
      ],
      traceEdges: [
        { from: 'd16t2-X-r0c0', to: 'd16t2-res-tan' },
        { from: 'd16t2-X-r0c0', to: 'd16t2-res-hess' },
        { from: 'd16t2-w1', to: 'd16t2-res-tan' },
        { from: 'd16t2-b', to: 'd16t2-res-tan' },
        { from: 'd16t2-w1t', to: 'd16t2-res-hess' },
        { from: 'd16t2-dw', to: 'd16t2-res-tan' },
        { from: 'd16t2-res-tan', to: 'd16t2-res-hess' },
      ],
    },
    {
      id: 'd16t3',
      dayNumber: 16,
      topicNumber: 3,
      title: "Epigraphs (epi(f)) & Jensen's Inequality (E[f(X)] ≥ f(E[X]); Concave: log E[X] ≥ E[log X])",
      subtitle: 'Extending Two-Point Chord Convexity to Arbitrary Probability Expectations',
      definition:
        "The epigraph $\\text{epi}(f) = \\{(x, t) : t \\ge f(x)\\}$ is the geometric region lying on or above a curve; $f$ is convex iff $\\text{epi}(f)$ is a convex set. By induction over probability weights, any convex $f$ obeys Jensen's Inequality $\\mathbb{E}[f(Z)] \\ge f(\\mathbb{E}[Z])$, while any concave $g$ (like $\\log$) reverses direction: $\\log \\mathbb{E}[Z] \\ge \\mathbb{E}[\\log Z]$.",
      roleInML:
        "Jensen's inequality for concave $\\log(\\cdot)$ proves Gibbs' inequality $D_{\\text{KL}}(P \\| Q) \\ge 0$, derives the EM algorithm and Variational ELBO, and explains why stochastic weight averaging and dropout act as regularizers.",
      mathWorking: {
        mainFormulaLatex:
          '\\text{Convex: } \\mathbb{E}[f(Z)] \\ge f(\\mathbb{E}[Z]), \\qquad \\text{Concave } \\log: \\; \\log \\mathbb{E}[Z] \\ge \\mathbb{E}[\\log Z]',
        clickableTerms: [
          { id: 'd16t3-term-conv', latex: '\\mathbb{E}[Z^2] \\ge (\\mathbb{E}[Z])^2', label: 'Convex Jensen Bound' },
          { id: 'd16t3-term-log', latex: '\\log \\mathbb{E}[Z] \\ge \\mathbb{E}[\\log Z]', label: 'Concave Log-Jensen Bound' },
        ],
        explanationSteps: [
          'Verify {{d16t3-term-conv|𝔼[Z²] ≥ (𝔼[Z])²|Formula-Defined}} (difference equals exact variance $\\text{Var}(Z) > 0$).',
          'Flip inequality for concave logarithm {{d16t3-term-log|log 𝔼[Z] ≥ 𝔼[log Z]|Formula-Defined}}, creating the strict non-negative Jensen gap powering ELBO.',
        ],
      },
      visual: {
        kind: 'd16t3_epigraph_jensen_3d',
        title: '3D Epigraph Region & Jensen Gap Surface Between E[Z²] and (E[Z])²',
        caption:
          'Shift probability mass p₁ on discrete outcomes to watch the epigraph variance slack E[Z²] − (E[Z])² expand and contract.',
        is3D: true,
        controls: [
          { id: 'p1', label: 'Tail Weight p₁', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.10 },
        ],
      },
      example: {
        scenarioTitle: 'Discrete Expectation Audit of Convex Variance & Concave Log-Likelihood Gap',
        problemStatement:
          'Take Row 1 outcomes $Z = [0.6, 1.2, 2.4, 3.0, 1.8]$ from positive $4 \\times 5$ matrix $M$ under discrete distribution $p = [0.10, 0.20, 0.30, 0.25, 0.15]$. Prove convex Jensen $\\mathbb{E}[Z^2] \\ge (\\mathbb{E}[Z])^2$ AND concave Jensen $\\ln \\mathbb{E}[Z] \\ge \\mathbb{E}[\\ln Z]$.',
        matrices: [
          {
            id: 'd16t3-mat-M',
            symbol: 'M',
            label: 'Positive Likelihood Ratio Samples (4×5)',
            rowLabels: ['Batch 1', 'Batch 2', 'Batch 3', 'Batch 4'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.6, 1.2, 2.4, 3.0, 1.8],
              [0.9, 1.5, 2.1, 2.7, 3.3],
              [0.4, 1.1, 1.9, 2.8, 3.6],
              [0.8, 1.4, 2.2, 2.9, 3.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd16t3-M',
          },
        ],
        givenValuesRich:
          'Discrete weights {{d16t3-p|p = [0.10, 0.20, 0.30, 0.25, 0.15]|User-Defined}} ($\\sum p_j = 1.0$).',
        steps: [
          {
            id: 'd16t3-s1',
            title: 'Compute E[Z] and Convex Jensen Gap E[Z²] - (E[Z])²',
            formulaRich: 'Evaluate expectation $\\mathbb{E}[Z] = \\sum p_j z_j$ and second moment $\\mathbb{E}[Z^2]$.',
            arithmeticRich:
              'E[Z] = 0.10(0.6) + 0.20(1.2) + 0.30(2.4) + 0.25(3.0) + 0.15(1.8) = 0.06 + 0.24 + 0.72 + 0.75 + 0.27 = 2.0400 | (E[Z])² = 2.04² = 4.1616 | E[Z²] = 0.10(0.36) + 0.20(1.44) + 0.30(5.76) + 0.25(9.00) + 0.15(3.24) = 0.036 + 0.288 + 1.728 + 2.250 + 0.486 = 4.7880 ≥ 4.1616 (Gap = Var(Z) = 0.6264!).',
            resultId: 'd16t3-res-conv',
            resultDisplay: 'E[Z²] = 4.7880 ≥ (E[Z])² = 4.1616 (Var = 0.6264)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd16t3-s2',
            title: 'Verify Concave Log-Jensen Inequality: ln(E[Z]) ≥ E[ln Z]',
            formulaRich: 'Compare $\\ln(2.0400)$ against weighted sum of natural logs $\\sum p_j \\ln(z_j)$.',
            arithmeticRich:
              'ln(E[Z]) = ln(2.0400) = +0.7129 | ln(z) = [-0.5108, 0.1823, 0.8755, 1.0986, 0.5878] | E[ln Z] = 0.10(-0.5108) + 0.20(0.1823) + 0.30(0.8755) + 0.25(1.0986) + 0.15(0.5878) = -0.0511 + 0.0365 + 0.2626 + 0.2747 + 0.0882 = +0.6108 ≤ 0.7129 (Concave Jensen Gap = +0.1021!).',
            resultId: 'd16t3-res-log',
            resultDisplay: 'ln(E[Z]) = 0.7129 ≥ E[ln Z] = 0.6108',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Convex quadratic satisfies {{d16t3-res-conv|4.7880 ≥ 4.1616|Formula-Defined}} while concave logarithm flips direction {{d16t3-res-log|0.7129 ≥ 0.6108|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [0.6, 1.2, 2.4, 3.0, 1.8],
    [0.9, 1.5, 2.1, 2.7, 3.3],
    [0.4, 1.1, 1.9, 2.8, 3.6],
    [0.8, 1.4, 2.2, 2.9, 3.5]
], dtype=np.float64)
p = np.array([0.10, 0.20, 0.30, 0.25, 0.15])
z = M[0]

ez = float(p @ z)
print("Convex : E[Z^2] =", round(float(p @ (z**2)), 4), ">=", round(ez**2, 4))
print("Concave: ln(E[Z]) =", round(float(np.log(ez)), 4), ">=", round(float(p @ np.log(z)), 4))`,
      pythonExpectedOutput: `Convex : E[Z^2] = 4.788 >= 4.1616
Concave: ln(E[Z]) = 0.7129 >= 0.6108`,
      recap: [
        'Epigraph geometry links function convexity directly to set convexity above the graph.',
        'Jensen reverses for concave functions ($\log \\mathbb{E}[Z] \\ge \\mathbb{E}[\\log Z]$), establishing the foundation for variational bounds.',
      ],
      traceEdges: [
        { from: 'd16t3-M-r0c0', to: 'd16t3-res-conv' },
        { from: 'd16t3-p', to: 'd16t3-res-conv' },
        { from: 'd16t3-res-conv', to: 'd16t3-res-log' },
      ],
    },
    {
      id: 'd16t4',
      dayNumber: 16,
      topicNumber: 4,
      title: 'Foundational Derivation of Evidence Lower Bound (ELBO) in VAEs & Diffusion',
      subtitle: 'Using Concave Log-Jensen to Turn Intractable Marginal Likelihoods Into Tractable Training Objectives',
      definition:
        "In generative models, marginal log-evidence $\\log p(x) = \\log \\int p(x, z)\\,dz$ is intractable. Multiplying and dividing by variational encoder $q_\\phi(z|x)$ and applying concave log-Jensen yields the Evidence Lower Bound: $\\log p(x) = \\log \\mathbb{E}_{q}[p(x,z)/q(z|x)] \\ge \\mathbb{E}_{q}[\\log p(x|z)] - D_{\\text{KL}}(q_\\phi(z|x) \\| p(z)) = \\text{ELBO}(q)$.",
      roleInML:
        'Maximizing ELBO simultaneously trains VAEs, Latent Diffusion models (Stable Diffusion), and DDPMs: the first term forces crisp reconstruction while $-D_{\\text{KL}}$ regularizes latents toward a standard Gaussian prior.',
      mathWorking: {
        mainFormulaLatex:
          '\\log p(x) \\ge \\underbrace{\\mathbb{E}_{q_\\phi(z|x)}[\\log p_\\theta(x|z)]}_{\\text{Reconstruction Fidelity}} - \\underbrace{D_{\\text{KL}}(q_\\phi(z|x) \\| p(z))}_{\\text{Gaussian Prior KL}} = \\operatorname{ELBO}',
        clickableTerms: [
          { id: 'd16t4-term-rec', latex: '\\mathbb{E}_q[\\log p(x|z)]', label: 'Reconstruction Fidelity' },
          { id: 'd16t4-term-kl', latex: 'D_{\\text{KL}}(q \\| p)', label: 'Gaussian KL Penalty' },
        ],
        explanationSteps: [
          'Decode latent sample $z$ via $4 \\times 5$ linear decoder $W_{\\text{dec}}$ to measure squared reconstruction fidelity {{d16t4-term-rec|𝔼_q[log p(x|z)]|Formula-Defined}}.',
          'Compute exact analytical Gaussian KL divergence {{d16t4-term-kl|D_KL(q‖p)|Formula-Defined}} and sum to obtain ELBO.',
        ],
      },
      visual: {
        kind: 'd16t4_elbo_bound_3d',
        title: '3D VAE ELBO Surface Across Posterior Mean μ_q and Standard Deviation σ_q',
        caption:
          'Vary posterior spread σ_q to see the competing trade-off between reconstruction likelihood and prior KL divergence penalty.',
        is3D: true,
        controls: [
          { id: 'sigQ', label: 'Posterior Std σ_q', min: 0.2, max: 1.8, step: 0.1, defaultValue: 0.6 },
        ],
      },
      example: {
        scenarioTitle: 'VAE Decoder Reconstruction Loss & Analytical Gaussian ELBO Computation',
        problemStatement:
          'Decode latent code $z = [0.8, -0.4, 0.5, 0.2, -0.6]^T$ through unique $4 \\times 5$ VAE linear decoder $W_{\\text{dec}}$ against target image patch $x_{\\text{obs}} = [0.6, -0.9, 0.4, 1.3]^T$. Compute reconstruction penalty $\\frac{1}{2}\\|x_{\\text{obs}} - W_{\\text{dec}} z\\|_2^2$ and 1D encoder KL $D_{\\text{KL}}(\\mathcal{N}(\\mu_q=0.8, \\sigma_q^2=0.36) \\| \\mathcal{N}(0, 1))$ to obtain exact ELBO.',
        matrices: [
          {
            id: 'd16t4-mat-W',
            symbol: 'W_dec',
            label: 'VAE Linear Decoder Matrix (4×5)',
            rowLabels: ['Pix 1', 'Pix 2', 'Pix 3', 'Pix 4'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.8, -0.3, 0.5, 1.1, -0.6],
              [-0.4, 1.2, 0.2, -0.7, 0.9],
              [0.6, 0.1, -1.0, 0.4, 1.3],
              [1.4, -0.8, 0.3, 0.7, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd16t4-W',
          },
        ],
        givenValuesRich:
          'Latent draw {{d16t4-z|z = [0.8, -0.4, 0.5, 0.2, -0.6]ᵀ|User-Defined}}; observation {{d16t4-x|x_obs = [0.6, -0.9, 0.4, 1.3]ᵀ|User-Defined}}; encoder params {{d16t4-q|μ_q = 0.8, σ_q = 0.6|User-Defined}}.',
        steps: [
          {
            id: 'd16t4-s1',
            title: 'Compute Decoded Reconstruction x̂ = W_dec z & Negative Reconstruction Term',
            formulaRich: 'Multiply $W_{\\text{dec}} z$ and compute Gaussian log-likelihood penalty $-\\frac{1}{2}\\|x_{\\text{obs}} - \\hat{x}\\|_2^2$.',
            arithmeticRich:
              'x̂₁ = 0.8(0.8) - 0.3(-0.4) + 0.5(0.5) + 1.1(0.2) - 0.6(-0.6) = 0.64 + 0.12 + 0.25 + 0.22 + 0.36 = 1.59 | x̂₂ = -0.32 - 0.48 + 0.10 - 0.14 - 0.54 = -1.38 | x̂₃ = 0.48 - 0.04 - 0.50 + 0.08 - 0.78 = -0.76 | x̂₄ = 1.12 + 0.32 + 0.15 + 0.14 + 0.30 = 2.03 | Recon Penalty = 0.5[(0.6-1.59)² + (-0.9+1.38)² + (0.4+0.76)² + (1.3-2.03)²] = 0.5(0.9801 + 0.2304 + 1.3456 + 0.5329) = 0.5(3.0890) = 1.5445.',
            resultId: 'd16t4-res-recon',
            resultDisplay: 'Recon Term = -1.5445 (x̂ = [1.59, -1.38, -0.76, 2.03]ᵀ)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd16t4-s2',
            title: 'Evaluate Prior KL(N(0.8, 0.36) || N(0, 1)) & Assemble Exact ELBO',
            formulaRich: 'Apply closed-form KL $\\frac{1}{2}(\\mu_q^2 + \\sigma_q^2 - 1 - \\ln \\sigma_q^2)$ and combine.',
            arithmeticRich:
              'D_KL = 0.5 × (0.8² + 0.6² - 1 - ln(0.36)) = 0.5 × (0.64 + 0.36 - 1 - (-1.02165)) = 0.5 × 1.02165 = 0.51083 | ELBO = -1.5445 - 0.5108 = -2.0553 nats (Strict lower bound on log p(x)!).',
            resultId: 'd16t4-res-elbo',
            resultDisplay: 'D_KL = 0.5108, ELBO = -2.0553 nats',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Concave Jensen turns intractable log-evidence into optimizable reconstruction {{d16t4-res-recon|-1.5445|Formula-Defined}} minus KL penalty {{d16t4-res-elbo|ELBO = -2.0553|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W_dec = np.array([
    [ 0.8, -0.3,  0.5,  1.1, -0.6],
    [-0.4,  1.2,  0.2, -0.7,  0.9],
    [ 0.6,  0.1, -1.0,  0.4,  1.3],
    [ 1.4, -0.8,  0.3,  0.7, -0.5]
], dtype=np.float64)
z = np.array([0.8, -0.4, 0.5, 0.2, -0.6])
x_obs = np.array([0.6, -0.9, 0.4, 1.3])
mu_q, sig_q = 0.8, 0.6

x_hat = W_dec @ z
recon_term = -0.5 * float(np.sum((x_obs - x_hat)**2))
kl = 0.5 * (mu_q**2 + sig_q**2 - 1.0 - float(np.log(sig_q**2)))
print("x_hat:", np.round(x_hat, 4), "Recon:", round(recon_term, 4))
print("D_KL :", round(kl, 4), "ELBO :", round(recon_term - kl, 4))`,
      pythonExpectedOutput: `x_hat: [ 1.59 -1.38 -0.76  2.03] Recon: -1.5445
D_KL : 0.5108 ELBO : -2.0553`,
      recap: [
        'ELBO guarantees a tight variational lower bound $\\log p(x) - D_{\\text{KL}}(q(z|x) \\| p(z|x))$ via log-Jensen.',
        'Maximizing ELBO balances reconstruction fidelity against KL regularization toward the prior.',
      ],
      traceEdges: [
        { from: 'd16t4-W-r0c0', to: 'd16t4-res-recon' },
        { from: 'd16t4-z', to: 'd16t4-res-recon' },
        { from: 'd16t4-x', to: 'd16t4-res-recon' },
        { from: 'd16t4-q', to: 'd16t4-res-elbo' },
        { from: 'd16t4-res-recon', to: 'd16t4-res-elbo' },
      ],
    },
  ],
};
