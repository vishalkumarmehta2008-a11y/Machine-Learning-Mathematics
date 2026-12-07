import type { DayModule } from '../types/notes';

export const day18Module: DayModule = {
  dayNumber: 18,
  title: 'GD Convergence Guarantees: L-Smoothness & Strong Convexity',
  shortLabel: 'Smoothness & Strong Convexity',
  mlApplication: 'Guaranteed Convergence Rates & Exact Learning Rate Thresholds (η < 2/L)',
  topics: [
    {
      id: 'd18t1',
      dayNumber: 18,
      topicNumber: 1,
      title: 'L-Lipschitz Smoothness (Quadratic Upper Bound) & The Fundamental Descent Lemma',
      subtitle: 'Capping Gradient Change Speed to Guarantee Every Gradient Step Lowers the Loss',
      definition:
        'A differentiable function $f$ is $L$-smooth ($L$-Lipschitz continuous gradient) if $\\|\\nabla f(w_1) - \\nabla f(w_0)\\|_2 \\le L \\|w_1 - w_0\\|_2$, equivalent to having Hessian eigenvalues bounded by $L = \\lambda_{\\max}(\\nabla^2 f) < \\infty$ and sitting below a quadratic parabola: $f(w_1) \\le f(w_0) + \\nabla f(w_0)^T(w_1 - w_0) + \\frac{L}{2}\\|w_1 - w_0\\|_2^2$. Substituting step $w_1 = w_0 - \\frac{1}{L}\\nabla f(w_0)$ yields the Fundamental Descent Lemma: $f(w_1) \\le f(w_0) - \\frac{1}{2L}\\|\\nabla f(w_0)\\|_2^2$.',
      roleInML:
        'Choosing $\\eta = 1/L$ in Ridge Regression, Logistic Regression, and smooth neural pretraining analytically guarantees strictly decreasing training loss without trial-and-error learning rate sweeps.',
      mathWorking: {
        mainFormulaLatex:
          'L = \\lambda_{\\max}\\!\\left(\\frac{1}{4} X^T X\\right), \\qquad f\\!\\left(w_0 - \\frac{1}{L}g_0\\right) \\le f(w_0) - \\frac{1}{2L} \\|g_0\\|_2^2',
        clickableTerms: [
          { id: 'd18t1-term-L', latex: 'L = \\lambda_{\\max}(H)', label: 'Smoothness Constant' },
          { id: 'd18t1-term-desc', latex: 'f(w_0) - \\frac{1}{2L}\\|g_0\\|_2^2', label: 'Descent Lemma Bound' },
        ],
        explanationSteps: [
          'Compute largest eigenvalue {{d18t1-term-L|L = λ_max(¼ XᵀX)|Formula-Defined}} to pinpoint optimal step size $\\eta^* = 1/L$.',
          'Apply $w_1 = w_0 - \\eta^* g_0$ and verify actual next loss $f(w_1)$ beats the {{d18t1-term-desc|Descent Lemma upper bound|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd18t1_descent_lemma_3d',
        title: '3D L-Smooth Quadratic Majorizer Wrapping Strictly Above Loss Surface f(w)',
        caption:
          'Adjust smoothness curvature bound L to see the green quadratic upper parabola whose exact minimum defines step η* = 1/L.',
        is3D: true,
        controls: [
          { id: 'L', label: 'Smoothness Bound L', min: 1.5, max: 6.0, step: 0.25, defaultValue: 3.46 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Exact Smoothness Constant L = λ_max(H) & Descent Lemma Audit',
        problemStatement:
          'Given MSE objective $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ with $y = [1.4, -0.9, 1.1, 1.8]^T$, bias $b = 0.20$, and initial weights $w_0 = [1.0, -0.5, 0.4, -0.8, 0.6]^T$, compute exact smoothness constant $L = \\lambda_{\\max}(\\frac{1}{4}X^T X)$, execute step $\\eta^* = 1/L$, and prove $f(w_1) \\le f(w_0) - \\frac{1}{2L}\\|\\nabla f(w_0)\\|_2^2$.',
        matrices: [
          {
            id: 'd18t1-mat-X',
            symbol: 'X',
            label: 'Smooth Curvature Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.2, -0.4, 0.7, 1.5, -0.9],
              [-0.6, 1.8, 0.3, -1.1, 0.5],
              [0.8, 0.2, -1.3, 0.9, 1.4],
              [2.1, -0.7, 0.1, 1.0, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd18t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Regression Weights (5 distinct) + Fixed Bias Anchor b',
            weights: [
              { id: 'd18t1-w1', symbol: 'w₁', value: 1.0, tag: 'User-Defined' },
              { id: 'd18t1-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd18t1-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd18t1-w4', symbol: 'w₄', value: -0.8, tag: 'User-Defined' },
              { id: 'd18t1-w5', symbol: 'w₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd18t1-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d18t1-y|y = [1.4, -0.9, 1.1, 1.8]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd18t1-s1',
            title: 'Extract L = λ_max(¼ XᵀX) & Evaluate Loss f(w₀) and Gradient g₀',
            formulaRich: 'Find top Hessian eigenvalue $L$, residual $r_0 = Xw_0 + b - y$, and gradient $g_0 = \\frac{1}{4} X^T r_0$.',
            arithmeticRich:
              'Eigenvalues(¼ XᵀX) = [3.4556, 1.2819, 0.5211, 0.1414, 0.0000] ⇒ L = 3.4556, Optimal Step η* = 1/3.4556 = 0.2894 | r₀ = Xw₀ + 0.2 - y = [-1.26, 0.90, -0.60, -0.21]ᵀ → f(w₀) = 0.125(1.5876 + 0.81 + 0.36 + 0.0441) = 0.35021 | g₀ = [-0.7433, 0.5378, 0.0368, -0.9075, 0.2123]ᵀ → ||g₀||₂² = 1.71155.',
            resultId: 'd18t1-res-L',
            resultDisplay: 'L = 3.4556, η* = 0.2894, ||g₀||² = 1.7116',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd18t1-s2',
            title: 'Verify Fundamental Descent Lemma Inequality After One η* = 1/L Step',
            formulaRich: 'Update $w_1 = w_0 - 0.2894 g_0$ and check $f(w_1) \\le f(w_0) - \\frac{1}{2L}\\|g_0\\|_2^2$.',
            arithmeticRich:
              'w₁ = [1.2151, -0.6556, 0.3894, -0.5374, 0.5386]ᵀ | Actual Next Loss f(w₁) = 0.09705 | Guaranteed Descent Bound = 0.35021 - (0.5 / 3.4556) × 1.71155 = 0.35021 - 0.24765 = 0.10256 | Verify: 0.09705 ≤ 0.10256 (Guaranteed Drop Exceeded!).',
            resultId: 'd18t1-res-desc',
            resultDisplay: 'f(w₁) = 0.09705 ≤ Bound 0.10256 (Exact!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Extracting smoothness {{d18t1-res-L|L = 3.4556 (η* = 0.2894)|Formula-Defined}} guarantees sharp monotonic decrease {{d18t1-res-desc|0.09705 ≤ 0.10256|Formula-Defined}} in a single step.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.2, -0.4,  0.7,  1.5, -0.9],
    [-0.6,  1.8,  0.3, -1.1,  0.5],
    [ 0.8,  0.2, -1.3,  0.9,  1.4],
    [ 2.1, -0.7,  0.1,  1.0, -0.5]
], dtype=np.float64)
y = np.array([1.4, -0.9, 1.1, 1.8])
w0 = np.array([1.0, -0.5, 0.4, -0.8, 0.6])
b = 0.20

L = float(np.max(np.linalg.eigvalsh((X.T @ X) / 4.0)))
eta = 1.0 / L
f = lambda w: float(0.125 * np.sum((X @ w + b - y)**2))
g0 = (X.T @ (X @ w0 + b - y)) / 4.0
w1 = w0 - eta * g0
bound = f(w0) - float(np.dot(g0, g0)) / (2.0 * L)
print(f"L={L:.4f}, eta*={eta:.4f}")
print(f"f(w1)={f(w1):.5f} <= Descent Bound={bound:.5f}")`,
      pythonExpectedOutput: `L=3.4556, eta*=0.2894
f(w1)=0.09705 <= Descent Bound=0.10256`,
      recap: [
        'Smoothness $L = \\lambda_{\\max}(\\nabla^2 f)$ upper-bounds how quickly gradients can bend.',
        'At optimal step $\\eta = 1/L$, every iteration strictly decreases the loss by at least $\\|\\nabla f\\|_2^2 / (2L)$.',
      ],
      traceEdges: [
        { from: 'd18t1-X-r0c0', to: 'd18t1-res-L' },
        { from: 'd18t1-w1', to: 'd18t1-res-L' },
        { from: 'd18t1-b', to: 'd18t1-res-L' },
        { from: 'd18t1-y', to: 'd18t1-res-L' },
        { from: 'd18t1-res-L', to: 'd18t1-res-desc' },
      ],
    },
    {
      id: 'd18t2',
      dayNumber: 18,
      topicNumber: 2,
      title: 'Step-Size Stability Thresholds: Why η < 2/L Guarantees Stability and η* = 1/L is Optimal',
      subtitle: 'Mapping Exponential Contraction, Oscillatory Stability Edge, and Explosive Divergence',
      definition:
        'On an $L$-smooth quadratic mode with curvature $\\lambda_{\\max} = L$, gradient descent multiplies error along the sharpest eigenvector by $(1 - \\eta L)$. Thus $|1 - \\eta L| < 1$ requires $\\eta < \\frac{2}{L}$ for stability: $\\eta^* = \\frac{1}{L}$ annihilates the steepest error mode in 1 step, $1/L < \\eta < 2/L$ converges via damped oscillation, and $\\eta > 2/L$ explodes exponentially as $|1 - \\eta L|^t \\to \\infty$.',
      roleInML:
        'AdamW learning rate warmup in Transformers gradually ramps $\\eta$ during noisy early steps (where effective curvature $L$ is high) so early updates stay safely below the $2/L$ divergence cliff ("Edge of Stability").',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Stability Margin: } |1 - \\eta L| < 1 \\iff 0 < \\eta < \\frac{2}{L}, \\qquad \\eta^* = \\frac{1}{L}',
        clickableTerms: [
          { id: 'd18t2-term-opt', latex: '\\eta^* = 1 / L', label: 'Optimal Monotonic Step' },
          { id: 'd18t2-term-edge', latex: '\\eta_{\\max} = 2 / L', label: 'Stability Ceiling' },
        ],
        explanationSteps: [
          'Evaluate Hessian peak curvature $L = 6.0300$ to locate both {{d18t2-term-opt|η* = 1/L = 0.1658|Formula-Defined}} and hard {{d18t2-term-edge|Stability Ceiling 2/L = 0.3317|Formula-Defined}}.',
          'Simulate 3 GD steps across three regimes: $\\eta = 0.18 \\approx 1/L$ (rapid monotonic drop), $\\eta = 0.32 < 2/L$ (slow damped bounce), and $\\eta = 0.42 > 2/L$ (catastrophic explosion).',
        ],
      },
      visual: {
        kind: 'd18t2_lr_stability_3d',
        title: '3D Learning Rate Bifurcation Landscape: Stable Basin (η < 2/L) vs. Explosion Cliff (η > 2/L)',
        caption:
          'Sweep step size η past the stability limit 2/L = 0.332 to watch GD transition from monotonic descent to exponential blowup.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Learning Rate η', min: 0.05, max: 0.44, step: 0.02, defaultValue: 0.18 },
        ],
      },
      example: {
        scenarioTitle: 'Step-Size Regime Stress Test Across 3 Learning Rates Around 2/L',
        problemStatement:
          'Compute $L = \\lambda_{\\max}(\\frac{1}{4} X^T X)$ and stability ceiling $\\frac{2}{L}$ on unique $4 \\times 5$ matrix $X$ for MSE objective $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ ($b = 0.20, y = [1.0, -1.2, 0.6, 2.0]^T$, $w_0 = [0.8, -0.5, 0.4, 0.3, -0.2]^T$). Track 3 GD iterations at $\\eta = 0.18$ (safe optimal), $\\eta = 0.32$ (edge oscillatory), and $\\eta = 0.42$ (divergent $> 2/L$).',
        matrices: [
          {
            id: 'd18t2-mat-X',
            symbol: 'X',
            label: 'High-Curvature Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2.2, -0.6, 1.1, 0.4, -1.3],
              [-0.9, 2.5, 0.3, -1.4, 0.8],
              [1.2, 0.5, -1.8, 0.7, 1.6],
              [2.8, -1.1, 0.2, 1.5, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd18t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Stability Test Weights (5 distinct) + Bias Anchor b',
            weights: [
              { id: 'd18t2-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd18t2-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd18t2-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd18t2-w4', symbol: 'w₄', value: 0.3, tag: 'User-Defined' },
              { id: 'd18t2-w5', symbol: 'w₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd18t2-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d18t2-y|y = [1.0, -1.2, 0.6, 2.0]ᵀ|User-Defined}}; candidate step sizes {{d18t2-etas|η ∈ {0.18, 0.32, 0.42}|User-Defined}}.',
        steps: [
          {
            id: 'd18t2-s1',
            title: 'Compute Peak Curvature L = λ_max(¼ XᵀX), Optimal 1/L & Stability Limit 2/L',
            formulaRich: 'Find top eigenvalue $L$, contraction rate $1/L$, and divergence cliff $2/L$.',
            arithmeticRich:
              'Eigenvalues(¼ XᵀX) = [6.0300, 2.2367, 1.1085, 0.0197, 0.0000] ⇒ L = 6.0300 | Optimal η* = 1 / 6.0300 = 0.1658 | Hard Stability Threshold η_max = 2 / 6.0300 = 0.3317 | Initial Loss f(w₀) = 1.03526.',
            resultId: 'd18t2-res-thresh',
            resultDisplay: 'L = 6.0300, η* = 0.1658, Cliff 2/L = 0.3317',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd18t2-s2',
            title: 'Compare 3-Step Loss Trajectories Across η = 0.18, 0.32, and 0.42',
            formulaRich: 'Run $w^{(k+1)} = w^{(k)} - \\eta \\cdot \\frac{1}{4} X^T (Xw^{(k)} + b - y)$ for 3 steps.',
            arithmeticRich:
              'Safe Near-Optimal (η = 0.18 < 2/L): f = [1.03526 → 0.07868 → 0.03891 → 0.02380] (97.7% Drop!) | Stability Edge (η = 0.32 < 0.3317): |1 - 0.32×6.03| = 0.930 → f = [1.03526 → 0.79794 → 0.67532 → 0.58022] (Sluggish Oscillations) | Unstable (η = 0.42 > 0.3317): |1 - 0.42×6.03| = 1.533 > 1 → f = [1.03526 → 2.09558 → 4.88396 → 11.45476] (11× Blowup!).',
            resultId: 'd18t2-res-paths',
            resultDisplay: 'η=0.18 ⇒ 0.0238; η=0.42 ⇒ 11.4548 Blowup!',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Respecting threshold {{d18t2-res-thresh|η < 2/L = 0.3317|Formula-Defined}} separates fast convergence from exponential blowup {{d18t2-res-paths|1.035 → 11.455|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.2, -0.6,  1.1,  0.4, -1.3],
    [-0.9,  2.5,  0.3, -1.4,  0.8],
    [ 1.2,  0.5, -1.8,  0.7,  1.6],
    [ 2.8, -1.1,  0.2,  1.5, -0.5]
], dtype=np.float64)
y = np.array([1.0, -1.2, 0.6, 2.0])
w0 = np.array([0.8, -0.5, 0.4, 0.3, -0.2])
b = 0.20

L = float(np.max(np.linalg.eigvalsh((X.T @ X) / 4.0)))
print(f"L={L:.4f}, 1/L={1/L:.4f}, 2/L={2/L:.4f}")
for eta in [0.18, 0.32, 0.42]:
    w = w0.copy()
    hist = []
    for _ in range(4):
        r = X @ w + b - y
        hist.append(round(0.125 * float(np.sum(r**2)), 5))
        w = w - eta * ((X.T @ r) / 4.0)
    print(f"eta={eta:.2f}: {hist}")`,
      pythonExpectedOutput: `L=6.0300, 1/L=0.1658, 2/L=0.3317
eta=0.18: [1.03526, 0.07868, 0.03891, 0.0238]
eta=0.32: [1.03526, 0.79794, 0.67532, 0.58022]
eta=0.42: [1.03526, 2.09558, 4.88396, 11.45476]`,
      recap: [
        'Gradient descent stays stable iff step size satisfies $0 < \\eta < 2/L$.',
        'At $\\eta > 2/L$, amplification factor $|1 - \\eta L| > 1$ triggers exponential divergence.',
      ],
      traceEdges: [
        { from: 'd18t2-X-r0c0', to: 'd18t2-res-thresh' },
        { from: 'd18t2-w1', to: 'd18t2-res-paths' },
        { from: 'd18t2-b', to: 'd18t2-res-paths' },
        { from: 'd18t2-y', to: 'd18t2-res-paths' },
        { from: 'd18t2-etas', to: 'd18t2-res-paths' },
        { from: 'd18t2-res-thresh', to: 'd18t2-res-paths' },
      ],
    },
    {
      id: 'd18t3',
      dayNumber: 18,
      topicNumber: 3,
      title: 'μ-Strong Convexity (Quadratic Lower Bound) & The Condition Number (κ = L/μ)',
      subtitle: 'Squeezing Curvature Strictly Between Lower Bowl μI and Upper Parabola LI',
      definition:
        'A function $f$ is $\\mu$-strongly convex ($\\mu > 0$) if every curvature direction bends upward at least as steeply as quadratic $\\frac{\\mu}{2}\\|\\Delta w\\|_2^2$: $f(w_1) \\ge f(w_0) + \\nabla f(w_0)^T \\Delta w + \\frac{\\mu}{2}\\|\\Delta w\\|_2^2$, equivalently $\\mu I \\preceq \\nabla^2 f(w) \\preceq L I$. The ratio $\\kappa = L / \\mu \\ge 1$ is the Condition Number.',
      roleInML:
        'Adding L2 weight decay $\\frac{\\lambda_{\\text{reg}}}{2}\\|w\\|_2^2$ (AdamW / Ridge) lifts $\\lambda_{\\min}(H)$ from $0$ strictly up to $\\mu \\ge \\lambda_{\\text{reg}}$, converting flat rank-deficient valleys into well-conditioned basins ($\kappa < \\infty$) with unique minimizers.',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{\\mu}{2}\\|\\Delta w\\|_2^2 \\le f(w_0+\\Delta w) - f(w_0) - g_0^T \\Delta w \\le \\frac{L}{2}\\|\\Delta w\\|_2^2, \\qquad \\kappa = \\frac{L}{\\mu}',
        clickableTerms: [
          { id: 'd18t3-term-mu', latex: '\\mu = \\lambda_{\\min}(H) = \\lambda_{\\text{reg}}', label: 'Strong Convexity Modulus' },
          { id: 'd18t3-term-kap', latex: '\\kappa = L / \\mu', label: 'Hessian Condition Number' },
        ],
        explanationSteps: [
          'Shift rank-4 matrix $X^T X / 4$ by Ridge weight decay $\\lambda_{\\text{reg}} = 0.50 I_5$ to establish positive strong convexity {{d18t3-term-mu|μ = 0.5000|Formula-Defined}} and {{d18t3-term-kap|κ = L/μ = 11.859|Formula-Defined}}.',
          'Verify the two-sided quadratic curvature squeeze $\\frac{\\mu}{2}\\|\\Delta w\\|_2^2 \\le \\text{Excess}(w_1) \\le \\frac{L}{2}\\|\\Delta w\\|_2^2$ on exact Ridge displacement $\\Delta w$.',
        ],
      },
      visual: {
        kind: 'd18t3_strong_convex_3d',
        title: '3D Quadratic Curvature Squeeze: Surface f(w) Trapped Between Lower (μ) and Upper (L) Bowls',
        caption:
          'Adjust L2 weight decay μ to lift the shallow minimum curvature floor and shrink the condition number κ = L / μ.',
        is3D: true,
        controls: [
          { id: 'mu', label: 'Weight Decay μ', min: 0.1, max: 2.0, step: 0.1, defaultValue: 0.5 },
        ],
      },
      example: {
        scenarioTitle: 'Squeezing Regularized Ridge Curvature Between μI and LI & Computing κ',
        problemStatement:
          'For L2-regularized loss $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2 + \\frac{\\mu}{2}\\|w\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.20, y = [1.5, -1.0, 0.8, 2.0]^T, \\mu = 0.50$), compute exact Hessian eigenvalues of $H = \\frac{1}{4} X^T X + 0.50 I_5$ to extract $L, \\mu, \\kappa = L/\\mu$, and verify the two-sided curvature squeeze between $w_0 = [0.6, -0.4, 0.5, -0.2, 0.3]^T$ and $w_1 = w_0 + \\Delta w$ ($\Delta w = [0.4, 0.2, -0.2, 0.4, -0.2]^T$).',
        matrices: [
          {
            id: 'd18t3-mat-X',
            symbol: 'X',
            label: 'Regularized Regression Design Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.9, -0.8, 0.6, 1.3, -0.4],
              [-0.7, 2.4, 0.9, -1.2, 0.5],
              [1.1, 0.3, -1.7, 0.8, 2.1],
              [2.6, -1.0, 0.4, 1.5, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd18t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Anchor Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd18t3-w1', symbol: 'w₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd18t3-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd18t3-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd18t3-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd18t3-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd18t3-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Weight decay {{d18t3-mu|μ = 0.50|User-Defined}}; targets {{d18t3-y|y = [1.5, -1.0, 0.8, 2.0]ᵀ|User-Defined}}; shift {{d18t3-dw|Δw = [0.4, 0.2, -0.2, 0.4, -0.2]ᵀ|User-Defined}} ($\\|\\Delta w\\|_2^2 = 0.44$).',
        steps: [
          {
            id: 'd18t3-s1',
            title: 'Compute Hessian Eigenvalues (H = ¼ XᵀX + 0.5 I₅) & Condition Number κ = L/μ',
            formulaRich: 'Add $\\mu = 0.50$ to rank-4 eigenvalues of $\\frac{1}{4} X^T X$ and divide $L / \\mu$.',
            arithmeticRich:
              'Eigenvalues(¼ XᵀX) = [5.4295, 2.1479, 1.0926, 0.0076, 0.0000] | Shifted Hessian Eigenvalues = [5.9295, 2.6479, 1.5926, 0.5076, 0.5000] | Strong Convexity Floor μ = λ_min = 0.5000, Smoothness L = λ_max = 5.9295 → Condition Number κ = 5.9295 / 0.5000 = 11.8590.',
            resultId: 'd18t3-res-kap',
            resultDisplay: 'L = 5.9295, μ = 0.5000, κ = 11.8590',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd18t3-s2',
            title: 'Verify Two-Sided Curvature Squeeze: ½ μ ||Δw||² ≤ Excess ≤ ½ L ||Δw||²',
            formulaRich: 'Compute tangent residual Excess $= f(w_1) - f(w_0) - g_0^T \\Delta w$ against quadratic bounds.',
            arithmeticRich:
              'f(w₀) = 0.30456, f(w₁) = 0.71721, Tangent Plane = 0.10171 → Actual Curvature Excess = 0.71721 - 0.10171 = 0.61550 | Lower Strong Convexity Floor = 0.5(0.50)(0.44) = 0.11000 | Upper Smoothness Ceiling = 0.5(5.9295)(0.44) = 1.30449 → 0.11000 ≤ 0.61550 ≤ 1.30449 ✓.',
            resultId: 'd18t3-res-squeeze',
            resultDisplay: '0.11000 ≤ Excess 0.61550 ≤ 1.30449 (Squeezed!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'L2 regularization lifts condition number to {{d18t3-res-kap|κ = 11.859|Formula-Defined}}, locking excess curvature strictly inside the quadratic envelope {{d18t3-res-squeeze|[0.110, 1.304]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.9, -0.8,  0.6,  1.3, -0.4],
    [-0.7,  2.4,  0.9, -1.2,  0.5],
    [ 1.1,  0.3, -1.7,  0.8,  2.1],
    [ 2.6, -1.0,  0.4,  1.5, -0.3]
], dtype=np.float64)
mu_reg = 0.50
y = np.array([1.5, -1.0, 0.8, 2.0])
w0 = np.array([0.6, -0.4, 0.5, -0.2, 0.3])
dw = np.array([0.4, 0.2, -0.2, 0.4, -0.2])
b = 0.20

H = (X.T @ X) / 4.0 + mu_reg * np.eye(5)
eigs = np.sort(np.linalg.eigvalsh(H))[::-1]
L, mu = float(eigs[0]), float(eigs[-1])
f = lambda w: float(0.125 * np.sum((X @ w + b - y)**2) + 0.5 * mu_reg * np.sum(w**2))
g0 = (X.T @ (X @ w0 + b - y)) / 4.0 + mu_reg * w0
excess = f(w0 + dw) - (f(w0) + float(g0 @ dw))
print(f"L={L:.4f}, mu={mu:.4f}, kappa={L/mu:.4f}")
print(f"Bounds: {0.5*mu*np.sum(dw**2):.5f} <= {excess:.5f} <= {0.5*L*np.sum(dw**2):.5f}")`,
      pythonExpectedOutput: `L=5.9295, mu=0.5000, kappa=11.8590
Bounds: 0.11000 <= 0.61550 <= 1.30449`,
      recap: [
        'Strong convexity $\\mu > 0$ guarantees a sharp unique minimum and bounded condition number $\\kappa = L/\\mu$.',
        'Every convex displacement excess stays squeezed between $\\frac{\\mu}{2}\\|\\Delta w\\|^2$ and $\\frac{L}{2}\\|\\Delta w\\|^2$.',
      ],
      traceEdges: [
        { from: 'd18t3-X-r0c0', to: 'd18t3-res-kap' },
        { from: 'd18t3-mu', to: 'd18t3-res-kap' },
        { from: 'd18t3-w1', to: 'd18t3-res-squeeze' },
        { from: 'd18t3-b', to: 'd18t3-res-squeeze' },
        { from: 'd18t3-y', to: 'd18t3-res-squeeze' },
        { from: 'd18t3-dw', to: 'd18t3-res-squeeze' },
        { from: 'd18t3-res-kap', to: 'd18t3-res-squeeze' },
      ],
    },
    {
      id: 'd18t4',
      dayNumber: 18,
      topicNumber: 4,
      title: 'Convergence Rate Proofs: O(1/T) Sublinear (Convex) vs. Exponential O(e^{-T/κ}) Linear (Strongly Convex)',
      subtitle: 'Tracking Exact Contraction Factor (1 − 1/κ) Across 4 Epochs of Regularized Gradient Descent',
      definition:
        'For general $L$-smooth convex objectives ($\\mu = 0$), Gradient Descent guarantees sublinear $f(w_T) - f^* \\le \\frac{L \\|w_0 - w^*\\|^2}{2T} = O(1/T)$ (needing $10\\times$ steps per extra digit of accuracy). Under $\\mu$-strong convexity ($\\kappa = L/\\mu$) with $\\eta^* = 1/L$, suboptimality contracts geometrically every epoch: $f(w_t) - f^* \\le (1 - 1/\\kappa)^t (f(w_0) - f^*) \\le e^{-t/\\kappa}(f(w_0) - f^*)$ ("Linear Convergence" on a log scale).',
      roleInML:
        'Explains why L2 weight decay / AdamW and feature normalization (driving down $\\kappa = L/\\mu$) cut training wall-clock time from millions of steps to thousands across linear probes, logistic heads, and convex optimization sub-problems.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Convex } (\\mu=0): \\; O\\!\\left(\\frac{1}{T}\\right) \\quad \\text{vs.} \\quad \\text{Strongly Convex } (\\mu>0): \\; f(w^{(t)}) - f^* \\le \\left(1 - \\frac{1}{\\kappa}\\right)^t (f(w^{(0)}) - f^*)',
        clickableTerms: [
          { id: 'd18t4-term-sub', latex: 'O(1 / T)', label: 'Sublinear Convex Rate' },
          { id: 'd18t4-term-lin', latex: '\\left(1 - \\frac{1}{\\kappa}\\right)^T', label: 'Geometric Contraction Factor' },
        ],
        explanationSteps: [
          'Contrast slow polynomial tail {{d18t4-term-sub|O(1/T)|Constant}} against exponential {{d18t4-term-lin|(1 - 1/κ)ᵀ = 0.8143ᵀ|Formula-Defined}} where $\\kappa = 5.3861$.',
          'Track exact suboptimality gap $f(\\theta^{(t)}) - f^*$ across 4 Epochs using $\\eta^* = 1/L = 0.12378$, proving every per-epoch ratio beats $0.8143$.',
        ],
      },
      visual: {
        kind: 'd18t4_convergence_rates_3d',
        title: '3D Log-Gap Decay Surface: Exponential Linear Rate (1 − 1/κ)^T vs. Sublinear O(1/T) Tail',
        caption:
          'Lower the condition number κ to accelerate the exponential waterfall of optimality gap log₁₀(f(θ) − f*) over epochs T.',
        is3D: true,
        controls: [
          { id: 'kappa', label: 'Condition Number κ', min: 2.0, max: 16.0, step: 0.5, defaultValue: 5.4 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Geometric Contraction Audit Under L2-Regularized Strong Convexity',
        problemStatement:
          'Optimize strongly convex 6-parameter Ridge objective $f(\\theta) = \\frac{1}{8}\\|Xw + b - y\\|_2^2 + \\frac{\\mu}{2}(\\|w\\|_2^2 + b^2)$ on unique $4 \\times 5$ matrix $X$ ($\\mu = 1.50$, $y = [1.2, -1.0, 0.7, 1.8]^T$, optimal loss $f^* = 0.152316$). Starting from 5 distinct weights $w = [0.8, -0.6, 0.5, -0.4, 0.3]^T$ and bias $b = 0.25$ with $\\eta^* = 1/L = 0.12378$ ($L = 8.0791, \\kappa = 5.3861$), run 4 Epochs and verify every contraction ratio $G_t / G_{t-1} \\le 1 - 1/\\kappa = 0.8143$.',
        matrices: [
          {
            id: 'd18t4-mat-X',
            symbol: 'X',
            label: 'Linear Convergence Design Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [2.3, -0.9, 0.5, 1.6, -0.7],
              [-0.6, 2.1, 1.1, -1.3, 0.4],
              [0.9, 0.7, -2.2, 0.8, 1.8],
              [2.9, -1.2, 0.2, 1.4, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd18t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Strongly Convex Regressor (5 distinct weights) + Regularized Bias b',
            weights: [
              { id: 'd18t4-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd18t4-w2', symbol: 'w₂', value: -0.6, tag: 'User-Defined' },
              { id: 'd18t4-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd18t4-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd18t4-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd18t4-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Strong convexity {{d18t4-mu|μ = 1.50|User-Defined}}; smoothness {{d18t4-L|L = 8.0791 (κ = 5.3861, Bound 1 - 1/κ = 0.8143)|Formula-Defined}}; step {{d18t4-lr|η* = 1/L = 0.12378|Formula-Defined}}; global optimum {{d18t4-fstar|f* = 0.15232|Formula-Defined}}; targets {{d18t4-y|y = [1.2, -1.0, 0.7, 1.8]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Gradient Update & Exponential Gap Contraction Check',
            rewrittenFormulaLatex:
              'g_\\theta^{(0)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(0)} + \\mu \\theta^{(0)}, \\qquad \\theta^{(1)} = \\theta^{(0)} - \\frac{1}{L} g_\\theta^{(0)}, \\qquad \\frac{f(\\theta^{(1)}) - f^*}{f(\\theta^{(0)}) - f^*} \\le 1 - \\frac{1}{\\kappa}',
            steps: [
              {
                id: 'd18t4-e1-s1',
                title: 'Epoch 1 Gap Shrinks 54.9% (1.39633 → 0.63001)',
                formulaRich: 'Evaluate $f(\\theta^{(0)})$, take step $\\eta^* = 0.12378$, and compute contraction ratio.',
                arithmeticRich:
                  'f(θ⁽⁰⁾) = 1.54865 → Gap G₀ = 1.54865 - 0.15232 = 1.39633 | g_θ⁽⁰⁾ = [1.9785, -1.1635, 1.6568, -0.3935, -0.1987, 0.7200]ᵀ | θ⁽¹⁾ = θ⁽⁰⁾ - 0.12378 g_θ⁽⁰⁾ = [0.5551, -0.4560, 0.2949, -0.3513, 0.3246, 0.1609]ᵀ | f(θ⁽¹⁾) = 0.78233 → Gap G₁ = 0.78233 - 0.15232 = 0.63001 | Ratio G₁/G₀ = 0.63001 / 1.39633 = 0.4512 ≤ 0.8143 ✓.',
                resultId: 'd18t4-res-e1',
                resultDisplay: 'G₁ = 0.63001 (Ratio 0.4512 ≤ 0.8143)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Gradient Update & Exponential Gap Contraction Check',
            rewrittenFormulaLatex:
              'g_\\theta^{(1)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(1)} + \\mu \\theta^{(1)}, \\qquad \\theta^{(2)} = \\theta^{(1)} - \\frac{1}{L} g_\\theta^{(1)}, \\qquad \\frac{G_2}{G_1} \\le 0.8143',
            steps: [
              {
                id: 'd18t4-e2-s1',
                title: 'Epoch 2 Gap Contracts to 0.36542 (Ratio 0.5800)',
                formulaRich: 'Recompute gradient at $\\theta^{(1)}$ and take step $\\eta^* = 0.12378$.',
                arithmeticRich:
                  'g_θ⁽¹⁾ = [0.5046, -0.3753, 1.0415, -0.9463, 0.2566, 0.2428]ᵀ | θ⁽²⁾ = θ⁽¹⁾ - 0.12378 g_θ⁽¹⁾ = [0.4927, -0.4095, 0.1660, -0.2342, 0.2928, 0.1308]ᵀ | f(θ⁽²⁾) = 0.51773 → Gap G₂ = 0.51773 - 0.15232 = 0.36542 | Ratio G₂/G₁ = 0.36542 / 0.63001 = 0.5800 ≤ 0.8143 ✓.',
                resultId: 'd18t4-res-e2',
                resultDisplay: 'G₂ = 0.36542 (Ratio 0.5800 ≤ 0.8143)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Gradient Update & Exponential Gap Contraction Check',
            rewrittenFormulaLatex:
              'g_\\theta^{(2)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(2)} + \\mu \\theta^{(2)}, \\qquad \\theta^{(3)} = \\theta^{(2)} - \\frac{1}{L} g_\\theta^{(2)}, \\qquad \\frac{G_3}{G_2} \\le 0.8143',
            steps: [
              {
                id: 'd18t4-e3-s1',
                title: 'Epoch 3 Gap Contracts to 0.22455 (Ratio 0.6145)',
                formulaRich: 'Propagate $\\theta^{(2)}$ and measure ratio $G_3 / G_2$.',
                arithmeticRich:
                  'g_θ⁽²⁾ = [0.3788, -0.3153, 0.6317, -0.7193, 0.3351, 0.1681]ᵀ | θ⁽³⁾ = θ⁽²⁾ - 0.12378 g_θ⁽²⁾ = [0.4458, -0.3705, 0.0878, -0.1451, 0.2514, 0.1100]ᵀ | f(θ⁽³⁾) = 0.37686 → Gap G₃ = 0.37686 - 0.15232 = 0.22455 | Ratio G₃/G₂ = 0.22455 / 0.36542 = 0.6145 ≤ 0.8143 ✓.',
                resultId: 'd18t4-res-e3',
                resultDisplay: 'G₃ = 0.22455 (Ratio 0.6145 ≤ 0.8143)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Gradient Update & Final 89.8% Gap Elimination Check',
            rewrittenFormulaLatex:
              'g_\\theta^{(3)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(3)} + \\mu \\theta^{(3)}, \\qquad \\theta^{(4)} = \\theta^{(3)} - \\frac{1}{L} g_\\theta^{(3)}, \\qquad G_4 \\le (1 - \\tfrac{1}{\\kappa})^4 G_0',
            steps: [
              {
                id: 'd18t4-e4-s1',
                title: 'Epoch 4 Final Gap Drops 89.8% (0.14233 vs Theoretical Bound 0.6137)',
                formulaRich: 'Verify final ratio $G_4 / G_3$ and cumulative bound $(0.8143)^4 G_0$.',
                arithmeticRich:
                  'g_θ⁽³⁾ = [0.2862, -0.2720, 0.3982, -0.5557, 0.3345, 0.1115]ᵀ | θ⁽⁴⁾ = θ⁽³⁾ - 0.12378 g_θ⁽³⁾ = [0.4103, -0.3368, 0.0385, -0.0764, 0.2100, 0.0962]ᵀ | f(θ⁽⁴⁾) = 0.29465 → Gap G₄ = 0.29465 - 0.15232 = 0.14233 | Ratio G₄/G₃ = 0.14233 / 0.22455 = 0.6339 ≤ 0.8143 | Cumulative Drop: 0.14233 / 1.39633 = 0.1019 (89.8% Optimality Gap Eliminated vs 0.8143⁴ = 0.4397 Bound!).',
                resultId: 'd18t4-res-e4',
                resultDisplay: 'G₄ = 0.14233 (89.8% Gap Eliminated in 4 Epochs!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Strong convexity shrinks the optimality gap geometrically across 4 Epochs ({{d18t4-res-e1|0.630|Formula-Defined}} → {{d18t4-res-e2|0.365|Formula-Defined}} → {{d18t4-res-e3|0.225|Formula-Defined}} → {{d18t4-res-e4|0.1423|Formula-Defined}}), beating worst-case $(1-1/\\kappa)$ every single step.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.3, -0.9,  0.5,  1.6, -0.7],
    [-0.6,  2.1,  1.1, -1.3,  0.4],
    [ 0.9,  0.7, -2.2,  0.8,  1.8],
    [ 2.9, -1.2,  0.2,  1.4, -0.5]
], dtype=np.float64)
y = np.array([1.2, -1.0, 0.7, 1.8])
mu = 1.50
Xaug = np.column_stack([X, np.ones(4)])
H = (Xaug.T @ Xaug) / 4.0 + mu * np.eye(6)
eigs = np.linalg.eigvalsh(H)
L, kappa = float(eigs[-1]), float(eigs[-1] / eigs[0])
th_star = np.linalg.solve(H, (Xaug.T @ y) / 4.0)
obj = lambda th: float(0.125 * np.sum((Xaug @ th - y)**2) + 0.5 * mu * np.sum(th**2))
f_star = obj(th_star)

th = np.array([0.8, -0.6, 0.5, -0.4, 0.3, 0.25])
eta = 1.0 / L
for ep in range(1, 5):
    gap_prev = obj(th) - f_star
    grad = (Xaug.T @ (Xaug @ th - y)) / 4.0 + mu * th
    th = th - eta * grad
    gap_next = obj(th) - f_star
    print(f"Epoch {ep}: Gap={gap_next:.5f}, Ratio={gap_next/gap_prev:.4f} <= {1-1/kappa:.4f}")`,
      pythonExpectedOutput: `Epoch 1: Gap=0.63001, Ratio=0.4512 <= 0.8143
Epoch 2: Gap=0.36542, Ratio=0.5800 <= 0.8143
Epoch 3: Gap=0.22455, Ratio=0.6145 <= 0.8143
Epoch 4: Gap=0.14233, Ratio=0.6339 <= 0.8143`,
      recap: [
        'Without strong convexity, smooth convex GD achieves $O(1/T)$ polynomial decay.',
        'With $\\mu$-strong convexity, optimal step $\\eta = 1/L$ delivers geometric $(1 - 1/\\kappa)^T$ convergence.',
      ],
      traceEdges: [
        { from: 'd18t4-X-r0c0', to: 'd18t4-res-e1' },
        { from: 'd18t4-mu', to: 'd18t4-res-e1' },
        { from: 'd18t4-L', to: 'd18t4-res-e1' },
        { from: 'd18t4-lr', to: 'd18t4-res-e1' },
        { from: 'd18t4-fstar', to: 'd18t4-res-e1' },
        { from: 'd18t4-y', to: 'd18t4-res-e1' },
        { from: 'd18t4-w1', to: 'd18t4-res-e1' },
        { from: 'd18t4-b', to: 'd18t4-res-e1' },
        { from: 'd18t4-res-e1', to: 'd18t4-res-e2' },
        { from: 'd18t4-res-e2', to: 'd18t4-res-e3' },
        { from: 'd18t4-res-e3', to: 'd18t4-res-e4' },
      ],
    },
  ],
};
