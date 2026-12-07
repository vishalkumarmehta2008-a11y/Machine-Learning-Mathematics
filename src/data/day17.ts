import type { DayModule } from '../types/notes';

export const day17Module: DayModule = {
  dayNumber: 17,
  title: 'First-Order Optimality, Subgradients & L1 Sparsity',
  shortLabel: 'Subgradients & L1',
  mlApplication: 'Lasso Regression, Sparse Feature Selection, ReLU Networks & Quantization',
  topics: [
    {
      id: 'd17t1',
      dayNumber: 17,
      topicNumber: 1,
      title: 'Non-Differentiable Points ("Kinks") in ReLU Activations & L1 Penalties',
      subtitle: 'Why Classical Smooth Derivatives Break Down at Zero Pre-Activations and Zero Weights',
      definition:
        'A continuous convex function can possess sharp corners ("kinks") where left-hand and right-hand directional slopes disagree, making classical differentiability fail. In deep learning, $\\text{ReLU}(z) = \\max(0, z)$ has a kink at $z = 0$ (left slope $0$, right slope $1$), and L1 regularization $\\|w\\|_1 = \\sum |w_j|$ has kinks whenever any coordinate satisfies $w_j = 0$ (left slope $-1$, right slope $+1$).',
      roleInML:
        'Kinks are not flaws—they are the exact geometric mechanism enabling exact sparse feature selection (forcing weights to zero in Lasso/pruning) and piecewise-linear decision boundaries in ReLU Transformers and CNNs.',
      mathWorking: {
        mainFormulaLatex:
          '\\operatorname{ReLU}(z) = \\max(0, z), \\qquad \\lambda \\|w\\|_1 = \\lambda \\sum_{j=1}^5 |w_j|, \\qquad L_{\\text{kink}}(w) = \\frac{1}{4}\\sum_{i=1}^4 \\operatorname{ReLU}(x_i^T w + b) + \\lambda \\|w\\|_1',
        clickableTerms: [
          { id: 'd17t1-term-relu', latex: '\\operatorname{ReLU}(x_i^T w + b)', label: 'ReLU Activation Kink' },
          { id: 'd17t1-term-l1', latex: '\\lambda \\|w\\|_1', label: 'L1 Sparsity Kink' },
        ],
        explanationSteps: [
          'Evaluate linear pre-activations $z_i = x_i^T w + b$ and check how {{d17t1-term-relu|ReLU(zᵢ)|Formula-Defined}} clips negative entries cleanly to $0$ while flagging active vs. dead neurons.',
          'Sum absolute magnitudes across weights via {{d17t1-term-l1|λ‖w‖₁|Formula-Defined}}, identifying coordinate $w_4 = 0$ sitting directly on a non-differentiable V-shaped L1 kink.',
        ],
      },
      visual: {
        kind: 'd17t1_kink_loss_3d',
        title: '3D Non-Smooth Kink Surface: ReLU Hinge + L1 Diamond Penalty Crest',
        caption:
          'Vary L1 penalty weight λ to observe how sharp V-shaped creases form along coordinate axes w₁ = 0 and w₂ = 0.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'L1 Penalty λ', min: 0.0, max: 1.5, step: 0.15, defaultValue: 0.3 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Active ReLU Regimes & L1 Coordinate Kinks on a 4×5 Neuron Layer',
        problemStatement:
          'Pass unique $4 \\times 5$ feature batch $X$ through a sparse ReLU neuron with 5 distinct weights $w = [0.5, -0.4, 0.8, 0.0, -0.2]^T$, bias $b = 0.25$, and L1 penalty $\\lambda = 0.30$. Identify active vs. clipped ReLU gates, pinpoint non-differentiable L1 kinks ($w_j = 0$), and compute total objective $L_{\\text{kink}}$.',
        matrices: [
          {
            id: 'd17t1-mat-X',
            symbol: 'X',
            label: 'Neuron Input Batch (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.5, -0.8, 0.0, 2.2, -1.3],
              [-0.5, 1.9, -2.4, 0.6, 1.1],
              [0.9, -1.7, 2.6, -0.2, 0.4],
              [2.1, -0.9, 1.4, -1.6, 0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd17t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Sparse ReLU Layer Weights (5 distinct, w₄ at L1 kink 0.0) + Bias b',
            weights: [
              { id: 'd17t1-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd17t1-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd17t1-w3', symbol: 'w₃', value: 0.8, tag: 'User-Defined' },
              { id: 'd17t1-w4', symbol: 'w₄', value: 0.0, tag: 'User-Defined' },
              { id: 'd17t1-w5', symbol: 'w₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd17t1-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Sparsity coefficient {{d17t1-lam|λ = 0.30|User-Defined}}.',
        steps: [
          {
            id: 'd17t1-s1',
            title: 'Evaluate Pre-Activations z = Xw + b & Apply Piecewise ReLU(z)',
            formulaRich: 'Compute dot product $x_i^T w + 0.25$ and apply $\\max(0, z_i)$ per sample.',
            arithmeticRich:
              'z₁ = 1.5(0.5) + (-0.8)(-0.4) + 0(0.8) + 2.2(0) + (-1.3)(-0.2) + 0.25 = 0.75 + 0.32 + 0 + 0 + 0.26 + 0.25 = +1.58 → ReLU = 1.58 | z₂ = -0.25 - 0.76 - 1.92 + 0 - 0.22 + 0.25 = -2.90 → ReLU = 0.00 (Clipped Flat) | z₃ = 0.45 + 0.68 + 2.08 + 0 - 0.08 + 0.25 = +3.38 → ReLU = 3.38 | z₄ = 1.05 + 0.36 + 1.12 + 0 - 0.14 + 0.25 = +2.64 → ReLU = 2.64 | Mean ReLU = (1.58 + 0 + 3.38 + 2.64) / 4 = 7.60 / 4 = 1.9000.',
            resultId: 'd17t1-res-relu',
            resultDisplay: 'ReLU(z) = [1.58, 0.00, 3.38, 2.64], Mean = 1.9000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd17t1-s2',
            title: 'Compute L1 Norm Penalty, Total Objective & Flag Coordinate Kink',
            formulaRich: 'Evaluate $\\lambda \\sum |w_j|$, inspect classical gradient non-existence at $w_4 = 0$, and add mean ReLU.',
            arithmeticRich:
              '||w||₁ = |0.5| + |-0.4| + |0.8| + |0.0| + |-0.2| = 0.5 + 0.4 + 0.8 + 0.0 + 0.2 = 1.9000 | Penalty λ||w||₁ = 0.30 × 1.9000 = 0.5700 | Kink Detected: w₄ = 0.0 has left slope -0.30 and right slope +0.30 (undefined ordinary derivative!) | Total Objective L_kink = 1.9000 + 0.5700 = 2.4700.',
            resultId: 'd17t1-res-kink',
            resultDisplay: 'λ||w||₁ = 0.5700, Total = 2.4700 (Kink at w₄ = 0)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Active vs. clipped ReLU gates yield {{d17t1-res-relu|Mean = 1.9000|Formula-Defined}}, while exact zero coordinate $w_4=0$ triggers an L1 kink {{d17t1-res-kink|λ‖w‖₁ = 0.57, Total = 2.47|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.5, -0.8,  0.0,  2.2, -1.3],
    [-0.5,  1.9, -2.4,  0.6,  1.1],
    [ 0.9, -1.7,  2.6, -0.2,  0.4],
    [ 2.1, -0.9,  1.4, -1.6,  0.7]
], dtype=np.float64)
w = np.array([0.5, -0.4, 0.8, 0.0, -0.2])
b, lam = 0.25, 0.30

z = X @ w + b
relu_out = np.maximum(0.0, z)
l1_pen = lam * float(np.sum(np.abs(w)))
print("ReLU outputs:", np.round(relu_out, 4), "Mean:", round(float(np.mean(relu_out)), 4))
print("L1 penalty  :", round(l1_pen, 4), "Total L_kink:", round(float(np.mean(relu_out) + l1_pen), 4))`,
      pythonExpectedOutput: `ReLU outputs: [1.58 0.   3.38 2.64] Mean: 1.9
L1 penalty  : 0.57 Total L_kink: 2.47`,
      recap: [
        'Non-differentiable kinks arise naturally wherever piecewise functions (`max`, `abs`) switch active branches.',
        'At $w_j = 0$ or $z_i = 0$, left and right limits diverge, requiring generalized subdifferential calculus.',
      ],
      traceEdges: [
        { from: 'd17t1-X-r0c0', to: 'd17t1-res-relu' },
        { from: 'd17t1-w1', to: 'd17t1-res-relu' },
        { from: 'd17t1-w2', to: 'd17t1-res-relu' },
        { from: 'd17t1-w3', to: 'd17t1-res-relu' },
        { from: 'd17t1-w4', to: 'd17t1-res-kink' },
        { from: 'd17t1-w5', to: 'd17t1-res-relu' },
        { from: 'd17t1-b', to: 'd17t1-res-relu' },
        { from: 'd17t1-lam', to: 'd17t1-res-kink' },
        { from: 'd17t1-res-relu', to: 'd17t1-res-kink' },
      ],
    },
    {
      id: 'd17t2',
      dayNumber: 17,
      topicNumber: 2,
      title: 'Subgradients & Subdifferentials ∂f(x) (Interval [-1, 1] at |0| and [0, 1] at ReLU(0))',
      subtitle: 'Supporting Tangent Hyperplanes Generalized Into Set-Valued Slopes at Sharp Corners',
      definition:
        'A vector $g \\in \\mathbb{R}^d$ is a subgradient of convex $f$ at $x$ if its linear hyperplane stays globally below $f$: $f(y) \\ge f(x) + g^T (y - x)$ for all $y$. The set of all valid subgradients at $x$ is the subdifferential $\\partial f(x)$. At kinks, $\\partial |0| = [-1, 1]$ and $\\partial \\operatorname{ReLU}(0) = [0, 1]$ become closed intervals rather than single numbers.',
      roleInML:
        'PyTorch and JAX autograd silently pick one canonical member of $\\partial \\operatorname{ReLU}(0)$ (usually $0.0$) during backpropagation, while subgradient / proximal optimizers use the entire interval $[-\\lambda, +\\lambda]$ of $\\partial(\\lambda |0|)$ to hold pruned weights at zero.',
      mathWorking: {
        mainFormulaLatex:
          '\\partial |w_j| = \\begin{cases} \\{+1\\} & w_j > 0 \\\\ [-1, +1] & w_j = 0 \\\\ \\{-1\\} & w_j < 0 \\end{cases}, \\qquad \\partial \\operatorname{ReLU}(z) = \\begin{cases} \\{1\\} & z > 0 \\\\ [0, 1] & z = 0 \\\\ \\{0\\} & z < 0 \\end{cases}',
        clickableTerms: [
          { id: 'd17t2-term-l1set', latex: '\\partial |0| = [-1, 1]', label: 'L1 Zero Subdifferential' },
          { id: 'd17t2-term-reluset', latex: '\\partial \\operatorname{ReLU}(0) = [0, 1]', label: 'ReLU Kink Set' },
        ],
        explanationSteps: [
          'Evaluate exact pre-activation $z_0 = 0.0$ vs. negative samples ($z_1, z_2, z_3 < 0$) to assign the set-valued {{d17t2-term-reluset|∂ReLU(0) = [0, 1]|Constant}}.',
          'Construct valid coordinate subgradient vectors $g \\in \\partial(\\lambda \\|w\\|_1)$ using {{d17t2-term-l1set|∂|0| = [-1, 1]|Constant}} at $w_1 = 0$ and verify global supporting inequality $f(y) \\ge f(w) + g^T(y - w)$.',
        ],
      },
      visual: {
        kind: 'd17t2_subgradient_cone_3d',
        title: '3D Supporting Plane Fan: Any Slope s ∈ [-1, 1] Underestimates |w| at w = 0',
        caption:
          'Slide subgradient slope selector s ∈ [-1, 1] to sweep the supporting tangent plane through the vertex of |w₁| at zero.',
        is3D: true,
        controls: [
          { id: 'slope', label: 'Subgradient Slope s ∈ ∂|0|', min: -1.0, max: 1.0, step: 0.2, defaultValue: 0.4 },
        ],
      },
      example: {
        scenarioTitle: 'Constructing Exact Subdifferentials at Dual ReLU & L1 Kinks',
        problemStatement:
          'Pass unique $4 \\times 5$ batch $X$ through weights $w = [0.0, 0.6, -0.3, 0.4, -0.2]^T$ and exact threshold bias $b = -2.19$. Show Sample 1 hits $z_1 = 0.0000$ ($\\partial \\operatorname{ReLU}(0) = [0, 1]$) while coordinate $w_1 = 0.0$ sits on $\\partial |0| = [-1, 1]$. Construct a valid subgradient vector of $\\|w\\|_1$ and verify the supporting hyperplane bound at test point $y = [0.5, 0.6, -0.3, 0.4, -0.2]^T$.',
        matrices: [
          {
            id: 'd17t2-mat-X',
            symbol: 'X',
            label: 'Boundary-Aligned Feature Matrix (4×5)',
            rowLabels: ['Boundary s₁', 'Dead s₂', 'Dead s₃', 'Dead s₄'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.0, 1.4, -0.7, 2.3, -1.1],
              [1.8, -0.4, 0.2, -1.5, 0.9],
              [-2.1, 0.6, 1.2, -0.3, 2.5],
              [0.5, -1.9, 0.8, 1.6, -0.8],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd17t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Kink-Aligned Weights (w₁ = 0.0, 5 distinct) + Boundary Bias b',
            weights: [
              { id: 'd17t2-w1', symbol: 'w₁', value: 0.0, tag: 'User-Defined' },
              { id: 'd17t2-w2', symbol: 'w₂', value: 0.6, tag: 'User-Defined' },
              { id: 'd17t2-w3', symbol: 'w₃', value: -0.3, tag: 'User-Defined' },
              { id: 'd17t2-w4', symbol: 'w₄', value: 0.4, tag: 'User-Defined' },
              { id: 'd17t2-w5', symbol: 'w₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd17t2-b', symbol: 'b', value: -2.19, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Test perturbation {{d17t2-ytest|y = [0.5, 0.6, -0.3, 0.4, -0.2]ᵀ|User-Defined}}; candidate kink slope {{d17t2-s1|s₁ = 0.4 ∈ [-1, 1]|User-Defined}}.',
        steps: [
          {
            id: 'd17t2-s1',
            title: 'Verify Pre-Activation z₁ = 0.0000 & Assign ∂ReLU(z) Sets Across Batch',
            formulaRich: 'Compute $z_i = x_i^T w + b$ for all 4 rows and inspect active subdifferentials.',
            arithmeticRich:
              'z₁ = 0(0) + 1.4(0.6) + (-0.7)(-0.3) + 2.3(0.4) + (-1.1)(-0.2) - 2.19 = 0.84 + 0.21 + 0.92 + 0.22 - 2.19 = +2.19 - 2.19 = 0.0000 ⇒ ∂ReLU(z₁) = [0, 1] (Autograd selects 0 or 1!) | z₂ = -0.24 - 0.06 - 0.60 - 0.18 - 2.19 = -3.27 ⇒ {0} | z₃ = 0.36 - 0.36 - 0.12 - 0.50 - 2.19 = -2.81 ⇒ {0} | z₄ = -1.14 - 0.24 + 0.64 + 0.16 - 2.19 = -2.77 ⇒ {0}.',
            resultId: 'd17t2-res-relu',
            resultDisplay: 'z₁ = 0.0000 ⇒ ∂ReLU(z₁) = [0, 1]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd17t2-s2',
            title: 'Build L1 Subgradient Vector g ∈ ∂||w||₁ & Verify Global Lower Bound',
            formulaRich: 'Set $g_1 = s_1 = 0.4 \\in [-1, 1]$ at $w_1 = 0$ and signs elsewhere; test $f(y) \\ge f(w) + g^T(y - w)$.',
            arithmeticRich:
              '||w||₁ = |0.0| + |0.6| + |-0.3| + |0.4| + |-0.2| = 1.5000 | Valid subgradient g = [0.4, +1, -1, +1, -1]ᵀ ∈ ∂||w||₁ | Tangent estimate at y: ||w||₁ + gᵀ(y - w) = 1.50 + 0.4(0.5 - 0.0) = 1.50 + 0.20 = 1.7000 | Exact ||y||₁ = 0.5 + 0.6 + 0.3 + 0.4 + 0.2 = 2.0000 ≥ 1.7000 (Lower bound verified!).',
            resultId: 'd17t2-res-sub',
            resultDisplay: 'g = [0.4, 1, -1, 1, -1]ᵀ ⇒ 2.00 ≥ 1.70 Bound Holds',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'At exact threshold {{d17t2-res-relu|z₁ = 0.0000 (∂ReLU = [0,1])|Formula-Defined}} and weight kink $w_1=0$, picking any valid subgradient {{d17t2-res-sub|s₁=0.4 ∈ [-1,1]|Formula-Defined}} satisfies the global supporting plane inequality.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 0.0,  1.4, -0.7,  2.3, -1.1],
    [ 1.8, -0.4,  0.2, -1.5,  0.9],
    [-2.1,  0.6,  1.2, -0.3,  2.5],
    [ 0.5, -1.9,  0.8,  1.6, -0.8]
], dtype=np.float64)
w = np.array([0.0, 0.6, -0.3, 0.4, -0.2])
b = -2.19
y_test = np.array([0.5, 0.6, -0.3, 0.4, -0.2])

z = X @ w + b
g = np.array([0.4, 1.0, -1.0, 1.0, -1.0])
tangent = float(np.sum(np.abs(w)) + g @ (y_test - w))
print("Pre-activations z:", np.round(z, 4))
print("||y_test||_1     :", round(float(np.sum(np.abs(y_test))), 4), ">=", round(tangent, 4))`,
      pythonExpectedOutput: `Pre-activations z: [ 0.   -3.27 -2.81 -2.77]
||y_test||_1     : 2.0 >= 1.7`,
      recap: [
        'A subgradient generalizes the slope so its tangent plane never exceeds convex $f(y)$ anywhere.',
        'At kinks like $|0|$ and $\\operatorname{ReLU}(0)$, the subdifferential expands into closed intervals $[-1, 1]$ and $[0, 1]$.',
      ],
      traceEdges: [
        { from: 'd17t2-X-r0c0', to: 'd17t2-res-relu' },
        { from: 'd17t2-w1', to: 'd17t2-res-sub' },
        { from: 'd17t2-w2', to: 'd17t2-res-relu' },
        { from: 'd17t2-w3', to: 'd17t2-res-relu' },
        { from: 'd17t2-w4', to: 'd17t2-res-relu' },
        { from: 'd17t2-w5', to: 'd17t2-res-relu' },
        { from: 'd17t2-b', to: 'd17t2-res-relu' },
        { from: 'd17t2-s1', to: 'd17t2-res-sub' },
        { from: 'd17t2-ytest', to: 'd17t2-res-sub' },
        { from: 'd17t2-res-relu', to: 'd17t2-res-sub' },
      ],
    },
    {
      id: 'd17t3',
      dayNumber: 17,
      topicNumber: 3,
      title: "Fermat's Non-Smooth Optimality Condition: 0 ∈ ∂f(x*)",
      subtitle: 'Replacing ∇f(x*) = 0 With Zero Vector Inclusion in the Subdifferential Set',
      definition:
        "By the Subgradient Inequality $f(y) \\ge f(x^*) + g^T(y - x^*)$, a point $x^*$ is a global minimum of any convex function $f$ if and only if the zero vector belongs to its subdifferential: $0 \\in \\partial f(x^*)$. For composite Lasso $f(w) = \\mathcal{L}(w) + \\lambda \\|w\\|_1$, optimality holds iff $0 \\in \\nabla \\mathcal{L}(w^*) + \\lambda \\partial \\|w^*\\|_1$.",
      roleInML:
        'Non-smooth Fermat optimality explains why weights stay permanently locked at exact $0$ whenever data correlation magnitude $|(\\nabla \\mathcal{L}(w^*))_j| \\le \\lambda$: the smooth data gradient is completely absorbed inside the L1 subdifferential interval $[-\\lambda, +\\lambda]$.',
      mathWorking: {
        mainFormulaLatex:
          '0 \\in \\partial f(w^*) \\iff \\begin{cases} g_j^* = -\\lambda \\operatorname{sign}(w_j^*) & \\text{if } w_j^* \\ne 0 \\\\ |g_j^*| \\le \\lambda & \\text{if } w_j^* = 0 \\end{cases}',
        clickableTerms: [
          { id: 'd17t3-term-act', latex: 'g_j^* = -\\lambda \\operatorname{sign}(w_j^*)', label: 'Active Equilibrium' },
          { id: 'd17t3-term-zero', latex: '|g_j^*| \\le \\lambda', label: 'Sparsity Lock Condition' },
        ],
        explanationSteps: [
          'For active nonzero coordinates ($w_1^*, w_3^* \\ne 0$), verify smooth MSE gradient balances {{d17t3-term-act|gⱼ* = -λ sign(wⱼ*)|Formula-Defined}} exactly.',
          'For pruned zero coordinates ($w_2^* = w_4^* = w_5^* = 0$), verify smooth gradient magnitude satisfies {{d17t3-term-zero||gⱼ*| ≤ λ|Formula-Defined}} so a subgradient $s_j \\in [-1, 1]$ cancels it cleanly to $0$.',
        ],
      },
      visual: {
        kind: 'd17t3_fermat_minimum_3d',
        title: '3D Fermat Zero-Inclusion Cone: Smooth Slope Absorbed Inside [-λ, +λ] at Vertex w₂*=0',
        caption:
          'Sweep L1 threshold λ to observe when smooth gradient |g| drops inside [-λ, +λ], trapping optimal weight w₂* directly at exact zero.',
        is3D: true,
        controls: [
          { id: 'lam', label: 'Threshold λ', min: 0.1, max: 1.0, step: 0.05, defaultValue: 0.5 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Exact KKT / Fermat Non-Smooth Optimality 0 ∈ ∂f(w*) for Sparse Lasso',
        problemStatement:
          'Minimize composite objective $f(w) = \\frac{1}{8}\\|Xw + b^* - y\\|_2^2 + \\lambda \\|w\\|_1$ on unique $4 \\times 5$ feature matrix $X$ with $\\lambda = 0.50$, bias $b^* = 0.20$, and target $y = [0.0181, -0.7754, 2.2331, 1.6676]^T$. Prove candidate sparse solution $w^* = [0.5, 0.0, -0.4, 0.0, 0.0]^T$ satisfies Fermat condition $0 \\in \\partial f(w^*)$ across all 5 coordinates.',
        matrices: [
          {
            id: 'd17t3-mat-X',
            symbol: 'X',
            label: 'Sparse Regression Feature Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['f₁ (Act)', 'f₂ (Zero)', 'f₃ (Act)', 'f₄ (Zero)', 'f₅ (Zero)'],
            values: [
              [0.9, -0.3, 1.2, -0.7, 0.5],
              [-0.4, 1.3, 0.6, -1.1, 0.8],
              [0.7, 0.2, -1.4, 0.4, 1.6],
              [1.5, -0.8, 0.1, 1.0, -0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd17t3-X',
          },
        ],
        givenValuesRich:
          'Candidate sparse solution {{d17t3-wstar|w* = [0.5, 0.0, -0.4, 0.0, 0.0]ᵀ|User-Defined}}; bias {{d17t3-b|b* = 0.20|User-Defined}}; targets {{d17t3-y|y = [0.0181, -0.7754, 2.2331, 1.6676]ᵀ|User-Defined}}; penalty {{d17t3-lam|λ = 0.50|User-Defined}}.',
        steps: [
          {
            id: 'd17t3-s1',
            title: 'Evaluate Residual r* = Xw* + b* - y and Smooth Gradient g* = ¼ Xᵀr*',
            formulaRich: 'Compute forward residual $r^*$ and VJP gradient $g^* = \\frac{1}{4} X^T r^*$.',
            arithmeticRich:
              'Xw* + 0.20 = [0.9(0.5)+1.2(-0.4)+0.2, -0.4(0.5)+0.6(-0.4)+0.2, 0.7(0.5)-1.4(-0.4)+0.2, 1.5(0.5)+0.1(-0.4)+0.2] = [0.17, -0.24, 1.11, 0.91] | r* = [0.17-0.0181, -0.24+0.7754, 1.11-2.2331, 0.91-1.6676] = [0.1519, 0.5354, -1.1231, -0.7576] | g* = ¼ Xᵀr* = [-0.5000, +0.2580, +0.5000, -0.4755, -0.2095]ᵀ.',
            resultId: 'd17t3-res-grad',
            resultDisplay: 'g* = [-0.5000, +0.2580, +0.5000, -0.4755, -0.2095]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd17t3-s2',
            title: 'Verify Fermat Inclusion 0 ∈ ∂f(w*) = g* + 0.50 ∂||w*||₁ Across All 5 Features',
            formulaRich: 'Check active equality at $w_1^*, w_3^*$ and interval containment $|g_j^*| \\le 0.50$ at zeros.',
            arithmeticRich:
              'Active w₁*=+0.5: -0.5000 + 0.50(+1) = 0.0000 ✓ | Active w₃*=-0.4: +0.5000 + 0.50(-1) = 0.0000 ✓ | Zero w₂*=0: |0.2580| ≤ 0.50 → s₂ = -0.5160 ∈ [-1, 1] ⇒ 0.2580 + 0.50(-0.5160) = 0 ✓ | Zero w₄*=0: |-0.4755| ≤ 0.50 → s₄ = +0.9510 ∈ [-1, 1] ⇒ 0 ✓ | Zero w₅*=0: |-0.2095| ≤ 0.50 → s₅ = +0.4190 ∈ [-1, 1] ⇒ 0 ✓.',
            resultId: 'd17t3-res-fermat',
            resultDisplay: '0 ∈ ∂f(w*) Verified Across All 5 Coords (3 Exact Zeros!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Smooth gradients {{d17t3-res-grad|g* = [-0.50, 0.258, 0.50, -0.476, -0.210]ᵀ|Formula-Defined}} satisfy exact non-smooth optimality {{d17t3-res-fermat|0 ∈ ∂f(w*)|Formula-Defined}} with 60% sparsity.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 0.9, -0.3,  1.2, -0.7,  0.5],
    [-0.4,  1.3,  0.6, -1.1,  0.8],
    [ 0.7,  0.2, -1.4,  0.4,  1.6],
    [ 1.5, -0.8,  0.1,  1.0, -0.6]
], dtype=np.float64)
y = np.array([0.0181, -0.7754, 2.2331, 1.6676])
w_star = np.array([0.5, 0.0, -0.4, 0.0, 0.0])
b_star, lam = 0.20, 0.50

r = (X @ w_star + b_star) - y
g = (X.T @ r) / 4.0
s = -g / lam
print("Smooth gradient g* :", np.round(g, 4))
print("Required subgrad s*:", np.round(s, 4), "All |s*| <= 1:", bool(np.all(np.abs(s) <= 1.0001)))`,
      pythonExpectedOutput: `Smooth gradient g* : [-0.5     0.258   0.5    -0.4755 -0.2095]
Required subgrad s*: [ 1.    -0.516 -1.     0.951  0.419] All |s*| <= 1: True`,
      recap: [
        'For convex non-smooth objectives, $x^*$ is globally optimal iff $0 \\in \\partial f(x^*)$.',
        'Coordinates where $|\\nabla_j \\mathcal{L}(w^*)| \\le \\lambda$ remain cleanly locked at exact zero.',
      ],
      traceEdges: [
        { from: 'd17t3-X-r0c0', to: 'd17t3-res-grad' },
        { from: 'd17t3-wstar', to: 'd17t3-res-grad' },
        { from: 'd17t3-b', to: 'd17t3-res-grad' },
        { from: 'd17t3-y', to: 'd17t3-res-grad' },
        { from: 'd17t3-lam', to: 'd17t3-res-fermat' },
        { from: 'd17t3-res-grad', to: 'd17t3-res-fermat' },
      ],
    },
    {
      id: 'd17t4',
      dayNumber: 17,
      topicNumber: 4,
      title: 'Why L1 (Lasso) Forces Exact Sparsity Over L2: Soft-Thresholding & Neural Weight Pruning',
      subtitle: 'Executing 4 Epochs of Proximal Gradient (ISTA) Soft-Thresholding to Prune Weak Weights to Exact Zero',
      definition:
        'Whereas L2 Ridge shrinks weights smoothly toward zero exponentially without reaching exact zero ($w \\gets (1 - \\eta\\lambda)w$), the proximal step for L1 Lasso applies the Soft-Thresholding operator $\\mathcal{S}_{\\eta\\lambda}(u) = \\operatorname{sign}(u) \\max(0, |u| - \\eta\\lambda)$: any intermediate weight falling inside the dead-zone $[-\\eta\\lambda, +\\eta\\lambda]$ snaps instantaneously to exact $0.0000$.',
      roleInML:
        'Proximal ISTA soft-thresholding powers sparse high-dimensional feature selection (genomics, tabular AutoML), structured channel/weight pruning for edge LLM compression, and sparse autoencoder dictionary learning in mechanistic interpretability.',
      mathWorking: {
        mainFormulaLatex:
          'w^{(t-\\frac{1}{2})} = w^{(t-1)} - \\eta \\nabla_w \\mathcal{L}, \\qquad w_j^{(t)} = \\operatorname{sign}\\!\\left(w_j^{(t-\\frac{1}{2})}\\right) \\max\\!\\left(0, \\; \\left|w_j^{(t-\\frac{1}{2})}\\right| - \\eta\\lambda\\right)',
        clickableTerms: [
          { id: 'd17t4-term-grad', latex: 'w - \\eta \\nabla_w \\mathcal{L}', label: 'Smooth Gradient Step' },
          { id: 'd17t4-term-soft', latex: '\\mathcal{S}_{\\eta\\lambda}(\\cdot)', label: 'Soft-Thresholding Prox' },
        ],
        explanationSteps: [
          'Take smooth MSE gradient descent step {{d17t4-term-grad|w - η ∇L|Formula-Defined}} using $\\eta = 0.10$.',
          'Apply {{d17t4-term-soft|Soft-Thresholding|Formula-Defined}} with dead-zone $\\eta\\lambda = 0.0350$, watching weak feature weight $w_5$ snap cleanly to exact $0.0000$ at Epoch 3 and stay pruned at Epoch 4.',
        ],
      },
      visual: {
        kind: 'd17t4_lasso_soft_thresh_3d',
        title: '3D Proximal Soft-Thresholding Surface: L1 Shrinkage Dead-Zone vs. L2 Decay Across 4 Epochs',
        caption:
          'Slide threshold ηλ to widen the dead-zone plateau around 0 where soft-thresholding snaps weak weights to exact zero.',
        is3D: true,
        controls: [
          { id: 'thresh', label: 'Dead-Zone ηλ', min: 0.01, max: 0.12, step: 0.01, defaultValue: 0.035 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Proximal ISTA Soft-Thresholding Pruning Weight w₅ to Exact Zero',
        problemStatement:
          'Train a 5-weight sparse regressor on unique $4 \\times 5$ matrix $X$ against targets $y = [1.5, -1.2, 0.8, 2.1]^T$ under composite Lasso objective $F(w,b) = \\frac{1}{8}\\|Xw+b-y\\|_2^2 + \\lambda \\|w\\|_1$ with $\\lambda = 0.35$, learning rate $\\eta = 0.10$ (dead-zone $\\eta\\lambda = 0.035$), bias $b = 0.30$, and 5 distinct initial weights $w = [0.60, -0.40, 0.25, 0.80, -0.15]^T$ for 4 full Epochs.',
        matrices: [
          {
            id: 'd17t4-mat-X',
            symbol: 'X',
            label: 'Sparse Pruning Design Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.2, -0.5, 0.8, 1.4, -0.3],
              [-0.7, 1.6, 0.4, -0.9, 1.1],
              [0.9, 0.3, -1.5, 0.6, 1.8],
              [1.7, -1.2, 0.2, 1.0, -0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd17t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Sparse Pruning Layer (5 distinct weights) + Bias b',
            weights: [
              { id: 'd17t4-w1', symbol: 'w₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd17t4-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd17t4-w3', symbol: 'w₃', value: 0.25, tag: 'User-Defined' },
              { id: 'd17t4-w4', symbol: 'w₄', value: 0.8, tag: 'User-Defined' },
              { id: 'd17t4-w5', symbol: 'w₅', value: -0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd17t4-b', symbol: 'b', value: 0.3, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d17t4-y|y = [1.5, -1.2, 0.8, 2.1]ᵀ|User-Defined}}; learning rate {{d17t4-lr|η = 0.10|User-Defined}}; L1 penalty {{d17t4-lam|λ = 0.35|User-Defined}} (dead-zone $\\eta\\lambda = 0.035$).',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Smooth Gradient Step + Proximal Soft-Thresholding (Threshold 0.035)',
            rewrittenFormulaLatex:
              'g_w = \\frac{1}{4} X^T(Xw + b - y), \\quad w^{(1/2)} = w - \\eta g_w, \\quad w_j^{(1)} = \\operatorname{sign}(w_j^{(1/2)})\\max(0, |w_j^{(1/2)}| - 0.035)',
            steps: [
              {
                id: 'd17t4-e1-s1',
                title: 'Epoch 1 Lasso Objective F₁ = 0.99073 & Soft-Threshold Shrinkage',
                formulaRich: 'Compute smooth MSE + L1 objective, take gradient step $w^{(1/2)}$, and shrink by $0.035$.',
                arithmeticRich:
                  'MSE = 0.22073, λ||w||₁ = 0.77000 → F₁ = 0.99073 | g_w = [0.6027, -0.4840, 0.3064, 0.5806, -0.3825]ᵀ, g_b = 0.2840 | w^(1/2) = [0.5397, -0.3516, 0.2194, 0.7419, -0.1117]ᵀ | Shrink by ±0.035 → w⁽¹⁾ = [0.5047, -0.3166, 0.1844, 0.7069, -0.0767]ᵀ, b⁽¹⁾ = 0.2716.',
                resultId: 'd17t4-res-e1',
                resultDisplay: 'F₁ = 0.99073, w₅⁽¹⁾ = -0.0767',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Smooth Gradient Step + Proximal Soft-Thresholding (Threshold 0.035)',
            rewrittenFormulaLatex:
              'g_w = \\frac{1}{4} X^T(Xw^{(1)} + b^{(1)} - y), \\quad w^{(3/2)} = w^{(1)} - \\eta g_w, \\quad w_j^{(2)} = \\operatorname{sign}(w_j^{(3/2)})\\max(0, |w_j^{(3/2)}| - 0.035)',
            steps: [
              {
                id: 'd17t4-e2-s1',
                title: 'Epoch 2 Objective F₂ = 0.69511 (w₅ Approaches Dead-Zone)',
                formulaRich: 'Recompute gradient at $(w^{(1)}, b^{(1)})$ and apply $\\mathcal{S}_{0.035}$.',
                arithmeticRich:
                  'MSE = 0.06883 → F₂ = 0.69511 | w^(3/2) = [0.4784, -0.2993, 0.1638, 0.6792, -0.0604]ᵀ | w⁽²⁾ = [0.4434, -0.2643, 0.1288, 0.6442, -0.0254]ᵀ, b⁽²⁾ = 0.2541.',
                resultId: 'd17t4-res-e2',
                resultDisplay: 'F₂ = 0.69511, w₅⁽²⁾ = -0.0254',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Smooth Gradient Step + Exact Dead-Zone Pruning (|w₅^(5/2)| < 0.035)',
            rewrittenFormulaLatex:
              'g_w = \\frac{1}{4} X^T(Xw^{(2)} + b^{(2)} - y), \\quad w^{(5/2)} = w^{(2)} - \\eta g_w, \\quad w_j^{(3)} = \\operatorname{sign}(w_j^{(5/2)})\\max(0, |w_j^{(5/2)}| - 0.035)',
            steps: [
              {
                id: 'd17t4-e3-s1',
                title: 'Epoch 3 Exact Sparsity Snap: w₅⁽³⁾ = 0.0000!',
                formulaRich: 'Step into dead-zone $|w_5^{(5/2)}| = 0.0245 < 0.035$ so soft-thresholding clips to exact $0$.',
                arithmeticRich:
                  'MSE = 0.02837 → F₃ = 0.55550 | w^(5/2) = [0.4389, -0.2676, 0.1161, 0.6363, -0.0245]ᵀ | Notice |-0.0245| - 0.035 < 0 ⇒ PRUNED! | w⁽³⁾ = [0.4039, -0.2326, 0.0811, 0.6013, 0.0000]ᵀ, b⁽³⁾ = 0.2434.',
                resultId: 'd17t4-res-e3',
                resultDisplay: 'F₃ = 0.55550, w₅⁽³⁾ = 0.0000 (PRUNED!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Smooth Gradient Step + Sparsity Stability Lock at Exact Zero',
            rewrittenFormulaLatex:
              'g_w = \\frac{1}{4} X^T(Xw^{(3)} + b^{(3)} - y), \\quad w^{(7/2)} = w^{(3)} - \\eta g_w, \\quad w_j^{(4)} = \\operatorname{sign}(w_j^{(7/2)})\\max(0, |w_j^{(7/2)}| - 0.035)',
            steps: [
              {
                id: 'd17t4-e4-s1',
                title: 'Epoch 4 Objective F₄ = 0.48866 (w₅ Remains Locked at Exact Zero)',
                formulaRich: 'Verify small nonzero gradient $g_{w5} = 0.0885$ cannot escape dead-zone $0.035$.',
                arithmeticRich:
                  'MSE = 0.02707 → F₄ = 0.48866 | w^(7/2) = [0.4134, -0.2487, 0.0737, 0.6059, -0.0088]ᵀ | |-0.0088| ≤ 0.035 ⇒ Stays Pruned! | w⁽⁴⁾ = [0.3784, -0.2137, 0.0387, 0.5709, 0.0000]ᵀ, b⁽⁴⁾ = 0.2376.',
                resultId: 'd17t4-res-e4',
                resultDisplay: 'F₄ = 0.48866, w₅⁽⁴⁾ = 0.0000 (Locked)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Soft-thresholding cleanly drives composite loss downward ({{d17t4-res-e1|0.9907|Formula-Defined}} → {{d17t4-res-e2|0.6951|Formula-Defined}} → {{d17t4-res-e4|0.4887|Formula-Defined}}) while pruning weak weight $w_5$ directly into exact zero {{d17t4-res-e3|w₅ = 0.0000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.2, -0.5,  0.8,  1.4, -0.3],
    [-0.7,  1.6,  0.4, -0.9,  1.1],
    [ 0.9,  0.3, -1.5,  0.6,  1.8],
    [ 1.7, -1.2,  0.2,  1.0, -0.6]
], dtype=np.float64)
y = np.array([1.5, -1.2, 0.8, 2.1])
w = np.array([0.6, -0.4, 0.25, 0.8, -0.15])
b, eta, lam = 0.30, 0.10, 0.35

for ep in range(1, 5):
    r = (X @ w + b) - y
    obj = 0.5 * float(np.mean(r**2)) + lam * float(np.sum(np.abs(w)))
    w_half = w - eta * ((X.T @ r) / 4.0)
    b = b - eta * float(np.mean(r))
    w = np.sign(w_half) * np.maximum(0.0, np.abs(w_half) - eta * lam)
    print(f"Epoch {ep}: Obj={obj:.5f}, b={b:.4f}, w={np.round(w, 4)}")`,
      pythonExpectedOutput: `Epoch 1: Obj=0.99073, b=0.2716, w=[ 0.5047 -0.3166  0.1844  0.7069 -0.0767]
Epoch 2: Obj=0.69511, b=0.2541, w=[ 0.4434 -0.2643  0.1288  0.6442 -0.0254]
Epoch 3: Obj=0.55550, b=0.2434, w=[ 0.4039 -0.2326  0.0811  0.6013  0.    ]
Epoch 4: Obj=0.48866, b=0.2376, w=[ 0.3784 -0.2137  0.0387  0.5709  0.    ]`,
      recap: [
        'Soft-thresholding maps every intermediate weight inside $[-\\eta\\lambda, +\\eta\\lambda]$ straight to exact zero.',
        'Smooth L2 Ridge only scales weights asymptotically, whereas L1 acts as a true sparse feature selector.',
      ],
      traceEdges: [
        { from: 'd17t4-X-r0c0', to: 'd17t4-res-e1' },
        { from: 'd17t4-y', to: 'd17t4-res-e1' },
        { from: 'd17t4-lr', to: 'd17t4-res-e1' },
        { from: 'd17t4-lam', to: 'd17t4-res-e1' },
        { from: 'd17t4-w1', to: 'd17t4-res-e1' },
        { from: 'd17t4-b', to: 'd17t4-res-e1' },
        { from: 'd17t4-res-e1', to: 'd17t4-res-e2' },
        { from: 'd17t4-res-e2', to: 'd17t4-res-e3' },
        { from: 'd17t4-res-e3', to: 'd17t4-res-e4' },
      ],
    },
  ],
};
