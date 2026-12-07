import type { DayModule } from '../types/notes';

export const day24Module: DayModule = {
  dayNumber: 24,
  title: 'AdamW & Decoupled Weight Decay',
  shortLabel: 'AdamW & Decoupled Decay',
  mlApplication: 'LLM Pre-Training Regularization Without Adaptive Distortion',
  topics: [
    {
      id: 'd24t1',
      dayNumber: 24,
      topicNumber: 1,
      title: 'Equivalence of L2 Regularization & Weight Decay in Standard SGD',
      subtitle: 'Proving Exact Algebraic Identity θ − η(g + λθ) ≡ (1 − ηλ)θ − ηg Under Constant Step Size',
      definition:
        'In standard (non-adaptive) SGD, adding an $L_2$ regularization term $\\frac{\\lambda}{2}\\|\\theta\\|_2^2$ shifts the gradient by $g_{\\text{L2}} = \\nabla \\mathcal{L}_{\\text{data}}(\\theta) + \\lambda \\theta$. Plugging into vanilla SGD gives $\\theta_{\\text{L2}} = \\theta - \\eta (g + \\lambda \\theta) = (1 - \\eta \\lambda)\\theta - \\eta g \\equiv \\theta_{\\text{WD}}$: $L_2$ regularization and multiplicative weight decay are mathematically identical in SGD.',
      roleInML:
        'Because `weight_decay` in SGD frameworks worked identically as `g + λθ` inside gradient buffers for 30 years, early deep learning libraries carelessly reused the exact same `g + λθ` implementation inside Adam—creating an unintended bug.',
      mathWorking: {
        mainFormulaLatex:
          '\\theta - \\eta\\!\\left(\\nabla \\mathcal{L}_{\\text{data}}(\\theta) + \\lambda \\theta\\right) \\;=\\; (1 - \\eta \\lambda)\\theta - \\eta \\nabla \\mathcal{L}_{\\text{data}}(\\theta)',
        clickableTerms: [
          { id: 'd24t1-term-l2', latex: 'g_{\\text{L2}} = g_{\\text{data}} + \\lambda \\theta', label: 'L2 Gradient Penalty Form' },
          { id: 'd24t1-term-wd', latex: '(1 - \\eta\\lambda)\\theta - \\eta g_{\\text{data}}', label: 'Multiplicative Weight Decay Form' },
        ],
        explanationSteps: [
          'Evaluate {{d24t1-term-l2|augmented L2 gradient g_L2 = g_data + λθ|Formula-Defined}} and take SGD step $\\theta_{\\text{L2}} = \\theta - \\eta g_{\\text{L2}}$.',
          'Compute {{d24t1-term-wd|decoupled update (1 − ηλ)θ − η g_data|Formula-Defined}} directly and verify zero numerical difference ($1.11\\times 10^{-16}$)!',
        ],
      },
      visual: {
        kind: 'd24t1_sgd_l2_wd_3d',
        title: '3D SGD Regularization Equivalence: Zero Discrepancy Plane Between L2 Penalty & Weight Decay',
        caption:
          'Adjust penalty λ and step size η to watch both SGD formulations shrink weights along identical trajectories.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Weight Decay λ', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.25 },
        ],
      },
      example: {
        scenarioTitle: 'Algebraic & Floating-Point Equivalence Verification: L2-SGD ≡ Weight-Decay SGD',
        problemStatement:
          'On unique $4 \\times 5$ regression matrix $X$ ($b = 0.20, y = [1.4, -0.9, 1.0, 1.8]^T$) at weights $\\theta = [0.7, -0.5, 0.4, -0.3, 0.6]^T$ with $\\eta = 0.10$ and $\\lambda = 0.25$, compute the $L_2$-augmented SGD step $\\theta_{\\text{L2}} = \\theta - \\eta(g_{\\text{data}} + \\lambda \\theta)$ and decoupled weight decay step $\\theta_{\\text{WD}} = (1 - \\eta\\lambda)\\theta - \\eta g_{\\text{data}}$, proving exact identity.',
        matrices: [
          {
            id: 'd24t1-mat-X',
            symbol: 'X',
            label: 'SGD Equivalence Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.3, -0.6, 0.7, 1.4, -0.7],
              [-0.5, 1.8, 0.2, -1.1, 0.9],
              [0.8, 0.4, -1.5, 0.6, 1.6],
              [2.1, -0.9, 0.1, 1.2, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd24t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Current Weights θ (5 distinct) + Bias b',
            weights: [
              { id: 'd24t1-w1', symbol: 'θ₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd24t1-w2', symbol: 'θ₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd24t1-w3', symbol: 'θ₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd24t1-w4', symbol: 'θ₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd24t1-w5', symbol: 'θ₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd24t1-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Step size {{d24t1-eta|η = 0.10|User-Defined}}; penalty {{d24t1-lam|λ = 0.25|User-Defined}}; targets {{d24t1-y|y = [1.4, -0.9, 1.0, 1.8]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd24t1-s1',
            title: 'Compute L2-Augmented Gradient Step θ_L2 = θ − η(g_data + λθ)',
            formulaRich: 'Evaluate data gradient $g_{\\text{data}}$, add $0.25 \\theta$, and step $\\theta - 0.10 g_{\\text{L2}}$.',
            arithmeticRich:
              'g_data = [-0.4252, 0.4570, 0.0368, -0.5055, 0.1857]ᵀ | λθ = 0.25 θ = [0.1750, -0.1250, 0.1000, -0.0750, 0.1500]ᵀ | g_L2 = [-0.2502, 0.3320, 0.1368, -0.5805, 0.3357]ᵀ | θ_L2 = [0.72502, -0.53320, 0.38632, -0.24195, 0.56643]ᵀ.',
            resultId: 'd24t1-res-l2',
            resultDisplay: 'θ_L2 = [0.72502, -0.53320, 0.38632, -0.24195, 0.56643]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd24t1-s2',
            title: 'Verify Decoupled Weight Decay θ_WD = (1 − ηλ)θ − η g_data Matches Exactly',
            formulaRich: 'Shrink $(1 - 0.10\\times 0.25)\\theta = 0.975\\theta$ separately from $-0.10 g_{\\text{data}}$ and measure $\\|\\theta_{\\text{L2}} - \\theta_{\\text{WD}}\\|_\\infty$.',
            arithmeticRich:
              '(1 - ηλ)θ = 0.975 × [0.7, -0.5, 0.4, -0.3, 0.6]ᵀ = [0.68250, -0.48750, 0.39000, -0.29250, 0.58500]ᵀ | θ_WD = (1-ηλ)θ - 0.10 g_data = [0.72502, -0.53320, 0.38632, -0.24195, 0.56643]ᵀ | Exact Discrepancy ||θ_L2 - θ_WD||∞ = 1.11e-16 (Exact Mathematical Identity!).',
            resultId: 'd24t1-res-wd',
            resultDisplay: '||θ_L2 - θ_WD||∞ = 1.11e-16 (Exact Identity!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'In plain SGD, {{d24t1-res-l2|L2 gradient regularization|Formula-Defined}} and multiplicative weight decay agree identically {{d24t1-res-wd|(difference 1.11e-16)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.3, -0.6,  0.7,  1.4, -0.7],
    [-0.5,  1.8,  0.2, -1.1,  0.9],
    [ 0.8,  0.4, -1.5,  0.6,  1.6],
    [ 2.1, -0.9,  0.1,  1.2, -0.3]
], dtype=np.float64)
y = np.array([1.4, -0.9, 1.0, 1.8])
th = np.array([0.7, -0.5, 0.4, -0.3, 0.6])
b, eta, lam = 0.20, 0.10, 0.25

g_data = (X.T @ (X @ th + b - y)) / 4.0
th_l2 = th - eta * (g_data + lam * th)
th_wd = (1.0 - eta * lam) * th - eta * g_data
print("th_L2:", np.round(th_l2, 5))
print("th_WD:", np.round(th_wd, 5))
print("Diff :", f"{np.max(np.abs(th_l2 - th_wd)):.2e}")`,
      pythonExpectedOutput: `th_L2: [ 0.72502 -0.5332   0.38632 -0.24195  0.56643]
th_WD: [ 0.72502 -0.5332   0.38632 -0.24195  0.56643]
Diff : 1.11e-16`,
      recap: [
        'In standard SGD with constant $\\eta$, $L_2$ loss penalty $\\frac{\\lambda}{2}\\|\\theta\\|^2$ is algebraically identical to $(1 - \\eta\\lambda)\\theta$.',
        'This historical equivalence misled early frameworks into applying `g += lam * theta` inside adaptive optimizers.',
      ],
      traceEdges: [
        { from: 'd24t1-X-r0c0', to: 'd24t1-res-l2' },
        { from: 'd24t1-w1', to: 'd24t1-res-l2' },
        { from: 'd24t1-b', to: 'd24t1-res-l2' },
        { from: 'd24t1-y', to: 'd24t1-res-l2' },
        { from: 'd24t1-eta', to: 'd24t1-res-l2' },
        { from: 'd24t1-lam', to: 'd24t1-res-l2' },
        { from: 'd24t1-term-l2', to: 'd24t1-res-l2' },
        { from: 'd24t1-term-wd', to: 'd24t1-res-wd' },
        { from: 'd24t1-res-l2', to: 'd24t1-res-wd' },
      ],
    },
    {
      id: 'd24t2',
      dayNumber: 24,
      topicNumber: 2,
      title: "Breakdown of L2 Inside Adam's √v_t Denominator (Weakening Active Weight Decay)",
      subtitle: 'How Coupled Adaptive Preconditioning Divides λθ by √v_t and Leaves High-Gradient Weights Unregularized',
      definition:
        'When naive L2 penalty $\\lambda\\theta$ is injected into Adam’s gradient $g_{\\text{L2}} = g + \\lambda \\theta$ **before** EMA tracking, both the numerator and adaptive denominator absorb $\\lambda\\theta$. Expanding Adam’s step reveals the weight-decay shrinkage term is divided by curvature energy: $-\\frac{\\eta \\lambda}{\\sqrt{\\hat{v}_t} + \\varepsilon}\\theta$. Consequently, active parameters carrying huge gradients (large $\\sqrt{\\hat{v}_t}$) suffer **severely weakened weight decay**, while quiet weights get over-regularized by orders of magnitude.',
      roleInML:
        'Coupled L2-Adam systematically under-regularized active attention/MLP projections in ResNets and early Transformers, hurting test generalization compared to SGD with momentum.',
      mathWorking: {
        mainFormulaLatex:
          'g_t^{\\text{L2}} = g_t + \\lambda \\theta_t \\quad \\Longrightarrow \\quad \\lambda_{\\text{eff}, j} = \\frac{\\eta \\lambda}{\\sqrt{\\hat{v}_{t,j}} + \\varepsilon} \\propto \\frac{1}{|g_{t,j}|}',
        clickableTerms: [
          { id: 'd24t2-term-weak', latex: '\\lambda_{\\text{eff}} = \\frac{\\eta \\lambda}{\\sqrt{\\hat{v}_t}} \\to 0', label: 'Weakened High-Gradient Decay' },
          { id: 'd24t2-term-distort', latex: '\\frac{\\lambda_{\\text{eff}, 2}}{\\lambda_{\\text{eff}, 1}} = 12.29\\times', label: 'Per-Coordinate Decay Distortion' },
        ],
        explanationSteps: [
          'Evaluate L2-augmented gradient $g_{\\text{L2}} = g_{\\text{data}} + \\lambda\\theta$ across high-gradient weight $\\theta_1$ ($|g_1| = 2.444$) vs. low-gradient weight $\\theta_2$ ($|g_2| = 0.199$).',
          'Compute {{d24t2-term-weak|effective weight decay fraction ηλ / √v̂_t|Formula-Defined}} exposing a {{d24t2-term-distort|12.29× shrinkage distortion|Formula-Defined}}: active $\\theta_1$ receives $0.51\\%$ decay vs. $6.28\\%$ on $\\theta_2$!',
        ],
      },
      visual: {
        kind: 'd24t2_adam_l2_flaw_3d',
        title: '3D Effective Weight Decay Collapse Surface: λ_eff = ηλ / √v̂_t Over Gradient Scale',
        caption:
          'Increase gradient activity along an embedding/MLP axis to watch coupled L2 weight decay vanish toward zero.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Nominal L2 λ', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.25 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring 12.29× Weight-Decay Distortion Under Coupled L2-Adam',
        problemStatement:
          'On heterogeneous $4 \\times 5$ matrix $X$ where column 1 carries intense activations ($\\pm 3.2$) while column 2 stays quiet ($\\pm 0.04$), with $\\theta = [0.8, -0.7, 0.5, -0.4, 0.3]^T$, $b = 0.10$, $y = [1.8, -1.6, 1.4, -1.7]^T$, $\\eta = 0.05$, and $\\lambda = 0.25$: compute Step-1 coupled L2 gradients $g_{\\text{L2}} = g_{\\text{data}} + \\lambda\\theta$ (where $\\sqrt{\\hat{v}_1} = |g_{\\text{L2}}|$) and measure the distorted per-coordinate weight decay fractions $\\lambda_{\\text{eff}, j} = \\eta\\lambda / |g_{\\text{L2}, j}|$ compared against intended uniform $\\eta\\lambda = 0.0125$.',
        matrices: [
          {
            id: 'd24t2-mat-X',
            symbol: 'X',
            label: 'Heterogeneous-Gradient L2 Flaw Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['Active θ₁', 'Quiet θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [3.4, -0.05, 0.8, 1.2, -0.4],
              [-3.1, 0.04, 0.3, -1.1, 0.6],
              [2.9, -0.02, -1.5, 0.7, 1.4],
              [-3.3, 0.03, 0.2, 1.3, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd24t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Heterogeneous Weights θ (5 distinct) + Bias b',
            weights: [
              { id: 'd24t2-w1', symbol: 'θ₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd24t2-w2', symbol: 'θ₂', value: -0.7, tag: 'User-Defined' },
              { id: 'd24t2-w3', symbol: 'θ₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd24t2-w4', symbol: 'θ₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd24t2-w5', symbol: 'θ₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd24t2-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d24t2-eta|η = 0.05|User-Defined}}; nominal penalty {{d24t2-lam|λ = 0.25|User-Defined}} (intended decay ηλ = 0.0125); targets {{d24t2-y|y = [1.8, -1.6, 1.4, -1.7]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd24t2-s1',
            title: 'Compute Coupled L2 Gradient g_L2 = g_data + λθ (Polluting Second Moment √v̂_t)',
            formulaRich: 'Add $0.25 \\theta$ into data gradient $g_{\\text{data}}$ before normalization.',
            arithmeticRich:
              'g_data = [2.2442, -0.0239, -0.0624, -0.1239, 0.2361]ᵀ | λθ = [0.2000, -0.1750, 0.1250, -0.1000, 0.0750]ᵀ | Coupled g_L2 = [2.4442, -0.1989, 0.0626, -0.2239, 0.3111]ᵀ ⇒ √v̂₁ = [2.4442, 0.1989, 0.0626, 0.2239, 0.3111]ᵀ.',
            resultId: 'd24t2-res-gl2',
            resultDisplay: 'g_L2 = [2.4442, -0.1989, 0.0626, -0.2239, 0.3111]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd24t2-s2',
            title: 'Measure Distorted Effective Decay Fractions λ_eff = ηλ / √v̂₁',
            formulaRich: 'Divide intended $\\eta\\lambda = 0.0125$ by $\\sqrt{\\hat{v}_1}$ across every coordinate.',
            arithmeticRich:
              'Intended Uniform Decay: ηλ = 0.05 × 0.25 = 0.01250 (1.25%) | Actual Coupled Decay Fractions: λ_eff = 0.0125 / |g_L2| = [0.00511, 0.06284, 0.19968, 0.05582, 0.04018]ᵀ | Active Large-Gradient Weight θ₁ shrinks by ONLY 0.51%, while Quiet θ₂ shrinks by 6.28% (12.29× Stronger!) and θ₃ by 20.0% (39.0× Distortion!).',
            resultId: 'd24t2-res-distort',
            resultDisplay: 'λ_eff(θ₁)=0.0051 vs λ_eff(θ₂)=0.0628 (12.29× Distortion!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Folding {{d24t2-res-gl2|L2 penalty into Adam gradients|Formula-Defined}} corrupts regularization into $\\eta\\lambda / \\sqrt{\\hat{v}_t}$, giving quiet weights {{d24t2-res-distort|12.29× stronger decay than active weights|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 3.4, -0.05,  0.8,  1.2, -0.4],
    [-3.1,  0.04,  0.3, -1.1,  0.6],
    [ 2.9, -0.02, -1.5,  0.7,  1.4],
    [-3.3,  0.03,  0.2,  1.3, -0.5]
], dtype=np.float64)
y = np.array([1.8, -1.6, 1.4, -1.7])
th = np.array([0.8, -0.7, 0.5, -0.4, 0.3])
b, eta, lam = 0.10, 0.05, 0.25

g_data = (X.T @ (X @ th + b - y)) / 4.0
g_l2 = g_data + lam * th
eff_decay = (eta * lam) / (np.abs(g_l2) + 1e-8)
print("g_L2:", np.round(g_l2, 4))
print("eff_decay:", np.round(eff_decay, 5))
print(f"Distortion theta2/theta1: {eff_decay[1]/eff_decay[0]:.2f}x")`,
      pythonExpectedOutput: `g_L2: [ 2.4442 -0.1989  0.0626 -0.2239  0.3111]
eff_decay: [0.00511 0.06284 0.19968 0.05582 0.04018]
Distortion theta2/theta1: 12.29x`,
      recap: [
        'In coupled L2-Adam, $\\lambda\\theta$ flows into $v_t$ and gets divided by $\\sqrt{\\hat{v}_t}$.',
        'Large-gradient parameters receive far weaker regularization than intended, degrading generalization.',
      ],
      traceEdges: [
        { from: 'd24t2-X-r0c0', to: 'd24t2-res-gl2' },
        { from: 'd24t2-w1', to: 'd24t2-res-gl2' },
        { from: 'd24t2-b', to: 'd24t2-res-gl2' },
        { from: 'd24t2-y', to: 'd24t2-res-gl2' },
        { from: 'd24t2-lam', to: 'd24t2-res-gl2' },
        { from: 'd24t2-eta', to: 'd24t2-res-distort' },
        { from: 'd24t2-term-weak', to: 'd24t2-res-distort' },
        { from: 'd24t2-term-distort', to: 'd24t2-res-distort' },
        { from: 'd24t2-res-gl2', to: 'd24t2-res-distort' },
      ],
    },
    {
      id: 'd24t3',
      dayNumber: 24,
      topicNumber: 3,
      title: "Loshchilov & Hutter's Decoupled Weight Decay: (1 − ηλ)θ_t − η m̂_t / √v̂_t",
      subtitle: 'Restoring Pure Exponential Weight Shrinkage Completely Outside Adaptive Moment Estimation',
      definition:
        'Loshchilov & Hutter (ICLR 2019) resolved Adam’s L2 flaw by computing adaptive moments $(m_t, v_t)$ **exclusively from the pure data gradient** $g_t = \\nabla \\mathcal{L}_{\\text{data}}(\\theta_t)$, and applying weight decay as a separate multiplicative contraction **outside** the $\\sqrt{\\hat{v}_t}$ fraction: $\\theta_{t+1} = (1 - \\eta\\lambda)\\theta_t - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\varepsilon}$. Every parameter now contracts by the exact same isotropic fraction $\\eta\\lambda$ regardless of gradient scale.',
      roleInML:
        'Decoupling $\\lambda$ from gradient scales makes optimal $\\eta$ and $\\lambda$ completely independent hyperparameters (`torch.optim.AdamW`), simplifying large-scale tuning across ResNets, ViTs, and LLMs.',
      mathWorking: {
        mainFormulaLatex:
          '\\theta_{t+1} = \\underbrace{(1 - \\eta\\lambda)\\theta_t}_{\\text{Isotropic Weight Decay}} \\;-\\; \\eta \\frac{\\hat{m}_t(g_{\\text{data}})}{\\sqrt{\\hat{v}_t(g_{\\text{data}})} + \\varepsilon}',
        clickableTerms: [
          { id: 'd24t3-term-dec', latex: '(1 - \\eta\\lambda)\\theta_t', label: 'Decoupled Isotropic Shrinkage' },
          { id: 'd24t3-term-pure', latex: '\\hat{m}_t(g_{\\text{data}}) / \\sqrt{\\hat{v}_t(g_{\\text{data}})}', label: 'Uncontaminated Adaptive Step' },
        ],
        explanationSteps: [
          'Apply pure {{d24t3-term-dec|isotropic decay multiplier (1 − ηλ) = 0.994|Formula-Defined}} uniformly to all 5 weights before adding the gradient step.',
          'Compute {{d24t3-term-pure|pure data-only adaptive step m̂₁ / √v̂₁|Formula-Defined}} completely free of $\\lambda\\theta$ pollution and combine into $\\theta_{\\text{AdamW}}$.',
        ],
      },
      visual: {
        kind: 'd24t3_adamw_decoupled_3d',
        title: '3D Decoupled Hyperplane: Uniform Isotropic Contraction (1 − ηλ)θ vs. Adaptive Gradient Vector',
        caption:
          'Vary decoupled weight decay λ to shrink every parameter cleanly by uniform percentage ηλ independent of √v̂_t.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Decoupled Decay λ', min: 0.0, max: 0.40, step: 0.05, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: 'Executing Loshchilov & Hutter’s Exact Decoupled AdamW Update Vector',
        problemStatement:
          'On unique $4 \\times 5$ matrix $X$ ($b = 0.15, y = [1.5, -1.1, 1.0, 2.0]^T$) starting at $\\theta_0 = [0.9, -0.6, 0.5, -0.4, 0.3]^T$ ($m_0 = 0, v_0 = 0$) with $\\eta = 0.04, \\lambda = 0.15, \\beta_1 = 0.90, \\beta_2 = 0.999, \\varepsilon = 10^{-8}$: compute pure data gradient $g_{\\text{data}}$, uniform decay vector $(1 - \\eta\\lambda)\\theta_0$, uncontaminated Adam moment step $-\\eta \\hat{m}_1 / (\\sqrt{\\hat{v}_1} + \\varepsilon)$, and final decoupled weights $\\theta_{\\text{AdamW}}$.',
        matrices: [
          {
            id: 'd24t3-mat-X',
            symbol: 'X',
            label: 'Decoupled AdamW Calibration Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.8, -0.5, 0.7, 1.2, -0.6],
              [-0.7, 2.1, 0.3, -1.3, 0.9],
              [0.8, 0.2, -1.6, 0.6, 1.4],
              [2.4, -0.8, 0.1, 1.5, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd24t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Parameters θ₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd24t3-w1', symbol: 'θ₁', value: 0.9, tag: 'User-Defined' },
              { id: 'd24t3-w2', symbol: 'θ₂', value: -0.6, tag: 'User-Defined' },
              { id: 'd24t3-w3', symbol: 'θ₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd24t3-w4', symbol: 'θ₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd24t3-w5', symbol: 'θ₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd24t3-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'LR {{d24t3-eta|η = 0.04|User-Defined}}; decoupled decay {{d24t3-lam|λ = 0.15|User-Defined}}; {{d24t3-b1|β₁ = 0.90|User-Defined}}, {{d24t3-b2|β₂ = 0.999|User-Defined}}; {{d24t3-eps|ε = 1e-8|Constant}}; targets {{d24t3-y|y = [1.5, -1.1, 1.0, 2.0]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd24t3-s1',
            title: 'Compute Isotropic Decay Anchor (1 − ηλ)θ₀ & Pure Data Gradient g_data',
            formulaRich: 'Evaluate $g_{\\text{data}} = \\frac{1}{4} X^T(X\\theta_0 + b - y)$ and isotropic shrinkage $0.994 \\theta_0$.',
            arithmeticRich:
              'Decay Factor: 1 - ηλ = 1 - (0.04 × 0.15) = 0.9940 (Exact 0.60% Uniform Shrinkage ∀ j!) | Decayed Weights (1-ηλ)θ₀ = [0.89460, -0.59640, 0.49700, -0.39760, 0.29820]ᵀ | Pure Data Gradient g_data = [-0.0375, 0.0575, 0.4190, -0.1050, -0.2880]ᵀ (No λθ Pollution!).',
            resultId: 'd24t3-res-decay',
            resultDisplay: '(1−ηλ)θ₀ = [0.8946, -0.5964, 0.4970, -0.3976, 0.2982]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd24t3-s2',
            title: 'Apply Uncontaminated Adaptive Step m̂₁ / √v̂₁ & Combine Into θ_AdamW',
            formulaRich: 'Compute $\\hat{m}_1 = g_{\\text{data}}, \\hat{v}_1 = g_{\\text{data}}^2$, and $\\theta_{\\text{AdamW}} = (1-\\eta\\lambda)\\theta_0 - 0.04 (\\hat{m}_1 / \\sqrt{\\hat{v}_1})$.',
            arithmeticRich:
              'Adaptive Direction m̂₁ / (√v̂₁ + ε) = [-1.0000, +1.0000, +1.0000, -1.0000, -1.0000]ᵀ | Adaptive Step = -0.04 × [-1, 1, 1, -1, -1]ᵀ = [+0.04, -0.04, -0.04, +0.04, +0.04]ᵀ | Final θ_AdamW = [0.93460, -0.63640, 0.45700, -0.35760, 0.33820]ᵀ.',
            resultId: 'd24t3-res-aw',
            resultDisplay: 'θ_AdamW = [0.93460, -0.63640, 0.45700, -0.35760, 0.33820]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Decoupling {{d24t3-res-decay|uniform shrinkage (1 − ηλ)θ₀|Formula-Defined}} from pure gradient normalization yields clean {{d24t3-res-aw|AdamW parameters θ_AdamW|Formula-Defined}} with zero scale distortion.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.8, -0.5,  0.7,  1.2, -0.6],
    [-0.7,  2.1,  0.3, -1.3,  0.9],
    [ 0.8,  0.2, -1.6,  0.6,  1.4],
    [ 2.4, -0.8,  0.1,  1.5, -0.4]
], dtype=np.float64)
y = np.array([1.5, -1.1, 1.0, 2.0])
th = np.array([0.9, -0.6, 0.5, -0.4, 0.3])
b, eta, lam, b1, b2, eps = 0.15, 0.04, 0.15, 0.90, 0.999, 1e-8

g = (X.T @ (X @ th + b - y)) / 4.0
m_hat = ((1 - b1) * g) / (1 - b1)
v_hat = ((1 - b2) * (g**2)) / (1 - b2)
th_decayed = (1.0 - eta * lam) * th
th_adamw = th_decayed - eta * m_hat / (np.sqrt(v_hat) + eps)
print("Decayed:", np.round(th_decayed, 5))
print("AdamW:  ", np.round(th_adamw, 5))`,
      pythonExpectedOutput: `Decayed: [ 0.8946 -0.5964  0.497  -0.3976  0.2982]
AdamW:   [ 0.9346 -0.6364  0.457  -0.3576  0.3382]`,
      recap: [
        'AdamW applies weight decay $(1 - \\eta\\lambda)\\theta_t$ outside the $\\sqrt{\\hat{v}_t}$ denominator.',
        'Moments $m_t, v_t$ estimate pure data curvature without regularization contamination.',
      ],
      traceEdges: [
        { from: 'd24t3-X-r0c0', to: 'd24t3-res-decay' },
        { from: 'd24t3-w1', to: 'd24t3-res-decay' },
        { from: 'd24t3-b', to: 'd24t3-res-decay' },
        { from: 'd24t3-y', to: 'd24t3-res-decay' },
        { from: 'd24t3-eta', to: 'd24t3-res-decay' },
        { from: 'd24t3-lam', to: 'd24t3-res-decay' },
        { from: 'd24t3-b1', to: 'd24t3-res-aw' },
        { from: 'd24t3-b2', to: 'd24t3-res-aw' },
        { from: 'd24t3-eps', to: 'd24t3-res-aw' },
        { from: 'd24t3-term-dec', to: 'd24t3-res-decay' },
        { from: 'd24t3-term-pure', to: 'd24t3-res-aw' },
        { from: 'd24t3-res-decay', to: 'd24t3-res-aw' },
      ],
    },
    {
      id: 'd24t4',
      dayNumber: 24,
      topicNumber: 4,
      title: 'Why All Frontier Foundation Models (LLaMA-3, GPT-4, Mistral) Use AdamW',
      subtitle: '4-Epoch Audit Proving Decoupled AdamW Beats Coupled L2-Adam on Both Weight Norm & Regularized Loss',
      definition:
        'At trillion-token LLM scales (LLaMA-3, GPT-4, Mistral), keeping weight norms $\\|\\theta\\|_2$ smoothly bounded prevents logit/attention overflow, maintains cosine-decay stability, and yields superior validation perplexity per FLOP. Unlike coupled L2-Adam—whose decaying effectiveness on active Transformer MLP/attention projections triggers weight bloat and suboptimal loss plateaus—**AdamW** enforces consistent weight shrinkage $(1 - \\eta\\lambda)$ across all heterogeneous layers.',
      roleInML:
        'Standard frontier recipe across virtually every LLM pretraining codebase (`AdamW(lr=3e-4, betas=(0.9, 0.95), weight_decay=0.1)`), ensuring predictable scaling laws and smooth final cooldown.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{reg}}(\\theta) = \\frac{1}{8}\\|X\\theta + b - y\\|_2^2 + \\frac{\\lambda}{2}\\|\\theta\\|_2^2, \\qquad \\theta_t^{\\text{AdamW}} = (1 - \\eta\\lambda)\\theta_{t-1} - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\varepsilon}',
        clickableTerms: [
          { id: 'd24t4-term-norm', latex: '\\|\\theta_t^{\\text{AdamW}}\\|_2 < \\|\\theta_t^{\\text{L2-Adam}}\\|_2', label: 'Tighter Weight Norm Control' },
          { id: 'd24t4-term-loss', latex: '\\mathcal{L}_{\\text{reg}}(\\theta_4^{\\text{AdamW}}) = 0.29532', label: 'Superior Regularized Convergence' },
        ],
        explanationSteps: [
          'Compare coupled L2-Adam against decoupled AdamW on heterogeneous Transformer projection matrix $X$ ($\\eta = 0.05, \\lambda = 0.40$) over 4 complete Epochs.',
          'Verify across Epochs 1–4 that AdamW achieves {{d24t4-term-norm|tighter norm control (1.033 vs 1.072)|Formula-Defined}} and {{d24t4-term-loss|9.2% lower regularized loss (0.29532 vs 0.32537)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd24t4_llm_adamw_3d',
        title: '3D LLM Pre-Training Audit: Weight Norm ||θ||₂ & Loss Drop (AdamW vs. L2-Adam)',
        caption:
          'Sweep decoupled weight decay λ to watch frontier AdamW control ||θ||₂ tightly and reach lower regularized loss than coupled L2-Adam.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'LLM Weight Decay λ', min: 0.10, max: 0.60, step: 0.05, defaultValue: 0.40 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Frontier LLM Optimization Audit: Coupled L2-Adam vs. Decoupled AdamW',
        problemStatement:
          'Minimize regularized objective $\\mathcal{L}_{\\text{reg}}(\\theta) = \\frac{1}{8}\\|X\\theta + b - y\\|_2^2 + \\frac{\\lambda}{2}\\|\\theta\\|_2^2$ on unique heterogeneous $4 \\times 5$ matrix $X$ ($b = 0.15, y = [1.8, -1.7, 1.4, -1.9]^T, \\lambda = 0.40$) starting from $\\theta_0 = [0.9, -0.8, 0.6, -0.5, 0.4]^T$ (initial $\\mathcal{L}_{\\text{reg}} = 0.87295$, $\\|\\theta_0\\|_2 = 1.4900$, $m_0 = v_0 = 0$) with $\\eta = 0.05, \\beta_1 = 0.90, \\beta_2 = 0.999, \\varepsilon = 10^{-8}$. Run 4 complete Epochs contrasting **Coupled L2-Adam** vs. **Decoupled AdamW**.',
        matrices: [
          {
            id: 'd24t4-mat-X',
            symbol: 'X',
            label: 'LLM Projection Gradient Contrast Matrix (4×5)',
            rowLabels: ['Tok 1', 'Tok 2', 'Tok 3', 'Tok 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [3.2, -0.08, 0.9, 1.3, -0.5],
              [-2.9, 0.06, 0.4, -1.1, 0.7],
              [2.7, -0.04, -1.6, 0.8, 1.5],
              [-3.1, 0.05, 0.2, 1.4, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd24t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Transformer Weights θ₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd24t4-w1', symbol: 'θ₁', value: 0.9, tag: 'User-Defined' },
              { id: 'd24t4-w2', symbol: 'θ₂', value: -0.8, tag: 'User-Defined' },
              { id: 'd24t4-w3', symbol: 'θ₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd24t4-w4', symbol: 'θ₄', value: -0.5, tag: 'User-Defined' },
              { id: 'd24t4-w5', symbol: 'θ₅', value: 0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd24t4-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'LR {{d24t4-eta|η = 0.05|User-Defined}}; weight decay {{d24t4-lam|λ = 0.40|User-Defined}} (factor 1-ηλ = 0.98); {{d24t4-b1|β₁ = 0.90|User-Defined}}, {{d24t4-b2|β₂ = 0.999|User-Defined}}, {{d24t4-eps|ε = 1e-8|Constant}}; targets {{d24t4-y|y = [1.8, -1.7, 1.4, -1.9]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Decoupled Shrinkage Jumpstarts Loss Drop Ahead of L2-Adam',
            rewrittenFormulaLatex:
              '\\hat{m}_1 = \\frac{m_1}{1 - \\beta_1^1}, \\quad \\hat{v}_1 = \\frac{v_1}{1 - \\beta_2^1}, \\quad \\theta_1^{\\text{AW}} = (1 - \\eta\\lambda)\\theta_0 - \\frac{\\eta \\hat{m}_1}{\\sqrt{\\hat{v}_1} + \\varepsilon}',
            steps: [
              {
                id: 'd24t4-e1-s1',
                title: 'Epoch 1: AdamW Loss = 0.67951 vs. L2-Adam 0.69801',
                formulaRich: 'Apply $(1 - 0.05\\times 0.40)\\theta_0 = 0.98\\theta_0$ cleanly outside $\\sqrt{\\hat{v}_1}$.',
                arithmeticRich:
                  'Initial RegLoss = 0.87295, ||θ₀||₂ = 1.4900 | Coupled L2-Adam: RegLoss_L2 = 0.69801, ||θ_L2||₂ = 1.3829 | Decoupled AdamW: θ_AW⁽¹⁾ = [0.8320, -0.7340, 0.6380, -0.4400, 0.3420]ᵀ → RegLoss_AW = 0.67951 < 0.69801 ✓.',
                resultId: 'd24t4-res-e1',
                resultDisplay: 'AW: 0.67951 vs L2: 0.69801',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'AdamW Overtakes on Both Regularized Loss & Parameter Norm',
            rewrittenFormulaLatex:
              '\\hat{m}_2 = \\frac{m_2}{1 - \\beta_1^2}, \\quad \\hat{v}_2 = \\frac{v_2}{1 - \\beta_2^2}, \\quad \\theta_2^{\\text{AW}} = (1 - \\eta\\lambda)\\theta_1^{\\text{AW}} - \\frac{\\eta \\hat{m}_2}{\\sqrt{\\hat{v}_2} + \\varepsilon}',
            steps: [
              {
                id: 'd24t4-e2-s1',
                title: 'Epoch 2: AdamW Beats L2-Adam in Both Loss (0.510 vs 0.548) & Norm (1.270 vs 1.277)',
                formulaRich: 'Notice coupled L2 begins lagging as $\\sqrt{\\hat{v}_2}$ suppresses active coordinate shrinkage.',
                arithmeticRich:
                  'Coupled L2-Adam: RegLoss_L2 = 0.54846, ||θ_L2||₂ = 1.2772 | Decoupled AdamW: θ_AW⁽²⁾ = [0.7665, -0.6703, 0.5902, -0.3812, 0.2886]ᵀ → RegLoss_AW = 0.51024 (-7.0% Better), ||θ_AW||₂ = 1.2703 < 1.2772 ✓.',
                resultId: 'd24t4-res-e2',
                resultDisplay: 'AW: 0.51024 (||θ||=1.270) vs L2: 0.54846',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Expanding Generalization Margin Across Heterogeneous Layers',
            rewrittenFormulaLatex:
              '\\hat{m}_3 = \\frac{m_3}{1 - \\beta_1^3}, \\quad \\hat{v}_3 = \\frac{v_3}{1 - \\beta_2^3}, \\quad \\theta_3^{\\text{AW}} = (1 - \\eta\\lambda)\\theta_2^{\\text{AW}} - \\frac{\\eta \\hat{m}_3}{\\sqrt{\\hat{v}_3} + \\varepsilon}',
            steps: [
              {
                id: 'd24t4-e3-s1',
                title: 'Epoch 3: AdamW Drops to 0.38349 (||θ|| = 1.1481) vs L2 0.42439',
                formulaRich: 'Propagate pure data moments alongside exact 2% per-epoch weight shrinkage.',
                arithmeticRich:
                  'Coupled L2-Adam: RegLoss_L2 = 0.42439, ||θ_L2||₂ = 1.1733 | Decoupled AdamW: θ_AW⁽³⁾ = [0.7044, -0.6098, 0.5366, -0.3236, 0.2398]ᵀ → RegLoss_AW = 0.38349 (-9.6% Lower Loss!), ||θ_AW||₂ = 1.1481 < 1.1733 ✓.',
                resultId: 'd24t4-res-e3',
                resultDisplay: 'AW: 0.38349 (||θ||=1.148) vs L2: 0.42439',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Final Frontier Comparison: Cleaner Norm & 9.2% Lower Regularized Loss',
            rewrittenFormulaLatex:
              '\\hat{m}_4 = \\frac{m_4}{1 - \\beta_1^4}, \\quad \\hat{v}_4 = \\frac{v_4}{1 - \\beta_2^4}, \\quad \\theta_4^{\\text{AW}} = (1 - \\eta\\lambda)\\theta_3^{\\text{AW}} - \\frac{\\eta \\hat{m}_4}{\\sqrt{\\hat{v}_4} + \\varepsilon}',
            steps: [
              {
                id: 'd24t4-e4-s1',
                title: 'Epoch 4: AdamW Hits 0.29532 (||θ|| = 1.0332) vs. L2-Adam 0.32537!',
                formulaRich: 'Confirm AdamW wins decisively on both regularized objective and weight-norm stability.',
                arithmeticRich:
                  'Coupled L2-Adam: RegLoss_L2 = 0.32537, ||θ_L2||₂ = 1.0722 | Decoupled AdamW: θ_AW⁽⁴⁾ = [0.6474, -0.5539, 0.4810, -0.2674, 0.1966]ᵀ → RegLoss_AW = 0.29532 (-66.2% Drop & 9.2% Below L2-Adam!), ||θ_AW||₂ = 1.0332 < 1.0722 ✓.',
                resultId: 'd24t4-res-e4',
                resultDisplay: 'AW: 0.29532 (||θ||=1.033) vs L2: 0.32537',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Frontier foundation models standardize on AdamW because decoupling weight decay dominates coupled L2-Adam across all 4 Epochs ({{d24t4-res-e1|0.680|Formula-Defined}} → {{d24t4-res-e2|0.510|Formula-Defined}} → {{d24t4-res-e3|0.383|Formula-Defined}} → {{d24t4-res-e4|0.29532 vs 0.32537|Formula-Defined}}) with tighter weight norms.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 3.2, -0.08,  0.9,  1.3, -0.5],
    [-2.9,  0.06,  0.4, -1.1,  0.7],
    [ 2.7, -0.04, -1.6,  0.8,  1.5],
    [-3.1,  0.05,  0.2,  1.4, -0.3]
], dtype=np.float64)
y = np.array([1.8, -1.7, 1.4, -1.9])
th_l2 = np.array([0.9, -0.8, 0.6, -0.5, 0.4])
th_aw = th_l2.copy()
b, eta, lam, b1, b2, eps = 0.15, 0.05, 0.40, 0.90, 0.999, 1e-8
mL, vL, mW, vW = np.zeros(5), np.zeros(5), np.zeros(5), np.zeros(5)

reg = lambda th: float(0.125*np.sum((X@th+b-y)**2) + 0.5*lam*np.sum(th**2))
for t in range(1, 5):
    gL = (X.T @ (X @ th_l2 + b - y)) / 4.0 + lam * th_l2
    mL, vL = b1*mL + (1-b1)*gL, b2*vL + (1-b2)*(gL**2)
    th_l2 = th_l2 - eta * (mL/(1-b1**t)) / (np.sqrt(vL/(1-b2**t)) + eps)

    gW = (X.T @ (X @ th_aw + b - y)) / 4.0
    mW, vW = b1*mW + (1-b1)*gW, b2*vW + (1-b2)*(gW**2)
    th_aw = (1 - eta*lam)*th_aw - eta * (mW/(1-b1**t)) / (np.sqrt(vW/(1-b2**t)) + eps)
    print(f"Epoch {t}: L2 Loss={reg(th_l2):.5f} ||th||={np.linalg.norm(th_l2):.4f} | AdamW Loss={reg(th_aw):.5f} ||th||={np.linalg.norm(th_aw):.4f}")`,
      pythonExpectedOutput: `Epoch 1: L2 Loss=0.69801 ||th||=1.3829 | AdamW Loss=0.67951 ||th||=1.3959
Epoch 2: L2 Loss=0.54846 ||th||=1.2772 | AdamW Loss=0.51024 ||th||=1.2703
Epoch 3: L2 Loss=0.42439 ||th||=1.1733 | AdamW Loss=0.38349 ||th||=1.1481
Epoch 4: L2 Loss=0.32537 ||th||=1.0722 | AdamW Loss=0.29532 ||th||=1.0332`,
      recap: [
        'Frontier LLMs (LLaMA-3, GPT-4, Mistral) rely on AdamW because isotropic decay keeps attention/MLP weight norms well-behaved.',
        'Decoupling weight decay improves both convergence speed and final regularized generalization over coupled L2-Adam.',
      ],
      traceEdges: [
        { from: 'd24t4-X-r0c0', to: 'd24t4-res-e1' },
        { from: 'd24t4-w1', to: 'd24t4-res-e1' },
        { from: 'd24t4-b', to: 'd24t4-res-e1' },
        { from: 'd24t4-y', to: 'd24t4-res-e1' },
        { from: 'd24t4-eta', to: 'd24t4-res-e1' },
        { from: 'd24t4-lam', to: 'd24t4-res-e1' },
        { from: 'd24t4-b1', to: 'd24t4-res-e1' },
        { from: 'd24t4-b2', to: 'd24t4-res-e1' },
        { from: 'd24t4-eps', to: 'd24t4-res-e1' },
        { from: 'd24t4-term-norm', to: 'd24t4-res-e3' },
        { from: 'd24t4-term-loss', to: 'd24t4-res-e4' },
        { from: 'd24t4-res-e1', to: 'd24t4-res-e2' },
        { from: 'd24t4-res-e2', to: 'd24t4-res-e3' },
        { from: 'd24t4-res-e3', to: 'd24t4-res-e4' },
      ],
    },
  ],
};
