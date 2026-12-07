import type { DayModule } from '../types/notes';

export const day23Module: DayModule = {
  dayNumber: 23,
  title: 'The Adam Optimizer & Bias Correction',
  shortLabel: 'Adam & Bias Correction',
  mlApplication: 'Universal Deep Learning Optimizer Across Heterogeneous Layers',
  topics: [
    {
      id: 'd23t1',
      dayNumber: 23,
      topicNumber: 1,
      title: 'Fusing First Moment Velocity (m_t) & Second Moment Energy (v_t)',
      subtitle: 'Combining Momentum Signal Smoothing with RMSProp Energy Preconditioning into a Signal-to-Noise Step',
      definition:
        'Kingma & Ba (2015) unified Polyak Momentum and RMSProp into **Adam (Adaptive Moment Estimation)**: maintaining an EMA of gradients (first moment / velocity $m_t = \\beta_1 m_{t-1} + (1 - \\beta_1) g_t$) alongside an EMA of squared gradients (second raw moment / energy $v_t = \\beta_2 v_{t-1} + (1 - \\beta_2) g_t^2$). The update ratio $m_t / \\sqrt{v_t}$ acts like a coordinate-wise **Signal-to-Noise Ratio (SNR)** step—pushing boldly along consistent low-variance directions while braking noisy oscillating ones.',
      roleInML:
        'Because Query/Key attention projections, LayerNorm scales, and MLP feed-forward blocks exhibit wildly different gradient magnitudes and noise variance, Adam’s dual-moment fusion optimizes every Transformer layer stably out of the box.',
      mathWorking: {
        mainFormulaLatex:
          'm_t = \\beta_1 m_{t-1} + (1 - \\beta_1) g_t, \\qquad v_t = \\beta_2 v_{t-1} + (1 - \\beta_2) g_t^2, \\qquad \\Delta w_t = -\\eta \\frac{m_t}{\\sqrt{v_t} + \\varepsilon}',
        clickableTerms: [
          { id: 'd23t1-term-mt', latex: 'm_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t', label: 'First Moment Velocity' },
          { id: 'd23t1-term-vt', latex: 'v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2', label: 'Second Moment Energy' },
        ],
        explanationSteps: [
          'Blend fresh gradient $g_t$ with incoming states $(m_{t-1}, v_{t-1})$ to compute {{d23t1-term-mt|momentum numerator m_t|Formula-Defined}} and {{d23t1-term-vt|RMS energy denominator v_t|Formula-Defined}}.',
          'Form per-coordinate Signal-to-Noise step ratios $m_t / \\sqrt{v_t}$ and advance $w_t = w_{t-1} - \\eta (m_t / \\sqrt{v_t})$.',
        ],
      },
      visual: {
        kind: 'd23t1_adam_moments_3d',
        title: '3D Adam Trust-Region Step Surface: SNR Ratio m_t / (√v_t + ε) Over Velocity & Energy',
        caption:
          'Vary momentum m_t and noise energy v_t to see Adam cap step lengths inside a smooth bounded trust region ±η.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Learning Rate η', min: 0.01, max: 0.15, step: 0.01, defaultValue: 0.05 },
        ],
      },
      example: {
        scenarioTitle: 'Steady-State Moment Fusion Step: Combining Momentum m_t & Energy v_t',
        problemStatement:
          'Given unique $4 \\times 5$ matrix $X$ ($b = 0.20, y = [1.4, -0.8, 1.1, 1.9]^T$) at weights $w = [0.7, -0.4, 0.5, -0.3, 0.6]^T$ with steady-state moment buffers $m_{t-1} = [0.30, -0.20, 0.15, -0.25, 0.10]^T$ and $v_{t-1} = [0.12, 0.08, 0.10, 0.14, 0.06]^T$, hyperparameters $\\beta_1 = 0.90, \\beta_2 = 0.999, \\eta = 0.05$: compute gradient $g_t$, updated $m_t$ and $v_t$, SNR step ratio $m_t / \\sqrt{v_t}$, and updated weights $w_{\\text{new}}$.',
        matrices: [
          {
            id: 'd23t1-mat-X',
            symbol: 'X',
            label: 'Adam Moment Fusion Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.5, -0.8, 0.6, 1.2, -0.4],
              [-0.7, 1.8, 0.3, -1.1, 0.9],
              [0.5, 0.2, -1.6, 0.7, 1.4],
              [2.1, -0.9, 0.1, 1.3, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd23t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Current Weights w (5 distinct) + Bias b',
            weights: [
              { id: 'd23t1-w1', symbol: 'w₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd23t1-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd23t1-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd23t1-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd23t1-w5', symbol: 'w₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd23t1-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Prior velocity {{d23t1-mprev|m_{t-1} = [0.30, -0.20, 0.15, -0.25, 0.10]ᵀ|User-Defined}}; prior energy {{d23t1-vprev|v_{t-1} = [0.12, 0.08, 0.10, 0.14, 0.06]ᵀ|User-Defined}}; {{d23t1-b1|β₁ = 0.90|User-Defined}}, {{d23t1-b2|β₂ = 0.999|User-Defined}}, {{d23t1-eta|η = 0.05|User-Defined}}; targets {{d23t1-y|y = [1.4, -0.8, 1.1, 1.9]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd23t1-s1',
            title: 'Update First Moment Velocity m_t & Second Moment Energy v_t',
            formulaRich: 'Compute $g_t = \\frac{1}{4} X^T(Xw + b - y)$, $m_t = 0.90 m_{t-1} + 0.10 g_t$, and $v_t = 0.999 v_{t-1} + 0.001 g_t^2$.',
            arithmeticRich:
              'g_t = [-0.4952, 0.4382, 0.3515, -0.5285, -0.0555]ᵀ | m_t = 0.90 m_{t-1} + 0.10 g_t = [0.2205, -0.1362, 0.1702, -0.2778, 0.0845]ᵀ | g_t² = [0.2452, 0.1920, 0.1236, 0.2793, 0.0031]ᵀ | v_t = 0.999 v_{t-1} + 0.001 g_t² = [0.12013, 0.08011, 0.10002, 0.14014, 0.05994]ᵀ.',
            resultId: 'd23t1-res-mv',
            resultDisplay: 'm_t=[0.2205, …], v_t=[0.12013, …]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd23t1-s2',
            title: 'Compute Coordinate SNR Step Ratio m_t / √v_t & Update Weights w_new',
            formulaRich: 'Divide smoothed velocity by RMS curvature $\\sqrt{v_t}$ and step $w_{\\text{new}} = w - 0.05 (m_t / \\sqrt{v_t})$.',
            arithmeticRich:
              'SNR Ratios m_t / √v_t = [0.6361, -0.4811, 0.5380, -0.7422, 0.3449]ᵀ (Notice all ratios stay bounded |SNR| < 1!) | Weight Update: w_new = w - 0.05 × SNR = [0.6682, -0.3759, 0.4731, -0.2629, 0.5828]ᵀ | Loss = 0.18177.',
            resultId: 'd23t1-res-upd',
            resultDisplay: 'w_new = [0.6682, -0.3759, 0.4731, -0.2629, 0.5828]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Fusing momentum velocity {{d23t1-res-mv|m_t|Formula-Defined}} with RMS energy $v_t$ yields bounded Signal-to-Noise updates {{d23t1-res-upd|w_new|Formula-Defined}} invariant to steep gradient spikes.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.5, -0.8,  0.6,  1.2, -0.4],
    [-0.7,  1.8,  0.3, -1.1,  0.9],
    [ 0.5,  0.2, -1.6,  0.7,  1.4],
    [ 2.1, -0.9,  0.1,  1.3, -0.3]
], dtype=np.float64)
y = np.array([1.4, -0.8, 1.1, 1.9])
w = np.array([0.7, -0.4, 0.5, -0.3, 0.6])
m_prev = np.array([0.30, -0.20, 0.15, -0.25, 0.10])
v_prev = np.array([0.12, 0.08, 0.10, 0.14, 0.06])
b, b1, b2, eta = 0.20, 0.90, 0.999, 0.05

g = (X.T @ (X @ w + b - y)) / 4.0
m = b1 * m_prev + (1 - b1) * g
v = b2 * v_prev + (1 - b2) * (g**2)
snr = m / np.sqrt(v)
w_new = w - eta * snr
print("m_t:", np.round(m, 4))
print("v_t:", np.round(v, 5))
print("w_new:", np.round(w_new, 4), "Loss:", round(float(0.125*np.sum((X@w_new+b-y)**2)), 5))`,
      pythonExpectedOutput: `m_t: [ 0.2205 -0.1362  0.1702 -0.2778  0.0845]
v_t: [0.12013 0.08011 0.10002 0.14014 0.05994]
w_new: [ 0.6682 -0.3759  0.4731 -0.2629  0.5828] Loss: 0.18177`,
      recap: [
        'Adam combines first-moment velocity $m_t$ (momentum) with second-moment energy $v_t$ (RMSProp).',
        'Every parameter moves by an adaptive Signal-to-Noise ratio $-\\eta \\, m_t / \\sqrt{v_t}$.',
      ],
      traceEdges: [
        { from: 'd23t1-X-r0c0', to: 'd23t1-res-mv' },
        { from: 'd23t1-w1', to: 'd23t1-res-mv' },
        { from: 'd23t1-b', to: 'd23t1-res-mv' },
        { from: 'd23t1-y', to: 'd23t1-res-mv' },
        { from: 'd23t1-mprev', to: 'd23t1-res-mv' },
        { from: 'd23t1-vprev', to: 'd23t1-res-mv' },
        { from: 'd23t1-b1', to: 'd23t1-res-mv' },
        { from: 'd23t1-b2', to: 'd23t1-res-mv' },
        { from: 'd23t1-term-mt', to: 'd23t1-res-mv' },
        { from: 'd23t1-term-vt', to: 'd23t1-res-mv' },
        { from: 'd23t1-eta', to: 'd23t1-res-upd' },
        { from: 'd23t1-res-mv', to: 'd23t1-res-upd' },
      ],
    },
    {
      id: 'd23t2',
      dayNumber: 23,
      topicNumber: 2,
      title: 'Zero-Initialization Bias Dilemma in Initial Steps (t = 1 Underestimation)',
      subtitle: 'Why Initializing m₀ = 0, v₀ = 0 Shrinks Moments by 90% and 99.9% and Creates a 3.16× Step Spike',
      definition:
        'Adam initializes both moment buffers to zero ($m_0 = 0, v_0 = 0$) with slow decay rates $\\beta_1 = 0.90, \\beta_2 = 0.999$. On Step $t = 1$, $m_1 = 0.90(0) + 0.10 g_1 = 0.10 g_1$ (underestimating true gradient by **90%**) while $v_1 = 0.999(0) + 0.001 g_1^2 = 0.001 g_1^2$ (underestimating squared gradient by **99.9%**!). Without bias correction, their ratio becomes $m_1 / \\sqrt{v_1} = \\frac{0.10}{\\sqrt{0.001}} \\text{sign}(g_1) = 3.1623 \\cdot \\text{sign}(g_1)$—a **3.16× artificial blast** that destabilizes Transformer attention on step 1.',
      roleInML:
        'Explains why early LLM training spikes occur whenever custom adaptive optimizers omit bias correction $\\hat{m}_t, \\hat{v}_t$ or start with overly hot learning rates before warmup.',
      mathWorking: {
        mainFormulaLatex:
          'm_1 = (1 - \\beta_1)g_1 = 0.1 g_1, \\qquad v_1 = (1 - \\beta_2)g_1^2 = 0.001 g_1^2 \\quad \\Longrightarrow \\quad \\frac{m_1}{\\sqrt{v_1}} = \\sqrt{10}\\,\\text{sign}(g_1) = 3.1623\\,\\text{sign}(g_1)',
        clickableTerms: [
          { id: 'd23t2-term-shrink', latex: 'v_1 = 0.001 g_1^2 \\;(-99.9\\%)', label: 'Severe Zero-Init Shrinkage' },
          { id: 'd23t2-term-spike', latex: '\\frac{m_1}{\\sqrt{v_1}} = \\pm 3.1623', label: 'Uncorrected √10 Amplification' },
        ],
        explanationSteps: [
          'Evaluate exact Step 1 gradient $g_1$ and compute raw {{d23t2-term-shrink|zero-initialized m₁ (-90%) and v₁ (-99.9%)|Formula-Defined}}.',
          'Divide $m_1 / \\sqrt{v_1}$ to reveal every coordinate slamming uniformly to {{d23t2-term-spike|±3.1623 (√10× Uncorrected Explosion)|Formula-Defined}} regardless of gradient size.',
        ],
      },
      visual: {
        kind: 'd23t2_bias_dilemma_3d',
        title: '3D Zero-Bias Collapse Surface: Raw Biased v_t Near Zero vs. Unbiased Recovery Surface',
        caption:
          'Adjust β₂ toward 0.999 to see initial raw second moment v_1 collapse 1000× below E[g²] and trigger the √10 spike.',
        is3D: true,
        controls: [
          { id: 'beta2', label: 'Second Moment β₂', min: 0.90, max: 0.999, step: 0.009, defaultValue: 0.999 },
        ],
      },
      example: {
        scenarioTitle: 'Exposing Exact 99.9% Moment Collapse & ±3.1623 Explosion at Step t = 1',
        problemStatement:
          'On unique $4 \\times 5$ matrix $X$ ($b = 0.15, y = [1.5, -1.0, 1.2, 2.0]^T$) with weights $w = [0.8, -0.5, 0.4, -0.6, 0.3]^T$ and zero-initialized Adam buffers $m_0 = 0, v_0 = 0$ ($\\beta_1 = 0.90, \\beta_2 = 0.999$): compute $g_1$, raw biased moments $m_1 = 0.10 g_1$ and $v_1 = 0.001 g_1^2$, and prove uncorrected ratio $m_1 / \\sqrt{v_1} = \\pm \\sqrt{10} = \\pm 3.1623$ across every coordinate.',
        matrices: [
          {
            id: 'd23t2-mat-X',
            symbol: 'X',
            label: 'Zero-Init Bias Probe Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.6, -0.7, 0.5, 1.1, -0.3],
              [-0.6, 1.9, 0.2, -1.3, 0.8],
              [0.9, 0.3, -1.7, 0.6, 1.5],
              [2.2, -1.0, 0.4, 1.4, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd23t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Step-1 Weights w (5 distinct) + Bias b',
            weights: [
              { id: 'd23t2-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd23t2-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd23t2-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd23t2-w4', symbol: 'w₄', value: -0.6, tag: 'User-Defined' },
              { id: 'd23t2-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd23t2-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Zero init {{d23t2-init|m₀ = 0, v₀ = 0|Constant}}; decays {{d23t2-b1|β₁ = 0.90|User-Defined}}, {{d23t2-b2|β₂ = 0.999|User-Defined}}; targets {{d23t2-y|y = [1.5, -1.0, 1.2, 2.0]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd23t2-s1',
            title: 'Compute Raw Biased Step-1 Buffers (m₁ Shrinks 90%, v₁ Shrinks 99.9%)',
            formulaRich: 'Evaluate $g_1 = \\frac{1}{4} X^T(Xw + b - y)$, $m_1 = (1-0.9)g_1$, and $v_1 = (1-0.999)g_1^2$.',
            arithmeticRich:
              'g₁ = [-0.6532, 0.4390, 0.4290, -0.6167, -0.2005]ᵀ | Raw m₁ = 0.10 g₁ = [-0.0653, 0.0439, 0.0429, -0.0617, -0.0200]ᵀ (-90.0% Shrinkage!) | Raw v₁ = 0.001 g₁² = [0.000427, 0.000193, 0.000184, 0.000380, 0.000040]ᵀ (-99.9% Energy Shrinkage!).',
            resultId: 'd23t2-res-raw',
            resultDisplay: 'm₁ = 0.10 g₁ (-90%), v₁ = 0.001 g₁² (-99.9%)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd23t2-s2',
            title: 'Expose Exact ±3.1623 (√10×) Uncorrected Ratio Explosion',
            formulaRich: 'Divide $m_1 / \\sqrt{v_1}$ without bias correction and compare against true unit scale $\\pm 1$.',
            arithmeticRich:
              'm₁ / √v₁ = (0.10 g₁) / (√0.001 |g₁|) = (0.10 / 0.0316228) × sign(g₁) = [-3.1623, +3.1623, +3.1623, -3.1623, -3.1623]ᵀ! | Even tiny g₅ = -0.2005 explodes identically by 3.1623×! | Fixing via (1 - 0.9) and (1 - 0.999) restores exact [-1, +1, +1, -1, -1]ᵀ ✓.',
            resultId: 'd23t2-res-spike',
            resultDisplay: 'Uncorrected Ratio = ±3.1623 (3.16× Spike!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Starting from $m_0=v_0=0$ crushes $v_1$ by {{d23t2-res-raw|99.9%|Formula-Defined}}, causing uncorrected Adam to overshoot by {{d23t2-res-spike|±3.1623× on Step 1|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.6, -0.7,  0.5,  1.1, -0.3],
    [-0.6,  1.9,  0.2, -1.3,  0.8],
    [ 0.9,  0.3, -1.7,  0.6,  1.5],
    [ 2.2, -1.0,  0.4,  1.4, -0.2]
], dtype=np.float64)
y = np.array([1.5, -1.0, 1.2, 2.0])
w = np.array([0.8, -0.5, 0.4, -0.6, 0.3])
b, b1, b2 = 0.15, 0.90, 0.999

g1 = (X.T @ (X @ w + b - y)) / 4.0
m1 = (1.0 - b1) * g1
v1 = (1.0 - b2) * (g1**2)
uncorrected = m1 / np.sqrt(v1)
corrected = (m1 / (1.0 - b1)) / np.sqrt(v1 / (1.0 - b2))
print("g1:", np.round(g1, 4))
print("Raw v1:", np.round(v1, 6))
print("Uncorrected ratio:", np.round(uncorrected, 4))
print("Bias-corrected ratio:", np.round(corrected, 4))`,
      pythonExpectedOutput: `g1: [-0.6532  0.439   0.429  -0.6167 -0.2005]
Raw v1: [4.27e-04 1.93e-04 1.84e-04 3.80e-04 4.00e-05]
Uncorrected ratio: [-3.1623  3.1623  3.1623 -3.1623 -3.1623]
Bias-corrected ratio: [-1.  1.  1. -1. -1.]`,
      recap: [
        'With $m_0 = 0, v_0 = 0$, $v_1$ shrinks $1000\\times$ more severely than $m_1$ shrinks ($10\\times$).',
        'Without dividing out zero-init bias, Step 1 updates surge uniformly by $0.1 / \\sqrt{0.001} = 3.1623\\times$.',
      ],
      traceEdges: [
        { from: 'd23t2-X-r0c0', to: 'd23t2-res-raw' },
        { from: 'd23t2-w1', to: 'd23t2-res-raw' },
        { from: 'd23t2-b', to: 'd23t2-res-raw' },
        { from: 'd23t2-y', to: 'd23t2-res-raw' },
        { from: 'd23t2-init', to: 'd23t2-res-raw' },
        { from: 'd23t2-b1', to: 'd23t2-res-raw' },
        { from: 'd23t2-b2', to: 'd23t2-res-raw' },
        { from: 'd23t2-term-shrink', to: 'd23t2-res-raw' },
        { from: 'd23t2-term-spike', to: 'd23t2-res-spike' },
        { from: 'd23t2-res-raw', to: 'd23t2-res-spike' },
      ],
    },
    {
      id: 'd23t3',
      dayNumber: 23,
      topicNumber: 3,
      title: 'Analytical Geometric Series Proof of Bias Correction (1 / (1 − βᵗ))',
      subtitle: 'Unrolling E[v_t] via Finite Geometric Sum to Recover Unbiased Moment Estimators',
      definition:
        'Unrolling $v_t = (1 - \\beta_2) \\sum_{i=1}^t \\beta_2^{t-i} g_i^2$ and taking expectation under stationary second moment $\\mathbb{E}[g_i^2] = \\mathbb{E}[g^2]$ extracts a finite geometric series: $\\mathbb{E}[v_t] = \\mathbb{E}[g^2] (1 - \\beta_2) \\sum_{k=0}^{t-1} \\beta_2^k = \\mathbb{E}[g^2] (1 - \\beta_2) \\frac{1 - \\beta_2^t}{1 - \\beta_2} = \\mathbb{E}[g^2](1 - \\beta_2^t)$. Dividing by exact scaling factor $(1 - \\beta_2^t)$ yields strictly unbiased $\\hat{v}_t = v_t / (1 - \\beta_2^t)$ (and identically $\\hat{m}_t = m_t / (1 - \\beta_1^t)$).',
      roleInML:
        'Eliminates heuristic warm-up tweaks for early EMA steps: at $t=1$, multiplier $1/(1-0.999^1) = 1000\\times$ exactly counteracts zero-init bias, then smoothly decays toward $1.000\\times$ as $t \\to \\infty$.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathbb{E}[v_t] = \\mathbb{E}[g^2](1 - \\beta_2) \\sum_{k=0}^{t-1} \\beta_2^k = \\mathbb{E}[g^2](1 - \\beta_2^t) \\quad \\Longrightarrow \\quad \\hat{v}_t = \\frac{v_t}{1 - \\beta_2^t}',
        clickableTerms: [
          { id: 'd23t3-term-series', latex: '(1-\\beta)\\sum_{k=0}^{t-1}\\beta^k = 1 - \\beta^t', label: 'Finite Geometric Sum' },
          { id: 'd23t3-term-hat', latex: '\\hat{m}_t = \\frac{m_t}{1-\\beta_1^t},\\; \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}', label: 'Exact Unbiased Moments' },
        ],
        explanationSteps: [
          'Compute full 5D gradient $\\bar{g}$ on $4 \\times 5$ matrix $X$ ($\\bar{g}_1 = 1.2250$, $\\bar{g}_1^2 = 1.50063$).',
          'Evaluate {{d23t3-term-series|1 − βᵗ geometric weights|Formula-Defined}} across steps $t = 1..4$ proving {{d23t3-term-hat|m̂_t ≡ 1.22500 and v̂_t ≡ 1.50063|Formula-Defined}} recover exact ground truth on every step.',
        ],
      },
      visual: {
        kind: 'd23t3_geom_proof_3d',
        title: '3D Correction Multiplier Surface: 1 / (1 − βᵗ) Across Step t & Decay Rate β',
        caption:
          'Inspect how huge initial bias multipliers (1000× for β₂=0.999) smoothly relax back toward 1.0 as training step t advances.',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Decay Parameter β', min: 0.80, max: 0.999, step: 0.019, defaultValue: 0.90 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Exact Finite Geometric Recovery m̂_t = g₁ & v̂_t = g₁² Over t = 1..4',
        problemStatement:
          'Given unique $4 \\times 5$ matrix $X$ ($b = 0.10, y = [0.6, -0.9, 0.4, 1.2]^T$) and weights $w = [1.2, -0.7, 0.5, -0.3, 0.4]^T$: compute gradient $\\bar{g} = \\frac{1}{4} X^T(Xw + b - y)$. Feeding dominant coordinate signal $\\bar{g}_1 = 1.2250$ ($\bar{g}_1^2 = 1.50063$) identically into Adam with $m_0 = v_0 = 0, \\beta_1 = 0.90, \\beta_2 = 0.999$ over $t = 1, 2, 3, 4$, compute exact denominators $(1 - \\beta_1^t), (1 - \\beta_2^t)$ and prove $\\hat{m}_t, \\hat{v}_t$ recover $1.22500$ and $1.50063$ exactly at every step.',
        matrices: [
          {
            id: 'd23t3-mat-X',
            symbol: 'X',
            label: 'Geometric Series Verification Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.4, -0.5, 0.7, 1.3, -0.6],
              [-0.8, 1.7, 0.3, -1.0, 0.9],
              [0.6, 0.2, -1.5, 0.8, 1.6],
              [2.0, -0.9, 0.1, 1.2, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd23t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Signal Probe Weights w (5 distinct) + Bias b',
            weights: [
              { id: 'd23t3-w1', symbol: 'w₁', value: 1.2, tag: 'User-Defined' },
              { id: 'd23t3-w2', symbol: 'w₂', value: -0.7, tag: 'User-Defined' },
              { id: 'd23t3-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd23t3-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd23t3-w5', symbol: 'w₅', value: 0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd23t3-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Adam decays {{d23t3-b1|β₁ = 0.90|User-Defined}}, {{d23t3-b2|β₂ = 0.999|User-Defined}}; targets {{d23t3-y|y = [0.6, -0.9, 0.4, 1.2]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd23t3-s1',
            title: 'Compute Full 5D Gradient ḡ & Dominant Stationary Signal ḡ₁ = 1.2250',
            formulaRich: 'Evaluate $\\bar{g} = \\frac{1}{4} X^T(Xw + b - y)$ and extract $\\bar{g}_1$ and $\\bar{g}_1^2$.',
            arithmeticRich:
              'ḡ = [1.22500, -0.63270, 0.25600, 0.91520, -0.43800]ᵀ | Ground Truth Coordinate Signal: E[g₁] = ḡ₁ = 1.22500 | Ground Truth Second Moment: E[g₁²] = 1.22500² = 1.50063.',
            resultId: 'd23t3-res-sig',
            resultDisplay: 'ḡ₁ = 1.22500, ḡ₁² = 1.50063',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd23t3-s2',
            title: 'Verify Geometric Bias Correction Factors 1/(1 − βᵗ) Across t = 1..4',
            formulaRich: 'Compute biased $m_t, v_t$, geometric sum $(1 - \\beta^t)$, and debiased $\\hat{m}_t, \\hat{v}_t$ for $t = 1, 2, 3, 4$.',
            arithmeticRich:
              't=1: 1-0.9¹ = 0.1000 (10.00×), m₁ = 0.12250 ⇒ m̂₁ = 1.22500; 1-0.999¹ = 0.001000 (1000.00×), v₁ = 0.001501 ⇒ v̂₁ = 1.50063 | t=2: 1-0.9² = 0.1900 (5.2632×), m₂ = 0.23275 ⇒ m̂₂ = 1.22500; 1-0.999² = 0.001999 (500.25×), v₂ = 0.003000 ⇒ v̂₂ = 1.50063 | t=3: 1-0.9³ = 0.2710 (3.6900×), m₃ = 0.33197 ⇒ m̂₃ = 1.22500; 1-0.999³ = 0.002997 (333.67×), v₃ = 0.004497 ⇒ v̂₃ = 1.50063 | t=4: 1-0.9⁴ = 0.3439 (2.9078×), m₄ = 0.42128 ⇒ m̂₄ = 1.22500; 1-0.999⁴ = 0.003994 (250.38×), v₄ = 0.005994 ⇒ v̂₄ = 1.50063 (100% Exact Unbiased Recovery!).',
            resultId: 'd23t3-res-rec',
            resultDisplay: 'm̂_t ≡ 1.22500 & v̂_t ≡ 1.50063 ∀ t=1..4!',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Because partial geometric weights always sum to $1 - \\beta^t$, dividing raw {{d23t3-res-sig|moments m_t, v_t|Formula-Defined}} by $(1 - \\beta^t)$ recovers {{d23t3-res-rec|exact unbiased values at every step t = 1..4|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4, -0.5,  0.7,  1.3, -0.6],
    [-0.8,  1.7,  0.3, -1.0,  0.9],
    [ 0.6,  0.2, -1.5,  0.8,  1.6],
    [ 2.0, -0.9,  0.1,  1.2, -0.4]
], dtype=np.float64)
y = np.array([0.6, -0.9, 0.4, 1.2])
w = np.array([1.2, -0.7, 0.5, -0.3, 0.4])
b, b1, b2 = 0.10, 0.90, 0.999

g_bar = (X.T @ (X @ w + b - y)) / 4.0
g0 = float(g_bar[0])
m, v = 0.0, 0.0
for t in range(1, 5):
    m = b1 * m + (1 - b1) * g0
    v = b2 * v + (1 - b2) * (g0**2)
    m_hat, v_hat = m / (1 - b1**t), v / (1 - b2**t)
    print(f"t={t}: m={m:.5f} -> m_hat={m_hat:.5f} | v={v:.6f} -> v_hat={v_hat:.5f}")`,
      pythonExpectedOutput: `t=1: m=0.12250 -> m_hat=1.22500 | v=0.001501 -> v_hat=1.50063
t=2: m=0.23275 -> m_hat=1.22500 | v=0.003000 -> v_hat=1.50063
t=3: m=0.33197 -> m_hat=1.22500 | v=0.004497 -> v_hat=1.50063
t=4: m=0.42128 -> m_hat=1.22500 | v=0.005994 -> v_hat=1.50063`,
      recap: [
        'The EMA recursion unrolls as a finite geometric series whose weights sum strictly to $(1 - \\beta^t)$.',
        'Dividing by $(1 - \\beta^t)$ guarantees $\\mathbb{E}[\\hat{m}_t] = \\mathbb{E}[g]$ and $\\mathbb{E}[\\hat{v}_t] = \\mathbb{E}[g^2]$ from Step 1.',
      ],
      traceEdges: [
        { from: 'd23t3-X-r0c0', to: 'd23t3-res-sig' },
        { from: 'd23t3-w1', to: 'd23t3-res-sig' },
        { from: 'd23t3-b', to: 'd23t3-res-sig' },
        { from: 'd23t3-y', to: 'd23t3-res-sig' },
        { from: 'd23t3-b1', to: 'd23t3-res-rec' },
        { from: 'd23t3-b2', to: 'd23t3-res-rec' },
        { from: 'd23t3-term-series', to: 'd23t3-res-rec' },
        { from: 'd23t3-term-hat', to: 'd23t3-res-rec' },
        { from: 'd23t3-res-sig', to: 'd23t3-res-rec' },
      ],
    },
    {
      id: 'd23t4',
      dayNumber: 23,
      topicNumber: 4,
      title: 'Scale Invariance & Role of Default Hyperparameters (β₁=0.9, β₂=0.999, ε=10⁻⁸)',
      subtitle: 'Complete 4-Epoch Bias-Corrected Adam Optimization & Proof of 100× Gradient Scale Invariance',
      definition:
        'Rescaling gradients uniformly by $g_t \\to c g_t$ ($c > 0$) scales $\\hat{m}_t \\to c\\hat{m}_t$ and $\\sqrt{\\hat{v}_t} \\to c\\sqrt{\\hat{v}_t}$; the scalar $c$ cancels out completely in $\\hat{m}_t / (\\sqrt{\\hat{v}_t} + \\varepsilon)$ (whenever $\\sqrt{\\hat{v}_t} \\gg \\varepsilon$), making Adam invariant to diagonal gradient rescaling! Default hyperparameters govern distinct roles: $\\beta_1 = 0.9$ (10-step momentum horizon), $\\beta_2 = 0.999$ (1000-step variance horizon; lowered to $0.95$ in LLMs to forget spikes faster), and $\\varepsilon = 10^{-8}$ (zero-division safety floor; sometimes $10^{-6}$ in fp16/bf16).',
      roleInML:
        'Diag-scale invariance explains why Adam works seamlessly across CNNs, Transformers, Diffusion U-Nets, and RL value networks without manual layer-wise gradient scaling.',
      mathWorking: {
        mainFormulaLatex:
          '\\Delta w_t = -\\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\varepsilon}, \\qquad g_t \\to c\\, g_t \\;\\Longrightarrow\\; \\frac{c\\,\\hat{m}_t}{\\sqrt{c^2 \\hat{v}_t} + \\varepsilon} \\approx \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}} \\;\\;(\\text{Scale-Invariant})',
        clickableTerms: [
          { id: 'd23t4-term-inv', latex: '\\frac{c\\hat{m}_t}{c\\sqrt{\\hat{v}_t}} = \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t}}', label: 'Exact Scale Invariance' },
          { id: 'd23t4-term-def', latex: '\\beta_1=0.9,\\;\\beta_2=0.999,\\;\\varepsilon=10^{-8}', label: 'Canonical Adam Defaults' },
        ],
        explanationSteps: [
          'Execute all 4 Epochs of full bias-corrected Adam with {{d23t4-term-def|canonical defaults (0.9, 0.999, 1e-8)|User-Defined}} dropping loss by **81.3%** ($0.22104 \\to 0.04125$).',
          'Run a parallel trajectory with gradients multiplied by $c = 100\\times$ to verify {{d23t4-term-inv|scale invariance within 6.41e-9|Formula-Defined}} across every single epoch.',
        ],
      },
      visual: {
        kind: 'd23t4_adam_scale_3d',
        title: '3D Adam Convergence Trajectory: Identical Weight Path Across 1× vs. 100× Rescaled Loss',
        caption:
          'Vary gradient scale multiplier c from 1× to 100× and observe the normalized Adam optimization trajectory remain invariant.',
        is3D: true,
        controls: [
          { id: 'scale', label: 'Gradient Scale Factor c', min: 1, max: 100, step: 9, defaultValue: 10 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Full Bias-Corrected Adam & 100× Scale-Invariance Verification',
        problemStatement:
          'Optimize MSE $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.20, y = [1.5, -1.0, 1.1, 1.9]^T$) starting from $w_0 = [0.8, -0.5, 0.6, -0.4, 0.3]^T$ ($L_0 = 0.22104, m_0 = 0, v_0 = 0$) using canonical Adam defaults $\\eta = 0.06, \\beta_1 = 0.90, \\beta_2 = 0.999, \\varepsilon = 10^{-8}$. Run 4 complete Epochs AND verify maximum weight discrepancy $\\|w^{(t)}_{1\\times} - w^{(t)}_{100\\times}\\|_\\infty$ when all gradients are rescaled $100\\times$.',
        matrices: [
          {
            id: 'd23t4-mat-X',
            symbol: 'X',
            label: 'Canonical Adam & Scale-Invariance Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.7, -0.6, 0.8, 1.1, -0.5],
              [-0.7, 1.9, 0.4, -1.2, 0.6],
              [0.9, 0.3, -1.8, 0.5, 1.5],
              [2.3, -1.0, 0.2, 1.4, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd23t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Adam Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd23t4-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd23t4-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd23t4-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd23t4-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd23t4-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd23t4-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Canonical defaults {{d23t4-eta|η = 0.06|User-Defined}}, {{d23t4-b1|β₁ = 0.90|User-Defined}}, {{d23t4-b2|β₂ = 0.999|User-Defined}}, {{d23t4-eps|ε = 1e-8|Constant}}; scale probe {{d23t4-scale|c = 100×|User-Defined}}; targets {{d23t4-y|y = [1.5, -1.0, 1.1, 1.9]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Unbiased Step t = 1 (Normalized ±η Coordinate Jump)',
            rewrittenFormulaLatex:
              '\\hat{m}_1 = \\frac{m_1}{1 - \\beta_1^1}, \\qquad \\hat{v}_1 = \\frac{v_1}{1 - \\beta_2^1}, \\qquad w_1 = w_0 - \\frac{\\eta \\hat{m}_1}{\\sqrt{\\hat{v}_1} + \\varepsilon}',
            steps: [
              {
                id: 'd23t4-e1-s1',
                title: 'Epoch 1 Drops Loss 31.3% (0.22104 → 0.15189), 100× Diff = 4.63e-9',
                formulaRich: 'Notice at $t = 1$, bias correction cancels to $\\hat{m}_1 / \\sqrt{\\hat{v}_1} = \\text{sign}(g_1) = [-1, +1, +1, -1, -1]^T$.',
                arithmeticRich:
                  'g₁ = [-0.1948, 0.1282, 0.6365, -0.2148, -0.3860]ᵀ | m̂₁ = g₁, v̂₁ = [0.0379, 0.0164, 0.4051, 0.0461, 0.1490]ᵀ | w₁ = w₀ - 0.06 × [-1, 1, 1, -1, -1]ᵀ = [0.8600, -0.5600, 0.5400, -0.3400, 0.3600]ᵀ | Loss = 0.15189 | 100× Gradient Test Diff = 4.63e-9 ✓.',
                resultId: 'd23t4-res-e1',
                resultDisplay: 'L₁ = 0.15189 (100× Diff: 4.63e-9)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Bias-Corrected Moment Smoothing at t = 2',
            rewrittenFormulaLatex:
              '\\hat{m}_2 = \\frac{m_2}{1 - \\beta_1^2}, \\qquad \\hat{v}_2 = \\frac{v_2}{1 - \\beta_2^2}, \\qquad w_2 = w_1 - \\frac{\\eta \\hat{m}_2}{\\sqrt{\\hat{v}_2} + \\varepsilon}',
            steps: [
              {
                id: 'd23t4-e2-s1',
                title: 'Epoch 2 Lowers Loss to 0.10990 (100× Diff = 3.15e-9)',
                formulaRich: 'Propagate $1 - 0.90^2 = 0.19$ and $1 - 0.999^2 = 0.001999$.',
                arithmeticRich:
                  'g₂ = [0.1009, -0.0364, 0.5339, 0.0059, -0.3540]ᵀ | m̂₂ = [-0.0391, 0.0416, 0.5825, -0.0986, -0.3692]ᵀ | v̂₂ = [0.0240, 0.0089, 0.3451, 0.0231, 0.1372]ᵀ | w₂ = [0.8751, -0.5865, 0.4805, -0.3010, 0.4198]ᵀ | Loss = 0.10990 | 100× Test Diff = 3.15e-9 ✓.',
                resultId: 'd23t4-res-e2',
                resultDisplay: 'L₂ = 0.10990 (100× Diff: 3.15e-9)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Sign Reversal Damping at t = 3',
            rewrittenFormulaLatex:
              '\\hat{m}_3 = \\frac{m_3}{1 - \\beta_1^3}, \\qquad \\hat{v}_3 = \\frac{v_3}{1 - \\beta_2^3}, \\qquad w_3 = w_2 - \\frac{\\eta \\hat{m}_3}{\\sqrt{\\hat{v}_3} + \\varepsilon}',
            steps: [
              {
                id: 'd23t4-e3-s1',
                title: 'Epoch 3 Cuts Loss to 0.07003 (100× Diff = 4.82e-9)',
                formulaRich: 'Apply $1 - 0.90^3 = 0.271$ and $1 - 0.999^3 = 0.002997$.',
                arithmeticRich:
                  'g₃ = [0.2200, -0.0877, 0.4301, 0.0943, -0.2925]ᵀ | m̂₃ = [0.0565, -0.0061, 0.5263, -0.0274, -0.3409]ᵀ | v̂₃ = [0.0322, 0.0085, 0.2917, 0.0183, 0.1199]ᵀ | w₃ = [0.8563, -0.5825, 0.4220, -0.2889, 0.4789]ᵀ | Loss = 0.07003 | 100× Test Diff = 4.82e-9 ✓.',
                resultId: 'd23t4-res-e3',
                resultDisplay: 'L₃ = 0.07003 (100× Diff: 4.82e-9)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Fine Settling & 81.3% Loss Reduction at t = 4',
            rewrittenFormulaLatex:
              '\\hat{m}_4 = \\frac{m_4}{1 - \\beta_1^4}, \\qquad \\hat{v}_4 = \\frac{v_4}{1 - \\beta_2^4}, \\qquad w_4 = w_3 - \\frac{\\eta \\hat{m}_4}{\\sqrt{\\hat{v}_4} + \\varepsilon}',
            steps: [
              {
                id: 'd23t4-e4-s1',
                title: 'Epoch 4 Converges to L₄ = 0.04125 (-81.3%, 100× Diff = 6.41e-9!)',
                formulaRich: 'Finalize Epoch 4 with $1 - 0.90^4 = 0.3439$ and prove near-exact scale invariance.',
                arithmeticRich:
                  'g₄ = [0.1824, -0.0357, 0.3266, 0.0641, -0.2040]ᵀ | m̂₄ = [0.0931, -0.0147, 0.4682, -0.0008, -0.3011]ᵀ | v̂₄ = [0.0324, 0.0067, 0.2454, 0.0148, 0.1003]ᵀ | w₄ = [0.8252, -0.5716, 0.3653, -0.2885, 0.5359]ᵀ | Loss = 0.04125 (-81.3%) | 100× Gradient Scaling Discrepancy: 6.41e-9 (Invariant up to ε=10⁻⁸!).',
                resultId: 'd23t4-res-e4',
                resultDisplay: 'L₄ = 0.04125 (-81.3%, 100× Diff: 6.41e-9)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Canonical bias-corrected Adam cuts loss 81.3% across 4 Epochs ({{d23t4-res-e1|0.1519|Formula-Defined}} → {{d23t4-res-e2|0.1099|Formula-Defined}} → {{d23t4-res-e3|0.0700|Formula-Defined}} → {{d23t4-res-e4|0.04125|Formula-Defined}}), remaining invariant within $6.41\\times 10^{-9}$ under $100\\times$ gradient scaling.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.7, -0.6,  0.8,  1.1, -0.5],
    [-0.7,  1.9,  0.4, -1.2,  0.6],
    [ 0.9,  0.3, -1.8,  0.5,  1.5],
    [ 2.3, -1.0,  0.2,  1.4, -0.3]
], dtype=np.float64)
y = np.array([1.5, -1.0, 1.1, 1.9])
wA = np.array([0.8, -0.5, 0.6, -0.4, 0.3])
wB = wA.copy()
b, eta, b1, b2, eps = 0.20, 0.06, 0.90, 0.999, 1e-8
mA, vA, mB, vB = np.zeros(5), np.zeros(5), np.zeros(5), np.zeros(5)

loss = lambda th: float(0.125 * np.sum((X @ th + b - y)**2))
for t in range(1, 5):
    gA = (X.T @ (X @ wA + b - y)) / 4.0
    mA, vA = b1*mA + (1-b1)*gA, b2*vA + (1-b2)*(gA**2)
    wA = wA - eta * (mA/(1-b1**t)) / (np.sqrt(vA/(1-b2**t)) + eps)

    gB = 100.0 * ((X.T @ (X @ wB + b - y)) / 4.0)
    mB, vB = b1*mB + (1-b1)*gB, b2*vB + (1-b2)*(gB**2)
    wB = wB - eta * (mB/(1-b1**t)) / (np.sqrt(vB/(1-b2**t)) + eps)
    print(f"Epoch {t}: Loss={loss(wA):.5f}, 100x_diff={np.max(np.abs(wA - wB)):.2e}")`,
      pythonExpectedOutput: `Epoch 1: Loss=0.15189, 100x_diff=4.63e-09
Epoch 2: Loss=0.10990, 100x_diff=3.15e-09
Epoch 3: Loss=0.07003, 100x_diff=4.82e-09
Epoch 4: Loss=0.04125, 100x_diff=6.41e-09`,
      recap: [
        'Because $c$ cancels between $\\hat{m}_t$ and $\\sqrt{\\hat{v}_t}$, Adam is invariant to global and diagonal gradient rescaling.',
        'Default $\\beta_1=0.9, \\beta_2=0.999, \\varepsilon=10^{-8}$ balance 10-step velocity memory, 1000-step variance memory, and fp32 division safety.',
      ],
      traceEdges: [
        { from: 'd23t4-X-r0c0', to: 'd23t4-res-e1' },
        { from: 'd23t4-w1', to: 'd23t4-res-e1' },
        { from: 'd23t4-b', to: 'd23t4-res-e1' },
        { from: 'd23t4-y', to: 'd23t4-res-e1' },
        { from: 'd23t4-eta', to: 'd23t4-res-e1' },
        { from: 'd23t4-b1', to: 'd23t4-res-e1' },
        { from: 'd23t4-b2', to: 'd23t4-res-e1' },
        { from: 'd23t4-eps', to: 'd23t4-res-e1' },
        { from: 'd23t4-scale', to: 'd23t4-res-e4' },
        { from: 'd23t4-term-inv', to: 'd23t4-res-e4' },
        { from: 'd23t4-term-def', to: 'd23t4-res-e1' },
        { from: 'd23t4-res-e1', to: 'd23t4-res-e2' },
        { from: 'd23t4-res-e2', to: 'd23t4-res-e3' },
        { from: 'd23t4-res-e3', to: 'd23t4-res-e4' },
      ],
    },
  ],
};
