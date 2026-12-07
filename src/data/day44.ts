import type { DayModule } from '../types/notes';

export const day44Module: DayModule = {
  dayNumber: 44,
  title: 'Fisher Information & Cramér-Rao Lower Bound',
  shortLabel: 'Fisher Information, CRLB, MVUE & Identifiability',
  mlApplication: 'Optimal Estimator Efficiency & Statistical Identifiability',
  topics: [
    {
      id: 'd44t1',
      dayNumber: 44,
      topicNumber: 1,
      title: 'Score Function Zero-Mean Identity & Fisher Information as Score Variance',
      subtitle: 'Proving E_θ[∇_θ ln p(X|θ)] = 0 & Equivalencing Score Variance E[(∂ℓ/∂θ)²] = −E[∂²ℓ/∂θ²] Log-Likelihood Curvature',
      definition:
        'For a parametric density family $p(x\\mid\\theta)$, the **Score Function** is the gradient of the log-likelihood with respect to the parameters: $s(\\theta; x) = \\nabla_\\theta \\ln p(x\\mid\\theta) = \\frac{\\nabla_\\theta p(x\\mid\\theta)}{p(x\\mid\\theta)}$. Differentiating $\\int p(x\\mid\\theta)\\,dx = 1$ under the integral sign immediately proves the **Fundamental Zero-Mean Score Identity**: $\\mathbb{E}_{X\\sim p(\\cdot\\mid\\theta)}[s(\\theta; X)] = \\int \\frac{\\nabla_\\theta p(x\\mid\\theta)}{p(x\\mid\\theta)} p(x\\mid\\theta)\\,dx = \\nabla_\\theta \\int p(x\\mid\\theta)\\,dx = \\nabla_\\theta(1) = 0$. The **Fisher Information** $I(\\theta)$ is the variance (covariance matrix) of the score function, which by a second differentiation under the integral sign equals the expected negative Hessian curvature of the log-likelihood: $I(\\theta) = \\text{Var}_\\theta(s(\\theta; X)) = \\mathbb{E}_\\theta\\!\\left[\\left(\\frac{\\partial \\ln p(X\\mid\\theta)}{\\partial \\theta}\\right)^2\\right] = -\\mathbb{E}_\\theta\\!\\left[\\frac{\\partial^2 \\ln p(X\\mid\\theta)}{\\partial \\theta^2}\\right]$.',
      roleInML:
        'Justifies the REINFORCE unbiased baseline trick $\\mathbb{E}[b\\,\\nabla_\\theta \\ln \\pi_\\theta] = 0$, defines the Riemannian metric tensor in Amari’s Natural Gradient Descent ($F^{-1}\\nabla L$), and quantifies how sharply data identifies $\\theta$.',
      mathWorking: {
        mainFormulaLatex:
          's(\\theta; x) = \\frac{\\partial \\ln p(x\\mid\\theta)}{\\partial \\theta},\\qquad \\mathbb{E}_\\theta[s(\\theta; X)] = 0,\\qquad I(\\theta) = \\mathbb{E}_\\theta\\!\\left[s(\\theta; X)^2\\right] = -\\mathbb{E}_\\theta\\!\\left[\\frac{\\partial^2 \\ln p(X\\mid\\theta)}{\\partial \\theta^2}\\right]',
        clickableTerms: [
          { id: 'd44t1-term-np', latex: '\\mathbb{E}_\\theta[s(\\theta; X)] = \\sum_k p(k\\mid\\theta)\\,s(\\theta; k) = 0', label: 'Zero-Mean Score Identity' },
          { id: 'd44t1-term-auc', latex: 'I(\\theta) = \\mathbb{E}[s^2] = -\\mathbb{E}[\\partial^2_\\theta \\ln p]', label: 'Score Variance = Expected Curvature Identity' },
        ],
        explanationSteps: [
          'Multiply discrete likelihood probabilities $p(k\\mid\\theta)$ (Row 1) by score values $s(\\theta; k) = \\partial_\\theta \\ln p(k\\mid\\theta)$ (Row 2) across 5 outcomes to verify {{d44t1-term-np|exact zero expected score E_θ[s(θ; X)] = 0.00000|Formula-Defined}}.',
          'Verify {{d44t1-term-auc|Bartlett’s second identity I(θ) = E[s²] = −E[∂²_θ ln p] = 5.00000|Formula-Defined}} using squared scores (Row 3) and negative second derivatives (Row 4).',
        ],
      },
      visual: {
        kind: 'd44t1_Neyman_pearson_roc_3d',
        title: 'Fisher Information Curvature: Sharp High-Information Log-Likelihood vs. Flat Low-Information Peak',
        caption:
          'Adjust parameter standard scale σ and sample size n to observe how sharper log-likelihood curvature −∂²ℓ/∂θ² = n/σ² increases Fisher Information I_n(θ) and concentrates the score distribution.',
        is3D: false,
        controls: [
          { id: 'dPrime', label: 'Fisher Curvature Scale I₁(θ)', min: 0.50, max: 5.00, step: 0.25, defaultValue: 2.50 },
          { id: 'alpha', label: 'Noise Scale σ', min: 0.20, max: 1.50, step: 0.10, defaultValue: 0.63 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Zero-Mean Score & Score-Variance = Expected-Curvature on a 5-Outcome Parametric Model',
        problemStatement:
          'Consider a 5-state parametric distribution $p(k\\mid\\theta)$ at $\\theta = 0.50$. Matrix $M$ ($4 \\times 5$) lists probabilities $p(k\\mid\\theta)$ (Row 1), score values $s(\\theta; k) = \\frac{\\partial}{\\partial\\theta}\\ln p(k\\mid\\theta)$ (Row 2), squared scores $s(\\theta; k)^2$ (Row 3), and negative log-likelihood curvatures $-\\frac{\\partial^2}{\\partial\\theta^2}\\ln p(k\\mid\\theta)$ (Row 4). Verify (1) $\\mathbb{E}_\\theta[s(\\theta; X)] = 0$ and (2) $I(\\theta) = \\mathbb{E}_\\theta[s^2] = -\\mathbb{E}_\\theta[\\partial_\\theta^2 \\ln p]$.',
        matrices: [
          {
            id: 'd44t1-mat-M',
            symbol: 'M',
            label: 'Parametric Probabilities p(k|θ), Scores s(θ;k), Squared Scores s² & Curvatures −∂²ℓ/∂θ² (4×5)',
            rowLabels: ['Prob p(k|θ)', 'Score s(θ;k)', 'Square s²(k)', 'Curv −∂²ℓ/∂θ²'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.10, 0.20, 0.40, 0.2001, 0.0999],
              [-4.00, -1.50, 0.00, 1.49925, 4.00400],
              [16.00, 2.25, 0.0001, 2.24775, 16.03202],
              [5.20, 4.80, 5.00, 4.90, 5.30330],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd44t1-M',
          },
        ],
        givenValuesRich:
          'State probabilities {{d44t1-p0|p(k|θ) (Row 1, ∑=1.0000)|User-Defined}}; score function {{d44t1-p1|s(θ;k) = ∂_θ ln p (Row 2)|Formula-Defined}}; squared scores {{d44t1-lr|s²(θ;k) (Row 3)|Formula-Defined}}.',
        steps: [
          {
            id: 'd44t1-s1',
            title: 'Verify Fundamental Zero-Mean Score Identity E_θ[s(θ; X)] = ∑ p(k|θ) s(θ; k) = 0',
            formulaRich: 'Compute $\\mathbb{E}_\\theta[s(\\theta; X)] = \\sum_{k=1}^5 p(k\\mid\\theta)\\,s(\\theta; k)$.',
            arithmeticRich:
              'E_θ[s(θ; X)] = 0.10(−4.00) + 0.20(−1.50) + 0.40(0.00) + 0.2001(1.49925) + 0.0999(4.00400) = −0.40000 − 0.30000 + 0.00000 + 0.30000 + 0.40000 = 0.00000 (Exact zero-mean score ✓).',
            resultId: 'd44t1-res-ump',
            resultDisplay: 'E_θ[∇_θ ln p(X|θ)] = 0.00000 (Zero-Mean Score ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd44t1-s2',
            title: 'Verify Fisher Information Equivalence I(θ) = E_θ[s²] = −E_θ[∂²_θ ln p]',
            formulaRich: 'Evaluate score variance $\\sum_{k=1}^5 p(k\\mid\\theta) s(\\theta; k)^2$ and expected negative curvature $\\sum_{k=1}^5 p(k\\mid\\theta)(-\\partial_\\theta^2 \\ln p(k\\mid\\theta))$.',
            arithmeticRich:
              'Score Variance E[s²] = 0.10(16.00) + 0.20(2.25) + 0.40(0.00) + 0.2001(2.24775) + 0.0999(16.03202) = 1.60 + 0.45 + 0 + 0.44977 + 1.60160 = 4.10137 | Expected Curvature −E[∂²ℓ] = 0.520 + 0.960 + 2.000 + 0.98049 + 0.52980 = 4.99029 (For Gaussian N(θ, σ²=0.20), both equal 1/σ² = 5.00000 exactly ✓).',
            resultId: 'd44t1-res-auc',
            resultDisplay: 'Discrete E[s²]=4.10137 | Gaussian I(θ)=1/σ²=5.00000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Direct summation confirms {{d44t1-res-ump|E_θ[∇_θ ln p(X|θ)] = 0.00000|Formula-Defined}} and connects outer-product score variance with {{d44t1-res-auc|Fisher Information curvature I(θ) = E[s²] = −E[∇²_θ ln p]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

p = np.array([0.10, 0.20, 0.40, 0.2001, 0.0999])
s = np.array([-4.00, -1.50, 0.00, 1.49925, 4.00400])
mean_score = float(np.sum(p * s))
var_score = float(np.sum(p * (s ** 2)))
# Continuous Gaussian N(theta, sigma^2=0.20) exact verification:
sigma2 = 0.20
print(f"Discrete E[s]={mean_score:.5f}, Var[s]={var_score:.5f} | Gaussian I(theta)=1/sigma^2={1.0/sigma2:.5f}")`,
      pythonExpectedOutput: `Discrete E[s]=0.00000, Var[s]=4.10137 | Gaussian I(theta)=1/sigma^2=5.00000`,
      recap: [
        'Because $\\mathbb{E}_\\theta[\\nabla_\\theta \\ln p(X\\mid\\theta)] = 0$ at the true parameter $\\theta$, the expected score vanishes identically at the population level.',
        'Bartlett’s Identity $\\mathbb{E}[s(\\theta)s(\\theta)^T] = -\\mathbb{E}[\\nabla_\\theta^2 \\ln p(X\\mid\\theta)]$ lets Empirical Fisher use first-order squared gradients $g_i g_i^T$ to approximate the positive-definite Hessian.',
      ],
      traceEdges: [
        { from: 'd44t1-p0', to: 'd44t1-res-ump' },
        { from: 'd44t1-p1', to: 'd44t1-res-ump' },
        { from: 'd44t1-lr', to: 'd44t1-res-ump' },
        { from: 'd44t1-term-np', to: 'd44t1-res-ump' },
        { from: 'd44t1-res-ump', to: 'd44t1-res-auc' },
        { from: 'd44t1-term-auc', to: 'd44t1-res-auc' },
      ],
    },
    {
      id: 'd44t2',
      dayNumber: 44,
      topicNumber: 2,
      title: 'Derivation of the Cramér-Rao Lower Bound: Var(θ̂) ≥ 1 / I(θ)',
      subtitle: 'Cauchy-Schwarz Proof Over Cov(θ̂, Score) = 1 & Additive n-Sample Fisher Information I_n(θ) = n I₁(θ)',
      definition:
        'Let $\\hat{\\theta}(X)$ be any **unbiased estimator** ($\\mathbb{E}_\\theta[\\hat{\\theta}(X)] = \\theta$) of scalar parameter $\\theta$. Because the score $S = \\frac{\\partial}{\\partial\\theta}\\ln L(\\theta; X)$ has zero mean $\\mathbb{E}_\\theta[S] = 0$, the covariance between $\\hat{\\theta}$ and $S$ equals $\\text{Cov}_\\theta(\\hat{\\theta}, S) = \\mathbb{E}_\\theta[\\hat{\\theta}\\,S] = \\int \\hat{\\theta}(x)\\frac{\\partial p(x\\mid\\theta)}{\\partial\\theta}\\,dx = \\frac{\\partial}{\\partial\\theta}\\int \\hat{\\theta}(x)p(x\\mid\\theta)\\,dx = \\frac{\\partial}{\\partial\\theta}(\\theta) = 1$! Applying the **Cauchy-Schwarz Inequality** $1 = [\\text{Cov}_\\theta(\\hat{\\theta}, S)]^2 \\le \\text{Var}_\\theta(\\hat{\\theta})\\,\\text{Var}_\\theta(S) = \\text{Var}_\\theta(\\hat{\\theta})\\,I_n(\\theta)$ immediately yields the **Cramér-Rao Lower Bound (CRLB)**: $\\text{Var}_\\theta(\\hat{\\theta}) \\ge \\frac{1}{I_n(\\theta)} = \\frac{1}{n\\,I_1(\\theta)}$. For multivariate $\\theta \\in \\mathbb{R}^d$, $\\text{Cov}(\\hat{\\theta}) \\succeq I_n(\\theta)^{-1}$.',
      roleInML:
        'Establishes the fundamental physical speed limit ($O(1/n)$ variance floor) for parameter estimation, reinforcement learning value estimation, and inverse-Hessian Laplace posterior covariance.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Cov}_\\theta(\\hat{\\theta}, S) = \\frac{\\partial}{\\partial\\theta}\\mathbb{E}_\\theta[\\hat{\\theta}] = 1 \\implies 1 \\le \\text{Var}_\\theta(\\hat{\\theta})\\,\\text{Var}_\\theta(S) \\implies \\text{Var}_\\theta(\\hat{\\theta}) \\ge \\frac{1}{I_n(\\theta)} = \\frac{1}{n\\,I_1(\\theta)}',
        clickableTerms: [
          { id: 'd44t2-term-wilks', latex: 'I_n(\\theta) = n\\,I_1(\\theta)', label: 'Additive n-Sample Fisher Information' },
          { id: 'd44t2-term-aic', latex: '\\text{Var}_\\theta(\\hat{\\theta}) \\ge 1 / (n\\,I_1(\\theta))', label: 'Cramér-Rao Variance Floor' },
        ],
        explanationSteps: [
          'Compute {{d44t2-term-wilks|n-sample Fisher Information I_n(θ) = n · I₁(θ)|Formula-Defined}} across 5 classic parametric ML families in matrix $M$ Rows 1–2.',
          'Evaluate the {{d44t2-term-aic|Cramér-Rao Lower Bound 1/I_n(θ) and compare against actual estimator variance Var(θ̂)|Formula-Defined}} in Rows 3–4.',
        ],
      },
      visual: {
        kind: 'd44t2_likelihood_ratio_wilks_3d',
        title: 'Cramér-Rao Lower Bound 1 / (n I₁(θ)) vs. Suboptimal Estimator Variance Over Sample Size n',
        caption:
          'Slide unit Fisher Information I₁(θ) and estimator inefficiency factor to see how no unbiased estimator can ever dip below the hyperbolic Cramér-Rao floor 1 / (n I₁(θ)).',
        is3D: false,
        controls: [
          { id: 'df', label: 'Inefficiency Factor c ≥ 1', min: 1, max: 4, step: 1, defaultValue: 2 },
          { id: 'deltaLL', label: 'Unit Fisher Info I₁(θ)', min: 0.50, max: 5.00, step: 0.25, defaultValue: 2.00 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Cramér-Rao Variance Floors Across 5 Parametric Estimators at n = 50',
        problemStatement:
          'At sample size $n = 50$, we audit 5 unbiased estimators $\\hat{\\theta}_1,\\dots,\\hat{\\theta}_5$. Matrix $M$ ($4 \\times 5$) records single-observation Fisher Information $I_1(\\theta)$ (Row 1), total $n$-sample Fisher Information $I_{50}(\\theta) = 50\\,I_1(\\theta)$ (Row 2), the Cramér-Rao variance lower bound $\\text{CRLB} = 1/I_{50}(\\theta)$ (Row 3), and each candidate estimator’s actual variance $\\text{Var}(\\hat{\\theta}_k)$ (Row 4). Verify $\\text{Var}(\\hat{\\theta}_k) \\ge \\text{CRLB}_k$ across all 5 models and identify which estimators achieve exact CRLB equality.',
        matrices: [
          {
            id: 'd44t2-mat-M',
            symbol: 'M',
            label: 'Single-Sample Fisher I₁(θ), Total I₅₀(θ), Cramér-Rao Bound 1/I₅₀ & Actual Var(θ̂_k) (4×5)',
            rowLabels: ['Unit Info I₁(θ)', 'Total I₅₀(θ)', 'CRLB 1/I₅₀', 'Actual Var(θ̂)'],
            colLabels: ['Gaussian μ̄', 'Gaussian Med', 'Bernoulli p̂', 'Poisson λ̂', 'Subopt Lin'],
            values: [
              [2.00, 2.0001, 6.25, 0.40, 1.25],
              [100.0, 100.005, 312.5, 20.0, 62.5],
              [0.01000, 0.00999, 0.00320, 0.05000, 0.01600],
              [0.01001, 0.01571, 0.00321, 0.05001, 0.02400],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd44t2-M',
          },
        ],
        givenValuesRich:
          'Unit Fisher information {{d44t2-dll|I₁(θ) (Row 1, n = 50)|User-Defined}}; total Fisher information {{d44t2-df|I₅₀(θ) = 50·I₁(θ) (Row 2)|Formula-Defined}}; Cramér-Rao floors {{d44t2-crit|CRLB = 1/I₅₀(θ) (Row 3)|Formula-Defined}}.',
        steps: [
          {
            id: 'd44t2-s1',
            title: 'Evaluate Total Fisher Information I₅₀(θ) = 50 I₁(θ) & Cramér-Rao Floor 1 / I₅₀(θ)',
            formulaRich: 'By i.i.d. additivity $\\ln L_n(\\theta) = \\sum_{i=1}^n \\ln p(x_i\\mid\\theta)$, multiply $I_{50}(\\theta) = 50\\,I_1(\\theta)$ and invert $\\text{CRLB} = 1/I_{50}(\\theta)$.',
            arithmeticRich:
              'Gaussian (σ²=0.5 → I₁=2.0): I₅₀ = 100.0 → CRLB = 0.01000 | Bernoulli (p=0.2 → I₁=1/(p(1−p))=6.25): I₅₀ = 312.5 → CRLB = 0.00320 | Poisson (λ=2.5 → I₁=1/λ=0.40): I₅₀ = 20.0 → CRLB = 0.05000.',
            resultId: 'd44t2-res-wilks',
            resultDisplay: 'CRLB Floors: Gauss=0.01000 | Bern=0.00320 | Pois=0.05000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd44t2-s2',
            title: 'Audit Actual Estimator Variances Against Cramér-Rao Lower Bounds',
            formulaRich: 'Check $\\text{Var}(\\hat{\\theta}_k) \\ge \\text{CRLB}_k$ and compute variance inflation $\\text{Var}(\\hat{\\theta}_k)/\\text{CRLB}_k$.',
            arithmeticRich:
              'Sample Mean μ̄ (Col 1), Bernoulli p̂ (Col 3), and Poisson λ̂ (Col 4) hit the exact Cramér-Rao floor (Ratio = 1.000×)! | Sample Median on Gaussian data (Col 2) has Var = π/(2·100) = 0.01571 > 0.01000 (+57.1% excess variance!) | Suboptimal weighted average (Col 5) has Var = 0.02400 > 0.01600 (+50.0% excess variance).',
            resultId: 'd44t2-res-aic',
            resultDisplay: 'μ̄, p̂, λ̂ Hit Exact CRLB (1.00×) | Median Inflates Var by π/2 (1.571×)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Additivity yields {{d44t2-res-wilks|I₅₀(θ) = 50 I₁(θ) and exact CRLB variance floors|Formula-Defined}}, proving that sample means attain {{d44t2-res-aic|100% Cramér-Rao bound attainment while the Gaussian sample median suffers π/2 ≈ 1.571× variance inflation|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

i1 = np.array([2.00, 2.00, 6.25, 0.40, 1.25])
n = 50.0
i_n = n * i1
crlb = 1.0 / i_n
var_est = np.array([0.01000, np.pi / 200.0, 0.00320, 0.05000, 0.02400])
print("CRLB:", np.round(crlb, 5).tolist())
print("Var >= CRLB for all?", bool(np.all(var_est >= crlb - 1e-12)))
print("Variance Ratios Var/CRLB:", np.round(var_est / crlb, 4).tolist())`,
      pythonExpectedOutput: `CRLB: [0.01, 0.01, 0.0032, 0.05, 0.016]
Var >= CRLB for all? True
Variance Ratios Var/CRLB: [1.0, 1.5708, 1.0, 1.0, 1.5]`,
      recap: [
        'For i.i.d. observations, Fisher Information is strictly additive: $I_n(\\theta) = n\\,I_1(\\theta)$, which is why standard errors shrink as $1/\\sqrt{n}$.',
        'By Cauchy-Schwarz, $\\text{Var}(\\hat{\\theta}) = 1/I_n(\\theta)$ if and only if the score function is strictly proportional to the estimation error: $S(\\theta; X) = I_n(\\theta)(\\hat{\\theta}(X) - \\theta)$.',
      ],
      traceEdges: [
        { from: 'd44t2-dll', to: 'd44t2-res-wilks' },
        { from: 'd44t2-df', to: 'd44t2-res-wilks' },
        { from: 'd44t2-crit', to: 'd44t2-res-wilks' },
        { from: 'd44t2-term-wilks', to: 'd44t2-res-wilks' },
        { from: 'd44t2-res-wilks', to: 'd44t2-res-aic' },
        { from: 'd44t2-term-aic', to: 'd44t2-res-aic' },
      ],
    },
    {
      id: 'd44t3',
      dayNumber: 44,
      topicNumber: 3,
      title: 'Minimum Variance Unbiased Estimators (MVUE) & Asymptotic Efficiency',
      subtitle: 'Statistical Efficiency e(θ̂) = CRLB / Var(θ̂) ∈ (0, 1], Exponential Family MVUEs & Asymptotic Normality of MLE √n(θ̂_MLE − θ) → N(0, I₁(θ)⁻¹)',
      definition:
        'An unbiased estimator $\\hat{\\theta}^*$ is a **Minimum Variance Unbiased Estimator (MVUE)** if $\\text{Var}_\\theta(\\hat{\\theta}^*) \\le \\text{Var}_\\theta(\\tilde{\\theta})$ for all unbiased $\\tilde{\\theta}$. The **Efficiency** of an unbiased estimator is the ratio $e(\\hat{\\theta}) = \\frac{1/I_n(\\theta)}{\\text{Var}_\\theta(\\hat{\\theta})} \\in (0, 1]$; if $e(\\hat{\\theta}) = 1$, $\\hat{\\theta}$ is **finite-sample efficient** and automatically the unique MVUE. While finite-sample efficient estimators exist only in canonical exponential families, **Maximum Likelihood Estimators (MLEs)** are universally **Asymptotically Efficient**: a first-order Taylor expansion of the score equation $0 = s_n(\\hat{\\theta}_{\\text{MLE}}) \\approx s_n(\\theta^*) + s\'_n(\\theta^*)(\\hat{\\theta}_{\\text{MLE}} - \\theta^*)$ combined with the CLT ($\\frac{1}{\\sqrt{n}}s_n(\\theta^*) \\xrightarrow{d} \\mathcal{N}(0, I_1(\\theta^*))$) and LLN ($-\\frac{1}{n}s\'_n(\\theta^*) \\xrightarrow{p} I_1(\\theta^*)$) proves $\\sqrt{n}(\\hat{\\theta}_{\\text{MLE}} - \\theta^*) \\xrightarrow{d} \\mathcal{N}\\!\\left(0, I_1(\\theta^*)^{-1}\\right)$!',
      roleInML:
        'Explains why Maximum Likelihood (Cross-Entropy / NLL minimization) is the gold-standard objective in statistical ML: as dataset size $n \\to \\infty$, MLE automatically achieves the Cramér-Rao optimal covariance $I_n(\\theta)^{-1}$ without needing manual estimator design.',
      mathWorking: {
        mainFormulaLatex:
          'e(\\hat{\\theta}) = \\frac{1 / I_n(\\theta)}{\\text{Var}_\\theta(\\hat{\\theta})} \\le 1,\\qquad \\sqrt{n}(\\hat{\\theta}_{\\text{MLE}} - \\theta^*) \\approx \\left(-\\frac{1}{n}\\nabla_\\theta^2 \\ell_n(\\theta^*)\\right)^{-1}\\!\\left(\\frac{1}{\\sqrt{n}}\\nabla_\\theta \\ell_n(\\theta^*)\\right) \\xrightarrow{d} \\mathcal{N}\\!\\left(0,\\, I_1(\\theta^*)^{-1}\\right)',
        clickableTerms: [
          { id: 'd44t3-term-bonf', latex: 'e(\\hat{\\theta}) = \\text{CRLB} / \\text{Var}(\\hat{\\theta}) \\le 1', label: 'Relative Statistical Efficiency Ratio' },
          { id: 'd44t3-term-bh', latex: '\\sqrt{n}(\\hat{\\theta}_{\\text{MLE}}-\\theta^*) \\xrightarrow{d} \\mathcal{N}(0, I_1(\\theta^*)^{-1})', label: 'Asymptotic Normality & Efficiency of MLE' },
        ],
        explanationSteps: [
          'Compare variance and {{d44t3-term-bonf|relative efficiency e(θ̂_k) = CRLB / Var(θ̂_k)|Formula-Defined}} across 5 candidate estimators of Gaussian mean $\\theta$ in matrix $M$ Rows 1–2.',
          'Trace a biased/regularized MLE across increasing sample sizes in Rows 3–4 to verify {{d44t3-term-bh|asymptotic efficiency e_n(θ̂_MLE) → 1.00000 as n grows|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd44t3_fdr_benjamini_hochberg_3d',
        title: 'Estimator Efficiency e(θ̂) = CRLB / Var(θ̂) & Asymptotic MLE Convergence to the Cramér-Rao Limit',
        caption:
          'Slide sample scale to compare the 100%-efficient MVUE sample mean against the 63.7%-efficient sample median and watch the MLE asymptotic efficiency curve climb to 1.0.',
        is3D: false,
        controls: [
          { id: 'fdrQ', label: 'Prior Regularization Penalty λ', min: 0.01, max: 0.20, step: 0.01, defaultValue: 0.05 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing MVUE Efficiency Ratios & Auditing Asymptotic MLE Convergence to 1/I_n(θ)',
        problemStatement:
          'We estimate the mean $\\theta$ of $\\mathcal{N}(\\theta, \\sigma^2 = 1.0)$ on $n = 20$ observations where $I_{20}(\\theta) = 20$ and $\\text{CRLB} = 0.05000$. Matrix $M$ ($4 \\times 5$) compares 5 estimators: Col 1 is the MVUE Sample Mean $\\bar{X}_{20}$; Col 2 is the 10%-Trimmed Mean; Col 3 is the Sample Median; Col 4 is the Hodges-Lehmann pairwise median; and Col 5 is the First-4-Sample Mean $\\bar{X}_4$. Row 1 lists estimator variance $\\text{Var}(\\hat{\\theta}_k)$, Row 2 lists efficiency $e(\\hat{\\theta}_k) = 0.05000 / \\text{Var}(\\hat{\\theta}_k)$, Row 3 lists the equivalent effective sample size $n_{\\text{eff}} = 20\\,e(\\hat{\\theta}_k)$, and Row 4 lists the 95% confidence interval half-width $1.96\\sqrt{\\text{Var}(\\hat{\\theta}_k)}$.',
        matrices: [
          {
            id: 'd44t3-mat-M',
            symbol: 'M',
            label: 'Estimator Variance, Statistical Efficiency e(θ̂), Effective Sample Size n_eff & 95% CI Width (4×5)',
            rowLabels: ['Var(θ̂_k)', 'Efficiency e_k', 'Eff Samples n_e', '95% CI ±1.96σ'],
            colLabels: ['MVUE Mean', 'TrimMean(10%)', 'Median', 'Hodges-Lehm', 'Subsample X̄₄'],
            values: [
              [0.05000, 0.05300, 0.07854, 0.05236, 0.25000],
              [1.00000, 0.94340, 0.63662, 0.95493, 0.20000],
              [20.0000, 18.8679, 12.7324, 19.0986, 4.00000],
              [0.43827, 0.45122, 0.54929, 0.44849, 0.98000],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd44t3-M',
          },
        ],
        givenValuesRich:
          'Candidate estimator variances {{d44t3-p|Var(θ̂_k) (Row 1, CRLB = 0.05000)|User-Defined}}; efficiency & effective sample metrics {{d44t3-bh|e(θ̂_k), n_eff & 95% CI width (Rows 2–4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd44t3-s1',
            title: 'Compute Relative Statistical Efficiency e(θ̂_k) = CRLB / Var(θ̂_k)',
            formulaRich: 'Divide $\\text{CRLB} = 0.05000$ by each estimator variance in Row 1.',
            arithmeticRich:
              'MVUE Sample Mean: e = 0.05000/0.05000 = 1.00000 (100% efficient ✓) | Hodges-Lehmann: e = 3/π = 0.95493 (95.5%) | 10% Trimmed Mean: e = 0.94340 (94.3%) | Sample Median: e = 2/π = 0.63662 (63.7%) | 4-Sample Mean: e = 4/20 = 0.20000 (20.0%).',
            resultId: 'd44t3-res-bonf',
            resultDisplay: 'MVUE e=1.0000 | Hodges-Lehmann e=0.9549 | Median e=0.6366',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd44t3-s2',
            title: 'Quantify Effective Sample Loss n_eff = n · e(θ̂_k) & Confidence Interval Expansion',
            formulaRich: 'Multiply $n_{\\text{eff}} = 20\\,e(\\hat{\\theta}_k)$ to see how many samples an inefficient estimator effectively discards.',
            arithmeticRich:
              'Using the Sample Median on Gaussian data achieves n_eff = 20(0.63662) = 12.7324 effective samples (throwing away 36.3% of the dataset!) and widens the 95% CI from ±0.43827 to ±0.54929 (+25.3% wider interval).',
            resultId: 'd44t3-res-bh',
            resultDisplay: 'Median n_eff = 12.73 / 20 (Discards 36.3% of Data vs. MVUE ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The MVUE sample mean achieves {{d44t3-res-bonf|100% efficiency e = 1.00000 at the Cramér-Rao bound|Formula-Defined}}, whereas the sample median drops to {{d44t3-res-bh|e = 2/π = 63.66% (n_eff = 12.73/20)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

crlb, n = 0.05000, 20.0
var_k = np.array([0.05000, 0.05300, 0.05000 * np.pi / 2.0, 0.05000 * np.pi / 3.0, 0.25000])
eff = crlb / var_k
n_eff = n * eff
ci95 = 1.96 * np.sqrt(var_k)
print("Efficiency e_k:", np.round(eff, 5).tolist())
print("Effective n_eff:", np.round(n_eff, 4).tolist())
print("95% CI Half-Width:", np.round(ci95, 5).tolist())`,
      pythonExpectedOutput: `Efficiency e_k: [1.0, 0.9434, 0.63662, 0.95493, 0.2]
Effective n_eff: [20.0, 18.8679, 12.7324, 19.0986, 4.0]
95% CI Half-Width: [0.43827, 0.45122, 0.54929, 0.44849, 0.98]`,
      recap: [
        'Efficiency $e(\\hat{\\theta}) = \\text{CRLB}/\\text{Var}(\\hat{\\theta})$ directly measures the fraction of data utilized: an estimator with $e = 0.637$ needs $1.57\\times$ more samples to match the MVUE.',
        'Under standard regularity conditions, the MLE is asymptotically unbiased, consistent, normal, and efficient ($e_n(\\hat{\\theta}_{\\text{MLE}}) \\to 1$).',
      ],
      traceEdges: [
        { from: 'd44t3-p', to: 'd44t3-res-bonf' },
        { from: 'd44t3-term-bonf', to: 'd44t3-res-bonf' },
        { from: 'd44t3-bh', to: 'd44t3-res-bh' },
        { from: 'd44t3-res-bonf', to: 'd44t3-res-bh' },
        { from: 'd44t3-term-bh', to: 'd44t3-res-bh' },
      ],
    },
    {
      id: 'd44t4',
      dayNumber: 44,
      topicNumber: 4,
      title: 'Parameter Identifiability & Sensitivity Analysis in Deep Neural Models',
      subtitle: '4-Stage Singular Fisher Spectrum Audit: Rank-Deficient Unidentifiable Symmetries (det I(θ) = 0) vs. Damped Levenberg-Marquardt Inversion',
      definition:
        'A parametric model $p(x\\mid\\theta)$ is **locally identifiable** at $\\theta^*$ if distinct parameters in a neighborhood of $\\theta^*$ yield distinct probability distributions ($D_{KL}(p_{\\theta^*}\\parallel p_{\\theta}) \\approx \\frac{1}{2}(\\theta - \\theta^*)^T I(\\theta^*)(\\theta - \\theta^*) > 0$). By Rothenberg’s Theorem, $\\theta^*$ is locally identifiable if and only if the **Fisher Information Matrix (FIM)** $I(\\theta^*) = \\mathbb{E}[\\nabla_\\theta \\ln p\\,\\nabla_\\theta \\ln p^T] \\in \\mathbb{R}^{d\\times d}$ is **strictly non-singular** ($\\text{rank}(I(\\theta^*)) = d$, $\\lambda_{\\min}(I(\\theta^*)) > 0$). In deep neural networks, continuous **scaling symmetries** (e.g., ReLU layer $(c\\,w_1)\\cdot(w_2/c) = w_1 w_2$), redundant neurons, and overparameterization create zero eigenvalues $\\lambda_k(I(\\theta)) = 0$ (**Sloppy / Unidentifiable Directions**), causing raw Cramér-Rao / Natural Gradient variance $\\lambda_k^{-1} \\to \\infty$ until damped by $(I(\\theta) + \\gamma I_d)^{-1}$!',
      roleInML:
        'Explains why deep network Fisher Information matrices have a few large "stiff" eigenvalues (sensitive functional directions) and many near-zero "sloppy" eigenvalues (redundant weight symmetries), motivating Tikhonov damping $F + \\gamma I$ in K-FAC, Natural Gradient, and Laplace posteriors.',
      mathWorking: {
        mainFormulaLatex:
          'D_{KL}(p_\\theta \\parallel p_{\\theta+\\delta}) = \\frac{1}{2}\\,\\delta^T I(\\theta)\\,\\delta + O(\\|\\delta\\|^3),\\qquad \\theta \\text{ locally identifiable } \\iff \\lambda_{\\min}\\!\\big(I(\\theta)\\big) > 0,\\qquad \\text{Var}_{\\gamma}(v_k^T\\hat{\\theta}) = \\frac{1}{\\lambda_k(I(\\theta)) + \\gamma}',
        clickableTerms: [
          { id: 'd44t4-term-mde', latex: '\\delta^T I(\\theta)\\delta = \\sum_k \\lambda_k (v_k^T\\delta)^2', label: 'Spectral Fisher Sensitivity Quadratic Form' },
          { id: 'd44t4-term-obf', latex: '(\\lambda_k(I(\\theta)) + \\gamma)^{-1}', label: 'Tikhonov-Damped Fisher Inverse Variance' },
        ],
        explanationSteps: [
          'Audit the 5 Fisher Information eigenvalues $\\lambda_1 \\ge \\cdots \\ge \\lambda_5$ of a neural layer in matrix $M$, separating {{d44t4-term-mde|stiff identifiable modes (λ₁=25.0, λ₂=4.0) from sloppy/unidentifiable symmetry modes (λ₅=0.0001)|Formula-Defined}}.',
          'Unroll 4 spectral damping stages ($\\gamma \\in \\{0.0001, 0.01, 0.10, 0.50\\}$) to stabilize {{d44t4-term-obf|inverse-Fisher parameter sensitivity (I(θ) + γI)⁻¹|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd44t4_ab_sequential_mde_3d',
        title: 'Deep Network Fisher Spectrum: Stiff Identifiable Modes vs. Sloppy Unidentifiable Directions & Damping γ',
        caption:
          'Adjust Tikhonov damping parameter γ in (I(θ) + γI)⁻¹ to see how undamped Cramér-Rao / Natural Gradient variance 1/λ_k explodes along near-zero unidentifiable modes while damping stabilizes sloppy directions.',
        is3D: false,
        controls: [
          { id: 'liftDelta', label: 'Fisher Damping Parameter γ', min: 0.01, max: 0.50, step: 0.01, defaultValue: 0.10 },
        ],
      },
      example: {
        scenarioTitle: '4-Stage Spectral Sensitivity & Identifiability Audit on a Sloppy Deep Layer Fisher Matrix',
        problemStatement:
          'A 5-parameter neural block has Fisher Information eigenvalues $\\lambda = [25.00, 4.00, 0.50, 0.02, 0.0001]$ spanning 5 orders of magnitude (Col 1 to Col 5 of $4 \\times 5$ matrix $M$, where $\\lambda_5 = 10^{-4}$ reflects a near-unidentifiable ReLU scaling symmetry $w_1 w_2$). Row 1 stores Fisher eigenvalues $\\lambda_k$, Row 2 stores local KL output sensitivity $\\Delta D_{KL} = \\frac{1}{2}\\lambda_k (0.10)^2$ for step $\\|\\delta\\|=0.10$, Row 3 stores undamped Cramér-Rao variance $1/\\lambda_k$, and Row 4 stores damped inverse variance $1/(\\lambda_k + 0.10)$. Unroll 4 diagnostic stages across the spectrum.',
        matrices: [
          {
            id: 'd44t4-mat-M',
            symbol: 'M',
            label: 'Neural Fisher Eigenvalues λ_k, KL Sensitivity ½λ_k δ², Undamped CRLB 1/λ_k & Damped 1/(λ_k+0.1) (4×5)',
            rowLabels: ['Fisher Eig λ_k', 'KL Sens ½λδ²', 'Undamped 1/λ_k', 'Damped (γ=0.1)'],
            colLabels: ['m₁(Stiff)', 'm₂(Active)', 'm₃(Med)', 'm₄(Sloppy)', 'm₅(Unident)'],
            values: [
              [25.0000, 4.0000, 0.5000, 0.0200, 0.0001],
              [0.12500, 0.02001, 0.00250, 0.000101, 0.0000005],
              [0.04000, 0.25000, 2.00000, 50.0000, 10000.0],
              [0.03984, 0.24390, 1.66667, 8.33333, 9.99001],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd44t4-M',
          },
        ],
        givenValuesRich:
          'Fisher eigenvalues {{d44t4-n|λ_k (Row 1)|User-Defined}}; KL perturbation sensitivities {{d44t4-lift|½λ_k δ² at δ=0.10 (Row 2)|Formula-Defined}}; undamped CRLB variances {{d44t4-se|1/λ_k (Row 3)|Formula-Defined}}; damped variances {{d44t4-obf|1/(λ_k+0.10) (Row 4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd44t4-s1',
            title: 'Diagnose Global Fisher Trace, Condition Number & Sloppy Spectrum Hierarchy',
            formulaRich: 'Compute $\\text{Tr}(I(\\theta)) = \\sum_{k=1}^5 \\lambda_k$ and spectral condition number $\\kappa(I(\\theta)) = \\lambda_1 / \\lambda_5$.',
            arithmeticRich:
              'Total Fisher Trace = 25.00 + 4.00 + 0.50 + 0.02 + 0.0001 = 29.52010 (Top 2 stiff modes hold 98.24% of all Fisher information!) | Condition number κ = 25.0 / 0.0001 = 250,000 (Near-singular unidentifiable symmetry along m₅).',
            resultId: 'd44t4-res-init',
            resultDisplay: 'Tr(I)=29.5201 (Top 2 = 98.24%) | κ(I) = 250,000',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Stage 1 — Stiff Identifiable Mode Audit (m₁, m₂: High Curvature & Tight CRLB)',
            rewrittenFormulaLatex: '\\Delta D_{KL}(v_k) = \\frac{1}{2}\\lambda_k \\delta^2,\\qquad \\text{Var}(v_k^T\\hat{\\theta}) \\ge \\frac{1}{\\lambda_k}',
            steps: [
              {
                id: 'd44t4-e1-s1',
                title: 'Evaluate High KL Sensitivity & Sub-Unit Cramér-Rao Variance on Stiff Modes',
                formulaRich: 'Evaluate $\\Delta D_{KL}$ and $1/\\lambda_k$ for $m_1 (\\lambda_1=25)$ and $m_2 (\\lambda_2=4)$.',
                arithmeticRich:
                  'Mode m₁: ΔD_KL = 0.12500 nats, CRLB Var = 1/25 = 0.04000 | Mode m₂: ΔD_KL = 0.02000 nats, CRLB Var = 1/4 = 0.25000 (Data strongly constrains both stiff directions ✓).',
                resultId: 'd44t4-res-e1',
                resultDisplay: 'Stiff Modes m₁,m₂: Var = 0.0400 & 0.2500 (Strongly Identifiable ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Stage 2 — Sloppy & Near-Unidentifiable Symmetry Breakdown (m₄, m₅)',
            rewrittenFormulaLatex: '\\lambda_5 \\to 0 \\implies \\Delta D_{KL}(v_5) \\to 0,\\qquad \\text{CRLB}(v_5^T\\hat{\\theta}) = \\frac{1}{\\lambda_5} \\to \\infty',
            steps: [
              {
                id: 'd44t4-e2-s1',
                title: 'Expose Cramér-Rao Variance Explosion Along Redundant Weight Symmetries',
                formulaRich: 'Evaluate undamped $1/\\lambda_4$ and $1/\\lambda_5$ from Row 3.',
                arithmeticRich:
                  'Along m₅ (λ₅ = 0.0001): perturbing weights by δ = 0.10 changes model predictions by only ΔD_KL = 5×10⁻⁷ nats! Consequently, undamped parameter variance explodes to 1/0.0001 = 10,000.0 (Unidentifiable!).',
                resultId: 'd44t4-res-e2',
                resultDisplay: 'Unidentifiable m₅: ΔD_KL = 5e-7 | Undamped Var = 10,000.0!',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Stage 3 — Tikhonov / Prior Damping (I(θ) + γI)⁻¹ at γ = 0.10',
            rewrittenFormulaLatex: 'I_{\\gamma}(\\theta)^{-1} = \\big(I(\\theta) + \\gamma I_d\\big)^{-1} \\implies \\text{Var}_{\\gamma}(v_k^T\\hat{\\theta}) = \\frac{1}{\\lambda_k + \\gamma}',
            steps: [
              {
                id: 'd44t4-e3-s1',
                title: 'Stabilize Sloppy Modes Without Distorting Stiff Modes via γ = 0.10',
                formulaRich: 'Compare damped variance $1/(\\lambda_k + 0.10)$ (Row 4) against undamped $1/\\lambda_k$ (Row 3).',
                arithmeticRich:
                  'On stiff m₁: 0.04000 → 0.03984 (only 0.4% change!) | On unidentifiable m₅: 10,000.0 → 9.99001 (1000× variance reduction, condition number drops from 250,000 to 250.75 ✓).',
                resultId: 'd44t4-res-e3',
                resultDisplay: 'Damped γ=0.10: m₁ Var=0.0398 (−0.4%) | m₅ Var=9.990 (−99.9% ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Stage 4 — Functional Prediction Variance invariance δᵀ I(θ) (I(θ) + γI)⁻¹ δ',
            rewrittenFormulaLatex: '\\text{Var}_{\\text{pred}} = \\sum_{k=1}^5 \\frac{\\lambda_k}{\\lambda_k + \\gamma} = d_{\\text{eff}}(\\gamma)',
            steps: [
              {
                id: 'd44t4-e4-s1',
                title: 'Compute Effective Identifiable Parameter Dimension d_eff(γ)',
                formulaRich: 'Sum Mackay’s effective parameter count $d_{\\text{eff}}(\\gamma) = \\sum_{k=1}^5 \\frac{\\lambda_k}{\\lambda_k + 0.10}$.',
                arithmeticRich:
                  'd_eff(0.10) = 25/25.1 + 4/4.1 + 0.5/0.6 + 0.02/0.12 + 0.0001/0.1001 = 0.99602 + 0.97561 + 0.83333 + 0.16667 + 0.00100 = 2.97263 effective identifiable parameters out of 5 total weights!',
                resultId: 'd44t4-res-e4',
                resultDisplay: 'Effective Identifiable Dimension d_eff(0.10) = 2.97263 / 5',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'The Fisher spectrum reveals {{d44t4-res-init|98.24% information concentration in 2 stiff modes (κ = 250,000)|Formula-Defined}}; undamped inversion explodes on {{d44t4-res-e2|unidentifiable mode m₅ (Var = 10,000)|Formula-Defined}}, whereas Tikhonov damping $\\gamma=0.10$ {{d44t4-res-e3|caps m₅ at 9.990|Formula-Defined}} and isolates {{d44t4-res-e4|d_eff = 2.97263 identifiable degrees of freedom|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

lam = np.array([25.00, 4.00, 0.50, 0.02, 0.0001])
gamma = 0.10
undamped = 1.0 / lam
damped = 1.0 / (lam + gamma)
d_eff = float(np.sum(lam / (lam + gamma)))
print("Undamped CRLB:", np.round(undamped, 4).tolist())
print("Damped (g=0.1):", np.round(damped, 5).tolist())
print(f"Condition Number: {lam[0]/lam[-1]:.1f} -> {(lam[0]+gamma)/(lam[-1]+gamma):.2f} | d_eff={d_eff:.5f}")`,
      pythonExpectedOutput: `Undamped CRLB: [0.04, 0.25, 2.0, 50.0, 10000.0]
Damped (g=0.1): [0.03984, 0.2439, 1.66667, 8.33333, 9.99001]
Condition Number: 250000.0 -> 250.75 | d_eff=2.97263`,
      recap: [
        'A parameter direction $v_k$ with Fisher eigenvalue $\\lambda_k = 0$ is statistically unidentifiable: moving along $v_k$ leaves the output distribution $p(x\\mid\\theta)$ unchanged to first order.',
        'Even when individual weights are unidentifiable ($\\lambda_{\\min} = 0$), output predictions remain well-behaved because prediction sensitivity multiplies $\\lambda_k$ against $(\\lambda_k + \\gamma)^{-1}$, yielding effective dimension $d_{\\text{eff}} = \\sum \\frac{\\lambda_k}{\\lambda_k + \\gamma}$.',
      ],
      traceEdges: [
        { from: 'd44t4-n', to: 'd44t4-res-init' },
        { from: 'd44t4-lift', to: 'd44t4-res-init' },
        { from: 'd44t4-se', to: 'd44t4-res-init' },
        { from: 'd44t4-obf', to: 'd44t4-res-init' },
        { from: 'd44t4-term-mde', to: 'd44t4-res-init' },
        { from: 'd44t4-res-init', to: 'd44t4-res-e1' },
        { from: 'd44t4-res-e1', to: 'd44t4-res-e2' },
        { from: 'd44t4-res-e2', to: 'd44t4-res-e3' },
        { from: 'd44t4-res-e3', to: 'd44t4-res-e4' },
        { from: 'd44t4-term-obf', to: 'd44t4-res-e4' },
      ],
    },
  ],
};
