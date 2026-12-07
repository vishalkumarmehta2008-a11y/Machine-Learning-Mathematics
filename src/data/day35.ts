import type { DayModule } from '../types/notes';

export const day35Module: DayModule = {
  dayNumber: 35,
  title: 'Shannon Entropy, Differential Entropy & Mutual Info',
  shortLabel: 'Entropy & Mutual Info',
  mlApplication: 'Information Compression, Feature Disentanglement & LLM Evaluation',
  topics: [
    {
      id: 'd35t1',
      dayNumber: 35,
      topicNumber: 1,
      title: 'Self-Information / Surprisal (I(x) = −log₂ p(x)) & Discrete Shannon Entropy H(X)',
      subtitle: 'Measuring Rare-Event Surprise in Bits and Expected Minimum Compression Length Over Discrete Outcomes',
      definition:
        'Claude Shannon defined the **self-information (surprisal)** of observing an event $x$ with probability $p(x)$ as $I(x) = -\\log_2 p(x)$ bits: certain events ($p=1$) carry zero surprise ($0$ bits), while rare events carry high information. **Discrete Shannon Entropy** $H(X) = \\mathbb{E}[I(X)] = -\\sum_x p(x)\\log_2 p(x)$ measures expected uncertainty and achieves its global maximum $\\log_2 K$ strictly on the uniform distribution.',
      roleInML:
        'Powers Gini/Entropy splitting in Decision Trees & Random Forests, entropy regularization in PPO Reinforcement Learning to stop policy collapse, and byte-pair token compression limits.',
      mathWorking: {
        mainFormulaLatex:
          'I(x_k) = -\\log_2 p(x_k),\\qquad H(X) = -\\sum_{k=1}^K p(x_k)\\log_2 p(x_k) \\le \\log_2 K',
        clickableTerms: [
          { id: 'd35t1-term-surp', latex: 'I(x_k) = -\\log_2 p_k', label: 'Event Surprisal in Bits' },
          { id: 'd35t1-term-ent', latex: 'H(X) = \\mathbb{E}_{p}[I(X)]', label: 'Expected Shannon Entropy H(X)' },
        ],
        explanationSteps: [
          'Convert probabilities in Row 1 of $P$ into {{d35t1-term-surp|per-event bit surprisals [1.00, 2.00, 3.06, 3.64, 4.32]|Formula-Defined}}.',
          'Compute weighted expectations to verify {{d35t1-term-ent|H(X_A) = 1.87467 bits < H(X_B) = 2.21386 bits < H_max = 2.32193|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd35t1_shannon_entropy_3d',
        title: 'Binary & 5-Outcome Shannon Entropy Curve: Peaked Certainty vs. Maximum Uniform Uncertainty',
        caption:
          'Interpolate skewed distribution P toward uniform U_5 (α → 1) to watch Shannon Entropy H(X) monotonically climb toward log₂(5) = 2.322 bits.',
        is3D: false,
        controls: [
          { id: 'unifMix', label: 'Mix Toward Uniform α', min: 0.0, max: 1.0, step: 0.1, defaultValue: 0.0 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Bit Surprisal & Shannon Entropy Between Skewed vs. Flatter Distributions',
        problemStatement:
          'Given $4 \\times 5$ probability matrix $P$ (Row 1: skewed token distribution $P_A = [0.50, 0.25, 0.12, 0.08, 0.05]$; Row 2: flatter distribution $P_B = [0.32, 0.24, 0.20, 0.14, 0.10]$), compute event surprisals $I(x_k)$ for $P_A$, evaluate $H(P_A)$ and $H(P_B)$ in bits, and compare against the uniform upper bound $\\log_2(5)$.',
        matrices: [
          {
            id: 'd35t1-mat-P',
            symbol: 'P',
            label: 'Discrete Outcome Probability Distributions P (4×5)',
            rowLabels: ['Skewed P_A', 'Flatter P_B', 'Context P_C', 'Context P_D'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [0.50, 0.25, 0.12, 0.08, 0.05],
              [0.32, 0.24, 0.20, 0.14, 0.10],
              [0.64, 0.16, 0.09, 0.07, 0.04],
              [0.28, 0.22, 0.19, 0.17, 0.15],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd35t1-P',
          },
        ],
        givenValuesRich:
          'Skewed policy {{d35t1-pa|P_A (Row 1, ∑=1)|User-Defined}}; flatter policy {{d35t1-pb|P_B (Row 2, ∑=1)|User-Defined}}.',
        steps: [
          {
            id: 'd35t1-s1',
            title: 'Evaluate Elementwise Self-Information I(x_k) = −log₂ p_k for Row 1',
            formulaRich: 'Compute bit surprise per category for $P_A = [0.50, 0.25, 0.12, 0.08, 0.05]$.',
            arithmeticRich:
              'I(c₁) = −log₂(0.50) = 1.0000 bits | I(c₂) = 2.0000 bits | I(c₃) = 3.0589 bits | I(c₄) = 3.6439 bits | I(c₅) = 4.3219 bits.',
            resultId: 'd35t1-res-surp',
            resultDisplay: 'I(P_A) = [1.00, 2.00, 3.06, 3.64, 4.32] bits',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd35t1-s2',
            title: 'Sum Weighted Surprisals to Compare H(P_A), H(P_B) and Uniform Bound',
            formulaRich: 'Evaluate $H = \\sum_{k=1}^5 p_k I(x_k)$ and check $\\log_2(5) = 2.32193$.',
            arithmeticRich:
              'H(P_A) = 0.50(1.0) + 0.25(2.0) + 0.12(3.0589) + 0.08(3.6439) + 0.05(4.3219) = 1.87467 bits | H(P_B) = 2.21386 bits | Uniform Max H(U₅) = log₂(5) = 2.32193 bits (P_A < P_B < U₅ ✓).',
            resultId: 'd35t1-res-ent',
            resultDisplay: 'H(P_A)=1.87467 < H(P_B)=2.21386 < 2.32193 bits',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Integrating {{d35t1-res-surp|rare-event surprisals up to 4.32 bits|Formula-Defined}} yields {{d35t1-res-ent|H(P_A) = 1.87467 bits vs. flatter H(P_B) = 2.21386 bits|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

PA = np.array([0.50, 0.25, 0.12, 0.08, 0.05])
PB = np.array([0.32, 0.24, 0.20, 0.14, 0.10])
I_A = -np.log2(PA)
H_A = float(np.sum(PA * I_A))
H_B = float(-np.sum(PB * np.log2(PB)))
print("Surprisals:", np.round(I_A, 4))
print(f"H(A)={H_A:.5f} | H(B)={H_B:.5f} | H_max={np.log2(5):.5f}")`,
      pythonExpectedOutput: `Surprisals: [1.     2.     3.0589 3.6439 4.3219]
H(A)=1.87467 | H(B)=2.21386 | H_max=2.32193`,
      recap: [
        'Surprisal $I(x) = -\\log_2 p(x)$ quantifies rare observations; Shannon entropy $H(X)$ is its expected value.',
        'Discrete Shannon entropy is strictly non-negative ($0 \\le H(X) \\le \\log_2 K$), peaking at uniform uncertainty.',
      ],
      traceEdges: [
        { from: 'd35t1-pa', to: 'd35t1-res-surp' },
        { from: 'd35t1-term-surp', to: 'd35t1-res-surp' },
        { from: 'd35t1-res-surp', to: 'd35t1-res-ent' },
        { from: 'd35t1-pb', to: 'd35t1-res-ent' },
        { from: 'd35t1-term-ent', to: 'd35t1-res-ent' },
      ],
    },
    {
      id: 'd35t2',
      dayNumber: 35,
      topicNumber: 2,
      title: 'Continuous Differential Entropy h(X) & Why h(X) Can Be Negative (Gaussian Max Entropy)',
      subtitle: 'Extending Entropy to Continuous Densities via ∫ −f(x) ln f(x) dx and Showing Narrow Gaussians Drop Below Zero',
      definition:
        'For continuous random variables, replacing sums with integrals gives **differential entropy** $h(X) = -\\int f(x)\\ln f(x)\\,dx$. Unlike discrete $H(X)\\ge 0$, **differential entropy can become negative** because probability density $f(x)$ can exceed $1$ on tight intervals! For fixed variance $\\sigma^2$, the Gaussian maximizes differential entropy at $h(\\mathcal{N}(\\mu,\\sigma^2)) = \\frac{1}{2}\\ln(2\\pi e\\sigma^2)$, crossing below zero whenever $\\sigma < (2\\pi e)^{-1/2} \\approx 0.24197$.',
      roleInML:
        'Explains why VAE latent KL penalties require care with ultra-tight encoder variances ($\\sigma \\to 0$ drives $-h(q) \\to +\\infty$) and why Gaussian noise is the worst-case (maximum-entropy) perturbation for a given variance budget.',
      mathWorking: {
        mainFormulaLatex:
          'h(X) = -\\int_{-\\infty}^{\\infty} f(x)\\ln f(x)\\,dx,\\qquad h\\big(\\mathcal{N}(\\mu, \\sigma^2)\\big) = \\frac{1}{2}\\ln(2\\pi e\\sigma^2) < 0 \\iff \\sigma < \\frac{1}{\\sqrt{2\\pi e}} \\approx 0.24197',
        clickableTerms: [
          { id: 'd35t2-term-neg', latex: 'f(x) > 1 \\implies h(X) < 0', label: 'Sub-Critical Width Negative Entropy' },
          { id: 'd35t2-term-max', latex: 'h_{\\text{Gauss}}(\\sigma) = \\tfrac{1}{2}\\ln(2\\pi e\\sigma^2)', label: 'Gaussian Maximum-Entropy Formula' },
        ],
        explanationSteps: [
          'Compute critical zero-crossing standard deviation {{d35t2-term-neg|σ* = (2πe)^(-1/2) = 0.24197|Formula-Defined}} where peak density concentration flips $-\\ln f(x)$ negative.',
          'Evaluate {{d35t2-term-max|h(σ) across Row 1 [0.10, 0.15, 0.50, 1.00, 2.00]|Formula-Defined}} confirming $h < 0$ for $\\sigma \\in \\{0.10, 0.15\\}$ and $h > 0$ above $\\sigma^*$.',
        ],
      },
      visual: {
        kind: 'd35t2_diff_entropy_3d',
        title: 'Gaussian PDF Concentration vs. Differential Entropy h(σ) Zero-Crossing at σ* = 0.242',
        caption:
          'Drag σ below 0.242 to see peak density f(0) > 1.65 force continuous differential entropy strictly negative.',
        is3D: false,
        controls: [
          { id: 'sigmaCont', label: 'Gaussian Std Dev σ', min: 0.08, max: 1.50, step: 0.02, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Negative vs. Positive Gaussian Differential Entropy Across Scale Spectrum',
        problemStatement:
          'Given $4 \\times 5$ Gaussian scale matrix $S$ (Row 1: five latent encoder standard deviations $\\sigma = [0.10, 0.15, 0.50, 1.00, 2.00]$; Rows 2–4: reference sweeps), compute exact zero-crossing threshold $\\sigma^*$ and differential entropy $h(\\mathcal{N}(0, \\sigma_j^2))$ in nats for every entry in Row 1.',
        matrices: [
          {
            id: 'd35t2-mat-S',
            symbol: 'S',
            label: 'Gaussian Standard Deviation Scales S (4×5)',
            rowLabels: ['Active σ', 'Ref Sweep 1', 'Ref Sweep 2', 'Ref Sweep 3'],
            colLabels: ['σ₁', 'σ₂', 'σ₃', 'σ₄', 'σ₅'],
            values: [
              [0.10, 0.15, 0.50, 1.00, 2.00],
              [0.20, 0.35, 0.75, 1.25, 2.50],
              [0.08, 0.24, 0.60, 1.50, 3.00],
              [0.12, 0.40, 0.85, 1.75, 2.20],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd35t2-S',
          },
        ],
        givenValuesRich:
          'Latent standard deviations {{d35t2-sigs|σ = [0.10, 0.15, 0.50, 1.00, 2.00] (Row 1)|User-Defined}}; information base {{d35t2-const|2πe = 17.07947|Constant}}.',
        steps: [
          {
            id: 'd35t2-s1',
            title: 'Solve Exact Sign-Flip Threshold σ* Where Differential Entropy Vanishes',
            formulaRich: 'Set $\\frac{1}{2}\\ln(2\\pi e \\sigma^{*2}) = 0 \\implies \\sigma^* = \\frac{1}{\\sqrt{2\\pi e}}$.',
            arithmeticRich:
              '2πe = 2 × 3.141593 × 2.718282 = 17.07947 | σ* = 1 / √17.07947 = 0.24197 | Whenever σ < 0.24197, density spike surpasses 1/√e and h(X) < 0!',
            resultId: 'd35t2-res-crit',
            resultDisplay: 'Critical Width σ* = 0.24197 (h = 0)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd35t2-s2',
            title: 'Evaluate Exact h(σ) Across All 5 Latent Scales',
            formulaRich: 'Plug Row 1 $\\sigma_j$ into $h = \\frac{1}{2}\\ln(2\\pi e \\sigma_j^2)$ nats.',
            arithmeticRich:
              'h(0.10) = −0.88365 (<0) | h(0.15) = −0.47818 (<0) | h(0.50) = +0.72579 | h(1.00) = +1.41894 | h(2.00) = +2.11209 nats (Each doubling of σ adds exact ln 2 = +0.69315 nats ✓).',
            resultId: 'd35t2-res-h',
            resultDisplay: 'h = [−0.88365, −0.47818, +0.72579, +1.41894, +2.11209]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Unlike discrete Shannon entropy, densities narrower than {{d35t2-res-crit|σ* = 0.24197|Formula-Defined}} push {{d35t2-res-h|differential entropy h = −0.88365, −0.47818 strictly negative|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

sigs = np.array([0.10, 0.15, 0.50, 1.00, 2.00])
crit = 1.0 / np.sqrt(2.0 * np.pi * np.e)
h = 0.5 * np.log(2.0 * np.pi * np.e * (sigs ** 2))
print(f"Critical sigma* = {crit:.5f}")
for s, hv in zip(sigs, h):
    print(f"sigma={s:4.2f} -> h={hv:+.5f} nats")`,
      pythonExpectedOutput: `Critical sigma* = 0.24197
sigma=0.10 -> h=-0.88365 nats
sigma=0.15 -> h=-0.47818 nats
sigma=0.50 -> h=+0.72579 nats
sigma=1.00 -> h=+1.41894 nats
sigma=2.00 -> h=+2.11209 nats`,
      recap: [
        'Differential entropy depends on coordinate scaling ($h(aX) = h(X) + \\ln|a|$) and can legitimately be negative.',
        'For any fixed variance $\\sigma^2$, the Gaussian achieves the maximum possible differential entropy $h = \\frac{1}{2}\\ln(2\\pi e\\sigma^2)$.',
      ],
      traceEdges: [
        { from: 'd35t2-const', to: 'd35t2-res-crit' },
        { from: 'd35t2-term-neg', to: 'd35t2-res-crit' },
        { from: 'd35t2-sigs', to: 'd35t2-res-h' },
        { from: 'd35t2-res-crit', to: 'd35t2-res-h' },
        { from: 'd35t2-term-max', to: 'd35t2-res-h' },
      ],
    },
    {
      id: 'd35t3',
      dayNumber: 35,
      topicNumber: 3,
      title: 'Joint Entropy, Conditional Entropy & Mutual Information I(X;Y) = D_KL(p(x,y) ‖ p(x)p(y))',
      subtitle: 'Decomposing Shared Bit Dependency Between Latent Representations and Labels Beyond Linear Correlation',
      definition:
        '**Joint entropy** $H(X,Y)$ splits via the chain rule into $H(X) + H(Y\\mid X)$, where conditional entropy $H(Y\\mid X)$ measures remaining uncertainty about $Y$ after observing $X$. **Mutual Information** $I(X; Y) = H(X) + H(Y) - H(X,Y) = D_{KL}(p(x,y)\\parallel p(x)p(y))$ captures *all* statistical dependencies (both linear and non-linear) and vanishes strictly iff $X \\perp Y$.',
      roleInML:
        'Drives Contrastive Representation Learning (InfoNCE / CLIP), Feature Selection (`mutual_info_classif`), ICA/VAE disentanglement, and Decision Tree Information Gain.',
      mathWorking: {
        mainFormulaLatex:
          'I(X; Y) = H(X) + H(Y) - H(X, Y) = H(Y) - H(Y\\mid X) = \\sum_{x,y} p(x,y)\\log_2\\frac{p(x,y)}{p(x)p(y)}',
        clickableTerms: [
          { id: 'd35t3-term-joint', latex: 'H(X,Y) = H(X) + H(Y\\mid X)', label: 'Joint & Conditional Entropy Chain Rule' },
          { id: 'd35t3-term-mi', latex: 'I(X;Y) = D_{KL}(P_{XY}\\parallel P_X P_Y)', label: 'Mutual Information Divergence' },
        ],
        explanationSteps: [
          'Sum rows and columns of the top-left $2\\times 2$ block of $P$ to extract marginals $P_X = [0.50, 0.50]$, $P_Y = [0.44, 0.56]$ and {{d35t3-term-joint|Joint H(X,Y) = 1.74488, Conditional H(Y|X) = 0.74488|Formula-Defined}}.',
          'Verify identity {{d35t3-term-mi|I(X;Y) = H(X)+H(Y)−H(X,Y) = 0.24471 bits = D_KL(P_XY ‖ P_X P_Y)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd35t3_mutual_info_3d',
        title: 'Information Venn Diagram & KL Marginals: How Coupling ρ Inflates Shared Mutual Information I(X;Y)',
        caption:
          'Adjust coupling strength ρ between variables X and Y to watch H(X,Y) shrink while Mutual Information I(X;Y) expands cleanly.',
        is3D: false,
        controls: [
          { id: 'coupling', label: 'Joint Coupling ρ', min: 0.0, max: 0.44, step: 0.04, defaultValue: 0.28 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Exact Joint Entropy, Conditional Entropy & Mutual Information in Bits',
        problemStatement:
          'Given $4 \\times 5$ table $P$ whose top-left $2\\times 2$ sub-matrix holds binary joint distribution $P_{XY} = [[0.36, 0.14], [0.08, 0.42]]$ (other cells are distractor context entries), compute marginals $P_X, P_Y$, entropies $H(X), H(Y), H(X,Y), H(Y\\mid X)$, and verify $I(X;Y) = D_{KL}(P_{XY}\\parallel P_X P_Y)$.',
        matrices: [
          {
            id: 'd35t3-mat-P',
            symbol: 'P',
            label: 'Joint Binary Block P_XY (Top-Left 2×2) Inside P (4×5)',
            rowLabels: ['X=0 (Active)', 'X=1 (Active)', 'Aux Ctx 3', 'Aux Ctx 4'],
            colLabels: ['Y=0 (Act)', 'Y=1 (Act)', 'Aux 3', 'Aux 4', 'Aux 5'],
            values: [
              [0.36, 0.14, 0.25, 0.18, 0.07],
              [0.08, 0.42, 0.19, 0.21, 0.10],
              [0.29, 0.23, 0.16, 0.17, 0.15],
              [0.33, 0.12, 0.27, 0.22, 0.06],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd35t3-P',
          },
        ],
        givenValuesRich:
          'Active joint block {{d35t3-pxy|P_XY = [[0.36, 0.14], [0.08, 0.42]] (∑=1)|User-Defined}}.',
        steps: [
          {
            id: 'd35t3-s1',
            title: 'Compute Marginal Distributions, H(X), H(Y), Joint H(X,Y) & Conditional H(Y|X)',
            formulaRich: 'Sum rows/columns of $P_{XY}$ and evaluate Shannon entropies in bits.',
            arithmeticRich:
              'P_X = [0.50, 0.50] ⇒ H(X) = 1.00000 bits | P_Y = [0.44, 0.56] ⇒ H(Y) = 0.98959 bits | H(X,Y) = −[0.36 log₂0.36 + 0.14 log₂0.14 + 0.08 log₂0.08 + 0.42 log₂0.42] = 1.74488 bits | H(Y|X) = H(X,Y) − H(X) = 0.74488 bits.',
            resultId: 'd35t3-res-ent',
            resultDisplay: 'H(X)=1.0 | H(Y)=0.98959 | H(X,Y)=1.74488 | H(Y|X)=0.74488',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd35t3-s2',
            title: 'Verify Mutual Information I(X;Y) via Subtraction and Exact KL Formula',
            formulaRich: 'Check $I(X;Y) = H(Y) - H(Y\\mid X) = D_{KL}(P_{XY}\\parallel P_X \\otimes P_Y)$.',
            arithmeticRich:
              'I(X;Y) = 0.98959 − 0.74488 = 0.24471 bits | Independent product P_X ⊗ P_Y = [[0.22, 0.28], [0.22, 0.28]] | D_KL = 0.36 log₂(0.36/0.22) + 0.14 log₂(0.14/0.28) + 0.08 log₂(0.08/0.22) + 0.42 log₂(0.42/0.28) = +0.25573 − 0.14000 − 0.11675 + 0.24573 = 0.24471 bits ✓!',
            resultId: 'd35t3-res-mi',
            resultDisplay: 'I(X;Y) = 0.24471 bits = D_KL(P_XY ‖ P_X P_Y)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Observing $X$ lowers uncertainty in $Y$ from $0.98959$ down to {{d35t3-res-ent|H(Y|X) = 0.74488 bits|Formula-Defined}}, extracting {{d35t3-res-mi|exact Mutual Information I(X;Y) = 0.24471 bits|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

Pxy = np.array([[0.36, 0.14], [0.08, 0.42]])
Px = Pxy.sum(axis=1, keepdims=True)
Py = Pxy.sum(axis=0, keepdims=True)
H = lambda p: float(-np.sum(p * np.log2(p)))

Hx, Hy, Hxy = H(Px), H(Py), H(Pxy)
mi_sub = Hx + Hy - Hxy
mi_kl = float(np.sum(Pxy * np.log2(Pxy / (Px @ Py))))
print(f"H(X)={Hx:.5f} H(Y)={Hy:.5f} H(X,Y)={Hxy:.5f} H(Y|X)={Hxy-Hx:.5f}")
print(f"I(X;Y) sub={mi_sub:.5f} | KL={mi_kl:.5f}")`,
      pythonExpectedOutput: `H(X)=1.00000 H(Y)=0.98959 H(X,Y)=1.74488 H(Y|X)=0.74488
I(X;Y) sub=0.24471 | KL=0.24471`,
      recap: [
        'Chain rule decomposes joint uncertainty cleanly: $H(X,Y) = H(X) + H(Y\\mid X)$.',
        'Mutual Information $I(X;Y) = D_{KL}(p(x,y)\\parallel p(x)p(y))$ measures full non-linear shared information in bits.',
      ],
      traceEdges: [
        { from: 'd35t3-pxy', to: 'd35t3-res-ent' },
        { from: 'd35t3-term-joint', to: 'd35t3-res-ent' },
        { from: 'd35t3-res-ent', to: 'd35t3-res-mi' },
        { from: 'd35t3-term-mi', to: 'd35t3-res-mi' },
      ],
    },
    {
      id: 'd35t4',
      dayNumber: 35,
      topicNumber: 4,
      title: 'Tishby’s Information Bottleneck Theory & LLM Perplexity (PPL = 2^H)',
      subtitle: 'Squeezing Out Nuance Bits I(X;Z) While Preserving Predictive Bits I(Z;Y), and Evaluating LLM Branching Factor',
      definition:
        'Naftali Tishby’s **Information Bottleneck (IB)** frames representation learning as a Lagrangian trade-off: minimize $\\mathcal{L}_{\\text{IB}} = I(X; Z) - \\beta\\, I(Z; Y)$, compressing input nuisance $X \\to Z$ while preserving task-relevant bits about $Y$. Simultaneously, **LLM Perplexity** turns average next-token cross-entropy into an intuitive vocabulary branching factor: $\\text{PPL} = 2^{H_{\\text{bits}}} = \\exp(\\overline{\\text{NLL}}_{\\text{nats}})$—how many equally-likely words the model is effectively guessing among.',
      roleInML:
        'Explains generalization via representation compression in deep bottlenecks ($\\beta$-VAE) and sets the universal industry benchmark (**Perplexity**) for evaluating GPT/LLaMA checkpoints.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{IB}} = I(X; Z) - \\beta\\,I(Z; Y),\\qquad \\text{PPL} = \\exp\\!\\left(-\\frac{1}{N}\\sum_{i=1}^N \\ln p(x_i\\mid x_{<i})\\right) = 2^{H_{\\text{bits}}}',
        clickableTerms: [
          { id: 'd35t4-term-ib', latex: '\\mathcal{L}_{\\text{IB}} = I(X; Z) - \\beta I(Z; Y)', label: 'Information Bottleneck Trade-off' },
          { id: 'd35t4-term-ppl', latex: '\\text{PPL} = e^{\\overline{\\text{NLL}}} = 2^{H_{\\text{bits}}}', label: 'Base-Invariant LLM Perplexity' },
        ],
        explanationSteps: [
          'Evaluate Model A token probabilities (Row 1 of $P$) to verify both bases yield {{d35t4-term-ppl|NLL = 0.34080 nats (0.49166 bits) ⇒ PPL_A = 1.4061|Formula-Defined}}.',
          'Compare against weaker Model B (Row 2, $\\text{PPL}_B = 1.8682$) and verify bottleneck ranking {{d35t4-term-ib|L_IB(Z₁) = 0.14 < L_IB(Z₂) = 0.45 at β = 4.0|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd35t4_ib_perplexity_3d',
        title: '3D Information Bottleneck Plane I(X;Z) vs I(Z;Y) & Exponential Perplexity PPL = exp(NLL)',
        caption:
          'Sweep bottleneck multiplier β to watch compression vs. label preservation trade off alongside exponential perplexity sensitivity.',
        is3D: true,
        controls: [
          { id: 'betaIb', label: 'IB Trade-off β', min: 1.0, max: 6.0, step: 0.5, defaultValue: 4.0 },
        ],
      },
      example: {
        scenarioTitle: 'LLM Perplexity Benchmark & Information Bottleneck Lagrangian Ranking',
        problemStatement:
          'Given $4 \\times 5$ next-token probability predictions $P$ (Row 1: stronger Model A; Row 2: weaker Model B across 5 evaluation tokens), compute NLL in nats, cross-entropy in bits, and verify $e^{\\text{NLL}} = 2^{H_{\\text{bits}}}$ for both models. Then compare two bottlenecks $Z_1: (I(X;Z)=2.50, I(Z;Y)=0.59)$ vs. $Z_2: (3.25, 0.70)$ at $\\beta = 4.0$.',
        matrices: [
          {
            id: 'd35t4-mat-P',
            symbol: 'P',
            label: 'LLM Next-Token Predicted Probabilities P (4×5)',
            rowLabels: ['Model A', 'Model B', 'Aux Ckpt C', 'Aux Ckpt D'],
            colLabels: ['tok₁', 'tok₂', 'tok₃', 'tok₄', 'tok₅'],
            values: [
              [0.72, 0.65, 0.80, 0.54, 0.90],
              [0.48, 0.52, 0.61, 0.39, 0.74],
              [0.83, 0.77, 0.69, 0.88, 0.93],
              [0.31, 0.44, 0.58, 0.26, 0.67],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd35t4-P',
          },
        ],
        givenValuesRich:
          'Bottleneck candidates {{d35t4-ibcand|Z₁=(2.50, 0.59), Z₂=(3.25, 0.70) bits|User-Defined}}; IB multiplier {{d35t4-beta|β = 4.0|Constant}}.',
        steps: [
          {
            id: 'd35t4-s1',
            title: 'Compute Model A & Model B NLL (Nats), Bits, and Base-Invariant Perplexity',
            formulaRich: 'Evaluate $\\overline{\\text{NLL}} = -\\frac{1}{5}\\sum\\ln p_i$, $H_{\\text{bits}} = \\overline{\\text{NLL}}/\\ln 2$, and $\\text{PPL} = e^{\\overline{\\text{NLL}}}$.',
            arithmeticRich:
              'Model A: NLL = 0.34080 nats | H_bits = 0.49166 bits | e^0.34080 = 2^0.49166 = 1.4061 effective choices! | Model B: NLL = 0.62498 nats ⇒ PPL_B = 1.8682 (Model A is 24.7% tighter in perplexity ✓).',
            resultId: 'd35t4-res-ppl',
            resultDisplay: 'PPL_A = 1.4061 (0.492 bits) vs PPL_B = 1.8682',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd35t4-s2',
            title: 'Evaluate Tishby Information Bottleneck Objective L_IB = I(X;Z) − β I(Z;Y)',
            formulaRich: 'Lower $\\mathcal{L}_{\\text{IB}}$ wins by compressing redundant input bits per retained label bit.',
            arithmeticRich:
              'L_IB(Z₁) = 2.50 − 4.0 × 0.59 = +0.14000 | L_IB(Z₂) = 3.25 − 4.0 × 0.70 = +0.45000 | Winner: Compressed representation Z₁ (0.14 < 0.45 ✓).',
            resultId: 'd35t4-res-ib',
            resultDisplay: 'L_IB(Z₁)=0.140 < L_IB(Z₂)=0.450 (Z₁ Wins)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Model A attains crisp next-token calibration at {{d35t4-res-ppl|PPL_A = 1.4061|Formula-Defined}}, while bottleneck $Z_1$ minimizes {{d35t4-res-ib|IB objective 0.140 < 0.450|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

pA = np.array([0.72, 0.65, 0.80, 0.54, 0.90])
pB = np.array([0.48, 0.52, 0.61, 0.39, 0.74])
nllA, nllB = float(-np.mean(np.log(pA))), float(-np.mean(np.log(pB)))
hbitsA = nllA / np.log(2.0)
print(f"A: NLL={nllA:.5f}, H_bits={hbitsA:.5f}, exp={np.exp(nllA):.4f}, 2^H={2**hbitsA:.4f}")
print(f"B: NLL={nllB:.5f}, PPL_B={np.exp(nllB):.4f}")
print(f"IB Z1={2.50 - 4.0*0.59:.3f} vs Z2={3.25 - 4.0*0.70:.3f}")`,
      pythonExpectedOutput: `A: NLL=0.34080, H_bits=0.49166, exp=1.4061, 2^H=1.4061
B: NLL=0.62498, PPL_B=1.8682
IB Z1=0.140 vs Z2=0.450`,
      recap: [
        'Tishby’s Information Bottleneck balances compression ($\\min I(X;Z)$) against task fidelity ($\\max I(Z;Y)$).',
        'LLM Perplexity $\\exp(\\text{NLL}) = 2^{H_{\\text{bits}}}$ converts abstract log-loss into effective uniform token branching factor.',
      ],
      traceEdges: [
        { from: 'd35t4-term-ppl', to: 'd35t4-res-ppl' },
        { from: 'd35t4-ibcand', to: 'd35t4-res-ib' },
        { from: 'd35t4-beta', to: 'd35t4-res-ib' },
        { from: 'd35t4-term-ib', to: 'd35t4-res-ib' },
        { from: 'd35t4-res-ppl', to: 'd35t4-res-ib' },
      ],
    },
  ],
};
