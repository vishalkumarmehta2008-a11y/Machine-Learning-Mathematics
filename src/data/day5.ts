import type { DayModule } from '../types/notes';

export const day5Module: DayModule = {
  dayNumber: 5,
  title: 'Spectral Theorem & Quadratic Forms',
  shortLabel: 'Spectral & Hessian',
  mlApplication: 'Loss Landscape Curvature Classification & Second-Order Tests',
  topics: [
    {
      id: 'd5t1',
      dayNumber: 5,
      topicNumber: 1,
      title: 'Real Spectral Theorem for Symmetric Matrices (A = QΛQᵀ)',
      subtitle: 'Guaranteeing Real Eigenvalues and Mutually Orthogonal Eigenvectors for Covariance & Hessians',
      definition:
        'The Real Spectral Theorem guarantees that every real symmetric matrix ($A = A^T$) has: (1) strictly real eigenvalues $\\lambda_i \\in \\mathbb{R}$, and (2) an orthonormal basis of eigenvectors forming an orthogonal matrix $Q$ ($Q^T Q = I$) such that $A = Q \\Lambda Q^T$.',
      roleInML:
        'Covariance matrices ($\\Sigma = \\frac{1}{N} X^T X$), Gram matrices ($X X^T$), Kernel matrices, and smooth Loss Hessians ($\\nabla^2 L$) are all symmetric. The Spectral Theorem guarantees PCA axes are always perpendicular and loss curvatures never turn complex.',
      mathWorking: {
        mainFormulaLatex:
          'A = A^T \\implies A = Q \\Lambda Q^T = \\sum_{i=1}^n \\lambda_i q_i q_i^T, \\qquad Q^T Q = I',
        clickableTerms: [
          { id: 'd5t1-term-Q', latex: 'Q', label: 'Orthonormal Eigenvectors' },
          { id: 'd5t1-term-Lam', latex: '\\Lambda', label: 'Real Eigenvalues' },
          { id: 'd5t1-term-outer', latex: '\\lambda_i q_i q_i^T', label: 'Rank-1 Spectral Term' },
        ],
        explanationSteps: [
          'Because $A^T = A$, eigenvectors corresponding to distinct eigenvalues satisfy $\\langle q_i, q_j \\rangle = 0$ automatically.',
          'Collecting unit eigenvectors as columns of {{d5t1-term-Q|Q|Formula-Defined}} gives $Q^{-1} = Q^T$.',
          'Expanding $Q \\Lambda Q^T$ decomposes $A$ into a sum of {{d5t1-term-outer|rank-1 orthogonal projectors|Formula-Defined}} weighted by real {{d5t1-term-Lam|eigenvalues λᵢ|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd5t1_spectral_axes_3d',
        title: '3D Orthogonal Principal Eigenvector Frame (QᵀQ = I)',
        caption:
          'Rotate the frame angle φ; every pair of principal axes remains strictly at 90° with zero cross-term dot product.',
        is3D: true,
        controls: [
          { id: 'phi', label: 'Principal Frame Azimuth φ', min: 0, max: 90, step: 5, defaultValue: 35, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Audio Spectrogram Symmetric Covariance Spectral Reconstruction',
        problemStatement:
          'An audio classification pipeline extracts a $4 \\times 5$ spectrogram patch matrix $X$. Form the symmetric Gram matrix $S = X X^T$, verify $Q^T Q = I_4$ for the orthonormal eigenbasis $Q$, and reconstruct entry $S_{1,1}$ and $S_{1,2}$ directly from the spectral sum $\\sum_{i=1}^4 \\lambda_i q_i q_i^T$ ($\lambda = [2500, 900, 400, 100]$).',
        matrices: [
          {
            id: 'd5t1-mat-X',
            symbol: 'X',
            label: 'Audio Spectrogram Feature Patch',
            rowLabels: ['Band 1', 'Band 2', 'Band 3', 'Band 4'],
            colLabels: ['t₁', 't₂', 't₃', 't₄', 't₅'],
            values: [
              [11.016, 14.512, -4.64, 5.48, -11.64],
              [26.952, -23.536, 7.52, 8.36, 4.92],
              [9.864, 13.648, 4.64, -5.48, -13.56],
              [18.888, -29.584, -7.52, -8.36, -8.52],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd5t1-X',
          },
        ],
        givenValuesRich:
          'Orthonormal basis columns: q₁ = [-0.1, 0.7, -0.1, 0.7]ᵀ, q₂ = [0.7, 0.1, 0.7, 0.1]ᵀ, q₃ = [0.1, 0.7, -0.1, -0.7]ᵀ, q₄ = [0.7, -0.1, -0.7, 0.1]ᵀ; eigenvalues {{d5t1-lams|λ = [2500, 900, 400, 100]|Formula-Defined}}.',
        steps: [
          {
            id: 'd5t1-s1',
            title: 'Compute Symmetric Matrix S = X Xᵀ (Entries S₁₁ and S₁₂)',
            formulaRich: 'Evaluate row dot products from $X$.',
            arithmeticRich:
              'S₁₁ = 11.016² + 14.512² + (-4.64)² + 5.48² + (-11.64)² = 121.352256 + 210.598144 + 21.5296 + 30.0304 + 135.4896 = 519.00.  S₁₂ = 11.016(26.952) + 14.512(-23.536) - 4.64(7.52) + 5.48(8.36) - 11.64(4.92) = 296.9032 - 341.5544 - 34.8928 + 45.8128 - 57.2688 = -91.00.  Full S = [[519, -91, 413, -133], [-91, 1431, -133, 1037], [413, -133, 519, -91], [-133, 1037, -91, 1431]].',
            resultId: 'd5t1-res-S',
            resultDisplay: 'S₁₁ = 519, S₁₂ = -91, S = Sᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd5t1-s2',
            title: 'Verify QᵀQ = I₄ Orthonormality',
            formulaRich: 'Compute dot product of $q_1$ with itself and with $q_2, q_3, q_4$.',
            arithmeticRich:
              'q₁ᵀq₁ = (-0.1)² + 0.7² + (-0.1)² + 0.7² = 0.01 + 0.49 + 0.01 + 0.49 = 1.00.  q₁ᵀq₂ = (-0.1)(0.7) + (0.7)(0.1) + (-0.1)(0.7) + (0.7)(0.1) = -0.07 + 0.07 - 0.07 + 0.07 = 0.00.  q₁ᵀq₃ = -0.01 + 0.49 + 0.01 - 0.49 = 0.00.',
            resultId: 'd5t1-res-qtq',
            resultDisplay: 'QᵀQ = I₄ (Exact Orthogonal)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd5t1-s3',
            title: 'Spectral Reconstruction Check for S₁₁ and S₁₂ via ∑ λᵢ qᵢ qᵢᵀ',
            formulaRich: 'Sum $\\sum_{i=1}^4 \\lambda_i Q_{1,i}^2$ for $S_{11}$ and $\\sum_{i=1}^4 \\lambda_i Q_{1,i} Q_{2,i}$ for $S_{12}$.',
            arithmeticRich:
              'S₁₁ = 2500(-0.1)² + 900(0.7)² + 400(0.1)² + 100(0.7)² = 25 + 441 + 4 + 49 = 519.00.  S₁₂ = 2500(-0.1)(0.7) + 900(0.7)(0.1) + 400(0.1)(0.7) + 100(0.7)(-0.1) = -175 + 63 + 28 - 7 = -91.00.',
            resultId: 'd5t1-res-recon',
            resultDisplay: 'Spectral S₁₁ = 519, S₁₂ = -91 (Exact Match)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Symmetric $S = XX^T$ decomposes exactly into orthogonal spectral layers {{d5t1-res-recon|QΛQᵀ|Formula-Defined}} with zero complex roots.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [11.016,  14.512, -4.64,  5.48, -11.64],
    [26.952, -23.536,  7.52,  8.36,   4.92],
    [ 9.864,  13.648,  4.64, -5.48, -13.56],
    [18.888, -29.584, -7.52, -8.36,  -8.52]
], dtype=np.float64)

S = X @ X.T
evals, Q = np.linalg.eigh(S)
S_recon = Q @ np.diag(evals) @ Q.T
print("Eigenvalues:", np.round(evals[::-1], 2))
print("Max |Q^T Q - I|:", np.max(np.abs(Q.T @ Q - np.eye(4))))
print("Max |S - Q Lambda Q^T|:", np.max(np.abs(S - S_recon)))`,
      pythonExpectedOutput: `Eigenvalues: [2500.  900.  400.  100.]
Max |Q^T Q - I|: 6.661338147750939e-16
Max |S - Q Lambda Q^T|: 9.094947017729282e-13`,
      recap: [
        'Every real symmetric matrix ($A = A^T$) satisfies $A = Q \\Lambda Q^T$ with real $\\lambda_i$ and orthogonal $Q$.',
        '$Q^{-1} = Q^T$ avoids unstable matrix inversion and decomposes $A$ into rank-1 orthogonal energy modes.',
      ],
      traceEdges: [
        { from: 'd5t1-X-r0c0', to: 'd5t1-res-S' },
        { from: 'd5t1-res-S', to: 'd5t1-res-recon' },
        { from: 'd5t1-res-qtq', to: 'd5t1-res-recon' },
        { from: 'd5t1-lams', to: 'd5t1-res-recon' },
      ],
    },
    {
      id: 'd5t2',
      dayNumber: 5,
      topicNumber: 2,
      title: 'Quadratic Forms (q(x) = xᵀAx) & Diagonalization Along Principal Axes',
      subtitle: 'Eliminating Cross-Terms via Orthogonal Rotation to Decouple Curvature Energy',
      definition:
        'A quadratic form is a scalar homogeneous degree-2 polynomial defined by a symmetric matrix $A$: $q(x) = x^T A x = \\sum_{i,j} A_{ij} x_i x_j$. Substituting $A = Q\\Lambda Q^T$ and rotating coordinates to $y = Q^T x$ eliminates all cross-terms ($x_i x_j$), turning $q(x)$ into a pure sum of squares: $q(x) = \\sum_{i=1}^n \\lambda_i y_i^2$.',
      roleInML:
        'Quadratic forms govern $L_2$ Tikhonov regularization ($\\lambda w^T w$), Mahalanobis covariance distances $(x-\\mu)^T \\Sigma^{-1} (x-\\mu)$, second-order Taylor approximations of neural loss surfaces ($\\frac{1}{2} \\Delta w^T H \\Delta w$), and Support Vector Machine dual objectives.',
      mathWorking: {
        mainFormulaLatex:
          'q(x) = x^T A x = (Q^T x)^T \\Lambda (Q^T x) = \\sum_{i=1}^n \\lambda_i y_i^2, \\qquad y = Q^T x',
        clickableTerms: [
          { id: 'd5t2-term-q', latex: 'x^T A x', label: 'Quadratic Energy' },
          { id: 'd5t2-term-y', latex: 'y = Q^T x', label: 'Principal Coordinates' },
          { id: 'd5t2-term-sum', latex: '\\sum \\lambda_i y_i^2', label: 'Cross-Term-Free Sum' },
        ],
        explanationSteps: [
          'In raw coordinates, off-diagonal $A_{ij}$ entries couple variables via cross-terms $2 A_{ij} x_i x_j$.',
          'Rotating to {{d5t2-term-y|principal coordinates y = Qᵀx|Formula-Defined}} aligns the coordinate axes with the eigenvectors of $A$.',
          'All cross-terms vanish, revealing {{d5t2-term-q|q(x)|Formula-Defined}} as a weighted sum of independent squares {{d5t2-term-sum|∑ λᵢ yᵢ²|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd5t2_quadratic_surface_3d',
        title: '3D Quadratic Form Surface z = xᵀAx Rotated Along Principal Axes',
        caption:
          'Adjust λ₁, λ₂ and rotation angle θ to inspect how cross-terms tilt the paraboloid in raw (x₁, x₂) coordinates.',
        is3D: true,
        controls: [
          { id: 'l1', label: 'Principal Curvature λ₁', min: -3.0, max: 4.0, step: 0.5, defaultValue: 3.0 },
          { id: 'l2', label: 'Principal Curvature λ₂', min: -3.0, max: 4.0, step: 0.5, defaultValue: 1.0 },
          { id: 'angle', label: 'Axis Rotation θ', min: 0, max: 90, step: 5, defaultValue: 25, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Portfolio Risk Embedding Quadratic Energy in Raw vs. Principal Coordinates',
        problemStatement:
          'A quantitative risk model uses a $4 \\times 5$ asset factor exposure matrix $X$. Define symmetric risk covariance $A = X X^T$ (eigenvalues $\\lambda = [1225, 625, 225, 25]$) and evaluate the portfolio risk energy $q(x) = x^T A x$ at weight vector $x = [1, 2, -1, 1]^T$ BOTH directly in raw coordinates and via principal-axis diagonalization $y = Q^T x$, proving exact equality.',
        matrices: [
          {
            id: 'd5t2-mat-X',
            symbol: 'X',
            label: 'Asset Factor Exposure Matrix',
            rowLabels: ['Asset 1', 'Asset 2', 'Asset 3', 'Asset 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [9.532, 11.524, -2.08, 3.06, -9.78],
              [19.324, -16.132, 5.44, 6.42, 3.54],
              [8.668, 10.876, 2.08, -3.06, -11.22],
              [13.276, -20.668, -5.44, -6.42, -6.54],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd5t2-X',
          },
        ],
        givenValuesRich:
          'Symmetric $A = XX^T = [[333,-28,304,-56],[-28,717,-56,496],[304,-56,333,-28],[-56,496,-28,717]]$; test vector {{d5t2-x|x = [1, 2, -1, 1]ᵀ|User-Defined}}; orthogonal eigenbasis Q columns as in Topic 1.',
        steps: [
          {
            id: 'd5t2-s1',
            title: 'Direct Computation q(x) = xᵀ(Ax) in Raw Coordinates',
            formulaRich: 'Compute $Ax$ first, then take dot product $x^T(Ax)$.',
            arithmeticRich:
              '(Ax)₁ = 333(1) - 28(2) + 304(-1) - 56(1) = 333 - 56 - 304 - 56 = -83 | (Ax)₂ = -28(1) + 717(2) - 56(-1) + 496(1) = -28 + 1434 + 56 + 496 = 1958 | (Ax)₃ = 304(1) - 56(2) + 333(-1) - 28(1) = 304 - 112 - 333 - 28 = -169 | (Ax)₄ = -56(1) + 496(2) - 28(-1) + 717(1) = -56 + 992 + 28 + 717 = 1681.  q(x) = 1(-83) + 2(1958) + (-1)(-169) + 1(1681) = -83 + 3916 + 169 + 1681 = 5683.',
            resultId: 'd5t2-res-raw',
            resultDisplay: 'q(x) = 5683 (Raw)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd5t2-s2',
            title: 'Transform to Principal Coordinates y = Qᵀx',
            formulaRich: 'Project $x = [1, 2, -1, 1]^T$ onto the 4 orthonormal eigenvectors of $A$.',
            arithmeticRich:
              'y₁ = -0.1(1) + 0.7(2) - 0.1(-1) + 0.7(1) = -0.1 + 1.4 + 0.1 + 0.7 = 2.1 | y₂ = 0.7(1) + 0.1(2) + 0.7(-1) + 0.1(1) = 0.7 + 0.2 - 0.7 + 0.1 = 0.3 | y₃ = 0.1(1) + 0.7(2) - 0.1(-1) - 0.7(1) = 0.1 + 1.4 + 0.1 - 0.7 = 0.9 | y₄ = 0.7(1) - 0.1(2) - 0.7(-1) + 0.1(1) = 0.7 - 0.2 + 0.7 + 0.1 = 1.3.',
            resultId: 'd5t2-res-y',
            resultDisplay: 'y = [2.1, 0.3, 0.9, 1.3]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd5t2-s3',
            title: 'Diagonalized Sum of Squares ∑ λᵢ yᵢ²',
            formulaRich: 'Compute $1225 y_1^2 + 625 y_2^2 + 225 y_3^2 + 25 y_4^2$.',
            arithmeticRich:
              '1225(2.1²) + 625(0.3²) + 225(0.9²) + 25(1.3²) = 1225(4.41) + 625(0.09) + 225(0.81) + 25(1.69) = 5402.25 + 56.25 + 182.25 + 42.25 = 5683.00.',
            resultId: 'd5t2-res-diag',
            resultDisplay: '∑ λᵢ yᵢ² = 5683.00 (Exact Equality)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Both raw quadratic multiplication {{d5t2-res-raw|5683|Formula-Defined}} and cross-term-free principal summation {{d5t2-res-diag|5683.00|Formula-Defined}} agree identically.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 9.532,  11.524, -2.08,  3.06,  -9.78],
    [19.324, -16.132,  5.44,  6.42,   3.54],
    [ 8.668,  10.876,  2.08, -3.06, -11.22],
    [13.276, -20.668, -5.44, -6.42,  -6.54]
], dtype=np.float64)

A = X @ X.T
x = np.array([1.0, 2.0, -1.0, 1.0])
q_raw = float(x.T @ A @ x)

evals, Q = np.linalg.eigh(A)
y = Q.T @ x
q_diag = float(np.sum(evals * (y ** 2)))
print("q_raw:", round(q_raw, 4), "q_diag:", round(q_diag, 4))`,
      pythonExpectedOutput: `q_raw: 5683.0 q_diag: 5683.0`,
      recap: [
        'Rotating to $y = Q^T x$ diagonalizes any symmetric quadratic form $x^T A x = \\sum \\lambda_i y_i^2$.',
        'A quadratic form is strictly positive for all $x \\ne 0$ iff every $\\lambda_i > 0$.',
      ],
      traceEdges: [
        { from: 'd5t2-X-r0c0', to: 'd5t2-res-raw' },
        { from: 'd5t2-x', to: 'd5t2-res-raw' },
        { from: 'd5t2-x', to: 'd5t2-res-y' },
        { from: 'd5t2-res-y', to: 'd5t2-res-diag' },
      ],
    },
    {
      id: 'd5t3',
      dayNumber: 5,
      topicNumber: 3,
      title: 'Rayleigh Quotient Bounds (λₘᵢₙ ≤ xᵀAx / xᵀx ≤ λₘₐₓ)',
      subtitle: 'Variational Bounds on Normalized Directional Curvature and Power Iteration',
      definition:
        'For any real symmetric matrix $A$ and non-zero vector $x \\in \\mathbb{R}^n$, the Rayleigh Quotient $R(x) = \\frac{x^T A x}{x^T x}$ measures directional curvature normalized by length squared. Its value is strictly sandwiched between the smallest and largest eigenvalues: $\\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}$.',
      roleInML:
        'Rayleigh Quotient maximization is the variational definition of PCA (find unit $u$ maximizing $u^T \\Sigma u$) and LDA. It also powers Spectral Normalization in GANs (via Power Iteration) and bounds worst-case step sizes in gradient descent ($\\eta < 2/\\lambda_{\\max}$).',
      mathWorking: {
        mainFormulaLatex:
          'R(x) = \\frac{x^T A x}{x^T x}, \\qquad \\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}',
        clickableTerms: [
          { id: 'd5t3-term-rq', latex: 'R(x)', label: 'Rayleigh Quotient' },
          { id: 'd5t3-term-lmin', latex: '\\lambda_{\\min}', label: 'Global Minimum Bound' },
          { id: 'd5t3-term-lmax', latex: '\\lambda_{\\max}', label: 'Global Maximum Bound' },
        ],
        explanationSteps: [
          'Expand $x = Qy$; since $\\|y\\|_2^2 = \\|x\\|_2^2$, {{d5t3-term-rq|R(x)|Formula-Defined}} equals a convex weighted average $\\sum \\lambda_i \\frac{y_i^2}{\\sum y_j^2}$.',
          'Because a weighted average cannot drop below its smallest term or exceed its largest term, $\\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}$ holds universally.',
          'Power Iteration $x_{t} = A x_{t-1} / \\|A x_{t-1}\\|_2$ monotonically drives $R(x_t)$ upward toward {{d5t3-term-lmax|λ_max|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd5t3_rayleigh_sphere_3d',
        title: '3D Rayleigh Quotient R(x) Heat-Mapped Over the Unit Sphere ||x||₂ = 1',
        caption:
          'Adjust λ_min and λ_max; color intensity across the sphere never breaches [λ_min, λ_max], peaking at the dominant eigenvector poles.',
        is3D: true,
        controls: [
          { id: 'lmax', label: 'Maximum Eigenvalue λ_max', min: 5, max: 14, step: 0.5, defaultValue: 8.0 },
          { id: 'lmin', label: 'Minimum Eigenvalue λ_min', min: 0.2, max: 3.5, step: 0.2, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Power Iteration & Rayleigh Quotient Convergence on 4×5 Batch Covariance',
        problemStatement:
          'Given a $4 \\times 5$ feature batch $X$ with symmetric Gram matrix $A = X X^T$ (exact bounds $\\lambda_{\\min} = 25$, $\\lambda_{\\max} = 2025$), run 4 Epochs of Power Iteration starting from $x^{(0)} = [1, 0, 1, 0]^T$, rewriting the full Rayleigh Quotient and normalization formulas at every single epoch.',
        matrices: [
          {
            id: 'd5t3-mat-X',
            symbol: 'X',
            label: 'Feature Batch for Rayleigh Power Iteration',
            rowLabels: ['Feat 1', 'Feat 2', 'Feat 3', 'Feat 4'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [11.172, 14.004, -2.08, 3.06, -11.88],
              [23.844, -21.492, 5.44, 6.42, 3.24],
              [10.308, 13.356, 2.08, -3.06, -13.32],
              [17.796, -26.028, -5.44, -6.42, -6.84],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd5t3-X',
          },
        ],
        givenValuesRich:
          'Symmetric A = XXᵀ = [[475.75,-64.75,446.75,-92.75],[-64.75,1111.75,-92.75,890.75],[446.75,-92.75,475.75,-64.75],[-92.75,890.75,-64.75,1111.75]]; initial vector {{d5t3-x0|x⁽⁰⁾ = [1, 0, 1, 0]ᵀ|User-Defined}}; bounds [λ_min = 25, λ_max = 2025].',
        steps: [
          {
            id: 'd5t3-s1',
            title: 'Verify Symmetric Matrix Eigenvalue Bounds from Row Sums',
            formulaRich: 'From $X = U \\Sigma V_2^T$ with $\\sigma = [45, 30, 15, 5]$, eigenvalues of $A = XX^T$ are $\\sigma_i^2$.',
            arithmeticRich:
              'λ_max = 45² = 2025, λ₂ = 30² = 900, λ₃ = 15² = 225, λ_min = 5² = 25.',
            resultId: 'd5t3-res-bounds',
            resultDisplay: '25 ≤ R(x) ≤ 2025',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Power Iteration & Rayleigh Quotient Epoch 1',
            rewrittenFormulaLatex:
              'z^{(1)} = A x^{(0)}, \\quad R(x^{(0)}) = \\frac{(x^{(0)})^T z^{(1)}}{(x^{(0)})^T x^{(0)}}, \\quad x^{(1)} = \\frac{z^{(1)}}{\\|z^{(1)}\\|_2}',
            steps: [
              {
                id: 'd5t3-ep1',
                title: 'Epoch 1 Explicit Arithmetic',
                formulaRich: 'Multiply $A$ by $x^{(0)} = [1, 0, 1, 0]^T$ and compute $R(x^{(0)})$.',
                arithmeticRich:
                  'z⁽¹⁾ = [475.75+446.75, -64.75-92.75, 446.75+475.75, -92.75-64.75] = [922.5, -157.5, 922.5, -157.5].  R(x⁽⁰⁾) = (922.5 + 922.5) / (1² + 1²) = 1845 / 2 = 922.50.  ||z⁽¹⁾||₂ = √(2×922.5² + 2×157.5²) = 1323.4897 → x⁽¹⁾ = [0.6970, -0.1190, 0.6970, -0.1190].',
                resultId: 'd5t3-res-ep1',
                resultDisplay: 'R(x⁽⁰⁾) = 922.50 ∈ [25, 2025]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Power Iteration & Rayleigh Quotient Epoch 2',
            rewrittenFormulaLatex:
              'z^{(2)} = A x^{(1)}, \\quad R(x^{(1)}) = \\frac{(x^{(1)})^T z^{(2)}}{(x^{(1)})^T x^{(1)}}, \\quad x^{(2)} = \\frac{z^{(2)}}{\\|z^{(2)}\\|_2}',
            steps: [
              {
                id: 'd5t3-ep2',
                title: 'Epoch 2 Explicit Arithmetic',
                formulaRich: 'Plug unit vector $x^{(1)} = [0.6970, -0.1190, 0.6970, -0.1190]^T$.',
                arithmeticRich:
                  'z⁽²⁾ = [661.7449, -348.0854, 661.7449, -348.0854].  R(x⁽¹⁾) = 2×(0.6970×661.7449 + (-0.1190)(-348.0854)) / 1.0 = 1005.3468.  ||z⁽²⁾||₂ = 1057.42 → x⁽²⁾ = [0.6258, -0.3292, 0.6258, -0.3292].',
                resultId: 'd5t3-res-ep2',
                resultDisplay: 'R(x⁽¹⁾) = 1005.35 ∈ [25, 2025]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Power Iteration & Rayleigh Quotient Epoch 3',
            rewrittenFormulaLatex:
              'z^{(3)} = A x^{(2)}, \\quad R(x^{(2)}) = \\frac{(x^{(2)})^T z^{(3)}}{(x^{(2)})^T x^{(2)}}, \\quad x^{(3)} = \\frac{z^{(3)}}{\\|z^{(3)}\\|_2}',
            steps: [
              {
                id: 'd5t3-ep3',
                title: 'Epoch 3 Explicit Arithmetic',
                formulaRich: 'Plug unit vector $x^{(2)} = [0.6258, -0.3292, 0.6258, -0.3292]^T$.',
                arithmeticRich:
                  'z⁽³⁾ = [629.1562, -757.7548, 629.1562, -757.7548].  R(x⁽²⁾) = 2×(0.6258×629.1562 + (-0.3292)(-757.7548)) = 1286.3452.  ||z⁽³⁾||₂ = 1392.84 → x⁽³⁾ = [0.4517, -0.5440, 0.4517, -0.5440].',
                resultId: 'd5t3-res-ep3',
                resultDisplay: 'R(x⁽²⁾) = 1286.35 ∈ [25, 2025]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Power Iteration & Rayleigh Quotient Epoch 4',
            rewrittenFormulaLatex:
              'z^{(4)} = A x^{(3)}, \\quad R(x^{(3)}) = \\frac{(x^{(3)})^T z^{(4)}}{(x^{(3)})^T x^{(3)}}, \\quad x^{(4)} = \\frac{z^{(4)}}{\\|z^{(4)}\\|_2}',
            steps: [
              {
                id: 'd5t3-ep4',
                title: 'Epoch 4 Explicit Arithmetic',
                formulaRich: 'Plug unit vector $x^{(3)} = [0.4517, -0.5440, 0.4517, -0.5440]^T$.',
                arithmeticRich:
                  'z⁽⁴⁾ = [502.3785, -1160.5587, 502.3785, -1160.5587].  R(x⁽³⁾) = 2×(0.4517×502.3785 + (-0.5440)(-1160.5587)) = 1716.6021.  ||z⁽⁴⁾||₂ = 1788.62 → x⁽⁴⁾ = [0.2809, -0.6489, 0.2809, -0.6489].',
                resultId: 'd5t3-res-ep4',
                resultDisplay: 'R(x⁽³⁾) = 1716.60 → 2025',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Every Rayleigh Quotient stays strictly inside {{d5t3-res-bounds|[25, 2025]|Formula-Defined}}, rising monotonically from 922.50 to {{d5t3-res-ep4|1716.60|Formula-Defined}} in 4 epochs.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [11.172,  14.004, -2.08,  3.06, -11.88],
    [23.844, -21.492,  5.44,  6.42,   3.24],
    [10.308,  13.356,  2.08, -3.06, -13.32],
    [17.796, -26.028, -5.44, -6.42,  -6.84]
], dtype=np.float64)

A = X @ X.T
x = np.array([1.0, 0.0, 1.0, 0.0])
for ep in range(1, 5):
    z = A @ x
    rq = (x @ z) / (x @ x)
    x = z / np.linalg.norm(z)
    print(f"Epoch {ep}: R(x)={rq:.4f}, next_x={np.round(x, 4)}")`,
      pythonExpectedOutput: `Epoch 1: R(x)=922.5000, next_x=[ 0.697  -0.119   0.697  -0.119 ]
Epoch 2: R(x)=1005.3468, next_x=[ 0.6258 -0.3292  0.6258 -0.3292]
Epoch 3: R(x)=1286.3452, next_x=[ 0.4517 -0.544   0.4517 -0.544 ]
Epoch 4: R(x)=1716.6021, next_x=[ 0.2809 -0.6489  0.2809 -0.6489]`,
      recap: [
        'Rayleigh Quotient $R(x) = \\frac{x^T A x}{x^T x}$ always satisfies $\\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}$.',
        'Power iteration monotonically increases $R(x_t)$ toward the top eigenvalue $\\lambda_{\\max}$.',
      ],
      traceEdges: [
        { from: 'd5t3-X-r0c0', to: 'd5t3-res-bounds' },
        { from: 'd5t3-x0', to: 'd5t3-res-ep1' },
        { from: 'd5t3-res-ep1', to: 'd5t3-res-ep2' },
        { from: 'd5t3-res-ep2', to: 'd5t3-res-ep3' },
        { from: 'd5t3-res-ep3', to: 'd5t3-res-ep4' },
      ],
    },
    {
      id: 'd5t4',
      dayNumber: 5,
      topicNumber: 4,
      title: 'Hessian Eigenvalue Signs: Local Minima, Maxima & Saddle Points',
      subtitle: 'Second-Order Curvature Classification of Critical Points in Neural Loss Landscapes',
      definition:
        'At any stationary critical point where $\\nabla L(w^*) = 0$, the eigenvalues $\\lambda_i$ of the symmetric Hessian $H = \\nabla^2 L(w^*)$ classify the local geometry: all $\\lambda_i > 0$ marks a strict Local Minimum; all $\\lambda_i < 0$ marks a Local Maximum; mixed signs ($\\lambda_1 > 0, \\lambda_2 < 0$) mark a Saddle Point.',
      roleInML:
        'High-dimensional deep neural loss landscapes contain exponentially more Saddle Points than poor local minima. Inspecting Hessian eigenvalues explains why first-order SGD escapes saddles along negative-curvature eigenvectors ($\lambda_i < 0$) and why sharp minima ($\lambda_{\\max} \\gg 1$) generalize worse than flat basins.',
      mathWorking: {
        mainFormulaLatex:
          'H = \\nabla^2 L(w^*): \\quad \\lambda_i > 0 \\;(\\text{Min}), \\quad \\lambda_i < 0 \\;(\\text{Max}), \\quad \\lambda_j \\lambda_k < 0 \\;(\\text{Saddle})',
        clickableTerms: [
          { id: 'd5t4-term-H', latex: 'H = \\nabla^2 L', label: 'Hessian Matrix' },
          { id: 'd5t4-term-pos', latex: '\\lambda_i > 0', label: 'Positive Curvature' },
          { id: 'd5t4-term-neg', latex: '\\lambda_i < 0', label: 'Negative Escape Direction' },
        ],
        explanationSteps: [
          'Evaluate the second-derivative {{d5t4-term-H|Hessian matrix H|Formula-Defined}} at the critical point.',
          'Compute eigenvalues of $H$; {{d5t4-term-pos|all positive eigenvalues|Formula-Defined}} confirm a convex bowl (minimum).',
          'Any {{d5t4-term-neg|negative eigenvalue|Formula-Defined}} paired with a positive one creates a saddle escape ridge.',
        ],
      },
      visual: {
        kind: 'd5t4_hessian_saddle_3d',
        title: '3D Loss Landscape Curvature: Saddle vs. Minimum vs. Maximum',
        caption:
          'Toggle λ₁ and λ₂ across positive and negative values to morph the surface between a convex minimum bowl, a concave dome, and a hyperbolic saddle.',
        is3D: true,
        controls: [
          { id: 'l1', label: 'Hessian Eigenvalue λ₁', min: -3.5, max: 3.5, step: 0.5, defaultValue: 2.5 },
          { id: 'l2', label: 'Hessian Eigenvalue λ₂', min: -3.5, max: 3.5, step: 0.5, defaultValue: -2.0 },
          { id: 'angle', label: 'Coordinate Rotation θ', min: 0, max: 90, step: 5, defaultValue: 20, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Neural Loss Critical-Point Hessian Classification & 4-Epoch Descent Near Saddle',
        problemStatement:
          'A two-layer calibration module analyzes a $4 \\times 5$ validation residual matrix $X$ alongside a non-convex parameter slice $L(w_1, w_2, b) = \\frac{3}{2} w_1^2 + 4 w_1 w_2 - \\frac{3}{2} w_2^2 + 2(b - 0.4)^2$. Derive the Hessian $H = \\nabla^2 L$, find all eigenvalues of $H$ to classify $(0, 0, 0.4)$, and run 4 Epochs of Gradient Descent ($\\eta = 0.1$) from $w_1^{(0)} = 0.8, w_2^{(0)} = 0.4, b^{(0)} = 0.2$, rewriting the full formulas at every epoch.',
        matrices: [
          {
            id: 'd5t4-mat-X',
            symbol: 'X',
            label: 'Validation Residual Calibration Matrix',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['e₁', 'e₂', 'e₃', 'e₄', 'e₅'],
            values: [
              [14.896, 18.672, -4.64, 5.48, -15.84],
              [31.792, -28.656, 7.52, 8.36, 4.32],
              [13.744, 17.808, 4.64, -5.48, -17.76],
              [23.728, -34.704, -7.52, -8.36, -9.12],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd5t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Non-Convex Calibration Parameters (2 distinct weights + 1 bias)',
            weights: [
              { id: 'd5t4-w1', symbol: 'w₁⁽⁰⁾', value: 0.8, tag: 'User-Defined' },
              { id: 'd5t4-w2', symbol: 'w₂⁽⁰⁾', value: 0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd5t4-b', symbol: 'b⁽⁰⁾', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d5t4-eta|η = 0.10|User-Defined}}; target bias center {{d5t4-bstar|b* = 0.40|Constant}}.',
        steps: [
          {
            id: 'd5t4-s1',
            title: 'Compute Hessian H = ∇²L and Eigenvalues to Classify Critical Point',
            formulaRich: 'Differentiate gradient $g = [3w_1 + 4w_2, 4w_1 - 3w_2, 4(b - 0.4)]^T$ a second time.',
            arithmeticRich:
              'H = [[3, 4, 0], [4, -3, 0], [0, 0, 4]].  For upper 2×2 block: det(H₂ - λI) = (3-λ)(-3-λ) - 16 = λ² - 9 - 16 = λ² - 25 = 0 → λ₁ = +5, λ₂ = -5.  Bias eigenvalue λ₃ = +4.  Since signs are (+5, -5, +4) (mixed), (0, 0, 0.4) is a Saddle Point.',
            resultId: 'd5t4-res-hess',
            resultDisplay: 'λ(H) = {+5, -5, +4} → Saddle Point',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Gradient Evaluation & Parameter Update',
            rewrittenFormulaLatex:
              'g_1^{(1)} = 3w_1^{(0)} + 4w_2^{(0)}, \\; g_2^{(1)} = 4w_1^{(0)} - 3w_2^{(0)}, \\; g_b^{(1)} = 4(b^{(0)} - 0.4), \\; \\theta^{(1)} = \\theta^{(0)} - \\eta g^{(1)}',
            steps: [
              {
                id: 'd5t4-ep1',
                title: 'Epoch 1 Explicit Arithmetic',
                formulaRich: 'Plug $w_1=0.8, w_2=0.4, b=0.2$ into the full gradient and update formulas.',
                arithmeticRich:
                  'g₁ = 3(0.8)+4(0.4) = 2.4+1.6 = 4.0 | g₂ = 4(0.8)-3(0.4) = 3.2-1.2 = 2.0 | g_b = 4(0.2-0.4) = -0.8.  w₁⁽¹⁾ = 0.8 - 0.1(4.0) = 0.40 | w₂⁽¹⁾ = 0.4 - 0.1(2.0) = 0.20 | b⁽¹⁾ = 0.2 - 0.1(-0.8) = 0.28.',
                resultId: 'd5t4-res-ep1',
                resultDisplay: 'w⁽¹⁾ = [0.40, 0.20], b⁽¹⁾ = 0.28',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Gradient Evaluation & Parameter Update',
            rewrittenFormulaLatex:
              'g_1^{(2)} = 3w_1^{(1)} + 4w_2^{(1)}, \\; g_2^{(2)} = 4w_1^{(1)} - 3w_2^{(1)}, \\; g_b^{(2)} = 4(b^{(1)} - 0.4), \\; \\theta^{(2)} = \\theta^{(1)} - \\eta g^{(2)}',
            steps: [
              {
                id: 'd5t4-ep2',
                title: 'Epoch 2 Explicit Arithmetic',
                formulaRich: 'Plug $w_1=0.40, w_2=0.20, b=0.28$ into the full formulas.',
                arithmeticRich:
                  'g₁ = 3(0.4)+4(0.2) = 2.0 | g₂ = 4(0.4)-3(0.2) = 1.0 | g_b = 4(0.28-0.4) = -0.48.  w₁⁽²⁾ = 0.4 - 0.1(2.0) = 0.20 | w₂⁽²⁾ = 0.2 - 0.1(1.0) = 0.10 | b⁽²⁾ = 0.28 - 0.1(-0.48) = 0.328.',
                resultId: 'd5t4-res-ep2',
                resultDisplay: 'w⁽²⁾ = [0.20, 0.10], b⁽²⁾ = 0.328',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Gradient Evaluation & Parameter Update',
            rewrittenFormulaLatex:
              'g_1^{(3)} = 3w_1^{(2)} + 4w_2^{(2)}, \\; g_2^{(3)} = 4w_1^{(2)} - 3w_2^{(2)}, \\; g_b^{(3)} = 4(b^{(2)} - 0.4), \\; \\theta^{(3)} = \\theta^{(2)} - \\eta g^{(3)}',
            steps: [
              {
                id: 'd5t4-ep3',
                title: 'Epoch 3 Explicit Arithmetic',
                formulaRich: 'Plug $w_1=0.20, w_2=0.10, b=0.328$ into the full formulas.',
                arithmeticRich:
                  'g₁ = 3(0.2)+4(0.1) = 1.0 | g₂ = 4(0.2)-3(0.1) = 0.5 | g_b = 4(0.328-0.4) = -0.288.  w₁⁽³⁾ = 0.2 - 0.1(1.0) = 0.10 | w₂⁽³⁾ = 0.1 - 0.1(0.5) = 0.05 | b⁽³⁾ = 0.328 + 0.0288 = 0.3568.',
                resultId: 'd5t4-res-ep3',
                resultDisplay: 'w⁽³⁾ = [0.10, 0.05], b⁽³⁾ = 0.3568',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Gradient Evaluation & Parameter Update',
            rewrittenFormulaLatex:
              'g_1^{(4)} = 3w_1^{(3)} + 4w_2^{(3)}, \\; g_2^{(4)} = 4w_1^{(3)} - 3w_2^{(3)}, \\; g_b^{(4)} = 4(b^{(3)} - 0.4), \\; \\theta^{(4)} = \\theta^{(3)} - \\eta g^{(4)}',
            steps: [
              {
                id: 'd5t4-ep4',
                title: 'Epoch 4 Explicit Arithmetic',
                formulaRich: 'Plug $w_1=0.10, w_2=0.05, b=0.3568$ into the full formulas.',
                arithmeticRich:
                  'g₁ = 3(0.1)+4(0.05) = 0.50 | g₂ = 4(0.1)-3(0.05) = 0.25 | g_b = 4(0.3568-0.4) = -0.1728.  w₁⁽⁴⁾ = 0.1 - 0.05 = 0.05 | w₂⁽⁴⁾ = 0.05 - 0.025 = 0.025 | b⁽⁴⁾ = 0.3568 + 0.01728 = 0.37408.',
                resultId: 'd5t4-res-ep4',
                resultDisplay: 'w⁽⁴⁾ = [0.05, 0.025], b⁽⁴⁾ = 0.3741',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Hessian eigenvalues {{d5t4-res-hess|{+5, -5, +4}|Formula-Defined}} diagnose a Saddle Point; starting aligned with the $+5$ ridge contracts parameters toward $(0, 0, 0.4)$ at {{d5t4-res-ep4|w⁽⁴⁾ = [0.05, 0.025]|Formula-Defined}} unless perturbed along the $-5$ escape eigenvector.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [14.896,  18.672, -4.64,  5.48, -15.84],
    [31.792, -28.656,  7.52,  8.36,   4.32],
    [13.744,  17.808,  4.64, -5.48, -17.76],
    [23.728, -34.704, -7.52, -8.36,  -9.12]
], dtype=np.float64)

H = np.array([[3.0, 4.0, 0.0], [4.0, -3.0, 0.0], [0.0, 0.0, 4.0]])
print("Hessian eigenvalues:", np.linalg.eigvalsh(H))

w1, w2, b, eta = 0.8, 0.4, 0.2, 0.1
for ep in range(1, 5):
    g1 = 3 * w1 + 4 * w2
    g2 = 4 * w1 - 3 * w2
    gb = 4 * (b - 0.4)
    w1, w2, b = w1 - eta * g1, w2 - eta * g2, b - eta * gb
    print(f"Epoch {ep}: w=[{w1:.4f}, {w2:.4f}], b={b:.4f}")`,
      pythonExpectedOutput: `Hessian eigenvalues: [-5.  4.  5.]
Epoch 1: w=[0.4000, 0.2000], b=0.2800
Epoch 2: w=[0.2000, 0.1000], b=0.3280
Epoch 3: w=[0.1000, 0.0500], b=0.3568
Epoch 4: w=[0.0500, 0.0250], b=0.3741`,
      recap: [
        'Hessian eigenvalue signs test critical points: all $>0$ (Local Min), all $<0$ (Local Max), mixed (Saddle).',
        'Saddle points attract along positive-eigenvalue directions and repel along negative-eigenvalue escape routes.',
      ],
      traceEdges: [
        { from: 'd5t4-X-r0c0', to: 'd5t4-res-hess' },
        { from: 'd5t4-w1', to: 'd5t4-res-ep1' },
        { from: 'd5t4-w2', to: 'd5t4-res-ep1' },
        { from: 'd5t4-b', to: 'd5t4-res-ep1' },
        { from: 'd5t4-res-ep1', to: 'd5t4-res-ep2' },
        { from: 'd5t4-res-ep2', to: 'd5t4-res-ep3' },
        { from: 'd5t4-res-ep3', to: 'd5t4-res-ep4' },
      ],
    },
  ],
};
