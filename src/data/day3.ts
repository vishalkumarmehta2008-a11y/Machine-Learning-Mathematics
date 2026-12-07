import type { DayModule } from '../types/notes';

export const day3Module: DayModule = {
  dayNumber: 3,
  title: 'Linear Maps, Subspaces & Rank-Nullity Theorem',
  shortLabel: 'Rank-Nullity',
  mlApplication: 'Information Bottlenecks, Autoencoders & Subspace Compression',
  topics: [
    {
      id: 'd3t1',
      dayNumber: 3,
      topicNumber: 1,
      title: 'Linear Transformations (T(x) = Ax) as Space Stretching, Rotation & Compression',
      subtitle: 'Superposition and Homogeneity in Neural Network Projection Layers',
      definition:
        'A mapping $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is a linear transformation if it preserves vector addition and scalar multiplication: $T(c_1 x_1 + c_2 x_2) = c_1 T(x_1) + c_2 T(x_2)$. Every finite-dimensional linear map is uniquely represented by a matrix $T(x) = Ax$, which stretches, rotates, shears, or compresses space while keeping the origin fixed.',
      roleInML:
        'Every `nn.Linear(in_features, out_features)` layer performs a linear transformation $Wx$ followed by a translation bias $+ b$ (an affine map). Multi-head attention projections ($W_Q, W_K, W_V, W_O$), residual adapters, and dimensionality projection heads rely on linearity before non-linear activations (GELU/SiLU) bend the manifold.',
      mathWorking: {
        mainFormulaLatex:
          'T_0(c_1 x_1 + c_2 x_2) = c_1 T_0(x_1) + c_2 T_0(x_2), \\qquad y = W x + b',
        clickableTerms: [
          { id: 'd3t1-term-W', latex: 'W', label: 'Linear Map Matrix' },
          { id: 'd3t1-term-x', latex: 'x', label: 'Input Feature Vector' },
          { id: 'd3t1-term-b', latex: 'b', label: 'Affine Translation Bias' },
          { id: 'd3t1-term-y', latex: 'y', label: 'Output Logits' },
        ],
        explanationSteps: [
          'The homogeneous part $T_0(x) = Wx$ maps $\\mathbb{R}^5 \\to \\mathbb{R}^4$, compressing 5 dimensions into 4 while preserving lines and origin.',
          'Superposition guarantees $T_0(c_1 x_1 + c_2 x_2)$ equals $c_1 W x_1 + c_2 W x_2$ identically.',
          'Adding {{d3t1-term-b|bias vector b|User-Defined}} shifts the transformed subspace away from the origin into an affine layer output {{d3t1-term-y|y|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd3t1_linear_map_3d',
        title: '3D Unit Sphere Stretched & Rotated into an Ellipsoid by T(x) = Ax',
        caption:
          'Adjust horizontal stretch and rotation angle to observe how a linear map deforms the unit sphere while preserving origin and straight lines.',
        is3D: true,
        controls: [
          { id: 'sx', label: 'x₁ Stretch Factor', min: 0.4, max: 2.5, step: 0.1, defaultValue: 1.8 },
          { id: 'rot', label: 'Rotation Angle θ', min: 0, max: 180, step: 10, defaultValue: 35, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Audio-Spectral to Phoneme Logit Linear Projection Verification',
        problemStatement:
          'An automatic speech recognition (ASR) front-end projects 5-band Mel-spectral features into 4 phoneme logits using a $4 \\times 5$ weight matrix $W$ and bias vector $b$. Explicitly verify linearity of $T_0(x) = Wx$ on $x_{\\text{comb}} = 2 x_1 - 1 x_2$ and compute the full affine output $y = W x_1 + b$.',
        matrices: [
          {
            id: 'd3t1-mat-W',
            symbol: 'W',
            label: 'ASR Phoneme Projection Weights',
            rowLabels: ['Phoneme /a/', 'Phoneme /i/', 'Phoneme /u/', 'Phoneme /s/'],
            colLabels: ['band₁', 'band₂', 'band₃', 'band₄', 'band₅'],
            values: [
              [1.2, -0.5, 2.0, 0.8, -1.4],
              [-0.9, 1.6, -1.1, 2.3, 0.4],
              [2.5, 0.7, -1.8, -0.6, 1.9],
              [-1.3, 2.1, 0.3, 1.5, -2.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd3t1-W',
          },
        ],
        weightLayers: [
          {
            layerName: 'Affine Output Bias Vector & Row-1 Distinct Projection Weights',
            weights: [
              { id: 'd3t1-b0', symbol: 'b₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd3t1-b1', symbol: 'b₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd3t1-b2', symbol: 'b₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd3t1-b3', symbol: 'b₄', value: -0.1, tag: 'User-Defined' },
            ],
            bias: { id: 'd3t1-c1', symbol: 'c₁', value: 2.0, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Input spectra: x₁ = [{{d3t1-x1|1, 2, -1, 0.5, 1.5|User-Defined}}], x₂ = [{{d3t1-x2|-2, 1, 0.5, 2, -1|User-Defined}}]. Combination scalars: c₁ = 2, {{d3t1-c2|c₂ = -1|User-Defined}}.',
        steps: [
          {
            id: 'd3t1-s1',
            title: 'Compute T₀(x₁) = W x₁ and T₀(x₂) = W x₂',
            formulaRich: 'Multiply matrix $W$ by $x_1$ and $x_2$ row by row.',
            arithmeticRich:
              'Wx₁: r₁ = 1.2(1)-0.5(2)+2.0(-1)+0.8(0.5)-1.4(1.5) = 1.2-1.0-2.0+0.4-2.1 = -3.50 | r₂ = -0.9(1)+1.6(2)-1.1(-1)+2.3(0.5)+0.4(1.5) = -0.9+3.2+1.1+1.15+0.6 = 5.15 | r₃ = 2.5(1)+0.7(2)-1.8(-1)-0.6(0.5)+1.9(1.5) = 2.5+1.4+1.8-0.3+2.85 = 8.25 | r₄ = -1.3(1)+2.1(2)+0.3(-1)+1.5(0.5)-2.2(1.5) = -1.3+4.2-0.3+0.75-3.3 = 0.05.  Wx₂: r₁ = -2.4-0.5+1.0+1.6+1.4 = 1.10 | r₂ = 1.8+1.6-0.55+4.6-0.4 = 7.05 | r₃ = -5.0+0.7-0.9-1.2-1.9 = -8.30 | r₄ = 2.6+2.1+0.15+3.0+2.2 = 10.05.',
            resultId: 'd3t1-res-wx',
            resultDisplay: 'Wx₁ = [-3.50, 5.15, 8.25, 0.05], Wx₂ = [1.10, 7.05, -8.30, 10.05]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t1-s2',
            title: 'Verify Superposition W(2x₁ - x₂) = 2(Wx₁) - (Wx₂)',
            formulaRich: 'Compute $x_{\\text{comb}} = 2x_1 - x_2$ first, multiply by $W$, and compare against $2Wx_1 - Wx_2$.',
            arithmeticRich:
              'x_comb = [2(1)-(-2), 2(2)-1, 2(-1)-0.5, 2(0.5)-2, 2(1.5)-(-1)] = [4, 3, -2.5, -1, 4].  W(x_comb): r₁ = 4.8-1.5-5.0-0.8-5.6 = -8.10 | r₂ = -3.6+4.8+2.75-2.3+1.6 = 3.25 | r₃ = 10.0+2.1+4.5+0.6+7.6 = 24.80 | r₄ = -5.2+6.3-0.75-1.5-8.8 = -9.95.  Check 2Wx₁ - Wx₂ = [2(-3.5)-1.1, 2(5.15)-7.05, 2(8.25)-(-8.3), 2(0.05)-10.05] = [-8.10, 3.25, 24.80, -9.95].',
            resultId: 'd3t1-res-super',
            resultDisplay: 'W(2x₁ - x₂) = 2Wx₁ - Wx₂ = [-8.10, 3.25, 24.80, -9.95]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t1-s3',
            title: 'Final Affine Layer Logits y = Wx₁ + b',
            formulaRich: 'Add bias vector $b = [0.20, -0.40, 0.60, -0.10]$ to $Wx_1$.',
            arithmeticRich:
              'y = [-3.50+0.20, 5.15-0.40, 8.25+0.60, 0.05-0.10]',
            resultId: 'd3t1-res-y',
            resultDisplay: 'y = [-3.30, 4.75, 8.85, -0.05]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Superposition holds identically ({{d3t1-res-super|[-8.10, 3.25, 24.80, -9.95]|Formula-Defined}}), and Phoneme /u/ receives the highest affine logit in {{d3t1-res-y|y = [-3.30, 4.75, 8.85, -0.05]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W = np.array([
    [ 1.2, -0.5,  2.0,  0.8, -1.4],
    [-0.9,  1.6, -1.1,  2.3,  0.4],
    [ 2.5,  0.7, -1.8, -0.6,  1.9],
    [-1.3,  2.1,  0.3,  1.5, -2.2]
], dtype=np.float64)
b = np.array([0.2, -0.4, 0.6, -0.1], dtype=np.float64)
x1 = np.array([1.0, 2.0, -1.0, 0.5, 1.5], dtype=np.float64)
x2 = np.array([-2.0, 1.0, 0.5, 2.0, -1.0], dtype=np.float64)

lhs = W @ (2.0 * x1 - x2)
rhs = 2.0 * (W @ x1) - (W @ x2)
y = W @ x1 + b

print("W(2x1 - x2):", np.round(lhs, 4))
print("2Wx1 - Wx2 :", np.round(rhs, 4))
print("Affine y   :", np.round(y, 4))`,
      pythonExpectedOutput: `W(2x1 - x2): [-8.1   3.25 24.8  -9.95]
2Wx1 - Wx2 : [-8.1   3.25 24.8  -9.95]
Affine y   : [-3.3   4.75  8.85 -0.05]`,
      recap: [
        'Linearity requires $T(c_1 x_1 + c_2 x_2) = c_1 T(x_1) + c_2 T(x_2)$ and $T(0) = 0$.',
        'Neural linear layers add a bias $b$ to create affine transformations $y = Wx + b$.',
      ],
      traceEdges: [
        { from: 'd3t1-W-r0c0', to: 'd3t1-res-wx' },
        { from: 'd3t1-x1', to: 'd3t1-res-wx' },
        { from: 'd3t1-x2', to: 'd3t1-res-wx' },
        { from: 'd3t1-res-wx', to: 'd3t1-res-super' },
        { from: 'd3t1-b0', to: 'd3t1-res-y' },
        { from: 'd3t1-res-wx', to: 'd3t1-res-y' },
      ],
    },
    {
      id: 'd3t2',
      dayNumber: 3,
      topicNumber: 2,
      title: 'Column Space (Range/Image) & Matrix Rank (dim(Col(A)))',
      subtitle: 'Measuring True Representational Capacity and Reachable Output Subspaces',
      definition:
        'The Column Space $\\text{Col}(A) = \\{Ax : x \\in \\mathbb{R}^n\\}$ is the subspace spanned by all linear combinations of the columns of $A$. The Matrix Rank $\\text{Rank}(A) = \\dim(\\text{Col}(A))$ equals the number of linearly independent columns (and pivot positions in Reduced Row Echelon Form).',
      roleInML:
        'Rank bounds the effective degrees of freedom of a layer or attention score matrix. If a $4 \\times 5$ embedding projection collapses to $\\text{Rank} = 2$, no choice of inputs can generate outputs outside that 2D hyperplane—a failure mode known as representation collapse in self-supervised learning and transformers.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Col}(A) = \\text{span}\\{a_1, a_2, \\dots, a_n\\}, \\qquad \\text{Rank}(A) = \\dim(\\text{Col}(A))',
        clickableTerms: [
          { id: 'd3t2-term-col', latex: '\\text{Col}(A)', label: 'Reachable Output Space' },
          { id: 'd3t2-term-rref', latex: '\\text{RREF}(A)', label: 'Pivot Reduction' },
          { id: 'd3t2-term-rank', latex: '\\text{Rank}(A)', label: 'Number of Pivots' },
        ],
        explanationSteps: [
          'Every output vector $y = Ax$ is a weighted sum of columns of $A$, so $y$ can exist only inside {{d3t2-term-col|Col(A)|Formula-Defined}}.',
          'Apply Gaussian elimination to reach {{d3t2-term-rref|RREF(A)|Formula-Defined}} without altering row dependencies.',
          'Count leading $1$ pivots to obtain {{d3t2-term-rank|Rank(A)|Formula-Defined}}; the corresponding original columns form a basis for $\\text{Col}(A)$.',
        ],
      },
      visual: {
        kind: 'd3t2_col_space_3d',
        title: '3D Column Space Plane & Least-Squares Projection of Unreachable Target y',
        caption:
          'A rank-2 matrix maps all inputs onto a 2D plane in ℝ³. Targets y off the plane cannot be hit exactly; regression finds the closest point ŷ ∈ Col(A).',
        is3D: true,
        controls: [
          { id: 'tilt', label: 'Subspace Plane Tilt', min: -0.8, max: 0.9, step: 0.1, defaultValue: 0.4 },
        ],
      },
      example: {
        scenarioTitle: 'Recommender System Latent Interaction Matrix Rank Audit via Full Elimination',
        problemStatement:
          'A collaborative-filtering recommender outputs a $4 \\times 5$ user-item affinity matrix $M$. Perform full Gaussian elimination step-by-step from scratch to find $\\text{RREF}(M)$, determine $\\text{Rank}(M)$, and identify the basis columns of $\\text{Col}(M)$.',
        matrices: [
          {
            id: 'd3t2-mat-M',
            symbol: 'M',
            label: 'User-Item Latent Interaction Matrix',
            rowLabels: ['User 1', 'User 2', 'User 3', 'User 4'],
            colLabels: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'],
            values: [
              [1, 4, -2, -8, 20],
              [3, 7, 5, 14, 13],
              [-4, 6, 8, 10, 30],
              [9, -5, 11, 56, -83],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd3t2-M',
          },
        ],
        givenValuesRich:
          'Pivot selection starts at top-left {{d3t2-M-r0c0|M₁₁ = 1|User-Defined}}.',
        steps: [
          {
            id: 'd3t2-s1',
            title: 'Eliminate Column 1 Below Row 1 (R₂ ← R₂ - 3R₁, R₃ ← R₃ + 4R₁, R₄ ← R₄ - 9R₁)',
            formulaRich: 'Zero out all entries below the first pivot $1$.',
            arithmeticRich:
              'R₂\' = [3-3(1), 7-3(4), 5-3(-2), 14-3(-8), 13-3(20)] = [0, -5, 11, 38, -47] | R₃\' = [-4+4(1), 6+4(4), 8+4(-2), 10+4(-8), 30+4(20)] = [0, 22, 0, -22, 110] | R₄\' = [9-9(1), -5-9(4), 11-9(-2), 56-9(-8), -83-9(20)] = [0, -41, 29, 128, -263].',
            resultId: 'd3t2-res-step1',
            resultDisplay: 'Col 1 cleared; R₃\'/22 = [0, 1, 0, -1, 5]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t2-s2',
            title: 'Swap R₂\' ↔ R₃\'/22 and Eliminate Column 2',
            formulaRich: 'Use normalized row $[0, 1, 0, -1, 5]$ as Pivot 2 and clear above and below.',
            arithmeticRich:
              'R₁ ← R₁ - 4·[0,1,0,-1,5] = [1, 0, -2, -4, 0] | R₃ ← [0,-5,11,38,-47] + 5·[0,1,0,-1,5] = [0, 0, 11, 33, -22] | R₄ ← [0,-41,29,128,-263] + 41·[0,1,0,-1,5] = [0, 0, 29, 87, -58].',
            resultId: 'd3t2-res-step2',
            resultDisplay: 'Pivot 2 cleared; R₃/11 = [0, 0, 1, 3, -2]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t2-s3',
            title: 'Eliminate Column 3 Using Pivot 3 [0, 0, 1, 3, -2] to Reach RREF(M)',
            formulaRich: 'Apply $R_1 \\leftarrow R_1 + 2R_3$ and $R_4 \\leftarrow R_4 - 29R_3$.',
            arithmeticRich:
              'R₁ ← [1, 0, -2, -4, 0] + [0, 0, 2, 6, -4] = [1, 0, 0, 2, -4] | R₂ = [0, 1, 0, -1, 5] | R₃ = [0, 0, 1, 3, -2] | R₄ ← [0, 0, 29-29, 87-87, -58+58] = [0, 0, 0, 0, 0].',
            resultId: 'd3t2-res-rref',
            resultDisplay: 'Rank(M) = 3 (Pivots at Cols 1, 2, 3)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Row 4 collapses identically to zero, proving {{d3t2-res-rref|Rank(M) = 3|Formula-Defined}}. Columns 1, 2, and 3 of $M$ form a 3D basis for $\\text{Col}(M) \\subset \\mathbb{R}^4$.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [ 1,  4, -2, -8,  20],
    [ 3,  7,  5, 14,  13],
    [-4,  6,  8, 10,  30],
    [ 9, -5, 11, 56, -83]
], dtype=np.float64)

rank = np.linalg.matrix_rank(M)
# Verify Col 4 and Col 5 are exact combinations of Cols 1, 2, 3:
col4_check = 2*M[:, 0] - 1*M[:, 1] + 3*M[:, 2]
col5_check = -4*M[:, 0] + 5*M[:, 1] - 2*M[:, 2]
print("Rank(M):", rank)
print("Col4 match:", np.allclose(M[:, 3], col4_check))
print("Col5 match:", np.allclose(M[:, 4], col5_check))`,
      pythonExpectedOutput: `Rank(M): 3
Col4 match: True
Col5 match: True`,
      recap: [
        '$\\text{Col}(A)$ is the set of all reachable outputs $Ax$.',
        '$\\text{Rank}(A) = \\dim(\\text{Col}(A))$ equals the count of non-zero pivots in RREF.',
      ],
      traceEdges: [
        { from: 'd3t2-M-r0c0', to: 'd3t2-res-step1' },
        { from: 'd3t2-res-step1', to: 'd3t2-res-step2' },
        { from: 'd3t2-res-step2', to: 'd3t2-res-rref' },
        { from: 'd3t2-term-rank', to: 'd3t2-res-rref' },
      ],
    },
    {
      id: 'd3t3',
      dayNumber: 3,
      topicNumber: 3,
      title: 'Null Space (Kernel: Ax = 0) & Nullity (Information Crushed to Zero)',
      subtitle: 'Identifying Blind-Spot Directions and Invariant Perturbations in Perception Layers',
      definition:
        'The Null Space (or Kernel) of a matrix $A \\in \\mathbb{R}^{m \\times n}$ is the set of all input vectors mapped to zero: $\\text{Ker}(A) = \\{x \\in \\mathbb{R}^n : Ax = 0\\}$. Its dimension $\\text{Nullity}(A) = \\dim(\\text{Ker}(A))$ counts how many independent directions are crushed to zero.',
      roleInML:
        'Any perturbation $\\delta \\in \\text{Ker}(A)$ added to an input $x$ leaves the layer output unchanged ($A(x + \\delta) = Ax + 0 = Ax$). In LiDAR/vision perception and adversarial ML, large null spaces create blind spots where drastically different inputs produce identical intermediate activations.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Ker}(A) = \\{x \\in \\mathbb{R}^n : A x = 0\\}, \\qquad A(x + \\alpha v_{\\text{null}}) = A x',
        clickableTerms: [
          { id: 'd3t3-term-ker', latex: '\\text{Ker}(A)', label: 'Null Space' },
          { id: 'd3t3-term-free', latex: 'x_{\\text{free}}', label: 'Free Variables' },
          { id: 'd3t3-term-nullity', latex: '\\text{Nullity}(A)', label: 'Kernel Dimension' },
        ],
        explanationSteps: [
          'Reduce $A$ to RREF to separate pivot variables from {{d3t3-term-free|free variables|Formula-Defined}}.',
          'Set one free variable to $1$ and the rest to $0$ per basis vector to span {{d3t3-term-ker|Ker(A)|Formula-Defined}}.',
          'The number of free columns equals {{d3t3-term-nullity|Nullity(A)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd3t3_null_space_3d',
        title: '3D Null Space Line & Invisible Perturbation x + α·v_null',
        caption:
          'Slide α along the red Null Space line; input x moves to x + α·v_null in ℝ³, yet the projected output Ax stays 100% blind to the shift.',
        is3D: true,
        controls: [
          { id: 't', label: 'Kernel Shift α', min: -1.5, max: 1.5, step: 0.1, defaultValue: 1.2 },
        ],
      },
      example: {
        scenarioTitle: 'Autonomous LiDAR Sensor Projection Blind-Spot Kernel Derivation',
        problemStatement:
          'A LiDAR perception layer projects 5-channel point-cloud descriptors into 4 latent features via a $4 \\times 5$ matrix $A$. Reduce $A$ to RREF, solve $Ax = 0$ completely to find the Null Space basis vectors $v_1, v_2 \\in \\mathbb{R}^5$, verify $Av_1 = 0$ and $Av_2 = 0$, and compute $\\text{Nullity}(A)$.',
        matrices: [
          {
            id: 'd3t3-mat-A',
            symbol: 'A',
            label: 'LiDAR Sensor Projection Matrix',
            rowLabels: ['Latent 1', 'Latent 2', 'Latent 3', 'Latent 4'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [1, 5, -3, 16, -21],
              [2, 8, 6, 14, -10],
              [-4, 7, 9, 20, -30],
              [10, -6, 12, -50, 98],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd3t3-A',
          },
        ],
        givenValuesRich:
          'Goal system: $Ax = 0$ with $x = [x_1, x_2, x_3, x_4, x_5]^T$. Start elimination from {{d3t3-A-r0c0|A₁₁ = 1|User-Defined}}.',
        steps: [
          {
            id: 'd3t3-s1',
            title: 'Forward Elimination Below Pivot 1 (R₂-2R₁, R₃+4R₁, R₄-10R₁)',
            formulaRich: 'Eliminate column 1 below row 1.',
            arithmeticRich:
              'R₂\' = [0, 8-10, 6+6, 14-32, -10+42] = [0, -2, 12, -18, 32] → ÷(-2) = [0, 1, -6, 9, -16] | R₃\' = [0, 7+20, 9-12, 20+64, -30-84] = [0, 27, -3, 84, -114] | R₄\' = [0, -6-50, 12+30, -50-160, 98+210] = [0, -56, 42, -210, 308].',
            resultId: 'd3t3-res-elim1',
            resultDisplay: 'Pivot 2 row: [0, 1, -6, 9, -16]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t3-s2',
            title: 'Eliminate Column 2 and Column 3 to Obtain RREF(A)',
            formulaRich: 'Clear column 2 using R₂\', then normalize Pivot 3 and back-substitute.',
            arithmeticRich:
              'R₃\'\' = R₃\' - 27R₂\' = [0, 0, -3+162, 84-243, -114+432] = [0, 0, 159, -159, 318] → ÷159 = [0, 0, 1, -1, 2] | R₄\'\' = R₄\' + 56R₂\' = [0, 0, -294, 294, -588] = -294·R₃ → [0, 0, 0, 0, 0].  Back-substitute R₃ into R₂ and R₁: R₂ = [0, 1, 0, 3, -4], R₁ = [1, 0, 0, -2, 5].',
            resultId: 'd3t3-res-rref',
            resultDisplay: 'RREF: [1,0,0,-2,5; 0,1,0,3,-4; 0,0,1,-1,2; 0,0,0,0,0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t3-s3',
            title: 'Solve x₁, x₂, x₃ in Terms of Free Variables x₄, x₅ and Verify Av₁ = 0',
            formulaRich: 'Write $x_1 = 2x_4 - 5x_5$, $x_2 = -3x_4 + 4x_5$, $x_3 = x_4 - 2x_5$.',
            arithmeticRich:
              'Set (x₄=1, x₅=0) → v₁ = [2, -3, 1, 1, 0]ᵀ.  Set (x₄=0, x₅=1) → v₂ = [-5, 4, -2, 0, 1]ᵀ.  Verify row 1 of Av₁: 1(2) + 5(-3) - 3(1) + 16(1) - 21(0) = 2 - 15 - 3 + 16 + 0 = 0.  Verify row 1 of Av₂: 1(-5) + 5(4) - 3(-2) + 16(0) - 21(1) = -5 + 20 + 6 + 0 - 21 = 0.',
            resultId: 'd3t3-res-null',
            resultDisplay: 'v₁ = [2,-3,1,1,0]ᵀ, v₂ = [-5,4,-2,0,1]ᵀ, Nullity = 2',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Any LiDAR input shift inside $\\text{span}\\{v_1, v_2\\}$ ({{d3t3-res-null|Nullity(A) = 2|Formula-Defined}}) produces zero latent activation change ($Av_1 = Av_2 = 0$).',
      },
      pythonCode: `import numpy as np

A = np.array([
    [ 1,  5, -3,  16, -21],
    [ 2,  8,  6,  14, -10],
    [-4,  7,  9,  20, -30],
    [10, -6, 12, -50,  98]
], dtype=np.float64)

v1 = np.array([ 2, -3,  1, 1, 0], dtype=np.float64)
v2 = np.array([-5,  4, -2, 0, 1], dtype=np.float64)

print("A @ v1:", A @ v1)
print("A @ v2:", A @ v2)
print("Rank:", np.linalg.matrix_rank(A), "Nullity:", A.shape[1] - np.linalg.matrix_rank(A))`,
      pythonExpectedOutput: `A @ v1: [0. 0. 0. 0.]
A @ v2: [0. 0. 0. 0.]
Rank: 3 Nullity: 2`,
      recap: [
        'Null space $\\text{Ker}(A) = \\{x : Ax = 0\\}$ captures every direction annihilated by the transformation.',
        'Each free variable in RREF contributes one independent basis vector to $\\text{Ker}(A)$.',
      ],
      traceEdges: [
        { from: 'd3t3-A-r0c0', to: 'd3t3-res-elim1' },
        { from: 'd3t3-res-elim1', to: 'd3t3-res-rref' },
        { from: 'd3t3-res-rref', to: 'd3t3-res-null' },
        { from: 'd3t3-term-nullity', to: 'd3t3-res-null' },
      ],
    },
    {
      id: 'd3t4',
      dayNumber: 3,
      topicNumber: 4,
      title: 'Rank-Nullity Theorem (n = Rank(A) + Nullity(A)) in Autoencoders & LoRA',
      subtitle: 'Conservation of Dimensions Between Preserved Signal and Crushed Subspaces',
      definition:
        'For any matrix $A \\in \\mathbb{R}^{m \\times n}$ with $n$ input columns, the Rank-Nullity Theorem states that input dimension $n$ splits cleanly into the dimension of preserved output information ($\\text{Rank}(A)$) plus the dimension of crushed kernel information ($\\text{Nullity}(A)$): $n = \\text{Rank}(A) + \\text{Nullity}(A)$.',
      roleInML:
        'In Autoencoders, compressing $n$ input features into an $r$-dimensional bottleneck forces at least $n - r$ input directions into the null space unless nonlinear decoding unfolds them. In LoRA ($\\Delta W = B A$ with rank $r \\ll d$), constraining $\\text{Rank}(\\Delta W) \\le r$ reduces fine-tuning parameters by $>99\\%$ while restricting updates to a low-dimensional task subspace.',
      mathWorking: {
        mainFormulaLatex:
          'n = \\text{Rank}(A) + \\text{Nullity}(A), \\qquad \\text{LoRA Params} = r(m + n) \\ll m \\cdot n',
        clickableTerms: [
          { id: 'd3t4-term-n', latex: 'n', label: 'Input Dimensions' },
          { id: 'd3t4-term-rank', latex: '\\text{Rank}(A)', label: 'Preserved Subspace' },
          { id: 'd3t4-term-null', latex: '\\text{Nullity}(A)', label: 'Crushed Subspace' },
        ],
        explanationSteps: [
          'Every column of $A$ is either a pivot column contributing $+1$ to {{d3t4-term-rank|Rank(A)|Formula-Defined}} or a free column contributing $+1$ to {{d3t4-term-null|Nullity(A)|Formula-Defined}}.',
          'Therefore their sum always equals total input columns {{d3t4-term-n|n|User-Defined}}.',
          'In LoRA, factoring an $m \\times n$ weight update through rank $r$ enforces $\\text{Nullity} \\ge n - r$ in exchange for $r(m+n)$ parameter efficiency.',
        ],
      },
      visual: {
        kind: 'd3t4_rank_nullity_3d',
        title: 'Dimension Conservation Budget: Rank(W) + Nullity(W) = 5',
        caption:
          'Adjust bottleneck rank r to observe the exact zero-sum trade-off between preserved feature dimensions (Rank) and discarded kernel dimensions (Nullity).',
        is3D: false,
        controls: [
          { id: 'rank', label: 'Bottleneck Rank r', min: 1, max: 4, step: 1, defaultValue: 3 },
        ],
      },
      example: {
        scenarioTitle: 'Autoencoder Encoder Bottleneck & LoRA Parameter Conservation Audit',
        problemStatement:
          'An autoencoder encoder maps 5D tabular inputs to 4D latent logits via a $4 \\times 5$ weight matrix $W_{\\text{enc}}$ and bias vector $b_{\\text{enc}}$. Compute $\\text{Rank}(W_{\\text{enc}})$ and $\\text{Nullity}(W_{\\text{enc}})$, verify $n = \\text{Rank} + \\text{Nullity}$, evaluate $z = W_{\\text{enc}} x + b_{\\text{enc}}$, and calculate LoRA parameter savings if deployed at rank $r=3$ on a $4096 \\times 4096$ transformer matrix.',
        matrices: [
          {
            id: 'd3t4-mat-W',
            symbol: 'W_enc',
            label: 'Autoencoder Encoder Weight Matrix',
            rowLabels: ['Latent z₁', 'Latent z₂', 'Latent z₃', 'Latent z₄'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [2, 6, -1, -12, 32],
              [3, 10, 4, -10, 20],
              [-5, 9, 7, -33, 13],
              [12, -7, 14, 97, -143],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd3t4-W',
          },
        ],
        weightLayers: [
          {
            layerName: 'Encoder Bias Vector (paired with W_enc weights)',
            weights: [
              { id: 'd3t4-x0', symbol: 'x₁', value: 1.0, tag: 'User-Defined' },
              { id: 'd3t4-x1', symbol: 'x₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd3t4-x2', symbol: 'x₃', value: 2.0, tag: 'User-Defined' },
              { id: 'd3t4-x3', symbol: 'x₄', value: 0.25, tag: 'User-Defined' },
              { id: 'd3t4-x4', symbol: 'x₅', value: -0.75, tag: 'User-Defined' },
            ],
            bias: { id: 'd3t4-b0', symbol: 'b₁', value: 0.5, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Input columns {{d3t4-n|n = 5|Constant}}; encoder biases b = [{{d3t4-b0|0.5|User-Defined}}, -0.3, 0.8, -0.2]. Full transformer layer size for LoRA comparison: {{d3t4-d|d = 4096|User-Defined}}, LoRA rank {{d3t4-r|r = 3|User-Defined}}.',
        steps: [
          {
            id: 'd3t4-s1',
            title: 'Verify Column Linear Dependencies & RREF to Find Rank(W_enc)',
            formulaRich: 'Eliminate rows to isolate pivot columns 1, 2, 3 and inspect columns 4 and 5.',
            arithmeticRich:
              'Notice Col 4 = 4·Col 1 - 3·Col 2 + 2·Col 3: check row 1 → 4(2) - 3(6) + 2(-1) = 8 - 18 - 2 = -12; row 2 → 4(3) - 3(10) + 2(4) = 12 - 30 + 8 = -10; row 3 → 4(-5) - 3(9) + 2(7) = -20 - 27 + 14 = -33; row 4 → 4(12) - 3(-7) + 2(14) = 48 + 21 + 28 = 97.  Col 5 = -2·Col 1 + 5·Col 2 - 6·Col 3: check row 1 → -2(2) + 5(6) - 6(-1) = -4 + 30 + 6 = 32; row 4 → -2(12) + 5(-7) - 6(14) = -24 - 35 - 84 = -143.  First 3 columns have det ≠ 0, so RREF has 3 pivots.',
            resultId: 'd3t4-res-rank',
            resultDisplay: 'Rank(W_enc) = 3',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t4-s2',
            title: 'Apply Rank-Nullity Theorem to Find Nullity(W_enc)',
            formulaRich: 'Compute $\\text{Nullity}(W_{\\text{enc}}) = n - \\text{Rank}(W_{\\text{enc}})$ and write kernel basis.',
            arithmeticRich:
              'Nullity = 5 - 3 = 2.  From Col 4 and Col 5 coefficients: v₁ = [-4, 3, -2, 1, 0]ᵀ, v₂ = [2, -5, 6, 0, 1]ᵀ.  Verify 3 + 2 = 5 = n.',
            resultId: 'd3t4-res-nullity',
            resultDisplay: 'Nullity(W_enc) = 2 (3 + 2 = 5)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd3t4-s3',
            title: 'Compute Forward Latent Vector z = W_enc x + b & LoRA Compression Ratio',
            formulaRich: 'Evaluate $z = W_{\\text{enc}} x + b$ and LoRA parameter reduction $1 - \\frac{r(2d)}{d^2}$.',
            arithmeticRich:
              'z₁ = 2(1)+6(-0.5)-1(2)-12(0.25)+32(-0.75)+0.5 = 2-3-2-3-24+0.5 = -29.5 | z₂ = 3(1)+10(-0.5)+4(2)-10(0.25)+20(-0.75)-0.3 = 3-5+8-2.5-15-0.3 = -11.8 | z₃ = -5-4.5+14-8.25-9.75+0.8 = -12.7 | z₄ = 12+3.5+28+24.25+107.25-0.2 = 174.8.  LoRA: Full = 4096×4096 = 16,777,216 params; Rank-3 BA = 3×(4096+4096) = 24,576 params → 99.85% reduction.',
            resultId: 'd3t4-res-lora',
            resultDisplay: 'z = [-29.5, -11.8, -12.7, 174.8], LoRA saves 99.85%',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Rank-Nullity confirms exact conservation {{d3t4-res-nullity|Rank(3) + Nullity(2) = 5|Formula-Defined}}, and rank-3 LoRA factorization cuts $4096^2$ parameters by {{d3t4-res-lora|99.85%|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W_enc = np.array([
    [ 2,  6, -1, -12,   32],
    [ 3, 10,  4, -10,   20],
    [-5,  9,  7, -33,   13],
    [12, -7, 14,  97, -143]
], dtype=np.float64)
b = np.array([0.5, -0.3, 0.8, -0.2], dtype=np.float64)
x = np.array([1.0, -0.5, 2.0, 0.25, -0.75], dtype=np.float64)

rank = np.linalg.matrix_rank(W_enc)
nullity = W_enc.shape[1] - rank
z = W_enc @ x + b
lora_ratio = 1.0 - (3 * (4096 + 4096)) / (4096 * 4096)

print(f"Rank={rank}, Nullity={nullity}, Sum={rank + nullity}")
print("z:", np.round(z, 2))
print(f"LoRA parameter reduction: {lora_ratio * 100:.2f}%")`,
      pythonExpectedOutput: `Rank=3, Nullity=2, Sum=5
z: [-29.5 -11.8 -12.7 174.8]
LoRA parameter reduction: 99.85%`,
      recap: [
        'Rank-Nullity Theorem: $n = \\text{Rank}(A) + \\text{Nullity}(A)$ always holds for any $m \\times n$ matrix.',
        'Autoencoders and LoRA trade higher nullity ($n - r$) for compact rank-$r$ representations.',
      ],
      traceEdges: [
        { from: 'd3t4-W-r0c0', to: 'd3t4-res-rank' },
        { from: 'd3t4-res-rank', to: 'd3t4-res-nullity' },
        { from: 'd3t4-n', to: 'd3t4-res-nullity' },
        { from: 'd3t4-x0', to: 'd3t4-res-lora' },
        { from: 'd3t4-b0', to: 'd3t4-res-lora' },
      ],
    },
  ],
};
