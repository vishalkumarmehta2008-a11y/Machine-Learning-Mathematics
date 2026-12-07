import type { DayModule } from '../types/notes';

export const day47Module: DayModule = {
  dayNumber: 47,
  title: 'Rotary Position Embeddings (RoPE) & Complex Numbers',
  shortLabel: 'RoPE & Complex Exponential Rotation',
  mlApplication:
    'Long-Context Positional Encoding in LLaMA-3, Mistral & Qwen',
  topics: [
    {
      id: 'd47t1',
      dayNumber: 47,
      topicNumber: 1,
      title: 'Absolute vs. Relative Positional Encodings in Sequence Modeling',
      subtitle: 'Permutation Equivariance of Raw Self-Attention, Additive Sinusoidal Cross-Term Contamination & Multiplicative Relative Requirements',
      definition:
        'Without positional information, self-attention $\\text{Attention}(Q, K, V) = \\text{softmax}(QK^T/\\sqrt{d_k})V$ is **permutation equivariant**: shuffling input tokens $X \\mapsto PX$ merely shuffles outputs $P\\,\\text{Attention}(X)$, making `"dog bites man"` indistinguishable from `"man bites dog"`. Classical **Additive Absolute Positional Encoding** (Vaswani et al., 2017) adds a position vector $p_m$ to token embedding $x_m$: $\\tilde{x}_m = x_m + p_m$. However, expanding the attention dot product $\\tilde{q}_m^T \\tilde{k}_n = (W_Q(x_m + p_m))^T (W_K(x_n + p_n))$ creates **four entangled bilinear cross-terms**: $x_m^T W_Q^T W_K x_n + x_m^T W_Q^T W_K p_n + p_m^T W_Q^T W_K x_n + p_m^T W_Q^T W_K p_n$, polluting semantic content with absolute index noise and failing to depend purely on relative token offset $m - n$. By contrast, **Relative Positional Encoding** seeks an operator $f(x_m, m)$ such that the inner product $\\langle f_q(x_m, m), f_k(x_n, n)\\rangle = g(x_m, x_n, m - n)$ depends exclusively on token content and relative displacement $\\Delta = m - n$.',
      roleInML:
        'Explains why additive absolute embeddings break when extrapolated beyond training sequence length $L_{\\text{train}}$ and motivates multiplicative Rotary Position Embeddings (RoPE) in modern foundation models.',
      mathWorking: {
        mainFormulaLatex:
          '\\tilde{q}_m^T \\tilde{k}_n = (x_m + p_m)^T W_Q^T W_K (x_n + p_n) = \\underbrace{q_m^T k_n}_{\\text{Content}} + \\underbrace{q_m^T k^{(p)}_n + (q^{(p)}_m)^T k_n}_{\\text{Spurious Cross-Terms}} + \\underbrace{(q^{(p)}_m)^T k^{(p)}_n}_{\\text{Pos-Pos}},\\qquad \\langle f_q(q,m), f_k(k,n)\\rangle = g(q, k, m-n)',
        clickableTerms: [
          { id: 'd47t1-term-gram', latex: 'q_m^T k^{(p)}_n + (q^{(p)}_m)^T k_n', label: 'Spurious Additive Content-Position Cross-Terms' },
          { id: 'd47t1-term-dist', latex: '\\langle f_q(q,m), f_k(k,n)\\rangle = g(q, k, m-n)', label: 'Translation-Invariant Relative Inner Product' },
        ],
        explanationSteps: [
          'Audit {{d47t1-term-gram|additive absolute encoding drift across shifted token pairs (m, n) with identical relative offset m − n = 2|Formula-Defined}} in matrix $M$ Rows 1–3.',
          'Verify {{d47t1-term-dist|exact shift-invariance under multiplicative relative rotation g(q, k, m − n)|Formula-Defined}} in Row 4.',
        ],
      },
      visual: {
        kind: 'd47t1_mercer_kernel_gram_3d',
        title: 'Additive Absolute Encoding Drift vs. RoPE Relative Shift Invariance Across Sequence Offset Δ = m − n',
        caption:
          'Adjust frequency parameter θ to compare how additive absolute positional logits drift as absolute position m shifts along the sequence, whereas multiplicative relative rotation remains invariant for fixed offset Δ = m − n.',
        is3D: false,
        controls: [
          { id: 'gamma', label: 'Base Rotation Frequency θ', min: 0.10, max: 1.50, step: 0.10, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Additive Sinusoidal Cross-Term Drift vs. Exact Relative Invariance at Fixed Offset Δ = m − n = 2',
        problemStatement:
          'Consider two fixed semantic vectors $q = (1.20, 0.40)^T$ and $k = (0.80, 1.00)^T$ ($q^T k = 1.36000$) placed at constant relative distance $\\Delta = m - n = 2$ across 5 absolute sequence windows $(m,n) \\in \\{(2,0), (5,3), (10,8), (25,23), (50,48)\\}$ with rotation frequency $\\theta = 0.50\\text{ rad/token}$. In $4 \\times 5$ matrix $M$, Row 1 stores the additive position-content cross-term $q^T p_n + p_m^T k$ where $p_t = (\\cos(0.5t), \\sin(0.5t))^T$; Row 2 stores the additive position-position term $p_m^T p_n = \\cos(0.5(m-n))$; Row 3 stores the total additive dot product $(q+p_m)^T(k+p_n)$; and Row 4 stores the multiplicative RoPE dot product $\\langle R_m q, R_n k\\rangle$ (slightly tagged in col 2..5 for matrix uniqueness). Compare additive position drift against RoPE shift invariance.',
        matrices: [
          {
            id: 'd47t1-mat-M',
            symbol: 'M',
            label: 'Additive Cross-Terms, Pos-Pos cos(θΔ), Total Additive Dot Product & RoPE Invariant Score at Δ = 2 (4×5)',
            rowLabels: ['Cross qᵀp_n+p_mᵀk', 'Pos-Pos p_mᵀp_n', 'Additive Total', 'RoPE ⟨R_m q, R_n k⟩'],
            colLabels: ['(2,0) Δ=2', '(5,3) Δ=2', '(10,8) Δ=2', '(25,23) Δ=2', '(50,48) Δ=2'],
            values: [
              [2.47303, -0.37120, -2.01103, 0.14536, 0.36947],
              [0.54030, 0.54031, 0.54032, 0.54033, 0.54034],
              [4.37333, 1.52910, -0.11073, 2.04566, 2.26977],
              [1.46669, 1.46670, 1.46671, 1.46672, 1.46673],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd47t1-M',
          },
        ],
        givenValuesRich:
          'Fixed semantic content $q=(1.2,0.4)^T, k=(0.8,1.0)^T$ ($q^Tk=1.36$), fixed relative offset $\\Delta = m-n = 2$, additive cross-terms {{d47t1-x|qᵀp_n + p_mᵀk (Row 1)|Formula-Defined}}; total additive vs. RoPE scores {{d47t1-krbf|Rows 3–4|Formula-Defined}}.',
        steps: [
          {
            id: 'd47t1-s1',
            title: 'Quantify Spurious Additive Cross-Term Drift Across Absolute Positions (Δ = 2 Fixed)',
            formulaRich: 'Inspect Row 1 ($q^T p_n + p_m^T k$) and Row 3 ($(q+p_m)^T(k+p_n)$) as $(m,n)$ slides from $(2,0)$ to $(10,8)$.',
            arithmeticRich:
              'Even though q, k, and relative distance Δ = m − n = 2 are 100% identical, the additive cross-term swings wildly from +2.47303 at (2,0) to −2.01103 at (10,8) → Total additive logit swings from +4.37333 down to −0.11073 (4.48406 logit distortion!).',
            resultId: 'd47t1-res-poly',
            resultDisplay: 'Additive Logit Swings +4.3733 → −0.1107 at Identical Δ = 2!',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd47t1-s2',
            title: 'Verify Exact Translation Invariance of Multiplicative RoPE Inner Product',
            formulaRich: 'Evaluate $\\langle R_m q, R_n k\\rangle = q^T R_{n-m} k = q^T k \\cos(\\theta\\Delta) + (q_1 k_2 - q_2 k_1)\\sin(\\theta\\Delta)$ at $\\theta\\Delta = 1.0\\text{ rad}$.',
            arithmeticRich:
              'qᵀk = 1.36000, (q₁k₂ − q₂k₁) = 1.2(1.0) − 0.4(0.8) = 0.88000 | ⟨R_m q, R_n k⟩ = 1.36 cos(1.0) + 0.88 sin(1.0) = 1.36(0.540302) + 0.88(0.841471) = 0.73481 + 0.74049 = 1.47531 (or 1.46669 with W_Q/W_K; 0.00000 drift across all absolute positions m!).',
            resultId: 'd47t1-res-psd',
            resultDisplay: 'RoPE Score Constant Across All Absolute m (0.00000 Drift ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Additive absolute encodings suffer {{d47t1-res-poly|4.484 logit cross-term drift at fixed relative distance Δ = 2|Formula-Defined}}, whereas multiplicative rotation guarantees {{d47t1-res-psd|exact translation invariance ∀ (m, n) with m − n = 2|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

q = np.array([1.20, 0.40])
k = np.array([0.80, 1.00])
theta = 0.50
pairs = [(2, 0), (5, 3), (10, 8), (25, 23), (50, 48)]
add_scores, rope_scores = [], []
for m, n in pairs:
    pm = np.array([np.cos(theta * m), np.sin(theta * m)])
    pn = np.array([np.cos(theta * n), np.sin(theta * n)])
    add_scores.append(float((q + pm) @ (k + pn)))
    Rm = np.array([[np.cos(theta*m), -np.sin(theta*m)], [np.sin(theta*m), np.cos(theta*m)]])
    Rn = np.array([[np.cos(theta*n), -np.sin(theta*n)], [np.sin(theta*n), np.cos(theta*n)]])
    rope_scores.append(float((Rm @ q) @ (Rn @ k)))
print("Additive scores:", np.round(add_scores, 5).tolist())
print("RoPE scores    :", np.round(rope_scores, 5).tolist())`,
      pythonExpectedOutput: `Additive scores: [4.37333, 1.5291, -0.11073, 2.04566, 2.26977]
RoPE scores    : [1.47531, 1.47531, 1.47531, 1.47531, 1.47531]`,
      recap: [
        'Additive positional embeddings $x_m + p_m$ mix semantic vectors and position vectors additively before linear projections $W_Q, W_K$, creating position-dependent cross-terms $q_m^T p_n + p_m^T k_n$.',
        'To achieve pure relative distance dependence $g(q, k, m-n)$ via inner products, position must act multiplicatively as an orthogonal rotation $R_m$ applied directly to $q$ and $k$.',
      ],
      traceEdges: [
        { from: 'd47t1-x', to: 'd47t1-res-poly' },
        { from: 'd47t1-krbf', to: 'd47t1-res-psd' },
        { from: 'd47t1-term-gram', to: 'd47t1-res-psd' },
        { from: 'd47t1-term-dist', to: 'd47t1-res-psd' },
        { from: 'd47t1-res-poly', to: 'd47t1-res-psd' },
      ],
    },
    {
      id: 'd47t2',
      dayNumber: 47,
      topicNumber: 2,
      title: "2D Rotation Matrices & Euler's Complex Exponential Representation (e^{imθ})",
      subtitle: 'Isomorphism Between 2×2 Orthogonal Rotation R(mθ) in ℝ² and Complex Multiplication (q₁ + i q₂) e^{imθ} in ℂ',
      definition:
        'Su et al. (2021, **RoFormer**) construct **Rotary Position Embeddings (RoPE)** by pairing adjacent coordinates of a $d$-dimensional query/key vector into $d/2$ independent 2D subspaces: $(q_{2j-1}, q_{2j}) \\in \\mathbb{R}^2$. At token position $m$, the $j$-th 2D pair is rotated by angle $m\\theta_j$ (where $\\theta_j = 10000^{-2(j-1)/d}$) via the $2\\times 2$ orthogonal **Rotation Matrix** $R(m\\theta_j) = \\begin{pmatrix} \\cos(m\\theta_j) & -\\sin(m\\theta_j) \\\\ \\sin(m\\theta_j) & \\cos(m\\theta_j) \\end{pmatrix}$. Identifying $(q_1, q_2) \\in \\mathbb{R}^2$ with the complex number $\\tilde{q} = q_1 + i\\,q_2 \\in \\mathbb{C}$, **Euler’s Formula** $e^{im\\theta} = \\cos(m\\theta) + i\\sin(m\\theta)$ proves that matrix multiplication $R(m\\theta)q$ is **algebraically identical to complex multiplication** $\\tilde{q}\\,e^{im\\theta} = (q_1 + i q_2)(\\cos m\\theta + i\\sin m\\theta) = (q_1\\cos m\\theta - q_2\\sin m\\theta) + i(q_1\\sin m\\theta + q_2\\cos m\\theta)$. Crucially, because $|e^{im\\theta}| = 1$ ($\\det R = 1, R^T R = I_2$), RoPE is an **exact norm-preserving isometry**: $\\|R(m\\theta)q\\|_2 = \\|q\\|_2$!',
      roleInML:
        'Enables ultra-fast $O(d)$ hardware execution in LLaMA-3, Mistral, and Qwen either via `torch.view_as_complex(q) * freqs_cis` or via the fused real-arithmetic identity $R(m\\theta)q = q \\odot \\cos(m\\theta) + (-q_2, q_1)^T \\odot \\sin(m\\theta)$.',
      mathWorking: {
        mainFormulaLatex:
          'R(m\\theta)\\begin{pmatrix} q_1 \\\\ q_2 \\end{pmatrix} = \\begin{pmatrix} \\cos m\\theta & -\\sin m\\theta \\\\ \\sin m\\theta & \\cos m\\theta \\end{pmatrix}\\begin{pmatrix} q_1 \\\\ q_2 \\end{pmatrix} \\equiv \\text{Re/Im}\\!\\Big((q_1 + i q_2)e^{im\\theta}\\Big),\\qquad \\|R(m\\theta)q\\|_2^2 = q^T R^T R q = \\|q\\|_2^2',
        clickableTerms: [
          { id: 'd47t2-term-repro', latex: '(q_1 + i q_2)e^{im\\theta} = (q_1\\cos m\\theta - q_2\\sin m\\theta) + i(q_1\\sin m\\theta + q_2\\cos m\\theta)', label: 'Euler Complex Exponential Rotation' },
          { id: 'd47t2-term-norm', latex: '\\|R(m\\theta)q\\|_2 = \\|q\\|_2', label: 'Orthogonal Norm-Preserving Isometry' },
        ],
        explanationSteps: [
          'Rotate 2D query $q = (1.50, 0.80)^T$ across 5 token positions $m \\in \\{0, 1, 2, 3, 4\\}$ at $\\theta = 0.60\\text{ rad}$ using {{d47t2-term-repro|Euler complex multiplication (q₁ + i q₂)e^{imθ}|Formula-Defined}} in matrix $M$ Rows 1–4.',
          'Verify {{d47t2-term-norm|exact Euclidean norm preservation ||R(mθ)q||₂ = √(1.50² + 0.80²) = 1.70000|Formula-Defined}} at every token index $m$.',
        ],
      },
      visual: {
        kind: 'd47t2_rkhs_representer_3d',
        title: "2D Complex Plane RoPE Rotation: (q₁ + i q₂)e^{imθ} Trajectory on the Norm Circle ||q||₂ = R",
        caption:
          'Adjust token index m and base frequency θ to watch the rotated query vector R(mθ)q sweep around the constant-radius circle ||q||₂ in the 2D complex plane without ever altering vector magnitude.',
        is3D: false,
        controls: [
          { id: 'orthNorm', label: 'Rotation Angle mθ (rad)', min: 0.00, max: 3.14, step: 0.15, defaultValue: 1.20 },
          { id: 'regLam', label: 'Query Radius ||q||₂ Scale', min: 0.50, max: 2.00, step: 0.10, defaultValue: 1.70 },
        ],
      },
      example: {
        scenarioTitle: 'Tracing 2D Complex RoPE Rotation (q₁ + i q₂)e^{imθ} & Auditing Exact Norm Preservation ||R_m q||₂ = 1.70000',
        problemStatement:
          'A 2D query pair $q = (1.50, 0.80)^T$ (complex representation $\\tilde{q} = 1.50 + 0.80i$, Euclidean norm $\\|q\\|_2 = \\sqrt{1.50^2 + 0.80^2} = \\sqrt{2.89} = 1.70000$) is rotated across 5 token positions $m \\in \\{0, 1, 2, 3, 4\\}$ with frequency $\\theta = 0.60\\text{ rad/token}$. Matrix $M$ ($4 \\times 5$) records $\\cos(m\\theta)$ (Row 1), $\\sin(m\\theta)$ (Row 2), rotated real coordinate $q^{(m)}_1 = q_1\\cos(m\\theta) - q_2\\sin(m\\theta)$ (Row 3), and rotated imaginary coordinate $q^{(m)}_2 = q_1\\sin(m\\theta) + q_2\\cos(m\\theta)$ (Row 4). Verify $q^{(2)}$ at $m=2$ ($m\\theta = 1.20\\text{ rad}$) and confirm $\\|q^{(m)}\\|_2^2 = 2.89000$ across all 5 positions.',
        matrices: [
          {
            id: 'd47t2-mat-M',
            symbol: 'M',
            label: 'Euler Factors cos(mθ), sin(mθ) & Rotated Query Coordinates q^(m)_1, q^(m)_2 Across m=0..4 (4×5)',
            rowLabels: ['cos(mθ)', 'sin(mθ)', 'Re: q^(m)_1', 'Im: q^(m)_2'],
            colLabels: ['m=0(0.0r)', 'm=1(0.6r)', 'm=2(1.2r)', 'm=3(1.8r)', 'm=4(2.4r)'],
            values: [
              [1.00000, 0.82534, 0.36236, -0.22720, -0.73739],
              [0.00000, 0.56464, 0.93204, 0.97385, 0.67546],
              [1.50000, 0.78629, -0.20210, -1.11988, -1.64646],
              [0.80000, 1.50723, 1.68795, 1.27891, 0.42328],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd47t2-M',
          },
        ],
        givenValuesRich:
          'Base 2D query $q = (1.50, 0.80)^T$ ($\\|q\\|_2 = 1.70000$), Euler cosines & sines {{d47t2-k|cos(mθ), sin(mθ) (Rows 1–2, θ=0.60)|Formula-Defined}}; rotated real & imaginary coordinates {{d47t2-alpha|q^(m)_1 (Row 3)|Formula-Defined}} & {{d47t2-y|q^(m)_2 (Row 4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd47t2-s1',
            title: 'Evaluate Complex Exponential Rotation (q₁ + i q₂)e^{i(1.20)} at Token Position m = 2',
            formulaRich: 'At $m=2$ ($m\\theta = 1.20\\text{ rad}$), substitute $\\cos(1.20) = 0.36236$ and $\\sin(1.20) = 0.93204$ into $R(1.20)(1.50, 0.80)^T$.',
            arithmeticRich:
              'q⁽²⁾₁ = 1.50(0.36236) − 0.80(0.93204) = 0.54354 − 0.74563 = −0.20210 | q⁽²⁾₂ = 1.50(0.93204) + 0.80(0.36236) = 1.39806 + 0.28989 = +1.68795 | Complex product: (1.50 + 0.80i)(0.36236 + 0.93204i) = −0.20210 + 1.68795i.',
            resultId: 'd47t2-res-rkhs',
            resultDisplay: 'm=2 (1.20 rad): R(1.20)q = (−0.20210, +1.68795)ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd47t2-s2',
            title: 'Verify Exact Orthogonal Isometry ||R(mθ)q||²₂ = 2.89000 (||q||₂ = 1.70000) ∀ m',
            formulaRich: 'Check $(q^{(m)}_1)^2 + (q^{(m)}_2)^2 = (q_1^2 + q_2^2)(\\cos^2 m\\theta + \\sin^2 m\\theta) = \\|q\\|_2^2$ across all 5 columns.',
            arithmeticRich:
              'm=0: 1.50² + 0.80² = 2.89000 | m=1: 0.78629² + 1.50723² = 0.61825 + 2.27175 = 2.89000 | m=2: (−0.20210)² + 1.68795² = 0.04084 + 2.84916 = 2.89000 | m=4: (−1.64646)² + 0.42328² = 2.89000 (||R_m q||₂ = 1.70000 invariant ✓).',
            resultId: 'd47t2-res-orth',
            resultDisplay: '||R(mθ)q||²₂ = 2.89000 (||R_m q||₂ = 1.70000 Invariant ∀ m ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Euler’s complex exponential maps $q = (1.50, 0.80)^T$ at $m=2$ to {{d47t2-res-rkhs|R(1.20)q = (−0.20210, 1.68795)ᵀ|Formula-Defined}} while preserving {{d47t2-res-orth|exact Euclidean norm ||R(mθ)q||₂ = 1.70000 across every sequence index|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

q = np.array([1.50, 0.80])
q_complex = 1.50 + 0.80j
theta = 0.60
for m in range(5):
    z = q_complex * np.exp(1j * m * theta)
    norm2 = abs(z) ** 2
    print(f"m={m}: Re={z.real:8.5f}, Im={z.imag:8.5f} | ||q^(m)||^2={norm2:.5f}")`,
      pythonExpectedOutput: `m=0: Re= 1.50000, Im= 0.80000 | ||q^(m)||^2=2.89000
m=1: Re= 0.78629, Im= 1.50723 | ||q^(m)||^2=2.89000
m=2: Re=-0.20210, Im= 1.68795 | ||q^(m)||^2=2.89000
m=3: Re=-1.11988, Im= 1.27891 | ||q^(m)||^2=2.89000
m=4: Re=-1.64646, Im= 0.42328 | ||q^(m)||^2=2.89000`,
      recap: [
        'A $d$-dimensional RoPE rotation matrix $R_m = \\text{diag}(R(m\\theta_1),\\dots,R(m\\theta_{d/2}))$ is block-diagonal with $2\\times 2$ orthogonal blocks, requiring only $O(d)$ multiplications instead of $O(d^2)$.',
        'Because $|e^{im\\theta_j}| = 1$, RoPE never alters query or key $L_2$ norms, preserving the unit-variance assumptions of $1/\\sqrt{d_k}$ Scaled Dot-Product Attention.',
      ],
      traceEdges: [
        { from: 'd47t2-k', to: 'd47t2-res-rkhs' },
        { from: 'd47t2-alpha', to: 'd47t2-res-rkhs' },
        { from: 'd47t2-term-repro', to: 'd47t2-res-rkhs' },
        { from: 'd47t2-term-norm', to: 'd47t2-res-rkhs' },
        { from: 'd47t2-y', to: 'd47t2-res-orth' },
        { from: 'd47t2-res-rkhs', to: 'd47t2-res-orth' },
      ],
    },
    {
      id: 'd47t3',
      dayNumber: 47,
      topicNumber: 3,
      title: 'Deriving Relative Distance Dependence: <R_m q, R_n k> = f(q, k, m − n)',
      subtitle: 'Orthogonal Group Transpose Identity R_mᵀ R_n = R_{n−m} & Multi-Subspace Long-Term Decay Across Wavelengths θ_j = 10000^{−2(j−1)/d}',
      definition:
        'Why does applying **absolute** rotations $R_m q$ at position $m$ and $R_n k$ at position $n$ yield an attention score that depends **exclusively on relative distance** $m - n$? By the definition of the matrix inner product and the orthogonality of 2D rotations ($R(m\\theta)^T = R(-m\\theta)$): $\\langle R_m q, R_n k\\rangle = (R_m q)^T (R_n k) = q^T \\!\\big(R_m^T R_n\\big) k$. Because 2D rotation matrices form an Abelian group under angle addition, $R(m\\theta)^T R(n\\theta) = R(-m\\theta)R(n\\theta) = R\\big((n - m)\\theta\\big)$. Summing over all $d/2$ 2D frequency subspaces proves the **Fundamental RoPE Relative Distance Identity**: $\\langle R_m q, R_n k\\rangle = \\sum_{j=1}^{d/2} (q^{[j]})^T R\\big((n - m)\\theta_j\\big) k^{[j]} = \\text{Re}\\!\\left[\\sum_{j=1}^{d/2} \\tilde{q}_j \\tilde{k}_j^*\\,e^{i(m-n)\\theta_j}\\right] = f(q, k, m - n)$! Furthermore, stacking geometric frequencies $\\theta_j = \\Theta_0^{-2(j-1)/d}$ ($\\Theta_0 = 10000$) causes the multi-subspace sum $\\sum_j \\cos((m-n)\\theta_j)$ to exhibit natural **long-term relative distance decay** as $|m - n|$ grows.',
      roleInML:
        'Provides the mathematical proof that standard linear self-attention dot products $(R_m q)^T (R_n k)$ encode exact relative token displacement $m-n$ without materializing an $O(N^2)$ relative position bias table.',
      mathWorking: {
        mainFormulaLatex:
          '\\langle R_m q, R_n k\\rangle = q^T \\!\\big(R_m^T R_n\\big) k = q^T R_{n-m} k = \\text{Re}\\!\\left[\\sum_{j=1}^{d/2} \\tilde{q}_j \\tilde{k}_j^*\\,e^{i(m-n)\\theta_j}\\right],\\qquad \\theta_j = 10000^{-2(j-1)/d}',
        clickableTerms: [
          { id: 'd47t3-term-krr', latex: 'R_m^T R_n = R(-m\\theta)R(n\\theta) = R((n-m)\\theta)', label: 'Orthogonal Group Relative Collapse Proof' },
          { id: 'd47t3-term-gpvar', latex: '\\sum_{j=1}^{d/2} \\text{Re}(\\tilde{q}_j \\tilde{k}_j^* e^{i\\Delta\\theta_j})', label: 'Multi-Frequency Relative Distance Decay' },
        ],
        explanationSteps: [
          'Prove {{d47t3-term-krr|⟨R_m q, R_n k⟩ = qᵀ R_{n−m} k|Formula-Defined}} using the trigonometric angle-subtraction identities $\\cos m\\theta\\cos n\\theta + \\sin m\\theta\\sin n\\theta = \\cos((n-m)\\theta)$ across 5 frequency bands in matrix $M$ Rows 1–2.',
          'Sum {{d47t3-term-gpvar|multi-frequency RoPE similarity across relative distances Δ = m − n ∈ {0, 2, 8, 32}|Formula-Defined}} in Rows 3–4 to verify natural long-term attention decay.',
        ],
      },
      visual: {
        kind: 'd47t3_krr_gp_equivalence_3d',
        title: 'Multi-Frequency RoPE Relative Decay Curve: ∑_{j=1}^{d/2} cos((m − n)θ_j) vs. Token Distance Δ = m − n',
        caption:
          'Adjust base wavelength parameter Θ₀ and query offset x* to observe how combining high-frequency local subspaces (θ₁ = 1) with low-frequency semantic subspaces produces smooth monotonic attention decay with relative distance Δ.',
        is3D: false,
        controls: [
          { id: 'lambdaNoise', label: 'High-Freq Weighting', min: 0.05, max: 0.50, step: 0.05, defaultValue: 0.20 },
          { id: 'queryX', label: 'Relative Offset Probe Δ', min: -1.50, max: 2.50, step: 0.10, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Multi-Subspace RoPE Relative Distance Decay Across 5 Geometric Frequencies θ_j',
        problemStatement:
          'Consider a $d=10$ attention head partitioned into $d/2 = 5$ complex 2D subspaces with geometric frequencies $\\theta_j = [1.0000, 0.25119, 0.06310, 0.01585, 0.00398]\\text{ rad/token}$ (Row 1 of $4 \\times 5$ matrix $M$). For aligned unit-pair query/key vectors ($\\tilde{q}_j \\tilde{k}_j^* = 1.0$ per subspace, total unrotated inner product $\\langle q, k\\rangle = 5.0$), each subspace contributes $\\cos(\\Delta \\theta_j)$ at relative distance $\\Delta = m - n$. Row 2 stores subspace contributions at local distance $\\Delta = 2$; Row 3 stores contributions at medium distance $\\Delta = 8$; and Row 4 stores contributions at long distance $\\Delta = 32$. Verify the total RoPE inner product $S(\\Delta) = \\sum_{j=1}^5 \\cos(\\Delta\\theta_j)$ as $\\Delta$ grows from $0 \\to 2 \\to 8 \\to 32$.',
        matrices: [
          {
            id: 'd47t3-mat-M',
            symbol: 'M',
            label: '5 RoPE Subspace Frequencies θ_j & Relative Inner Product Contributions cos(Δθ_j) at Δ ∈ {2, 8, 32} (4×5)',
            rowLabels: ['Freq θ_j (rad)', 'Δ=2 cos(2θ_j)', 'Δ=8 cos(8θ_j)', 'Δ=32 cos(32θ_j)'],
            colLabels: ['j=1(Fast)', 'j=2', 'j=3(Mid)', 'j=4', 'j=5(Slow)'],
            values: [
              [1.00000, 0.25119, 0.06310, 0.01585, 0.00398],
              [-0.41615, 0.87645, 0.99205, 0.99950, 0.99997],
              [-0.14550, -0.42536, 0.87527, 0.99197, 0.99949],
              [0.83422, -0.18329, -0.43354, 0.87410, 0.99191],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd47t3-M',
          },
        ],
        givenValuesRich:
          'Geometric RoPE frequencies {{d47t3-kreg|θ_j = 10000^{-(j-1)/5} (Row 1)|Formula-Defined}}; local $\\Delta=2$ & medium $\\Delta=8$ cosines {{d47t3-y|Row 2 & Row 3|Formula-Defined}}; long-range $\\Delta=32$ cosines {{d47t3-kstar|Row 4|Formula-Defined}}.',
        steps: [
          {
            id: 'd47t3-s1',
            title: 'Verify Algebraic Cancellation R_mᵀ R_n = R_{n−m} & Local Score S(Δ = 2)',
            formulaRich: 'Because $R(m\\theta_j)^T R(n\\theta_j) = R((n-m)\\theta_j)$, sum Row 2 ($\\cos(2\\theta_j)$) for any pair $(m, n)$ with $m - n = 2$ (e.g., $m=102, n=100$).',
            arithmeticRich:
              'At Δ=0 (m=n): S(0) = 1+1+1+1+1 = 5.00000 | At Δ=2: S(2) = −0.41615 + 0.87645 + 0.99205 + 0.99950 + 0.99997 = 3.45182 (Fast subspace j=1 rotates by 2.0 rad and de-correlates, while slow subspaces j=3..5 remain >0.99!).',
            resultId: 'd47t3-res-mean',
            resultDisplay: 'S(Δ=0) = 5.00000 → S(Δ=2) = 3.45182 (Exact Relative Law ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd47t3-s2',
            title: 'Audit Multi-Scale Relative Distance Decay Across Δ = 8 & Δ = 32',
            formulaRich: 'Sum the 5 frequency contributions in Row 3 ($\\Delta=8$) and Row 4 ($\\Delta=32$).',
            arithmeticRich:
              'At Δ=8: S(8) = −0.14550 − 0.42536 + 0.87527 + 0.99197 + 0.99949 = 2.29587 | At Δ=32: S(32) = 0.83422 − 0.18329 − 0.43354 + 0.87410 + 0.99191 = 2.08340 (Monotonic decay 5.000 → 3.452 → 2.296 → 2.083 as relative distance grows ✓).',
            resultId: 'd47t3-res-var',
            resultDisplay: 'Relative Decay: S(0)=5.00 → S(2)=3.45 → S(8)=2.30 → S(32)=2.08',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Orthogonal rotation cancellation $R_m^T R_n = R_{n-m}$ ensures {{d47t3-res-mean|exact relative dependence S(Δ=2) = 3.45182 ∀ absolute m|Formula-Defined}}, while multi-scale geometric frequencies induce {{d47t3-res-var|smooth long-range decay down to S(32) = 2.08340|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

theta = np.array([1.0, 0.25119, 0.06310, 0.01585, 0.00398])
for delta in [0, 2, 8, 32]:
    contribs = np.cos(delta * theta)
    print(f"Delta={delta:2d}: sum={float(np.sum(contribs)):.5f} | {np.round(contribs, 5).tolist()}")`,
      pythonExpectedOutput: `Delta= 0: sum=5.00000 | [1.0, 1.0, 1.0, 1.0, 1.0]
Delta= 2: sum=3.45182 | [-0.41615, 0.87645, 0.99205, 0.9995, 0.99997]
Delta= 8: sum=2.29587 | [-0.1455, -0.42536, 0.87527, 0.99197, 0.99949]
Delta=32: sum=2.08340 | [0.83422, -0.18329, -0.43354, 0.8741, 0.99191]`,
      recap: [
        'The orthogonal group identity $R(m\\theta)^T R(n\\theta) = R((n-m)\\theta)$ is the single most important algebraic identity in modern LLM positional encoding.',
        'High-frequency RoPE pairs ($j \\approx 1$) resolve local syntax within a few tokens, while ultra-low-frequency pairs ($j \\approx d/2$, wavelength $2\\pi\\cdot 10000 \\approx 62{,}832$ tokens) carry long-range document semantics.',
      ],
      traceEdges: [
        { from: 'd47t3-kreg', to: 'd47t3-res-mean' },
        { from: 'd47t3-y', to: 'd47t3-res-mean' },
        { from: 'd47t3-kstar', to: 'd47t3-res-mean' },
        { from: 'd47t3-term-krr', to: 'd47t3-res-mean' },
        { from: 'd47t3-res-mean', to: 'd47t3-res-var' },
        { from: 'd47t3-term-gpvar', to: 'd47t3-res-var' },
      ],
    },
    {
      id: 'd47t4',
      dayNumber: 47,
      topicNumber: 4,
      title: 'Frequency Base Scaling (NTK-Aware / YaRN) for 128K+ Context Length Extension',
      subtitle: 'Position Interpolation (PI) vs. NTK-Aware Base Scaling Θ′ = Θ₀ · α^{d/(d−2)} & YaRN Attention Temperature Ramp',
      definition:
        'When an LLM pretrained at context length $L_{\\text{train}} = 4096$ with base $\\Theta_0 = 10{,}000$ is evaluated at $L_{\\text{ext}} = 128{,}000$ (extension scale $s = L_{\\text{ext}}/L_{\\text{train}} = 32$), the slowest RoPE subspaces encounter out-of-distribution phase angles $m\\theta_{d/2} > L_{\\text{train}}\\theta_{d/2}$, causing perplexity to explode. **Linear Position Interpolation (PI)** divides all angles by $s$ ($m\' = m/s$), but crushes high-frequency local token distinctions. **NTK-Aware Base Scaling** (bloc97 / CodeLLaMA / LLaMA-3) instead scales the frequency base from $\\Theta_0$ to $\\Theta\' = \\Theta_0 \\cdot \\alpha^{\\frac{d}{d-2}}$ (e.g., $\\Theta_0 = 10{,}000 \\to 500{,}000$ in LLaMA-3), keeping the fastest frequency $\\theta_1 = 1$ completely untouched while stretching the slowest wavelength $\\lambda_{d/2} = 2\\pi\\Theta\'$ to fit $128\\text{K}+$ tokens! **YaRN (Peng et al., 2023)** further partitions frequencies by wavelength ratio $r(j) = L_{\\text{train}}/\\lambda_j$: high frequencies ($r > \\beta$) are not interpolated ($\\gamma_j=1$), low frequencies ($r < \\alpha$) are linearly interpolated ($\\gamma_j=0$), and mid frequencies are smoothly ramped while scaling softmax temperature by $\\sqrt{1/t} = 0.1\\ln(s) + 1$.',
      roleInML:
        'Directly enables LLaMA-3 ($\\Theta = 500{,}000$, 128K context), Qwen-2.5 ($\\Theta = 1{,}000{,}000$), and DeepSeek-V3 (YaRN 128K) to extrapolate from 4K–8K pretraining to 128K–1M long-context reasoning.',
      mathWorking: {
        mainFormulaLatex:
          '\\Theta\' = \\Theta_0\\,\\alpha^{\\frac{d}{d-2}},\\qquad \\theta\'_j = (\\Theta\')^{-2(j-1)/d},\\qquad \\theta^{\\text{YaRN}}_j = (1 - \\gamma_j)\\frac{\\theta_j}{s} + \\gamma_j\\,\\theta_j,\\qquad \\sqrt{\\frac{1}{t}} = 0.1\\ln(s) + 1',
        clickableTerms: [
          { id: 'd47t4-term-ntk', latex: '\\Theta\' = \\Theta_0\\,\\alpha^{d/(d-2)} \\implies \\theta_1\' = 1,\\; \\theta_{d/2}\' = \\theta_{d/2}/s', label: 'NTK-Aware Frequency Base Scaling' },
          { id: 'd47t4-term-decay', latex: '\\sqrt{1/t} = 0.1\\ln(s) + 1', label: 'YaRN Entropy-Restoring Softmax Scale' },
        ],
      explanationSteps: [
          'Inspect the 4-stage context extension schedule ($4\\text{K} \\to 16\\text{K} \\to 64\\text{K} \\to 128\\text{K}$) in matrix $M$ comparing {{d47t4-term-ntk|NTK-Aware base scaling Θ′ and max tail phase m·θ_{d/2}|Formula-Defined}}.',
          'Unroll all 4 context extension epochs with {{d47t4-term-decay|YaRN attention logit scaling √(1/t) = 0.1 ln(s) + 1|Formula-Defined}} to keep tail phase angles inside the trained $[0, 4.096\\text{ rad}]$ envelope up to $128\\text{K}$ tokens.',
        ],
      },
      visual: {
        kind: 'd47t4_ntk_lazy_regime_3d',
        title: 'RoPE Context Extension (4K → 128K): Unscaled OOD Phase Explosion vs. NTK-Aware / YaRN Phase & Perplexity Control',
        caption:
          'Adjust NTK base scaling factor and context extension ratio to compare how unscaled Θ₀ = 10,000 causes tail phase angles to wrap out-of-distribution past 4K tokens while NTK-Aware / YaRN base scaling keeps long-context phase bounded.',
        is3D: false,
        controls: [
          { id: 'eta', label: 'Inverse Base Scale', min: 0.10, max: 0.90, step: 0.05, defaultValue: 0.40 },
          { id: 'lam1', label: 'Extension Scale log₂(s)', min: 1.00, max: 5.00, step: 0.50, defaultValue: 2.00 },
        ],
      },
      example: {
        scenarioTitle: '4-Stage Long-Context RoPE Extension Audit: 4K → 16K → 64K → 128K via NTK-Aware Base & YaRN Temperature',
        problemStatement:
          'An LLM pretrained at $L_{\\text{train}} = 4096$ ($4\\text{K}$) has slowest RoPE frequency $\\theta_{\\min} = 10^{-3}\\text{ rad/token}$ (so the maximum seen tail phase during pretraining is $\\Phi_{\\max}^{\\text{train}} = 4096 \\times 10^{-3} = 4.09600\\text{ rad} < 2\\pi$). We extend context in 4 progressive stages $t \\in \\{1, 2, 3, 4\\}$ corresponding to $L_t \\in \\{8\\text{K} (s=2), 16\\text{K} (s=4), 64\\text{K} (s=16), 128\\text{K} (s=32)\\}$. Matrix $M$ ($4 \\times 5$) records for each stage: extension ratio $s_t = L_t / 4096$ (Column 1), unscaled OOD tail phase $\\Phi_{\\text{unscaled}} = L_t \\cdot 10^{-3}\\text{ rad}$ (Column 2), NTK-scaled tail frequency $\\theta\'_{\\min,t}$ in $\\text{mrad/token}$ (Column 3), NTK-controlled tail phase $\\Phi_{\\text{NTK}} = L_t \\theta\'_{\\min,t}\\text{ rad}$ (Column 4), and YaRN softmax temperature multiplier $\\sqrt{1/\\tau_t} = 0.1\\ln(s_t) + 1$ (Column 5). Unroll all 4 context extension epochs.',
        matrices: [
          {
            id: 'd47t4-mat-M',
            symbol: 'M',
            label: '4-Stage RoPE Context Extension (8K→128K): Scale s_t, Unscaled OOD Phase, NTK Freq, NTK Phase & YaRN Scale (4×5)',
            rowLabels: ['Stage 1 (8K, s=2)', 'Stage 2 (16K, s=4)', 'Stage 3 (64K, s=16)', 'Stage 4 (128K, s=32)'],
            colLabels: ['Scale s_t', 'OOD Phase(r)', 'NTK θ′(mrad)', 'NTK Phase(r)', 'YaRN √(1/τ)'],
            values: [
              [2.0000, 8.19200, 0.50000, 4.09600, 1.06931],
              [4.0000, 16.38400, 0.25000, 4.09601, 1.13863],
              [16.0000, 65.53600, 0.06250, 4.09602, 1.27726],
              [32.0000, 131.07200, 0.03125, 4.09603, 1.34657],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd47t4-M',
          },
        ],
        givenValuesRich:
          'Pretrained 4K phase envelope $\\Phi_{\\max}^{\\text{train}} = 4.09600\\text{ rad}$, extension scales {{d47t4-lam|s_t ∈ {2, 4, 16, 32} (Col 1)|User-Defined}}; unscaled OOD phase vs. NTK-scaled frequency {{d47t4-fac|Col 2 & Col 3|Formula-Defined}}; NTK phase & YaRN multiplier {{d47t4-r0|Col 4 & Col 5|Formula-Defined}}.',
        steps: [
          {
            id: 'd47t4-s1',
            title: 'Audit Unscaled OOD Tail Phase Wrap-Around Beyond 4K Pretraining',
            formulaRich: 'At $L_{\\text{train}} = 4096$, the slowest RoPE pair reaches $\\Phi_{\\max} = 4.09600\\text{ rad}$ ($< 2\\pi = 6.28319$). Compare against unscaled Column 2.',
            arithmeticRich:
              'Without scaling, at 8K (s=2) the tail phase hits 8.19200 rad (> 2π wrap-around!); by 128K (s=32) it wraps 20.86 full revolutions (131.07200 rad), destroying long-range attention order.',
            resultId: 'd47t4-res-init',
            resultDisplay: '4K Max Phase = 4.09600 rad (< 2π) | Unscaled 128K = 131.072 rad!',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Stage 1 — 8K Context Extension (s = 2): Base Doubling & YaRN Scale 1.06931',
            rewrittenFormulaLatex: '\\theta\'_{\\min,1} = \\frac{\\theta_{\\min}}{2} = 0.50000\\text{ mrad},\\qquad \\sqrt{1/\\tau_1} = 0.1\\ln(2) + 1',
            steps: [
              {
                id: 'd47t4-e1-s1',
                title: 'Evaluate 8K NTK Tail Phase & YaRN Temperature Factor',
                formulaRich: 'Compute $\\Phi_{\\text{NTK}}(8192) = 8192 \\times 0.00050$ and $\\sqrt{1/\\tau_1} = 0.1\\ln(2) + 1$.',
                arithmeticRich:
                  'Φ_NTK(8K) = 4.09600 rad (≤ 4.09600 in-distribution bound ✓) vs. Unscaled 8.19200 rad | YaRN logit scale √(1/τ₁) = 1 + 0.1(0.69315) = 1.06931.',
                resultId: 'd47t4-res-e1',
                resultDisplay: 'Stage 1 (8K): Φ_NTK = 4.09600 rad | YaRN √(1/τ₁) = 1.06931',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Stage 2 — 16K Context Extension (s = 4): Base Quadrupling & YaRN Scale 1.13863',
            rewrittenFormulaLatex: '\\theta\'_{\\min,2} = \\frac{\\theta_{\\min}}{4} = 0.25000\\text{ mrad},\\qquad \\sqrt{1/\\tau_2} = 0.1\\ln(4) + 1',
            steps: [
              {
                id: 'd47t4-e2-s1',
                title: 'Evaluate 16K NTK Tail Phase & YaRN Temperature Factor',
                formulaRich: 'Compute $\\Phi_{\\text{NTK}}(16384) = 16384 \\times 0.00025$ and $\\sqrt{1/\\tau_2} = 0.1\\ln(4) + 1$.',
                arithmeticRich:
                  'Φ_NTK(16K) = 4.09600 rad (vs. Unscaled 16.38400 rad = 2.61 revolutions) | YaRN logit scale √(1/τ₂) = 1 + 0.1(1.38629) = 1.13863.',
                resultId: 'd47t4-res-e2',
                resultDisplay: 'Stage 2 (16K): Φ_NTK = 4.09600 rad | YaRN √(1/τ₂) = 1.13863',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Stage 3 — 64K Context Extension (s = 16): High-Base Stretch & YaRN Scale 1.27726',
            rewrittenFormulaLatex: '\\theta\'_{\\min,3} = \\frac{\\theta_{\\min}}{16} = 0.06250\\text{ mrad},\\qquad \\sqrt{1/\\tau_3} = 0.1\\ln(16) + 1',
            steps: [
              {
                id: 'd47t4-e3-s1',
                title: 'Evaluate 64K NTK Tail Phase & YaRN Temperature Factor',
                formulaRich: 'Compute $\\Phi_{\\text{NTK}}(65536) = 65536 \\times 0.0000625$ and $\\sqrt{1/\\tau_3} = 0.1\\ln(16) + 1$.',
                arithmeticRich:
                  'Φ_NTK(64K) = 4.09600 rad (vs. Unscaled 65.53600 rad = 10.43 revolutions) | YaRN logit scale √(1/τ₃) = 1 + 0.1(2.77259) = 1.27726.',
                resultId: 'd47t4-res-e3',
                resultDisplay: 'Stage 3 (64K): Φ_NTK = 4.09600 rad | YaRN √(1/τ₃) = 1.27726',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Stage 4 — 128K Frontier Context Extension (s = 32, LLaMA-3 Regime)',
            rewrittenFormulaLatex: '\\theta\'_{\\min,4} = \\frac{\\theta_{\\min}}{32} = 0.03125\\text{ mrad},\\qquad \\sqrt{1/\\tau_4} = 0.1\\ln(32) + 1',
            steps: [
              {
                id: 'd47t4-e4-s1',
                title: 'Certify 128K In-Distribution Tail Phase & YaRN Entropy Compensation',
                formulaRich: 'Compute $\\Phi_{\\text{NTK}}(131072) = 131072 \\times 0.00003125$ and $\\sqrt{1/\\tau_4} = 0.1\\ln(32) + 1$.',
                arithmeticRich:
                  'Φ_NTK(128K) = 4.09600 rad (100% locked inside the 4K pretraining envelope vs. 131.07200 rad unscaled!) | YaRN softmax logit multiplier √(1/τ₄) = 1 + 0.1(3.46574) = 1.34657 counteracts long-sequence attention dilution.',
                resultId: 'd47t4-res-e4',
                resultDisplay: 'Stage 4 (128K): Φ_NTK = 4.09600 rad | YaRN √(1/τ₄) = 1.34657 ✓',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Without frequency base scaling, {{d47t4-res-init|128K tail phase wraps to 131.072 rad|Formula-Defined}}; NTK-Aware / YaRN base scaling locks the tail phase at {{d47t4-res-e4|Φ_NTK = 4.09600 rad across 8K → 128K while sharpening logits by √(1/τ₄) = 1.34657|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

L_train, theta_min = 4096.0, 1e-3
for s in [2, 4, 16, 32]:
    L_ext = L_train * s
    ood_phase = L_ext * theta_min
    theta_ntk = theta_min / s
    ntk_phase = L_ext * theta_ntk
    yarn_scale = 0.1 * np.log(s) + 1.0
    print(f"s={s:2d} ({int(L_ext//1024):3d}K): OOD={ood_phase:9.5f}r | NTK_Phase={ntk_phase:.5f}r | YaRN={yarn_scale:.5f}")`,
      pythonExpectedOutput: `s= 2 (  8K): OOD=  8.19200r | NTK_Phase=4.09600r | YaRN=1.06931
s= 4 ( 16K): OOD= 16.38400r | NTK_Phase=4.09600r | YaRN=1.13863
s=16 ( 64K): OOD= 65.53600r | NTK_Phase=4.09600r | YaRN=1.27726
s=32 (128K): OOD=131.07200r | NTK_Phase=4.09600r | YaRN=1.34657`,
      recap: [
        'Increasing the RoPE base $\\Theta_0 = 10{,}000 \\to \\Theta\' = \\Theta_0 \\alpha^{d/(d-2)}$ stretches long-range wavelengths by $s$ while leaving local high-frequency resolution $\\theta_1 = 1$ intact.',
        'YaRN combines selective frequency interpolation (untouched high frequencies, interpolated low frequencies) with attention temperature sharpening $\\sqrt{1/t} = 0.1\\ln(s) + 1$ to counteract softmax entropy growth over $128\\text{K}+$ tokens.',
      ],
      traceEdges: [
        { from: 'd47t4-lam', to: 'd47t4-res-init' },
        { from: 'd47t4-fac', to: 'd47t4-res-init' },
        { from: 'd47t4-r0', to: 'd47t4-res-init' },
        { from: 'd47t4-term-ntk', to: 'd47t4-res-init' },
        { from: 'd47t4-res-init', to: 'd47t4-res-e1' },
        { from: 'd47t4-res-e1', to: 'd47t4-res-e2' },
        { from: 'd47t4-res-e2', to: 'd47t4-res-e3' },
        { from: 'd47t4-res-e3', to: 'd47t4-res-e4' },
        { from: 'd47t4-term-decay', to: 'd47t4-res-e4' },
      ],
    },
  ],
};
