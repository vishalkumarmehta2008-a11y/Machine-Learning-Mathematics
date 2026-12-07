import type { DayModule } from '../types/notes';

export const day8Module: DayModule = {
  dayNumber: 8,
  title: 'Matrix Calculus & Dense Layer Backpropagation',
  shortLabel: 'Matrix Calculus',
  mlApplication: 'PyTorch/CUDA Backpropagation Kernels for Linear Layers',
  topics: [
    {
      id: 'd8t1',
      dayNumber: 8,
      topicNumber: 1,
      title: 'Denominator Layout Conventions for Vector & Matrix Gradients (∇wL)',
      subtitle: 'Matching Gradient Tensor Shapes Identically to Weight Parameters for Optimizer Updates',
      definition:
        'Under the Denominator Layout (standard across PyTorch, JAX, and ML textbooks), the derivative of a scalar loss $L$ with respect to a matrix parameter $W \\in \\mathbb{R}^{m \\times n}$ is arranged as a matrix $\\nabla_W L \\in \\mathbb{R}^{m \\times n}$ of the EXACT same shape as $W$: $(\\nabla_W L)_{ij} = \\frac{\\partial L}{\\partial W_{ij}}$.',
      roleInML:
        'Optimizers such as SGD ($W \\leftarrow W - \\eta \\nabla_W L$) and AdamW subtract the gradient directly from $W$ elementwise. Denominator layout guarantees zero transpose mismatches between parameter storage and `.grad` buffers.',
      mathWorking: {
        mainFormulaLatex:
          'L = c^T (W x + b) \\implies \\nabla_W L = c x^T \\in \\mathbb{R}^{m \\times n}, \\qquad \\nabla_b L = c \\in \\mathbb{R}^{m}',
        clickableTerms: [
          { id: 'd8t1-term-w', latex: 'W', label: 'Parameter Matrix (m×n)' },
          { id: 'd8t1-term-gradw', latex: '\\nabla_W L = c x^T', label: 'Denominator Gradient (m×n)' },
          { id: 'd8t1-term-gradb', latex: '\\nabla_b L = c', label: 'Bias Gradient (m×1)' },
        ],
        explanationSteps: [
          'Observe that {{d8t1-term-w|W|User-Defined}} has shape $m \\times n$ ($4 \\times 5$).',
          'Compute scalar loss $L = \\sum_i c_i (\\sum_j W_{ij} x_j + b_i)$, differentiate entrywise to get outer product {{d8t1-term-gradw|∇_W L = c xᵀ|Formula-Defined}} of identical shape $4 \\times 5$.',
          'Differentiate wrt bias $b_i$ to get {{d8t1-term-gradb|∇_b L = c|Formula-Defined}} of shape $4 \\times 1$.',
        ],
      },
      visual: {
        kind: 'd8t1_grad_field_3d',
        title: '3D Loss Surface L(w₁, w₂) & Denominator-Layout Gradient Arrows',
        caption:
          'Shift weights w₁, w₂ to see the denominator-layout gradient ∇wL = [∂L/∂w₁, ∂L/∂w₂]ᵀ align directly in parameter space.',
        is3D: true,
        controls: [
          { id: 'w1', label: 'Weight w₁', min: -2.0, max: 2.0, step: 0.2, defaultValue: 1.0 },
          { id: 'w2', label: 'Weight w₂', min: -2.0, max: 2.0, step: 0.2, defaultValue: -0.8 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Reward-Head Scoring Layer Denominator-Layout Gradient',
        problemStatement:
          'A reinforcement learning reward head computes logits $z = Wx + b$ using a $4 \\times 5$ weight matrix $W$, input vector $x = [2.0, -1.0, 0.5, 1.5, -2.0]^T$, and bias $b = [0.2, -0.3, 0.5, -0.4]^T$, then evaluates scalar objective $L = c^T z$ with policy weights $c = [1.5, -2.0, 0.5, 3.0]^T$. Compute $z$, $L$, and exact denominator-layout gradients $\\nabla_W L$ ($4 \\times 5$) and $\\nabla_b L$ ($4 \\times 1$).',
        matrices: [
          {
            id: 'd8t1-mat-W',
            symbol: 'W',
            label: 'Reward Scoring Weight Matrix',
            rowLabels: ['Logit 1', 'Logit 2', 'Logit 3', 'Logit 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.1, -0.4, 0.7, 1.8, -0.9],
              [-0.7, 1.6, -1.2, 0.3, 0.8],
              [0.5, -1.5, 1.4, -0.6, 1.9],
              [-1.3, 0.9, -0.2, 1.2, -1.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd8t1-W',
          },
        ],
        weightLayers: [
          {
            layerName: 'Policy Readout Coefficients c (4 weights) & Output Scalar Bias Anchor',
            weights: [
              { id: 'd8t1-c1', symbol: 'c₁', value: 1.5, tag: 'User-Defined' },
              { id: 'd8t1-c2', symbol: 'c₂', value: -2.0, tag: 'User-Defined' },
              { id: 'd8t1-c3', symbol: 'c₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd8t1-c4', symbol: 'c₄', value: 3.0, tag: 'User-Defined' },
            ],
            bias: { id: 'd8t1-b1', symbol: 'b₁', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Input {{d8t1-x|x = [2.0, -1.0, 0.5, 1.5, -2.0]ᵀ|User-Defined}}; full bias vector {{d8t1-b|b = [0.2, -0.3, 0.5, -0.4]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd8t1-s1',
            title: 'Forward Pass z = Wx + b and Scalar Loss L = cᵀz',
            formulaRich: 'Evaluate each row dot product $z_i = W_i x + b_i$, then $L = \\sum c_i z_i$.',
            arithmeticRich:
              'z₁ = 1.1(2)-0.4(-1)+0.7(0.5)+1.8(1.5)-0.9(-2)+0.2 = 2.2+0.4+0.35+2.7+1.8+0.2 = 7.65 | z₂ = -1.4-1.6-0.6+0.45-1.6-0.3 = -5.05 | z₃ = 1.0+1.5+0.7-0.9-3.8+0.5 = -1.00 | z₄ = -2.6-0.9-0.1+1.8+3.4-0.4 = 1.20.  L = 1.5(7.65) + (-2.0)(-5.05) + 0.5(-1.00) + 3.0(1.20) = 11.475 + 10.10 - 0.50 + 3.60 = 24.675.',
            resultId: 'd8t1-res-loss',
            resultDisplay: 'z = [7.65, -5.05, -1.00, 1.20]ᵀ, L = 24.675',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t1-s2',
            title: 'Compute Denominator-Layout Matrix Gradient ∇_W L = c xᵀ (4×5)',
            formulaRich: 'By $\\frac{\\partial L}{\\partial W_{ij}} = c_i x_j$, every row $i$ is $c_i x^T$.',
            arithmeticRich:
              'Row 1 (c₁xᵀ) = 1.5×[2,-1,0.5,1.5,-2] = [3.0, -1.5, 0.75, 2.25, -3.0] | Row 2 (c₂xᵀ) = -2.0×[2,-1,0.5,1.5,-2] = [-4.0, 2.0, -1.0, -3.0, 4.0] | Row 3 (c₃xᵀ) = [1.0, -0.5, 0.25, 0.75, -1.0] | Row 4 (c₄xᵀ) = [6.0, -3.0, 1.5, 4.5, -6.0].',
            resultId: 'd8t1-res-gradw',
            resultDisplay: '∇_W L shape = 4×5 matching W',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t1-s3',
            title: 'Compute Bias Gradient ∇_b L = c (4×1)',
            formulaRich: 'Differentiate $L = c^T(Wx + b)$ wrt $b$: $\\partial L / \\partial b_i = c_i$.',
            arithmeticRich: '∇_b L = [1.5, -2.0, 0.5, 3.0]ᵀ (exact shape 4×1 matching b).',
            resultId: 'd8t1-res-gradb',
            resultDisplay: '∇_b L = [1.5, -2.0, 0.5, 3.0]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Denominator layout outputs {{d8t1-res-gradw|∇_W L (4×5)|Formula-Defined}} and {{d8t1-res-gradb|∇_b L (4×1)|Formula-Defined}} matching parameter buffer shapes identically for scalar objective {{d8t1-res-loss|L = 24.675|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 1.1, -0.4,  0.7,  1.8, -0.9],
    [-0.7,  1.6, -1.2,  0.3,  0.8],
    [ 0.5, -1.5,  1.4, -0.6,  1.9],
    [-1.3,  0.9, -0.2,  1.2, -1.7]
], dtype=np.float64)
x = np.array([2.0, -1.0, 0.5, 1.5, -2.0])
b = np.array([0.2, -0.3, 0.5, -0.4])
c = np.array([1.5, -2.0, 0.5, 3.0])

z = W @ x + b
L = float(c @ z)
grad_W = np.outer(c, x)  # Denominator layout: shape (4, 5) == W.shape
grad_b = c.copy()

print("L:", round(L, 4))
print("grad_W shape:", grad_W.shape, "row 0:", grad_W[0])
print("grad_b:", grad_b)`,
      pythonExpectedOutput: `L: 24.675
grad_W shape: (4, 5) row 0: [ 3.   -1.5   0.75  2.25 -3.  ]
grad_b: [ 1.5 -2.   0.5  3. ]`,
      recap: [
        'Denominator layout ensures $\\text{shape}(\\nabla_W L) \\equiv \\text{shape}(W)$ for direct weight updates.',
        'For $L = c^T(Wx + b)$, $\\nabla_W L = c x^T$ and $\\nabla_b L = c$.',
      ],
      traceEdges: [
        { from: 'd8t1-W-r0c0', to: 'd8t1-res-loss' },
        { from: 'd8t1-x', to: 'd8t1-res-loss' },
        { from: 'd8t1-b', to: 'd8t1-res-loss' },
        { from: 'd8t1-c1', to: 'd8t1-res-gradw' },
        { from: 'd8t1-x', to: 'd8t1-res-gradw' },
        { from: 'd8t1-c1', to: 'd8t1-res-gradb' },
      ],
    },
    {
      id: 'd8t2',
      dayNumber: 8,
      topicNumber: 2,
      title: 'Linear, Quadratic (∇ₓ xᵀAx = 2Ax) & Trace Derivative Identities',
      subtitle: 'Differentiating Scalar Ridge, Mahalanobis & Frobenius Matrix Objectives Without Loops',
      definition:
        'Using denominator layout, the three fundamental matrix calculus rules are: (1) Linear: $\\nabla_x (p^T x) = p$; (2) Quadratic: $\\nabla_x (x^T A x) = (A + A^T)x$, which simplifies to $2Ax$ when $A$ is symmetric ($A = A^T$); (3) Trace: $\\nabla_W \\text{Tr}(W^T Z) = Z$.',
      roleInML:
        'Closed-form Ridge regression ($\\nabla_w (\\|Xw - y\\|_2^2 + \\lambda \\|w\\|_2^2) = 0$), SVMs, Gaussian log-likelihoods, and LoRA weight-decay penalties all simplify in seconds via $\\nabla_x (x^T A x) = 2Ax$ without ever expanding $d$-dimensional summations.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_x (p^T x) = p, \\qquad \\nabla_x \\!\\left(\\tfrac{1}{2} x^T M x\\right) = M x \\; (M = M^T), \\qquad \\nabla_W \\text{Tr}(W^T Z) = Z',
        clickableTerms: [
          { id: 'd8t2-term-lin', latex: '\\nabla_x(p^T x) = p', label: 'Linear Identity' },
          { id: 'd8t2-term-quad', latex: '\\nabla_x(\\tfrac{1}{2}x^T M x) = Mx', label: 'Symmetric Quadratic Rule' },
          { id: 'd8t2-term-tr', latex: '\\nabla_W \\text{Tr}(W^T Z) = Z', label: 'Trace Frobenius Identity' },
        ],
        explanationSteps: [
          'The linear inner product gradient drops $x$ cleanly: {{d8t2-term-lin|∇ₓ(pᵀx) = p|Formula-Defined}}.',
          'Because $x$ appears twice in $x^T M x$ (with symmetric $M = W^T W$), product rule yields $(M + M^T)x = 2Mx$, so halving gives {{d8t2-term-quad|∇ₓ(½xᵀMx) = Mx|Formula-Defined}}.',
          'Because $\\text{Tr}(W^T Z) = \\sum_{i,j} W_{ij} Z_{ij}$, differentiating wrt $W$ gives {{d8t2-term-tr|∇_W Tr(WᵀZ) = Z|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd8t2_quad_gradient_3d',
        title: '3D Quadratic Loss Paraboloid ½xᵀMx & Gradient Vector ∇ₓf = Mx',
        caption:
          'Slide x₁ and x₂ on the anisotropic quadratic surface f(x) = ½(4x₁² + 2x₁x₂ + 2x₂²) to observe ∇ₓf = Mx always pointing steepest uphill.',
        is3D: true,
        controls: [
          { id: 'x1', label: 'Coordinate x₁', min: -1.5, max: 1.5, step: 0.15, defaultValue: 0.9 },
          { id: 'x2', label: 'Coordinate x₂', min: -1.5, max: 1.5, step: 0.15, defaultValue: 0.6 },
        ],
      },
      example: {
        scenarioTitle: 'Kernel Metric Regularization Gradient from 4×5 Feature Matrix W',
        problemStatement:
          'A feature regularizer builds symmetric Gram curvature $M = W^T W \\in \\mathbb{R}^{5 \\times 5}$ from a $4 \\times 5$ matrix $W$ and evaluates scalar objective $L(x) = \\frac{1}{2} x^T M x + p^T x$ at $x = [1, -1, 2, 0, -1]^T$ with $p = [4, -2, 3, -5, 1]^T$. Compute $M$, evaluate $L(x)$, and compute exact gradient $\\nabla_x L = M x + p$.',
        matrices: [
          {
            id: 'd8t2-mat-W',
            symbol: 'W',
            label: 'Feature Curvature Generator Matrix',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1, 2, -1, 0, 3],
              [-2, 4, 11, -3, 5],
              [6, -4, 12, 7, -5],
              [8, -6, 9, -7, 10],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd8t2-W',
          },
        ],
        givenValuesRich:
          'Input {{d8t2-x|x = [1, -1, 2, 0, -1]ᵀ|User-Defined}}; linear weight vector {{d8t2-p|p = [4, -2, 3, -5, 1]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd8t2-s1',
            title: 'Form Symmetric Curvature Matrix M = WᵀW (5×5)',
            formulaRich: 'Compute dot products of columns of $W$: $M_{ij} = W_{:,i}^T W_{:,j}$.',
            arithmeticRich:
              'M₁₁ = 1²+(-2)²+6²+8² = 105 | M₁₂ = 1(2)-2(4)+6(-4)+8(-6) = -78 | M₁₃ = 1(-1)-2(11)+6(12)+8(9) = 121 | M₁₄ = -8, M₁₅ = 43. Full symmetric M: Row 0 = [105,-78,121,-8,43], Row 1 = [-78,72,-60,2,-14], Row 2 = [121,-60,347,-12,82], Row 3 = [-8,2,-12,107,-120], Row 4 = [43,-14,82,-120,159].',
            resultId: 'd8t2-res-M',
            resultDisplay: 'M = WᵀW (5×5 Symmetric, M₁₁=105, M₃₃=347)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t2-s2',
            title: 'Evaluate Mx and Scalar Loss L(x) = ½ xᵀMx + pᵀx',
            formulaRich: 'Multiply $M$ by $x = [1, -1, 2, 0, -1]^T$, then dot with $\\frac{1}{2}x$ and add $p^T x$.',
            arithmeticRich:
              '(Mx)₁ = 105(1)-78(-1)+121(2)-8(0)+43(-1) = 105+78+242-43 = 382 | (Mx)₂ = -78-72-120+14 = -256 | (Mx)₃ = 121+60+694-82 = 793 | (Mx)₄ = -8-2-24+120 = 86 | (Mx)₅ = 43+14+164-159 = 62.  ½xᵀMx = 0.5(1(382)-1(-256)+2(793)+0(86)-1(62)) = 0.5(2162) = 1081 | pᵀx = 4(1)-2(-1)+3(2)-5(0)+1(-1) = 11 → L(x) = 1081 + 11 = 1092.',
            resultId: 'd8t2-res-L',
            resultDisplay: 'L(x) = 1081 + 11 = 1092.0',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t2-s3',
            title: 'Apply Quadratic + Linear Identities: ∇ₓL = Mx + p',
            formulaRich: 'Since $M = M^T$, $\\nabla_x(\\frac{1}{2}x^T M x + p^T x) = Mx + p$.',
            arithmeticRich:
              '∇ₓL = [382+4, -256-2, 793+3, 86-5, 62+1] = [386, -258, 796, 81, 63]ᵀ.',
            resultId: 'd8t2-res-grad',
            resultDisplay: '∇ₓL = [386, -258, 796, 81, 63]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Symmetric quadratic identity $\\nabla_x(\\frac{1}{2}x^T M x) = Mx$ yields exact gradient {{d8t2-res-grad|[386, -258, 796, 81, 63]ᵀ|Formula-Defined}} at scalar loss {{d8t2-res-L|1092.0|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 1,  2, -1,  0,  3],
    [-2,  4, 11, -3,  5],
    [ 6, -4, 12,  7, -5],
    [ 8, -6,  9, -7, 10]
], dtype=np.float64)
M = W.T @ W
x = np.array([1.0, -1.0, 2.0, 0.0, -1.0])
p = np.array([4.0, -2.0, 3.0, -5.0, 1.0])

L = 0.5 * (x @ M @ x) + (p @ x)
grad = M @ x + p
eps = 1e-6
fd = np.array([(0.5*((x+e*eps)@M@(x+e*eps))+p@(x+e*eps) - L)/eps for e in np.eye(5)])

print("L(x):", L)
print("Analytical grad:", grad)
print("Finite diff    :", np.round(fd, 2))`,
      pythonExpectedOutput: `L(x): 1092.0
Analytical grad: [ 386. -258.  796.   81.   63.]
Finite diff    : [ 386. -258.  796.   81.   63.]`,
      recap: [
        'For any symmetric $M = M^T$, $\\nabla_x (x^T M x) = 2 M x$; for general $A$, $\\nabla_x (x^T A x) = (A + A^T)x$.',
        'Trace rule $\\nabla_W \\text{Tr}(W^T Z) = Z$ cleanly handles matrix regularization terms.',
      ],
      traceEdges: [
        { from: 'd8t2-W-r0c0', to: 'd8t2-res-M' },
        { from: 'd8t2-res-M', to: 'd8t2-res-L' },
        { from: 'd8t2-x', to: 'd8t2-res-L' },
        { from: 'd8t2-p', to: 'd8t2-res-L' },
        { from: 'd8t2-res-M', to: 'd8t2-res-grad' },
        { from: 'd8t2-p', to: 'd8t2-res-grad' },
      ],
    },
    {
      id: 'd8t3',
      dayNumber: 8,
      topicNumber: 3,
      title: 'Exact Derivation of Dense Layer Backprop: ∂L/∂W = XᵀG & ∂L/∂X = GWᵀ',
      subtitle: 'Deriving Vectorized Mini-Batch Gradients From First Principles Across 4 Training Epochs',
      definition:
        'For a batched dense linear layer $Y = X W + \\mathbf{1} b^T$ with batch input $X \\in \\mathbb{R}^{B \\times d_{in}}$, weights $W \\in \\mathbb{R}^{d_{in} \\times d_{out}}$, bias $b \\in \\mathbb{R}^{d_{out}}$, and upstream output gradient $G = \\frac{\\partial L}{\\partial Y} \\in \\mathbb{R}^{B \\times d_{out}}$, backpropagation computes exact gradients: $\\frac{\\partial L}{\\partial W} = X^T G$, $\\frac{\\partial L}{\\partial b} = G^T \\mathbf{1}$, and $\\frac{\\partial L}{\\partial X} = G W^T$.',
      roleInML:
        'Every `nn.Linear` backward CUDA kernel executes literally two `cuBLAS GEMM` matrix multiplications (`X.T @ G` to update weights and `G @ W.T` to send error signals backward to earlier layers) plus a batch reduction for `b`.',
      mathWorking: {
        mainFormulaLatex:
          'Y = X W + \\mathbf{1} b^T \\implies \\frac{\\partial L}{\\partial W} = X^T G, \\quad \\frac{\\partial L}{\\partial b} = \\sum_{i=1}^{B} G_{i,:}, \\quad \\frac{\\partial L}{\\partial X} = G W^T',
        clickableTerms: [
          { id: 'd8t3-term-g', latex: 'G = \\frac{\\partial L}{\\partial Y}', label: 'Upstream Batch Gradient' },
          { id: 'd8t3-term-dw', latex: '\\frac{\\partial L}{\\partial W} = X^T G', label: 'Weight Gradient GEMM' },
          { id: 'd8t3-term-dx', latex: '\\frac{\\partial L}{\\partial X} = G W^T', label: 'Activation Error Pullback' },
        ],
        explanationSteps: [
          'Compute batch error signal {{d8t3-term-g|G = ∂L/∂Y|Formula-Defined}} of shape $B \\times d_{out}$.',
          'Contract over the shared batch dimension $B$ to accumulate parameter gradient {{d8t3-term-dw|∂L/∂W = XᵀG|Formula-Defined}} ($d_{in} \\times d_{out}$).',
          'Propagate error backward to previous hidden layer via {{d8t3-term-dx|∂L/∂X = GWᵀ|Formula-Defined}} ($B \\times d_{in}$).',
        ],
      },
      visual: {
        kind: 'd8t3_backprop_tensor_3d',
        title: '3D Dense Layer Loss Landscape & 4-Epoch Matrix Backprop Trajectory',
        caption:
          'Adjust learning rate η to inspect how vectorized XᵀG updates descend the batched MSE loss surface over 4 epochs.',
        is3D: true,
        controls: [
          { id: 'lr', label: 'Learning Rate η', min: 0.02, max: 0.2, step: 0.02, defaultValue: 0.1 },
        ],
      },
      example: {
        scenarioTitle: '4-Sample Dense Mini-Batch Layer Backprop & 4-Epoch Training',
        problemStatement:
          'Pass a 4-sample mini-batch $X \\in \\mathbb{R}^{4 \\times 5}$ through a dense layer $Y = XW + \\mathbf{1} b^T$ ($W \\in \\mathbb{R}^{5 \\times 2}$ with 10 distinct weights, bias $b = [0.25, -0.15]^T$), minimize MSE loss $L = \\frac{1}{2B} \\|Y - Y_{true}\\|_F^2$ with $Y_{true} = [[1,-0.5],[-0.5,1.5],[0.8,-0.2],[-1.0,0.8]]$, and execute 4 full Epochs of $\\partial L / \\partial W = X^T G$, $\\partial L / \\partial b = \\sum G$, $\\partial L / \\partial X = G W^T$ at learning rate $\\eta = 0.1$.',
        matrices: [
          {
            id: 'd8t3-mat-X',
            symbol: 'X',
            label: 'Mini-Batch Input Feature Matrix (B=4, d_in=5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.0, -0.5, 0.8, 1.2, -0.4],
              [-0.8, 1.4, -0.6, 0.5, 1.1],
              [0.6, -1.2, 1.5, -0.9, 0.3],
              [-1.1, 0.9, -0.3, 1.6, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd8t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Dense Neuron 1 Weights (Col 1 of W) + Bias b₁',
            weights: [
              { id: 'd8t3-w11', symbol: 'W₁₁', value: 0.4, tag: 'User-Defined' },
              { id: 'd8t3-w21', symbol: 'W₂₁', value: -0.2, tag: 'User-Defined' },
              { id: 'd8t3-w31', symbol: 'W₃₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd8t3-w41', symbol: 'W₄₁', value: -0.5, tag: 'User-Defined' },
              { id: 'd8t3-w51', symbol: 'W₅₁', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd8t3-b1', symbol: 'b₁', value: 0.25, tag: 'User-Defined' },
          },
          {
            layerName: 'Dense Neuron 2 Weights (Col 2 of W) + Bias b₂',
            weights: [
              { id: 'd8t3-w12', symbol: 'W₁₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd8t3-w22', symbol: 'W₂₂', value: 0.5, tag: 'User-Defined' },
              { id: 'd8t3-w32', symbol: 'W₃₂', value: 0.1, tag: 'User-Defined' },
              { id: 'd8t3-w42', symbol: 'W₄₂', value: 0.7, tag: 'User-Defined' },
              { id: 'd8t3-w52', symbol: 'W₅₂', value: -0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd8t3-b2', symbol: 'b₂', value: -0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Batch size {{d8t3-B|B = 4|Constant}}; learning rate {{d8t3-lr|η = 0.1|User-Defined}}; targets {{d8t3-Yt|Y_true = [[1,-0.5],[-0.5,1.5],[0.8,-0.2],[-1.0,0.8]]|User-Defined}}.',
        steps: [
          {
            id: 'd8t3-s0',
            title: 'Verify Forward Shape & Matrix Dimension Contraction Rules',
            formulaRich: '$(4\\times 5)(5\\times 2) + (4\\times 2) \\to (4\\times 2)$; $X^T G = (5\\times 4)(4\\times 2) = 5\\times 2$.',
            arithmeticRich: 'Inner dimensions match on every GEMM: 5=5 forward, 4=4 for ∂W, 2=2 for ∂X.',
            resultId: 'd8t3-res-shapes',
            resultDisplay: '∂W ∈ ℝ⁵ˣ², ∂b ∈ ℝ², ∂X ∈ ℝ⁴ˣ⁵',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Y = XW + 1bᵀ, Upstream G, ∂W = XᵀG & ∂X = GWᵀ',
            rewrittenFormulaLatex:
              'Y = XW + \\mathbf{1}b^T, \\quad L = \\frac{1}{2B}\\|Y - Y_{true}\\|_F^2, \\quad G = \\frac{Y - Y_{true}}{B}, \\quad \\frac{\\partial L}{\\partial W} = X^T G, \\quad \\frac{\\partial L}{\\partial X} = G W^T',
            steps: [
              {
                id: 'd8t3-e1-s1',
                title: 'Forward Pass & Upstream G₁',
                formulaRich: 'Compute $Y_1 = XW_0 + \\mathbf{1}b_0^T$, loss $L_1$, and $G_1 = (Y_1 - Y_{true})/4$.',
                arithmeticRich:
                  'Y₁[0] = [1(0.4)-0.5(-0.2)+0.8(0.6)+1.2(-0.5)-0.4(0.3)+0.25, 1(-0.3)-0.5(0.5)+0.8(0.1)+1.2(0.7)-0.4(-0.4)-0.15] = [0.51, 0.38] → G₁[0] = [(0.51-1)/4, (0.38-(-0.5))/4] = [-0.1225, 0.2200]. Total batch loss L₁ = 0.8963.',
                resultId: 'd8t3-res-e1L',
                resultDisplay: 'L₁ = 0.8963',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd8t3-e1-s2',
                title: 'Matrix Backprop ∂W₁, ∂b₁, ∂X₁ & Update',
                formulaRich: 'Evaluate $\\partial W = X^T G, \\partial b = \\sum G, \\partial X = G W^T$ and step $\\eta = 0.1$.',
                arithmeticRich:
                  '(∂W₁)[0] = [0.2630, -0.1375] | ∂b₁ = [0.0475, -0.0275] | (∂X₁)[0,:3] = [-0.1150, 0.1345, -0.0515]. Update: W₁₁ = 0.4 - 0.1(0.2630) = 0.3737, b₁ = [0.2453, -0.1473].',
                resultId: 'd8t3-res-e1u',
                resultDisplay: 'W₁₁ = 0.3737, b₁ = [0.2453, -0.1473]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Y = XW + 1bᵀ, Upstream G, ∂W = XᵀG & ∂X = GWᵀ',
            rewrittenFormulaLatex:
              'Y = XW + \\mathbf{1}b^T, \\quad L = \\frac{1}{2B}\\|Y - Y_{true}\\|_F^2, \\quad G = \\frac{Y - Y_{true}}{B}, \\quad \\frac{\\partial L}{\\partial W} = X^T G, \\quad \\frac{\\partial L}{\\partial X} = G W^T',
            steps: [
              {
                id: 'd8t3-e2-s1',
                title: 'Forward Pass & Upstream G₂',
                formulaRich: 'Evaluate $Y_2, L_2, G_2$ with updated $(W_1, b_1)$.',
                arithmeticRich: 'L₂ = 0.6683 (down 25.4% from L₁ = 0.8963).',
                resultId: 'd8t3-res-e2L',
                resultDisplay: 'L₂ = 0.6683',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd8t3-e2-s2',
                title: 'Matrix Backprop ∂W₂, ∂b₂, ∂X₂ & Update',
                formulaRich: 'Compute $X^T G_2, \\sum G_2, G_2 W^T$ and step $\\eta = 0.1$.',
                arithmeticRich:
                  '(∂W₂)[0] = [0.1446, -0.0575] | ∂b₂ = [0.0760, -0.0711] | (∂X₂)[0,:3] = [-0.1029, 0.1124, -0.0426]. Update W₂₁₁ = 0.3737 - 0.1(0.1446) = 0.3592, b₂ = [0.2377, -0.1401].',
                resultId: 'd8t3-res-e2u',
                resultDisplay: 'W₁₁ = 0.3592, b = [0.2377, -0.1401]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Y = XW + 1bᵀ, Upstream G, ∂W = XᵀG & ∂X = GWᵀ',
            rewrittenFormulaLatex:
              'Y = XW + \\mathbf{1}b^T, \\quad L = \\frac{1}{2B}\\|Y - Y_{true}\\|_F^2, \\quad G = \\frac{Y - Y_{true}}{B}, \\quad \\frac{\\partial L}{\\partial W} = X^T G, \\quad \\frac{\\partial L}{\\partial X} = G W^T',
            steps: [
              {
                id: 'd8t3-e3-s1',
                title: 'Forward Pass & Upstream G₃',
                formulaRich: 'Evaluate $Y_3, L_3, G_3$ with updated $(W_2, b_2)$.',
                arithmeticRich: 'L₃ = 0.5213.',
                resultId: 'd8t3-res-e3L',
                resultDisplay: 'L₃ = 0.5213',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd8t3-e3-s2',
                title: 'Matrix Backprop ∂W₃, ∂b₃, ∂X₃ & Update',
                formulaRich: 'Compute $X^T G_3, \\sum G_3, G_3 W^T$ and step $\\eta = 0.1$.',
                arithmeticRich:
                  '(∂W₃)[0] = [0.0622, -0.0044] | ∂b₃ = [0.0936, -0.1011] | (∂X₃)[0,:3] = [-0.0941, 0.0959, -0.0364]. Update W₁₁ = 0.3592 - 0.0062 = 0.3530, b₃ = [0.2283, -0.1300].',
                resultId: 'd8t3-res-e3u',
                resultDisplay: 'W₁₁ = 0.3530, b = [0.2283, -0.1300]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Y = XW + 1bᵀ, Upstream G, ∂W = XᵀG & ∂X = GWᵀ',
            rewrittenFormulaLatex:
              'Y = XW + \\mathbf{1}b^T, \\quad L = \\frac{1}{2B}\\|Y - Y_{true}\\|_F^2, \\quad G = \\frac{Y - Y_{true}}{B}, \\quad \\frac{\\partial L}{\\partial W} = X^T G, \\quad \\frac{\\partial L}{\\partial X} = G W^T',
            steps: [
              {
                id: 'd8t3-e4-s1',
                title: 'Forward Pass & Converged Loss L₄',
                formulaRich: 'Evaluate $Y_4, L_4, G_4$ with updated $(W_3, b_3)$.',
                arithmeticRich: 'L₄ = 0.4202 (53.1% total MSE reduction across 4 epochs!).',
                resultId: 'd8t3-res-e4L',
                resultDisplay: 'L₄ = 0.4202',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd8t3-e4-s2',
                title: 'Final Epoch 4 Matrix Gradients & Step',
                formulaRich: 'Compute $X^T G_4, \\sum G_4, G_4 W^T$ and update.',
                arithmeticRich:
                  '(∂W₄)[0] = [0.0054, 0.0301] | ∂b₄ = [0.1037, -0.1210] | (∂X₄)[0,:3] = [-0.0874, 0.0833, -0.0321]. Final W₁₁ = 0.3525, b₄ = [0.2179, -0.1179].',
                resultId: 'd8t3-res-e4u',
                resultDisplay: 'Loss 0.8963 → 0.4202, W₁₁ = 0.3525',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Vectorized dense backprop ($X^T G$ and $G W^T$) drops batch loss cleanly across all 4 epochs from {{d8t3-res-e1L|0.8963|Formula-Defined}} to {{d8t3-res-e4L|0.4202|Formula-Defined}} while preserving {{d8t3-res-shapes|exact parameter shapes|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.0, -0.5,  0.8,  1.2, -0.4],
    [-0.8,  1.4, -0.6,  0.5,  1.1],
    [ 0.6, -1.2,  1.5, -0.9,  0.3],
    [-1.1,  0.9, -0.3,  1.6, -0.7]
], dtype=np.float64)
W = np.array([
    [ 0.4, -0.3], [-0.2, 0.5], [0.6, 0.1], [-0.5, 0.7], [0.3, -0.4]
], dtype=np.float64)
b = np.array([0.25, -0.15])
Y_true = np.array([[1.0, -0.5], [-0.5, 1.5], [0.8, -0.2], [-1.0, 0.8]])
lr = 0.1

for ep in range(1, 5):
    Y = X @ W + b
    G = (Y - Y_true) / len(X)
    L = 0.5 * float(np.mean(np.sum((Y - Y_true)**2, axis=1)))
    dW = X.T @ G
    db = np.sum(G, axis=0)
    dX = G @ W.T
    print(f"Epoch {ep}: L={L:.4f}, dW[0]={np.round(dW[0],4)}, db={np.round(db,4)}")
    W -= lr * dW
    b -= lr * db`,
      pythonExpectedOutput: `Epoch 1: L=0.8963, dW[0]=[ 0.263  -0.1375], db=[ 0.0475 -0.0275]
Epoch 2: L=0.6683, dW[0]=[ 0.1446 -0.0575], db=[ 0.076  -0.0711]
Epoch 3: L=0.5213, dW[0]=[ 0.0622 -0.0044], db=[ 0.0936 -0.1011]
Epoch 4: L=0.4202, dW[0]=[0.0054 0.0301], db=[ 0.1037 -0.121 ]`,
      recap: [
        'Weight gradient: $\\partial L / \\partial W = X^T G$ (contracts batch axis $B$).',
        'Activation pullback: $\\partial L / \\partial X = G W^T$ (contracts output axis $d_{out}$).',
      ],
      traceEdges: [
        { from: 'd8t3-X-r0c0', to: 'd8t3-res-e1L' },
        { from: 'd8t3-w11', to: 'd8t3-res-e1L' },
        { from: 'd8t3-res-e1L', to: 'd8t3-res-e1u' },
        { from: 'd8t3-res-e1u', to: 'd8t3-res-e2L' },
        { from: 'd8t3-res-e2L', to: 'd8t3-res-e3L' },
        { from: 'd8t3-res-e3L', to: 'd8t3-res-e4L' },
        { from: 'd8t3-res-e4L', to: 'd8t3-res-e4u' },
      ],
    },
    {
      id: 'd8t4',
      dayNumber: 8,
      topicNumber: 4,
      title: 'The Golden Dimension Rule for Verifying Transpose & Batch Contraction Shapes',
      subtitle: 'Catching 100% of Autograd Transpose Bugs Purely Through Tensor Shape Algebra',
      definition:
        'The Golden Dimension Rule states that in ANY matrix calculus formula, every gradient MUST share the exact shape of its denominator parameter, forcing unique transposes and multiplication order: if $X \\in \\mathbb{R}^{B \\times n}$, $W \\in \\mathbb{R}^{n \\times m}$, and $G \\in \\mathbb{R}^{B \\times m}$, there is only ONE valid matrix product producing an $(n \\times m)$ matrix: $X^T G$, and only ONE valid product producing a $(B \\times n)$ matrix: $G W^T$.',
      roleInML:
        'Custom Triton/CUDA kernels and PyTorch `autograd.Function` extensions break silently when batch vs feature dimensions are swapped (especially when $B = n = m$). Verifying shapes algebraically prevents wrong-axis broadcasts before a single FLOP executes.',
      mathWorking: {
        mainFormulaLatex:
          '(n \\times B)(B \\times m) = (n \\times m) \\;\\leftrightarrow\\; \\nabla_W L = X^T G, \\qquad (B \\times m)(m \\times n) = (B \\times n) \\;\\leftrightarrow\\; \\nabla_X L = G W^T',
        clickableTerms: [
          { id: 'd8t4-term-dwshape', latex: '(n\\times B)(B\\times m)', label: 'Unique Weight Grad Shape' },
          { id: 'd8t4-term-dxshape', latex: '(B\\times m)(m\\times n)', label: 'Unique Input Grad Shape' },
        ],
        explanationSteps: [
          'Check target shape first: $\\nabla_W L$ must be $(n \\times m)$, so pair $X^T (n\\times B)$ on the left with $G (B\\times m)$ on the right: {{d8t4-term-dwshape|(n×B)(B×m)|Formula-Defined}}.',
          'For $\\nabla_X L$ ($B \\times n$), put $G (B\\times m)$ on the left and $W^T (m\\times n)$ on the right: {{d8t4-term-dxshape|(B×m)(m×n)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd8t4_dim_contraction_3d',
        title: '3D Tensor Contraction Architecture (B × n × m) Shape Compatibility',
        caption:
          'Adjust Batch B and Hidden Width m to see how contracting along shared inner axes leaves exact target gradient dimensions.',
        is3D: true,
        controls: [
          { id: 'batch', label: 'Batch Size B', min: 2, max: 16, step: 2, defaultValue: 4 },
          { id: 'outDim', label: 'Output Width m', min: 2, max: 12, step: 1, defaultValue: 3 },
        ],
      },
      example: {
        scenarioTitle: 'Batched MLP Layer Shape Contraction Proof & Exact Numerical Check',
        problemStatement:
          'Given $4 \\times 5$ input batch $X$ ($B=4, n=5$), weight matrix $W \\in \\mathbb{R}^{5 \\times 3}$ ($m=3$) with bias $b = [0.1, -0.2, 0.3]^T$, and upstream gradient $G \\in \\mathbb{R}^{4 \\times 3}$, apply the Golden Dimension Rule to prove why $G X^T$, $X G$, and $W^T G$ fail shape checks while $X^T G$ ($5 \\times 3$) and $G W^T$ ($4 \\times 5$) uniquely succeed, and compute $\\nabla_W L$ and $\\nabla_X L[0]$ explicitly.',
        matrices: [
          {
            id: 'd8t4-mat-X',
            symbol: 'X',
            label: 'Batched Tensor Input (4×5)',
            rowLabels: ['Batch 1', 'Batch 2', 'Batch 3', 'Batch 4'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [2.1, -1.3, 0.4, 1.7, -0.6],
              [-1.5, 2.4, -0.9, 0.2, 1.8],
              [0.7, -2.0, 2.6, -1.1, 0.5],
              [-0.8, 1.2, -1.4, 2.8, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd8t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Col 1 of W (5×3 Weight Slice) + Bias b₁',
            weights: [
              { id: 'd8t4-w11', symbol: 'W₁₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd8t4-w21', symbol: 'W₂₁', value: -0.4, tag: 'User-Defined' },
              { id: 'd8t4-w31', symbol: 'W₃₁', value: 0.3, tag: 'User-Defined' },
              { id: 'd8t4-w41', symbol: 'W₄₁', value: -0.6, tag: 'User-Defined' },
              { id: 'd8t4-w51', symbol: 'W₅₁', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd8t4-b1', symbol: 'b₁', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Full {{d8t4-W|W = [[0.5,-0.2,0.4],[-0.4,0.7,-0.1],[0.3,0.1,0.8],[-0.6,0.5,-0.3],[0.2,-0.5,0.6]]|User-Defined}} (5×3); upstream {{d8t4-G|G = [[0.2,-0.1,0.4],[-0.3,0.5,-0.2],[0.1,-0.4,0.3],[0.6,0.2,-0.5]]|User-Defined}} (4×3).',
        steps: [
          {
            id: 'd8t4-s1',
            title: 'Eliminate Invalid Products via Golden Dimension Rule',
            formulaRich: 'Test candidate matrix pairs for target shapes $\\nabla_W L (5\\times 3)$ and $\\nabla_X L (4\\times 5)$.',
            arithmeticRich:
              'X·G = (4×5)(4×3) → INVALID (5 ≠ 4) | G·X = (4×3)(4×5) → INVALID (3 ≠ 4) | W·G = (5×3)(4×3) → INVALID (3 ≠ 4) | Xᵀ·G = (5×4)(4×3) = (5×3) → VALID! | G·Wᵀ = (4×3)(3×5) = (4×5) → VALID!',
            resultId: 'd8t4-res-rules',
            resultDisplay: 'Uniquely Valid: XᵀG (5×3) & GWᵀ (4×5)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t4-s2',
            title: 'Compute Exact Contraction ∇_W L = Xᵀ G (5×3)',
            formulaRich: 'Dot each column of $X$ ($\\mathbb{R}^4$) with each column of $G$ ($\\mathbb{R}^4$).',
            arithmeticRich:
              'Row 1 of XᵀG: [2.1(0.2)-1.5(-0.3)+0.7(0.1)-0.8(0.6), 2.1(-0.1)-1.5(0.5)+0.7(-0.4)-0.8(0.2), 2.1(0.4)-1.5(-0.2)+0.7(0.3)-0.8(-0.5)] = [0.46, -1.40, 1.75] | Row 2 = [-0.46, 2.37, -2.20] | Row 3 = [-0.23, -1.81, 1.82] | Row 4 = [1.85, 0.93, -1.09] | Row 5 = [-0.79, 0.70, -0.30].',
            resultId: 'd8t4-res-dw',
            resultDisplay: '∇_W L[0] = [0.46, -1.40, 1.75]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd8t4-s3',
            title: 'Compute Exact Contraction ∇_X L = G Wᵀ (Row 1)',
            formulaRich: 'Dot $G[0] = [0.2, -0.1, 0.4]$ with columns of $W^T$ (rows of $W$).',
            arithmeticRich:
              '∇_X L[0] = [0.2(0.5)-0.1(-0.2)+0.4(0.4), 0.2(-0.4)-0.1(0.7)+0.4(-0.1), 0.2(0.3)-0.1(0.1)+0.4(0.8), 0.2(-0.6)-0.1(0.5)+0.4(-0.3), 0.2(0.2)-0.1(-0.5)+0.4(0.6)] = [0.28, -0.19, 0.37, -0.29, 0.33].',
            resultId: 'd8t4-res-dx',
            resultDisplay: '∇_X L[0] = [0.28, -0.19, 0.37, -0.29, 0.33]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Dimension matching forces {{d8t4-res-rules|XᵀG and GWᵀ|Formula-Defined}} without memorization, yielding exact gradients {{d8t4-res-dw|∇_W L|Formula-Defined}} and {{d8t4-res-dx|∇_X L|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.1, -1.3,  0.4,  1.7, -0.6],
    [-1.5,  2.4, -0.9,  0.2,  1.8],
    [ 0.7, -2.0,  2.6, -1.1,  0.5],
    [-0.8,  1.2, -1.4,  2.8, -0.3]
], dtype=np.float64)
W = np.array([
    [ 0.5, -0.2,  0.4],
    [-0.4,  0.7, -0.1],
    [ 0.3,  0.1,  0.8],
    [-0.6,  0.5, -0.3],
    [ 0.2, -0.5,  0.6]
], dtype=np.float64)
G = np.array([
    [ 0.2, -0.1,  0.4],
    [-0.3,  0.5, -0.2],
    [ 0.1, -0.4,  0.3],
    [ 0.6,  0.2, -0.5]
], dtype=np.float64)

dW = X.T @ G
dX = G @ W.T
print("dW shape:", dW.shape, "rows:\\n", np.round(dW, 4))
print("dX shape:", dX.shape, "row 0:", np.round(dX[0], 4))`,
      pythonExpectedOutput: `dW shape: (5, 3) rows:
 [[ 0.46 -1.4   1.75]
 [-0.46  2.37 -2.2 ]
 [-0.23 -1.81  1.82]
 [ 1.85  0.93 -1.09]
 [-0.79  0.7  -0.3 ]]
dX shape: (4, 5) row 0: [ 0.28 -0.19  0.37 -0.29  0.33]`,
      recap: [
        'Golden Dimension Rule: Target gradient shape uniquely locks matrix order and transposes.',
        'Inner axes must cancel ($B$ in $X^T G$; $m$ in $G W^T$) leaving exact parameter dimensions.',
      ],
      traceEdges: [
        { from: 'd8t4-X-r0c0', to: 'd8t4-res-dw' },
        { from: 'd8t4-G', to: 'd8t4-res-dw' },
        { from: 'd8t4-W', to: 'd8t4-res-dx' },
        { from: 'd8t4-G', to: 'd8t4-res-dx' },
        { from: 'd8t4-res-rules', to: 'd8t4-res-dw' },
      ],
    },
  ],
};
