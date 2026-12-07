import type { DayModule } from '../types/notes';

export const day37Module: DayModule = {
  dayNumber: 37,
  title: 'Jensen-Shannon & Wasserstein-1 Distance',
  shortLabel: 'JSD & Wasserstein-1',
  mlApplication: 'Solving Vanishing Gradients & Mode Collapse in Generative Models',
  topics: [
    {
      id: 'd37t1',
      dayNumber: 37,
      topicNumber: 1,
      title: 'Disjoint Support Failure: KL = ∞ & JSD = log(2) Constant with Zero Gradient',
      subtitle: 'Why Non-Overlapping Low-Dimensional Manifolds Shatter Standard GAN & KL Losses',
      definition:
        'When true image distribution $\\mathbb{P}_r$ and generator distribution $\\mathbb{P}_\\theta$ lie on **disjoint low-dimensional manifolds** in high-dimensional pixel space, **KL divergence** blows up ($D_{KL} = +\\infty$) whenever support differs, while **Jensen-Shannon Divergence** saturates flatly at constant $\\ln(2) \\approx 0.69315$ everywhere that supports do not intersect—yielding exact zero gradient $\\nabla_\\theta \\text{JSD}(\\mathbb{P}_r \\parallel \\mathbb{P}_\\theta) = \\mathbf{0}$ and halting generator learning.',
      roleInML:
        'Explains why early vanilla GAN training suffered catastrophic vanishing generator gradients whenever an optimal discriminator separated real vs. fake manifolds with 100% accuracy.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{supp}(\\mathbb{P}_r)\\cap\\text{supp}(\\mathbb{P}_\\theta)=\\varnothing \\implies \\text{JSD}(\\mathbb{P}_r\\parallel \\mathbb{P}_\\theta) = \\ln(2) \\approx 0.69315,\\qquad \\nabla_\\theta \\text{JSD} = \\mathbf{0}',
        clickableTerms: [
          { id: 'd37t1-term-kl', latex: 'D_{KL}(\\mathcal{N}(\\theta,\\sigma^2)\\parallel\\mathcal{N}(0,\\sigma^2)) = \\theta^2/(2\\sigma^2)', label: 'Disjoint KL Explosion' },
          { id: 'd37t1-term-jsd', latex: '\\text{JSD}(\\mathbb{P}_r\\parallel\\mathbb{P}_\\theta) \\equiv \\ln(2)', label: 'Flat JSD Saturation' },
        ],
        explanationSteps: [
          'Evaluate smooth Gaussian KL divergence $\\theta^2/(2\\sigma^2)$ across Row 1 ($\\sigma = 0.25$) vs. Row 2 ($\\sigma = 0.05$) of $M$ to observe {{d37t1-term-kl|KL exploding toward ∞ as manifolds sharpen|Formula-Defined}}.',
          'Check disjoint generator offset $\\theta = 1.5$ vs. $\\theta = 2.8$ in Row 3 & Row 4: {{d37t1-term-jsd|JSD locks flat at 0.69315 with ∇_θ JSD = 0.00000|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd37t1_disjoint_jsd_3d',
        title: 'Disjoint Manifold Divergence: Saturated Flat JSD Plateau vs. Exploding KL vs. Smooth W₁',
        caption:
          'Shift generator manifold separation θ and decrease noise width σ to watch JSD saturate completely flat (slope = 0) while Wasserstein-1 maintains constant slope 1.',
        is3D: false,
        controls: [
          { id: 'theta', label: 'Manifold Offset θ', min: 0.10, max: 3.00, step: 0.10, defaultValue: 1.50 },
          { id: 'sigma', label: 'Manifold Width σ', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring KL Blow-Up & Exact JSD Flat Saturation Across Shrinking Manifold Widths',
        problemStatement:
          'Given $4 \\times 5$ separation audit matrix $M$ measuring parallel manifolds shifted by $\\theta = 1.5$ and $\\theta = 2.8$ at widths $\\sigma = 0.25$ and $\\sigma = 0.05$, compute Gaussian KL divergence $D_{KL} = \\theta^2/(2\\sigma^2)$ and compare against exact disjoint discrete JSD $= \\ln(2)$.',
        matrices: [
          {
            id: 'd37t1-mat-M',
            symbol: 'M',
            label: 'Manifold Separation, Width & Disjoint Probability Table M (4×5)',
            rowLabels: ['KL(σ=0.25)', 'KL(σ=0.05)', 'Disj Real P', 'Disj Fake Q'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [1.50, 0.25, 18.00, 2.80, 62.72],
              [1.51, 0.05, 450.00, 2.81, 1568.00],
              [0.44, 0.36, 0.20, 0.0001, 0.0002],
              [0.0003, 0.0004, 0.0005, 0.58, 0.42],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd37t1-M',
          },
        ],
        givenValuesRich:
          'Offset {{d37t1-theta|θ = 1.5 vs. 2.8|User-Defined}}; manifold thickness {{d37t1-sig|σ ∈ {0.25, 0.05}|User-Defined}}; disjoint supports {{d37t1-disj|P (bins 1–3), Q (bins 4–5)|User-Defined}}.',
        steps: [
          {
            id: 'd37t1-s1',
            title: 'Compute Gaussian KL Blow-Up as Manifold Noise Shrinks (σ → 0)',
            formulaRich: 'Evaluate $D_{KL}(\\mathcal{N}(\\theta, \\sigma^2)\\parallel\\mathcal{N}(0,\\sigma^2)) = \\theta^2/(2\\sigma^2)$.',
            arithmeticRich:
              'At θ=1.5, σ=0.25: KL = 2.25/(2×0.0625) = 18.00000; σ=0.05 → KL = 2.25/0.005 = 450.00000 | At θ=2.8, σ=0.05: KL = 7.84/0.005 = 1568.00000 → ∞.',
            resultId: 'd37t1-res-kl',
            resultDisplay: 'KL: 18.0 → 450.0 → 1568.0 (→ ∞)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd37t1-s2',
            title: 'Confirm Disjoint JSD Saturates at Constant ln(2) With Zero Gradient',
            formulaRich: 'With $M_{\\text{mix}} = \\tfrac{1}{2}(P + Q)$ on disjoint bins, evaluate $\\text{JSD}(P\\parallel Q)$.',
            arithmeticRich:
              'Every active P bin has M_i = P_i/2 → ln(P_i/M_i) = ln(2); similarly for Q | JSD(θ=1.5) = ln(2) = 0.69315 = JSD(θ=2.8) | ΔJSD/Δθ = (0.69315 − 0.69315)/1.3 = 0.00000!',
            resultId: 'd37t1-res-jsd',
            resultDisplay: 'JSD ≡ 0.69315 | ∇_θ JSD = 0.00000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'When supports do not overlap, {{d37t1-res-kl|KL explodes to infinity|Formula-Defined}} while {{d37t1-res-jsd|JSD freezes flat at ln(2) = 0.69315 with zero gradient|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([0.44, 0.36, 0.20, 0.0, 0.0])
Q = np.array([0.0, 0.0, 0.0, 0.58, 0.42])
M = 0.5 * (P + Q)
jsd = 0.5 * (np.sum(P[P > 0] * np.log(P[P > 0] / M[P > 0])) + np.sum(Q[Q > 0] * np.log(Q[Q > 0] / M[Q > 0])))
for sig in [0.25, 0.05]:
    kl = 1.5 ** 2 / (2.0 * sig ** 2)
    print(f"sigma={sig:.2f}: KL(N(1.5)||N(0))={kl:.5f}")
print(f"Disjoint JSD = {jsd:.5f} (exact ln(2)={np.log(2):.5f}), grad = 0.00000")`,
      pythonExpectedOutput: `sigma=0.25: KL(N(1.5)||N(0))=18.00000
sigma=0.05: KL(N(1.5)||N(0))=450.00000
Disjoint JSD = 0.69315 (exact ln(2)=0.69315), grad = 0.00000`,
      recap: [
        'Disjoint low-dimensional manifolds make $D_{KL}$ diverge to $+\\infty$ and lock JSD identically at $\\ln(2)$.',
        'A constant plateau loss delivers $\\nabla_\\theta \\text{JSD} = \\mathbf{0}$, paralyzing generator updates whenever a discriminator is too accurate.',
      ],
      traceEdges: [
        { from: 'd37t1-theta', to: 'd37t1-res-kl' },
        { from: 'd37t1-sig', to: 'd37t1-res-kl' },
        { from: 'd37t1-term-kl', to: 'd37t1-res-kl' },
        { from: 'd37t1-disj', to: 'd37t1-res-jsd' },
        { from: 'd37t1-term-jsd', to: 'd37t1-res-jsd' },
      ],
    },
    {
      id: 'd37t2',
      dayNumber: 37,
      topicNumber: 2,
      title: 'Jensen-Shannon Divergence (JSD) Symmetrization & Original GAN Objective',
      subtitle: 'Measuring Divergence via Midpoint Mixture M = ½(P + Q) & Proving V(D*, G) = −ln(4) + 2·JSD',
      definition:
        '**Jensen-Shannon Divergence** symmetrizes and smooths KL divergence around the average distribution $M = \\tfrac{1}{2}(P + Q)$: $\\text{JSD}(P\\parallel Q) = \\tfrac{1}{2}D_{KL}(P\\parallel M) + \\tfrac{1}{2}D_{KL}(Q\\parallel M)$, guaranteeing $0 \\le \\text{JSD} \\le \\ln(2)$ and metric square-root $\\sqrt{\\text{JSD}}$. Goodfellow et al. proved that maximizing the optimal original GAN discriminator $D^*(x) = \\frac{p(x)}{p(x)+q(x)}$ turns the generator objective into $V(D^*, G) = -\\ln(4) + 2\\,\\text{JSD}(P\\parallel Q)$.',
      roleInML:
        'Connects minimax adversarial game theory directly to information geometry, explaining both original GAN convergence and its bounded-divergence weakness.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{JSD}(P\\parallel Q) = \\tfrac{1}{2}D_{KL}(P\\parallel M) + \\tfrac{1}{2}D_{KL}(Q\\parallel M),\\quad D^*(x)=\\frac{p(x)}{p(x)+q(x)} \\implies V(D^*,G)=2\\,\\text{JSD}(P\\parallel Q)-\\ln 4',
        clickableTerms: [
          { id: 'd37t2-term-jsd', latex: '\\text{JSD}(P\\parallel Q)', label: 'Symmetric Mixture Divergence' },
          { id: 'd37t2-term-gan', latex: 'V(D^*,G) = 2\\,\\text{JSD} - \\ln(4)', label: 'Optimal GAN Minimax Identity' },
        ],
        explanationSteps: [
          'Form midpoint $M = \\tfrac{1}{2}(P+Q)$ from Rows 1–2 and compute {{d37t2-term-jsd|symmetric JSD(P ‖ Q) = 0.05200 nats|Formula-Defined}}.',
          'Compute optimal discriminator $D^* = P/(P+Q)$ to verify exact {{d37t2-term-gan|GAN minimax value V(D*,G) = −1.28229 = 2·JSD − ln(4)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd37t2_jsd_gan_3d',
        title: 'Midpoint Mixture M = ½(P+Q), Bayes Discriminator D*(x) & Minimax JSD Surface',
        caption:
          'Slide generator mixture shift α between target P and rival Q to watch JSD drop smoothly to 0 and optimal GAN loss approach its −ln(4) = −1.3863 global saddle.',
        is3D: false,
        controls: [
          { id: 'alpha', label: 'Mix Weight α (Q → P)', min: 0.00, max: 1.00, step: 0.05, defaultValue: 0.00 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Midpoint M, Symmetric JSD & Optimal GAN Discriminator Value V(D*, G)',
        problemStatement:
          'Using $4 \\times 5$ matrix $M$ containing real data distribution $P = [0.46, 0.24, 0.16, 0.09, 0.05]$ and overlapping generator $Q = [0.18, 0.27, 0.25, 0.19, 0.11]$, compute $M_{\\text{mix}} = \\tfrac{1}{2}(P+Q)$, $\\text{JSD}(P\\parallel Q)$, $D^*(x_i)$, and verify $V(D^*, G) = 2\\,\\text{JSD} - \\ln(4)$.',
        matrices: [
          {
            id: 'd37t2-mat-M',
            symbol: 'M',
            label: 'Overlapping Real P, Fake Q, Mixture M_mix & Bayes Critic D* (4×5)',
            rowLabels: ['Real P', 'Fake Q', 'M_mix', 'Bayes D*'],
            colLabels: ['b₁', 'b₂', 'b₃', 'b₄', 'b₅'],
            values: [
              [0.46, 0.24, 0.16, 0.09, 0.05],
              [0.18, 0.27, 0.25, 0.19, 0.11],
              [0.3200, 0.2550, 0.2050, 0.1400, 0.0800],
              [0.7188, 0.4706, 0.3902, 0.3214, 0.3125],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd37t2-M',
          },
        ],
        givenValuesRich:
          'Overlapping distributions {{d37t2-pq|P (Row 1) and Q (Row 2)|User-Defined}}; exact midpoint {{d37t2-mix|M_mix = ½(P + Q)|Formula-Defined}}.',
        steps: [
          {
            id: 'd37t2-s1',
            title: 'Evaluate Forward KLs Against Midpoint M_mix & Symmetric JSD',
            formulaRich: 'Compute $\\text{JSD}(P\\parallel Q) = \\tfrac{1}{2}[D_{KL}(P\\parallel M_{\\text{mix}}) + D_{KL}(Q\\parallel M_{\\text{mix}})]$.',
            arithmeticRich:
              'KL(P ‖ M_mix) = 0.04947 nats | KL(Q ‖ M_mix) = 0.05453 nats | JSD(P ‖ Q) = 0.5 × (0.04947 + 0.05453) = 0.05200 nats (≤ ln 2 ✓).',
            resultId: 'd37t2-res-jsd',
            resultDisplay: 'JSD(P ‖ Q) = 0.05200 nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd37t2-s2',
            title: 'Verify Exact GAN Minimax Identity V(D*, G) = 2·JSD − ln(4)',
            formulaRich: 'Evaluate $V(D^*, G) = \\sum_i [p_i\\ln D^*_i + q_i\\ln(1 - D^*_i)]$.',
            arithmeticRich:
              'D* = [0.7188, 0.4706, 0.3902, 0.3214, 0.3125] | V(D*, G) = −1.28229 | Check: 2 × 0.05200 − 1.38629 = −1.28229 (Exact match ✓).',
            resultId: 'd37t2-res-gan',
            resultDisplay: 'V(D*, G) = −1.28229 (Exact ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Symmetric midpoint smoothing yields {{d37t2-res-jsd|JSD = 0.05200|Formula-Defined}}, identically governing the optimal GAN minimax value {{d37t2-res-gan|V(D*, G) = −1.28229|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([0.46, 0.24, 0.16, 0.09, 0.05])
Q = np.array([0.18, 0.27, 0.25, 0.19, 0.11])
M = 0.5 * (P + Q)
jsd = 0.5 * (np.sum(P * np.log(P / M)) + np.sum(Q * np.log(Q / M)))
D_star = P / (P + Q)
V_gan = float(np.sum(P * np.log(D_star) + Q * np.log(1.0 - D_star)))
print(f"JSD={jsd:.5f} | V(D*,G)={V_gan:.5f} | 2*JSD-ln4={2*jsd-np.log(4):.5f}")`,
      pythonExpectedOutput: `JSD=0.05200 | V(D*,G)=-1.28229 | 2*JSD-ln4=-1.28229`,
      recap: [
        'JSD averages $D_{KL}(P\\parallel M)$ and $D_{KL}(Q\\parallel M)$ around midpoint $M = \\tfrac{1}{2}(P+Q)$, eliminating division-by-zero blowups.',
        'Minimizing original GAN objective with optimal $D^*$ strictly minimizes $2\\,\\text{JSD}(P\\parallel Q) - \\ln 4$.',
      ],
      traceEdges: [
        { from: 'd37t2-pq', to: 'd37t2-res-jsd' },
        { from: 'd37t2-mix', to: 'd37t2-res-jsd' },
        { from: 'd37t2-term-jsd', to: 'd37t2-res-jsd' },
        { from: 'd37t2-res-jsd', to: 'd37t2-res-gan' },
        { from: 'd37t2-term-gan', to: 'd37t2-res-gan' },
      ],
    },
    {
      id: 'd37t3',
      dayNumber: 37,
      topicNumber: 3,
      title: "Wasserstein-1 (Earth Mover's) Distance: Minimum Transport Work & Linear Gradients",
      subtitle: 'Geometry-Aware Optimal Transport Cost W₁(P, Q) Over Joint Couplings Π(P, Q) With Non-Vanishing Slope',
      definition:
        "**Wasserstein-1 (Earth Mover's) Distance** $W_1(P, Q) = \\inf_{\\gamma \\in \\Pi(P,Q)} \\mathbb{E}_{(x,y)\\sim\\gamma}[\\|x - y\\|]$ computes the minimum total work (mass $\\times$ distance) required to physically transport probability pile $P$ onto target pile $Q$. In 1D over sorted atoms $x_{(i)}, y_{(i)}$, optimal transport pairs quantiles directly: $W_1 = \\frac{1}{n}\\sum_i |x_{(i)} - y_{(i)}|$, giving constant unit gradient $+1$ everywhere—even when $P$ and $Q$ are totally disjoint!",
      roleInML:
        'Replaces saturation-prone KL/JSD metrics in WGANs, Diffusion bridge matching, and Sinkhorn alignment because Wasserstein distance scales linearly with spatial separation.',
      mathWorking: {
        mainFormulaLatex:
          'W_1(P, Q) = \\inf_{\\gamma\\in\\Pi(P,Q)} \\mathbb{E}_{(x,y)\\sim\\gamma}\\big[\\|x-y\\|\\big] = \\frac{1}{n}\\sum_{i=1}^n |x_{(i)} - y_{(i)}|,\\qquad \\frac{\\partial W_1}{\\partial \\theta} = \\pm 1',
        clickableTerms: [
          { id: 'd37t3-term-ot', latex: '\\inf_{\\gamma\\in\\Pi(P,Q)} \\mathbb{E}[\\|x-y\\|]', label: 'Primal Optimal Transport Coupling' },
          { id: 'd37t3-term-grad', latex: '\\partial W_1 / \\partial \\theta = 1.0', label: 'Constant Disjoint Gradient' },
        ],
        explanationSteps: [
          'Pair sorted atoms of $P$ (Row 1) with $Q$ (Row 2) via optimal quantile transport to obtain {{d37t3-term-ot|exact transport cost W₁ = 1.32000|Formula-Defined}}.',
          'Contrast against flat JSD ($\\ln 2$) across arbitrary shifts $\\theta$: verify {{d37t3-term-grad|non-vanishing linear gradient ∂W₁/∂θ = +1.0|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd37t3_wasserstein_emd_3d',
        title: "Earth Mover's Transport Vectors & Linear W₁(δ₀, δ_θ) vs. Saturated JSD",
        caption:
          'Drag target shift θ to watch the physical mass transport distances grow linearly (slope 1) even after supports separate completely and JSD turns completely horizontal.',
        is3D: false,
        controls: [
          { id: 'shift', label: 'Mean Pile Shift Δ', min: 0.10, max: 3.00, step: 0.10, defaultValue: 1.32 },
        ],
      },
      example: {
        scenarioTitle: 'Computing 1D Empirical Wasserstein-1 Transport Cost Across Disjoint Atom Piles',
        problemStatement:
          'Consider 5 uniform real samples $x = [0.4, 1.1, 1.9, 2.7, 3.6]$ (Row 1) and 5 generator samples $y = [1.8, 2.3, 3.2, 4.1, 4.9]$ (Row 2) stored in $4 \\times 5$ transport table $M$. Compute exact 1D optimal transport cost $W_1(P, Q)$ and verify constant shift sensitivity $\\partial W_1 / \\partial \\Delta = 1.0$.',
        matrices: [
          {
            id: 'd37t3-mat-M',
            symbol: 'M',
            label: 'Sorted Empirical Atoms P, Fake Q & Transport Cost Table M (4×5)',
            rowLabels: ['Real x_(i)', 'Fake y_(i)', 'Shift +0.51', 'Weights'],
            colLabels: ['a₁', 'a₂', 'a₃', 'a₄', 'a₅'],
            values: [
              [0.40, 1.10, 1.90, 2.70, 3.60],
              [1.80, 2.30, 3.20, 4.10, 4.90],
              [2.31, 2.81, 3.71, 4.61, 5.41],
              [0.19, 0.21, 0.22, 0.18, 0.20],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd37t3-M',
          },
        ],
        givenValuesRich:
          'Sorted real atoms {{d37t3-p|x_(i) (Row 1)|User-Defined}}; disjoint fake atoms {{d37t3-q|y_(i) (Row 2)|User-Defined}}.',
        steps: [
          {
            id: 'd37t3-s1',
            title: 'Compute Optimal Monotone Quantile Pairing Transport Distances |y_(i) − x_(i)|',
            formulaRich: 'By monotone quantile coupling in 1D, optimal plan pairs $x_{(i)} \\leftrightarrow y_{(i)}$ termwise.',
            arithmeticRich:
              '|y − x| = [|1.8−0.4|, |2.3−1.1|, |3.2−1.9|, |4.1−2.7|, |4.9−3.6|] = [1.40, 1.20, 1.30, 1.40, 1.30] | W₁(P, Q) = (1.40+1.20+1.30+1.40+1.30)/5 = 6.60/5 = 1.32000.',
            resultId: 'd37t3-res-w1',
            resultDisplay: 'W₁(P, Q) = 1.32000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd37t3-s2',
            title: 'Verify Exact Unit Gradient ∂W₁/∂Δ = 1.0 Under +0.5 Shift (Row 3)',
            formulaRich: 'Recompute transport cost when fake pile shifts outward by $\\Delta = +0.50$.',
            arithmeticRich:
              'Shifted diffs = [1.90, 1.70, 1.80, 1.90, 1.80] | W₁′ = 9.10/5 = 1.82000 | ΔW₁/Δ = (1.82000 − 1.32000)/0.50 = +1.00000 (Clean, non-vanishing gradient ✓).',
            resultId: 'd37t3-res-grad',
            resultDisplay: '∂W₁/∂Δ = +1.00000 (Non-Vanishing ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Quantile pairing finds exact work {{d37t3-res-w1|W₁ = 1.32000|Formula-Defined}} and preserves a steady {{d37t3-res-grad|unit slope ∂W₁/∂Δ = +1.00000|Formula-Defined}} where JSD collapses to zero gradient.',
      },
      pythonCode: `import numpy as np

x = np.array([0.4, 1.1, 1.9, 2.7, 3.6])
y = np.array([1.8, 2.3, 3.2, 4.1, 4.9])
w1 = float(np.mean(np.abs(np.sort(y) - np.sort(x))))
w1_shift = float(np.mean(np.abs((np.sort(y) + 0.5) - np.sort(x))))
print(f"W1={w1:.5f} | W1(+0.5)={w1_shift:.5f} | slope={(w1_shift-w1)/0.5:.5f}")`,
      pythonExpectedOutput: `W1=1.32000 | W1(+0.5)=1.82000 | slope=1.00000`,
      recap: [
        'Wasserstein-1 measures physical earth-moving work $\\inf \\mathbb{E}[\\|x - y\\|]$, remaining continuous and differentiable on disjoint manifolds.',
        'In 1D, optimal coupling simply matches sorted order statistics ($W_1 = \\frac{1}{n}\\sum |x_{(i)} - y_{(i)}|$), yielding non-vanishing linear gradients.',
      ],
      traceEdges: [
        { from: 'd37t3-p', to: 'd37t3-res-w1' },
        { from: 'd37t3-q', to: 'd37t3-res-w1' },
        { from: 'd37t3-term-ot', to: 'd37t3-res-w1' },
        { from: 'd37t3-res-w1', to: 'd37t3-res-grad' },
        { from: 'd37t3-term-grad', to: 'd37t3-res-grad' },
      ],
    },
    {
      id: 'd37t4',
      dayNumber: 37,
      topicNumber: 4,
      title: 'Kantorovich-Rubinstein Duality & 1-Lipschitz Critic Penalty in WGAN-GP',
      subtitle: 'Converting Intractable Coupling Infimum Into Gradient-Penalized 1-Lipschitz Neural Critics Over 4 Epochs',
      definition:
        'Solving the primal infimum over all joint couplings $\\Pi(\\mathbb{P}_r, \\mathbb{P}_\\theta)$ is intractable in high dimensions. **Kantorovich-Rubinstein Duality** converts it into a maximization over scalar **1-Lipschitz critic functions**: $W_1(\\mathbb{P}_r, \\mathbb{P}_\\theta) = \\sup_{\\|f\\|_L \\le 1} \\big(\\mathbb{E}_{\\mathbb{P}_r}[f(x)] - \\mathbb{E}_{\\mathbb{P}_\\theta}[f(x)]\\big)$. **WGAN-GP** enforces $\\|\\nabla_{\\hat{x}} f_w(\\hat{x})\\|_2 \\approx 1$ along random interpolations via gradient penalty $\\lambda(\\|\\nabla f_w\\|_2 - 1)^2$.',
      roleInML:
        'Powers stable WGAN-GP critic training and Lipschitz-constrained neural discriminators with meaningful loss curves tracking sample quality.',
      mathWorking: {
        mainFormulaLatex:
          'W_1(\\mathbb{P}_r,\\mathbb{P}_\\theta) = \\sup_{\\|f\\|_L\\le 1}\\!\\left(\\mathbb{E}_{\\mathbb{P}_r}[f(x)] - \\mathbb{E}_{\\mathbb{P}_\\theta}[f(x)]\\right),\\quad \\mathcal{L}_D = -(f_w(x_r)-f_w(x_g)) + \\lambda\\big(\\|\\nabla_{\\hat{x}} f_w\\|_2 - 1\\big)^2',
        clickableTerms: [
          { id: 'd37t4-term-dual', latex: 'f_w(x_r) - f_w(x_g)', label: 'Kantorovich-Rubinstein Critic Gap' },
          { id: 'd37t4-term-gp', latex: '\\lambda(\\|\\nabla f_w\\|_2 - 1)^2', label: 'WGAN-GP 1-Lipschitz Gradient Penalty' },
        ],
        explanationSteps: [
          'Evaluate initial linear critic $f_{w_0}(x) = w_0^\\top x$ gap between real sample $x_r$ and fake sample $x_g$, revealing true Euclidean $W_1 = 2.06155$.',
          'Iterate 4 gradient-penalized critic updates minimizing $\\mathcal{L}_D$ using {{d37t4-term-dual|KR critic gap|Formula-Defined}} and {{d37t4-term-gp|WGAN-GP λ=15 penalty|Formula-Defined}} until $\\|w_4\\|_2 \\approx 1.00369$ and dual estimates recover $2.06232$.',
        ],
      },
      visual: {
        kind: 'd37t4_wgan_gp_3d',
        title: 'WGAN-GP Critic Weights Approaching the 1-Lipschitz Unit Circle (||w||₂ → 1)',
        caption:
          'Adjust penalty strength λ to inspect how critic vector w_t converges smoothly onto the unit circle ||w||₂ = 1 aligned with x_r − x_g to measure exact Wasserstein-1 distance.',
        is3D: false,
        controls: [
          { id: 'lam', label: 'Gradient Penalty λ', min: 1.0, max: 25.0, step: 1.0, defaultValue: 15.0 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch WGAN-GP Critic Training Recovering Exact 2D Wasserstein-1 Distance',
        problemStatement:
          'Given real point $x_r = [2.1, 1.7]$, generated point $x_g = [0.5, 0.4]$ (separation $d = x_r - x_g = [1.6, 1.3]$, true $W_1 = \\|d\\|_2 = 2.06155$), linear critic $f_w(x) = w^\\top x$ initialized at $w_0 = [0.30, 0.20]$, penalty $\\lambda = 15.0$, and step size $\\eta = 0.015$, train $w_t$ for 4 epochs minimizing $\\mathcal{L}_D = -w^\\top d + \\lambda(\\|w\\|_2 - 1)^2$.',
        matrices: [
          {
            id: 'd37t4-mat-M',
            symbol: 'M',
            label: 'Real vs. Generated Vectors & Initial Critic Diagnostics M (4×5)',
            rowLabels: ['Real/Fake', 'Init w₀', 'Hypers', 'Epoch Ref'],
            colLabels: ['x₁', 'x₂', 'd_k', 'norm', 'meta'],
            values: [
              [2.10, 1.70, 0.50, 0.40, 1.60],
              [0.30, 0.20, 0.36056, 0.74, 5.39335],
              [15.00, 0.015, 2.06155, 6.13335, 1.30],
              [0.82784, 0.56751, 1.00369, 2.06232, 0.00020],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd37t4-M',
          },
        ],
        givenValuesRich:
          'Difference vector {{d37t4-diff|d = x_r − x_g = [1.6, 1.3], ||d||₂ = 2.06155|User-Defined}}; initial critic {{d37t4-w0|w₀ = [0.30, 0.20]|User-Defined}}; penalty & step {{d37t4-hp|λ = 15.0, η = 0.015|User-Defined}}.',
        steps: [
          {
            id: 'd37t4-s1',
            title: 'Evaluate Epoch 0 Initial Dual Score, Gradient Penalty & Loss',
            formulaRich: 'Compute $\\|w_0\\|_2$, dual gap $w_0^\\top d$, GP term $15(\\|w_0\\|_2-1)^2$, and $\\mathcal{L}_D(w_0)$.',
            arithmeticRich:
              '||w₀||₂ = √(0.09 + 0.04) = 0.36056 | Dual = 0.30×1.6 + 0.20×1.3 = 0.74000 | GP₀ = 15×(0.36056 − 1)² = 6.13335 | L_D(w₀) = −0.74000 + 6.13335 = +5.39335.',
            resultId: 'd37t4-res-init',
            resultDisplay: '‖w₀‖=0.36056 | Dual=0.74000 | GP=6.13335',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Critic Scales Rapidly Toward Unit Sphere & Halves Gradient Penalty',
            rewrittenFormulaLatex: 'w_1 = w_0 - 0.015\\big(-d + 30(\\|w_0\\|_2 - 1)\\tfrac{w_0}{\\|w_0\\|_2}\\big) = [0.56342,\\,0.37912]',
            steps: [
              {
                id: 'd37t4-e1',
                title: 'WGAN-GP Update 1',
                formulaRich: 'Update $w_1$ combining positive alignment toward $d$ and GP expansion toward $\\|w\\|_2 = 1$.',
                arithmeticRich:
                  'w₁ = [0.56342, 0.37912] | ||w₁||₂ = 0.67910 | Dual₁ = 1.39433 | GP₁ = 1.54468 | L₁ = +0.15035.',
                resultId: 'd37t4-res-e1',
                resultDisplay: 'w₁=[0.56342,0.37912] | Dual=1.39433',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Dual Objective Crosses Negative Threshold as Slope Approaches 1-Lipschitz',
            rewrittenFormulaLatex: 'w_2 = [0.70723,\\,0.47923],\\quad \\|w_2\\|_2 = 0.85431,\\quad \\text{GP}_2 = 0.31840',
            steps: [
              {
                id: 'd37t4-e2',
                title: 'WGAN-GP Update 2',
                formulaRich: 'Observe steep GP decay from 1.54468 down to 0.31840.',
                arithmeticRich:
                  'w₂ = [0.70723, 0.47923] | ||w₂||₂ = 0.85431 | Dual₂ = 1.75457 | GP₂ = 0.31840 | L₂ = −1.43617.',
                resultId: 'd37t4-res-e2',
                resultDisplay: 'w₂=[0.70723,0.47923] | Dual=1.75457',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Critic Enters Narrow Neighborhood of Optimal Unit Normal d/‖d‖₂',
            rewrittenFormulaLatex: 'w_3 = [0.78551,\\,0.53551],\\quad \\|w_3\\|_2 = 0.95068,\\quad \\text{GP}_3 = 0.03649',
            steps: [
              {
                id: 'd37t4-e3',
                title: 'WGAN-GP Update 3',
                formulaRich: 'Track critic dual score reaching 94.7% of true Wasserstein-1 distance.',
                arithmeticRich:
                  'w₃ = [0.78551, 0.53551] | ||w₃||₂ = 0.95068 | Dual₃ = 1.95297 | GP₃ = 0.03649 | L₃ = −1.91648.',
                resultId: 'd37t4-res-e3',
                resultDisplay: 'w₃=[0.78551,0.53551] | Dual=1.95297',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Near-Exact 1-Lipschitz Lock & Convergence to True W₁ = 2.06155',
            rewrittenFormulaLatex: 'w_4 = [0.82784,\\,0.56751],\\quad \\|w_4\\|_2 = 1.00369,\\quad \\text{Dual}_4 = 2.06232 \\approx W_1',
            steps: [
              {
                id: 'd37t4-e4',
                title: 'WGAN-GP Update 4',
                formulaRich: 'Confirm gradient penalty collapses to 0.00020 and dual gap locks onto true W₁.',
                arithmeticRich:
                  'w₄ = [0.82784, 0.56751] | ||w₄||₂ = 1.00369 | GP₄ = 0.00020 (−99.997%) | Dual₄ = 2.06232 vs True W₁ = 2.06155 (Error 0.04% ✓).',
                resultId: 'd37t4-res-e4',
                resultDisplay: '‖w₄‖=1.00369 | Dual=2.06232 ≈ W₁',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting from {{d37t4-res-init|‖w₀‖ = 0.36056 (GP 6.13335)|Formula-Defined}}, WGAN-GP locks onto the 1-Lipschitz sphere at {{d37t4-res-e4|‖w₄‖ = 1.00369 with Dual = 2.06232 ≈ W₁ (2.06155)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

diff = np.array([1.6, 1.3])
w = np.array([0.30, 0.20])
lam, eta = 15.0, 0.015
for ep in range(5):
    norm = float(np.linalg.norm(w))
    dual = float(np.dot(w, diff))
    gp = lam * (norm - 1.0) ** 2
    print(f"Ep {ep}: ||w||={norm:.5f} | Dual={dual:.5f} | GP={gp:.5f} | Loss={-dual+gp:.5f}")
    grad = -diff + 2.0 * lam * (norm - 1.0) * (w / norm)
    w = w - eta * grad`,
      pythonExpectedOutput: `Ep 0: ||w||=0.36056 | Dual=0.74000 | GP=6.13335 | Loss=5.39335
Ep 1: ||w||=0.67910 | Dual=1.39433 | GP=1.54468 | Loss=0.15035
Ep 2: ||w||=0.85431 | Dual=1.75457 | GP=0.31840 | Loss=-1.43617
Ep 3: ||w||=0.95068 | Dual=1.95297 | GP=0.03649 | Loss=-1.91648
Ep 4: ||w||=1.00369 | Dual=2.06232 | GP=0.00020 | Loss=-2.06211`,
      recap: [
        'Kantorovich-Rubinstein Duality turns optimal transport into maximizing critic score gap $\\mathbb{E}_{\\mathbb{P}_r}[f] - \\mathbb{E}_{\\mathbb{P}_\\theta}[f]$ subject to $\\|f\\|_L \\le 1$.',
        'WGAN-GP replaces crude weight clipping with smooth penalty $\\lambda(\\|\\nabla_{\\hat{x}} f\\|_2 - 1)^2$, driving the critic onto the optimal gradient-norm-1 manifold.',
      ],
      traceEdges: [
        { from: 'd37t4-diff', to: 'd37t4-res-init' },
        { from: 'd37t4-w0', to: 'd37t4-res-init' },
        { from: 'd37t4-hp', to: 'd37t4-res-e1' },
        { from: 'd37t4-term-dual', to: 'd37t4-res-init' },
        { from: 'd37t4-term-gp', to: 'd37t4-res-init' },
        { from: 'd37t4-res-init', to: 'd37t4-res-e1' },
        { from: 'd37t4-res-e1', to: 'd37t4-res-e2' },
        { from: 'd37t4-res-e2', to: 'd37t4-res-e3' },
        { from: 'd37t4-res-e3', to: 'd37t4-res-e4' },
      ],
    },
  ],
};
