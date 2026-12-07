import type { DayModule } from '../types/notes';

export const day12Module: DayModule = {
  dayNumber: 12,
  title: 'Matrix Norms, Conditioning & Lipschitz Bounds',
  shortLabel: 'Norms & Lipschitz',
  mlApplication: 'Conditioning Dynamics, Adversarial Robustness & Spectral Normalization',
  topics: [
    {
      id: 'd12t1',
      dayNumber: 12,
      topicNumber: 1,
      title: 'Matrix Norms: Frobenius (‖W‖_F), Spectral 2-Norm (‖W‖₂ = σ₁) & Nuclear Norm (‖W‖_*)',
      subtitle: 'Unifying Entrywise, Worst-Case Operator, and Low-Rank Convex Regularization Metrics',
      definition:
        'Matrices act both as arrays of numbers and as linear operators, giving three cornerstone norms built from singular values $\\sigma_1 \\ge \\dots \\ge \\sigma_r$: (1) Frobenius Norm $\\|W\\|_F = \\sqrt{\\sum_{i,j} W_{ij}^2} = \\sqrt{\\sum \\sigma_i^2}$ (L₂ on entries); (2) Spectral 2-Norm $\\|W\\|_2 = \\max_{\\|x\\|_2=1} \\|Wx\\|_2 = \\sigma_1$ (L∞ on spectrum); (3) Nuclear Norm $\\|W\\|_* = \\sum_{i=1}^r \\sigma_i$ (L₁ on spectrum). Always: $\\|W\\|_2 \\le \\|W\\|_F \\le \\|W\\|_*$.',
      roleInML:
        'Weight Decay ($\\|W\\|_F^2$) penalizes total energy; Spectral Regularization ($\\|W\\|_2$) caps worst-case adversarial amplification; Nuclear Norm ($\\|W\\|_*$) serves as the tightest convex surrogate to matrix rank for Matrix Completion & Recommender Systems.',
      mathWorking: {
        mainFormulaLatex:
          '\\|W\\|_2 = \\sigma_1 \\le \\|W\\|_F = \\sqrt{\\sum_{i=1}^r \\sigma_i^2} \\le \\|W\\|_* = \\sum_{i=1}^r \\sigma_i',
        clickableTerms: [
          { id: 'd12t1-term-s', latex: '\\|W\\|_2 = \\sigma_1', label: 'Spectral 2-Norm (L∞)' },
          { id: 'd12t1-term-f', latex: '\\|W\\|_F', label: 'Frobenius Norm (L₂)' },
          { id: 'd12t1-term-n', latex: '\\|W\\|_*', label: 'Nuclear Norm (L₁)' },
        ],
        explanationSteps: [
          'Take the maximum singular value for worst-case operator gain {{d12t1-term-s|‖W‖₂ = σ₁|Formula-Defined}}.',
          'Take Euclidean root-sum-of-squares over all 20 entries (or $\\sigma_i$) for {{d12t1-term-f|‖W‖_F|Formula-Defined}}.',
          'Sum all singular values linearly for sparse low-rank proxy {{d12t1-term-n|‖W‖_*|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd12t1_norm_geometry_3d',
        title: '3D Matrix Norm Ordering Cone: Spectral σ₁ ≤ Frobenius √(σ₁²+σ₂²) ≤ Nuclear (σ₁+σ₂+σ₃)',
        caption:
          'Vary secondary singular value σ₂ to observe the strict inequality ||W||₂ ≤ ||W||_F ≤ ||W||_* across the spectral spectrum.',
        is3D: true,
        controls: [
          { id: 's2', label: 'Secondary Singular Value σ₂', min: 0, max: 40, step: 2, defaultValue: 20 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Diffusion Weight Matrix Spectral, Frobenius & Nuclear Norm Audit',
        problemStatement:
          'A $4 \\times 5$ attention weight matrix $W$ has singular spectrum $\\sigma = [40, 20, 10, 5]$. Compute its Frobenius norm $\\|W\\|_F$ explicitly from its 20 entries AND from $\\sigma$, determine its Spectral norm $\\|W\\|_2$ and Nuclear norm $\\|W\\|_*$, and prove $\\|W\\|_2 \\le \\|W\\|_F \\le \\|W\\|_*$.',
        matrices: [
          {
            id: 'd12t1-mat-W',
            symbol: 'W',
            label: 'Attention Weight Matrix (4×5)',
            rowLabels: ['Head 1', 'Head 2', 'Head 3', 'Head 4'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [6.848, 10.136, -2.32, 2.74, -7.92],
              [20.096, -19.928, 3.76, 4.18, 2.16],
              [6.272, 9.704, 2.32, -2.74, -8.88],
              [16.064, -22.952, -3.76, -4.18, -4.56],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd12t1-W',
          },
        ],
        givenValuesRich:
          'Singular spectrum {{d12t1-sig|σ = [40, 20, 10, 5]|Formula-Defined}}.',
        steps: [
          {
            id: 'd12t1-s1',
            title: 'Compute Frobenius Norm ||W||_F from All 20 Entries & Singular Squares',
            formulaRich: 'Sum squares across rows and compare to $\\sum_{i=1}^4 \\sigma_i^2$.',
            arithmeticRich:
              'Row 1 ||W[0]||² = 6.848² + 10.136² + (-2.32)² + 2.74² + (-7.92)² = 225.2500 | Row 2 ||W[1]||² = 837.2500 | Row 3 ||W[2]||² = 225.2500 | Row 4 ||W[3]||² = 837.2500 | Total entry sum = 225.25 + 837.25 + 225.25 + 837.25 = 2,125.00 | Spectrum sum = 40² + 20² + 10² + 5² = 1,600 + 400 + 100 + 25 = 2,125.00 → ||W||_F = √2,125 = 46.0977.',
            resultId: 'd12t1-res-frob',
            resultDisplay: '||W||_F = 46.0977 (√2125)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd12t1-s2',
            title: 'Compute Spectral 2-Norm ||W||₂ and Nuclear Norm ||W||_*',
            formulaRich: 'Extract max $\\sigma_1$ for Spectral 2-norm and $\\sum \\sigma_i$ for Nuclear norm.',
            arithmeticRich:
              '||W||₂ = σ₁ = 40.0000 | ||W||_* = 40 + 20 + 10 + 5 = 75.0000.  Ordering check: 40.0000 (Spectral) ≤ 46.0977 (Frobenius) ≤ 75.0000 (Nuclear)!',
            resultId: 'd12t1-res-norms',
            resultDisplay: '||W||₂ = 40.0 ≤ ||W||_F = 46.10 ≤ ||W||_* = 75.0',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Exact computation verifies the universal Schatten-norm ordering {{d12t1-res-norms|‖W‖₂ (40.0) ≤ ‖W‖_F (46.10) ≤ ‖W‖_* (75.0)|Formula-Defined}} with Frobenius {{d12t1-res-frob|√2125 = 46.0977|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 6.848,  10.136, -2.32,  2.74, -7.92],
    [20.096, -19.928,  3.76,  4.18,  2.16],
    [ 6.272,   9.704,  2.32, -2.74, -8.88],
    [16.064, -22.952, -3.76, -4.18, -4.56]
], dtype=np.float64)

S = np.linalg.svd(W, compute_uv=False)
print("Singular values:", np.round(S, 4))
print("Spectral ||W||_2 :", round(float(np.linalg.norm(W, 2)), 4))
print("Frobenius ||W||_F:", round(float(np.linalg.norm(W, 'fro')), 4))
print("Nuclear ||W||_*  :", round(float(np.sum(S)), 4))`,
      pythonExpectedOutput: `Singular values: [40. 20. 10.  5.]
Spectral ||W||_2 : 40.0
Frobenius ||W||_F: 46.0977
Nuclear ||W||_*  : 75.0`,
      recap: [
        'Spectral $\\|W\\|_2 = \\sigma_1$ bounds maximum gain; Frobenius $\\|W\\|_F$ acts like Euclidean energy; Nuclear $\\|W\\|_*$ induces low rank.',
        'Always satisfies $\\|W\\|_2 \\le \\|W\\|_F \\le \\|W\\|_*$.',
      ],
      traceEdges: [
        { from: 'd12t1-W-r0c0', to: 'd12t1-res-frob' },
        { from: 'd12t1-sig', to: 'd12t1-res-frob' },
        { from: 'd12t1-sig', to: 'd12t1-res-norms' },
        { from: 'd12t1-res-frob', to: 'd12t1-res-norms' },
      ],
    },
    {
      id: 'd12t2',
      dayNumber: 12,
      topicNumber: 2,
      title: 'Condition Number (κ(A) = σ_max / σ_min) & Gradient Zigzagging in Loss Ravines',
      subtitle: 'Explaining Why Ill-Conditioned Features Force Tiny Learning Rates & Oscillations Across 4 Epochs',
      definition:
        'The Condition Number $\\kappa(A) = \\sigma_{\\max}(A) / \\sigma_{\\min}(A) \\ge 1$ measures anisotropy (ratio of steepest curvature to flattest curvature). When $\\kappa(H) \\gg 1$, Gradient Descent step size is bounded by $\\eta < 2/\\sigma_{\\max}$ to avoid diverging along the steep wall, causing wild oscillations across the narrow canyon while creeping painfully slowly down the shallow axis.',
      roleInML:
        'Unnormalized tabular features ($\\text{age} \\in [0, 100]$ vs $\\text{income} \\in [0, 10^6]$) create condition numbers $\\kappa > 10^8$, halting SGD. Feature Standardization, BatchNorm, LayerNorm, and Momentum cure $\\kappa \\gg 1$ ravines.',
      mathWorking: {
        mainFormulaLatex:
          '\\kappa(A) = \\frac{\\sigma_{\\max}}{\\sigma_{\\min}}, \\qquad \\eta_{\\max} = \\frac{2}{\\lambda_{\\max}}, \\qquad \\text{Per-Step Decay} \\approx \\frac{\\kappa - 1}{\\kappa + 1}',
        clickableTerms: [
          { id: 'd12t2-term-kappa', latex: '\\kappa = \\sigma_{\\max}/\\sigma_{\\min}', label: 'Condition Ratio' },
          { id: 'd12t2-term-zig', latex: 'w_1^{(t)} \\text{ oscillation}', label: 'Steep Wall Zigzagging' },
        ],
        explanationSteps: [
          'Compute extreme singular values to measure canyon eccentricity {{d12t2-term-kappa|κ = σ_max / σ_min|Formula-Defined}}.',
          'Observe how picking $\\eta$ aggressive enough to move the flat direction ($\\lambda_2 = 0.5$) triggers alternating sign {{d12t2-term-zig|w₁ oscillation|Formula-Defined}} along the steep wall ($\\lambda_1 = 10$).',
        ],
      },
      visual: {
        kind: 'd12t2_ill_conditioned_3d',
        title: '3D Anisotropic Ravine Surface & Steepest-Descent Zigzag Trajectory Across 4 Epochs',
        caption:
          'Increase condition number κ = λ₁/λ₂ to deepen the narrow loss canyon and trigger sharper cross-wall oscillations.',
        is3D: true,
        controls: [
          { id: 'kappa', label: 'Condition Number κ = λ₁/λ₂', min: 2, max: 30, step: 2, defaultValue: 20 },
        ],
      },
      example: {
        scenarioTitle: 'κ = 20 Elliptical Loss Canyon: 4-Epoch Zigzagging Proof',
        problemStatement:
          'First measure the condition number $\\kappa(A) = \\sigma_1 / \\sigma_4$ of a $4 \\times 5$ feature matrix $A$ with spectrum $\\sigma = [100, 50, 25, 5]$. Then train an ill-conditioned $\\kappa = 20$ quadratic loss $L(w_1, w_2, b) = \\frac{1}{2}(10 w_1^2 + 0.5 w_2^2 + 2(b - 0.5)^2)$ from $[w_1=1.2, w_2=2.4, b=1.5]^T$ using $\\eta = 0.18$ over 4 Epochs, proving why $w_1$ violently alternates signs ($+1.2 \\to -0.96 \\to +0.768 \\to -0.614$) while $w_2$ barely crawls.',
        matrices: [
          {
            id: 'd12t2-mat-A',
            symbol: 'A',
            label: 'Ill-Conditioned Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [3.4, -21.2, 29.5, 2.1, 2.8],
              [49.4, 50.8, 14.5, -0.3, -0.4],
              [5.8, -24.4, 26.5, -2.1, -2.8],
              [66.2, 28.4, -6.5, 0.3, 0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd12t2-A',
          },
        ],
        weightLayers: [
          {
            layerName: 'Anisotropic Ravine Parameters (w₁ Steep Wall, w₂ Shallow Floor, Bias b)',
            weights: [
              { id: 'd12t2-w1', symbol: 'w₁ (λ=10)', value: 1.2, tag: 'User-Defined' },
              { id: 'd12t2-w2', symbol: 'w₂ (λ=0.5)', value: 2.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd12t2-b', symbol: 'b (λ=2)', value: 1.5, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Singular values of $A$: {{d12t2-sig|σ = [100, 50, 25, 5]|Formula-Defined}}; learning rate {{d12t2-lr|η = 0.18|User-Defined}} (near stability edge $\\eta_{max} = 2/10 = 0.20$).',
        steps: [
          {
            id: 'd12t2-s0',
            title: 'Compute Condition Number κ(A) = σ_max / σ_min',
            formulaRich: 'Divide largest singular value $\\sigma_1 = 100$ by smallest nonzero $\\sigma_4 = 5$.',
            arithmeticRich: 'κ(A) = 100 / 5 = 20.0 (Matching ravine Hessian ratio λ₁/λ₂ = 10/0.5 = 20.0).',
            resultId: 'd12t2-res-kap',
            resultDisplay: 'κ(A) = 20.0 (20× Curvature Eccentricity)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Steep-Wall Overshoot Along w₁ vs. Slow Crawl Along w₂',
            rewrittenFormulaLatex:
              'L = \\frac{1}{2}(10 w_1^2 + 0.5 w_2^2 + 2(b-0.5)^2), \\quad g = [10 w_1, \\; 0.5 w_2, \\; 2(b-0.5)]^T, \\quad \\theta_{new} = \\theta - \\eta g',
            steps: [
              {
                id: 'd12t2-e1-s1',
                title: 'Evaluate L₁, Gradient g⁽¹⁾ & Sign-Flip Step',
                formulaRich: 'Notice $w_1$ multiplier is $1 - 0.18(10) = -0.80$ (negative = flips walls!).',
                arithmeticRich:
                  'L₁ = 0.5(14.4 + 2.88 + 2.00) = 9.6400 | g = [12.0, 1.2, 2.0]ᵀ → w₁ = 1.2 - 0.18(12) = -0.9600 (flipped across valley!), w₂ = 2.4 - 0.18(1.2) = 2.1840, b = 1.5 - 0.18(2) = 1.1400.',
                resultId: 'd12t2-res-e1',
                resultDisplay: 'L₁ = 9.6400, w₁ = -0.9600 (Flipped!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Steep-Wall Overshoot Along w₁ vs. Slow Crawl Along w₂',
            rewrittenFormulaLatex:
              'L = \\frac{1}{2}(10 w_1^2 + 0.5 w_2^2 + 2(b-0.5)^2), \\quad g = [10 w_1, \\; 0.5 w_2, \\; 2(b-0.5)]^T, \\quad \\theta_{new} = \\theta - \\eta g',
            steps: [
              {
                id: 'd12t2-e2-s1',
                title: 'Evaluate L₂ & Second Wall Rebound',
                formulaRich: 'Apply $g = [10(-0.96), 0.5(2.184), 2(0.64)]$ and step $\\eta = 0.18$.',
                arithmeticRich:
                  'L₂ = 6.2101 | g = [-9.600, 1.092, 1.280]ᵀ → w₁ = -0.96 - 0.18(-9.6) = +0.7680 (flipped back!), w₂ = 1.9874, b = 0.9096.',
                resultId: 'd12t2-res-e2',
                resultDisplay: 'L₂ = 6.2101, w₁ = +0.7680',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Steep-Wall Overshoot Along w₁ vs. Slow Crawl Along w₂',
            rewrittenFormulaLatex:
              'L = \\frac{1}{2}(10 w_1^2 + 0.5 w_2^2 + 2(b-0.5)^2), \\quad g = [10 w_1, \\; 0.5 w_2, \\; 2(b-0.5)]^T, \\quad \\theta_{new} = \\theta - \\eta g',
            steps: [
              {
                id: 'd12t2-e3-s1',
                title: 'Evaluate L₃ & Third Wall Oscillation',
                formulaRich: 'Apply gradient and step $\\eta = 0.18$.',
                arithmeticRich:
                  'L₃ = 4.1044 | g = [7.6800, 0.9937, 0.8192]ᵀ → w₁ = 0.768 - 0.18(7.68) = -0.6144, w₂ = 1.8086, b = 0.7621.',
                resultId: 'd12t2-res-e3',
                resultDisplay: 'L₃ = 4.1044, w₁ = -0.6144',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Steep-Wall Overshoot Along w₁ vs. Slow Crawl Along w₂',
            rewrittenFormulaLatex:
              'L = \\frac{1}{2}(10 w_1^2 + 0.5 w_2^2 + 2(b-0.5)^2), \\quad g = [10 w_1, \\; 0.5 w_2, \\; 2(b-0.5)]^T, \\quad \\theta_{new} = \\theta - \\eta g',
            steps: [
              {
                id: 'd12t2-e4-s1',
                title: 'Evaluate L₄ & Fourth Oscillation (+0.4915)',
                formulaRich: 'Observe slow decay along $w_2$ (2.40 → 1.65) while $w_1$ zigzags.',
                arithmeticRich:
                  'L₄ = 2.7739 | g = [-6.1440, 0.9043, 0.5243]ᵀ → w₁ = -0.6144 - 0.18(-6.144) = +0.4915, w₂ = 1.6458, b = 0.6678.',
                resultId: 'd12t2-res-e4',
                resultDisplay: 'L₄ = 2.7739, w₁ = +0.4915, w₂ = 1.6458',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'With {{d12t2-res-kap|κ = 20|Formula-Defined}}, $w_1$ violently rebounds every epoch ({{d12t2-res-e1|-0.96|Formula-Defined}} → {{d12t2-res-e2|+0.77|Formula-Defined}} → {{d12t2-res-e3|-0.61|Formula-Defined}} → {{d12t2-res-e4|+0.49|Formula-Defined}}) while $w_2$ creeps slowly toward zero.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [ 3.4, -21.2, 29.5,  2.1,  2.8],
    [49.4,  50.8, 14.5, -0.3, -0.4],
    [ 5.8, -24.4, 26.5, -2.1, -2.8],
    [66.2,  28.4, -6.5,  0.3,  0.4]
], dtype=np.float64)
S = np.linalg.svd(A, compute_uv=False)
print("Condition number kappa(A):", round(float(S[0] / S[3]), 2))

w = np.array([1.2, 2.4, 1.5])
lr = 0.18
for ep in range(1, 5):
    loss = 0.5 * (10*w[0]**2 + 0.5*w[1]**2 + 2*(w[2]-0.5)**2)
    g = np.array([10*w[0], 0.5*w[1], 2*(w[2]-0.5)])
    w = w - lr * g
    print(f"Epoch {ep}: Loss={loss:.4f}, next={np.round(w,4)}")`,
      pythonExpectedOutput: `Condition number kappa(A): 20.0
Epoch 1: Loss=9.6400, next=[-0.96    2.184   1.14  ]
Epoch 2: Loss=6.2101, next=[0.768  1.9874 0.9096]
Epoch 3: Loss=4.1044, next=[-0.6144  1.8086  0.7621]
Epoch 4: Loss=2.7739, next=[0.4915 1.6458 0.6678]`,
      recap: [
        'Condition number $\\kappa = \\sigma_{\\max}/\\sigma_{\\min}$ quantifies loss surface elongation.',
        'High $\\kappa$ forces GD into zigzag oscillations across steep walls while creeping along flat directions.',
      ],
      traceEdges: [
        { from: 'd12t2-A-r0c0', to: 'd12t2-res-kap' },
        { from: 'd12t2-sig', to: 'd12t2-res-kap' },
        { from: 'd12t2-w1', to: 'd12t2-res-e1' },
        { from: 'd12t2-res-e1', to: 'd12t2-res-e2' },
        { from: 'd12t2-res-e2', to: 'd12t2-res-e3' },
        { from: 'd12t2-res-e3', to: 'd12t2-res-e4' },
      ],
    },
    {
      id: 'd12t3',
      dayNumber: 12,
      topicNumber: 3,
      title: 'Lipschitz Continuity of Deep Neural Networks & Adversarial Robustness Bounds',
      subtitle: 'Bounding Output Sensitivity Product-of-Spectral-Norms K = ∏ ||Wₗ||₂ Across Layers',
      definition:
        'A function $f: \\mathbb{R}^n \\to \\mathbb{R}^m$ is $K$-Lipschitz if for all inputs $x_A, x_B$, output drift is strictly bounded by $\\|f(x_B) - f(x_A)\\|_2 \\le K \\|x_B - x_A\\|_2$. For an $L$-layer ReLU MLP $f(x) = W_L \\text{ReLU}(\\dots W_1 x + b_1) + b_L$, since $\\text{ReLU}$ is $1$-Lipschitz, the global Lipschitz constant is bounded above by the product of layer spectral norms: $K = \\prod_{l=1}^L \\|W_l\\|_2$.',
      roleInML:
        'Certified adversarial robustness (Randomized Smoothing / Parseval Networks), Wasserstein-GAN critic constraints ($K \\le 1$), and gradient stability during deep residual training depend directly on keeping $\\prod \\|W_l\\|_2$ tightly bounded.',
      mathWorking: {
        mainFormulaLatex:
          '|f(x_B) - f(x_A)| \\le K \\|x_B - x_A\\|_2, \\qquad K_{\\text{MLP}} \\le \\|w_2\\|_2 \\cdot \\underbrace{1}_{\\text{ReLU}} \\cdot \\|W_1\\|_2',
        clickableTerms: [
          { id: 'd12t3-term-k', latex: 'K = \\|w_2\\|_2 \\|W_1\\|_2', label: 'Layerwise Lipschitz Product' },
          { id: 'd12t3-term-adv', latex: '\\|x_B - x_A\\|_2', label: 'Adversarial Perturbation' },
        ],
        explanationSteps: [
          'Find spectral norm $\\|W_1\\|_2 = \\sigma_1(W_1)$ and readout norm $\\|w_2\\|_2$.',
          'Multiply by $1$ (ReLU contraction) to certify global Lipschitz upper bound {{d12t3-term-k|K = ‖w₂‖₂ ‖W₁‖₂|Formula-Defined}}.',
          'Scale input perturbation {{d12t3-term-adv|‖δ‖₂|User-Defined}} by $K$ to verify $|f(x_B) - f(x_A)| \\le K \\|\\delta\\|_2$.',
        ],
      },
      visual: {
        kind: 'd12t3_lipschitz_bound_3d',
        title: '3D Lipschitz Cone Envelope ±K||δ|| Bounding Nonlinear ReLU MLP Output Drift',
        caption:
          'Scale hidden spectral norm σ₁(W₁) to observe the double-cone Lipschitz envelope ±K||δ|| opening wider around f(x_A).',
        is3D: true,
        controls: [
          { id: 'sigmaMax', label: 'Layer-1 Spectral Norm ||W₁||₂', min: 1.0, max: 6.0, step: 0.5, defaultValue: 4.0 },
        ],
      },
      example: {
        scenarioTitle: '2-Layer ReLU Classifier Adversarial Perturbation Lipschitz Certification',
        problemStatement:
          'A 2-layer ReLU detector $f(x) = w_2^T \\text{ReLU}(W_1 x) + b_2$ uses a $4 \\times 5$ first-layer matrix $W_1$ with spectral norm $\\|W_1\\|_2 = 4.0$, output weights $w_2 = [0.2, -0.4, 0.8, -2.0]^T$, and bias $b_2 = 0.5$. Compute exact Lipschitz bound $K = \\|w_2\\|_2 \\cdot 1 \\cdot \\|W_1\\|_2$, evaluate clean vs. adversarial inputs $x_A = [1.0, 0, -1.0, 0.5, 0.2]^T$ and $x_B = [1.3, 0.4, -1.0, 0.5, 0.2]^T$ ($\\|\\delta\\|_2 = 0.5$), and certify $|f(x_B) - f(x_A)| \\le K \\|\\delta\\|_2$.',
        matrices: [
          {
            id: 'd12t3-mat-W1',
            symbol: 'W₁',
            label: 'Layer-1 Weight Matrix (4×5, ||W₁||₂ = 4.0)',
            rowLabels: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.136, -0.848, 1.18, 0.21, 0.28],
              [1.976, 2.032, 0.58, -0.03, -0.04],
              [0.232, -0.976, 1.06, -0.21, -0.28],
              [2.648, 1.136, -0.26, 0.03, 0.04],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd12t3-W1',
          },
        ],
        weightLayers: [
          {
            layerName: 'Layer-2 Readout Weights w₂ (4 distinct weights) + Bias b₂',
            weights: [
              { id: 'd12t3-w21', symbol: 'w₂,₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd12t3-w22', symbol: 'w₂,₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd12t3-w23', symbol: 'w₂,₃', value: 0.8, tag: 'User-Defined' },
              { id: 'd12t3-w24', symbol: 'w₂,₄', value: -2.0, tag: 'User-Defined' },
            ],
            bias: { id: 'd12t3-b2', symbol: 'b₂', value: 0.5, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Clean input {{d12t3-xA|x_A = [1.0, 0, -1.0, 0.5, 0.2]ᵀ|User-Defined}}; adversarial {{d12t3-xB|x_B = [1.3, 0.4, -1.0, 0.5, 0.2]ᵀ|User-Defined}} ($\\|\\delta\\|_2 = \\sqrt{0.3^2 + 0.4^2} = 0.5$).',
        steps: [
          {
            id: 'd12t3-s1',
            title: 'Compute Layerwise Spectral Norms & Certified Lipschitz Bound K',
            formulaRich: 'Evaluate $\\|w_2\\|_2$ and multiply by $\\|W_1\\|_2 = 4.0$ and ReLU constant $1$.',
            arithmeticRich:
              '||w₂||₂ = √(0.2² + (-0.4)² + 0.8² + (-2.0)²) = √(0.04+0.16+0.64+4.00) = √4.84 = 2.2000 exactly!  K = ||w₂||₂ × 1 × ||W₁||₂ = 2.20 × 4.00 = 8.8000 → Maximum allowed drift for ||δ||₂ = 0.5 is K ||δ||₂ = 8.80 × 0.50 = 4.4000.',
            resultId: 'd12t3-res-K',
            resultDisplay: 'K = 8.80, Max Drift K||δ|| = 4.4000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd12t3-s2',
            title: 'Evaluate Clean f(x_A), Adversarial f(x_B) & Verify Bound',
            formulaRich: 'Compute $h = \\text{ReLU}(W_1 x)$ and $f(x) = w_2^T h + 0.5$ at both points.',
            arithmeticRich:
              'W₁ x_A = [-0.883, 1.373, -0.989, 2.931] → ReLU = [0, 1.373, 0, 2.931] → f(x_A) = -0.4(1.373) - 2.0(2.931) + 0.5 = -5.9112 | W₁ x_B = [-1.1814, 2.7786, -1.3098, 4.1798] → ReLU = [0, 2.7786, 0, 4.1798] → f(x_B) = -8.9710.  Actual drift |f(x_B) - f(x_A)| = |-8.9710 - (-5.9112)| = 3.0598 ≤ 4.4000 (Certified!).',
            resultId: 'd12t3-res-drift',
            resultDisplay: 'Actual |Δf| = 3.0598 ≤ 4.4000 Bound',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Layer spectral product gives global bound {{d12t3-res-K|K = 8.80 (K‖δ‖ = 4.40)|Formula-Defined}}, strictly enclosing true adversarial shift {{d12t3-res-drift|∣Δf∣ = 3.0598|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W1 = np.array([
    [0.136, -0.848,  1.18,  0.21,  0.28],
    [1.976,  2.032,  0.58, -0.03, -0.04],
    [0.232, -0.976,  1.06, -0.21, -0.28],
    [2.648,  1.136, -0.26,  0.03,  0.04]
], dtype=np.float64)
w2 = np.array([0.2, -0.4, 0.8, -2.0])
b2 = 0.5
xA = np.array([1.0, 0.0, -1.0, 0.5, 0.2])
xB = np.array([1.3, 0.4, -1.0, 0.5, 0.2])

f = lambda x: float(w2 @ np.maximum(0.0, W1 @ x) + b2)
K = float(np.linalg.norm(W1, 2) * np.linalg.norm(w2, 2))
delta = float(np.linalg.norm(xB - xA))

print("K:", round(K, 4), "Bound K*||dx||:", round(K * delta, 4))
print("f(xA):", round(f(xA), 4), "f(xB):", round(f(xB), 4), "|df|:", round(abs(f(xB)-f(xA)), 4))`,
      pythonExpectedOutput: `K: 8.8 Bound K*||dx||: 4.4
f(xA): -5.9112 f(xB): -8.971 |df|: 3.0598`,
      recap: [
        'Deep ReLU network Lipschitz constant obeys $K \\le \\prod_l \\|W_l\\|_2$.',
        'Constraining spectral norms $\\|W_l\\|_2$ mathematically guarantees bounded adversarial sensitivity.',
      ],
      traceEdges: [
        { from: 'd12t3-W1-r0c0', to: 'd12t3-res-K' },
        { from: 'd12t3-w24', to: 'd12t3-res-K' },
        { from: 'd12t3-xA', to: 'd12t3-res-drift' },
        { from: 'd12t3-xB', to: 'd12t3-res-drift' },
        { from: 'd12t3-res-K', to: 'd12t3-res-drift' },
      ],
    },
    {
      id: 'd12t4',
      dayNumber: 12,
      topicNumber: 4,
      title: 'Spectral Normalization (W_SN = W / σ₁) via 4-Epoch Power Iteration for GANs & Diffusion',
      subtitle: 'Enforcing Strict 1-Lipschitz Contraction in O(mn) Without Full SVD Overhead',
      definition:
        'Spectral Normalization divides every weight matrix by its largest singular value: $W_{SN} = W / \\sigma_1(W)$, guaranteeing $\\|W_{SN}\\|_2 = 1$ ($1$-Lipschitz). Instead of running expensive $O(mn^2)$ full SVD each training step, PyTorch `torch.nn.utils.parametrizations.spectral_norm` runs alternating Power Iteration over $u$ and $v$: $u \\leftarrow Wv / \\|Wv\\|_2$, $v \\leftarrow W^T u / \\|W^T u\\|_2$, estimating $\\sigma_1 \\approx u^T W v$.',
      roleInML:
        'BigGAN, StyleGAN, WGAN-GP alternatives, and modern Score-Based Diffusion discriminators enforce $1$-Lipschitz stability via 1–4 Power Iteration steps per forward pass, stopping exploding gradients and mode collapse instantaneously.',
      mathWorking: {
        mainFormulaLatex:
          'u^{(t)} = \\frac{W v^{(t-1)}}{\\|W v^{(t-1)}\\|_2}, \\quad v^{(t)} = \\frac{W^T u^{(t)}}{\\|W^T u^{(t)}\\|_2}, \\quad \\hat{\\sigma}_1 = (u^{(t)})^T W v^{(t)}, \\quad W_{SN} = \\frac{W}{\\hat{\\sigma}_1}',
        clickableTerms: [
          { id: 'd12t4-term-uv', latex: 'u^{(t)}, v^{(t)}', label: 'Left & Right Singular Estimates' },
          { id: 'd12t4-term-sig', latex: '\\hat{\\sigma}_1 = u^T W v', label: 'Rayleigh Singular Estimate' },
          { id: 'd12t4-term-wsn', latex: 'W_{SN} = W / \\hat{\\sigma}_1', label: '1-Lipschitz Weight' },
        ],
        explanationSteps: [
          'Start from random unit seed $v^{(0)}$ and update {{d12t4-term-uv|u⁽ᵗ⁾, v⁽ᵗ⁾|Formula-Defined}} via alternating matrix-vector products $Wv$ and $W^T u$.',
          'Measure Rayleigh singular value estimate {{d12t4-term-sig|σ̂₁|Formula-Defined}}, which converges exponentially at rate $(\\sigma_2 / \\sigma_1)^{2t}$.',
          'Divide $W$ by $\\hat{\\sigma}_1$ to enforce {{d12t4-term-wsn|W_SN (‖W_SN‖₂ = 1)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd12t4_power_iteration_3d',
        title: '3D Alternating Power Iteration Convergence & Spectral Normalization Compression',
        caption:
          'Advance iteration t (1 to 4) to watch right singular vector v⁽ᵗ⁾ lock onto true dominant axis [-0.6, 0.8, 0]ᵀ and normalize ||W_SN||₂ = 1.',
        is3D: true,
        controls: [
          { id: 'iter', label: 'Power Iteration Epoch t', min: 1, max: 4, step: 1, defaultValue: 4 },
        ],
      },
      example: {
        scenarioTitle: 'Diffusion Critic Spectral Normalization Over 4 Power Iteration Epochs',
        problemStatement:
          'A $4 \\times 5$ critic weight layer $W$ has true largest singular value $\\sigma_1 = 50.0$ (next $\\sigma_2 = 10.0$, ratio $\\sigma_2/\\sigma_1 = 0.2$). Starting from unit vector $v^{(0)} = [0.5, 0.5, 0.5, 0, -0.5]^T$, run 4 full Epochs of Power Iteration ($u = Wv / \\|Wv\\|_2$, $v = W^T u / \\|W^T u\\|_2$, $\\hat{\\sigma}_1 = u^T W v$), watch $\\hat{\\sigma}_1$ converge $26.29 \\to 49.89 \\to 49.9998 \\to 50.0000$, and normalize $W_{SN} = W / 50$.',
        matrices: [
          {
            id: 'd12t4-mat-W',
            symbol: 'W',
            label: 'Diffusion Critic Weight Matrix (4×5, true σ₁ = 50)',
            rowLabels: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.624, 7.468, -0.88, 1.16, -3.96],
              [22.648, -26.764, 1.84, 2.12, 1.08],
              [1.336, 7.252, 0.88, -1.16, -4.44],
              [20.632, -28.276, -1.84, -2.12, -2.28],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd12t4-W',
          },
        ],
        givenValuesRich:
          'Initial unit vector {{d12t4-v0|v⁽⁰⁾ = [0.5, 0.5, 0.5, 0, -0.5]ᵀ|User-Defined}} ($\\|v^{(0)}\\|_2 = 1$); spectral gap {{d12t4-gap|(σ₂/σ₁)² = (10/50)² = 0.04|Constant}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Power Push u⁽¹⁾ = Wv⁽⁰⁾/||Wv⁽⁰⁾||₂, Pull v⁽¹⁾ = Wᵀu⁽¹⁾/||Wᵀu⁽¹⁾||₂ & Estimate σ̂₁',
            rewrittenFormulaLatex:
              '\\tilde{u} = W v^{(t-1)}, \\; u^{(t)} = \\frac{\\tilde{u}}{\\|\\tilde{u}\\|_2}, \\; \\tilde{v} = W^T u^{(t)}, \\; \\hat{\\sigma}_1^{(t)} = \\|\\tilde{v}\\|_2, \\; v^{(t)} = \\frac{\\tilde{v}}{\\hat{\\sigma}_1^{(t)}}',
            steps: [
              {
                id: 'd12t4-e1-s1',
                title: 'Epoch 1 Alternating Singular Estimate σ̂₁⁽¹⁾',
                formulaRich: 'Multiply $W v^{(0)}$, normalize to $u^{(1)}$, then multiply $W^T u^{(1)}$.',
                arithmeticRich:
                  '||Wv⁽⁰⁾||₂ = 10.0592 → u⁽¹⁾ = [0.6050, -0.1668, 0.6913, -0.3581]ᵀ | ||Wᵀu⁽¹⁾||₂ = 26.29019 → v⁽¹⁾ = [-0.3522, 0.9175, 0.0163, 0.0116, -0.1837]ᵀ.',
                resultId: 'd12t4-res-e1',
                resultDisplay: 'σ̂₁⁽¹⁾ = 26.29019 (52.6% of true 50.0)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Power Push u⁽²⁾ = Wv⁽¹⁾/||Wv⁽¹⁾||₂, Pull v⁽²⁾ = Wᵀu⁽²⁾/||Wᵀu⁽²⁾||₂ & Estimate σ̂₁',
            rewrittenFormulaLatex:
              '\\tilde{u} = W v^{(t-1)}, \\; u^{(t)} = \\frac{\\tilde{u}}{\\|\\tilde{u}\\|_2}, \\; \\tilde{v} = W^T u^{(t)}, \\; \\hat{\\sigma}_1^{(t)} = \\|\\tilde{v}\\|_2, \\; v^{(t)} = \\frac{\\tilde{v}}{\\hat{\\sigma}_1^{(t)}}',
            steps: [
              {
                id: 'd12t4-e2-s1',
                title: 'Epoch 2 Rapid Contraction σ̂₁⁽²⁾',
                formulaRich: 'Feed $v^{(1)}$ back into $W$ and $W^T$.',
                arithmeticRich:
                  '||Wv⁽¹⁾||₂ = 47.3783 → u⁽²⁾ = [0.1479, -0.6897, 0.1477, -0.6933]ᵀ | ||Wᵀu⁽²⁾||₂ = 49.88665 → v⁽²⁾ = [-0.5911, 0.8066, 0.0001, 0.0002, -0.0081]ᵀ.',
                resultId: 'd12t4-res-e2',
                resultDisplay: 'σ̂₁⁽²⁾ = 49.88665 (Error 0.23%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Power Push u⁽³⁾ = Wv⁽²⁾/||Wv⁽²⁾||₂, Pull v⁽³⁾ = Wᵀu⁽³⁾/||Wᵀu⁽³⁾||₂ & Estimate σ̂₁',
            rewrittenFormulaLatex:
              '\\tilde{u} = W v^{(t-1)}, \\; u^{(t)} = \\frac{\\tilde{u}}{\\|\\tilde{u}\\|_2}, \\; \\tilde{v} = W^T u^{(t)}, \\; \\hat{\\sigma}_1^{(t)} = \\|\\tilde{v}\\|_2, \\; v^{(t)} = \\frac{\\tilde{v}}{\\hat{\\sigma}_1^{(t)}}',
            steps: [
              {
                id: 'd12t4-e3-s1',
                title: 'Epoch 3 Precision Convergence σ̂₁⁽³⁾',
                formulaRich: 'Subspace aligns to $[-0.6, 0.8, 0, 0, 0]^T$ as $(0.2)^6$ vanishes.',
                arithmeticRich:
                  'u⁽³⁾ = [0.1019, -0.6997, 0.1019, -0.6997]ᵀ | σ̂₁⁽³⁾ = 49.99982 → v⁽³⁾ = [-0.5996, 0.8003, 0, 0, -0.0003]ᵀ.',
                resultId: 'd12t4-res-e3',
                resultDisplay: 'σ̂₁⁽³⁾ = 49.99982',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Power Iteration Convergence & Spectral Normalization W_SN = W / σ̂₁⁽⁴⁾',
            rewrittenFormulaLatex:
              '\\tilde{u} = W v^{(t-1)}, \\; u^{(t)} = \\frac{\\tilde{u}}{\\|\\tilde{u}\\|_2}, \\; \\tilde{v} = W^T u^{(t)}, \\; \\hat{\\sigma}_1^{(t)} = \\|\\tilde{v}\\|_2, \\; W_{SN} = \\frac{W}{\\hat{\\sigma}_1^{(t)}}',
            steps: [
              {
                id: 'd12t4-e4-s1',
                title: 'Exact Lock σ̂₁⁽⁴⁾ = 50.00000 & Normalize W_SN',
                formulaRich: 'Compute $v^{(4)} = [-0.6, 0.8, 0, 0, 0]^T$ and divide $W$ by $\\hat{\\sigma}_1^{(4)}$.',
                arithmeticRich:
                  'σ̂₁⁽⁴⁾ = 50.00000 (Exact!) → W_SN = W / 50.0 gives Row 1 = [0.0325, 0.1494, -0.0176, 0.0232, -0.0792], certifying ||W_SN||₂ = 50.0 / 50.0 = 1.00000!',
                resultId: 'd12t4-res-e4',
                resultDisplay: 'σ̂₁⁽⁴⁾ = 50.00000, ||W_SN||₂ = 1.0000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Power Iteration converges exponentially across 4 Epochs ({{d12t4-res-e1|26.29|Formula-Defined}} → {{d12t4-res-e2|49.89|Formula-Defined}} → {{d12t4-res-e3|49.9998|Formula-Defined}} → {{d12t4-res-e4|50.0000|Formula-Defined}}), normalizing $W_{SN} = W / 50$ to enforce $1$-Lipschitz stability.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 1.624,   7.468, -0.88,  1.16, -3.96],
    [22.648, -26.764,  1.84,  2.12,  1.08],
    [ 1.336,   7.252,  0.88, -1.16, -4.44],
    [20.632, -28.276, -1.84, -2.12, -2.28]
], dtype=np.float64)

v = np.array([0.5, 0.5, 0.5, 0.0, -0.5])
for ep in range(1, 5):
    u_tilde = W @ v
    u = u_tilde / np.linalg.norm(u_tilde)
    v_tilde = W.T @ u
    sigma_hat = float(np.linalg.norm(v_tilde))
    v = v_tilde / sigma_hat
    print(f"Epoch {ep}: sigma_hat={sigma_hat:.5f}, v={np.round(v,4)}")

W_sn = W / sigma_hat
print("Normalized ||W_SN||_2:", round(float(np.linalg.norm(W_sn, 2)), 6))`,
      pythonExpectedOutput: `Epoch 1: sigma_hat=26.29019, v=[-0.3522  0.9175  0.0163  0.0116 -0.1837]
Epoch 2: sigma_hat=49.88665, v=[-0.5911  0.8066  0.0001  0.0002 -0.0081]
Epoch 3: sigma_hat=49.99982, v=[-0.5996  0.8003  0.      0.     -0.0003]
Epoch 4: sigma_hat=50.00000, v=[-0.6  0.8  0.   0.  -0. ]
Normalized ||W_SN||_2: 1.0`,
      recap: [
        'Power Iteration estimates $\\sigma_1(W)$ using only fast matrix-vector products $Wv$ and $W^T u$.',
        'Spectral Normalization $W_{SN} = W / \\hat{\\sigma}_1$ locks $\\|W_{SN}\\|_2 = 1$ for $1$-Lipschitz stability.',
      ],
      traceEdges: [
        { from: 'd12t4-W-r0c0', to: 'd12t4-res-e1' },
        { from: 'd12t4-v0', to: 'd12t4-res-e1' },
        { from: 'd12t4-res-e1', to: 'd12t4-res-e2' },
        { from: 'd12t4-res-e2', to: 'd12t4-res-e3' },
        { from: 'd12t4-res-e3', to: 'd12t4-res-e4' },
      ],
    },
  ],
};
