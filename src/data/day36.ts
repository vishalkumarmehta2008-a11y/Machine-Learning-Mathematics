import type { DayModule } from '../types/notes';

export const day36Module: DayModule = {
  dayNumber: 36,
  title: 'KL Divergence: Forward KL vs. Reverse KL',
  shortLabel: 'Forward vs Reverse KL',
  mlApplication: 'Preventing Hallucinations in LLM Knowledge Distillation & VAEs',
  topics: [
    {
      id: 'd36t1',
      dayNumber: 36,
      topicNumber: 1,
      title: 'Relative Entropy D_KL(P ‖ Q) & Gibbs’ Inequality Proof (D_KL ≥ 0)',
      subtitle: 'Measuring Extra Bit Overhead of Using Code Q When Truth Is P, and Proving Non-Negativity via ln(u) ≤ u − 1',
      definition:
        '**Kullback-Leibler (KL) Divergence** $D_{KL}(P\\parallel Q) = \\sum_i p_i \\ln\\frac{p_i}{q_i}$ measures the exact extra nats (or bits) lost when coding events from true distribution $P$ using an approximate code $Q$. Using the fundamental concave bound $\\ln(u) \\le u - 1$ (with equality iff $u = 1$) at $u = q_i/p_i$ yields **Gibbs’ Inequality**: $D_{KL}(P\\parallel Q) = -\\sum p_i\\ln(q_i/p_i) \\ge -\\sum p_i(q_i/p_i - 1) = -(1 - 1) = 0$.',
      roleInML:
        'Provides the mathematical guarantee behind every variational Evidence Lower Bound (ELBO) in VAEs & DDPMs: maximizing ELBO never overestimates true log-likelihood precisely because residual KL $\\ge 0$.',
      mathWorking: {
        mainFormulaLatex:
          'D_{KL}(P\\parallel Q) = -\\sum_i p_i\\ln\\left(\\frac{q_i}{p_i}\\right) \\ge -\\sum_i p_i\\left(\\frac{q_i}{p_i} - 1\\right) = 0,\\qquad D_{KL} = 0 \\iff P = Q',
        clickableTerms: [
          { id: 'd36t1-term-kl', latex: 'D_{KL}(P\\parallel Q) = \\sum p_i\\ln(p_i/q_i)', label: 'Relative Entropy Divergence' },
          { id: 'd36t1-term-gibbs', latex: '-\\sum p_i(q_i/p_i - 1) = 0', label: 'Gibbs Tangent Lower Bound Proof' },
        ],
        explanationSteps: [
          'Evaluate exact relative entropy between Row 1 ($P$) and Row 2 ($Q$) of $M$ to confirm {{d36t1-term-kl|D_KL(P ‖ Q) = +0.06014 > 0|Formula-Defined}}.',
          'Check {{d36t1-term-gibbs|Gibbs linear tangent sum ∑ p_i(q_i/p_i − 1) = 0.00000|Formula-Defined}} term-by-term proving why negative divergence is impossible.',
        ],
      },
      visual: {
        kind: 'd36t1_gibbs_ineq_3d',
        title: 'Gibbs’ Inequality Proof Geometry: Strictly Positive Jensen Gap Between −ln(u) and 1 − u',
        caption:
          'Perturb probability bin q₁ away from p₁ to verify every point on convex −ln(u) lies strictly above tangent line 1 − u, forcing D_KL ≥ 0.',
        is3D: false,
        controls: [
          { id: 'qPerturb', label: 'Model Prob q₁', min: 0.10, max: 0.85, step: 0.05, defaultValue: 0.35 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying KL Non-Negativity & Termwise Gibbs Tangent Inequality',
        problemStatement:
          'Given $4 \\times 5$ probability table $M$ (Row 1: target $P = [0.50, 0.30, 0.12, 0.05, 0.03]$; Row 2: code $Q = [0.35, 0.32, 0.18, 0.09, 0.06]$), compute $D_{KL}(P\\parallel Q)$ directly and prove Gibbs’ bound by verifying the linear tangent sum $\\sum_i p_i(q_i/p_i - 1) = 0$ even though individual log terms take both signs.',
        matrices: [
          {
            id: 'd36t1-mat-M',
            symbol: 'M',
            label: 'Reference Truth P & Code Distribution Q Table M (4×5)',
            rowLabels: ['Truth P', 'Approx Q', 'Aux Ctx 1', 'Aux Ctx 2'],
            colLabels: ['e₁', 'e₂', 'e₃', 'e₄', 'e₅'],
            values: [
              [0.50, 0.30, 0.12, 0.05, 0.03],
              [0.35, 0.32, 0.18, 0.09, 0.06],
              [0.45, 0.25, 0.15, 0.10, 0.04],
              [0.28, 0.26, 0.22, 0.14, 0.11],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd36t1-M',
          },
        ],
        givenValuesRich:
          'True distribution {{d36t1-p|P (Row 1, ∑=1)|User-Defined}}; candidate code {{d36t1-q|Q (Row 2, ∑=1)|User-Defined}}.',
        steps: [
          {
            id: 'd36t1-s1',
            title: 'Compute Signed Per-Outcome Contributions p_i ln(p_i / q_i)',
            formulaRich: 'Note that individual bins where $q_i > p_i$ are negative, yet positive mass wins.',
            arithmeticRich:
              'Terms = [+0.17834, −0.01936, −0.04866, −0.02939, −0.02079] | Sum D_KL(P ‖ Q) = +0.06014 nats (≥ 0 ✓).',
            resultId: 'd36t1-res-kl',
            resultDisplay: 'D_KL(P ‖ Q) = +0.06014 nats (≥ 0)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd36t1-s2',
            title: 'Verify Exact Gibbs Tangent Sum ∑ p_i(q_i/p_i − 1) = 0.000000',
            formulaRich: 'Evaluate $g_i = -p_i(q_i/p_i - 1) = p_i - q_i$ verifying exact cancellation.',
            arithmeticRich:
              '−p_i(q_i/p_i − 1) = [+0.15, −0.02, −0.06, −0.04, −0.03] | Sum = 0.000000 | Since −ln(u) ≥ 1−u termwise everywhere, D_KL ≥ 0 always holds!',
            resultId: 'd36t1-res-gibbs',
            resultDisplay: 'Gibbs Bound 0.06014 ≥ 0.000000 ✓',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even with negative single-bin log ratios, summing over $P$ enforces {{d36t1-res-kl|D_KL = +0.06014|Formula-Defined}} strictly above the {{d36t1-res-gibbs|zero Gibbs tangent floor|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

P = np.array([0.50, 0.30, 0.12, 0.05, 0.03])
Q = np.array([0.35, 0.32, 0.18, 0.09, 0.06])
kl = float(np.sum(P * np.log(P / Q)))
gibbs_floor = float(-np.sum(P * (Q / P - 1.0)))
print(f"D_KL(P||Q)={kl:.5f} >= Gibbs floor={gibbs_floor:.6f}")`,
      pythonExpectedOutput: `D_KL(P||Q)=0.06014 >= Gibbs floor=0.000000`,
      recap: [
        'KL divergence $D_{KL}(P\\parallel Q)$ is strictly non-negative by Gibbs’ Inequality / Jensen’s concavity.',
        '$D_{KL}(P\\parallel Q) = 0$ holds if and only if $P$ and $Q$ are identical everywhere on their support.',
      ],
      traceEdges: [
        { from: 'd36t1-p', to: 'd36t1-res-kl' },
        { from: 'd36t1-q', to: 'd36t1-res-kl' },
        { from: 'd36t1-term-kl', to: 'd36t1-res-kl' },
        { from: 'd36t1-res-kl', to: 'd36t1-res-gibbs' },
        { from: 'd36t1-term-gibbs', to: 'd36t1-res-gibbs' },
      ],
    },
    {
      id: 'd36t2',
      dayNumber: 36,
      topicNumber: 2,
      title: 'Fundamental Asymmetry of KL Divergence (D_KL(P ‖ Q) ≠ D_KL(Q ‖ P))',
      subtitle: 'Why KL Is Not a Metric Distance—Swapping Weighting Measure P vs. Q Produces Radically Different Penalties',
      definition:
        'Although frequently spoken of like a distance, **KL divergence is NOT a true metric** because it violates symmetry ($D_{KL}(P\\parallel Q) \\ne D_{KL}(Q\\parallel P)$) and the triangle inequality! In **Forward KL** $D_{KL}(P\\parallel Q)$, expectation weights bins by $P$ (punishing missing high-$P$ mass infinitely); in **Reverse KL** $D_{KL}(Q\\parallel P)$, expectation weights bins by $Q$ (ignoring high-$P$ tails where $Q\\approx 0$, while heavily punishing false-positive hallucinations where $Q > P$).',
      roleInML:
        'Forms the decisive architectural fork in generative AI: choosing Forward KL vs. Reverse KL flips model behavior from safe averaging to crisp generation (and drives PPO/GRPO KL-anchored RLHF penalties).',
      mathWorking: {
        mainFormulaLatex:
          'D_{KL}(P\\parallel Q) = \\mathbb{E}_{P}\\!\\left[\\ln\\frac{P}{Q}\\right] \\neq \\mathbb{E}_{Q}\\!\\left[\\ln\\frac{Q}{P}\\right] = D_{KL}(Q\\parallel P)',
        clickableTerms: [
          { id: 'd36t2-term-fwd', latex: 'D_{KL}(P\\parallel Q)', label: 'P-Weighted Forward KL' },
          { id: 'd36t2-term-rev', latex: 'D_{KL}(Q\\parallel P)', label: 'Q-Weighted Reverse KL' },
        ],
        explanationSteps: [
          'Evaluate {{d36t2-term-fwd|P-weighted Forward KL = 1.50414 nats|Formula-Defined}} dominated by high-P / low-Q bin 1 ($+1.71972$ nats).',
          'Swap weighting distribution to evaluate {{d36t2-term-rev|Q-weighted Reverse KL = 1.25534 nats|Formula-Defined}} dominated by hallucinated high-Q / low-P tail bins 3–5.',
        ],
      },
      visual: {
        kind: 'd36t2_kl_asymmetry_3d',
        title: 'Per-Bin Weighting Asymmetry: Forward KL P-Spikes vs. Reverse KL Q-Spikes',
        caption:
          'Adjust mass shift δ between P and Q to inspect how Forward KL and Reverse KL diverge numerically and weigh opposite bins.',
        is3D: false,
        controls: [
          { id: 'tailShift', label: 'Right-Tail Shift δ', min: 0.02, max: 0.35, step: 0.03, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring Exact Numeric Gap Between D_KL(P ‖ Q) and D_KL(Q ‖ P)',
        problemStatement:
          'Given $4 \\times 5$ probability matrix $M$ (Row 1: left-peaked $P = [0.70, 0.15, 0.08, 0.05, 0.02]$; Row 2: right-shifted $Q = [0.06, 0.12, 0.37, 0.25, 0.20]$), compute Forward KL $D_{KL}(P\\parallel Q)$, Reverse KL $D_{KL}(Q\\parallel P)$, and compare which bins drive each divergence.',
        matrices: [
          {
            id: 'd36t2-mat-M',
            symbol: 'M',
            label: 'Asymmetric Distribution Pair P and Q Table M (4×5)',
            rowLabels: ['Left Peak P', 'Right Peak Q', 'Aux P2', 'Aux Q2'],
            colLabels: ['b₁', 'b₂', 'b₃', 'b₄', 'b₅'],
            values: [
              [0.70, 0.15, 0.08, 0.05, 0.02],
              [0.06, 0.12, 0.37, 0.25, 0.20],
              [0.55, 0.21, 0.13, 0.07, 0.04],
              [0.18, 0.24, 0.31, 0.16, 0.11],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd36t2-M',
          },
        ],
        givenValuesRich:
          'Left-peaked truth {{d36t2-p|P (Row 1, ∑=1)|User-Defined}}; right-peaked model {{d36t2-q|Q (Row 2, ∑=1)|User-Defined}}.',
        steps: [
          {
            id: 'd36t2-s1',
            title: 'Compute P-Weighted Forward KL D_KL(P ‖ Q)',
            formulaRich: 'Sum $p_i\\ln(p_i/q_i)$ noticing bin 1 dominates via under-coverage $0.70/0.06$.',
            arithmeticRich:
              'Terms = [+1.71972, +0.03347, −0.12252, −0.08047, −0.04605] | D_KL(P ‖ Q) = 1.50414 nats.',
            resultId: 'd36t2-res-fwd',
            resultDisplay: 'Forward D_KL(P ‖ Q) = 1.50414 nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd36t2-s2',
            title: 'Compute Q-Weighted Reverse KL D_KL(Q ‖ P) & Asymmetry Gap Δ',
            formulaRich: 'Sum $q_i\\ln(q_i/p_i)$ noticing right-tail bins 3–5 dominate instead of bin 1.',
            arithmeticRich:
              'Terms = [−0.14740, −0.02678, +0.56665, +0.40236, +0.46052] | D_KL(Q ‖ P) = 1.25534 nats | Asymmetry Gap Δ = |1.50414 − 1.25534| = 0.24880 nats ≠ 0 ✓.',
            resultId: 'd36t2-res-rev',
            resultDisplay: 'Reverse D_KL(Q ‖ P) = 1.25534 (Δ = 0.24880)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Swapping arguments shifts {{d36t2-res-fwd|Forward KL = 1.50414|Formula-Defined}} to {{d36t2-res-rev|Reverse KL = 1.25534 (gap 0.24880)|Formula-Defined}}, proving KL is strictly asymmetric.',
      },
      pythonCode: `import numpy as np

P = np.array([0.70, 0.15, 0.08, 0.05, 0.02])
Q = np.array([0.06, 0.12, 0.37, 0.25, 0.20])
fwd = float(np.sum(P * np.log(P / Q)))
rev = float(np.sum(Q * np.log(Q / P)))
print(f"Forward KL={fwd:.5f} | Reverse KL={rev:.5f} | Diff={abs(fwd-rev):.5f}")`,
      pythonExpectedOutput: `Forward KL=1.50414 | Reverse KL=1.25534 | Diff=0.24880`,
      recap: [
        'KL divergence violates symmetry ($D_{KL}(P\\parallel Q) \\ne D_{KL}(Q\\parallel P)$) and cannot serve as a symmetric geometric distance.',
        'Forward KL prioritizes covering all support where $P > 0$; Reverse KL prioritizes avoiding regions where $P \\approx 0$.',
      ],
      traceEdges: [
        { from: 'd36t2-p', to: 'd36t2-res-fwd' },
        { from: 'd36t2-q', to: 'd36t2-res-fwd' },
        { from: 'd36t2-term-fwd', to: 'd36t2-res-fwd' },
        { from: 'd36t2-res-fwd', to: 'd36t2-res-rev' },
        { from: 'd36t2-term-rev', to: 'd36t2-res-rev' },
      ],
    },
    {
      id: 'd36t3',
      dayNumber: 36,
      topicNumber: 3,
      title: 'Forward KL (P ‖ Q): Zero-Avoiding / Mode-Covering Behavior (Blurry Variance Inflation)',
      subtitle: 'Why Unimodal Approximations Under MLE Must Stretch Bridges Over Low-Probability Valleys Between Data Modes',
      definition:
        'Minimizing **Forward KL** $D_{KL}(P\\parallel Q) = \\mathbb{E}_{x\\sim P}[\\ln(P(x)/Q(x))]$ is strictly **zero-avoiding (mode-covering)**: wherever true data $P(x) > 0$, placing near-zero model mass $Q(x) \\to 0$ drives the penalty $P(x)\\ln(P(x)/Q(x)) \\to +\\infty$! Consequently, when $Q$ lacks the capacity to model a bimodal target $P$, Forward KL stretches $Q$ broadly over *both* peaks—inflating variance across empty "valley" regions and generating blurry/averaged samples.',
      roleInML:
        'Explains why MSE/Gaussian-MLE image predictors output blurry averaged pixels and why Forward-KL LLM distillation spreads probability broadly rather than dropping valid student alternatives.',
      mathWorking: {
        mainFormulaLatex:
          'P(x) > 0 \\text{ and } Q(x) \\to 0 \\implies p(x)\\ln\\frac{p(x)}{q(x)} \\to +\\infty \\quad\\text{(Zero-Avoiding Mode Cover)}',
        clickableTerms: [
          { id: 'd36t3-term-cover', latex: 'D_{KL}(P\\parallel Q_{\\text{cover}}) = 0.22355', label: 'Broad Bridge Spanning Both Modes' },
          { id: 'd36t3-term-miss', latex: 'D_{KL}(P\\parallel Q_{\\text{mode}}) = 0.29535', label: 'Sharp Single-Mode Infinite Risk' },
        ],
        explanationSteps: [
          'Evaluate Forward KL of broad bridge $Q_{\\text{cover}}$ (Row 2) over bimodal $P$ (Row 1) yielding {{d36t3-term-cover|D_KL(P ‖ Q_cover) = 0.22355 nats|Formula-Defined}} despite dumping $30\\%$ mass into empty valley bin $x=0$.',
          'Compare against sharp single-mode $Q_{\\text{mode}}$ (Row 3) whose under-coverage of peak $+1$ raises Forward KL to {{d36t3-term-miss|0.29535 (+32.1% worse)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd36t3_forward_kl_cover_3d',
        title: 'Mode-Covering Bridge vs. Sharp Mode-Drop Under Forward KL Over Bimodal Teacher P',
        caption:
          'Adjust model bridge width σ_q to verify Forward KL hits minimum strictly when Q stretches broadly over both peaks at the cost of valley hallucination.',
        is3D: false,
        controls: [
          { id: 'qSpread', label: 'Model Spread σ_q', min: 0.45, max: 2.20, step: 0.15, defaultValue: 1.45 },
        ],
      },
      example: {
        scenarioTitle: 'Forward KL Penalizes Dropping Mode 2 More Heavily Than Hallucinating the Valley',
        problemStatement:
          'Given $4 \\times 5$ bimodal teacher & candidate table $M$ (Row 1: bimodal truth $P = [0.47, 0.04, 0.45, 0.03, 0.01]$ with twin peaks at $b_1, b_3$ and valley at $b_2$; Row 2: broad bridge $Q_{\\text{cover}}$ putting $30\\%$ hallucinated mass in valley $b_2$; Row 3: sharp $Q_{\\text{mode}}$ capturing peak $b_1$ but starving peak $b_3$), compute Forward KL for both models to prove mode-covering wins.',
        matrices: [
          {
            id: 'd36t3-mat-M',
            symbol: 'M',
            label: 'Bimodal Truth P vs. Broad Bridge & Sharp Mode Table M (4×5)',
            rowLabels: ['Bimodal P', 'Q_cover (Broad)', 'Q_mode (Sharp)', 'Aux Ctx 4'],
            colLabels: ['Peak₁ (b₁)', 'Valley (b₂)', 'Peak₂ (b₃)', 'b₄', 'b₅'],
            values: [
              [0.47, 0.04, 0.45, 0.03, 0.01],
              [0.34, 0.30, 0.33, 0.025, 0.005],
              [0.62, 0.18, 0.15, 0.035, 0.015],
              [0.27, 0.22, 0.29, 0.14, 0.08],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd36t3-M',
          },
        ],
        givenValuesRich:
          'Bimodal truth {{d36t3-p|P (Row 1, Peak₁=0.47, Peak₂=0.45)|User-Defined}}; candidate models {{d36t3-qcov|Q_cover (Row 2)|User-Defined}} and {{d36t3-qmod|Q_mode (Row 3)|User-Defined}}.',
        steps: [
          {
            id: 'd36t3-s1',
            title: 'Evaluate Broad Bridge Q_cover Forward KL (Tolerating Valley Blur)',
            formulaRich: 'Compute $\\sum p_i\\ln(p_i / Q_{\\text{cover},i})$ where valley $b_2$ only pays tiny weight $p_2 = 0.04$.',
            arithmeticRich:
              'Valley term = 0.04 ln(0.04/0.30) = −0.08060 | Peak₁ = +0.15218 | Peak₂ = +0.13957 | D_KL(P ‖ Q_cover) = 0.22355 nats (Valley hallucination penalized lightly because P ≈ 0 there!).',
            resultId: 'd36t3-res-cov',
            resultDisplay: 'D_KL(P ‖ Q_cover) = 0.22355 nats (Winner)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd36t3-s2',
            title: 'Evaluate Sharp Q_mode Forward KL (Severe Under-Coverage Spike at Peak₂)',
            formulaRich: 'Compute $\\sum p_i\\ln(p_i / Q_{\\text{mode},i})$ as Peak₂ penalty explodes.',
            arithmeticRich:
              'Peak₂ term = 0.45 ln(0.45/0.15) = +0.49438! | Total D_KL(P ‖ Q_mode) = 0.29535 nats (+32.1% higher Forward KL loss than Q_cover ✓).',
            resultId: 'd36t3-res-mod',
            resultDisplay: 'D_KL(P ‖ Q_mode) = 0.29535 (+32.1% Penalty)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Forward KL prefers {{d36t3-res-cov|broad blurry Q_cover (0.22355)|Formula-Defined}} over {{d36t3-res-mod|sharp Q_mode (0.29535)|Formula-Defined}} because missing active data modes is penalized severely.',
      },
      pythonCode: `import numpy as np

P = np.array([0.47, 0.04, 0.45, 0.03, 0.01])
Q_cov = np.array([0.34, 0.30, 0.33, 0.025, 0.005])
Q_mod = np.array([0.62, 0.18, 0.15, 0.035, 0.015])
kl = lambda a, b: float(np.sum(a * np.log(a / b)))
print(f"Fwd KL(P||Q_cover)={kl(P, Q_cov):.5f} < Fwd KL(P||Q_mode)={kl(P, Q_mod):.5f}")`,
      pythonExpectedOutput: `Fwd KL(P||Q_cover)=0.22355 < Fwd KL(P||Q_mode)=0.29535`,
      recap: [
        'Forward KL ($P\\parallel Q$) is zero-avoiding: anywhere $P > 0$, forcing $Q \\to 0$ drives infinite loss.',
        'When capacity-limited, Forward KL stretches $Q$ across both modes and fills empty valleys—producing safe coverage at the expense of blurry samples.',
      ],
      traceEdges: [
        { from: 'd36t3-p', to: 'd36t3-res-cov' },
        { from: 'd36t3-qcov', to: 'd36t3-res-cov' },
        { from: 'd36t3-term-cover', to: 'd36t3-res-cov' },
        { from: 'd36t3-res-cov', to: 'd36t3-res-mod' },
        { from: 'd36t3-qmod', to: 'd36t3-res-mod' },
        { from: 'd36t3-term-miss', to: 'd36t3-res-mod' },
      ],
    },
    {
      id: 'd36t4',
      dayNumber: 36,
      topicNumber: 4,
      title: 'Reverse KL (Q ‖ P): Zero-Forcing / Mode-Seeking Behavior in VAEs & LLM Distillation',
      subtitle: 'Optimizing Unimodal Student q(x; μ) to Lock Sharply Onto a Single Teacher Peak With Zero Hallucinations Over 4 Epochs',
      definition:
        'Minimizing **Reverse KL** $D_{KL}(Q\\parallel P) = \\mathbb{E}_{x\\sim Q}[\\ln(Q(x)/P(x))]$ is strictly **zero-forcing (mode-seeking)**: wherever true data $P(x) \\approx 0$, placing student probability mass $Q(x) > 0$ multiplies by $\\ln(Q/P) \\gg 0$—forcing $Q$ immediately to zero in empty valleys! Consequently, gradient descent locks a unimodal student sharply onto one valid mode of $P$ rather than hallucinating across empty valleys.',
      roleInML:
        'Powers Variational Autoencoder (VAE) encoder posteriors $D_{KL}(q_\\phi(z|x)\\parallel p(z))$, MiniLLM Reverse-KL LLM distillation (eliminating hallucinated tokens), and PPO/GRPO RLHF KL anchors.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_\\mu D_{KL}(q_\\mu \\parallel P) = \\mathbb{E}_{x\\sim q_\\mu}\\!\\left[\\frac{x - \\mu_{q}}{\\sigma^2}\\left(\\ln\\frac{q_\\mu(x)}{P(x)}\\right)\\right],\\qquad P(x)\\approx 0 \\implies q_\\mu(x) \\to 0',
        clickableTerms: [
          { id: 'd36t4-term-zf', latex: 'P(x)\\to 0 \\implies q_\\mu(x) \\to 0', label: 'Zero-Forcing Hallucination Suppression' },
          { id: 'd36t4-term-mode', latex: '\\mu_t \\to +0.961\\;(\\text{Mode } +1)', label: 'Mode-Seeking Gradient Trajectory' },
        ],
        explanationSteps: [
          'Evaluate initial student $\\mu_0 = 0.40$ ($\\sigma = 0.60$) over bimodal teacher $P$ (Row 1 of $M$): spilling into valley $x=0$ raises initial Reverse KL to $1.36101$ nats.',
          'Run 4 gradient epochs ($\\eta = 0.25$) using {{d36t4-term-zf|zero-forcing Q-weighted gradient|Formula-Defined}} to watch {{d36t4-term-mode|μ climb 0.40 → 0.96104 nats while valley & Mode 1 drop to 0|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd36t4_reverse_kl_modes_3d',
        title: '3D Reverse KL Mode-Seeking Landscape: Student Mean μ Sweeping Across Bimodal Teacher Peaks',
        caption:
          'Adjust student center μ toward Mode 2 (+1) or Mode 1 (−2) to inspect the twin local minima of Reverse KL and the high valley barrier at μ ≈ −0.5.',
        is3D: true,
        controls: [
          { id: 'muStudent', label: 'Student Center μ', min: -2.0, max: 1.5, step: 0.1, defaultValue: 0.95 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Reverse KL Gradient Descent Locking Unimodal Student Onto Teacher Mode 2',
        problemStatement:
          'Given discrete state grid $x = [-2, -1, 0, +1, +2]^T$, bimodal teacher distribution $P = [0.46, 0.02, 0.04, 0.45, 0.03]$ (Row 1 of $M$: Mode 1 at $-2$, Mode 2 at $+1$, empty valley at $0$), unimodal softmax-Gaussian student $q_\\mu(x) \\propto \\exp(-(x-\\mu)^2/(2\\sigma^2))$ with $\\sigma = 0.60$, $\\mu_0 = 0.40$, and $\\eta = 0.25$, minimize $D_{KL}(q_\\mu\\parallel P)$ for 4 epochs.',
        matrices: [
          {
            id: 'd36t4-mat-M',
            symbol: 'M',
            label: 'Bimodal Teacher P (Row 1) & Auxiliary Reference Table M (4×5)',
            rowLabels: ['Teacher P', 'Aux T2', 'Aux T3', 'Aux T4'],
            colLabels: ['x=−2 (M₁)', 'x=−1', 'x=0 (Val)', 'x=+1 (M₂)', 'x=+2'],
            values: [
              [0.46, 0.02, 0.04, 0.45, 0.03],
              [0.38, 0.26, 0.19, 0.11, 0.06],
              [0.14, 0.29, 0.31, 0.18, 0.08],
              [0.52, 0.21, 0.15, 0.07, 0.05],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd36t4-M',
          },
        ],
        givenValuesRich:
          'Grid & student width {{d36t4-grid|x = [−2,−1,0,1,2], σ = 0.60, μ₀ = 0.40|User-Defined}}; learning rate {{d36t4-eta|η = 0.25|Constant}}.',
        steps: [
          {
            id: 'd36t4-s0',
            title: 'Evaluate Initial Student q₀ at μ₀ = 0.40 & Baseline Reverse KL',
            formulaRich: 'Compute $q_0(x) = \\operatorname{softmax}(-(x - 0.40)^2 / 0.72)$ and $D_{KL}(q_0\\parallel P)$.',
            arithmeticRich:
              'q₀ = [0.0002, 0.0235, 0.5625, 0.4038, 0.0101] (56.25% sits in empty valley x=0!) | Initial Reverse KL = 1.36101 nats | Mode 1 (−2) prob = 0.0002, Mode 2 (+1) prob = 0.4038.',
            resultId: 'd36t4-res-init',
            resultDisplay: 'μ₀=0.40 | RKL=1.36101 | q(+1)=40.38% (Valley Blur)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Zero-Forcing Gradient Drives Student Rapidly Out of Empty Valley',
            rewrittenFormulaLatex:
              '\\mu_1 = 0.40 - 0.25\\,(-1.7587) = 0.83968',
            steps: [
              {
                id: 'd36t4-e1',
                title: 'Mode-Seek Step 1',
                formulaRich: 'Update $\\mu$ along $-\\nabla_\\mu D_{KL}(q_\\mu\\parallel P)$ away from $x=0$.',
                arithmeticRich:
                  'μ₁ = 0.83968 | RKL₁ = 0.80379 (−40.9%) | q(+1) climbs to 64.17%, q(−2) = 0.0000.',
                resultId: 'd36t4-res-e1',
                resultDisplay: 'μ₁=0.83968 | RKL=0.80379 | q(+1)=64.17%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Student Aligns Over Mode 2 Peak (+1) & Cuts Reverse KL Below 0.78',
            rewrittenFormulaLatex: '\\mu_2 = 0.83968 - 0.25\\,\\nabla_\\mu D_{KL} = 0.97071',
            steps: [
              {
                id: 'd36t4-e2',
                title: 'Mode-Seek Step 2',
                formulaRich: 'Center student density closely atop Mode 2 ($x = +1$).',
                arithmeticRich:
                  'μ₂ = 0.97071 | RKL₂ = 0.77193 | q(+1) = 66.45%, valley hallucination drops cleanly.',
                resultId: 'd36t4-res-e2',
                resultDisplay: 'μ₂=0.97071 | RKL=0.77193 | q(+1)=66.45%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Fine-Tuning Around Mode-Seeking Stationary Equilibrium',
            rewrittenFormulaLatex: '\\mu_3 = 0.95989,\\quad D_{KL}(q_3 \\parallel P) = 0.77172',
            steps: [
              {
                id: 'd36t4-e3',
                title: 'Mode-Seek Step 3',
                formulaRich: 'Observe tiny corrective oscillation settling near equilibrium.',
                arithmeticRich:
                  'μ₃ = 0.95989 | RKL₃ = 0.77172 | q(+1) = 66.37%, q(−2) = 0.0000.',
                resultId: 'd36t4-res-e3',
                resultDisplay: 'μ₃=0.95989 | RKL=0.77172 | q(+1)=66.37%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Converged Zero-Hallucination Mode-Seeking Lock Onto Peak +1',
            rewrittenFormulaLatex: '\\mu_4 = 0.96104,\\quad q_4(+1) = 0.6638,\\quad q_4(-2) = 0.0000',
            steps: [
              {
                id: 'd36t4-e4',
                title: 'Mode-Seek Step 4',
                formulaRich: 'Confirm complete zero-forcing suppression of opposite tail & empty valley.',
                arithmeticRich:
                  'μ₄ = 0.96104 | Final RKL₄ = 0.77172 (−43.3%) | q(+1) = 66.38%, q(−2) = 0.0000 (Crisp mode lock without averaging modes ✓).',
                resultId: 'd36t4-res-e4',
                resultDisplay: 'μ₄=0.96104 | RKL=0.77172 | q(+1)=66.38%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Reverse KL eliminates valley blur from {{d36t4-res-init|μ₀ = 0.40 (RKL 1.36101)|Formula-Defined}}, driving the student into a {{d36t4-res-e4|zero-hallucination lock at μ₄ = 0.96104 (q(+1) = 66.38%)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([-2.0, -1.0, 0.0, 1.0, 2.0])
P = np.array([0.46, 0.02, 0.04, 0.45, 0.03])
sig2, mu, eta = 0.36, 0.40, 0.25
softmax = lambda v: np.exp(v - v.max()) / np.sum(np.exp(v - v.max()))

for ep in range(5):
    q = softmax(-((x - mu) ** 2) / (2.0 * sig2))
    rkl = float(np.sum(q * np.log(q / P)))
    print(f"Ep {ep}: mu={mu:.5f} | RKL={rkl:.5f} | q(-2)={q[0]:.4f} | q(+1)={q[3]:.4f}")
    mu_q = float(np.sum(q * x))
    grad = float(np.sum(q * ((x - mu_q) / sig2) * np.log(q / P)))
    mu -= eta * grad`,
      pythonExpectedOutput: `Ep 0: mu=0.40000 | RKL=1.36101 | q(-2)=0.0002 | q(+1)=0.4038
Ep 1: mu=0.83968 | RKL=0.80379 | q(-2)=0.0000 | q(+1)=0.6417
Ep 2: mu=0.97071 | RKL=0.77193 | q(-2)=0.0000 | q(+1)=0.6645
Ep 3: mu=0.95989 | RKL=0.77172 | q(-2)=0.0000 | q(+1)=0.6637
Ep 4: mu=0.96104 | RKL=0.77172 | q(-2)=0.0000 | q(+1)=0.6638`,
      recap: [
        'Reverse KL ($Q\\parallel P$) forces $Q \\to 0$ wherever teacher density $P \\approx 0$, preventing impossible out-of-distribution hallucinations.',
        'Mode-seeking makes Reverse KL ideal for student LLM distillation (MiniLLM) and crisp variational posteriors, trading complete diversity for high per-sample realism.',
      ],
      traceEdges: [
        { from: 'd36t4-grid', to: 'd36t4-res-init' },
        { from: 'd36t4-eta', to: 'd36t4-res-e1' },
        { from: 'd36t4-term-zf', to: 'd36t4-res-e1' },
        { from: 'd36t4-res-init', to: 'd36t4-res-e1' },
        { from: 'd36t4-res-e1', to: 'd36t4-res-e2' },
        { from: 'd36t4-res-e2', to: 'd36t4-res-e3' },
        { from: 'd36t4-res-e3', to: 'd36t4-res-e4' },
        { from: 'd36t4-term-mode', to: 'd36t4-res-e4' },
      ],
    },
  ],
};
