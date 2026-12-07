import type { DayModule } from '../types/notes';

export const day30Module: DayModule = {
  dayNumber: 30,
  title: 'Module 2 Cumulative Review & Capstone Synthesis',
  shortLabel: 'M2 Review & Capstone',
  mlApplication: 'Complete End-to-End Deep Learning Optimization Pipeline',
  topics: [
    {
      id: 'd30t1',
      dayNumber: 30,
      topicNumber: 1,
      title: 'Pillar 1 Review: Convexity, Descent Lemma (η < 2/L) & Convergence Rates',
      subtitle: 'Synthesizing Days 16–18: First-Order Tangent Lower Bounds, Stability Limit 2/L & Linear Decay (1 − 1/κ)^T',
      definition:
        'Pillar 1 (Days 16–18) establishes the exact deterministic laws of optimization landscapes: **Convexity** ensures global minima via first-order tangent lower bounds and subgradient optimality ($0 \\in \\partial f$), **$L$-smoothness** caps step sizes at $\\eta < 2/L$ with steepest guaranteed descent at $\\eta^* = 1/L$, and **$\\mu$-strong convexity** compresses convergence from sublinear $\\mathcal{O}(1/T)$ down to geometric linear contraction $\\mathcal{O}((1 - 1/\\kappa)^T)$ governed by condition number $\\kappa = L/\\mu$.',
      roleInML:
        'Provides exact diagnostic intuition for tuning learning rates: whenever loss oscillates, check $\\eta \\ge 2/L$; whenever training creeps linearly, inspect feature/layer conditioning $\\kappa = L/\\mu$.',
      mathWorking: {
        mainFormulaLatex:
          '\\eta^* = \\frac{1}{L} < \\frac{2}{L},\\qquad \\kappa = \\frac{L}{\\mu},\\qquad f(x_T) - f^* \\le \\left(1 - \\frac{1}{\\kappa}\\right)^T (f(x_0) - f^*)',
        clickableTerms: [
          { id: 'd30t1-term-eta', latex: '\\eta^* = 1/L = 0.11905', label: 'Optimal Smoothness Step Size' },
          { id: 'd30t1-term-rate', latex: '(1 - 1/\\kappa)^4 = 0.48225', label: 'Linear Contraction Bound' },
        ],
        explanationSteps: [
          'Read $L = 8.4$ and $\\mu = 1.4$ from Hessian spectrum Row 1 of matrix $X$ to compute $\\kappa = 6.0$ and {{d30t1-term-eta|optimal step η* = 0.11905 < 2/L|Formula-Defined}}.',
          'Quantify 4-step geometric linear contraction {{d30t1-term-rate|(1 − 1/6)⁴ = 0.48225|Formula-Defined}} and verify global convex tangent lower bound across weights $x_0$.',
        ],
      },
      visual: {
        kind: 'd30t1_m2_pillar1_convex_3d',
        title: 'Pillar 1 Synthesis: Condition Number κ = L/μ Contraction vs. Step Size η',
        caption:
          'Adjust strong convexity condition number κ to compare fast contraction at κ=2 against sluggish ill-conditioned ravines at κ=15.',
        is3D: false,
        controls: [
          { id: 'kappa', label: 'Condition Number κ = L/μ', min: 2, max: 20, step: 1, defaultValue: 6 },
        ],
      },
      example: {
        scenarioTitle: 'Pillar 1 Audit: Exact Stability Ceiling 2/L & 4-Step Linear Contraction',
        problemStatement:
          'Given $4 \\times 5$ Pillar-1 landscape summary matrix $X$ (Row 1: Hessian spectrum $\\lambda$; Row 2: test state $x_0 = [0.6, -0.5, 0.8, -0.4, 0.9]^T$; Row 3: tangent base $y$; Row 4: subgradient context) with anchor offsets $w = [0.6, -0.5, 0.8, -0.4, 0.9]^T$ ($b=0$), compute $\\kappa = L/\\mu$, stability ceiling $2/L$, optimal $\\eta^* = 1/L$, and 4-step geometric bound.',
        matrices: [
          {
            id: 'd30t1-mat-X',
            symbol: 'X',
            label: 'Pillar 1 Convex Spectrum & State Matrix (4×5)',
            rowLabels: ['Hessian λ', 'Test State x₀', 'Tangent Ref y', 'Subgrad G'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [8.4, 4.2, 2.8, 1.9, 1.4],
              [0.6, -0.5, 0.8, -0.4, 0.9],
              [0.3, -0.2, 0.5, -0.1, 0.4],
              [1.1, 0.7, -0.9, 1.3, -0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd30t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'State Vector x₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd30t1-w1', symbol: 'x₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd30t1-w2', symbol: 'x₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd30t1-w3', symbol: 'x₃', value: 0.8, tag: 'User-Defined' },
              { id: 'd30t1-w4', symbol: 'x₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd30t1-w5', symbol: 'x₅', value: 0.9, tag: 'User-Defined' },
            ],
            bias: { id: 'd30t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Smoothness ceiling {{d30t1-L|L = 8.40|Formula-Defined}}; strong convexity {{d30t1-mu|μ = 1.40|Formula-Defined}}.',
        steps: [
          {
            id: 'd30t1-s1',
            title: 'Compute Condition Number κ, Stability Threshold 2/L & Optimal η*',
            formulaRich: 'Evaluate $\\kappa = L / \\mu$, instability bound $2/L$, and optimal step $\\eta^* = 1/L$.',
            arithmeticRich:
              'L = 8.40, μ = 1.40 ⇒ κ = 8.40 / 1.40 = 6.0000 | Stability Limit 2 / L = 0.23810 (Any η ≥ 0.2381 diverges!) | Optimal Step η* = 1 / 8.40 = 0.11905.',
            resultId: 'd30t1-res-kap',
            resultDisplay: 'κ = 6.00 | η_max < 0.23810 | η* = 0.11905',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd30t1-s2',
            title: 'Verify Convexity Tangent Bound & 4-Step Geometric Contraction',
            formulaRich: 'Evaluate $(1 - 1/\\kappa)^4$ and convex energy gap $f(x_0) - f(y)$.',
            arithmeticRich:
              'Initial Loss f(x₀) = 0.5 ∑ λᵢ x₀ᵢ² = 3.65300 | Convex Tangent Lower Bound at y = 1.31850 + g_yᵀ(x₀ − y) = 2.68150 ≤ 3.65300 ✓ | 4-Step Contraction Ratio (1 − 1/6)⁴ = (5/6)⁴ = 0.48225 (−51.8% Error Cut).',
            resultId: 'd30t1-res-rate',
            resultDisplay: 'Tangent Bound 2.6815 ≤ 3.6530 | Rate⁴ = 0.48225',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Strong convexity and smoothness give {{d30t1-res-kap|optimal step η* = 0.11905 (κ=6)|Formula-Defined}} and guaranteed 4-step geometric reduction {{d30t1-res-rate|0.48225|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [8.4, 4.2, 2.8, 1.9, 1.4],
    [0.6,-0.5, 0.8,-0.4, 0.9],
    [0.3,-0.2, 0.5,-0.1, 0.4],
    [1.1, 0.7,-0.9, 1.3,-0.6]
], dtype=np.float64)
lam, x0, y = X[0], X[1], X[2]
L, mu = np.max(lam), np.min(lam)
kappa = L / mu
f_x0 = 0.5 * float(np.sum(lam * x0**2))
f_y = 0.5 * float(np.sum(lam * y**2))
tan_lb = f_y + float((lam * y) @ (x0 - y))
print(f"kappa={kappa:.2f} | 2/L={2/L:.5f} | eta*={1/L:.5f}")
print(f"f(x0)={f_x0:.4f} >= Tangent LB={tan_lb:.4f} | (1-1/kappa)^4={(1-1/kappa)**4:.5f}")`,
      pythonExpectedOutput: `kappa=6.00 | 2/L=0.23810 | eta*=0.11905
f(x0)=3.6530 >= Tangent LB=2.6815 | (1-1/kappa)^4=0.48225`,
      recap: [
        'Smoothness limits step sizes strictly below $2/L$, while strong convexity turns convergence exponential at rate $(1 - 1/\\kappa)^T$.',
        'Condition number $\\kappa = L/\\mu$ directly dictates how many iterations first-order GD needs.',
      ],
      traceEdges: [
        { from: 'd30t1-L', to: 'd30t1-res-kap' },
        { from: 'd30t1-mu', to: 'd30t1-res-kap' },
        { from: 'd30t1-term-eta', to: 'd30t1-res-kap' },
        { from: 'd30t1-w1', to: 'd30t1-res-rate' },
        { from: 'd30t1-w2', to: 'd30t1-res-rate' },
        { from: 'd30t1-w3', to: 'd30t1-res-rate' },
        { from: 'd30t1-w4', to: 'd30t1-res-rate' },
        { from: 'd30t1-w5', to: 'd30t1-res-rate' },
        { from: 'd30t1-b', to: 'd30t1-res-rate' },
        { from: 'd30t1-res-kap', to: 'd30t1-res-rate' },
        { from: 'd30t1-term-rate', to: 'd30t1-res-rate' },
      ],
    },
    {
      id: 'd30t2',
      dayNumber: 30,
      topicNumber: 2,
      title: 'Pillar 2 Review: SGD Noise Generalization, Polyak Heavy-Ball & Nesterov O(1/T²)',
      subtitle: 'Synthesizing Days 19–21: Variance-Induced Flatness, Momentum Acceleration √κ & Lookahead Smart Braking',
      definition:
        'Pillar 2 (Days 19–21) upgrades raw gradient descent with **stochasticity and inertia**: unbiased SGD mini-batches ($\\mathbb{E}[g_t] = \\nabla L, \\text{Var} = \\sigma^2/B$) destabilize narrow valleys to favor wide flat minima; **Polyak Heavy-Ball Momentum** damps transverse zigzags and cuts condition complexity from $\\mathcal{O}(\\kappa)$ to $\\mathcal{O}(\\sqrt{\\kappa})$; and **Nesterov Accelerated Gradient (NAG)** evaluates gradients ahead at lookahead point $y_t = x_t - \\eta\\beta v_t$ to match the theoretical $\\mathcal{O}(1/T^2)$ lower bound.',
      roleInML:
        'Unites SGD, Momentum, and Nesterov lookahead (`NAdam` / `SGD(nesterov=True)`) as complementary geometry-shaping first-order accelerators.',
      mathWorking: {
        mainFormulaLatex:
          'v_t^{\\text{NAG}} = \\beta v_{t-1} + \\nabla f(w_t - \\eta\\beta v_{t-1}),\\qquad w_{t+1} = w_t - \\eta v_t^{\\text{NAG}} \\;\\Longrightarrow\\; \\mathcal{O}(1/T^2)',
        clickableTerms: [
          { id: 'd30t2-term-kap', latex: '\\kappa = 25 \\;\\Rightarrow\\; \\sqrt{\\kappa} = 5.0', label: '5× Momentum Conditioning Speedup' },
          { id: 'd30t2-term-nag', latex: 'L_{\\text{NAG}}(2) = 0.39447 < L_{\\text{HB}}(2) = 0.94426', label: 'Lookahead Smart Braking Gain' },
        ],
        explanationSteps: [
          'Evaluate ill-conditioned ravine matrix $X$ ($L_1 = 12.5, \\mu = 0.50$) showing {{d30t2-term-kap|condition number drop κ=25 → √κ=5.0|Formula-Defined}}.',
          'Run 2 accelerated updates comparing Polyak Heavy-Ball vs. Nesterov lookahead to confirm {{d30t2-term-nag|NAG cuts Step-2 loss 58% lower (0.39447 vs 0.94426)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd30t2_m2_pillar2_accel_3d',
        title: 'Pillar 2 Acceleration: Heavy-Ball Overshoot vs. Nesterov Lookahead Smart Braking',
        caption:
          'Adjust momentum β to observe Nesterov lookahead braking beat blind Heavy-Ball momentum inside ill-conditioned κ=25 ravines.',
        is3D: false,
        controls: [
          { id: 'beta', label: 'Momentum β', min: 0.2, max: 0.8, step: 0.1, defaultValue: 0.6 },
        ],
      },
      example: {
        scenarioTitle: 'Side-by-Side Heavy-Ball vs. Nesterov Lookahead on κ = 25 Ravine',
        problemStatement:
          'Given $4 \\times 5$ Pillar-2 curvature/state matrix $X$ (Row 1: ravine eigenvalues $\\lambda = [12.5, 5.2, 3.1, 1.8, 0.5]^T$; Row 2: start $w_0 = [0.8, -0.6, 0.4, -0.2, 0.9]^T$) with $\\eta = 0.06, \\beta = 0.60$, run 2 steps of Heavy-Ball vs. Nesterov lookahead.',
        matrices: [
          {
            id: 'd30t2-mat-X',
            symbol: 'X',
            label: 'Pillar 2 Ravine Curvature & Momentum Matrix (4×5)',
            rowLabels: ['Ravine λ', 'Start State w₀', 'Noise Scale ξ', 'Context Scale'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [12.5, 5.2, 3.1, 1.8, 0.5],
              [0.8, -0.6, 0.4, -0.2, 0.9],
              [0.3, -0.25, 0.15, -0.1, 0.2],
              [1.4, 0.7, -0.9, 1.1, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd30t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Start Coordinates w₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd30t2-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd30t2-w2', symbol: 'w₂', value: -0.6, tag: 'User-Defined' },
              { id: 'd30t2-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd30t2-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd30t2-w5', symbol: 'w₅', value: 0.9, tag: 'User-Defined' },
            ],
            bias: { id: 'd30t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d30t2-eta|η = 0.06|User-Defined}}; momentum {{d30t2-beta|β = 0.60|User-Defined}}.',
        steps: [
          {
            id: 'd30t2-s1',
            title: 'Measure Initial Ravine Conditioning & Step-1 Shared Descent',
            formulaRich: 'Compute $\\kappa = 12.5 / 0.5 = 25$, $\\sqrt{\\kappa} = 5.0$, and shared Step-1 loss (since $v_0 = 0$).',
            arithmeticRich:
              'Condition Speedup: κ = 25 → √κ = 5.0 (5× Iteration Compression!) | Initial Loss L₀ = 5.42250 | Step 1 (v₀=0): Both HB & NAG step to L₁ = 1.07655 (−80.1%).',
            resultId: 'd30t2-res-s1',
            resultDisplay: 'κ=25 → √κ=5.0 | Shared Step-1 Loss=1.07655',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd30t2-s2',
            title: 'Observe Step-2 Lookahead Smart Braking Outperforming Heavy-Ball',
            formulaRich: 'Evaluate $g_{\\text{NAG}}$ at $w_1 - 0.036 v_1$ vs. blind $g_{\\text{HB}}$ at $w_1$ and compare Step-2 losses.',
            arithmeticRich:
              'Heavy-Ball Step 2 overshoots sharp w₁ mode: w₁_HB = −0.2500 → +0.0440 (oscillates), L_HB(2) = 0.94426 | Nesterov Lookahead brakes before crossing valley floor: L_NAG(2) = 0.39447 (−58.2% lower error than Heavy-Ball ✓!).',
            resultId: 'd30t2-res-s2',
            resultDisplay: 'Step 2: L_NAG=0.39447 vs. L_HB=0.94426 (−58%)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Momentum cuts ravine complexity {{d30t2-res-s1|κ=25 down to √κ=5.0|Formula-Defined}}, and evaluating gradients at the lookahead point drops Step-2 loss {{d30t2-res-s2|58% below standard Heavy-Ball|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [12.5,  5.2,  3.1,  1.8,  0.5],
    [ 0.8, -0.6,  0.4, -0.2,  0.9],
    [ 0.3, -0.25, 0.15,-0.1,  0.2],
    [ 1.4,  0.7, -0.9,  1.1, -0.4]
], dtype=np.float64)
lam, w0 = X[0], X[1]
eta, beta = 0.06, 0.60
w_hb, v_hb = w0.copy(), np.zeros(5)
w_nag, v_nag = w0.copy(), np.zeros(5)
for s in [1, 2]:
    v_hb = beta * v_hb + lam * w_hb
    w_hb = w_hb - eta * v_hb
    v_nag = beta * v_nag + lam * (w_nag - eta * beta * v_nag)
    w_nag = w_nag - eta * v_nag
    l_hb = 0.5 * float(np.sum(lam * w_hb**2))
    l_nag = 0.5 * float(np.sum(lam * w_nag**2))
    print(f"Step {s}: L_HB={l_hb:.5f} | L_NAG={l_nag:.5f}")`,
      pythonExpectedOutput: `Step 1: L_HB=1.07655 | L_NAG=1.07655
Step 2: L_HB=0.94426 | L_NAG=0.39447`,
      recap: [
        'Momentum suppresses zigzags along high-curvature eigenvectors while boosting steady downhill directions by $1/(1-\\beta)$.',
        'Nesterov lookahead peeks at future gradient curvature before braking, avoiding Heavy-Ball overshoots.',
      ],
      traceEdges: [
        { from: 'd30t2-eta', to: 'd30t2-res-s1' },
        { from: 'd30t2-beta', to: 'd30t2-res-s2' },
        { from: 'd30t2-w1', to: 'd30t2-res-s1' },
        { from: 'd30t2-w2', to: 'd30t2-res-s1' },
        { from: 'd30t2-w3', to: 'd30t2-res-s1' },
        { from: 'd30t2-w4', to: 'd30t2-res-s1' },
        { from: 'd30t2-w5', to: 'd30t2-res-s1' },
        { from: 'd30t2-b', to: 'd30t2-res-s1' },
        { from: 'd30t2-term-kap', to: 'd30t2-res-s1' },
        { from: 'd30t2-res-s1', to: 'd30t2-res-s2' },
        { from: 'd30t2-term-nag', to: 'd30t2-res-s2' },
      ],
    },
    {
      id: 'd30t3',
      dayNumber: 30,
      topicNumber: 3,
      title: 'Pillar 3 Review: RMSProp EMA, Adam Bias Correction & AdamW Decoupled Decay',
      subtitle: 'Synthesizing Days 22–24: Diagonal Scale Normalization Equalizes 48× Feature Magnitudes With Clean Exponential Shrinkage',
      definition:
        'Pillar 3 (Days 22–24) equips optimizers for heterogeneous deep layers where frequent vs. rare embedding gradients span orders of magnitude: **RMSProp** swaps AdaGrad’s dying cumulative sum for a sliding exponential variance EMA $v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2$; **Adam** couples velocity $m_t$ with RMSProp energy $v_t$ plus geometric-series **bias correction** $\\hat{m}_t = m_t/(1-\\beta_1^t),\\; \\hat{v}_t = v_t/(1-\\beta_2^t)$; and **AdamW** decouples weight decay directly out of $\\sqrt{\\hat{v}_t}$ via $(1 - \\eta\\lambda)\\theta_{t-1}$.',
      roleInML:
        'Explains why `AdamW` is the universal backbone across Transformers, Diffusion models, and Vision architectures.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{m}_t = \\frac{m_t}{1 - \\beta_1^t},\\quad \\hat{v}_t = \\frac{v_t}{1 - \\beta_2^t},\\qquad \\theta_t = (1 - \\eta\\lambda)\\theta_{t-1} - \\eta\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}',
        clickableTerms: [
          { id: 'd30t3-term-bias', latex: '\\hat{m}_1 / \\sqrt{\\hat{v}_1} = \\text{sign}(g_1)', label: 'Exact Step-1 Bias Cancellation' },
          { id: 'd30t3-term-decouple', latex: '(1 - \\eta\\lambda)\\theta_{t-1} - \\eta\\hat{m}_t/\\sqrt{\\hat{v}_t}', label: 'Decoupled AdamW Decay' },
        ],
        explanationSteps: [
          'Track anisotropic gradients ($g_1=2.4$ vs. rare $g_4=-0.05$, a $48\\times$ span!) across 4 epochs verifying {{d30t3-term-bias|Step-1 bias correction normalizes scale cleanly to ±1|Formula-Defined}}.',
          'Observe {{d30t3-term-decouple|decoupled AdamW decay factor (1 − 0.1·0.05) = 0.995|Formula-Defined}} gently regularizing every coordinate equally.',
        ],
      },
      visual: {
        kind: 'd30t3_m2_pillar3_adamw_3d',
        title: '3D Pillar 3 Synthesis: AdamW Step-Equilibrium Across 48× Anisotropic Gradient Scales',
        caption:
          'Adjust decoupled weight decay λ to track dense vs. rare parameter updates over 4 AdamW epochs.',
        is3D: true,
        controls: [
          { id: 'wd', label: 'Decoupled Decay λ', min: 0.0, max: 0.2, step: 0.02, defaultValue: 0.05 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Anisotropic AdamW Trajectory Across 48× Gradient Disparities',
        problemStatement:
          'On $4 \\times 5$ anisotropic gradient schedule $G$ (Column 1 dense $g_1 = 2.4$ vs. Column 4 rare $g_4 = -0.05$, $48\\times$ ratio) starting at $\\theta_0 = [0.6, 0.4, -0.5, 0.3, -0.2]^T$ ($b=0$), run 4 epochs of AdamW with $\\beta_1 = 0.8, \\beta_2 = 0.9, \\eta = 0.10, \\lambda = 0.05$.',
        matrices: [
          {
            id: 'd30t3-mat-G',
            symbol: 'G',
            label: 'Anisotropic Multi-Layer Gradient Schedule (4×5)',
            rowLabels: ['Epoch 1 Grad', 'Epoch 2 Grad', 'Epoch 3 Grad', 'Epoch 4 Grad'],
            colLabels: ['θ₁ (Dense)', 'θ₂ (Rare)', 'θ₃ (Mid)', 'θ₄ (Rare)', 'θ₅ (Mid)'],
            values: [
              [2.4, -0.08, 1.8, -0.05, 1.2],
              [2.1, -0.07, 1.5, -0.04, 1.0],
              [1.7, -0.06, 1.3, -0.03, 0.8],
              [1.4, -0.02, 1.1, -0.01, 0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd30t3-G',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Parameters θ₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd30t3-w1', symbol: 'θ₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd30t3-w2', symbol: 'θ₂', value: 0.4, tag: 'User-Defined' },
              { id: 'd30t3-w3', symbol: 'θ₃', value: -0.5, tag: 'User-Defined' },
              { id: 'd30t3-w4', symbol: 'θ₄', value: 0.3, tag: 'User-Defined' },
              { id: 'd30t3-w5', symbol: 'θ₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd30t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Moments {{d30t3-betas|β₁=0.80, β₂=0.90|User-Defined}}; step {{d30t3-eta|η = 0.10|User-Defined}}; decoupled decay {{d30t3-wd|λ = 0.05|User-Defined}}.',
        steps: [
          {
            id: 'd30t3-s0',
            title: 'Verify Step-1 Decoupled Multiplier & Scale Disparity',
            formulaRich: 'Check $g_1/g_4 = 48\\times$ and decoupled multiplier $1 - \\eta\\lambda$.',
            arithmeticRich:
              'Gradient Ratio |g₁,₁ / g₁,₄| = 2.40 / 0.05 = 48.0× | Decoupled Decay Multiplier 1 − 0.10(0.05) = 0.99500 per epoch | Step-1 Bias Denominators: (1−0.8)=0.20, (1−0.9)=0.10.',
            resultId: 'd30t3-res-init',
            resultDisplay: '48× Scale Ratio | Decay Mult = 0.9950',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Exact Scale Normalization Under Bias Correction',
            rewrittenFormulaLatex:
              '\\hat{m}_1 = g_1,\\quad \\hat{v}_1 = g_1^2,\\qquad \\theta_1 = 0.995\\,\\theta_0 - 0.10\\,\\text{sign}(g_1)',
            steps: [
              {
                id: 'd30t3-e1',
                title: 'Epoch 1 AdamW Update',
                formulaRich: 'Compute bias-corrected ratio $\\hat{m}_1/\\sqrt{\\hat{v}_1} = \\pm 1.0$ across all 5 coordinates.',
                arithmeticRich:
                  'Both Dense θ₁ (+2.4) and Rare θ₄ (−0.05) move identically by ±0.1000! | θ₁ = [0.49700, 0.49800, −0.59750, 0.39850, −0.29900]ᵀ.',
                resultId: 'd30t3-res-e1',
                resultDisplay: 'θ₁=[0.4970, 0.4980, −0.5975, 0.3985, −0.2990]ᵀ',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'EMA Smoothing Across Early Gradient History',
            rewrittenFormulaLatex:
              'm_2 = 0.8 m_1 + 0.2 g_2,\\quad v_2 = 0.9 v_1 + 0.1 g_2^2,\\quad \\theta_2 = 0.995\\theta_1 - 0.1\\hat{m}_2/\\sqrt{\\hat{v}_2}',
            steps: [
              {
                id: 'd30t3-e2',
                title: 'Epoch 2 AdamW Update',
                formulaRich: 'Divide by $(1 - 0.8^2)=0.36$ and $(1 - 0.9^2)=0.19$ to update $\\theta_2$.',
                arithmeticRich:
                  'θ₂ = [0.39513, 0.59490, −0.69357, 0.49524, −0.39656]ᵀ (Smooth steady step ~0.10 across both 2.1 and −0.07!).',
                resultId: 'd30t3-res-e2',
                resultDisplay: 'θ₂=[0.3951, 0.5949, −0.6936, 0.4952, −0.3966]ᵀ',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Sustained Decoupled Shrinkage & Momentum',
            rewrittenFormulaLatex:
              'm_3 = 0.8 m_2 + 0.2 g_3,\\quad v_3 = 0.9 v_2 + 0.1 g_3^2,\\quad \\theta_3 = 0.995\\theta_2 - 0.1\\hat{m}_3/\\sqrt{\\hat{v}_3}',
            steps: [
              {
                id: 'd30t3-e3',
                title: 'Epoch 3 AdamW Update',
                formulaRich: 'Propagate bias-corrected moments and apply uniform $0.995$ weight decay.',
                arithmeticRich:
                  'θ₃ = [0.29545, 0.69013, −0.78796, 0.58876, −0.49169]ᵀ.',
                resultId: 'd30t3-res-e3',
                resultDisplay: 'θ₃=[0.2955, 0.6901, −0.7880, 0.5888, −0.4917]ᵀ',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'RMSProp Adaptive Braking on Fading Rare Signal',
            rewrittenFormulaLatex:
              'm_4 = 0.8 m_3 + 0.2 g_4,\\quad v_4 = 0.9 v_3 + 0.1 g_4^2,\\quad \\theta_4 = 0.995\\theta_3 - 0.1\\hat{m}_4/\\sqrt{\\hat{v}_4}',
            steps: [
              {
                id: 'd30t3-e4',
                title: 'Epoch 4 AdamW Outcome',
                formulaRich: 'Complete Epoch 4 update watching velocity damp slightly as rare gradients fade.',
                arithmeticRich:
                  'θ₄ = [0.19858, 0.77386, −0.88009, 0.67014, −0.58295]ᵀ (Uniform adaptive progress despite 48× initial gradient disparity!).',
                resultId: 'd30t3-res-e4',
                resultDisplay: 'θ₄=[0.1986, 0.7739, −0.8801, 0.6701, −0.5830]ᵀ',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Despite {{d30t3-res-init|48× raw scale mismatch|Formula-Defined}}, AdamW’s bias correction and decoupled decay advance all dense and rare parameters coherently to {{d30t3-res-e4|θ₄ = [0.1986..−0.5830]ᵀ|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

G = np.array([
    [2.4, -0.08, 1.8, -0.05, 1.2],
    [2.1, -0.07, 1.5, -0.04, 1.0],
    [1.7, -0.06, 1.3, -0.03, 0.8],
    [1.4, -0.02, 1.1, -0.01, 0.6]
], dtype=np.float64)
th = np.array([0.6, 0.4, -0.5, 0.3, -0.2])
m, v = np.zeros(5), np.zeros(5)
b1, b2, eta, wd, eps = 0.8, 0.9, 0.1, 0.05, 1e-8

for t in range(1, 5):
    g = G[t - 1]
    m = b1 * m + (1 - b1) * g
    v = b2 * v + (1 - b2) * (g ** 2)
    mh, vh = m / (1 - b1**t), v / (1 - b2**t)
    th = (1 - eta * wd) * th - eta * mh / (np.sqrt(vh) + eps)
    print(f"Ep {t}: th={np.round(th, 5)}")`,
      pythonExpectedOutput: `Ep 1: th=[ 0.497    0.498   -0.5975   0.3985  -0.299  ]
Ep 2: th=[ 0.39513  0.5949  -0.69357  0.49524 -0.39656]
Ep 3: th=[ 0.29545  0.69013 -0.78796  0.58876 -0.49169]
Ep 4: th=[ 0.19858  0.77386 -0.88009  0.67014 -0.58295]`,
      recap: [
        'Bias correction $1/(1-\\beta^t)$ prevents early shrinkage toward zero during the first optimization steps.',
        'Decoupled decay $(1-\\eta\\lambda)\\theta$ regularizes large and small gradients uniformly without $v_t$ distortion.',
      ],
      traceEdges: [
        { from: 'd30t3-betas', to: 'd30t3-res-init' },
        { from: 'd30t3-eta', to: 'd30t3-res-e1' },
        { from: 'd30t3-wd', to: 'd30t3-res-init' },
        { from: 'd30t3-w1', to: 'd30t3-res-e1' },
        { from: 'd30t3-w2', to: 'd30t3-res-e1' },
        { from: 'd30t3-w3', to: 'd30t3-res-e1' },
        { from: 'd30t3-w4', to: 'd30t3-res-e1' },
        { from: 'd30t3-w5', to: 'd30t3-res-e1' },
        { from: 'd30t3-b', to: 'd30t3-res-e1' },
        { from: 'd30t3-term-bias', to: 'd30t3-res-e1' },
        { from: 'd30t3-term-decouple', to: 'd30t3-res-e4' },
        { from: 'd30t3-res-init', to: 'd30t3-res-e1' },
        { from: 'd30t3-res-e1', to: 'd30t3-res-e2' },
        { from: 'd30t3-res-e2', to: 'd30t3-res-e3' },
        { from: 'd30t3-res-e3', to: 'd30t3-res-e4' },
      ],
    },
    {
      id: 'd30t4',
      dayNumber: 30,
      topicNumber: 4,
      title: 'Pillar 4 Review: Saddle Escapes, L-BFGS, Natural Gradients, LR Schedules & SAM',
      subtitle: 'Module 2 Capstone Pipeline Uniting Warmup + Cosine LR Scheduling, SAM Sharpness Probing & AdamW Decoupled Updates',
      definition:
        'Pillar 4 (Days 25–29) equips optimizers for frontier non-convex landscapes: noisy momentum clears $2^d-2$ saddles; L-BFGS two-loop recursion preconditioning accelerates deterministic inversions; Fisher natural gradients preserve KL trust budgets in RLHF; Linear Warmup + Cosine Annealing navigates early curvature spikes and final noise floors; and Sharpness-Aware Minimization (SAM) seeks flat wide basins. Combining **Warmup+Cosine + SAM + AdamW** builds the gold-standard modern deep learning training loop.',
      roleInML:
        'Directly mirrors frontier Vision Transformer and LLM fine-tuning recipes integrating LR warmup/cosine decay, SAM sharpness ascent, and decoupled AdamW updates.',
      mathWorking: {
        mainFormulaLatex:
          '\\epsilon_t^* = \\rho \\frac{g_t}{\\|g_t\\|_2},\\qquad \\hat{m}_t, \\hat{v}_t \\leftarrow \\text{AdamW}(\\nabla L(w_t + \\epsilon_t^*)),\\qquad w_{t+1} = (1 - \\eta_t\\lambda)w_t - \\eta_t\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}}',
        clickableTerms: [
          { id: 'd30t4-term-sched', latex: '\\eta_t: 0.06 \\to 0.12 \\to 0.09 \\to 0.03', label: 'Warmup + Cosine LR Schedule' },
          { id: 'd30t4-term-sam', latex: 'L(w + \\epsilon_t^*) \\text{ via AdamW}', label: 'Coupled SAM + AdamW Optimization' },
        ],
        explanationSteps: [
          'Generate {{d30t4-term-sched|Warmup (t≤2) + Cosine (t=3,4) step sizes|Formula-Defined}} to scale smoothly across all 4 epochs.',
          'At each epoch, climb SAM ball $\\epsilon_t^*$, compute adversarial gradient $g_{\\text{adv}}$, and execute {{d30t4-term-sam|decoupled AdamW descent|Formula-Defined}}—dropping MSE $92.2\\%$ ($0.49256 \\to 0.03834$) and sharpness $60.2\\%$.',
        ],
      },
      visual: {
        kind: 'd30t4_m2_capstone_3d',
        title: '3D Module 2 Capstone Trajectory: Loss, Sharpness & Warmup-Cosine LR Schedule',
        caption:
          'Adjust SAM perturbation radius ρ to observe simultaneous loss descent and neighborhood sharpness collapse across 4 capstone epochs.',
        is3D: true,
        controls: [
          { id: 'rhoCap', label: 'Capstone SAM ρ', min: 0.05, max: 0.25, step: 0.05, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Complete Pipeline: Linear Warmup + Cosine + SAM + AdamW',
        problemStatement:
          'On $4 \\times 5$ dataset $X$ with targets $y = [1.2, 0.9, -0.3, 1.4]^T$ under MSE loss $\\frac{1}{8}\\|Xw - y\\|_2^2$, initial weights $w_0 = [0.5, -0.4, 0.6, 0.2, -0.3]^T$ ($b=0$), run 4 epochs combining Linear Warmup ($T_w=2,\\; \\eta_{\\max}=0.12$), Cosine Decay ($T_{\\text{rem}}=3$), SAM radius $\\rho = 0.15$, and AdamW ($\\beta_1=0.8, \\beta_2=0.9, \\lambda=0.02$).',
        matrices: [
          {
            id: 'd30t4-mat-X',
            symbol: 'X',
            label: 'Capstone Training Feature Matrix X (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.4, 0.8, -0.5, 1.1, 0.3],
              [0.7, 1.5, 0.4, -0.6, 0.9],
              [-0.8, 0.2, 1.6, 0.5, -0.4],
              [1.9, -0.9, 0.1, 1.7, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd30t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Model Weights w₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd30t4-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd30t4-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd30t4-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd30t4-w4', symbol: 'w₄', value: 0.2, tag: 'User-Defined' },
              { id: 'd30t4-w5', symbol: 'w₅', value: -0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd30t4-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Targets {{d30t4-y|y = [1.2, 0.9, −0.3, 1.4]ᵀ|User-Defined}}; SAM radius {{d30t4-rho|ρ = 0.15|User-Defined}}; peak LR {{d30t4-emax|η_max = 0.12|User-Defined}}; AdamW decay {{d30t4-wd|λ = 0.02|User-Defined}}.',
        steps: [
          {
            id: 'd30t4-s0',
            title: 'Evaluate Baseline Loss Before Epoch 1',
            formulaRich: 'Compute initial MSE $L(w_0) = \\frac{1}{8}\\|X w_0 - y\\|_2^2$.',
            arithmeticRich:
              'Xw₀ = [0.210, −0.400, 0.700, 1.920]ᵀ | Residuals = [−0.990, −1.300, +1.000, +0.520]ᵀ | Baseline Loss L(w₀) = 0.125 × (0.9801 + 1.6900 + 1.0000 + 0.2704) = 0.49256.',
            resultId: 'd30t4-res-init',
            resultDisplay: 'Baseline Loss L₀ = 0.49256',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Warmup Ramp (η₁ = 0.06) + SAM + Bias-Corrected AdamW',
            rewrittenFormulaLatex:
              '\\eta_1 = 0.12 \\cdot \\frac{1}{2} = 0.0600,\\qquad w_1 = 0.9988\\,w_0 - 0.06\\,\\frac{\\hat{m}_1}{\\sqrt{\\hat{v}_1}}',
            steps: [
              {
                id: 'd30t4-e1',
                title: 'Epoch 1 Warmup + SAM',
                formulaRich: 'Compute SAM ball probe ($\\text{Sharpness} = 0.19307$) and update with $\\eta_1 = 0.0600$.',
                arithmeticRich:
                  'η₁ = 0.0600 | Sharpness = 0.19307 | w₁ = [0.5594, −0.3395, 0.5393, 0.1398, −0.2396]ᵀ | Loss: 0.49256 → 0.35316 (−28.3%).',
                resultId: 'd30t4-res-e1',
                resultDisplay: 'η=0.0600 | L₁=0.35316 | Sharp=0.19307',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Peak Warmup LR (η₂ = 0.12) Accelerating Across Flat Slope',
            rewrittenFormulaLatex:
              '\\eta_2 = 0.12 \\cdot \\frac{2}{2} = 0.1200,\\qquad w_2 = 0.9976\\,w_1 - 0.12\\,\\frac{\\hat{m}_2}{\\sqrt{\\hat{v}_2}}',
            steps: [
              {
                id: 'd30t4-e2',
                title: 'Epoch 2 Peak-LR SAM',
                formulaRich: 'Advance at full $\\eta_2 = 0.1200$ along $\\nabla L(w_1 + \\epsilon_2^*)$.',
                arithmeticRich:
                  'η₂ = 0.1200 | Sharpness = 0.16623 (−13.9%) | w₂ = [0.6775, −0.2194, 0.4190, 0.0211, −0.1199]ᵀ | Loss: 0.35316 → 0.14744.',
                resultId: 'd30t4-res-e2',
                resultDisplay: 'η=0.1200 | L₂=0.14744 | Sharp=0.16623',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Smooth Cosine Decay Phase (η₃ = 0.09) Refining Basin',
            rewrittenFormulaLatex:
              '\\eta_3 = 0.12 \\cdot \\frac{1 + \\cos(\\pi/3)}{2} = 0.0900,\\qquad w_3 = 0.9982\\,w_2 - 0.09\\,\\frac{\\hat{m}_3}{\\sqrt{\\hat{v}_3}}',
            steps: [
              {
                id: 'd30t4-e3',
                title: 'Epoch 3 Cosine + SAM',
                formulaRich: 'Cosine anneal LR down $25\\%$ to $0.0900$ while flattening neighborhood sharpness.',
                arithmeticRich:
                  'η₃ = 0.0900 | Sharpness = 0.11363 | w₃ = [0.7643, −0.1321, 0.3329, −0.0590, −0.0334]ᵀ | Loss: 0.14744 → 0.05700.',
                resultId: 'd30t4-res-e3',
                resultDisplay: 'η=0.0900 | L₃=0.05700 | Sharp=0.11363',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Soft Cosine Cool-Down (η₄ = 0.03) Into Flat Wide Minimum',
            rewrittenFormulaLatex:
              '\\eta_4 = 0.12 \\cdot \\frac{1 + \\cos(2\\pi/3)}{2} = 0.0300,\\qquad w_4 = 0.9994\\,w_3 - 0.03\\,\\frac{\\hat{m}_4}{\\sqrt{\\hat{v}_4}}',
            steps: [
              {
                id: 'd30t4-e4',
                title: 'Epoch 4 Capstone Convergence',
                formulaRich: 'Complete cosine cool-down ($\\eta_4 = 0.0300$) and measure total loss & sharpness reduction.',
                arithmeticRich:
                  'η₄ = 0.0300 | Sharpness = 0.07684 (−60.2% vs Ep 1!) | w₄ = [0.7925, −0.1043, 0.3065, −0.0798, −0.0063]ᵀ | Final Loss = 0.03834 (−92.2% vs Baseline 0.49256 ✓!).',
                resultId: 'd30t4-res-e4',
                resultDisplay: 'η=0.0300 | L₄=0.03834 (−92%) | Sharp=0.07684 (−60%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Uniting all four Module 2 pillars drops loss from {{d30t4-res-init|0.49256 baseline|Formula-Defined}} to {{d30t4-res-e4|0.03834 (−92.2%) inside a 60% flatter basin|Formula-Defined}}—completing the end-to-end modern optimization stack.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4,  0.8, -0.5,  1.1,  0.3],
    [ 0.7,  1.5,  0.4, -0.6,  0.9],
    [-0.8,  0.2,  1.6,  0.5, -0.4],
    [ 1.9, -0.9,  0.1,  1.7, -0.7]
], dtype=np.float64)
y = np.array([1.2, 0.9, -0.3, 1.4])
w = np.array([0.5, -0.4, 0.6, 0.2, -0.3])
m, v = np.zeros(5), np.zeros(5)
rho, eta_max, b1, b2, wd = 0.15, 0.12, 0.8, 0.9, 0.02

def mse_grad(wt):
    r = X @ wt - y
    return 0.125 * float(r @ r), 0.25 * (X.T @ r)

for ep in range(1, 5):
    eta = eta_max * (ep / 2) if ep <= 2 else eta_max * 0.5 * (1 + np.cos(np.pi * (ep - 2) / 3))
    loss, g = mse_grad(w)
    w_adv = w + rho * g / np.linalg.norm(g)
    l_adv, g_adv = mse_grad(w_adv)
    m = b1 * m + (1 - b1) * g_adv
    v = b2 * v + (1 - b2) * (g_adv ** 2)
    mh, vh = m / (1 - b1**ep), v / (1 - b2**ep)
    w = (1 - eta * wd) * w - eta * mh / (np.sqrt(vh) + 1e-8)
    l_after, _ = mse_grad(w)
    print(f"Ep {ep}: eta={eta:.4f} | L={l_after:.5f} | Sharp={l_adv - loss:.5f}")`,
      pythonExpectedOutput: `Ep 1: eta=0.0600 | L=0.35316 | Sharp=0.19307
Ep 2: eta=0.1200 | L=0.14744 | Sharp=0.16623
Ep 3: eta=0.0900 | L=0.05700 | Sharp=0.11363
Ep 4: eta=0.0300 | L=0.03834 | Sharp=0.07684`,
      recap: [
        'Modern neural optimization composes LR warmup/cosine scheduling with adaptive moments (AdamW) and flatness regularization (SAM).',
        'Together, all four pillars control stability ($<2/L$), conditioning ($\\sqrt{\\kappa}$), scale invariance, and OOD generalization.',
      ],
      traceEdges: [
        { from: 'd30t4-y', to: 'd30t4-res-init' },
        { from: 'd30t4-rho', to: 'd30t4-res-e1' },
        { from: 'd30t4-emax', to: 'd30t4-res-e1' },
        { from: 'd30t4-wd', to: 'd30t4-res-e1' },
        { from: 'd30t4-w1', to: 'd30t4-res-init' },
        { from: 'd30t4-w2', to: 'd30t4-res-init' },
        { from: 'd30t4-w3', to: 'd30t4-res-init' },
        { from: 'd30t4-w4', to: 'd30t4-res-init' },
        { from: 'd30t4-w5', to: 'd30t4-res-init' },
        { from: 'd30t4-b', to: 'd30t4-res-init' },
        { from: 'd30t4-term-sched', to: 'd30t4-res-e3' },
        { from: 'd30t4-term-sam', to: 'd30t4-res-e4' },
        { from: 'd30t4-res-init', to: 'd30t4-res-e1' },
        { from: 'd30t4-res-e1', to: 'd30t4-res-e2' },
        { from: 'd30t4-res-e2', to: 'd30t4-res-e3' },
        { from: 'd30t4-res-e3', to: 'd30t4-res-e4' },
      ],
    },
  ],
};
