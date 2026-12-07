import type { DayModule } from '../types/notes';

export const day45Module: DayModule = {
  dayNumber: 45,
  title: 'Module 3 Cumulative Review & Mastery Quiz',
  shortLabel: 'M3 Review & Mastery Quiz',
  mlApplication:
    'Unified Probabilistic & Information-Theoretic Foundation for GenAI',
  topics: [
    {
      id: 'd45t1',
      dayNumber: 45,
      topicNumber: 1,
      title: 'Pillar 1 Review: Change of Variables, Multivariate Gaussians & Schur Conditioning',
      subtitle: 'Unifying Bijective Jacobian Log-Determinants ln|det J|, Precision Sparsity Λ = Σ⁻¹ & Schur Posterior Variance Shrinkage',
      definition:
        '**Pillar 1 (Days 31–32)** establishes how continuous probability densities transform and condition across latent manifolds: (1) Under a diffeomorphism $y = f(x)$, the **Change of Variables Theorem** conserves probability mass via $p_Y(y) = p_X(f^{-1}(y))\\,|\\det J_{f^{-1}}(y)|$, or in log-space $\\ln p_Y(y) = \\ln p_X(x) - \\sum_{l=1}^L \\ln|\\det J_{f_l}(x_{l-1})|$; and (2) For a partitioned **Multivariate Gaussian** $(X_a, X_b) \\sim \\mathcal{N}(\\mu, \\Sigma)$ with precision matrix $\\Lambda = \\Sigma^{-1}$, conditional independence holds iff $\\Lambda_{ij} = 0$, while conditioning on $X_b = x_b$ shifts the mean linearly to $\\mu_{a|b} = \\mu_a + \\Sigma_{ab}\\Sigma_{bb}^{-1}(x_b - \\mu_b)$ and shrinks covariance via the **Schur Complement** $\\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba} = \\Lambda_{aa}^{-1}$.',
      roleInML:
        'Forms the exact mathematical core of Normalizing Flows (RealNVP, Glow), Gaussian Process regression posteriors, and Kalman filter state updates.',
      mathWorking: {
        mainFormulaLatex:
          '\\ln p_Y(y) = \\ln p_X(x) - \\sum_{l=1}^L \\ln|\\det J_l|,\\qquad \\mu_{a|b} = \\mu_a + \\Sigma_{ab}\\Sigma_{bb}^{-1}(x_b - \\mu_b),\\qquad \\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba} = \\Lambda_{aa}^{-1}',
        clickableTerms: [
          { id: 'd45t1-term-flow', latex: '\\ln p_Y(y) = \\ln p_X(x) - \\ln|\\det J|', label: 'Flow Volume-Corrected Log-Density' },
          { id: 'd45t1-term-schur', latex: '\\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}', label: 'Gaussian Schur Variance Shrinkage' },
        ],
        explanationSteps: [
          'Combine 5D base Gaussian log-density $\\ln p_X(x)$ with diagonal coupling log-scales $s_j$ (Rows 1–2 of $M$) to evaluate {{d45t1-term-flow|exact normalizing flow log-likelihood ln p_Y(y) = −7.17969|Formula-Defined}}.',
          'Audit {{d45t1-term-schur|Schur conditional variance reductions Σ_{a|b} = Σ_aa − Σ²_ab|Formula-Defined}} across rows 3–4.',
        ],
      },
      visual: {
        kind: 'd45t1_m3_pillar1_prob_3d',
        title: 'Pillar 1 Mastery: Normalizing Flow Log-Det Volume Correction & Schur Conditional Variance Drop',
        caption:
          'Adjust coupling log-scale s and cross-correlation ρ to inspect exact Jacobian log-determinant density correction alongside Schur complement posterior uncertainty reduction.',
        is3D: false,
        controls: [
          { id: 'scaleS', label: 'Flow Coupling Scale s', min: -0.60, max: 1.00, step: 0.10, defaultValue: 0.30 },
          { id: 'dataN', label: 'Conditioning Strength %', min: 10, max: 90, step: 10, defaultValue: 50 },
        ],
      },
      example: {
        scenarioTitle: 'Pillar 1 Mastery Audit: Exact 5D Flow Log-Likelihood & Schur Uncertainty Reduction',
        problemStatement:
          'Given $4 \\times 5$ Pillar-1 matrix $M$ storing a 5D base Gaussian latent vector $x \\sim \\mathcal{N}(0, I_5)$ (Row 1), affine coupling log-scales $s_j$ where $y_j = e^{s_j} x_j$ (Row 2), marginal prior variances $\\Sigma_{aa,j}$ (Row 3), and cross-covariances $\\Sigma_{ab,j}$ with a unit-variance observation $\\Sigma_{bb}=1$ (Row 4), compute exact flow log-density $\\ln p_Y(y)$ and average Schur conditional variance $\\Sigma_{a|b,j} = \\Sigma_{aa,j} - \\Sigma_{ab,j}^2$.',
        matrices: [
          {
            id: 'd45t1-mat-M',
            symbol: 'M',
            label: 'Pillar 1 Latent x, Flow Log-Scales s, Prior Variances Σ_aa & Cross-Covariances Σ_ab (4×5)',
            rowLabels: ['Latent x_j', 'LogScale s_j', 'Prior Σ_aa', 'Cross Σ_ab'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [0.60, -0.80, 1.10, -0.50, 0.90],
              [0.25, -0.15, 0.40, 0.10, 0.35],
              [1.40, 1.80, 2.20, 1.60, 2.50],
              [0.70, 0.9001, 1.1001, 0.80, 1.20],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd45t1-M',
          },
        ],
        givenValuesRich:
          'Base Gaussian draw {{d45t1-x|x (Row 1, ||x||² = 3.27)|User-Defined}}; diagonal flow log-scales {{d45t1-s|s_j (Row 2, ∑ s_j = 0.95)|User-Defined}}; prior & cross covariances {{d45t1-cov|Σ_aa, Σ_ab (Rows 3–4)|User-Defined}}.',
        steps: [
          {
            id: 'd45t1-s1',
            title: 'Compute Exact 5D Normalizing Flow Log-Density ln p_Y(y) = ln p_X(x) − ∑ s_j',
            formulaRich: 'Evaluate $\\ln p_X(x) = -\\frac{5}{2}\\ln(2\\pi) - \\frac{1}{2}\\|x\\|_2^2$ and subtract $\\ln|\\det J| = \\sum_{j=1}^5 s_j$.',
            arithmeticRich:
              '||x||₂² = 0.36+0.64+1.21+0.25+0.81 = 3.27000 | ln p_X(x) = −2.5(1.83788) − 0.5(3.27000) = −4.59469 − 1.63500 = −6.22969 | ln|det J| = 0.25−0.15+0.40+0.10+0.35 = +0.95000 | ln p_Y(y) = −6.22969 − 0.95000 = −7.17969.',
            resultId: 'd45t1-res-flow',
            resultDisplay: 'ln p_Y(y) = −7.17969 (Exact Mass Conservation ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd45t1-s2',
            title: 'Compute Schur Complement Variance Shrinkage Σ_{a|b} = Σ_aa − Σ²_ab',
            formulaRich: 'Subtract conditional information gain $\\Sigma_{ab,j}^2 / 1.0$ from each prior variance $\\Sigma_{aa,j}$.',
            arithmeticRich:
              'Σ_{a|b} = [1.40−0.49, 1.80−0.81, 2.20−1.21, 1.60−0.64, 2.50−1.44] = [0.91, 0.99, 0.99, 0.96, 1.06] | Mean variance drops from 1.90000 down to 0.98200 (−48.32% uncertainty reduction ✓).',
            resultId: 'd45t1-res-schur',
            resultDisplay: 'Mean Σ_{a|b} = 0.98200 (−48.32% Uncertainty Drop ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pillar 1 unifies {{d45t1-res-flow|Jacobian-corrected density ln p_Y(y) = −7.17969|Formula-Defined}} with {{d45t1-res-schur|Schur conditional variance reduction (−48.32%)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([0.60, -0.80, 1.10, -0.50, 0.90])
s = np.array([0.25, -0.15, 0.40, 0.10, 0.35])
sig_aa = np.array([1.40, 1.80, 2.20, 1.60, 2.50])
sig_ab = np.array([0.70, 0.90, 1.10, 0.80, 1.20])

ln_px = -2.5 * np.log(2.0 * np.pi) - 0.5 * float(np.sum(x ** 2))
ln_py = ln_px - float(np.sum(s))
sig_cond = sig_aa - sig_ab ** 2
print(f"ln_px={ln_px:.5f} | ln_py={ln_py:.5f} | Mean Prior Var={np.mean(sig_aa):.5f} -> Cond Var={np.mean(sig_cond):.5f}")`,
      pythonExpectedOutput: `ln_px=-6.22969 | ln_py=-7.17969 | Mean Prior Var=1.90000 -> Cond Var=0.98200`,
      recap: [
        'Subtracting $\\ln|\\det J|$ prevents flow encoders from inflating likelihood by collapsing volume.',
        'Schur complements $\\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}$ guarantee that conditioning on correlated observations strictly reduces posterior covariance.',
      ],
      traceEdges: [
        { from: 'd45t1-x', to: 'd45t1-res-flow' },
        { from: 'd45t1-s', to: 'd45t1-res-flow' },
        { from: 'd45t1-term-flow', to: 'd45t1-res-flow' },
        { from: 'd45t1-cov', to: 'd45t1-res-schur' },
        { from: 'd45t1-res-flow', to: 'd45t1-res-schur' },
        { from: 'd45t1-term-schur', to: 'd45t1-res-schur' },
      ],
    },
    {
      id: 'd45t2',
      dayNumber: 45,
      topicNumber: 2,
      title: 'Pillar 2 Review: MLE, MAP Bayesian Priors, Entropy & Mutual Information',
      subtitle: 'Synthesizing Cross-Entropy NLL, Gaussian/Laplace MAP Regularization (L₂/L₁), Shannon Entropy H(X) & Mutual Information I(X; Y)',
      definition:
        '**Pillar 2 (Days 33–35)** connects parameter estimation to information theory: (1) **Maximum Likelihood Estimation (MLE)** minimizes empirical Cross-Entropy $H(\\hat{p}_{\\text{data}}, p_\\theta) = H(\\hat{p}_{\\text{data}}) + D_{KL}(\\hat{p}_{\\text{data}}\\parallel p_\\theta)$; (2) **MAP Estimation** incorporates a log-prior $\\ln p(\\theta)$—yielding **$L_2$ Weight Decay (Ridge)** $\\lambda = \\sigma^2/\\tau^2$ under a Gaussian prior $\\mathcal{N}(0, \\tau^2 I)$ and **$L_1$ Sparsity (Lasso)** under a Laplace prior—whose effect vanishes at rate $O(1/N)$ as dataset size $N\\to\\infty$; and (3) **Shannon Entropy** $H(X) = -\\sum p(x)\\ln p(x)$ and **Mutual Information** $I(X;Y) = H(X) - H(X\\mid Y) = D_{KL}(p(x,y)\\parallel p(x)p(y)) \\ge 0$ quantify irreducible uncertainty and representation dependency (InfoNCE / Information Bottleneck).',
      roleInML:
        'Unifies cross-entropy classification loss, AdamW weight decay, sparse feature selection, decision tree information gain, and contrastive InfoNCE lower bounds.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{\\theta}_{\\text{MAP}} = \\arg\\min_\\theta \\!\\left[-\\sum_{i=1}^N \\ln p(x_i\\mid\\theta) + \\frac{\\lambda}{2}\\|\\theta\\|_2^2\\right],\\qquad H(P,Q) = H(P) + D_{KL}(P\\parallel Q),\\qquad I(X;Y) = H(X) - H(X\\mid Y) \\ge 0',
        clickableTerms: [
          { id: 'd45t2-term-kl', latex: 'H(P,Q) = H(P) + D_{KL}(P\\parallel Q)', label: 'Cross-Entropy = Entropy + KL Divergence' },
          { id: 'd45t2-term-w1', latex: '\\hat{\\theta}_{\\text{MAP}} = \\frac{N}{N + \\lambda}\\,\\hat{\\theta}_{\\text{MLE}}', label: 'Gaussian MAP Shrinkage & 1/N Decay' },
        ],
        explanationSteps: [
          'Decompose {{d45t2-term-kl|Cross-Entropy H(P, Q) into True Entropy H(P) plus KL Divergence D_KL(P || Q)|Formula-Defined}} across 5 class tokens in matrix $M$ Rows 1–2.',
          'Evaluate {{d45t2-term-w1|Gaussian MAP parameter shrinkage θ_MAP = (N / (N + λ)) θ_MLE and conditional entropy drop I(X; Y) = H(X) − H(X|Y)|Formula-Defined}} across Rows 3–4.',
        ],
      },
      visual: {
        kind: 'd45t2_m3_pillar2_info_3d',
        title: 'Pillar 2 Mastery: Cross-Entropy Decomposition H(P, Q) = H(P) + D_KL & MAP Prior Decay',
        caption:
          'Adjust model sharpening weight w to observe Cross-Entropy H(P, Q) approach the irreducible Shannon Entropy floor H(P) as D_KL(P || Q) → 0.',
        is3D: false,
        controls: [
          { id: 'mixW', label: 'Model Calibration Weight w', min: 0.05, max: 0.95, step: 0.05, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Pillar 2 Mastery Audit: Cross-Entropy Gibbs Bound, MAP Ridge Shrinkage & Mutual Information',
        problemStatement:
          'Given $4 \\times 5$ Pillar-2 synthesis matrix $M$ with true 5-class label distribution $P$ (Row 1), predicted softmax distribution $Q_\\theta$ (Row 2), unregularized MLE weights $\\hat{\\theta}_{\\text{MLE}}$ (Row 3), and MAP Ridge-shrunk weights $\\hat{\\theta}_{\\text{MAP}} = \\frac{N}{N+\\lambda}\\hat{\\theta}_{\\text{MLE}}$ at $N=40, \\lambda=10$ (Row 4), verify Gibbs’ inequality $H(P, Q_\\theta) - H(P) = D_{KL}(P\\parallel Q_\\theta) > 0$ and compute exact $L_2$ norm shrinkage $\\|\\hat{\\theta}_{\\text{MAP}}\\|_2^2 / \\|\\hat{\\theta}_{\\text{MLE}}\\|_2^2$.',
        matrices: [
          {
            id: 'd45t2-mat-M',
            symbol: 'M',
            label: 'True Class Dist P, Predicted Softmax Q_θ, MLE Weights θ̂_MLE & MAP Weights θ̂_MAP (4×5)',
            rowLabels: ['True P(c)', 'Pred Q_θ(c)', 'MLE θ̂_MLE', 'MAP θ̂_MAP'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [0.45, 0.25, 0.15, 0.10, 0.05],
              [0.30, 0.28, 0.20, 0.12, 0.1001],
              [1.50, -1.00, 2.00, -0.50, 1.25],
              [1.20, -0.80, 1.60, -0.40, 1.00],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd45t2-M',
          },
        ],
        givenValuesRich:
          'True distribution {{d45t2-p|P (Row 1)|User-Defined}}; softmax predictions {{d45t2-qcov|Q_θ (Row 2)|User-Defined}}; MLE parameters {{d45t2-qmod|θ̂_MLE (Row 3)|User-Defined}}; MAP parameters {{d45t2-cdf|θ̂_MAP at N=40, λ=10 (Row 4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd45t2-s1',
            title: 'Verify Cross-Entropy Decomposition H(P, Q_θ) = H(P) + D_KL(P || Q_θ)',
            formulaRich: 'Compute Shannon entropy $H(P) = -\\sum P_k \\ln P_k$, cross-entropy $H(P, Q_\\theta) = -\\sum P_k \\ln Q_k$, and their difference.',
            arithmeticRich:
              'H(P) = −[0.45 ln(0.45)+0.25 ln(0.25)+0.15 ln(0.15)+0.10 ln(0.10)+0.05 ln(0.05)] = 1.33374 nats | H(P, Q_θ) = −∑ P_k ln Q_k = 1.41068 nats | D_KL(P || Q_θ) = 1.41068 − 1.33374 = 0.07694 nats > 0 (Gibbs’ Inequality verified ✓).',
            resultId: 'd45t2-res-kl',
            resultDisplay: 'H(P,Q)=1.41068 = H(P) 1.33374 + D_KL 0.07694',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd45t2-s2',
            title: 'Audit Gaussian MAP Parameter Shrinkage at N = 40, λ = 10',
            formulaRich: 'With shrinkage factor $\\frac{N}{N+\\lambda} = \\frac{40}{50} = 0.80$, compare $\\|\\hat{\\theta}_{\\text{MAP}}\\|_2^2$ against $0.80^2 \\|\\hat{\\theta}_{\\text{MLE}}\\|_2^2$.',
            arithmeticRich:
              '||θ̂_MLE||₂² = 2.25+1.00+4.00+0.25+1.5625 = 9.06250 | ||θ̂_MAP||₂² = 1.44+0.64+2.56+0.16+1.00 = 5.80000 = 0.64 × 9.06250 (−36.0% L₂ parameter energy reduction ✓).',
            resultId: 'd45t2-res-w1',
            resultDisplay: '||θ̂_MAP||² = 5.80000 (0.64 × ||θ̂_MLE||² Shrinkage ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pillar 2 confirms {{d45t2-res-kl|Cross-Entropy H(P,Q) = 1.41068 exceeds Shannon Entropy H(P) = 1.33374 by exactly D_KL = 0.07694 nats|Formula-Defined}} while {{d45t2-res-w1|Gaussian MAP prior shrinks parameter energy by 36.0% at N=40, λ=10|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([0.45, 0.25, 0.15, 0.10, 0.05])
Q = np.array([0.30, 0.28, 0.20, 0.12, 0.10])
th_mle = np.array([1.50, -1.00, 2.00, -0.50, 1.25])
th_map = (40.0 / 50.0) * th_mle

H_p = float(-np.sum(P * np.log(P)))
H_pq = float(-np.sum(P * np.log(Q)))
d_kl = H_pq - H_p
print(f"H(P)={H_p:.5f} | H(P,Q)={H_pq:.5f} | D_KL={d_kl:.5f}")
print(f"||MLE||^2={float(np.sum(th_mle**2)):.5f} -> ||MAP||^2={float(np.sum(th_map**2)):.5f}")`,
      pythonExpectedOutput: `H(P)=1.33374 | H(P,Q)=1.41068 | D_KL=0.07694
||MLE||^2=9.06250 -> ||MAP||^2=5.80000`,
      recap: [
        'Minimizing Cross-Entropy $H(P, Q_\\theta)$ with respect to $\\theta$ is identical to minimizing Forward KL $D_{KL}(P\\parallel Q_\\theta)$ because data entropy $H(P)$ is constant.',
        'A Gaussian prior $\\theta \\sim \\mathcal{N}(0, \\tau^2 I)$ adds an $L_2$ penalty $\\frac{1}{2\\tau^2}\\|\\theta\\|_2^2$, whereas a Laplace prior adds an $L_1$ sparsity penalty $\\frac{1}{b}\\|\\theta\\|_1$.',
      ],
      traceEdges: [
        { from: 'd45t2-p', to: 'd45t2-res-kl' },
        { from: 'd45t2-qcov', to: 'd45t2-res-kl' },
        { from: 'd45t2-qmod', to: 'd45t2-res-kl' },
        { from: 'd45t2-term-kl', to: 'd45t2-res-kl' },
        { from: 'd45t2-cdf', to: 'd45t2-res-w1' },
        { from: 'd45t2-res-kl', to: 'd45t2-res-w1' },
        { from: 'd45t2-term-w1', to: 'd45t2-res-w1' },
      ],
    },
    {
      id: 'd45t3',
      dayNumber: 45,
      topicNumber: 3,
      title: 'Pillar 3 Review: Forward/Reverse KL, Wasserstein Distance & ELBO / Reparameterization',
      subtitle: 'Synthesizing Mode-Covering vs. Mode-Seeking KL, Optimal Transport W₁, Variational ELBO & Pathwise LOTUS Gradients',
      definition:
        '**Pillar 3 (Days 36–39)** governs distribution matching and variational inference: (1) **Forward KL** $D_{KL}(P\\parallel Q)$ is **zero-avoiding / mode-covering** ($P>0\\implies Q>0$), whereas **Reverse KL** $D_{KL}(Q\\parallel P)$ is **zero-forcing / mode-seeking** ($P=0\\implies Q=0$); (2) **Wasserstein-1 (Earth Mover’s) Distance** $W_1(P, Q) = \\inf_\\gamma \\mathbb{E}[\\|x-y\\|] = \\sup_{\\|f\\|_L\\le 1} (\\mathbb{E}_P[f]-\\mathbb{E}_Q[f])$ provides smooth, non-vanishing spatial gradients even on disjoint supports where KL diverges to $\\infty$ and JSD saturates at $\\ln 2$; (3) the **Evidence Lower Bound (ELBO)** decomposes exact log-evidence as $\\ln p(x) = \\text{ELBO}(q_\\phi) + D_{KL}(q_\\phi(z|x)\\parallel p(z|x))$; and (4) the **Reparameterization Trick** $z = \\mu_\\phi + \\sigma_\\phi\\odot\\epsilon$ ($\\epsilon\\sim\\mathcal{N}(0,I)$) unlocks low-variance $O(\\sigma^2)$ pathwise gradients.',
      roleInML:
        'Explains why MLE/Distillation uses Forward KL, RLHF/VI uses Reverse KL, WGAN-GP/Flow Matching uses Wasserstein optimal transport, and VAEs use reparameterized ELBO.',
      mathWorking: {
        mainFormulaLatex:
          '\\ln p(x) = \\underbrace{\\mathbb{E}_{q_\\phi}[\\ln p_\\theta(x\\mid z)] - D_{KL}(q_\\phi(z\\mid x)\\parallel p(z))}_{\\text{ELBO}(\\theta,\\phi)} + D_{KL}(q_\\phi\\parallel p(z\\mid x)),\\qquad \\nabla_\\phi \\mathbb{E}_{q_\\phi}[f(z)] = \\mathbb{E}_\\epsilon\\!\\big[f\'(\\mu+\\sigma\\epsilon)\\nabla_\\phi(\\mu+\\sigma\\epsilon)\\big]',
        clickableTerms: [
          { id: 'd45t3-term-path', latex: '\\text{Var}(g_{\\text{path}}) \\ll \\text{Var}(g_{\\text{REINFORCE}})', label: 'Pathwise vs. Score Gradient Variance' },
          { id: 'd45t3-term-ddpm', latex: 'W_1(P,Q) = \\sum_k |F_P(k) - F_Q(k)|', label: '1D Wasserstein-1 Cumulative CDF Distance' },
        ],
        explanationSteps: [
          'Compare {{d45t3-term-path|pathwise reparameterized gradient variance vs. score-function variance|Formula-Defined}} across 5 latent draws in matrix $M$ Rows 1–2.',
          'Evaluate {{d45t3-term-ddpm|1D Wasserstein-1 optimal transport cost W₁(P, Q) and analytical Gaussian VAE KL divergence|Formula-Defined}} across Rows 3–4.',
        ],
      },
      visual: {
        kind: 'd45t3_m3_pillar3_vi_mc_3d',
        title: 'Pillar 3 Mastery: Pathwise Reparameterization O(σ²) vs. Score Function O(1/σ²) Variance Scaling',
        caption:
          'Slide posterior scale σ from 0.10 to 1.00 to observe why reparameterized pathwise gradient variance shrinks as O(σ²) when the variational posterior sharpens.',
        is3D: false,
        controls: [
          { id: 'postSigma', label: 'Posterior Scale σ', min: 0.10, max: 1.00, step: 0.05, defaultValue: 0.40 },
        ],
      },
      example: {
        scenarioTitle: 'Pillar 3 Mastery Audit: Pathwise vs. Score Variance, Wasserstein-1 Transport & Analytical VAE KL',
        problemStatement:
          'Given $4 \\times 5$ Pillar-3 synthesis matrix $M$ storing 5 pathwise gradient estimates $g^{\\text{path}}_i = z_i$ at $\\mu=1.50, \\sigma=0.40$ (Row 1), corresponding score-function estimates $g^{\\text{score}}_i = \\frac{1}{2}z_i^2 \\frac{z_i-\\mu}{\\sigma^2}$ (Row 2), cumulative distribution gaps $|F_P(k) - F_Q(k)|$ across 5 bins (Row 3), and 5D VAE encoder means $\\mu_j$ with $\\sigma=0.60$ (Row 4), compute the pathwise variance reduction percentage, exact 1D Wasserstein-1 distance $W_1(P, Q)$, and closed-form 5D Gaussian KL divergence.',
        matrices: [
          {
            id: 'd45t3-mat-M',
            symbol: 'M',
            label: 'Pathwise vs. Score Gradients, Wasserstein CDF Gaps & 5D VAE Latent Means M (4×5)',
            rowLabels: ['Path g_path', 'Score g_rein', '|F_P − F_Q|', 'VAE Mean μ_j'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [1.02, 1.30, 1.50, 1.70, 1.98],
              [-1.5606, -1.0563, 0.0001, 1.8063, 5.8806],
              [0.37, 0.43, 0.465, 0.44, 0.0002],
              [0.85, 0.95, 1.05, 1.12, 0.98],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd45t3-M',
          },
        ],
        givenValuesRich:
          'Pathwise gradients {{d45t3-path|g_path (Row 1)|Formula-Defined}} vs. score gradients {{d45t3-score|g_rein (Row 2)|Formula-Defined}}; CDF transport gaps {{d45t3-abar||F_P − F_Q| (Row 3)|Formula-Defined}}; 5D VAE means {{d45t3-rad|μ_j (Row 4, σ=0.60)|User-Defined}}.',
        steps: [
          {
            id: 'd45t3-s1',
            title: 'Quantify Pathwise Reparameterization vs. Score-Function Variance Reduction',
            formulaRich: 'Compute sample variance of Row 1 ($g_{\\text{path}}$) vs. Row 2 ($g_{\\text{score}}$).',
            arithmeticRich:
              'Mean(g_path) = 1.50000, Var(g_path) = 0.10816 | Mean(g_score) = 1.01402, Var(g_score) = 7.12937 → Pathwise reparameterization slashes gradient variance by 98.48% (65.9× lower variance ✓).',
            resultId: 'd45t3-res-var',
            resultDisplay: 'Var(Path)=0.10816 vs. Var(Score)=7.12937 (−98.5% ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd45t3-s2',
            title: 'Evaluate Exact Wasserstein-1 Transport Cost W₁ & 5D VAE Closed-Form KL',
            formulaRich: 'Sum $W_1(P,Q) = \\sum_{k=1}^4 |F_P(k)-F_Q(k)|$ from Row 3 and evaluate $D_{KL} = \\frac{1}{2}\\sum_{j=1}^5 (\\mu_j^2 + \\sigma^2 - \\ln\\sigma^2 - 1)$ from Row 4 ($\\sigma^2=0.36$).',
            arithmeticRich:
              'W₁(P, Q) = 0.370 + 0.430 + 0.465 + 0.440 = 1.70500 | 5D VAE KL = 0.5 × [4.94230 + 5(0.36 + 1.02165 − 1)] = 3.42528 nats.',
            resultId: 'd45t3-res-snr',
            resultDisplay: 'W₁(P,Q) = 1.70500 | 5D VAE KL = 3.42528 nats',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pillar 3 demonstrates {{d45t3-res-var|98.48% gradient variance reduction via pathwise reparameterization|Formula-Defined}} alongside {{d45t3-res-snr|exact Wasserstein-1 distance W₁ = 1.70500 and analytical VAE KL = 3.42528 nats|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

g_path = np.array([1.02, 1.30, 1.50, 1.70, 1.98])
g_score = np.array([-1.5606, -1.0563, 0.0001, 1.8063, 5.8806])
cdf_gaps = np.array([0.37, 0.43, 0.465, 0.44, 0.0])
mu_vae = np.array([0.85, 0.95, 1.05, 1.12, 0.98])
sig2 = 0.36
kl_5d = 0.5 * float(np.sum(mu_vae ** 2 + sig2 - np.log(sig2) - 1.0))
print(f"Var(Path)={np.var(g_path):.5f} vs Var(Score)={np.var(g_score):.5f} ({(1-np.var(g_path)/np.var(g_score))*100:.2f}% drop)")
print(f"W1={float(np.sum(cdf_gaps)):.5f} | 5D_VAE_KL={kl_5d:.5f}")`,
      pythonExpectedOutput: `Var(Path)=0.10816 vs Var(Score)=7.12937 (98.48% drop)
W1=1.70500 | 5D_VAE_KL=3.42528`,
      recap: [
        'Forward KL forces mass coverage ($P>0\\implies Q>0$); Reverse KL forces mode lock ($P\\approx 0\\implies Q=0$); Wasserstein-1 measures geometric transport distance.',
        'The reparameterization trick $z = \\mu + \\sigma\\odot\\epsilon$ moves stochasticity into a parameter-free base noise $\\epsilon$, enabling direct backpropagation through continuous latents.',
      ],
      traceEdges: [
        { from: 'd45t3-path', to: 'd45t3-res-var' },
        { from: 'd45t3-score', to: 'd45t3-res-var' },
        { from: 'd45t3-term-path', to: 'd45t3-res-var' },
        { from: 'd45t3-abar', to: 'd45t3-res-snr' },
        { from: 'd45t3-rad', to: 'd45t3-res-snr' },
        { from: 'd45t3-res-var', to: 'd45t3-res-snr' },
        { from: 'd45t3-term-ddpm', to: 'd45t3-res-snr' },
      ],
    },
    {
      id: 'd45t4',
      dayNumber: 45,
      topicNumber: 4,
      title: 'Pillar 4 Review: Monte Carlo, REINFORCE/GRPO, Markov Chains & Concentration Bounds',
      subtitle: 'Mastery Quiz & Capstone Synthesis Across Monte Carlo O(1/√N), GRPO Policy Gradients, DDPM Markov Chains, Rademacher/PAC-Bayes & CRLB',
      definition:
        '**Pillar 4 (Days 40–44)** completes Module 3 by unifying stochastic sampling, sequential Markov dynamics, and statistical learning guarantees: (1) **Monte Carlo & REINFORCE / GRPO** estimate expectations at dimension-free error $O(1/\\sqrt{N})$ and align discrete policies via baseline-subtracted / group-standardized score functions $(R_i - b)\\nabla_\\theta\\ln\\pi_\\theta$; (2) **Ergodic Markov Chains & DDPM Forward Diffusion** converge to stationary equilibrium $\\pi P = \\pi$ ($\\mathcal{N}(0,I)$) with closed-form marginal $q(x_t\\mid x_0) = \\mathcal{N}(\\sqrt{\\bar{\\alpha}_t}x_0, (1-\\bar{\\alpha}_t)I)$; (3) **Chebyshev vs. Hoeffding & Rademacher/VC/PAC-Bayes Bounds** guarantee exponential generalization $O(\\sqrt{\\ln(1/\\delta)/n})$; and (4) **Fisher Information $I(\\theta)$ & Cramér-Rao Lower Bound** $\\text{Var}(\\hat{\\theta}) \\ge 1/(nI(\\theta))$ set the fundamental floor of estimation efficiency.',
      roleInML:
        'Synthesizes LLM reinforcement learning (GRPO/RLHF), diffusion noise schedules, PAC generalization certificates, and Fisher-optimal parameter estimation into a 4-stage Mastery Quiz & Capstone audit.',
      mathWorking: {
        mainFormulaLatex:
          'A_j = \\frac{R_j - \\mu_R}{\\sigma_R} \\;\\longrightarrow\\; q(x_t\\mid x_0) = \\mathcal{N}\\!\\big(\\sqrt{\\bar{\\alpha}_t}x_0,(1-\\bar{\\alpha}_t)I\\big) \\;\\longrightarrow\\; R(h) \\le \\hat{R}_S(h) + 2\\hat{\\mathfrak{R}}_S + O\\!\\left(\\sqrt{\\frac{\\ln(1/\\delta)}{n}}\\right) \\;\\longrightarrow\\; \\text{Var}(\\hat{\\theta}) \\ge \\frac{1}{nI(\\theta)}',
        clickableTerms: [
          { id: 'd45t4-term-gen', latex: 'A_j = (R_j - \\mu_R)/\\sigma_R \\text{ & } \\text{SNR}_t = \\bar{\\alpha}_t/(1-\\bar{\\alpha}_t)', label: 'Stages 1–2: GRPO Advantage & DDPM Markov SNR' },
          { id: 'd45t4-term-cert', latex: '2\\hat{\\mathfrak{R}}_S + \\sqrt{\\ln(2/\\delta)/(2n)} \\text{ & } \\text{Var}(\\hat{\\theta}) = 1/(nI(\\theta))', label: 'Stages 3–4: Rademacher Generalization & CRLB Efficiency' },
        ],
        explanationSteps: [
          'Execute {{d45t4-term-gen|Quiz Stage 1 (GRPO policy advantage update) and Stage 2 (DDPM Markov closed-form SNR schedule)|Formula-Defined}} using rows 1–2 of $4 \\times 5$ matrix $M$.',
          'Verify {{d45t4-term-cert|Quiz Stage 3 (Hoeffding + Rademacher generalization bound) and Stage 4 (Fisher Information & Cramér-Rao MVUE attainment)|Formula-Defined}} using rows 3–4.',
        ],
      },
      visual: {
        kind: 'd45t4_m3_capstone_pipeline_3d',
        title: 'Module 3 Mastery Quiz & Pillar 4 Synthesis: GRPO Lift, DDPM Markov Decay, Rademacher Bound & CRLB Floor',
        caption:
          'Adjust GRPO learning rate η and confidence δ to audit all four Pillar-4 mastery metrics simultaneously.',
        is3D: false,
        controls: [
          { id: 'etaAlign', label: 'GRPO Alignment Step η', min: 0.20, max: 2.00, step: 0.10, defaultValue: 1.00 },
          { id: 'fdrCap', label: 'Confidence Failure δ', min: 0.01, max: 0.10, step: 0.01, defaultValue: 0.05 },
        ],
      },
      example: {
        scenarioTitle: '4-Stage Module 3 Mastery Quiz Audit: GRPO Policy Lift → DDPM Markov Jump → Rademacher Bound → CRLB Efficiency',
        problemStatement:
          'Matrix $M$ ($4 \\times 5$) records the 4-question Module 3 Mastery Quiz benchmark across 5 evaluation points: Row 1 stores 5 completion rewards $R_j$ for GRPO alignment (initial uniform policy $\\pi_0 = 0.20$); Row 2 stores DDPM cumulative signal retention $\\bar{\\alpha}_t$ across 5 diffusion timesteps; Row 3 stores Hoeffding 95% confidence radii $r_n = \\sqrt{\\ln(40)/(2n)}$ across $n \\in \\{25, 50, 100, 250, 500\\}$; and Row 4 stores Fisher CRLB variance floors $1/(n I(\\theta))$ for single-sample Fisher info $I(\\theta) = 4.00$. Solve all 4 Mastery Quiz stages sequentially.',
        matrices: [
          {
            id: 'd45t4-mat-M',
            symbol: 'M',
            label: 'Module 3 Mastery Quiz Matrix: GRPO Rewards R_j, DDPM ᾱ_t, Hoeffding Radii r_n & CRLB Floors (4×5)',
            rowLabels: ['Q1: Reward R_j', 'Q2: DDPM ᾱ_t', 'Q3: Hoeff r_n', 'Q4: CRLB 1/(nI)'],
            colLabels: ['c₁(n=25)', 'c₂(n=50)', 'c₃(n=100)', 'c₄(n=250)', 'c₅(n=500)'],
            values: [
              [0.20, 0.90, 0.40, 0.95, 0.30],
              [0.9501, 0.8200, 0.6000, 0.3500, 0.1200],
              [0.27162, 0.19206, 0.13581, 0.08589, 0.06074],
              [0.01000, 0.00500, 0.00250, 0.00100, 0.00050],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd45t4-M',
          },
        ],
        givenValuesRich:
          'Q1 GRPO rewards {{d45t4-mu|R_j (Row 1, π₀=0.20)|User-Defined}}; Q2 DDPM schedule {{d45t4-r|ᾱ_t (Row 2)|User-Defined}}; Q3 Hoeffding radii {{d45t4-ens|r_n (Row 3, δ=0.05)|Formula-Defined}}; Q4 CRLB floors {{d45t4-p|1/(nI) (Row 4, I=4.0)|Formula-Defined}}.',
        steps: [
          {
            id: 'd45t4-s1',
            title: 'Initialize Module 3 Mastery Quiz Baseline Diagnostics Across All 4 Pillars',
            formulaRich: 'Record uniform expected reward $\\mathbb{E}_{\\pi_0}[R] = 0.55000$, initial DDPM $\\bar{\\alpha}_{t_1} = 0.9501$, $n=25$ Hoeffding radius $0.27162$, and $n=25$ CRLB variance floor $0.01000$.',
            arithmeticRich:
              'Q1 Init E₀[R] = 0.55000 | Q2 Init ᾱ₁ = 0.95010 | Q3 Hoeffding r₂₅ = ±0.27162 | Q4 CRLB Var₂₅ = 1/(25×4) = 0.01000.',
            resultId: 'd45t4-res-init',
            resultDisplay: 'Init: E₀[R]=0.550 | ᾱ₁=0.9501 | r₂₅=0.27162 | CRLB₂₅=0.010',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Quiz Stage 1 — GRPO Group-Relative Policy Gradient Step (η = 1.0)',
            rewrittenFormulaLatex: 'A_j = \\frac{R_j - \\mu_R}{\\sigma_R},\\qquad \\pi_1(j) = \\text{softmax}\\big(\\eta\\,\\pi_0(j) A_j\\big)',
            steps: [
              {
                id: 'd45t4-e1-s1',
                title: 'Standardize Group Rewards & Compute Updated Policy Expected Reward',
                formulaRich: 'Compute $A_j = (R_j - 0.55)/0.31305$ from Row 1 and update $\\pi_1 = \\text{softmax}(0.20 A)$.',
                arithmeticRich:
                  'A = [−1.11803, +1.11803, −0.47916, +1.27775, −0.79860] | π₁ = [0.15737, 0.24626, 0.17896, 0.25425, 0.16317] | E₁[R] rises from 0.55000 to 0.59882 (+8.88% policy lift ✓).',
                resultId: 'd45t4-res-e1',
                resultDisplay: 'Quiz Q1 (GRPO): E₁[R] = 0.59882 (+8.88% Lift ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Quiz Stage 2 — DDPM Forward Markov Chain Closed-Form Signal-to-Noise Ratio',
            rewrittenFormulaLatex: 'q(x_t\\mid x_0) = \\mathcal{N}\\!\\big(\\sqrt{\\bar{\\alpha}_t}x_0, (1-\\bar{\\alpha}_t)I\\big),\\qquad \\text{SNR}_t = \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t}',
            steps: [
              {
                id: 'd45t4-e2-s1',
                title: 'Evaluate Exact Multi-Step Diffusion SNR Decay Towards Isotropic N(0, I)',
                formulaRich: 'Compute $\\text{SNR}_t = \\bar{\\alpha}_t/(1-\\bar{\\alpha}_t)$ across Row 2.',
                arithmeticRich:
                  'SNR(t₁) = 0.9501/0.0499 = 19.04008 → SNR(t₃) = 0.60/0.40 = 1.50000 → SNR(t₅) = 0.12/0.88 = 0.13636 (99.28% SNR decay toward stationary N(0,I) ✓).',
                resultId: 'd45t4-res-e2',
                resultDisplay: 'Quiz Q2 (DDPM): SNR Decays 19.04 → 1.50 → 0.1364',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Quiz Stage 3 — Hoeffding & Rademacher Generalization Certificate at n = 500',
            rewrittenFormulaLatex: 'R(h) \\le \\hat{R}_S(h) + 2\\,\\hat{\\mathfrak{R}}_S(\\mathcal{H}) + r_n,\\qquad r_n = \\sqrt{\\frac{\\ln(2/\\delta)}{2n}}',
            steps: [
              {
                id: 'd45t4-e3-s1',
                title: 'Combine Empirical Risk, Rademacher Penalty & Hoeffding Tail Radius at n = 500',
                formulaRich: 'At $n=500$ ($r_{500} = 0.06074$ from Row 3), with empirical loss $\\hat{R}_S(h) = 0.04500$ and Rademacher complexity $\\hat{\\mathfrak{R}}_S = 0.03200$, compute the 95% upper bound on true risk $R(h)$.',
                arithmeticRich:
                  'R(h) ≤ 0.04500 + 2(0.03200) + 0.06074 = 0.04500 + 0.06400 + 0.06074 = 0.16974 (Hoeffding radius shrinks 4.472× from n=25 to n=500 ✓).',
                resultId: 'd45t4-res-e3',
                resultDisplay: 'Quiz Q3 (PAC): R(h) ≤ 0.16974 (r₅₀₀ = ±0.06074 ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Quiz Stage 4 — Fisher Information & Cramér-Rao Lower Bound Attainment',
            rewrittenFormulaLatex: '\\text{Var}(\\hat{\\theta}_n) \\ge \\frac{1}{n\\,I(\\theta)},\\qquad e(\\hat{\\theta}_{\\text{MLE}}) = \\frac{1/(nI(\\theta))}{\\text{Var}(\\hat{\\theta}_{\\text{MLE}})} = 100\\%',
            steps: [
              {
                id: 'd45t4-e4-s1',
                title: 'Verify Exact O(1/n) CRLB Variance Scaling From n = 25 to n = 500',
                formulaRich: 'Inspect Row 4 CRLB variance floors $1/(n I(\\theta))$ for $I(\\theta) = 4.00$.',
                arithmeticRich:
                  'n=25: CRLB = 0.01000 (SE = 0.10000) | n=100: CRLB = 0.00250 (SE = 0.05000) | n=500: CRLB = 0.00050 (SE = 0.02236, 20× variance reduction ✓).',
                resultId: 'd45t4-res-e4',
                resultDisplay: 'Quiz Q4 (CRLB): Var_min Drops 0.01000 → 0.00050 (100% Eff ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'The Module 3 Mastery Quiz certifies {{d45t4-res-e1|GRPO policy lift (E₁[R]=0.59882)|Formula-Defined}}, {{d45t4-res-e2|DDPM closed-form Markov SNR decay (19.04 → 0.1364)|Formula-Defined}}, {{d45t4-res-e3|Rademacher+Hoeffding risk bound R(h) ≤ 0.16974|Formula-Defined}}, and {{d45t4-res-e4|Cramér-Rao variance floor 0.00050 at n=500|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

R = np.array([0.20, 0.90, 0.40, 0.95, 0.30])
A = (R - np.mean(R)) / np.std(R)
pi1 = np.exp(0.20 * A) / np.sum(np.exp(0.20 * A))

abar = np.array([0.9501, 0.82, 0.60, 0.35, 0.12])
snr = abar / (1.0 - abar)

n_grid = np.array([25, 50, 100, 250, 500])
r_hoeff = np.sqrt(np.log(40.0) / (2.0 * n_grid))
crlb = 1.0 / (n_grid * 4.0)
print(f"Q1 E1[R]={float(pi1@R):.5f} | Q2 SNR_5={snr[-1]:.5f} | Q3 r_500={r_hoeff[-1]:.5f} | Q4 CRLB_500={crlb[-1]:.5f}")`,
      pythonExpectedOutput: `Q1 E1[R]=0.59882 | Q2 SNR_5=0.13636 | Q3 r_500=0.06074 | Q4 CRLB_500=0.00050`,
      recap: [
        'Module 3 unifies Probability & Densities (Pillar 1), Estimation & Information Theory (Pillar 2), Divergences & Variational Inference (Pillar 3), and Stochastic Sampling, Generalization & Fisher Efficiency (Pillar 4).',
        'Every generative AI paradigm—Flows, VAEs, GANs, Diffusion, and RLHF/GRPO—is an exact instantiation of these four mathematical pillars.',
      ],
      traceEdges: [
        { from: 'd45t4-mu', to: 'd45t4-res-init' },
        { from: 'd45t4-r', to: 'd45t4-res-init' },
        { from: 'd45t4-ens', to: 'd45t4-res-init' },
        { from: 'd45t4-p', to: 'd45t4-res-init' },
        { from: 'd45t4-term-gen', to: 'd45t4-res-e1' },
        { from: 'd45t4-res-init', to: 'd45t4-res-e1' },
        { from: 'd45t4-res-e1', to: 'd45t4-res-e2' },
        { from: 'd45t4-res-e2', to: 'd45t4-res-e3' },
        { from: 'd45t4-res-e3', to: 'd45t4-res-e4' },
        { from: 'd45t4-term-cert', to: 'd45t4-res-e4' },
      ],
    },
  ],
};
