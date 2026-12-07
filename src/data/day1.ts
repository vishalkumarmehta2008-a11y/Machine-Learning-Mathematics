import type { DayModule } from '../types/notes';

export const day1Module: DayModule = {
  dayNumber: 1,
  title: 'Vector Spaces, Lp Norms & RMSNorm',
  shortLabel: 'Norms & RMSNorm',
  mlApplication: 'Embedding Normalization & Residual Stream Stability in LLMs',
  topics: [
    {
      id: 'd1t1',
      dayNumber: 1,
      topicNumber: 1,
      title: 'Vector Spaces & Token Embeddings in ℝᵈ',
      subtitle: 'Direction = Semantics, Magnitude = Signal Strength in Transformer Embedding Spaces',
      definition:
        'A real vector space $\\mathbb{R}^d$ is a collection of $d$-dimensional ordered tuples closed under vector addition ($u + v$) and scalar multiplication ($\\alpha v$). In Large Language Models, each vocabulary token is mapped to a continuous vector $e \\in \\mathbb{R}^d$ whose orientation (direction) encodes semantic meaning and whose Euclidean length (magnitude) encodes signal confidence or token frequency energy.',
      roleInML:
        'Transformers represent subword tokens, hidden residual streams, and semantic search queries as points in $\\mathbb{R}^d$ (for example, $d = 4096$ in LLaMA-3). Vector addition composes concepts (e.g., $\\text{king} - \\text{man} + \\text{woman}$), scalar multiplication modulates activation gain, and cosine similarity measures semantic relatedness independently of signal magnitude.',
      mathWorking: {
        mainFormulaLatex:
          '\\cos(\\theta) = \\frac{e_1^T e_2}{\\|e_1\\|_2 \\|e_2\\|_2}, \\quad z = w^T e_1 + b',
        clickableTerms: [
          { id: 'd1t1-term-e1', latex: 'e_1', label: 'Token Embedding 1' },
          { id: 'd1t1-term-e2', latex: 'e_2', label: 'Token Embedding 2' },
          { id: 'd1t1-term-w', latex: 'w', label: 'Projection Weights' },
          { id: 'd1t1-term-b', latex: 'b', label: 'Layer Bias' },
          { id: 'd1t1-term-cos', latex: '\\cos(\\theta)', label: 'Semantic Alignment' },
        ],
        explanationSteps: [
          'Take two token embeddings {{d1t1-term-e1|e₁|User-Defined}} and {{d1t1-term-e2|e₂|User-Defined}} inside the vector space $\\mathbb{R}^5$.',
          'Linear composition creates a new valid vector in $\\mathbb{R}^5$ via $v_{\\text{mix}} = c_1 e_1 + c_2 e_2$ because $\\mathbb{R}^5$ is closed under linear combinations.',
          'A dense semantic probe computes $z = w^T e_1 + b$ using distinct layer weights {{d1t1-term-w|w|User-Defined}} and scalar bias {{d1t1-term-b|b|User-Defined}}.',
          'Dividing the inner product $e_1^T e_2$ by the product of norms $\\|e_1\\|_2 \\|e_2\\|_2$ yields {{d1t1-term-cos|cos(θ)|Formula-Defined}}, isolating pure semantic direction from signal magnitude.',
        ],
      },
      visual: {
        kind: 'd1t1_embeddings_3d',
        title: '3D Token Embedding Direction vs. Magnitude Scaling',
        caption:
          'Scaling embedding e₁ by α changes its length (signal strength) while leaving cos(α·e₁, e₂) invariant. Adjust the angle slider to alter semantic alignment.',
        is3D: true,
        controls: [
          { id: 'alpha', label: 'Signal Scale α', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.8 },
          { id: 'angle', label: 'Semantic Angle θ', min: 5, max: 140, step: 5, defaultValue: 35, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Transformer Vocabulary Embedding Composition & Semantic Cosine Audit',
        problemStatement:
          'A multilingual LLM encoder stores 4 subword embeddings in a 5-dimensional subspace ($E \\in \\mathbb{R}^{4 \\times 5}$). We compose a contextual query vector $v_{\\text{mix}} = 2 e_1 - 0.5 e_2$, pass token $e_1$ through a linear sentiment probe $z = w^T e_1 + b$, and verify semantic alignment $\\cos(\\theta)$ between $e_1$ ("neural") and $e_2$ ("network").',
        matrices: [
          {
            id: 'd1t1-mat-E',
            symbol: 'E',
            label: 'Subword Token Embedding Table',
            rowLabels: ['e₁ (neural)', 'e₂ (network)', 'e₃ (banana)', 'e₄ (orbit)'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.2, -0.8, 2.4, 0.5, -1.6],
              [1.5, -1.1, 2.7, 0.9, -1.9],
              [-2.1, 1.8, -0.3, 3.1, 0.7],
              [2.9, -2.5, 1.4, -1.3, 2.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd1t1-E',
          },
        ],
        weightLayers: [
          {
            layerName: 'Linear Sentiment Probe Layer (5 weights, all unique + 1 bias)',
            weights: [
              { id: 'd1t1-w0', symbol: 'w₁', value: 1.4, tag: 'User-Defined' },
              { id: 'd1t1-w1', symbol: 'w₂', value: -0.9, tag: 'User-Defined' },
              { id: 'd1t1-w2', symbol: 'w₃', value: 2.1, tag: 'User-Defined' },
              { id: 'd1t1-w3', symbol: 'w₄', value: -1.3, tag: 'User-Defined' },
              { id: 'd1t1-w4', symbol: 'w₅', value: 0.7, tag: 'User-Defined' },
            ],
            bias: { id: 'd1t1-b', symbol: 'b', value: 0.35, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Composition scalars: {{d1t1-c1|c₁ = 2|User-Defined}}, {{d1t1-c2|c₂ = -0.5|User-Defined}}. Dimension count {{d1t1-d|d = 5|Constant}}.',
        steps: [
          {
            id: 'd1t1-s1',
            title: 'Linear Combination v_mix = 2·e₁ - 0.5·e₂',
            formulaRich: 'Apply closure under scalar multiplication and addition coordinate-by-coordinate.',
            arithmeticRich:
              '[2×{{d1t1-E-r0c0|1.2|User-Defined}} - 0.5×{{d1t1-E-r1c0|1.5|User-Defined}}, 2×{{d1t1-E-r0c1|-0.8|User-Defined}} - 0.5×{{d1t1-E-r1c1|-1.1|User-Defined}}, 2×{{d1t1-E-r0c2|2.4|User-Defined}} - 0.5×{{d1t1-E-r1c2|2.7|User-Defined}}, 2×{{d1t1-E-r0c3|0.5|User-Defined}} - 0.5×{{d1t1-E-r1c3|0.9|User-Defined}}, 2×{{d1t1-E-r0c4|-1.6|User-Defined}} - 0.5×{{d1t1-E-r1c4|-1.9|User-Defined}}] = [2.4-0.75, -1.6+0.55, 4.8-1.35, 1.0-0.45, -3.2+0.95]',
            resultId: 'd1t1-res-mix',
            resultDisplay: 'v_mix = [1.65, -1.05, 3.45, 0.55, -2.25]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t1-s2',
            title: 'Dense Probe Logit z = wᵀe₁ + b',
            formulaRich: 'Multiply each probe weight by the corresponding coordinate of $e_1$ and add bias $b$.',
            arithmeticRich:
              '({{d1t1-w0|1.4|User-Defined}}×{{d1t1-E-r0c0|1.2|User-Defined}}) + ({{d1t1-w1|-0.9|User-Defined}}×{{d1t1-E-r0c1|-0.8|User-Defined}}) + ({{d1t1-w2|2.1|User-Defined}}×{{d1t1-E-r0c2|2.4|User-Defined}}) + ({{d1t1-w3|-1.3|User-Defined}}×{{d1t1-E-r0c3|0.5|User-Defined}}) + ({{d1t1-w4|0.7|User-Defined}}×{{d1t1-E-r0c4|-1.6|User-Defined}}) + {{d1t1-b|0.35|User-Defined}} = 1.68 + 0.72 + 5.04 - 0.65 - 1.12 + 0.35',
            resultId: 'd1t1-res-z',
            resultDisplay: 'z = 6.02',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t1-s3',
            title: 'Dot Product e₁ᵀe₂ and Euclidean Norms ||e₁||₂, ||e₂||₂',
            formulaRich: 'Compute $e_1^T e_2 = \\sum_{i=1}^5 e_{1,i} e_{2,i}$ and $\\|e\\|_2 = \\sqrt{\\sum e_i^2}$.',
            arithmeticRich:
              'e₁ᵀe₂ = (1.2×1.5) + (-0.8×-1.1) + (2.4×2.7) + (0.5×0.9) + (-1.6×-1.9) = 1.80 + 0.88 + 6.48 + 0.45 + 3.04 = 12.65.  ||e₁||₂ = √(1.2² + (-0.8)² + 2.4² + 0.5² + (-1.6)²) = √(1.44 + 0.64 + 5.76 + 0.25 + 2.56) = √10.65 = 3.2634.  ||e₂||₂ = √(1.5² + (-1.1)² + 2.7² + 0.9² + (-1.9)²) = √(2.25 + 1.21 + 7.29 + 0.81 + 3.61) = √15.17 = 3.8949.',
            resultId: 'd1t1-res-norms',
            resultDisplay: 'e₁ᵀe₂ = 12.65, ||e₁||₂ = 3.2634, ||e₂||₂ = 3.8949',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t1-s4',
            title: 'Cosine Similarity cos(θ) Between "neural" and "network"',
            formulaRich: 'Divide the dot product by the product of the two magnitudes.',
            arithmeticRich:
              'cos(θ) = {{d1t1-res-norms|12.65|Formula-Defined}} / (3.263434 × 3.894868) = 12.65 / 12.710652',
            resultId: 'd1t1-res-cos',
            resultDisplay: 'cos(θ) = 0.9952',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even though token "network" carries 19.3% larger magnitude (3.8949 vs 3.2634), {{d1t1-res-cos|cos(θ) = 0.9952|Formula-Defined}} confirms nearly identical semantic direction, and the sentiment logit yields {{d1t1-res-z|z = 6.02|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

E = np.array([
    [ 1.2, -0.8,  2.4,  0.5, -1.6],
    [ 1.5, -1.1,  2.7,  0.9, -1.9],
    [-2.1,  1.8, -0.3,  3.1,  0.7],
    [ 2.9, -2.5,  1.4, -1.3,  2.2]
], dtype=np.float64)

w = np.array([1.4, -0.9, 2.1, -1.3, 0.7], dtype=np.float64)
b = 0.35

e1, e2 = E[0], E[1]
v_mix = 2.0 * e1 - 0.5 * e2
z = np.dot(w, e1) + b
n1 = np.linalg.norm(e1)
n2 = np.linalg.norm(e2)
cos_sim = np.dot(e1, e2) / (n1 * n2)

print("v_mix:", np.round(v_mix, 4))
print("z:", round(float(z), 4))
print("||e1||_2:", round(float(n1), 4), "||e2||_2:", round(float(n2), 4))
print("cos(theta):", round(float(cos_sim), 4))`,
      pythonExpectedOutput: `v_mix: [ 1.65 -1.05  3.45  0.55 -2.25]
z: 6.02
||e1||_2: 3.2634 ||e2||_2: 3.8949
cos(theta): 0.9952`,
      recap: [
        'Vector space $\\mathbb{R}^d$ guarantees closure under addition and scalar multiplication for residual streams.',
        'Direction ($e / \\|e\\|_2$) captures semantic meaning; magnitude ($\\|e\\|_2$) captures signal strength.',
        'Cosine similarity removes magnitude bias: $\\cos(\\theta) = \\frac{u^T v}{\\|u\\|_2 \\|v\\|_2} \\in [-1, 1]$.',
      ],
      traceEdges: [
        { from: 'd1t1-E-r0c0', to: 'd1t1-res-mix' },
        { from: 'd1t1-E-r1c0', to: 'd1t1-res-mix' },
        { from: 'd1t1-E-r0c0', to: 'd1t1-res-z' },
        { from: 'd1t1-w0', to: 'd1t1-res-z' },
        { from: 'd1t1-b', to: 'd1t1-res-z' },
        { from: 'd1t1-term-w', to: 'd1t1-res-z' },
        { from: 'd1t1-term-b', to: 'd1t1-res-z' },
        { from: 'd1t1-term-e1', to: 'd1t1-res-norms' },
        { from: 'd1t1-term-e2', to: 'd1t1-res-norms' },
        { from: 'd1t1-res-norms', to: 'd1t1-res-cos' },
        { from: 'd1t1-term-cos', to: 'd1t1-res-cos' },
      ],
    },
    {
      id: 'd1t2',
      dayNumber: 1,
      topicNumber: 2,
      title: 'L₁ (Manhattan/Sparsity), L₂ (Euclidean) & L∞ (Chebyshev) Norms',
      subtitle: 'Measuring Vector Magnitude, Regularization Geometry, and Worst-Case Perturbations',
      definition:
        'A norm $\\|x\\|_p = \\left(\\sum_{i=1}^d |x_i|^p\\right)^{1/p}$ assigns a strictly non-negative length to any vector $x \\in \\mathbb{R}^d$. Specifically, $L_1 = \\sum |x_i|$ sums absolute values, $L_2 = \\sqrt{\\sum x_i^2}$ measures straight-line Euclidean length, and $L_\\infty = \\max_i |x_i|$ captures the single largest coordinate.',
      roleInML:
        'In ML optimization, $L_1$ penalties induce exact sparsity (zeroing irrelevant weights in Lasso and pruning), $L_2$ penalties shrink weights smoothly (Ridge / Weight Decay), and $L_\\infty$ bounds pixel-wise adversarial perturbations in FGSM/PGD robustness training.',
      mathWorking: {
        mainFormulaLatex:
          '\\|x\\|_1 = \\sum_{i=1}^d |x_i|, \\quad \\|x\\|_2 = \\sqrt{\\sum_{i=1}^d x_i^2}, \\quad \\|x\\|_\\infty = \\max_i |x_i|',
        clickableTerms: [
          { id: 'd1t2-term-l1', latex: '\\|x\\|_1', label: 'L₁ Manhattan Norm' },
          { id: 'd1t2-term-l2', latex: '\\|x\\|_2', label: 'L₂ Euclidean Norm' },
          { id: 'd1t2-term-linf', latex: '\\|x\\|_\\infty', label: 'L∞ Chebyshev Norm' },
        ],
        explanationSteps: [
          '{{d1t2-term-l1|L₁ norm|Formula-Defined}} sums absolute magnitudes, creating sharp diamond/octahedron corners aligned with coordinate axes that promote sparsity.',
          '{{d1t2-term-l2|L₂ norm|Formula-Defined}} squares each coordinate before taking the square root, producing a rotationally invariant sphere.',
          '{{d1t2-term-linf|L∞ norm|Formula-Defined}} takes the limit as $p \\to \\infty$, isolating the single coordinate with the largest absolute magnitude.',
        ],
      },
      visual: {
        kind: 'd1t2_norm_balls_3d',
        title: '3D Lₚ Norm Unit Ball Geometry (Octahedron → Sphere → Cube)',
        caption:
          'Slide p from 1.0 (sharp sparse corners of L₁) through 2.0 (isotropic L₂ sphere) to 12.0 (approximating the L∞ cube).',
        is3D: true,
        controls: [
          { id: 'p', label: 'Norm Order p', min: 1, max: 12, step: 0.5, defaultValue: 1 },
        ],
      },
      example: {
        scenarioTitle: 'Sparse Credit-Risk Layer Weight & Output Norm Audit',
        problemStatement:
          'A 4-neuron hidden layer in a tabular credit-risk model has a $4 \\times 5$ weight matrix $W$ and bias vector $b$. Given applicant feature vector $x = [1.0, -2.0, 0.5, 3.0, -1.5]^T$, compute the pre-activation vector $y = Wx + b$, then compute $\\|w_{\\text{row 1}}\\|_1$, $\\|w_{\\text{row 1}}\\|_2$, $\\|w_{\\text{row 1}}\\|_\\infty$, and all three norms of output $y$.',
        matrices: [
          {
            id: 'd1t2-mat-W',
            symbol: 'W',
            label: 'Credit-Risk Layer Weights',
            rowLabels: ['Neuron 1', 'Neuron 2', 'Neuron 3', 'Neuron 4'],
            colLabels: ['Income', 'Debt', 'Age', 'Utilization', 'Tenure'],
            values: [
              [1.1, -2.2, 0.4, 3.3, -1.5],
              [-0.7, 1.8, -2.6, 0.9, 2.4],
              [2.5, 0.3, -1.9, -3.1, 1.2],
              [-1.4, 2.9, 0.6, -0.8, 3.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd1t2-W',
          },
        ],
        weightLayers: [
          {
            layerName: 'Row-1 Weight Slice & Bias Vector (all distinct weights)',
            weights: [
              { id: 'd1t2-b0', symbol: 'b₁', value: 0.15, tag: 'User-Defined' },
              { id: 'd1t2-b1', symbol: 'b₂', value: -0.25, tag: 'User-Defined' },
              { id: 'd1t2-b2', symbol: 'b₃', value: 0.40, tag: 'User-Defined' },
              { id: 'd1t2-b3', symbol: 'b₄', value: -0.10, tag: 'User-Defined' },
            ],
            bias: { id: 'd1t2-x0', symbol: 'x₁', value: 1.0, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Applicant input vector: x = [{{d1t2-x0|1.0|User-Defined}}, {{d1t2-x1|-2.0|User-Defined}}, {{d1t2-x2|0.5|User-Defined}}, {{d1t2-x3|3.0|User-Defined}}, {{d1t2-x4|-1.5|User-Defined}}].',
        steps: [
          {
            id: 'd1t2-s1',
            title: 'Compute Pre-Activation Output y = Wx + b',
            formulaRich: 'Evaluate $y_i = \\sum_{j=1}^5 W_{i,j} x_j + b_i$ for each of the 4 neurons.',
            arithmeticRich:
              'y₁ = (1.1×1.0) + (-2.2×-2.0) + (0.4×0.5) + (3.3×3.0) + (-1.5×-1.5) + 0.15 = 1.10 + 4.40 + 0.20 + 9.90 + 2.25 + 0.15 = 18.00 | y₂ = (-0.7×1.0) + (1.8×-2.0) + (-2.6×0.5) + (0.9×3.0) + (2.4×-1.5) - 0.25 = -0.70 - 3.60 - 1.30 + 2.70 - 3.60 - 0.25 = -6.75 | y₃ = (2.5×1.0) + (0.3×-2.0) + (-1.9×0.5) + (-3.1×3.0) + (1.2×-1.5) + 0.40 = 2.50 - 0.60 - 0.95 - 9.30 - 1.80 + 0.40 = -9.75 | y₄ = (-1.4×1.0) + (2.9×-2.0) + (0.6×0.5) + (-0.8×3.0) + (3.7×-1.5) - 0.10 = -1.40 - 5.80 + 0.30 - 2.40 - 5.55 - 0.10 = -14.95',
            resultId: 'd1t2-res-y',
            resultDisplay: 'y = [18.00, -6.75, -9.75, -14.95]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t2-s2',
            title: 'Compute L₁, L₂, and L∞ Norms of Neuron 1 Weights (Row 1)',
            formulaRich: 'Apply the three norm formulas directly to $w_1 = [1.1, -2.2, 0.4, 3.3, -1.5]$.',
            arithmeticRich:
              '||w₁||₁ = |1.1| + |-2.2| + |0.4| + |3.3| + |-1.5| = 1.1 + 2.2 + 0.4 + 3.3 + 1.5 = 8.50.  ||w₁||₂ = √(1.1² + (-2.2)² + 0.4² + 3.3² + (-1.5)²) = √(1.21 + 4.84 + 0.16 + 10.89 + 2.25) = √19.35 = 4.3989.  ||w₁||_∞ = max(1.1, 2.2, 0.4, 3.3, 1.5) = 3.30.',
            resultId: 'd1t2-res-w1norms',
            resultDisplay: '||w₁||₁ = 8.50, ||w₁||₂ = 4.3989, ||w₁||_∞ = 3.30',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t2-s3',
            title: 'Compute L₁, L₂, and L∞ Norms of Output Vector y',
            formulaRich: 'Evaluate the three norms on {{d1t2-res-y|y = [18.00, -6.75, -9.75, -14.95]|Formula-Defined}}.',
            arithmeticRich:
              '||y||₁ = |18.00| + |-6.75| + |-9.75| + |-14.95| = 49.45.  ||y||₂ = √(18.00² + (-6.75)² + (-9.75)² + (-14.95)²) = √(324.00 + 45.5625 + 95.0625 + 223.5025) = √688.1275 = 26.2322.  ||y||_∞ = max(18.00, 6.75, 9.75, 14.95) = 18.00.',
            resultId: 'd1t2-res-ynorms',
            resultDisplay: '||y||₁ = 49.45, ||y||₂ = 26.2322, ||y||_∞ = 18.00',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Notice the exact norm ordering holds for both weights and outputs: {{d1t2-res-ynorms|‖y‖_∞ (18.00) ≤ ‖y‖₂ (26.2322) ≤ ‖y‖₁ (49.45)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 1.1, -2.2,  0.4,  3.3, -1.5],
    [-0.7,  1.8, -2.6,  0.9,  2.4],
    [ 2.5,  0.3, -1.9, -3.1,  1.2],
    [-1.4,  2.9,  0.6, -0.8,  3.7]
], dtype=np.float64)
b = np.array([0.15, -0.25, 0.40, -0.10], dtype=np.float64)
x = np.array([1.0, -2.0, 0.5, 3.0, -1.5], dtype=np.float64)

y = W @ x + b
w1 = W[0]

print("y:", np.round(y, 4))
print("w1 L1, L2, Linf:", round(np.linalg.norm(w1, 1), 4), round(np.linalg.norm(w1, 2), 4), round(np.linalg.norm(w1, np.inf), 4))
print("y  L1, L2, Linf:", round(np.linalg.norm(y, 1), 4), round(np.linalg.norm(y, 2), 4), round(np.linalg.norm(y, np.inf), 4))`,
      pythonExpectedOutput: `y: [ 18.    -6.75  -9.75 -14.95]
w1 L1, L2, Linf: 8.5 4.3989 3.3
y  L1, L2, Linf: 49.45 26.2322 18.0`,
      recap: [
        'For every vector $x \\in \\mathbb{R}^d$, $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{d}\\|x\\|_2$.',
        '$L_1$ promotes exact zeros (sparsity); $L_2$ shrinks magnitudes uniformly; $L_\\infty$ caps peak error.',
      ],
      traceEdges: [
        { from: 'd1t2-W-r0c0', to: 'd1t2-res-y' },
        { from: 'd1t2-W-r0c3', to: 'd1t2-res-w1norms' },
        { from: 'd1t2-b0', to: 'd1t2-res-y' },
        { from: 'd1t2-x0', to: 'd1t2-res-y' },
        { from: 'd1t2-res-y', to: 'd1t2-res-ynorms' },
        { from: 'd1t2-term-l1', to: 'd1t2-res-ynorms' },
        { from: 'd1t2-term-l2', to: 'd1t2-res-ynorms' },
        { from: 'd1t2-term-linf', to: 'd1t2-res-ynorms' },
      ],
    },
    {
      id: 'd1t3',
      dayNumber: 1,
      topicNumber: 3,
      title: 'Curse of Dimensionality & Near-Orthogonality in High Dimensions',
      subtitle: 'Volume Concentration in Outer Shells and Vanishing Random Cosine Variance',
      definition:
        'As dimension $d$ grows, two counterintuitive geometric phenomena occur: (1) nearly 100% of a hypersphere’s volume concentrates inside a thin outer shell of thickness $\\epsilon$ ($1 - (1 - \\epsilon)^d \\to 1$), and (2) independent random unit vectors become nearly orthogonal with $\\text{Var}(\\cos \\theta) = \\frac{1}{d}$.',
      roleInML:
        'Vector databases (FAISS, Pinecone, Qdrant), RAG retrieval, and transformer attention heads rely on high-dimensional spaces ($d = 768$ to $4096$). Near-orthogonality allows LLMs to store thousands of features in superposition without destructive interference, while distance concentration forces k-NN to rely on cosine metrics rather than raw Euclidean distance.',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{V_{\\text{shell}}(\\epsilon)}{V_{\\text{ball}}} = 1 - (1 - \\epsilon)^d, \\qquad \\text{Std}(\\cos \\theta) \\approx \\frac{1}{\\sqrt{d}}',
        clickableTerms: [
          { id: 'd1t3-term-eps', latex: '\\epsilon', label: 'Shell Thickness' },
          { id: 'd1t3-term-d', latex: 'd', label: 'Dimension Count' },
          { id: 'd1t3-term-shell', latex: '1-(1-\\epsilon)^d', label: 'Shell Volume Fraction' },
          { id: 'd1t3-term-std', latex: '1/\\sqrt{d}', label: 'Random Cosine Std' },
        ],
        explanationSteps: [
          'The volume of a $d$-ball scales as $r^d$. Shrinking radius from $1$ to $1 - \\epsilon$ drops interior volume by $(1 - \\epsilon)^d$.',
          'Consequently, the outer shell holds {{d1t3-term-shell|1 - (1 - ε)^d|Formula-Defined}} of all probability mass.',
          'For two isotropic unit vectors in $\\mathbb{R}^d$, their dot product has zero mean and standard deviation {{d1t3-term-std|1/√d|Formula-Defined}}, tightening around $0$ (orthogonality).',
        ],
      },
      visual: {
        kind: 'd1t3_curse_dim_3d',
        title: 'Hypersphere Outer Shell Volume & Cosine Concentration vs. Dimension d',
        caption:
          'Increase dimension d to observe shell mass rushing toward 100% while random cosine similarity collapses toward zero.',
        is3D: false,
        controls: [
          { id: 'dim', label: 'Selected Dimension d', min: 5, max: 1024, step: 1, defaultValue: 64 },
          { id: 'eps', label: 'Shell Thickness ε', min: 0.02, max: 0.3, step: 0.02, defaultValue: 0.1 },
        ],
      },
      example: {
        scenarioTitle: 'RAG Document Chunk Orthogonality & High-Dimensional Shell Concentration Audit',
        problemStatement:
          'A RAG indexing pipeline stores 4 document chunk embeddings in a $4 \\times 5$ matrix $D$ ($d = 5$). Compute pairwise cosine similarities between chunks $(d_1, d_2)$ and $(d_3, d_4)$, and compare the outer-shell volume fraction ($\\epsilon = 0.10$) and random cosine spread $1/\\sqrt{d}$ at $d = 5$ versus production $d = 100$.',
        matrices: [
          {
            id: 'd1t3-mat-D',
            symbol: 'D',
            label: 'RAG Document Chunk Embeddings',
            rowLabels: ['Chunk 1', 'Chunk 2', 'Chunk 3', 'Chunk 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2.0, 1.0, -1.0, 0.5, -0.5],
              [1.5, -2.5, 0.8, 1.2, 2.2],
              [-1.8, 0.6, 2.4, -1.4, 0.9],
              [0.4, 1.9, -2.1, 2.7, -1.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd1t3-D',
          },
        ],
        givenValuesRich:
          'Outer shell thickness {{d1t3-eps|ε = 0.10|User-Defined}}, local embedding dimension {{d1t3-d5|d = 5|User-Defined}}, production RAG dimension {{d1t3-d100|d = 100|User-Defined}}.',
        steps: [
          {
            id: 'd1t3-s1',
            title: 'Pairwise Cosine Similarity Between Chunk 1 and Chunk 2',
            formulaRich: 'Compute dot product $d_1^T d_2$ and $L_2$ norms $\\|d_1\\|_2, \\|d_2\\|_2$.',
            arithmeticRich:
              'd₁ᵀd₂ = (2.0×1.5) + (1.0×-2.5) + (-1.0×0.8) + (0.5×1.2) + (-0.5×2.2) = 3.0 - 2.5 - 0.8 + 0.6 - 1.1 = -0.80.  ||d₁||₂ = √(4 + 1 + 1 + 0.25 + 0.25) = √6.50 = 2.5495.  ||d₂||₂ = √(2.25 + 6.25 + 0.64 + 1.44 + 4.84) = √15.42 = 3.9268.  cos(d₁, d₂) = -0.80 / (2.54951 × 3.92683) = -0.80 / 10.01149',
            resultId: 'd1t3-res-cos12',
            resultDisplay: 'cos(d₁, d₂) = -0.0799 (Near-Orthogonal)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t3-s2',
            title: 'Pairwise Cosine Similarity Between Chunk 3 and Chunk 4',
            formulaRich: 'Compute dot product $d_3^T d_4$ and $L_2$ norms $\\|d_3\\|_2, \\|d_4\\|_2$.',
            arithmeticRich:
              'd₃ᵀd₄ = (-1.8×0.4) + (0.6×1.9) + (2.4×-2.1) + (-1.4×2.7) + (0.9×-1.3) = -0.72 + 1.14 - 5.04 - 3.78 - 1.17 = -9.57.  ||d₃||₂ = √(3.24 + 0.36 + 5.76 + 1.96 + 0.81) = √12.13 = 3.4828.  ||d₄||₂ = √(0.16 + 3.61 + 4.41 + 7.29 + 1.69) = √17.16 = 4.1425.  cos(d₃, d₄) = -9.57 / (3.48281 × 4.14246) = -9.57 / 14.42744',
            resultId: 'd1t3-res-cos34',
            resultDisplay: 'cos(d₃, d₄) = -0.6633 (Opposing Topics)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t3-s3',
            title: 'Outer-Shell Volume Fraction at d = 5 vs d = 100 (ε = 0.10)',
            formulaRich: 'Evaluate $1 - (1 - \\epsilon)^d$ and $1/\\sqrt{d}$ for both dimensions.',
            arithmeticRich:
              'At d=5: 1 - (1 - 0.10)⁵ = 1 - 0.9⁵ = 1 - 0.59049 = 0.40951 (40.95% in outer shell), Std = 1/√5 = 0.4472.  At d=100: 1 - 0.9¹⁰⁰ = 1 - 0.00002656 = 0.999973 (99.997% in outer shell), Std = 1/√100 = 0.1000.',
            resultId: 'd1t3-res-shell',
            resultDisplay: 'd=5: 40.95% shell | d=100: 99.997% shell, Std=0.10',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Chunks 1 and 2 are nearly orthogonal ({{d1t3-res-cos12|cos = -0.0799|Formula-Defined}}), while scaling to $d=100$ concentrates {{d1t3-res-shell|99.997%|Formula-Defined}} of hypersphere volume into the outer 10% rind.',
      },
      pythonCode: `import numpy as np

D = np.array([
    [ 2.0,  1.0, -1.0,  0.5, -0.5],
    [ 1.5, -2.5,  0.8,  1.2,  2.2],
    [-1.8,  0.6,  2.4, -1.4,  0.9],
    [ 0.4,  1.9, -2.1,  2.7, -1.3]
], dtype=np.float64)

def cos(u, v):
    return np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))

eps = 0.10
print("cos(d1, d2):", round(float(cos(D[0], D[1])), 4))
print("cos(d3, d4):", round(float(cos(D[2], D[3])), 4))
print("Shell d=5:", round(1 - (1 - eps)**5, 5), "Std:", round(1 / np.sqrt(5), 4))
print("Shell d=100:", round(1 - (1 - eps)**100, 6), "Std:", round(1 / np.sqrt(100), 4))`,
      pythonExpectedOutput: `cos(d1, d2): -0.0799
cos(d3, d4): -0.6633
Shell d=5: 0.40951 Std: 0.4472
Shell d=100: 0.999973 Std: 0.1`,
      recap: [
        'In high dimensions, almost all sphere volume lives in the outer shell: $1 - (1-\\epsilon)^d \\to 1$.',
        'Random vectors have expected dot product $0$ and standard deviation $1/\\sqrt{d}$, enabling superposition.',
      ],
      traceEdges: [
        { from: 'd1t3-D-r0c0', to: 'd1t3-res-cos12' },
        { from: 'd1t3-D-r1c0', to: 'd1t3-res-cos12' },
        { from: 'd1t3-D-r2c0', to: 'd1t3-res-cos34' },
        { from: 'd1t3-D-r3c0', to: 'd1t3-res-cos34' },
        { from: 'd1t3-eps', to: 'd1t3-res-shell' },
        { from: 'd1t3-d5', to: 'd1t3-res-shell' },
        { from: 'd1t3-d100', to: 'd1t3-res-shell' },
      ],
    },
    {
      id: 'd1t4',
      dayNumber: 1,
      topicNumber: 4,
      title: 'LayerNorm vs. RMSNorm in LLaMA-3, Mistral & Gemma',
      subtitle: 'Stabilizing Residual Streams by Rescaling Root-Mean-Square Energy Without Mean Shift',
      definition:
        'LayerNorm normalizes a token activation vector $x \\in \\mathbb{R}^d$ using both its mean $\\mu$ and standard deviation $\\sigma$, then applies scale $\\gamma$ and bias $\\beta$. RMSNorm drops mean centering and shift $\\beta$, scaling purely by the root-mean-square magnitude $\\text{RMS}(x) = \\sqrt{\\frac{1}{d}\\sum x_i^2 + \\epsilon}$.',
      roleInML:
        'Modern frontier LLMs (LLaMA-3, Mistral, Gemma, Qwen) replace LayerNorm with pre-norm RMSNorm because re-centering invariance accounts for negligible accuracy gain while costing an extra reduction pass across SRAM/HBM memory bandwidth. RMSNorm cuts normalization overhead by ~15–40% in fused CUDA kernels.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{RMSNorm}(x) = \\frac{x}{\\sqrt{\\frac{1}{d}\\sum_{i=1}^d x_i^2 + \\epsilon}} \\odot \\gamma',
        clickableTerms: [
          { id: 'd1t4-term-x', latex: 'x', label: 'Token Activation' },
          { id: 'd1t4-term-rms', latex: '\\text{RMS}(x)', label: 'Root Mean Square' },
          { id: 'd1t4-term-eps', latex: '\\epsilon', label: 'Stability Constant' },
          { id: 'd1t4-term-gamma', latex: '\\gamma', label: 'Learnable Gain' },
        ],
        explanationSteps: [
          'LayerNorm computes $\\mu = \\frac{1}{d}\\sum x_i$, $\\sigma^2 = \\frac{1}{d}\\sum (x_i - \\mu)^2$, and outputs $\\frac{x - \\mu}{\\sqrt{\\sigma^2 + \\epsilon}} \\odot \\gamma + \\beta$.',
          'RMSNorm skips $\\mu$ and $\\beta$ entirely, computing mean square energy $\\frac{1}{d}\\sum x_i^2$ and {{d1t4-term-rms|RMS(x)|Formula-Defined}}.',
          'Adding {{d1t4-term-eps|ε = 10⁻⁵|Constant}} prevents division by zero on silent activations, and elementwise multiplication by {{d1t4-term-gamma|γ|User-Defined}} restores representational scale.',
        ],
      },
      visual: {
        kind: 'd1t4_layernorm_rmsnorm_3d',
        title: '3D Activation Trajectory: Raw x vs. LayerNorm vs. RMSNorm',
        caption:
          'Increase Activation Offset Shift to see LayerNorm pull the vector back to the zero-mean hyperplane while RMSNorm rescales radially.',
        is3D: true,
        controls: [
          { id: 'gamma', label: 'Gain γ', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.2 },
          { id: 'shift', label: 'Mean Offset Shift', min: -2.0, max: 3.0, step: 0.25, defaultValue: 1.5 },
        ],
      },
      example: {
        scenarioTitle: 'LLaMA-Style Pre-Norm Decoder Block Normalization Comparison',
        problemStatement:
          'A decoder residual stream holds 4 sequence tokens across 5 hidden channels ($X \\in \\mathbb{R}^{4 \\times 5}$). Using distinct learnable gains $\\gamma$, shift biases $\\beta$ (for LayerNorm), and $\\epsilon = 10^{-5}$, compute BOTH LayerNorm and RMSNorm for Token 1 ($x_1 = [3.0, -1.0, 5.0, 1.0, 2.0]$) step-by-step.',
        matrices: [
          {
            id: 'd1t4-mat-X',
            symbol: 'X',
            label: 'Decoder Residual Stream Activations',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['h₁', 'h₂', 'h₃', 'h₄', 'h₅'],
            values: [
              [3.0, -1.0, 5.0, 1.0, 2.0],
              [0.4, 4.2, -2.3, 1.7, -0.6],
              [-3.5, 2.8, 0.9, -1.8, 4.6],
              [1.3, -4.1, 3.4, -2.7, 0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd1t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Normalization Gain Weights γ (all distinct) & LayerNorm Shift β₁',
            weights: [
              { id: 'd1t4-g0', symbol: 'γ₁', value: 1.1, tag: 'User-Defined' },
              { id: 'd1t4-g1', symbol: 'γ₂', value: 0.85, tag: 'User-Defined' },
              { id: 'd1t4-g2', symbol: 'γ₃', value: 1.35, tag: 'User-Defined' },
              { id: 'd1t4-g3', symbol: 'γ₄', value: 0.75, tag: 'User-Defined' },
              { id: 'd1t4-g4', symbol: 'γ₅', value: 1.25, tag: 'User-Defined' },
            ],
            bias: { id: 'd1t4-beta0', symbol: 'β₁', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Remaining LayerNorm shifts: β = [{{d1t4-beta0|0.10|User-Defined}}, -0.20, 0.30, -0.15, 0.05]. Stability constant {{d1t4-eps|ε = 0.00001|Constant}}, dimension {{d1t4-d|d = 5|Constant}}.',
        steps: [
          {
            id: 'd1t4-s1',
            title: 'LayerNorm Step A: Mean μ and Variance σ² of Token 1',
            formulaRich: 'Compute $\\mu = \\frac{1}{5}\\sum x_i$ and $\\sigma^2 = \\frac{1}{5}\\sum (x_i - \\mu)^2$.',
            arithmeticRich:
              'μ = ({{d1t4-X-r0c0|3.0|User-Defined}} + (-1.0) + 5.0 + 1.0 + 2.0) / 5 = 10.0 / 5 = 2.00.  σ² = ((3-2)² + (-1-2)² + (5-2)² + (1-2)² + (2-2)²) / 5 = (1 + 9 + 9 + 1 + 0) / 5 = 20 / 5 = 4.00.  std = √(4.00 + 0.00001) = 2.0000025.',
            resultId: 'd1t4-res-lnstats',
            resultDisplay: 'μ = 2.00, σ² = 4.00, std = 2.0000025',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t4-s2',
            title: 'LayerNorm Step B: Normalized Output with γ and β',
            formulaRich: 'Evaluate $\\text{LN}_i = \\frac{x_i - \\mu}{\\text{std}} \\cdot \\gamma_i + \\beta_i$.',
            arithmeticRich:
              'LN₁ = ((3.0-2.0)/2.0000025)×1.1 + 0.10 = 0.6500 | LN₂ = ((-1.0-2.0)/2.0000025)×0.85 - 0.20 = -1.4750 | LN₃ = ((5.0-2.0)/2.0000025)×1.35 + 0.30 = 2.3250 | LN₄ = ((1.0-2.0)/2.0000025)×0.75 - 0.15 = -0.5250 | LN₅ = ((2.0-2.0)/2.0000025)×1.25 + 0.05 = 0.0500.',
            resultId: 'd1t4-res-lnout',
            resultDisplay: 'LN(x₁) = [0.6500, -1.4750, 2.3250, -0.5250, 0.0500]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t4-s3',
            title: 'RMSNorm Step A: Mean Square and RMS(x₁)',
            formulaRich: 'Compute $\\text{RMS}(x_1) = \\sqrt{\\frac{1}{5}\\sum x_i^2 + \\epsilon}$ directly without subtracting $\\mu$.',
            arithmeticRich:
              'mean_sq = (3.0² + (-1.0)² + 5.0² + 1.0² + 2.0²) / 5 = (9 + 1 + 25 + 1 + 4) / 5 = 40 / 5 = 8.00.  RMS(x₁) = √(8.00 + 0.00001) = √8.00001 = 2.828429.',
            resultId: 'd1t4-res-rms',
            resultDisplay: 'RMS(x₁) = 2.8284',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd1t4-s4',
            title: 'RMSNorm Step B: Final Rescaled Activation Vector',
            formulaRich: 'Evaluate $\\text{RMSNorm}_i = (x_i / \\text{RMS}(x_1)) \\cdot \\gamma_i$.',
            arithmeticRich:
              'RN₁ = (3.0/2.828429)×1.10 = 1.1667 | RN₂ = (-1.0/2.828429)×0.85 = -0.3005 | RN₃ = (5.0/2.828429)×1.35 = 2.3865 | RN₄ = (1.0/2.828429)×0.75 = 0.2652 | RN₅ = (2.0/2.828429)×1.25 = 0.8839.',
            resultId: 'd1t4-res-rnout',
            resultDisplay: 'RMSNorm(x₁) = [1.1667, -0.3005, 2.3865, 0.2652, 0.8839]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'RMSNorm removes mean subtraction and shift $\\beta$, producing {{d1t4-res-rnout|[1.1667, -0.3005, 2.3865, 0.2652, 0.8839]|Formula-Defined}} using only one variance-like sum-of-squares pass.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 3.0, -1.0,  5.0,  1.0,  2.0],
    [ 0.4,  4.2, -2.3,  1.7, -0.6],
    [-3.5,  2.8,  0.9, -1.8,  4.6],
    [ 1.3, -4.1,  3.4, -2.7,  0.2]
], dtype=np.float64)
gamma = np.array([1.10, 0.85, 1.35, 0.75, 1.25], dtype=np.float64)
beta = np.array([0.10, -0.20, 0.30, -0.15, 0.05], dtype=np.float64)
eps = 1e-5

x1 = X[0]
mu = np.mean(x1)
var = np.mean((x1 - mu) ** 2)
ln_out = ((x1 - mu) / np.sqrt(var + eps)) * gamma + beta

rms = np.sqrt(np.mean(x1 ** 2) + eps)
rms_out = (x1 / rms) * gamma

print("LayerNorm:", np.round(ln_out, 4))
print("RMS(x1):", round(float(rms), 4))
print("RMSNorm:", np.round(rms_out, 4))`,
      pythonExpectedOutput: `LayerNorm: [ 0.65   -1.475   2.325  -0.525   0.05  ]
RMS(x1): 2.8284
RMSNorm: [ 1.1667 -0.3005  2.3865  0.2652  0.8839]`,
      recap: [
        'LayerNorm centers mean ($\\mu$) and scales by std ($\\sigma$); RMSNorm scales only by $\\text{RMS}(x) = \\sqrt{\\frac{1}{d}\\sum x_i^2 + \\epsilon}$.',
        'RMSNorm saves memory-bandwidth passes and bias parameters while preserving re-scaling invariance in LLMs.',
      ],
      traceEdges: [
        { from: 'd1t4-X-r0c0', to: 'd1t4-res-lnstats' },
        { from: 'd1t4-X-r0c0', to: 'd1t4-res-rms' },
        { from: 'd1t4-res-lnstats', to: 'd1t4-res-lnout' },
        { from: 'd1t4-g0', to: 'd1t4-res-lnout' },
        { from: 'd1t4-beta0', to: 'd1t4-res-lnout' },
        { from: 'd1t4-res-rms', to: 'd1t4-res-rnout' },
        { from: 'd1t4-g0', to: 'd1t4-res-rnout' },
        { from: 'd1t4-eps', to: 'd1t4-res-rms' },
      ],
    },
  ],
};
