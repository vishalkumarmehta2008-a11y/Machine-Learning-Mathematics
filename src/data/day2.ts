import type { DayModule } from '../types/notes';

export const day2Module: DayModule = {
  dayNumber: 2,
  title: 'Inner Products, Orthogonality, Gram-Schmidt & QR',
  shortLabel: 'Inner Products & QR',
  mlApplication: 'Preserving Gradient Norms Across Deep Layers at Initialization',
  topics: [
    {
      id: 'd2t1',
      dayNumber: 2,
      topicNumber: 1,
      title: 'Inner Products (<u, v> = uᵀv) & Dot Product as Geometric Projection',
      subtitle: 'Decomposing Vectors into Aligned Signal and Orthogonal Residual Components',
      definition:
        'The Euclidean inner product $\\langle u, v \\rangle = u^T v = \\sum_{i=1}^d u_i v_i$ maps two vectors to a scalar measuring directional alignment scaled by both lengths. Geometrically, projecting vector $u$ onto vector $v$ yields $\\text{proj}_v(u) = \\frac{u^T v}{v^T v} v$, leaving a perpendicular residual $u - \\text{proj}_v(u)$.',
      roleInML:
        'Every attention logit $q^T k$, linear neuron $w^T x$, and linear regression projection onto a feature subspace relies on inner products. Orthogonal projection isolates the part of a representation explained by a concept vector (e.g., removing gender bias subspaces from embeddings).',
      mathWorking: {
        mainFormulaLatex:
          '\\langle u, v \\rangle = u^T v, \\qquad \\text{proj}_v(u) = \\frac{u^T v}{v^T v} v',
        clickableTerms: [
          { id: 'd2t1-term-uv', latex: 'u^T v', label: 'Inner Product' },
          { id: 'd2t1-term-vv', latex: 'v^T v', label: 'Denominator Energy' },
          { id: 'd2t1-term-proj', latex: '\\text{proj}_v(u)', label: 'Vector Projection' },
        ],
        explanationSteps: [
          'Compute the dot product {{d2t1-term-uv|uᵀv|Formula-Defined}} to measure signed overlap between $u$ and $v$.',
          'Divide by {{d2t1-term-vv|vᵀv = ‖v‖₂²|Formula-Defined}} to obtain the dimensionless scalar projection coefficient $\\alpha$.',
          'Multiply $\\alpha$ by $v$ to get {{d2t1-term-proj|proj_v(u)|Formula-Defined}}; the residual $r = u - \\text{proj}_v(u)$ satisfies $\\langle r, v \\rangle = 0$.',
        ],
      },
      visual: {
        kind: 'd2t1_inner_proj_3d',
        title: '3D Orthogonal Projection & Perpendicular Residual',
        caption:
          'Drag sliders for u₁ and u₂ to watch the green projection slide along v while the dashed red residual stays strictly perpendicular to v.',
        is3D: true,
        controls: [
          { id: 'ux', label: 'Vector u₁', min: -1.0, max: 3.0, step: 0.2, defaultValue: 2.0 },
          { id: 'uy', label: 'Vector u₂', min: -1.0, max: 3.0, step: 0.2, defaultValue: 1.5 },
        ],
      },
      example: {
        scenarioTitle: 'Retrieval Cross-Encoder Query Projection onto Key Subspace',
        problemStatement:
          'A retrieval attention head stores 4 candidate key vectors in $K \\in \\mathbb{R}^{4 \\times 5}$. Using query $q = [2.0, 1.0, -2.0, 1.0, 2.0]^T$ and key $k_1 = [1.0, 2.0, -2.0, 0.0, 4.0]^T$ (note $\\|k_1\\|_2^2 = 25$), compute $\\langle q, k_1 \\rangle$, the vector projection $\\text{proj}_{k_1}(q)$, and verify that the residual $r = q - \\text{proj}_{k_1}(q)$ is orthogonal to $k_1$.',
        matrices: [
          {
            id: 'd2t1-mat-K',
            symbol: 'K',
            label: 'Candidate Key Vectors Matrix',
            rowLabels: ['Key k₁', 'Key k₂', 'Key k₃', 'Key k₄'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.0, 2.0, -2.0, 0.0, 4.0],
              [-0.8, 1.4, 2.2, -1.3, 0.6],
              [2.5, -1.6, 0.3, 1.9, -2.1],
              [0.7, 2.8, -2.4, 1.1, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd2t1-K',
          },
        ],
        givenValuesRich:
          'Query vector: q = [{{d2t1-q0|2.0|User-Defined}}, {{d2t1-q1|1.0|User-Defined}}, {{d2t1-q2|-2.0|User-Defined}}, {{d2t1-q3|1.0|User-Defined}}, {{d2t1-q4|2.0|User-Defined}}].',
        steps: [
          {
            id: 'd2t1-s1',
            title: 'Inner Product <q, k₁> and Key Energy <k₁, k₁>',
            formulaRich: 'Compute $q^T k_1 = \\sum q_i k_{1,i}$ and $k_1^T k_1 = \\sum k_{1,i}^2$.',
            arithmeticRich:
              'qᵀk₁ = (2.0×1.0) + (1.0×2.0) + (-2.0×-2.0) + (1.0×0.0) + (2.0×4.0) = 2.0 + 2.0 + 4.0 + 0.0 + 8.0 = 16.0.  k₁ᵀk₁ = 1.0² + 2.0² + (-2.0)² + 0.0² + 4.0² = 1 + 4 + 4 + 0 + 16 = 25.0.',
            resultId: 'd2t1-res-dot',
            resultDisplay: '<q, k₁> = 16.0, <k₁, k₁> = 25.0',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t1-s2',
            title: 'Vector Projection proj_{k₁}(q)',
            formulaRich: 'Compute scalar ratio $\\alpha = 16.0 / 25.0 = 0.64$ and multiply by $k_1$.',
            arithmeticRich:
              '0.64 × [1.0, 2.0, -2.0, 0.0, 4.0] = [0.64×1.0, 0.64×2.0, 0.64×-2.0, 0.64×0.0, 0.64×4.0]',
            resultId: 'd2t1-res-proj',
            resultDisplay: 'proj = [0.64, 1.28, -1.28, 0.00, 2.56]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t1-s3',
            title: 'Orthogonal Residual r = q - proj_{k₁}(q) & Verification',
            formulaRich: 'Subtract projection from $q$ and verify $\\langle r, k_1 \\rangle = 0$.',
            arithmeticRich:
              'r = [2.0-0.64, 1.0-1.28, -2.0-(-1.28), 1.0-0.00, 2.0-2.56] = [1.36, -0.28, -0.72, 1.00, -0.56].  Check <r, k₁> = (1.36×1) + (-0.28×2) + (-0.72×-2) + (1.00×0) + (-0.56×4) = 1.36 - 0.56 + 1.44 + 0 - 2.24 = 0.00.',
            resultId: 'd2t1-res-resid',
            resultDisplay: 'r = [1.36, -0.28, -0.72, 1.00, -0.56], <r, k₁> = 0',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Projection decomposes query $q$ into aligned component {{d2t1-res-proj|[0.64, 1.28, -1.28, 0.00, 2.56]|Formula-Defined}} plus strictly perpendicular residual {{d2t1-res-resid|r|Formula-Defined}} with zero inner product.',
      },
      pythonCode: `import numpy as np

K = np.array([
    [ 1.0,  2.0, -2.0,  0.0,  4.0],
    [-0.8,  1.4,  2.2, -1.3,  0.6],
    [ 2.5, -1.6,  0.3,  1.9, -2.1],
    [ 0.7,  2.8, -2.4,  1.1, -0.4]
], dtype=np.float64)
q = np.array([2.0, 1.0, -2.0, 1.0, 2.0], dtype=np.float64)
k1 = K[0]

alpha = np.dot(q, k1) / np.dot(k1, k1)
proj = alpha * k1
r = q - proj

print("dot(q, k1):", np.dot(q, k1), "dot(k1, k1):", np.dot(k1, k1))
print("proj:", proj)
print("residual:", r)
print("dot(r, k1):", round(float(np.dot(r, k1)), 10))`,
      pythonExpectedOutput: `dot(q, k1): 16.0 dot(k1, k1): 25.0
proj: [ 0.64  1.28 -1.28  0.    2.56]
residual: [ 1.36 -0.28 -0.72  1.   -0.56]
dot(r, k1): 0.0`,
      recap: [
        'Inner product $\\langle u, v \\rangle = u^T v$ measures directional alignment scaled by norms.',
        'Projection $\\text{proj}_v(u) = \\frac{u^T v}{v^T v} v$ leaves a residual strictly orthogonal to $v$.',
      ],
      traceEdges: [
        { from: 'd2t1-K-r0c0', to: 'd2t1-res-dot' },
        { from: 'd2t1-q0', to: 'd2t1-res-dot' },
        { from: 'd2t1-res-dot', to: 'd2t1-res-proj' },
        { from: 'd2t1-res-proj', to: 'd2t1-res-resid' },
      ],
    },
    {
      id: 'd2t2',
      dayNumber: 2,
      topicNumber: 2,
      title: 'Orthogonality (<u, v> = 0) & Orthonormal Basis Vectors',
      subtitle: 'Zero Cross-Interference Coordinate Frames and Parseval Energy Conservation',
      definition:
        'Two vectors are orthogonal when $\\langle u, v \\rangle = 0$. A set of vectors $\\{q_1, \\dots, q_d\\}$ forms an orthonormal basis if $\\langle q_i, q_j \\rangle = \\delta_{ij}$ (1 when $i=j$, 0 when $i \\ne j$). Coordinates in an orthonormal basis require no matrix inversion: $c_i = q_i^T x$.',
      roleInML:
        'Orthonormal bases power PCA principal components, Fourier/DCT positional encodings, disentangled representation probing, and orthogonal weight matrices ($Q^T Q = I$) that preserve gradient norms identically ($\\|Qx\\|_2 = \\|x\\|_2$).',
      mathWorking: {
        mainFormulaLatex:
          '\\langle q_i, q_j \\rangle = \\delta_{ij}, \\qquad x = \\sum_{i=1}^d (q_i^T x) q_i, \\qquad \\|x\\|_2^2 = \\sum_{i=1}^d c_i^2',
        clickableTerms: [
          { id: 'd2t2-term-delta', latex: '\\delta_{ij}', label: 'Kronecker Delta' },
          { id: 'd2t2-term-ci', latex: 'c_i = q_i^T x', label: 'Orthonormal Coordinate' },
          { id: 'd2t2-term-parseval', latex: '\\sum c_i^2', label: 'Parseval Energy' },
        ],
        explanationSteps: [
          'Verify {{d2t2-term-delta|⟨qᵢ, qⱼ⟩ = δᵢⱼ|Formula-Defined}} so basis axes have unit length and zero overlap.',
          'Project any signal $x$ onto each axis with a single dot product {{d2t2-term-ci|cᵢ = qᵢᵀx|Formula-Defined}}.',
          'By Parseval’s identity, total energy {{d2t2-term-parseval|∑ cᵢ²|Formula-Defined}} equals $\\|x\\|_2^2$ exactly.',
        ],
      },
      visual: {
        kind: 'd2t2_orthonormal_basis_3d',
        title: '3D Rotating Orthonormal Frame & Parseval Energy Invariance',
        caption:
          'Rotate the orthonormal basis {q₁, q₂, q₃} by angle θ; individual coordinates c₁, c₂ shift, yet c₁² + c₂² + c₃² = ||s||₂² remains exact.',
        is3D: true,
        controls: [
          { id: 'theta', label: 'Basis Rotation θ', min: 0, max: 90, step: 5, defaultValue: 30, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Multi-Task Sensor Signal Disentanglement & Parseval Verification',
        problemStatement:
          'A wearable biosensor produces a $4 \\times 5$ embedding matrix $B$. We analyze Signal 1 ($s = b_1 = [1.4, -0.6, 2.2, 0.9, -1.7]^T$) using the complete 5D orthonormal probe basis $q_1=[0.6, 0.8, 0, 0, 0]^T$, $q_2=[-0.8, 0.6, 0, 0, 0]^T$, $q_3=[0, 0, 0.6, 0.8, 0]^T$, $q_4=[0, 0, -0.8, 0.6, 0]^T$, $q_5=[0, 0, 0, 0, 1]^T$. Verify orthonormality, compute coordinates $c_1..c_5$, and verify Parseval energy conservation.',
        matrices: [
          {
            id: 'd2t2-mat-B',
            symbol: 'B',
            label: 'Biosensor Feature Batch Matrix',
            rowLabels: ['Signal 1', 'Signal 2', 'Signal 3', 'Signal 4'],
            colLabels: ['ch₁', 'ch₂', 'ch₃', 'ch₄', 'ch₅'],
            values: [
              [1.4, -0.6, 2.2, 0.9, -1.7],
              [-1.2, 0.7, 1.9, -0.5, 2.3],
              [2.1, -1.8, 0.4, 1.5, -0.9],
              [0.3, 2.6, -2.4, 1.1, 1.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd2t2-B',
          },
        ],
        givenValuesRich:
          'Orthonormal probe entries: {{d2t2-p6|0.6|User-Defined}}, {{d2t2-p8|0.8|User-Defined}}, {{d2t2-m8|-0.8|User-Defined}}, {{d2t2-p1|1.0|Constant}}.',
        steps: [
          {
            id: 'd2t2-s1',
            title: 'Verify Orthonormality <qᵢ, qⱼ> = δᵢⱼ',
            formulaRich: 'Check self-norms and cross dot products.',
            arithmeticRich:
              '||q₁||₂² = 0.6² + 0.8² = 0.36 + 0.64 = 1.00.  <q₁, q₂> = (0.6×-0.8) + (0.8×0.6) = -0.48 + 0.48 = 0.00.  <q₁, q₃> = 0 (disjoint coordinates).  <q₃, q₄> = (0.6×-0.8) + (0.8×0.6) = 0.00.',
            resultId: 'd2t2-res-ortho',
            resultDisplay: 'QᵀQ = I₅ (Exact Orthonormal)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t2-s2',
            title: 'Compute Orthonormal Coordinates cᵢ = qᵢᵀs',
            formulaRich: 'Project Signal 1 onto all five orthonormal vectors.',
            arithmeticRich:
              'c₁ = 0.6×1.4 + 0.8×(-0.6) = 0.84 - 0.48 = 0.36 | c₂ = -0.8×1.4 + 0.6×(-0.6) = -1.12 - 0.36 = -1.48 | c₃ = 0.6×2.2 + 0.8×0.9 = 1.32 + 0.72 = 2.04 | c₄ = -0.8×2.2 + 0.6×0.9 = -1.76 + 0.54 = -1.22 | c₅ = 1.0×(-1.7) = -1.70.',
            resultId: 'd2t2-res-coords',
            resultDisplay: 'c = [0.36, -1.48, 2.04, -1.22, -1.70]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t2-s3',
            title: 'Parseval Energy Verification ||s||₂² = ∑ cᵢ²',
            formulaRich: 'Compare sum of squared raw entries against sum of squared orthonormal coordinates.',
            arithmeticRich:
              '||s||₂² = 1.4² + (-0.6)² + 2.2² + 0.9² + (-1.7)² = 1.96 + 0.36 + 4.84 + 0.81 + 2.89 = 10.86.  ∑ cᵢ² = 0.36² + (-1.48)² + 2.04² + (-1.22)² + (-1.70)² = 0.1296 + 2.1904 + 4.1616 + 1.4884 + 2.8900 = 10.8600.',
            resultId: 'd2t2-res-parseval',
            resultDisplay: '||s||₂² = ∑ cᵢ² = 10.8600',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Rotation into the orthonormal probe frame preserves exact signal energy {{d2t2-res-parseval|10.8600|Formula-Defined}} with zero cross-channel interference.',
      },
      pythonCode: `import numpy as np

B = np.array([
    [ 1.4, -0.6,  2.2,  0.9, -1.7],
    [-1.2,  0.7,  1.9, -0.5,  2.3],
    [ 2.1, -1.8,  0.4,  1.5, -0.9],
    [ 0.3,  2.6, -2.4,  1.1,  1.7]
], dtype=np.float64)

Q = np.array([
    [ 0.6,  0.8,  0.0,  0.0, 0.0],
    [-0.8,  0.6,  0.0,  0.0, 0.0],
    [ 0.0,  0.0,  0.6,  0.8, 0.0],
    [ 0.0,  0.0, -0.8,  0.6, 0.0],
    [ 0.0,  0.0,  0.0,  0.0, 1.0]
], dtype=np.float64)

s = B[0]
c = Q @ s
print("Max |Q^T Q - I|:", np.max(np.abs(Q.T @ Q - np.eye(5))))
print("Coordinates c:", np.round(c, 4))
print("||s||^2:", round(float(np.dot(s, s)), 4), "sum(c^2):", round(float(np.dot(c, c)), 4))`,
      pythonExpectedOutput: `Max |Q^T Q - I|: 0.0
Coordinates c: [ 0.36 -1.48  2.04 -1.22 -1.7 ]
||s||^2: 10.86 sum(c^2): 10.86`,
      recap: [
        'Orthonormal basis satisfies $\\langle q_i, q_j \\rangle = \\delta_{ij}$ ($Q^T Q = I$).',
        'Basis expansion needs no inverse: $c = Q^T x$, and Parseval guarantees $\\|c\\|_2 = \\|x\\|_2$.',
      ],
      traceEdges: [
        { from: 'd2t2-B-r0c0', to: 'd2t2-res-coords' },
        { from: 'd2t2-p6', to: 'd2t2-res-coords' },
        { from: 'd2t2-p8', to: 'd2t2-res-coords' },
        { from: 'd2t2-res-ortho', to: 'd2t2-res-parseval' },
        { from: 'd2t2-res-coords', to: 'd2t2-res-parseval' },
      ],
    },
    {
      id: 'd2t3',
      dayNumber: 2,
      topicNumber: 3,
      title: 'Gram-Schmidt Orthogonalization Process',
      subtitle: 'Iteratively Subtracting Duplicate Projections to Construct an Orthonormal Basis',
      definition:
        'Given linearly independent vectors $\\{a_1, a_2, \\dots, a_k\\}$, the Gram-Schmidt process constructs orthogonal vectors $u_i$ by subtracting from $a_i$ its projection onto every previously constructed orthonormal vector $q_1, \\dots, q_{i-1}$, then normalizing $q_i = u_i / \\|u_i\\|_2$.',
      roleInML:
        'Gram-Schmidt orthogonalizes correlated tabular features (preventing multicollinearity in linear models), builds orthogonal weight subspaces in continual learning (OGD), and generates orthonormal Krylov bases in conjugate gradient / Lanczos solvers.',
      mathWorking: {
        mainFormulaLatex:
          'u_i = a_i - \\sum_{j=1}^{i-1} \\langle a_i, q_j \\rangle q_j, \\qquad q_i = \\frac{u_i}{\\|u_i\\|_2}',
        clickableTerms: [
          { id: 'd2t3-term-ai', latex: 'a_i', label: 'Correlated Vector' },
          { id: 'd2t3-term-proj', latex: '\\langle a_i, q_j \\rangle q_j', label: 'Duplicate Projection' },
          { id: 'd2t3-term-ui', latex: 'u_i', label: 'Orthogonal Residual' },
          { id: 'd2t3-term-qi', latex: 'q_i', label: 'Normalized Basis Vector' },
        ],
        explanationSteps: [
          'Initialize $u_1 = a_1$ and normalize to get the first unit axis $q_1 = u_1 / \\|u_1\\|_2$.',
          'For each subsequent vector {{d2t3-term-ai|aᵢ|User-Defined}}, subtract all {{d2t3-term-proj|duplicate projections|Formula-Defined}} along earlier unit axes.',
          'Normalize the pure orthogonal remainder {{d2t3-term-ui|uᵢ|Formula-Defined}} to obtain {{d2t3-term-qi|qᵢ|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd2t3_gram_schmidt_3d',
        title: '3D Gram-Schmidt Orthogonalization from Correlated Features',
        caption:
          'Increase correlation skew between raw features a₁ and a₂; Gram-Schmidt still extracts strictly perpendicular unit vectors q₁ and q₂.',
        is3D: true,
        controls: [
          { id: 'skew', label: 'Feature Correlation Skew', min: 0.1, max: 1.8, step: 0.1, defaultValue: 0.9 },
        ],
      },
      example: {
        scenarioTitle: 'Ad-Click Ranking Feature Orthogonalization (Full 3-Vector Gram-Schmidt)',
        problemStatement:
          'An ad-click ranking pipeline records a $4 \\times 5$ correlated user-behavior feature matrix $A$. Run Gram-Schmidt on the first three rows $a_1, a_2, a_3 \\in \\mathbb{R}^5$ step-by-step from scratch to produce orthonormal vectors $q_1, q_2, q_3$ and verify $\\langle q_1, q_2 \\rangle = 0$ and $\\langle q_2, q_3 \\rangle = 0$.',
        matrices: [
          {
            id: 'd2t3-mat-A',
            symbol: 'A',
            label: 'Correlated Ad-Click Feature Matrix',
            rowLabels: ['Feature a₁', 'Feature a₂', 'Feature a₃', 'Feature a₄'],
            colLabels: ['u₁', 'u₂', 'u₃', 'u₄', 'u₅'],
            values: [
              [0.6, -0.8, 1.2, 1.6, 2.0],
              [1.8, -0.4, 2.6, 0.2, 3.0],
              [-1.1, 2.4, 0.5, -1.7, 1.4],
              [2.8, 1.3, -2.2, 0.9, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd2t3-A',
          },
        ],
        givenValuesRich:
          'First row vector chosen with exact integer norm: ||a₁||₂ = √(0.6² + (-0.8)² + 1.2² + 1.6² + 2.0²) = √(0.36 + 0.64 + 1.44 + 2.56 + 4.00) = √9 = {{d2t3-n1|3.0|Formula-Defined}}.',
        steps: [
          {
            id: 'd2t3-s1',
            title: 'Step 1: Normalize a₁ to Obtain q₁',
            formulaRich: 'Compute $q_1 = a_1 / \\|a_1\\|_2$.',
            arithmeticRich:
              'q₁ = [0.6/3, -0.8/3, 1.2/3, 1.6/3, 2.0/3] = [0.2000, -0.2667, 0.4000, 0.5333, 0.6667].',
            resultId: 'd2t3-res-q1',
            resultDisplay: 'q₁ = [0.2000, -0.2667, 0.4000, 0.5333, 0.6667]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t3-s2',
            title: 'Step 2: Subtract Projection from a₂ to Obtain u₂ and q₂',
            formulaRich: 'Compute $r_{12} = \\langle a_2, q_1 \\rangle$, $u_2 = a_2 - r_{12} q_1$, and $q_2 = u_2 / \\|u_2\\|_2$.',
            arithmeticRich:
              'r₁₂ = 1.8(0.2) + (-0.4)(-0.2667) + 2.6(0.4) + 0.2(0.5333) + 3.0(0.6667) = 0.36 + 0.1067 + 1.04 + 0.1067 + 2.00 = 3.6133.  u₂ = a₂ - 3.6133·q₁ = [1.8-0.7227, -0.4+0.9636, 2.6-1.4453, 0.2-1.9271, 3.0-2.4089] = [1.0773, 0.5636, 1.1547, -1.7271, 0.5911].  ||u₂||₂ = √(1.1606 + 0.3176 + 1.3333 + 2.9829 + 0.3494) = √6.1438 = 2.4787.  q₂ = u₂ / 2.4787.',
            resultId: 'd2t3-res-q2',
            resultDisplay: 'q₂ = [0.4346, 0.2274, 0.4658, -0.6968, 0.2385]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t3-s3',
            title: 'Step 3: Subtract Projections onto q₁ and q₂ from a₃ to Obtain q₃',
            formulaRich: 'Compute $u_3 = a_3 - \\langle a_3, q_1 \\rangle q_1 - \\langle a_3, q_2 \\rangle q_2$ and normalize.',
            arithmeticRich:
              'r₁₃ = ⟨a₃, q₁⟩ = -0.6333, r₂₃ = ⟨a₃, q₂⟩ = 1.8189.  u₃ = [-1.1, 2.4, 0.5, -1.7, 1.4] - (-0.6333)·q₁ - (1.8189)·q₂ = [-1.7639, 1.8176, -0.0940, -0.0948, 1.3885].  ||u₃||₂ = 2.8915.  q₃ = u₃ / 2.8915.',
            resultId: 'd2t3-res-q3',
            resultDisplay: 'q₃ = [-0.6100, 0.6286, -0.0325, -0.0328, 0.4802]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'All three vectors {{d2t3-res-q1|q₁|Formula-Defined}}, {{d2t3-res-q2|q₂|Formula-Defined}}, and {{d2t3-res-q3|q₃|Formula-Defined}} satisfy unit norm and pairwise dot products $< 10^{-15}$.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [ 0.6, -0.8,  1.2,  1.6,  2.0],
    [ 1.8, -0.4,  2.6,  0.2,  3.0],
    [-1.1,  2.4,  0.5, -1.7,  1.4],
    [ 2.8,  1.3, -2.2,  0.9, -0.7]
], dtype=np.float64)

q1 = A[0] / np.linalg.norm(A[0])
r12 = np.dot(A[1], q1)
u2 = A[1] - r12 * q1
q2 = u2 / np.linalg.norm(u2)

r13, r23 = np.dot(A[2], q1), np.dot(A[2], q2)
u3 = A[2] - r13 * q1 - r23 * q2
q3 = u3 / np.linalg.norm(u3)

print("q1:", np.round(q1, 4))
print("q2:", np.round(q2, 4))
print("q3:", np.round(q3, 4))
print("dot(q1,q2), dot(q2,q3):", round(float(np.dot(q1, q2)), 10), round(float(np.dot(q2, q3)), 10))`,
      pythonExpectedOutput: `q1: [ 0.2    -0.2667  0.4     0.5333  0.6667]
q2: [ 0.4346  0.2274  0.4658 -0.6968  0.2385]
q3: [-0.61    0.6286 -0.0325 -0.0328  0.4802]
dot(q1,q2), dot(q2,q3): 0.0 0.0`,
      recap: [
        'Gram-Schmidt peels away already-captured directions via $u_i = a_i - \\sum_{j<i} (a_i^T q_j) q_j$.',
        'Every orthogonal basis spans the exact same subspace as the original correlated vectors.',
      ],
      traceEdges: [
        { from: 'd2t3-A-r0c0', to: 'd2t3-res-q1' },
        { from: 'd2t3-n1', to: 'd2t3-res-q1' },
        { from: 'd2t3-res-q1', to: 'd2t3-res-q2' },
        { from: 'd2t3-A-r1c0', to: 'd2t3-res-q2' },
        { from: 'd2t3-res-q2', to: 'd2t3-res-q3' },
        { from: 'd2t3-A-r2c0', to: 'd2t3-res-q3' },
      ],
    },
    {
      id: 'd2t4',
      dayNumber: 2,
      topicNumber: 4,
      title: 'QR Factorization (A = QR) & Orthogonal Weight Initialization',
      subtitle: 'Decomposing Weight Matrices to Preserve Forward & Gradient Norms Across Deep Networks',
      definition:
        'QR factorization expresses any full-column-rank matrix $M \\in \\mathbb{R}^{m \\times n}$ as $M = QR$, where $Q \\in \\mathbb{R}^{m \\times n}$ has orthonormal columns ($Q^T Q = I_n$) and $R \\in \\mathbb{R}^{n \\times n}$ is upper triangular with positive diagonal entries $R_{ii} = \\|u_i\\|_2$.',
      roleInML:
        '`torch.nn.init.orthogonal_` draws a random Gaussian matrix, runs QR factorization, and assigns the resulting orthonormal factor $Q$ as the initial layer weight matrix. Because $\\|Q x\\|_2 = \\|x\\|_2$ and $\\|Q^T g\\|_2 = \\|g\\|_2$, orthogonal initialization prevents exploding or vanishing gradients across dozens of deep layers.',
      mathWorking: {
        mainFormulaLatex:
          'M = Q R, \\qquad Q^T Q = I, \\qquad \\|Q^T g\\|_2 = \\|g\\|_2',
        clickableTerms: [
          { id: 'd2t4-term-M', latex: 'M', label: 'Raw Matrix' },
          { id: 'd2t4-term-Q', latex: 'Q', label: 'Orthonormal Factor' },
          { id: 'd2t4-term-R', latex: 'R', label: 'Upper Triangular Projections' },
        ],
        explanationSteps: [
          'Columns of {{d2t4-term-Q|Q|Formula-Defined}} come directly from Gram-Schmidt on columns of {{d2t4-term-M|M|User-Defined}}.',
          'Entries of {{d2t4-term-R|R|Formula-Defined}} store the projection scalars $R_{ji} = q_j^T m_i$ ($j < i$) and norms $R_{ii} = \\|u_i\\|_2$.',
          'Discarding $R$ and keeping $Q$ yields an isometric weight initializer preserving signal norms across epochs and layers.',
        ],
      },
      visual: {
        kind: 'd2t4_qr_grad_norm_3d',
        title: 'Gradient Norm Propagation Across 10 Layers: Orthogonal Q vs. Unscaled Gain',
        caption:
          'Adjust the unscaled weight gain slider to see non-orthogonal weights explode exponentially while QR orthogonal initialization stays locked at 1.0000.',
        is3D: false,
        controls: [
          { id: 'gain', label: 'Unscaled Layer Gain', min: 0.75, max: 1.45, step: 0.05, defaultValue: 1.25 },
        ],
      },
      example: {
        scenarioTitle: 'QR Factorization of 4×5 Layer Matrix & 4-Epoch Gradient Norm Training Check',
        problemStatement:
          'Given a $4 \\times 5$ raw weight matrix $A$, factorize $M = A^T \\in \\mathbb{R}^{5 \\times 4}$ into $M = QR$ ($Q \\in \\mathbb{R}^{5 \\times 4}$, $R \\in \\mathbb{R}^{4 \\times 4}$) for the first two columns explicitly and report full $R$. Then run 4 training epochs on a single-neuron orthogonal vs unscaled update $w^{(t)} = w^{(t-1)} - \\eta \\nabla L$, $L(w) = \\frac{1}{2}(w_1 x_1 + w_2 x_2 + b - y)^2$, rewriting the full formulas at every epoch.',
        matrices: [
          {
            id: 'd2t4-mat-A',
            symbol: 'A',
            label: 'Raw Unnormalized Layer Weight Matrix',
            rowLabels: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
            colLabels: ['in₁', 'in₂', 'in₃', 'in₄', 'in₅'],
            values: [
              [1.0, 2.0, -2.0, 4.0, 0.0],
              [2.5, 3.0, -1.0, 5.0, 0.5],
              [-1.5, 0.8, 3.2, -2.2, 1.8],
              [0.7, -2.6, 1.4, 2.9, -3.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd2t4-A',
          },
        ],
        weightLayers: [
          {
            layerName: '4-Epoch Training Probe Parameters (2 distinct weights + 1 bias)',
            weights: [
              { id: 'd2t4-w1', symbol: 'w₁⁽⁰⁾', value: 0.6, tag: 'User-Defined' },
              { id: 'd2t4-w2', symbol: 'w₂⁽⁰⁾', value: -0.8, tag: 'User-Defined' },
            ],
            bias: { id: 'd2t4-b', symbol: 'b⁽⁰⁾', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Training sample: {{d2t4-x1|x₁ = 1.0|User-Defined}}, {{d2t4-x2|x₂ = -0.5|User-Defined}}, target {{d2t4-yt|y_true = 2.0|User-Defined}}, learning rate {{d2t4-eta|η = 0.25|User-Defined}}.',
        steps: [
          {
            id: 'd2t4-s1',
            title: 'QR Step 1: Column 1 (m₁ = row 1 of A) → q₁ and R₁₁',
            formulaRich: 'Compute $R_{11} = \\|m_1\\|_2$ and $q_1 = m_1 / R_{11}$.',
            arithmeticRich:
              'R₁₁ = √(1² + 2² + (-2)² + 4² + 0²) = √(1 + 4 + 4 + 16 + 0) = √25 = 5.00.  q₁ = [1/5, 2/5, -2/5, 4/5, 0] = [0.20, 0.40, -0.40, 0.80, 0.00].',
            resultId: 'd2t4-res-q1',
            resultDisplay: 'R₁₁ = 5.00, q₁ = [0.20, 0.40, -0.40, 0.80, 0.00]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd2t4-s2',
            title: 'QR Step 2: Column 2 → R₁₂, u₂, R₂₂, q₂ and Full R',
            formulaRich: 'Compute $R_{12} = q_1^T m_2$, $u_2 = m_2 - R_{12} q_1$, and $R_{22} = \\|u_2\\|_2$.',
            arithmeticRich:
              'R₁₂ = 0.2(2.5) + 0.4(3.0) + (-0.4)(-1.0) + 0.8(5.0) + 0(0.5) = 0.50 + 1.20 + 0.40 + 4.00 = 6.10.  u₂ = [2.5-1.22, 3.0-2.44, -1.0+2.44, 5.0-4.88, 0.5-0] = [1.28, 0.56, 1.44, 0.12, 0.50].  R₂₂ = √(1.6384 + 0.3136 + 2.0736 + 0.0144 + 0.2500) = √4.29 = 2.0712.  q₂ = u₂ / 2.0712 = [0.6180, 0.2704, 0.6952, 0.0579, 0.2414].',
            resultId: 'd2t4-res-r2',
            resultDisplay: 'R₁₂ = 6.10, R₂₂ = 2.0712, ||q₂||₂ = 1.0000',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Pass, Loss Gradient & Weight Update',
            rewrittenFormulaLatex:
              '\\hat{y}^{(1)} = w_1^{(0)} x_1 + w_2^{(0)} x_2 + b^{(0)}, \\quad e^{(1)} = \\hat{y}^{(1)} - y_{\\text{true}}, \\quad w^{(1)} = w^{(0)} - \\eta e^{(1)} x',
            steps: [
              {
                id: 'd2t4-ep1-s',
                title: 'Epoch 1 Explicit Arithmetic',
                formulaRich: 'Plug initial orthogonal unit-norm weights ($0.6^2+(-0.8)^2=1$) into full formulas.',
                arithmeticRich:
                  'ŷ⁽¹⁾ = 0.6(1.0) + (-0.8)(-0.5) + 0.2 = 0.6 + 0.4 + 0.2 = 1.20 | e⁽¹⁾ = 1.20 - 2.00 = -0.80 | w₁⁽¹⁾ = 0.6 - 0.25(-0.80)(1.0) = 0.80 | w₂⁽¹⁾ = -0.8 - 0.25(-0.80)(-0.5) = -0.90 | b⁽¹⁾ = 0.2 - 0.25(-0.80) = 0.40.',
                resultId: 'd2t4-res-ep1',
                resultDisplay: 'w⁽¹⁾ = [0.80, -0.90], b⁽¹⁾ = 0.40',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Pass, Loss Gradient & Weight Update',
            rewrittenFormulaLatex:
              '\\hat{y}^{(2)} = w_1^{(1)} x_1 + w_2^{(1)} x_2 + b^{(1)}, \\quad e^{(2)} = \\hat{y}^{(2)} - y_{\\text{true}}, \\quad w^{(2)} = w^{(1)} - \\eta e^{(2)} x',
            steps: [
              {
                id: 'd2t4-ep2-s',
                title: 'Epoch 2 Explicit Arithmetic',
                formulaRich: 'Evaluate Epoch 2 from updated parameters.',
                arithmeticRich:
                  'ŷ⁽²⁾ = 0.80(1.0) + (-0.90)(-0.5) + 0.40 = 0.80 + 0.45 + 0.40 = 1.65 | e⁽²⁾ = 1.65 - 2.00 = -0.35 | w₁⁽²⁾ = 0.80 - 0.25(-0.35)(1.0) = 0.8875 | w₂⁽²⁾ = -0.90 - 0.25(-0.35)(-0.5) = -0.94375 | b⁽²⁾ = 0.40 - 0.25(-0.35) = 0.4875.',
                resultId: 'd2t4-res-ep2',
                resultDisplay: 'w⁽²⁾ = [0.8875, -0.9438], b⁽²⁾ = 0.4875',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Pass, Loss Gradient & Weight Update',
            rewrittenFormulaLatex:
              '\\hat{y}^{(3)} = w_1^{(2)} x_1 + w_2^{(2)} x_2 + b^{(2)}, \\quad e^{(3)} = \\hat{y}^{(3)} - y_{\\text{true}}, \\quad w^{(3)} = w^{(2)} - \\eta e^{(3)} x',
            steps: [
              {
                id: 'd2t4-ep3-s',
                title: 'Epoch 3 Explicit Arithmetic',
                formulaRich: 'Evaluate Epoch 3 from updated parameters.',
                arithmeticRich:
                  'ŷ⁽³⁾ = 0.8875(1.0) + (-0.94375)(-0.5) + 0.4875 = 0.8875 + 0.471875 + 0.4875 = 1.846875 | e⁽³⁾ = 1.846875 - 2.00 = -0.153125 | w₁⁽³⁾ = 0.8875 + 0.038281 = 0.925781 | w₂⁽³⁾ = -0.94375 - 0.019141 = -0.962891 | b⁽³⁾ = 0.4875 + 0.038281 = 0.525781.',
                resultId: 'd2t4-res-ep3',
                resultDisplay: 'w⁽³⁾ = [0.9258, -0.9629], b⁽³⁾ = 0.5258',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Pass, Loss Gradient & Weight Update',
            rewrittenFormulaLatex:
              '\\hat{y}^{(4)} = w_1^{(3)} x_1 + w_2^{(3)} x_2 + b^{(3)}, \\quad e^{(4)} = \\hat{y}^{(4)} - y_{\\text{true}}, \\quad w^{(4)} = w^{(3)} - \\eta e^{(4)} x',
            steps: [
              {
                id: 'd2t4-ep4-s',
                title: 'Epoch 4 Explicit Arithmetic',
                formulaRich: 'Evaluate Epoch 4 from updated parameters.',
                arithmeticRich:
                  'ŷ⁽⁴⁾ = 0.925781(1.0) + (-0.962891)(-0.5) + 0.525781 = 1.933008 | e⁽⁴⁾ = 1.933008 - 2.00 = -0.066992 | w₁⁽⁴⁾ = 0.925781 + 0.016748 = 0.942529 | w₂⁽⁴⁾ = -0.962891 - 0.008374 = -0.971265 | b⁽⁴⁾ = 0.525781 + 0.016748 = 0.542529.',
                resultId: 'd2t4-res-ep4',
                resultDisplay: 'w⁽⁴⁾ = [0.9425, -0.9713], b⁽⁴⁾ = 0.5425',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'QR yields orthonormal factor {{d2t4-res-q1|Q|Formula-Defined}} verifying $Q R = A^T$, while orthogonal initialization converges smoothly from $e^{(1)} = -0.80$ down to $e^{(4)} = -0.067$ in 4 epochs ({{d2t4-res-ep4|w⁽⁴⁾|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

A = np.array([
    [ 1.0,  2.0, -2.0,  4.0,  0.0],
    [ 2.5,  3.0, -1.0,  5.0,  0.5],
    [-1.5,  0.8,  3.2, -2.2,  1.8],
    [ 0.7, -2.6,  1.4,  2.9, -3.1]
], dtype=np.float64)

Q, R = np.linalg.qr(A.T)
# Enforce positive diagonal convention matching Gram-Schmidt
signs = np.sign(np.diag(R))
Q, R = Q * signs, (signs[:, None] * R)
print("R[:2, :2]:\\n", np.round(R[:2, :2], 4))
print("Max |QR - A^T|:", np.max(np.abs(Q @ R - A.T)))

w = np.array([0.6, -0.8], dtype=np.float64)
b, x, y_true, eta = 0.2, np.array([1.0, -0.5]), 2.0, 0.25
for ep in range(1, 5):
    err = (np.dot(w, x) + b) - y_true
    w = w - eta * err * x
    b = b - eta * err
    print(f"Epoch {ep}: err={err:.6f}, w={np.round(w, 4)}, b={b:.4f}")`,
      pythonExpectedOutput: `R[:2, :2]:
 [[5.     6.1   ]
 [0.     2.0712]]
Max |QR - A^T|: 1.3322676295501878e-15
Epoch 1: err=-0.800000, w=[ 0.8 -0.9], b=0.4000
Epoch 2: err=-0.350000, w=[ 0.8875 -0.9438], b=0.4875
Epoch 3: err=-0.153125, w=[ 0.9258 -0.9629], b=0.5258
Epoch 4: err=-0.066992, w=[ 0.9425 -0.9713], b=0.5425`,
      recap: [
        '$A^T = QR$ separates any weight matrix into orthonormal directions $Q$ ($Q^T Q = I$) and upper-triangular scales $R$.',
        'Using $Q$ for weight initialization (`torch.nn.init.orthogonal_`) keeps forward and gradient norms invariant.',
      ],
      traceEdges: [
        { from: 'd2t4-A-r0c0', to: 'd2t4-res-q1' },
        { from: 'd2t4-A-r1c0', to: 'd2t4-res-r2' },
        { from: 'd2t4-res-q1', to: 'd2t4-res-r2' },
        { from: 'd2t4-w1', to: 'd2t4-res-ep1' },
        { from: 'd2t4-res-ep1', to: 'd2t4-res-ep2' },
        { from: 'd2t4-res-ep2', to: 'd2t4-res-ep3' },
        { from: 'd2t4-res-ep3', to: 'd2t4-res-ep4' },
      ],
    },
  ],
};
