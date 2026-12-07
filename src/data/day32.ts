import type { DayModule } from '../types/notes';

export const day32Module: DayModule = {
  dayNumber: 32,
  title: 'Multivariate Gaussian: Covariance & Conditioning',
  shortLabel: 'Gaussian & Schur',
  mlApplication: 'Analytical Diffusion Transitions q(x_t|x_0) & Bayesian Optimization',
  topics: [
    {
      id: 'd32t1',
      dayNumber: 32,
      topicNumber: 1,
      title: 'Multivariate Normal PDF & Mahalanobis Concentric Hyper-Ellipsoids',
      subtitle: 'Correlated Probability Contours Determined by D_M² = (x−μ)ᵀ Σ⁻¹ (x−μ) and Normalized by (2π)^(d/2)√det Σ',
      definition:
        'A $d$-dimensional Gaussian $\\mathcal{N}(\\mu, \\Sigma)$ has density $p(x) = (2\\pi)^{-d/2}(\\det\\Sigma)^{-1/2}\\exp(-\\tfrac{1}{2}(x-\\mu)^T\\Sigma^{-1}(x-\\mu))$. Level sets of constant probability are **concentric hyper-ellipsoids** of constant squared **Mahalanobis distance** $D_M^2$, stretched along high-variance eigenvectors and rotated by off-diagonal covariances.',
      roleInML:
        'Underpins Gaussian Mixture Models, Variational Autoencoder latent priors, anomaly scoring, and exact diffusion noise transitions.',
      mathWorking: {
        mainFormulaLatex:
          'p(x) = \\frac{1}{(2\\pi)^{d/2}\\sqrt{\\det\\Sigma}}\\exp\\!\\left(-\\frac{1}{2}(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\right)',
        clickableTerms: [
          { id: 'd32t1-term-dm', latex: 'D_M^2 = (x-\\mu)^T\\Sigma^{-1}(x-\\mu)', label: 'Mahalanobis Ellipsoid Radius²' },
          { id: 'd32t1-term-pdf', latex: 'p(x) = (2\\pi)^{-1}(\\det\\Sigma)^{-1/2}e^{-D_M^2/2}', label: 'Normalized MVN Density' },
        ],
        explanationSteps: [
          'Invert $2 \\times 2$ covariance $\\Sigma$ ($\\det\\Sigma = 2.56$) and evaluate {{d32t1-term-dm|Mahalanobis distance² D_M² = 1.1250|Formula-Defined}} for sample point Row 1 Cols 1–2.',
          'Normalize exponential decay by $2\\pi\\sqrt{\\det\\Sigma}$ to recover exact {{d32t1-term-pdf|probability density p(x) = 0.05668|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd32t1_mvn_ellipsoids_3d',
        title: '3D Multivariate Normal Surface & Concentric Mahalanobis Ellipsoid Rings',
        caption:
          'Adjust off-diagonal covariance σ₁₂ to tilt the 3D Gaussian bell and trace how correlated deviations shrink or inflate D_M².',
        is3D: true,
        controls: [
          { id: 'cov12', label: 'Covariance σ₁₂', min: -1.4, max: 1.4, step: 0.2, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating Correlated 2D Gaussian PDF & Mahalanobis Contour Level',
        problemStatement:
          'Given $4 \\times 5$ observation matrix $X$ (Row 1 Cols 1–2 hold query point $x = [1.7, 0.9]^T$), mean $\\mu = [0.5, -0.3]^T$, and covariance $\\Sigma = \\begin{bmatrix}2.0 & 0.8\\\\ 0.8 & 1.6\\end{bmatrix}$, compute $\\Sigma^{-1}$, Mahalanobis distance $D_M$, and exact density $p(x)$.',
        matrices: [
          {
            id: 'd32t1-mat-X',
            symbol: 'X',
            label: 'Multivariate Gaussian Query & Context Samples X (4×5)',
            rowLabels: ['Query x', 'Sample s₂', 'Sample s₃', 'Sample s₄'],
            colLabels: ['z₁', 'z₂', 'ctx₁', 'ctx₂', 'ctx₃'],
            values: [
              [1.7, 0.9, 1.2, -0.4, 2.1],
              [0.3, -0.7, 0.6, 1.4, -0.8],
              [2.3, 1.3, -0.2, 0.5, 1.9],
              [-0.6, 0.1, 2.6, -1.1, 0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd32t1-X',
          },
        ],
        givenValuesRich:
          'Mean vector {{d32t1-mu|μ = [0.5, −0.3]ᵀ|User-Defined}}; covariance {{d32t1-sig|Σ = [[2.0, 0.8], [0.8, 1.6]]|User-Defined}}.',
        steps: [
          {
            id: 'd32t1-s1',
            title: 'Invert 2×2 Covariance Σ and Compute Mahalanobis Squared Radius D_M²',
            formulaRich: 'Calculate $\\det\\Sigma = 2.0(1.6) - 0.8^2 = 2.56$, $\\Sigma^{-1}$, and $(x-\\mu)^T\\Sigma^{-1}(x-\\mu)$.',
            arithmeticRich:
              'Δ = x − μ = [1.7 − 0.5, 0.9 − (−0.3)]ᵀ = [1.2, 1.2]ᵀ | det(Σ) = 3.20 − 0.64 = 2.5600 (√det = 1.6000) | Σ⁻¹ = (1/2.56)[[1.6, −0.8], [−0.8, 2.0]] = [[0.625, −0.3125], [−0.3125, 0.78125]] | D_M² = 1.2²(0.625 − 0.3125 − 0.3125 + 0.78125) = 1.44 × 0.78125 = 1.12500 (D_M = 1.06066).',
            resultId: 'd32t1-res-dm',
            resultDisplay: '√det(Σ)=1.60 | D_M²=1.12500 (D_M=1.06066)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd32t1-s2',
            title: 'Evaluate Exact Multivariate Normal Density p(x)',
            formulaRich: 'Multiply normalization $(2\\pi \\sqrt{\\det\\Sigma})^{-1}$ by $\\exp(-D_M^2 / 2)$.',
            arithmeticRich:
              'Norm = 1 / (6.283185 × 1.60) = 1 / 10.05310 = 0.099472 | exp(−0.5 × 1.12500) = exp(−0.5625) = 0.56978 | p(x) = 0.099472 × 0.56978 = 0.05668.',
            resultId: 'd32t1-res-pdf',
            resultDisplay: 'p(x) = 0.05668',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even though Euclidean $\\|\\Delta\\|_2 = 1.697$, positive correlation shrinks ellipsoid cost to {{d32t1-res-dm|D_M = 1.06066|Formula-Defined}}, giving density {{d32t1-res-pdf|p(x) = 0.05668|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([1.7, 0.9], dtype=np.float64)
mu = np.array([0.5, -0.3], dtype=np.float64)
Sigma = np.array([[2.0, 0.8], [0.8, 1.6]], dtype=np.float64)

diff = x - mu
det_s = float(np.linalg.det(Sigma))
dm2 = float(diff @ np.linalg.solve(Sigma, diff))
pdf = float(np.exp(-0.5 * dm2) / (2.0 * np.pi * np.sqrt(det_s)))
print(f"det={det_s:.2f}, D_M^2={dm2:.5f}, D_M={np.sqrt(dm2):.5f}, p(x)={pdf:.5f}")`,
      pythonExpectedOutput: `det=2.56, D_M^2=1.12500, D_M=1.06066, p(x)=0.05668`,
      recap: [
        'Covariance contours $\\mathcal{N}(\\mu, \\Sigma)$ trace concentric hyper-ellipsoids defined by $D_M^2 = (x-\\mu)^T\\Sigma^{-1}(x-\\mu)$.',
        'Normalization factor $(2\\pi)^{-d/2}(\\det\\Sigma)^{-1/2}$ grows/shrinks inversely with ellipsoid volume.',
      ],
      traceEdges: [
        { from: 'd32t1-mu', to: 'd32t1-res-dm' },
        { from: 'd32t1-sig', to: 'd32t1-res-dm' },
        { from: 'd32t1-term-dm', to: 'd32t1-res-dm' },
        { from: 'd32t1-res-dm', to: 'd32t1-res-pdf' },
        { from: 'd32t1-term-pdf', to: 'd32t1-res-pdf' },
      ],
    },
    {
      id: 'd32t2',
      dayNumber: 32,
      topicNumber: 2,
      title: 'Covariance (Σ) vs. Precision Matrix (Λ = Σ⁻¹) Conditional Independence Zeros',
      subtitle: 'Why Σ₁₃ ≠ 0 Reflects Marginal Correlation While Λ₁₃ = 0 Encodes Exact Markov Conditional Independence X₁ ⊥ X₃ | X₂',
      definition:
        'For Gaussian random vectors, off-diagonal covariance $\\Sigma_{ij} = 0$ indicates **marginal independence**, whereas zeros in the **Precision Matrix** $\\Lambda = \\Sigma^{-1}$ ($\Lambda_{ij} = 0$) prove **conditional independence** given all other variables ($X_i \\perp X_j \\mid X_{-ij}$). Even in a simple chain $X_1 - X_2 - X_3$ where $\\Sigma$ is completely dense, $\\Lambda_{13} = 0$ exposes the true sparse graphical structure.',
      roleInML:
        'Enables Graphical Lasso, sparse precision estimation in EEG/genomics, and Markov structure discovery where dense correlations disguise sparse causal graphs.',
      mathWorking: {
        mainFormulaLatex:
          '\\Lambda = \\Sigma^{-1},\\qquad \\Lambda_{ij} = 0 \\iff X_i \\perp X_j \\mid X_{-ij},\\qquad \\rho_{ij\\mid -ij} = \\frac{-\\Lambda_{ij}}{\\sqrt{\\Lambda_{ii}\\Lambda_{jj}}}',
        clickableTerms: [
          { id: 'd32t2-term-dense', latex: '\\Sigma_{13} = 0.25 \\ne 0', label: 'Dense Marginal Correlation' },
          { id: 'd32t2-term-zero', latex: '\\Lambda_{13} = 0 \\implies \\rho_{13\\mid 2} = 0', label: 'Exact Precision Zero & Independence' },
        ],
        explanationSteps: [
          'Inspect AR(1) Markov covariance $\\Sigma$ showing {{d32t2-term-dense|nonzero marginal correlation Σ₁₃ = 0.25|Formula-Defined}} transmitted indirectly through $X_2$.',
          'Invert $\\Sigma$ into precision $\\Lambda = \\Sigma^{-1}$ and confirm exact {{d32t2-term-zero|precision zero Λ₁₃ = 0 (partial correlation 0.0)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd32t2_precision_zeros_3d',
        title: 'Covariance Σ (Dense) vs. Precision Λ = Σ⁻¹ (Sparse Graph Edges): Partial vs. Marginal Correlation',
        caption:
          'Sweep Markov link correlation ρ to compare marginal correlation Σ₁₃ = ρ² against exact precision entry Λ₁₃ = 0.',
        is3D: false,
        controls: [
          { id: 'rhoLink', label: 'Markov Neighbor Link ρ', min: 0.1, max: 0.85, step: 0.05, defaultValue: 0.5 },
        ],
      },
      example: {
        scenarioTitle: 'Exposing Conditional Independence X₁ ⊥ X₃ | X₂ Inside a Dense 3×3 Covariance',
        problemStatement:
          'Given $4 \\times 5$ sensor telemetry log $D$ calibrated to Markov chain $X_1 - X_2 - X_3$ with covariance $\\Sigma = \\begin{bmatrix}1.0 & 0.5 & 0.25\\\\ 0.5 & 1.0 & 0.5\\\\ 0.25 & 0.5 & 1.0\\end{bmatrix}$, compute exact precision $\\Lambda = \\Sigma^{-1}$, partial correlation $\\rho_{13|2}$, and verify $\\Sigma\\Lambda = I_3$.',
        matrices: [
          {
            id: 'd32t2-mat-D',
            symbol: 'D',
            label: 'Sensor Telemetry Log Matrix D (4×5)',
            rowLabels: ['Node X₁', 'Node X₂', 'Node X₃', 'Ref Signal'],
            colLabels: ['t₁', 't₂', 't₃', 't₄', 't₅'],
            values: [
              [1.24, -0.82, 0.53, 1.47, -0.61],
              [0.71, -0.49, 0.94, 0.38, -1.15],
              [0.29, -0.18, 0.44, 0.62, -0.35],
              [-0.93, 1.11, -0.77, 1.85, 0.12],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd32t2-D',
          },
        ],
        givenValuesRich:
          'Markov AR(1) parameter {{d32t2-rho|ρ = 0.5|User-Defined}}; marginal correlation {{d32t2-s13|Σ₁₃ = ρ² = 0.25|Constant}}.',
        steps: [
          {
            id: 'd32t2-s1',
            title: 'Invert 3×3 Toeplitz Covariance Σ Into Precision Matrix Λ = Σ⁻¹',
            formulaRich: 'Compute $\\det(\\Sigma)$ and exact inverse $\\Lambda = \\Sigma^{-1}$ exposing tridiagonal sparsity.',
            arithmeticRich:
              'det(Σ) = 1.0(1 − 0.25) − 0.5(0.5 − 0.125) + 0.25(0.25 − 0.25) = 0.75 − 0.1875 = 0.5625 | Λ = Σ⁻¹ = [[4/3, −2/3, 0], [−2/3, 5/3, −2/3], [0, −2/3, 4/3]] = [[1.3333, −0.6667, 0.0000], [−0.6667, 1.6667, −0.6667], [0.0000, −0.6667, 1.3333]].',
            resultId: 'd32t2-res-prec',
            resultDisplay: 'Λ = tridiagonal, exact Λ₁₃ = 0.0000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd32t2-s2',
            title: 'Verify Zero Partial Correlation ρ₁₃|₂ and ΣΛ = I₃ Identity',
            formulaRich: 'Evaluate $\\rho_{13|2} = -\\Lambda_{13}/\\sqrt{\\Lambda_{11}\\Lambda_{33}}$ and check product $\\Sigma\\Lambda$.',
            arithmeticRich:
              'ρ₁₃|₂ = −0.0000 / √(1.3333 × 1.3333) = 0.00000 (X₁ ⊥ X₃ | X₂!) | Check row-1×col-3 of ΣΛ: 1.0(0) + 0.5(−2/3) + 0.25(4/3) = −1/3 + 1/3 = 0.0000 ✓ | Σ₁₃ = 0.2500 ≠ 0 vs. Λ₁₃ = 0.0000.',
            resultId: 'd32t2-res-indep',
            resultDisplay: 'ρ₁₃|₂ = 0.00000 (Conditional Independence ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Despite dense covariance $\\Sigma_{13} = 0.25$, {{d32t2-res-prec|tridiagonal precision Λ₁₃ = 0.0000|Formula-Defined}} proves {{d32t2-res-indep|exact conditional independence ρ₁₃|₂ = 0|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

Sigma = np.array([[1.0, 0.5, 0.25], [0.5, 1.0, 0.5], [0.25, 0.5, 1.0]], dtype=np.float64)
Lambda = np.linalg.inv(Sigma)
partial_13 = -Lambda[0, 2] / np.sqrt(Lambda[0, 0] * Lambda[2, 2])
print("Precision Lambda:\\n", np.round(Lambda, 4))
print(f"Sigma_13={Sigma[0,2]:.4f} | Lambda_13={Lambda[0,2]:.6f} | rho_13|2={partial_13:.6f}")`,
      pythonExpectedOutput: `Precision Lambda:
 [[ 1.3333 -0.6667  0.    ]
 [-0.6667  1.6667 -0.6667]
 [ 0.     -0.6667  1.3333]]
Sigma_13=0.2500 | Lambda_13=0.000000 | rho_13|2=0.000000`,
      recap: [
        'Zeros in covariance $\\Sigma_{ij}=0$ imply marginal independence; zeros in precision $\\Lambda_{ij}=0$ imply conditional independence.',
        'Precision matrices mirror undirected Gaussian graphical model edges directly, making sparse graphical inference tractable.',
      ],
      traceEdges: [
        { from: 'd32t2-rho', to: 'd32t2-res-prec' },
        { from: 'd32t2-s13', to: 'd32t2-res-prec' },
        { from: 'd32t2-term-dense', to: 'd32t2-res-prec' },
        { from: 'd32t2-res-prec', to: 'd32t2-res-indep' },
        { from: 'd32t2-term-zero', to: 'd32t2-res-indep' },
      ],
    },
    {
      id: 'd32t3',
      dayNumber: 32,
      topicNumber: 3,
      title: 'Marginalization in Covariance Form vs. Conditioning via Schur Complement',
      subtitle: 'Joint Gaussian Closed-Form Operations: Slicing Margins Trivial in Σ vs. Posterior Shift & Precision Subtraction Σₐₐ − Σₐᵦ Σᵦᵦ⁻¹ Σᵦₐ',
      definition:
        'For partitioned jointly Gaussian variables $(x_a, x_b) \\sim \\mathcal{N}(\\mu, \\Sigma)$, **marginalization** simply slices the mean $\\mu_a$ and sub-block $\\Sigma_{aa}$. **Conditioning** on observed $x_b$ updates the conditional mean via linear Kalman gain $K = \\Sigma_{ab}\\Sigma_{bb}^{-1}$ and shrinks conditional covariance strictly via the **Schur Complement**: $\\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}$.',
      roleInML:
        'Provides the exact analytical backbone of Gaussian Process regression, Kalman filtering, and DDPM diffusion posterior transitions.',
      mathWorking: {
        mainFormulaLatex:
          '\\mu_{a|b} = \\mu_a + \\Sigma_{ab}\\Sigma_{bb}^{-1}(x_b - \\mu_b),\\qquad \\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}',
        clickableTerms: [
          { id: 'd32t3-term-mu', latex: 'K = \\Sigma_{ab}\\Sigma_{bb}^{-1},\\; \\mu_{a|b} = \\mu_a + K\\Delta x_b', label: 'Linear Conditional Mean Shift' },
          { id: 'd32t3-term-schur', latex: '\\Sigma_{a|b} = \\Sigma_{aa} - K\\Sigma_{ba}', label: 'Schur Complement Covariance' },
        ],
        explanationSteps: [
          'Invert observed block $\\Sigma_{bb}$ ($\\det = 1.71$) to compute Kalman gain $K$ and {{d32t3-term-mu|updated conditional mean μ_{a|b} = 1.82105|Formula-Defined}}.',
          'Subtract correlated information $\\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}$ via {{d32t3-term-schur|Schur complement reducing variance 2.00 → 1.69123|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd32t3_schur_conditioning_3d',
        title: 'Schur Complement Conditioning: Conditional Mean μ(a|b) & Variance Shrinkage vs. Marginal Σₐₐ',
        caption:
          'Vary observed value x_b[1] to track the conditional Gaussian bell shift μ_{a|b} while keeping narrow variance Σ_{a|b} constant.',
        is3D: false,
        controls: [
          { id: 'xb1', label: 'Observed x_b[1]', min: 0.0, max: 5.0, step: 0.25, defaultValue: 3.5 },
        ],
      },
      example: {
        scenarioTitle: 'Computing 1D Conditional Posterior Mean & Schur Complement From 3D Joint Gaussian',
        problemStatement:
          'Given $4 \\times 5$ parameter table $M$ encoding $\\mu = [1.0, 2.0, -0.5]^T$, $\\Sigma_{aa}=2.0$, $\\Sigma_{ab} = [0.6, 0.4]$, $\\Sigma_{bb} = \\begin{bmatrix}1.5 & 0.3\\\\ 0.3 & 1.2\\end{bmatrix}$, and observation $x_b = [3.5, 0.7]^T$, compute marginal vs. conditional mean $\\mu_{a|b}$ and Schur variance $\\Sigma_{a|b}$.',
        matrices: [
          {
            id: 'd32t3-mat-M',
            symbol: 'M',
            label: 'Joint Gaussian Parameters & Sensor Observations M (4×5)',
            rowLabels: ['Block a+μ₁', 'Block b+Obs', 'Aux Prior', 'Aux Ref'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [2.0, 0.6, 0.4, 1.0, 3.5],
              [1.5, 0.3, 2.1, -0.5, 0.7],
              [1.2, -0.2, 0.9, 1.8, -0.8],
              [-0.4, 1.4, 0.8, 2.4, -1.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd32t3-M',
          },
        ],
        givenValuesRich:
          'Marginal prior {{d32t3-marg|μ_a = 1.0, Σ_aa = 2.0|User-Defined}}; observed residual {{d32t3-obs|x_b − μ_b = [1.5, 1.2]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd32t3-s1',
            title: 'Invert Σ_bb and Compute Gain K = Σ_ab Σ_bb⁻¹ & Conditional Mean μ_{a|b}',
            formulaRich: 'Calculate $\\Sigma_{bb}^{-1}$ ($\\det = 1.71$), $K = \\Sigma_{ab}\\Sigma_{bb}^{-1}$, and $\\mu_{a|b} = \\mu_a + K(x_b - \\mu_b)$.',
            arithmeticRich:
              'det(Σ_bb) = 1.5(1.2) − 0.3² = 1.7100 | Σ_bb⁻¹ = (1/1.71)[[1.2, −0.3], [−0.3, 1.5]] = [[0.70175, −0.17544], [−0.17544, 0.87719]] | K = [0.6(0.70175)+0.4(−0.17544), 0.6(−0.17544)+0.4(0.87719)] = [0.35088, 0.24561] | μ_{a|b} = 1.0 + 0.35088(1.5) + 0.24561(1.2) = 1.0 + 0.52632 + 0.29474 = 1.82105.',
            resultId: 'd32t3-res-mu',
            resultDisplay: 'K=[0.35088, 0.24561] | μ_{a|b}=1.82105',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd32t3-s2',
            title: 'Evaluate Schur Complement Conditional Variance Σ(a|b)',
            formulaRich: 'Subtract quadratic reduction $K\\Sigma_{ba}$ from marginal variance $\\Sigma_{aa} = 2.0$.',
            arithmeticRich:
              'K Σ_ba = 0.35088(0.6) + 0.24561(0.4) = 0.21053 + 0.09825 = 0.30877 | Σ_{a|b} = 2.00000 − 0.30877 = 1.69123 (< 2.00000 ✓).',
            resultId: 'd32t3-res-var',
            resultDisplay: 'Σ_{a|b} = 1.69123 (Down from 2.0000)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Conditioning raises mean expectation to {{d32t3-res-mu|μ_{a|b} = 1.82105|Formula-Defined}} while Schur subtraction lowers uncertainty to {{d32t3-res-var|Σ_{a|b} = 1.69123|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

mu_a, Sigma_aa = 1.0, 2.0
mu_b = np.array([2.0, -0.5], dtype=np.float64)
x_b = np.array([3.5, 0.7], dtype=np.float64)
Sigma_ab = np.array([0.6, 0.4], dtype=np.float64)
Sigma_bb = np.array([[1.5, 0.3], [0.3, 1.2]], dtype=np.float64)

K = Sigma_ab @ np.linalg.inv(Sigma_bb)
mu_cond = mu_a + float(K @ (x_b - mu_b))
var_cond = Sigma_aa - float(K @ Sigma_ab)
print("K:", np.round(K, 5), f"| mu_a|b={mu_cond:.5f} | Sigma_a|b={var_cond:.5f}")`,
      pythonExpectedOutput: `K: [0.35088 0.24561] | mu_a|b=1.82105 | Sigma_a|b=1.69123`,
      recap: [
        'Marginalization ignores variables directly by reading $\\mu_a$ and $\\Sigma_{aa}$ without inversion.',
        'Conditioning shifts $\\mu_a$ linearly with $x_b - \\mu_b$ and removes positive semidefinite uncertainty via the Schur complement.',
      ],
      traceEdges: [
        { from: 'd32t3-marg', to: 'd32t3-res-mu' },
        { from: 'd32t3-obs', to: 'd32t3-res-mu' },
        { from: 'd32t3-term-mu', to: 'd32t3-res-mu' },
        { from: 'd32t3-res-mu', to: 'd32t3-res-var' },
        { from: 'd32t3-term-schur', to: 'd32t3-res-var' },
      ],
    },
    {
      id: 'd32t4',
      dayNumber: 32,
      topicNumber: 4,
      title: 'Uncertainty Reduction Bound (Σ(a|b) ⪯ Σₐₐ) in DDPMs & Gaussian Processes',
      subtitle: 'Observing Side Information Never Increases Posterior Variance—Governing Exact Reverse Denoising Variance β̃ₜ ≤ βₜ',
      definition:
        'Because $\\Sigma_{bb}^{-1} \\succ 0$, the Schur subtraction term $\\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba} \\succeq 0$ is strictly positive semidefinite—proving the **Uncertainty Reduction Bound** $\\Sigma_{a|b} \\preceq \\Sigma_{aa}$. In Denoising Diffusion Probabilistic Models (DDPMs), conditioning $q(x_{t-1}|x_t)$ on clean $x_0$ lowers true posterior variance from forward step $\\beta_t$ strictly down to $\\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\beta_t \\le \\beta_t$.',
      roleInML:
        'Explains why DDPM sampling succeeds across hundreds of steps (tightly bounded reverse variance $\\tilde{\\beta}_t$) and why GP posterior variance monotonically shrinks at every new query point.',
      mathWorking: {
        mainFormulaLatex:
          '\\Sigma_{a|b} \\preceq \\Sigma_{aa},\\qquad \\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\,\\beta_t \\le \\beta_t,\\qquad \\bar{\\alpha}_t = \\prod_{s=1}^t (1 - \\beta_s)',
        clickableTerms: [
          { id: 'd32t4-term-abar', latex: '\\bar{\\alpha}_t = \\prod_{s=1}^t (1 - \\beta_s)', label: 'Cumulative Signal Retention' },
          { id: 'd32t4-term-btilde', latex: '\\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\beta_t', label: 'Conditioned DDPM Reverse Variance' },
        ],
        explanationSteps: [
          'Accumulate {{d32t4-term-abar|cumulative signal factors ᾱ_t|Formula-Defined}} across forward variance schedule $\\beta_1\\dots\\beta_4$ in Row 1 of $S$.',
          'Evaluate {{d32t4-term-btilde|Schur-reduced reverse variance β̃_t ≤ β_t|Formula-Defined}} at all 4 diffusion steps confirming $\\tilde{\\beta}_t < \\beta_t$ strictly.',
        ],
      },
      visual: {
        kind: 'd32t4_uncertainty_bound_3d',
        title: 'DDPM Reverse Posterior Variance β̃_t ≤ Forward Variance β_t Across 4 Diffusion Steps',
        caption:
          'Scale β₀ multiplier to verify that conditioning on x₀ keeps posterior variance β̃_t strictly below unconditioned β_t.',
        is3D: true,
        controls: [
          { id: 'betaScale', label: 'Noise Scale Multiplier', min: 0.5, max: 1.4, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating Analytical DDPM Posterior Variance Bound β̃_t ≤ β_t Across 4 Steps',
        problemStatement:
          'Given $4 \\times 5$ DDPM schedule table $S$ (Row 1 Cols 1–4 store $\\beta_1=0.10, \\beta_2=0.15, \\beta_3=0.20, \\beta_4=0.25$; Row 2 stores $\\alpha_t = 1 - \\beta_t$), compute $\\bar{\\alpha}_t$ and conditioned reverse variance $\\tilde{\\beta}_t$ at steps $t=1..4$, verifying $\\tilde{\\beta}_t \\le \\beta_t$.',
        matrices: [
          {
            id: 'd32t4-mat-S',
            symbol: 'S',
            label: 'DDPM Variance Schedule Matrix S (4×5)',
            rowLabels: ['Noise β_t', 'Retention α_t', 'GP Prior K', 'GP Resid R'],
            colLabels: ['t=1', 't=2', 't=3', 't=4', 't=5 (Ref)'],
            values: [
              [0.10, 0.15, 0.20, 0.25, 0.30],
              [0.90, 0.85, 0.80, 0.75, 0.70],
              [0.42, 0.56, 0.64, 0.72, 0.88],
              [-0.12, 0.34, 0.51, 0.67, 0.95],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd32t4-S',
          },
        ],
        givenValuesRich:
          'Initial retention {{d32t4-a0|ᾱ₀ = 1.00|Constant}}; forward variances {{d32t4-betas|β₁..₄ = [0.10, 0.15, 0.20, 0.25]|User-Defined}}.',
        steps: [
          {
            id: 'd32t4-s0',
            title: 'Verify Initial Step t = 1 Baseline Where Clean x₀ Is Observed Directly',
            formulaRich: 'With $\\bar{\\alpha}_0 = 1.0$ and $\\alpha_1 = 0.90$, compute $\\bar{\\alpha}_1 = 0.90$ and exact $\\tilde{\\beta}_1$.',
            arithmeticRich:
              'ᾱ₁ = 1.00 × 0.90 = 0.90000 | β̃₁ = ((1 − 1.00) / (1 − 0.90)) × 0.10 = 0.00000 < β₁ = 0.10000 ✓.',
            resultId: 'd32t4-res-init',
            resultDisplay: 't=1: ᾱ₁=0.90000 | β̃₁=0.00000 ≤ β₁=0.10',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Step t = 1 Confirmed Zero Excess Uncertainty Given Clean Target x₀',
            rewrittenFormulaLatex: '\\bar{\\alpha}_1 = 0.90000,\\qquad \\tilde{\\beta}_1 = 0.00000 < 0.10000',
            steps: [
              {
                id: 'd32t4-e1',
                title: 'Transition q(x₀ | x₁, x₀)',
                formulaRich: 'Confirm uncertainty vanishes identically at $t=1$ when $x_0$ is conditioned.',
                arithmeticRich:
                  'β₁ = 0.10000 | Ratio (1−ᾱ₀)/(1−ᾱ₁) = 0.00 / 0.10 = 0.00000 | β̃₁ = 0.00000 (100% reduction ✓).',
                resultId: 'd32t4-res-e1',
                resultDisplay: 't=1: β̃₁ = 0.00000 (< 0.10)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Step t = 2 Reverse Posterior Contraction Under β₂ = 0.15',
            rewrittenFormulaLatex:
              '\\bar{\\alpha}_2 = 0.90 \\times 0.85 = 0.76500,\\qquad \\tilde{\\beta}_2 = \\frac{1 - 0.90}{1 - 0.765}\\,0.15',
            steps: [
              {
                id: 'd32t4-e2',
                title: 'Transition q(x₁ | x₂, x₀)',
                formulaRich: 'Evaluate $\\bar{\\alpha}_2 = 0.76500$ and Schur-shrunk reverse variance $\\tilde{\\beta}_2$.',
                arithmeticRich:
                  'β̃₂ = (0.10000 / 0.23500) × 0.15 = 0.42553 × 0.15 = 0.06383 < β₂ = 0.15000 (−57.4% variance ✓).',
                resultId: 'd32t4-res-e2',
                resultDisplay: 't=2: ᾱ₂=0.76500 | β̃₂=0.06383 (< 0.15)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Step t = 3 Reverse Posterior Contraction Under β₃ = 0.20',
            rewrittenFormulaLatex:
              '\\bar{\\alpha}_3 = 0.765 \\times 0.80 = 0.61200,\\qquad \\tilde{\\beta}_3 = \\frac{1 - 0.765}{1 - 0.612}\\,0.20',
            steps: [
              {
                id: 'd32t4-e3',
                title: 'Transition q(x₂ | x₃, x₀)',
                formulaRich: 'Evaluate $\\bar{\\alpha}_3 = 0.61200$ and $\\tilde{\\beta}_3$.',
                arithmeticRich:
                  'β̃₃ = (0.23500 / 0.38800) × 0.20 = 0.60567 × 0.20 = 0.12113 < β₃ = 0.20000 (−39.4% variance ✓).',
                resultId: 'd32t4-res-e3',
                resultDisplay: 't=3: ᾱ₃=0.61200 | β̃₃=0.12113 (< 0.20)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Step t = 4 Reverse Posterior Contraction Under β₄ = 0.25',
            rewrittenFormulaLatex:
              '\\bar{\\alpha}_4 = 0.612 \\times 0.75 = 0.45900,\\qquad \\tilde{\\beta}_4 = \\frac{1 - 0.612}{1 - 0.459}\\,0.25',
            steps: [
              {
                id: 'd32t4-e4',
                title: 'Transition q(x₃ | x₄, x₀)',
                formulaRich: 'Evaluate $\\bar{\\alpha}_4 = 0.45900$ and confirm strict inequality $\\tilde{\\beta}_4 \\le \\beta_4$.',
                arithmeticRich:
                  'β̃₄ = (0.38800 / 0.54100) × 0.25 = 0.71719 × 0.25 = 0.17930 < β₄ = 0.25000 (−28.3% variance ✓).',
                resultId: 'd32t4-res-e4',
                resultDisplay: 't=4: ᾱ₄=0.45900 | β̃₄=0.17930 (< 0.25)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'At every diffusion step, Schur conditioning obeys $\\Sigma_{a|b} \\preceq \\Sigma_{aa}$, keeping posterior noise {{d32t4-res-e2|β̃₂ = 0.06383|Formula-Defined}} through {{d32t4-res-e4|β̃₄ = 0.17930 strictly below forward β_t|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

betas = np.array([0.10, 0.15, 0.20, 0.25], dtype=np.float64)
alphas = 1.0 - betas
alpha_bars = np.cumprod(alphas)
alpha_bar_prev = np.concatenate([[1.0], alpha_bars[:-1]])
beta_tildes = ((1.0 - alpha_bar_prev) / (1.0 - alpha_bars)) * betas

for t, (b, ab, bt) in enumerate(zip(betas, alpha_bars, beta_tildes), 1):
    print(f"t={t}: beta={b:.2f} | alpha_bar={ab:.5f} | beta_tilde={bt:.5f} (<= beta? {bt <= b})")`,
      pythonExpectedOutput: `t=1: beta=0.10 | alpha_bar=0.90000 | beta_tilde=0.00000 (<= beta? True)
t=2: beta=0.15 | alpha_bar=0.76500 | beta_tilde=0.06383 (<= beta? True)
t=3: beta=0.20 | alpha_bar=0.61200 | beta_tilde=0.12113 (<= beta? True)
t=4: beta=0.25 | alpha_bar=0.45900 | beta_tilde=0.17930 (<= beta? True)`,
      recap: [
        'Because Schur subtraction $\\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}$ is positive semidefinite, conditioning strictly lowers or preserves variance.',
        'DDPM reverse transition variance $\\tilde{\\beta}_t = \\frac{1-\\bar{\\alpha}_{t-1}}{1-\\bar{\\alpha}_t}\\beta_t$ never exceeds forward step $\\beta_t$.',
      ],
      traceEdges: [
        { from: 'd32t4-a0', to: 'd32t4-res-init' },
        { from: 'd32t4-betas', to: 'd32t4-res-init' },
        { from: 'd32t4-term-abar', to: 'd32t4-res-init' },
        { from: 'd32t4-term-btilde', to: 'd32t4-res-e1' },
        { from: 'd32t4-res-init', to: 'd32t4-res-e1' },
        { from: 'd32t4-res-e1', to: 'd32t4-res-e2' },
        { from: 'd32t4-res-e2', to: 'd32t4-res-e3' },
        { from: 'd32t4-res-e3', to: 'd32t4-res-e4' },
      ],
    },
  ],
};
