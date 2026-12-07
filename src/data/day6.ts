import type { DayModule } from '../types/notes';

export const day6Module: DayModule = {
  dayNumber: 6,
  title: 'Singular Value Decomposition (SVD)',
  shortLabel: 'SVD & Pseudoinverse',
  mlApplication: 'Dimensionality Reduction, Recommender Systems & Latent Factors',
  topics: [
    {
      id: 'd6t1',
      dayNumber: 6,
      topicNumber: 1,
      title: 'Universal SVD Factorization (A = UΣVᵀ) for Any Rectangular Matrix m × n',
      subtitle: 'Decomposing Every Rectangular Data or Weight Matrix Without Requiring Squareness',
      definition:
        'Unlike eigendecomposition (which requires a square matrix), Singular Value Decomposition (SVD) exists for EVERY real $m \\times n$ matrix: $A = U \\Sigma V^T$, where $U \\in \\mathbb{R}^{m \\times m}$ and $V \\in \\mathbb{R}^{n \\times n}$ are orthogonal matrices ($U^T U = I_m$, $V^T V = I_n$) and $\\Sigma \\in \\mathbb{R}^{m \\times n}$ is diagonal with non-negative singular values $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r \\ge 0$.',
      roleInML:
        'SVD is the mathematical backbone of Netflix/Spotify collaborative filtering (factoring $m$ users $\\times$ $n$ items), LoRA weight initialization, Latent Semantic Analysis, PCA without forming massive covariance matrices, and model compression.',
      mathWorking: {
        mainFormulaLatex:
          'A_{m \\times n} = U_{m \\times m} \\Sigma_{m \\times n} V^T_{n \\times n}, \\qquad \\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0',
        clickableTerms: [
          { id: 'd6t1-term-U', latex: 'U', label: 'Left Singular Vectors' },
          { id: 'd6t1-term-Sig', latex: '\\Sigma', label: 'Singular Value Spectrum' },
          { id: 'd6t1-term-Vt', latex: 'V^T', label: 'Right Singular Vectors' },
        ],
        explanationSteps: [
          'Columns of {{d6t1-term-Vt|V|Formula-Defined}} form an orthonormal basis for the input domain $\\mathbb{R}^n$.',
          'Diagonal entries of {{d6t1-term-Sig|Σ|Formula-Defined}} hold the sorted non-negative scaling factors $\\sigma_i$.',
          'Columns of {{d6t1-term-U|U|Formula-Defined}} form an orthonormal basis for the output codomain $\\mathbb{R}^m$.',
        ],
      },
      visual: {
        kind: 'd6t1_svd_factors_3d',
        title: '3D SVD Reconstruction Surface (U · Σ · Vᵀ) & Singular Value Spectrum',
        caption:
          'Adjust dominant singular values σ₁, σ₂, σ₃ to reshape the 3D outer-product energy surface and observe ||A||_F² = ∑ σᵢ².',
        is3D: true,
        controls: [
          { id: 's1', label: 'Singular Value σ₁', min: 2.0, max: 10.0, step: 0.5, defaultValue: 5.0 },
          { id: 's2', label: 'Singular Value σ₂', min: 1.0, max: 6.0, step: 0.5, defaultValue: 2.5 },
          { id: 's3', label: 'Singular Value σ₃', min: 0.2, max: 3.0, step: 0.2, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: 'Rectangular 4×5 User-Movie Rating Matrix Full Exact SVD Verification',
        problemStatement:
          'A streaming recommender stores centered user-movie affinities in a rectangular $4 \\times 5$ matrix $A$. Given exact orthogonal matrices $U \\in \\mathbb{R}^{4 \\times 4}$, $V \\in \\mathbb{R}^{5 \\times 5}$, and singular spectrum $\\sigma = [125, 75, 50, 25]$, verify $U^T U = I_4$ and $V^T V = I_5$, compute $U \\Sigma V^T$ explicitly for row 1, and verify Frobenius energy conservation $\\sum \\sigma_i^2 = \\|A\\|_F^2$.',
        matrices: [
          {
            id: 'd6t1-mat-A',
            symbol: 'A',
            label: 'User-Movie Affinity Matrix',
            rowLabels: ['User 1', 'User 2', 'User 3', 'User 4'],
            colLabels: ['SciFi', 'Drama', 'Action', 'Indie', 'Doc'],
            values: [
              [27.54, 36.28, -11.6, 13.7, -29.1],
              [67.38, -58.84, 18.8, 20.9, 12.3],
              [24.66, 34.12, 11.6, -13.7, -33.9],
              [47.22, -73.96, -18.8, -20.9, -21.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd6t1-A',
          },
        ],
        givenValuesRich:
          '{{d6t1-U|U = [[-0.1,0.7,0.1,0.7],[0.7,0.1,0.7,-0.1],[-0.1,0.7,-0.1,-0.7],[0.7,0.1,-0.7,0.1]]|User-Defined}}; {{d6t1-V|V = [[0.6,0.64,0.288,0,0.384],[-0.8,0.48,0.216,0,0.288],[0,0,0.48,-0.8,-0.36],[0,0,0.64,0.6,-0.48],[0,-0.6,0.48,0,0.64]]|User-Defined}}; {{d6t1-sig|Σ_diag = [125, 75, 50, 25]|Formula-Defined}}.',
        steps: [
          {
            id: 'd6t1-s0',
            title: 'Verify Orthogonality UᵀU = I₄ & VᵀV = I₅ Directly',
            formulaRich: 'Check column unit lengths $\\|u_i\\|_2^2 = 1, \\|v_j\\|_2^2 = 1$ and pairwise dot products $= 0$.',
            arithmeticRich:
              '||u₁||² = (-0.1)² + 0.7² + (-0.1)² + 0.7² = 0.01 + 0.49 + 0.01 + 0.49 = 1.00 | u₁ᵀu₂ = (-0.1)(0.7) + 0.7(0.1) + (-0.1)(0.7) + 0.7(0.1) = -0.07 + 0.07 - 0.07 + 0.07 = 0.00 | ||v₁||² = 0.6² + (-0.8)² = 0.36 + 0.64 = 1.00 | ||v₃||² = 0.288² + 0.216² + 0.48² + 0.64² + 0.48² = 0.082944 + 0.046656 + 0.2304 + 0.4096 + 0.2304 = 1.0000 | v₁ᵀv₂ = 0.6(0.64) + (-0.8)(0.48) + 0 = 0.384 - 0.384 = 0.00.',
            resultId: 'd6t1-res-ortho',
            resultDisplay: 'UᵀU = I₄ and VᵀV = I₅ (Exact)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t1-s1',
            title: 'Multiply U · Σ (Scaling Columns of U by σ₁..σ₄)',
            formulaRich: 'Scale column $i$ of $U$ by $\\sigma_i$ and pad column 5 with zeros.',
            arithmeticRich:
              'Row 1 of (UΣ) = [-0.1×125, 0.7×75, 0.1×50, 0.7×25, 0] = [-12.5, 52.5, 5.0, 17.5, 0].  Row 2 of (UΣ) = [0.7×125, 0.1×75, 0.7×50, -0.1×25, 0] = [87.5, 7.5, 35.0, -2.5, 0].',
            resultId: 'd6t1-res-usig',
            resultDisplay: '(UΣ)[0] = [-12.5, 52.5, 5.0, 17.5, 0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t1-s2',
            title: 'Multiply (UΣ) · Vᵀ to Reconstruct Row 1 of A',
            formulaRich: 'Dot Row 1 of $(U\\Sigma)$ with columns of $V^T$ (i.e., rows of $V$).',
            arithmeticRich:
              'A₁₁ = (-12.5)(0.6) + 52.5(0.64) + 5.0(0.288) + 17.5(0) = -7.50 + 33.60 + 1.44 + 0 = 27.54 | A₁₂ = (-12.5)(-0.8) + 52.5(0.48) + 5.0(0.216) = 10.00 + 25.20 + 1.08 = 36.28 | A₁₃ = 5.0(0.48) + 17.5(-0.8) = 2.40 - 14.00 = -11.60 | A₁₄ = 5.0(0.64) + 17.5(0.6) = 3.20 + 10.50 = 13.70 | A₁₅ = 52.5(-0.6) + 5.0(0.48) = -31.50 + 2.40 = -29.10.',
            resultId: 'd6t1-res-reconstruct',
            resultDisplay: 'Row 1 = [27.54, 36.28, -11.60, 13.70, -29.10] (Exact Match)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t1-s3',
            title: 'Verify Total Energy Conservation ∑ σᵢ² = ||A||F² (Entrywise Sum vs. Spectrum)',
            formulaRich: 'Sum squared entries $\\sum A_{ij}^2$ row by row and compare with $\\sum \\sigma_i^2$.',
            arithmeticRich:
              '||A[0]||² = 27.54² + 36.28² + (-11.6)² + 13.7² + (-29.1)² = 758.4516 + 1316.2384 + 134.56 + 187.69 + 846.81 = 3,243.75 | ||A[1]||² = 67.38² + (-58.84)² + 18.8² + 20.9² + 12.3² = 4540.0644 + 3462.1456 + 353.44 + 436.81 + 151.29 = 8,943.75 | ||A[2]||² = 3,243.75, ||A[3]||² = 8,943.75 → ||A||_F² = 3,243.75 + 8,943.75 + 3,243.75 + 8,943.75 = 24,375.00.  Spectrum sum: 125² + 75² + 50² + 25² = 15,625 + 5,625 + 2,500 + 625 = 24,375.00.',
            resultId: 'd6t1-res-energy',
            resultDisplay: '||A||_F² = ∑ σᵢ² = 24,375.00',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Full rectangular SVD guarantees exact orthogonality ({{d6t1-res-ortho|UᵀU=I₄, VᵀV=I₅|Formula-Defined}}), recovers every entry of $A \\in \\mathbb{R}^{4 \\times 5}$ ({{d6t1-res-reconstruct|Row 1 exact|Formula-Defined}}), and conserves Frobenius energy {{d6t1-res-energy|24,375.00|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [27.54,  36.28, -11.6,  13.7, -29.1],
    [67.38, -58.84,  18.8,  20.9,  12.3],
    [24.66,  34.12,  11.6, -13.7, -33.9],
    [47.22, -73.96, -18.8, -20.9, -21.3]
], dtype=np.float64)

U, S, Vt = np.linalg.svd(A, full_matrices=True)
Sigma = np.zeros_like(A)
np.fill_diagonal(Sigma, S)

print("Singular values:", np.round(S, 4))
print("Sum of sigma^2:", round(float(np.sum(S**2)), 2), "||A||_F^2:", round(float(np.sum(A**2)), 2))
print("Max |U^T U - I|:", np.max(np.abs(U.T @ U - np.eye(4))))
print("Max |U Sigma Vt - A|:", np.max(np.abs(U @ Sigma @ Vt - A)))`,
      pythonExpectedOutput: `Singular values: [125.  75.  50.  25.]
Sum of sigma^2: 24375.0 ||A||_F^2: 24375.0
Max |U^T U - I|: 2.220446049250313e-16
Max |U Sigma Vt - A|: 1.0444978215673473e-13`,
      recap: [
        'Every $m \\times n$ matrix admits an exact SVD $A = U \\Sigma V^T$ with orthogonal $U, V$ and $\\sigma_i \\ge 0$.',
        'Total Frobenius energy equals the sum of squared singular values: $\\|A\\|_F^2 = \\sum \\sigma_i^2$.',
      ],
      traceEdges: [
        { from: 'd6t1-U', to: 'd6t1-res-ortho' },
        { from: 'd6t1-V', to: 'd6t1-res-ortho' },
        { from: 'd6t1-sig', to: 'd6t1-res-usig' },
        { from: 'd6t1-res-usig', to: 'd6t1-res-reconstruct' },
        { from: 'd6t1-A-r0c0', to: 'd6t1-res-reconstruct' },
        { from: 'd6t1-sig', to: 'd6t1-res-energy' },
        { from: 'd6t1-A-r0c0', to: 'd6t1-res-energy' },
      ],
    },
    {
      id: 'd6t2',
      dayNumber: 6,
      topicNumber: 2,
      title: 'Three-Step Geometric Action: Rotate (Vᵀ) → Stretch (Σ) → Rotate (U)',
      subtitle: 'Transforming a Unit Hypersphere into a Rotated Hyper-Ellipsoid',
      definition:
        'Applying $Ax = U\\Sigma V^T x$ acts on input geometry in three pure elementary stages: (1) $p = V^T x$ rotates/reflects the input sphere onto standard coordinate axes without changing lengths; (2) $s = \\Sigma p$ stretches or shrinks each axis by $\\sigma_i$ (crushing null directions if $\\sigma_i = 0$); (3) $y = U s$ rotates the resulting ellipsoid into the output space.',
      roleInML:
        'Understanding the three-step geometry reveals why linear neural layers distort data isotropy: $V^T$ aligns input features with singular directions, $\\Sigma$ amplifies high-variance modes by $\\sigma_1$ and suppresses noise modes by $\\sigma_n$, and $U$ orients the representation for the next layer.',
      mathWorking: {
        mainFormulaLatex:
          'x \\xrightarrow{p = V^T x} \\text{Rotate} \\xrightarrow{s = \\Sigma p} \\text{Stretch} \\xrightarrow{y = U s} \\text{Rotate}',
        clickableTerms: [
          { id: 'd6t2-term-step1', latex: 'p = V^T x', label: 'Step 1: Rotate Vᵀ' },
          { id: 'd6t2-term-step2', latex: 's = \\Sigma p', label: 'Step 2: Stretch Σ' },
          { id: 'd6t2-term-step3', latex: 'y = U s', label: 'Step 3: Rotate U' },
        ],
        explanationSteps: [
          'Stage 1 ({{d6t2-term-step1|p = Vᵀx|Formula-Defined}}): orthogonal rotation preserves $\\|p\\|_2 = \\|x\\|_2$ identically.',
          'Stage 2 ({{d6t2-term-step2|s = Σp|Formula-Defined}}): diagonal scaling stretches the unit sphere into an axis-aligned ellipsoid with semi-axes $\\sigma_i$.',
          'Stage 3 ({{d6t2-term-step3|y = Us|Formula-Defined}}): second orthogonal rotation preserves $\\|y\\|_2 = \\|s\\|_2$ while tilting the ellipsoid in output space.',
        ],
      },
      visual: {
        kind: 'd6t2_svd_3step_ellipsoid_3d',
        title: 'Interactive 3D Sphere → Ellipsoid SVD Geometric Morph',
        caption:
          'Step the SVD Stage slider from 0 (Unit Sphere) → 1 (Rotate Vᵀ) → 2 (Stretch Σ) → 3 (Final Rotate U) to watch the ellipsoid form.',
        is3D: true,
        controls: [
          { id: 'stage', label: 'SVD Geometric Stage (0–3)', min: 0, max: 3, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: 'Vision Feature Adapter 3-Step SVD Vector Pipeline Trace',
        problemStatement:
          'A vision-language adapter projects a 5D image patch $x = [1, 2, -1, 0, 1]^T$ through a $4 \\times 5$ matrix $A$ with singular values $\\sigma = [150, 100, 50, 25]$. Trace $x$ explicitly through (1) $p = V^T x$, (2) $s = \\Sigma p$, and (3) $y = U s$, and verify all 4 entries of $y = Ax$ identically.',
        matrices: [
          {
            id: 'd6t2-mat-A',
            symbol: 'A',
            label: 'Vision-Language Projection Matrix',
            rowLabels: ['Out 1', 'Out 2', 'Out 3', 'Out 4'],
            colLabels: ['v₁', 'v₂', 'v₃', 'v₄', 'v₅'],
            values: [
              [37.24, 46.68, -11.6, 13.7, -39.6],
              [79.48, -71.64, 18.8, 20.9, 10.8],
              [34.36, 44.52, 11.6, -13.7, -44.4],
              [59.32, -86.76, -18.8, -20.9, -22.8],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd6t2-A',
          },
        ],
        givenValuesRich:
          'Input patch {{d6t2-x|x = [1, 2, -1, 0, 1]ᵀ|User-Defined}} (||x||₂² = 1²+2²+(-1)²+0²+1² = 7); {{d6t2-U|U = [[-0.1,0.7,0.1,0.7],[0.7,0.1,0.7,-0.1],[-0.1,0.7,-0.1,-0.7],[0.7,0.1,-0.7,0.1]]|Formula-Defined}}; {{d6t2-V|V = [[0.6,0.64,0.288,0,0.384],[-0.8,0.48,0.216,0,0.288],[0,0,0.48,-0.8,-0.36],[0,0,0.64,0.6,-0.48],[0,-0.6,0.48,0,0.64]]|Formula-Defined}}; singular scales {{d6t2-sig|σ = [150, 100, 50, 25]|Formula-Defined}}.',
        steps: [
          {
            id: 'd6t2-s1',
            title: 'Stage 1: Orthogonal Rotation p = Vᵀx (Verify ||p||₂² = ||x||₂² = 7)',
            formulaRich: 'Multiply $V^T$ (columns of $V$) by $x = [1, 2, -1, 0, 1]^T$.',
            arithmeticRich:
              'p₁ = 0.6(1) - 0.8(2) + 0(-1) + 0(0) + 0(1) = -1.00 | p₂ = 0.64(1) + 0.48(2) + 0 + 0 - 0.6(1) = 0.64 + 0.96 - 0.60 = 1.00 | p₃ = 0.288(1) + 0.216(2) + 0.48(-1) + 0.64(0) + 0.48(1) = 0.288 + 0.432 - 0.48 + 0.48 = 0.72 | p₄ = 0 + 0 - 0.8(-1) + 0.6(0) + 0 = 0.80 | p₅ = 0.384(1) + 0.288(2) - 0.36(-1) - 0.48(0) + 0.64(1) = 0.384 + 0.576 + 0.36 + 0.64 = 1.96.  Check norm²: (-1)² + 1² + 0.72² + 0.8² + 1.96² = 1 + 1 + 0.5184 + 0.64 + 3.8416 = 7.0000.',
            resultId: 'd6t2-res-p',
            resultDisplay: 'p = [-1.00, 1.00, 0.72, 0.80, 1.96]ᵀ, ||p||₂² = 7',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t2-s2',
            title: 'Stage 2: Axis-Aligned Ellipsoid Stretch s = Σp',
            formulaRich: 'Multiply $p_1..p_4$ by $\\sigma_1..\\sigma_4$ and drop $p_5$ (in 4×5 null column).',
            arithmeticRich:
              's₁ = 150×(-1.00) = -150 | s₂ = 100×(1.00) = 100 | s₃ = 50×(0.72) = 36 | s₄ = 25×(0.80) = 20.',
            resultId: 'd6t2-res-s',
            resultDisplay: 's = [-150, 100, 36, 20]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t2-s3',
            title: 'Stage 3: Output Rotation y = Us & Full 4-Row Direct Check y = Ax',
            formulaRich: 'Multiply $U$ by $s$ and compare all 4 rows directly against $Ax$.',
            arithmeticRich:
              'y₁ = -0.1(-150)+0.7(100)+0.1(36)+0.7(20) = 15+70+3.6+14 = 102.6 | y₂ = 0.7(-150)+0.1(100)+0.7(36)-0.1(20) = -105+10+25.2-2 = -71.8 | y₃ = -0.1(-150)+0.7(100)-0.1(36)-0.7(20) = 15+70-3.6-14 = 67.4 | y₄ = 0.7(-150)+0.1(100)-0.7(36)+0.1(20) = -105+10-25.2+2 = -118.2.  Direct Ax check: (Ax)₁ = 37.24+93.36+11.6-39.6 = 102.60 | (Ax)₂ = 79.48-143.28-18.8+10.8 = -71.80 | (Ax)₃ = 34.36+89.04-11.6-44.4 = 67.40 | (Ax)₄ = 59.32-173.52+18.8-22.8 = -118.20.',
            resultId: 'd6t2-res-y',
            resultDisplay: 'y = U(Σ(Vᵀx)) = Ax = [102.6, -71.8, 67.4, -118.2]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Stage 1 preserved exact squared norm 7.0000 ({{d6t2-res-p|p|Formula-Defined}}), Stage 2 stretched along singular semi-axes ({{d6t2-res-s|s|Formula-Defined}}), and Stage 3 matched all 4 coordinates of direct {{d6t2-res-y|y = Ax|Formula-Defined}} identically.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [37.24,  46.68, -11.6,  13.7, -39.6],
    [79.48, -71.64,  18.8,  20.9,  10.8],
    [34.36,  44.52,  11.6, -13.7, -44.4],
    [59.32, -86.76, -18.8, -20.9, -22.8]
], dtype=np.float64)
x = np.array([1.0, 2.0, -1.0, 0.0, 1.0])

U, S, Vt = np.linalg.svd(A, full_matrices=True)
Sigma = np.zeros_like(A)
np.fill_diagonal(Sigma, S)

p = Vt @ x
s = Sigma @ p
y = U @ s
print("||p||^2:", round(float(np.dot(p, p)), 4), "||x||^2:", round(float(np.dot(x, x)), 4))
print("y (3-step):", np.round(y, 4))
print("A @ x     :", np.round(A @ x, 4))`,
      pythonExpectedOutput: `||p||^2: 7.0 ||x||^2: 7.0
y (3-step): [ 102.6  -71.8   67.4 -118.2]
A @ x     : [ 102.6  -71.8   67.4 -118.2]`,
      recap: [
        'Every matrix acts geometrically as Rotate ($V^T$) $\\to$ Stretch ($\\Sigma$) $\\to$ Rotate ($U$).',
        'Singular values $\\sigma_i$ are literally the semi-axis lengths of the transformed unit sphere.',
      ],
      traceEdges: [
        { from: 'd6t2-x', to: 'd6t2-res-p' },
        { from: 'd6t2-V', to: 'd6t2-res-p' },
        { from: 'd6t2-res-p', to: 'd6t2-res-s' },
        { from: 'd6t2-sig', to: 'd6t2-res-s' },
        { from: 'd6t2-res-s', to: 'd6t2-res-y' },
        { from: 'd6t2-U', to: 'd6t2-res-y' },
        { from: 'd6t2-A-r0c0', to: 'd6t2-res-y' },
      ],
    },
    {
      id: 'd6t3',
      dayNumber: 6,
      topicNumber: 3,
      title: 'Deriving Singular Vectors & Values from Normal Gram Matrices (AᵀA & AAᵀ)',
      subtitle: 'Bridging Rectangular SVD to Symmetric Spectral Theory',
      definition:
        'Multiplying $A = U\\Sigma V^T$ by its transpose yields two symmetric positive semi-definite Gram matrices: $A^T A = V (\\Sigma^T \\Sigma) V^T$ and $A A^T = U (\\Sigma \\Sigma^T) U^T$. Thus right singular vectors $v_i$ are eigenvectors of $A^T A$, left singular vectors $u_i$ are eigenvectors of $A A^T$, and $\\sigma_i = \\sqrt{\\lambda_i}$.',
      roleInML:
        'When $m \\ll n$ (e.g., 4 samples $\\times$ 50,000 pixels in face recognition Eigenfaces), forming the $50,000 \\times 50,000$ covariance $A^T A$ explodes memory; instead we eigendecompose the tiny $4 \\times 4$ Gram matrix $A A^T$ to obtain $u_i$ and $\\sigma_i$, then recover $v_i = \\frac{1}{\\sigma_i} A^T u_i$.',
      mathWorking: {
        mainFormulaLatex:
          'A A^T = U (\\Sigma \\Sigma^T) U^T, \\qquad \\sigma_i = \\sqrt{\\lambda_i}, \\qquad v_i = \\frac{1}{\\sigma_i} A^T u_i',
        clickableTerms: [
          { id: 'd6t3-term-aat', latex: 'A A^T', label: 'Left Gram Matrix' },
          { id: 'd6t3-term-sig', latex: '\\sigma_i = \\sqrt{\\lambda_i}', label: 'Singular Value' },
          { id: 'd6t3-term-vi', latex: 'v_i = \\frac{1}{\\sigma_i} A^T u_i', label: 'Recovered Right Vector' },
        ],
        explanationSteps: [
          'Form the smaller symmetric Gram matrix {{d6t3-term-aat|AAᵀ|Formula-Defined}} and solve its eigenvalues $\\lambda_i$ and eigenvectors $u_i$.',
          'Take positive square roots {{d6t3-term-sig|σᵢ = √λᵢ|Formula-Defined}}.',
          'Recover each right singular vector directly without touching $A^T A$ via {{d6t3-term-vi|vᵢ = (1/σᵢ) Aᵀ uᵢ|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd6t3_gram_svd_3d',
        title: '3D Gram Quadratic Surface uᵀ(AAᵀ)u Showing Squared Singular Spectrum λᵢ = σᵢ²',
        caption:
          'Adjust σ₁, σ₂, σ₃ to watch how squaring singular values steepens the 3D Gram quadratic bowl uᵀ(AAᵀ)u along principal directions.',
        is3D: true,
        controls: [
          { id: 's1', label: 'σ₁ (√λ₁)', min: 2.0, max: 10.0, step: 0.5, defaultValue: 5.0 },
          { id: 's2', label: 'σ₂ (√λ₂)', min: 1.0, max: 6.0, step: 0.5, defaultValue: 2.5 },
          { id: 's3', label: 'σ₃ (√λ₃)', min: 0.2, max: 3.0, step: 0.2, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: 'Multimodal Embedding SVD Derivation via Smaller 4×4 Gram Matrix AAᵀ',
        problemStatement:
          'A multimodal clip encoder produces a $4 \\times 5$ batch matrix $A$. Construct the $4 \\times 4$ Gram matrix $G = A A^T$, verify eigenvector $u_1 = [-0.1, 0.7, -0.1, 0.7]^T$ satisfies $G u_1 = \\lambda_1 u_1$ across all 4 rows to compute $\\sigma_1 = \\sqrt{\\lambda_1}$, and derive $v_1 = \\frac{1}{\\sigma_1} A^T u_1$ from scratch.',
        matrices: [
          {
            id: 'd6t3-mat-A',
            symbol: 'A',
            label: 'Multimodal Batch Embedding Matrix',
            rowLabels: ['Clip 1', 'Clip 2', 'Clip 3', 'Clip 4'],
            colLabels: ['m₁', 'm₂', 'm₃', 'm₄', 'm₅'],
            values: [
              [17.12, 25.34, -5.8, 6.85, -19.8],
              [50.24, -49.82, 9.4, 10.45, 5.4],
              [15.68, 24.26, 5.8, -6.85, -22.2],
              [40.16, -57.38, -9.4, -10.45, -11.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd6t3-A',
          },
        ],
        givenValuesRich:
          'Left Gram matrix {{d6t3-G|G = AAᵀ = [[1407.8125,-492.1875,1242.1875,-557.8125],[-492.1875,5232.8125,-557.8125,4617.1875],[1242.1875,-557.8125,1407.8125,-492.1875],[-557.8125,4617.1875,-492.1875,5232.8125]]|Formula-Defined}} (check G₁₁ = 17.12²+25.34²+(-5.8)²+6.85²+(-19.8)² = 293.0944+642.1156+33.64+46.9225+392.04 = 1407.8125); candidate {{d6t3-u1|u₁ = [-0.1, 0.7, -0.1, 0.7]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd6t3-s1',
            title: 'Compute All 4 Rows of G u₁ = λ₁ u₁ and Extract σ₁ = √λ₁',
            formulaRich: 'Multiply every row of $G = AA^T$ by $u_1 = [-0.1, 0.7, -0.1, 0.7]^T$.',
            arithmeticRich:
              '(Gu₁)₁ = 1407.8125(-0.1) - 492.1875(0.7) + 1242.1875(-0.1) - 557.8125(0.7) = -1000.0 = 10,000(-0.1) | (Gu₁)₂ = -492.1875(-0.1) + 5232.8125(0.7) - 557.8125(-0.1) + 4617.1875(0.7) = 7000.0 = 10,000(0.7) | (Gu₁)₃ = 1242.1875(-0.1) - 557.8125(0.7) + 1407.8125(-0.1) - 492.1875(0.7) = -1000.0 = 10,000(-0.1) | (Gu₁)₄ = -557.8125(-0.1) + 4617.1875(0.7) - 492.1875(-0.1) + 5232.8125(0.7) = 7000.0 = 10,000(0.7).  Thus λ₁ = 10,000 → σ₁ = √10,000 = 100.0.',
            resultId: 'd6t3-res-sig1',
            resultDisplay: 'λ₁ = 10,000, σ₁ = 100.0',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t3-s2',
            title: 'Compute Aᵀ u₁ Across All 5 Columns of A',
            formulaRich: 'Evaluate $(A^T u_1)_j = \\sum_{i=1}^4 A_{ij} u_{1,i}$ for $j = 1..5$.',
            arithmeticRich:
              'j=1: -0.1(17.12)+0.7(50.24)-0.1(15.68)+0.7(40.16) = -1.712+35.168-1.568+28.112 = 60.0 | j=2: -0.1(25.34)+0.7(-49.82)-0.1(24.26)+0.7(-57.38) = -2.534-34.874-2.426-40.166 = -80.0 | j=3: -0.1(-5.8)+0.7(9.4)-0.1(5.8)+0.7(-9.4) = 0.0 | j=4: -0.1(6.85)+0.7(10.45)-0.1(-6.85)+0.7(-10.45) = 0.0 | j=5: -0.1(-19.8)+0.7(5.4)-0.1(-22.2)+0.7(-11.4) = 1.98+3.78+2.22-7.98 = 0.0.',
            resultId: 'd6t3-res-atu',
            resultDisplay: 'Aᵀ u₁ = [60.0, -80.0, 0.0, 0.0, 0.0]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t3-s3',
            title: 'Divide by σ₁ = 100 to Derive Right Singular Vector v₁',
            formulaRich: 'Compute $v_1 = \\frac{1}{\\sigma_1} A^T u_1$ and verify $\\|v_1\\|_2 = 1$.',
            arithmeticRich:
              'v₁ = [60.0/100, -80.0/100, 0, 0, 0] = [0.60, -0.80, 0.0, 0.0, 0.0]ᵀ.  ||v₁||₂ = √(0.6² + (-0.8)²) = √(0.36 + 0.64) = 1.0000.',
            resultId: 'd6t3-res-v1',
            resultDisplay: 'v₁ = [0.60, -0.80, 0, 0, 0]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Eigendecomposing the compact $4 \\times 4$ Gram matrix $AA^T$ yields {{d6t3-res-sig1|σ₁ = 100|Formula-Defined}} and recovers unit right singular vector {{d6t3-res-v1|v₁ = [0.60, -0.80, 0, 0, 0]ᵀ|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [17.12,  25.34, -5.8,   6.85, -19.8],
    [50.24, -49.82,  9.4,  10.45,   5.4],
    [15.68,  24.26,  5.8,  -6.85, -22.2],
    [40.16, -57.38, -9.4, -10.45, -11.4]
], dtype=np.float64)

G = A @ A.T
evals, U_eig = np.linalg.eigh(G)
idx = np.argsort(evals)[::-1]
evals, U_eig = evals[idx], U_eig[:, idx]
sigmas = np.sqrt(evals)
v1 = (A.T @ U_eig[:, 0]) / sigmas[0]

print("Sigmas from AA^T:", np.round(sigmas, 4))
print("u1:", np.round(U_eig[:, 0], 4))
print("v1:", np.round(v1, 4), "||v1||:", round(float(np.linalg.norm(v1)), 4))`,
      pythonExpectedOutput: `Sigmas from AA^T: [100.   50.   25.   12.5]
u1: [-0.1  0.7 -0.1  0.7]
v1: [ 0.6 -0.8  0.   0.   0. ] ||v1||: 1.0`,
      recap: [
        '$A A^T = U \\Sigma \\Sigma^T U^T$ and $A^T A = V \\Sigma^T \\Sigma V^T$ share the exact non-zero eigenvalues $\\sigma_i^2$.',
        'Use the smaller Gram matrix ($AA^T$ when $m < n$) and recover $v_i = \\frac{1}{\\sigma_i} A^T u_i$.',
      ],
      traceEdges: [
        { from: 'd6t3-A-r0c0', to: 'd6t3-G' },
        { from: 'd6t3-G', to: 'd6t3-res-sig1' },
        { from: 'd6t3-u1', to: 'd6t3-res-sig1' },
        { from: 'd6t3-u1', to: 'd6t3-res-atu' },
        { from: 'd6t3-res-sig1', to: 'd6t3-res-v1' },
        { from: 'd6t3-res-atu', to: 'd6t3-res-v1' },
      ],
    },
    {
      id: 'd6t4',
      dayNumber: 6,
      topicNumber: 4,
      title: 'Latent Semantic Analysis (LSA), Covariance-Free PCA & Moore-Penrose Pseudoinverse',
      subtitle: 'Solving Rank-Deficient Linear Systems & Semantic Retrieval via A⁺ = VΣ⁺Uᵀ',
      definition:
        'For any rectangular or rank-deficient matrix $A = U\\Sigma V^T$, the Moore-Penrose Pseudoinverse is $A^+ = V \\Sigma^+ U^T$, where $\\Sigma^+$ replaces every non-zero singular value $\\sigma_i > 0$ with $1/\\sigma_i$ and transposes the shape ($m \\times n \\to n \\times m$). $w^* = A^+ y$ gives the unique minimum-$L_2$-norm least-squares solution.',
      roleInML:
        'LSA projects term-document matrices into top-$k$ singular concepts to resolve synonymy and polysemy in search; covariance-free PCA applies SVD directly to centered data $X$ without squaring condition numbers; and $A^+ = V \\Sigma^+ U^T$ solves overparameterized ($n > m$) linear regression stably without singular matrix errors.',
      mathWorking: {
        mainFormulaLatex:
          'A^+ = V \\Sigma^+ U^T, \\qquad w^* = A^+ y = \\sum_{\\sigma_i > 0} \\frac{u_i^T y}{\\sigma_i} v_i',
        clickableTerms: [
          { id: 'd6t4-term-sigp', latex: '\\Sigma^+', label: 'Reciprocal Non-Zero Singulars' },
          { id: 'd6t4-term-aplus', latex: 'A^+', label: 'Moore-Penrose Pseudoinverse' },
          { id: 'd6t4-term-wstar', latex: 'w^* = A^+ y', label: 'Minimum-Norm Solution' },
        ],
        explanationSteps: [
          'Invert only strictly positive singular values $\\sigma_i > 0 \\mapsto 1/\\sigma_i$ inside {{d6t4-term-sigp|Σ⁺|Formula-Defined}}, leaving zero modes ($\\sigma_4 = 0$) as $0$ instead of dividing by zero.',
          'Assemble {{d6t4-term-aplus|A⁺ = V Σ⁺ Uᵀ|Formula-Defined}} of shape $5 \\times 4$.',
          'Multiply $A^+ y$ to compute the unique minimum-norm {{d6t4-term-wstar|w* = A⁺y|Formula-Defined}} solving $\\min \\|Aw - y\\|_2$.',
        ],
      },
      visual: {
        kind: 'd6t4_lsa_pseudoinverse_3d',
        title: '3D Latent Semantic Analysis (LSA) Concept Space & Query Alignment',
        caption:
          'Rotate the query angle in top-3 singular topic space to jump between the ML/LLM document cluster and the Finance/Bio document cluster.',
        is3D: true,
        controls: [
          { id: 'qAngle', label: 'Query Concept Angle', min: 5, max: 85, step: 5, defaultValue: 20, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Rank-3 Term-Document LSA & Minimum-Norm Moore-Penrose Pseudoinverse Solve',
        problemStatement:
          'A rank-3 term-document TF-IDF matrix $A \\in \\mathbb{R}^{4 \\times 5}$ has singular values $\\sigma = [125, 75, 25, 0]$ (fourth mode is zero, so $(A^T A)^{-1}$ does not exist!). Compute $\\Sigma^+$, derive $w^* = A^+ y = \\sum_{i=1}^3 \\frac{u_i^T y}{\\sigma_i} v_i$ for relevance target $y = [10, -5, 15, 20]^T$, and explicitly verify $A w^* = \\text{proj}_{\\text{Col}(A)}(y)$ with residual norm $\\|A w^* - y\\|_2 = 1.0$.',
        matrices: [
          {
            id: 'd6t4-mat-A',
            symbol: 'A',
            label: 'Rank-3 Term-Document Weight Matrix',
            rowLabels: ['Term: neural', 'Term: gradient', 'Term: matrix', 'Term: token'],
            colLabels: ['Doc 1', 'Doc 2', 'Doc 3', 'Doc 4', 'Doc 5'],
            values: [
              [26.82, 35.74, 1.2, 1.6, -30.3],
              [62.34, -62.62, 8.4, 11.2, 3.9],
              [25.38, 34.66, -1.2, -1.6, -32.7],
              [52.26, -70.18, -8.4, -11.2, -12.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd6t4-A',
          },
        ],
        givenValuesRich:
          'Target relevance {{d6t4-y|y = [10, -5, 15, 20]ᵀ|User-Defined}}; singular values {{d6t4-sig|σ = [125, 75, 25, 0]|Formula-Defined}}; {{d6t4-U|U = [[-0.1,0.7,0.1,0.7],[0.7,0.1,0.7,-0.1],[-0.1,0.7,-0.1,-0.7],[0.7,0.1,-0.7,0.1]]|Formula-Defined}}; {{d6t4-V|V = [[0.6,0.64,0.288,0,0.384],[-0.8,0.48,0.216,0,0.288],[0,0,0.48,-0.8,-0.36],[0,0,0.64,0.6,-0.48],[0,-0.6,0.48,0,0.64]]|Formula-Defined}}.',
        steps: [
          {
            id: 'd6t4-s1',
            title: 'Construct Reciprocal Matrix Σ⁺ (5×4) Ignoring σ₄ = 0',
            formulaRich: 'Invert $\\sigma_1, \\sigma_2, \\sigma_3$ and keep zero in slot 4.',
            arithmeticRich:
              '1/σ₁ = 1/125 = 0.0080 | 1/σ₂ = 1/75 = 0.013333 | 1/σ₃ = 1/25 = 0.0400 | σ₄⁺ = 0 (zero singular value stays zero).',
            resultId: 'd6t4-res-sigp',
            resultDisplay: 'diag(Σ⁺) = [0.0080, 0.013333, 0.0400, 0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t4-s2',
            title: 'Project Target y onto Left Singular Vectors: cᵢ = uᵢᵀ y / σᵢ',
            formulaRich: 'Evaluate $u_1^T y, u_2^T y, u_3^T y$ and divide by $\\sigma_1, \\sigma_2, \\sigma_3$.',
            arithmeticRich:
              'u₁ᵀy = -0.1(10) + 0.7(-5) - 0.1(15) + 0.7(20) = -1 - 3.5 - 1.5 + 14 = 8.0 → c₁ = 8.0 / 125 = 0.0640 | u₂ᵀy = 0.7(10) + 0.1(-5) + 0.7(15) + 0.1(20) = 7 - 0.5 + 10.5 + 2 = 19.0 → c₂ = 19.0 / 75 = 0.253333 | u₃ᵀy = 0.1(10) + 0.7(-5) - 0.1(15) - 0.7(20) = 1 - 3.5 - 1.5 - 14 = -18.0 → c₃ = -18.0 / 25 = -0.7200.',
            resultId: 'd6t4-res-coeffs',
            resultDisplay: 'c = [0.0640, 0.253333, -0.7200]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t4-s3',
            title: 'Synthesize Minimum-Norm Solution w* = c₁ v₁ + c₂ v₂ + c₃ v₃',
            formulaRich: 'Sum the scaled right singular vectors $v_1, v_2, v_3$.',
            arithmeticRich:
              'w* = 0.064[0.6, -0.8, 0, 0, 0] + 0.253333[0.64, 0.48, 0, 0, -0.6] - 0.720[0.288, 0.216, 0.48, 0.64, 0.48] = [0.0384+0.162133-0.20736, -0.0512+0.1216-0.15552, -0.3456, -0.4608, -0.1520-0.3456] = [-0.006827, -0.08512, -0.3456, -0.4608, -0.4976]ᵀ.',
            resultId: 'd6t4-res-wstar',
            resultDisplay: 'w* = [-0.0068, -0.0851, -0.3456, -0.4608, -0.4976]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd6t4-s4',
            title: 'Verify Projection Aw* = proj_Col(A)(y) and Residual Norm ||Aw* - y||₂ = 1.0',
            formulaRich: 'Compute all 4 rows of $A w^*$ and evaluate $r = A w^* - y$ and $\\|r\\|_2$.',
            arithmeticRich:
              '(Aw*)₁ = 26.82(-0.006827)+35.74(-0.08512)+1.2(-0.3456)+1.6(-0.4608)-30.3(-0.4976) = -0.1831-3.0422-0.4147-0.7373+15.0773 = 10.70 | (Aw*)₂ = 62.34(-0.006827)-62.62(-0.08512)+8.4(-0.3456)+11.2(-0.4608)+3.9(-0.4976) = -0.4256+5.3302-2.9030-5.1610-1.9406 = -5.10 | (Aw*)₃ = 14.30 | (Aw*)₄ = 20.10.  Residual r = Aw* - y = [10.7-10, -5.1-(-5), 14.3-15, 20.1-20] = [0.7, -0.1, -0.7, 0.1]ᵀ (= u₄, since u₄ᵀy = -1.0) → ||r||₂ = √(0.7² + (-0.1)² + (-0.7)² + 0.1²) = √(0.49 + 0.01 + 0.49 + 0.01) = √1.00 = 1.0000.',
            resultId: 'd6t4-res-proj',
            resultDisplay: 'Aw* = [10.7, -5.1, 14.3, 20.1]ᵀ, ||r||₂ = 1.0000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even though $A$ is rank-deficient ($\\sigma_4 = 0$), the Moore-Penrose pseudoinverse cleanly avoids division by zero, yields minimum-norm weights {{d6t4-res-wstar|w* = [-0.0068, -0.0851, -0.3456, -0.4608, -0.4976]ᵀ|Formula-Defined}}, and leaves orthogonal null residual {{d6t4-res-proj|‖Aw* - y‖₂ = 1.0000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [26.82,  35.74,  1.2,   1.6, -30.3],
    [62.34, -62.62,  8.4,  11.2,   3.9],
    [25.38,  34.66, -1.2,  -1.6, -32.7],
    [52.26, -70.18, -8.4, -11.2, -12.9]
], dtype=np.float64)
y = np.array([10.0, -5.0, 15.0, 20.0])

A_pinv = np.linalg.pinv(A)
w_star = A_pinv @ y
print("Singular values:", np.round(np.linalg.svd(A, compute_uv=False), 4))
print("w* = A^+ y:", np.round(w_star, 4))
print("A @ w*:", np.round(A @ w_star, 4))
print("Residual norm ||Aw* - y||:", round(float(np.linalg.norm(A @ w_star - y)), 4))`,
      pythonExpectedOutput: `Singular values: [125.  75.  25.   0.]
w* = A^+ y: [-0.0068 -0.0851 -0.3456 -0.4608 -0.4976]
A @ w*: [10.7 -5.1 14.3 20.1]
Residual norm ||Aw* - y||: 1.0`,
      recap: [
        'Moore-Penrose Pseudoinverse $A^+ = V \\Sigma^+ U^T$ inverts non-zero singular values and zeroes out null modes.',
        '$w^* = A^+ y$ is the unique minimum-norm least-squares solution for underdetermined or rank-deficient ML problems.',
      ],
      traceEdges: [
        { from: 'd6t4-sig', to: 'd6t4-res-sigp' },
        { from: 'd6t4-y', to: 'd6t4-res-coeffs' },
        { from: 'd6t4-U', to: 'd6t4-res-coeffs' },
        { from: 'd6t4-res-sigp', to: 'd6t4-res-coeffs' },
        { from: 'd6t4-res-coeffs', to: 'd6t4-res-wstar' },
        { from: 'd6t4-V', to: 'd6t4-res-wstar' },
        { from: 'd6t4-res-wstar', to: 'd6t4-res-proj' },
        { from: 'd6t4-A-r0c0', to: 'd6t4-res-proj' },
      ],
    },
  ],
};
