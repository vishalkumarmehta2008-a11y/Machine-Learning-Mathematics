import type { DayModule } from '../types/notes';

export const day34Module: DayModule = {
  dayNumber: 34,
  title: 'Maximum A Posteriori (MAP) & Bayesian Priors',
  shortLabel: 'MAP & Bayesian Priors',
  mlApplication: 'Probabilistic Origin of Regularization & Small-Data Generalization',
  topics: [
    {
      id: 'd34t1',
      dayNumber: 34,
      topicNumber: 1,
      title: 'Bayesian Parameter Paradigm: Posterior ∝ Likelihood × Prior',
      subtitle: 'Updating Prior Beliefs P(θ) With Observed Data Likelihood P(D|θ) Normalized by Marginal Evidence P(D)',
      definition:
        'Unlike frequentist MLE—which treats parameters $\\theta$ as fixed unknowns shaped solely by observed data—the **Bayesian parameter paradigm** treats $\\theta$ itself as a random variable governed by a probability distribution. Via Bayes’ theorem, $p(\\theta\\mid\\mathcal{D}) = \\frac{p(\\mathcal{D}\\mid\\theta)\\,p(\\theta)}{p(\\mathcal{D})} \\propto \\text{Likelihood} \\times \\text{Prior}$: the prior encodes inductive biases before seeing data, while the likelihood re-weights plausible hypotheses.',
      roleInML:
        'Forms the backbone of Bayesian neural networks, LoRA/LLM uncertainty estimation, Bayesian optimization, and continual learning without catastrophic forgetting.',
      mathWorking: {
        mainFormulaLatex:
          'p(\\theta\\mid\\mathcal{D}) = \\frac{p(\\mathcal{D}\\mid\\theta)\\,p(\\theta)}{\\int p(\\mathcal{D}\\mid\\theta\')\\,p(\\theta\')\\,d\\theta\'} = \\frac{\\text{Likelihood} \\times \\text{Prior}}{\\text{Evidence } P(\\mathcal{D})}',
        clickableTerms: [
          { id: 'd34t1-term-unnorm', latex: '\\tilde{p}(\\theta) = p(\\mathcal{D}\\mid\\theta)\\,p(\\theta)', label: 'Unnormalized Joint Likelihood × Prior' },
          { id: 'd34t1-term-post', latex: 'p(\\theta\\mid\\mathcal{D}) = \\tilde{p}(\\theta)/P(\\mathcal{D})', label: 'Exact Normalized Posterior' },
        ],
        explanationSteps: [
          'Multiply Prior beliefs (Row 1) elementwise by Data Likelihoods (Row 2) to obtain {{d34t1-term-unnorm|unnormalized scores [0.0162, 0.1008, 0.2340, 0.0651, 0.0150]|Formula-Defined}}.',
          'Sum unnormalized scores to get Evidence $P(\\mathcal{D}) = 0.4311$ and normalize to yield {{d34t1-term-post|exact posterior mode θ₃ = 54.28%|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd34t1_bayes_posterior_3d',
        title: 'Bayesian Belief Updating: How Likelihood Sharpens & Shifts Prior Into Posterior',
        caption:
          'Sweep data strength α to interpolate from pure prior belief toward sharper likelihood-dominated posterior density.',
        is3D: false,
        controls: [
          { id: 'obsWeight', label: 'Likelihood Strength α', min: 0.2, max: 2.0, step: 0.2, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Discrete Bayesian Hypothesis Updating Across 5 Candidate Models',
        problemStatement:
          'Given $4 \\times 5$ hypothesis probability table $M$ (Row 1: Prior $P(\\theta_k)$ summing to 1; Row 2: Data Likelihood $P(\\mathcal{D}\\mid\\theta_k)$ across 5 parameter hypotheses; Rows 3–4: auxiliary context distributions), compute unnormalized products, Marginal Evidence $P(\\mathcal{D})$, and exact Posterior $P(\\theta_k\\mid\\mathcal{D})$.',
        matrices: [
          {
            id: 'd34t1-mat-M',
            symbol: 'M',
            label: 'Prior, Likelihood & Context Table M (4×5)',
            rowLabels: ['Prior P(θ)', 'Lik P(D|θ)', 'Alt Prior', 'Aux Ctx'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [0.09, 0.24, 0.36, 0.21, 0.10],
              [0.18, 0.42, 0.65, 0.31, 0.15],
              [0.72, 0.54, 0.38, 0.27, 0.19],
              [0.83, 0.61, 0.49, 0.28, 0.14],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd34t1-M',
          },
        ],
        givenValuesRich:
          'Prior vector {{d34t1-prior|P(θ) (Row 1, ∑=1)|User-Defined}}; Likelihood vector {{d34t1-lik|P(D|θ) (Row 2)|User-Defined}}.',
        steps: [
          {
            id: 'd34t1-s1',
            title: 'Compute Unnormalized Joint Probabilities P(θ_k) × P(D|θ_k) & Evidence P(D)',
            formulaRich: 'Multiply Row 1 by Row 2 elementwise and sum to compute $P(\\mathcal{D}) = \\sum_{k=1}^5 P(\\mathcal{D}\\mid\\theta_k)P(\\theta_k)$.',
            arithmeticRich:
              'Unnorm = [0.09×0.18, 0.24×0.42, 0.36×0.65, 0.21×0.31, 0.10×0.15] = [0.0162, 0.1008, 0.2340, 0.0651, 0.0150] | Evidence P(D) = 0.0162 + 0.1008 + 0.2340 + 0.0651 + 0.0150 = 0.4311.',
            resultId: 'd34t1-res-ev',
            resultDisplay: 'Evidence P(D) = 0.4311',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd34t1-s2',
            title: 'Normalize by Evidence to Obtain Exact Bayesian Posterior P(θ|D)',
            formulaRich: 'Divide unnormalized joint vector by $P(\\mathcal{D}) = 0.4311$ and identify $\\hat{\\theta}_{\\text{MAP}}$.',
            arithmeticRich:
              'Posterior P(θ|D) = [0.03758, 0.23382, 0.54280, 0.15101, 0.03479] (Sum = 1.00000 ✓) | Hypothesis θ₃ jumps from 36.0% prior to 54.28% posterior confidence!',
            resultId: 'd34t1-res-post',
            resultDisplay: 'Posterior Mode θ₃ = 54.28%',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Normalizing Prior × Likelihood by {{d34t1-res-ev|Evidence P(D) = 0.4311|Formula-Defined}} yields exact Bayesian belief {{d34t1-res-post|P(θ₃|D) = 0.54280|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

prior = np.array([0.09, 0.24, 0.36, 0.21, 0.10])
lik = np.array([0.18, 0.42, 0.65, 0.31, 0.15])
unnorm = prior * lik
evidence = float(np.sum(unnorm))
posterior = unnorm / evidence
print("Unnorm:", np.round(unnorm, 4), "Evidence:", round(evidence, 4))
print("Posterior:", np.round(posterior, 5), "MAP idx:", int(np.argmax(posterior)) + 1)`,
      pythonExpectedOutput: `Unnorm: [0.0162 0.1008 0.234  0.0651 0.015 ] Evidence: 0.4311
Posterior: [0.03758 0.23382 0.5428  0.15101 0.03479] MAP idx: 3`,
      recap: [
        'Bayesian updating multiplies Prior knowledge by Data Likelihood and divides by Evidence $P(\\mathcal{D})$.',
        'The denominator $P(\\mathcal{D})$ does not depend on $\\theta$, allowing point estimation (MAP) without evaluating intractable high-dimensional integrals.',
      ],
      traceEdges: [
        { from: 'd34t1-prior', to: 'd34t1-res-ev' },
        { from: 'd34t1-lik', to: 'd34t1-res-ev' },
        { from: 'd34t1-term-unnorm', to: 'd34t1-res-ev' },
        { from: 'd34t1-res-ev', to: 'd34t1-res-post' },
        { from: 'd34t1-term-post', to: 'd34t1-res-post' },
      ],
    },
    {
      id: 'd34t2',
      dayNumber: 34,
      topicNumber: 2,
      title: 'MAP Objective as Penalized Log-Likelihood: arg max [log p(D|θ) + log p(θ)]',
      subtitle: 'Dropping Normalization Evidence P(D) and Taking Logarithms Turns Posterior Mode Seeking Into Regularized Loss Minimization',
      definition:
        '**Maximum A Posteriori (MAP)** selects the single mode maximizing the posterior $p(\\theta\\mid\\mathcal{D})$. Because evidence $p(\\mathcal{D})$ is independent of $\\theta$ and $\\log(\\cdot)$ is strictly monotonic, $\\hat{\\theta}_{\\text{MAP}} = \\arg\\max_\\theta [\\log p(\\mathcal{D}\\mid\\theta) + \\log p(\\theta)] = \\arg\\min_\\theta [-\\log p(\\mathcal{D}\\mid\\theta) - \\log p(\\theta)]$. Every additive regularizer in ML is literally $-\\log p(\\theta)$!',
      roleInML:
        'Eliminates the intractable partition function $P(\\mathcal{D})$ when training deep networks—letting gradient descent optimize exact posterior modes via Data Loss + Prior Penalty.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{\\theta}_{\\text{MAP}} = \\arg\\max_{w}\\big[\\log p(y\\mid X, w) + \\log p(w)\\big],\\qquad \\nabla_w \\mathcal{L}_{\\text{MAP}} = \\frac{1}{\\sigma_y^2}X^T(Xw - y) + \\frac{1}{\\sigma_w^2}w',
        clickableTerms: [
          { id: 'd34t2-term-obj', latex: '\\ell_{\\text{MAP}} = \\log p(y\\mid X, w) + \\log p(w)', label: 'Unnormalized Log-Posterior Objective' },
          { id: 'd34t2-term-grad', latex: '\\nabla_w (-\\ell_{\\text{MAP}})', label: 'Penalized Negative Log-Posterior Gradient' },
        ],
        explanationSteps: [
          'Evaluate Gaussian residual log-likelihood term ($-1.55700$) and Gaussian log-prior penalty ($-0.22500$) for {{d34t2-term-obj|MAP objective −1.78200|Formula-Defined}}.',
          'Compute combined {{d34t2-term-grad|penalized NLL gradient [1.446, −4.728, 2.824, 0.622, −1.514]ᵀ|Formula-Defined}} pushing both residual error and weight norm downward.',
        ],
      },
      visual: {
        kind: 'd34t2_map_penalized_3d',
        title: 'Penalized Log-Likelihood Landscape: How Prior Log-Density Pulls Optimum Away From Unconstrained MLE',
        caption:
          'Vary prior precision (1/σ_w²) to observe the MAP optimum shrink smoothly from pure MLE toward the prior origin.',
        is3D: false,
        controls: [
          { id: 'priorVar', label: 'Prior Variance σ_w²', min: 0.25, max: 4.0, step: 0.25, defaultValue: 2.0 },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating Penalized Log-Likelihood & MAP Gradient for Bayesian Linear Regression',
        problemStatement:
          'Given $4 \\times 5$ design matrix $X$, target vector $y = [1.2, 0.8, -0.5, 1.5]^T$, weights $w = [0.6, -0.3, 0.5, 0.2, -0.4]^T$, observation noise $\\sigma_y^2 = 0.5$, and prior variance $\\sigma_w^2 = 2.0$, compute the unnormalized MAP log-posterior objective (up to constants) and negative MAP gradient $\\nabla_w(-\\ell_{\\text{MAP}})$.',
        matrices: [
          {
            id: 'd34t2-mat-X',
            symbol: 'X',
            label: 'Regression Feature Design Matrix X (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.3, -0.6, 0.8, 1.1, -0.4],
              [0.7, 1.5, -0.5, 0.9, 0.3],
              [-0.9, 0.4, 1.7, -0.3, 1.2],
              [1.6, -1.1, 0.2, 1.4, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd34t2-X',
          },
        ],
        givenValuesRich:
          'Targets {{d34t2-y|y = [1.2, 0.8, −0.5, 1.5]ᵀ|User-Defined}}; weights {{d34t2-w|w = [0.6, −0.3, 0.5, 0.2, −0.4]ᵀ|User-Defined}}; variances {{d34t2-vars|σ_y² = 0.5, σ_w² = 2.0|Constant}}.',
        steps: [
          {
            id: 'd34t2-s1',
            title: 'Evaluate Data Log-Likelihood and Prior Log-Density Quadratic Terms',
            formulaRich: 'Compute $Xw - y$, then sum $-\\frac{\\|Xw-y\\|_2^2}{2\\sigma_y^2}$ and $-\\frac{\\|w\\|_2^2}{2\\sigma_w^2}$.',
            arithmeticRich:
              'Xw = [1.74, −0.22, −0.35, 1.95]ᵀ | Residuals (Xw − y) = [+0.54, −1.02, +0.15, +0.45]ᵀ | SSE = 1.5570 | log p(D|w) term = −1.5570 / (2×0.5) = −1.55700 | ||w||² = 0.90 | log p(w) term = −0.90 / (2×2.0) = −0.22500 | MAP Log-Posterior = −1.55700 − 0.22500 = −1.78200.',
            resultId: 'd34t2-res-obj',
            resultDisplay: 'Log-Lik = −1.55700 | MAP Obj = −1.78200',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd34t2-s2',
            title: 'Compute Exact Penalized Negative Log-Posterior Gradient ∇_w(−ℓ_MAP)',
            formulaRich: 'Evaluate $\\frac{1}{0.5}X^T(Xw - y) + \\frac{1}{2.0}w$.',
            arithmeticRich:
              'Data grad 2 Xᵀr = [+1.146, −4.578, +2.574, +0.522, −1.314]ᵀ | Prior grad 0.5 w = [+0.300, −0.150, +0.250, +0.100, −0.200]ᵀ | Total ∇(−MAP) = [+1.446, −4.728, +2.824, +0.622, −1.514]ᵀ.',
            resultId: 'd34t2-res-grad',
            resultDisplay: '∇(−MAP) = [1.446, −4.728, 2.824, 0.622, −1.514]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Evaluating {{d34t2-res-obj|log-likelihood + log-prior = −1.78200|Formula-Defined}} yields gradient {{d34t2-res-grad|[1.446, −4.728, 2.824, 0.622, −1.514]ᵀ|Formula-Defined}} with zero evidence integral needed.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [1.3, -0.6, 0.8, 1.1, -0.4],
    [0.7, 1.5, -0.5, 0.9, 0.3],
    [-0.9, 0.4, 1.7, -0.3, 1.2],
    [1.6, -1.1, 0.2, 1.4, -0.7],
])
y = np.array([1.2, 0.8, -0.5, 1.5])
w = np.array([0.6, -0.3, 0.5, 0.2, -0.4])
sy2, sw2 = 0.5, 2.0

res = X @ w - y
ll_term = -0.5 * float(res @ res) / sy2
lp_term = -0.5 * float(w @ w) / sw2
grad = (X.T @ res) / sy2 + w / sw2
print(f"LL={ll_term:.5f} | LP={lp_term:.5f} | MAP={ll_term+lp_term:.5f}")
print("Grad:", np.round(grad, 3))`,
      pythonExpectedOutput: `LL=-1.55700 | LP=-0.22500 | MAP=-1.78200
Grad: [ 1.446 -4.728  2.824  0.622 -1.514]`,
      recap: [
        'Dropping normalizing constant $p(\\mathcal{D})$ leaves $\\arg\\max_\\theta[\\log p(\\mathcal{D}\\mid\\theta) + \\log p(\\theta)]$, making MAP computationally identical in cost to MLE.',
        'Every regularizer $R(\\theta)$ added to an ML loss corresponds mathematically to an implicit prior density $p(\\theta) \\propto \\exp(-R(\\theta))$.',
      ],
      traceEdges: [
        { from: 'd34t2-y', to: 'd34t2-res-obj' },
        { from: 'd34t2-w', to: 'd34t2-res-obj' },
        { from: 'd34t2-vars', to: 'd34t2-res-obj' },
        { from: 'd34t2-term-obj', to: 'd34t2-res-obj' },
        { from: 'd34t2-res-obj', to: 'd34t2-res-grad' },
        { from: 'd34t2-term-grad', to: 'd34t2-res-grad' },
      ],
    },
    {
      id: 'd34t3',
      dayNumber: 34,
      topicNumber: 3,
      title: 'Exact Equivalence: Gaussian Prior → L₂ Weight Decay; Laplace Prior → L₁ Lasso',
      subtitle: 'Deriving Ridge Shrinkage λ₂ = σₙ² / τ² and Sparse Soft-Thresholding λ₁ = σₙ² / b Directly From Prior Log-Densities',
      definition:
        'Choosing a zero-mean **Gaussian prior** $p(w_j) = \\mathcal{N}(0, \\tau^2)$ produces $-\\log p(w) = \\frac{\\|w\\|_2^2}{2\\tau^2} + \\text{const}$, which adds **Ridge / L₂ Weight Decay** ($\\lambda_2 = \\sigma_n^2 / \\tau^2$) that shrinks weights proportionally without zeroing them. Choosing a sharp-peaked **Laplace prior** $p(w_j) = \\frac{1}{2b}\\exp(-|w_j|/b)$ produces $-\\log p(w) = \\frac{\\|w\\|_1}{b} + \\text{const}$, deriving **L₁ Lasso** ($\\lambda_1 = \\sigma_n^2 / b$) that soft-thresholds small noisy weights identically to $0$.',
      roleInML:
        'Explains why `weight_decay` in AdamW corresponds to a Gaussian weight prior, while $L_1$ penalties enforce sparse pruning and interpretable feature selection.',
      mathWorking: {
        mainFormulaLatex:
          '-\\ln p_{\\text{Gauss}}(w) \\propto \\frac{\\lambda_2}{2}\\|w\\|_2^2,\\qquad -\\ln p_{\\text{Lap}}(w) \\propto \\lambda_1\\|w\\|_1,\\qquad \\text{prox}_{\\gamma\\lambda_1|\\cdot|}(w_j) = \\operatorname{sign}(w_j)\\max(0, |w_j| - \\gamma\\lambda_1)',
        clickableTerms: [
          { id: 'd34t3-term-l2', latex: '\\lambda_2 = \\frac{\\sigma_n^2}{\\tau^2},\\quad \\frac{w_j}{1 + \\gamma\\lambda_2}', label: 'Gaussian Prior → Proportional L₂ Decay' },
          { id: 'd34t3-term-l1', latex: '\\lambda_1 = \\frac{\\sigma_n^2}{b},\\quad \\operatorname{soft}(w_j, \\gamma\\lambda_1)', label: 'Laplace Prior → Sparse L₁ Soft-Threshold' },
        ],
        explanationSteps: [
          'Convert prior scales $\\tau = 0.50, b = 0.25$ (at $\\sigma_n^2 = 0.25$) into exact penalty weights $\\lambda_2 = 1.0, \\lambda_1 = 1.0$ yielding {{d34t3-term-l2|L₂ penalty 3.46000|Formula-Defined}} and {{d34t3-term-l1|L₁ penalty 4.80000|Formula-Defined}}.',
          'Apply proximal step $\\gamma = 0.20$: L₂ keeps small weight $w_4 = -0.12500 \\ne 0$ dense, whereas Laplace L₁ zeroes $w_4 \\to 0.00000$ cleanly.',
        ],
      },
      visual: {
        kind: 'd34t3_gaussian_laplace_priors_3d',
        title: 'Gaussian Bell (Smooth L₂ Shrinkage) vs. Laplace Cusp (Sparse L₁ Feature Selection)',
        caption:
          'Adjust proximal step γ to compare proportional Gaussian scaling against Laplace soft-thresholding zeroing small noisy coefficients.',
        is3D: false,
        controls: [
          { id: 'gammaProx', label: 'Proximal Threshold γλ', min: 0.05, max: 0.60, step: 0.05, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Equivalent Gaussian L₂ vs. Laplace L₁ Penalties & Proximal Updates',
        problemStatement:
          'Given $4 \\times 5$ model weight matrix $W$ (Row 1: parameter vector $w = [1.25, -0.85, 0.45, -0.15, 2.10]^T$; Rows 2–4: auxiliary layer tensors), noise variance $\\sigma_n^2 = 0.25$, Gaussian prior std $\\tau = 0.50$, and Laplace scale $b = 0.25$, derive $\\lambda_2, \\lambda_1$, compare penalty energies, and execute one proximal step ($\\gamma = 0.20$).',
        matrices: [
          {
            id: 'd34t3-mat-W',
            symbol: 'W',
            label: 'Layer Weight Vector & Auxiliary Tensors W (4×5)',
            rowLabels: ['Active w', 'Aux Layer 2', 'Aux Layer 3', 'Aux Layer 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.25, -0.85, 0.45, -0.15, 2.10],
              [0.95, -0.55, 0.32, -0.08, 1.75],
              [1.40, -1.05, 0.62, -0.24, 2.35],
              [-0.72, 0.38, 1.64, 0.88, -1.32],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd34t3-W',
          },
        ],
        givenValuesRich:
          'Noise & prior scales {{d34t3-scales|σ_n² = 0.25, τ = 0.50, b = 0.25|Constant}}; proximal step {{d34t3-gamma|γ = 0.20|User-Defined}}.',
        steps: [
          {
            id: 'd34t3-s1',
            title: 'Derive Exact λ₂, λ₁ Equivalents & Negative Log-Prior Penalty Energies',
            formulaRich: 'Set $\\lambda_2 = \\sigma_n^2/\\tau^2$, $\\lambda_1 = \\sigma_n^2/b$, and evaluate $\\frac{\\lambda_2}{2}\\|w\\|_2^2$ vs. $\\lambda_1\\|w\\|_1$.',
            arithmeticRich:
              'λ₂ = 0.25 / 0.50² = 1.00 | λ₁ = 0.25 / 0.25 = 1.00 | ||w||₂² = 1.25² + (−0.85)² + 0.45² + (−0.15)² + 2.10² = 6.9200 ⇒ L₂ penalty = 0.5 × 1.0 × 6.92 = 3.46000 | ||w||₁ = 1.25 + 0.85 + 0.45 + 0.15 + 2.10 = 4.80000 ⇒ L₁ penalty = 4.80000.',
            resultId: 'd34t3-res-pen',
            resultDisplay: 'L₂ Pen=3.46000 | L₁ Pen=4.80000 (λ=1.0)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd34t3-s2',
            title: 'Apply Proximal Step (γ = 0.20): Dense Shrinkage vs. Exact Zero Sparsity',
            formulaRich: 'Evaluate $w_{\\text{L2}} = w / (1 + \\gamma\\lambda_2)$ and $w_{\\text{L1}} = \\operatorname{sign}(w)\\max(0, |w| - \\gamma\\lambda_1)$.',
            arithmeticRich:
              'w_L2 = w / 1.20 = [1.04167, −0.70833, 0.37500, −0.12500, 1.75000]ᵀ (0 zeros—dense) | w_L1 = [1.05000, −0.65000, 0.25000, 0.00000, 1.90000]ᵀ (w₄ pruned identically to 0.00000! ✓).',
            resultId: 'd34t3-res-prox',
            resultDisplay: 'w_L2[3]=−0.12500 vs w_L1[3]=0.00000 (Sparse!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Gaussian priors yield {{d34t3-res-pen|quadratic L₂ energy 3.46000|Formula-Defined}}, while the Laplace prior cusp induces {{d34t3-res-prox|exact zero pruning at w₄ = 0.00000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

w = np.array([1.25, -0.85, 0.45, -0.15, 2.10])
sn2, tau, b, gamma = 0.25, 0.50, 0.25, 0.20
lam2, lam1 = sn2 / (tau ** 2), sn2 / b

pen_l2 = 0.5 * lam2 * float(w @ w)
pen_l1 = lam1 * float(np.sum(np.abs(w)))
w_l2 = w / (1.0 + gamma * lam2)
w_l1 = np.sign(w) * np.maximum(0.0, np.abs(w) - gamma * lam1)
print(f"L2 pen={pen_l2:.5f} | L1 pen={pen_l1:.5f}")
print("w_L2:", np.round(w_l2, 5))
print("w_L1:", np.round(w_l1, 5))`,
      pythonExpectedOutput: `L2 pen=3.46000 | L1 pen=4.80000
w_L2: [ 1.04167 -0.70833  0.375   -0.125    1.75   ]
w_L1: [ 1.05 -0.65  0.25  0.    1.9 ]`,
      recap: [
        'Gaussian weight priors map identically to $L_2$ weight decay ($\\lambda_2 = \\sigma_n^2/\\tau^2$).',
        'Laplace weight priors map identically to $L_1$ Lasso regularization ($\\lambda_1 = \\sigma_n^2/b$), whose sharp origin cusp forces small weights to exact zeros.',
      ],
      traceEdges: [
        { from: 'd34t3-scales', to: 'd34t3-res-pen' },
        { from: 'd34t3-term-l2', to: 'd34t3-res-pen' },
        { from: 'd34t3-term-l1', to: 'd34t3-res-pen' },
        { from: 'd34t3-gamma', to: 'd34t3-res-prox' },
        { from: 'd34t3-res-pen', to: 'd34t3-res-prox' },
      ],
    },
    {
      id: 'd34t4',
      dayNumber: 34,
      topicNumber: 4,
      title: 'Bernstein-von Mises Asymptotics: θ_MAP → θ_MLE as Dataset Size N → ∞',
      subtitle: 'Tracking Conjugate Posterior Variance Collapse (O(1/N)) and Prior Wash-Out Across Sample Scales N = 1, 5, 20, 100',
      definition:
        'Why do Bayesian MAP models and frequentist MLE converge when pre-training on internet-scale corpora? By the **Bernstein-von Mises theorem**, as dataset size $N \\to \\infty$, the likelihood precision grows linearly as $\\frac{N}{\\sigma_n^2}$ while the prior precision $\\frac{1}{\\sigma_0^2}$ stays fixed $O(1)$. Consequently, posterior variance shrinks as $O(1/N)$ and $\\hat{\\theta}_{\\text{MAP}}(N) \\to \\hat{\\theta}_{\\text{MLE}}$ asymptotically.',
      roleInML:
        'Explains why strong priors or heavy weight decay matter hugely in few-shot/small-data regimes ($N \\le 20$), yet barely shift final parameters in billion-token LLM pre-training.',
      mathWorking: {
        mainFormulaLatex:
          '\\sigma_N^2 = \\left(\\frac{1}{\\sigma_0^2} + \\frac{N}{\\sigma_n^2}\\right)^{-1},\\qquad \\mu_N = \\sigma_N^2\\left(\\frac{\\mu_0}{\\sigma_0^2} + \\frac{N\\bar{x}}{\\sigma_n^2}\\right) \\xrightarrow{N\\to\\infty} \\bar{x} = \\hat{\\theta}_{\\text{MLE}}',
        clickableTerms: [
          { id: 'd34t4-term-prec', latex: '\\sigma_N^2 = \\frac{\\sigma_n^2}{N + \\sigma_n^2/\\sigma_0^2}', label: 'Posterior Variance Collapse O(1/N)' },
          { id: 'd34t4-term-bvm', latex: '|\\mu_N - \\hat{\\theta}_{\\text{MLE}}| \\propto \\frac{1}{N}', label: 'Prior Wash-Out Gap Decay' },
        ],
        explanationSteps: [
          'Verify empirical mini-batch mean $\\bar{x} = 1.20000$ from Row 1 of sample table $X$, establishing the frequentist MLE target $\\hat{\\theta}_{\\text{MLE}} = 1.20$.',
          'Step conjugate Bayesian updating across $N \\in \\{1, 5, 20, 100\\}$ using {{d34t4-term-prec|precision-weighted variance|Formula-Defined}} to watch {{d34t4-term-bvm|MAP−MLE gap shrink 0.60000 → 0.01188|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd34t4_bvm_asymptotics_3d',
        title: '3D Bernstein-von Mises Asymptotics: Posterior Narrowing & Prior Wash-Out vs. Sample Size N',
        caption:
          'Sweep dataset size N from 1 to 100 to watch the posterior bell narrow as 1/√N and lock onto θ_MLE = 1.20.',
        is3D: true,
        controls: [
          { id: 'nSamples', label: 'Dataset Size N', min: 1, max: 100, step: 1, defaultValue: 20 },
        ],
      },
      example: {
        scenarioTitle: '4-Scale Conjugate Gaussian Trajectory From Small Data (N=1) to Asymptopia (N=100)',
        problemStatement:
          'Given $4 \\times 5$ observation shards $X$ (Row 1 mean $\\bar{x} = 1.20000$), weak prior $\\theta \\sim \\mathcal{N}(\\mu_0 = 0.0, \\sigma_0^2 = 1.0)$, and observation variance $\\sigma_n^2 = 1.0$, compute exact posterior mean $\\mu_N$ (which equals $\\theta_{\\text{MAP}}$) and posterior variance $\\sigma_N^2$ across $N = 1, 5, 20, 100$ assuming fixed sample mean $\\bar{x} = 1.20$.',
        matrices: [
          {
            id: 'd34t4-mat-X',
            symbol: 'X',
            label: 'Observed Data Shards Matrix X (4×5)',
            rowLabels: ['Shard 1 (x̄=1.20)', 'Shard 2', 'Shard 3', 'Shard 4'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [1.42, 0.78, 1.54, 1.16, 1.10],
              [0.91, -0.37, 1.28, 0.64, -0.82],
              [1.65, 0.49, -0.19, 1.53, 0.14],
              [1.18, -0.63, 0.86, 0.25, -0.46],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd34t4-X',
          },
        ],
        givenValuesRich:
          'Gaussian prior {{d34t4-prior|μ₀ = 0.0, σ₀² = 1.0|Constant}}; noise variance {{d34t4-noise|σ_n² = 1.0|User-Defined}}.',
        steps: [
          {
            id: 'd34t4-s0',
            title: 'Verify Frequentist MLE Baseline From Observed Shard 1',
            formulaRich: 'Average Row 1 of $X$ to verify $\\hat{\\theta}_{\\text{MLE}} = \\bar{x} = \\frac{1}{5}\\sum_{i=1}^5 x_i$.',
            arithmeticRich:
              'x̄ = (1.42 + 0.78 + 1.54 + 1.16 + 1.10) / 5 = 6.00 / 5 = 1.20000 | At N = 0 (prior alone): μ₀ = 0.00000, gap |θ_MLE − μ₀| = 1.20000.',
            resultId: 'd34t4-res-mle',
            resultDisplay: 'θ_MLE = x̄ = 1.20000',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'One-Shot Regime (N = 1): Prior & Data Split Belief 50/50',
            rewrittenFormulaLatex:
              '\\sigma_1^2 = (1 + 1)^{-1} = 0.50000,\\quad \\mu_1 = 0.50000\\,(0 + 1\\cdot 1.20)',
            steps: [
              {
                id: 'd34t4-e1',
                title: 'N = 1 Posterior',
                formulaRich: 'Compute $\\sigma_1^2$ and $\\mu_1$ for single observation.',
                arithmeticRich:
                  'σ₁² = 0.50000 | θ_MAP(N=1) = 0.60000 (50% regularized toward prior 0!) | Gap to MLE = 0.60000.',
                resultId: 'd34t4-res-e1',
                resultDisplay: 'N=1: MAP=0.60000 | σ²=0.50000 | Gap=0.600',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Few-Shot Regime (N = 5): Likelihood Precision Overtakes Prior',
            rewrittenFormulaLatex:
              '\\sigma_5^2 = (1 + 5)^{-1} = 0.16667,\\quad \\mu_5 = \\tfrac{5}{6}\\,(1.20)',
            steps: [
              {
                id: 'd34t4-e2',
                title: 'N = 5 Posterior',
                formulaRich: 'Evaluate precision ratio $5/(1+5) = 83.3\\%$ weight on data.',
                arithmeticRich:
                  'σ₅² = 0.16667 | θ_MAP(N=5) = 1.00000 | Gap shrinks to 0.20000.',
                resultId: 'd34t4-res-e2',
                resultDisplay: 'N=5: MAP=1.00000 | σ²=0.16667 | Gap=0.200',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Medium Dataset (N = 20): Prior Shrinks Below 5% Influence',
            rewrittenFormulaLatex:
              '\\sigma_{20}^2 = (1 + 20)^{-1} = 0.04762,\\quad \\mu_{20} = \\tfrac{20}{21}\\,(1.20)',
            steps: [
              {
                id: 'd34t4-e3',
                title: 'N = 20 Posterior',
                formulaRich: 'Watch posterior variance compress by $21\\times$.',
                arithmeticRich:
                  'σ₂₀² = 0.04762 | θ_MAP(N=20) = 1.14286 | Gap = 0.05714.',
                resultId: 'd34t4-res-e3',
                resultDisplay: 'N=20: MAP=1.14286 | σ²=0.04762 | Gap=0.057',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Asymptotic Regime (N = 100): Posterior Spikes Onto θ_MLE',
            rewrittenFormulaLatex:
              '\\sigma_{100}^2 = (1 + 100)^{-1} = 0.00990,\\quad \\mu_{100} = \\tfrac{100}{101}\\,(1.20)',
            steps: [
              {
                id: 'd34t4-e4',
                title: 'N = 100 Posterior',
                formulaRich: 'Verify $99.01\\%$ data dominance and vanishing gap.',
                arithmeticRich:
                  'σ₁₀₀² = 0.00990 (101× narrower than prior!) | θ_MAP(N=100) = 1.18812 | Gap = 0.01188 → 0 (Asymptotic Convergence to MLE ✓).',
                resultId: 'd34t4-res-e4',
                resultDisplay: 'N=100: MAP=1.18812 | σ²=0.00990 | Gap=0.012',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting from heavy small-data shrinkage at {{d34t4-res-e1|N=1 (MAP = 0.60000)|Formula-Defined}}, growing likelihood precision drives {{d34t4-res-e4|MAP(N=100) = 1.18812 → θ_MLE = 1.20|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x_shard = np.array([1.42, 0.78, 1.54, 1.16, 1.10])
x_bar = float(np.mean(x_shard))
mu0, s02, sn2 = 0.0, 1.0, 1.0

for N in [1, 5, 20, 100]:
    var_post = 1.0 / (1.0 / s02 + N / sn2)
    mu_post = var_post * (mu0 / s02 + N * x_bar / sn2)
    print(f"N={N:3d}: MAP={mu_post:.5f} | var={var_post:.5f} | gap={abs(x_bar - mu_post):.5f}")`,
      pythonExpectedOutput: `N=  1: MAP=0.60000 | var=0.50000 | gap=0.60000
N=  5: MAP=1.00000 | var=0.16667 | gap=0.20000
N= 20: MAP=1.14286 | var=0.04762 | gap=0.05714
N=100: MAP=1.18812 | var=0.00990 | gap=0.01188`,
      recap: [
        'Bayesian priors act as crucial guardrails when $N$ is small, shrinking variance and pulling estimates away from noisy small-sample spikes.',
        'By Bernstein-von Mises, as $N \\to \\infty$, likelihood precision $N/\\sigma_n^2$ overwhelms any fixed prior and $\\theta_{\\text{MAP}} \\to \\theta_{\\text{MLE}}$.',
      ],
      traceEdges: [
        { from: 'd34t4-res-mle', to: 'd34t4-res-e1' },
        { from: 'd34t4-prior', to: 'd34t4-res-e1' },
        { from: 'd34t4-noise', to: 'd34t4-res-e1' },
        { from: 'd34t4-term-prec', to: 'd34t4-res-e1' },
        { from: 'd34t4-res-e1', to: 'd34t4-res-e2' },
        { from: 'd34t4-res-e2', to: 'd34t4-res-e3' },
        { from: 'd34t4-res-e3', to: 'd34t4-res-e4' },
        { from: 'd34t4-term-bvm', to: 'd34t4-res-e4' },
      ],
    },
  ],
};
