import type { DayModule } from '../types/notes';

export const day10Module: DayModule = {
  dayNumber: 10,
  title: 'Hessians, Curvature & Second-Order Optimization',
  shortLabel: 'Hessians & Newton',
  mlApplication: 'Second-Order Curvature, Newton-Raphson & Diagonal Adam Preconditioning',
  topics: [
    {
      id: 'd10t1',
      dayNumber: 10,
      topicNumber: 1,
      title: 'Second-Order Partial Derivatives, Hessian Matrix (Hᵢⱼ) & Schwarz Symmetry Theorem',
      subtitle: 'Mapping All Directional Curvatures and Proving Mixed Partial Equality ∂²L/∂wᵢ∂wⱼ = ∂²L/∂wⱼ∂wᵢ',
      definition:
        'For any twice-differentiable scalar loss $L: \\mathbb{R}^d \\to \\mathbb{R}$, the Hessian Matrix $H(w) \\in \\mathbb{R}^{d \\times d}$ contains all second-order partial derivatives: $H_{ij} = \\frac{\\partial^2 L}{\\partial w_i \\partial w_j}$. By Schwarz Symmetry Theorem, wherever second partials are continuous, order of differentiation commutes ($\\frac{\\partial^2 L}{\\partial w_i \\partial w_j} = \\frac{\\partial^2 L}{\\partial w_j \\partial w_i}$), guaranteeing $H = H^T$.',
      roleInML:
        'Hessian curvature determines whether a zero-gradient point is a true local minimum (all eigenvalues $\\lambda_i > 0$), a maximum ($\\lambda_i < 0$), or a saddle point (mixed signs)—and lets optimizers take larger steps along flat directions while braking along steep cliffs.',
      mathWorking: {
        mainFormulaLatex:
          'L(w) = \\frac{1}{2B}\\|X w + b\\mathbf{1} - y\\|_2^2 + \\frac{\\lambda}{2}\\|w\\|_2^2 \\implies H = \\nabla_w^2 L = \\frac{1}{B} X^T X + \\lambda I_d = H^T',
        clickableTerms: [
          { id: 'd10t1-term-h', latex: 'H_{ij} = \\frac{\\partial^2 L}{\\partial w_i \\partial w_j}', label: 'Hessian Entry' },
          { id: 'd10t1-term-sym', latex: 'H = H^T', label: 'Schwarz Symmetry' },
          { id: 'd10t1-term-reg', latex: '\\lambda I_d', label: 'Curvature Floor' },
        ],
        explanationSteps: [
          'Differentiate linear MSE loss wrt $w$ once to get gradient $g = \\frac{1}{B} X^T(Xw + b\\mathbf{1} - y) + \\lambda w$.',
          'Differentiate $g$ wrt $w$ again to yield {{d10t1-term-h|H = (1/B)XᵀX + λI|Formula-Defined}}.',
          'Adding L₂ ridge {{d10t1-term-reg|λI|Constant}} raises every eigenvalue by $+\\lambda$ and preserves exact {{d10t1-term-sym|H₁₂ = H₂₁|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd10t1_hessian_symmetry_3d',
        title: '3D Symmetric Hessian Curvature Bowl q(Δw) = ½ Δwᵀ H Δw',
        caption:
          'Adjust ridge floor λ and cross-coupling h₁₂ to observe symmetric curvature twisting while keeping H₁₂ = H₂₁ identical across the diagonal.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Ridge Floor λ', min: 0.2, max: 3.0, step: 0.2, defaultValue: 1.5 },
          { id: 'tilt', label: 'Cross Coupling Ratio', min: -0.7, max: 0.7, step: 0.1, defaultValue: -0.5 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Ridge Regression Hessian Computation & Schwarz Mixed Partial Verification',
        problemStatement:
          'Given a $4 \\times 5$ telemetry design matrix $X$ ($B=4$ samples, $d=5$ features), weights $w = [0.6, -0.4, 0.8, -0.2, 0.5]^T$, bias $b = 0.3$, targets $y = [2.1, -1.5, 3.0, -2.4]^T$, and L₂ penalty $\\lambda = 1.5$, compute the $5 \\times 5$ Hessian $H = \\frac{1}{4} X^T X + 1.5 I_5$ explicitly and verify Schwarz symmetry $H_{12} = H_{21} = -26.75$.',
        matrices: [
          {
            id: 'd10t1-mat-X',
            symbol: 'X',
            label: 'Telemetry Design Matrix (4×5)',
            rowLabels: ['Batch 1', 'Batch 2', 'Batch 3', 'Batch 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [2, -1, 3, 0, -2],
              [-3, 4, 1, -4, 5],
              [6, -5, 7, -6, 8],
              [9, -7, 10, -8, 11],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd10t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Linear Model Weight Vector w (5 distinct weights) & Scalar Bias b',
            weights: [
              { id: 'd10t1-w1', symbol: 'w₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd10t1-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd10t1-w3', symbol: 'w₃', value: 0.8, tag: 'User-Defined' },
              { id: 'd10t1-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd10t1-w5', symbol: 'w₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd10t1-b', symbol: 'b', value: 0.3, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Batch {{d10t1-B|B = 4|Constant}}; ridge constant {{d10t1-lam|λ = 1.5|User-Defined}}; targets {{d10t1-y|y = [2.1, -1.5, 3.0, -2.4]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd10t1-s1',
            title: 'Compute Diagonal Curvatures H₁₁ and H₂₂ from Column Norms',
            formulaRich: 'Compute $H_{jj} = \\frac{1}{4} \\sum_{i=1}^4 X_{ij}^2 + 1.5$.',
            arithmeticRich:
              'Col 1: (2²+(-3)²+6²+9²) = 4+9+36+81 = 130 → H₁₁ = 130/4 + 1.5 = 32.5 + 1.5 = 34.00 | Col 2: ((-1)²+4²+(-5)²+(-7)²) = 1+16+25+49 = 91 → H₂₂ = 91/4 + 1.5 = 22.75 + 1.5 = 24.25.',
            resultId: 'd10t1-res-diag',
            resultDisplay: 'H₁₁ = 34.00, H₂₂ = 24.25',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd10t1-s2',
            title: 'Verify Schwarz Symmetry H₁₂ = ∂²L/∂w₁∂w₂ = H₂₁ = ∂²L/∂w₂∂w₁',
            formulaRich: 'Evaluate $\\frac{1}{4} X_{:,1}^T X_{:,2}$ and compare with $\\frac{1}{4} X_{:,2}^T X_{:,1}$.',
            arithmeticRich:
              'H₁₂ = (1/4)[2(-1) + (-3)(4) + 6(-5) + 9(-7)] = (1/4)[-2 - 12 - 30 - 63] = -107 / 4 = -26.75 | H₂₁ = (1/4)[-1(2) + 4(-3) + (-5)(6) + (-7)(9)] = -107 / 4 = -26.75. Remaining Row 1: H₁₃ = 135/4 = 33.75, H₁₄ = -96/4 = -24.00, H₁₅ = 128/4 = 32.00.',
            resultId: 'd10t1-res-sym',
            resultDisplay: 'H₁₂ = H₂₁ = -26.75 (H[0] = [34, -26.75, 33.75, -24, 32])',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Diagonal curvatures {{d10t1-res-diag|H₁₁=34, H₂₂=24.25|Formula-Defined}} and identical mixed partials {{d10t1-res-sym|H₁₂ = H₂₁ = -26.75|Formula-Defined}} verify exact Hessian symmetry $H = H^T$.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2, -1,  3,  0, -2],
    [-3,  4,  1, -4,  5],
    [ 6, -5,  7, -6,  8],
    [ 9, -7, 10, -8, 11]
], dtype=np.float64)
lam = 1.5
B = X.shape[0]

H = (X.T @ X) / B + lam * np.eye(5)
print("H[0]:", H[0])
print("H[1]:", H[1])
print("Symmetry max |H - H^T|:", float(np.max(np.abs(H - H.T))))`,
      pythonExpectedOutput: `H[0]: [ 34.   -26.75  33.75 -24.    32.  ]
H[1]: [-26.75  24.25 -26.    17.5  -23.75]
Symmetry max |H - H^T|: 0.0`,
      recap: [
        'Hessian $H_{ij} = \\partial^2 L / \\partial w_i \\partial w_j$ encodes all local second-order curvatures.',
        'By Schwarz theorem, smooth losses always yield symmetric Hessians ($H = H^T$).',
      ],
      traceEdges: [
        { from: 'd10t1-X-r0c0', to: 'd10t1-res-diag' },
        { from: 'd10t1-lam', to: 'd10t1-res-diag' },
        { from: 'd10t1-X-r0c1', to: 'd10t1-res-sym' },
        { from: 'd10t1-res-diag', to: 'd10t1-res-sym' },
      ],
    },
    {
      id: 'd10t2',
      dayNumber: 10,
      topicNumber: 2,
      title: 'Second-Order Multivariable Taylor Series Approximation Around Weight Vector w₀',
      subtitle: 'Measuring Why Curvature Correction ½ΔwᵀHΔw Eliminates Linear Tangent Error',
      definition:
        'Expanding a smooth loss $L(w)$ around current weights $w_0$ by a small step $\\Delta w$ yields the Second-Order Multivariable Taylor Approximation: $T_2(\\Delta w) = L(w_0) + g^T \\Delta w + \\frac{1}{2} \\Delta w^T H \\Delta w$, where $g = \\nabla L(w_0)$ is the first-order tangent slope and $H = \\nabla^2 L(w_0)$ captures quadratic curvature.',
      roleInML:
        'Every Trust-Region Method (TRPO in Reinforcement Learning), Sharpness-Aware Minimization (SAM), and K-FAC second-order optimizer relies on $T_2(\\Delta w)$ to predict exact loss change before committing a parameter step.',
      mathWorking: {
        mainFormulaLatex:
          'L(w_0 + \\Delta w) \\approx \\underbrace{L(w_0) + g^T \\Delta w}_{T_1\\text{ (Linear)}} + \\underbrace{\\frac{1}{2} \\Delta w^T H \\Delta w}_{\\text{Curvature Term}}',
        clickableTerms: [
          { id: 'd10t2-term-t1', latex: 'T_1(\\Delta w) = L_0 + g^T\\Delta w', label: '1st-Order Tangent' },
          { id: 'd10t2-term-curv', latex: '\\frac{1}{2}\\Delta w^T H \\Delta w', label: '2nd-Order Curvature' },
          { id: 'd10t2-term-t2', latex: 'T_2(\\Delta w)', label: 'Quadratic Taylor Model' },
        ],
        explanationSteps: [
          'Evaluate baseline loss $L(w_0)$ and gradient $g(w_0)$, forming linear hyperplane {{d10t2-term-t1|T₁|Formula-Defined}}.',
          'Compute exact Hessian $H(w_0)$ and quadratic correction {{d10t2-term-curv|½ Δwᵀ H Δw|Formula-Defined}}.',
          'Sum them into {{d10t2-term-t2|T₂|Formula-Defined}} and compare its residual against true $L(w_0 + \\Delta w)$.',
        ],
      },
      visual: {
        kind: 'd10t2_taylor_approx_3d',
        title: '3D True Loss Surface vs. 1st-Order Tangent Plane & 2nd-Order Taylor Paraboloid',
        caption:
          'Increase step radius ||Δw|| to observe linear tangent T₁ diverging rapidly while quadratic Taylor T₂ hugs the true curved loss.',
        is3D: true,
        controls: [
          { id: 'step', label: 'Step Radius ||Δw||', min: 0.1, max: 1.5, step: 0.1, defaultValue: 0.7 },
        ],
      },
      example: {
        scenarioTitle: 'Non-Quadratic Cubic-Regularized Network Loss Taylor Expansion at w₀',
        problemStatement:
          'Consider a $4 \\times 5$ feature matrix $X$ defining non-quadratic loss $L(w) = \\frac{1}{2} w^T (X^T X) w + \\sum_{i=1}^5 w_i^3$ around weight vector $w_0 = [0.5, -0.4, 0.3, -0.2, 0.1]^T$ (with bias anchor $b = 0.25$) for perturbation $\\Delta w = [0.1, -0.1, 0.05, 0.1, -0.05]^T$. Compute exact $L(w_0 + \\Delta w)$, 1st-order $T_1$, and 2nd-order $T_2$ to prove a $128\\times$ error drop.',
        matrices: [
          {
            id: 'd10t2-mat-X',
            symbol: 'X',
            label: 'Feature Curvature Matrix (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.2, -0.6, 0.3, 1.5, -0.8],
              [-0.9, 1.4, -0.2, 0.4, 1.1],
              [0.7, -1.1, 1.6, -0.5, 0.2],
              [-1.3, 0.8, -0.4, 1.7, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd10t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Expansion Anchor Weights w₀ (5 distinct weights) & Scalar Offset b',
            weights: [
              { id: 'd10t2-w1', symbol: 'w₀,₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd10t2-w2', symbol: 'w₀,₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd10t2-w3', symbol: 'w₀,₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd10t2-w4', symbol: 'w₀,₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd10t2-w5', symbol: 'w₀,₅', value: 0.1, tag: 'User-Defined' },
            ],
            bias: { id: 'd10t2-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Step vector {{d10t2-dw|Δw = [0.1, -0.1, 0.05, 0.1, -0.05]ᵀ|User-Defined}}; shifted point {{d10t2-w1v|w₁ = w₀ + Δw = [0.6, -0.5, 0.35, -0.1, 0.05]ᵀ|Formula-Defined}}.',
        steps: [
          {
            id: 'd10t2-s1',
            title: 'Evaluate Exact Baseline L(w₀) and Exact Shifted L(w₀ + Δw)',
            formulaRich: 'Compute $X w$ norms and cubic sum $\\sum w_i^3$ at $w_0$ and $w_1 = w_0 + \\Delta w$.',
            arithmeticRich:
              'Xw₀ = [0.55, -1.04, 1.39, -1.50]ᵀ | ½||Xw₀||² = 0.5(0.3025 + 1.0816 + 1.9321 + 2.2500) = 0.5(5.5662) = 2.78310 | ∑w₀³ = 0.125 - 0.064 + 0.027 - 0.008 + 0.001 = 0.08100 → L(w₀) = 2.78310 + 0.08100 = 2.86410 | Xw₁ = [0.935, -1.295, 1.590, -1.525]ᵀ | ½||Xw₁||² = 3.70249, ∑w₁³ = 0.13300 → Exact L(w₁) = 3.83549.',
            resultId: 'd10t2-res-exact',
            resultDisplay: 'L(w₀) = 2.86410, Exact L(w₀+Δw) = 3.83549',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd10t2-s2',
            title: 'Compute Gradient g = XᵀXw₀ + 3w₀² & 1st-Order Taylor T₁',
            formulaRich: 'Calculate linear directional gain $g^T \\Delta w$ and add to $L(w_0)$.',
            arithmeticRich:
              'g = [5.2690, -4.0350, 3.4670, -2.7160, -0.2260]ᵀ | gᵀΔw = 5.269(0.1)-4.035(-0.1)+3.467(0.05)-2.716(0.1)-0.226(-0.05) = 0.84345 → T₁ = 2.86410 + 0.84345 = 3.70755 (Linear Error = |3.83549 - 3.70755| = 0.12794).',
            resultId: 'd10t2-res-t1',
            resultDisplay: 'T₁ = 3.70755 (Error: 0.12794)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd10t2-s3',
            title: 'Add Hessian Quadratic Term ½ΔwᵀHΔw → T₂',
            formulaRich: 'Using $H = X^T X + \\text{diag}(6 w_0)$, evaluate $\\frac{1}{2}\\Delta w^T H \\Delta w$.',
            arithmeticRich:
              '½ΔwᵀHΔw = 0.12694 → T₂ = 3.70755 + 0.12694 = 3.83449!  Quadratic Error = |3.83549 - 3.83449| = 0.00100 (= ∑Δwᵢ³, 127.9× more accurate than T₁!).',
            resultId: 'd10t2-res-t2',
            resultDisplay: 'T₂ = 3.83449 (Error: 0.00100 — 128× Better!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Adding curvature correction shrinks approximation error from 1st-order {{d10t2-res-t1|T₁ (0.12794)|Formula-Defined}} down to {{d10t2-res-t2|T₂ (0.00100)|Formula-Defined}} relative to {{d10t2-res-exact|L(w₁) = 3.83549|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.2, -0.6,  0.3,  1.5, -0.8],
    [-0.9,  1.4, -0.2,  0.4,  1.1],
    [ 0.7, -1.1,  1.6, -0.5,  0.2],
    [-1.3,  0.8, -0.4,  1.7, -0.7]
], dtype=np.float64)
M = X.T @ X
w0 = np.array([0.5, -0.4, 0.3, -0.2, 0.1])
dw = np.array([0.1, -0.1, 0.05, 0.1, -0.05])

L = lambda w: 0.5 * float(w @ M @ w) + float(np.sum(w**3))
g = M @ w0 + 3.0 * (w0**2)
H = M + np.diag(6.0 * w0)

T1 = L(w0) + float(g @ dw)
T2 = T1 + 0.5 * float(dw @ H @ dw)
L_true = L(w0 + dw)

print(f"True L(w0+dw): {L_true:.5f}")
print(f"T1: {T1:.5f} (err {abs(L_true-T1):.5f})")
print(f"T2: {T2:.5f} (err {abs(L_true-T2):.5f})")`,
      pythonExpectedOutput: `True L(w0+dw): 3.83549
T1: 3.70755 (err 0.12794)
T2: 3.83449 (err 0.00100)`,
      recap: [
        '1st-order Taylor $T_1 = L + g^T\\Delta w$ drops quadratic error $O(\\|\\Delta w\\|^2)$.',
        '2nd-order Taylor $T_2 = T_1 + \\frac{1}{2}\\Delta w^T H \\Delta w$ matches local curvature, shrinking error to $O(\\|\\Delta w\\|^3)$.',
      ],
      traceEdges: [
        { from: 'd10t2-X-r0c0', to: 'd10t2-res-exact' },
        { from: 'd10t2-w1', to: 'd10t2-res-exact' },
        { from: 'd10t2-dw', to: 'd10t2-res-t1' },
        { from: 'd10t2-res-t1', to: 'd10t2-res-t2' },
      ],
    },
    {
      id: 'd10t3',
      dayNumber: 10,
      topicNumber: 3,
      title: 'Newton-Raphson Optimization (Δθ = −H⁻¹∇L) & Quadratic Convergence Over 4 Epochs',
      subtitle: 'Setting the Gradient of the Local Quadratic Taylor Model to Zero for Rapid Convergence',
      definition:
        'Setting the derivative of the 2nd-order Taylor approximation $T_2(\\Delta \\theta) = L(\\theta) + g^T \\Delta\\theta + \\frac{1}{2}\\Delta\\theta^T H \\Delta\\theta$ equal to zero ($g + H \\Delta\\theta = 0$) yields the exact Newton-Raphson step $\\Delta\\theta^* = -H^{-1} \\nabla_\\theta L(\\theta)$. Near a convex minimum, error squares every epoch ($\\|e_{k+1}\\| \\le c \\|e_k\\|^2$, quadratic convergence).',
      roleInML:
        'Generalized Linear Models (GLMs / Logistic Regression via IRLS), Gaussian Process hyperparameter fitting, and Gauss-Newton / Levenberg-Marquardt solvers converge to machine precision in 4–6 Newton iterations where vanilla SGD takes hundreds.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_{\\Delta\\theta} T_2(\\Delta\\theta) = g + H\\Delta\\theta = 0 \\implies \\theta_{t+1} = \\theta_t - H(\\theta_t)^{-1} g(\\theta_t)',
        clickableTerms: [
          { id: 'd10t3-term-g', latex: 'g(\\theta_t)', label: 'Gradient Vector' },
          { id: 'd10t3-term-hinv', latex: 'H(\\theta_t)^{-1}', label: 'Inverse Hessian Preconditioner' },
          { id: 'd10t3-term-step', latex: '-H^{-1}g', label: 'Exact Newton Step' },
        ],
        explanationSteps: [
          'Evaluate non-zero gradient {{d10t3-term-g|g(θ)|Formula-Defined}} and local Hessian $H(\\theta)$.',
          'Invert curvature matrix {{d10t3-term-hinv|H⁻¹|Formula-Defined}} to undo anisotropic stretching across parameters.',
          'Jump straight to the quadratic vertex via {{d10t3-term-step|-H⁻¹g|Formula-Defined}} in 4 Epochs.',
        ],
      },
      visual: {
        kind: 'd10t3_newton_trajectory_3d',
        title: '3D Curvature Basin: Newton-Raphson Quadratic Jumps vs. Zigzagging Gradient Descent',
        caption:
          'Advance step k (1 to 4) to watch Newton-Raphson leap directly down the skewed quartic-ridge valley while steepest descent zigzags.',
        is3D: true,
        controls: [
          { id: 'epoch', label: 'Newton Iteration k', min: 1, max: 4, step: 1, defaultValue: 4 },
        ],
      },
      example: {
        scenarioTitle: 'Quartic-Regularized Regression: 4-Epoch Quadratic Convergence Proof',
        problemStatement:
          'Starting from a $4 \\times 5$ telemetry tensor $X$ projected into active features $F = [[1.1,0.6,1],[0.3,1.8,1],[1.5,-0.5,1],[-0.9,1.1,1]]$ with targets $y = [1.5,-1.0,2.0,-1.5]^T$, minimize smooth non-quadratic loss $L(\\theta) = \\frac{1}{2}\\|F\\theta - y\\|_2^2 + \\frac{1}{4}\\sum_{i=1}^3 \\theta_i^4$ from $\\theta^{(0)} = [w_1=2.0, w_2=-1.5, b=0.8]^T$ over 4 Newton-Raphson Epochs, demonstrating quadratic norm decay $14.91 \\to 3.27 \\to 0.32 \\to 0.007$.',
        matrices: [
          {
            id: 'd10t3-mat-X',
            symbol: 'X',
            label: 'Raw Sensor Observation Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [1.5, -0.8, 0.4, 1.1, -0.5],
              [-1.0, 1.6, -0.3, 0.6, 1.2],
              [0.9, -1.2, 1.8, -0.7, 0.2],
              [-1.4, 0.7, -0.2, 2.0, -0.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd10t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Trainable Newton Parameter Vector θ = [w₁, w₂, b]ᵀ',
            weights: [
              { id: 'd10t3-w1', symbol: 'w₁', value: 2.0, tag: 'User-Defined' },
              { id: 'd10t3-w2', symbol: 'w₂', value: -1.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd10t3-b', symbol: 'b', value: 0.8, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Active feature block {{d10t3-F|F = [[1.1,0.6,1],[0.3,1.8,1],[1.5,-0.5,1],[-0.9,1.1,1]]|User-Defined}}; Gram {{d10t3-FtF|FᵀF = [[4.36,-0.54,2.0],[-0.54,5.06,3.0],[2.0,3.0,4.0]]|Formula-Defined}}; targets {{d10t3-y|y = [1.5, -1.0, 2.0, -1.5]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Gradient g, Hessian H = FᵀF + diag(3θ²), and Newton Step Δθ = −H⁻¹g',
            rewrittenFormulaLatex:
              'g(\\theta) = F^T(F\\theta - y) + \\theta^3, \\quad H(\\theta) = F^T F + \\text{diag}(3\\theta^2), \\quad \\theta_{new} = \\theta - H(\\theta)^{-1} g(\\theta)',
            steps: [
              {
                id: 'd10t3-e1-s1',
                title: 'Evaluate Loss L₁, Gradient g⁽⁰⁾ & Hessian H⁽⁰⁾',
                formulaRich: 'Compute $L(\\theta^{(0)})$, $g = F^T F \\theta - F^T y + \\theta^3$, and $H = F^T F + \\text{diag}(3\\theta^2)$.',
                arithmeticRich:
                  'L₁ = 9.50553 | g⁽⁰⁾ = [13.4300, -6.0950, 2.2120]ᵀ (||g||₂ = 14.91331) | H⁽⁰⁾ = FᵀF + diag(12.00, 6.75, 1.92) = [[16.36,-0.54,2.0],[-0.54,11.81,3.0],[2.0,3.0,5.92]].',
                resultId: 'd10t3-res-e1g',
                resultDisplay: 'L₁ = 9.5055, ||g|| = 14.9133',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd10t3-e1-s2',
                title: 'Solve Δθ⁽¹⁾ = −H⁻¹g⁽⁰⁾ and Update θ⁽¹⁾',
                formulaRich: 'Invert $3\\times 3$ $H^{(0)}$ and apply $\\theta^{(1)} = \\theta^{(0)} + \\Delta\\theta^{(1)}$.',
                arithmeticRich:
                  'Δθ⁽¹⁾ = [-0.7504, 0.5880, -0.4181]ᵀ → θ⁽¹⁾ = [2.0-0.7504, -1.5+0.5880, 0.8-0.4181] = [1.2496, -0.9120, 0.3819]ᵀ.',
                resultId: 'd10t3-res-e1u',
                resultDisplay: 'θ⁽¹⁾ = [1.2496, -0.9120, 0.3819]ᵀ',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Gradient g, Hessian H = FᵀF + diag(3θ²), and Newton Step Δθ = −H⁻¹g',
            rewrittenFormulaLatex:
              'g(\\theta) = F^T(F\\theta - y) + \\theta^3, \\quad H(\\theta) = F^T F + \\text{diag}(3\\theta^2), \\quad \\theta_{new} = \\theta - H(\\theta)^{-1} g(\\theta)',
            steps: [
              {
                id: 'd10t3-e2-s1',
                title: 'Evaluate Loss L₂ & Gradient Norm Drop',
                formulaRich: 'Recompute $L, g, H$ at $\\theta^{(1)} = [1.2496, -0.9120, 0.3819]^T$.',
                arithmeticRich:
                  'L₂ = 1.12073 (88% loss collapse!) | g⁽¹⁾ = [2.9559, -1.3525, 0.3465]ᵀ (||g||₂ = 3.26907) | Δθ⁽²⁾ = [-0.3011, 0.1840, -0.0668]ᵀ → θ⁽²⁾ = [0.9486, -0.7280, 0.3151]ᵀ.',
                resultId: 'd10t3-res-e2',
                resultDisplay: 'L₂ = 1.1207, ||g|| = 3.2691',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Gradient g, Hessian H = FᵀF + diag(3θ²), and Newton Step Δθ = −H⁻¹g',
            rewrittenFormulaLatex:
              'g(\\theta) = F^T(F\\theta - y) + \\theta^3, \\quad H(\\theta) = F^T F + \\text{diag}(3\\theta^2), \\quad \\theta_{new} = \\theta - H(\\theta)^{-1} g(\\theta)',
            steps: [
              {
                id: 'd10t3-e3-s1',
                title: 'Quadratic Error Squaring in Epoch 3',
                formulaRich: 'Recompute $L, g, H$ at $\\theta^{(2)} = [0.9486, -0.7280, 0.3151]^T$.',
                arithmeticRich:
                  'L₃ = 0.50221 | g⁽²⁾ = [0.3125, -0.0864, 0.0048]ᵀ (||g||₂ = 0.32426 — dropped 10×!) | Δθ⁽³⁾ = [-0.0513, -0.0021, 0.0242]ᵀ → θ⁽³⁾ = [0.8973, -0.7301, 0.3393]ᵀ.',
                resultId: 'd10t3-res-e3',
                resultDisplay: 'L₃ = 0.5022, ||g|| = 0.3243',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Gradient g, Hessian H = FᵀF + diag(3θ²), and Final Converged Step',
            rewrittenFormulaLatex:
              'g(\\theta) = F^T(F\\theta - y) + \\theta^3, \\quad H(\\theta) = F^T F + \\text{diag}(3\\theta^2), \\quad \\theta_{new} = \\theta - H(\\theta)^{-1} g(\\theta)',
            steps: [
              {
                id: 'd10t3-e4-s1',
                title: 'Converge to Machine Basin in Epoch 4',
                formulaRich: 'Recompute $L, g, H$ at $\\theta^{(3)} = [0.8973, -0.7301, 0.3393]^T$.',
                arithmeticRich:
                  'L₄ = 0.49423 | g⁽³⁾ = [0.0073, 0.0000, 0.0006]ᵀ (||g||₂ = 0.00737 — 44× smaller again!) | Δθ⁽⁴⁾ = [-0.0014, -0.0005, 0.0008]ᵀ → θ⁽⁴⁾ = [0.8959, -0.7306, 0.3401]ᵀ.',
                resultId: 'd10t3-res-e4',
                resultDisplay: 'L₄ = 0.4942, ||g|| = 0.0074 (Quadratic!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Newton-Raphson squares accuracy every epoch, collapsing gradient norm from {{d10t3-res-e1g|14.9133|Formula-Defined}} through {{d10t3-res-e2|3.2691|Formula-Defined}} and {{d10t3-res-e3|0.3243|Formula-Defined}} straight to {{d10t3-res-e4|0.0074|Formula-Defined}} in 4 Epochs.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.5, -0.8, 0.4,  1.1, -0.5],
    [-1.0,  1.6,-0.3,  0.6,  1.2],
    [ 0.9, -1.2, 1.8, -0.7,  0.2],
    [-1.4,  0.7,-0.2,  2.0, -0.9]
], dtype=np.float64)
F = np.array([[1.1, 0.6, 1.0], [0.3, 1.8, 1.0], [1.5, -0.5, 1.0], [-0.9, 1.1, 1.0]])
y = np.array([1.5, -1.0, 2.0, -1.5])
th = np.array([2.0, -1.5, 0.8])

for ep in range(1, 5):
    res = F @ th - y
    loss = 0.5 * float(res @ res) + 0.25 * float(np.sum(th**4))
    g = F.T @ res + th**3
    H = F.T @ F + np.diag(3.0 * (th**2))
    step = -np.linalg.solve(H, g)
    print(f"Epoch {ep}: Loss={loss:.5f}, ||g||={np.linalg.norm(g):.5f}, next={np.round(th+step,4)}")
    th = th + step`,
      pythonExpectedOutput: `Epoch 1: Loss=9.50553, ||g||=14.91331, next=[ 1.2496 -0.912   0.3819]
Epoch 2: Loss=1.12073, ||g||=3.26907, next=[ 0.9486 -0.728   0.3151]
Epoch 3: Loss=0.50221, ||g||=0.32426, next=[ 0.8973 -0.7301  0.3393]
Epoch 4: Loss=0.49423, ||g||=0.00737, next=[ 0.8959 -0.7306  0.3401]`,
      recap: [
        'Newton-Raphson sets $\\nabla_{\\Delta\\theta} T_2 = 0$, stepping $\\Delta\\theta = -H^{-1} g$.',
        'Quadratic convergence squares precision per epoch: $14.9 \\to 3.3 \\to 0.32 \\to 0.007$.',
      ],
      traceEdges: [
        { from: 'd10t3-w1', to: 'd10t3-res-e1g' },
        { from: 'd10t3-F', to: 'd10t3-res-e1g' },
        { from: 'd10t3-res-e1g', to: 'd10t3-res-e1u' },
        { from: 'd10t3-res-e1u', to: 'd10t3-res-e2' },
        { from: 'd10t3-res-e2', to: 'd10t3-res-e3' },
        { from: 'd10t3-res-e3', to: 'd10t3-res-e4' },
      ],
    },
    {
      id: 'd10t4',
      dayNumber: 10,
      topicNumber: 4,
      title: 'Why Exact Hessians Fail at Scale (O(d²) Memory / O(d³) Inversion) & Diagonal Approximation in Adam',
      subtitle: 'Replacing Exabyte Hessian Inversion With O(d) Running Squared Gradients Over 4 Epochs',
      definition:
        'For $d$ trainable parameters, storing a full dense Hessian requires $O(d^2)$ floats and inverting it costs $O(d^3)$ FLOPs—utterly impossible for billion-parameter neural nets. Adaptive optimizers like Adam approximate the inverse Hessian curvature cheaply in $O(d)$ time and memory using a DIAGONAL second-moment EMA $v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2$, scaling updates by $1/(\\sqrt{\\hat{v}_t} + \\epsilon)$.',
      roleInML:
        'For a 7B-parameter LLM ($d = 7 \\times 10^9$), storing one fp16 Hessian needs $2 d^2 = 98\\text{ Exabytes}$ of VRAM (1 billion GPUs!). AdamW, Adagrad, and RMSProp deliver diagonal preconditioning in just $2d$ extra floats.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Full } H^{-1}: O(d^2)\\text{ RAM}, \\; O(d^3)\\text{ FLOPs} \\quad\\longrightarrow\\quad \\text{Adam: } \\theta_{t+1} = \\theta_t - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\epsilon} \\hat{m}_t \\; (O(d))',
        clickableTerms: [
          { id: 'd10t4-term-od3', latex: 'O(d^2)/O(d^3)', label: 'Dense Hessian Bottleneck' },
          { id: 'd10t4-term-vt', latex: '\\sqrt{\\hat{v}_t}+\\epsilon', label: 'Diagonal Curvature Proxy' },
          { id: 'd10t4-term-mt', latex: '\\hat{m}_t', label: 'Bias-Corrected Momentum' },
        ],
        explanationSteps: [
          'Observe quadratic memory and cubic inversion blowup {{d10t4-term-od3|O(d²)/O(d³)|Constant}} beyond $d \\sim 10^4$.',
          'Track exponential moving averages of gradient {{d10t4-term-mt|m̂_t|Formula-Defined}} and squared gradient diagonal {{d10t4-term-vt|√v̂_t + ε|Formula-Defined}} in $O(d)$.',
          'Step each parameter inversely proportional to its own root-mean-square gradient scale.',
        ],
      },
      visual: {
        kind: 'd10t4_adam_vs_newton_3d',
        title: '3D Memory Scaling Explosion O(d²) vs. Diagonal Adam O(d) Across Parameter Counts',
        caption:
          'Slide log₁₀(d) toward 7B (9.85) to see dense Hessian storage surge into Exabytes while Adam stays within workstation VRAM.',
        is3D: true,
        controls: [
          { id: 'logN', label: 'Parameter Scale log₁₀(d)', min: 3, max: 10, step: 0.5, defaultValue: 9 },
        ],
      },
      example: {
        scenarioTitle: '7B LLM Exabyte Benchmark & 4-Epoch Diagonal Adam Preconditioning',
        problemStatement:
          'First calculate fp16 VRAM required for a 7B-parameter Hessian ($2 \\cdot d^2$ bytes). Next run 4 full Epochs of Diagonal Adam ($\\beta_1 = 0.9, \\beta_2 = 0.999, \\epsilon = 10^{-8}, \\eta = 0.1$) on regression features $F = [[0.8,0.2,1],[0.9,1.4,1],[-0.9,1.6,1],[-0.4,0.6,1]]$ (extracted from $4\\times 5$ batch $X$), targets $y = [1.0, -1.2, 0.8, -0.9]^T$, and initial parameters $\\theta^{(0)} = [w_1=0.8, w_2=-0.5, b=0.2]^T$.',
        matrices: [
          {
            id: 'd10t4-mat-X',
            symbol: 'X',
            label: 'Mini-Batch Activation Matrix (4×5)',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['h₁', 'h₂', 'h₃', 'h₄', 'h₅'],
            values: [
              [1.3, -0.5, 0.9, 0.4, -1.1],
              [-0.8, 1.7, -0.4, 1.2, 0.6],
              [0.5, -1.4, 1.9, -0.6, 0.3],
              [-1.2, 0.8, -0.2, 1.5, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd10t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Adam Parameter State θ = [w₁, w₂, b]ᵀ',
            weights: [
              { id: 'd10t4-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd10t4-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd10t4-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Hyperparams {{d10t4-b1|β₁ = 0.9|Constant}}, {{d10t4-b2|β₂ = 0.999|Constant}}, {{d10t4-lr|η = 0.1|User-Defined}}, {{d10t4-eps|ε = 10⁻⁸|Constant}}; feature slice {{d10t4-F|F = [[0.8,0.2,1],[0.9,1.4,1],[-0.9,1.6,1],[-0.4,0.6,1]]|User-Defined}}.',
        steps: [
          {
            id: 'd10t4-s0',
            title: 'Compute 7B LLM Dense Hessian Memory Footprint (d = 7 × 10⁹)',
            formulaRich: 'Calculate $2 \\text{ bytes} \\times d^2$ vs. Adam state $2 \\text{ buffers} \\times 4 \\text{ bytes} \\times d$.',
            arithmeticRich:
              'Dense Hessian = 2 × (7×10⁹)² = 9.8 × 10¹⁹ bytes = 98 Exabytes! | Inversion O(d³) = 3.43 × 10²⁹ FLOPs | Adam diagonal states = 2 × 4 × 7×10⁹ = 56 GB (feasible on a single H100!).',
            resultId: 'd10t4-res-mem',
            resultDisplay: 'Hessian = 98 Exabytes vs. Adam = 56 GB',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Gradient g₁, Moments (m₁, v₁), Bias Correction & Step',
            rewrittenFormulaLatex:
              'g_t = F^T(F\\theta - y), \\; m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\; v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2, \\; \\hat{m}_t = \\frac{m_t}{1-\\beta_1^t}, \\; \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}, \\; \\theta \\leftarrow \\theta - \\eta\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}+\\epsilon}',
            steps: [
              {
                id: 'd10t4-e1-s1',
                title: 'Forward Loss L₁, Gradient g₁ & Normalized Step',
                formulaRich: 'Since $m_0 = v_0 = 0$, $\\hat{m}_1 = g_1$ and $\\hat{v}_1 = g_1^2$, so step direction is $\\pm \\eta$.',
                arithmeticRich:
                  'L₁ = 3.4044 | g₁ = [2.7860, -1.1680, -0.4800]ᵀ | m̂₁ = g₁, v̂₁ = [7.7618, 1.3642, 0.2304] | Step = -0.1 × sign(g₁) = [-0.1, +0.1, +0.1] → θ⁽¹⁾ = [0.7000, -0.4000, 0.3000]ᵀ.',
                resultId: 'd10t4-res-e1',
                resultDisplay: 'L₁ = 3.4044, θ⁽¹⁾ = [0.7000, -0.4000, 0.3000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Gradient g₂, Moments (m₂, v₂), Bias Correction & Step',
            rewrittenFormulaLatex:
              'g_t = F^T(F\\theta - y), \\; m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\; v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2, \\; \\hat{m}_t = \\frac{m_t}{1-\\beta_1^t}, \\; \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}, \\; \\theta \\leftarrow \\theta - \\eta\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}+\\epsilon}',
            steps: [
              {
                id: 'd10t4-e2-s1',
                title: 'Forward Loss L₂ & Bias-Corrected Adam Update',
                formulaRich: 'Scale $m_2 / (1-0.9^2)$ by $1 / \\sqrt{v_2 / (1-0.999^2)}$.',
                arithmeticRich:
                  'L₂ = 3.0543 | g₂ = [2.5580, -0.2700, 0.2600]ᵀ | m̂₂ = [2.6660, -0.6954, -0.0905] | v̂₂ = [7.1523, 0.7182, 0.1490] → θ⁽²⁾ = [0.6003, -0.3179, 0.3235]ᵀ.',
                resultId: 'd10t4-res-e2',
                resultDisplay: 'L₂ = 3.0543, θ⁽²⁾ = [0.6003, -0.3179, 0.3235]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Gradient g₃, Moments (m₃, v₃), Bias Correction & Step',
            rewrittenFormulaLatex:
              'g_t = F^T(F\\theta - y), \\; m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\; v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2, \\; \\hat{m}_t = \\frac{m_t}{1-\\beta_1^t}, \\; \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}, \\; \\theta \\leftarrow \\theta - \\eta\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}+\\epsilon}',
            steps: [
              {
                id: 'd10t4-e3-s1',
                title: 'Forward Loss L₃ & Diagonal Curvature Adaptation',
                formulaRich: 'Recompute moments and update $\\theta^{(3)}$.',
                arithmeticRich:
                  'L₃ = 2.8214 | g₃ = [2.3048, 0.2487, 0.6257]ᵀ | m̂₃ = [2.5327, -0.3470, 0.1738] | v̂₃ = [6.5383, 0.4992, 0.2299] → θ⁽³⁾ = [0.5013, -0.2688, 0.2872]ᵀ.',
                resultId: 'd10t4-res-e3',
                resultDisplay: 'L₃ = 2.8214, θ⁽³⁾ = [0.5013, -0.2688, 0.2872]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Gradient g₄, Moments (m₄, v₄) & Final Diagonal Step',
            rewrittenFormulaLatex:
              'g_t = F^T(F\\theta - y), \\; m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\; v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2, \\; \\hat{m}_t = \\frac{m_t}{1-\\beta_1^t}, \\; \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}, \\; \\theta \\leftarrow \\theta - \\eta\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}+\\epsilon}',
            steps: [
              {
                id: 'd10t4-e4-s1',
                title: 'Converging Diagonal Step at Epoch 4',
                formulaRich: 'Evaluate $L_4, g_4, \\hat{m}_4, \\hat{v}_4$ and final $\\theta^{(4)}$.',
                arithmeticRich:
                  'L₄ = 2.5991 | g₄ = [2.0378, 0.3784, 0.6278]ᵀ | m̂₄ = [2.3888, -0.1361, 0.3058] | v̂₄ = [5.9410, 0.4101, 0.2710] → θ⁽⁴⁾ = [0.4033, -0.2476, 0.2285]ᵀ.',
                resultId: 'd10t4-res-e4',
                resultDisplay: 'L₄ = 2.5991, θ⁽⁴⁾ = [0.4033, -0.2476, 0.2285]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Adam circumvents {{d10t4-res-mem|98 Exabytes|Formula-Defined}} of exact Hessian overhead using $O(d)$ diagonal second moments, driving loss steadily from {{d10t4-res-e1|3.4044|Formula-Defined}} to {{d10t4-res-e4|2.5991|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

F = np.array([[0.8,0.2,1.0],[0.9,1.4,1.0],[-0.9,1.6,1.0],[-0.4,0.6,1.0]])
y = np.array([1.0, -1.2, 0.8, -0.9])
th = np.array([0.8, -0.5, 0.2])
m, v = np.zeros(3), np.zeros(3)
b1, b2, eps, lr = 0.9, 0.999, 1e-8, 0.1

for t in range(1, 5):
    res = F @ th - y
    loss = 0.5 * float(res @ res)
    g = F.T @ res
    m = b1 * m + (1 - b1) * g
    v = b2 * v + (1 - b2) * (g**2)
    mh = m / (1 - b1**t)
    vh = v / (1 - b2**t)
    th = th - lr * mh / (np.sqrt(vh) + eps)
    print(f"Epoch {t}: Loss={loss:.4f}, next={np.round(th,4)}")`,
      pythonExpectedOutput: `Epoch 1: Loss=3.4044, next=[ 0.7 -0.4  0.3]
Epoch 2: Loss=3.0543, next=[ 0.6003 -0.3179  0.3235]
Epoch 3: Loss=2.8214, next=[ 0.5013 -0.2688  0.2872]
Epoch 4: Loss=2.5991, next=[ 0.4033 -0.2476  0.2285]`,
      recap: [
        'Exact Hessian storage ($O(d^2)$) and inversion ($O(d^3)$) cannot scale to billion-parameter LLMs.',
        'Adam uses $O(d)$ diagonal EMA $v_t$ to approximate $1/\\sqrt{\\text{diag}(H^2)}$ per parameter.',
      ],
      traceEdges: [
        { from: 'd10t4-w1', to: 'd10t4-res-e1' },
        { from: 'd10t4-F', to: 'd10t4-res-e1' },
        { from: 'd10t4-res-e1', to: 'd10t4-res-e2' },
        { from: 'd10t4-res-e2', to: 'd10t4-res-e3' },
        { from: 'd10t4-res-e3', to: 'd10t4-res-e4' },
      ],
    },
  ],
};
