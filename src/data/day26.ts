import type { DayModule } from '../types/notes';

export const day26Module: DayModule = {
  dayNumber: 26,
  title: 'Second-Order Optimization: Newton, BFGS & L-BFGS',
  shortLabel: 'Newton, BFGS & L-BFGS',
  mlApplication: 'Neural Style Transfer, CRFs & Diffusion Latent Inversion',
  topics: [
    {
      id: 'd26t1',
      dayNumber: 26,
      topicNumber: 1,
      title: 'Full Newton-Raphson Complexity Bottlenecks (O(d²) Memory, O(d³) Inversion)',
      subtitle: 'Why Exact H⁻¹g Second-Order Steps Collapse Under Terabyte Storage and Cubic Linear-Solve Cost Above d = 10⁵',
      definition:
        'Full Newton-Raphson optimization preconditiones the gradient with the exact inverse Hessian: $\\Delta w^* = -H^{-1} g$. While quadratically convergent near convex minima, forming the dense $d \\times d$ Hessian requires $\\mathcal{O}(d^2)$ FP64 storage ($8d^2$ bytes) and solving $H \\Delta w = -g$ costs $\\mathcal{O}(d^3)$ FLOPs—making exact Newton physically impossible for neural networks with millions or billions of weights.',
      roleInML:
        'Explains the divide between small tabular models ($d \\le 10^3$, where Newton/IRLS shines) and modern deep networks ($d \\ge 10^7$), motivating Quasi-Newton (L-BFGS) and diagonal adaptive optimizers.',
      mathWorking: {
        mainFormulaLatex:
          '\\Delta w_{\\text{Newton}} = -H^{-1} g,\\qquad \\text{Memory}(H) = 8 d^2 \\text{ bytes},\\qquad \\text{Solve}(H^{-1}g) = \\mathcal{O}(d^3)',
        clickableTerms: [
          { id: 'd26t1-term-step', latex: '\\Delta w^* = -H^{-1} g', label: 'Exact Newton Preconditioned Step' },
          { id: 'd26t1-term-mem', latex: '8 d^2 \\text{ bytes } \\&\\; \\mathcal{O}(d^3)', label: 'Quadratic Memory / Cubic Solve' },
        ],
        explanationSteps: [
          'Assemble damped ridge Hessian $H = \\frac{1}{4} X^T X + 0.5 I_5$ and solve {{d26t1-term-step|exact Newton direction −H⁻¹g|Formula-Defined}} in $d=5$.',
          'Scale the exact footprint formula to $d = 10^7$ parameters to reveal the {{d26t1-term-mem|800 TB memory wall and 10²¹ FLOP barrier|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd26t1_newton_bottleneck_3d',
        title: 'Newton Scaling Wall: O(d²) Hessian Memory & O(d³) Inversion FLOPs vs. d',
        caption:
          'Adjust parameter count log₁₀(d) to watch exact Hessian memory explode from 200 bytes (d=5) to 800 TB (d=10⁷).',
        is3D: false,
        controls: [
          { id: 'logDim', label: 'log₁₀(Parameters d)', min: 2, max: 7, step: 0.5, defaultValue: 5 },
        ],
      },
      example: {
        scenarioTitle: 'Exact H⁻¹g Preconditioning Step vs. d = 10⁷ Scaling Ceiling',
        problemStatement:
          'From $4 \\times 5$ batch matrix $X$ forming regularized Hessian $H = \\frac{1}{4} X^T X + 0.5 I_5$ and gradient $g = [0.8, -0.5, 0.6, 0.4, -0.3]^T$ ($b=0$), solve $\\Delta w^* = -H^{-1} g$ and quantify FP64 memory & cubic FLOPs for $d = 5$ vs. $d = 10^7$.',
        matrices: [
          {
            id: 'd26t1-mat-X',
            symbol: 'X',
            label: 'Feature Design Matrix X (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.2, -0.4, 0.8, 0.3, -0.6],
              [0.7, 1.5, -0.5, 1.1, 0.2],
              [-0.9, 0.6, 1.4, -0.7, 0.9],
              [0.5, -1.1, 0.4, 1.6, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd26t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Gradient Vector g (5 distinct) + Ridge Reg b',
            weights: [
              { id: 'd26t1-w1', symbol: 'g₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd26t1-w2', symbol: 'g₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd26t1-w3', symbol: 'g₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd26t1-w4', symbol: 'g₄', value: 0.4, tag: 'User-Defined' },
              { id: 'd26t1-w5', symbol: 'g₅', value: -0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd26t1-b', symbol: 'λ', value: 0.5, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Batch size {{d26t1-n|N = 4|Constant}}; design matrix {{d26t1-X-r0c0|X|User-Defined}}.',
        steps: [
          {
            id: 'd26t1-s1',
            title: 'Solve Exact 5×5 Newton Step Δw* = −H⁻¹g',
            formulaRich: 'Form $H = \\frac{1}{4} X^T X + 0.5 I_5$ and invert against $-g$.',
            arithmeticRich:
              'Diag(H) = [1.2475, 1.4950, 1.2525, 1.5875, 0.8125] | Newton Step Δw* = −H⁻¹g = [−0.63134, 0.19921, −0.52234, −0.01738, 0.09167]ᵀ.',
            resultId: 'd26t1-res-step',
            resultDisplay: 'Δw* = [−0.63134, 0.19921, −0.52234, −0.01738, 0.09167]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd26t1-s2',
            title: 'Quantify O(d²) FP64 Storage & O(d³) Inversion Bottleneck',
            formulaRich: 'Evaluate $8d^2$ bytes and $\\frac{1}{3}d^3$ Cholesky FLOPs at $d = 5$ vs. $d = 10^7$.',
            arithmeticRich:
              'd = 5: 8(25) = 200 Bytes & ≈ 42 FLOPs | d = 10⁷ (Tiny ResNet): 8(10¹⁴) = 800,000,000,000,000 Bytes = 800 TB RAM! | Cholesky Cost = 3.33 × 10²⁰ FLOPs (> 300 Seconds on 10¹⁸ FLOP/s Supercomputer per step!).',
            resultId: 'd26t1-res-mem',
            resultDisplay: 'd=10⁷ ⇒ 800 TB RAM & 3.33×10²⁰ FLOPs/step',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'While {{d26t1-res-step|exact Δw* = −H⁻¹g converges in 1 step at d=5|Formula-Defined}}, scaling to 10M parameters triggers an impossible {{d26t1-res-mem|800 TB Hessian memory wall|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.2, -0.4,  0.8,  0.3, -0.6],
    [ 0.7,  1.5, -0.5,  1.1,  0.2],
    [-0.9,  0.6,  1.4, -0.7,  0.9],
    [ 0.5, -1.1,  0.4,  1.6, -0.2]
], dtype=np.float64)
g = np.array([0.8, -0.5, 0.6, 0.4, -0.3])
H = 0.25 * (X.T @ X) + 0.5 * np.eye(5)
dw = -np.linalg.solve(H, g)
print("Newton step:", np.round(dw, 5))
print(f"FP64 Mem(d=1e7): {8 * (1e7)**2 / 1e12:.1f} TB | Chol FLOPs: {(1/3)*(1e7)**3:.2e}")`,
      pythonExpectedOutput: `Newton step: [-0.63134  0.19921 -0.52234 -0.01738  0.09167]
FP64 Mem(d=1e7): 800.0 TB | Chol FLOPs: 3.33e+20`,
      recap: [
        'Exact Newton methods demand $\\mathcal{O}(d^2)$ storage and $\\mathcal{O}(d^3)$ linear solves per iteration.',
        'At $d=10^7$ weights, even storing the Hessian in FP64 takes 800 TB—forcing scalable approximations.',
      ],
      traceEdges: [
        { from: 'd26t1-n', to: 'd26t1-res-step' },
        { from: 'd26t1-w1', to: 'd26t1-res-step' },
        { from: 'd26t1-w2', to: 'd26t1-res-step' },
        { from: 'd26t1-w3', to: 'd26t1-res-step' },
        { from: 'd26t1-w4', to: 'd26t1-res-step' },
        { from: 'd26t1-w5', to: 'd26t1-res-step' },
        { from: 'd26t1-b', to: 'd26t1-res-step' },
        { from: 'd26t1-term-step', to: 'd26t1-res-step' },
        { from: 'd26t1-res-step', to: 'd26t1-res-mem' },
        { from: 'd26t1-term-mem', to: 'd26t1-res-mem' },
      ],
    },
    {
      id: 'd26t2',
      dayNumber: 26,
      topicNumber: 2,
      title: 'Quasi-Newton Secant Equation (H_{k+1}y_k = s_k) Using First-Order Differences',
      subtitle: 'Extracting Exact Local Inverse Curvature Strictly From Parameter Displacement s_k and Gradient Shift y_k',
      definition:
        'Quasi-Newton algorithms eliminate second derivatives altogether by estimating inverse curvature from consecutive gradient observations. Given step displacement $s_k = w_{k+1} - w_k$ and gradient difference $y_k = g_{k+1} - g_k$, the **Secant Equation** forces the next inverse-Hessian approximation $B_{k+1}^{-1} \\equiv H_{k+1}$ to satisfy $H_{k+1} y_k = s_k$—requiring only first-order gradient calls.',
      roleInML:
        'Forms the mathematical foundation of all BFGS/L-BFGS solvers in SciPy, PyTorch, and logistic/CRF training—turning $g_k$ history directly into quadratic curvature information.',
      mathWorking: {
        mainFormulaLatex:
          's_k = w_{k+1} - w_k,\\quad y_k = g_{k+1} - g_k,\\qquad H_{k+1} y_k = s_k \\;\\text{ with }\\; \\rho_k = \\frac{1}{s_k^T y_k} > 0',
        clickableTerms: [
          { id: 'd26t2-term-sec', latex: 'H_{k+1} y_k = s_k', label: 'Quasi-Newton Secant Condition' },
          { id: 'd26t2-term-curv', latex: 's_k^T y_k > 0 \\;\\Rightarrow\\; \\rho_k = 1 / (s_k^T y_k)', label: 'Positive-Definiteness Condition' },
        ],
        explanationSteps: [
          'Subtract consecutive iterates $w_{k+1} - w_k$ and gradients $g_{k+1} - g_k$ from log table $L$ to measure {{d26t2-term-curv|curvature inner product s_kᵀy_k = 1.7100|Formula-Defined}}.',
          'Construct rank-2 BFGS inverse Hessian $H_1$ from $H_0 = I_5$ and verify exact {{d26t2-term-sec|secant residual ‖H₁y_k − s_k‖₂ ≈ 10⁻¹⁶|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd26t2_secant_eqn_3d',
        title: 'Quasi-Newton Secant Mapping: Observed y_k Recovery Into s_k via H₁',
        caption:
          'Inspect displacement s_k vs. gradient change y_k across coordinates and check exact H₁ y_k = s_k alignment.',
        is3D: false,
        controls: [
          { id: 'damping', label: 'Base Scale γ₀', min: 0.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'First-Order Differences & Exact Secant Equation Check H₁y_k = s_k',
        problemStatement:
          'Given $4 \\times 5$ optimization trace matrix $L$ storing consecutive weights $w_k, w_{k+1}$ and gradients $g_k, g_{k+1}$ with offset prior $p_0 = [0.5, 0.3, -0.4, 0.2, 0.6]^T$ ($b=0$), compute $s_k$, $y_k$, curvature condition $\\rho_k = 1/(s_k^T y_k)$, and verify exact $H_1 y_k = s_k$.',
        matrices: [
          {
            id: 'd26t2-mat-L',
            symbol: 'L',
            label: 'Consecutive Weight & Gradient Trace Matrix (4×5)',
            rowLabels: ['Weights w_k', 'Weights w_{k+1}', 'Grad g_k', 'Grad g_{k+1}'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.24, 0.82, -0.53, 0.41, 0.95],
              [0.74, 0.32, -0.13, 0.11, 0.55],
              [1.46, 1.15, -0.92, 0.64, 1.08],
              [0.66, 0.25, -0.22, -0.36, 0.38],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd26t2-L',
          },
        ],
        weightLayers: [
          {
            layerName: 'Prior Step Reference p₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd26t2-w1', symbol: 'p₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd26t2-w2', symbol: 'p₂', value: 0.3, tag: 'User-Defined' },
              { id: 'd26t2-w3', symbol: 'p₃', value: -0.4, tag: 'User-Defined' },
              { id: 'd26t2-w4', symbol: 'p₄', value: 0.2, tag: 'User-Defined' },
              { id: 'd26t2-w5', symbol: 'p₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd26t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Initial inverse curvature guess {{d26t2-H0|H₀ = I₅|Constant}}; trace rows in {{d26t2-L-r0c0|L|User-Defined}}.',
        steps: [
          {
            id: 'd26t2-s1',
            title: 'Compute Step s_k, Gradient Shift y_k & Curvature ρ_k',
            formulaRich: 'Compute $s_k = w_{k+1} - w_k$, $y_k = g_{k+1} - g_k$, and $\\rho_k = 1 / (s_k^T y_k)$.',
            arithmeticRich:
              's_k = w_{k+1} − w_k = [−0.50, −0.50, +0.40, −0.30, −0.40]ᵀ | y_k = g_{k+1} − g_k = [−0.80, −0.90, +0.70, −1.00, −0.70]ᵀ | s_kᵀ y_k = 0.40 + 0.45 + 0.28 + 0.30 + 0.28 = 1.7100 > 0 ✓ | ρ_k = 1 / 1.7100 = 0.58480.',
            resultId: 'd26t2-res-sy',
            resultDisplay: 'sᵀy = 1.7100 > 0 | ρ_k = 0.58480',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd26t2-s2',
            title: 'Construct BFGS Operator H₁ & Verify Secant Residual ||H₁y_k − s_k||',
            formulaRich: 'Apply $H_1 = (I - \\rho s y^T)(I - \\rho y s^T) + \\rho s s^T$ and test $H_1 y_k$.',
            arithmeticRich:
              'H₁ y_k = [−0.50000, −0.50000, +0.40000, −0.30000, −0.40000]ᵀ = s_k | Exact Secant Residual ||H₁ y_k − s_k||₂ = 3.47 × 10⁻¹⁶ (Machine Precision!).',
            resultId: 'd26t2-res-sec',
            resultDisplay: '||H₁y_k − s_k||₂ = 3.47e-16 (Exact Match ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Positive curvature pairs {{d26t2-res-sy|sᵀy = 1.7100 (ρ = 0.58480)|Formula-Defined}} synthesize $H_1$ purely from gradients with {{d26t2-res-sec|zero secant error (3.47e-16)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

L = np.array([
    [1.24,  0.82, -0.53,  0.41,  0.95],
    [0.74,  0.32, -0.13,  0.11,  0.55],
    [1.46,  1.15, -0.92,  0.64,  1.08],
    [0.66,  0.25, -0.22, -0.36,  0.38]
], dtype=np.float64)
s = L[1] - L[0]
y = L[3] - L[2]
rho = 1.0 / float(s @ y)
V = np.eye(5) - rho * np.outer(y, s)
H1 = V.T @ np.eye(5) @ V + rho * np.outer(s, s)
print("s_k:", np.round(s, 3), "| y_k:", np.round(y, 3))
print(f"s^T y = {s@y:.4f}, rho = {rho:.5f}, ||H1 y - s|| = {np.linalg.norm(H1 @ y - s):.2e}")`,
      pythonExpectedOutput: `s_k: [-0.5 -0.5  0.4 -0.3 -0.4] | y_k: [-0.8 -0.9  0.7 -1.  -0.7]
s^T y = 1.7100, rho = 0.58480, ||H1 y - s|| = 3.47e-16`,
      recap: [
        'The secant equation $H_{k+1} y_k = s_k$ infers directional curvature from consecutive gradient shifts without second derivatives.',
        'Positive-definiteness of $H_{k+1}$ holds whenever the curvature pair satisfies $s_k^T y_k > 0$.',
      ],
      traceEdges: [
        { from: 'd26t2-H0', to: 'd26t2-res-sec' },
        { from: 'd26t2-w1', to: 'd26t2-res-sec' },
        { from: 'd26t2-w2', to: 'd26t2-res-sec' },
        { from: 'd26t2-w3', to: 'd26t2-res-sec' },
        { from: 'd26t2-w4', to: 'd26t2-res-sec' },
        { from: 'd26t2-w5', to: 'd26t2-res-sec' },
        { from: 'd26t2-b', to: 'd26t2-res-sec' },
        { from: 'd26t2-term-curv', to: 'd26t2-res-sy' },
        { from: 'd26t2-res-sy', to: 'd26t2-res-sec' },
        { from: 'd26t2-term-sec', to: 'd26t2-res-sec' },
      ],
    },
    {
      id: 'd26t3',
      dayNumber: 26,
      topicNumber: 3,
      title: 'BFGS Rank-2 Update & L-BFGS O(md) Linear Memory Two-Loop Recursion',
      subtitle: 'Replacing d×d Dense Matrices With m Vector Pairs (s_i, y_i) Computed Implicitly in O(md) Work',
      definition:
        'Full **BFGS** updates $H_{k+1}$ via a symmetric positive-definite rank-2 formula, which still costs $\\mathcal{O}(d^2)$ memory to store. **Limited-Memory BFGS (L-BFGS)** discards old $d\\times d$ matrices and caches only the last $m$ vector pairs $\\{(s_i, y_i)\\}_{i=k-m}^{k-1}$ in $\\mathcal{O}(md)$ RAM. Using Nocedal’s **two-loop recursion**, L-BFGS computes the exact quasi-Newton search direction $p_k = -H_k g_k$ strictly via $2m$ inner products.',
      roleInML:
        'Default optimization backbone for full-batch CRFs, logistic regression (`LogisticRegression(solver="lbfgs")`), Neural Style Transfer (`torch.optim.LBFGS`), and optical physics inversions.',
      mathWorking: {
        mainFormulaLatex:
          '\\alpha_i = \\rho_i s_i^T q,\\quad q \\leftarrow q - \\alpha_i y_i;\\qquad r = \\gamma_k q;\\qquad \\beta_i = \\rho_i y_i^T r,\\quad r \\leftarrow r + (\\alpha_i - \\beta_i)s_i',
        clickableTerms: [
          { id: 'd26t3-term-bw', latex: '\\alpha_i = \\rho_i s_i^T q,\\; q \\leftarrow q - \\alpha_i y_i', label: 'Backward Loop Projection' },
          { id: 'd26t3-term-fw', latex: 'r \\leftarrow \\gamma_k q,\\; p = -r', label: 'Forward Loop Descent Direction' },
        ],
        explanationSteps: [
          'Execute {{d26t3-term-bw|backward recursion over recent pairs (s₁, y₁) then (s₀, y₀)|Formula-Defined}} to peel off already-captured curvature modes.',
          'Scale by base Hessian estimate $\\gamma_2 = (s_1^T y_1)/\\|y_1\\|_2^2$ and run the {{d26t3-term-fw|forward reconstruction loop to output p_LBFGS = −r|Formula-Defined}} in $\\mathcal{O}(md)$ time.',
        ],
      },
      visual: {
        kind: 'd26t3_lbfgs_twoloop_3d',
        title: 'L-BFGS Two-Loop Memory Savings & Search Direction Comparison',
        caption:
          'Compare L-BFGS O(md) memory footprint against O(d²) dense BFGS and inspect gradient −g vs. two-loop direction p_LBFGS.',
        is3D: false,
        controls: [
          { id: 'histM', label: 'History Size m', min: 2, max: 20, step: 2, defaultValue: 10 },
        ],
      },
      example: {
        scenarioTitle: 'Manual L-BFGS Two-Loop Recursion With History Window m = 2',
        problemStatement:
          'Given $4 \\times 5$ history buffer $M$ storing $m=2$ recent pairs $(s_0, y_0, s_1, y_1)$ and current gradient $g = [0.5, 0.3, -0.4, 0.2, 0.6]^T$ ($b=0$), compute exact backward scalars $\\alpha_1, \\alpha_0$, base scaling $\\gamma_2$, forward scalars $\\beta_0, \\beta_1$, and search direction $p_{\\text{L-BFGS}}$.',
        matrices: [
          {
            id: 'd26t3-mat-M',
            symbol: 'M',
            label: 'L-BFGS Ring Buffer History Matrix (m=2, 4×5)',
            rowLabels: ['Step s₀', 'GradDiff y₀', 'Step s₁', 'GradDiff y₁'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [-0.4, -0.25, 0.35, -0.2, -0.3],
              [-0.9, -0.55, 0.7, -0.45, -0.6],
              [-0.18, -0.1, 0.14, -0.08, -0.12],
              [-0.48, -0.28, 0.36, -0.22, -0.32],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd26t3-M',
          },
        ],
        weightLayers: [
          {
            layerName: 'Current Gradient Vector g (5 distinct) + Offset b',
            weights: [
              { id: 'd26t3-w1', symbol: 'g₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd26t3-w2', symbol: 'g₂', value: 0.3, tag: 'User-Defined' },
              { id: 'd26t3-w3', symbol: 'g₃', value: -0.4, tag: 'User-Defined' },
              { id: 'd26t3-w4', symbol: 'g₄', value: 0.2, tag: 'User-Defined' },
              { id: 'd26t3-w5', symbol: 'g₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd26t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'History window {{d26t3-m|m = 2|Constant}}; history ring buffer {{d26t3-M-r0c0|M|User-Defined}}.',
        steps: [
          {
            id: 'd26t3-s1',
            title: 'Backward Loop Pass (i = 1, 0) & Base Curvature Scaling γ₂',
            formulaRich: 'Compute $\\rho_0, \\rho_1, \\alpha_1, \\alpha_0$, residual $q$, and scale $r = \\gamma_2 q$.',
            arithmeticRich:
              'ρ₀ = 1 / 1.0125 = 0.98765 | ρ₁ = 1 / 0.2208 = 4.52899 | α₁ = 4.52899 (−0.264) = −1.19565 | α₀ = −0.00365 | γ₂ = 0.2208 / 0.5892 = 0.37475.',
            resultId: 'd26t3-res-bw',
            resultDisplay: 'α₁=−1.19565, α₀=−0.00365, γ₂=0.37475',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd26t3-s2',
            title: 'Forward Loop Pass & Final Descent Direction p_LBFGS = −r',
            formulaRich: 'Compute $\\beta_0 = \\rho_0 y_0^T r$, $\\beta_1 = \\rho_1 y_1^T r$, accumulate $(s_0, s_1)$, and negate.',
            arithmeticRich:
              'β₀ = 0.00474 ⇒ update coeff (α₀−β₀) = −0.00839 | β₁ = −0.01225 ⇒ update coeff (α₁−β₁) = −1.18340 | p_LBFGS = −r = [−0.18744, −0.10665, +0.15625, −0.07211, −0.22517]ᵀ (Exact O(md) Quasi-Newton Direction!).',
            resultId: 'd26t3-res-dir',
            resultDisplay: 'p_LBFGS = [−0.18744, −0.10665, 0.15625, −0.07211, −0.22517]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Holding just $m=2$ vectors via backward pass {{d26t3-res-bw|α₁=−1.19565, γ₂=0.37475|Formula-Defined}} produces exact inverse-Hessian preconditioning {{d26t3-res-dir|p_LBFGS|Formula-Defined}} in linear memory.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [-0.40, -0.25,  0.35, -0.20, -0.30],
    [-0.90, -0.55,  0.70, -0.45, -0.60],
    [-0.18, -0.10,  0.14, -0.08, -0.12],
    [-0.48, -0.28,  0.36, -0.22, -0.32]
], dtype=np.float64)
g = np.array([0.5, 0.3, -0.4, 0.2, 0.6])
pairs = [(M[0], M[1]), (M[2], M[3])]
rhos = [1.0 / float(s @ y) for s, y in pairs]
gamma = float(pairs[-1][0] @ pairs[-1][1]) / float(pairs[-1][1] @ pairs[-1][1])

q = g.copy()
alphas = [0.0, 0.0]
for i in [1, 0]:
    alphas[i] = rhos[i] * float(pairs[i][0] @ q)
    q = q - alphas[i] * pairs[i][1]
r = gamma * q
for i in [0, 1]:
    beta = rhos[i] * float(pairs[i][1] @ r)
    r = r + pairs[i][0] * (alphas[i] - beta)
print("gamma:", round(gamma, 5), "| alphas:", [round(a, 5) for a in alphas])
print("p_LBFGS:", np.round(-r, 5))`,
      pythonExpectedOutput: `gamma: 0.37475 | alphas: [-0.00365, -1.19565]
p_LBFGS: [-0.18744 -0.10665  0.15625 -0.07211 -0.22517]`,
      recap: [
        'L-BFGS swaps $\\mathcal{O}(d^2)$ matrix storage for $\\mathcal{O}(md)$ circular ring buffers of $(s_i, y_i)$ vector pairs.',
        'Two-loop recursion calculates the quasi-Newton step $-H_k g_k$ using strictly vector dot products and additions.',
      ],
      traceEdges: [
        { from: 'd26t3-m', to: 'd26t3-res-bw' },
        { from: 'd26t3-w1', to: 'd26t3-res-bw' },
        { from: 'd26t3-w2', to: 'd26t3-res-bw' },
        { from: 'd26t3-w3', to: 'd26t3-res-bw' },
        { from: 'd26t3-w4', to: 'd26t3-res-bw' },
        { from: 'd26t3-w5', to: 'd26t3-res-bw' },
        { from: 'd26t3-b', to: 'd26t3-res-bw' },
        { from: 'd26t3-term-bw', to: 'd26t3-res-bw' },
        { from: 'd26t3-res-bw', to: 'd26t3-res-dir' },
        { from: 'd26t3-term-fw', to: 'd26t3-res-dir' },
      ],
    },
    {
      id: 'd26t4',
      dayNumber: 26,
      topicNumber: 4,
      title: 'Style Transfer / Latent Inversion Applications & Why L-BFGS Fails on Mini-Batch Noise',
      subtitle: 'Why Deterministic Fixed-Image Optimization Thrives on L-BFGS While Stochastic Mini-Batches Violate s_kᵀy_k > 0',
      definition:
        'L-BFGS excels when optimizing a fixed deterministic target over moderate parameters—such as **Neural Style Transfer** (updating pixel grid $I$), **Diffusion DDIM Latent Inversion** (optimizing latent tensor $z_T$), or convex **CRF log-likelihoods**—where line searches and secant updates stay clean. However, switching mini-batches between steps $k$ and $k+1$ makes $y_k = \\nabla L_{B_{k+1}}(w_{k+1}) - \\nabla L_{B_k}(w_k)$ measure **batch sampling noise** rather than Hessian curvature, frequently producing negative $s_k^T y_k < 0$ and destabilizing L-BFGS.',
      roleInML:
        'Clarifies the exact rule-of-thumb in PyTorch: use `torch.optim.LBFGS` only with full-batch deterministic objectives (or physics-informed PINNs / fixed-image synthesis) and never with noisy shuffled mini-batches.',
      mathWorking: {
        mainFormulaLatex:
          's_k^T y_k^{\\text{det}} > 0 \\quad\\text{(Valid Curvature)} \\qquad\\text{vs.}\\qquad s_k^T y_k^{\\text{noisy}} < 0 \\quad\\text{(Broken Non-PSD Update!)}',
        clickableTerms: [
          { id: 'd26t4-term-det', latex: 's_k^T y_k^{\\text{det}} = +0.78750 > 0', label: 'Deterministic Secant Curvature' },
          { id: 'd26t4-term-noise', latex: 's_k^T y_k^{\\text{noisy}} = -0.81500 < 0', label: 'Mini-Batch Curvature Breakdown' },
        ],
        explanationSteps: [
          'Contrast {{d26t4-term-det|deterministic full-batch latent/style gradients|Formula-Defined}} giving reliable positive curvature $s_k^T y_k = +0.78750$ for Armijo-Wolfe line search.',
          'Observe how mismatched mini-batch gradient differences flip sign to {{d26t4-term-noise|negative curvature −0.81500|Formula-Defined}}, destroying positive-definiteness of the inverse Hessian estimate.',
        ],
      },
      visual: {
        kind: 'd26t4_lbfgs_noise_3d',
        title: 'Deterministic Style/Latent Curvature vs. Mini-Batch Secant Breakdown',
        caption:
          'Increase mini-batch sampling noise σ_batch to watch s_kᵀy_k flip negative and break L-BFGS curvature guarantees.',
        is3D: false,
        controls: [
          { id: 'batchNoise', label: 'Mini-Batch Noise Scale σ', min: 0.0, max: 1.5, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Deterministic Style/Latent Curvature Against Mini-Batch Gradient Noise',
        problemStatement:
          'Given $4 \\times 5$ L-BFGS experiment matrix $X$ containing displacement $s_k$ (Row 1), deterministic latent/style shift $y_{\\text{clean}}$ (Row 2), shuffled mini-batch difference $y_{\\text{noisy}}$ (Row 3), and Gram-style channel weights (Row 4) with latent vector $z = [0.4, -0.2, 0.5, 0.1, -0.3]^T$ ($b=0$), test the curvature condition $s_k^T y_k > 0$.',
        matrices: [
          {
            id: 'd26t4-mat-X',
            symbol: 'X',
            label: 'Deterministic vs. Noisy Secant Matrix (4×5)',
            rowLabels: ['Step s_k', 'Det Shift y_clean', 'Batch Noise y_noisy', 'Style Context'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [-0.3, -0.2, 0.4, -0.1, 0.25],
              [-0.65, -0.45, 0.85, -0.25, 0.55],
              [0.75, 0.5, -0.9, 0.3, -0.4],
              [1.2, 0.9, 1.5, 0.6, 1.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd26t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Optimizable Latent / Pixel Coordinates z (5 distinct) + Offset b',
            weights: [
              { id: 'd26t4-w1', symbol: 'z₁', value: 0.4, tag: 'User-Defined' },
              { id: 'd26t4-w2', symbol: 'z₂', value: -0.2, tag: 'User-Defined' },
              { id: 'd26t4-w3', symbol: 'z₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd26t4-w4', symbol: 'z₄', value: 0.1, tag: 'User-Defined' },
              { id: 'd26t4-w5', symbol: 'z₅', value: -0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd26t4-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Deterministic latent regime {{d26t4-X-r0c0|s_k|User-Defined}} vs. noisy mini-batch shift.',
        steps: [
          {
            id: 'd26t4-s1',
            title: 'Verify Deterministic Curvature Condition for Style Transfer / Latent Inversion',
            formulaRich: 'Evaluate $s_k^T y_{\\text{clean}}$ when both gradients come from the exact same image/latent loss.',
            arithmeticRich:
              's_kᵀ y_clean = (−0.3)(−0.65) + (−0.2)(−0.45) + 0.4(0.85) + (−0.1)(−0.25) + 0.25(0.55) = 0.195 + 0.090 + 0.340 + 0.025 + 0.1375 = +0.78750 > 0 ✓ (Valid PSD Secant Step!).',
            resultId: 'd26t4-res-clean',
            resultDisplay: 'sᵀy_clean = +0.78750 > 0 (PSD Valid ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd26t4-s2',
            title: 'Detect L-BFGS Breakdown Under Stochastic Mini-Batch Gradient Noise',
            formulaRich: 'Evaluate $s_k^T y_{\\text{noisy}}$ when $g_{k+1}$ and $g_k$ come from different shuffled mini-batches.',
            arithmeticRich:
              's_kᵀ y_noisy = (−0.3)(0.75) + (−0.2)(0.50) + 0.4(−0.90) + (−0.1)(0.30) + 0.25(−0.40) = −0.225 − 0.100 − 0.360 − 0.030 − 0.100 = −0.81500 < 0 (Violates PSD Condition → Line Search & Hessian Fail!).',
            resultId: 'd26t4-res-noisy',
            resultDisplay: 'sᵀy_noisy = −0.81500 < 0 (Broken Secant!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Same-batch inversion yields {{d26t4-res-clean|clean curvature +0.78750|Formula-Defined}}, whereas mini-batch gradient jitter flips to {{d26t4-res-noisy|negative −0.81500|Formula-Defined}}, forcing L-BFGS skip or divergence.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [-0.30, -0.20,  0.40, -0.10,  0.25],
    [-0.65, -0.45,  0.85, -0.25,  0.55],
    [ 0.75,  0.50, -0.90,  0.30, -0.40],
    [ 1.20,  0.90,  1.50,  0.60,  1.10]
], dtype=np.float64)
s, y_clean, y_noisy = X[0], X[1], X[2]
print(f"Deterministic (Style/Latent) s^T y: {float(s @ y_clean):+.5f}")
print(f"Mini-Batch Noise             s^T y: {float(s @ y_noisy):+.5f}")`,
      pythonExpectedOutput: `Deterministic (Style/Latent) s^T y: +0.78750
Mini-Batch Noise             s^T y: -0.81500`,
      recap: [
        'Use L-BFGS for deterministic, moderate-parameter objectives like Neural Style Transfer, CRFs, and Diffusion latent optimization.',
        'Random mini-batches corrupt $y_k = g_{k+1} - g_k$, causing negative $s_k^T y_k < 0$ and erratic line-search failures.',
      ],
      traceEdges: [
        { from: 'd26t4-w1', to: 'd26t4-res-clean' },
        { from: 'd26t4-w2', to: 'd26t4-res-clean' },
        { from: 'd26t4-w3', to: 'd26t4-res-clean' },
        { from: 'd26t4-w4', to: 'd26t4-res-clean' },
        { from: 'd26t4-w5', to: 'd26t4-res-clean' },
        { from: 'd26t4-b', to: 'd26t4-res-clean' },
        { from: 'd26t4-term-det', to: 'd26t4-res-clean' },
        { from: 'd26t4-res-clean', to: 'd26t4-res-noisy' },
        { from: 'd26t4-term-noise', to: 'd26t4-res-noisy' },
      ],
    },
  ],
};
