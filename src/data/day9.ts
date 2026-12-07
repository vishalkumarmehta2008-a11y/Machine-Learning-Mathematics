import type { DayModule } from '../types/notes';

export const day9Module: DayModule = {
  dayNumber: 9,
  title: 'The Jacobian Matrix & Reverse-Mode Autodiff',
  shortLabel: 'Jacobians & Autodiff',
  mlApplication: 'Automatic Differentiation Engines (PyTorch Autograd & JAX)',
  topics: [
    {
      id: 'd9t1',
      dayNumber: 9,
      topicNumber: 1,
      title: 'Jacobian Matrix (J ∈ ℝᵐˣⁿ) of All First-Order Partial Derivatives',
      subtitle: 'Locally Linearizing Any Vector-Valued Nonlinear Neural Transformation',
      definition:
        'For any differentiable vector function $f: \\mathbb{R}^n \\to \\mathbb{R}^m$, the Jacobian Matrix $J_f(x) \\in \\mathbb{R}^{m \\times n}$ organizes every first-order partial derivative into rows (outputs $i=1\\dots m$) and columns (inputs $j=1\\dots n$): $(J_f)_{ij} = \\frac{\\partial f_i}{\\partial x_j}$.',
      roleInML:
        'Every nonlinear neural network layer ($a = \\phi(Wx + b)$), Normalizing Flow change-of-variables determinant, and physics-informed neural PDE solver computes sensitivity through its Jacobian $J = \\text{diag}(\\phi\'(z)) W$.',
      mathWorking: {
        mainFormulaLatex:
          'z = W x + b, \\quad a_i = z_i^2 \\implies J_a(x) = \\text{diag}(2 z) \\cdot W, \\qquad (J_a)_{ij} = 2 z_i W_{ij}',
        clickableTerms: [
          { id: 'd9t1-term-z', latex: 'z = Wx + b', label: 'Pre-Activation' },
          { id: 'd9t1-term-diag', latex: '\\text{diag}(2z)', label: 'Elementwise Activation Derivative' },
          { id: 'd9t1-term-J', latex: 'J_a(x)', label: '4×5 Jacobian Matrix' },
        ],
        explanationSteps: [
          'Evaluate linear pre-activations {{d9t1-term-z|z = Wx + b|Formula-Defined}}.',
          'Differentiate quadratic activation $a_i = z_i^2$ wrt $z_i$ to get {{d9t1-term-diag|diag(2z)|Formula-Defined}}.',
          'Scale row $i$ of $W$ by $2 z_i$ to populate all 20 entries of {{d9t1-term-J|J_a(x)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd9t1_jacobian_tangent_3d',
        title: '3D Nonlinear Surface & Tangent Plane Approximation f(x₀) + J(x₀)Δx',
        caption:
          'Move anchor point (x₁, x₂) to watch the Jacobian tangent plane pivot smoothly along the curved quadratic manifold.',
        is3D: true,
        controls: [
          { id: 'x1', label: 'Anchor x₁', min: -1.5, max: 1.5, step: 0.15, defaultValue: 0.6 },
          { id: 'x2', label: 'Anchor x₂', min: -1.5, max: 1.5, step: 0.15, defaultValue: -0.6 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Quadratic-Activated Neural Layer Full 4×5 Jacobian Computation',
        problemStatement:
          'A nonlinear layer maps $x = [1.0, 2.0, -1.0, 0.5, 1.0]^T \\in \\mathbb{R}^5$ via $z = Wx + b$ ($4 \\times 5$ weight matrix $W$, bias $b = [0.2, -0.5, 0.3, 0.8]^T$) and quadratic activation $a_i = z_i^2$. Compute $z$, $a$, and the exact $4 \\times 5$ Jacobian $J_a(x)$ across rows 1 and 2 explicitly.',
        matrices: [
          {
            id: 'd9t1-mat-W',
            symbol: 'W',
            label: 'Layer Weight Matrix (4×5)',
            rowLabels: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.5, -0.3, 0.8, 0.2, -0.6],
              [-0.4, 0.9, -0.2, 0.7, 0.1],
              [0.6, -0.7, 1.1, -0.5, 0.4],
              [-0.8, 0.35, -0.1, 1.2, -0.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd9t1-W',
          },
        ],
        weightLayers: [
          {
            layerName: 'Row-1 Weight Slice (Distinct Weights) & Layer Bias b₁',
            weights: [
              { id: 'd9t1-w11', symbol: 'W₁₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd9t1-w12', symbol: 'W₁₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd9t1-w13', symbol: 'W₁₃', value: 0.8, tag: 'User-Defined' },
            ],
            bias: { id: 'd9t1-b1', symbol: 'b₁', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Input {{d9t1-x|x = [1.0, 2.0, -1.0, 0.5, 1.0]ᵀ|User-Defined}}; full bias vector {{d9t1-b|b = [0.2, -0.5, 0.3, 0.8]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd9t1-s1',
            title: 'Compute Pre-Activations z = Wx + b and Outputs aᵢ = zᵢ²',
            formulaRich: 'Multiply each row of $W$ by $x$ and add $b_i$, then square.',
            arithmeticRich:
              'z₁ = 0.5(1)-0.3(2)+0.8(-1)+0.2(0.5)-0.6(1)+0.2 = 0.5-0.6-0.8+0.1-0.6+0.2 = -1.20 → a₁ = (-1.2)² = 1.44 | z₂ = -0.4(1)+0.9(2)-0.2(-1)+0.7(0.5)+0.1(1)-0.5 = 1.55 → a₂ = 2.4025 | z₃ = -1.45 → a₃ = 2.1025 | z₄ = 0.50 → a₄ = 0.25.',
            resultId: 'd9t1-res-z',
            resultDisplay: 'z = [-1.20, 1.55, -1.45, 0.50]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd9t1-s2',
            title: 'Compute Activation Slopes 2zᵢ and Rows 1–2 of 4×5 Jacobian J',
            formulaRich: 'Multiply each row $W_i$ by $2 z_i$ to evaluate $\\partial a_i / \\partial x_j$.',
            arithmeticRich:
              '2z₁ = 2(-1.20) = -2.40 → J[0] = -2.40×[0.5, -0.3, 0.8, 0.2, -0.6] = [-1.20, 0.72, -1.92, -0.48, 1.44] | 2z₂ = 2(1.55) = 3.10 → J[1] = 3.10×[-0.4, 0.9, -0.2, 0.7, 0.1] = [-1.24, 2.79, -0.62, 2.17, 0.31].',
            resultId: 'd9t1-res-J',
            resultDisplay: 'J[0] = [-1.20, 0.72, -1.92, -0.48, 1.44]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pre-activations {{d9t1-res-z|z = [-1.20, 1.55, -1.45, 0.50]ᵀ|Formula-Defined}} scale each row of $W$ directly into the $4 \\times 5$ {{d9t1-res-J|Jacobian J|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 0.5, -0.3,  0.8,  0.2, -0.6],
    [-0.4,  0.9, -0.2,  0.7,  0.1],
    [ 0.6, -0.7,  1.1, -0.5,  0.4],
    [-0.8,  0.35,-0.1,  1.2, -0.9]
], dtype=np.float64)
x = np.array([1.0, 2.0, -1.0, 0.5, 1.0])
b = np.array([0.2, -0.5, 0.3, 0.8])

z = W @ x + b
J = np.diag(2.0 * z) @ W
print("z:", z)
print("J row 0:", np.round(J[0], 4))
print("J row 1:", np.round(J[1], 4))`,
      pythonExpectedOutput: `z: [-1.2   1.55 -1.45  0.5 ]
J row 0: [-1.2   0.72 -1.92 -0.48  1.44]
J row 1: [-1.24  2.79 -0.62  2.17  0.31]`,
      recap: [
        'The Jacobian $J \\in \\mathbb{R}^{m \\times n}$ places outputs along rows and inputs along columns.',
        'For elementwise activations $a = \\phi(Wx + b)$, $J = \\text{diag}(\\phi\'(z)) W$.',
      ],
      traceEdges: [
        { from: 'd9t1-W-r0c0', to: 'd9t1-res-z' },
        { from: 'd9t1-x', to: 'd9t1-res-z' },
        { from: 'd9t1-b1', to: 'd9t1-res-z' },
        { from: 'd9t1-res-z', to: 'd9t1-res-J' },
        { from: 'd9t1-w11', to: 'd9t1-res-J' },
      ],
    },
    {
      id: 'd9t2',
      dayNumber: 9,
      topicNumber: 2,
      title: 'Multivariable Chain Rule as Matrix Multiplication (Jg∘f = Jg · Jf)',
      subtitle: 'Chaining Local Linearizations Across Deep Residual & Feedforward Blocks',
      definition:
        'For composed differentiable functions $x \\xrightarrow{f} u \\xrightarrow{g} y$ where $f: \\mathbb{R}^n \\to \\mathbb{R}^k$ and $g: \\mathbb{R}^k \\to \\mathbb{R}^m$, the multivariable Chain Rule asserts that the total Jacobian is simply the matrix product of individual Jacobians: $J_{g \\circ f}(x) = J_g(f(x)) \\cdot J_f(x) \\in \\mathbb{R}^{m \\times n}$.',
      roleInML:
        'A 96-layer Transformer is a 96-fold function composition $f_{96} \\circ \\dots \\circ f_1$. Its total end-to-end Jacobian is the matrix product $J_{96} J_{95} \\cdots J_1$, which backpropagation evaluates right-to-left or left-to-right.',
      mathWorking: {
        mainFormulaLatex:
          'y = g(f(x)) \\implies J_{g \\circ f}(x) = \\underbrace{J_g(u)}_{m \\times k} \\cdot \\underbrace{J_f(x)}_{k \\times n} \\in \\mathbb{R}^{m \\times n}',
        clickableTerms: [
          { id: 'd9t2-term-jf', latex: 'J_f(x)', label: 'Inner Jacobian (4×5)' },
          { id: 'd9t2-term-jg', latex: 'J_g(u)', label: 'Outer Jacobian (3×4)' },
          { id: 'd9t2-term-jcomp', latex: 'J_{g\\circ f}', label: 'Composed Jacobian (3×5)' },
        ],
        explanationSteps: [
          'Evaluate inner layer Jacobian {{d9t2-term-jf|J_f(x)|Formula-Defined}} ($4 \\times 5$).',
          'Evaluate outer layer Jacobian {{d9t2-term-jg|J_g(u)|Formula-Defined}} ($3 \\times 4$).',
          'Multiply matrices $J_g \\cdot J_f$ to get composed {{d9t2-term-jcomp|J_{g∘f}|Formula-Defined}} ($3 \\times 5$).',
        ],
      },
      visual: {
        kind: 'd9t2_chain_jacobian_3d',
        title: '3D Composition Transformation Jg · Jf Warping Input Coordinate Grid',
        caption:
          'Adjust hidden nonlinearity slope s to observe how multiplying J_g · J_f composes directional stretching and rotation.',
        is3D: true,
        controls: [
          { id: 'slope', label: 'Hidden Slope s', min: 0.3, max: 2.0, step: 0.1, defaultValue: 1.1 },
        ],
      },
      example: {
        scenarioTitle: '2-Layer MLP Composition Chain Rule J_g(u) · J_f(x) Explicit Matrix Product',
        problemStatement:
          'Given $f(x) = (W_1 x + b_1)^2$ mapping $x = [1, -1, 2, 0.5, -1]^T \\in \\mathbb{R}^5$ to $u \\in \\mathbb{R}^4$ (using $4 \\times 5$ matrix $W_1$, $b_1 = [0.3, -0.2, 0.4, 0.1]^T$), followed by linear readout $g(u) = W_2 u$ with $W_2 \\in \\mathbb{R}^{3 \\times 4}$. Compute $J_f(x) \\in \\mathbb{R}^{4 \\times 5}$, $J_g = W_2$, and their exact chain product $J_{g \\circ f} = J_g J_f \\in \\mathbb{R}^{3 \\times 5}$.',
        matrices: [
          {
            id: 'd9t2-mat-W1',
            symbol: 'W₁',
            label: 'Layer 1 Weight Matrix (4×5)',
            rowLabels: ['h₁', 'h₂', 'h₃', 'h₄'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.4, -0.5, 0.7, 0.1, -0.3],
              [-0.2, 0.8, -0.4, 0.6, 0.2],
              [0.9, -0.6, 0.5, -0.7, 0.3],
              [-0.1, 0.25, -0.8, 1.0, -0.45],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd9t2-W1',
          },
        ],
        weightLayers: [
          {
            layerName: 'Readout Row 1 Weights W₂[0] + Layer-1 Bias b₁[0]',
            weights: [
              { id: 'd9t2-w21', symbol: 'W₂,₁₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd9t2-w22', symbol: 'W₂,₁₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd9t2-w23', symbol: 'W₂,₁₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd9t2-w24', symbol: 'W₂,₁₄', value: 0.8, tag: 'User-Defined' },
            ],
            bias: { id: 'd9t2-b1', symbol: 'b₁[0]', value: 0.3, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Input {{d9t2-x|x = [1.0, -1.0, 2.0, 0.5, -1.0]ᵀ|User-Defined}}; full {{d9t2-W2|W₂ = [[0.5,-0.4,0.3,0.8],[-0.6,0.7,-0.2,0.1],[0.2,0.9,-0.5,-0.3]]|User-Defined}}; {{d9t2-bvec|b₁ = [0.3, -0.2, 0.4, 0.1]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd9t2-s1',
            title: 'Evaluate Inner Pre-Activation h = W₁x + b₁ & 4×5 Jacobian J_f',
            formulaRich: 'Compute $h_i$ and scale row $i$ of $W_1$ by $2 h_i$.',
            arithmeticRich:
              'h₁ = 0.4(1)-0.5(-1)+0.7(2)+0.1(0.5)-0.3(-1)+0.3 = 2.95 | h₂ = -1.90 | h₃ = 2.25 | h₄ = -0.90.  2h = [5.9, -3.8, 4.5, -1.8] → J_f[0] = 5.9[0.4,-0.5,0.7,0.1,-0.3] = [2.36,-2.95,4.13,0.59,-1.77] | J_f[1] = [0.76,-3.04,1.52,-2.28,-0.76] | J_f[2] = [4.05,-2.70,2.25,-3.15,1.35] | J_f[3] = [0.18,-0.45,1.44,-1.80,0.81].',
            resultId: 'd9t2-res-jf',
            resultDisplay: 'h = [2.95, -1.90, 2.25, -0.90]ᵀ, J_f ∈ ℝ⁴ˣ⁵',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd9t2-s2',
            title: 'Multiply Composed Jacobian J_{g∘f} = W₂ · J_f (3×5)',
            formulaRich: 'Dot each row of $J_g = W_2$ ($3\\times 4$) with each column of $J_f$ ($4\\times 5$).',
            arithmeticRich:
              'Row 1 col 1: 0.5(2.36)-0.4(0.76)+0.3(4.05)+0.8(0.18) = 1.18-0.304+1.215+0.144 = 2.235 | Full Row 1: [2.235, -1.429, 3.284, -1.178, 0.472] | Row 2: [-1.676, 0.137, -1.720, -1.500, 0.341] | Row 3: [-0.923, -1.841, 0.637, 0.181, -1.956].',
            resultId: 'd9t2-res-jcomp',
            resultDisplay: 'J_{g∘f}[0] = [2.235, -1.429, 3.284, -1.178, 0.472]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Multivariable chain rule multiplies local layer {{d9t2-res-jf|J_f (4×5)|Formula-Defined}} by readout $W_2$ ($3\\times 4$) into the exact composite {{d9t2-res-jcomp|J_{g∘f} (3×5)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W1 = np.array([
    [ 0.4, -0.5,  0.7, 0.1, -0.3 ],
    [-0.2,  0.8, -0.4, 0.6,  0.2 ],
    [ 0.9, -0.6,  0.5,-0.7,  0.3 ],
    [-0.1,  0.25,-0.8, 1.0, -0.45]
], dtype=np.float64)
b1 = np.array([0.3, -0.2, 0.4, 0.1])
W2 = np.array([
    [ 0.5, -0.4,  0.3,  0.8],
    [-0.6,  0.7, -0.2,  0.1],
    [ 0.2,  0.9, -0.5, -0.3]
], dtype=np.float64)
x = np.array([1.0, -1.0, 2.0, 0.5, -1.0])

h = W1 @ x + b1
Jf = np.diag(2.0 * h) @ W1
Jcomp = W2 @ Jf
print("h:", np.round(h, 4))
print("J_comp:\\n", np.round(Jcomp, 4))`,
      pythonExpectedOutput: `h: [ 2.95 -1.9   2.25 -0.9 ]
J_comp:
 [[ 2.235 -1.429  3.284 -1.178  0.472]
 [-1.676  0.137 -1.72  -1.5    0.341]
 [-0.923 -1.841  0.637  0.181 -1.956]]`,
      recap: [
        'Chain rule turns composite differentiation into simple matrix multiplication $J_{g \\circ f} = J_g J_f$.',
        'Never materialize intermediate Jacobians explicitly when only vector products ($Jv$ or $v^T J$) are needed.',
      ],
      traceEdges: [
        { from: 'd9t2-W1-r0c0', to: 'd9t2-res-jf' },
        { from: 'd9t2-x', to: 'd9t2-res-jf' },
        { from: 'd9t2-b1', to: 'd9t2-res-jf' },
        { from: 'd9t2-res-jf', to: 'd9t2-res-jcomp' },
        { from: 'd9t2-W2', to: 'd9t2-res-jcomp' },
      ],
    },
    {
      id: 'd9t3',
      dayNumber: 9,
      topicNumber: 3,
      title: 'Forward-Mode AD (Jacobian-Vector Product: Jv) vs. Reverse-Mode AD (VJP: vᵀJ)',
      subtitle: 'Dual Tangent Pushforward and Adjoint Pullback Operators Without Building Full J',
      definition:
        'Forward-Mode Automatic Differentiation computes the Jacobian-Vector Product (JVP) $\\dot{y} = J v \\in \\mathbb{R}^m$ in a single forward pass alongside primal values for any input tangent $v \\in \\mathbb{R}^n$. Reverse-Mode AD computes the Vector-Jacobian Product (VJP) $\\bar{x}^T = u^T J \\in \\mathbb{R}^n$ backward for any output cotangent $u \\in \\mathbb{R}^m$. Both satisfy the adjoint identity $u^T (Jv) = (u^T J) v$.',
      roleInML:
        'PyTorch (`torch.autograd` / `torch.func.vjp`) defaults to VJP because neural networks have scalar losses ($m=1$), while `torch.func.jvp` powers Hessian-vector products (Pearlmutter trick) and differential privacy Jacobian norms.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{JVP (Forward): } \\dot{y} = J v, \\qquad \\text{VJP (Reverse): } \\bar{x} = J^T u = (u^T J)^T, \\qquad u^T (Jv) \\equiv (u^T J) v',
        clickableTerms: [
          { id: 'd9t3-term-jvp', latex: 'J v', label: 'Forward-Mode JVP' },
          { id: 'd9t3-term-vjp', latex: 'u^T J', label: 'Reverse-Mode VJP' },
          { id: 'd9t3-term-adj', latex: 'u^T(Jv)=(u^TJ)v', label: 'Adjoint Identity' },
        ],
        explanationSteps: [
          'Push input perturbation $v \\in \\mathbb{R}^5$ forward through $J$ without storing graph intermediates: {{d9t3-term-jvp|Jv|Formula-Defined}} ($\\in \\mathbb{R}^4$).',
          'Pull output sensitivity $u \\in \\mathbb{R}^4$ backward through $J^T$: {{d9t3-term-vjp|uᵀJ|Formula-Defined}} ($\\in \\mathbb{R}^5$).',
          'Verify {{d9t3-term-adj|uᵀ(Jv) = (uᵀJ)v|Formula-Defined}} to prove exact duality.',
        ],
      },
      visual: {
        kind: 'd9t3_jvp_vjp_3d',
        title: '3D Dual JVP Output Directional Derivative Jv vs. Input Perturbation v',
        caption:
          'Rotate input tangent angle θ on vector v to observe real-time JVP pushforward Jv in output space.',
        is3D: true,
        controls: [
          { id: 'angle', label: 'Input Tangent Angle θ', min: 0, max: 180, step: 10, defaultValue: 30, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: '4×5 Smooth Residual Layer JVP vs. VJP & Exact Adjoint Duality Check',
        problemStatement:
          'Given $y = Wx + \\frac{1}{2}(Wx)^2$ on a $4 \\times 5$ matrix $W$ at $x = [1, 0, -1, 2, 1]^T$, evaluate $z = Wx$ and Jacobian $J = \\text{diag}(1 + z) W$. Compute Forward-Mode JVP $Jv$ for input tangent $v = [1, -1, 0.5, 0.5, -1]^T$, Reverse-Mode VJP $u^T J$ for output cotangent $u = [2, -1, 1.5, 0.5]^T$, and verify $u^T (Jv) = (u^T J) v = 4.6413$!',
        matrices: [
          {
            id: 'd9t3-mat-W',
            symbol: 'W',
            label: 'Residual Block Weight Matrix (4×5)',
            rowLabels: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.3, -0.2, 0.6, 0.4, -0.5],
              [-0.1, 0.7, -0.3, 0.5, 0.2],
              [0.8, -0.4, 0.9, -0.6, 0.1],
              [-0.7, 0.25, -0.15, 1.1, -0.35],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd9t3-W',
          },
        ],
        givenValuesRich:
          'Input {{d9t3-x|x = [1, 0, -1, 2, 1]ᵀ|User-Defined}}; tangent seed {{d9t3-v|v = [1, -1, 0.5, 0.5, -1]ᵀ|User-Defined}}; cotangent seed {{d9t3-u|u = [2, -1, 1.5, 0.5]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd9t3-s1',
            title: 'Forward Pass z = Wx & JVP (Jv = diag(1 + z)(W v))',
            formulaRich: 'Note we compute $Jv$ directly in $O(mn)$ without storing $J$ explicitly: $W v$ scaled by $(1+z)$!',
            arithmeticRich:
              'z = Wx = [0.3-0.6+0.8-0.5, -0.1+0.3+1.0+0.2, 0.8-0.9-1.2+0.1, -0.7+0.15+2.2-0.35] = [0.0, 1.4, -1.2, 1.3] → 1+z = [1.0, 2.4, -0.2, 2.3].  Wv = [1.5, -0.9, 1.25, -0.125] → Jv = (1+z) ⊙ (Wv) = [1.0(1.5), 2.4(-0.9), -0.2(1.25), 2.3(-0.125)] = [1.50, -2.16, -0.25, -0.2875]ᵀ.',
            resultId: 'd9t3-res-jvp',
            resultDisplay: 'Jv = [1.50, -2.16, -0.25, -0.2875]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd9t3-s2',
            title: 'Reverse-Mode VJP: uᵀJ = ((1+z) ⊙ u)ᵀ W',
            formulaRich: 'Pull cotangent $u$ back through elementwise slope $(1+z)$, then multiply by $W$.',
            arithmeticRich:
              's = (1+z) ⊙ u = [1.0(2), 2.4(-1), -0.2(1.5), 2.3(0.5)] = [2.0, -2.4, -0.3, 1.15].  uᵀJ = Wᵀ s: j=1: 2(0.3)-2.4(-0.1)-0.3(0.8)+1.15(-0.7) = -0.2050 | j=2: -1.6725 | j=3: 1.4775 | j=4: 1.0450 | j=5: -1.9125.',
            resultId: 'd9t3-res-vjp',
            resultDisplay: 'uᵀJ = [-0.205, -1.6725, 1.4775, 1.045, -1.9125]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd9t3-s3',
            title: 'Verify Exact Adjoint Identity uᵀ(Jv) = (uᵀJ)v',
            formulaRich: 'Compare scalar dot products from both modes.',
            arithmeticRich:
              'uᵀ(Jv) = 2(1.50) - 1(-2.16) + 1.5(-0.25) + 0.5(-0.2875) = 3.00 + 2.16 - 0.375 - 0.14375 = 4.64125 | (uᵀJ)v = -0.205(1) - 1.6725(-1) + 1.4775(0.5) + 1.045(0.5) - 1.9125(-1) = -0.205 + 1.6725 + 0.73875 + 0.5225 + 1.9125 = 4.64125.',
            resultId: 'd9t3-res-adj',
            resultDisplay: 'uᵀ(Jv) = (uᵀJ)v = 4.64125 (Exact)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Forward-mode {{d9t3-res-jvp|JVP|Formula-Defined}} and Reverse-mode {{d9t3-res-vjp|VJP|Formula-Defined}} evaluate orthogonal passes yet satisfy the exact adjoint duality {{d9t3-res-adj|4.64125|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 0.3, -0.2,  0.6,  0.4, -0.5 ],
    [-0.1,  0.7, -0.3,  0.5,  0.2 ],
    [ 0.8, -0.4,  0.9, -0.6,  0.1 ],
    [-0.7,  0.25,-0.15, 1.1, -0.35]
], dtype=np.float64)
x = np.array([1.0, 0.0, -1.0, 2.0, 1.0])
v = np.array([1.0, -1.0, 0.5, 0.5, -1.0])
u = np.array([2.0, -1.0, 1.5, 0.5])

z = W @ x
slope = 1.0 + z
jvp = slope * (W @ v)
vjp = W.T @ (slope * u)

print("JVP:", np.round(jvp, 4))
print("VJP:", np.round(vjp, 4))
print("u^T (Jv):", round(float(u @ jvp), 5), "(u^T J) v:", round(float(vjp @ v), 5))`,
      pythonExpectedOutput: `JVP: [ 1.5    -2.16   -0.25   -0.2875]
VJP: [-0.205  -1.6725  1.4775  1.045  -1.9125]
u^T (Jv): 4.64125 (u^T J) v: 4.64125`,
      recap: [
        'JVP ($Jv$) propagates input tangents forward; VJP ($u^T J$) propagates output cotangents backward.',
        'Both share the fundamental adjoint symmetry $u^T (Jv) = (u^T J) v$.',
      ],
      traceEdges: [
        { from: 'd9t3-W-r0c0', to: 'd9t3-res-jvp' },
        { from: 'd9t3-v', to: 'd9t3-res-jvp' },
        { from: 'd9t3-u', to: 'd9t3-res-vjp' },
        { from: 'd9t3-res-jvp', to: 'd9t3-res-adj' },
        { from: 'd9t3-res-vjp', to: 'd9t3-res-adj' },
      ],
    },
    {
      id: 'd9t4',
      dayNumber: 9,
      topicNumber: 4,
      title: 'Why Reverse-Mode Computes Gradients for 1B+ Parameters in O(1) Backward Pass',
      subtitle: 'Asymmetric Pass Complexity (m = 1 Scalar Loss vs. n = 10⁹ Weights) Over 4 Training Epochs',
      definition:
        'Evaluating the full $m \\times n$ Jacobian via Forward-Mode JVP requires $n$ separate passes (one standard basis tangent $e_1 \\dots e_n$ per input parameter), costing $O(n)$ forward sweeps. Evaluating via Reverse-Mode VJP requires $m$ backward passes (one basis cotangent $e_1 \\dots e_m$ per output). Because deep neural training optimizes a SCALAR loss ($m = 1$), Reverse-Mode obtains ALL $n = 10^9+$ parameter gradients in ONE ($O(1)$) backward pass.',
      roleInML:
        'Without Reverse-Mode Autodiff, training LLaMA-7B ($n = 7 \\times 10^9$) would require 7 billion separate forward passes for a single SGD step instead of 1 backward sweep—a $7\\,000\\,000\\,000\\times$ speedup!',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Forward Passes} = n \\; (\\text{params}), \\qquad \\text{Reverse Passes} = m = 1 \\; (\\text{scalar loss } L), \\qquad u = [1]^T \\implies \\nabla_\\theta L = 1 \\cdot J_L(\\theta)',
        clickableTerms: [
          { id: 'd9t4-term-n', latex: 'n \\text{ params}', label: 'Forward-Mode Cost O(n)' },
          { id: 'd9t4-term-m1', latex: 'm = 1', label: 'Reverse-Mode Cost O(1)' },
          { id: 'd9t4-term-vjp', latex: '1 \\cdot J_L(\\theta)', label: 'Single Seeded VJP' },
        ],
        explanationSteps: [
          'Forward-mode scales linearly in parameter count {{d9t4-term-n|n params|User-Defined}} (impossible when $n \\sim 10^9$).',
          'Because scalar loss $L$ has output dimension {{d9t4-term-m1|m = 1|Constant}}, initializing cotangent $u = 1$ triggers one single backward pass.',
          'The single VJP sweep {{d9t4-term-vjp|1 · J_L(θ)|Formula-Defined}} returns all $n$ weight and bias gradients simultaneously.',
        ],
      },
      visual: {
        kind: 'd9t4_autodiff_complexity_3d',
        title: '3D Pass Complexity Ratio: Forward O(n) vs. Reverse O(m = 1)',
        caption:
          'Sweep Parameter Count log₁₀(n) up to 1B+ (10⁹) to witness the 9-order-of-magnitude gap favoring Reverse-Mode AD.',
        is3D: true,
        controls: [
          { id: 'logN', label: 'Parameter Scale log₁₀(n)', min: 2, max: 10, step: 1, defaultValue: 9 },
        ],
      },
      example: {
        scenarioTitle: 'O(1) Backward Pass Complexity Proof & 4-Epoch VJP Training',
        problemStatement:
          'A scalar-loss predictor $L(w, b) = \\frac{1}{2}\\|Xw + b\\mathbf{1} - y_{true}\\|_2^2$ uses a $4 \\times 5$ batch $X$, 5 distinct weights $w = [0.5, -0.3, 0.4, -0.2, 0.6]^T$, 1 bias $b = 0.15$ ($n = 6$ total parameters), and targets $y_{true} = [1.2, -0.8, 0.9, -1.1]^T$. Show why Forward-Mode requires 6 passes while Reverse-Mode VJP seeded at $u = 1.0$ solves all 6 gradients in 1 pass, and update $(w, b)$ over 4 Epochs at $\\eta = 0.08$.',
        matrices: [
          {
            id: 'd9t4-mat-X',
            symbol: 'X',
            label: '4×5 Feature Batch Matrix',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [0.9, -0.4, 0.6, 1.1, -0.2],
              [-0.7, 1.3, -0.5, 0.4, 0.8],
              [0.5, -1.1, 1.2, -0.8, 0.3],
              [-0.6, 0.7, -0.3, 1.4, -0.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd9t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Trainable Parameter Vector w (5 distinct weights) + Bias b',
            weights: [
              { id: 'd9t4-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd9t4-w2', symbol: 'w₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd9t4-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd9t4-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd9t4-w5', symbol: 'w₅', value: 0.6, tag: 'User-Defined' },
            ],
            bias: { id: 'd9t4-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d9t4-yt|y_true = [1.2, -0.8, 0.9, -1.1]ᵀ|User-Defined}}; learning rate {{d9t4-lr|η = 0.08|User-Defined}}; reverse seed {{d9t4-seed|u = ∂L/∂L = 1.0|Constant}}.',
        steps: [
          {
            id: 'd9t4-s0',
            title: 'Contrast Pass Count: 6 Forward-Mode Sweeps vs. 1 Reverse VJP Sweep',
            formulaRich: 'Forward-mode computes $\\partial L/\\partial \\theta_k$ one parameter at a time; Reverse-mode runs 1 pass seeded by $u = 1.0$.',
            arithmeticRich:
              'Toy speedup (n=6, m=1): 6× fewer sweeps | Frontier LLM (n = 1,000,000,000, m = 1): 1,000,000,000 forward sweeps vs 1 backward sweep!',
            resultId: 'd9t4-res-passes',
            resultDisplay: '1 Reverse Pass (10⁹× Speedup at 1B Params)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Loss, Single Seeded VJP (u = 1) & SGD Update',
            rewrittenFormulaLatex:
              '\\hat{y} = Xw + b\\mathbf{1}, \\quad e = \\hat{y} - y_{true}, \\quad L = \\tfrac{1}{2}\\|e\\|_2^2, \\quad g_w = X^T(1\\cdot e), \\quad g_b = \\mathbf{1}^T(1\\cdot e), \\quad \\theta \\leftarrow \\theta - \\eta g_\\theta',
            steps: [
              {
                id: 'd9t4-e1-s1',
                title: 'Forward Pass & VJP Pullback (Epoch 1)',
                formulaRich: 'Compute $\\hat{y}$, $e$, scalar loss $L_1$, and single-sweep gradients $g_w, g_b$.',
                arithmeticRich:
                  'ŷ = [0.62, -0.44, 1.56, -1.30] → e = [-0.58, 0.36, 0.66, -0.20] → L₁ = 0.5(0.3364+0.1296+0.4356+0.0400) = 0.4835.  Single VJP: g_w[:3] = [-0.3640, -0.0900, 0.2870], g_b = 0.2800. Update b₁ = 0.15 - 0.08(0.28) = 0.1276.',
                resultId: 'd9t4-res-e1',
                resultDisplay: 'L₁ = 0.4835, b₁ = 0.1276',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Loss, Single Seeded VJP (u = 1) & SGD Update',
            rewrittenFormulaLatex:
              '\\hat{y} = Xw + b\\mathbf{1}, \\quad e = \\hat{y} - y_{true}, \\quad L = \\tfrac{1}{2}\\|e\\|_2^2, \\quad g_w = X^T(1\\cdot e), \\quad g_b = \\mathbf{1}^T(1\\cdot e), \\quad \\theta \\leftarrow \\theta - \\eta g_\\theta',
            steps: [
              {
                id: 'd9t4-e2-s1',
                title: 'Forward Pass & VJP Pullback (Epoch 2)',
                formulaRich: 'Compute $L_2, g_w, g_b$ in one backward sweep.',
                arithmeticRich:
                  'L₂ = 0.3083 | g_w[:3] = [-0.4158, 0.1019, 0.1457] | g_b = 0.3880 → b₂ = 0.1276 - 0.08(0.3880) = 0.0966.',
                resultId: 'd9t4-res-e2',
                resultDisplay: 'L₂ = 0.3083, b₂ = 0.0966',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Loss, Single Seeded VJP (u = 1) & SGD Update',
            rewrittenFormulaLatex:
              '\\hat{y} = Xw + b\\mathbf{1}, \\quad e = \\hat{y} - y_{true}, \\quad L = \\tfrac{1}{2}\\|e\\|_2^2, \\quad g_w = X^T(1\\cdot e), \\quad g_b = \\mathbf{1}^T(1\\cdot e), \\quad \\theta \\leftarrow \\theta - \\eta g_\\theta',
            steps: [
              {
                id: 'd9t4-e3-s1',
                title: 'Forward Pass & VJP Pullback (Epoch 3)',
                formulaRich: 'Compute $L_3, g_w, g_b$ in one backward sweep.',
                arithmeticRich:
                  'L₃ = 0.2139 | g_w[:3] = [-0.3884, 0.1288, 0.1007] | g_b = 0.3867 → b₃ = 0.0966 - 0.08(0.3867) = 0.0656.',
                resultId: 'd9t4-res-e3',
                resultDisplay: 'L₃ = 0.2139, b₃ = 0.0656',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Loss, Single Seeded VJP (u = 1) & Final Update',
            rewrittenFormulaLatex:
              '\\hat{y} = Xw + b\\mathbf{1}, \\quad e = \\hat{y} - y_{true}, \\quad L = \\tfrac{1}{2}\\|e\\|_2^2, \\quad g_w = X^T(1\\cdot e), \\quad g_b = \\mathbf{1}^T(1\\cdot e), \\quad \\theta \\leftarrow \\theta - \\eta g_\\theta',
            steps: [
              {
                id: 'd9t4-e4-s1',
                title: 'Forward Pass & Converged Loss L₄',
                formulaRich: 'Compute $L_4, g_w, g_b$ in one backward sweep.',
                arithmeticRich:
                  'L₄ = 0.1548 (68.0% total loss reduction in just 4 single-sweep backward steps!) | g_w[:3] = [-0.3453, 0.1105, 0.0836] | g_b = 0.3492 → b₄ = 0.0656 - 0.08(0.3492) = 0.0377.',
                resultId: 'd9t4-res-e4',
                resultDisplay: 'L₄ = 0.1548, b₄ = 0.0377',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Reverse-mode AD needs just {{d9t4-res-passes|1 backward pass|Formula-Defined}} regardless of whether $n = 6$ or $n = 10^9$, steadily reducing loss from {{d9t4-res-e1|0.4835|Formula-Defined}} to {{d9t4-res-e4|0.1548|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 0.9, -0.4,  0.6,  1.1, -0.2],
    [-0.7,  1.3, -0.5,  0.4,  0.8],
    [ 0.5, -1.1,  1.2, -0.8,  0.3],
    [-0.6,  0.7, -0.3,  1.4, -0.9]
], dtype=np.float64)
w = np.array([0.5, -0.3, 0.4, -0.2, 0.6])
b = 0.15
y_true = np.array([1.2, -0.8, 0.9, -1.1])
lr = 0.08

for ep in range(1, 5):
    err = (X @ w + b) - y_true
    loss = 0.5 * float(np.dot(err, err))
    gw = X.T @ err   # Single VJP pass yields all 5 weights!
    gb = float(np.sum(err))
    print(f"Epoch {ep}: Loss={loss:.4f}, b={b:.4f}, gw[:3]={np.round(gw[:3],4)}")
    w -= lr * gw
    b -= lr * gb`,
      pythonExpectedOutput: `Epoch 1: Loss=0.4835, b=0.1500, gw[:3]=[-0.364 -0.09   0.287]
Epoch 2: Loss=0.3083, b=0.1276, gw[:3]=[-0.4158  0.1019  0.1457]
Epoch 3: Loss=0.2139, b=0.0966, gw[:3]=[-0.3884  0.1288  0.1007]
Epoch 4: Loss=0.1548, b=0.0656, gw[:3]=[-0.3453  0.1105  0.0836]`,
      recap: [
        'Scalar loss ($m=1$) means Reverse-Mode VJP computes $10^9+$ parameter gradients in $O(1)$ backward pass.',
        'Forward-Mode JVP requires $O(n)$ sweeps, reserved for cases with more outputs than inputs ($m \\gg n$).',
      ],
      traceEdges: [
        { from: 'd9t4-X-r0c0', to: 'd9t4-res-e1' },
        { from: 'd9t4-w1', to: 'd9t4-res-e1' },
        { from: 'd9t4-seed', to: 'd9t4-res-passes' },
        { from: 'd9t4-res-e1', to: 'd9t4-res-e2' },
        { from: 'd9t4-res-e2', to: 'd9t4-res-e3' },
        { from: 'd9t4-res-e3', to: 'd9t4-res-e4' },
      ],
    },
  ],
};
