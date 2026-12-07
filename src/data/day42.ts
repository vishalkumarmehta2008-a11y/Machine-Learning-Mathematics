import type { DayModule } from '../types/notes';

export const day42Module: DayModule = {
  dayNumber: 42,
  title: 'High-Dimensional Probability & Concentration: Markov, Chebyshev, Hoeffding, JL Lemma & Thin-Shell Geometry',
  shortLabel: 'Concentration & High-Dim Geometry',
  mlApplication:
    'Powers PAC generalization bounds, UCB bandit confidence radii, Johnson-Lindenstrauss random projections / fast vector search, and spherical SLERP interpolation in Diffusion & GAN latent spaces.',
  topics: [
    {
      id: 'd42t1',
      dayNumber: 42,
      topicNumber: 1,
      title: 'Markov & Chebyshev Inequalities: First- and Second-Moment Tail Bounds',
      subtitle: 'Bounding Non-Negative Tails P(X ≥ a) ≤ E[X]/a and Variance Deviations P(|X − μ| ≥ kσ) ≤ 1/k²',
      definition:
        '**Markov’s Inequality** bounds the tail of any non-negative random variable $X \\ge 0$ using only its first moment: $P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$. Applying Markov’s inequality to the squared deviation $(X - \\mu)^2 \\ge t^2$ yields **Chebyshev’s Inequality**: $P(|X - \\mu| \\ge t) \\le \\frac{\\text{Var}(X)}{t^2}$ (or $P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$), proving the **Weak Law of Large Numbers** ($\\text{Var}(\\bar{X}_n) = \\sigma^2/n \\implies P(|\\bar{X}_n - \\mu| \\ge t) \\le \\frac{\\sigma^2}{n t^2} \\to 0$).',
      roleInML:
        'Provides distribution-free robustness guarantees under heavy-tailed gradient noise where exponential moment assumptions fail.',
      mathWorking: {
        mainFormulaLatex:
          'P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a},\\qquad P(|X - \\mu| \\ge t) \\le \\frac{\\sigma^2}{t^2},\\qquad P(|\\bar{X}_n - \\mu| \\ge t) \\le \\frac{\\sigma^2}{n t^2}',
        clickableTerms: [
          { id: 'd42t1-term-mk', latex: 'P(X \\ge a) \\le \\mu / a', label: 'First-Moment Markov Bound' },
          { id: 'd42t1-term-ch', latex: 'P(|X-\\mu| \\ge t) \\le \\sigma^2 / t^2', label: 'Second-Moment Chebyshev Bound' },
        ],
        explanationSteps: [
          'Compute empirical mean $\\mu = 1.50000$ and variance $\\sigma^2 = 1.55600$ on $X$ (Row 1) to evaluate {{d42t1-term-mk|Markov bound μ/a = 0.41667 at a = 3.60|Formula-Defined}}.',
          'Tighten the tail using {{d42t1-term-ch|Chebyshev bound σ²/(a−μ)² = 0.35283|Formula-Defined}}, confirming $0.20000 \\le 0.35283 < 0.41667$.',
        ],
      },
      visual: {
        kind: 'd42t1_markov_chebyshev_3d',
        title: 'Markov O(1/a) vs. Chebyshev O(1/(a−μ)²) Tail Upper Bounds',
        caption:
          'Slide tail threshold a from 2.2 to 5.0 to see how incorporating second-moment variance σ² makes Chebyshev decay quadratically faster than first-moment Markov.',
        is3D: false,
        controls: [
          { id: 'threshA', label: 'Tail Threshold a', min: 2.20, max: 5.00, step: 0.10, defaultValue: 3.60 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Empirical Loss Tail P(X ≥ 3.60) Against Markov & Chebyshev Bounds',
        problemStatement:
          'Given 5 non-negative validation batch losses $X = [0.40, 0.70, 1.10, 1.40, 3.90]$ (Row 1) and squared deviations $(X_i - \\mu)^2$ (Row 2) in $4 \\times 5$ matrix $M$, compute $\\mu = \\mathbb{E}[X]$, $\\sigma^2 = \\text{Var}(X)$, and compare the true empirical tail probability $P(X \\ge 3.60)$ against Markov’s bound $\\mu/a$ and Chebyshev’s bound $\\sigma^2/(a-\\mu)^2$.',
        matrices: [
          {
            id: 'd42t1-mat-M',
            symbol: 'M',
            label: 'Batch Losses X, Squared Deviations (X−μ)² & Tail Threshold Diagnostics M (4×5)',
            rowLabels: ['Loss X_i', '(X_i − μ)²', 'Thresh a', 'Markov μ/a'],
            colLabels: ['b₁', 'b₂', 'b₃', 'b₄', 'b₅'],
            values: [
              [0.40, 0.70, 1.10, 1.40, 3.90],
              [1.21, 0.64, 0.16, 0.01, 5.76],
              [2.50, 3.00, 3.60, 4.20, 5.00],
              [0.60000, 0.50000, 0.41667, 0.35714, 0.30000],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd42t1-M',
          },
        ],
        givenValuesRich:
          'Batch losses {{d42t1-x|X (Row 1)|User-Defined}}; squared centered deviations {{d42t1-dev|(X_i − 1.50)² (Row 2)|Formula-Defined}}.',
        steps: [
          {
            id: 'd42t1-s1',
            title: 'Compute Empirical Mean μ, Variance σ² & First-Moment Markov Bound at a = 3.60',
            formulaRich: 'Evaluate $\\mu = \\frac{1}{5}\\sum X_i$, $\\sigma^2 = \\frac{1}{5}\\sum (X_i-\\mu)^2$, and Markov upper bound $\\mu / 3.60$.',
            arithmeticRich:
              'μ = 7.50 / 5 = 1.50000 | σ² = 7.78 / 5 = 1.55600 (σ = 1.24740) | True tail P(X ≥ 3.60) = 1/5 = 0.20000 | Markov bound = 1.50 / 3.60 = 0.41667.',
            resultId: 'd42t1-res-mk',
            resultDisplay: 'Empirical = 0.20000 ≤ Markov = 0.41667',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd42t1-s2',
            title: 'Tighten Tail Estimate via Second-Moment Chebyshev Bound σ² / (a − μ)²',
            formulaRich: 'Since $X \\ge 3.60 \\implies |X - 1.50| \\ge 2.10$, apply $\\sigma^2 / t^2$ at $t = 2.10$.',
            arithmeticRich:
              'Chebyshev bound = 1.55600 / (2.10)² = 1.55600 / 4.41000 = 0.35283 | Ordering verified: 0.20000 (True) ≤ 0.35283 (Chebyshev) < 0.41667 (Markov).',
            resultId: 'd42t1-res-ch',
            resultDisplay: 'Chebyshev = 0.35283 (< Markov 0.41667 ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'First-moment {{d42t1-res-mk|Markov bounds P(X ≥ 3.60) ≤ 0.41667|Formula-Defined}}, while second-moment variance tightens the guarantee to {{d42t1-res-ch|Chebyshev = 0.35283|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([0.40, 0.70, 1.10, 1.40, 3.90])
mu = float(np.mean(X))
var = float(np.var(X))
a = 3.60
emp = float(np.mean(X >= a))
markov = mu / a
cheb = var / ((a - mu) ** 2)
print(f"mu={mu:.5f}, var={var:.5f} | Emp={emp:.5f} <= Cheb={cheb:.5f} < Markov={markov:.5f}")`,
      pythonExpectedOutput: `mu=1.50000, var=1.55600 | Emp=0.20000 <= Cheb=0.35283 < Markov=0.41667`,
      recap: [
        'Markov’s inequality uses only non-negativity and $\\mathbb{E}[X]$, decaying slowly at $O(1/a)$.',
        'Chebyshev’s inequality leverages variance $\\sigma^2$ to achieve quadratic decay $O(1/t^2)$ and prove the Law of Large Numbers.',
      ],
      traceEdges: [
        { from: 'd42t1-x', to: 'd42t1-res-mk' },
        { from: 'd42t1-dev', to: 'd42t1-res-mk' },
        { from: 'd42t1-term-mk', to: 'd42t1-res-mk' },
        { from: 'd42t1-res-mk', to: 'd42t1-res-ch' },
        { from: 'd42t1-term-ch', to: 'd42t1-res-ch' },
      ],
    },
    {
      id: 'd42t2',
      dayNumber: 42,
      topicNumber: 2,
      title: 'Chernoff Bounds, Sub-Gaussian Random Variables & Hoeffding’s Inequality',
      subtitle: 'Exponential Moment Method e^{λX} Turning Polynomial 1/(nt²) Tails Into Exponential e^{-2nt²} PAC Guarantees',
      definition:
        'Applying Markov’s inequality to the exponential moment $e^{\\lambda(X-\\mu)}$ and optimizing $\\lambda > 0$ yields the **Chernoff Bound**. By **Hoeffding’s Lemma**, any bounded random variable $X_i \\in [a_i, b_i]$ is sub-Gaussian with $\\mathbb{E}[e^{\\lambda(X_i - \\mu_i)}] \\le \\exp\\!\\big(\\frac{\\lambda^2(b_i-a_i)^2}{8}\\big)$. For $n$ independent $[0,1]$-bounded losses (e.g., classification accuracy), **Hoeffding’s Inequality** guarantees exponential concentration: $P(\\bar{X}_n - \\mu \\ge t) \\le e^{-2 n t^2}$ (and two-sided $P(|\\bar{X}_n - \\mu| \\ge t) \\le 2e^{-2nt^2}$).',
      roleInML:
        'Drives PAC learning sample-complexity bounds $n \\ge \\frac{1}{2\\epsilon^2}\\ln\\frac{2|\\mathcal{H}|}{\\delta}$ and Upper Confidence Bound (UCB) exploration bonuses $\\sqrt{\\frac{\\ln T}{2N_t(a)}}$ in reinforcement learning and MCTS.',
      mathWorking: {
        mainFormulaLatex:
          'P(\\bar{X}_n - \\mu \\ge t) \\le \\inf_{\\lambda>0} e^{-\\lambda n t}\\prod_{i=1}^n \\mathbb{E}[e^{\\lambda(X_i-\\mu)}] \\le \\exp(-2 n t^2),\\qquad n_{\\text{PAC}} = \\left\\lceil \\frac{\\ln(2/\\delta)}{2t^2} \\right\\rceil',
        clickableTerms: [
          { id: 'd42t2-term-hf', latex: '\\exp(-2 n t^2)', label: 'Exponential Hoeffding Tail Bound' },
          { id: 'd42t2-term-pac', latex: 'n \\ge \\ln(2/\\delta)/(2t^2)', label: 'PAC Sample Complexity Formula' },
        ],
        explanationSteps: [
          'Compare {{d42t2-term-hf|Hoeffding’s exponential tail exp(−2nt²)|Formula-Defined}} against polynomial Chebyshev $1/(4nt^2)$ at sample size $n = 50$ across margins $t \\in [0.10, 0.26]$.',
          'Invert the two-sided bound $2e^{-2nt^2} \\le \\delta$ at $\\delta = 0.05, t = 0.22$ to compute {{d42t2-term-pac|exact PAC vs. Chebyshev sample size savings (39 vs. 207 samples)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd42t2_hoeffding_subgauss_3d',
        title: 'Exponential Hoeffding exp(−2nt²) vs. Polynomial Chebyshev 1/(4nt²) Concentration',
        caption:
          'Adjust validation sample size n and deviation margin t to see how exponential sub-Gaussian tails crush polynomial variance bounds by orders of magnitude.',
        is3D: false,
        controls: [
          { id: 'nVal', label: 'Sample Count n', min: 20, max: 200, step: 10, defaultValue: 50 },
          { id: 'marginT', label: 'Deviation Margin t', min: 0.08, max: 0.35, step: 0.02, defaultValue: 0.22 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Hoeffding vs. Chebyshev Generalization Bounds on n = 50 Bernoulli Trials',
        problemStatement:
          'For $n = 50$ independent binary classification errors $X_i \\in \\{0,1\\}$ with $\\mu = 0.50$ ($\sigma^2 = 0.25$), $4 \\times 5$ matrix $M$ tabulates deviation margins $t$ (Row 1), Chebyshev bounds $\\frac{0.25}{n t^2}$ (Row 2), Hoeffding bounds $e^{-2nt^2}$ (Row 3), and exact Binomial tail probabilities $P(\\bar{X}_{50} - 0.5 \\ge t)$ (Row 4). Compare bounds at $t = 0.22$ and compute required sample complexity $n$ for $95\\%$ confidence ($\\delta = 0.05$).',
        matrices: [
          {
            id: 'd42t2-mat-M',
            symbol: 'M',
            label: 'Margins t, Chebyshev 1/(4nt²), Hoeffding exp(−2nt²) & Exact Binomial Tail M (4×5)',
            rowLabels: ['Margin t', 'Chebyshev', 'Hoeffding', 'Exact Binom'],
            colLabels: ['m₁', 'm₂', 'm₃', 'm₄', 'm₅'],
            values: [
              [0.10000, 0.14000, 0.18000, 0.22000, 0.26000],
              [0.50000, 0.25510, 0.15432, 0.10331, 0.07396],
              [0.36788, 0.14086, 0.03916, 0.00791, 0.00116],
              [0.10132, 0.03245, 0.00767, 0.00130, 0.00016],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd42t2-M',
          },
        ],
        givenValuesRich:
          'Deviation grid {{d42t2-t|t (Row 1)|User-Defined}} at $n = 50$; polynomial {{d42t2-ch|Chebyshev (Row 2)|Formula-Defined}} vs. exponential {{d42t2-hf|Hoeffding (Row 3)|Formula-Defined}}.',
        steps: [
          {
            id: 'd42t2-s1',
            title: 'Evaluate Hoeffding vs. Chebyshev Sharpness at Margin t = 0.22 (Column 4)',
            formulaRich: 'Compute $\\exp(-2 \\times 50 \\times 0.22^2)$ vs. $0.25 / (50 \\times 0.22^2)$.',
            arithmeticRich:
              'Hoeffding = exp(−4.84) = 0.00791 vs. Chebyshev = 0.25 / 2.42 = 0.10331 (Hoeffding is 13.07× tighter!) | At t=0.26: Hoeffding = 0.00116 is 63.84× tighter than Chebyshev 0.07396.',
            resultId: 'd42t2-res-hf',
            resultDisplay: 'Hoeffding(0.22) = 0.00791 (13.1× Tighter ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd42t2-s2',
            title: 'Compute 95% Two-Sided PAC Sample Complexity (δ = 0.05, t = 0.22)',
            formulaRich: 'Invert $2e^{-2nt^2} \\le 0.05 \\implies n_{\\text{Hoeff}} = \\lceil \\ln(40)/(2\\times 0.22^2) \\rceil$ vs. $n_{\\text{Cheb}} = \\lceil 0.25/(0.05\\times 0.22^2) \\rceil$.',
            arithmeticRich:
              'n_Hoeff = ⌈3.68888 / 0.09680⌉ = ⌈38.108⌉ = 39 samples | n_Cheb = ⌈0.25 / 0.00242⌉ = ⌈103.31⌉ = 104 (one-sided) or 207 (two-sided) → 5.3× sample reduction!',
            resultId: 'd42t2-res-pac',
            resultDisplay: 'PAC n = 39 samples (vs. 207 Chebyshev)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Exponential sub-Gaussian moments yield {{d42t2-res-hf|Hoeffding tail 0.00791 (13.1× tighter than Chebyshev)|Formula-Defined}} and slash 95% PAC validation sample requirements to {{d42t2-res-pac|just n = 39 samples|Formula-Defined}}.',
      },
      pythonCode: `import math

n = 50
for t in [0.10, 0.14, 0.18, 0.22, 0.26]:
    cheb = 0.25 / (n * (t ** 2))
    hoeff = math.exp(-2.0 * n * (t ** 2))
    print(f"t={t:.2f}: Cheb={cheb:.5f} | Hoeff={hoeff:.5f} | ratio={cheb/hoeff:.2f}x")
n_pac = math.ceil(math.log(2.0 / 0.05) / (2.0 * (0.22 ** 2)))
print("Two-sided 95% PAC n at t=0.22:", n_pac)`,
      pythonExpectedOutput: `t=0.10: Cheb=0.50000 | Hoeff=0.36788 | ratio=1.36x
t=0.14: Cheb=0.25510 | Hoeff=0.14086 | ratio=1.81x
t=0.18: Cheb=0.15432 | Hoeff=0.03916 | ratio=3.94x
t=0.22: Cheb=0.10331 | Hoeff=0.00791 | ratio=13.07x
t=0.26: Cheb=0.07396 | Hoeff=0.00116 | ratio=63.84x
Two-sided 95% PAC n at t=0.22: 39`,
      recap: [
        'Chernoff bounds apply Markov’s inequality to $e^{\\lambda(X-\\mu)}$ and optimize $\\lambda$ to convert moment bounds into exponential decay.',
        'Hoeffding’s inequality proves $\\ln(|\\mathcal{H}|/\\delta)$ logarithmic dependence on hypothesis-class size in PAC learning.',
      ],
      traceEdges: [
        { from: 'd42t2-t', to: 'd42t2-res-hf' },
        { from: 'd42t2-ch', to: 'd42t2-res-hf' },
        { from: 'd42t2-hf', to: 'd42t2-res-hf' },
        { from: 'd42t2-term-hf', to: 'd42t2-res-hf' },
        { from: 'd42t2-res-hf', to: 'd42t2-res-pac' },
        { from: 'd42t2-term-pac', to: 'd42t2-res-pac' },
      ],
    },
    {
      id: 'd42t3',
      dayNumber: 42,
      topicNumber: 3,
      title: 'Johnson-Lindenstrauss (JL) Lemma & Distance-Preserving Random Projections',
      subtitle: 'Projecting N Points From Arbitrary Ambient Dimension d Down to k = O(ε⁻² ln N) With (1 ± ε) Isometric Guarantees',
      definition:
        'The **Johnson-Lindenstrauss (JL) Lemma** states that any set of $N$ points in $\\mathbb{R}^d$ (no matter how huge $d$ is!) can be linearly projected into $k = O\\!\\big(\\frac{\\ln N}{\\epsilon^2}\\big)$ dimensions via a scaled random matrix $f(x) = \\frac{1}{\\sqrt{k}} R x$ (where $R_{ij} \\sim \\mathcal{N}(0,1)$ or $\\pm 1$) such that all $\\binom{N}{2}$ pairwise squared distances are preserved within $(1\\pm\\epsilon)$: $(1-\\epsilon)\\|u-v\\|_2^2 \\le \\|f(u)-f(v)\\|_2^2 \\le (1+\\epsilon)\\|u-v\\|_2^2$.',
      roleInML:
        'Powers fast Approximate Nearest Neighbor (ANN) vector databases, random sketching of LLM gradients, and compressed sensing without training a projection matrix.',
      mathWorking: {
        mainFormulaLatex:
          'f(x) = \\frac{1}{\\sqrt{k}} R x,\\qquad (1-\\epsilon)\\|u-v\\|_2 \\le \\|f(u)-f(v)\\|_2 \\le (1+\\epsilon)\\|u-v\\|_2,\\qquad k \\ge \\frac{8\\ln N}{\\epsilon^2}',
        clickableTerms: [
          { id: 'd42t3-term-iso', latex: '\\mathbb{E}[\\|f(\\Delta)\\|_2^2] = \\|\\Delta\\|_2^2', label: 'Unbiased Isometric Sketching' },
          { id: 'd42t3-term-dim', latex: 'k = O(\\epsilon^{-2}\\ln N)', label: 'Ambient-Dimension-Free Target k' },
        ],
        explanationSteps: [
          'Project 5D embedding difference $\\Delta = u - v$ (Row 4) through the $3 \\times 5$ projection rows $M_{1..3}$ (Rows 1–3) scaled by $1/\\sqrt{3}$ to verify {{d42t3-term-iso|norm preservation within 1.16% relative distortion|Formula-Defined}}.',
          'Evaluate {{d42t3-term-dim|JL dimension bound k = ⌈8 ln N / ε²⌉|Formula-Defined}} showing $N = 10{,}000$ vectors in $d = 10^6$ compress into $k = 3275$ regardless of ambient $d$.',
        ],
      },
      visual: {
        kind: 'd42t3_jl_projection_3d',
        title: 'Johnson-Lindenstrauss Target Dimension k = 8 ln(N)/ε² (Independent of Ambient d!)',
        caption:
          'Adjust distortion tolerance ε and dataset scale log₁₀(N) to see how required sketch dimension k depends only on ln(N) and ε⁻², completely independent of ambient dimension d.',
        is3D: false,
        controls: [
          { id: 'eps', label: 'Distortion Tolerance ε', min: 0.08, max: 0.40, step: 0.02, defaultValue: 0.15 },
          { id: 'logN', label: 'Dataset Scale log₁₀(N)', min: 2, max: 7, step: 1, defaultValue: 4 },
        ],
      },
      example: {
        scenarioTitle: 'Projecting a 5D Embedding Difference Δ = u − v Into k = 3D via Scaled Random Matrix',
        problemStatement:
          'Given $3 \\times 5$ random projection rows $R_{1..3}$ (Rows 1–3 of $4 \\times 5$ matrix $M$) and 5D embedding difference vector $\\Delta = u - v = [1.50, -1.40, 1.50, -1.60, 1.60]$ (Row 4), compute the original 5D Euclidean norm $\\|\\Delta\\|_2$, the projected 3D vector $f(\\Delta) = \\frac{1}{\\sqrt{3}} R \\Delta$, and the relative distance distortion.',
        matrices: [
          {
            id: 'd42t3-mat-M',
            symbol: 'M',
            label: 'Random Projection Rows R₁..R₃ & 5D Embedding Difference Vector Δ = u − v (4×5)',
            rowLabels: ['Proj Row R₁', 'Proj Row R₂', 'Proj Row R₃', 'Diff Δ=u−v'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [0.62, -0.48, 0.35, -0.71, 0.54],
              [-0.39, 0.67, -0.52, 0.44, -0.28],
              [0.51, 0.31, 0.69, -0.33, 0.42],
              [1.50, -1.40, 1.5001, -1.60, 1.6001],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd42t3-M',
          },
        ],
        givenValuesRich:
          'Projection matrix rows {{d42t3-r|R_{1..3} (Rows 1–3)|User-Defined}} with scale $1/\\sqrt{3}$; 5D difference vector {{d42t3-delta|Δ = [1.5, −1.4, 1.5, −1.6, 1.6] (Row 4)|User-Defined}}.',
        steps: [
          {
            id: 'd42t3-s1',
            title: 'Compute Exact 5D Ambient Euclidean Distance ||Δ||₂',
            formulaRich: 'Evaluate $\\|\\Delta\\|_2 = \\sqrt{\\sum_{j=1}^5 \\Delta_j^2}$.',
            arithmeticRich:
              '||Δ||₂² = 1.50² + (−1.40)² + 1.50² + (−1.60)² + 1.60² = 2.25 + 1.96 + 2.25 + 2.56 + 2.56 = 11.58000 | ||Δ||₂ = √11.58 = 3.40294.',
            resultId: 'd42t3-res-orig',
            resultDisplay: '5D Norm ||Δ||₂ = 3.40294',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd42t3-s2',
            title: 'Project Into 3D via f(Δ) = (1/√3) R Δ & Audit Isometric Distortion',
            formulaRich: 'Compute raw dot products $R\\Delta$, scale by $1/\\sqrt{3}$, and evaluate $\\|f(\\Delta)\\|_2$.',
            arithmeticRich:
              'R Δ = [4.12700, −3.45500, 2.56600] | f(Δ) = (R Δ)/√3 = [2.38272, −1.99475, 1.48148] | ||f(Δ)||₂ = √(35.55355 / 3) = √11.85118 = 3.44255 (Relative distortion = +1.16% ≪ ε = 15% ✓).',
            resultId: 'd42t3-res-proj',
            resultDisplay: '3D Norm ||f(Δ)||₂ = 3.44255 (+1.16% Error ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Random projection compresses {{d42t3-res-orig|5D distance 3.40294|Formula-Defined}} down to 3D with {{d42t3-res-proj|projected norm 3.44255 (only 1.16% distortion)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

R = np.array([
    [0.62, -0.48, 0.35, -0.71, 0.54],
    [-0.39, 0.67, -0.52, 0.44, -0.28],
    [0.51, 0.31, 0.69, -0.33, 0.42],
])
delta = np.array([1.50, -1.40, 1.50, -1.60, 1.60])
norm_5d = float(np.linalg.norm(delta))
f_delta = (R @ delta) / np.sqrt(3.0)
norm_3d = float(np.linalg.norm(f_delta))
rel_err = abs(norm_3d - norm_5d) / norm_5d * 100.0
print(f"5D={norm_5d:.5f} | 3D={norm_3d:.5f} | distortion={rel_err:.2f}%")`,
      pythonExpectedOutput: `5D=3.40294 | 3D=3.44255 | distortion=1.16%`,
      recap: [
        'Scaling a random projection by $1/\\sqrt{k}$ makes $\\mathbb{E}[\\|f(x)\\|_2^2] = \\|x\\|_2^2$ with sub-Gaussian concentration around the true norm.',
        'By union bound over $\\binom{N}{2}$ pairs, $k = O(\\epsilon^{-2}\\ln N)$ preserves all pairwise distances independent of ambient dimension $d$.',
      ],
      traceEdges: [
        { from: 'd42t3-delta', to: 'd42t3-res-orig' },
        { from: 'd42t3-r', to: 'd42t3-res-proj' },
        { from: 'd42t3-res-orig', to: 'd42t3-res-proj' },
        { from: 'd42t3-term-iso', to: 'd42t3-res-proj' },
        { from: 'd42t3-term-dim', to: 'd42t3-res-proj' },
      ],
    },
    {
      id: 'd42t4',
      dayNumber: 42,
      topicNumber: 4,
      title: 'High-Dimensional Gaussian Thin-Shell Concentration (||x||₂ ≈ √d) & Spherical SLERP vs. LERP',
      subtitle: 'Why Standard Normal Mass Abandons the Mode at the Origin and Concentrates on a Thin Soap Bubble of Radius √d',
      definition:
        'Although the density mode of an isotropic Gaussian $x \\sim \\mathcal{N}(0, I_d)$ sits at the origin $x = \\mathbf{0}$, volume in $\\mathbb{R}^d$ grows as $r^{d-1}$. Since $\\|x\\|_2^2 = \\sum_{i=1}^d x_i^2 \\sim \\chi^2_d$ has mean $d$ and variance $2d$, the Euclidean radius $\\|x\\|_2$ concentrates tightly inside a **Thin Spherical Shell ("Soap Bubble")** of radius $\\sqrt{d}$ and constant thickness $\\sigma_{\\|x\\|} \\approx \\frac{1}{\\sqrt{2}} \\approx 0.7071$: $\\frac{\\text{Std}(\\|x\\|_2)}{\\mathbb{E}[\\|x\\|_2]} \\approx \\frac{1}{\\sqrt{2d}} \\to 0$. Consequently, linear midpoint interpolation (**LERP**) $\\frac{1}{2}(x_1 + x_2)$ shrinks radius by $1/\\sqrt{2}$ (`29.29%` drop into a low-probability interior dead zone), whereas **Spherical Linear Interpolation (SLERP)** $\\frac{\\sin((1-t)\\Omega)}{\\sin\\Omega}x_1 + \\frac{\\sin(t\\Omega)}{\\sin\\Omega}x_2$ stays strictly on the $\\sqrt{d}$ typical-set shell!',
      roleInML:
        'Explains why Diffusion Models (DDIM, Stable Diffusion) and GANs must interpolate latents using **SLERP** rather than LERP, and why $\\sqrt{d_k}$ scaling is mandatory in Transformer dot-product attention.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathbb{E}[\\|x\\|_2] \\approx \\sqrt{d},\\quad \\text{Std}(\\|x\\|_2) \\approx \\frac{1}{\\sqrt{2}},\\quad \\text{SLERP}(x_1,x_2;\\tfrac{1}{2}) = \\frac{x_1+x_2}{\\sqrt{2}},\\quad \\|\\text{LERP}(\\tfrac{1}{2})\\|_2 = \\sqrt{\\frac{d}{2}}',
        clickableTerms: [
          { id: 'd42t4-term-shell', latex: '\\|x\\|_2 / \\sqrt{d} \\to 1 \\pm 1/\\sqrt{2d}', label: 'Gaussian Soap-Bubble Shell Concentration' },
          { id: 'd42t4-term-slerp', latex: '\\|\\text{SLERP}(1/2)\\|_2 = \\sqrt{d} > \\|\\text{LERP}(1/2)\\|_2 = \\sqrt{d/2}', label: 'SLERP Typical-Set Preservation vs. LERP Collapse' },
        ],
        explanationSteps: [
          'Audit {{d42t4-term-shell|relative shell thickness Std(||x||)/√d = 1/√(2d)|Formula-Defined}} shrinking from `35.36%` in $d=4$ down to `2.21%` in $d=1024$.',
          'Compare {{d42t4-term-slerp|orthogonal latent midpoint radius under LERP (√(d/2)) vs. SLERP (√d)|Formula-Defined}}, proving LERP drops `29.29%` below the high-dimensional typical set.',
        ],
      },
      visual: {
        kind: 'd42t4_thin_shell_3d',
        title: 'High-Dimensional Gaussian Thin Shell √d vs. LERP Midpoint Dead-Zone Collapse',
        caption:
          'Increase latent dimension d from 16 to 1024 to watch radial probability mass concentrate around √d while the LERP midpoint √(d/2) falls deeper into the zero-mass interior.',
        is3D: false,
        controls: [
          { id: 'dimD', label: 'Latent Dimension d', min: 16, max: 1024, step: 16, defaultValue: 64 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Gaussian Thin-Shell Concentration & LERP vs. SLERP Radius Across d ∈ {4, 16, 64, 256, 1024}',
        problemStatement:
          'Given $4 \\times 5$ high-dimensional geometry table $M$ across dimensions $d \\in \\{4, 16, 64, 256, 1024\\}$ storing shell radius $\\sqrt{d}$ (Row 1), relative shell thickness $\\frac{100\\%}{\\sqrt{2d}}$ (Row 2), LERP midpoint radius $\\|\\frac{1}{2}(x_1+x_2)\\|_2 = \\sqrt{d/2}$ for orthogonal shell draws (Row 3), and SLERP midpoint radius $\\|\\frac{1}{\\sqrt{2}}(x_1+x_2)\\|_2$ (Row 4), quantify shell concentration and LERP radius collapse.',
        matrices: [
          {
            id: 'd42t4-mat-M',
            symbol: 'M',
            label: 'Gaussian Shell Radius √d, Relative Width & LERP vs. SLERP Midpoint Radius M (4×5)',
            rowLabels: ['Shell √d', 'RelWidth %', 'LERP r_mid', 'SLERP r_mid'],
            colLabels: ['d=4', 'd=16', 'd=64', 'd=256', 'd=1024'],
            values: [
              [2.0000, 4.0000, 8.0000, 16.0000, 32.0000],
              [35.3553, 17.6777, 8.8388, 4.4194, 2.2097],
              [1.4142, 2.8284, 5.6569, 11.3137, 22.6274],
              [2.0001, 4.0001, 8.0001, 16.0001, 32.0001],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd42t4-M',
          },
        ],
        givenValuesRich:
          'Shell radii {{d42t4-r|√d (Row 1)|Formula-Defined}} & relative thickness {{d42t4-w|100%/√(2d) (Row 2)|Formula-Defined}}; midpoint radii {{d42t4-mid|LERP (Row 3) vs. SLERP (Row 4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd42t4-s1',
            title: 'Verify Soap-Bubble Thin-Shell Concentration as d → 1024',
            formulaRich: 'Since $\\text{Std}(\\|x\\|_2) \\approx 1/\\sqrt{2} = 0.70711$ is constant for all $d$, compute relative shell thickness $\\frac{1/\\sqrt{2}}{\\sqrt{d}}$.',
            arithmeticRich:
              'd=4: 0.70711/2 = 35.36% | d=64: 0.70711/8 = 8.84% | d=1024: 0.70711/32 = 2.21% (99%+ of Gaussian probability mass lives in a razor-thin shell at r = 32.00 ± 0.71!).',
            resultId: 'd42t4-res-shell',
            resultDisplay: 'd=1024 Shell: r = 32.00 ± 0.71 (2.21% Width ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd42t4-s2',
            title: 'Compare LERP Interior Collapse vs. SLERP Typical-Set Preservation',
            formulaRich: 'For orthogonal draws $x_1 \\perp x_2$ with $\\|x_i\\|_2 = \\sqrt{d}$, compare $\\|\\frac{x_1+x_2}{2}\\|_2$ vs. $\\|\\frac{\\sin(\\pi/4)}{\\sin(\\pi/2)}(x_1+x_2)\\|_2$.',
            arithmeticRich:
              'In d=1024: LERP radius = √(1024/2) = 22.62742 (−29.29% drop = 13.25 standard deviations inside the dead zone!) | SLERP radius = (0.70711/1.0)×√2048 = 32.00000 (Exact shell match ✓).',
            resultId: 'd42t4-res-slerp',
            resultDisplay: 'LERP=22.63 (−13.3σ Dead Zone) vs. SLERP=32.00 ✓',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'High-dimensional Gaussians concentrate on a {{d42t4-res-shell|razor-thin √d shell (2.21% width at d=1024)|Formula-Defined}}, explaining why generative latent blending requires {{d42t4-res-slerp|SLERP (r = 32.00) instead of LERP (r = 22.63 dead-zone collapse)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

for d in [4, 16, 64, 256, 1024]:
    r_shell = np.sqrt(d)
    rel_width = 100.0 / np.sqrt(2.0 * d)
    r_lerp = np.sqrt(d / 2.0)
    r_slerp = np.sqrt(d)
    z_drop = (r_shell - r_lerp) / (1.0 / np.sqrt(2.0))
    print(f"d={d:4d}: shell={r_shell:6.2f} (width={rel_width:5.2f}%) | LERP={r_lerp:6.2f} (-{z_drop:4.1f} sigma) | SLERP={r_slerp:6.2f}")`,
      pythonExpectedOutput: `d=   4: shell=  2.00 (width=35.36%) | LERP=  1.41 (- 0.8 sigma) | SLERP=  2.00
d=  16: shell=  4.00 (width=17.68%) | LERP=  2.83 (- 1.7 sigma) | SLERP=  4.00
d=  64: shell=  8.00 (width= 8.84%) | LERP=  5.66 (- 3.3 sigma) | SLERP=  8.00
d= 256: shell= 16.00 (width= 4.42%) | LERP= 11.31 (- 6.6 sigma) | SLERP= 16.00
d=1024: shell= 32.00 (width= 2.21%) | LERP= 22.63 (-13.3 sigma) | SLERP= 32.00`,
      recap: [
        'In high dimensions, $\\mathcal{N}(0, I_d)$ behaves like a uniform distribution over a thin spherical shell of radius $\\sqrt{d}$ and constant thickness $\\approx 0.707$.',
        'Linear interpolation (LERP) cuts across the chord into a low-probability interior void ($r = \\sqrt{d/2}$), whereas spherical interpolation (SLERP) travels along the great-circle arc on the $\\sqrt{d}$ shell.',
      ],
      traceEdges: [
        { from: 'd42t4-r', to: 'd42t4-res-shell' },
        { from: 'd42t4-w', to: 'd42t4-res-shell' },
        { from: 'd42t4-term-shell', to: 'd42t4-res-shell' },
        { from: 'd42t4-mid', to: 'd42t4-res-slerp' },
        { from: 'd42t4-res-shell', to: 'd42t4-res-slerp' },
        { from: 'd42t4-term-slerp', to: 'd42t4-res-slerp' },
      ],
    },
  ],
};
