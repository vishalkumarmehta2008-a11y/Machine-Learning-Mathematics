import type { DayModule } from '../types/notes';

export const day4Module: DayModule = {
  dayNumber: 4,
  title: 'Eigenvalues, Eigenvectors & Spectral Stability',
  shortLabel: 'Eigen & Stability',
  mlApplication: 'Principal Component Analysis (PCA) & Recurrent Network Stability',
  topics: [
    {
      id: 'd4t1',
      dayNumber: 4,
      topicNumber: 1,
      title: 'Eigenvalue Equation (Av = λv) & Invariant Transformation Directions',
      subtitle: 'Finding Axes That Only Scale Without Rotating Under Linear Operators',
      definition:
        'A non-zero vector $v \\in \\mathbb{R}^n$ is an eigenvector of square matrix $A \\in \\mathbb{R}^{n \\times n}$ if applying $A$ merely scales $v$ by a scalar eigenvalue $\\lambda$: $Av = \\lambda v$. While generic vectors change both length and direction, eigenvectors remain locked along their invariant 1D span.',
      roleInML:
        'In Principal Component Analysis (PCA), the eigenvectors of the feature covariance matrix define the orthogonal axes of maximal data variance, and their eigenvalues equal the exact variance captured along each axis. Graph Laplacians and PageRank stationary vectors are likewise eigenvectors.',
      mathWorking: {
        mainFormulaLatex: 'A v = \\lambda v \\iff (A - \\lambda I) v = 0, \\qquad v \\ne 0',
        clickableTerms: [
          { id: 'd4t1-term-A', latex: 'A', label: 'Square Operator' },
          { id: 'd4t1-term-v', latex: 'v', label: 'Invariant Eigenvector' },
          { id: 'd4t1-term-lam', latex: '\\lambda', label: 'Eigenvalue Scale' },
        ],
        explanationSteps: [
          'Rearranging $Av = \\lambda v$ gives $(A - \\lambda I)v = 0$, meaning $v$ lies in the Null Space of $A - \\lambda I$.',
          'For a non-zero {{d4t1-term-v|eigenvector v|Formula-Defined}} to exist, $A - \\lambda I$ must be singular.',
          'Each {{d4t1-term-lam|eigenvalue λ|Formula-Defined}} gives the exact directional stretch factor of {{d4t1-term-A|operator A|Formula-Defined}} along $v$.',
        ],
      },
      visual: {
        kind: 'd4t1_eigenvectors_3d',
        title: '3D Invariant Eigenvectors vs. Rotating Generic Vector w → Aw',
        caption:
          'Adjust λ₁ and λ₂ to stretch eigenvectors v₁ and v₂ along their fixed lines, while generic vector w rotates away from its original direction.',
        is3D: true,
        controls: [
          { id: 'lam1', label: 'Eigenvalue λ₁', min: 0.4, max: 2.5, step: 0.1, defaultValue: 2.0 },
          { id: 'lam2', label: 'Eigenvalue λ₂', min: 0.2, max: 2.0, step: 0.1, defaultValue: 0.7 },
        ],
      },
      example: {
        scenarioTitle: 'Sensor Telemetry Gram Covariance Invariant Principal Direction Verification',
        problemStatement:
          'A robotics telemetry node collects 4 synchronized sensor channels across 5 timestamps in a $4 \\times 5$ matrix $X$. Form the $4 \\times 4$ Gram covariance operator $G = X X^T$, verify directly that $v_1 = [-0.1, 0.7, -0.1, 0.7]^T$ and $v_2 = [0.7, 0.1, 0.7, 0.1]^T$ satisfy $G v_i = \\lambda_i v_i$ with exact integer eigenvalues $\\lambda_1 = 400$ and $\\lambda_2 = 225$, and contrast with a non-eigenvector $w = [1, 0, 0, 0]^T$.',
        matrices: [
          {
            id: 'd4t1-mat-X',
            symbol: 'X',
            label: 'Telemetry Sensor Channel Matrix',
            rowLabels: ['Sensor 1', 'Sensor 2', 'Sensor 3', 'Sensor 4'],
            colLabels: ['t₁', 't₂', 't₃', 't₄', 't₅'],
            values: [
              [5.808, 6.856, -2.32, 2.74, -5.82],
              [11.376, -8.968, 3.76, 4.18, 2.46],
              [5.232, 6.424, 2.32, -2.74, -6.78],
              [7.344, -11.992, -3.76, -4.18, -4.26],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd4t1-X',
          },
        ],
        givenValuesRich:
          'Candidate eigenvectors: v₁ = [{{d4t1-v1|-0.1, 0.7, -0.1, 0.7|User-Defined}}]ᵀ, v₂ = [{{d4t1-v2|0.7, 0.1, 0.7, 0.1|User-Defined}}]ᵀ; probe vector w = [1, 0, 0, 0]ᵀ.',
        steps: [
          {
            id: 'd4t1-s1',
            title: 'Compute Gram Operator G = X Xᵀ Explicitly (Row 1 and Row 2)',
            formulaRich: 'Calculate $G_{ij} = x_i^T x_j$ directly from the 4×5 matrix rows.',
            arithmeticRich:
              'G₁₁ = 5.808² + 6.856² + (-2.32)² + 2.74² + (-5.82)² = 33.732864 + 47.004736 + 5.3824 + 7.5076 + 33.8724 = 127.50 | G₁₂ = 5.808(11.376) + 6.856(-8.968) - 2.32(3.76) + 2.74(4.18) - 5.82(2.46) = 66.071808 - 61.484608 - 8.7232 + 11.4532 - 14.3172 = -7.00 | G₁₃ = 101.00 | G₁₄ = -17.50 | G₂₂ = 247.50 | G₂₄ = 149.00.  By symmetry, G = [[127.5, -7, 101, -17.5], [-7, 247.5, -17.5, 149], [101, -17.5, 127.5, -7], [-17.5, 149, -7, 247.5]].',
            resultId: 'd4t1-res-G',
            resultDisplay: 'G = XXᵀ (Exact 4×4 Symmetric Gram Matrix)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd4t1-s2',
            title: 'Verify G v₁ = λ₁ v₁',
            formulaRich: 'Multiply $G$ by $v_1 = [-0.1, 0.7, -0.1, 0.7]^T$.',
            arithmeticRich:
              '(Gv₁)₁ = 127.5(-0.1) + (-7)(0.7) + 101(-0.1) + (-17.5)(0.7) = -12.75 - 4.90 - 10.10 - 12.25 = -40.0 = 400×(-0.1) | (Gv₁)₂ = (-7)(-0.1) + 247.5(0.7) + (-17.5)(-0.1) + 149(0.7) = 0.70 + 173.25 + 1.75 + 104.30 = 280.0 = 400×(0.7) | (Gv₁)₃ = -40.0 = 400×(-0.1) | (Gv₁)₄ = 280.0 = 400×(0.7).',
            resultId: 'd4t1-res-lam1',
            resultDisplay: 'G v₁ = 400 v₁ (λ₁ = 400)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd4t1-s3',
            title: 'Verify G v₂ = λ₂ v₂ and Contrast with Non-Eigenvector w',
            formulaRich: 'Multiply $G$ by $v_2 = [0.7, 0.1, 0.7, 0.1]^T$ and by $w = [1, 0, 0, 0]^T$.',
            arithmeticRich:
              '(Gv₂)₁ = 127.5(0.7) - 7(0.1) + 101(0.7) - 17.5(0.1) = 89.25 - 0.70 + 70.70 - 1.75 = 157.50 = 225×(0.7) | (Gv₂)₂ = -7(0.7) + 247.5(0.1) - 17.5(0.7) + 149(0.1) = -4.90 + 24.75 - 12.25 + 14.90 = 22.50 = 225×(0.1) | (Gv₂)₃ = 101(0.7) - 17.5(0.1) + 127.5(0.7) - 7(0.1) = 157.50 = 225×(0.7) | (Gv₂)₄ = -17.5(0.7) + 149(0.1) - 7(0.7) + 247.5(0.1) = 22.50 = 225×(0.1) | Gw = [127.5, -7.0, 101.0, -17.5]ᵀ ≠ λw (rotates off axis 1).',
            resultId: 'd4t1-res-lam2',
            resultDisplay: 'G v₂ = 225 v₂ (λ₂ = 225), Gw rotates off w',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Directions {{d4t1-res-lam1|v₁ (λ₁ = 400)|Formula-Defined}} and {{d4t1-res-lam2|v₂ = [0.7, 0.1, 0.7, 0.1]ᵀ (λ₂ = 225)|Formula-Defined}} remain strictly invariant under $G = XX^T$, defining the top two PCA directions.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 5.808,   6.856, -2.32,  2.74, -5.82],
    [11.376,  -8.968,  3.76,  4.18,  2.46],
    [ 5.232,   6.424,  2.32, -2.74, -6.78],
    [ 7.344, -11.992, -3.76, -4.18, -4.26]
], dtype=np.float64)

G = X @ X.T
v1 = np.array([-0.1, 0.7, -0.1, 0.7])
v2 = np.array([ 0.7, 0.1,  0.7, 0.1])

print("G v1 / v1:", np.round((G @ v1) / v1, 6))
print("G v2 / v2:", np.round((G @ v2) / v2, 6))`,
      pythonExpectedOutput: `G v1 / v1: [400. 400. 400. 400.]
G v2 / v2: [225. 225. 225. 225.]`,
      recap: [
        'Eigenvectors satisfy $Av = \\lambda v$: they stretch by $\\lambda$ without changing direction.',
        'For symmetric covariance $G = XX^T$, eigenvalues equal total variance along each principal axis.',
      ],
      traceEdges: [
        { from: 'd4t1-X-r0c0', to: 'd4t1-res-G' },
        { from: 'd4t1-res-G', to: 'd4t1-res-lam1' },
        { from: 'd4t1-v1', to: 'd4t1-res-lam1' },
        { from: 'd4t1-res-G', to: 'd4t1-res-lam2' },
        { from: 'd4t1-v2', to: 'd4t1-res-lam2' },
      ],
    },
    {
      id: 'd4t2',
      dayNumber: 4,
      topicNumber: 2,
      title: 'Characteristic Polynomial (det(A − λI) = 0) & Eigenspaces',
      subtitle: 'Solving the Determinant Root Equation to Discover All Eigenvalues & Subspaces',
      definition:
        'The eigenvalues of $A \\in \\mathbb{R}^{n \\times n}$ are the roots of the degree-$n$ characteristic polynomial $p(\\lambda) = \\det(A - \\lambda I) = 0$. For each root $\\lambda_i$, its Eigenspace $E_{\\lambda_i} = \\text{Ker}(A - \\lambda_i I)$ is the subspace of all associated eigenvectors plus $0$.',
      roleInML:
        'Solving $\\det(\\Sigma - \\lambda I) = 0$ reveals the full variance spectrum in PCA, stability poles in control/state-space models (Mamba/S4), and algebraic multiplicity of degenerate features in graph spectral clustering.',
      mathWorking: {
        mainFormulaLatex:
          'p(\\lambda) = \\det(A - \\lambda I) = 0, \\qquad E_\\lambda = \\text{Ker}(A - \\lambda I)',
        clickableTerms: [
          { id: 'd4t2-term-det', latex: '\\det(A - \\lambda I)', label: 'Characteristic Polynomial' },
          { id: 'd4t2-term-root', latex: '\\lambda_i', label: 'Eigenvalue Root' },
          { id: 'd4t2-term-eigsp', latex: 'E_\\lambda', label: 'Eigenspace Kernel' },
        ],
        explanationSteps: [
          'Subtract $\\lambda$ along the diagonal of $A$ and expand {{d4t2-term-det|det(A - λI)|Formula-Defined}}.',
          'Factor the polynomial and solve for every {{d4t2-term-root|root λᵢ|Formula-Defined}}.',
          'Substitute each $\\lambda_i$ back into $(A - \\lambda_i I)v = 0$ to compute the basis of {{d4t2-term-eigsp|E_λ|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd4t2_char_poly_3d',
        title: 'Characteristic Polynomial p(λ) = λ² - tr(A)λ + det(A) Root Explorer',
        caption:
          'Adjust Trace and Determinant to move the quadratic curve; zero crossings on the horizontal axis give the exact eigenvalues λ₁, λ₂.',
        is3D: false,
        controls: [
          { id: 'trace', label: 'Matrix Trace tr(A)', min: 1, max: 10, step: 0.5, defaultValue: 6 },
          { id: 'det', label: 'Determinant det(A)', min: -4, max: 12, step: 0.5, defaultValue: 8 },
        ],
      },
      example: {
        scenarioTitle: 'Embedding Batch Gram Characteristic Polynomial Factorization & Eigenspace Solve',
        problemStatement:
          'Given a $4 \\times 5$ embedding batch $X$, construct its $4 \\times 4$ Gram matrix $C = XX^T$. Using the centrosymmetric block change of basis $S_1 = \\text{row}_1 + \\text{row}_3$ and $D_1 = \\text{row}_1 - \\text{row}_3$, factor $\\det(C - \\lambda I) = 0$ step-by-step from scratch to find all 4 exact eigenvalues $\\lambda_1, \\lambda_2, \\lambda_3, \\lambda_4$ and solve the eigenspace $E_{\\lambda_1}$.',
        matrices: [
          {
            id: 'd4t2-mat-X',
            symbol: 'X',
            label: 'Embedding Batch Matrix',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['e₁', 'e₂', 'e₃', 'e₄', 'e₅'],
            values: [
              [7.448, 9.336, -2.32, 2.74, -7.92],
              [15.896, -14.328, 3.76, 4.18, 2.16],
              [6.872, 8.904, 2.32, -2.74, -8.88],
              [11.864, -17.352, -3.76, -4.18, -4.56],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd4t2-X',
          },
        ],
        givenValuesRich:
          'Symmetric Gram matrix $C = X X^T$: row 1 = [218.25, -29.75, 191.75, -40.25], row 2 = [-29.75, 494.25, -40.25, 395.75], row 3 = [191.75, -40.25, 218.25, -29.75], row 4 = [-40.25, 395.75, -29.75, 494.25].',
        steps: [
          {
            id: 'd4t2-s1',
            title: 'Decouple 4×4 Determinant into Two 2×2 Blocks via Sum/Difference Symmetries',
            formulaRich: 'For symmetric vectors $(a, b, a, b)$ and $(a, b, -a, -b)$, $C$ splits into $B_+$ (sum block) and $B_-$ (difference block).',
            arithmeticRich:
              'Sum block B₊ = [[218.25+191.75, -29.75-40.25], [-29.75-40.25, 494.25+395.75]] = [[410, -70], [-70, 890]].  Diff block B₋ = [[218.25-191.75, -29.75+40.25], [-29.75+40.25, 494.25-395.75]] = [[26.5, 10.5], [10.5, 98.5]].',
            resultId: 'd4t2-res-blocks',
            resultDisplay: 'B₊ = [[410,-70],[-70,890]], B₋ = [[26.5,10.5],[10.5,98.5]]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd4t2-s2',
            title: 'Solve Characteristic Polynomial det(B₊ - λI) = 0 and det(B₋ - λI) = 0',
            formulaRich: 'Expand $\\det(B - \\lambda I) = \\lambda^2 - \\text{tr}(B)\\lambda + \\det(B) = 0$.',
            arithmeticRich:
              'For B₊: tr = 410 + 890 = 1300, det = 410×890 - (-70)² = 364,900 - 4,900 = 360,000.  λ² - 1300λ + 360,000 = (λ - 900)(λ - 400) = 0 → λ₁ = 900, λ₂ = 400.  For B₋: tr = 26.5 + 98.5 = 125, det = 26.5×98.5 - 10.5² = 2610.25 - 110.25 = 2500.  λ² - 125λ + 2500 = (λ - 100)(λ - 25) = 0 → λ₃ = 100, λ₄ = 25.',
            resultId: 'd4t2-res-roots',
            resultDisplay: 'λ = {900, 400, 100, 25}',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd4t2-s3',
            title: 'Solve Eigenspace E_{900} = Ker(C - 900I)',
            formulaRich: 'Solve $(B_+ - 900I)y = 0$ and lift $(y_1, y_2) \\to (y_1, y_2, y_1, y_2)^T$.',
            arithmeticRich:
              '(410 - 900)y₁ - 70y₂ = 0 → -490y₁ = 70y₂ → y₂ = -7y₁.  Normalized: y₁ = -0.1, y₂ = 0.7 → v₁ = [-0.1, 0.7, -0.1, 0.7]ᵀ.',
            resultId: 'd4t2-res-e900',
            resultDisplay: 'E₉₀₀ = span{[-0.1, 0.7, -0.1, 0.7]ᵀ}',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The characteristic polynomial factors cleanly into $(λ-900)(λ-400)(λ-100)(λ-25)=0$, yielding exact eigenvalues {{d4t2-res-roots|{900, 400, 100, 25}|Formula-Defined}} and dominant eigenspace {{d4t2-res-e900|E₉₀₀|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 7.448,   9.336, -2.32,  2.74, -7.92],
    [15.896, -14.328,  3.76,  4.18,  2.16],
    [ 6.872,   8.904,  2.32, -2.74, -8.88],
    [11.864, -17.352, -3.76, -4.18, -4.56]
], dtype=np.float64)

C = X @ X.T
evals, evecs = np.linalg.eigh(C)
print("Eigenvalues:", np.round(evals[::-1], 4))
print("Top Eigenvector:", np.round(evecs[:, -1], 4))`,
      pythonExpectedOutput: `Eigenvalues: [900. 400. 100.  25.]
Top Eigenvector: [-0.1  0.7 -0.1  0.7]`,
      recap: [
        'Eigenvalues solve $\\det(A - \\lambda I) = 0$; sum of eigenvalues equals $\\text{tr}(A)$ and product equals $\\det(A)$.',
        'Each eigenspace $E_\\lambda = \\text{Ker}(A - \\lambda I)$ contains all vectors scaled by $\\lambda$.',
      ],
      traceEdges: [
        { from: 'd4t2-X-r0c0', to: 'd4t2-res-blocks' },
        { from: 'd4t2-res-blocks', to: 'd4t2-res-roots' },
        { from: 'd4t2-term-det', to: 'd4t2-res-roots' },
        { from: 'd4t2-res-roots', to: 'd4t2-res-e900' },
      ],
    },
    {
      id: 'd4t3',
      dayNumber: 4,
      topicNumber: 3,
      title: 'Matrix Diagonalization (A = PDP⁻¹) & Fast Matrix Powers (Aᵏ = PDᵏP⁻¹)',
      subtitle: 'Decoupling Coupled Multi-Step Systems into Scalar Coordinate Powers',
      definition:
        'A square matrix $A \\in \\mathbb{R}^{n \\times n}$ with $n$ linearly independent eigenvectors $P = [v_1, \\dots, v_n]$ diagonalizes as $A = P D P^{-1}$, where $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$. Raising $A$ to any integer power $k$ reduces to raising diagonal scalars: $A^k = P D^k P^{-1}$.',
      roleInML:
        'Multi-hop Graph Neural Networks ($A^k X$), Markov chain stationary convergence ($P^t$), and deep linear state-space models (S4/Mamba) rely on diagonalization so $k$-step propagation takes $O(n)$ diagonal operations rather than $k$ dense matrix multiplications.',
      mathWorking: {
        mainFormulaLatex:
          'A = P D P^{-1}, \\qquad A^k = P D^k P^{-1}, \\qquad D^k = \\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)',
        clickableTerms: [
          { id: 'd4t3-term-P', latex: 'P', label: 'Eigenvector Basis' },
          { id: 'd4t3-term-D', latex: 'D^k', label: 'Scalar Eigenvalue Powers' },
          { id: 'd4t3-term-Pinv', latex: 'P^{-1}', label: 'Basis Change Inverse' },
        ],
        explanationSteps: [
          'Transform input state $x_0$ into eigen-coordinates via {{d4t3-term-Pinv|c = P⁻¹x₀|Formula-Defined}}.',
          'Scale each eigen-coordinate independently by {{d4t3-term-D|λᵢ^k|Formula-Defined}}.',
          'Map back to original space with {{d4t3-term-P|P|Formula-Defined}} to obtain $A^k x_0$ across all epochs.',
        ],
      },
      visual: {
        kind: 'd4t3_diagonalization_3d',
        title: '3D State Trajectory xₖ = Aᵏ x₀ Under Diagonalizable Operator',
        caption:
          'Slide power step k from 1 to 12 to trace the multi-hop state trajectory spiraling/decaying along eigenvector modes.',
        is3D: true,
        controls: [
          { id: 'k', label: 'Power Step k', min: 1, max: 12, step: 1, defaultValue: 4 },
        ],
      },
      example: {
        scenarioTitle: '4-Hop Graph Message Passing via Diagonalization Over 4 Epochs',
        problemStatement:
          'A 4-node graph embeds 5 features per node in $X \\in \\mathbb{R}^{4 \\times 5}$. Define the normalized symmetric diffusion operator $M = \\frac{1}{1000} X X^T$ with orthogonal eigenvector matrix $P$ ($P^{-1} = P^T$) and eigenvalues $\\lambda = [1.6, 0.4, 0.1, 0.016]$. Starting from signal $x^{(0)} = [1, 1, 1, 1]^T$, compute $x^{(t)} = M x^{(t-1)} = P D^t P^T x^{(0)}$ for 4 Epochs (hops 1–4), rewriting the full formula in each epoch.',
        matrices: [
          {
            id: 'd4t3-mat-X',
            symbol: 'X',
            label: 'Graph Node Feature Matrix',
            rowLabels: ['Node 1', 'Node 2', 'Node 3', 'Node 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [6.848, 10.136, -1.76, 2.32, -7.92],
              [20.096, -19.928, 3.68, 4.24, 2.16],
              [6.272, 9.704, 1.76, -2.32, -8.88],
              [16.064, -22.952, -3.68, -4.24, -4.56],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd4t3-X',
          },
        ],
        givenValuesRich:
          'Scaled operator M = (1/1000)XXᵀ; initial node signal x⁽⁰⁾ = [{{d4t3-x0|1, 1, 1, 1|User-Defined}}]ᵀ; orthogonal eigenbasis P = [[-0.1,0.7,0.1,0.7], [0.7,0.1,0.7,-0.1], [-0.1,0.7,-0.1,-0.7], [0.7,0.1,-0.7,0.1]].',
        steps: [
          {
            id: 'd4t3-s1',
            title: 'Project Initial Signal into Eigen-Coordinates c = Pᵀ x⁽⁰⁾',
            formulaRich: 'Compute $c_i = p_i^T x^{(0)}$ once using $P^{-1} = P^T$.',
            arithmeticRich:
              'c₁ = -0.1+0.7-0.1+0.7 = 1.20 | c₂ = 0.7+0.1+0.7+0.1 = 1.60 | c₃ = 0.1+0.7-0.1-0.7 = 0.00 | c₄ = 0.7-0.1-0.7+0.1 = 0.00.',
            resultId: 'd4t3-res-c',
            resultDisplay: 'c = [1.20, 1.60, 0.00, 0.00]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Hop 1 State x⁽¹⁾ = P D¹ Pᵀ x⁽⁰⁾',
            rewrittenFormulaLatex:
              'x^{(1)} = P D^1 c = \\lambda_1^1 c_1 p_1 + \\lambda_2^1 c_2 p_2 + \\lambda_3^1 c_3 p_3 + \\lambda_4^1 c_4 p_4',
            steps: [
              {
                id: 'd4t3-ep1',
                title: 'Epoch 1 Explicit Arithmetic',
                formulaRich: 'Evaluate $\\lambda_1^1 c_1 = 1.6(1.2) = 1.92$ and $\\lambda_2^1 c_2 = 0.4(1.6) = 0.64$.',
                arithmeticRich:
                  'x⁽¹⁾ = 1.92×[-0.1, 0.7, -0.1, 0.7] + 0.64×[0.7, 0.1, 0.7, 0.1] = [-0.192+0.448, 1.344+0.064, -0.192+0.448, 1.344+0.064]',
                resultId: 'd4t3-res-ep1',
                resultDisplay: 'x⁽¹⁾ = [0.256, 1.408, 0.256, 1.408]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Hop 2 State x⁽²⁾ = P D² Pᵀ x⁽⁰⁾',
            rewrittenFormulaLatex:
              'x^{(2)} = P D^2 c = \\lambda_1^2 c_1 p_1 + \\lambda_2^2 c_2 p_2 + \\lambda_3^2 c_3 p_3 + \\lambda_4^2 c_4 p_4',
            steps: [
              {
                id: 'd4t3-ep2',
                title: 'Epoch 2 Explicit Arithmetic',
                formulaRich: 'Evaluate $\\lambda_1^2 c_1 = 2.56(1.2) = 3.072$ and $\\lambda_2^2 c_2 = 0.16(1.6) = 0.256$.',
                arithmeticRich:
                  'x⁽²⁾ = 3.072×[-0.1, 0.7, -0.1, 0.7] + 0.256×[0.7, 0.1, 0.7, 0.1] = [-0.3072+0.1792, 2.1504+0.0256, -0.3072+0.1792, 2.1504+0.0256]',
                resultId: 'd4t3-res-ep2',
                resultDisplay: 'x⁽²⁾ = [-0.128, 2.176, -0.128, 2.176]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Hop 3 State x⁽³⁾ = P D³ Pᵀ x⁽⁰⁾',
            rewrittenFormulaLatex:
              'x^{(3)} = P D^3 c = \\lambda_1^3 c_1 p_1 + \\lambda_2^3 c_2 p_2 + \\lambda_3^3 c_3 p_3 + \\lambda_4^3 c_4 p_4',
            steps: [
              {
                id: 'd4t3-ep3',
                title: 'Epoch 3 Explicit Arithmetic',
                formulaRich: 'Evaluate $\\lambda_1^3 c_1 = 4.096(1.2) = 4.9152$ and $\\lambda_2^3 c_2 = 0.064(1.6) = 0.1024$.',
                arithmeticRich:
                  'x⁽³⁾ = 4.9152×[-0.1, 0.7, -0.1, 0.7] + 0.1024×[0.7, 0.1, 0.7, 0.1] = [-0.49152+0.07168, 3.44064+0.01024, -0.49152+0.07168, 3.44064+0.01024]',
                resultId: 'd4t3-res-ep3',
                resultDisplay: 'x⁽³⁾ = [-0.41984, 3.45088, -0.41984, 3.45088]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Hop 4 State x⁽⁴⁾ = P D⁴ Pᵀ x⁽⁰⁾',
            rewrittenFormulaLatex:
              'x^{(4)} = P D^4 c = \\lambda_1^4 c_1 p_1 + \\lambda_2^4 c_2 p_2 + \\lambda_3^4 c_3 p_3 + \\lambda_4^4 c_4 p_4',
            steps: [
              {
                id: 'd4t3-ep4',
                title: 'Epoch 4 Explicit Arithmetic',
                formulaRich: 'Evaluate $\\lambda_1^4 c_1 = 6.5536(1.2) = 7.86432$ and $\\lambda_2^4 c_2 = 0.0256(1.6) = 0.04096$.',
                arithmeticRich:
                  'x⁽⁴⁾ = 7.86432×[-0.1, 0.7, -0.1, 0.7] + 0.04096×[0.7, 0.1, 0.7, 0.1] = [-0.78643+0.02867, 5.50502+0.00410, -0.78643+0.02867, 5.50502+0.00410]',
                resultId: 'd4t3-res-ep4',
                resultDisplay: 'x⁽⁴⁾ = [-0.75776, 5.50912, -0.75776, 5.50912]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Diagonalization computes 4-hop diffusion without repeated matrix products, reaching {{d4t3-res-ep4|x⁽⁴⁾ = [-0.75776, 5.50912, -0.75776, 5.50912]|Formula-Defined}} dominated by $\\lambda_1 = 1.6$.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 6.848,  10.136, -1.76,  2.32, -7.92],
    [20.096, -19.928,  3.68,  4.24,  2.16],
    [ 6.272,   9.704,  1.76, -2.32, -8.88],
    [16.064, -22.952, -3.68, -4.24, -4.56]
], dtype=np.float64)

M = (X @ X.T) / 1000.0
evals, P = np.linalg.eigh(M)
x0 = np.ones(4)
c = P.T @ x0

for k in range(1, 5):
    xk = P @ ((evals ** k) * c)
    print(f"Epoch {k}:", np.round(xk, 5))`,
      pythonExpectedOutput: `Epoch 1: [0.256 1.408 0.256 1.408]
Epoch 2: [-0.128  2.176 -0.128  2.176]
Epoch 3: [-0.41984  3.45088 -0.41984  3.45088]
Epoch 4: [-0.75776  5.50912 -0.75776  5.50912]`,
      recap: [
        '$A = PDP^{-1}$ decouples matrix powers into scalar powers $A^k = P D^k P^{-1}$.',
        'Eigenmodes with $|\\lambda_i| > 1$ grow exponentially while $|\\lambda_i| < 1$ decay to zero.',
      ],
      traceEdges: [
        { from: 'd4t3-X-r0c0', to: 'd4t3-res-c' },
        { from: 'd4t3-x0', to: 'd4t3-res-c' },
        { from: 'd4t3-res-c', to: 'd4t3-res-ep1' },
        { from: 'd4t3-res-ep1', to: 'd4t3-res-ep2' },
        { from: 'd4t3-res-ep2', to: 'd4t3-res-ep3' },
        { from: 'd4t3-res-ep3', to: 'd4t3-res-ep4' },
      ],
    },
    {
      id: 'd4t4',
      dayNumber: 4,
      topicNumber: 4,
      title: 'Spectral Radius (ρ(W) = max |λᵢ|) in PCA & RNN Gradient Stability',
      subtitle: 'Diagnosing Exploding and Vanishing Recurrent Signals Across Sequence Horizons',
      definition:
        'The spectral radius of a square matrix $W$ is the largest absolute magnitude among all its eigenvalues: $\\rho(W) = \\max_i |\\lambda_i|$. By Gelfand’s formula, $\\lim_{T \\to \\infty} \\|W^T\\|^{1/T} = \\rho(W)$, making $\\rho(W)$ the exact asymptotic growth rate of repeated linear recurrence.',
      roleInML:
        'In Recurrent Neural Networks (RNNs), backpropagation through time (BPTT) multiplies gradients by $W_{hh}^T$ across $T$ steps. If $\\rho(W_{hh}) > 1$, gradients explode exponentially; if $\\rho(W_{hh}) < 1$, gradients vanish, preventing long-range memory. Echo State Networks explicitly scale $W_{hh}$ so $\\rho(W_{hh}) < 1$, while orthogonal/unitary RNNs lock $\\rho(W_{hh}) = 1$.',
      mathWorking: {
        mainFormulaLatex:
          '\\rho(W) = \\max_i |\\lambda_i|, \\qquad h_t = W_{hh} h_{t-1} + W_{xh} x_t + b_h',
        clickableTerms: [
          { id: 'd4t4-term-rho', latex: '\\rho(W)', label: 'Spectral Radius' },
          { id: 'd4t4-term-Whh', latex: 'W_{hh}', label: 'Recurrent Transition' },
          { id: 'd4t4-term-bh', latex: 'b_h', label: 'Hidden Bias' },
        ],
        explanationSteps: [
          'Solve $\\det(W_{hh} - \\lambda I) = 0$ to find all eigenvalues of {{d4t4-term-Whh|W_hh|User-Defined}}.',
          'Take the maximum modulus to get {{d4t4-term-rho|ρ(W_hh)|Formula-Defined}}.',
          'Iterating $h_t = W_{hh} h_{t-1} + W_{xh} x_t +$ {{d4t4-term-bh|b_h|User-Defined}} amplifies norms by $\\rho(W_{hh})^T$ when $\\rho > 1$.',
        ],
      },
      visual: {
        kind: 'd4t4_spectral_radius_3d',
        title: 'RNN Gradient Scaling ρ(W)ᵀ Across Sequence Horizon T = 1..16',
        caption:
          'Slide spectral radius ρ(W) below 1.0 (vanishing orange), to 1.0 (unitary stable green), and above 1.0 (exploding crimson).',
        is3D: false,
        controls: [
          { id: 'rho', label: 'Spectral Radius ρ(W)', min: 0.75, max: 1.25, step: 0.02, defaultValue: 1.08 },
        ],
      },
      example: {
        scenarioTitle: 'RNN Exploding Spectral Radius Audit & 4-Epoch State Evolution',
        problemStatement:
          'A recurrent sensor encoder uses a $4 \\times 5$ input projection $W_{xh}$ (top 2 rows active for 2D hidden state), distinct recurrent weights $W_{hh} = [[0.9, 0.3], [0.2, 0.8]]$, and bias $b_h = [0.15, -0.10]^T$. Compute $\\rho(W_{hh})$, predict stability over $T=20$ steps, and trace $h_t = W_{hh} h_{t-1} + W_{xh[:2]} x_t + b_h$ for 4 Epochs with constant input $x_t = [1.0, 0.5, -0.5, 1.0, 0.5]^T$ starting from $h_0 = [0.5, -0.5]^T$.',
        matrices: [
          {
            id: 'd4t4-mat-Wxh',
            symbol: 'W_xh',
            label: 'Input-to-Hidden Weight Matrix',
            rowLabels: ['Hidden h₁', 'Hidden h₂', 'Aux h₃', 'Aux h₄'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.5, -0.3, 0.8, -0.2, 0.4],
              [-0.4, 0.6, -0.1, 0.7, -0.5],
              [0.9, 0.2, -0.7, 0.1, 1.1],
              [-0.6, 1.0, 0.3, -0.8, 1.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd4t4-Wxh',
          },
        ],
        weightLayers: [
          {
            layerName: 'Recurrent Transition Weights W_hh (4 distinct weights) & Hidden Bias b_h₁',
            weights: [
              { id: 'd4t4-w00', symbol: 'W_hh[1,1]', value: 0.9, tag: 'User-Defined' },
              { id: 'd4t4-w01', symbol: 'W_hh[1,2]', value: 0.3, tag: 'User-Defined' },
              { id: 'd4t4-w10', symbol: 'W_hh[2,1]', value: 0.2, tag: 'User-Defined' },
              { id: 'd4t4-w11', symbol: 'W_hh[2,2]', value: 0.8, tag: 'User-Defined' },
            ],
            bias: { id: 'd4t4-bh0', symbol: 'b_h₁', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Second hidden bias {{d4t4-bh1|b_h₂ = -0.10|User-Defined}}; input vector x = [1.0, 0.5, -0.5, 1.0, 0.5]ᵀ; initial hidden state h₀ = [0.5, -0.5]ᵀ.',
        steps: [
          {
            id: 'd4t4-s1',
            title: 'Compute Eigenvalues & Spectral Radius ρ(W_hh)',
            formulaRich: 'Solve $\\lambda^2 - (0.9 + 0.8)\\lambda + (0.9 \\cdot 0.8 - 0.3 \\cdot 0.2) = 0$.',
            arithmeticRich:
              'λ² - 1.7λ + (0.72 - 0.06) = λ² - 1.7λ + 0.66 = 0 → Discriminant Δ = 1.7² - 4(0.66) = 2.89 - 2.64 = 0.25 → √Δ = 0.50.  λ₁ = (1.7 + 0.5)/2 = 1.10, λ₂ = (1.7 - 0.5)/2 = 0.60.  ρ(W_hh) = max(|1.10|, |0.60|) = 1.10 (> 1 → Exploding, 1.10²⁰ = 6.7275× amplification).',
            resultId: 'd4t4-res-rho',
            resultDisplay: 'ρ(W_hh) = 1.10 (Exploding Regime)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd4t4-s2',
            title: 'Compute Constant Input Drive u = W_xh[:2] x + b_h',
            formulaRich: 'Multiply top 2 rows of $W_{xh}$ by $x$ and add $b_h$.',
            arithmeticRich:
              'u₁ = 0.5(1.0) - 0.3(0.5) + 0.8(-0.5) - 0.2(1.0) + 0.4(0.5) + 0.15 = 0.50 - 0.15 - 0.40 - 0.20 + 0.20 + 0.15 = 0.10.  u₂ = -0.4(1.0) + 0.6(0.5) - 0.1(-0.5) + 0.7(1.0) - 0.5(0.5) - 0.10 = -0.40 + 0.30 + 0.05 + 0.70 - 0.25 - 0.10 = 0.30.',
            resultId: 'd4t4-res-u',
            resultDisplay: 'u = W_xh x + b_h = [0.10, 0.30]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Time-Step / Epoch 1 Hidden Update',
            rewrittenFormulaLatex:
              'h_1 = W_{hh} h_0 + W_{xh} x_1 + b_h = \\begin{bmatrix} W_{11} h_{0,1} + W_{12} h_{0,2} + u_1 \\\\ W_{21} h_{0,1} + W_{22} h_{0,2} + u_2 \\end{bmatrix}',
            steps: [
              {
                id: 'd4t4-ep1',
                title: 'Epoch 1 Explicit Arithmetic',
                formulaRich: 'Plug $h_0 = [0.5, -0.5]$ and $u = [0.10, 0.30]$ into the recurrence.',
                arithmeticRich:
                  'h₁[0] = 0.9(0.5) + 0.3(-0.5) + 0.10 = 0.45 - 0.15 + 0.10 = 0.40 | h₁[1] = 0.2(0.5) + 0.8(-0.5) + 0.30 = 0.10 - 0.40 + 0.30 = 0.00 | ||h₁||₂ = 0.4000.',
                resultId: 'd4t4-res-ep1',
                resultDisplay: 'h₁ = [0.40, 0.00], ||h₁||₂ = 0.4000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Time-Step / Epoch 2 Hidden Update',
            rewrittenFormulaLatex:
              'h_2 = W_{hh} h_1 + W_{xh} x_2 + b_h = \\begin{bmatrix} W_{11} h_{1,1} + W_{12} h_{1,2} + u_1 \\\\ W_{21} h_{1,1} + W_{22} h_{1,2} + u_2 \\end{bmatrix}',
            steps: [
              {
                id: 'd4t4-ep2',
                title: 'Epoch 2 Explicit Arithmetic',
                formulaRich: 'Plug $h_1 = [0.40, 0.00]$ into the full recurrence.',
                arithmeticRich:
                  'h₂[0] = 0.9(0.40) + 0.3(0.00) + 0.10 = 0.36 + 0 + 0.10 = 0.46 | h₂[1] = 0.2(0.40) + 0.8(0.00) + 0.30 = 0.08 + 0 + 0.30 = 0.38 | ||h₂||₂ = √(0.46² + 0.38²) = √0.356 = 0.5967.',
                resultId: 'd4t4-res-ep2',
                resultDisplay: 'h₂ = [0.46, 0.38], ||h₂||₂ = 0.5967',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Time-Step / Epoch 3 Hidden Update',
            rewrittenFormulaLatex:
              'h_3 = W_{hh} h_2 + W_{xh} x_3 + b_h = \\begin{bmatrix} W_{11} h_{2,1} + W_{12} h_{2,2} + u_1 \\\\ W_{21} h_{2,1} + W_{22} h_{2,2} + u_2 \\end{bmatrix}',
            steps: [
              {
                id: 'd4t4-ep3',
                title: 'Epoch 3 Explicit Arithmetic',
                formulaRich: 'Plug $h_2 = [0.46, 0.38]$ into the full recurrence.',
                arithmeticRich:
                  'h₃[0] = 0.9(0.46) + 0.3(0.38) + 0.10 = 0.414 + 0.114 + 0.10 = 0.628 | h₃[1] = 0.2(0.46) + 0.8(0.38) + 0.30 = 0.092 + 0.304 + 0.30 = 0.696 | ||h₃||₂ = √(0.628² + 0.696²) = √0.8788 = 0.9374.',
                resultId: 'd4t4-res-ep3',
                resultDisplay: 'h₃ = [0.628, 0.696], ||h₃||₂ = 0.9374',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Time-Step / Epoch 4 Hidden Update',
            rewrittenFormulaLatex:
              'h_4 = W_{hh} h_3 + W_{xh} x_4 + b_h = \\begin{bmatrix} W_{11} h_{3,1} + W_{12} h_{3,2} + u_1 \\\\ W_{21} h_{3,1} + W_{22} h_{3,2} + u_2 \\end{bmatrix}',
            steps: [
              {
                id: 'd4t4-ep4',
                title: 'Epoch 4 Explicit Arithmetic',
                formulaRich: 'Plug $h_3 = [0.628, 0.696]$ into the full recurrence.',
                arithmeticRich:
                  'h₄[0] = 0.9(0.628) + 0.3(0.696) + 0.10 = 0.5652 + 0.2088 + 0.10 = 0.8740 | h₄[1] = 0.2(0.628) + 0.8(0.696) + 0.30 = 0.1256 + 0.5568 + 0.30 = 0.9824 | ||h₄||₂ = √(0.8740² + 0.9824²) = √1.72899 = 1.3149.',
                resultId: 'd4t4-res-ep4',
                resultDisplay: 'h₄ = [0.8740, 0.9824], ||h₄||₂ = 1.3149',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Because {{d4t4-res-rho|ρ(W_hh) = 1.10 > 1|Formula-Defined}}, hidden norm climbs monotonically from 0.4000 to {{d4t4-res-ep4|1.3149|Formula-Defined}} in 4 steps and explodes over longer sequences unless clipped or orthogonally constrained.',
      },
      pythonCode: `import numpy as np

W_xh = np.array([
    [ 0.5, -0.3,  0.8, -0.2,  0.4],
    [-0.4,  0.6, -0.1,  0.7, -0.5],
    [ 0.9,  0.2, -0.7,  0.1,  1.1],
    [-0.6,  1.0,  0.3, -0.8,  1.2]
], dtype=np.float64)
W_hh = np.array([[0.9, 0.3], [0.2, 0.8]], dtype=np.float64)
b_h = np.array([0.15, -0.10], dtype=np.float64)
x = np.array([1.0, 0.5, -0.5, 1.0, 0.5], dtype=np.float64)

evals = np.linalg.eigvals(W_hh)
print("Spectral radius:", round(float(np.max(np.abs(evals))), 4))

u = W_xh[:2] @ x + b_h
h = np.array([0.5, -0.5], dtype=np.float64)
for ep in range(1, 5):
    h = W_hh @ h + u
    print(f"Epoch {ep}: h={np.round(h, 4)}, ||h||={np.linalg.norm(h):.4f}")`,
      pythonExpectedOutput: `Spectral radius: 1.1
Epoch 1: h=[0.4 0. ], ||h||=0.4000
Epoch 2: h=[0.46 0.38], ||h||=0.5967
Epoch 3: h=[0.628 0.696], ||h||=0.9374
Epoch 4: h=[0.874  0.9824], ||h||=1.3149`,
      recap: [
        'Spectral radius $\\rho(W) = \\max_i |\\lambda_i|$ governs long-horizon stability of $W^T$.',
        '$\\rho(W) > 1$ causes exploding activations/gradients; $\\rho(W) < 1$ causes vanishing signals.',
      ],
      traceEdges: [
        { from: 'd4t4-w00', to: 'd4t4-res-rho' },
        { from: 'd4t4-w11', to: 'd4t4-res-rho' },
        { from: 'd4t4-Wxh-r0c0', to: 'd4t4-res-u' },
        { from: 'd4t4-bh0', to: 'd4t4-res-u' },
        { from: 'd4t4-res-u', to: 'd4t4-res-ep1' },
        { from: 'd4t4-res-ep1', to: 'd4t4-res-ep2' },
        { from: 'd4t4-res-ep2', to: 'd4t4-res-ep3' },
        { from: 'd4t4-res-ep3', to: 'd4t4-res-ep4' },
      ],
    },
  ],
};
