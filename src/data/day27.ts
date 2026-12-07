import type { DayModule } from '../types/notes';

export const day27Module: DayModule = {
  dayNumber: 27,
  title: 'Natural Gradient Descent & Information Geometry',
  shortLabel: 'Natural Gradient & FIM',
  mlApplication: 'Preventing Policy Collapse During LLM Alignment (RLHF)',
  topics: [
    {
      id: 'd27t1',
      dayNumber: 27,
      topicNumber: 1,
      title: 'Flaw of Euclidean Parameter Distance (||Δθ||₂) in Probability Spaces',
      subtitle: 'Identical Parameter Steps Δμ Produce 100× Different Distribution Shifts Depending on Local Variance σ²',
      definition:
        'Standard gradient descent steps inside a Euclidean ball $\\|\\Delta\\theta\\|_2 \\le \\epsilon$, implicitly assuming all parameter coordinates shift the model equally. Yet in probabilistic neural networks or Gaussian policies $\\mathcal{N}(\\mu, \\sigma^2)$, an identical mean shift $\\Delta\\mu = 0.20$ barely moves a broad distribution ($\\sigma = 2.50$) while shattering a sharp low-variance policy ($\\sigma = 0.25$)—causing catastrophic probability collapse.',
      roleInML:
        'Demonstrates why vanilla SGD/Adam steps in RL policy space or variational inference need a distribution-aware distance metric instead of raw parameter norms.',
      mathWorking: {
        mainFormulaLatex:
          'D_{\\text{KL}}\\big(\\mathcal{N}(\\mu, \\sigma^2) \\,\\|\\, \\mathcal{N}(\\mu + \\Delta\\mu, \\sigma^2)\\big) = \\frac{(\\Delta\\mu)^2}{2\\sigma^2} \\;\\neq\\; \\|\\Delta\\theta\\|_2^2',
        clickableTerms: [
          { id: 'd27t1-term-kl', latex: '\\frac{(\\Delta\\mu)^2}{2\\sigma^2}', label: 'Sensitivity of Distribution Shift' },
          { id: 'd27t1-term-ratio', latex: '\\text{KL}_{\\text{narrow}} / \\text{KL}_{\\text{wide}} = 100.0', label: '100× Euclidean Blindness Gap' },
        ],
        explanationSteps: [
          'Compare identical Euclidean displacement $\\Delta\\mu = 0.20$ at narrow variance $\\sigma_1 = 0.25$ vs. wide $\\sigma_5 = 2.50$ from regime matrix $X$.',
          'Measure the {{d27t1-term-kl|exact Gaussian KL divergence|Formula-Defined}} to prove the {{d27t1-term-ratio|100.0× distributional distortion|Formula-Defined}} ignored by $\\|\\Delta\\theta\\|_2$.',
        ],
      },
      visual: {
        kind: 'd27t1_euclidean_flaw_3d',
        title: 'Euclidean Blindness: Constant ||Δμ||₂ Triggering 100× KL Explosion at Small σ',
        caption:
          'Slide parameter shift Δμ to watch narrow-policy KL divergence spike 100× steeper than wide-policy KL despite equal Euclidean step lengths.',
        is3D: false,
        controls: [
          { id: 'dmu', label: 'Mean Shift Δμ', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring 100× KL Disparity Under Identical Parameter Perturbation Δμ = 0.20',
        problemStatement:
          'Given $4 \\times 5$ distribution regime matrix $X$ where Row 1 holds standard deviations $\\sigma = [0.25, 0.40, 0.80, 1.50, 2.50]^T$, Row 2 candidate shifts $\\Delta\\mu$, Row 3 means $\\mu$, and Row 4 context values, evaluate Euclidean norm vs. exact KL shift for fixed parameter jump $\\delta_1 = 0.20$ ($b=0$).',
        matrices: [
          {
            id: 'd27t1-mat-X',
            symbol: 'X',
            label: 'Gaussian Policy Scale & Shift Matrix (4×5)',
            rowLabels: ['Scale σ', 'Shift Δμ', 'Mean μ', 'Context 4'],
            colLabels: ['Regime 1', 'Regime 2', 'Regime 3', 'Regime 4', 'Regime 5'],
            values: [
              [0.25, 0.4, 0.8, 1.5, 2.5],
              [0.2, 0.3, 0.5, 0.7, 1.0],
              [1.1, 1.35, 1.65, 1.9, 2.2],
              [-0.15, 0.05, 0.12, 0.45, -0.35],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd27t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Uniform Euclidean Shifts δ (5 distinct scales) + Offset b',
            weights: [
              { id: 'd27t1-w1', symbol: 'δ₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd27t1-w2', symbol: 'δ₂', value: 0.15, tag: 'User-Defined' },
              { id: 'd27t1-w3', symbol: 'δ₃', value: 0.1, tag: 'User-Defined' },
              { id: 'd27t1-w4', symbol: 'δ₄', value: 0.05, tag: 'User-Defined' },
              { id: 'd27t1-w5', symbol: 'δ₅', value: 0.25, tag: 'User-Defined' },
            ],
            bias: { id: 'd27t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Fixed mean jump {{d27t1-dmu|Δμ = 0.20|User-Defined}}; regimes in {{d27t1-X-r0c0|σ|User-Defined}}.',
        steps: [
          {
            id: 'd27t1-s1',
            title: 'Verify Identical Euclidean Step Length Across Sharp & Wide Regimes',
            formulaRich: 'Check Euclidean change $\\|\\Delta\\theta\\|_2 = 0.20$ for both $\\sigma_1 = 0.25$ and $\\sigma_5 = 2.50$.',
            arithmeticRich:
              'Narrow Policy (σ₁ = 0.25): ||Δμ||₂ = 0.2000 | Wide Policy (σ₅ = 2.50): ||Δμ||₂ = 0.2000 (Euclidean Distance Sees Zero Difference!).',
            resultId: 'd27t1-res-euc',
            resultDisplay: 'Both steps share ||Δθ||₂ = 0.2000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd27t1-s2',
            title: 'Expose 100× KL Divergence Gap Between Narrow and Wide Policies',
            formulaRich: 'Compute $\\text{KL} = (\\Delta\\mu)^2 / (2\\sigma^2)$ at $\\sigma_1 = 0.25$ and $\\sigma_5 = 2.50$.',
            arithmeticRich:
              'KL_narrow (σ=0.25) = (0.20)² / (2 × 0.0625) = 0.04 / 0.125 = 0.32000 nats | KL_wide (σ=2.50) = (0.20)² / (2 × 6.25) = 0.04 / 12.5 = 0.00320 nats | Disparity Ratio = 0.32000 / 0.00320 = 100.0×!',
            resultId: 'd27t1-res-kl',
            resultDisplay: 'KL_narrow=0.32000 vs KL_wide=0.00320 (100.0×)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Though both moves share {{d27t1-res-euc|‖Δθ‖₂ = 0.20|Formula-Defined}}, probability space shifts by {{d27t1-res-kl|100.0× more KL divergence|Formula-Defined}} where variance $\\sigma$ is small.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [0.25, 0.40, 0.80, 1.50, 2.50],
    [0.20, 0.30, 0.50, 0.70, 1.00],
    [1.10, 1.35, 1.65, 1.90, 2.20],
    [-0.15, 0.05, 0.12, 0.45, -0.35]
], dtype=np.float64)
dmu = 0.20
kl = (dmu ** 2) / (2.0 * (X[0] ** 2))
print("KL shifts across sigma:", np.round(kl, 5))
print("Narrow / Wide KL ratio:", round(kl[0] / kl[4], 1))`,
      pythonExpectedOutput: `KL shifts across sigma: [0.32    0.125   0.03125 0.00889 0.0032 ]
Narrow / Wide KL ratio: 100.0`,
      recap: [
        'Euclidean parameter norms ignore curvature of the output probability manifold.',
        'Equal $\\Delta\\theta$ steps over-perturb confident low-variance predictions while barely nudging flat distributions.',
      ],
      traceEdges: [
        { from: 'd27t1-dmu', to: 'd27t1-res-euc' },
        { from: 'd27t1-w1', to: 'd27t1-res-euc' },
        { from: 'd27t1-w2', to: 'd27t1-res-euc' },
        { from: 'd27t1-w3', to: 'd27t1-res-euc' },
        { from: 'd27t1-w4', to: 'd27t1-res-euc' },
        { from: 'd27t1-w5', to: 'd27t1-res-euc' },
        { from: 'd27t1-b', to: 'd27t1-res-euc' },
        { from: 'd27t1-res-euc', to: 'd27t1-res-kl' },
        { from: 'd27t1-term-kl', to: 'd27t1-res-kl' },
        { from: 'd27t1-term-ratio', to: 'd27t1-res-kl' },
      ],
    },
    {
      id: 'd27t2',
      dayNumber: 27,
      topicNumber: 2,
      title: 'Fisher Information Matrix (FIM) as Riemannian Metric Tensor for KL Divergence',
      subtitle: 'Second-Order Taylor Expansion Shows D_KL(p_θ || p_{θ+Δθ}) ≈ ½ Δθᵀ F(θ) Δθ Where F = E[∇log p · ∇log pᵀ]',
      definition:
        'Expanding the Kullback-Leibler divergence $D_{\\text{KL}}(p_\\theta \\parallel p_{\\theta + \\Delta\\theta})$ around $\\Delta\\theta = 0$, both the zeroth and first derivatives vanish, leaving the exact quadratic form $\\frac{1}{2}\\Delta\\theta^T F(\\theta) \\Delta\\theta$. Here the **Fisher Information Matrix (FIM)** $F(\\theta) = \\mathbb{E}_{p_\\theta}[\\nabla_\\theta \\log p_\\theta \\nabla_\\theta \\log p_\\theta^T]$ serves as the local **Riemannian metric tensor** of the statistical manifold.',
      roleInML:
        'Turns KL divergence into an exact inner-product geometry $\\langle u, v \\rangle_F = u^T F v$ powering K-FAC, Adam’s diagonal empirical Fisher approximation, and TRPO trust regions.',
      mathWorking: {
        mainFormulaLatex:
          'F(\\theta) = \\mathbb{E}[s s^T] = \\frac{1}{4} S^T S,\\qquad D_{\\text{KL}}(p_\\theta \\parallel p_{\\theta + \\Delta\\theta}) \\approx \\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta',
        clickableTerms: [
          { id: 'd27t2-term-fim', latex: 'F = \\frac{1}{4} S^T S', label: 'Empirical Fisher Score Covariance' },
          { id: 'd27t2-term-kl', latex: '\\frac{1}{2} \\Delta\\theta^T F \\Delta\\theta = 0.03084', label: 'Riemannian KL Metric' },
        ],
        explanationSteps: [
          'Assemble the $5\\times 5$ {{d27t2-term-fim|empirical Fisher Information Matrix F = ¼ SᵀS|Formula-Defined}} from 4 observed score vectors $\\nabla_\\theta \\log p_\\theta$.',
          'Contract candidate shift $\\Delta\\theta$ with $F$ to measure {{d27t2-term-kl|second-order KL distance 0.03084|Formula-Defined}} vs. unweighted Euclidean metric $0.04070$.',
        ],
      },
      visual: {
        kind: 'd27t2_fisher_metric_3d',
        title: '3D Fisher Metric Tensor F: Score Covariance Landscape & KL Curvature',
        caption:
          'Scale parameter perturbation α Δθ to compare Riemannian Fisher distance ½(α Δθ)ᵀ F (α Δθ) against Euclidean distance.',
        is3D: true,
        controls: [
          { id: 'stepScale', label: 'Perturbation Scale α', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Deriving Empirical Fisher Tensor F and Local KL Metric Distance',
        problemStatement:
          'Given $4 \\times 5$ log-likelihood score matrix $S$ (rows $s_i = \\nabla_\\theta \\log p_\\theta(x_i)$) and update vector $\\Delta\\theta = [0.20, -0.10, 0.15, 0.05, -0.08]^T$ ($b=0$), compute $F = \\frac{1}{4} S^T S$, diagonal Fisher sensitivities, and KL quadratic form $\\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta$.',
        matrices: [
          {
            id: 'd27t2-mat-S',
            symbol: 'S',
            label: 'Log-Likelihood Score Vector Matrix (4×5)',
            rowLabels: ['Score s₁ᵀ', 'Score s₂ᵀ', 'Score s₃ᵀ', 'Score s₄ᵀ'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.4, -0.6, 0.3, 0.8, -0.2],
              [0.9, 0.5, -0.4, 0.2, 0.7],
              [-1.2, 0.4, 0.6, -0.5, 0.1],
              [-0.8, -0.7, 1.1, -0.3, 1.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd27t2-S',
          },
        ],
        weightLayers: [
          {
            layerName: 'Parameter Perturbation Δθ (5 distinct) + Offset b',
            weights: [
              { id: 'd27t2-w1', symbol: 'Δθ₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd27t2-w2', symbol: 'Δθ₂', value: -0.1, tag: 'User-Defined' },
              { id: 'd27t2-w3', symbol: 'Δθ₃', value: 0.15, tag: 'User-Defined' },
              { id: 'd27t2-w4', symbol: 'Δθ₄', value: 0.05, tag: 'User-Defined' },
              { id: 'd27t2-w5', symbol: 'Δθ₅', value: -0.08, tag: 'User-Defined' },
            ],
            bias: { id: 'd27t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Sample count {{d27t2-N|N = 4|Constant}}; score matrix {{d27t2-S-r0c0|S|User-Defined}}.',
        steps: [
          {
            id: 'd27t2-s1',
            title: 'Compute Empirical Fisher Information Matrix F = ¼ SᵀS',
            formulaRich: 'Contract outer products of score rows $\\frac{1}{4} \\sum_{i=1}^4 s_i s_i^T$.',
            arithmeticRich:
              'F₁₁ = (1.4² + 0.9² + (−1.2)² + (−0.8)²) / 4 = 4.85 / 4 = 1.2125 | diag(F) = [1.2125, 0.3150, 0.4550, 0.2550, 0.5575]ᵀ (θ₁ carries 4.75× higher Fisher sensitivity than θ₄!).',
            resultId: 'd27t2-res-fim',
            resultDisplay: 'diag(F) = [1.2125, 0.3150, 0.4550, 0.2550, 0.5575]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd27t2-s2',
            title: 'Evaluate Second-Order KL Quadratic Form vs. Euclidean Distance',
            formulaRich: 'Compute $\\text{KL}_{\\text{quad}} = \\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta$ alongside Euclidean $\\frac{1}{2}\\|\\Delta\\theta\\|_2^2$.',
            arithmeticRich:
              'F Δθ = [0.23675, −0.03975, 0.01100, 0.08900, −0.05750]ᵀ | KL_FIM = 0.5 × Δθᵀ(F Δθ) = 0.03084 nats vs. Unweighted Euclidean 0.5 ||Δθ||₂² = 0.04070.',
            resultId: 'd27t2-res-kl',
            resultDisplay: '½ ΔθᵀFΔθ = 0.03084 nats (vs. Euc 0.04070)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The score covariance matrix gives {{d27t2-res-fim|Fisher sensitivities diag(F) = [1.2125..0.5575]|Formula-Defined}}, turning local KL divergence into exact Riemannian inner product {{d27t2-res-kl|0.03084 nats|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

S = np.array([
    [ 1.4, -0.6,  0.3,  0.8, -0.2],
    [ 0.9,  0.5, -0.4,  0.2,  0.7],
    [-1.2,  0.4,  0.6, -0.5,  0.1],
    [-0.8, -0.7,  1.1, -0.3,  1.3]
], dtype=np.float64)
dth = np.array([0.20, -0.10, 0.15, 0.05, -0.08])
F = 0.25 * (S.T @ S)
kl_fim = 0.5 * float(dth @ F @ dth)
euc = 0.5 * float(dth @ dth)
print("diag(F):", np.round(np.diag(F), 5))
print(f"KL_FIM: {kl_fim:.5f} | Euclidean 0.5||dth||^2: {euc:.5f}")`,
      pythonExpectedOutput: `diag(F): [1.2125 0.315  0.455  0.255  0.5575]
KL_FIM: 0.03084 | Euclidean 0.5||dth||^2: 0.04070`,
      recap: [
        'Locally around $\\theta$, KL divergence equals the quadratic Fisher metric $\\frac{1}{2}\\Delta\\theta^T F(\\theta)\\Delta\\theta$.',
        'Coordinates with larger Fisher diagonals strongly alter model probabilities and must take tighter steps.',
      ],
      traceEdges: [
        { from: 'd27t2-N', to: 'd27t2-res-fim' },
        { from: 'd27t2-term-fim', to: 'd27t2-res-fim' },
        { from: 'd27t2-w1', to: 'd27t2-res-kl' },
        { from: 'd27t2-w2', to: 'd27t2-res-kl' },
        { from: 'd27t2-w3', to: 'd27t2-res-kl' },
        { from: 'd27t2-w4', to: 'd27t2-res-kl' },
        { from: 'd27t2-w5', to: 'd27t2-res-kl' },
        { from: 'd27t2-b', to: 'd27t2-res-kl' },
        { from: 'd27t2-res-fim', to: 'd27t2-res-kl' },
        { from: 'd27t2-term-kl', to: 'd27t2-res-kl' },
      ],
    },
    {
      id: 'd27t3',
      dayNumber: 27,
      topicNumber: 3,
      title: 'Amari’s Natural Gradient (∇̃L = F⁻¹∇L) & Parameterization Invariance',
      subtitle: 'Steepest Descent Inside Fixed KL Radius Δ_KL Yields Parameter-Free Updates That Automatically Rescale Units',
      definition:
        'Solving for the steepest loss decrease subject to an exact Kullback-Leibler distribution budget $D_{\\text{KL}}(p_\\theta \\parallel p_{\\theta + \\Delta\\theta}) \\le \\Delta_{\\text{KL}}$ yields **Amari’s Natural Gradient**: $\\tilde{\\nabla} L = F(\\theta)^{-1} \\nabla L$, scaled by $\\eta = \\sqrt{2\\Delta_{\\text{KL}} / (g^T F^{-1} g)}$. Because Fisher covariance transforms contravariantly under smooth reparameterizations, natural gradient updates follow invariant trajectories independent of coordinate scaling.',
      roleInML:
        'Powers K-FAC (Kronecker-Factored Approximate Curvature) and Trust-Region methods—converging cleanly across ill-conditioned parameterizations where vanilla SGD stalls.',
      mathWorking: {
        mainFormulaLatex:
          '\\tilde{\\nabla} L = F^{-1} g,\\qquad \\Delta\\theta^* = -\\eta F^{-1} g,\\quad \\eta = \\sqrt{\\frac{2\\Delta_{\\text{KL}}}{g^T F^{-1} g}}',
        clickableTerms: [
          { id: 'd27t3-term-nat', latex: '\\tilde{\\nabla} L = F^{-1} g', label: 'Natural Gradient Direction' },
          { id: 'd27t3-term-eta', latex: '\\eta = \\sqrt{2\\Delta_{\\text{KL}} / (g^T F^{-1} g)}', label: 'Exact KL Trust Step Scale' },
        ],
        explanationSteps: [
          'Invert damped Fisher tensor $F = \\frac{1}{4} X^T X + 0.25 I_5$ against gradient $g$ to solve {{d27t3-term-nat|Amari natural gradient F⁻¹g|Formula-Defined}}.',
          'Compute exact {{d27t3-term-eta|trust-region step factor η = 0.40988|Formula-Defined}} so the resulting step hits $D_{\\text{KL}} = \\Delta_{\\text{KL}} = 0.05000$ verbatim.',
        ],
      },
      visual: {
        kind: 'd27t3_natural_grad_3d',
        title: 'Natural Gradient Preconditioning: Rescaling Steep Coordinate g vs. Invariant F⁻¹g',
        caption:
          'Adjust KL trust budget Δ_KL to watch the trust-region step size η scale Δθ while hitting the exact KL ellipse boundary.',
        is3D: false,
        controls: [
          { id: 'deltaKL', label: 'KL Trust Budget Δ_KL', min: 0.01, max: 0.15, step: 0.01, defaultValue: 0.05 },
        ],
      },
      example: {
        scenarioTitle: 'Solving Natural Gradient F⁻¹g Under Exact KL Trust Radius Δ_KL = 0.05',
        problemStatement:
          'From $4 \\times 5$ score-feature matrix $X$ giving damped Fisher tensor $F = \\frac{1}{4} X^T X + 0.25 I_5$ and loss gradient $g = [0.6, -0.4, 0.5, 0.3, -0.2]^T$ ($\\lambda_{\\text{damp}} = 0.25$), compute Amari’s natural gradient $\\tilde{g} = F^{-1} g$, exact trust scale $\\eta$ for $\\Delta_{\\text{KL}} = 0.05$, and verify $\\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta = 0.05000$.',
        matrices: [
          {
            id: 'd27t3-mat-X',
            symbol: 'X',
            label: 'Policy Score-Jacobian Matrix X (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.5, -0.5, 0.7, 0.3, -0.4],
              [0.8, 1.3, -0.6, 0.9, 0.2],
              [-1.1, 0.4, 1.6, -0.2, 0.5],
              [1.2, -0.9, 0.1, 1.4, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd27t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Loss Gradient g (5 distinct) + Fisher Damping λ',
            weights: [
              { id: 'd27t3-w1', symbol: 'g₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd27t3-w2', symbol: 'g₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd27t3-w3', symbol: 'g₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd27t3-w4', symbol: 'g₄', value: 0.3, tag: 'User-Defined' },
              { id: 'd27t3-w5', symbol: 'g₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd27t3-b', symbol: 'λ', value: 0.25, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Target KL trust budget {{d27t3-dkl|Δ_KL = 0.05|User-Defined}}; Jacobian rows {{d27t3-X-r0c0|X|User-Defined}}.',
        steps: [
          {
            id: 'd27t3-s1',
            title: 'Solve Linear System F g̃ = g for Natural Gradient Direction',
            formulaRich: 'Form $F = \\frac{1}{4} X^T X + 0.25 I_5$ and invert against $g$.',
            arithmeticRich:
              'Diag(F) = [1.6350, 0.9775, 1.1050, 0.9750, 0.4850] | g̃ = F⁻¹ g = [0.39849, −0.21790, 0.52329, 0.05755, 0.04966]ᵀ (Notice g₃ gets amplified while high-Fisher θ₁ gets damped!).',
            resultId: 'd27t3-res-gnat',
            resultDisplay: 'g̃ = [0.39849, −0.21790, 0.52329, 0.05755, 0.04966]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd27t3-s2',
            title: 'Scale Into KL Trust Radius Δ_KL = 0.05 & Verify Exact Constraint',
            formulaRich: 'Compute $\\eta = \\sqrt{2\\Delta_{\\text{KL}} / (g^T \\tilde{g})}$, $\\Delta\\theta = \\eta\\tilde{g}$, and $\\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta$.',
            arithmeticRich:
              'gᵀ g̃ = 0.59521 | η = √(0.10 / 0.59521) = 0.40988 | Δθ_nat = 0.40988 g̃ = [0.16333, −0.08931, 0.21449, 0.02359, 0.02036]ᵀ | KL Check ½ Δθᵀ F Δθ = 0.05000 (Exact Trust Boundary!).',
            resultId: 'd27t3-res-eta',
            resultDisplay: 'η = 0.40988 | Verified KL = 0.05000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Inverting the Fisher metric produces {{d27t3-res-gnat|Amari’s invariant direction g̃ = F⁻¹g|Formula-Defined}}, and scaling by {{d27t3-res-eta|η = 0.40988 hits exact Δ_KL = 0.05000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.5, -0.5,  0.7,  0.3, -0.4],
    [ 0.8,  1.3, -0.6,  0.9,  0.2],
    [-1.1,  0.4,  1.6, -0.2,  0.5],
    [ 1.2, -0.9,  0.1,  1.4, -0.7]
], dtype=np.float64)
g = np.array([0.6, -0.4, 0.5, 0.3, -0.2])
F = 0.25 * (X.T @ X) + 0.25 * np.eye(5)
g_nat = np.linalg.solve(F, g)
eta = np.sqrt(2 * 0.05 / float(g @ g_nat))
dth = eta * g_nat
print("g_nat:", np.round(g_nat, 5))
print(f"eta={eta:.5f} | KL_check={0.5 * float(dth @ F @ dth):.5f}")`,
      pythonExpectedOutput: `g_nat: [ 0.39849 -0.2179   0.52329  0.05755  0.04966]
eta=0.40988 | KL_check=0.05000`,
      recap: [
        'Amari’s natural gradient $F^{-1}\\nabla L$ points along the steepest descent direction in distribution space.',
        'Rescaling by $\\sqrt{2\\Delta_{\\text{KL}}/(g^T F^{-1} g)}$ enforces an exact KL step budget regardless of coordinate units.',
      ],
      traceEdges: [
        { from: 'd27t3-w1', to: 'd27t3-res-gnat' },
        { from: 'd27t3-w2', to: 'd27t3-res-gnat' },
        { from: 'd27t3-w3', to: 'd27t3-res-gnat' },
        { from: 'd27t3-w4', to: 'd27t3-res-gnat' },
        { from: 'd27t3-w5', to: 'd27t3-res-gnat' },
        { from: 'd27t3-b', to: 'd27t3-res-gnat' },
        { from: 'd27t3-term-nat', to: 'd27t3-res-gnat' },
        { from: 'd27t3-res-gnat', to: 'd27t3-res-eta' },
        { from: 'd27t3-dkl', to: 'd27t3-res-eta' },
        { from: 'd27t3-term-eta', to: 'd27t3-res-eta' },
      ],
    },
    {
      id: 'd27t4',
      dayNumber: 27,
      topicNumber: 4,
      title: 'KL Trust Region Constraints in RLHF (Natural Policy Gradient, TRPO & PPO)',
      subtitle: 'Clamping Each Policy Update Inside D_KL(π_old || π_new) ≈ 0.04 So Expected Reward Climbs Without Policy Collapse',
      definition:
        'During reinforcement learning from human feedback (**RLHF**), an oversized policy gradient step can send response probabilities to $0$ or $1$ irreversibly—causing **policy collapse**. **TRPO / Natural Policy Gradient** solves this via $\\max_{\\Delta\\theta} g^T \\Delta\\theta$ subject to $\\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta \\le \\delta$ ($\\delta = 0.04$), while **PPO** approximates this KL trust region efficiently via probability-ratio clipping $[1-\\epsilon, 1+\\epsilon]$.',
      roleInML:
        'Standard alignment guardrail inside InstructGPT, LLaMA-RLHF, and OpenAI PPO pipelines—raising human-preference reward smoothly while bounding distributional drift per update.',
      mathWorking: {
        mainFormulaLatex:
          '\\theta_{t+1} = \\theta_t + \\alpha_t F_t^{-1} g_t,\\qquad \\alpha_t = \\sqrt{\\frac{2\\delta}{g_t^T F_t^{-1} g_t}},\\qquad D_{\\text{KL}}(\\pi_{\\theta_t} \\parallel \\pi_{\\theta_{t+1}}) \\approx \\delta',
        clickableTerms: [
          { id: 'd27t4-term-fim', latex: 'F_t = \\sum_a \\pi_a (x_a - \\bar{x})(x_a - \\bar{x})^T', label: 'Softmax Policy Fisher Matrix' },
          { id: 'd27t4-term-trust', latex: 'D_{\\text{KL}}(\\pi_t \\parallel \\pi_{t+1}) \\le \\delta = 0.04', label: 'Bounded Policy Drift Guardrail' },
        ],
        explanationSteps: [
          'Compute the softmax policy score gradient $g_t = X^T [\\pi_t \\odot (r - \\mathbb{E}[r])]$ and exact {{d27t4-term-fim|policy Fisher tensor F_t|Formula-Defined}}.',
          'Take 4 Natural Policy Gradient trust-region steps bounded by {{d27t4-term-trust|per-step KL cap δ = 0.04|Formula-Defined}} and watch expected reward double $0.8351 \\to 1.9155$ safely.',
        ],
      },
      visual: {
        kind: 'd27t4_kl_trust_rlhf_3d',
        title: '3D RLHF Natural Policy Gradient Trajectory Inside Trust Region δ = 0.04',
        caption:
          'Adjust KL trust cap δ to watch how larger trust radii accelerate reward ascent E[r] at higher per-epoch KL shift.',
        is3D: true,
        controls: [
          { id: 'deltaTR', label: 'KL Trust Cap δ', min: 0.01, max: 0.08, step: 0.01, defaultValue: 0.04 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch RLHF Natural Policy Gradient / TRPO Loop With δ = 0.04 Trust Cap',
        problemStatement:
          'On 4 candidate LLM responses represented by $4\\times 5$ feature matrix $X$ with preference rewards $r = [2.2, 0.9, -0.4, -1.5]^T$ and initial policy $\\theta_0 = [0.30, 0.20, -0.10, 0.25, -0.15]^T$ ($\\lambda_F = 0.05$), run 4 Natural Policy Gradient trust-region epochs with $\\delta = 0.04$.',
        matrices: [
          {
            id: 'd27t4-mat-X',
            symbol: 'X',
            label: 'Candidate LLM Response Feature Matrix (4×5)',
            rowLabels: ['Best Resp 1', 'Good Resp 2', 'Weak Resp 3', 'Bad Resp 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.3, 0.8, -0.4, 0.9, 0.5],
              [0.6, 1.4, 0.3, -0.5, 0.7],
              [-0.7, 0.2, 1.5, 0.4, -0.6],
              [-1.2, -0.9, 0.1, 1.1, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd27t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Policy Weights θ₀ (5 distinct) + Fisher Reg λ_F',
            weights: [
              { id: 'd27t4-w1', symbol: 'θ₁', value: 0.3, tag: 'User-Defined' },
              { id: 'd27t4-w2', symbol: 'θ₂', value: 0.2, tag: 'User-Defined' },
              { id: 'd27t4-w3', symbol: 'θ₃', value: -0.1, tag: 'User-Defined' },
              { id: 'd27t4-w4', symbol: 'θ₄', value: 0.25, tag: 'User-Defined' },
              { id: 'd27t4-w5', symbol: 'θ₅', value: -0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd27t4-b', symbol: 'λ_F', value: 0.05, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Rewards {{d27t4-rew|r = [2.2, 0.9, −0.4, −1.5]ᵀ|User-Defined}}; KL trust cap {{d27t4-delta|δ = 0.04|User-Defined}}.',
        steps: [
          {
            id: 'd27t4-s0',
            title: 'Evaluate Baseline Policy π₀ & Expected Human Reward',
            formulaRich: 'Compute logits $z_0 = X \\theta_0$, softmax $\\pi_0$, and $\\mathbb{E}_{\\pi_0}[r]$.',
            arithmeticRich:
              'z₀ = [0.740, 0.270, −0.130, −0.230]ᵀ | π₀ = softmax(z₀) = [0.4021, 0.2513, 0.1684, 0.1524] norm → [0.4127, 0.2579, 0.1728, 0.1564] | Baseline Reward E[r] = 0.8351.',
            resultId: 'd27t4-res-init',
            resultDisplay: 'π₀=[0.413, 0.258, 0.173, 0.156] | E[r₀]=0.8351',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Natural Policy Ascent Inside Exact KL Cap',
            rewrittenFormulaLatex:
              '\\theta_1 = \\theta_0 + \\alpha_0 F_0^{-1} g_0,\\qquad \\alpha_0 = \\sqrt{0.08 / (g_0^T F_0^{-1} g_0)}',
            steps: [
              {
                id: 'd27t4-e1',
                title: 'Epoch 1 Trust-Region Update',
                formulaRich: 'Solve $F_0^{-1} g_0$, scale $\\alpha_0 = 0.2094$, and measure $\\text{KL}(\\pi_0\\parallel\\pi_1)$.',
                arithmeticRich:
                  'α₀ = 0.2094 | Reward climbs E[r]: 0.8351 → 1.1862 (+42%) | Exact Step KL(π₀ || π₁) = 0.03619 ≤ 0.04000 ✓.',
                resultId: 'd27t4-res-e1',
                resultDisplay: 'α₁=0.2094 | E[r]=1.1862 | KL=0.03619',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Curvature-Adapted Gain Amplification',
            rewrittenFormulaLatex:
              '\\theta_2 = \\theta_1 + \\alpha_1 F_1^{-1} g_1,\\qquad \\alpha_1 = \\sqrt{0.08 / (g_1^T F_1^{-1} g_1)}',
            steps: [
              {
                id: 'd27t4-e2',
                title: 'Epoch 2 Trust-Region Update',
                formulaRich: 'Recompute updated policy Fisher $F_1$ and scale step by $\\alpha_1 = 0.2309$.',
                arithmeticRich:
                  'α₁ = 0.2309 (Fisher scales up automatically as policy sharpens!) | Reward E[r]: 1.1862 → 1.4877 | Exact KL = 0.03464 ≤ 0.04000 ✓.',
                resultId: 'd27t4-res-e2',
                resultDisplay: 'α₂=0.2309 | E[r]=1.4877 | KL=0.03464',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Adaptive Step Expansion Near Preferred Mode',
            rewrittenFormulaLatex:
              '\\theta_3 = \\theta_2 + \\alpha_2 F_2^{-1} g_2,\\qquad \\alpha_2 = \\sqrt{0.08 / (g_2^T F_2^{-1} g_2)}',
            steps: [
              {
                id: 'd27t4-e3',
                title: 'Epoch 3 Trust-Region Update',
                formulaRich: 'Advance along $F_2^{-1} g_2$ with $\\alpha_2 = 0.2702$ and inspect reward gain.',
                arithmeticRich:
                  'α₂ = 0.2702 | Reward E[r]: 1.4877 → 1.7312 | Exact Step KL = 0.03291 ≤ 0.04000 ✓ (Zero Entropy Collapse!).',
                resultId: 'd27t4-res-e3',
                resultDisplay: 'α₃=0.2702 | E[r]=1.7312 | KL=0.03291',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'High-Reward Alignment Within Strict KL Budget',
            rewrittenFormulaLatex:
              '\\theta_4 = \\theta_3 + \\alpha_3 F_3^{-1} g_3,\\qquad \\alpha_3 = \\sqrt{0.08 / (g_3^T F_3^{-1} g_3)}',
            steps: [
              {
                id: 'd27t4-e4',
                title: 'Epoch 4 Aligned Policy',
                formulaRich: 'Complete Epoch 4 update with $\\alpha_3 = 0.3370$ and verify final reward vs. KL.',
                arithmeticRich:
                  'α₃ = 0.3370 | Final Reward E[r]: 1.7312 → 1.9155 (+129.4% gain!) | Exact Step KL = 0.03095 ≤ 0.04000 ✓.',
                resultId: 'd27t4-res-e4',
                resultDisplay: 'E[r₄]=1.9155 (+129%) | KL=0.03095 ≤ 0.04 ✓',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting from {{d27t4-res-init|baseline reward 0.8351|Formula-Defined}}, 4 Natural Policy Gradient trust updates keep every KL jump below $0.04$ while lifting aligned reward to {{d27t4-res-e4|1.9155 (+129%)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.3,  0.8, -0.4,  0.9,  0.5],
    [ 0.6,  1.4,  0.3, -0.5,  0.7],
    [-0.7,  0.2,  1.5,  0.4, -0.6],
    [-1.2, -0.9,  0.1,  1.1, -0.3]
], dtype=np.float64)
r = np.array([2.2, 0.9, -0.4, -1.5])
th = np.array([0.30, 0.20, -0.10, 0.25, -0.15])
delta = 0.04

def softmax(z):
    e = np.exp(z - np.max(z))
    return e / e.sum()

for ep in range(1, 5):
    pi = softmax(X @ th)
    er = float(pi @ r)
    g = X.T @ (pi * (r - er))
    Ex = pi @ X
    F = ((X - Ex).T @ np.diag(pi) @ (X - Ex)) + 0.05 * np.eye(5)
    nat = np.linalg.solve(F, g)
    alpha = np.sqrt(2 * delta / float(g @ nat))
    th = th + alpha * nat
    pi_new = softmax(X @ th)
    kl = float(np.sum(pi * np.log(pi / pi_new)))
    print(f"Ep {ep}: E[r]={er:.4f}->{float(pi_new@r):.4f} | alpha={alpha:.4f} | KL={kl:.5f}")`,
      pythonExpectedOutput: `Ep 1: E[r]=0.8351->1.1862 | alpha=0.2094 | KL=0.03619
Ep 2: E[r]=1.1862->1.4877 | alpha=0.2309 | KL=0.03464
Ep 3: E[r]=1.4877->1.7312 | alpha=0.2702 | KL=0.03291
Ep 4: E[r]=1.7312->1.9155 | alpha=0.3370 | KL=0.03095`,
      recap: [
        'KL trust-region updates bound distribution drift per step, preventing irreversible entropy collapse in RLHF.',
        'Natural Policy Gradient automatically adapts step magnitude $\\alpha_t$ to maintain constant information change.',
      ],
      traceEdges: [
        { from: 'd27t4-w1', to: 'd27t4-res-init' },
        { from: 'd27t4-w2', to: 'd27t4-res-init' },
        { from: 'd27t4-w3', to: 'd27t4-res-init' },
        { from: 'd27t4-w4', to: 'd27t4-res-init' },
        { from: 'd27t4-w5', to: 'd27t4-res-init' },
        { from: 'd27t4-b', to: 'd27t4-res-e1' },
        { from: 'd27t4-rew', to: 'd27t4-res-init' },
        { from: 'd27t4-delta', to: 'd27t4-res-e1' },
        { from: 'd27t4-term-fim', to: 'd27t4-res-e1' },
        { from: 'd27t4-term-trust', to: 'd27t4-res-e4' },
        { from: 'd27t4-res-init', to: 'd27t4-res-e1' },
        { from: 'd27t4-res-e1', to: 'd27t4-res-e2' },
        { from: 'd27t4-res-e2', to: 'd27t4-res-e3' },
        { from: 'd27t4-res-e3', to: 'd27t4-res-e4' },
      ],
    },
  ],
};
