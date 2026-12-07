import type { DayModule } from '../types/notes';

export const day7Module: DayModule = {
  dayNumber: 7,
  title: 'Low-Rank Approximations, Eckart-Young & LoRA',
  shortLabel: 'Low-Rank & LoRA',
  mlApplication: 'Low-Rank Adaptation (LoRA / QLoRA) & Model Compression',
  topics: [
    {
      id: 'd7t1',
      dayNumber: 7,
      topicNumber: 1,
      title: 'SVD Rank-1 Outer Product Expansion (∑ σᵢ uᵢ vᵢᵀ) & Truncated SVD (Aₖ)',
      subtitle: 'Decomposing a Matrix Into Ordered Rank-1 Signal Layers and Dropping Tail Noise',
      definition:
        'Any matrix $A \\in \\mathbb{R}^{m \\times n}$ with SVD $U\\Sigma V^T$ expands identically as a sum of $r$ rank-1 outer products: $A = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T$. Keeping only the top $k < r$ terms produces the Truncated SVD $A_k = \\sum_{i=1}^{k} \\sigma_i u_i v_i^T = U_{:,1:k}\\Sigma_{1:k,1:k} V_{:,1:k}^T$.',
      roleInML:
        'Truncated SVD compresses massive embedding tables and Transformer linear projections by keeping only the dominant semantic modes $\\sigma_1 \\dots \\sigma_k$, cutting memory from $mn$ floats to $k(m + n + 1)$ floats while discarding high-frequency noise.',
      mathWorking: {
        mainFormulaLatex:
          'A_k = \\sum_{i=1}^{k} \\sigma_i u_i v_i^T, \\qquad A = \\underbrace{\\sigma_1 u_1 v_1^T}_{\\text{Rank-1 Layer 1}} + \\underbrace{\\sigma_2 u_2 v_2^T}_{\\text{Rank-1 Layer 2}} + \\dots + \\sigma_r u_r v_r^T',
        clickableTerms: [
          { id: 'd7t1-term-outer', latex: '\\sigma_i u_i v_i^T', label: 'Rank-1 Outer Product' },
          { id: 'd7t1-term-ak', latex: 'A_k', label: 'Rank-k Truncated SVD' },
          { id: 'd7t1-term-res', latex: 'A - A_k', label: 'Discarded Residual Tail' },
        ],
        explanationSteps: [
          'Compute each rank-1 outer product matrix {{d7t1-term-outer|σᵢ uᵢ vᵢᵀ|Formula-Defined}} of size $m \\times n$ (column $u_i$ times row $v_i^T$ scaled by $\\sigma_i$).',
          'Sum the top $k$ rank-1 matrices to form {{d7t1-term-ak|Aₖ|Formula-Defined}}.',
          'The omitted tail {{d7t1-term-res|A - Aₖ|Formula-Defined}} holds only small singular energies $\\sigma_{k+1} \\dots \\sigma_r$.',
        ],
      },
      visual: {
        kind: 'd7t1_rank1_surface_3d',
        title: '3D Truncated SVD Rank-k Outer-Product Reconstruction Surface',
        caption:
          'Increase truncation rank k from 1 to 4 to watch rank-1 outer product layers σᵢ uᵢ vᵢᵀ progressively reconstruct the full 4×5 matrix surface.',
        is3D: true,
        controls: [
          { id: 'k', label: 'Truncation Rank k', min: 1, max: 4, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: '4×5 Semantic Retrieval Attention Matrix Rank-2 Outer Product Expansion',
        problemStatement:
          'A dense cross-attention block produces a $4 \\times 5$ affinity matrix $A$ with singular values $\\sigma = [100, 50, 20, 5]$. Compute the rank-1 outer product $M_1 = \\sigma_1 u_1 v_1^T$, add $M_2 = \\sigma_2 u_2 v_2^T$ to assemble the rank-2 approximation $A_2$, and verify entrywise reconstruction error $\\|A - A_2\\|_F$.',
        matrices: [
          {
            id: 'd7t1-mat-A',
            symbol: 'A',
            label: 'Semantic Retrieval Affinity Matrix',
            rowLabels: ['Query 1', 'Query 2', 'Query 3', 'Query 4'],
            colLabels: ['Key 1', 'Key 2', 'Key 3', 'Key 4', 'Key 5'],
            values: [
              [16.976, 25.232, -1.84, 3.38, -20.04],
              [49.232, -50.576, 7.12, 8.66, 3.72],
              [15.824, 24.368, 1.84, -3.38, -21.96],
              [41.168, -56.624, -7.12, -8.66, -9.72],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd7t1-A',
          },
        ],
        givenValuesRich:
          '{{d7t1-u1|u₁ = [-0.1, 0.7, -0.1, 0.7]ᵀ|Formula-Defined}}, {{d7t1-u2|u₂ = [0.7, 0.1, 0.7, 0.1]ᵀ|Formula-Defined}}; {{d7t1-v1|v₁ = [0.6, -0.8, 0, 0, 0]ᵀ|Formula-Defined}}, {{d7t1-v2|v₂ = [0.64, 0.48, 0, 0, -0.6]ᵀ|Formula-Defined}}; singular values {{d7t1-sig|σ = [100, 50, 20, 5]|Formula-Defined}}.',
        steps: [
          {
            id: 'd7t1-s1',
            title: 'Compute Rank-1 Layer M₁ = σ₁ u₁ v₁ᵀ (100 · u₁ v₁ᵀ)',
            formulaRich: 'Multiply each entry $u_{1,i} v_{1,j}$ by $\\sigma_1 = 100$.',
            arithmeticRich:
              'Row 1 of M₁: 100(-0.1)[0.6, -0.8, 0, 0, 0] = [-6.0, 8.0, 0, 0, 0] | Row 2 of M₁: 100(0.7)[0.6, -0.8, 0, 0, 0] = [42.0, -56.0, 0, 0, 0] | Row 3 = [-6.0, 8.0, 0, 0, 0] | Row 4 = [42.0, -56.0, 0, 0, 0].',
            resultId: 'd7t1-res-m1',
            resultDisplay: 'M₁[0] = [-6.0, 8.0, 0, 0, 0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t1-s2',
            title: 'Compute Rank-2 Layer M₂ = σ₂ u₂ v₂ᵀ and Sum A₂ = M₁ + M₂',
            formulaRich: 'Scale $u_2 v_2^T$ by $\\sigma_2 = 50$ and add entrywise to $M_1$.',
            arithmeticRich:
              'M₂[0] = 50(0.7)[0.64, 0.48, 0, 0, -0.6] = 35[0.64, 0.48, 0, 0, -0.6] = [22.4, 16.8, 0, 0, -21.0] → A₂[0] = M₁[0] + M₂[0] = [-6.0+22.4, 8.0+16.8, 0, 0, -21.0] = [16.4, 24.8, 0, 0, -21.0] | M₂[1] = 50(0.1)[0.64, 0.48, 0, 0, -0.6] = [3.2, 2.4, 0, 0, -3.0] → A₂[1] = [42+3.2, -56+2.4, 0, 0, -3.0] = [45.2, -53.6, 0, 0, -3.0].',
            resultId: 'd7t1-res-a2',
            resultDisplay: 'A₂[0] = [16.4, 24.8, 0, 0, -21.0], A₂[1] = [45.2, -53.6, 0, 0, -3.0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t1-s3',
            title: 'Verify Residual Frobenius Error ||A - A₂||F',
            formulaRich: 'Compute $R = A - A_2$ and sum its 20 squared entries.',
            arithmeticRich:
              'R[0] = A[0] - A₂[0] = [16.976-16.4, 25.232-24.8, -1.84, 3.38, -20.04-(-21.0)] = [0.576, 0.432, -1.84, 3.38, 0.96] → ||R[0]||² = 0.331776+0.186624+3.3856+11.4244+0.9216 = 16.25 | R[1] = [4.032, 3.024, 7.12, 8.66, 6.72] → ||R[1]||² = 196.25. By symmetry ||R[2]||² = 16.25, ||R[3]||² = 196.25. Total ||A - A₂||_F² = 16.25+196.25+16.25+196.25 = 425.00 (= 20² + 5²) → ||A - A₂||_F = √425 = 20.6155.',
            resultId: 'd7t1-res-err',
            resultDisplay: '||A - A₂||_F = 20.6155 (Compression: 20 → 18 floats)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Summing the top 2 outer products captures $1 - 425 / (100^2+50^2+20^2+5^2) = 96.71\%$ of matrix energy in {{d7t1-res-a2|A₂|Formula-Defined}} with residual {{d7t1-res-err|‖A - A₂‖_F = 20.6155|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [16.976,  25.232, -1.84,  3.38, -20.04],
    [49.232, -50.576,  7.12,  8.66,   3.72],
    [15.824,  24.368,  1.84, -3.38, -21.96],
    [41.168, -56.624, -7.12, -8.66,  -9.72]
], dtype=np.float64)

U, S, Vt = np.linalg.svd(A, full_matrices=False)
M1 = S[0] * np.outer(U[:, 0], Vt[0, :])
M2 = S[1] * np.outer(U[:, 1], Vt[1, :])
A2 = M1 + M2

print("Singular values:", np.round(S, 4))
print("A2 row 0:", np.round(A2[0], 4))
print("||A - A2||_F:", round(float(np.linalg.norm(A - A2, 'fro')), 4))`,
      pythonExpectedOutput: `Singular values: [100.  50.  20.   5.]
A2 row 0: [ 16.4  24.8   0.    0.  -21. ]
||A - A2||_F: 20.6155`,
      recap: [
        'Full SVD splits any matrix into $r$ orthogonal rank-1 layers $\\sigma_i u_i v_i^T$.',
        'Truncated SVD $A_k$ keeps the top $k$ highest-energy layers and drops low-energy singular tails.',
      ],
      traceEdges: [
        { from: 'd7t1-u1', to: 'd7t1-res-m1' },
        { from: 'd7t1-v1', to: 'd7t1-res-m1' },
        { from: 'd7t1-sig', to: 'd7t1-res-m1' },
        { from: 'd7t1-res-m1', to: 'd7t1-res-a2' },
        { from: 'd7t1-u2', to: 'd7t1-res-a2' },
        { from: 'd7t1-v2', to: 'd7t1-res-a2' },
        { from: 'd7t1-res-a2', to: 'd7t1-res-err' },
        { from: 'd7t1-A-r0c0', to: 'd7t1-res-err' },
      ],
    },
    {
      id: 'd7t2',
      dayNumber: 7,
      topicNumber: 2,
      title: 'Eckart-Young-Mirsky Theorem: Global Optimality of Rank-k Approximation',
      subtitle: 'Proving Truncated SVD Beats Every Possible Rank-k Matrix in Both L₂ and Frobenius Norms',
      definition:
        'The Eckart-Young-Mirsky Theorem states that for ANY matrix $B$ of rank at most $k$, the truncated SVD $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$ achieves the exact global minimum approximation error in both Spectral norm and Frobenius norm: $\\|A - A_k\\| \\le \\|A - B\\|$ for all $\\text{rank}(B) \\le k$.',
      roleInML:
        'Whenever you compress a Transformer KV-cache, factorize a recommender matrix, or initialize low-rank model weights, Eckart-Young guarantees no gradient-trained rank-$k$ matrix $U V$ can ever beat the truncated SVD $A_k$ on linear reconstruction loss $\\|A - UV\\|_F^2$.',
      mathWorking: {
        mainFormulaLatex:
          'A_k = \\arg\\min_{\\text{rank}(B) \\le k} \\|A - B\\|_F = \\arg\\min_{\\text{rank}(B) \\le k} \\|A - B\\|_2',
        clickableTerms: [
          { id: 'd7t2-term-min', latex: '\\arg\\min_{\\text{rank}(B)\\le k}', label: 'Global Rank-k Constraint' },
          { id: 'd7t2-term-ak', latex: 'A_k', label: 'Unique Optimal Truncated SVD' },
          { id: 'd7t2-term-b', latex: 'B', label: 'Any Competing Rank-k Matrix' },
        ],
        explanationSteps: [
          'Search over the non-convex manifold of all matrices {{d7t2-term-b|B|User-Defined}} satisfying {{d7t2-term-min|rank(B) ≤ k|Constant}}.',
          'Despite non-convexity, the exact global optimum is analytically closed-form: {{d7t2-term-ak|Aₖ|Formula-Defined}}.',
          'Selecting any sub-optimal singular modes or arbitrary rank-$k$ basis strictly increases $\\|A - B\\|_F > \\|A - A_k\\|_F$.',
        ],
      },
      visual: {
        kind: 'd7t2_eckart_young_3d',
        title: '3D Eckart-Young Global Minimum Loss Landscape ||A - B(θ₁, θ₂)||F',
        caption:
          'Explore how perturbing singular weights (θ₁, θ₂) away from top-2 singular directions raises Frobenius error strictly above the global minimum √(σ₃²+σ₄²).',
        is3D: true,
        controls: [
          { id: 'tilt', label: 'Subspace Perturbation Angle', min: 0, max: 45, step: 5, defaultValue: 15, unit: '°' },
        ],
      },
      example: {
        scenarioTitle: 'Transformer KV-Cache Rank-2 Compression Optimality Proof',
        problemStatement:
          'A Transformer attention key block $A \\in \\mathbb{R}^{4 \\times 5}$ has singular values $\\sigma = [120, 60, 15, 5]$. Compute the optimal Eckart-Young rank-2 error $\\|A - A_2\\|_F$ and prove explicitly that an alternative rank-2 candidate $B_2 = \\sigma_1 u_1 v_1^T + \\sigma_3 u_3 v_3^T$ (keeping mode 3 instead of mode 2) incurs strictly larger error $\\|A - B_2\\|_F$.',
        matrices: [
          {
            id: 'd7t2-mat-A',
            symbol: 'A',
            label: 'Transformer Key Cache Matrix',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [20.112, 30.084, -2.08, 3.06, -24.48],
              [57.264, -62.052, 5.44, 6.42, 1.44],
              [19.248, 29.436, 2.08, -3.06, -25.92],
              [51.216, -66.588, -5.44, -6.42, -8.64],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd7t2-A',
          },
        ],
        givenValuesRich:
          'Singular spectrum {{d7t2-sig|σ = [120, 60, 15, 5]|Formula-Defined}}; {{d7t2-u1|u₁ = [-0.1,0.7,-0.1,0.7]ᵀ|Formula-Defined}}, {{d7t2-u2|u₂ = [0.7,0.1,0.7,0.1]ᵀ|Formula-Defined}}, {{d7t2-u3|u₃ = [0.1,0.7,-0.1,-0.7]ᵀ|Formula-Defined}}; {{d7t2-v1|v₁ = [0.6,-0.8,0,0,0]ᵀ|Formula-Defined}}, {{d7t2-v2|v₂ = [0.64,0.48,0,0,-0.6]ᵀ|Formula-Defined}}.',
        steps: [
          {
            id: 'd7t2-s1',
            title: 'Assemble Eckart-Young Optimal Rank-2 Approximation A₂ = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ',
            formulaRich: 'Evaluate rows 1 & 2 of $A_2$ by summing the top two rank-1 layers.',
            arithmeticRich:
              'σ₁u₁v₁ᵀ[0] = 120(-0.1)[0.6, -0.8, 0, 0, 0] = [-7.2, 9.6, 0, 0, 0] | σ₂u₂v₂ᵀ[0] = 60(0.7)[0.64, 0.48, 0, 0, -0.6] = [26.88, 20.16, 0, 0, -25.2] → A₂[0] = [19.68, 29.76, 0, 0, -25.2].  Similarly A₂[1] = 120(0.7)[0.6,-0.8,0,0,0] + 60(0.1)[0.64,0.48,0,0,-0.6] = [50.4+3.84, -67.2+2.88, 0, 0, -3.6] = [54.24, -64.32, 0, 0, -3.6].',
            resultId: 'd7t2-res-a2',
            resultDisplay: 'A₂[0] = [19.68, 29.76, 0, 0, -25.2]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t2-s2',
            title: 'Compute Optimal Eckart-Young Error ||A - A₂||F',
            formulaRich: 'Compute remaining singular energy from dropped modes $\\sigma_3 = 15, \\sigma_4 = 5$.',
            arithmeticRich:
              '||A - A₂||_F² = σ₃² + σ₄² = 15² + 5² = 225 + 25 = 250.00 → ||A - A₂||_F = √250 = 15.8114.',
            resultId: 'd7t2-res-opt',
            resultDisplay: '||A - A₂||_F = 15.8114 (Global Minimum)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t2-s3',
            title: 'Compare Against Competing Rank-2 B₂ = σ₁u₁v₁ᵀ + σ₃u₃v₃ᵀ (Swapping Mode 2 → 3)',
            formulaRich: 'By orthogonality, dropping mode 2 ($\\sigma_2 = 60$) and mode 4 ($\\sigma_4 = 5$) leaves their squared sum.',
            arithmeticRich:
              '||A - B₂||_F² = σ₂² + σ₄² = 60² + 5² = 3,600 + 25 = 3,625.00 → ||A - B₂||_F = √3,625 = 60.2080.  Ratio: 60.2080 / 15.8114 = 3.8079× larger error!',
            resultId: 'd7t2-res-sub',
            resultDisplay: '||A - B₂||_F = 60.2080 >> 15.8114',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Eckart-Young proves {{d7t2-res-a2|A₂|Formula-Defined}} achieves the absolute minimum error {{d7t2-res-opt|15.8114|Formula-Defined}}, beating competing rank-2 {{d7t2-res-sub|B₂ (60.2080)|Formula-Defined}} by 3.81×.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [20.112,  30.084, -2.08,  3.06, -24.48],
    [57.264, -62.052,  5.44,  6.42,   1.44],
    [19.248,  29.436,  2.08, -3.06, -25.92],
    [51.216, -66.588, -5.44, -6.42,  -8.64]
], dtype=np.float64)

U, S, Vt = np.linalg.svd(A, full_matrices=False)
A2 = U[:, :2] @ np.diag(S[:2]) @ Vt[:2, :]
B2 = S[0] * np.outer(U[:, 0], Vt[0, :]) + S[2] * np.outer(U[:, 2], Vt[2, :])

print("Optimal ||A - A2||_F:", round(float(np.linalg.norm(A - A2, 'fro')), 4))
print("Subopt  ||A - B2||_F:", round(float(np.linalg.norm(A - B2, 'fro')), 4))`,
      pythonExpectedOutput: `Optimal ||A - A2||_F: 15.8114
Subopt  ||A - B2||_F: 60.208`,
      recap: [
        'Eckart-Young-Mirsky: $A_k$ is the global best rank-$k$ approximation in BOTH $\\|\\cdot\\|_2$ and $\\|\\cdot\\|_F$.',
        'Even though $\\text{rank}(B) \\le k$ is non-convex, truncated SVD solves it analytically.',
      ],
      traceEdges: [
        { from: 'd7t2-sig', to: 'd7t2-res-a2' },
        { from: 'd7t2-u1', to: 'd7t2-res-a2' },
        { from: 'd7t2-u2', to: 'd7t2-res-a2' },
        { from: 'd7t2-res-a2', to: 'd7t2-res-opt' },
        { from: 'd7t2-sig', to: 'd7t2-res-sub' },
        { from: 'd7t2-A-r0c0', to: 'd7t2-res-opt' },
      ],
    },
    {
      id: 'd7t3',
      dayNumber: 7,
      topicNumber: 3,
      title: 'Spectral (σₖ₊₁) & Frobenius (√∑ σᵢ²) Approximation Error Bounds',
      subtitle: 'Exact Closed-Form Guarantees for Truncation Loss and Retained Variance Energy',
      definition:
        'When truncating an $m \\times n$ matrix $A$ to rank $k$, the exact Spectral 2-norm error is the first discarded singular value $\\|A - A_k\\|_2 = \\sigma_{k+1}$, while the exact Frobenius norm error is the square root of all discarded squared singular values: $\\|A - A_k\\|_F = \\sqrt{\\sum_{i=k+1}^r \\sigma_i^2}$.',
      roleInML:
        'Compression engines use these exact error bounds to pick rank $k$ dynamically: choose the smallest $k$ such that energy retention $\\frac{\\sum_{i=1}^k \\sigma_i^2}{\\sum_{i=1}^r \\sigma_i^2} \\ge 95\\%$ or worst-case directional perturbation $\\sigma_{k+1} \\le \\epsilon$.',
      mathWorking: {
        mainFormulaLatex:
          '\\|A - A_k\\|_2 = \\sigma_{k+1}, \\qquad \\|A - A_k\\|_F = \\sqrt{\\sum_{i=k+1}^{r} \\sigma_i^2}, \\qquad \\eta_k = \\frac{\\sum_{i=1}^k \\sigma_i^2}{\\|A\\|_F^2}',
        clickableTerms: [
          { id: 'd7t3-term-spec', latex: '\\sigma_{k+1}', label: 'Worst-Case Spectral Error' },
          { id: 'd7t3-term-frob', latex: '\\sqrt{\\sum_{i=k+1}^r \\sigma_i^2}', label: 'Total Frobenius Error' },
          { id: 'd7t3-term-eta', latex: '\\eta_k', label: 'Retained Energy Ratio' },
        ],
        explanationSteps: [
          'Read the $(k+1)$-th singular value directly for {{d7t3-term-spec|σₖ₊₁|Formula-Defined}} (maximum output drift on any unit input vector).',
          'Sum squares of remaining singular values $i > k$ and take the square root for {{d7t3-term-frob|√∑ σᵢ²|Formula-Defined}}.',
          'Divide kept squared energy by total Frobenius squared norm to certify {{d7t3-term-eta|ηₖ|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd7t3_error_bounds_3d',
        title: '3D Truncation Error Surface Across Kept Rank k & Decay Exponent γ',
        caption:
          'Explore how rapid singular decay (high γ) collapses both spectral error σₖ₊₁ and Frobenius error √∑σᵢ² at low rank k.',
        is3D: true,
        controls: [
          { id: 'decay', label: 'Singular Decay Rate γ', min: 0.3, max: 1.5, step: 0.1, defaultValue: 0.7 },
          { id: 'k', label: 'Kept Rank k', min: 1, max: 4, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: 'Diffusion Cross-Attention Pruning Error Bound Certification',
        problemStatement:
          'A U-Net cross-attention projection $A \\in \\mathbb{R}^{4 \\times 5}$ has singular values $\\sigma = [80, 40, 24, 10]$. Truncate to rank $k = 2$ ($A_2$). Calculate both the exact Spectral error $\\|A - A_2\\|_2 = \\sigma_3$ and exact Frobenius error $\\|A - A_2\\|_F = \\sqrt{\\sigma_3^2 + \\sigma_4^2}$, plus the retained energy ratio $\\eta_2$, and verify against residual entries $A - A_2$.',
        matrices: [
          {
            id: 'd7t3-mat-A',
            symbol: 'A',
            label: 'Diffusion Cross-Attention Matrix',
            rowLabels: ['Head 1', 'Head 2', 'Head 3', 'Head 4'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [13.8112, 20.3584, -4.448, 5.736, -15.648],
              [40.9984, -39.2512, 8.864, 10.152, 5.664],
              [12.4288, 19.3216, 4.448, -5.736, -17.952],
              [31.3216, -46.5088, -8.864, -10.152, -10.464],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd7t3-A',
          },
        ],
        givenValuesRich:
          'Singular spectrum {{d7t3-sig|σ = [80, 40, 24, 10]|Formula-Defined}}; kept rank {{d7t3-k|k = 2|User-Defined}}; rank-2 reconstruction rows {{d7t3-a2|A₂[0] = [13.12, 19.84, 0, 0, -16.8], A₂[1] = [36.16, -42.88, 0, 0, -2.4]|Formula-Defined}}.',
        steps: [
          {
            id: 'd7t3-s1',
            title: 'Evaluate Exact Spectral 2-Norm Error ||A - A₂||₂ = σ₃',
            formulaRich: 'By Eckart-Young, $\\|A - A_2\\|_2 = \\sigma_{2+1} = \\sigma_3$.',
            arithmeticRich:
              'σ₃ = 24.0000 (achieved directly along u₃, v₃: (A - A₂)v₃ = 24 u₃, so ||(A - A₂)v₃||₂ = 24.0).',
            resultId: 'd7t3-res-spec',
            resultDisplay: '||A - A₂||₂ = σ₃ = 24.0000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t3-s2',
            title: 'Evaluate Exact Frobenius Error ||A - A₂||F = √(σ₃² + σ₄²)',
            formulaRich: 'Compute square root of the sum of squared discarded singular values.',
            arithmeticRich:
              'σ₃² + σ₄² = 24² + 10² = 576 + 100 = 676.00 → √676 = 26.0000 exactly!',
            resultId: 'd7t3-res-frob',
            resultDisplay: '||A - A₂||_F = 26.0000 (Exact Integer!)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd7t3-s3',
            title: 'Compute Retained Energy Ratio η₂ = (σ₁² + σ₂²) / ||A||F²',
            formulaRich: 'Compare kept squared energy against total $\\sum_{i=1}^4 \\sigma_i^2$.',
            arithmeticRich:
              'Kept = 80² + 40² = 6,400 + 1,600 = 8,000 | Total ||A||_F² = 8,000 + 676 = 8,676 → η₂ = 8,000 / 8,676 = 0.922084 (92.208% energy retained).',
            resultId: 'd7t3-res-eta',
            resultDisplay: 'η₂ = 92.208% Energy Retained',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Rank-2 pruning guarantees worst-case operator drift {{d7t3-res-spec|σ₃ = 24.0|Formula-Defined}}, exact Pythagorean Frobenius error {{d7t3-res-frob|26.0|Formula-Defined}}, and {{d7t3-res-eta|92.208%|Formula-Defined}} variance preservation.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [13.8112,  20.3584, -4.448,   5.736, -15.648],
    [40.9984, -39.2512,  8.864,  10.152,   5.664],
    [12.4288,  19.3216,  4.448,  -5.736, -17.952],
    [31.3216, -46.5088, -8.864, -10.152, -10.464]
], dtype=np.float64)

U, S, Vt = np.linalg.svd(A, full_matrices=False)
A2 = U[:, :2] @ np.diag(S[:2]) @ Vt[:2, :]
diff = A - A2

print("Spectral error ||A - A2||_2:", round(float(np.linalg.norm(diff, 2)), 4), "== sigma_3:", round(S[2], 4))
print("Frobenius error ||A - A2||_F:", round(float(np.linalg.norm(diff, 'fro')), 4))
print("Retained energy %:", round(float(np.sum(S[:2]**2) / np.sum(S**2) * 100), 3))`,
      pythonExpectedOutput: `Spectral error ||A - A2||_2: 24.0 == sigma_3: 24.0
Frobenius error ||A - A2||_F: 26.0
Retained energy %: 92.208`,
      recap: [
        'Spectral truncation error is strictly $\\|A - A_k\\|_2 = \\sigma_{k+1}$.',
        'Frobenius truncation error is $\\|A - A_k\\|_F = \\sqrt{\\sum_{i>k} \\sigma_i^2}$ (here $24$-$10$-$26$ Pythagorean triple!).',
      ],
      traceEdges: [
        { from: 'd7t3-sig', to: 'd7t3-res-spec' },
        { from: 'd7t3-k', to: 'd7t3-res-spec' },
        { from: 'd7t3-sig', to: 'd7t3-res-frob' },
        { from: 'd7t3-res-frob', to: 'd7t3-res-eta' },
        { from: 'd7t3-A-r0c0', to: 'd7t3-res-eta' },
      ],
    },
    {
      id: 'd7t4',
      dayNumber: 7,
      topicNumber: 4,
      title: 'LoRA (W = W₀ + (α/r)BA) Low-Rank Fine-Tuning & 99.6% Parameter Reduction in LLMs',
      subtitle: 'Freezing Massive Pre-Trained Weights While Training Tiny Rank-r Adapter Factors',
      definition:
        'Low-Rank Adaptation (LoRA) freezes a pre-trained weight matrix $W_0 \\in \\mathbb{R}^{d \\times k}$ and parameterizes its fine-tuning update as a low-rank product $\\Delta W = \\frac{\\alpha}{r} B A$, where $B \\in \\mathbb{R}^{d \\times r}$, $A \\in \\mathbb{R}^{r \\times k}$ ($r \\ll \\min(d, k)$), and $\\alpha$ is a constant scaling factor: $W = W_0 + \\frac{\\alpha}{r} B A$.',
      roleInML:
        'Aghajanyan et al. & Hu et al. showed LLM task adaptations have tiny intrinsic rank ($r = 4$ to $16$). For a $4096 \\times 4096$ attention layer ($16.78\\text{M}$ params), rank $r = 8$ uses only $2 \\times 8 \\times 4096 = 65,536$ trainable weights—a $99.61\\%$ parameter reduction with zero inference latency once merged!',
      mathWorking: {
        mainFormulaLatex:
          'z = W_0 x + \\frac{\\alpha}{r} B (A x) + b, \\qquad \\text{Param Ratio} = \\frac{r(d + k)}{d \\cdot k}',
        clickableTerms: [
          { id: 'd7t4-term-w0', latex: 'W_0', label: 'Frozen Base Weight' },
          { id: 'd7t4-term-scale', latex: '\\frac{\\alpha}{r}', label: 'LoRA Scaling Factor' },
          { id: 'd7t4-term-ba', latex: 'BA', label: 'Trainable Rank-r Update' },
        ],
        explanationSteps: [
          'Keep pre-trained {{d7t4-term-w0|W₀|User-Defined}} completely frozen (no optimizer states or gradients stored).',
          'Route input $x$ through bottleneck {{d7t4-term-ba|BA|Formula-Defined}} ($A$ projects $k \\to r$, $B$ projects $r \\to d$) and scale by {{d7t4-term-scale|α/r|Constant}}.',
          'Train $B$, $A$, and bias $b$ via gradient descent; at deployment merge $W_{merged} = W_0 + \\frac{\\alpha}{r}BA$.',
        ],
      },
      visual: {
        kind: 'd7t4_lora_manifold_3d',
        title: '3D LoRA Parameter Compression & Adapter Update Surface',
        caption:
          'Vary LoRA rank r and scaling α to see how trainable parameter fraction drops 99.6% while low-rank update (α/r)BA steers outputs.',
        is3D: true,
        controls: [
          { id: 'rank', label: 'LoRA Rank r', min: 1, max: 32, step: 1, defaultValue: 8 },
          { id: 'alpha', label: 'LoRA Alpha α', min: 4, max: 64, step: 4, defaultValue: 16 },
        ],
      },
      example: {
        scenarioTitle: '99.6% LLM Scaling Benchmark & 4-Epoch Rank-1 LoRA Fine-Tuning Walkthrough',
        problemStatement:
          'First certify why rank $r = 8$ on a $4096 \\times 4096$ LLaMA-3 projection achieves $99.61\\%$ parameter reduction. Then fine-tune a frozen $4 \\times 5$ matrix $W_0$ with LoRA rank $r = 1$, scaling $\\alpha = 2$ ($\\alpha/r = 2.0$), adapter weights $B = [0.5, -0.4, 0.3, 0.2]^T$, $A = [0.4, -0.2, 0.5, 0.1, -0.3]$, bias $b = 0.25$, input $x = [1, -1, 0.5, 2, -0.5]^T$, target $y = [2.0, -1.0, 1.5, 0.5]^T$, and learning rate $\\eta = 0.05$ over 4 full Epochs.',
        matrices: [
          {
            id: 'd7t4-mat-W0',
            symbol: 'W₀',
            label: 'Frozen Pre-Trained Base Weight Matrix',
            rowLabels: ['Out 1', 'Out 2', 'Out 3', 'Out 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.2, -0.8, 0.5, 1.4, -1.1],
              [-0.6, 1.5, -0.9, 0.3, 0.7],
              [0.9, -0.4, 1.3, -1.2, 0.2],
              [-1.5, 0.8, -0.3, 1.1, 0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd7t4-W0',
          },
        ],
        weightLayers: [
          {
            layerName: 'Trainable LoRA Rank-1 Factor B (4 weights) + Residual Bias b',
            weights: [
              { id: 'd7t4-B1', symbol: 'B₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd7t4-B2', symbol: 'B₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd7t4-B3', symbol: 'B₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd7t4-B4', symbol: 'B₄', value: 0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd7t4-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
          {
            layerName: 'Trainable LoRA Projection Factor A (5 weights) + Output Head Bias Anchor',
            weights: [
              { id: 'd7t4-A1', symbol: 'A₁', value: 0.4, tag: 'User-Defined' },
              { id: 'd7t4-A2', symbol: 'A₂', value: -0.2, tag: 'User-Defined' },
              { id: 'd7t4-A3', symbol: 'A₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd7t4-A4', symbol: 'A₄', value: 0.1, tag: 'User-Defined' },
              { id: 'd7t4-A5', symbol: 'A₅', value: -0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd7t4-alpha', symbol: 'α/r', value: 2.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Input {{d7t4-x|x = [1.0, -1.0, 0.5, 2.0, -0.5]ᵀ|User-Defined}}; target {{d7t4-y|y = [2.0, -1.0, 1.5, 0.5]ᵀ|User-Defined}}; learning rate {{d7t4-lr|η = 0.05|User-Defined}}; frozen pass {{d7t4-W0x|W₀x = [5.60, -2.30, -0.55, -0.55]ᵀ|Formula-Defined}}.',
        steps: [
          {
            id: 'd7t4-s0',
            title: 'Verify 99.61% Parameter Reduction on 4096×4096 LLM Layer (r = 8)',
            formulaRich: 'Compare $r(d+k)$ against $d \\cdot k$ for $d = k = 4096, r = 8$.',
            arithmeticRich:
              'Full params = 4096 × 4096 = 16,777,216 | LoRA params = 8 × (4096 + 4096) = 65,536 | Fraction = 65,536 / 16,777,216 = 0.00390625 (0.391%) → Reduction = 100% - 0.391% = 99.609%.',
            resultId: 'd7t4-res-pct',
            resultDisplay: '99.61% Parameter Reduction (65,536 vs 16.78M)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Pass, MSE Loss & Rank-1 Gradient Update',
            rewrittenFormulaLatex:
              's = A x, \\; z = W_0 x + \\frac{\\alpha}{r} B s + b, \\; L = \\frac{1}{2}\\|z - y\\|_2^2, \\; \\nabla_B L = (z-y)\\frac{\\alpha}{r} s, \\; \\nabla_A L = \\frac{\\alpha}{r}((z-y)^T B) x^T, \\; \\theta \\leftarrow \\theta - \\eta \\nabla_\\theta L',
            steps: [
              {
                id: 'd7t4-e1-s1',
                title: 'Forward Pass & Loss L₁',
                formulaRich: 'Compute scalar bottleneck $s = Ax$, output $z$, error $e = z - y$, and loss $L$.',
                arithmeticRich:
                  's = 0.4(1) - 0.2(-1) + 0.5(0.5) + 0.1(2) - 0.3(-0.5) = 0.40+0.20+0.25+0.20+0.15 = 1.20 | z = [5.60, -2.30, -0.55, -0.55] + 2.0(1.20)[0.5, -0.4, 0.3, 0.2] + 0.25 = [7.0500, -3.0100, 0.4200, 0.1800] | e = z - y = [5.0500, -2.0100, -1.0800, -0.3200] → L₁ = 0.5(25.5025+4.0401+1.1664+0.1024) = 15.4057.',
                resultId: 'd7t4-res-e1L',
                resultDisplay: 'L₁ = 15.4057',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd7t4-e1-s2',
                title: 'Backprop Gradients & SGD Update',
                formulaRich: 'Compute $\\nabla_B L, \\nabla_A L, \\nabla_b L$ and step with $\\eta = 0.05$.',
                arithmeticRich:
                  '∇B = 2.4[5.05, -2.01, -1.08, -0.32] = [12.1200, -4.8240, -2.5920, -0.7680] | dL/ds = 2.0(5.05(0.5)-2.01(-0.4)-1.08(0.3)-0.32(0.2)) = 2.0(2.9410) = 5.8820 → ∇A = 5.8820[1,-1,0.5,2,-0.5] = [5.8820,-5.8820,2.9410,11.7640,-2.9410] | ∇b = 5.05-2.01-1.08-0.32 = 1.6400. Update: B₁=[-0.1060, -0.1588, 0.4296, 0.2384], A₁=[0.1059, 0.0941, 0.3529, -0.4882, -0.1529], b₁=0.1680.',
                resultId: 'd7t4-res-e1u',
                resultDisplay: 'b₁ = 0.1680, B₁[0] = -0.1060',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Pass, MSE Loss & Rank-1 Gradient Update',
            rewrittenFormulaLatex:
              's = A x, \\; z = W_0 x + \\frac{\\alpha}{r} B s + b, \\; L = \\frac{1}{2}\\|z - y\\|_2^2, \\; \\nabla_B L = (z-y)\\frac{\\alpha}{r} s, \\; \\nabla_A L = \\frac{\\alpha}{r}((z-y)^T B) x^T, \\; \\theta \\leftarrow \\theta - \\eta \\nabla_\\theta L',
            steps: [
              {
                id: 'd7t4-e2-s1',
                title: 'Forward Pass & Loss L₂',
                formulaRich: 'Recompute $s, z, e, L$ using updated $(B_1, A_1, b_1)$.',
                arithmeticRich:
                  's = 0.1059(1)+0.0941(-1)+0.3529(0.5)-0.4882(2)-0.1529(-0.5) = -0.7117 | z = [5.9189, -1.9060, -0.9934, -0.7213] | e = [3.9189, -0.9060, -2.4934, -1.2213] → L₂ = 0.5(15.3578+0.8208+6.2170+1.4916) = 11.9436.',
                resultId: 'd7t4-res-e2L',
                resultDisplay: 'L₂ = 11.9436',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd7t4-e2-s2',
                title: 'Backprop Gradients & SGD Update',
                formulaRich: 'Compute gradients and update $(B_2, A_2, b_2)$ with $\\eta = 0.05$.',
                arithmeticRich:
                  '∇B = 2(-0.7117)e = [-5.5777, 1.2895, 3.5489, 1.7383] | ∇A = [-3.2678, 3.2678, -1.6339, -6.5355, 1.6339] | ∇b = -0.7019. Update: B₂=[0.1729, -0.2233, 0.2522, 0.1515], A₂=[0.2693, -0.0693, 0.4346, -0.1614, -0.2346], b₂=0.2031.',
                resultId: 'd7t4-res-e2u',
                resultDisplay: 'b₂ = 0.2031, B₂[0] = 0.1729',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Pass, MSE Loss & Rank-1 Gradient Update',
            rewrittenFormulaLatex:
              's = A x, \\; z = W_0 x + \\frac{\\alpha}{r} B s + b, \\; L = \\frac{1}{2}\\|z - y\\|_2^2, \\; \\nabla_B L = (z-y)\\frac{\\alpha}{r} s, \\; \\nabla_A L = \\frac{\\alpha}{r}((z-y)^T B) x^T, \\; \\theta \\leftarrow \\theta - \\eta \\nabla_\\theta L',
            steps: [
              {
                id: 'd7t4-e3-s1',
                title: 'Forward Pass & Loss L₃',
                formulaRich: 'Evaluate $s, z, e, L$ using $(B_2, A_2, b_2)$.',
                arithmeticRich:
                  's = 0.3504 | z = [5.9242, -2.2534, -0.1702, -0.2408] | e = [3.9242, -1.2534, -1.6702, -0.7408] → L₃ = 10.1545.',
                resultId: 'd7t4-res-e3L',
                resultDisplay: 'L₃ = 10.1545',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd7t4-e3-s2',
                title: 'Backprop Gradients & SGD Update',
                formulaRich: 'Compute gradients and update $(B_3, A_3, b_3)$.',
                arithmeticRich:
                  '∇B = [2.7499, -0.8783, -1.1704, -0.5191] | ∇A = [0.8499, -0.8499, 0.4249, 1.6997, -0.4249] | ∇b = 0.2599. Update: B₃=[0.0354, -0.1794, 0.3107, 0.1774], A₃=[0.2268, -0.0268, 0.4134, -0.2464, -0.2134], b₃=0.1901.',
                resultId: 'd7t4-res-e3u',
                resultDisplay: 'b₃ = 0.1901, B₃[0] = 0.0354',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Pass, MSE Loss & Final Rank-1 Merge Verification',
            rewrittenFormulaLatex:
              's = A x, \\; z = W_0 x + \\frac{\\alpha}{r} B s + b, \\; L = \\frac{1}{2}\\|z - y\\|_2^2, \\; \\nabla_B L = (z-y)\\frac{\\alpha}{r} s, \\; \\nabla_A L = \\frac{\\alpha}{r}((z-y)^T B) x^T, \\; \\theta \\leftarrow \\theta - \\eta \\nabla_\\theta L',
            steps: [
              {
                id: 'd7t4-e4-s1',
                title: 'Forward Pass & Converged Loss L₄',
                formulaRich: 'Evaluate $s, z, e, L$ using $(B_3, A_3, b_3)$.',
                arithmeticRich:
                  's = 0.0742 | z = [5.7953, -2.1365, -0.3138, -0.3336] | e = [3.7953, -1.1365, -1.8138, -0.8336] → L₄ = 9.8406 (down 36.1% from L₁ = 15.4057!).',
                resultId: 'd7t4-res-e4L',
                resultDisplay: 'L₄ = 9.8406 (Monotonic Decay)',
                resultTag: 'Formula-Defined',
              },
              {
                id: 'd7t4-e4-s2',
                title: 'Epoch 4 Gradient Step → Final Adapter (B₄, A₄, b₄)',
                formulaRich: 'Update LoRA factors after Epoch 4.',
                arithmeticRich:
                  '∇B = [0.5630, -0.1686, -0.2691, -0.1236] | ∇A = [-0.7465, 0.7465, -0.3732, -1.4930, 0.3732] | ∇b = 0.0114 → B₄=[0.0072, -0.1709, 0.3241, 0.1836], A₄=[0.2641, -0.0641, 0.4321, -0.1718, -0.2321], b₄=0.1895.',
                resultId: 'd7t4-res-e4u',
                resultDisplay: 'b₄ = 0.1895, Loss 15.41 → 9.84',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'LoRA slashes trainable LLM parameters by {{d7t4-res-pct|99.61%|Formula-Defined}} while smoothly driving loss down from {{d7t4-res-e1L|15.4057|Formula-Defined}} to {{d7t4-res-e4L|9.8406|Formula-Defined}} over 4 epochs without ever modifying frozen $W_0$.',
      },
      pythonCode: `import numpy as np

W0 = np.array([
    [ 1.2, -0.8,  0.5,  1.4, -1.1],
    [-0.6,  1.5, -0.9,  0.3,  0.7],
    [ 0.9, -0.4,  1.3, -1.2,  0.2],
    [-1.5,  0.8, -0.3,  1.1,  0.6]
], dtype=np.float64)
B = np.array([0.5, -0.4, 0.3, 0.2])
A = np.array([0.4, -0.2, 0.5, 0.1, -0.3])
b = 0.25
x = np.array([1.0, -1.0, 0.5, 2.0, -0.5])
y = np.array([2.0, -1.0, 1.5, 0.5])
scale, lr = 2.0, 0.05

for ep in range(1, 5):
    s = float(A @ x)
    z = (W0 @ x) + scale * B * s + b
    err = z - y
    loss = 0.5 * float(np.dot(err, err))
    gB = err * scale * s
    gA = scale * float(err @ B) * x
    gb = float(np.sum(err))
    print(f"Epoch {ep}: Loss={loss:.4f}, b={b:.4f}")
    B -= lr * gB
    A -= lr * gA
    b -= lr * gb`,
      pythonExpectedOutput: `Epoch 1: Loss=15.4057, b=0.2500
Epoch 2: Loss=11.9436, b=0.1680
Epoch 3: Loss=10.1545, b=0.2031
Epoch 4: Loss=9.8406, b=0.1901`,
      recap: [
        'LoRA freezes $W_0$ and learns low-rank update $\\Delta W = (\\alpha/r) B A$, cutting LLM fine-tuning params by $99.6\\%$.',
        'At inference time, $W = W_0 + (\\alpha/r) B A$ merges cleanly with zero extra latency.',
      ],
      traceEdges: [
        { from: 'd7t4-W0-r0c0', to: 'd7t4-W0x' },
        { from: 'd7t4-B1', to: 'd7t4-res-e1L' },
        { from: 'd7t4-A1', to: 'd7t4-res-e1L' },
        { from: 'd7t4-b', to: 'd7t4-res-e1L' },
        { from: 'd7t4-res-e1L', to: 'd7t4-res-e1u' },
        { from: 'd7t4-res-e1u', to: 'd7t4-res-e2L' },
        { from: 'd7t4-res-e2L', to: 'd7t4-res-e3L' },
        { from: 'd7t4-res-e3L', to: 'd7t4-res-e4L' },
        { from: 'd7t4-res-e4L', to: 'd7t4-res-e4u' },
      ],
    },
  ],
};
