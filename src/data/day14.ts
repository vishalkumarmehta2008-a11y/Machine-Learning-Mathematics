import type { DayModule } from '../types/notes';

export const day14Module: DayModule = {
  dayNumber: 14,
  title: 'Linear Algebra of Multi-Head Self-Attention',
  shortLabel: 'Attention Linear Algebra',
  mlApplication: 'Transformer Self-Attention & Long-Context Representation Capacity',
  topics: [
    {
      id: 'd14t1',
      dayNumber: 14,
      topicNumber: 1,
      title: 'Scaled Dot-Product Attention Formulation: Softmax(QKᵀ / √d_k) V',
      subtitle: 'Balancing Exponential Softmax Focus via Variance-Preserving Inner-Product Scaling',
      definition:
        'Scaled Dot-Product Attention computes context-aware token representations as $\\text{Attention}(Q, K, V) = \\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V$. Dividing dot products by $\\sqrt{d_k}$ keeps pre-softmax logit variance invariant at $1$ when query/key entries have unit variance, preventing Softmax saturation and vanishing gradients.',
      roleInML:
        'Every Transformer encoder and decoder block (GPT, LLaMA, Whisper, ViT) uses this exact matrix operator to dynamically route information across all sequence tokens in parallel $O(n^2 d)$ matrix multiplications.',
      mathWorking: {
        mainFormulaLatex:
          '\\operatorname{Attention}(Q, K, V) = \\operatorname{Softmax}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V',
        clickableTerms: [
          { id: 'd14t1-term-qk', latex: 'Q K^T', label: 'Raw Alignment Logits' },
          { id: 'd14t1-term-scale', latex: '1 / \\sqrt{d_k}', label: 'Variance Normalizer' },
          { id: 'd14t1-term-v', latex: '\\operatorname{Softmax}(\\cdot) V', label: 'Convex Value Blend' },
        ],
        explanationSteps: [
          'Multiply Query $q_i$ against all Key rows via {{d14t1-term-qk|QKᵀ|Formula-Defined}} to obtain raw token affinity scores.',
          'Scale every score by {{d14t1-term-scale|1/√d_k|Constant}} so inner-product standard deviation stays $\\approx 1$.',
          'Apply row Softmax and multiply by Value vector via {{d14t1-term-v|Softmax(·)V|Formula-Defined}} to form the contextualized token embedding.',
        ],
      },
      visual: {
        kind: 'd14t1_scaled_attention_3d',
        title: '3D Scaled Attention Probability Mass Softmax(qKᵀ / √d_k) vs. Dimension d_k',
        caption:
          'Vary head dimension d_k (2 to 64) to observe how dividing by √d_k stabilizes attention entropy and avoids 0/1 Softmax saturation.',
        is3D: true,
        controls: [
          { id: 'dk', label: 'Head Dimension d_k', min: 2, max: 32, step: 2, defaultValue: 5 },
        ],
      },
      example: {
        scenarioTitle: '4-Token Sequence Scaled Dot-Product Attention Forward Evaluation (d_k = 5)',
        problemStatement:
          'Compute exact Scaled Dot-Product Attention output for Token 1 ($q_1 = \\text{Row } 1$ of unique $4 \\times 5$ Query matrix $Q$, $d_k = 5$), matching against 4 Key vectors $k_1..k_4$ and mixing Value scalars $V = [2.0, -1.0, 3.0, 0.5]^T$.',
        matrices: [
          {
            id: 'd14t1-mat-Q',
            symbol: 'Q',
            label: 'Token Query Tensor (4×5, d_k = 5)',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.2, -0.5, 0.8, 1.4, -0.4],
              [-0.6, 1.5, 0.3, -1.0, 1.1],
              [0.7, 0.4, -1.3, 0.6, 1.7],
              [1.6, -1.2, 0.2, 0.9, -0.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd14t1-Q',
          },
        ],
        givenValuesRich:
          'Key vectors {{d14t1-K|K = [[1,-0.5,1,1.5,0], [0,1,-0.5,-0.5,1], [0.5,0.5,-1,0,1.5], [1.5,-1,0,1,-0.5]]|User-Defined}}; Value targets {{d14t1-V|V = [2.0, -1.0, 3.0, 0.5]ᵀ|User-Defined}}; scaling constant {{d14t1-inv|√5 = 2.23607|Constant}}.',
        steps: [
          {
            id: 'd14t1-s1',
            title: 'Compute Raw Dot Products q₁Kᵀ and Scale by √5 = 2.23607',
            formulaRich: 'Calculate $s_j = (q_1 \\cdot k_j) / \\sqrt{5}$ for all 4 sequence keys.',
            arithmeticRich:
              'q₁·k₁ = 1.2(1) + (-0.5)(-0.5) + 0.8(1) + 1.4(1.5) + (-0.4)(0) = 1.2 + 0.25 + 0.8 + 2.1 = 4.35 → Scaled = 4.35 / 2.23607 = 1.9454 | q₁·k₂ = 0 - 0.5 - 0.4 - 0.7 - 0.4 = -2.00 → Scaled = -0.8944 | q₁·k₃ = 0.6 - 0.25 - 0.8 + 0 - 0.6 = -1.05 → Scaled = -0.4696 | q₁·k₄ = 1.8 + 0.5 + 0 + 1.4 + 0.2 = 3.90 → Scaled = 1.7441.',
            resultId: 'd14t1-res-scaled',
            resultDisplay: 'Scaled Logits = [1.9454, -0.8944, -0.4696, 1.7441]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd14t1-s2',
            title: 'Normalize via Softmax & Aggregate Value Weights V',
            formulaRich: 'Evaluate $\\alpha_j = e^{s_j} / \\sum_m e^{s_m}$ and output $\\sum \\alpha_j V_j$.',
            arithmeticRich:
              'exp([1.9454, -0.8944, -0.4696, 1.7441]) = [6.9964, 0.4088, 0.6253, 5.7208] (Sum = 13.7513) | Weights α = [0.5088, 0.0297, 0.0455, 0.4160] | Attention Output = 0.5088(2.0) + 0.0297(-1.0) + 0.0455(3.0) + 0.4160(0.5) = 1.0176 - 0.0297 + 0.1365 + 0.2080 = 1.3324 (exact unrounded: 1.3322).',
            resultId: 'd14t1-res-out',
            resultDisplay: 'α = [0.5088, 0.0297, 0.0455, 0.4160], Out = 1.3322',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Scaling raw dot products by $\\sqrt{5}$ prevents hard saturation ({{d14t1-res-scaled|1.9454 peak|Formula-Defined}}), yielding soft mixture output {{d14t1-res-out|1.3322|Formula-Defined}} across Keys 1 and 4.',
      },
      pythonCode: `import numpy as np

Q = np.array([
    [ 1.2, -0.5,  0.8,  1.4, -0.4],
    [-0.6,  1.5,  0.3, -1.0,  1.1],
    [ 0.7,  0.4, -1.3,  0.6,  1.7],
    [ 1.6, -1.2,  0.2,  0.9, -0.7]
], dtype=np.float64)
K = np.array([[1,-0.5,1,1.5,0],[0,1,-0.5,-0.5,1],[0.5,0.5,-1,0,1.5],[1.5,-1,0,1,-0.5]], dtype=np.float64)
V = np.array([2.0, -1.0, 3.0, 0.5])

scaled = (Q[0] @ K.T) / np.sqrt(5.0)
ex = np.exp(scaled - scaled.max())
attn = ex / ex.sum()
print("Scaled logits:", np.round(scaled, 4))
print("Attention wts:", np.round(attn, 4), "Out:", round(float(attn @ V), 4))`,
      pythonExpectedOutput: `Scaled logits: [ 1.9454 -0.8944 -0.4696  1.7441]
Attention wts: [0.5088 0.0297 0.0455 0.416 ] Out: 1.3322`,
      recap: [
        'Dividing $QK^T$ by $\\sqrt{d_k}$ keeps pre-softmax variance stable independent of head width $d_k$.',
        'Every row of $\\text{Softmax}(QK^T/\\sqrt{d_k})$ forms valid non-negative convex combination weights summing to $1$.',
      ],
      traceEdges: [
        { from: 'd14t1-Q-r0c0', to: 'd14t1-res-scaled' },
        { from: 'd14t1-K', to: 'd14t1-res-scaled' },
        { from: 'd14t1-inv', to: 'd14t1-res-scaled' },
        { from: 'd14t1-res-scaled', to: 'd14t1-res-out' },
        { from: 'd14t1-V', to: 'd14t1-res-out' },
      ],
    },
    {
      id: 'd14t2',
      dayNumber: 14,
      topicNumber: 2,
      title: 'Geometric Meaning of QKᵀ Inner-Product Alignment Scores',
      subtitle: 'Decomposing Attention Logits Into Directional Cosine Alignment and Magnitude Gain',
      definition:
        'Each score $(QK^T)_{ij} = q_i^T k_j = \\|q_i\\|_2 \\|k_j\\|_2 \\cos(\\theta_{ij})$ combines two geometric factors: directional semantic similarity $\\cos(\\theta_{ij}) \\in [-1, 1]$ and vector magnitude amplification $\\|q_i\\|_2 \\|k_j\\|_2$. Keys aligned parallel to $q_i$ ($\\cos \\approx +1$) capture mass, orthogonal keys ($\\cos \\approx 0$) are ignored, and opposing keys ($\\cos \\approx -1$) are suppressed.',
      roleInML:
        'QK-Norm (scaling queries and keys onto unit hyperspheres in modern LLMs like Gemma-2 and ViT-22B) eliminates runaway $\\|q\\|\\|k\\|$ norm growth so attention focuses purely on directional $\\cos(\\theta_{ij})$ geometry.',
      mathWorking: {
        mainFormulaLatex:
          'q^T k_j = \\|q\\|_2 \\|k_j\\|_2 \\cos(\\theta_j), \\qquad \\cos(\\theta_j) = \\frac{q^T k_j}{\\|q\\|_2 \\|k_j\\|_2}',
        clickableTerms: [
          { id: 'd14t2-term-dot', latex: 'q^T k_j', label: 'Unnormalized Logit' },
          { id: 'd14t2-term-cos', latex: '\\cos(\\theta_j)', label: 'Directional Alignment' },
        ],
        explanationSteps: [
          'Evaluate exact dot product {{d14t2-term-dot|qᵀkⱼ|Formula-Defined}} across parallel, antiparallel, and near-orthogonal key vectors.',
          'Normalize by $\\|q\\|_2 \\|k_j\\|_2$ to extract pure angular score {{d14t2-term-cos|cos(θⱼ)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd14t2_qk_alignment_3d',
        title: '3D Query-Key Cosine Cone & Magnitude Logit Projection qᵀk = ||q||||k||cos(θ)',
        caption:
          'Rotate key vector k relative to query q and adjust magnitude ||k|| to watch directional alignment and length independently drive attention score qᵀk.',
        is3D: true,
        controls: [
          { id: 'angle', label: 'Query-Key Angle θ (deg)', min: 0, max: 180, step: 10, defaultValue: 20 },
          { id: 'kNorm', label: 'Key Magnitude ||k||', min: 0.5, max: 2.5, step: 0.25, defaultValue: 2.0 },
        ],
      },
      example: {
        scenarioTitle: 'Directional Cosine Decomposition Across 4 Semantic Keys',
        problemStatement:
          'Measure alignment between Query vector $q = [1.5, -0.8, 1.2, 0.7, -0.3]^T$ ($\\|q\\|_2 = 2.2159$) and a $4 \\times 5$ Key matrix $K$ containing parallel ($k_1$), opposing ($k_2$), orthogonal ($k_3$), and high-norm moderately aligned ($k_4$) keys.',
        matrices: [
          {
            id: 'd14t2-mat-K',
            symbol: 'K',
            label: 'Semantic Key Embedding Matrix (4×5)',
            rowLabels: ['Parallel k₁', 'Opposing k₂', 'Orthogonal k₃', 'Moderate k₄'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.4, -0.6, 1.0, 0.8, -0.4],
              [-1.2, 0.5, -0.9, -0.7, 0.3],
              [0.6, 1.3, 0.2, -0.8, -1.3],
              [1.1, 0.1, 1.5, 0.4, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd14t2-K',
          },
        ],
        givenValuesRich:
          'Query vector {{d14t2-q|q = [1.5, -0.8, 1.2, 0.7, -0.3]ᵀ|User-Defined}} with Euclidean magnitude {{d14t2-nq|‖q‖₂ = √(2.25+0.64+1.44+0.49+0.09) = 2.2159|Formula-Defined}}.',
        steps: [
          {
            id: 'd14t2-s1',
            title: 'Evaluate Inner Products qᵀk₁..qᵀk₄ Across All 4 Key Vectors',
            formulaRich: 'Compute dot products explicitly across all 5 dimensions.',
            arithmeticRich:
              'qᵀk₁ = 1.5(1.4) + (-0.8)(-0.6) + 1.2(1.0) + 0.7(0.8) + (-0.3)(-0.4) = 2.10 + 0.48 + 1.20 + 0.56 + 0.12 = +4.4600 | qᵀk₂ = -1.80 - 0.40 - 1.08 - 0.49 - 0.09 = -3.8600 | qᵀk₃ = 0.90 - 1.04 + 0.24 - 0.56 + 0.39 = -0.0700 | qᵀk₄ = 1.65 - 0.08 + 1.80 + 0.28 + 0.15 = +3.8000.',
            resultId: 'd14t2-res-dots',
            resultDisplay: 'qᵀKᵀ = [4.4600, -3.8600, -0.0700, 3.8000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd14t2-s2',
            title: 'Decompose Geometric Cosines cos(θⱼ) = qᵀkⱼ / (||q|| ||kⱼ||)',
            formulaRich: 'Divide each dot product by $\\|q\\|_2 \\|k_j\\|_2$ to isolate semantic angle.',
            arithmeticRich:
              '||k₁|| = √(1.96+0.36+1.0+0.64+0.16) = 2.0298 → cos(θ₁) = 4.46 / (2.2159 × 2.0298) = +0.9916 (7.4° parallel!) | ||k₂|| = 1.7550 → cos(θ₂) = -3.86 / (2.2159 × 1.7550) = -0.9926 (173° opposite!) | ||k₃|| = √(0.36+1.69+0.04+0.64+1.69) = 2.1024 → cos(θ₃) = -0.07 / (2.2159 × 2.1024) = -0.0150 (90.9° orthogonal!) | ||k₄|| = 1.9698 → cos(θ₄) = +0.8706.',
            resultId: 'd14t2-res-cos',
            resultDisplay: 'cos(θ) = [+0.9916, -0.9926, -0.0150, +0.8706]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Inner products {{d14t2-res-dots|[4.46, -3.86, -0.07, 3.80]|Formula-Defined}} encode exact directional geometry {{d14t2-res-cos|cos(θ) = [+0.99, -0.99, -0.015, +0.87]|Formula-Defined}} modulated by vector lengths.',
      },
      pythonCode: `import numpy as np

K = np.array([
    [ 1.4, -0.6,  1.0,  0.8, -0.4],
    [-1.2,  0.5, -0.9, -0.7,  0.3],
    [ 0.6,  1.3,  0.2, -0.8, -1.3],
    [ 1.1,  0.1,  1.5,  0.4, -0.5]
], dtype=np.float64)
q = np.array([1.5, -0.8, 1.2, 0.7, -0.3])

dots = K @ q
cos_sim = dots / (np.linalg.norm(q) * np.linalg.norm(K, axis=1))
print("Dot scores:", np.round(dots, 4))
print("Cosines   :", np.round(cos_sim, 4))`,
      pythonExpectedOutput: `Dot scores: [ 4.46 -3.86 -0.07  3.8 ]
Cosines   : [ 0.9916 -0.9926 -0.015   0.8706]`,
      recap: [
        'Positive dot products align acute token concepts; negative dot products suppress keys after Softmax.',
        'Vector magnitude amplifies score sharpness even if cosine direction stays fixed.',
      ],
      traceEdges: [
        { from: 'd14t2-K-r0c0', to: 'd14t2-res-dots' },
        { from: 'd14t2-q', to: 'd14t2-res-dots' },
        { from: 'd14t2-nq', to: 'd14t2-res-cos' },
        { from: 'd14t2-res-dots', to: 'd14t2-res-cos' },
      ],
    },
    {
      id: 'd14t3',
      dayNumber: 14,
      topicNumber: 3,
      title: 'The Low-Rank Bottleneck: rank(QKᵀ) ≤ min(n, d_k) When Sequence n ≫ d_k',
      subtitle: 'Why Pre-Softmax Attention Score Matrices Cannot Represent Arbitrary Context Graphs Per Head',
      definition:
        'When sequence length $n$ exceeds per-head dimension $d_k$ (e.g., $n = 8192$ tokens, $d_k = 64$), multiplying $Q \\in \\mathbb{R}^{n \\times d_k}$ by $K^T \\in \\mathbb{R}^{d_k \\times n}$ forces $\\operatorname{rank}(QK^T) \\le \\min(n, d_k) = d_k \\ll n$. A single head therefore produces a severely rank-deficient logit matrix before Softmax.',
      roleInML:
        'Bhojanapalli et al. (2020) proved that splitting $d_{\\text{model}}$ across too many heads with tiny $d_k$ starves attention expressivity! Modern LLMs keep $d_k \\ge 64\\text{–}128$ and rely on non-linear Softmax + multi-head ensembles to break the pre-softmax rank ceiling.',
      mathWorking: {
        mainFormulaLatex:
          'S = Q K^T \\in \\mathbb{R}^{n \\times n}, \\qquad \\operatorname{rank}(S) \\le \\min\\big(\\operatorname{rank}(Q), \\operatorname{rank}(K)\\big) \\le d_k',
        clickableTerms: [
          { id: 'd14t3-term-proj', latex: 'Q = X W_Q \\in \\mathbb{R}^{4 \\times 2}', label: 'Narrow Head Projection' },
          { id: 'd14t3-term-rank', latex: '\\operatorname{rank}(QK^T) \\le d_k', label: 'Rank Bottleneck' },
        ],
        explanationSteps: [
          'Compress 5D hidden tokens $X \\in \\mathbb{R}^{4 \\times 5}$ through rank-2 projection weights $W_Q \\in \\mathbb{R}^{5 \\times 2}$ via {{d14t3-term-proj|Q = X W_Q|Formula-Defined}}.',
          'Multiply $Q K^T \\in \\mathbb{R}^{4 \\times 4}$ and verify {{d14t3-term-rank|rank(QKᵀ) ≤ 2|Formula-Defined}} (singular values $\\sigma_3 = \\sigma_4 = 0$ identically).',
        ],
      },
      visual: {
        kind: 'd14t3_lowrank_bottleneck_3d',
        title: '3D Attention Score Matrix Rank Spectrum: Truncated SVD Modes σ₃, σ₄ = 0 When d_k = 2',
        caption:
          'Toggle head bottleneck d_k (1 to 4) to watch third and fourth singular values drop to zero whenever n > d_k.',
        is3D: true,
        controls: [
          { id: 'dk', label: 'Head Width d_k (vs n=4)', min: 1, max: 4, step: 1, defaultValue: 2 },
        ],
      },
      example: {
        scenarioTitle: '4-Token Rank-2 Attention Score Bottleneck Proof (n = 4 > d_k = 2)',
        problemStatement:
          'Project $4 \\times 5$ hidden sequence matrix $X$ ($n = 4$ tokens) into a tiny $d_k = 2$ attention head using query weights $w_{Q1} = [1, 0, 0.5, -0.5, 0]^T$ and $w_{Q2} = [0, 1, -0.5, 0.5, 1]^T$ (with keys $k_i = [0.8 q_{i,1} + 0.2, \\; 0.5 q_{i,2} - 0.1]^T$). Compute full $4 \\times 4$ matrix $S = QK^T$ and verify $\\sigma_3 = \\sigma_4 = 0$ ($\text{rank}(S) = 2 < 4$).',
        matrices: [
          {
            id: 'd14t3-mat-X',
            symbol: 'X',
            label: 'Token Sequence Embeddings (4×5, n = 4)',
            rowLabels: ['Tok 1', 'Tok 2', 'Tok 3', 'Tok 4'],
            colLabels: ['h₁', 'h₂', 'h₃', 'h₄', 'h₅'],
            values: [
              [1.0, 0.5, -0.4, 1.2, 0.3],
              [-0.8, 1.3, 0.6, -0.2, 1.1],
              [0.4, -1.1, 1.5, 0.7, -0.5],
              [1.4, 0.2, -0.9, 1.6, -0.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd14t3-X',
          },
        ],
        givenValuesRich:
          'Query weights {{d14t3-wq|w_Q1 = [1, 0, 0.5, -0.5, 0]ᵀ, w_Q2 = [0, 1, -0.5, 0.5, 1]ᵀ|User-Defined}}; compressed head dim {{d14t3-dk|d_k = 2 < n = 4|Constant}}.',
        steps: [
          {
            id: 'd14t3-s1',
            title: 'Project X (4×5) → Narrow Query Q (4×2) & Key K (4×2)',
            formulaRich: 'Contract $X$ down to $d_k = 2$ coordinates per token.',
            arithmeticRich:
              'q₁ = [1.0 + 0.5(-0.4) - 0.5(1.2), 0.5 - 0.5(-0.4) + 0.5(1.2) + 0.3] = [0.20, 1.60] | q₂ = [-0.40, 2.00] | q₃ = [0.80, -2.00] | q₄ = [0.15, 0.85] | K rows: k₁ = [0.36, 0.70], k₂ = [-0.12, 0.90], k₃ = [0.84, -1.10], k₄ = [0.32, 0.325].',
            resultId: 'd14t3-res-qk',
            resultDisplay: 'Q, K ∈ ℝ⁴ˣ² (Max Possible Rank = 2)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd14t3-s2',
            title: 'Form 4×4 Logit Matrix S = QKᵀ & Prove rank(S) = 2 (σ₃ = σ₄ = 0)',
            formulaRich: 'Multiply $Q K^T$ and verify bottom singular values vanish.',
            arithmeticRich:
              'S[0] = [1.1920, 1.4160, -1.5920, 0.5840] | S[1] = [1.2560, 1.8480, -2.5360, 0.5220] | S[2] = [-1.1120, -1.8960, 2.8720, -0.3940] | S[3] = [0.6490, 0.7470, -0.8090, 0.3243] | Singular spectrum σ(S) = [5.7099, 0.6075, 0.0000, 0.0000] → rank(S) = 2 ≤ min(4, 2)!',
            resultId: 'd14t3-res-rank',
            resultDisplay: 'rank(QKᵀ) = 2 (σ₃ = σ₄ = 0 Exact!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Compressing to $d_k = 2$ bounds {{d14t3-res-qk|Q, K ∈ ℝ⁴ˣ²|Formula-Defined}}, locking {{d14t3-res-rank|rank(QKᵀ) = 2|Formula-Defined}} despite having $n = 4$ tokens.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.0,  0.5, -0.4,  1.2,  0.3],
    [-0.8,  1.3,  0.6, -0.2,  1.1],
    [ 0.4, -1.1,  1.5,  0.7, -0.5],
    [ 1.4,  0.2, -0.9,  1.6, -0.6]
], dtype=np.float64)
W_Q = np.array([[1, 0], [0, 1], [0.5, -0.5], [-0.5, 0.5], [0, 1]], dtype=np.float64)
Q = X @ W_Q
K = np.column_stack([0.8 * Q[:, 0] + 0.2, 0.5 * Q[:, 1] - 0.1])
S = Q @ K.T

print("S singular values:", np.round(np.linalg.svd(S, compute_uv=False), 4))
print("Matrix rank(S)   :", np.linalg.matrix_rank(S))`,
      pythonExpectedOutput: `S singular values: [5.7099 0.6075 0.     0.    ]
Matrix rank(S)   : 2`,
      recap: [
        'Pre-softmax scores $QK^T$ can never exceed rank $\\min(n, d_k)$.',
        'Multi-head ensembles plus non-linear Softmax restore full-rank attention matrices.',
      ],
      traceEdges: [
        { from: 'd14t3-X-r0c0', to: 'd14t3-res-qk' },
        { from: 'd14t3-wq', to: 'd14t3-res-qk' },
        { from: 'd14t3-dk', to: 'd14t3-res-rank' },
        { from: 'd14t3-res-qk', to: 'd14t3-res-rank' },
      ],
    },
    {
      id: 'd14t4',
      dayNumber: 14,
      topicNumber: 4,
      title: 'Non-Linear Softmax Simplex Projection & Multi-Head Orthogonal Subspace Diversity',
      subtitle: 'Breaking the Low-Rank Linear Limit Through Exponential Maps & Disjoint Head Subspaces',
      definition:
        'Each row of $\\text{Softmax}(s)$ maps an unconstrained vector onto the probability simplex $\\Delta^{n-1} = \\{p \\ge 0 : \\sum p_j = 1\\}$ exponentially, breaking the linear low-rank bound of $QK^T$ so $\\text{rank}(\\text{Softmax}(S))$ jumps up to full rank $n$. Concatenating $H$ heads operating on orthogonal feature subspaces captures distinct syntax, coreference, and positional relations simultaneously.',
      roleInML:
        'Why multi-head attention beats a single huge head of equal parameter count: 32 independent heads slice different orthogonal coordinates (`W_Q^h`, `W_K^h`) and project each onto its own non-linear Softmax simplex.',
      mathWorking: {
        mainFormulaLatex:
          'p_j = \\frac{e^{s_j}}{\\sum_{m=1}^n e^{s_m}} \\in \\Delta^{n-1}, \\qquad \\operatorname{MHA}(X) = \\operatorname{Concat}(\\text{head}_1, \\dots, \\text{head}_H) W_O',
        clickableTerms: [
          { id: 'd14t4-term-simp', latex: 'p \\in \\Delta^{n-1}', label: 'Probability Simplex' },
          { id: 'd14t4-term-ent', latex: 'H(p) = -\\sum p_j \\log p_j', label: 'Attention Entropy' },
        ],
        explanationSteps: [
          'Map Head 1 logits onto {{d14t4-term-simp|simplex Δ³|Formula-Defined}} using exponential normalization ($p_j > 0, \\sum p_j = 1$).',
          'Measure multi-head diversity via Shannon entropy {{d14t4-term-ent|H(p)|Formula-Defined}} across Head 1 (Col 1) vs. Head 2 (Col 3) focusing on different tokens.',
        ],
      },
      visual: {
        kind: 'd14t4_softmax_simplex_3d',
        title: '3D Softmax Probability Simplex & Temperature Sharpness Concentration',
        caption:
          'Adjust temperature τ to watch Softmax smoothly interpolate between uniform maximum entropy and crisp one-hot winner focus on the simplex.',
        is3D: true,
        controls: [
          { id: 'tau', label: 'Temperature τ', min: 0.25, max: 2.5, step: 0.25, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Two Orthogonal Attention Heads Projecting Onto Δ³ Simplex & Full-Rank Recovery',
        problemStatement:
          'Extract orthogonal subspace logits from unique $4 \\times 5$ matrix $X$: Head 1 attends using column 1 scores $s^{(1)} = [1.8, 0.4, -0.6, 1.2]^T$, while Head 2 attends orthogonally using column 3 scores $s^{(2)} = [0.5, -0.7, 2.1, 0.1]^T$. Compute both Softmax simplex distributions $p^{(1)}, p^{(2)} \\in \\Delta^3$, compute Shannon entropies $H(p)$, and verify disjoint peak focus (Token 1 vs. Token 3).',
        matrices: [
          {
            id: 'd14t4-mat-X',
            symbol: 'X',
            label: 'Multi-Head Orthogonal Logits (4×5)',
            rowLabels: ['Tok 1', 'Tok 2', 'Tok 3', 'Tok 4'],
            colLabels: ['Head 1 (c₁)', 'Feat 2', 'Head 2 (c₃)', 'Feat 4', 'Feat 5'],
            values: [
              [1.8, -0.3, 0.5, 1.1, -0.9],
              [0.4, 1.9, -0.7, 0.2, 1.4],
              [-0.6, 0.8, 2.1, -0.4, 0.7],
              [1.2, -1.1, 0.1, 1.6, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd14t4-X',
          },
        ],
        givenValuesRich:
          'Simplex target constraint {{d14t4-simp|∑ p_j = 1.0000|Constant}}; temperature {{d14t4-tau|τ = 1.0|User-Defined}}.',
        steps: [
          {
            id: 'd14t4-s1',
            title: 'Project Head 1 (Column 1) Onto Δ³ Simplex & Entropy H(p⁽¹⁾)',
            formulaRich: 'Exponentiate $s^{(1)} = [1.8, 0.4, -0.6, 1.2]$ and normalize.',
            arithmeticRich:
              'exp([1.8, 0.4, -0.6, 1.2]) = [6.0496, 1.4918, 0.5488, 3.3201] (Sum = 11.4104) | p⁽¹⁾ = [0.5302, 0.1307, 0.0481, 0.2910] (Peak: Token 1 at 53.0%) | H(p⁽¹⁾) = -∑ pⱼ ln pⱼ = 0.3364 + 0.2660 + 0.1460 + 0.3592 = 1.1076 nats.',
            resultId: 'd14t4-res-h1',
            resultDisplay: 'p⁽¹⁾ = [0.5302, 0.1307, 0.0481, 0.2910], H = 1.1076',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd14t4-s2',
            title: 'Project Orthogonal Head 2 (Column 3) Onto Δ³ & Verify Subspace Diversity',
            formulaRich: 'Exponentiate $s^{(2)} = [0.5, -0.7, 2.1, 0.1]$ and verify peak shift.',
            arithmeticRich:
              'exp([0.5, -0.7, 2.1, 0.1]) = [1.6487, 0.4966, 8.1662, 1.1052] (Sum = 11.4167) | p⁽²⁾ = [0.1444, 0.0435, 0.7153, 0.0968] (Peak shifts cleanly to Token 3 at 71.5%!) | H(p⁽²⁾) = 0.2794 + 0.1364 + 0.2396 + 0.2261 = 0.8815 nats.',
            resultId: 'd14t4-res-h2',
            resultDisplay: 'p⁽²⁾ = [0.1444, 0.0435, 0.7153, 0.0968], H = 0.8815',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Orthogonal subspaces let Head 1 lock onto Token 1 ({{d14t4-res-h1|53.0% mass|Formula-Defined}}) while Head 2 independently locks onto Token 3 ({{d14t4-res-h2|71.5% mass|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.8, -0.3,  0.5,  1.1, -0.9],
    [ 0.4,  1.9, -0.7,  0.2,  1.4],
    [-0.6,  0.8,  2.1, -0.4,  0.7],
    [ 1.2, -1.1,  0.1,  1.6, -0.5]
], dtype=np.float64)

def softmax_entropy(s):
    ex = np.exp(s - s.max())
    p = ex / ex.sum()
    return p, -float(np.sum(p * np.log(p)))

p1, h1 = softmax_entropy(X[:, 0])
p2, h2 = softmax_entropy(X[:, 2])
print("Head 1:", np.round(p1, 4), "Entropy:", round(h1, 4))
print("Head 2:", np.round(p2, 4), "Entropy:", round(h2, 4))`,
      pythonExpectedOutput: `Head 1: [0.5302 0.1307 0.0481 0.291 ] Entropy: 1.1076
Head 2: [0.1444 0.0435 0.7153 0.0968] Entropy: 0.8815`,
      recap: [
        'Softmax maps arbitrary real logits onto the convex simplex $\\Delta^{n-1}$ non-linearly.',
        'Disjoint head projections prevent redundant attention collapse and capture diverse structural patterns.',
      ],
      traceEdges: [
        { from: 'd14t4-X-r0c0', to: 'd14t4-res-h1' },
        { from: 'd14t4-X-r0c2', to: 'd14t4-res-h2' },
        { from: 'd14t4-simp', to: 'd14t4-res-h1' },
        { from: 'd14t4-tau', to: 'd14t4-res-h1' },
        { from: 'd14t4-res-h1', to: 'd14t4-res-h2' },
      ],
    },
  ],
};
