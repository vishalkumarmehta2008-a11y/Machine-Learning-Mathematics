import type { DayModule } from '../types/notes';

export const day19Module: DayModule = {
  dayNumber: 19,
  title: 'Stochastic Gradient Descent (SGD) & Variance',
  shortLabel: 'SGD & Variance',
  mlApplication: 'Mini-Batch Generalization & Preventing Overfitting',
  topics: [
    {
      id: 'd19t1',
      dayNumber: 19,
      topicNumber: 1,
      title: 'Mini-Batch Gradient Estimator Unbiasedness (E[g_t] = ∇L)',
      subtitle: 'Replacing Full-Dataset Scans with Unbiased Mini-Batch Expectations',
      definition:
        'Given an empirical loss $L(w) = \\frac{1}{N} \\sum_{i=1}^N \\ell_i(w)$, a uniformly sampled mini-batch $\\mathcal{B} \\subset \\{1,\\dots,N\\}$ of size $B$ forms the stochastic gradient $g_t = \\frac{1}{B} \\sum_{i \\in \\mathcal{B}} \\nabla \\ell_i(w_t)$. By linearity of expectation, $\\mathbb{E}_{\\mathcal{B}}[g_t] = \\frac{1}{B} \\sum_{j=1}^B \\mathbb{E}[\\nabla \\ell_{i_j}(w_t)] = \\frac{1}{N} \\sum_{i=1}^N \\nabla \\ell_i(w_t) = \\nabla L(w_t)$, proving $g_t$ is strictly unbiased.',
      roleInML:
        'Training GPT-scale LLMs over trillions of tokens makes computing the full-dataset gradient $\\nabla L$ impossible per step; unbiased mini-batch gradients guarantee SGD still points toward the true descent direction in expectation at $O(B)$ cost instead of $O(N)$.',
      mathWorking: {
        mainFormulaLatex:
          'g_t = \\frac{1}{B} \\sum_{i \\in \\mathcal{B}} \\nabla \\ell_i(w), \\qquad \\mathbb{E}_{\\mathcal{B}}[g_t] = \\frac{1}{\\binom{N}{B}} \\sum_{|\\mathcal{B}|=B} g_{\\mathcal{B}} = \\nabla L(w)',
        clickableTerms: [
          { id: 'd19t1-term-mb', latex: 'g_{\\mathcal{B}} = \\frac{1}{B} \\sum_{i \\in \\mathcal{B}} g_i', label: 'Mini-Batch Gradient' },
          { id: 'd19t1-term-unbias', latex: '\\mathbb{E}[g_t] = \\nabla L(w)', label: 'Exact Unbiasedness' },
        ],
        explanationSteps: [
          'Evaluate each sample gradient $g_i = X_i^T (X_i w + b - y_i)$ and average over $N=4$ rows to obtain full-batch $\\nabla L(w)$.',
          'Enumerate all $\\binom{4}{2} = 6$ {{d19t1-term-mb|size-2 mini-batches g_B|Formula-Defined}} and verify their average matches {{d19t1-term-unbias|∇L(w) to zero bias|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd19t1_sgd_unbiased_3d',
        title: '3D Loss Basin: Noisy Mini-Batch Gradient Rays Averaging Onto True ∇L',
        caption:
          'Increase mini-batch size B from 1 to 4 to shrink the cone of noisy mini-batch directions around the true full-batch gradient.',
        is3D: true,
        controls: [
          { id: 'B', label: 'Mini-Batch Size B', min: 1, max: 4, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: 'Enumerating All 6 Size-2 Mini-Batches to Prove E[g_B] = ∇L Exact Unbiasedness',
        problemStatement:
          'For MSE loss $L(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ feature matrix $X$ with $y = [1.5, -0.8, 1.2, 2.0]^T$, $b = 0.20$, and weights $w = [0.7, -0.4, 0.6, -0.3, 0.5]^T$, compute all 4 per-sample gradients $g_i$, exact full-batch gradient $\\nabla L(w)$, and the expectation over all $\\binom{4}{2} = 6$ mini-batches of size $B = 2$.',
        matrices: [
          {
            id: 'd19t1-mat-X',
            symbol: 'X',
            label: 'Mini-Batch Training Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.2, -0.5, 0.8, 1.6, -0.3],
              [-0.7, 1.4, 0.4, -1.1, 0.9],
              [0.5, 0.2, -1.5, 1.0, 1.8],
              [2.1, -0.9, 0.6, 1.3, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd19t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Linear Regressor Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd19t1-w1', symbol: 'w₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd19t1-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd19t1-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd19t1-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd19t1-w5', symbol: 'w₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd19t1-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d19t1-y|y = [1.5, -0.8, 1.2, 2.0]ᵀ|User-Defined}}; batch size {{d19t1-B|B = 2|User-Defined}} out of {{d19t1-N|N = 4|Constant}} samples.',
        steps: [
          {
            id: 'd19t1-s1',
            title: 'Compute Per-Sample Errors, Individual Gradients gᵢ & Full-Batch ∇L',
            formulaRich: 'Evaluate $e_i = X_i w + b - y_i$, $g_i = e_i X_i^T$, and full gradient $\\nabla L = \\frac{1}{4}\\sum_{i=1}^4 g_i$.',
            arithmeticRich:
              'e₁ = -0.4100 ⇒ g₁ = [-0.4920, 0.2050, -0.3280, -0.6560, 0.1230]ᵀ | e₂ = 0.9700 ⇒ g₂ = [-0.6790, 1.3580, 0.3880, -1.0670, 0.8730]ᵀ | e₃ = -1.0300 ⇒ g₃ = [-0.5150, -0.2060, 1.5450, -1.0300, -1.8540]ᵀ | e₄ = -0.2000 ⇒ g₄ = [-0.4200, 0.1800, -0.1200, -0.2600, 0.0800]ᵀ | Full ∇L = [-0.5265, 0.3843, 0.3712, -0.7533, -0.1945]ᵀ.',
            resultId: 'd19t1-res-full',
            resultDisplay: '∇L = [-0.5265, 0.3843, 0.3712, -0.7533, -0.1945]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd19t1-s2',
            title: 'Average All 6 Mini-Batches of Size B = 2 & Prove E[g_B] = ∇L',
            formulaRich: 'Form $g_{ij} = \\frac{1}{2}(g_i + g_j)$ across all $\\binom{4}{2}=6$ pairs and average.',
            arithmeticRich:
              'g_{12} = [-0.5855, 0.7815, 0.0300, -0.8615, 0.4980]ᵀ | g_{13} = [-0.5035, -0.0005, 0.6085, -0.8430, -0.8655]ᵀ | g_{14} = [-0.4560, 0.1925, -0.2240, -0.4580, 0.1015]ᵀ | g_{23} = [-0.5970, 0.5760, 0.9665, -1.0485, -0.4905]ᵀ | g_{24} = [-0.5495, 0.7690, 0.1340, -0.6635, 0.4765]ᵀ | g_{34} = [-0.4675, -0.0130, 0.7125, -0.6450, -0.8870]ᵀ | E[g_B] = (1/6) Σ g_{ij} = [-0.5265, 0.3843, 0.3712, -0.7533, -0.1945]ᵀ ⇒ Max Bias ||E[g_B] - ∇L||∞ = 0.0000!',
            resultId: 'd19t1-res-exp',
            resultDisplay: 'E[g_B] = ∇L (Zero Bias: 1.1e-16!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even though individual size-2 batches fluctuate noisily around {{d19t1-res-full|∇L|Formula-Defined}}, their exact mean satisfies {{d19t1-res-exp|E[g_B] = ∇L|Formula-Defined}} with zero systematic bias.',
      },
      pythonCode: `import numpy as np
from itertools import combinations

X = np.array([
    [ 1.2, -0.5,  0.8,  1.6, -0.3],
    [-0.7,  1.4,  0.4, -1.1,  0.9],
    [ 0.5,  0.2, -1.5,  1.0,  1.8],
    [ 2.1, -0.9,  0.6,  1.3, -0.4]
], dtype=np.float64)
y = np.array([1.5, -0.8, 1.2, 2.0])
w = np.array([0.7, -0.4, 0.6, -0.3, 0.5])
b = 0.20

errs = X @ w + b - y
sample_grads = errs[:, None] * X
full_grad = sample_grads.mean(axis=0)
batches = [sample_grads[list(idx)].mean(axis=0) for idx in combinations(range(4), 2)]
exp_grad = np.mean(batches, axis=0)
print("Full grad:", np.round(full_grad, 4))
print("E[g_B]:   ", np.round(exp_grad, 4))
print("Max diff: ", f"{np.max(np.abs(full_grad - exp_grad)):.2e}")`,
      pythonExpectedOutput: `Full grad: [-0.5265  0.3843  0.3712 -0.7533 -0.1945]
E[g_B]:    [-0.5265  0.3843  0.3712 -0.7533 -0.1945]
Max diff:  1.11e-16`,
      recap: [
        'Linearity of expectation guarantees $\\mathbb{E}[g_{\\mathcal{B}}] = \\nabla L(w)$ for any mini-batch size $B \\ge 1$.',
        'Unbiased gradient estimates ensure stochastic steps accumulate net progress along true $-\\nabla L(w)$.',
      ],
      traceEdges: [
        { from: 'd19t1-X-r0c0', to: 'd19t1-res-full' },
        { from: 'd19t1-w1', to: 'd19t1-res-full' },
        { from: 'd19t1-b', to: 'd19t1-res-full' },
        { from: 'd19t1-y', to: 'd19t1-res-full' },
        { from: 'd19t1-N', to: 'd19t1-res-full' },
        { from: 'd19t1-B', to: 'd19t1-res-exp' },
        { from: 'd19t1-term-mb', to: 'd19t1-res-exp' },
        { from: 'd19t1-term-unbias', to: 'd19t1-res-exp' },
        { from: 'd19t1-res-full', to: 'd19t1-res-exp' },
      ],
    },
    {
      id: 'd19t2',
      dayNumber: 19,
      topicNumber: 2,
      title: 'Gradient Variance Scaling with Batch Size (Var = σ² / B)',
      subtitle: 'Why Doubling Batch Size Cuts Gradient Noise Variance in Half & Standard Deviation by √2',
      definition:
        'When $B$ i.i.d. samples $i_1, \\dots, i_B$ are drawn (with replacement) with per-sample gradient variance $\\sigma^2 = \\mathbb{E}[\\|g_i - \\nabla L\\|_2^2] = \\text{tr}(\\Sigma)$, cross-covariance between independent draws vanishes, yielding exact variance decay $\\text{Var}(g_{\\mathcal{B}}) = \\frac{1}{B^2} \\sum_{j=1}^B \\sigma^2 = \\frac{\\sigma^2}{B}$ and standard deviation scaling $\\sigma / \\sqrt{B}$.',
      roleInML:
        'Explains Goyal’s Linear Scaling Rule in distributed LLM pretraining: scaling batch size by $B \\to k B$ cuts gradient variance by $k\\times$, allowing larger learning rates ($\\eta \\propto B$ or $\\sqrt{B}$) up to the critical batch size $B^*$ before hitting diminishing returns.',
      mathWorking: {
        mainFormulaLatex:
          '\\sigma^2 = \\frac{1}{N} \\sum_{i=1}^N \\|g_i - \\bar{g}\\|_2^2, \\qquad \\text{Var}(g_{\\mathcal{B}}) = \\frac{\\sigma^2}{B}, \\qquad \\text{Std}(g_{\\mathcal{B}}) = \\frac{\\sigma}{\\sqrt{B}}',
        clickableTerms: [
          { id: 'd19t2-term-sig', latex: '\\sigma^2 = \\mathbb{E}\\|g_i - \\bar{g}\\|_2^2', label: 'Per-Sample Variance' },
          { id: 'd19t2-term-var', latex: '\\text{Var}(g_{\\mathcal{B}}) = \\sigma^2 / B', label: '1/B Scaling Law' },
        ],
        explanationSteps: [
          'Compute population gradient dispersion {{d19t2-term-sig|σ² = 1.11632|Formula-Defined}} across the 4 individual sample gradients.',
          'Verify {{d19t2-term-var|Var(g_B) = σ² / B|Formula-Defined}} across $B \\in \\{1, 2, 4\\}$ via exact batch enumeration.',
        ],
      },
      visual: {
        kind: 'd19t2_variance_scaling_3d',
        title: '3D Variance Surface Var(B, σ) = σ² / B & Signal-to-Noise Ratio Boost',
        caption:
          'Adjust batch size B and gradient noise σ to watch 1/B hyperbola decay flatten noise variance while increasing gradient SNR.',
        is3D: true,
        controls: [
          { id: 'B', label: 'Batch Size B', min: 1, max: 16, step: 1, defaultValue: 4 },
          { id: 'sigma', label: 'Per-Sample Std σ', min: 0.5, max: 3.0, step: 0.1, defaultValue: 1.06 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring Exact σ²/B Noise Variance & Gradient SNR Across B = 1, 2, 4',
        problemStatement:
          'Using unique $4 \\times 5$ matrix $X$ with $y = [1.8, -1.0, 1.4, 2.2]^T$, bias $b = 0.15$, and weights $w = [0.6, -0.5, 0.4, -0.2, 0.8]^T$, compute the 4 sample gradients $g_i = (X_i w + b - y_i)X_i^T$, extract per-sample gradient variance $\\sigma^2$, and verify $\\text{Var}(g_{\\mathcal{B}}) = \\sigma^2 / B$ alongside Signal-to-Noise Ratio $\\|\\bar{g}\\|_2 / \\sqrt{\\sigma^2 / B}$ for $B = 1, 2, 4$.',
        matrices: [
          {
            id: 'd19t2-mat-X',
            symbol: 'X',
            label: 'Batch-Scaling Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.6, -0.8, 0.5, 1.2, -0.6],
              [-0.5, 1.9, 0.7, -1.3, 0.4],
              [0.9, 0.3, -1.7, 1.1, 1.4],
              [2.3, -1.1, 0.2, 1.5, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd19t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Model Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd19t2-w1', symbol: 'w₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd19t2-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd19t2-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd19t2-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd19t2-w5', symbol: 'w₅', value: 0.8, tag: 'User-Defined' },
            ],
            bias: { id: 'd19t2-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d19t2-y|y = [1.8, -1.0, 1.4, 2.2]ᵀ|User-Defined}}; candidate batch sizes {{d19t2-Bs|B ∈ {1, 2, 4}|User-Defined}}.',
        steps: [
          {
            id: 'd19t2-s1',
            title: 'Compute Sample Gradients g₁..g₄ & Per-Sample Noise Variance σ²',
            formulaRich: 'Find $\\bar{g} = \\frac{1}{4}\\sum g_i$ and trace covariance $\\sigma^2 = \\frac{1}{4}\\sum_{i=1}^4 \\|g_i - \\bar{g}\\|_2^2$.',
            arithmeticRich:
              'g₁ = [-1.2960, 0.6480, -0.4050, -0.9720, 0.4860]ᵀ | g₂ = [-0.3800, 1.4440, 0.5320, -0.9880, 0.3040]ᵀ | g₃ = [-0.5760, -0.1920, 1.0880, -0.7040, -0.8960]ᵀ | g₄ = [-1.1500, 0.5500, -0.1000, -0.7500, 0.1000]ᵀ | Mean ḡ = [-0.8505, 0.6125, 0.2788, -0.8535, -0.0015]ᵀ (||ḡ||₂ = 1.3801) | Variance σ² = (1/4)(0.5419 + 0.9879 + 2.3078 + 0.2477) = 1.11632.',
            resultId: 'd19t2-res-sig',
            resultDisplay: 'σ² = 1.11632, ||ḡ||₂ = 1.3801',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd19t2-s2',
            title: 'Evaluate Exact Var(g_B) = σ²/B & Signal-to-Noise Ratio Across B = 1, 2, 4',
            formulaRich: 'Divide $\\sigma^2$ by $B$ and compute $\\text{SNR}(B) = \\|\\bar{g}\\|_2 / \\sqrt{\\sigma^2 / B}$.',
            arithmeticRich:
              'B = 1: Var = 1.11632 / 1 = 1.11632, Std = 1.0566, SNR = 1.3801 / 1.0566 = 1.306 | B = 2: Var = 1.11632 / 2 = 0.55816 (-50%), Std = 0.7471, SNR = 1.3801 / 0.7471 = 1.847 (×√2) | B = 4: Var = 1.11632 / 4 = 0.27908 (-75%), Std = 0.5283, SNR = 1.3801 / 0.5283 = 2.612 (×2.00!).',
            resultId: 'd19t2-res-scale',
            resultDisplay: 'Var: 1.1163 → 0.5582 → 0.2791 (SNR ×2)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Increasing mini-batch size slashes per-sample variance {{d19t2-res-sig|σ² = 1.1163|Formula-Defined}} strictly by $1/B$ {{d19t2-res-scale|(1.116 → 0.558 → 0.279)|Formula-Defined}}, doubling gradient SNR at $B = 4$.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.6, -0.8,  0.5,  1.2, -0.6],
    [-0.5,  1.9,  0.7, -1.3,  0.4],
    [ 0.9,  0.3, -1.7,  1.1,  1.4],
    [ 2.3, -1.1,  0.2,  1.5, -0.2]
], dtype=np.float64)
y = np.array([1.8, -1.0, 1.4, 2.2])
w = np.array([0.6, -0.5, 0.4, -0.2, 0.8])
b = 0.15

errs = X @ w + b - y
G = errs[:, None] * X
gbar = G.mean(axis=0)
sigma2 = float(np.mean(np.sum((G - gbar)**2, axis=1)))
sig_norm = float(np.linalg.norm(gbar))
print(f"sigma^2={sigma2:.5f}, ||gbar||={sig_norm:.4f}")
for B in [1, 2, 4]:
    var_B = sigma2 / B
    print(f"B={B}: Var={var_B:.5f}, Std={np.sqrt(var_B):.4f}, SNR={sig_norm/np.sqrt(var_B):.3f}")`,
      pythonExpectedOutput: `sigma^2=1.11632, ||gbar||=1.3801
B=1: Var=1.11632, Std=1.0566, SNR=1.306
B=2: Var=0.55816, Std=0.7471, SNR=1.847
B=4: Var=0.27908, Std=0.5283, SNR=2.612`,
      recap: [
        'I.I.D. mini-batch sampling reduces gradient variance inversely with batch size ($\\sigma^2 / B$).',
        'Because standard deviation decays as $1/\\sqrt{B}$, quadrupling batch size only doubles signal-to-noise ratio.',
      ],
      traceEdges: [
        { from: 'd19t2-X-r0c0', to: 'd19t2-res-sig' },
        { from: 'd19t2-w1', to: 'd19t2-res-sig' },
        { from: 'd19t2-b', to: 'd19t2-res-sig' },
        { from: 'd19t2-y', to: 'd19t2-res-sig' },
        { from: 'd19t2-term-sig', to: 'd19t2-res-sig' },
        { from: 'd19t2-Bs', to: 'd19t2-res-scale' },
        { from: 'd19t2-term-var', to: 'd19t2-res-scale' },
        { from: 'd19t2-res-sig', to: 'd19t2-res-scale' },
      ],
    },
    {
      id: 'd19t3',
      dayNumber: 19,
      topicNumber: 3,
      title: 'Constant-LR Noise Ball Radius (√(ησ² / B)) & Robbins-Monro Decay Rules',
      subtitle: 'Why Constant-LR SGD Orbits a Stationary Ball While Decaying η_t Converges to w*',
      definition:
        'Under constant learning rate $\\eta$, unbiased stochastic noise prevents SGD from settling at $w^*$: expected parameter drift $\\mathbb{E}\\|w_t - w^*\\|_2^2$ reaches equilibrium inside a Noise Ball of characteristic radius $R_\\infty \\propto \\sqrt{\\frac{\\eta \\sigma^2}{B}}$. To collapse $R_t \\to 0$ cleanly, step sizes must satisfy the Robbins-Monro (1951) conditions: $\\sum_{t=1}^\\infty \\eta_t = \\infty$ (enough total step budget to reach $w^*$) and $\\sum_{t=1}^\\infty \\eta_t^2 < \\infty$ (accumulated noise variance remains finite, e.g., $\\eta_t = \\eta_0 / t$).',
      roleInML:
        'Explains why LLM pretraining never finishes at peak learning rate: cosine annealing / linear cooldown schedules shrink $\\eta_t \\to 0$ in final training stages to collapse the SGD noise ball and lock onto sharp validation perplexity gains.',
      mathWorking: {
        mainFormulaLatex:
          'R_t = \\sqrt{\\frac{\\eta_t \\sigma^2}{B}}, \\qquad \\text{Robbins-Monro: } \\sum_{t=1}^\\infty \\eta_t = \\infty \\;\\; \\text{and} \\;\\; \\sum_{t=1}^\\infty \\eta_t^2 < \\infty',
        clickableTerms: [
          { id: 'd19t3-term-ball', latex: 'R = \\sqrt{\\eta \\sigma^2 / B}', label: 'SGD Noise Ball Radius' },
          { id: 'd19t3-term-rm', latex: '\\eta_t = \\eta_0 / t', label: 'Robbins-Monro Schedule' },
        ],
        explanationSteps: [
          'Evaluate initial noise variance $\\sigma^2 = 1.6853$ to measure constant-LR {{d19t3-term-ball|Noise Ball Radius R₀ = 0.4681|Formula-Defined}} at $\\eta_0 = 0.26, B = 2$.',
          'Contrast Constant-LR SGD against {{d19t3-term-rm|Robbins-Monro η_t = 0.26 / t|User-Defined}} across 4 Epochs, tracking radius collapse and loss.',
        ],
      },
      visual: {
        kind: 'd19t3_noise_ball_3d',
        title: '3D Stationary Noise Ball Orbit (Constant η) vs. Robbins-Monro Spiral into w*',
        caption:
          'Adjust constant step size η or batch size B to expand/shrink the stationary noise sphere surrounding the minimum.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Step Size η', min: 0.04, max: 0.36, step: 0.02, defaultValue: 0.26 },
          { id: 'B', label: 'Batch Size B', min: 1, max: 8, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Noise Ball Collapse: Constant LR Rebound vs. Robbins-Monro η_t = 0.26 / t',
        problemStatement:
          'Minimize Ridge objective $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2 + \\frac{\\mu}{2}\\|w\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($\\mu = 0.80, b = 0.25, y = [1.4, -1.1, 0.9, 2.1]^T$, initial $w_0 = [0.8, -0.5, 0.6, -0.4, 0.3]^T$, initial loss $f_0 = 0.74108$, per-sample gradient variance $\\sigma^2 = 1.6853$, batch size $B = 2$). Cycle size-2 mini-batches $(0,1) \\to (2,3) \\to (0,2) \\to (1,3)$ over 4 Epochs comparing Constant $\\eta = 0.26$ vs. Robbins-Monro $\\eta_t = 0.26 / t$.',
        matrices: [
          {
            id: 'd19t3-mat-X',
            symbol: 'X',
            label: 'Mini-Batch Optimization Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.8, -0.6, 0.9, 1.1, -0.5],
              [-0.8, 2.1, 0.3, -1.4, 0.7],
              [1.0, 0.4, -1.6, 0.6, 1.9],
              [2.4, -0.9, 0.2, 1.5, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd19t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial SGD Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd19t3-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd19t3-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd19t3-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd19t3-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd19t3-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd19t3-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Initial LR {{d19t3-eta0|η₀ = 0.26|User-Defined}}; batch size {{d19t3-B|B = 2|User-Defined}}; Ridge {{d19t3-mu|μ = 0.80|User-Defined}}; variance {{d19t3-sig|σ² = 1.6853|Formula-Defined}}; targets {{d19t3-y|y = [1.4, -1.1, 0.9, 2.1]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Batch (0,1) Initialization & Noise Ball R₁ = 0.4681',
            rewrittenFormulaLatex:
              '\\eta_1 = \\frac{\\eta_0}{1}, \\qquad R_1 = \\sqrt{\\frac{\\eta_1 \\sigma^2}{B}}, \\qquad w^{(1)} = w^{(0)} - \\eta_1 g_{\\{0,1\\}}(w^{(0)})',
            steps: [
              {
                id: 'd19t3-e1-s1',
                title: 'Epoch 1: Both Rules Match (R = 0.4681, Loss = 0.45651)',
                formulaRich: 'Apply $\\eta_1 = 0.26$ on mini-batch rows $(0,1)$.',
                arithmeticRich:
                  'η₁ = 0.26 / 1 = 0.2600 | Noise Radius R₁ = √(0.26 × 1.6853 / 2) = 0.4681 | w_RM⁽¹⁾ = [0.5707, -0.5204, 0.3882, -0.2830, 0.2172]ᵀ | L_const = 0.45651, L_RM = 0.45651.',
                resultId: 'd19t3-res-e1',
                resultDisplay: 'R₁ = 0.4681, L_RM = 0.45651',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Robbins-Monro Decay η₂ = 0.13 Shrinks Noise Radius 29.3%',
            rewrittenFormulaLatex:
              '\\eta_2 = \\frac{\\eta_0}{2}, \\qquad R_2 = \\sqrt{\\frac{\\eta_2 \\sigma^2}{B}}, \\qquad w^{(2)} = w^{(1)} - \\eta_2 g_{\\{2,3\\}}(w^{(1)})',
            steps: [
              {
                id: 'd19t3-e2-s1',
                title: 'Epoch 2: Constant R = 0.4681 vs. RM R₂ = 0.3310',
                formulaRich: 'Halve step size to $\\eta_2 = 0.1300$ on mini-batch rows $(2,3)$.',
                arithmeticRich:
                  'η₂ = 0.26 / 2 = 0.1300 | R_const = 0.4681 vs. R_RM = √(0.13 × 1.6853 / 2) = 0.3310 | w_RM⁽²⁾ = [0.6208, -0.4738, 0.2841, -0.1863, 0.2686]ᵀ | L_const = 0.33076, L_RM = 0.35819.',
                resultId: 'd19t3-res-e2',
                resultDisplay: 'R₂ = 0.3310 (L_RM = 0.35819)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Batch (0,2) Update & Further Radius Compression',
            rewrittenFormulaLatex:
              '\\eta_3 = \\frac{\\eta_0}{3}, \\qquad R_3 = \\sqrt{\\frac{\\eta_3 \\sigma^2}{B}}, \\qquad w^{(3)} = w^{(2)} - \\eta_3 g_{\\{0,2\\}}(w^{(2)})',
            steps: [
              {
                id: 'd19t3-e3-s1',
                title: 'Epoch 3: RM Radius Tightens to R₃ = 0.2702 (L = 0.32616)',
                formulaRich: 'Evaluate $\\eta_3 = 0.0867$ on mini-batch rows $(0,2)$.',
                arithmeticRich:
                  'η₃ = 0.26 / 3 = 0.0867 | R_const = 0.4681 vs. R_RM = √(0.0867 × 1.6853 / 2) = 0.2702 | w_RM⁽³⁾ = [0.5765, -0.4318, 0.2388, -0.1742, 0.2762]ᵀ | L_const = 0.28107, L_RM = 0.32616.',
                resultId: 'd19t3-res-e3',
                resultDisplay: 'R₃ = 0.2702 (L_RM = 0.32616)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Constant LR Rebounds Inside Noise Ball While RM Descends Cleanly',
            rewrittenFormulaLatex:
              '\\eta_4 = \\frac{\\eta_0}{4}, \\qquad R_4 = \\sqrt{\\frac{\\eta_4 \\sigma^2}{B}}, \\qquad w^{(4)} = w^{(3)} - \\eta_4 g_{\\{1,3\\}}(w^{(3)})',
            steps: [
              {
                id: 'd19t3-e4-s1',
                title: 'Epoch 4: Constant LR Spikes Back to 0.35609 vs. RM Drops to 0.30086!',
                formulaRich: 'Observe constant $\\eta = 0.26$ bouncing off the noise ball while $\\eta_4 = 0.0650$ settles smoothly.',
                arithmeticRich:
                  'η₄ = 0.26 / 4 = 0.0650 | R_const = 0.4681 vs. R_RM = 0.2340 (-50% Radius!) | Constant LR Overshoots & Rebounds: L_const = 0.28107 → 0.35609 (+26.7% Noise Spike!) | Robbins-Monro Monotonically Descends: w_RM⁽⁴⁾ = [0.5885, -0.4538, 0.2240, -0.1246, 0.2470]ᵀ, L_RM = 0.30086 < 0.35609 ✓.',
                resultId: 'd19t3-res-e4',
                resultDisplay: 'L_RM = 0.30086 vs Const Spike 0.35609!',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Robbins-Monro decay halves the SGD noise radius across 4 Epochs ({{d19t3-res-e1|0.468|Formula-Defined}} → {{d19t3-res-e2|0.331|Formula-Defined}} → {{d19t3-res-e3|0.270|Formula-Defined}} → {{d19t3-res-e4|0.234 & L=0.30086|Formula-Defined}}), preventing constant-LR noise rebounds.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.8, -0.6,  0.9,  1.1, -0.5],
    [-0.8,  2.1,  0.3, -1.4,  0.7],
    [ 1.0,  0.4, -1.6,  0.6,  1.9],
    [ 2.4, -0.9,  0.2,  1.5, -0.3]
], dtype=np.float64)
y = np.array([1.4, -1.1, 0.9, 2.1])
w0 = np.array([0.8, -0.5, 0.6, -0.4, 0.3])
b, mu, eta0, B = 0.25, 0.80, 0.26, 2

errs0 = X @ w0 + b - y
G0 = errs0[:, None] * X + mu * w0
sig2 = float(np.mean(np.sum((G0 - G0.mean(axis=0))**2, axis=1)))
loss = lambda w: float(0.125*np.sum((X@w+b-y)**2) + 0.5*mu*np.sum(w**2))
mbg = lambda w, idx: ((X[list(idx)].T @ (X[list(idx)]@w+b-y[list(idx)]))/2.0 + mu*w)

wc, wd = w0.copy(), w0.copy()
for t, idx in enumerate([(0,1), (2,3), (0,2), (1,3)], 1):
    eta_t = eta0 / t
    wc = wc - eta0 * mbg(wc, idx)
    wd = wd - eta_t * mbg(wd, idx)
    print(f"Ep {t}: R_c={np.sqrt(eta0*sig2/B):.4f} L_c={loss(wc):.5f} | R_RM={np.sqrt(eta_t*sig2/B):.4f} L_RM={loss(wd):.5f}")`,
      pythonExpectedOutput: `Ep 1: R_c=0.4681 L_c=0.45651 | R_RM=0.4681 L_RM=0.45651
Ep 2: R_c=0.4681 L_c=0.33076 | R_RM=0.3310 L_RM=0.35819
Ep 3: R_c=0.4681 L_c=0.28107 | R_RM=0.2702 L_RM=0.32616
Ep 4: R_c=0.4681 L_c=0.35609 | R_RM=0.2340 L_RM=0.30086`,
      recap: [
        'Constant-LR SGD plateaus in a stationary noise sphere of radius $\\sqrt{\\eta \\sigma^2 / B}$.',
        'Robbins-Monro schedules ($\\sum \\eta_t = \\infty, \\sum \\eta_t^2 < \\infty$) collapse the ball radius to zero.',
      ],
      traceEdges: [
        { from: 'd19t3-X-r0c0', to: 'd19t3-res-e1' },
        { from: 'd19t3-w1', to: 'd19t3-res-e1' },
        { from: 'd19t3-b', to: 'd19t3-res-e1' },
        { from: 'd19t3-y', to: 'd19t3-res-e1' },
        { from: 'd19t3-mu', to: 'd19t3-res-e1' },
        { from: 'd19t3-eta0', to: 'd19t3-res-e1' },
        { from: 'd19t3-B', to: 'd19t3-res-e1' },
        { from: 'd19t3-sig', to: 'd19t3-res-e1' },
        { from: 'd19t3-term-ball', to: 'd19t3-res-e1' },
        { from: 'd19t3-term-rm', to: 'd19t3-res-e2' },
        { from: 'd19t3-res-e1', to: 'd19t3-res-e2' },
        { from: 'd19t3-res-e2', to: 'd19t3-res-e3' },
        { from: 'd19t3-res-e3', to: 'd19t3-res-e4' },
      ],
    },
    {
      id: 'd19t4',
      dayNumber: 19,
      topicNumber: 4,
      title: 'Implicit Regularization: Thermal Noise Escaping Sharp Minima to Find Flat Minima',
      subtitle: 'How SGD Temperature η / B Destabilizes Brittle Sharp Wells in Favor of Generalizing Flat Basins',
      definition:
        'SGD behaves like Langevin dynamics with effective thermal noise temperature $D = \\frac{\\eta}{2B} \\sigma^2$. Because linear stability along sharpest Hessian direction $\\lambda_{\\max}(H)$ demands $\\eta < 2/\\lambda_{\\max}$, razor-sharp minima ($\\lambda_{\\max} \\gg 2/\\eta$) cannot stably trap noisy SGD iterates: thermal kicks eject parameters out of sharp overfitting wells until they settle into wide flat basins ($\\lambda_{\\max} \\ll 2/\\eta$) that generalize smoothly under test distribution shifts.',
      roleInML:
        'Explains Keskar et al.’s small-batch generalization gap: smaller batch sizes $B$ or higher initial learning rates $\\eta$ boost SGD thermal noise $\\eta / B$, biasing deep networks toward wide, flat optima with lower test error.',
      mathWorking: {
        mainFormulaLatex:
          'T_{\\text{SGD}} = \\frac{\\eta}{2B} \\sigma^2, \\qquad \\text{Stable Basin Threshold: } \\eta < \\frac{2}{\\lambda_{\\max}(H)}',
        clickableTerms: [
          { id: 'd19t4-term-sharp', latex: '\\lambda_{\\max}(H_{\\text{sharp}}) \\gg \\lambda_{\\max}(H_{\\text{flat}})', label: 'Sharp vs Flat Curvature' },
          { id: 'd19t4-term-temp', latex: 'D = \\frac{\\eta}{2B} \\sigma^2', label: 'SGD Thermal Noise Energy' },
        ],
        explanationSteps: [
          'Compare {{d19t4-term-sharp|Sharp vs. Flat Hessian eigenvalues|Formula-Defined}} across rows 1–2 (sharp overfitting mode) vs. rows 3–4 (flat generalizing mode).',
          'Compute SGD {{d19t4-term-temp|thermal temperature D|Formula-Defined}} at $\\eta = 0.25, B = 1$ and prove $\\eta > 2/L_{\\text{sharp}}$ ejects sharp traps while $\\eta \\ll 2/L_{\\text{flat}}$ locks into flat minima.',
        ],
      },
      visual: {
        kind: 'd19t4_flat_vs_sharp_3d',
        title: '3D Double-Well Landscape: Sharp Narrow Overfit Basin vs. Wide Flat Generalizing Basin',
        caption:
          'Increase SGD thermal noise temperature η / B to eject iterates trapped in the razor-sharp well into the wide flat basin.',
        is3D: true,
        controls: [
          { id: 'temp', label: 'SGD Thermal Ratio η / B', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.25 },
        ],
      },
      example: {
        scenarioTitle: 'Hessian Stability & Thermal Noise Escape Comparison: Sharp Well vs. Flat Basin',
        problemStatement:
          'Unique $4 \\times 5$ local curvature probe matrix $X$ spans two candidate basins: Sharp Overfitting Well $H_{\\text{sharp}} = \\frac{1}{2}(X_1^T X_1 + X_2^T X_2)$ (rows 1–2) and Flat Generalizing Basin $H_{\\text{flat}} = \\frac{1}{2}(X_3^T X_3 + X_4^T X_4)$ (rows 3–4). Using weights $w = [0.5, -0.3, 0.4, -0.6, 0.2]^T$, bias $b = 0.10$, $y = [1.0, -1.0, 0.4, 0.3]^T$, $\\eta = 0.25$, and $B = 1$, compute both Hessian curvature bounds $2/\\lambda_{\\max}$ and SGD thermal noise temperature $D = \\frac{\\eta}{2B}\\sigma^2$.',
        matrices: [
          {
            id: 'd19t4-mat-X',
            symbol: 'X',
            label: 'Sharp (Rows 1–2) vs. Flat (Rows 3–4) Feature Matrix (4×5)',
            rowLabels: ['Sharp 1', 'Sharp 2', 'Flat 1', 'Flat 2'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2.6, -0.7, 0.4, 1.3, -0.8],
              [-2.4, 0.9, -0.5, -1.2, 0.5],
              [0.3, 0.2, -0.6, 0.6, 0.7],
              [0.8, -0.1, 0.1, 1.0, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd19t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Candidate Minimum Probe Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd19t4-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd19t4-w2', symbol: 'w₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd19t4-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd19t4-w4', symbol: 'w₄', value: -0.6, tag: 'User-Defined' },
              { id: 'd19t4-w5', symbol: 'w₅', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd19t4-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d19t4-y|y = [1.0, -1.0, 0.4, 0.3]ᵀ|User-Defined}}; SGD step {{d19t4-eta|η = 0.25|User-Defined}}; batch size {{d19t4-B|B = 1|User-Defined}}.',
        steps: [
          {
            id: 'd19t4-s1',
            title: 'Compute Sharp vs. Flat Curvatures L_max, Traces & Stability Thresholds 2/L',
            formulaRich: 'Extract peak eigenvalue $L_{\\max}$ and trace sharpness $\\text{tr}(H)$ for both local Hessians.',
            arithmeticRich:
              'H_sharp = ½(X₁ᵀX₁ + X₂ᵀX₂) ⇒ L_sharp = 9.0880, Tr(H_sharp) = 9.1250 | Sharp Stability Ceiling: 2 / L_sharp = 2 / 9.0880 = 0.2201 | H_flat = ½(X₃ᵀX₃ + X₄ᵀX₄) ⇒ L_flat = 1.0583, Tr(H_flat) = 1.5800 | Flat Stability Ceiling: 2 / L_flat = 2 / 1.0583 = 1.8898 (8.6× Wider Basin!).',
            resultId: 'd19t4-res-curv',
            resultDisplay: 'Sharp 2/L = 0.2201 vs Flat 2/L = 1.8898',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd19t4-s2',
            title: 'Verify Thermal Noise Temperature D & Escape Condition η > 2/L_sharp',
            formulaRich: 'Compute gradient variance $\\sigma^2$ across all 4 rows, thermal noise $D = \\frac{\\eta}{2B}\\sigma^2$, and stability margin at $\\eta = 0.25$.',
            arithmeticRich:
              'Per-sample variance σ² = 0.1591 | SGD Thermal Temperature D = (0.25 / 2) × 0.1591 = 0.0199 | Compare η = 0.25 against both ceilings: Sharp: η = 0.25 > 0.2201 ⇒ Unstable (Thermal Noise Ejects Sharp Minimum!) | Flat: η = 0.25 ≪ 1.8898 ⇒ Strictly Contractive & Test-Generalizing ✓.',
            resultId: 'd19t4-res-noise',
            resultDisplay: 'η=0.25 Ejects Sharp (0.2201) & Settles Flat (1.8898)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'SGD thermal noise {{d19t4-res-noise|D = 0.0199 at η = 0.25|Formula-Defined}} violates the narrow stability limit {{d19t4-res-curv|2/L_sharp = 0.2201|Formula-Defined}}, forcing iterates out of sharp overfitting minima into wide flat basins.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.6, -0.7,  0.4,  1.3, -0.8],
    [-2.4,  0.9, -0.5, -1.2,  0.5],
    [ 0.3,  0.2, -0.6,  0.6,  0.7],
    [ 0.8, -0.1,  0.1,  1.0, -0.4]
], dtype=np.float64)
w = np.array([0.5, -0.3, 0.4, -0.6, 0.2])
b, eta, B = 0.10, 0.25, 1
y = np.array([1.0, -1.0, 0.4, 0.3])

Hs = 0.5 * (X[:2].T @ X[:2])
Hf = 0.5 * (X[2:].T @ X[2:])
Ls, Lf = float(np.max(np.linalg.eigvalsh(Hs))), float(np.max(np.linalg.eigvalsh(Hf)))
G = (X @ w + b - y)[:, None] * X
sig2 = float(np.mean(np.sum((G - G.mean(axis=0))**2, axis=1)))
print(f"Sharp L={Ls:.4f}, 2/L={2/Ls:.4f} | Flat L={Lf:.4f}, 2/L={2/Lf:.4f}")
print(f"sigma^2={sig2:.4f}, D={eta*sig2/(2*B):.4f}, Escapes sharp? {eta > 2/Ls}")`,
      pythonExpectedOutput: `Sharp L=9.0880, 2/L=0.2201 | Flat L=1.0583, 2/L=1.8898
sigma^2=0.1591, D=0.0199, Escapes sharp? True`,
      recap: [
        'Sharp minima ($\\lambda_{\\max}$ large) have tiny stability windows $2/\\lambda_{\\max}$.',
        'SGD thermal noise $\\frac{\\eta}{2B}\\sigma^2$ acts as implicit regularization steering networks toward wide, flat optima.',
      ],
      traceEdges: [
        { from: 'd19t4-X-r0c0', to: 'd19t4-res-curv' },
        { from: 'd19t4-w1', to: 'd19t4-res-noise' },
        { from: 'd19t4-b', to: 'd19t4-res-noise' },
        { from: 'd19t4-y', to: 'd19t4-res-noise' },
        { from: 'd19t4-eta', to: 'd19t4-res-noise' },
        { from: 'd19t4-B', to: 'd19t4-res-noise' },
        { from: 'd19t4-term-sharp', to: 'd19t4-res-curv' },
        { from: 'd19t4-term-temp', to: 'd19t4-res-noise' },
        { from: 'd19t4-res-curv', to: 'd19t4-res-noise' },
      ],
    },
  ],
};
