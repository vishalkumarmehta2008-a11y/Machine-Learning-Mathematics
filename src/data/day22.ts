import type { DayModule } from '../types/notes';

export const day22Module: DayModule = {
  dayNumber: 22,
  title: 'Adaptive Step Sizes: AdaGrad & RMSProp',
  shortLabel: 'AdaGrad & RMSProp',
  mlApplication: 'Coordinate-Wise Adaptive Learning Rates for Sparse & Dense Features',
  topics: [
    {
      id: 'd22t1',
      dayNumber: 22,
      topicNumber: 1,
      title: 'Anisotropic Feature Scales: Frequent Common Tokens vs. Rare Sparse Features',
      subtitle: 'Why a Single Scalar Learning Rate η Either Explodes Common Coordinates or Starves Rare Tokens',
      definition:
        'In NLP embeddings, recommender tables, and multimodal models, feature coordinates exhibit extreme sparsity imbalance: frequent tokens ($x_1, x_2$) fire strongly on nearly every batch ($|g_1| \\gg 1$), whereas rare domain tokens ($x_3, x_4, x_5$) appear only once across dozens of batches ($|g_5| \\ll 1$). Using a single global scalar learning rate $\\eta$ creates a geometric deadlock: large $\\eta$ blows up dense frequent parameters while small safe $\\eta$ starves rare features to negligible updates.',
      roleInML:
        'Directly motivated per-coordinate adaptive optimization in word2vec, sparse click-through-rate (CTR) ad ranking models, and modern Transformer embedding layers.',
      mathWorking: {
        mainFormulaLatex:
          '\\Delta w_j = -\\eta \\, g_j, \\qquad \\text{Gradient Scale Ratio} = \\frac{\\max_j |g_j|}{\\min_j |g_j|} \\gg 1',
        clickableTerms: [
          { id: 'd22t1-term-dense', latex: '|g_{\\text{dense}}| \\gg 1', label: 'Frequent Common Token Gradient' },
          { id: 'd22t1-term-sparse', latex: '|g_{\\text{sparse}}| \\ll 1', label: 'Rare Sparse Token Gradient' },
        ],
        explanationSteps: [
          'Evaluate the full-batch MSE gradient on sparse-dense matrix $X$ to measure {{d22t1-term-dense|dense g₁, g₂|Formula-Defined}} vs. {{d22t1-term-sparse|rare sparse g₃..g₅|Formula-Defined}}.',
          'Apply global step $\\eta = 0.08$ to expose the **49.4× coordinate imbalance**: dense weights overshoot ($|\\Delta w_1| = 0.409$) while rare tokens freeze ($|\\Delta w_5| = 0.008$).',
        ],
      },
      visual: {
        kind: 'd22t1_anisotropic_scales_3d',
        title: '3D Anisotropic Embedding Bowl: Steep Dense Common Axis vs. Flat Rare Sparse Axis',
        caption:
          'Slide sparsity imbalance ratio to watch a scalar learning rate violently oscillate on dense tokens while barely nudging rare tokens.',
        is3D: true,
        controls: [
          { id: 'ratio', label: 'Dense / Sparse Gradient Ratio', min: 5, max: 60, step: 5, defaultValue: 49 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring 49.4× Gradient Scale Conflict Under Single Scalar Learning Rate η',
        problemStatement:
          'Feature matrix $X$ ($4 \\times 5$) models 4 training documents with two dense common tokens ($f_1, f_2$) active in all 4 rows and three rare domain tokens ($f_3, f_4, f_5$) peaking only in rows 2, 3, and 4 respectively. With $w = [0.6, -0.5, 0.4, -0.3, 0.2]^T$, $b = 0.10$, $y = [1.5, -1.4, 1.2, -1.6]^T$, and global $\\eta = 0.08$, compute the gradient vector $g$, scale ratio $|g_1|/|g_5|$, and global parameter updates $|\\Delta w_j| = \\eta |g_j|$.',
        matrices: [
          {
            id: 'd22t1-mat-X',
            symbol: 'X',
            label: 'Dense Common vs. Rare Sparse Feature Matrix (4×5)',
            rowLabels: ['Doc 1', 'Doc 2', 'Doc 3', 'Doc 4'],
            colLabels: ['Common₁', 'Common₂', 'Rare₃', 'Rare₄', 'Rare₅'],
            values: [
              [3.2, -2.8, 0.02, -0.01, 0.03],
              [-2.9, 3.1, 0.24, 0.04, -0.02],
              [2.7, -2.5, -0.03, -0.32, 0.01],
              [-3.1, 2.6, 0.05, 0.06, 0.38],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd22t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Embedding Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd22t1-w1', symbol: 'w₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd22t1-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd22t1-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd22t1-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd22t1-w5', symbol: 'w₅', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd22t1-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Global scalar LR {{d22t1-eta|η = 0.08|User-Defined}}; targets {{d22t1-y|y = [1.5, -1.4, 1.2, -1.6]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd22t1-s1',
            title: 'Compute Anisotropic Gradient Vector g & Dense-to-Sparse Scale Ratio',
            formulaRich: 'Evaluate $g = \\frac{1}{4} X^T(Xw + b - y)$ and ratio $|g_1| / |g_5|$.',
            arithmeticRich:
              'Initial Loss L₀ = 1.50384 | Gradient g = [5.11320, -4.73945, -0.12411, -0.19115, -0.10357]ᵀ | Dense Coordinate Magnitude: |g₁| = 5.11320, |g₂| = 4.73945 | Rare Sparse Magnitude: |g₅| = 0.10357 ⇒ Scale Ratio = 5.11320 / 0.10357 = 49.37×!',
            resultId: 'd22t1-res-ratio',
            resultDisplay: '|g₁|/|g₅| = 49.37× Anisotropic Imbalance',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd22t1-s2',
            title: 'Expose Global Scalar Step Failure (Dense Overshoot vs. Sparse Starvation)',
            formulaRich: 'Apply uniform $\\Delta w_j = -0.08 g_j$ across all 5 coordinates.',
            arithmeticRich:
              'Dense Common Steps: |Δw₁| = 0.08 × 5.11320 = 0.40906 (68% Weight Jump!), |Δw₂| = 0.37916 (76% Jump!) | Rare Sparse Steps: |Δw₃| = 0.00993, |Δw₄| = 0.01529, |Δw₅| = 0.08 × 0.10357 = 0.00829 (Stalled near 0.008!) | Verdict: Any safe global η for w₁, w₂ freezes w₃..w₅!',
            resultId: 'd22t1-res-stall',
            resultDisplay: 'Dense |Δw₁|=0.4091 vs Rare |Δw₅|=0.0083',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'A {{d22t1-res-ratio|49.37× gradient scale gap|Formula-Defined}} breaks scalar SGD: single $\\eta = 0.08$ causes huge dense jumps {{d22t1-res-stall|(0.409 vs 0.0083)|Formula-Defined}} while starving rare parameters.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 3.2, -2.8,  0.02, -0.01,  0.03],
    [-2.9,  3.1,  0.24,  0.04, -0.02],
    [ 2.7, -2.5, -0.03, -0.32,  0.01],
    [-3.1,  2.6,  0.05,  0.06,  0.38]
], dtype=np.float64)
y = np.array([1.5, -1.4, 1.2, -1.6])
w = np.array([0.6, -0.5, 0.4, -0.3, 0.2])
b, eta = 0.10, 0.08

g = (X.T @ (X @ w + b - y)) / 4.0
dw = np.abs(eta * g)
print("Grad g:", np.round(g, 5))
print(f"Scale Ratio |g1|/|g5| = {abs(g[0])/abs(g[4]):.2f}x")
print("Global |dw|:", np.round(dw, 5))`,
      pythonExpectedOutput: `Grad g: [ 5.1132  -4.73945 -0.12411 -0.19115 -0.10357]
Scale Ratio |g1|/|g5| = 49.37x
Global |dw|: [0.40906 0.37916 0.00993 0.01529 0.00829]`,
      recap: [
        'Dense frequent coordinates generate orders-of-magnitude larger gradients than rare sparse features.',
        'Per-coordinate adaptive learning rates are essential so rare weights receive bold updates without exploding dense ones.',
      ],
      traceEdges: [
        { from: 'd22t1-X-r0c0', to: 'd22t1-res-ratio' },
        { from: 'd22t1-w1', to: 'd22t1-res-ratio' },
        { from: 'd22t1-b', to: 'd22t1-res-ratio' },
        { from: 'd22t1-y', to: 'd22t1-res-ratio' },
        { from: 'd22t1-term-dense', to: 'd22t1-res-ratio' },
        { from: 'd22t1-term-sparse', to: 'd22t1-res-ratio' },
        { from: 'd22t1-eta', to: 'd22t1-res-stall' },
        { from: 'd22t1-res-ratio', to: 'd22t1-res-stall' },
      ],
    },
    {
      id: 'd22t2',
      dayNumber: 22,
      topicNumber: 2,
      title: 'AdaGrad Cumulative Sum of Squared Gradients (G_t = G_{t−1} + g_t²)',
      subtitle: 'Auto-Scaling Rare Parameters Upward via Coordinate-Wise Historical Energy Normalization',
      definition:
        'Duchi, Hazan & Singer (2011) introduced AdaGrad, maintaining a coordinate-wise cumulative sum of squared historical gradients $G_{t,j} = G_{t-1,j} + g_{t,j}^2$ ($G_0 = 0$) and scaling each parameter step inversely by its root cumulative energy: $\\theta_{t,j} = \\theta_{t-1,j} - \\frac{\\eta}{\\sqrt{G_{t,j}} + \\varepsilon} g_{t,j}$. Frequent features accumulate massive $G_{t,j}$ (shrinking effective $\\eta_{\\text{eff},j}$ automatically), while rare coordinates keep tiny $G_{t,j}$ (preserving huge boost multipliers).',
      roleInML:
        'AdaGrad excels on convex sparse linear models, GloVe word vector training, and massive recommendation embedding tables (`torch.optim.Adagrad`).',
      mathWorking: {
        mainFormulaLatex:
          'G_t = G_{t-1} + g_t \\odot g_t, \\qquad \\eta_{\\text{eff}, t} = \\frac{\\eta}{\\sqrt{G_t} + \\varepsilon}, \\qquad w_t = w_{t-1} - \\eta_{\\text{eff}, t} \\odot g_t',
        clickableTerms: [
          { id: 'd22t2-term-Gt', latex: 'G_t = G_{t-1} + g_t^2', label: 'Cumulative Squared Gradient' },
          { id: 'd22t2-term-lr', latex: '\\eta_{\\text{eff}, j} = \\frac{\\eta}{\\sqrt{G_{t,j}}+\\varepsilon}', label: 'Coordinate Adaptive LR' },
        ],
        explanationSteps: [
          'Accumulate squared batch gradients into {{d22t2-term-Gt|G₁ = g₁² and G₂ = G₁ + g₂²|Formula-Defined}} across 2 sequential sparse-dense mini-batches.',
          'Compute {{d22t2-term-lr|effective per-coordinate rates η_eff|Formula-Defined}} showing rare weight $w_5$ gets **68× larger effective step size** than dense $w_1$.',
        ],
      },
      visual: {
        kind: 'd22t2_adagrad_accum_3d',
        title: '3D Coordinate Adaptive Rate Surface: η_eff(Coord, Step) = η / √(G_t + ε)',
        caption:
          'Adjust base step η to compare how AdaGrad brakes dense Coordinates 1–2 while keeping high adaptive amplification on sparse Coordinates 4–5.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Base LR η', min: 0.05, max: 0.40, step: 0.05, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: '2-Batch AdaGrad Coordinate Rate Divergence Between Dense & Rare Embeddings',
        problemStatement:
          'Run 2 sequential AdaGrad mini-batch steps (Batch 1 = rows $(0,1)$, Batch 2 = rows $(2,3)$) on unique $4 \\times 5$ sparse-dense matrix $X$ ($b = 0.15, y = [1.6, -1.5, 1.4, -1.7]^T$, $w_0 = [0.7, -0.6, 0.5, -0.4, 0.3]^T$, $G_0 = 0$, $\\eta = 0.20, \\varepsilon = 10^{-8}$). Track exact $G_1, G_2$, coordinate effective rates $\\eta_{\\text{eff}, j}$, and updated weights $w_2$.',
        matrices: [
          {
            id: 'd22t2-mat-X',
            symbol: 'X',
            label: '2-Batch Sparse Embedding Matrix (4×5)',
            rowLabels: ['Batch1-A', 'Batch1-B', 'Batch2-A', 'Batch2-B'],
            colLabels: ['Dense₁', 'Dense₂', 'Rare₃', 'Rare₄', 'Rare₅'],
            values: [
              [2.6, -2.1, 0.04, -0.02, 0.01],
              [-2.4, 2.3, 0.36, 0.03, -0.04],
              [2.5, -1.9, -0.01, -0.42, 0.02],
              [-2.7, 2.0, 0.05, 0.06, 0.48],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd22t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Embedding Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd22t2-w1', symbol: 'w₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd22t2-w2', symbol: 'w₂', value: -0.6, tag: 'User-Defined' },
              { id: 'd22t2-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd22t2-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd22t2-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd22t2-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Base LR {{d22t2-eta|η = 0.20|User-Defined}}; stabilizer {{d22t2-eps|ε = 1e-8|Constant}}; targets {{d22t2-y|y = [1.6, -1.5, 1.4, -1.7]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd22t2-s1',
            title: 'Step 1 (Batch {0,1}): Accumulate G₁ = g₁² & Compute Initial Adaptive LRs',
            formulaRich: 'Evaluate $g_1$ on rows $(0,1)$, form $G_1 = g_1^2$, and update $w_1 = w_0 - \\frac{0.20}{\\sqrt{G_1}} g_1$.',
            arithmeticRich:
              'g₁ = [3.6641, -3.1861, -0.1925, -0.0354, 0.0334]ᵀ | G₁ = g₁² = [13.42563, 10.15155, 0.03706, 0.00125, 0.00111]ᵀ | η_eff,1 = [0.0546, 0.0628, 1.0390, 5.6465, 5.9907]ᵀ (w₅ gets 110× larger rate than w₁!) | Notice at t=1 each weight shifts cleanly by exactly ±η = ±0.20 ⇒ w₁ = [0.5000, -0.4000, 0.7000, -0.2000, 0.1000]ᵀ.',
            resultId: 'd22t2-res-s1',
            resultDisplay: 'G₁=[13.43, …, 0.0011], w₁=[0.5, -0.4, 0.7, -0.2, 0.1]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd22t2-s2',
            title: 'Step 2 (Batch {2,3}): Accumulate G₂ = G₁ + g₂² & Compare Final Effective Rates',
            formulaRich: 'Compute $g_2$ on rows $(2,3)$, add $G_2 = G_1 + g_2^2$, and evaluate $\\eta / \\sqrt{G_2}$.',
            arithmeticRich:
              'g₂ = [1.3579, -1.0261, -0.0099, -0.1831, -0.0466]ᵀ | G₂ = G₁ + g₂² = [15.26952, 11.20433, 0.03715, 0.03477, 0.00328]ᵀ | η_eff,2 = 0.20 / √G₂ = [0.0512, 0.0597, 1.0376, 1.0726, 3.4904]ᵀ (Rare w₅ keeps 68.2× higher rate than Dense w₁!) | w₂ = [0.4305, -0.3387, 0.7103, -0.0036, 0.2625]ᵀ.',
            resultId: 'd22t2-res-s2',
            resultDisplay: 'η_eff,2: Dense 0.0512 vs Rare 3.4904 (68.2× Boost!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'AdaGrad’s monotonic sum {{d22t2-res-s1|G_t = Σ g_k²|Formula-Defined}} automatically brakes dense coordinates while granting rare features a {{d22t2-res-s2|68.2× higher effective LR|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.6, -2.1,  0.04, -0.02,  0.01],
    [-2.4,  2.3,  0.36,  0.03, -0.04],
    [ 2.5, -1.9, -0.01, -0.42,  0.02],
    [-2.7,  2.0,  0.05,  0.06,  0.48]
], dtype=np.float64)
y = np.array([1.6, -1.5, 1.4, -1.7])
w = np.array([0.7, -0.6, 0.5, -0.4, 0.3])
b, eta, eps = 0.15, 0.20, 1e-8
G = np.zeros(5)

for step, idx in enumerate([(0, 1), (2, 3)], 1):
    g = (X[list(idx)].T @ (X[list(idx)] @ w + b - y[list(idx)])) / 2.0
    G = G + g**2
    eff_lr = eta / (np.sqrt(G) + eps)
    w = w - eff_lr * g
    print(f"Step {step}: eff_lr={np.round(eff_lr, 4)}, w={np.round(w, 4)}")`,
      pythonExpectedOutput: `Step 1: eff_lr=[0.0546 0.0628 1.039  5.6465 5.9907], w=[ 0.5 -0.4  0.7 -0.2  0.1]
Step 2: eff_lr=[0.0512 0.0597 1.0376 1.0726 3.4904], w=[ 0.4305 -0.3387  0.7103 -0.0036  0.2625]`,
      recap: [
        'AdaGrad tracks coordinate-wise historical squared gradient sum $G_t = \\sum_{k=1}^t g_k^2$.',
        'Dividing $\\eta$ by $\\sqrt{G_t}$ suppresses frequent large gradients while preserving aggressive updates for rare features.',
      ],
      traceEdges: [
        { from: 'd22t2-X-r0c0', to: 'd22t2-res-s1' },
        { from: 'd22t2-X-r1c0', to: 'd22t2-res-s1' },
        { from: 'd22t2-X-r2c0', to: 'd22t2-res-s2' },
        { from: 'd22t2-X-r3c0', to: 'd22t2-res-s2' },
        { from: 'd22t2-w1', to: 'd22t2-res-s1' },
        { from: 'd22t2-b', to: 'd22t2-res-s1' },
        { from: 'd22t2-y', to: 'd22t2-res-s1' },
        { from: 'd22t2-eta', to: 'd22t2-res-s1' },
        { from: 'd22t2-eps', to: 'd22t2-res-s1' },
        { from: 'd22t2-term-Gt', to: 'd22t2-res-s1' },
        { from: 'd22t2-term-lr', to: 'd22t2-res-s2' },
        { from: 'd22t2-res-s1', to: 'd22t2-res-s2' },
      ],
    },
    {
      id: 'd22t3',
      dayNumber: 22,
      topicNumber: 3,
      title: 'The Dying Learning Rate Flaw (η/√G_t → 0) Prematurely Halting Training',
      subtitle: 'Why Monotonic Accumulation G_t ↑ ∞ Strangles Non-Convex Deep Neural Optimization',
      definition:
        'Because $g_{t,j}^2 \\ge 0$ is strictly non-negative, AdaGrad’s denominator $G_{t,j} = \\sum_{k=1}^t g_{k,j}^2$ can **only increase monotonically** throughout training ($G_1 \\le G_2 \\le \\dots \\le G_t \\to \\infty$). Even when a neural network reaches a brand-new flat region far from optimal loss, massive stale squared gradients from early noisy steps remain locked inside $G_t$ forever, forcing effective step size $\\eta / \\sqrt{G_t} \\to 0$ and prematurely paralyzing training.',
      roleInML:
        'AdaGrad almost always stalls short of target accuracy in deep non-convex CNNs, RNNs, and Transformers because early large gradients permanently kill learning rates before later layers finish adapting.',
      mathWorking: {
        mainFormulaLatex:
          'G_t = \\sum_{k=1}^t g_k^2 \\;\\uparrow\\; \\infty \\quad \\Longrightarrow \\quad \\eta_{\\text{eff}, t} = \\frac{\\eta}{\\sqrt{G_t} + \\varepsilon} \\;\\downarrow\\; 0, \\qquad |\\Delta w_t| \\to 0',
        clickableTerms: [
          { id: 'd22t3-term-grow', latex: 'G_t = G_{t-1} + g_t^2 \\;\\uparrow\\; \\infty', label: 'Unbounded Monotonic Denominator' },
          { id: 'd22t3-term-die', latex: '\\eta_{\\text{eff}, t} = \\eta / \\sqrt{G_t} \\to 0', label: 'Dying Effective Step Size' },
        ],
        explanationSteps: [
          'Run 4 AdaGrad updates on high-initial-error matrix $X$ tracking {{d22t3-term-grow|monotonic growth G₀ = 176.47 → 471.02|Formula-Defined}}.',
          'Observe {{d22t3-term-die|effective LR crashing by 39% in just 4 steps|Formula-Defined}} ($0.0113 \\to 0.0069$) leaving loss stranded at **4.126** instead of converging.',
        ],
      },
      visual: {
        kind: 'd22t3_dying_lr_3d',
        title: '3D Stalled Descent Trajectory: Effective LR η / √G_t Collapsing Before Reaching Basin',
        caption:
          'Increase initial gradient scale to watch cumulative energy G_t grow monotonically and freeze AdaGrad high up on the loss slope.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Initial Base LR η', min: 0.05, max: 0.35, step: 0.05, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: 'Quantifying AdaGrad’s Premature Stagnation Across 4 High-Gradient Steps',
        problemStatement:
          'Train MSE model $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ high-curvature matrix $X$ ($b = 0.20, y = [0.4, -0.3, 0.2, 0.5]^T$) from far initialization $w_0 = [1.8, -1.2, 0.9, -0.8, 0.6]^T$ with $\\eta = 0.15$ and $\\varepsilon = 10^{-8}$. Track coordinate-1 gradient $g_{t,1}$, cumulative squared energy $G_{t,1}$, effective learning rate $\\eta_{\\text{eff},1}$, displacement $|\\Delta w_{t,1}|$, and remaining loss $L_t$ across Steps $1 \\to 4$.',
        matrices: [
          {
            id: 'd22t3-mat-X',
            symbol: 'X',
            label: 'High-Gradient Stagnation Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2.9, -1.2, 0.8, 1.4, -0.6],
              [-2.3, 2.1, 0.4, -1.1, 0.7],
              [2.6, 0.5, -1.5, 0.9, 1.3],
              [3.1, -1.8, 0.3, 1.6, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd22t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Far-Initialization Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd22t3-w1', symbol: 'w₁', value: 1.8, tag: 'User-Defined' },
              { id: 'd22t3-w2', symbol: 'w₂', value: -1.2, tag: 'User-Defined' },
              { id: 'd22t3-w3', symbol: 'w₃', value: 0.9, tag: 'User-Defined' },
              { id: 'd22t3-w4', symbol: 'w₄', value: -0.8, tag: 'User-Defined' },
              { id: 'd22t3-w5', symbol: 'w₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd22t3-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Base LR {{d22t3-eta|η = 0.15|User-Defined}}; stabilizer {{d22t3-eps|ε = 1e-8|Constant}}; targets {{d22t3-y|y = [0.4, -0.3, 0.2, 0.5]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd22t3-s1',
            title: 'Measure Initial Surge Accumulation (Steps 1–2): G₁ explodes 176.47 → 301.14',
            formulaRich: 'Compute $G_{t,1} = G_{t-1,1} + g_{t,1}^2$ and watch $\\eta / \\sqrt{G_{t,1}}$ immediately collapse.',
            arithmeticRich:
              'Step 1: g₁,₁ = 13.2843 ⇒ G₁,₁ = 13.2843² = 176.471 | η_eff,1 = 0.15 / √176.471 = 0.0113, |Δw₁| = 0.1500, Loss L₁ = 8.48849 | Step 2: g₂,₁ = 11.1655 ⇒ G₂,₁ = 176.471 + 11.1655² = 301.140 (+70.6% Accumulator!) | η_eff,2 = 0.15 / √301.140 = 0.0086 (-23.9% Rate Drop!), |Δw₁| = 0.0965, Loss L₂ = 6.45569.',
            resultId: 'd22t3-res-s12',
            resultDisplay: 'G: 176.5 → 301.1, η_eff: 0.0113 → 0.0086',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd22t3-s2',
            title: 'Observe Dying Step Paralysis (Steps 3–4): Displacement Shrinks 60% While L = 4.126 Remains High',
            formulaRich: 'Evaluate Steps 3–4 as $G_{4,1} = 471.022$ chokes step progress.',
            arithmeticRich:
              'Step 3: g₃,₁ = 9.7390 ⇒ G₃,₁ = 395.987 | η_eff,3 = 0.0075, |Δw₁| = 0.0734, L₃ = 5.10373 | Step 4: g₄,₁ = 8.6623 ⇒ G₄,₁ = 471.022 | η_eff,4 = 0.15 / √471.022 = 0.0069 (-38.9% Effective Rate!), |Δw₁| = 0.0599 (-60.1% Step Paralysis!) while huge gradient g₄,₁ = 8.66 and Loss L₄ = 4.12645 remain unsolved!',
            resultId: 'd22t3-res-s34',
            resultDisplay: 'Step 4 η_eff = 0.0069 (-39%), Stranded L₄ = 4.126',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Because {{d22t3-res-s12|cumulative sum G_t never forgets early large gradients|Formula-Defined}}, AdaGrad’s step size decays prematurely to {{d22t3-res-s34|0.0069 (stranded at L = 4.126)|Formula-Defined}} despite strong remaining signal.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.9, -1.2,  0.8,  1.4, -0.6],
    [-2.3,  2.1,  0.4, -1.1,  0.7],
    [ 2.6,  0.5, -1.5,  0.9,  1.3],
    [ 3.1, -1.8,  0.3,  1.6, -0.5]
], dtype=np.float64)
y = np.array([0.4, -0.3, 0.2, 0.5])
w = np.array([1.8, -1.2, 0.9, -0.8, 0.6])
b, eta, eps = 0.20, 0.15, 1e-8
G = np.zeros(5)

loss = lambda th: float(0.125 * np.sum((X @ th + b - y)**2))
for step in range(1, 5):
    g = (X.T @ (X @ w + b - y)) / 4.0
    G = G + g**2
    eff = eta / (np.sqrt(G) + eps)
    dw = eff * g
    w = w - dw
    print(f"Step {step}: g0={g[0]:.4f}, G0={G[0]:.3f}, lr0={eff[0]:.4f}, dw0={abs(dw[0]):.4f}, L={loss(w):.5f}")`,
      pythonExpectedOutput: `Step 1: g0=13.2843, G0=176.471, lr0=0.0113, dw0=0.1500, L=8.48849
Step 2: g0=11.1655, G0=301.140, lr0=0.0086, dw0=0.0965, L=6.45569
Step 3: g0=9.7390, G0=395.987, lr0=0.0075, dw0=0.0734, L=5.10373
Step 4: g0=8.6623, G0=471.022, lr0=0.0069, dw0=0.0599, L=4.12645`,
      recap: [
        'AdaGrad sums all squared gradients monotonically, causing $G_t \\to \\infty$.',
        'Ancient large gradients permanently shrink $\\eta / \\sqrt{G_t}$, halting deep non-convex optimization early.',
      ],
      traceEdges: [
        { from: 'd22t3-X-r0c0', to: 'd22t3-res-s12' },
        { from: 'd22t3-w1', to: 'd22t3-res-s12' },
        { from: 'd22t3-b', to: 'd22t3-res-s12' },
        { from: 'd22t3-y', to: 'd22t3-res-s12' },
        { from: 'd22t3-eta', to: 'd22t3-res-s12' },
        { from: 'd22t3-eps', to: 'd22t3-res-s12' },
        { from: 'd22t3-term-grow', to: 'd22t3-res-s12' },
        { from: 'd22t3-term-die', to: 'd22t3-res-s34' },
        { from: 'd22t3-res-s12', to: 'd22t3-res-s34' },
      ],
    },
    {
      id: 'd22t4',
      dayNumber: 22,
      topicNumber: 4,
      title: "Hinton's RMSProp Exponential Moving Average (EMA) Sliding Window Fix",
      subtitle: 'Replacing Infinite Memory G_t with Exponentially Decaying E[g²]_t Across 4 Epochs',
      definition:
        'Geoffrey Hinton (2012) cured AdaGrad’s dying learning rate by replacing unbounded summation with an **Exponential Moving Average (EMA)** of recent squared gradients: $E[g^2]_t = \\rho E[g^2]_{t-1} + (1 - \\rho) g_t^2$ (typically $\\rho = 0.90$), updating $w_t = w_{t-1} - \\frac{\\eta}{\\sqrt{E[g^2]_t + \\varepsilon}} g_t$. Multiplying prior energy by $\\rho < 1$ acts as a finite sliding window of memory $\\approx \\frac{1}{1-\\rho} = 10$ steps, forgetting stale early explosions so effective step sizes recover whenever gradients shrink.',
      roleInML:
        'RMSProp (`torch.optim.RMSprop`) directly powers DeepMind Atari DQN, LSTM sequence modeling, and forms the exact second-moment denominator $v_t$ inside Adam and AdamW.',
      mathWorking: {
        mainFormulaLatex:
          'E[g^2]_t = \\rho E[g^2]_{t-1} + (1 - \\rho) g_t^2, \\qquad w_t = w_{t-1} - \\frac{\\eta}{\\sqrt{E[g^2]_t + \\varepsilon}} g_t',
        clickableTerms: [
          { id: 'd22t4-term-ema', latex: 'E[g^2]_t = \\rho E[g^2]_{t-1} + (1-\\rho) g_t^2', label: 'Sliding-Window EMA Variance' },
          { id: 'd22t4-term-step', latex: '\\frac{\\eta}{\\sqrt{E[g^2]_t + \\varepsilon}}', label: 'Self-Recovering Adaptive LR' },
        ],
        explanationSteps: [
          'Initialize {{d22t4-term-ema|EMA energy E[g²]_0 = 0|User-Defined}} with decay $\\rho = 0.90$ so stale squared gradients exponentially fade out.',
          'Contrast {{d22t4-term-step|RMSProp adaptive LR (0.067 → 0.072) beating AdaGrad (0.021 → 0.014)|Formula-Defined}} across 4 Epochs: RMSProp drops loss **98.9%** ($3.907 \\to 0.0424$) while AdaGrad stalls at **0.946** ($22\\times$ worse!).',
        ],
      },
      visual: {
        kind: 'd22t4_rmsprop_ema_3d',
        title: '3D Canyon Escape: AdaGrad Stalling on Slope vs. RMSProp EMA Gliding Into Valley Floor',
        caption:
          'Tune EMA decay ρ to control the sliding memory horizon 1/(1−ρ) and watch RMSProp outpace AdaGrad by >20× in 4 Epochs.',
        is3D: true,
        controls: [
          { id: 'rho', label: 'EMA Decay ρ', min: 0.5, max: 0.98, step: 0.02, defaultValue: 0.9 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Head-to-Head Showdown: Hinton’s RMSProp (ρ = 0.90) vs. AdaGrad',
        problemStatement:
          'Minimize MSE loss $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.15, y = [0.6, -0.5, 0.4, 0.8]^T$) starting from $w_0 = [1.4, -1.0, 0.8, -0.6, 0.5]^T$ (initial loss $L_0 = 3.90719$) using $\\eta = 0.12, \\rho = 0.90, \\varepsilon = 10^{-8}$. Run 4 complete Epochs comparing RMSProp against AdaGrad side-by-side, rewriting full RMSProp formulas in all 4 epochs.',
        matrices: [
          {
            id: 'd22t4-mat-X',
            symbol: 'X',
            label: 'RMSProp EMA Adaptation Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [2.5, -0.9, 0.6, 1.2, -0.5],
              [-1.6, 2.2, 0.4, -1.0, 0.8],
              [1.1, 0.3, -1.7, 0.7, 1.4],
              [2.8, -1.3, 0.2, 1.5, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd22t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Model Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd22t4-w1', symbol: 'w₁', value: 1.4, tag: 'User-Defined' },
              { id: 'd22t4-w2', symbol: 'w₂', value: -1.0, tag: 'User-Defined' },
              { id: 'd22t4-w3', symbol: 'w₃', value: 0.8, tag: 'User-Defined' },
              { id: 'd22t4-w4', symbol: 'w₄', value: -0.6, tag: 'User-Defined' },
              { id: 'd22t4-w5', symbol: 'w₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd22t4-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d22t4-eta|η = 0.12|User-Defined}}; EMA decay {{d22t4-rho|ρ = 0.90|User-Defined}}; stabilizer {{d22t4-eps|ε = 1e-8|Constant}}; targets {{d22t4-y|y = [0.6, -0.5, 0.4, 0.8]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'EMA Initialization (0.10 g₁² Scales Effective LR by √10 = 3.16×)',
            rewrittenFormulaLatex:
              'E[g^2]_1 = \\rho E[g^2]_0 + (1 - \\rho) g_1^2, \\qquad w_1 = w_0 - \\frac{\\eta}{\\sqrt{E[g^2]_1 + \\varepsilon}} g_1',
            steps: [
              {
                id: 'd22t4-e1-s1',
                title: 'Epoch 1: RMSProp Slashes Loss 87.8% (3.907 → 0.47848) vs AdaGrad 2.43166',
                formulaRich: 'With $1 - \\rho = 0.10$, RMSProp keeps a healthy $\\eta_{\\text{eff},1} = 0.0670$ vs AdaGrad $0.0212$.',
                arithmeticRich:
                  'E[g²]₁ = 0.10 g₁² = [3.2112, 1.1046, 0.0242, 0.9006, 0.1745]ᵀ | lr₁ = [0.0670, 0.1142, 0.7713, 0.1265, 0.2873]ᵀ vs AdaGrad lr₁[0] = 0.0212 | w_rms⁽¹⁾ = [1.0205, -0.6205, 0.4205, -0.9795, 0.8795]ᵀ | L_rms = 0.47848 vs L_ada = 2.43166 (5.1× Better!).',
                resultId: 'd22t4-res-e1',
                resultDisplay: 'L_rms = 0.47848 vs L_ada = 2.43166',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Decaying Old Gradient Memory & Rapid Basin Descent',
            rewrittenFormulaLatex:
              'E[g^2]_2 = \\rho E[g^2]_1 + (1 - \\rho) g_2^2, \\qquad w_2 = w_1 - \\frac{\\eta}{\\sqrt{E[g^2]_2 + \\varepsilon}} g_2',
            steps: [
              {
                id: 'd22t4-e2-s1',
                title: 'Epoch 2: RMSProp Drops Loss to 0.11293 vs AdaGrad Stranded at 1.70237',
                formulaRich: 'Discount prior energy by $\\rho = 0.90$ and step along updated RMS denominator.',
                arithmeticRich:
                  'E[g²]₂ = [3.3085, 1.0827, 0.0218, 0.9278, 0.1614]ᵀ | lr₂[0] = 0.0660 vs AdaGrad lr₂[0] = 0.0166 | w_rms⁽²⁾ = [0.8856, -0.5120, 0.4295, -1.1144, 0.9417]ᵀ | L_rms = 0.11293 vs L_ada = 1.70237 (15.1× Better!).',
                resultId: 'd22t4-res-e2',
                resultDisplay: 'L_rms = 0.11293 vs L_ada = 1.70237',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Self-Recovering Adaptive Learning Rate as Gradients Shrink',
            rewrittenFormulaLatex:
              'E[g^2]_3 = \\rho E[g^2]_2 + (1 - \\rho) g_3^2, \\qquad w_3 = w_2 - \\frac{\\eta}{\\sqrt{E[g^2]_3 + \\varepsilon}} g_3',
            steps: [
              {
                id: 'd22t4-e3-s1',
                title: 'Epoch 3: RMSProp Effective LR Rebounds Upward (0.0660 → 0.0687)!',
                formulaRich: 'Observe $E[g^2]_3$ shrinking as old high energy decays away—impossible in AdaGrad.',
                arithmeticRich:
                  'E[g²]₃ = [3.0483, 0.9791, 0.0196, 0.8536, 0.1453]ᵀ (All 5 Energies Drop!) | lr₃[0] RECOVERS UPWARD: 0.0660 → 0.0687 vs AdaGrad dying to 0.0147 | w_rms⁽³⁾ = [0.8278, -0.4858, 0.4454, -1.1705, 0.9340]ᵀ | L_rms = 0.05710 vs L_ada = 1.25118.',
                resultId: 'd22t4-res-e3',
                resultDisplay: 'L_rms = 0.05710 (lr₀ ↑ 0.0687)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Final 98.9% Loss Reduction & 22.3× Margin Over AdaGrad',
            rewrittenFormulaLatex:
              'E[g^2]_4 = \\rho E[g^2]_3 + (1 - \\rho) g_4^2, \\qquad w_4 = w_3 - \\frac{\\eta}{\\sqrt{E[g^2]_4 + \\varepsilon}} g_4',
            steps: [
              {
                id: 'd22t4-e4-s1',
                title: 'Epoch 4: RMSProp Hits 0.04242 (-98.9%) vs. AdaGrad Stalled at 0.94620',
                formulaRich: 'Verify final EMA state and effective rate recovery.',
                arithmeticRich:
                  'E[g²]₄ = [2.7587, 0.8813, 0.0177, 0.7718, 0.1313]ᵀ | lr₄[0] = 0.0722 (5.3× Faster than AdaGrad lr₄[0] = 0.0136!) | w_rms⁽⁴⁾ = [0.7996, -0.4891, 0.4350, -1.1961, 0.9095]ᵀ | Final Loss: L_rms = 0.04242 vs L_ada = 0.94620 (22.3× Lower Loss via Sliding-Window EMA!).',
                resultId: 'd22t4-res-e4',
                resultDisplay: 'L_rms = 0.04242 (-98.9%, 22.3× vs AdaGrad)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'RMSProp forgets stale early explosions via EMA {{d22t4-term-ema|ρ E[g²]|Formula-Defined}}, letting adaptive LRs recover across 4 Epochs ({{d22t4-res-e1|0.478|Formula-Defined}} → {{d22t4-res-e2|0.113|Formula-Defined}} → {{d22t4-res-e3|0.057|Formula-Defined}} → {{d22t4-res-e4|0.0424 vs AdaGrad 0.946|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.5, -0.9,  0.6,  1.2, -0.5],
    [-1.6,  2.2,  0.4, -1.0,  0.8],
    [ 1.1,  0.3, -1.7,  0.7,  1.4],
    [ 2.8, -1.3,  0.2,  1.5, -0.4]
], dtype=np.float64)
y = np.array([0.6, -0.5, 0.4, 0.8])
w_ada = np.array([1.4, -1.0, 0.8, -0.6, 0.5])
w_rms = w_ada.copy()
b, eta, rho, eps = 0.15, 0.12, 0.90, 1e-8
G_ada, E_rms = np.zeros(5), np.zeros(5)

loss = lambda th: float(0.125 * np.sum((X @ th + b - y)**2))
print(f"Initial Loss={loss(w_ada):.5f}")
for ep in range(1, 5):
    ga = (X.T @ (X @ w_ada + b - y)) / 4.0
    G_ada = G_ada + ga**2
    w_ada = w_ada - (eta / (np.sqrt(G_ada) + eps)) * ga

    gr = (X.T @ (X @ w_rms + b - y)) / 4.0
    E_rms = rho * E_rms + (1.0 - rho) * (gr**2)
    w_rms = w_rms - (eta / np.sqrt(E_rms + eps)) * gr
    print(f"Epoch {ep}: AdaGrad L={loss(w_ada):.5f} | RMSProp L={loss(w_rms):.5f}")`,
      pythonExpectedOutput: `Initial Loss=3.90719
Epoch 1: AdaGrad L=2.43166 | RMSProp L=0.47848
Epoch 2: AdaGrad L=1.70237 | RMSProp L=0.11293
Epoch 3: AdaGrad L=1.25118 | RMSProp L=0.05710
Epoch 4: AdaGrad L=0.94620 | RMSProp L=0.04242`,
      recap: [
        'RMSProp replaces cumulative $G_t$ with exponential moving average $E[g^2]_t = \\rho E[g^2]_{t-1} + (1-\\rho)g_t^2$.',
        'Decaying stale historical curvature prevents dying learning rates and achieves 22× faster drop than AdaGrad in 4 epochs.',
      ],
      traceEdges: [
        { from: 'd22t4-X-r0c0', to: 'd22t4-res-e1' },
        { from: 'd22t4-w1', to: 'd22t4-res-e1' },
        { from: 'd22t4-b', to: 'd22t4-res-e1' },
        { from: 'd22t4-y', to: 'd22t4-res-e1' },
        { from: 'd22t4-eta', to: 'd22t4-res-e1' },
        { from: 'd22t4-rho', to: 'd22t4-res-e1' },
        { from: 'd22t4-eps', to: 'd22t4-res-e1' },
        { from: 'd22t4-term-ema', to: 'd22t4-res-e1' },
        { from: 'd22t4-term-step', to: 'd22t4-res-e3' },
        { from: 'd22t4-res-e1', to: 'd22t4-res-e2' },
        { from: 'd22t4-res-e2', to: 'd22t4-res-e3' },
        { from: 'd22t4-res-e3', to: 'd22t4-res-e4' },
      ],
    },
  ],
};
