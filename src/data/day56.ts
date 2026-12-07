import { DayModule } from '../types/notes';

export const day56Module: DayModule = {
  dayNumber: 56,
  title: 'Contrastive Learning & InfoNCE Loss Bounds',
  shortLabel: 'Day 56 · InfoNCE & CLIP',
  mlApplication: 'Vision-Language Contrastive Pre-Training & Semantic Search',
  topics: [
    // =========================================================================
    // TOPIC 1: Cosine Similarity Alignment on Unit Hyperspheres with Temperature τ
    // =========================================================================
    {
      id: 'd56t1',
      dayNumber: 56,
      topicNumber: 1,
      title: 'Cosine Similarity Alignment on Unit Hyperspheres with Temperature τ',
      subtitle:
        'L2-normalizing embeddings onto S^{d−1}, identity ||u − v||₂² = 2(1 − u^T v), and temperature scaling l_ij = (u_i^T v_j)/τ',
      definition:
        'In modern representation learning (SimCLR, CLIP, DINO, BGE/E5 dense retrievers), raw encoder outputs $\\tilde{u}, \\tilde{v} \\in \\mathbb{R}^d$ are projected onto the **unit hypersphere** $\\mathbb{S}^{d-1} = \\{z \\in \\mathbb{R}^d : \\|z\\|_2 = 1\\}$ via $\\ell_2$-normalization: {{d56t1-term-l2norm|u = \\frac{\\tilde{u}}{\\|\\tilde{u}\\|_2},\\quad v = \\frac{\\tilde{v}}{\\|\\tilde{v}\\|_2}|Formula-Defined}}. On $\\mathbb{S}^{d-1}$, the inner product equals the cosine similarity {{d56t1-term-cos|\\cos\\theta_{ij} = u_i^T v_j \\in [-1, 1]|Formula-Defined}} and is linked to squared chordal Euclidean distance by {{d56t1-term-chord|\\|u_i - v_j\\|_2^2 = \\|u_i\\|_2^2 + \\|v_j\\|_2^2 - 2u_i^T v_j = 2(1 - u_i^T v_j)|Formula-Defined}}. Dividing the bounded cosine similarity by a learnable **temperature parameter** $\\tau > 0$ (typically $\\tau \\in [0.01, 0.10]$) produces the contrastive logit {{d56t1-term-logit|\\ell_{ij} = \\frac{u_i^T v_j}{\\tau}|Formula-Defined}}, expanding the dynamic range $[-1, 1]$ to $[-1/\\tau, +1/\\tau]$ so softmax probabilities can approach $1.0$.',
      roleInML:
        'Without temperature scaling ($\\tau = 1$), a perfect positive pair ($u_i^T v_i = 1$) vs. $N-1$ orthogonal negatives ($u_i^T v_j = 0$) can never achieve softmax probability higher than $e^1 / (e^1 + N - 1)$ (just $0.26\\%$ for batch size $N = 1024$!). Setting $\\tau = 0.05$ expands the positive logit to $1/0.05 = +20.0$, allowing $e^{20} / (e^{20} + 1023) = 99.9998\\%$ confidence.',
      mathWorking: {
        mainFormulaLatex:
          'u_i = \\frac{\\tilde{u}_i}{\\|\\tilde{u}_i\\|_2} \\in \\mathbb{S}^{d-1},\\qquad \\|u_i - v_j\\|_2^2 = 2(1 - u_i^T v_j),\\qquad \\ell_{ij} = \\frac{u_i^T v_j}{\\tau},\\qquad P_{ij} = \\frac{\\exp(u_i^T v_j / \\tau)}{\\sum_{k=1}^N \\exp(u_i^T v_k / \\tau)}',
        clickableTerms: [
          {
            id: 'd56t1-term-l2norm',
            latex: 'u = \\tilde{u} / \\|\\tilde{u}\\|_2 \\in \\mathbb{S}^{d-1}',
            label: 'Unit Hypersphere L2 Projection',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t1-term-cos',
            latex: '\\cos\\theta_{ij} = u_i^T v_j \\in [-1, 1]',
            label: 'Bounded Cosine Similarity Inner Product',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t1-term-chord',
            latex: '\\|u_i - v_j\\|_2^2 = 2(1 - u_i^T v_j)',
            label: 'Hyperspherical Chord-to-Cosine Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t1-term-logit',
            latex: '\\ell_{ij} = \\frac{u_i^T v_j}{\\tau}',
            label: 'Temperature-Scaled Contrastive Logit',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Eliminating Norm Gaming via $\\mathbb{S}^{d-1}$ Projection)**: If embeddings were unnormalized, a network could inflate logits $\\tilde{u}_i^T \\tilde{v}_i \\to \\infty$ trivially by scaling weight norms without learning angular semantics; {{d56t1-term-l2norm|L2 normalization|Formula-Defined}} restricts all embeddings to $\\|u\\|_2 = 1$.',
          '**Step 2 (Exact Equivalence to Spherical Gaussian Kernel)**: By {{d56t1-term-chord|\\|u_i - v_j\\|_2^2 = 2(1 - u_i^T v_j)|Formula-Defined}}, the softmax kernel $\\exp(u_i^T v_j / \\tau) = e^{1/\\tau}\\exp\\!\\left(-\\frac{\\|u_i - v_j\\|_2^2}{2\\tau}\\right)$ is an isotropic Gaussian RBF kernel on the sphere with bandwidth $\\sigma^2 = \\tau$ (or a von Mises-Fisher density with concentration $\\kappa = 1/\\tau$).',
          '**Step 3 (Role of Temperature $\\tau$)**: Small $\\tau$ sharpens the softmax onto the hardest nearest-neighbor negatives, whereas large $\\tau$ treats all negatives uniformly.',
        ],
      },
      visual: {
        kind: 'd56t1_hypersphere_cosine_temp_3d',
        title: 'Unit Hypersphere Cosine Alignment & Temperature-Scaled Softmax Concentration exp(cos θ / τ)',
        caption:
          'Adjust the contrastive temperature τ to observe how the von Mises-Fisher angular density exp(cos θ / τ) concentrates around θ = 0 on the unit circle/hypersphere.',
        is3D: false,
        controls: [
          {
            id: 'tempTau',
            label: 'Contrastive Temperature (τ)',
            min: 0.05,
            max: 0.5,
            step: 0.05,
            defaultValue: 0.1,
          },
        ],
      },
      example: {
        scenarioTitle: 'Computing Cosine Alignment, Chordal Distance & Temperature-Scaled Softmax Across 5 Candidate Embeddings',
        problemStatement:
          'A query embedding $u \\in \\mathbb{S}^4$ ($\\|u\\|_2 = 1$) is compared against 5 unit-normalized candidate document embeddings $v_1, \\dots, v_5 \\in \\mathbb{S}^4$ (where $v_1$ is the positive match and $v_2,\\dots,v_5$ are negatives) under temperature $\\tau = 0.10$ ($1/\\tau = 10.0$). The $4 \\times 5$ matrix $M_{\\text{sphere}}$ stores the 5D query vector $u$ (Row 1), the positive candidate $v_1$ (Row 2), the hardest negative candidate $v_2$ (Row 3), and the pre-computed cosine similarities $s_j = u^T v_j$ across all 5 candidates $j \\in \\{1,\\dots,5\\}$ (Row 4). Verify $s_1 = u^T v_1$, $s_2 = u^T v_2$, and the chordal distance $\\|u - v_1\\|_2^2 = 2(1 - s_1)$, then compute the temperature-scaled logits $\\ell_j = s_j / \\tau$ and the positive softmax probability $P_1$ (comparing $\\tau = 0.10$ vs. unscaled $\\tau = 1.00$).',
        matrices: [
          {
            id: 'd56t1-M',
            symbol: 'M_sphere',
            label: '5D Unit Query u, Positive v_1, Hard Negative v_2 & Candidate Cosine Similarities s_j (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Unit Query Embedding u)',
              'Row 2 (Positive Candidate v_1)',
              'Row 3 (Hard Negative Candidate v_2)',
              'Row 4 (Cosine Similarities s_1..s_5 = u^T v_j)',
            ],
            colLabels: ['Coord/Cand 1', 'Coord/Cand 2', 'Coord/Cand 3', 'Coord/Cand 4', 'Coord/Cand 5'],
            values: [
              [0.6, -0.4, 0.5, -0.3, 0.37417],
              [0.55, -0.35, 0.52, -0.25, 0.49102],
              [0.3, -0.2, 0.25, -0.1, 0.89582],
              [0.98872, 0.75021, 0.42, 0.15, -0.2501],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd56t1-M',
          },
        ],
        givenValuesRich:
          'Contrastive temperature {{d56t1-tau|\\tau = 0.10|User-Defined}} (inverse temperature $1/\\tau = 10.0$) vs. unscaled baseline $\\tau_0 = 1.00$.',
        steps: [
          {
            id: 'd56t1-s1',
            title: 'Verify Cosine Alignment s_1 = u^T v_1, Hard Negative s_2 = u^T v_2 & Chordal Distance ||u − v_1||₂²',
            formulaRich:
              '$$s_1 = u^T v_1,\\quad \\|u - v_1\\|_2^2 = 2(1 - s_1)$$',
            arithmeticRich:
              'Taking inner products of Row 1 query $u$ ({{d56t1-M-r0c0|0.6|User-Defined}}, {{d56t1-M-r0c1|-0.4|User-Defined}}, {{d56t1-M-r0c2|0.5|User-Defined}}, {{d56t1-M-r0c3|-0.3|User-Defined}}, {{d56t1-M-r0c4|0.37417|User-Defined}}) with Row 2 positive $v_1$ ({{d56t1-M-r1c0|0.55|User-Defined}}, {{d56t1-M-r1c1|-0.35|User-Defined}}, {{d56t1-M-r1c2|0.52|User-Defined}}, {{d56t1-M-r1c3|-0.25|User-Defined}}, {{d56t1-M-r1c4|0.49102|User-Defined}}) and Row 3 hard negative $v_2$ ({{d56t1-M-r2c0|0.3|User-Defined}}, {{d56t1-M-r2c1|-0.2|User-Defined}}, {{d56t1-M-r2c2|0.25|User-Defined}}, {{d56t1-M-r2c3|-0.1|User-Defined}}, {{d56t1-M-r2c4|0.89582|User-Defined}}): | $s_1 = 0.33 + 0.14 + 0.26 + 0.075 + 0.18372 = 0.98872$, and chordal squared distance $\\|u - v_1\\|_2^2 = 2(1 - 0.98872) = 0.02256$. | $s_2 = 0.18 + 0.08 + 0.125 + 0.03 + 0.33521 = 0.75021$ → {{d56t1-res-cos|s_1 = 0.98872,\\; \\|u - v_1\\|_2^2 = 0.02256,\\; s_2 = 0.75021|Formula-Defined}}.',
            resultId: 'd56t1-res-cos',
            resultDisplay: 's_1 = 0.98872, ||u − v_1||₂² = 0.02256, s_2 = 0.75021',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd56t1-s2',
            title: 'Evaluate Temperature-Scaled Logits l_j = s_j / τ & Positive Retrieval Probability P_1(τ=0.10)',
            formulaRich:
              '$$\\ell_j = \\frac{s_j}{{{d56t1-tau|\\tau|User-Defined}}},\\quad P_1(\\tau) = \\frac{\\exp(s_1 / \\tau)}{\\sum_{j=1}^5 \\exp(s_j / \\tau)}$$',
            arithmeticRich:
              'Dividing Row 4 cosine similarities ({{d56t1-M-r3c0|0.98872|User-Defined}}, {{d56t1-M-r3c1|0.75021|User-Defined}}, {{d56t1-M-r3c2|0.42|User-Defined}}, {{d56t1-M-r3c3|0.15|User-Defined}}, {{d56t1-M-r3c4|-0.2501|User-Defined}}) by {{d56t1-tau|\\tau = 0.10|User-Defined}} using {{d56t1-res-cos|s_1=0.98872|Formula-Defined}}: | Logits $\\ell = [9.8872, 7.5021, 4.2000, 1.5000, -2.5000]$. | Exponentials $e^{\\ell} = [19676.92, 1811.84, 66.69, 4.48, 0.08]$ (sum $Z = 21560.01$). | Positive probability $P_1(0.10) = 19676.92 / 21560.01 = 0.91266$ ($91.27\\%$), whereas without temperature scaling ($\\tau = 1.0$) $P_1(1.0) = e^{0.98872} / (2.6878 + 2.1174 + 1.5220 + 1.1618 + 0.7788) = 0.32510$ ($32.51\\%$) → {{d56t1-res-prob|P_1(\\tau=0.10) = 0.91266 \\text{ vs. } P_1(\\tau=1.0) = 0.32510|Formula-Defined}}.',
            resultId: 'd56t1-res-prob',
            resultDisplay: 'P_1(τ=0.10) = 0.91266 vs. Unscaled P_1(τ=1.0) = 0.32510',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'On the unit hypersphere $\\mathbb{S}^4$, high cosine alignment {{d56t1-res-cos|s_1 = 0.98872|Formula-Defined}} corresponds to tiny chordal distance $\\|u - v_1\\|_2^2 = 0.02256$, and temperature scaling $\\tau = 0.10$ boosts the positive pair probability from $32.51\\%$ to {{d56t1-res-prob|P_1(0.10) = 0.91266|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

u = np.array([0.6, -0.4, 0.5, -0.3, 0.37417])
v1 = np.array([0.55, -0.35, 0.52, -0.25, 0.49102])
s = np.array([0.98872, 0.75021, 0.42, 0.15, -0.25])

print(f"s_1 = {float(u @ v1):.5f}, chord^2 = {2*(1 - float(u @ v1)):.5f}")
for tau in [0.10, 1.00]:
    exps = np.exp(s / tau)
    p1 = exps[0] / np.sum(exps)
    print(f"tau={tau:.2f}: P_1 = {p1:.5f}")`,
      pythonExpectedOutput: `s_1 = 0.98872, chord^2 = 0.02256
tau=0.10: P_1 = 0.91266
tau=1.00: P_1 = 0.32510`,
      recap: [
        '$\\ell_2$-normalization projects embeddings onto $\\mathbb{S}^{d-1}$, where $\\|u - v\\|_2^2 = 2(1 - u^T v)$.',
        'Because $u^T v \\in [-1, 1]$ is bounded, dividing by temperature $\\tau \\ll 1$ is essential to expand logit dynamic range.',
        'In CLIP, $\\tau$ is parameterized as a learnable scalar $\\ln(1/\\tau)$ initialized at $\\ln(1/0.07) \\approx 2.659$ and clipped at $100$.',
      ],
      traceEdges: [
        { from: 'd56t1-term-l2norm', to: 'd56t1-res-cos' },
        { from: 'd56t1-term-cos', to: 'd56t1-res-cos' },
        { from: 'd56t1-term-chord', to: 'd56t1-res-cos' },
        { from: 'd56t1-term-logit', to: 'd56t1-res-prob' },
        { from: 'd56t1-res-cos', to: 'd56t1-res-prob' },
      ],
    },

    // =========================================================================
    // TOPIC 2: InfoNCE Loss Objective: Pulling Positive Pairs Together & Pushing Negatives Apart
    // =========================================================================
    {
      id: 'd56t2',
      dayNumber: 56,
      topicNumber: 2,
      title: 'InfoNCE Loss Objective: Pulling Positive Pairs Together & Pushing Negatives Apart',
      subtitle:
        'Oord et al. (2018): Categorical cross-entropy over 1 positive and N−1 in-batch negatives and its exact hardness-weighted gradient',
      definition:
        'Given a batch of $N$ paired unit embeddings $\\{(u_i, v_i)\\}_{i=1}^N$, the **InfoNCE (Noise-Contrastive Estimation) Loss** (Oord et al., 2018) treats finding the true positive partner $v_i$ among all $N$ candidates $\\{v_1,\\dots,v_N\\}$ as an $N$-way multi-class cross-entropy classification task: {{d56t2-term-infonce|\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = -\\ln \\frac{\\exp(u_i^T v_i / \\tau)}{\\sum_{j=1}^N \\exp(u_i^T v_j / \\tau)} = -\\frac{u_i^T v_i}{\\tau} + \\ln \\sum_{j=1}^N \\exp\\!\\left(\\frac{u_i^T v_j}{\\tau}\\right)|Formula-Defined}}. Here $-\\frac{u_i^T v_i}{\\tau}$ is the **alignment (pull) term** pulling positive pairs together, and $\\ln \\sum_{j=1}^N \\exp(u_i^T v_j / \\tau)$ is the **uniformity (push) log-partition function** pushing negative pairs apart on the hypersphere. Differentiating $\\mathcal{L}_{\\text{InfoNCE}}^{(i)}$ with respect to the query embedding $u_i$ reveals automatic **hard-negative mining**: {{d56t2-term-grad|\\nabla_{u_i}\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = \\frac{1}{\\tau}\\left[-(1 - P_{ii})v_i + \\sum_{j \\neq i} P_{ij}\\,v_j\\right],\\quad P_{ij} = \\frac{\\exp(u_i^T v_j/\\tau)}{\\sum_{k=1}^N \\exp(u_i^T v_k/\\tau)}|Formula-Defined}}.',
      roleInML:
        'Look closely at the gradient $\\nabla_{u_i}\\mathcal{L}_{\\text{InfoNCE}}^{(i)}$: each negative $v_j$ ($j \\neq i$) repels $u_i$ with force proportional to its softmax confusion probability $P_{ij} \\propto \\exp(u_i^T v_j / \\tau)$! Easy negatives ($u_i^T v_j \\ll 0$) receive near-zero weight, while hard negatives ($u_i^T v_j$ close to $u_i^T v_i$) dominate the gradient automatically without manual triplet mining.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = -\\frac{u_i^T v_i}{\\tau} + \\ln \\sum_{j=1}^N \\exp\\!\\left(\\frac{u_i^T v_j}{\\tau}\\right),\\qquad -\\tau\\,\\nabla_{u_i}\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = (1 - P_{ii})v_i - \\sum_{j \\neq i} P_{ij}\\,v_j',
        clickableTerms: [
          {
            id: 'd56t2-term-infonce',
            latex: '\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = -\\ln \\frac{\\exp(u_i^T v_i / \\tau)}{\\sum_{j=1}^N \\exp(u_i^T v_j / \\tau)}',
            label: 'InfoNCE Contrastive Cross-Entropy Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t2-term-pull',
            latex: '-\\frac{u_i^T v_i}{\\tau}',
            label: 'Positive Pair Attractive Alignment Term',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t2-term-push',
            latex: '\\ln \\sum_{j=1}^N \\exp\\!\\left(\\frac{u_i^T v_j}{\\tau}\\right)',
            label: 'LogSumExp Negative Repulsion & Hypersphere Uniformity Term',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t2-term-grad',
            latex: '\\nabla_{u_i}\\mathcal{L}_{\\text{InfoNCE}}^{(i)} = \\frac{1}{\\tau}\\left[-(1 - P_{ii})v_i + \\sum_{j \\neq i} P_{ij} v_j\\right]',
            label: 'Softmax-Weighted Automatic Hard-Negative Gradient',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Alignment + Uniformity Decomposition)**: Splitting the log-ratio separates InfoNCE into {{d56t2-term-pull|-u_i^T v_i / \\tau|Formula-Defined}} (maximizing positive cosine similarity) plus {{d56t2-term-push|\\text{LogSumExp}_j(u_i^T v_j / \\tau)|Formula-Defined}} (minimizing pairwise exponential potential on $\\mathbb{S}^{d-1}$, Wang & Isola 2020).',
          '**Step 2 (Exact Gradient Derivation)**: Since $\\nabla_{u_i}\\ln \\sum_j e^{u_i^T v_j / \\tau} = \\frac{1}{\\tau}\\sum_j P_{ij} v_j$, combining with $-\\frac{1}{\\tau}v_i$ gives {{d56t2-term-grad|\\nabla_{u_i}\\mathcal{L} = \\frac{1}{\\tau}[-(1-P_{ii})v_i + \\sum_{j \\neq i} P_{ij} v_j]|Formula-Defined}}.',
          '**Step 3 (Force Balance Conservation)**: Note that the attractive weight $(1 - P_{ii})$ equals the sum of all repulsive weights $\\sum_{j \\neq i} P_{ij} = 1 - P_{ii}$!',
        ],
      },
      visual: {
        kind: 'd56t2_infonce_pull_push_3d',
        title: 'InfoNCE Force Field: Attractive Positive Pull (1 − P_ii)v_i vs. Repulsive Hard-Negative Push ∑ P_ij v_j',
        caption:
          'Adjust the hard-negative cosine similarity s_2 to see how InfoNCE shifts repulsive gradient weight onto the hardest negative candidate.',
        is3D: false,
        controls: [
          {
            id: 'hardSim',
            label: 'Hard-Negative Cosine Similarity (s₂)',
            min: -0.2,
            max: 0.9,
            step: 0.05,
            defaultValue: 0.6,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating InfoNCE Loss & Automatic Hard-Negative Repulsion Gradient Across 5 Candidates',
        problemStatement:
          'For query $u_1$ at temperature $\\tau = 0.20$ ($1/\\tau = 5.0$), a batch of $N = 5$ candidates has positive key $v_1$ and 4 negative keys $v_2, v_3, v_4, v_5$. The $4 \\times 5$ matrix $M_{\\text{nce}}$ stores the temperature-scaled logits $\\ell_{1j} = u_1^T v_j / \\tau$ across the 5 candidates (Row 1), the unnormalized exponentials $e^{\\ell_{1j}}$ (Row 2), the first two coordinates of each key vector $v_{j,1}$ (Row 3), and $v_{j,2}$ (Row 4). Compute the partition sum $Z_1 = \\sum_{j=1}^5 e^{\\ell_{1j}}$, the InfoNCE loss $\\mathcal{L}_{\\text{InfoNCE}}^{(1)} = -\\ell_{11} + \\ln Z_1$, the softmax probabilities $P_{1j}$, and the 2D gradient slice $\\nabla_{u_{1,1:2}}\\mathcal{L}_{\\text{InfoNCE}}^{(1)}$.',
        matrices: [
          {
            id: 'd56t2-M',
            symbol: 'M_nce',
            label: 'Scaled Logits l_1j, Exponentials exp(l_1j) & Key Coordinates v_{j,1}, v_{j,2} Across 5 Candidates (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Scaled Logits l_1j = u_1^T v_j / τ)',
              'Row 2 (Exponentials exp(l_1j))',
              'Row 3 (Key Coordinate 1: v_{j,1})',
              'Row 4 (Key Coordinate 2: v_{j,2})',
            ],
            colLabels: ['j=1 (Positive)', 'j=2 (Hard Neg)', 'j=3 (Med Neg)', 'j=4 (Easy Neg)', 'j=5 (Easy Neg)'],
            values: [
              [4.0, 3.0, 1.0, 0.0, -1.0],
              [54.59815, 20.08554, 2.71828, 1.0001, 0.36788],
              [0.8, 0.5, -0.2, -0.6, -0.9],
              [0.6, -0.85, 0.95, 0.75, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd56t2-M',
          },
        ],
        givenValuesRich:
          'Contrastive temperature {{d56t2-tau|\\tau = 0.20|User-Defined}} ($1/\\tau = 5.0$).',
        steps: [
          {
            id: 'd56t2-s1',
            title: 'Compute Partition Function Z_1, Softmax Weights P_1j & InfoNCE Loss L_InfoNCE',
            formulaRich:
              '$$Z_1 = \\sum_{j=1}^5 \\exp(\\ell_{1j}),\\quad P_{1j} = \\frac{\\exp(\\ell_{1j})}{Z_1},\\quad \\mathcal{L}_{\\text{InfoNCE}}^{(1)} = -\\ell_{11} + \\ln Z_1$$',
            arithmeticRich:
              'Using Row 1 logits ({{d56t2-M-r0c0|4.0|User-Defined}}, {{d56t2-M-r0c1|3.0|User-Defined}}, {{d56t2-M-r0c2|1.0|User-Defined}}, {{d56t2-M-r0c3|0.0|User-Defined}}, {{d56t2-M-r0c4|-1.0|User-Defined}}) and summing Row 2 exponentials ({{d56t2-M-r1c0|54.59815|User-Defined}}, {{d56t2-M-r1c1|20.08554|User-Defined}}, {{d56t2-M-r1c2|2.71828|User-Defined}}, {{d56t2-M-r1c3|1.0001|User-Defined}}, {{d56t2-M-r1c4|0.36788|User-Defined}}): | $Z_1 = 54.59815 + 20.08554 + 2.71828 + 1.00000 + 0.36788 = 78.76985$. | Softmax distribution $P_{1,:} = [0.69314,\\; 0.25499,\\; 0.03451,\\; 0.01270,\\; 0.00467]$ (notice hard negative $j=2$ captures $0.25499 / (1 - 0.69314) = 83.1\\%$ of the total negative repulsion!). | $\\mathcal{L}_{\\text{InfoNCE}}^{(1)} = -4.00000 + \\ln(78.76985) = -4.00000 + 4.36653 = {{d56t2-res-loss|0.36653|Formula-Defined}}$.',
            resultId: 'd56t2-res-loss',
            resultDisplay: 'L_InfoNCE = 0.36653, P_11 = 0.69314, Hard-Neg P_12 = 0.25499',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd56t2-s2',
            title: 'Evaluate Softmax-Weighted Pull/Push Gradient ∇_{u_1} L_InfoNCE at τ = 0.20',
            formulaRich:
              '$$\\nabla_{u_1}\\mathcal{L}_{\\text{InfoNCE}}^{(1)} = \\frac{1}{{{d56t2-tau|\\tau|User-Defined}}}\\left[-(1 - P_{11})v_1 + \\sum_{j=2}^5 P_{1j}\\,v_j\\right]$$',
            arithmeticRich:
              'Using Row 3 key coordinates $v_{j,1}$ ({{d56t2-M-r2c0|0.8|User-Defined}}, {{d56t2-M-r2c1|0.5|User-Defined}}, {{d56t2-M-r2c2|-0.2|User-Defined}}, {{d56t2-M-r2c3|-0.6|User-Defined}}, {{d56t2-M-r2c4|-0.9|User-Defined}}), Row 4 key coordinates $v_{j,2}$ ({{d56t2-M-r3c0|0.6|User-Defined}}, {{d56t2-M-r3c1|-0.85|User-Defined}}, {{d56t2-M-r3c2|0.95|User-Defined}}, {{d56t2-M-r3c3|0.75|User-Defined}}, {{d56t2-M-r3c4|-0.4|User-Defined}}), {{d56t2-tau|\\tau = 0.20|User-Defined}}, and {{d56t2-res-loss|1 - P_{11} = 0.30686|Formula-Defined}}: | Coord 1: $5.0\\big[-0.30686(0.8) + 0.25499(0.5) + 0.03451(-0.2) + 0.01270(-0.6) + 0.00467(-0.9)\\big] = 5.0(-0.24549 + 0.11298) = -0.66256$. | Coord 2: $5.0\\big[-0.30686(0.6) + 0.25499(-0.85) + 0.03451(0.95) + 0.01270(0.75) + 0.00467(-0.4)\\big] = 5.0(-0.18412 - 0.17630) = -1.80209$ → {{d56t2-res-grad|\\nabla_{u_{1,1:2}}\\mathcal{L} = [-0.66256, -1.80209]|Formula-Defined}}.',
            resultId: 'd56t2-res-grad',
            resultDisplay: '∇_{u_1, 1:2} L_InfoNCE = [-0.66256, -1.80209]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'InfoNCE evaluates to {{d56t2-res-loss|\\mathcal{L}_{\\text{InfoNCE}}^{(1)} = 0.36653|Formula-Defined}} and automatically concentrates $83.1\\%$ of the negative repulsive force onto the hardest negative $v_2$, yielding gradient {{d56t2-res-grad|\\nabla_{u_{1,1:2}}\\mathcal{L} = [-0.66256, -1.80209]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

logits = np.array([4.0, 3.0, 1.0, 0.0, -1.0])
v_coords = np.array([
    [0.8, 0.5, -0.2, -0.6, -0.9],
    [0.6, -0.85, 0.95, 0.75, -0.4],
])
tau = 0.20

exps = np.exp(logits)
Z = float(np.sum(exps))
P = exps / Z
loss = -logits[0] + np.log(Z)
weights = P.copy()
weights[0] -= 1.0
grad_u = (1.0 / tau) * (v_coords @ weights)

print(f"L_InfoNCE = {loss:.5f}, P = {np.round(P, 5).tolist()}")
print("grad_u_1:2 =", np.round(grad_u, 5).tolist())`,
      pythonExpectedOutput: `L_InfoNCE = 0.36653, P = [0.69314, 0.25499, 0.03451, 0.0127, 0.00467]
grad_u_1:2 = [-0.66256, -1.80209]`,
      recap: [
        'InfoNCE decomposes into an alignment pull $-u_i^T v_i / \\tau$ and a LogSumExp uniformity push $\\ln \\sum_{j=1}^N \\exp(u_i^T v_j / \\tau)$.',
        'Its gradient $\\nabla_{u_i}\\mathcal{L} = \\frac{1}{\\tau}[-(1-P_{ii})v_i + \\sum_{j \\neq i} P_{ij} v_j]$ weights each negative by its softmax probability $P_{ij}$.',
        'Because $P_{ij}$ grows exponentially with $u_i^T v_j / \\tau$, InfoNCE performs automatic hard-negative mining.',
      ],
      traceEdges: [
        { from: 'd56t2-term-infonce', to: 'd56t2-res-loss' },
        { from: 'd56t2-term-pull', to: 'd56t2-res-loss' },
        { from: 'd56t2-term-push', to: 'd56t2-res-loss' },
        { from: 'd56t2-term-grad', to: 'd56t2-res-grad' },
        { from: 'd56t2-res-loss', to: 'd56t2-res-grad' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Theoretical Proof: Minimizing InfoNCE Maximizes Mutual Information Lower Bound (log N − L)
    // =========================================================================
    {
      id: 'd56t3',
      dayNumber: 56,
      topicNumber: 3,
      title: 'Theoretical Proof: Minimizing InfoNCE Maximizes Mutual Information Lower Bound (log N − L)',
      subtitle:
        'Why the optimal InfoNCE critic f*(u, v) = exp(u^T v / τ) estimates the density ratio p(v | u) / p(v) and bounds I(U; V) ≥ ln N − L_InfoNCE',
      definition:
        'Why does minimizing an $N$-way cross-entropy loss over random mini-batches maximize the **Shannon Mutual Information** $I(U; V) = \\mathbb{E}_{p(u, v)}\\!\\left[\\ln \\frac{p(v \\mid u)}{p(v)}\\right]$ between two views or modalities? Oord et al. (2018) and Poole et al. (2019) proved that the Bayes-optimal scoring function $f^*(u, v) = \\exp(u^T v / \\tau)$ minimizing InfoNCE is proportional to the **pointwise mutual information density ratio**: {{d56t3-term-ratio|f^*(u_i, v_j) \\propto \\frac{p(v_j \\mid u_i)}{p(v_j)} = \\frac{p(u_i, v_j)}{p(u_i)p(v_j)}|Formula-Defined}}. Substituting this ratio into $\\mathcal{L}_{\\text{InfoNCE}}$ and applying Jensen’s inequality over the $N-1$ negative samples yields the celebrated **InfoNCE Mutual Information Lower Bound**: {{d56t3-term-mibound|I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}|Formula-Defined}}, which implies that the maximum mutual information extractable by a batch of size $N$ is capped by the **batch capacity ceiling** {{d56t3-term-cap|I_{\\text{bound}} = \\ln N - \\mathcal{L}_{\\text{InfoNCE}} \\le \\ln N|Formula-Defined}}!',
      roleInML:
        'The inequality $I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}} \\le \\ln N$ explains one of the most important empirical laws in contrastive pre-training: why CLIP (Radford et al., 2021) and SimCLR require massive batch sizes ($N = 32,768$ in CLIP, giving $\\ln(32768) = 10.397$ nats of mutual information bandwidth) rather than $N = 32$ ($\\ln(32) = 3.466$ nats).',
      mathWorking: {
        mainFormulaLatex:
          'f^*(u, v) \\propto \\frac{p(v \\mid u)}{p(v)} \\implies \\mathcal{L}_{\\text{InfoNCE}}^{\\text{opt}} \\ge \\ln N - I(U; V) \\iff I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}',
        clickableTerms: [
          {
            id: 'd56t3-term-ratio',
            latex: 'f^*(u, v) = \\exp(u^T v / \\tau) \\propto \\frac{p(v \\mid u)}{p(v)}',
            label: 'Optimal Critic as Mutual Information Density Ratio',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t3-term-mibound',
            latex: 'I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}',
            label: 'Oord et al. (2018) Mutual Information Lower Bound',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t3-term-cap',
            latex: '\\ln N - \\mathcal{L}_{\\text{InfoNCE}} \\le \\ln N',
            label: 'Log-Batch-Size Information Capacity Ceiling (ln N)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t3-term-lln',
            latex: '\\frac{1}{N-1}\\sum_{j \\neq i} \\frac{p(v_j \\mid u_i)}{p(v_j)} \\xrightarrow{N \\to \\infty} \\mathbb{E}_{p(v)}\\!\\left[\\frac{p(v \\mid u_i)}{p(v)}\\right] = 1',
            label: 'Law of Large Numbers Normalization over N−1 Negatives',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Bayes Posterior of the Positive Index)**: Given 1 draw $v_i \\sim p(v \\mid u_i)$ and $N-1$ independent draws $v_j \\sim p(v)$, the exact posterior probability that index $i$ is the positive sample is $P(i \\text{ is pos}) = \\frac{p(v_i \\mid u_i)/p(v_i)}{\\frac{p(v_i \\mid u_i)}{p(v_i)} + \\sum_{j \\neq i} \\frac{p(v_j \\mid u_i)}{p(v_j)}}$, proving {{d56t3-term-ratio|f^*(u, v) \\propto p(v \\mid u)/p(v)|Formula-Defined}}.',
          '**Step 2 (Law of Large Numbers on the Denominator)**: For the $N-1$ negative draws $v_j \\sim p(v)$, the expected value of each negative ratio is $\\mathbb{E}_{p(v)}[p(v \\mid u_i)/p(v)] = \\int p(v)\\frac{p(v \\mid u_i)}{p(v)}dv = \\int p(v \\mid u_i)dv = 1$, so {{d56t3-term-lln|\\sum_{j \\neq i} \\frac{p(v_j \\mid u_i)}{p(v_j)} \\approx N - 1|Formula-Defined}}.',
          '**Step 3 (Deriving $I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}$)**: Thus $\\mathcal{L}_{\\text{InfoNCE}} = \\mathbb{E}\\!\\left[\\ln\\!\\left(1 + \\frac{p(v_i)}{p(v_i \\mid u_i)}(N-1)\\right)\\right] \\ge \\mathbb{E}\\!\\left[\\ln\\!\\left(\\frac{p(v_i)}{p(v_i \\mid u_i)}N\\right)\\right] = \\ln N - I(U; V)$, which rearranges to {{d56t3-term-mibound|I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd56t3_infonce_mi_bound_3d',
        title: 'InfoNCE Mutual Information Lower Bound I_bound = ln N − L_InfoNCE vs. True I(U; V)',
        caption:
          'Increase true mutual information I(U; V) or batch size N to see how the InfoNCE lower bound ln N − L_InfoNCE tracks I(U; V) until it hits the batch capacity ceiling ln N.',
        is3D: false,
        controls: [
          {
            id: 'trueMI',
            label: 'True Mutual Information I(U; V) [nats]',
            min: 1.0,
            max: 10.0,
            step: 0.5,
            defaultValue: 6.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating the InfoNCE Mutual Information Lower Bound ln N − L_InfoNCE Across 5 Batch Sizes N',
        problemStatement:
          'A multimodal domain has true mutual information $I(U; V) = 6.50$ nats between paired images and captions. We train contrastive encoders across 5 increasing batch sizes $N \\in \\{16, 64, 256, 1024, 32768\\}$. The $4 \\times 5$ matrix $M_{\\text{mi}}$ stores the batch size $N_k$ (Row 1), the theoretical capacity ceiling $\\ln N_k$ (Row 2), the converged InfoNCE loss $\\mathcal{L}_{\\text{InfoNCE}}(N_k)$ (Row 3), and the negative-sum Monte Carlo variance $1 / (N_k - 1)$ (Row 4). Compute the certified mutual information lower bound $I_{\\text{bound}}(N_k) = \\ln N_k - \\mathcal{L}_{\\text{InfoNCE}}(N_k)$ and the tightness gap $\\Delta I(N_k) = I(U; V) - I_{\\text{bound}}(N_k)$ across all 5 batch sizes.',
        matrices: [
          {
            id: 'd56t3-M',
            symbol: 'M_mi',
            label: 'Batch Size N_k, Log-Capacity ln N_k, InfoNCE Loss & Estimator Variance 1/(N_k−1) (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Batch Size N_k)',
              'Row 2 (Log-Batch Capacity ln N_k [nats])',
              'Row 3 (Converged InfoNCE Loss L_InfoNCE)',
              'Row 4 (Denominator Variance Factor 1/(N_k−1))',
            ],
            colLabels: ['N=16', 'N=64', 'N=256', 'N=1024', 'N=32768 (CLIP)'],
            values: [
              [16, 64, 256, 1024, 32768],
              [2.77259, 4.15888, 5.54518, 6.93147, 10.39721],
              [0.02359, 0.09188, 0.32518, 0.91147, 3.94721],
              [0.06667, 0.01587, 0.00392, 0.00098, 0.00003],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd56t3-M',
          },
        ],
        givenValuesRich:
          'Ground-truth population mutual information {{d56t3-truemi|I(U; V) = 6.50000\\text{ nats}|Constant}}.',
        steps: [
          {
            id: 'd56t3-s1',
            title: 'Compute Certified MI Lower Bound I_bound(N_k) = ln N_k − L_InfoNCE(N_k)',
            formulaRich:
              '$$I_{\\text{bound}}(N_k) = \\ln N_k - \\mathcal{L}_{\\text{InfoNCE}}(N_k) \\le \\min\\big(\\ln N_k,\\; {{d56t3-truemi|I(U; V)|Constant}}\\big)$$',
            arithmeticRich:
              'At batch sizes Row 1 ({{d56t3-M-r0c0|16|User-Defined}}, {{d56t3-M-r0c1|64|User-Defined}}, {{d56t3-M-r0c2|256|User-Defined}}, {{d56t3-M-r0c3|1024|User-Defined}}, {{d56t3-M-r0c4|32768|User-Defined}}), subtracting Row 3 InfoNCE losses ({{d56t3-M-r2c0|0.02359|User-Defined}}, {{d56t3-M-r2c1|0.09188|User-Defined}}, {{d56t3-M-r2c2|0.32518|User-Defined}}, {{d56t3-M-r2c3|0.91147|User-Defined}}, {{d56t3-M-r2c4|3.94721|User-Defined}}) from Row 2 log-capacities ({{d56t3-M-r1c0|2.77259|User-Defined}}, {{d56t3-M-r1c1|4.15888|User-Defined}}, {{d56t3-M-r1c2|5.54518|User-Defined}}, {{d56t3-M-r1c3|6.93147|User-Defined}}, {{d56t3-M-r1c4|10.39721|User-Defined}}): | $I_{\\text{bound}} = [2.74900,\\; 4.06700,\\; 5.22000,\\; 6.02000,\\; 6.45000]$ nats, all strictly bounded below {{d56t3-truemi|I(U; V) = 6.50000|Constant}}! → {{d56t3-res-ibound|I_{\\text{bound}} = [2.74900, 4.06700, 5.22000, 6.02000, 6.45000]\\text{ nats}|Formula-Defined}}.',
            resultId: 'd56t3-res-ibound',
            resultDisplay: 'I_bound = [2.74900, 4.06700, 5.22000, 6.02000, 6.45000] nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd56t3-s2',
            title: 'Evaluate Mutual Information Tightness Gap ΔI(N_k) = I(U; V) − I_bound(N_k)',
            formulaRich:
              '$$\\Delta I(N_k) = {{d56t3-truemi|I(U; V)|Constant}} - {{d56t3-res-ibound|I_{\\text{bound}}(N_k)|Formula-Defined}}$$',
            arithmeticRich:
              'Inspecting Row 4 estimator variance factors ({{d56t3-M-r3c0|0.06667|User-Defined}}, {{d56t3-M-r3c1|0.01587|User-Defined}}, {{d56t3-M-r3c2|0.00392|User-Defined}}, {{d56t3-M-r3c3|0.00098|User-Defined}}, {{d56t3-M-r3c4|0.00003|User-Defined}}) and subtracting {{d56t3-res-ibound|I_{\\text{bound}}|Formula-Defined}} from {{d56t3-truemi|6.50000|Constant}}: | $\\Delta I = [3.75100,\\; 2.43300,\\; 1.28000,\\; 0.48000,\\; 0.05000]$ nats. | At $N = 16$, the batch ceiling $\\ln(16) = 2.77$ nats bottlenecks learning at $42.3\\%$ of $I(U; V)$, whereas CLIP’s $N = 32,768$ ($\ln N = 10.40 > 6.50$) captures $6.45 / 6.50 = 99.23\\%$ of the mutual information! → {{d56t3-res-gap|\\Delta I = [3.75100, 2.43300, 1.28000, 0.48000, 0.05000]\\text{ nats (99.23\\% captured at } N=32768)|Formula-Defined}}.',
            resultId: 'd56t3-res-gap',
            resultDisplay: 'ΔI = [3.75100, 2.43300, 1.28000, 0.48000, 0.05000] nats (99.23% at N=32768)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Because $I_{\\text{bound}}(N) = \\ln N - \\mathcal{L}_{\\text{InfoNCE}} \\le \\ln N$, small batch sizes ($N=16$) cap the mutual information lower bound at {{d56t3-res-ibound|2.74900\\text{ nats}|Formula-Defined}}, whereas scaling to CLIP’s $N = 32,768$ lifts $\\ln N = 10.397$ above $I(U; V) = 6.50$ and closes the gap to {{d56t3-res-gap|\\Delta I = 0.05000\\text{ nats (99.23\\% efficiency)}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

N = np.array([16, 64, 256, 1024, 32768])
ln_N = np.log(N)
L_nce = np.array([0.02359, 0.09188, 0.32518, 0.91147, 3.94721])
I_true = 6.50

I_bound = ln_N - L_nce
gap = I_true - I_bound
print("I_bound [nats]:", np.round(I_bound, 5).tolist())
print("Gap ΔI  [nats]:", np.round(gap, 5).tolist())
print("Efficiency (%):", np.round(100 * I_bound / I_true, 2).tolist())`,
      pythonExpectedOutput: `I_bound [nats]: [2.749, 4.067, 5.22, 6.02, 6.45]
Gap ΔI  [nats]: [3.751, 2.433, 1.28, 0.48, 0.05]
Efficiency (%): [42.29, 62.57, 80.31, 92.62, 99.23]`,
      recap: [
        'The Bayes-optimal InfoNCE critic satisfies $f^*(u, v) = \\exp(u^T v / \\tau) \\propto p(v \\mid u) / p(v)$.',
        'Minimizing $\\mathcal{L}_{\\text{InfoNCE}}$ maximizes the mutual information lower bound $I(U; V) \\ge \\ln N - \\mathcal{L}_{\\text{InfoNCE}}$.',
        'Because $\\ln N - \\mathcal{L}_{\\text{InfoNCE}} \\le \\ln N$, batch size $N$ must satisfy $\\ln N > I(U; V)$ to avoid truncating high-MI representations.',
      ],
      traceEdges: [
        { from: 'd56t3-term-ratio', to: 'd56t3-res-ibound' },
        { from: 'd56t3-term-mibound', to: 'd56t3-res-ibound' },
        { from: 'd56t3-term-cap', to: 'd56t3-res-gap' },
        { from: 'd56t3-term-lln', to: 'd56t3-res-gap' },
        { from: 'd56t3-res-ibound', to: 'd56t3-res-gap' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Multimodal Alignment in CLIP, SigLIP, Dense Embeddings & RAG Retrieval
    // =========================================================================
    {
      id: 'd56t4',
      dayNumber: 56,
      topicNumber: 4,
      title: 'Multimodal Alignment in CLIP, SigLIP, Dense Embeddings & RAG Retrieval',
      subtitle:
        'Symmetric Image-to-Text + Text-to-Image CLIP loss, Zhai et al. (2023) Sigmoid Loss (SigLIP) removing global batch normalization, and RAG top-k MIPS',
      definition:
        'In **CLIP** (Radford et al., 2021), an image encoder and text encoder produce an $N \\times N$ cosine similarity matrix $S_{ij} = I_i^T T_j / \\tau$ and minimize the **Symmetric InfoNCE Objective** averaging row-wise (image-to-text) and column-wise (text-to-image) cross-entropies: {{d56t4-term-cliploss|\\mathcal{L}_{\\text{CLIP}} = \\frac{1}{2}\\Big(\\mathcal{L}_{\\text{I}\\to\\text{T}}(S) + \\mathcal{L}_{\\text{T}\\to\\text{I}}(S^T)\\Big) = -\\frac{1}{2N}\\sum_{i=1}^N \\left[\\ln \\frac{e^{S_{ii}}}{\\sum_j e^{S_{ij}}} + \\ln \\frac{e^{S_{ii}}}{\\sum_j e^{S_{ji}}}\\right]|Formula-Defined}}. Because softmax normalization $\\sum_{j=1}^N e^{S_{ij}}$ requires all-to-all communication across GPUs at $N = 32,768$, **SigLIP** (Zhai et al., 2023) replaces the multi-class softmax with $N^2$ independent pairwise binary **Sigmoid Logistic Losses** ($y_{ij} = +1$ on the diagonal $i=j$, $y_{ij} = -1$ off-diagonal $i \\neq j$): {{d56t4-term-siglip|\\mathcal{L}_{\\text{SigLIP}} = \\frac{1}{N}\\sum_{i=1}^N \\sum_{j=1}^N \\ln\\!\\Big(1 + \\exp\\big(-y_{ij}(t\\,I_i^T T_j + b)\\big)\\Big)|Formula-Defined}} with learnable bias $b \\approx -10$. At inference time, **Retrieval-Augmented Generation (RAG)** indexes document vectors $d_m \\in \\mathbb{S}^{d-1}$ and retrieves top-$k$ chunks via **Maximum Inner Product Search (MIPS)**: {{d56t4-term-rag|\\text{Top-}k(q) = \\operatorname*{arg\\,max}_{m \\in \\{1,\\dots,M\\}}^{(k)}\\; q^T d_m|Formula-Defined}}.',
      roleInML:
        'CLIP and SigLIP power the vision encoders of GPT-4V, LLaVA, PaliGemma, and Stable Diffusion, while dense bi-encoder retrieval (BGE, E5, Contriever) trained with symmetric InfoNCE + hard negatives forms the semantic search backbone of every production RAG pipeline.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{CLIP}} = \\frac{1}{2}(\\mathcal{L}_{\\text{I}\\to\\text{T}} + \\mathcal{L}_{\\text{T}\\to\\text{I}}),\\qquad \\mathcal{L}_{\\text{SigLIP}} = \\frac{1}{N}\\sum_{i,j} \\ln\\!\\left(1 + e^{-y_{ij}(t\\,I_i^T T_j + b)}\\right),\\qquad y_{ij} = 2\\delta_{ij} - 1',
        clickableTerms: [
          {
            id: 'd56t4-term-cliploss',
            latex: '\\mathcal{L}_{\\text{CLIP}} = \\frac{1}{2}(\\mathcal{L}_{\\text{I}\\to\\text{T}} + \\mathcal{L}_{\\text{T}\\to\\text{I}})',
            label: 'Symmetric Bidirectional CLIP Contrastive Loss',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t4-term-siglip',
            latex: '\\mathcal{L}_{\\text{SigLIP}} = \\frac{1}{N}\\sum_{i,j} \\ln(1 + e^{-y_{ij}(t\\,I_i^T T_j + b)})',
            label: 'Pairwise Sigmoid Loss Without Global Softmax Normalization',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t4-term-bias',
            latex: 'b \\approx -10 \\; (y_{ij} \\in \\{+1, -1\\})',
            label: 'SigLIP Learnable Negative-Class Imbalance Bias',
            tag: 'Formula-Defined',
          },
          {
            id: 'd56t4-term-rag',
            latex: '\\text{Top-}k(q) = \\operatorname*{arg\\,max}_{m}^{(k)} q^T d_m',
            label: 'RAG Maximum Inner Product Search (MIPS)',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why Symmetric $\\mathcal{L}_{\\text{I}\\to\\text{T}} + \\mathcal{L}_{\\text{T}\\to\\text{I}}$?)**: A single row-wise loss only penalizes an image $I_i$ that aligns with the wrong text $T_j$; adding the column-wise loss simultaneously penalizes a text $T_i$ that aligns with the wrong image $I_j$.',
          '**Step 2 (How SigLIP Eliminates Global Softmax Sync)**: In {{d56t4-term-siglip|SigLIP|Formula-Defined}}, every pair $(I_i, T_j)$ is an independent binary logistic regression with label $y_{ij} = +1$ ($i=j$) or $-1$ ($i \\neq j$). Initializing {{d56t4-term-bias|b = -10|Formula-Defined}} ensures initial negative predictions $\\sigma(t I_i^T T_j + b) \\approx \\sigma(-10) \\approx 0$, preventing the $N(N-1)$ negatives from overwhelming the $N$ positives at step 1!',
          '**Step 3 (Zero-Shot Classification & RAG MIPS)**: Once aligned on $\\mathbb{S}^{d-1}$, querying $M$ میلیون documents reduces to {{d56t4-term-rag|q^T d_m|Formula-Defined}} via HNSW or IVF-PQ vector indices.',
        ],
      },
      visual: {
        kind: 'd56t4_clip_siglip_rag_3d',
        title: 'CLIP Symmetric Softmax vs. SigLIP Pairwise Sigmoid Matrix & RAG Top-k Retrieval Margin',
        caption:
          'Adjust inverse temperature t = 1/τ to see how the diagonal positive logits dominate off-diagonal negatives in both CLIP and SigLIP.',
        is3D: false,
        controls: [
          {
            id: 'invTemp',
            label: 'Inverse Temperature Scale (t = 1/τ)',
            min: 2.0,
            max: 20.0,
            step: 1.0,
            defaultValue: 10.0,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Multimodal Contrastive & RAG Alignment Walkthrough (CLIP → SigLIP → Temperature Tuning → RAG Reranking)',
        problemStatement:
          'We trace a 5-candidate multimodal retrieval slice for query $I_1$ against 5 text/document candidates $T_1, \\dots, T_5$ ($T_1$ is the ground-truth positive pair, $y_{11} = +1$; $T_2,\\dots,T_5$ are negatives, $y_{1j} = -1$ for $j \\ge 2$). The $4 \\times 5$ matrix $M_{\\text{clip}}$ stores theEpoch-1 image-to-text cosine similarities $s_{1j}^{\\text{I}\\to\\text{T}} = I_1^T T_j$ (Row 1), the transposed text-to-image column cosine similarities $s_{j1}^{\\text{T}\\to\\text{I}} = I_j^T T_1$ (Row 2), the Epoch-3 hard-negative-tuned cosine similarities $s_{1j}^{(3)}$ after contrastive gradient update (Row 3), and the RAG cross-encoder reranker bonus scores $r_{1j}$ (Row 4). Trace 4 epochs: (Epoch 1) symmetric CLIP loss at $t = 1/\\tau = 5.0$, (Epoch 2) pairwise SigLIP loss with $t = 5.0, b = -2.0$, (Epoch 3) post-update CLIP loss & Top-1 margin at $t = 10.0$, and (Epoch 4) hybrid RAG dense + reranker score $H_{1j} = 0.70 s_{1j}^{(3)} + 0.30 r_{1j}$.',
        matrices: [
          {
            id: 'd56t4-M',
            symbol: 'M_clip',
            label: 'I→T Similarities, T→I Column Similarities, Post-Update Similarities & RAG Reranker Scores (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Epoch-1 Row Similarities I_1^T T_j)',
              'Row 2 (Epoch-1 Col Similarities I_j^T T_1)',
              'Row 3 (Epoch-3 Tuned Similarities s_{1j}^(3))',
              'Row 4 (RAG Cross-Encoder Reranker Bonus r_{1j})',
            ],
            colLabels: ['j=1 (Positive)', 'j=2 (Hard Neg)', 'j=3 (Neg 3)', 'j=4 (Neg 4)', 'j=5 (Neg 5)'],
            values: [
              [0.8, 0.5, 0.2, 0.0, -0.2],
              [0.8001, 0.4, 0.1, -0.1, -0.3],
              [0.92, 0.32, 0.05, -0.15, -0.35],
              [0.96, 0.18, -0.05, -0.22, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd56t4-M',
          },
        ],
        givenValuesRich:
          'Initial inverse temperature {{d56t4-t1|t_1 = 1/\\tau_1 = 5.0|User-Defined}}, SigLIP negative bias {{d56t4-bias|b = -2.0|User-Defined}}, and Epoch-3 sharpened inverse temperature {{d56t4-t3|t_3 = 10.0|User-Defined}}.',
        steps: [
          {
            id: 'd56t4-s1',
            title: 'Compute Initial Retrieval Top-1 Cosine Margin Δs_init = s_11 − max_{j≥2} s_1j',
            formulaRich:
              '$$\\Delta s_{\\text{init}} = s_{11}^{\\text{I}\\to\\text{T}} - \\max_{j \\ge 2} s_{1j}^{\\text{I}\\to\\text{T}}$$',
            arithmeticRich:
              'Using Row 1 image-to-text cosine similarities ({{d56t4-M-r0c0|0.8|User-Defined}}, {{d56t4-M-r0c1|0.5|User-Defined}}, {{d56t4-M-r0c2|0.2|User-Defined}}, {{d56t4-M-r0c3|0.0|User-Defined}}, {{d56t4-M-r0c4|-0.2|User-Defined}}): | Positive similarity $s_{11} = 0.80$, hardest negative $s_{12} = 0.50$, giving initial retrieval margin $\\Delta s_{\\text{init}} = 0.80 - 0.50 = {{d56t4-res-init|0.30000|Formula-Defined}}$.',
            resultId: 'd56t4-res-init',
            resultDisplay: 'Initial Retrieval Margin Δs_init = 0.30000',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Symmetric Bidirectional CLIP Loss L_CLIP = ½(L_{I→T} + L_{T→I}) at t = 5.0',
            rewrittenFormulaLatex:
              '\\mathcal{L}_{\\text{CLIP}}^{(1)} = \\frac{1}{2}\\left[-\\ln \\frac{e^{5 s_{11}}}{\\sum_j e^{5 s_{1j}}} - \\ln \\frac{e^{5 s_{11}}}{\\sum_j e^{5 s_{j1}}}\\right]',
            steps: [
              {
                id: 'd56t4-e1s1',
                title: 'Evaluate Row-Wise L_{I→T}, Column-Wise L_{T→I} & Symmetric CLIP Loss',
                formulaRich: '$$\\mathcal{L}_{\\text{CLIP}}^{(1)} = \\frac{1}{2}\\big(\\mathcal{L}_{\\text{I}\\to\\text{T}} + \\mathcal{L}_{\\text{T}\\to\\text{I}}\\big)$$',
                arithmeticRich:
                  'Scaling Row 1 and Row 2 ({{d56t4-M-r1c0|0.8001|User-Defined}}, {{d56t4-M-r1c1|0.4|User-Defined}}, {{d56t4-M-r1c2|0.1|User-Defined}}, {{d56t4-M-r1c3|-0.1|User-Defined}}, {{d56t4-M-r1c4|-0.3|User-Defined}}) by {{d56t4-t1|t_1 = 5.0|User-Defined}} from {{d56t4-res-init|\\Delta s_{\\text{init}}=0.30000|Formula-Defined}}: | Row logits $[4.0, 2.5, 1.0, 0.0, -1.0] \\implies Z_{\\text{row}} = 54.59815 + 12.18249 + 2.71828 + 1.00000 + 0.36788 = 70.86680 \\implies \\mathcal{L}_{\\text{I}\\to\\text{T}} = -4.0 + \\ln(70.86680) = 0.26080$. | Col logits $[4.0, 2.0, 0.5, -0.5, -1.5] \\implies Z_{\\text{col}} = 54.59815 + 7.38906 + 1.64872 + 0.60653 + 0.22313 = 64.46559 \\implies \\mathcal{L}_{\\text{T}\\to\\text{I}} = -4.0 + \\ln(64.46559) = 0.16613$. | Symmetric average $\\mathcal{L}_{\\text{CLIP}}^{(1)} = 0.5(0.26080 + 0.16613) = {{d56t4-res-e1|0.21347|Formula-Defined}}$.',
                resultId: 'd56t4-res-e1',
                resultDisplay: 'L_{I→T} = 0.26080, L_{T→I} = 0.16613, Symmetric L_CLIP = 0.21347',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'SigLIP Pairwise Sigmoid Loss With Learnable Bias b = −2.0 (No Global Softmax)',
            rewrittenFormulaLatex:
              '\\mathcal{L}_{\\text{SigLIP}}^{(1)} = \\sum_{j=1}^5 \\ln\\!\\Big(1 + \\exp\\big(-y_{1j}(5.0\\,s_{1j} - 2.0)\\big)\\Big)',
            steps: [
              {
                id: 'd56t4-e2s1',
                title: 'Evaluate 5 Independent Pairwise Sigmoid Losses (y_11 = +1, y_1j = −1 for j ≥ 2)',
                formulaRich:
                  '$$z_{1j} = y_{1j}\\big(5.0\\,s_{1j} + {{d56t4-bias|b|User-Defined}}\\big),\\quad \\ell_j^{\\text{sig}} = \\ln(1 + e^{-z_{1j}})$$',
                arithmeticRich:
                  'With {{d56t4-bias|b = -2.0|User-Defined}} and {{d56t4-res-e1|L_{\\text{CLIP}}=0.21347|Formula-Defined}}, affine logits $5.0 s_{1j} - 2.0 = [2.0, 0.5, -1.0, -2.0, -3.0]$. | Signed margins $z_{1j} = y_{1j}(5.0 s_{1j} - 2.0) = [+2.0, -0.5, +1.0, +2.0, +3.0]$. | Pairwise softplus losses $\\ln(1 + e^{-z_{1j}}) = [0.12693,\\; 0.97408,\\; 0.31326,\\; 0.12693,\\; 0.04859]$, summing to $\\mathcal{L}_{\\text{SigLIP}}^{(1)} = {{d56t4-res-e2|1.58978|Formula-Defined}}$ without any cross-device softmax reduction.',
                resultId: 'd56t4-res-e2',
                resultDisplay: 'Pairwise Losses = [0.12693, 0.97408, 0.31326, 0.12693, 0.04859], Sum = 1.58978',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Post-Contrastive Update & Temperature Sharpening (t_3 = 10.0)',
            rewrittenFormulaLatex:
              'P_{11}^{(3)} = \\frac{\\exp(10.0\\,s_{11}^{(3)})}{\\sum_{j=1}^5 \\exp(10.0\\,s_{1j}^{(3)})},\\quad \\Delta s^{(3)} = s_{11}^{(3)} - s_{12}^{(3)}',
            steps: [
              {
                id: 'd56t4-e3s1',
                title: 'Evaluate Post-Update Top-1 Margin & Retrieval Probability at t_3 = 10.0',
                formulaRich: '$$\\Delta s^{(3)} = s_{11}^{(3)} - s_{12}^{(3)},\\quad P_{11}^{(3)}({{d56t4-t3|t_3=10.0|User-Defined}})$$',
                arithmeticRich:
                  'Using Row 3 post-update similarities ({{d56t4-M-r2c0|0.92|User-Defined}}, {{d56t4-M-r2c1|0.32|User-Defined}}, {{d56t4-M-r2c2|0.05|User-Defined}}, {{d56t4-M-r2c3|-0.15|User-Defined}}, {{d56t4-M-r2c4|-0.35|User-Defined}}) and {{d56t4-t3|t_3 = 10.0|User-Defined}} after {{d56t4-res-e2|SigLIP update|Formula-Defined}}: | Top-1 margin doubles from $0.30$ to $\\Delta s^{(3)} = 0.92 - 0.32 = 0.60000$! | At $t_3 = 10.0$, logits $[9.2, 3.2, 0.5, -1.5, -3.5]$ yield $P_{11}^{(3)} = e^{9.2} / (9897.13 + 24.53 + 1.65 + 0.22 + 0.03) = 0.99734$ ($\\mathcal{L}_{\\text{I}\\to\\text{T}}^{(3)} = 0.00267$) → {{d56t4-res-e3|\\Delta s^{(3)} = 0.60000,\\; P_{11}^{(3)} = 0.99734,\\; \\mathcal{L}_{\\text{I}\\to\\text{T}}^{(3)} = 0.00267|Formula-Defined}}.',
                resultId: 'd56t4-res-e3',
                resultDisplay: 'Margin Δs^(3) = 0.60000, Retrieval Confidence P_11 = 0.99734 (99.73%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Two-Stage RAG Pipeline: Bi-Encoder MIPS + Cross-Encoder Reranking H_1j',
            rewrittenFormulaLatex:
              'H_{1j} = 0.70\\,s_{1j}^{(3)} + 0.30\\,r_{1j},\\quad \\Delta H = H_{11} - H_{12}',
            steps: [
              {
                id: 'd56t4-e4s1',
                title: 'Fuse Dense MIPS Cosine Scores With Cross-Encoder Reranker Scores',
                formulaRich: '$$H_{1j} = 0.70\\,s_{1j}^{(3)} + 0.30\\,r_{1j}$$',
                arithmeticRich:
                  'Combining $0.70 \\times$ Row 3 ({{d56t4-res-e3|\\Delta s^{(3)}=0.60000|Formula-Defined}}) with $0.30 \\times$ Row 4 reranker scores ({{d56t4-M-r3c0|0.96|User-Defined}}, {{d56t4-M-r3c1|0.18|User-Defined}}, {{d56t4-M-r3c2|-0.05|User-Defined}}, {{d56t4-M-r3c3|-0.22|User-Defined}}, {{d56t4-M-r3c4|-0.4|User-Defined}}): | $H_{1,:} = [0.70(0.92)+0.30(0.96),\\; 0.70(0.32)+0.30(0.18),\\; 0.70(0.05)+0.30(-0.05),\\; 0.70(-0.15)+0.30(-0.22),\\; 0.70(-0.35)+0.30(-0.40)] = [0.93200, 0.27800, 0.02000, -0.17100, -0.36500]$. | Final RAG separation margin $\\Delta H = 0.93200 - 0.27800 = 0.65400$ → {{d56t4-res-e4|H_{1,:} = [0.93200, 0.27800, 0.02000, -0.17100, -0.36500],\\; \\Delta H = 0.65400|Formula-Defined}}.',
                resultId: 'd56t4-res-e4',
                resultDisplay: 'Hybrid RAG Scores H = [0.93200, 0.27800, 0.02000, -0.17100, -0.36500], ΔH = 0.65400',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Contrastive alignment and RAG reranking expand the positive-to-hard-negative separation margin from {{d56t4-res-init|\\Delta s_{\\text{init}} = 0.30000|Formula-Defined}} to {{d56t4-res-e4|\\Delta H = 0.65400|Formula-Defined}} while raising top-1 softmax retrieval confidence to {{d56t4-res-e3|99.73\\%|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

s_row = np.array([0.8, 0.5, 0.2, 0.0, -0.2])
s_col = np.array([0.8, 0.4, 0.1, -0.1, -0.3])
s_ep3 = np.array([0.92, 0.32, 0.05, -0.15, -0.35])
r_rag = np.array([0.96, 0.18, -0.05, -0.22, -0.40])

l_i2t = -5 * s_row[0] + np.log(np.sum(np.exp(5 * s_row)))
l_t2i = -5 * s_col[0] + np.log(np.sum(np.exp(5 * s_col)))
y = np.array([1.0, -1.0, -1.0, -1.0, -1.0])
l_siglip = float(np.sum(np.log(1.0 + np.exp(-y * (5.0 * s_row - 2.0)))))
p_ep3 = float(np.exp(10 * s_ep3[0]) / np.sum(np.exp(10 * s_ep3)))
H = 0.70 * s_ep3 + 0.30 * r_rag

print(f"Epoch 1 Symmetric L_CLIP = {0.5*(l_i2t + l_t2i):.5f}")
print(f"Epoch 2 Pairwise L_SigLIP = {l_siglip:.5f}")
print(f"Epoch 3 P_11(t=10) = {p_ep3:.5f}, Margin = {s_ep3[0]-s_ep3[1]:.5f}")
print(f"Epoch 4 RAG Hybrid H = {np.round(H, 5).tolist()}, ΔH = {H[0]-H[1]:.5f}")`,
      pythonExpectedOutput: `Epoch 1 Symmetric L_CLIP = 0.21347
Epoch 2 Pairwise L_SigLIP = 1.58978
Epoch 3 P_11(t=10) = 0.99734, Margin = 0.60000
Epoch 4 RAG Hybrid H = [0.932, 0.278, 0.02, -0.171, -0.365], ΔH = 0.65400`,
      recap: [
        'CLIP minimizes $\\mathcal{L}_{\\text{CLIP}} = \\frac{1}{2}(\\mathcal{L}_{\\text{I}\\to\\text{T}} + \\mathcal{L}_{\\text{T}\\to\\text{I}})$ over an $N \\times N$ temperature-scaled cosine similarity matrix.',
        'SigLIP replaces the global $N$-way softmax with $N^2$ independent binary sigmoid losses $\\ln(1 + e^{-y_{ij}(t\\,I_i^T T_j + b)})$ using a negative bias $b \\approx -10$.',
        'In RAG pipelines, dense bi-encoders retrieve top-$k$ candidates in $O(\\log M)$ via MIPS ($q^T d_m$), followed by cross-encoder reranking.',
      ],
      traceEdges: [
        { from: 'd56t4-term-cliploss', to: 'd56t4-res-e1' },
        { from: 'd56t4-term-siglip', to: 'd56t4-res-e2' },
        { from: 'd56t4-term-bias', to: 'd56t4-res-e2' },
        { from: 'd56t4-term-rag', to: 'd56t4-res-e4' },
        { from: 'd56t4-res-init', to: 'd56t4-res-e1' },
        { from: 'd56t4-res-e1', to: 'd56t4-res-e2' },
        { from: 'd56t4-res-e2', to: 'd56t4-res-e3' },
        { from: 'd56t4-res-e3', to: 'd56t4-res-e4' },
      ],
    },
  ],
};
