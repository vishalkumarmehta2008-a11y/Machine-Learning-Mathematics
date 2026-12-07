import type { DayModule } from '../types/notes';

export const day11Module: DayModule = {
  dayNumber: 11,
  title: 'Positive Definiteness, Mahalanobis & Cholesky',
  shortLabel: 'PD & Cholesky',
  mlApplication: 'Convexity Certification, OOD Detection & VAE/Diffusion Sampling',
  topics: [
    {
      id: 'd11t1',
      dayNumber: 11,
      topicNumber: 1,
      title: 'Positive Definite (xᵀAx > 0) vs. Positive Semi-Definite (xᵀAx ≥ 0) & Sylvester Criteria',
      subtitle: 'Certifying Strict Convexity and Nonsingularity of Covariance and Kernel Matrices',
      definition:
        'A symmetric matrix $A \\in \\mathbb{R}^{d \\times d}$ is Positive Definite (PD, $A \\succ 0$) if $x^T A x > 0$ for EVERY nonzero $x \\neq 0$ (all eigenvalues $\\lambda_i > 0$). It is Positive Semi-Definite (PSD, $A \\succeq 0$) if $x^T A x \\ge 0$ for all $x$ (allowing $\\lambda_i = 0$ zero-energy directions). By Sylvester Criterion, $A \\succ 0$ iff all leading principal minors $\\Delta_1, \\Delta_2, \\dots, \\Delta_d > 0$.',
      roleInML:
        'Every Gram matrix $X^T X$ is automatically PSD, guaranteeing convex quadratic losses; if $n < d$ (more features than samples), $X^T X$ has null-space directions ($\\lambda_i = 0$) and is only PSD until ridge $\\lambda I$ makes it strictly PD and invertible.',
      mathWorking: {
        mainFormulaLatex:
          'A \\succ 0 \\iff \\forall x \\neq 0,\\; x^T A x > 0 \\iff \\Delta_1 > 0, \\Delta_2 > 0, \\dots, \\Delta_d > 0',
        clickableTerms: [
          { id: 'd11t1-term-pd', latex: 'x^T A x > 0', label: 'Strict Positive Definiteness' },
          { id: 'd11t1-term-psd', latex: 'X^T X \\succeq 0', label: 'Gram PSD Guarantee' },
          { id: 'd11t1-term-sylv', latex: '\\Delta_1, \\Delta_2, \\Delta_3 > 0', label: 'Sylvester Leading Minors' },
        ],
        explanationSteps: [
          'Notice $x^T (X^T X) x = \\|X x\\|_2^2 \\ge 0$ holds universally, proving {{d11t1-term-psd|XᵀX ⪰ 0|Formula-Defined}}.',
          'When $X$ is $4 \\times 5$ (rank $\\le 4 < 5$), $X^T X$ has at least one zero eigenvalue, so it is PSD but not PD.',
          'Extracting the full-rank $3 \\times 3$ sub-Gram $PD_3$ yields strictly positive {{d11t1-term-sylv|Δ₁, Δ₂, Δ₃ > 0|Formula-Defined}}, certifying {{d11t1-term-pd|xᵀ A x > 0|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd11t1_pd_bowl_3d',
        title: '3D Definiteness Comparison: Strict PD Bowl (λ₁,λ₂ > 0) vs. Flat PSD Trough (λ₂ = 0)',
        caption:
          'Sweep eigenvalue λ₂ down to 0 to collapse a strictly convex Positive Definite paraboloid into a degenerate PSD flat valley.',
        is3D: true,
        controls: [
          { id: 'l2', label: 'Minor Eigenvalue λ₂', min: -1.0, max: 3.0, step: 0.25, defaultValue: 1.5 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Kernel Gram Rank-Deficiency vs. 3×3 Sylvester Positive Definiteness Proof',
        problemStatement:
          'Compute the $5 \\times 5$ Gram matrix $G = X^T X$ of a $4 \\times 5$ telemetry block $X$. Explain why $G \\in \\mathbb{R}^{5 \\times 5}$ is strictly Positive Semi-Definite (rank $\\le 4$), then apply Sylvester Leading Minor Criterion to the top-left $3 \\times 3$ block $PD_3$ and evaluate $v^T PD_3 v$ at $v = [1, 1, 1]^T$.',
        matrices: [
          {
            id: 'd11t1-mat-X',
            symbol: 'X',
            label: '4×5 Sensor Feature Matrix',
            rowLabels: ['Row 1', 'Row 2', 'Row 3', 'Row 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2, -2, 4, 0, 3],
              [-4, 6, -1, 1, 10],
              [5, -3, 7, -5, 11],
              [8, 9, 12, -6, 13],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd11t1-X',
          },
        ],
        givenValuesRich:
          'Subspace test vector {{d11t1-v|v = [1, 1, 1]ᵀ|User-Defined}}; rank cap {{d11t1-rank|rank(XᵀX) ≤ 4 < 5|Constant}}.',
        steps: [
          {
            id: 'd11t1-s1',
            title: 'Assemble Top-Left 3×3 Gram Block PD₃ = X[:,:3]ᵀ X[:,:3]',
            formulaRich: 'Compute dot products among columns 1, 2, 3 of $X$.',
            arithmeticRich:
              'G₁₁ = 2²+(-4)²+5²+8² = 109 | G₁₂ = 2(-2)-4(6)+5(-3)+8(9) = 29 | G₁₃ = 2(4)-4(-1)+5(7)+8(12) = 143 | G₂₂ = 4+36+9+81 = 130 | G₂₃ = -8-6-21+108 = 73 | G₃₃ = 16+1+49+144 = 210 → PD₃ = [[109, 29, 143], [29, 130, 73], [143, 73, 210]].',
            resultId: 'd11t1-res-pd3',
            resultDisplay: 'PD₃ = [[109,29,143],[29,130,73],[143,73,210]]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t1-s2',
            title: 'Check All 3 Sylvester Leading Principal Minors Δ₁, Δ₂, Δ₃',
            formulaRich: 'Verify $\\Delta_1 > 0$, $\\Delta_2 = \\det(2\\times 2) > 0$, $\\Delta_3 = \\det(PD_3) > 0$.',
            arithmeticRich:
              'Δ₁ = 109 > 0 | Δ₂ = 109(130) - 29² = 14,170 - 841 = 13,329 > 0 | Δ₃ = 109(130·210 - 73²) - 29(29·210 - 73·143) + 143(29·73 - 130·143) = 109(21,971) - 29(-4,349) + 143(-16,473) = 2,394,839 + 126,121 - 2,355,639 = 165,321 > 0!',
            resultId: 'd11t1-res-minors',
            resultDisplay: 'Minors [109, 13,329, 165,321] > 0 → Strictly PD!',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t1-s3',
            title: 'Verify Quadratic Form vᵀ PD₃ v > 0 and Full 5×5 PSD Zero Mode',
            formulaRich: 'Compute $v^T PD_3 v$ at $v = [1, 1, 1]^T$ and inspect $\\lambda_5$ of $X^T X$.',
            arithmeticRich:
              'PD₃[1,1,1]ᵀ = [109+29+143, 29+130+73, 143+73+210] = [281, 232, 426]ᵀ → vᵀ PD₃ v = 281 + 232 + 426 = 939 > 0. Meanwhile 5×5 G = XᵀX has λ₅ = 0 (PSD only, rank 4).',
            resultId: 'd11t1-res-quad',
            resultDisplay: 'vᵀ PD₃ v = 939 > 0 (PD); λ₅(G) = 0 (PSD)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Sylvester leading minors {{d11t1-res-minors|[109, 13329, 165321] > 0|Formula-Defined}} certify {{d11t1-res-pd3|PD₃|Formula-Defined}} as strictly positive definite ({{d11t1-res-quad|939 > 0|Formula-Defined}}), whereas full $5\\times 5$ $X^T X$ is PSD with one null direction.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2, -2,  4,  0,  3],
    [-4,  6, -1,  1, 10],
    [ 5, -3,  7, -5, 11],
    [ 8,  9, 12, -6, 13]
], dtype=np.float64)

G = X.T @ X
PD3 = G[:3, :3]
minors = [round(float(np.linalg.det(PD3[:k, :k])), 2) for k in (1, 2, 3)]
v = np.array([1.0, 1.0, 1.0])

print("Leading minors of PD3:", minors)
print("v^T PD3 v:", float(v @ PD3 @ v))
print("5x5 Gram smallest eigval:", round(float(np.min(np.linalg.eigvalsh(G))), 6))`,
      pythonExpectedOutput: `Leading minors of PD3: [109.0, 13329.0, 165321.0]
v^T PD3 v: 939.0
5x5 Gram smallest eigval: 0.0`,
      recap: [
        'Positive Definite ($A \\succ 0$): all eigenvalues $> 0$ and all Sylvester leading minors $> 0$.',
        'Any tall/wide Gram matrix $X^T X$ is always PSD ($\\succeq 0$); rank $< d$ guarantees zero eigenvalues.',
      ],
      traceEdges: [
        { from: 'd11t1-X-r0c0', to: 'd11t1-res-pd3' },
        { from: 'd11t1-res-pd3', to: 'd11t1-res-minors' },
        { from: 'd11t1-v', to: 'd11t1-res-quad' },
        { from: 'd11t1-res-minors', to: 'd11t1-res-quad' },
      ],
    },
    {
      id: 'd11t2',
      dayNumber: 11,
      topicNumber: 2,
      title: 'Geometric Interpretation of Positive Definite Matrices as Hyper-Ellipsoids',
      subtitle: 'Mapping Eigenvalue Spectrum λᵢ Directly to Ellipsoid Semi-Axes 1/√λᵢ',
      definition:
        'For any symmetric Positive Definite precision matrix $A \\succ 0$ with spectral eigendecomposition $A = Q \\Lambda Q^T$, the level set $\\{x : x^T A x = 1\\}$ traces a rotated Hyper-Ellipsoid centered at the origin whose principal axes point along eigenvectors $q_i$ with semi-axis lengths $r_i = \\frac{1}{\\sqrt{\\lambda_i}}$.',
      roleInML:
        'Precision matrices ($\\Sigma^{-1}$ in Gaussian Mixture Models, Hessians in Laplace uncertainty posteriors, and covariance ellipses in Kalman tracking) define confidence boundaries whose tightest constrained axis corresponds to the LARGEST eigenvalue $\\lambda_1$.',
      mathWorking: {
        mainFormulaLatex:
          'x^T A x = \\sum_{i=1}^d \\lambda_i (q_i^T x)^2 = 1 \\implies \\text{Semi-Axis } r_i = \\frac{1}{\\sqrt{\\lambda_i}} \\text{ along } q_i',
        clickableTerms: [
          { id: 'd11t2-term-quad', latex: 'x^T A x = 1', label: 'Unit Ellipsoid Level Set' },
          { id: 'd11t2-term-ri', latex: 'r_i = 1/\\sqrt{\\lambda_i}', label: 'Semi-Axis Length' },
          { id: 'd11t2-term-qi', latex: 'q_i', label: 'Principal Axis Direction' },
        ],
        explanationSteps: [
          'Diagonalize symmetric PD precision matrix $A = Q \\Lambda Q^T$ to find orthogonal axes {{d11t2-term-qi|qᵢ|Formula-Defined}}.',
          'Large $\\lambda_i$ compresses allowed variance, shrinking {{d11t2-term-ri|rᵢ = 1/√λᵢ|Formula-Defined}}.',
          'All vectors $x = r_i q_i$ satisfy {{d11t2-term-quad|xᵀAx = 1|Formula-Defined}} identically.',
        ],
      },
      visual: {
        kind: 'd11t2_precision_ellipsoid_3d',
        title: '3D Rotated Precision Hyper-Ellipsoid xᵀAx = 1 with Semi-Axes 1/√λᵢ',
        caption:
          'Adjust precision eigenvalue λ₁ to compress the primary ellipsoid semi-axis r₁ = 1/√λ₁ dynamically in 3D.',
        is3D: true,
        controls: [
          { id: 'l1', label: 'Precision Eigenvalue λ₁', min: 1.0, max: 16.0, step: 1.0, defaultValue: 9.0 },
        ],
      },
      example: {
        scenarioTitle: 'Rotated 3D Bayesian Posterior Precision Ellipsoid & Semi-Axis Lengths',
        problemStatement:
          'From a $4 \\times 5$ log-posterior curvature observation matrix $X$, a Bayesian Laplace block constructs a $3 \\times 3$ symmetric PD precision matrix $A = [[7.2, 2.4, 0], [2.4, 5.8, 0], [0, 0, 1.0]]$. Compute eigenvalues $\\lambda_1, \\lambda_2, \\lambda_3$, eigenvectors $q_i$, exact ellipsoid semi-axes $r_i = 1/\\sqrt{\\lambda_i}$, and verify boundary condition $x^T A x = 1$ at $x = r_1 q_1$.',
        matrices: [
          {
            id: 'd11t2-mat-X',
            symbol: 'X',
            label: 'Posterior Jacobian Observation Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'],
            values: [
              [1.2, -0.3, 0.6, 1.5, -0.9],
              [-0.6, 1.8, -0.4, 0.2, 1.1],
              [0.9, -1.2, 2.1, -0.8, 0.3],
              [-1.5, 0.7, -0.2, 2.4, -1.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd11t2-X',
          },
        ],
        givenValuesRich:
          'Precision matrix {{d11t2-A|A = [[7.2, 2.4, 0], [2.4, 5.8, 0], [0, 0, 1.0]]|User-Defined}}; rotation {{d11t2-Q|q₁ = [0.8, 0.6, 0]ᵀ, q₂ = [-0.6, 0.8, 0]ᵀ, q₃ = [0, 0, 1]ᵀ|Formula-Defined}}.',
        steps: [
          {
            id: 'd11t2-s1',
            title: 'Verify Eigenvalues λ = [9, 4, 1] via A qᵢ = λᵢ qᵢ',
            formulaRich: 'Multiply $A$ by $q_1 = [0.8, 0.6, 0]^T$ and $q_2 = [-0.6, 0.8, 0]^T$.',
            arithmeticRich:
              'A q₁ = [7.2(0.8)+2.4(0.6), 2.4(0.8)+5.8(0.6), 0] = [7.2, 5.4, 0] = 9.0[0.8, 0.6, 0] → λ₁ = 9 | A q₂ = [7.2(-0.6)+2.4(0.8), 2.4(-0.6)+5.8(0.8), 0] = [-2.4, 3.2, 0] = 4.0[-0.6, 0.8, 0] → λ₂ = 4 | A q₃ = 1.0[0, 0, 1] → λ₃ = 1.',
            resultId: 'd11t2-res-eig',
            resultDisplay: 'λ = [9.0, 4.0, 1.0] (All > 0)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t2-s2',
            title: 'Compute Semi-Axes rᵢ = 1 / √λᵢ and Ellipsoid Boundary Test',
            formulaRich: 'Take inverse square roots of eigenvalues and evaluate $(r_1 q_1)^T A (r_1 q_1)$.',
            arithmeticRich:
              'r₁ = 1/√9 = 1/3 = 0.3333 (tightest axis) | r₂ = 1/√4 = 1/2 = 0.5000 | r₃ = 1/√1 = 1.0000 (widest axis).  Boundary vertex x* = (1/3)[0.8, 0.6, 0]ᵀ → (x*)ᵀ A x* = (1/9)(0.8²·7.2 + 2·0.8·0.6·2.4 + 0.6²·5.8) = (1/9)(9.0) = 1.0000.',
            resultId: 'd11t2-res-axes',
            resultDisplay: 'Semi-Axes r = [0.3333, 0.5000, 1.0000]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Spectral precision {{d11t2-res-eig|λ = [9, 4, 1]|Formula-Defined}} produces a rotated hyper-ellipsoid with exact principal radii {{d11t2-res-axes|r = [1/3, 1/2, 1]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [7.2, 2.4, 0.0],
    [2.4, 5.8, 0.0],
    [0.0, 0.0, 1.0]
], dtype=np.float64)

eigvals, eigvecs = np.linalg.eigh(A)
semi_axes = 1.0 / np.sqrt(eigvals)
order = np.argsort(eigvals)[::-1]
x_boundary = semi_axes[order[0]] * eigvecs[:, order[0]]

print("Eigenvalues (desc):", eigvals[order])
print("Semi-axes (desc):", np.round(semi_axes[order], 4))
print("Boundary x^T A x:", round(float(x_boundary @ A @ x_boundary), 6))`,
      pythonExpectedOutput: `Eigenvalues (desc): [9. 4. 1.]
Semi-axes (desc): [0.3333 0.5    1.    ]
Boundary x^T A x: 1.0`,
      recap: [
        'Level sets $x^T A x = c$ ($A \\succ 0$) are rotated hyper-ellipsoids aligned to eigenvectors $q_i$.',
        'Larger precision eigenvalue $\\lambda_i$ means narrower semi-axis $1/\\sqrt{\\lambda_i}$ and higher confidence.',
      ],
      traceEdges: [
        { from: 'd11t2-A', to: 'd11t2-res-eig' },
        { from: 'd11t2-Q', to: 'd11t2-res-eig' },
        { from: 'd11t2-res-eig', to: 'd11t2-res-axes' },
        { from: 'd11t2-X-r0c0', to: 'd11t2-res-eig' },
      ],
    },
    {
      id: 'd11t3',
      dayNumber: 11,
      topicNumber: 3,
      title: 'Mahalanobis Distance (D_M = √((x−μ)ᵀΣ⁻¹(x−μ))) vs. Euclidean Distance',
      subtitle: 'Detecting Covariance-Violating Out-of-Distribution Anomalies Invisible to L₂ Distance',
      definition:
        'Euclidean distance $\\|x - \\mu\\|_2$ treats every coordinate equally, ignoring scale and correlation. Mahalanobis Distance $D_M(x, \\mu) = \\sqrt{(x - \\mu)^T \\Sigma^{-1} (x - \\mu)}$ normalizes deviations by inverse covariance $\\Sigma^{-1}$, measuring exact standard deviations away from the correlated Gaussian cloud.',
      roleInML:
        'Lee et al. Mahalanobis OOD Detectors measure layer-feature distance to class centroids, catching adversarial attacks and medical anomalies that sit close in raw Euclidean units yet orthogonal to true feature correlation.',
      mathWorking: {
        mainFormulaLatex:
          'D_M(x, \\mu) = \\sqrt{(x - \\mu)^T \\Sigma^{-1} (x - \\mu)}, \\qquad \\Sigma^{-1} = \\frac{1}{\\sigma_{11}\\sigma_{22} - \\sigma_{12}^2} \\begin{bmatrix} \\sigma_{22} & -\\sigma_{12} \\\\ -\\sigma_{12} & \\sigma_{11} \\end{bmatrix}',
        clickableTerms: [
          { id: 'd11t3-term-cov', latex: '\\Sigma^{-1}', label: 'Precision Metric' },
          { id: 'd11t3-term-dm', latex: 'D_M(x,\\mu)', label: 'Mahalanobis Z-Distance' },
          { id: 'd11t3-term-l2', latex: '\\|x-\\mu\\|_2', label: 'Naive Euclidean Distance' },
        ],
        explanationSteps: [
          'Estimate cluster mean $\\mu$ and covariance matrix $\\Sigma$ from in-distribution samples, then invert into {{d11t3-term-cov|Σ⁻¹|Formula-Defined}}.',
          'Compute naive {{d11t3-term-l2|‖x-μ‖₂|Formula-Defined}} ignoring correlation.',
          'Evaluate whitened quadratic form {{d11t3-term-dm|D_M(x, μ)|Formula-Defined}} to distinguish in-manifold spread from true OOD spikes.',
        ],
      },
      visual: {
        kind: 'd11t3_mahalanobis_contours_3d',
        title: '3D Correlated Gaussian Density & Mahalanobis Ellipsoid vs. Euclidean Circle',
        caption:
          'Adjust correlation ρ to stretch the covariance cloud; observe how an orthogonal anomaly has smaller Euclidean distance yet huge D_M.',
        is3D: true,
        controls: [
          { id: 'rho', label: 'Feature Correlation ρ', min: -0.85, max: 0.85, step: 0.05, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: 'ICU Blood-Pressure Anomaly Detection: Euclidean vs. Mahalanobis Paradox',
        problemStatement:
          'From a $4 \\times 5$ patient vitals cohort $X$ (Cols 1–2: Systolic BP $s$ and Diastolic BP $d$, with cohort mean $\\mu = [120, 70]^T$ and population covariance $\\Sigma = [[26, 14], [14, 10]]$), compare Patient A $(128, 74)$ vs. Patient B $(116, 74)$ using both Euclidean $\\|x - \\mu\\|_2$ and Mahalanobis $D_M(x, \\mu)$ to prove Patient B is $2.5\\times$ more anomalous despite being closer in Euclidean space!',
        matrices: [
          {
            id: 'd11t3-mat-X',
            symbol: 'X',
            label: 'ICU Patient Vitals Cohort (4×5)',
            rowLabels: ['Patient 1', 'Patient 2', 'Patient 3', 'Patient 4'],
            colLabels: ['SysBP', 'DiaBP', 'HR', 'Lactate', 'BMI'],
            values: [
              [124, 74, 92, 4.1, 18.2],
              [126, 72, 105, 5.3, 21.6],
              [116, 66, 88, 3.8, 15.9],
              [114, 68, 96, 4.6, 19.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd11t3-X',
          },
        ],
        givenValuesRich:
          'Mean {{d11t3-mu|μ = [120, 70]ᵀ|Formula-Defined}}; covariance {{d11t3-sig|Σ = [[26, 14], [14, 10]]|Formula-Defined}}; test patients {{d11t3-pA|P_A = (128, 74)|User-Defined}} and {{d11t3-pB|P_B = (116, 74)|User-Defined}}.',
        steps: [
          {
            id: 'd11t3-s1',
            title: 'Verify Mean μ, Covariance Σ & Precision Inverse Σ⁻¹',
            formulaRich: 'Compute $\\det(\\Sigma) = 26(10) - 14^2$ and $2\\times 2$ inverse $\\Sigma^{-1}$.',
            arithmeticRich:
              'μ₁ = (124+126+116+114)/4 = 120 | μ₂ = (74+72+66+68)/4 = 70 | Var(s) = (16+36+16+36)/4 = 26 | Cov(s,d) = (16+12+16+12)/4 = 14 | Var(d) = (16+4+16+4)/4 = 10.  det(Σ) = 260 - 196 = 64 → Σ⁻¹ = (1/64)[[10, -14], [-14, 26]].',
            resultId: 'd11t3-res-inv',
            resultDisplay: 'det(Σ) = 64, Σ⁻¹ = (1/64)[[10, -14], [-14, 26]]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t3-s2',
            title: 'Evaluate Patient A (128, 74) — Correlated Along Manifold',
            formulaRich: 'Compute $\\Delta_A = [8, 4]^T$, Euclidean $\\|\\Delta_A\\|_2$, and $D_M(P_A)$.',
            arithmeticRich:
              'Euclidean = √(8² + 4²) = √80 = 8.9443 | Σ⁻¹Δ_A = (1/64)[80 - 56, -112 + 104] = (1/64)[24, -8] → D_M² = (1/64)(8·24 - 4·8) = 160 / 64 = 2.50 → D_M(P_A) = √2.5 = 1.5811σ (Normal!).',
            resultId: 'd11t3-res-A',
            resultDisplay: 'Patient A: Euclid = 8.9443, D_M = 1.5811σ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t3-s3',
            title: 'Evaluate Patient B (116, 74) — Orthogonal OOD Paradox',
            formulaRich: 'Compute $\\Delta_B = [-4, 4]^T$, Euclidean $\\|\\Delta_B\\|_2$, and $D_M(P_B)$.',
            arithmeticRich:
              'Euclidean = √((-4)² + 4²) = √32 = 5.6569 (Closer!) | Σ⁻¹Δ_B = (1/64)[-40 - 56, 56 + 104] = (1/64)[-96, 160] → D_M² = (1/64)((-4)(-96) + 4(160)) = 1024 / 64 = 16.00 → D_M(P_B) = √16 = 4.0000σ (Severe OOD Alarm!).',
            resultId: 'd11t3-res-B',
            resultDisplay: 'Patient B: Euclid = 5.6569, D_M = 4.0000σ (Alert!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Though {{d11t3-res-B|Patient B (Euclid 5.66)|Formula-Defined}} sits closer to the mean than {{d11t3-res-A|Patient A (Euclid 8.94)|Formula-Defined}}, positive correlation flips Mahalanobis distance to $D_M = 4.00\\sigma$ vs $1.58\\sigma$, catching the OOD anomaly cleanly.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [124, 74,  92, 4.1, 18.2],
    [126, 72, 105, 5.3, 21.6],
    [116, 66,  88, 3.8, 15.9],
    [114, 68,  96, 4.6, 19.4]
], dtype=np.float64)

V = X[:, :2]
mu = np.mean(V, axis=0)
Sigma = np.cov(V, rowvar=False, ddof=0)
invS = np.linalg.inv(Sigma)

for name, pt in [("Patient A", [128, 74]), ("Patient B", [116, 74])]:
    d = np.array(pt) - mu
    euclid = float(np.linalg.norm(d))
    dm = float(np.sqrt(d @ invS @ d))
    print(f"{name}: Euclid={euclid:.4f}, Mahalanobis D_M={dm:.4f}")`,
      pythonExpectedOutput: `Patient A: Euclid=8.9443, Mahalanobis D_M=1.5811
Patient B: Euclid=5.6569, Mahalanobis D_M=4.0000`,
      recap: [
        'Euclidean distance assumes spherical uncorrelated variance ($\Sigma = I$).',
        'Mahalanobis $D_M = \\sqrt{(x-\\mu)^T \\Sigma^{-1}(x-\\mu)}$ scores deviations along correlated natural axes.',
      ],
      traceEdges: [
        { from: 'd11t3-X-r0c0', to: 'd11t3-res-inv' },
        { from: 'd11t3-mu', to: 'd11t3-res-A' },
        { from: 'd11t3-pA', to: 'd11t3-res-A' },
        { from: 'd11t3-res-inv', to: 'd11t3-res-B' },
        { from: 'd11t3-pB', to: 'd11t3-res-B' },
      ],
    },
    {
      id: 'd11t4',
      dayNumber: 11,
      topicNumber: 4,
      title: 'Cholesky Decomposition (Σ = L Lᵀ) for Covariance Sampling in VAEs & Gaussian Models',
      subtitle: 'Factoring Positive Definite Covariances Twice as Fast as LU to Generate Correlated Samples',
      definition:
        'Every symmetric Positive Definite matrix $\\Sigma \\succ 0$ admits a unique Cholesky Decomposition $\\Sigma = L L^T$, where $L$ is lower-triangular with strictly positive diagonal entries $L_{ii} > 0$. Sampling $z \\sim \\mathcal{N}(0, I)$ and transforming $x = \\mu + L z$ generates vectors with exact mean $\\mu$ and covariance $\\mathbb{E}[(x-\\mu)(x-\\mu)^T] = L I L^T = \\Sigma$.',
      roleInML:
        'Full-covariance Variational Autoencoders (VAEs), Gaussian Diffusion posterior sampling, and Gaussian Process priors rely on the Cholesky reparameterization trick $\\mu + L z$ so gradients backpropagate smoothly through $L$, plus solving $\\Sigma x = b$ at $2\\times$ LU speed.',
      mathWorking: {
        mainFormulaLatex:
          '\\Sigma = L L^T \\implies L_{ii} = \\sqrt{\\Sigma_{ii} - \\sum_{k<i} L_{ik}^2}, \\quad L_{ij} = \\frac{\\Sigma_{ij} - \\sum_{k<j} L_{ik}L_{jk}}{L_{jj}} \\;(i>j), \\quad x = \\mu + L z',
        clickableTerms: [
          { id: 'd11t4-term-llt', latex: '\\Sigma = L L^T', label: 'Cholesky Factorization' },
          { id: 'd11t4-term-rep', latex: 'x = \\mu + L z', label: 'Reparameterized Sample' },
        ],
        explanationSteps: [
          'Extract lower-triangular matrix $L$ column-by-column using {{d11t4-term-llt|Σ = L Lᵀ|Formula-Defined}}.',
          'Draw independent standard normal noise $z \\sim \\mathcal{N}(0, I)$ and transform via {{d11t4-term-rep|x = μ + L z|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd11t4_cholesky_sampling_3d',
        title: '3D Reparameterized Cholesky Transformation: Unit Sphere z → Correlated Covariance Cloud μ + Lz',
        caption:
          'Blend Cholesky correlation strength c from 0 (diagonal) to 1 (full L) to watch isotropic z morph into the correlated covariance ellipsoid.',
        is3D: true,
        controls: [
          { id: 'c', label: 'Cholesky Blend Factor', min: 0.0, max: 1.0, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: '3D Correlated VAE Latent Sampling via Exact Integer Cholesky Σ = L Lᵀ',
        problemStatement:
          'Given a $4 \\times 5$ VAE latent batch $X$ whose first 3 latent coordinates have empirical mean $\\mu = [1.5, -0.5, 2.0]^T$ and exact covariance $\\Sigma = [[4, 2, -2], [2, 10, 5], [-2, 5, 9]]$, compute every entry of lower-triangular Cholesky factor $L$ from scratch, verify $L L^T = \\Sigma$, and sample latent code $x = \\mu + L z$ for noise draw $z = [0.5, -1.0, 1.5]^T$.',
        matrices: [
          {
            id: 'd11t4-mat-X',
            symbol: 'X',
            label: 'VAE Latent Observation Batch (4×5)',
            rowLabels: ['Latent 1', 'Latent 2', 'Latent 3', 'Latent 4'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [2.3944, -1.1482, 4.0885, 4.8, -0.7],
              [4.1833, 3.0325, 0.486, -2.4, 3.3],
              [-1.1833, 1.4447, 5.5325, 1.9, 5.2],
              [0.6056, -5.329, -2.107, 0.2, 2.8],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd11t4-X',
          },
        ],
        givenValuesRich:
          'Mean {{d11t4-mu|μ = [1.5, -0.5, 2.0]ᵀ|Formula-Defined}}; covariance {{d11t4-sig|Σ = [[4, 2, -2], [2, 10, 5], [-2, 5, 9]]|Formula-Defined}}; standard normal seed {{d11t4-z|z = [0.5, -1.0, 1.5]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd11t4-s1',
            title: 'Solve Column 1 & Column 2 of Lower-Triangular L',
            formulaRich: 'Apply $L_{11} = \\sqrt{\\Sigma_{11}}$, $L_{i1} = \\Sigma_{i1}/L_{11}$, and $L_{22} = \\sqrt{\\Sigma_{22}-L_{21}^2}$.',
            arithmeticRich:
              'L₁₁ = √4 = 2 | L₂₁ = 2/2 = 1 | L₃₁ = -2/2 = -1.  Next L₂₂ = √(10 - 1²) = √9 = 3 | L₃₂ = (5 - (-1)(1)) / 3 = 6/3 = 2.',
            resultId: 'd11t4-res-c12',
            resultDisplay: 'L[:,:2] cols: [2, 1, -1]ᵀ and [0, 3, 2]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t4-s2',
            title: 'Solve Diagonal Entry L₃₃ & Verify L Lᵀ = Σ',
            formulaRich: 'Compute $L_{33} = \\sqrt{\\Sigma_{33} - L_{31}^2 - L_{32}^2}$.',
            arithmeticRich:
              'L₃₃ = √(9 - (-1)² - 2²) = √(9 - 1 - 4) = √4 = 2 → Exact L = [[2, 0, 0], [1, 3, 0], [-1, 2, 2]].  Check row 3 dot row 2 of L: (-1)(1) + 2(3) + 2(0) = 5 = Σ₃₂!',
            resultId: 'd11t4-res-L',
            resultDisplay: 'L = [[2, 0, 0], [1, 3, 0], [-1, 2, 2]]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd11t4-s3',
            title: 'Generate Correlated VAE Latent Sample x = μ + L z',
            formulaRich: 'Multiply $L$ by $z = [0.5, -1.0, 1.5]^T$ and add $\\mu = [1.5, -0.5, 2.0]^T$.',
            arithmeticRich:
              'Lz = [2(0.5), 1(0.5)+3(-1.0), -1(0.5)+2(-1.0)+2(1.5)] = [1.0, -2.5, 0.5] → x = [1.5+1.0, -0.5-2.5, 2.0+0.5] = [2.50, -3.00, 2.50]ᵀ.',
            resultId: 'd11t4-res-x',
            resultDisplay: 'Sampled x = [2.50, -3.00, 2.50]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Exact integer Cholesky factor {{d11t4-res-L|L|Formula-Defined}} transforms isotropic noise $z$ directly into correlated sample {{d11t4-res-x|x = [2.50, -3.00, 2.50]ᵀ|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.3944, -1.1482,  4.0885,  4.8, -0.7],
    [ 4.1833,  3.0325,  0.4860, -2.4,  3.3],
    [-1.1833,  1.4447,  5.5325,  1.9,  5.2],
    [ 0.6056, -5.3290, -2.1070,  0.2,  2.8]
], dtype=np.float64)

mu = np.mean(X[:, :3], axis=0)
Sigma = np.round(np.cov(X[:, :3], rowvar=False, ddof=0), 4)
L = np.linalg.cholesky(Sigma)
z = np.array([0.5, -1.0, 1.5])
x_sample = mu + L @ z

print("Cholesky L:\\n", np.round(L, 4))
print("Sampled x:", np.round(x_sample, 4))`,
      pythonExpectedOutput: `Cholesky L:
 [[ 2.  0.  0.]
 [ 1.  3.  0.]
 [-1.  2.  2.]]
Sampled x: [ 2.5 -3.   2.5]`,
      recap: [
        'Cholesky decomposes any PD matrix into $\\Sigma = L L^T$ in half the cost of LU decomposition.',
        'VAE reparameterization $x = \\mu + L z$ keeps sampling differentiable wrt both mean and covariance.',
      ],
      traceEdges: [
        { from: 'd11t4-sig', to: 'd11t4-res-c12' },
        { from: 'd11t4-res-c12', to: 'd11t4-res-L' },
        { from: 'd11t4-res-L', to: 'd11t4-res-x' },
        { from: 'd11t4-z', to: 'd11t4-res-x' },
        { from: 'd11t4-X-r0c0', to: 'd11t4-res-L' },
      ],
    },
  ],
};
