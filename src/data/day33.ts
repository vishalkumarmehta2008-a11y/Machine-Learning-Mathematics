import type { DayModule } from '../types/notes';

export const day33Module: DayModule = {
  dayNumber: 33,
  title: 'Maximum Likelihood (MLE) & Cross-Entropy',
  shortLabel: 'MLE & Cross-Entropy',
  mlApplication: 'Grand Unification of Supervised & LLM Pre-Training Loss Functions',
  topics: [
    {
      id: 'd33t1',
      dayNumber: 33,
      topicNumber: 1,
      title: 'Likelihood Function L(θ) = ∏ p(x_i|θ) & Numerically Stable Log-Likelihood',
      subtitle: 'Converting Fragile Long Probability Products Into Additive Sums via Monotonic Natural Logarithm ℓ(θ) = ∑ log p(x_i|θ)',
      definition:
        'Given independent i.i.d. observations $x_1,\\dots,x_N$, **Maximum Likelihood Estimation (MLE)** selects parameters $\\theta$ maximizing the joint likelihood $L(\\theta) = \\prod_{i=1}^N p(x_i\\mid\\theta)$. Because multiplying hundreds of probabilities quickly underflows IEEE-754 floating point ($0.15^{50} \\approx 6.38\\times 10^{-42}$ vanishes in FP16), we optimize the strictly monotonic **log-likelihood** $\\ell(\\theta) = \\sum_{i=1}^N \\log p(x_i\\mid\\theta)$—turning fragile products into stable additive gradients.',
      roleInML:
        'Explains why PyTorch `CrossEntropyLoss` and `BCEWithLogitsLoss` operate strictly in log-probability space (`log_softmax`) rather than multiplying raw probabilities.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\prod_{i=1}^N p(x_i\\mid\\theta) = \\arg\\max_{\\theta} \\sum_{i=1}^N \\log p(x_i\\mid\\theta) = \\arg\\min_{\\theta}\\left(-\\ell(\\theta)\\right)',
        clickableTerms: [
          { id: 'd33t1-term-prod', latex: 'L(\\theta) = \\prod p(x_i\\mid\\theta)', label: 'Multiplicative Joint Likelihood' },
          { id: 'd33t1-term-log', latex: '\\ell(\\theta) = \\sum \\log p(x_i\\mid\\theta)', label: 'Numerically Stable Log-Likelihood' },
        ],
        explanationSteps: [
          'Multiply predicted probabilities in Row 1 of $P$ to compute {{d33t1-term-prod|joint product likelihood L(θ_A) = 0.28642|Formula-Defined}} and expose FP16 underflow for $N=50$ tokens.',
          'Convert products into logarithms to verify {{d33t1-term-log|exact identity ln L(θ_A) = ∑ ln p_i = −1.25031|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd33t1_log_likelihood_3d',
        title: 'Product Underflow (p^N → 0) vs. Linearly Additive Log-Likelihood ℓ(θ) Across Sequence Length N',
        caption:
          'Sweep average token probability p to compare exponential product collapse p^N against smooth linear NLL scaling −N ln(p).',
        is3D: false,
        controls: [
          { id: 'pTok', label: 'Mean Token Prob p', min: 0.15, max: 0.90, step: 0.05, defaultValue: 0.70 },
        ],
      },
      example: {
        scenarioTitle: 'Product Likelihood L(θ) vs. Additive Log-Likelihood ℓ(θ) Stability Check',
        problemStatement:
          'Given $4 \\times 5$ token probability matrix $P$ (Row 1: Model $\\theta_A$ predictions across 5 i.i.d. tokens; Rows 2–4: competing models $\\theta_B, \\theta_C, \\theta_D$), compute raw likelihood $L(\\theta_A)$, log-likelihood $\\ell(\\theta_A)$, and underflow magnitude at $N=50$ tokens of $p=0.15$.',
        matrices: [
          {
            id: 'd33t1-mat-P',
            symbol: 'P',
            label: 'Candidate Model Likelihood Predictions P (4×5)',
            rowLabels: ['Model θ_A', 'Model θ_B', 'Model θ_C', 'Model θ_D'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [0.85, 0.72, 0.90, 0.65, 0.80],
              [0.62, 0.54, 0.78, 0.48, 0.70],
              [0.41, 0.35, 0.52, 0.29, 0.44],
              [0.91, 0.84, 0.68, 0.75, 0.59],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd33t1-P',
          },
        ],
        givenValuesRich:
          'Sequence length stress check {{d33t1-n50|N = 50, p = 0.15|User-Defined}}; candidate predictions in {{d33t1-P-r0c0|Row 1 of P|User-Defined}}.',
        steps: [
          {
            id: 'd33t1-s1',
            title: 'Compute Joint Product L(θ_A) and Verify FP16 Precision Collapse at N = 50',
            formulaRich: 'Evaluate $L(\\theta_A) = \\prod_{i=1}^5 p_i$ and compare $0.15^{50}$ against FP16 minimum ($6.1\\times 10^{-5}$).',
            arithmeticRich:
              'L(θ_A) = 0.85 × 0.72 × 0.90 × 0.65 × 0.80 = 0.286416 | N=50 underflow check: 0.15⁵⁰ = 6.376×10⁻⁴² (Rounds identically to 0.0 in FP16/BF16!).',
            resultId: 'd33t1-res-prod',
            resultDisplay: 'L(θ_A)=0.28642 | 0.15⁵⁰ ≈ 6.38e−42 (Underflow!)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd33t1-s2',
            title: 'Sum Stable Log-Likelihood ℓ(θ_A) = ∑ ln p_i & NLL',
            formulaRich: 'Verify exact equality $\\ln L(\\theta_A) = \\sum_{i=1}^5 \\ln p_i$ and linear scaling at $N=50$.',
            arithmeticRich:
              'ℓ(θ_A) = ln(0.85) + ln(0.72) + ln(0.90) + ln(0.65) + ln(0.80) = −0.16252 − 0.32850 − 0.10536 − 0.43078 − 0.22314 = −1.25031 = ln(0.286416) ✓ | NLL = 1.25031 / 5 = 0.25006 | At N=50 (p=0.15): ℓ = 50 × ln(0.15) = −94.8560 (Zero underflow ✓).',
            resultId: 'd33t1-res-ll',
            resultDisplay: 'ℓ(θ_A) = −1.25031 (NLL = 0.25006)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'While {{d33t1-res-prod|raw products vanish at 6.38×10⁻⁴²|Formula-Defined}}, the log-likelihood transforms multiplication into {{d33t1-res-ll|exact additive sum ℓ = −1.25031|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

p = np.array([0.85, 0.72, 0.90, 0.65, 0.80], dtype=np.float64)
L = float(np.prod(p))
ll = float(np.sum(np.log(p)))
print(f"Prod L={L:.6f} | log(L)={np.log(L):.5f} | sum log(p)={ll:.5f}")
print(f"N=50 p=0.15 -> prod={0.15**50:.3e} vs log-lik={50*np.log(0.15):.4f}")`,
      pythonExpectedOutput: `Prod L=0.286416 | log(L)=-1.25031 | sum log(p)=-1.25031
N=50 p=0.15 -> prod=6.376e-42 vs log-lik=-94.8560`,
      recap: [
        'Taking $\\log$ converts likelihood products into additive sums without shifting the location of the argmax $\\hat{\\theta}_{\\text{MLE}}$.',
        'Log-likelihood prevents catastrophic floating-point underflow across mini-batches and long LLM token sequences.',
      ],
      traceEdges: [
        { from: 'd33t1-n50', to: 'd33t1-res-prod' },
        { from: 'd33t1-term-prod', to: 'd33t1-res-prod' },
        { from: 'd33t1-res-prod', to: 'd33t1-res-ll' },
        { from: 'd33t1-term-log', to: 'd33t1-res-ll' },
      ],
    },
    {
      id: 'd33t2',
      dayNumber: 33,
      topicNumber: 2,
      title: 'Analytical Proof: Maximizing MLE ⇔ Minimizing Forward KL Divergence D_KL(p_data || p_θ)',
      subtitle: 'Decomposing Cross-Entropy H(p_data, p_θ) = H(p_data) + D_KL(p_data || p_θ) Where Data Entropy Is Constant in θ',
      definition:
        'Dividing negative log-likelihood by $N$ converges as $N\\to\\infty$ to the empirical cross-entropy $\\mathbb{E}_{x\\sim p_{\\text{data}}}[-\\log p_\\theta(x)] = H(p_{\\text{data}}, p_\\theta)$. Rewriting $\\log p_\\theta = \\log p_{\\text{data}} - \\log(p_{\\text{data}}/p_\\theta)$ reveals the identity $H(p_{\\text{data}}, p_\\theta) = H(p_{\\text{data}}) + D_{KL}(p_{\\text{data}} \\parallel p_\\theta)$. Because $H(p_{\\text{data}})$ does not depend on $\\theta$, **maximizing likelihood equals minimizing Forward KL**!',
      roleInML:
        'Explains why generative diffusion, autoregressive LLMs, and supervised classifiers trained by NLL automatically pull model probability $p_\\theta$ onto the full support of $p_{\\text{data}}$.',
      mathWorking: {
        mainFormulaLatex:
          '-\\frac{1}{N}\\sum_{i=1}^N\\log p_\\theta(x_i) \\xrightarrow{N\\to\\infty} H(p_{\\text{data}}, p_\\theta) = H(p_{\\text{data}}) + D_{KL}(p_{\\text{data}} \\parallel p_\\theta)',
        clickableTerms: [
          { id: 'd33t2-term-ce', latex: 'H(p_{\\text{data}}, p_\\theta) = -\\sum p_i \\log q_i', label: 'Cross-Entropy (Expected NLL)' },
          { id: 'd33t2-term-kl', latex: 'D_{KL} = H(p_{\\text{data}}, p_\\theta) - H(p_{\\text{data}})', label: 'Forward KL Divergence Gap' },
        ],
        explanationSteps: [
          'Evaluate true data Shannon entropy $H(p_{\\text{data}}) = 1.34716$ nats (constant floor independent of $\\theta$) and {{d33t2-term-ce|Cross-Entropy H(p_data, p_θ) = 1.36141|Formula-Defined}}.',
          'Subtract constant floor $H(p_{\\text{data}})$ to isolate exact {{d33t2-term-kl|Forward KL D_KL = 0.01425 nats|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd33t2_mle_kl_equiv_3d',
        title: 'Cross-Entropy Decomposition: Constant Floor H(p_data) + Varying Forward KL D_KL(p_data || p_θ)',
        caption:
          'Interpolate candidate distribution p_θ toward true p_data (λ → 1) to see NLL = CE drop identically alongside Forward KL while H(p_data) stays constant.',
        is3D: false,
        controls: [
          { id: 'blend', label: 'Model Match λ (q → p_data)', min: 0.0, max: 1.0, step: 0.1, defaultValue: 0.0 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Exact Identity NLL = H(p_data) + D_KL(p_data || p_θ) Numerically',
        problemStatement:
          'Given $4 \\times 5$ probability distribution table $D$ (Row 1: true empirical distribution $p_{\\text{data}} = [0.40, 0.30, 0.20, 0.06, 0.04]$; Row 2: fitted model $p_{\\theta} = [0.35, 0.29, 0.21, 0.10, 0.05]$), compute $H(p_{\\text{data}})$, cross-entropy $H(p_{\\text{data}}, p_\\theta)$, and $D_{KL}(p_{\\text{data}} \\parallel p_\\theta)$ in nats.',
        matrices: [
          {
            id: 'd33t2-mat-D',
            symbol: 'D',
            label: 'True Data vs. Model Probability Distributions D (4×5)',
            rowLabels: ['True p_data', 'Model p_θ_A', 'Model p_θ_B', 'Ref Baseline'],
            colLabels: ['Bin 1', 'Bin 2', 'Bin 3', 'Bin 4', 'Bin 5'],
            values: [
              [0.40, 0.30, 0.20, 0.06, 0.04],
              [0.35, 0.29, 0.21, 0.10, 0.05],
              [0.24, 0.26, 0.22, 0.16, 0.12],
              [0.18, 0.19, 0.23, 0.25, 0.15],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd33t2-D',
          },
        ],
        givenValuesRich:
          'Empirical target {{d33t2-pdata|p_data (Row 1, ∑=1)|User-Defined}}; candidate model {{d33t2-ptheta|p_θ_A (Row 2, ∑=1)|User-Defined}}.',
        steps: [
          {
            id: 'd33t2-s1',
            title: 'Compute Constant Data Entropy H(p_data) and Expected NLL Cross-Entropy',
            formulaRich: 'Evaluate $H(p_{\\text{data}}) = -\\sum p_i \\ln p_i$ and $H(p_{\\text{data}}, p_\\theta) = -\\sum p_i \\ln q_i$.',
            arithmeticRich:
              'H(p_data) = −[0.40 ln(0.40) + 0.30 ln(0.30) + 0.20 ln(0.20) + 0.06 ln(0.06) + 0.04 ln(0.04)] = 0.36652 + 0.36119 + 0.32189 + 0.16880 + 0.12876 = 1.34716 nats | CE = −[0.40 ln(0.35) + 0.30 ln(0.29) + 0.20 ln(0.21) + 0.06 ln(0.10) + 0.04 ln(0.05)] = 0.41993 + 0.37136 + 0.31213 + 0.13816 + 0.11983 = 1.36141 nats.',
            resultId: 'd33t2-res-ce',
            resultDisplay: 'H(p_data)=1.34716 | CE=1.36141 nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd33t2-s2',
            title: 'Confirm Exact Forward KL Gap D_KL(p_data || p_θ) = CE − H(p_data)',
            formulaRich: 'Compute $\\sum p_i \\ln(p_i/q_i)$ directly and compare against $H(p_{\\text{data}}, p_\\theta) - H(p_{\\text{data}})$.',
            arithmeticRich:
              'D_KL(p_data || p_θ) = 0.40 ln(0.40/0.35) + 0.30 ln(0.30/0.29) + 0.20 ln(0.20/0.21) + 0.06 ln(0.06/0.10) + 0.04 ln(0.04/0.05) = +0.05341 + 0.01017 − 0.00976 − 0.03065 − 0.00893 = 0.01425 nats | Check: CE − H = 1.36141 − 1.34716 = 0.01425 nats (Exact Match ✓!).',
            resultId: 'd33t2-res-kl',
            resultDisplay: 'D_KL(p_data || p_θ) = 0.01425 = CE − H(p_data)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Since {{d33t2-res-ce|H(p_data) = 1.34716 is invariant to θ|Formula-Defined}}, minimizing NLL / cross-entropy minimizes {{d33t2-res-kl|exact Forward KL = 0.01425 nats|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

p = np.array([0.40, 0.30, 0.20, 0.06, 0.04])
q = np.array([0.35, 0.29, 0.21, 0.10, 0.05])

h_data = float(-np.sum(p * np.log(p)))
ce = float(-np.sum(p * np.log(q)))
kl = float(np.sum(p * np.log(p / q)))
print(f"H(p)={h_data:.5f}, CE={ce:.5f}, KL={kl:.5f}, CE-H={ce - h_data:.5f}")`,
      pythonExpectedOutput: `H(p)=1.34716, CE=1.36141, KL=0.01425, CE-H=0.01425`,
      recap: [
        'Cross-entropy equals $H(p_{\\text{data}}) + D_{KL}(p_{\\text{data}} \\parallel p_\\theta)$ identically.',
        'Minimizing MLE NLL is mathematically equivalent to minimizing Forward KL divergence against the empirical data distribution.',
      ],
      traceEdges: [
        { from: 'd33t2-pdata', to: 'd33t2-res-ce' },
        { from: 'd33t2-ptheta', to: 'd33t2-res-ce' },
        { from: 'd33t2-term-ce', to: 'd33t2-res-ce' },
        { from: 'd33t2-res-ce', to: 'd33t2-res-kl' },
        { from: 'd33t2-term-kl', to: 'd33t2-res-kl' },
      ],
    },
    {
      id: 'd33t3',
      dayNumber: 33,
      topicNumber: 3,
      title: 'Deriving MSE Loss from Gaussian Noise & Binary Cross-Entropy from Bernoulli Noise',
      subtitle: 'Revealing Why Regression Uses Squared Error and Binary Classification Uses Sigmoid Log-Loss Under MLE',
      definition:
        'Supervised loss functions are not arbitrary heuristics—each is **MLE under a specific noise distribution**! Assuming additive homoscedastic Gaussian noise $y\\mid x \\sim \\mathcal{N}(\\hat{y}(x), \\sigma^2)$ makes negative log-likelihood equal $\\frac{1}{2\\sigma^2}(y - \\hat{y})^2 + \\text{const}$, deriving **MSE**. Assuming binary targets $y\\mid x \\sim \\text{Bernoulli}(\\sigma(z))$ gives $-\\log p(y\\mid z) = -[y\\ln p + (1-y)\\ln(1-p)]$, deriving **Binary Cross-Entropy (BCE)**.',
      roleInML:
        'Tells engineers exactly when MSE fails (skewed or heavy-tailed errors where Gaussian noise is false) and connects `MSELoss` / `BCEWithLogitsLoss` back to probabilistic generative assumptions.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Gaussian } \\mathcal{N}(\\hat{y}, \\sigma^2) \\implies \\text{NLL} = \\tfrac{1}{2}\\ln(2\\pi\\sigma^2) + \\frac{(y - \\hat{y})^2}{2\\sigma^2},\\qquad \\text{Bernoulli}(\\sigma(z)) \\implies \\text{BCE} = \\ln(1+e^z) - yz',
        clickableTerms: [
          { id: 'd33t3-term-mse', latex: '\\frac{1}{2N\\sigma^2}\\sum(y_i - \\hat{y}_i)^2', label: 'Gaussian MLE = Scaled MSE' },
          { id: 'd33t3-term-bce', latex: '\\ln(1 + e^z) - y z', label: 'Bernoulli MLE = BCEWithLogits' },
        ],
        explanationSteps: [
          'Recover Gaussian NLL = $0.38579$ directly from sample {{d33t3-term-mse|MSE = 0.08000 at σ² = 0.25|Formula-Defined}} using Rows 1–2 of batch table $B$.',
          'Convert Row 3 binary logits $z$ into probabilities $p = \\sigma(z)$ and verify exact {{d33t3-term-bce|Bernoulli BCE loss = 0.36450|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd33t3_mse_bce_noise_3d',
        title: 'Probabilistic Origins of Loss: Gaussian Error Curvature (MSE) vs. Bernoulli Sigmoid Log-Loss (BCE)',
        caption:
          'Adjust Gaussian noise variance σ² to inspect how σ² scales the steepness of NLL relative to raw MSE while keeping the argmin unchanged.',
        is3D: false,
        controls: [
          { id: 'sigmaNoise', label: 'Gaussian Noise σ', min: 0.25, max: 1.50, step: 0.25, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Recovering Exact Gaussian MSE & Bernoulli Binary Cross-Entropy via MLE',
        problemStatement:
          'Given $4 \\times 5$ observation batch matrix $B$ (Row 1: regression targets $y_g$; Row 2: predictions $\\hat{y}_g$; Row 3: binary logits $z_b$ for labels $y_b = [1, 0, 1, 0, 1]^T$), Gaussian variance $\\sigma^2 = 0.25$, verify $\\text{NLL}_{\\text{Gauss}} = \\frac{1}{2}\\ln(2\\pi\\sigma^2) + \\frac{\\text{MSE}}{2\\sigma^2}$ and compute exact mean BCE.',
        matrices: [
          {
            id: 'd33t3-mat-B',
            symbol: 'B',
            label: 'Gaussian & Bernoulli Batch Signals Matrix B (4×5)',
            rowLabels: ['Gauss y_g', 'Pred ŷ_g', 'Logit z_b', 'Ctx Feat'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [1.5, -0.4, 2.1, 0.8, 1.2],
              [1.3, -0.1, 1.8, 1.1, 0.9],
              [1.4, -1.1, 0.7, -0.6, 0.5],
              [-0.8, 2.4, 0.3, -1.5, 1.7],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd33t3-B',
          },
        ],
        givenValuesRich:
          'Gaussian noise {{d33t3-sig|σ = 0.50 (σ² = 0.25)|User-Defined}}; Bernoulli binary labels {{d33t3-yb|y_b = [1, 0, 1, 0, 1]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd33t3-s1',
            title: 'Derive Exact Gaussian NLL From Mean Squared Error (MSE)',
            formulaRich: 'Compute $\\text{MSE} = \\frac{1}{5}\\sum(y_{g,i} - \\hat{y}_{g,i})^2$ and plug into $\\frac{1}{2}\\ln(2\\pi\\sigma^2) + \\text{MSE}/(2\\sigma^2)$.',
            arithmeticRich:
              'Residuals: [0.2, −0.3, 0.3, −0.3, 0.3] | MSE = (0.04 + 0.09 + 0.09 + 0.09 + 0.09) / 5 = 0.40 / 5 = 0.08000 | Const = 0.5 ln(2π × 0.25) = 0.5 ln(1.57080) = +0.22579 | NLL_Gauss = 0.22579 + 0.08000 / (2 × 0.25) = 0.22579 + 0.16000 = 0.38579 nats ✓.',
            resultId: 'd33t3-res-mse',
            resultDisplay: 'MSE=0.08000 ⇔ Gaussian NLL=0.38579',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd33t3-s2',
            title: 'Compute Exact Bernoulli Binary Cross-Entropy (BCE) From Sigmoid Logits',
            formulaRich: 'Evaluate $\\text{BCE}_i = \\ln(1 + e^{z_i}) - y_i z_i$ over all 5 binary samples.',
            arithmeticRich:
              'p = σ(z) = [0.80218, 0.24974, 0.66819, 0.35434, 0.62246] | BCE_i = [0.22042, 0.28733, 0.40319, 0.43749, 0.47408] | Mean Bernoulli BCE = (0.22042 + 0.28733 + 0.40319 + 0.43749 + 0.47408) / 5 = 0.36450 nats.',
            resultId: 'd33t3-res-bce',
            resultDisplay: 'Bernoulli Mean BCE = 0.36450 nats',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'MLE unifies supervised objectives: Gaussian noise induces {{d33t3-res-mse|MSE = 0.08000 (NLL 0.38579)|Formula-Defined}}, whereas Bernoulli outcomes induce {{d33t3-res-bce|BCE = 0.36450|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

yg = np.array([1.5, -0.4, 2.1, 0.8, 1.2])
yh = np.array([1.3, -0.1, 1.8, 1.1, 0.9])
sigma2 = 0.25
mse = float(np.mean((yg - yh) ** 2))
nll_gauss = 0.5 * np.log(2.0 * np.pi * sigma2) + mse / (2.0 * sigma2)

zb = np.array([1.4, -1.1, 0.7, -0.6, 0.5])
yb = np.array([1, 0, 1, 0, 1], dtype=np.float64)
bce = float(np.mean(np.log1p(np.exp(zb)) - yb * zb))
print(f"MSE={mse:.5f} -> NLL_Gauss={nll_gauss:.5f}")
print(f"Bernoulli BCE={bce:.5f}")`,
      pythonExpectedOutput: `MSE=0.08000 -> NLL_Gauss=0.38579
Bernoulli BCE=0.36450`,
      recap: [
        'Minimizing MSE assumes targets carry additive Gaussian noise with constant variance.',
        'Minimizing Binary Cross-Entropy equals maximizing Bernoulli log-likelihood under sigmoid link $\\sigma(z)$.',
      ],
      traceEdges: [
        { from: 'd33t3-sig', to: 'd33t3-res-mse' },
        { from: 'd33t3-term-mse', to: 'd33t3-res-mse' },
        { from: 'd33t3-yb', to: 'd33t3-res-bce' },
        { from: 'd33t3-term-bce', to: 'd33t3-res-bce' },
      ],
    },
    {
      id: 'd33t4',
      dayNumber: 33,
      topicNumber: 4,
      title: 'Deriving Multi-Class Cross-Entropy from Categorical Softmax for LLM Next-Token Loss',
      subtitle: 'Exact Analytical Gradient ∂L/∂z = Softmax(z) − e(y*) Driving Autoregressive Language Model Perplexity Down Across 4 Epochs',
      definition:
        'Predicting one token out of vocabulary $V$ treats logits $z \\in \\mathbb{R}^V$ as parameters of a **Categorical Softmax distribution**: $p_k = \\frac{e^{z_k}}{\\sum_j e^{z_j}}$. Maximizing categorical log-likelihood yields **Multi-Class Cross-Entropy Loss** $\\mathcal{L} = -\\log p_{y^*} = -z_{y^*} + \\log\\sum_j e^{z_j}$, whose logit gradient simplifies remarkably to $\\nabla_z \\mathcal{L} = p - e_{y^*}$—pushing probability mass cleanly onto true token $y^*$ while suppressing competitors proportionally.',
      roleInML:
        'Powers next-token pre-training in GPT-4, LLaMA-3, Claude, and Gemma via `torch.nn.CrossEntropyLoss`—directly minimizing perplexity $\\exp(\\mathcal{L})$.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}(z, y^*) = -z_{y^*} + \\log\\sum_{j=1}^V e^{z_j},\\qquad \\frac{\\partial\\mathcal{L}}{\\partial z} = \\text{softmax}(z) - e_{y^*},\\qquad \\text{PPL} = e^{\\mathcal{L}}',
        clickableTerms: [
          { id: 'd33t4-term-loss', latex: '\\mathcal{L} = -\\log p_{y^*}', label: 'Next-Token Cross-Entropy NLL' },
          { id: 'd33t4-term-grad', latex: '\\nabla_z \\mathcal{L} = p - e_{y^*}', label: 'Softmax Minus One-Hot Gradient' },
        ],
        explanationSteps: [
          'Evaluate initial token logits Row 1 of $Z$ via Softmax to read baseline {{d33t4-term-loss|Cross-Entropy = 2.01706 (PPL = 7.5162)|Formula-Defined}} at ground-truth index $y^* = 3$.',
          'Apply {{d33t4-term-grad|categorical logit gradient p − e_{y*}|Formula-Defined}} across 4 epochs ($\\eta = 0.80$) to watch target token confidence climb $13.3\\% \\to 68.4\\%$.',
        ],
      },
      visual: {
        kind: 'd33t4_softmax_ce_llm_3d',
        title: '3D LLM Next-Token Alignment: Cross-Entropy Loss, Perplexity & Target Probability Across 4 Epochs',
        caption:
          'Adjust learning rate η to watch softmax logit gradient p − e_{y*} lift target token probability and collapse perplexity.',
        is3D: true,
        controls: [
          { id: 'etaLlm', label: 'Logit Step Rate η', min: 0.2, max: 1.2, step: 0.2, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Categorical Softmax Optimization on a 5-Token LLM Vocabulary',
        problemStatement:
          'Given $4 \\times 5$ logit table $Z$ (Row 1: initial logits $z_0 = [0.40, 1.20, 0.10, -0.30, 0.50]^T$ over 5 tokens $v_1..v_5$), true next-token index $y^* = 3$ ($v_3$, logit $0.10$), and step size $\\eta = 0.80$, run 4 Cross-Entropy gradient steps tracking $p_{y^*}$, loss, and Perplexity.',
        matrices: [
          {
            id: 'd33t4-mat-Z',
            symbol: 'Z',
            label: 'LLM Vocabulary Logits Matrix Z (4×5)',
            rowLabels: ['Prompt 1 (z₀)', 'Prompt 2', 'Prompt 3', 'Prompt 4'],
            colLabels: ['v₁', 'v₂', 'v₃ (y*)', 'v₄', 'v₅'],
            values: [
              [0.40, 1.20, 0.10, -0.30, 0.50],
              [0.85, 0.35, 1.45, -0.60, 0.15],
              [-0.25, 1.65, 0.70, 0.20, -0.80],
              [1.10, -0.45, 0.95, 0.55, -0.15],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd33t4-Z',
          },
        ],
        givenValuesRich:
          'Target token index {{d33t4-ystar|y* = 3 (v₃, e₃)|Constant}}; logit step rate {{d33t4-eta|η = 0.80|User-Defined}}.',
        steps: [
          {
            id: 'd33t4-s0',
            title: 'Compute Initial Softmax Distribution p₀, Baseline Cross-Entropy & Perplexity',
            formulaRich: 'Evaluate $p_{0,k} = e^{z_{0,k}} / \\sum e^{z_{0,j}}$ and $\\mathcal{L}_0 = -\\ln p_{0,3}$.',
            arithmeticRich:
              'exp(z₀) = [1.4918, 3.3201, 1.1052, 0.7408, 1.6487] (Sum = 8.3066) | p₀ = [0.17959, 0.39970, 0.13305, 0.08918, 0.19848] | Baseline Loss = −ln(0.13305) = 2.01706 nats | Baseline Perplexity = 1 / 0.13305 = 7.5162.',
            resultId: 'd33t4-res-init',
            resultDisplay: 'L₀=2.01706 | p₃=13.31% | PPL=7.5162',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'First Next-Token Gradient Step Pulling v₃ Up & Competitor v₂ Down',
            rewrittenFormulaLatex:
              'z_1 = z_0 - 0.80\\,(p_0 - [0, 0, 1, 0, 0]^T)',
            steps: [
              {
                id: 'd33t4-e1',
                title: 'Logit Step 1',
                formulaRich: 'Apply $\\nabla_z \\mathcal{L}_0 = p_0 - e_3 = [0.1796, 0.3997, -0.8670, 0.0892, 0.1985]^T$.',
                arithmeticRich:
                  'z₁ = [0.2563, 0.8802, 0.7936, −0.3713, 0.3412]ᵀ | p₁(v₃) = 27.60% | Loss₁ = 1.28730 (−36.2%) | PPL₁ = 3.6230.',
                resultId: 'd33t4-res-e1',
                resultDisplay: 'p₃=27.60% | L₁=1.28730 | PPL=3.6230',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'v₃ Overtakes Distractor v₂ as Primary Predicted Token',
            rewrittenFormulaLatex: 'z_2 = z_1 - 0.80\\,(p_1 - e_3)',
            steps: [
              {
                id: 'd33t4-e2',
                title: 'Logit Step 2',
                formulaRich: 'Recompute Softmax at $z_1$ and step along $p_1 - e_3$.',
                arithmeticRich:
                  'z₂ = [0.1273, 0.6394, 1.3728, −0.4402, 0.2007]ᵀ | p₂(v₃) = 44.62% | Loss₂ = 0.80694 | PPL₂ = 2.2410.',
                resultId: 'd33t4-res-e2',
                resultDisplay: 'p₃=44.62% | L₂=0.80694 | PPL=2.2410',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Suppressing Tail Distractors While Sharpening Next-Token Logits',
            rewrittenFormulaLatex: 'z_3 = z_2 - 0.80\\,(p_2 - e_3)',
            steps: [
              {
                id: 'd33t4-e3',
                title: 'Logit Step 3',
                formulaRich: 'Push $z_{3}$ above $1.8$ while competitors drop near zero.',
                arithmeticRich:
                  'z₃ = [0.0245, 0.4680, 1.8158, −0.4985, 0.0902]ᵀ | p₃(v₃) = 58.70% | Loss₃ = 0.53267 | PPL₃ = 1.7035.',
                resultId: 'd33t4-res-e3',
                resultDisplay: 'p₃=58.70% | L₃=0.53267 | PPL=1.7035',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'High-Confidence Autoregressive Prediction & 80.6% Perplexity Drop',
            rewrittenFormulaLatex: 'z_4 = z_3 - 0.80\\,(p_3 - e_3)',
            steps: [
              {
                id: 'd33t4-e4',
                title: 'Logit Step 4',
                formulaRich: 'Complete final step verifying convergence toward confident token $v_3$.',
                arithmeticRich:
                  'z₄ = [−0.0538, 0.3460, 2.1461, −0.5449, 0.0066]ᵀ | p₄(v₃) = 68.42% | Loss₄ = 0.37953 (−81.2%) | Final PPL₄ = 1.4616 (−80.6% vs 7.5162 ✓).',
                resultId: 'd33t4-res-e4',
                resultDisplay: 'p₃=68.42% | L₄=0.37953 | PPL=1.4616',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'The remarkably simple Categorical Softmax gradient {{d33t4-res-init|from initial L₀ = 2.01706 (PPL 7.52)|Formula-Defined}} drives LLM perplexity down $80.6\\%$ to {{d33t4-res-e4|L₄ = 0.37953 (PPL = 1.4616)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

z = np.array([0.40, 1.20, 0.10, -0.30, 0.50], dtype=np.float64)
target, eta = 2, 0.80
softmax = lambda v: np.exp(v - v.max()) / np.sum(np.exp(v - v.max()))

for ep in range(1, 5):
    p = softmax(z)
    grad = p.copy(); grad[target] -= 1.0
    z = z - eta * grad
    pa = softmax(z)
    loss = float(-np.log(pa[target]))
    print(f"Ep {ep}: p_target={pa[target]:.5f} | loss={loss:.5f} | PPL={np.exp(loss):.4f}")`,
      pythonExpectedOutput: `Ep 1: p_target=0.27601 | loss=1.28730 | PPL=3.6230
Ep 2: p_target=0.44622 | loss=0.80694 | PPL=2.2410
Ep 3: p_target=0.58704 | loss=0.53267 | PPL=1.7035
Ep 4: p_target=0.68418 | loss=0.37953 | PPL=1.4616`,
      recap: [
        'Categorical Softmax NLL produces the cleanest gradient in deep learning: $\\partial\\mathcal{L}/\\partial z = \\text{softmax}(z) - e_{y^*}$.',
        'LLM perplexity equals $\\exp(\\text{Cross-Entropy})$—turning probability calibration directly into interpretable branching factor.',
      ],
      traceEdges: [
        { from: 'd33t4-ystar', to: 'd33t4-res-init' },
        { from: 'd33t4-eta', to: 'd33t4-res-e1' },
        { from: 'd33t4-term-loss', to: 'd33t4-res-init' },
        { from: 'd33t4-term-grad', to: 'd33t4-res-e1' },
        { from: 'd33t4-res-init', to: 'd33t4-res-e1' },
        { from: 'd33t4-res-e1', to: 'd33t4-res-e2' },
        { from: 'd33t4-res-e2', to: 'd33t4-res-e3' },
        { from: 'd33t4-res-e3', to: 'd33t4-res-e4' },
      ],
    },
  ],
};
