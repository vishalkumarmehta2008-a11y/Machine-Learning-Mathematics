import type { DayModule } from '../types/notes';

export const day13Module: DayModule = {
  dayNumber: 13,
  title: 'Tensor Algebra & Einstein Summation (Einsum)',
  shortLabel: 'Tensors & Einsum',
  mlApplication: 'Clean, Bug-Free Batched Tensor Operations in PyTorch & JAX',
  topics: [
    {
      id: 'd13t1',
      dayNumber: 13,
      topicNumber: 1,
      title: 'Tensor Orders (0D Scalar, 1D Vector, 2D Matrix, 3D/4D+ Arrays) & Outer Products',
      subtitle: 'Generalizing Numbers, Vectors, and Matrices into Multi-Indexed High-Dimensional Arrays',
      definition:
        'A Tensor order (rank in physics) counts how many indices are needed to address a single number: Order-0 scalar $s \\in \\mathbb{R}$, Order-1 vector $a \\in \\mathbb{R}^{I}$, Order-2 matrix $M \\in \\mathbb{R}^{I \\times J}$, and Order-3 tensor $\\mathcal{T} \\in \\mathbb{R}^{I \\times J \\times K}$. The outer product $(a \\otimes b \\otimes c)_{ijk} = a_i b_j c_k$ constructs higher-order rank-1 tensors directly from 1D vectors.',
      roleInML:
        'Deep learning batches live in 3D/4D/5D tensors: LLM hidden states `[batch, seq_len, d_model]`, attention activations `[batch, heads, seq_q, d_k]`, and CNN feature maps `[N, C, H, W]`. Outer products power Transformer rotary/positional interactions, bilinear pooling, and low-rank tensor factorization (CP / Tucker).',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{T}_{ijk} = (a \\otimes b \\otimes c)_{ijk} = a_i \\cdot b_j \\cdot c_k, \\qquad \\text{Order}(a \\otimes b \\otimes c) = 1 + 1 + 1 = 3',
        clickableTerms: [
          { id: 'd13t1-term-outer', latex: 'a_i b_j', label: '2D Outer Slice' },
          { id: 'd13t1-term-3d', latex: '\\mathcal{T}_{ijk} = a_i b_j c_k', label: '3D Tensor Entry' },
          { id: 'd13t1-term-proj', latex: '\\sum_{i,j} M_{ij} \\mathcal{T}_{ijk}', label: 'Tensor Slice Contraction' },
        ],
        explanationSteps: [
          'Take Order-1 vectors $a \\in \\mathbb{R}^4$ and $b \\in \\mathbb{R}^5$ to form the Order-2 matrix slice {{d13t1-term-outer|aᵢ bⱼ|Formula-Defined}} of shape $4 \\times 5$.',
          'Multiply every $(i, j)$ entry by Order-1 temporal vector $c_k$ to lift into the Order-3 tensor {{d13t1-term-3d|T_ijk = aᵢ bⱼ c_k|Formula-Defined}} of shape $4 \\times 5 \\times 3$.',
          'Contract against an Order-2 filter matrix $M \\in \\mathbb{R}^{4 \\times 5}$ via {{d13t1-term-proj|∑ M_ij T_ijk|Formula-Defined}} to collapse back down to an Order-1 vector in $\\mathbb{R}^3$.',
        ],
      },
      visual: {
        kind: 'd13t1_tensor_outer_3d',
        title: '3D Rank-1 Tensor Slice T[:, :, k] = c_k · (a ⊗ b) Surface Across Mode k',
        caption:
          'Adjust scalar mode multiplier c_k (along k = 1, 2, 3) to inspect how an Order-3 outer-product tensor scales each 4×5 matrix slice.',
        is3D: true,
        controls: [
          { id: 'ck', label: 'Slice Weight c_k', min: -2.0, max: 3.0, step: 0.25, defaultValue: 2.5 },
        ],
      },
      example: {
        scenarioTitle: 'Order-3 Sensor-Feature-Time Tensor Construction & Filter Contraction',
        problemStatement:
          'Construct an Order-3 rank-1 tensor $\\mathcal{T} = a \\otimes b \\otimes c \\in \\mathbb{R}^{4 \\times 5 \\times 3}$ from $a = [2.0, -1.0, 3.0, 0.5]^T$, $b = [1.5, -2.0, 0.4, 1.2, -0.5]^T$, and $c = [1.2, -0.8, 2.5]^T$. Evaluate its 2D outer slice Row 0 $(a_0 b^T)$, compute exact 3D entry $\\mathcal{T}_{0,1,2}$, and contract $\\mathcal{T}$ with a unique $4 \\times 5$ spatial filter matrix $M$ via `einsum("ij,i,j,k->k", M, a, b, c)`.',
        matrices: [
          {
            id: 'd13t1-mat-M',
            symbol: 'M',
            label: 'Spatial Filter Tensor Mask (4×5)',
            rowLabels: ['Axis 1', 'Axis 2', 'Axis 3', 'Axis 4'],
            colLabels: ['f₁', 'f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [1.1, -0.4, 2.2, 0.7, -1.5],
              [0.8, 1.6, -0.9, 2.4, 0.3],
              [-1.2, 2.1, 0.6, -0.5, 1.9],
              [1.4, -1.8, 2.5, 0.2, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd13t1-M',
          },
        ],
        givenValuesRich:
          'Mode vectors {{d13t1-a|a = [2.0, -1.0, 3.0, 0.5]ᵀ|User-Defined}}, {{d13t1-b|b = [1.5, -2.0, 0.4, 1.2, -0.5]ᵀ|User-Defined}}, and temporal weights {{d13t1-c|c = [1.2, -0.8, 2.5]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd13t1-s1',
            title: 'Compute Order-2 Outer Product Slice A₀ = a ⊗ b (Row 0)',
            formulaRich: 'Multiply scalar $a_0 = 2.0$ across all 5 entries of vector $b$.',
            arithmeticRich:
              'Row 0 of (a ⊗ b): 2.0 × [1.5, -2.0, 0.4, 1.2, -0.5] = [3.0, -4.0, 0.8, 2.4, -1.0] | Full 2D order check: 4 × 5 = 20 tensor entries.',
            resultId: 'd13t1-res-outer',
            resultDisplay: '(a ⊗ b)[0] = [3.0, -4.0, 0.8, 2.4, -1.0]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd13t1-s2',
            title: 'Evaluate Exact Order-3 Tensor Entry T₀,₁,₂',
            formulaRich: 'Multiply mode coordinates $a_0$, $b_1$, and $c_2$.',
            arithmeticRich:
              'T₀,₁,₂ = a₀ × b₁ × c₂ = (2.0) × (-2.0) × (2.5) = -4.0 × 2.5 = -10.0000.',
            resultId: 'd13t1-res-entry',
            resultDisplay: 'T₀,₁,₂ = -10.0000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd13t1-s3',
            title: 'Contract M (4×5) Against T = a ⊗ b ⊗ c Into Order-1 Output y ∈ ℝ³',
            formulaRich: 'Evaluate $s = \\sum_{i,j} M_{ij} a_i b_j = a^T M b$, then scale $y_k = s \\cdot c_k$.',
            arithmeticRich:
              'Row 0: 2.0 × (1.1×1.5 + (-0.4)×(-2.0) + 2.2×0.4 + 0.7×1.2 + (-1.5)×(-0.5)) = 2.0 × (1.65 + 0.80 + 0.88 + 0.84 + 0.75) = 2.0 × 4.92 = 9.840 | Row 1: (-1.0) × (1.2 - 3.2 - 0.36 + 2.88 - 0.15) = -0.370 | Row 2: 3.0 × (-1.8 - 4.2 + 0.24 - 0.60 - 0.95) = 3.0 × (-7.31) = -21.930 | Row 3: 0.5 × (2.1 + 3.6 + 1.0 + 0.24 + 0.35) = 0.5 × 7.29 = 3.645 | Scalar s = 9.840 - 0.370 - 21.930 + 3.645 = -8.815 | y = -8.815 × [1.2, -0.8, 2.5] = [-10.5780, 7.0520, -22.0375].',
            resultId: 'd13t1-res-proj',
            resultDisplay: 'y = [-10.5780, 7.0520, -22.0375]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Building Order-3 tensor {{d13t1-res-entry|T₀,₁,₂ = -10.0|Formula-Defined}} via {{d13t1-res-outer|a ⊗ b|Formula-Defined}} and contracting over $(i, j)$ outputs Order-1 vector {{d13t1-res-proj|y = [-10.578, 7.052, -22.038]ᵀ|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [ 1.1, -0.4,  2.2,  0.7, -1.5],
    [ 0.8,  1.6, -0.9,  2.4,  0.3],
    [-1.2,  2.1,  0.6, -0.5,  1.9],
    [ 1.4, -1.8,  2.5,  0.2, -0.7]
], dtype=np.float64)
a = np.array([2.0, -1.0, 3.0, 0.5])
b = np.array([1.5, -2.0, 0.4, 1.2, -0.5])
c = np.array([1.2, -0.8, 2.5])

T = np.einsum('i,j,k->ijk', a, b, c)
y = np.einsum('ij,ijk->k', M, T)
print("T shape:", T.shape, "T[0,1,2]:", T[0, 1, 2])
print("Contracted y:", np.round(y, 4))`,
      pythonExpectedOutput: `T shape: (4, 5, 3) T[0,1,2]: -10.0
Contracted y: [-10.578    7.052  -22.0375]`,
      recap: [
        'Tensor order equals the count of independent array indices (0D scalar, 1D vector, 2D matrix, 3D+ tensor).',
        'Outer products lift lower-order vectors into higher-order rank-1 structures, while contractions reduce tensor order.',
      ],
      traceEdges: [
        { from: 'd13t1-a', to: 'd13t1-res-outer' },
        { from: 'd13t1-b', to: 'd13t1-res-outer' },
        { from: 'd13t1-c', to: 'd13t1-res-entry' },
        { from: 'd13t1-res-outer', to: 'd13t1-res-entry' },
        { from: 'd13t1-M-r0c0', to: 'd13t1-res-proj' },
        { from: 'd13t1-res-entry', to: 'd13t1-res-proj' },
      ],
    },
    {
      id: 'd13t2',
      dayNumber: 13,
      topicNumber: 2,
      title: 'Tensor Contraction Over Repeated Shared Indices (Trace & Matrix Multiplication)',
      subtitle: 'Summing Over Paired Axis Indices to Collapse Intermediate Dimensions cleanly',
      definition:
        'Tensor contraction pairs two shared indices of equal dimension and sums over them, dropping the combined order by 2. Matrix multiplication $C_{ij} = \\sum_k A_{ik} B_{kj}$ contracts index $k$ across two Order-2 tensors; Trace $\\text{Tr}(G) = \\sum_i G_{ii}$ self-contracts row and column indices of one Order-2 matrix into an Order-0 scalar.',
      roleInML:
        'Every dense feed-forward projection, batched KV-cache dot product, Gram Frobenius norm $\\|A\\|_F^2 = \\text{Tr}(A^T A)$, and LoRA delta reconstruction $BA$ is a tensor contraction over shared feature axes.',
      mathWorking: {
        mainFormulaLatex:
          'C_{ij} = \\sum_{k=1}^{5} A_{ik} W_{kj}, \\qquad \\operatorname{Tr}(A A^T) = \\sum_{i=1}^{4} \\sum_{k=1}^{5} A_{ik}^2 = \\|A\\|_F^2',
        clickableTerms: [
          { id: 'd13t2-term-mat', latex: '\\sum_k A_{ik} W_{kj}', label: 'Axis-k Contraction' },
          { id: 'd13t2-term-tr', latex: '\\operatorname{Tr}(A A^T)', label: 'Self-Trace Contraction' },
        ],
        explanationSteps: [
          'Pair inner feature dimension $k \\in \\{1..5\\}$ of $A \\in \\mathbb{R}^{4 \\times 5}$ and weights $W \\in \\mathbb{R}^{5 \\times 2}$ via {{d13t2-term-mat|∑ A_ik W_kj|Formula-Defined}} to yield $C \\in \\mathbb{R}^{4 \\times 2}$.',
          'Self-contract all matching row-column entries via {{d13t2-term-tr|Tr(AAᵀ)|Formula-Defined}} (`einsum("ik,ik->", A, A)`) to compute exact total energy $\\|A\\|_F^2$.',
        ],
      },
      visual: {
        kind: 'd13t2_tensor_contraction_3d',
        title: '3D Tensor Contraction Reduction: Shared-Index Slice Contributions A_ik W_kj',
        caption:
          'Slide shared index k (1 to 5) to view individual outer contributions added during matrix multiplication C = AW.',
        is3D: true,
        controls: [
          { id: 'kSlice', label: 'Accumulated Modes k', min: 1, max: 5, step: 1, defaultValue: 5 },
        ],
      },
      example: {
        scenarioTitle: 'Batched Projection C = AW & Trace Energy Contraction Tr(AAᵀ)',
        problemStatement:
          'Contract a $4 \\times 5$ hidden activation tensor $A$ against a 2-neuron projection layer $W = [w_1, w_2] \\in \\mathbb{R}^{5 \\times 2}$ (plus bias $b = 0.75$) over shared dimension $k=5$ (`einsum("ik,kj->ij")`). Then compute $\\text{Tr}(A A^T)$ via `einsum("ik,ik->", A, A)`.',
        matrices: [
          {
            id: 'd13t2-mat-A',
            symbol: 'A',
            label: 'Hidden Activation Tensor (4×5)',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['k₁', 'k₂', 'k₃', 'k₄', 'k₅'],
            values: [
              [1.2, -0.6, 2.3, 0.8, -1.4],
              [2.5, 1.1, -1.7, 0.4, 1.9],
              [-0.9, 2.7, 0.5, -2.1, 1.3],
              [1.6, -1.2, 3.1, 0.9, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd13t2-A',
          },
        ],
        weightLayers: [
          {
            layerName: 'Contraction Projection Matrix W = [w₁, w₂] & Bias Anchor',
            weights: [
              { id: 'd13t2-w11', symbol: 'w₁₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd13t2-w21', symbol: 'w₂₁', value: -1.0, tag: 'User-Defined' },
              { id: 'd13t2-w31', symbol: 'w₃₁', value: 2.0, tag: 'User-Defined' },
              { id: 'd13t2-w51', symbol: 'w₅₁', value: -1.5, tag: 'User-Defined' },
              { id: 'd13t2-w22', symbol: 'w₂₂', value: 1.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd13t2-b', symbol: 'b', value: 0.75, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Column vectors {{d13t2-W1|w₁ = [0.5, -1.0, 2.0, 0.5, -1.5]ᵀ|User-Defined}} and {{d13t2-W2|w₂ = [-0.4, 1.5, 0.2, -1.0, 0.8]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd13t2-s1',
            title: 'Contract Shared Index k=1..5: C = A W (4×2 Matrix Product)',
            formulaRich: 'Compute $C_{ij} = \\sum_{k=1}^5 A_{ik} W_{kj}$ across all 4 tokens.',
            arithmeticRich:
              'Row 1 · w₁ = 1.2(0.5) + (-0.6)(-1.0) + 2.3(2.0) + 0.8(0.5) + (-1.4)(-1.5) = 0.6 + 0.6 + 4.6 + 0.4 + 2.1 = 8.30 | Row 1 · w₂ = 1.2(-0.4) + (-0.6)(1.5) + 2.3(0.2) + 0.8(-1.0) + (-1.4)(0.8) = -0.48 - 0.90 + 0.46 - 0.80 - 1.12 = -2.84 | Row 2: [-5.90, 1.43] | Row 3: [-5.15, 7.65] | Row 4: [9.40, -3.12] | Shift first logit + bias b = 8.30 + 0.75 = 9.05.',
            resultId: 'd13t2-res-mat',
            resultDisplay: 'C[0] = [8.30, -2.84], C[3] = [9.40, -3.12]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd13t2-s2',
            title: 'Self-Contract Repeated Indices: Trace Tr(AAᵀ) = ∑ᵢ∑ₖ Aᵢₖ²',
            formulaRich: 'Compute diagonal entries $(AA^T)_{ii}$ and sum across all 4 rows.',
            arithmeticRich:
              '(AAᵀ)₀₀ = 1.2² + (-0.6)² + 2.3² + 0.8² + (-1.4)² = 1.44 + 0.36 + 5.29 + 0.64 + 1.96 = 9.69 | (AAᵀ)₁₁ = 6.25 + 1.21 + 2.89 + 0.16 + 3.61 = 14.12 | (AAᵀ)₂₂ = 0.81 + 7.29 + 0.25 + 4.41 + 1.69 = 14.45 | (AAᵀ)₃₃ = 2.56 + 1.44 + 9.61 + 0.81 + 0.25 = 14.67 → Tr(AAᵀ) = 9.69 + 14.12 + 14.45 + 14.67 = 52.93.',
            resultId: 'd13t2-res-tr',
            resultDisplay: 'Tr(AAᵀ) = 52.9300',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Index contraction collapses $k$ into {{d13t2-res-mat|C = AW ∈ ℝ⁴ˣ²|Formula-Defined}} and full double-index contraction yields scalar {{d13t2-res-tr|Tr(AAᵀ) = 52.93|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

A = np.array([
    [ 1.2, -0.6,  2.3,  0.8, -1.4],
    [ 2.5,  1.1, -1.7,  0.4,  1.9],
    [-0.9,  2.7,  0.5, -2.1,  1.3],
    [ 1.6, -1.2,  3.1,  0.9, -0.5]
], dtype=np.float64)
W = np.array([
    [ 0.5, -0.4],
    [-1.0,  1.5],
    [ 2.0,  0.2],
    [ 0.5, -1.0],
    [-1.5,  0.8]
], dtype=np.float64)

C = np.einsum('ik,kj->ij', A, W)
tr_AAT = np.einsum('ik,ik->', A, A)
print("Contracted C:\n", np.round(C, 4))
print("Trace(AA^T):", round(float(tr_AAT), 4))`,
      pythonExpectedOutput: `Contracted C:
 [[ 8.3  -2.84]
 [-5.9   1.43]
 [-5.15  7.65]
 [ 9.4  -3.12]]
Trace(AA^T): 52.93`,
      recap: [
        'Each repeated index in `einsum` pairs axes for inner-product summation.',
        'Trace is simply contraction of a matrix with itself (`ii->` or `ik,ik->`).',
      ],
      traceEdges: [
        { from: 'd13t2-A-r0c0', to: 'd13t2-res-mat' },
        { from: 'd13t2-A-r0c0', to: 'd13t2-res-tr' },
        { from: 'd13t2-W1', to: 'd13t2-res-mat' },
        { from: 'd13t2-W2', to: 'd13t2-res-mat' },
      ],
    },
    {
      id: 'd13t3',
      dayNumber: 13,
      topicNumber: 3,
      title: 'Einstein Summation Convention Rules (Implicit Summation & Free Indices)',
      subtitle: 'Reading & Writing Arbitrary Multi-Axis Tensor Equations Without Reshape Bugs',
      definition:
        'Einstein Summation (`einsum`) encodes any linear or multilinear operation with 3 strict rules: (1) Repeating a label letter across input operands implies summation over that axis (dummy/contracted index); (2) Any index appearing on the RHS `->` output stays preserved (free index), and output order dictates exact axis permutation; (3) Omitting all indices on the RHS (`->`) sums all elements into a scalar.',
      roleInML:
        'Manual `.permute()`, `.transpose()`, and `.reshape()` pipelines silently scramble dimensions in transformers and state-space models. `einsum` makes every tensor dimension contract explicit and self-documenting across PyTorch, NumPy, and JAX.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Bilinear Form: } s = u_i M_{ij} v_j \\; \\equiv \\; \\sum_{i=1}^4 \\sum_{j=1}^5 u_i M_{ij} v_j \\quad (\\texttt{"i,ij,j->"})',
        clickableTerms: [
          { id: 'd13t3-term-free', latex: 'i \\text{ Free Index}', label: 'Preserved Output Axis' },
          { id: 'd13t3-term-sum', latex: 'i, j \\text{ Contracted}', label: 'Implicit Summation' },
        ],
        explanationSteps: [
          'In `"i,ij->j"`, `j` is the {{d13t3-term-free|free index|Constant}} kept in the 5D output vector $y = u^T M$, while `i` is summed out.',
          'In `"i,ij,j->"`, BOTH `i` and `j` are {{d13t3-term-sum|contracted dummy indices|Constant}}, collapsing bilinear interaction $u^T M v$ into a scalar.',
        ],
      },
      visual: {
        kind: 'd13t3_einsum_index_3d',
        title: '3D Einsum Bilinear Contraction Surface s(u₀, v₁) = uᵀ M v',
        caption:
          'Vary weight u₀ to see how repeated contracted indices compress the 4×5 interaction grid M into a linear scalar plane.',
        is3D: true,
        controls: [
          { id: 'u0', label: 'Query Weight u₀', min: -2.0, max: 3.0, step: 0.5, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Bilinear Compatibility Scoring uᵀ M v via Implicit Einsum Rules',
        problemStatement:
          'Given a $4 \\times 5$ cross-modal metric matrix $M$, a 4D audio weight vector $u = [1.0, -0.5, 2.0, 0.5]^T$, and a 5D visual feature vector $v = [0.4, 1.2, -0.5, 1.0, -0.8]^T$, evaluate intermediate free-index contraction `einsum("i,ij->j", u, M)` ($y = u^T M$), then contract over remaining index `j` (`einsum("i,ij,j->", u, M, v)`) to verify $s = 0.18$.',
        matrices: [
          {
            id: 'd13t3-mat-M',
            symbol: 'M',
            label: 'Cross-Modal Bilinear Metric (4×5)',
            rowLabels: ['Audio 1', 'Audio 2', 'Audio 3', 'Audio 4'],
            colLabels: ['Vis 1', 'Vis 2', 'Vis 3', 'Vis 4', 'Vis 5'],
            values: [
              [2.1, -0.8, 1.5, -1.2, 0.9],
              [-1.4, 2.6, 0.7, 1.8, -0.3],
              [0.6, 1.1, -2.4, 0.5, 2.2],
              [1.9, -0.4, 0.3, 2.7, -1.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd13t3-M',
          },
        ],
        givenValuesRich:
          'Row selector {{d13t3-u|u = [1.0, -0.5, 2.0, 0.5]ᵀ|User-Defined}} and column feature {{d13t3-v|v = [0.4, 1.2, -0.5, 1.0, -0.8]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd13t3-s1',
            title: 'Apply Free-Index Rule ("i,ij->j"): Compute Vector y = uᵀM ∈ ℝ⁵',
            formulaRich: 'Sum over repeated index $i=1..4$ while keeping free index $j=1..5$.',
            arithmeticRich:
              'y₁ = 1.0(2.1) - 0.5(-1.4) + 2.0(0.6) + 0.5(1.9) = 2.1 + 0.7 + 1.2 + 0.95 = 4.95 | y₂ = 1.0(-0.8) - 0.5(2.6) + 2.0(1.1) + 0.5(-0.4) = -0.8 - 1.3 + 2.2 - 0.2 = -0.10 | y₃ = 1.0(1.5) - 0.5(0.7) + 2.0(-2.4) + 0.5(0.3) = 1.5 - 0.35 - 4.8 + 0.15 = -3.50 | y₄ = 1.0(-1.2) - 0.5(1.8) + 2.0(0.5) + 0.5(2.7) = -1.2 - 0.9 + 1.0 + 1.35 = 0.25 | y₅ = 1.0(0.9) - 0.5(-0.3) + 2.0(2.2) + 0.5(-1.7) = 0.9 + 0.15 + 4.4 - 0.85 = 4.60 → uᵀM = [4.95, -0.10, -3.50, 0.25, 4.60].',
            resultId: 'd13t3-res-y',
            resultDisplay: 'y = [4.95, -0.10, -3.50, 0.25, 4.60]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd13t3-s2',
            title: 'Contract Final Repeated Index ("j,j->"): Compute Bilinear Scalar s = uᵀMv',
            formulaRich: 'Sum $y_j v_j$ over $j=1..5$ leaving zero free indices.',
            arithmeticRich:
              's = 4.95(0.4) + (-0.10)(1.2) + (-3.50)(-0.5) + 0.25(1.0) + 4.60(-0.8) = 1.98 - 0.12 + 1.75 + 0.25 - 3.68 = 0.1800.',
            resultId: 'd13t3-res-s',
            resultDisplay: 's = uᵀMv = 0.1800',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Free index `j` produces {{d13t3-res-y|y = uᵀM|Formula-Defined}}, and full contraction `"i,ij,j->"` yields exact bilinear score {{d13t3-res-s|s = 0.1800|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [ 2.1, -0.8,  1.5, -1.2,  0.9],
    [-1.4,  2.6,  0.7,  1.8, -0.3],
    [ 0.6,  1.1, -2.4,  0.5,  2.2],
    [ 1.9, -0.4,  0.3,  2.7, -1.7]
], dtype=np.float64)
u = np.array([1.0, -0.5, 2.0, 0.5])
v = np.array([0.4, 1.2, -0.5, 1.0, -0.8])

y = np.einsum('i,ij->j', u, M)
s = np.einsum('i,ij,j->', u, M, v)
print("Free-index y = u^T M:", np.round(y, 4))
print("Full contraction u^T M v:", round(float(s), 4))`,
      pythonExpectedOutput: `Free-index y = u^T M: [ 4.95 -0.1  -3.5   0.25  4.6 ]
Full contraction u^T M v: 0.18`,
      recap: [
        'Dummy indices appear twice across inputs and get summed out automatically.',
        'Output letter ordering after `->` explicitly controls axis permutation without manual transposes.',
      ],
      traceEdges: [
        { from: 'd13t3-M-r0c0', to: 'd13t3-res-y' },
        { from: 'd13t3-u', to: 'd13t3-res-y' },
        { from: 'd13t3-v', to: 'd13t3-res-s' },
        { from: 'd13t3-res-y', to: 'd13t3-res-s' },
      ],
    },
    {
      id: 'd13t4',
      dayNumber: 13,
      topicNumber: 4,
      title: "Transformer Multi-Head Attention in 2 Lines via torch.einsum('bqhd,bkhd->bhqk')",
      subtitle: 'Fusing Batched Dot-Product Alignment and Value Aggregation Without Shape Errors',
      definition:
        "In Multi-Head Attention with tensors shaped `[batch b, seq q/k, heads h, head_dim d]`, the single string `'bqhd,bkhd->bhqk'` contracts depth `d` while permuting `heads h` in front of `[q, k]` for attention scores, and `'bhqk,bkhd->bqhd'` mixes value vectors `V` back into token positions.",
      roleInML:
        'LLaMA-3, GPT-4, ViT, and JAX/Flax Transformers use these two `einsum` primitives to implement Grouped-Query Attention (GQA), Multi-Head Attention, and Multi-Query Attention in 2 readable lines with zero transpose/contiguous shape mismatches.',
      mathWorking: {
        mainFormulaLatex:
          'S_{bhqk} = \\frac{1}{\\sqrt{d_k}} \\sum_{d=1}^{d_k} Q_{bqhd} K_{bkhd} \\; (\\texttt{bqhd,bkhd->bhqk}), \\qquad O_{bqhd} = \\sum_{k} A_{bhqk} V_{bkhd}',
        clickableTerms: [
          { id: 'd13t4-term-qk', latex: 'bqhd,bkhd\\to bhqk', label: 'Score Contraction' },
          { id: 'd13t4-term-av', latex: 'bhqk,bkhd\\to bqhd', label: 'Value Aggregation' },
        ],
        explanationSteps: [
          'Contract `d` between $Q$ and $K$ via {{d13t4-term-qk|bqhd,bkhd→bhqk|Constant}}, dividing by $\\sqrt{d_k} = 2$ and applying row Softmax.',
          'Contract key index `k` via {{d13t4-term-av|bhqk,bkhd→bqhd|Constant}} to blend value vectors per token and head.',
        ],
      },
      visual: {
        kind: 'd13t4_mha_einsum_3d',
        title: '3D Scaled Attention Weight Landscape A[h=0, q, k] From Einsum Softmax',
        caption:
          'Adjust inverse temperature 1/τ to sharpen or flatten the 4×4 Multi-Head Attention weight surface over query-key token pairs.',
        is3D: true,
        controls: [
          { id: 'temp', label: 'Inverse Temp Scale (1/τ)', min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Two-Line Multi-Head Attention Contraction on 4-Token Transformer Slice',
        problemStatement:
          'Take a 4-token embedding matrix $X \\in \\mathbb{R}^{4 \\times 5}$ (unique values). Let Head 1 Queries $Q_{h=0} \\in \\mathbb{R}^{4 \\times 4}$ equal columns 1–4 of $X$ ($d_k = 4$), and Head 1 Keys $K_{h=0}$ be defined below. Execute Line 1 `einsum("bqhd,bkhd->bhqk", Q, K) / 2` for Query Token 1 (`q=0`), apply Softmax, and execute Line 2 `einsum("bhqk,bkhd->bqhd", A, V)` for $V$ coordinate 1.',
        matrices: [
          {
            id: 'd13t4-mat-X',
            symbol: 'X',
            label: 'Input Token Hidden Tensor (4×5)',
            rowLabels: ['Tok 1', 'Tok 2', 'Tok 3', 'Tok 4'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'ctx₅'],
            values: [
              [1.0, -0.5, 0.8, 1.2, -0.3],
              [-0.6, 1.4, 0.2, -0.9, 1.1],
              [0.7, 0.3, -1.3, 0.5, 1.6],
              [1.5, -1.1, 0.4, 0.9, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd13t4-X',
          },
        ],
        givenValuesRich:
          'Head dimension {{d13t4-dk|√d_k = √4 = 2.0|Constant}}; Key rows {{d13t4-K|K = [[1,0,0.5,-0.5], [0,1,-0.5,0.5], [0.5,0.5,1,0], [-0.5,0.5,0,1]]|User-Defined}}; Value dim-0 column {{d13t4-V0|V[:,0] = [2.0, -1.0, 3.0, 0.5]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd13t4-s1',
            title: 'Line 1 Einsum ("bqhd,bkhd->bhqk"): Token-0 Scaled Logits',
            formulaRich: 'Contract $q_0 = [1.0, -0.5, 0.8, 1.2]$ with all 4 keys and divide by $\\sqrt{4} = 2$.',
            arithmeticRich:
              's₀,₀ = (1.0×1 + (-0.5)×0 + 0.8×0.5 + 1.2×(-0.5)) / 2 = (1.0 + 0.4 - 0.6) / 2 = 0.8 / 2 = 0.4000 | s₀,₁ = (0 - 0.5 - 0.4 + 0.6) / 2 = -0.3 / 2 = -0.1500 | s₀,₂ = (0.5 - 0.25 + 0.8 + 0) / 2 = 1.05 / 2 = 0.5250 | s₀,₃ = (-0.5 - 0.25 + 0 + 1.2) / 2 = 0.45 / 2 = 0.2250.',
            resultId: 'd13t4-res-scores',
            resultDisplay: 'S[0,0,0,:] = [0.4000, -0.1500, 0.5250, 0.2250]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd13t4-s2',
            title: 'Softmax Probability Weights & Line 2 Einsum ("bhqk,bkhd->bqhd")',
            formulaRich: 'Exponentiate $S_0$, normalize to sum 1, and contract over $k=0..3$ with $V_{:,0}$.',
            arithmeticRich:
              'exp([0.400, -0.150, 0.525, 0.225]) = [1.4918, 0.8607, 1.6905, 1.2523] (Sum = 5.2953) | Attention A[0,0,0,:] = [0.2817, 0.1625, 0.3192, 0.2365] | Line 2 Out[0,0,0] = 0.2817(2.0) + 0.1625(-1.0) + 0.3192(3.0) + 0.2365(0.5) = 0.5634 - 0.1625 + 0.9576 + 0.1183 = 1.4768 (exact unrounded: 1.4769).',
            resultId: 'd13t4-res-out',
            resultDisplay: 'A₀ = [0.2817, 0.1625, 0.3192, 0.2365], Out = 1.4769',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Just two `einsum` contracts yield scaled logits {{d13t4-res-scores|S₀ = [0.40, -0.15, 0.525, 0.225]|Formula-Defined}} and mixed Transformer token output {{d13t4-res-out|Out = 1.4769|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.0, -0.5,  0.8,  1.2, -0.3],
    [-0.6,  1.4,  0.2, -0.9,  1.1],
    [ 0.7,  0.3, -1.3,  0.5,  1.6],
    [ 1.5, -1.1,  0.4,  0.9, -0.7]
], dtype=np.float64)
Q = X[:, :4].reshape(1, 4, 1, 4)
K = np.array([[1, 0, 0.5, -0.5], [0, 1, -0.5, 0.5], [0.5, 0.5, 1, 0], [-0.5, 0.5, 0, 1]], dtype=np.float64).reshape(1, 4, 1, 4)
V = np.array([[2.0], [-1.0], [3.0], [0.5]], dtype=np.float64).reshape(1, 4, 1, 1)

scores = np.einsum('bqhd,bkhd->bhqk', Q, K) / np.sqrt(4.0)
ex = np.exp(scores - scores.max(axis=-1, keepdims=True))
A = ex / ex.sum(axis=-1, keepdims=True)
out = np.einsum('bhqk,bkhd->bqhd', A, V)
print("Scores row 0:", np.round(scores[0, 0, 0], 4))
print("Attn row 0  :", np.round(A[0, 0, 0], 4))
print("Out[0,0,0,0]:", round(float(out[0, 0, 0, 0]), 4))`,
      pythonExpectedOutput: `Scores row 0: [ 0.4   -0.15   0.525  0.225]
Attn row 0  : [0.2817 0.1625 0.3192 0.2365]
Out[0,0,0,0]: 1.4769`,
      recap: [
        '`bqhd,bkhd->bhqk` performs batched multi-head query-key inner products and head reordering in one expression.',
        '`bhqk,bkhd->bqhd` contracts attention probabilities against value vectors cleanly.',
      ],
      traceEdges: [
        { from: 'd13t4-X-r0c0', to: 'd13t4-res-scores' },
        { from: 'd13t4-K', to: 'd13t4-res-scores' },
        { from: 'd13t4-dk', to: 'd13t4-res-scores' },
        { from: 'd13t4-res-scores', to: 'd13t4-res-out' },
        { from: 'd13t4-V0', to: 'd13t4-res-out' },
      ],
    },
  ],
};
