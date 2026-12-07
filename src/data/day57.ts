import { DayModule } from '../types/notes';

export const day57Module: DayModule = {
  dayNumber: 57,
  title: 'Alignment Math: DPO & Bradley-Terry Model',
  shortLabel: 'Day 57 · DPO & Bradley-Terry',
  mlApplication: 'Reward-Free LLM Alignment (LLaMA-3, Zephyr, Preference Tuning)',
  topics: [
    // =========================================================================
    // TOPIC 1: KL-Constrained Reward Maximization Objective in RLHF
    // =========================================================================
    {
      id: 'd57t1',
      dayNumber: 57,
      topicNumber: 1,
      title: 'KL-Constrained Reward Maximization Objective in RLHF',
      subtitle:
        'Maximizing expected reward E[r(x, y)] minus reverse KL penalty β D_KL(π_θ || π_ref) to prevent reward hacking and mode collapse',
      definition:
        'In **Reinforcement Learning from Human Feedback (RLHF)** (Ziegler et al., 2019; Ouyang et al., 2022), a language model policy $\\pi_\\theta(y \\mid x)$ initialized from a supervised fine-tuned reference model $\\pi_{\\text{ref}}(y \\mid x)$ is optimized to maximize a learned reward model $r(x, y)$ subject to a **reverse Kullback-Leibler (KL) divergence penalty**: {{d57t1-term-rlhfobj|J(\\pi_\\theta) = \\mathbb{E}_{x \\sim \\mathcal{D},\\, y \\sim \\pi_\\theta(y \\mid x)}\\!\\Big[r(x, y)\\Big] - \\beta\\,\\mathbb{E}_{x \\sim \\mathcal{D}}\\!\\Big[D_{\\text{KL}}\\big(\\pi_\\theta(y \\mid x) \\,\\big\\|\\, \\pi_{\\text{ref}}(y \\mid x)\\big)\\Big]|Formula-Defined}}. Expanding the reverse KL divergence $D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}}) = \\mathbb{E}_{y \\sim \\pi_\\theta}\\!\\left[\\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}\\right]$ combines both terms into a single expectation over an **effective KL-penalized per-sample reward**: {{d57t1-term-effrew|r_{\\text{eff}}(x, y) = r(x, y) - \\beta \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}|Formula-Defined}}, where the coefficient {{d57t1-term-beta|\\beta > 0|User-Defined}} (typically $\\beta \\in [0.01, 0.50]$) controls the trust-region strength anchoring $\\pi_\\theta$ to $\\pi_{\\text{ref}}$.',
      roleInML:
        'Without the KL penalty ($\\beta = 0$), optimizing $\\mathbb{E}_{y \\sim \\pi_\\theta}[r(x, y)]$ collapses $\\pi_\\theta(y \\mid x)$ onto a single degenerate adversarial sequence $y^*$ that exploits out-of-distribution flaws in the imperfect proxy reward model $r_\\phi(x, y)$ (**Goodhart’s Law / Reward Hacking**, Gao et al., 2023). The reverse KL penalty $\\beta \\ln(\\pi_\\theta / \\pi_{\\text{ref}})$ enforces fluency, diversity, and bounded policy drift.',
      mathWorking: {
        mainFormulaLatex:
          '\\max_{\\pi_\\theta}\\; J(\\pi_\\theta) = \\mathbb{E}_{x \\sim \\mathcal{D},\\, y \\sim \\pi_\\theta(y \\mid x)}\\!\\left[r(x, y) - \\beta \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}\\right]',
        clickableTerms: [
          {
            id: 'd57t1-term-rlhfobj',
            latex: 'J(\\pi_\\theta) = \\mathbb{E}_{\\pi_\\theta}[r(x, y)] - \\beta D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})',
            label: 'KL-Constrained RLHF Variational Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t1-term-kldiv',
            latex: 'D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}}) = \\sum_y \\pi_\\theta(y \\mid x) \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}',
            label: 'Reverse KL Divergence Penalty',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t1-term-effrew',
            latex: 'r_{\\text{eff}}(x, y) = r(x, y) - \\beta \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}',
            label: 'Token/Sequence KL-Regularized Effective Reward',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t1-term-beta',
            latex: '\\beta > 0',
            label: 'KL Regularization Strength / Inverse Temperature',
            tag: 'User-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Unconstrained Collapse)**: If $\\beta = 0$, the linear expectation $\\sum_y \\pi_\\theta(y \\mid x) r(x, y)$ is maximized at a corner of the probability simplex $\\pi_\\theta(y \\mid x) = \\delta(y = \\arg\\max_{y\'} r(x, y\'))$, destroying generation entropy and exploiting proxy reward errors.',
          '**Step 2 (Per-Sequence Log-Ratio Penalty)**: In PPO-RLHF, each generated completion $y = (y_1, \\dots, y_T)$ receives sequence log-ratio $\\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} = \\sum_{t=1}^T \\ln \\frac{\\pi_\\theta(y_t \\mid x, y_{<t})}{\\pi_{\\text{ref}}(y_t \\mid x, y_{<t})}$, subtracting {{d57t1-term-effrew|\\beta \\ln(\\pi_\\theta / \\pi_{\\text{ref}})|Formula-Defined}} from the terminal reward $r(x, y)$.',
          '**Step 3 (Strictly Concave Regularization)**: Because $-D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})$ is strictly concave in $\\pi_\\theta$, {{d57t1-term-rlhfobj|J(\\pi_\\theta)|Formula-Defined}} admits a unique interior global maximum on the probability simplex.',
        ],
      },
      visual: {
        kind: 'd57t1_kl_constrained_rlhf_3d',
        title: 'KL-Regularized RLHF Pareto Frontier: Expected Reward E[r(x,y)] vs. Policy Drift D_KL(π_θ || π_ref)',
        caption:
          'Adjust the KL penalty coefficient β to observe how the optimal policy balances proxy reward maximization against reward-hacking overoptimization.',
        is3D: false,
        controls: [
          {
            id: 'betaKl',
            label: 'KL Regularization Coefficient (β)',
            min: 0.05,
            max: 1.0,
            step: 0.05,
            defaultValue: 0.2,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating KL Divergence & Net RLHF Objective J(π_θ) Across 5 Candidate Completion Responses',
        problemStatement:
          'For a prompt $x$, an LLM considers $K = 5$ discrete candidate responses $y_1, \\dots, y_5$ withKL coefficient $\\beta = 0.25$. The $4 \\times 5$ matrix $M_{\\text{rlhf}}$ stores the human/reward-model scores $r(x, y_k)$ (Row 1), the SFT reference probabilities $\\pi_{\\text{ref}}(y_k \\mid x)$ (Row 2), an aligned policy $\\pi_\\theta(y_k \\mid x)$ (Row 3), and the log probability ratios $\\ln\\!\\big(\\pi_\\theta(y_k \\mid x) / \\pi_{\\text{ref}}(y_k \\mid x)\\big)$ (Row 4). Compute the expected reward $\\mathbb{E}_{\\pi_\\theta}[r]$, the reverse KL divergence $D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})$, the per-response effective rewards $r_{\\text{eff}}(x, y_k)$, and the net RLHF objective $J(\\pi_\\theta)$ (comparing against an unconstrained reward-hacked policy putting $100\\%$ mass on $y_1$).',
        matrices: [
          {
            id: 'd57t1-M',
            symbol: 'M_rlhf',
            label: 'Rewards r(x,y_k), Reference π_ref, Aligned Policy π_θ & Log-Ratios ln(π_θ/π_ref) (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Reward Scores r(x, y_k))',
              'Row 2 (Reference Probabilities π_ref(y_k | x))',
              'Row 3 (Aligned Policy Probabilities π_θ(y_k | x))',
              'Row 4 (Log-Ratios ln(π_θ(y_k|x) / π_ref(y_k|x)))',
            ],
            colLabels: ['y_1 (Best)', 'y_2 (Good)', 'y_3 (Neutral)', 'y_4 (Weak)', 'y_5 (Toxic)'],
            values: [
              [2.4, 1.6, 0.5, -0.8, -2.0],
              [0.15, 0.25, 0.3, 0.2, 0.1],
              [0.48, 0.34, 0.13, 0.04, 0.01],
              [1.16315, 0.30748, -0.83625, -1.60944, -2.30259],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd57t1-M',
          },
        ],
        givenValuesRich:
          'KL penalty coefficient {{d57t1-beta|\\beta = 0.25|User-Defined}}.',
        steps: [
          {
            id: 'd57t1-s1',
            title: 'Compute Expected Reward E_{π_θ}[r] & Reverse KL Divergence D_KL(π_θ || π_ref)',
            formulaRich:
              '$$\\mathbb{E}_{\\pi_\\theta}[r] = \\sum_{k=1}^5 \\pi_\\theta(y_k \\mid x)\\,r(x, y_k),\\quad D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}}) = \\sum_{k=1}^5 \\pi_\\theta(y_k \\mid x)\\ln \\frac{\\pi_\\theta(y_k \\mid x)}{\\pi_{\\text{ref}}(y_k \\mid x)}$$',
            arithmeticRich:
              'Taking inner products of Row 3 policy probabilities $\\pi_\\theta$ ({{d57t1-M-r2c0|0.48|User-Defined}}, {{d57t1-M-r2c1|0.34|User-Defined}}, {{d57t1-M-r2c2|0.13|User-Defined}}, {{d57t1-M-r2c3|0.04|User-Defined}}, {{d57t1-M-r2c4|0.01|User-Defined}}) compared against Row 2 reference $\\pi_{\\text{ref}}$ ({{d57t1-M-r1c0|0.15|User-Defined}}, {{d57t1-M-r1c1|0.25|User-Defined}}, {{d57t1-M-r1c2|0.3|User-Defined}}, {{d57t1-M-r1c3|0.2|User-Defined}}, {{d57t1-M-r1c4|0.1|User-Defined}}) with Row 1 rewards ({{d57t1-M-r0c0|2.4|User-Defined}}, {{d57t1-M-r0c1|1.6|User-Defined}}, {{d57t1-M-r0c2|0.5|User-Defined}}, {{d57t1-M-r0c3|-0.8|User-Defined}}, {{d57t1-M-r0c4|-2.0|User-Defined}}) and Row 4 log-ratios ({{d57t1-M-r3c0|1.16315|User-Defined}}, {{d57t1-M-r3c1|0.30748|User-Defined}}, {{d57t1-M-r3c2|-0.83625|User-Defined}}, {{d57t1-M-r3c3|-1.60944|User-Defined}}, {{d57t1-M-r3c4|-2.30259|User-Defined}}): | $\\mathbb{E}_{\\pi_\\theta}[r] = 0.48(2.4) + 0.34(1.6) + 0.13(0.5) + 0.04(-0.8) + 0.01(-2.0) = 1.152 + 0.544 + 0.065 - 0.032 - 0.020 = 1.70900$ (up from reference $\\mathbb{E}_{\\pi_{\\text{ref}}}[r] = 0.55000$). | $D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}}) = 0.48(1.16315) + 0.34(0.30748) + 0.13(-0.83625) + 0.04(-1.60944) + 0.01(-2.30259) = 0.55831 + 0.10454 - 0.10871 - 0.06438 - 0.02303 = 0.46674$ nats → {{d57t1-res-kl|\\mathbb{E}_{\\pi_\\theta}[r] = 1.70900,\\; D_{\\text{KL}} = 0.46674\\text{ nats}|Formula-Defined}}.',
            resultId: 'd57t1-res-kl',
            resultDisplay: 'E_{π_θ}[r] = 1.70900, D_KL(π_θ || π_ref) = 0.46674 nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd57t1-s2',
            title: 'Evaluate Effective Rewards r_eff(x, y_k) & Net KL-Constrained Objective J(π_θ)',
            formulaRich:
              '$$r_{\\text{eff}}(x, y_k) = r(x, y_k) - {{d57t1-beta|\\beta|User-Defined}} \\ln \\frac{\\pi_\\theta(y_k \\mid x)}{\\pi_{\\text{ref}}(y_k \\mid x)},\\quad J(\\pi_\\theta) = \\mathbb{E}_{\\pi_\\theta}[r] - {{d57t1-beta|\\beta|User-Defined}}\\,D_{\\text{KL}}$$',
            arithmeticRich:
              'Using {{d57t1-beta|\\beta = 0.25|User-Defined}} and {{d57t1-res-kl|\\mathbb{E}_{\\pi_\\theta}[r] = 1.70900,\\; D_{\\text{KL}} = 0.46674|Formula-Defined}}: | Effective rewards $r_{\\text{eff}} = [2.4 - 0.25(1.16315),\\; 1.6 - 0.25(0.30748),\\; 0.5 - 0.25(-0.83625),\\; -0.8 - 0.25(-1.60944),\\; -2.0 - 0.25(-2.30259)] = [2.10921,\\; 1.52313,\\; 0.70906,\\; -0.39764,\\; -1.42435]$. | Net objective $J(\\pi_\\theta) = 1.70900 - 0.25(0.46674) = 1.70900 - 0.11668 = {{d57t1-res-obj|1.59232|Formula-Defined}}$.',
            resultId: 'd57t1-res-obj',
            resultDisplay: 'J(π_θ) = 1.59232 (r_eff = [2.109, 1.523, 0.709, −0.398, −1.424])',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The aligned policy increases expected reward from $0.550$ to {{d57t1-res-kl|1.70900|Formula-Defined}} at a controlled divergence cost of $D_{\\text{KL}} = 0.46674$ nats, yielding net RLHF objective {{d57t1-res-obj|J(\\pi_\\theta) = 1.59232|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

r = np.array([2.4, 1.6, 0.5, -0.8, -2.0])
pi_ref = np.array([0.15, 0.25, 0.30, 0.20, 0.10])
pi_theta = np.array([0.48, 0.34, 0.13, 0.04, 0.01])
beta = 0.25

log_ratio = np.log(pi_theta / pi_ref)
exp_r = float(np.sum(pi_theta * r))
d_kl = float(np.sum(pi_theta * log_ratio))
r_eff = r - beta * log_ratio
J = exp_r - beta * d_kl

print(f"E[r] = {exp_r:.5f}, D_KL = {d_kl:.5f}")
print("r_eff =", np.round(r_eff, 5).tolist())
print(f"J(pi_theta) = {J:.5f}")`,
      pythonExpectedOutput: `E[r] = 1.70900, D_KL = 0.46674
r_eff = [2.10921, 1.52313, 0.70906, -0.39764, -1.42435]
J(pi_theta) = 1.59232`,
      recap: [
        'RLHF maximizes $J(\\pi_\\theta) = \\mathbb{E}_{y \\sim \\pi_\\theta}[r(x, y)] - \\beta D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})$.',
        'Combining expectations gives an effective per-sequence reward $r_{\\text{eff}}(x, y) = r(x, y) - \\beta \\ln(\\pi_\\theta(y \\mid x)/\\pi_{\\text{ref}}(y \\mid x))$.',
        'The reverse KL penalty prevents mode collapse and mitigates reward hacking against imperfect proxy reward models.',
      ],
      traceEdges: [
        { from: 'd57t1-term-rlhfobj', to: 'd57t1-res-kl' },
        { from: 'd57t1-term-kldiv', to: 'd57t1-res-kl' },
        { from: 'd57t1-term-effrew', to: 'd57t1-res-obj' },
        { from: 'd57t1-term-beta', to: 'd57t1-res-obj' },
        { from: 'd57t1-res-kl', to: 'd57t1-res-obj' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Analytical Closed-Form Optimal Policy Derivation: π*(y|x) ∝ π_ref(y|x) exp(r(x,y)/β)
    // =========================================================================
    {
      id: 'd57t2',
      dayNumber: 57,
      topicNumber: 2,
      title: 'Analytical Closed-Form Optimal Policy Derivation: π*(y|x) ∝ π_ref(y|x) exp(r(x,y)/β)',
      subtitle:
        'Solving the KL-constrained variational problem via Gibbs KL projection and inverting for the exact implicit reward r(x,y) = β ln(π*/π_ref) + β ln Z(x)',
      definition:
        'Remarkably, the KL-constrained RLHF objective $J(\\pi) = \\mathbb{E}_{y \\sim \\pi}[r(x, y)] - \\beta D_{\\text{KL}}(\\pi \\,\\|\\, \\pi_{\\text{ref}})$ has an exact, closed-form analytical global optimum $\\pi^*(y \\mid x)$! Rewriting the inner expectation as a negative KL divergence to a Boltzmann-Gibbs distribution: {{d57t2-term-klproj|\\mathbb{E}_{y \\sim \\pi}\\!\\left[r(x, y) - \\beta \\ln \\frac{\\pi(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}\\right] = -\\beta\\,D_{\\text{KL}}\\!\\Big(\\pi(y \\mid x) \\,\\Big\\|\\, \\frac{1}{Z(x)}\\pi_{\\text{ref}}(y \\mid x)\\exp\\!\\big(\\tfrac{1}{\\beta}r(x, y)\\big)\\Big) + \\beta \\ln Z(x)|Formula-Defined}}, where the **partition function** is {{d57t2-term-partZ|Z(x) = \\sum_y \\pi_{\\text{ref}}(y \\mid x)\\exp\\!\\left(\\frac{r(x, y)}{\\beta}\\right)|Formula-Defined}}. Since $D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*) \\ge 0$ with equality if and only if $\\pi = \\pi^*$, the unique **Gibbs Optimal Policy** is: {{d57t2-term-optpi|\\pi^*(y \\mid x) = \\frac{1}{Z(x)}\\pi_{\\text{ref}}(y \\mid x)\\exp\\!\\left(\\frac{r(x, y)}{\\beta}\\right)|Formula-Defined}}. Taking the logarithm and solving for $r(x, y)$ yields the **Rafailov et al. (2023) Implicit Reward Reparameterization**: {{d57t2-term-imprew|r(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)|Formula-Defined}}.',
      roleInML:
        'Equation $r(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)$ is the foundational insight of Direct Preference Optimization (DPO): any language model policy $\\pi_\\theta(y \\mid x)$ paired with a reference model $\\pi_{\\text{ref}}(y \\mid x)$ *already defines an exact implicit reward function* up to an intractable prompt-dependent constant $\\beta \\ln Z(x)$!',
      mathWorking: {
        mainFormulaLatex:
          '\\pi^*(y \\mid x) = \\frac{1}{Z(x)}\\pi_{\\text{ref}}(y \\mid x)\\exp\\!\\left(\\frac{r(x, y)}{\\beta}\\right) \\iff r(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)',
        clickableTerms: [
          {
            id: 'd57t2-term-optpi',
            latex: '\\pi^*(y \\mid x) = \\frac{1}{Z(x)}\\pi_{\\text{ref}}(y \\mid x)\\exp(r(x,y)/\\beta)',
            label: 'Closed-Form Boltzmann-Gibbs Optimal RLHF Policy',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t2-term-partZ',
            latex: 'Z(x) = \\sum_y \\pi_{\\text{ref}}(y \\mid x)\\exp(r(x,y)/\\beta)',
            label: 'Prompt-Dependent Partition Function Z(x)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t2-term-klproj',
            latex: 'J(\\pi) = \\beta \\ln Z(x) - \\beta D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*)',
            label: 'Variational Gibbs KL Projection Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t2-term-imprew',
            latex: 'r(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)',
            label: 'Exact Reparameterization of Reward via Optimal Policy Log-Ratio',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Factoring Out $-\\beta$ inside the Expectation)**: Write $r(x,y) - \\beta \\ln \\frac{\\pi(y|x)}{\\pi_{\\text{ref}}(y|x)} = -\\beta \\ln \\frac{\\pi(y|x)}{\\pi_{\\text{ref}}(y|x)\\exp(r(x,y)/\\beta)}$. Multiplying and dividing inside the logarithm by {{d57t2-term-partZ|Z(x)|Formula-Defined}} gives {{d57t2-term-klproj|J(\\pi) = -\\beta D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*) + \\beta \\ln Z(x)|Formula-Defined}}.',
          '**Step 2 (Global Maximum at $D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*) = 0$)**: Because $Z(x)$ does not depend on $\\pi$, maximizing $J(\\pi)$ is equivalent to minimizing $D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*)$, which attains $0$ at {{d57t2-term-optpi|\\pi^*(y \\mid x)|Formula-Defined}} with optimal objective value $J(\\pi^*) = \\beta \\ln Z(x)$.',
          '**Step 3 (Inverting for $r(x, y)$)**: Taking $\\ln$ of both sides of $\\pi^*(y \\mid x) = \\frac{\\pi_{\\text{ref}}(y \\mid x)}{Z(x)}e^{r(x,y)/\\beta}$ immediately isolates {{d57t2-term-imprew|r(x, y) = \\beta \\ln(\\pi^*/\\pi_{\\text{ref}}) + \\beta \\ln Z(x)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd57t2_closed_form_opt_policy_3d',
        title: 'Gibbs Optimal Policy Tilting: π*(y|x) ∝ π_ref(y|x) exp(r(x,y)/β) & Partition Function Z(x)',
        caption:
          'Adjust β to see how the exponential Boltzmann factor exp(r(x,y)/β) tilts the reference distribution π_ref(y|x) toward high-reward completions.',
        is3D: false,
        controls: [
          {
            id: 'betaTilt',
            label: 'KL Temperature (β)',
            min: 0.1,
            max: 1.5,
            step: 0.1,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Deriving the Exact Optimal Policy π*(y|x), Partition Function Z(x) & Implicit Reward Verification',
        problemStatement:
          'Given the same 5 candidate completions $y_1, \\dots, y_5$ with rewards $r(x, y_k)$ and reference probabilities $\\pi_{\\text{ref}}(y_k \\mid x)$ at temperature $\\beta = 0.50$ ($1/\\beta = 2.0$), the $4 \\times 5$ matrix $M_{\\text{gibbs}}$ stores the rewards $r(x, y_k)$ (Row 1), the reference distribution $\\pi_{\\text{ref}}(y_k \\mid x)$ (Row 2), the Boltzmann tilt factors $\\exp(r(x, y_k) / \\beta)$ (Row 3), and the unnormalized tilted weights $\\tilde{w}_k = \\pi_{\\text{ref}}(y_k \\mid x)\\exp(r(x, y_k)/\\beta)$ (Row 4). Compute the partition function $Z(x) = \\sum_{k=1}^5 \\tilde{w}_k$, the exact optimal policy $\\pi^*(y_k \\mid x) = \\tilde{w}_k / Z(x)$, the maximum achievable RLHF objective $J(\\pi^*) = \\beta \\ln Z(x)$, and verify that $\\beta \\ln(\\pi^*(y_k \\mid x)/\\pi_{\\text{ref}}(y_k \\mid x)) + \\beta \\ln Z(x)$ recovers $r(x, y_k)$ exactly.',
        matrices: [
          {
            id: 'd57t2-M',
            symbol: 'M_gibbs',
            label: 'Rewards r(x,y_k), Reference π_ref, Tilt Factors exp(r/β) & Unnormalized Weights w̃_k (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Reward Scores r(x, y_k))',
              'Row 2 (Reference Probabilities π_ref(y_k | x))',
              'Row 3 (Boltzmann Tilt Factors exp(r(x,y_k) / β))',
              'Row 4 (Unnormalized Gibbs Weights w̃_k = π_ref · exp(r/β))',
            ],
            colLabels: ['y_1 (r=1.5)', 'y_2 (r=1.0)', 'y_3 (r=0.5)', 'y_4 (r=0.0)', 'y_5 (r=−0.5)'],
            values: [
              [1.5, 1.0, 0.5, 0.0, -0.5],
              [0.1, 0.2, 0.35, 0.25, 0.1001],
              [20.08554, 7.38906, 2.71828, 1.0001, 0.36788],
              [2.00855, 1.47781, 0.9514, 0.25001, 0.03679],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd57t2-M',
          },
        ],
        givenValuesRich:
          'KL temperature parameter {{d57t2-beta|\\beta = 0.50|User-Defined}} ($1/\\beta = 2.0$).',
        steps: [
          {
            id: 'd57t2-s1',
            title: 'Compute Partition Function Z(x), Exact Optimal Policy π*(y_k | x) & Optimal Objective J(π*) = β ln Z(x)',
            formulaRich:
              '$$Z(x) = \\sum_{k=1}^5 \\tilde{w}_k,\\quad \\pi^*(y_k \\mid x) = \\frac{\\tilde{w}_k}{Z(x)},\\quad J(\\pi^*) = {{d57t2-beta|\\beta|User-Defined}} \\ln Z(x)$$',
            arithmeticRich:
              'Using Row 1 rewards ({{d57t2-M-r0c0|1.5|User-Defined}}, {{d57t2-M-r0c1|1.0|User-Defined}}, {{d57t2-M-r0c2|0.5|User-Defined}}, {{d57t2-M-r0c3|0.0|User-Defined}}, {{d57t2-M-r0c4|-0.5|User-Defined}}), Row 2 reference probabilities ({{d57t2-M-r1c0|0.1|User-Defined}}, {{d57t2-M-r1c1|0.2|User-Defined}}, {{d57t2-M-r1c2|0.35|User-Defined}}, {{d57t2-M-r1c3|0.25|User-Defined}}, {{d57t2-M-r1c4|0.1001|User-Defined}}), Row 3 tilt factors ({{d57t2-M-r2c0|20.08554|User-Defined}}, {{d57t2-M-r2c1|7.38906|User-Defined}}, {{d57t2-M-r2c2|2.71828|User-Defined}}, {{d57t2-M-r2c3|1.0001|User-Defined}}, {{d57t2-M-r2c4|0.36788|User-Defined}}), and summing Row 4 unnormalized weights ({{d57t2-M-r3c0|2.00855|User-Defined}}, {{d57t2-M-r3c1|1.47781|User-Defined}}, {{d57t2-M-r3c2|0.9514|User-Defined}}, {{d57t2-M-r3c3|0.25001|User-Defined}}, {{d57t2-M-r3c4|0.03679|User-Defined}}): | $Z(x) = 2.00855 + 1.47781 + 0.95140 + 0.25000 + 0.03679 = 4.72455$. | $\\pi^*(y \\mid x) = [0.42513,\\; 0.31279,\\; 0.20137,\\; 0.05292,\\; 0.00779]$. | Optimal RLHF value $J(\\pi^*) = 0.50 \\ln(4.72455) = 0.50(1.55277) = 0.77639$ → {{d57t2-res-optpi|Z(x) = 4.72455,\\; \\pi^* = [0.42513, 0.31279, 0.20137, 0.05292, 0.00779],\\; J(\\pi^*) = 0.77639|Formula-Defined}}.',
            resultId: 'd57t2-res-optpi',
            resultDisplay: 'Z(x) = 4.72455, π* = [0.42513, 0.31279, 0.20137, 0.05292, 0.00779], J(π*) = 0.77639',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd57t2-s2',
            title: 'Verify Implicit Reward Inversion r(x, y_k) = β ln(π*(y_k|x) / π_ref(y_k|x)) + β ln Z(x)',
            formulaRich:
              '$$r(x, y_k) = {{d57t2-beta|\\beta|User-Defined}} \\ln \\frac{\\pi^*(y_k \\mid x)}{\\pi_{\\text{ref}}(y_k \\mid x)} + {{d57t2-beta|\\beta|User-Defined}} \\ln Z(x)$$',
            arithmeticRich:
              'Using {{d57t2-beta|\\beta = 0.50|User-Defined}} and {{d57t2-res-optpi|\\beta \\ln Z(x) = 0.77639|Formula-Defined}}: | Implicit log-ratio reward $\\hat{r}(x, y_k) = \\beta \\ln(\\pi^*/\\pi_{\\text{ref}}) = [0.72361,\\; 0.22361,\\; -0.27639,\\; -0.77639,\\; -1.27639]$. | Adding the constant shift $\\beta \\ln Z(x) = +0.77639$ to each entry recovers $r(x, y_k) = [1.50000,\\; 1.00000,\\; 0.50000,\\; 0.00000,\\; -0.50000]$ with zero error! Notice also that for any pair $(y_1, y_2)$, the difference $\\hat{r}(x, y_1) - \\hat{r}(x, y_2) = 0.72361 - 0.22361 = 0.50000 = r(x, y_1) - r(x, y_2)$ cancels $\\beta \\ln Z(x)$ completely → {{d57t2-res-imprew|\\hat{r}(x, y_1) - \\hat{r}(x, y_2) = 0.50000 = r(x, y_1) - r(x, y_2)\\text{ (Z(x) cancels!)}|Formula-Defined}}.',
            resultId: 'd57t2-res-imprew',
            resultDisplay: 'r̂(x,y_1) − r̂(x,y_2) = 0.50000 = r(x,y_1) − r(x,y_2) (Z(x) Cancels Exactly)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The Gibbs optimum {{d57t2-res-optpi|\\pi^*(y \\mid x) = \\frac{1}{4.72455}\\pi_{\\text{ref}}(y \\mid x)e^{r(x,y)/0.5}|Formula-Defined}} achieves maximum objective $J(\\pi^*) = \\beta \\ln Z(x) = 0.77639$, and inverting it proves {{d57t2-res-imprew|r(x, y_1) - r(x, y_2) = \\beta \\ln \\frac{\\pi^*(y_1|x)}{\\pi_{\\text{ref}}(y_1|x)} - \\beta \\ln \\frac{\\pi^*(y_2|x)}{\\pi_{\\text{ref}}(y_2|x)}|Formula-Defined}} without ever computing $Z(x)$.',
      },
      pythonCode: `import numpy as np

r = np.array([1.5, 1.0, 0.5, 0.0, -0.5])
pi_ref = np.array([0.10, 0.20, 0.35, 0.25, 0.10])
beta = 0.50

w_tilde = pi_ref * np.exp(r / beta)
Z = float(np.sum(w_tilde))
pi_star = w_tilde / Z
J_star = beta * np.log(Z)

r_hat = beta * np.log(pi_star / pi_ref)
r_recovered = r_hat + J_star

print(f"Z(x) = {Z:.5f}, J(pi*) = {J_star:.5f}")
print("pi* =", np.round(pi_star, 5).tolist())
print("r_hat =", np.round(r_hat, 5).tolist())
print("r_recovered =", np.round(r_recovered, 5).tolist())`,
      pythonExpectedOutput: `Z(x) = 4.72455, J(pi*) = 0.77639
pi* = [0.42513, 0.31279, 0.20137, 0.05292, 0.00779]
r_hat = [0.72361, 0.22361, -0.27639, -0.77639, -1.27639]
r_recovered = [1.5, 1.0, 0.5, 0.0, -0.5]`,
      recap: [
        'The KL-constrained RLHF objective equals $J(\\pi) = \\beta \\ln Z(x) - \\beta D_{\\text{KL}}(\\pi \\,\\|\\, \\pi^*)$.',
        'Its unique global maximizer is the Boltzmann-Gibbs policy $\\pi^*(y \\mid x) = \\frac{1}{Z(x)}\\pi_{\\text{ref}}(y \\mid x)\\exp(r(x, y)/\\beta)$.',
        'Inverting $\\pi^*$ expresses any reward as $r(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)$, so pairwise reward differences $r(x, y_w) - r(x, y_l)$ cancel $\\beta \\ln Z(x)$ analytically.',
      ],
      traceEdges: [
        { from: 'd57t2-term-optpi', to: 'd57t2-res-optpi' },
        { from: 'd57t2-term-partZ', to: 'd57t2-res-optpi' },
        { from: 'd57t2-term-klproj', to: 'd57t2-res-optpi' },
        { from: 'd57t2-term-imprew', to: 'd57t2-res-imprew' },
        { from: 'd57t2-res-optpi', to: 'd57t2-res-imprew' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Bradley-Terry Human Preference Model & Eliminating the Explicit Reward Model
    // =========================================================================
    {
      id: 'd57t3',
      dayNumber: 57,
      topicNumber: 3,
      title: 'Bradley-Terry Human Preference Model & Eliminating the Explicit Reward Model',
      subtitle:
        'Modeling pairwise human preference p(y_w ≻ y_l | x) = σ(r(x, y_w) − r(x, y_l)) and substituting r(x,y) to cancel Z(x)',
      definition:
        'Given a prompt $x$ and two completions $(y_w, y_l)$ where human annotators prefer the **winning response** $y_w$ over the **losing response** $y_l$ ($y_w \\succ y_l$), the **Bradley-Terry (1952) Pairwise Preference Model** defines the probability of $y_w \\succ y_l$ as the logistic sigmoid of their latent reward difference: {{d57t3-term-bt|p^*(y_w \\succ y_l \\mid x) = \\frac{\\exp(r^*(x, y_w))}{\\exp(r^*(x, y_w)) + \\exp(r^*(x, y_l))} = \\sigma\\!\\Big(r^*(x, y_w) - r^*(x, y_l)\\Big)|Formula-Defined}}, where $\\sigma(z) = (1 + e^{-z})^{-1}$. Substituting the closed-form RLHF reward identity $r^*(x, y) = \\beta \\ln \\frac{\\pi^*(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)} + \\beta \\ln Z(x)$ from Topic 2 into the reward difference $r^*(x, y_w) - r^*(x, y_l)$ **cancels the intractable partition function $\\beta \\ln Z(x)$ completely**: {{d57t3-term-cancel|r^*(x, y_w) - r^*(x, y_l) = \\beta \\ln \\frac{\\pi^*(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\ln \\frac{\\pi^*(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)}|Formula-Defined}}. This expresses the human preference probability purely in terms of the optimal policy $\\pi^*$ and reference policy $\\pi_{\\text{ref}}$: {{d57t3-term-btpi|p^*(y_w \\succ y_l \\mid x) = \\sigma\\!\\left(\\beta \\ln \\frac{\\pi^*(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\ln \\frac{\\pi^*(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)}\\right)|Formula-Defined}}.',
      roleInML:
        'In classical RLHF (InstructGPT), training required 4 separate models in GPU memory simultaneously (Actor $\\pi_\\theta$, Reference $\\pi_{\\text{ref}}$, Reward Model $r_\\phi$, and Value Critic $V_\\psi$) plus unstable PPO rollouts. Canceling $Z(x)$ inside the Bradley-Terry model eliminates the explicit reward model $r_\\phi$ and value critic $V_\\psi$ entirely!',
      mathWorking: {
        mainFormulaLatex:
          'p^*(y_w \\succ y_l \\mid x) = \\sigma\\!\\Big(\\big[\\beta \\ln \\tfrac{\\pi^*(y_w|x)}{\\pi_{\\text{ref}}(y_w|x)} + \\cancel{\\beta \\ln Z(x)}\\big] - \\big[\\beta \\ln \\tfrac{\\pi^*(y_l|x)}{\\pi_{\\text{ref}}(y_l|x)} + \\cancel{\\beta \\ln Z(x)}\\big]\\Big)',
        clickableTerms: [
          {
            id: 'd57t3-term-bt',
            latex: 'p^*(y_w \\succ y_l \\mid x) = \\sigma(r^*(x, y_w) - r^*(x, y_l))',
            label: 'Bradley-Terry Pairwise Preference Probability',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t3-term-cancel',
            latex: 'r^*(x, y_w) - r^*(x, y_l) = \\beta \\ln \\frac{\\pi^*(y_w|x)}{\\pi_{\\text{ref}}(y_w|x)} - \\beta \\ln \\frac{\\pi^*(y_l|x)}{\\pi_{\\text{ref}}(y_l|x)}',
            label: 'Exact Cancellation of Partition Function Z(x)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t3-term-btpi',
            latex: 'p_\\theta(y_w \\succ y_l \\mid x) = \\sigma(\\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l))',
            label: 'Policy-Parameterized Bradley-Terry Preference Model',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t3-term-rhat',
            latex: '\\hat{r}_\\theta(x, y) = \\beta \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}',
            label: 'DPO Implicit Policy Log-Ratio Reward',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Shift Invariance of Bradley-Terry)**: In {{d57t3-term-bt|p^*(y_w \\succ y_l \\mid x) = \\sigma(r(x, y_w) - r(x, y_l))|Formula-Defined}}, adding any prompt-dependent function $f(x)$ to $r(x, y) \\mapsto r(x, y) + f(x)$ leaves $r(x, y_w) - r(x, y_l)$ invariant (equivalence class of rewards, Rafailov et al. Theorem 1).',
          '**Step 2 (Partition Function Cancellation)**: Because $\\beta \\ln Z(x)$ depends only on the prompt $x$ and not on the completion $y$, subtracting $r^*(x, y_l)$ from $r^*(x, y_w)$ yields {{d57t3-term-cancel|\\hat{r}^*(x, y_w) - \\hat{r}^*(x, y_l)|Formula-Defined}} where {{d57t3-term-rhat|\\hat{r}_\\theta(x, y) = \\beta \\ln(\\pi_\\theta(y \\mid x)/\\pi_{\\text{ref}}(y \\mid x))|Formula-Defined}}.',
          '**Step 3 (Direct Policy Likelihood)**: Replacing $\\pi^*$ with our trainable LLM $\\pi_\\theta$ gives an exact binary classification likelihood {{d57t3-term-btpi|p_\\theta(y_w \\succ y_l \\mid x)|Formula-Defined}} computable in a single forward pass!',
        ],
      },
      visual: {
        kind: 'd57t3_bradley_terry_pref_3d',
        title: 'Bradley-Terry Preference Surface p(y_w ≻ y_l | x) = σ(r̂_θ(x, y_w) − r̂_θ(x, y_l))',
        caption:
          'Adjust the winning implicit reward r̂_w or losing implicit reward r̂_l to inspect the logistic preference probability and log-odds margin.',
        is3D: false,
        controls: [
          {
            id: 'winReward',
            label: 'Winning Implicit Reward r̂_θ(x, y_w)',
            min: -2.0,
            max: 3.0,
            step: 0.25,
            defaultValue: 1.25,
          },
        ],
      },
      example: {
        scenarioTitle: 'Computing Implicit Log-Ratio Rewards r̂_θ & Bradley-Terry Preference Probabilities Across 5 Preference Pairs',
        problemStatement:
          'We evaluate 5 prompt-completion preference pairs $(x_k, y_{w,k}, y_{l,k})$ ($k=1,\\dots,5$) with KL coefficient $\\beta = 0.10$. For each sequence $y$, the LLM sums token log-probabilities $\\ln \\pi(y \\mid x) = \\sum_{t=1}^T \\ln \\pi(y_t \\mid x, y_{<t})$. The $4 \\times 5$ matrix $M_{\\text{bt}}$ stores the winning policy sequence log-probs $\\ln \\pi_\\theta(y_w \\mid x)$ (Row 1), the winning reference log-probs $\\ln \\pi_{\\text{ref}}(y_w \\mid x)$ (Row 2), the losing policy sequence log-probs $\\ln \\pi_\\theta(y_l \\mid x)$ (Row 3), and the losing reference log-probs $\\ln \\pi_{\\text{ref}}(y_l \\mid x)$ (Row 4). Compute the winning implicit rewards $\\hat{r}_\\theta(x, y_w)$, losing implicit rewards $\\hat{r}_\\theta(x, y_l)$, implicit reward margins $u_k = \\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l)$, and Bradley-Terry preference probabilities $p_\\theta(y_w \\succ y_l \\mid x) = \\sigma(u_k)$.',
        matrices: [
          {
            id: 'd57t3-M',
            symbol: 'M_bt',
            label: 'Sequence Log-Probabilities ln π_θ(y_w), ln π_ref(y_w), ln π_θ(y_l) & ln π_ref(y_l) Across 5 Pairs (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Winning Policy Log-Prob ln π_θ(y_w | x))',
              'Row 2 (Winning Reference Log-Prob ln π_ref(y_w | x))',
              'Row 3 (Losing Policy Log-Prob ln π_θ(y_l | x))',
              'Row 4 (Losing Reference Log-Prob ln π_ref(y_l | x))',
            ],
            colLabels: ['Pair 1 (Strong)', 'Pair 2 (Mod)', 'Pair 3 (Tie)', 'Pair 4 (Hard)', 'Pair 5 (Flipped)'],
            values: [
              [-12.0, -18.5, -25.0, -15.2, -22.0],
              [-24.0, -26.5, -25.0001, -14.2, -16.0],
              [-30.0, -29.0, -28.0, -19.5, -14.0],
              [-18.0, -21.0, -28.0001, -24.5, -24.0001],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd57t3-M',
          },
        ],
        givenValuesRich:
          'DPO temperature parameter {{d57t3-beta|\\beta = 0.10|User-Defined}}.',
        steps: [
          {
            id: 'd57t3-s1',
            title: 'Compute Implicit Log-Ratio Rewards r̂_θ(x, y_w), r̂_θ(x, y_l) & Margins u_k = r̂_w − r̂_l',
            formulaRich:
              '$$\\hat{r}_\\theta(x, y) = {{d57t3-beta|\\beta|User-Defined}}\\big(\\ln \\pi_\\theta(y \\mid x) - \\ln \\pi_{\\text{ref}}(y \\mid x)\\big),\\quad u_k = \\hat{r}_\\theta(x_k, y_{w,k}) - \\hat{r}_\\theta(x_k, y_{l,k})$$',
            arithmeticRich:
              'Subtracting Row 2 winning reference log-probs ({{d57t3-M-r1c0|-24.0|User-Defined}}, {{d57t3-M-r1c1|-26.5|User-Defined}}, {{d57t3-M-r1c2|-25.0001|User-Defined}}, {{d57t3-M-r1c3|-14.2|User-Defined}}, {{d57t3-M-r1c4|-16.0|User-Defined}}) from Row 1 winning policy log-probs ({{d57t3-M-r0c0|-12.0|User-Defined}}, {{d57t3-M-r0c1|-18.5|User-Defined}}, {{d57t3-M-r0c2|-25.0|User-Defined}}, {{d57t3-M-r0c3|-15.2|User-Defined}}, {{d57t3-M-r0c4|-22.0|User-Defined}}) and scaling by {{d57t3-beta|\\beta = 0.10|User-Defined}}: | $\\hat{r}_w = 0.10[12.0,\\; 8.0,\\; 0.0,\\; -1.0,\\; -6.0] = [1.20,\\; 0.80,\\; 0.00,\\; -0.10,\\; -0.60]$. | Subtracting Row 4 losing reference log-probs ({{d57t3-M-r3c0|-18.0|User-Defined}}, {{d57t3-M-r3c1|-21.0|User-Defined}}, {{d57t3-M-r3c2|-28.0001|User-Defined}}, {{d57t3-M-r3c3|-24.5|User-Defined}}, {{d57t3-M-r3c4|-24.0001|User-Defined}}) from Row 3 losing policy log-probs ({{d57t3-M-r2c0|-30.0|User-Defined}}, {{d57t3-M-r2c1|-29.0|User-Defined}}, {{d57t3-M-r2c2|-28.0|User-Defined}}, {{d57t3-M-r2c3|-19.5|User-Defined}}, {{d57t3-M-r2c4|-14.0|User-Defined}}) and scaling by $0.10$: | $\\hat{r}_l = 0.10[-12.0,\\; -8.0,\\; 0.0,\\; 5.0,\\; 10.0] = [-1.20,\\; -0.80,\\; 0.00,\\; 0.50,\\; 1.00]$. | Implicit reward margins $u_k = \\hat{r}_w - \\hat{r}_l = [2.40,\\; 1.60,\\; 0.00,\\; -0.60,\\; -1.60]$ → {{d57t3-res-margins|u = [2.40000, 1.60000, 0.00000, -0.60000, -1.60000]|Formula-Defined}}.',
            resultId: 'd57t3-res-margins',
            resultDisplay: 'Implicit Margins u = r̂_w − r̂_l = [2.40, 1.60, 0.00, −0.60, −1.60]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd57t3-s2',
            title: 'Evaluate Bradley-Terry Preference Probabilities p_θ(y_w ≻ y_l | x) = σ(u_k)',
            formulaRich:
              '$$p_\\theta(y_{w,k} \\succ y_{l,k} \\mid x_k) = \\sigma({{d57t3-res-margins|u_k|Formula-Defined}}) = \\frac{1}{1 + \\exp(-u_k)}$$',
            arithmeticRich:
              'Applying the logistic sigmoid to {{d57t3-res-margins|u = [2.40, 1.60, 0.00, -0.60, -1.60]|Formula-Defined}}: | $p_\\theta(y_w \\succ y_l \\mid x) = [\\sigma(2.40),\\; \\sigma(1.60),\\; \\sigma(0.00),\\; \\sigma(-0.60),\\; \\sigma(-1.60)] = [0.91683,\\; 0.83202,\\; 0.50000,\\; 0.35434,\\; 0.16798]$. | Pairs 1 and 2 are already correctly ordered ($p_\\theta > 0.5$), Pair 3 is at the SFT initialization tie ($p_\\theta = 0.5$), and Pairs 4 and 5 are inverted ($p_\\theta < 0.5$) and will receive strong corrective DPO gradients → {{d57t3-res-btprobs|p_\\theta(y_w \\succ y_l) = [0.91683, 0.83202, 0.50000, 0.35434, 0.16798]|Formula-Defined}}.',
            resultId: 'd57t3-res-btprobs',
            resultDisplay: 'p_θ(y_w ≻ y_l | x) = [0.91683, 0.83202, 0.50000, 0.35434, 0.16798]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Subtracting implicit rewards cancels $Z(x)$ to give margins {{d57t3-res-margins|u = [2.40, 1.60, 0.00, -0.60, -1.60]|Formula-Defined}} and Bradley-Terry preference probabilities {{d57t3-res-btprobs|p_\\theta(y_w \\succ y_l) = [0.91683, 0.83202, 0.50000, 0.35434, 0.16798]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

log_pi_w = np.array([-12.0, -18.5, -25.0, -15.2, -22.0])
log_ref_w = np.array([-24.0, -26.5, -25.0, -14.2, -16.0])
log_pi_l = np.array([-30.0, -29.0, -28.0, -19.5, -14.0])
log_ref_l = np.array([-18.0, -21.0, -28.0, -24.5, -24.0])
beta = 0.10

r_hat_w = beta * (log_pi_w - log_ref_w)
r_hat_l = beta * (log_pi_l - log_ref_l)
u = r_hat_w - r_hat_l
p_bt = 1.0 / (1.0 + np.exp(-u))

print("r_hat_w =", np.round(r_hat_w, 5).tolist())
print("r_hat_l =", np.round(r_hat_l, 5).tolist())
print("u       =", np.round(u, 5).tolist())
print("p_bt    =", np.round(p_bt, 5).tolist())`,
      pythonExpectedOutput: `r_hat_w = [1.2, 0.8, 0.0, -0.1, -0.6]
r_hat_l = [-1.2, -0.8, 0.0, 0.5, 1.0]
u       = [2.4, 1.6, 0.0, -0.6, -1.6]
p_bt    = [0.91683, 0.83202, 0.5, 0.35434, 0.16798]`,
      recap: [
        'The Bradley-Terry model defines $p(y_w \\succ y_l \\mid x) = \\sigma(r(x, y_w) - r(x, y_l))$.',
        'Substituting $r(x, y) = \\beta \\ln(\\pi_\\theta(y \\mid x)/\\pi_{\\text{ref}}(y \\mid x)) + \\beta \\ln Z(x)$ cancels $\\beta \\ln Z(x)$ inside the pairwise difference.',
        'At initialization $\\pi_\\theta = \\pi_{\\text{ref}}$, all implicit rewards $\\hat{r}_\\theta(x, y) = 0$ and $p_\\theta(y_w \\succ y_l \\mid x) = \\sigma(0) = 0.50$.',
      ],
      traceEdges: [
        { from: 'd57t3-term-bt', to: 'd57t3-res-margins' },
        { from: 'd57t3-term-cancel', to: 'd57t3-res-margins' },
        { from: 'd57t3-term-rhat', to: 'd57t3-res-margins' },
        { from: 'd57t3-term-btpi', to: 'd57t3-res-btprobs' },
        { from: 'd57t3-res-margins', to: 'd57t3-res-btprobs' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Direct Preference Optimization (DPO) Loss & Implicit Reward Gradient Scaling
    // =========================================================================
    {
      id: 'd57t4',
      dayNumber: 57,
      topicNumber: 4,
      title: 'Direct Preference Optimization (DPO) Loss & Implicit Reward Gradient Scaling',
      subtitle:
        'Rafailov et al. (2023): Maximum-likelihood binary cross-entropy loss L_DPO and why the adaptive weighting σ(r̂_l − r̂_w) prevents policy degeneration',
      definition:
        'Taking the negative log-likelihood of the policy-parameterized Bradley-Terry preference probability $p_\\theta(y_w \\succ y_l \\mid x)$ over a dataset of human preference triples $\\mathcal{D} = \\{(x, y_w, y_l)\\}$ yields the **Direct Preference Optimization (DPO) Loss** (Rafailov et al., 2023): {{d57t4-term-dpoloss|\\mathcal{L}_{\\text{DPO}}(\\pi_\\theta; \\pi_{\\text{ref}}) = -\\mathbb{E}_{(x, y_w, y_l) \\sim \\mathcal{D}}\\!\\left[\\ln \\sigma\\!\\left(\\beta \\ln \\frac{\\pi_\\theta(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\ln \\frac{\\pi_\\theta(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)}\\right)\\right]|Formula-Defined}}. Defining the implicit reward $\\hat{r}_\\theta(x, y) = \\beta \\ln \\frac{\\pi_\\theta(y \\mid x)}{\\pi_{\\text{ref}}(y \\mid x)}$ and using $\\frac{d}{du}[-\\ln \\sigma(u)] = 1 - \\sigma(u) = \\sigma(-u)$, the exact gradient of $\\mathcal{L}_{\\text{DPO}}$ with respect to model parameters $\\theta$ is: {{d57t4-term-dpograd|\\nabla_\\theta \\mathcal{L}_{\\text{DPO}} = -\\beta\\,\\mathbb{E}_{(x, y_w, y_l)}\\!\\Big[\\underbrace{\\sigma\\big(\\hat{r}_\\theta(x, y_l) - \\hat{r}_\\theta(x, y_w)\\big)}_{\\text{implicit reward error weight } w_{\\text{DPO}}} \\Big(\\underbrace{\\nabla_\\theta \\ln \\pi_\\theta(y_w \\mid x)}_{\\text{increase } y_w \\text{ likelihood}} - \\underbrace{\\nabla_\\theta \\ln \\pi_\\theta(y_l \\mid x)}_{\\text{decrease } y_l \\text{ likelihood}}\\Big)\\Big]|Formula-Defined}}.',
      roleInML:
        'Why can’t we simply run naive unregularized likelihood difference $-(\\ln \\pi_\\theta(y_w \\mid x) - \\ln \\pi_\\theta(y_l \\mid x))$? Rafailov et al. showed that without the dynamic weighting factor {{d57t4-term-weight|w_{\\text{DPO}} = \\sigma(\\hat{r}_\\theta(x, y_l) - \\hat{r}_\\theta(x, y_w))|Formula-Defined}}, pushing $\\ln \\pi_\\theta(y_l \\mid x) \\to -\\infty$ continues with constant force even after $y_w \\succ y_l$ is satisfied, causing total language model collapse! DPO’s weight $w_{\\text{DPO}} = 1 - p_\\theta(y_w \\succ y_l)$ automatically scales gradients by how badly the implicit reward misorders the pair.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\mathbb{E}\\!\\Big[\\ln \\sigma\\big(\\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l)\\big)\\Big],\\qquad \\nabla_\\theta \\mathcal{L}_{\\text{DPO}} = -\\beta\\,\\mathbb{E}\\!\\Big[\\sigma(\\hat{r}_l - \\hat{r}_w)\\big(\\nabla_\\theta \\ln \\pi_\\theta(y_w|x) - \\nabla_\\theta \\ln \\pi_\\theta(y_l|x)\\big)\\Big]',
        clickableTerms: [
          {
            id: 'd57t4-term-dpoloss',
            latex: '\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\mathbb{E}[\\ln \\sigma(\\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l))]',
            label: 'Direct Preference Optimization Binary Cross-Entropy Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t4-term-dpograd',
            latex: '\\nabla_\\theta \\mathcal{L}_{\\text{DPO}} = -\\beta \\mathbb{E}[\\sigma(\\hat{r}_l - \\hat{r}_w)(\\nabla_\\theta \\ln \\pi_\\theta(y_w|x) - \\nabla_\\theta \\ln \\pi_\\theta(y_l|x))]',
            label: 'Exact DPO Policy Log-Likelihood Gradient',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t4-term-weight',
            latex: 'w_{\\text{DPO}} = \\sigma(\\hat{r}_\\theta(x, y_l) - \\hat{r}_\\theta(x, y_w)) = 1 - p_\\theta(y_w \\succ y_l)',
            label: 'Self-Normalizing Implicit Reward Error Weight',
            tag: 'Formula-Defined',
          },
          {
            id: 'd57t4-term-dir',
            latex: '\\nabla_\\theta \\ln \\pi_\\theta(y_w \\mid x) - \\nabla_\\theta \\ln \\pi_\\theta(y_l \\mid x)',
            label: 'Contrastive Winner-Pull / Loser-Push Score Difference',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Log-Sigmoid Derivative)**: Let $u_\\theta = \\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l)$. Since $-\\ln \\sigma(u_\\theta) = \\ln(1 + e^{-u_\\theta})$, chain rule differentiation gives $\\nabla_\\theta[-\\ln \\sigma(u_\\theta)] = -\\frac{e^{-u_\\theta}}{1 + e^{-u_\\theta}}\\nabla_\\theta u_\\theta = -\\sigma(-u_\\theta)\\nabla_\\theta u_\\theta$.',
          '**Step 2 (Reference Policy Vanishes under $\\nabla_\\theta$)**: Because $\\pi_{\\text{ref}}$ is frozen, $\\nabla_\\theta \\hat{r}_\\theta(x, y) = \\beta \\nabla_\\theta [\\ln \\pi_\\theta(y \\mid x) - \\ln \\pi_{\\text{ref}}(y \\mid x)] = \\beta \\nabla_\\theta \\ln \\pi_\\theta(y \\mid x)$, yielding {{d57t4-term-dpograd|\\nabla_\\theta \\mathcal{L}_{\\text{DPO}}|Formula-Defined}}.',
          '**Step 3 (Adaptive Margin Saturation)**: When $\\hat{r}_\\theta(x, y_w) - \\hat{r}_\\theta(x, y_l) \\gg 0$, {{d57t4-term-weight|w_{\\text{DPO}} = \\sigma(-u_\\theta) \\to 0|Formula-Defined}} turns off the gradient so $\\pi_\\theta$ stays close to $\\pi_{\\text{ref}}$.',
        ],
      },
      visual: {
        kind: 'd57t4_dpo_loss_gradient_3d',
        title: 'DPO Loss −ln σ(β Δlog-ratio) & Adaptive Gradient Weight w_DPO = σ(r̂_l − r̂_w)',
        caption:
          'Adjust β to see how the DPO loss curve and its self-regulating gradient weight w_DPO = σ(−β Δ) respond to the log-ratio margin Δ = ln(π_θ(y_w)/π_ref(y_w)) − ln(π_θ(y_l)/π_ref(y_l)).',
        is3D: false,
        controls: [
          {
            id: 'betaDpo',
            label: 'DPO KL Coefficient (β)',
            min: 0.05,
            max: 0.5,
            step: 0.05,
            defaultValue: 0.1,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Direct Preference Optimization (DPO) Training Walkthrough Across 5 Preference Pairs',
        problemStatement:
          'We trace a mini-batch of 5 human preference pairs $(x_k, y_{w,k}, y_{l,k})$ ($k=1,\\dots,5$) during DPO alignment of an LLM at $\\beta = 0.10$. Define the raw log-ratio difference $\\Delta_k = \\ln \\frac{\\pi_\\theta(y_{w,k} \\mid x_k)}{\\pi_{\\text{ref}}(y_{w,k} \\mid x_k)} - \\ln \\frac{\\pi_\\theta(y_{l,k} \\mid x_k)}{\\pi_{\\text{ref}}(y_{l,k} \\mid x_k)}$ so the implicit reward margin is $u_k = \\beta \\Delta_k$. The $4 \\times 5$ matrix $M_{\\text{dpo}}$ stores the Epoch-1 SFT-initialized log-ratio differences $\\Delta_k^{(1)}$ (Row 1), the per-pair log-prob gradient norms $\\|g_k\\|_2 = \\|\\nabla_\\theta \\ln \\pi_\\theta(y_{w,k}) - \\nabla_\\theta \\ln \\pi_\\theta(y_{l,k})\\|_2$ (Row 2), the Epoch-3 mid-training log-ratio differences $\\Delta_k^{(3)}$ (Row 3), and the Epoch-4 converged log-ratio differences $\\Delta_k^{(4)}$ (Row 4). Trace 4 epochs: (Epoch 1) initial DPO loss and gradient weights $w_{\\text{DPO}}^{(1)} = \\sigma(-\\beta \\Delta_k^{(1)})$, (Epoch 2) effective gradient magnitudes $\\beta w_{\\text{DPO}}^{(1)} \\|g_k\\|_2$, (Epoch 3) mid-training loss and reward accuracy, and (Epoch 4) converged DPO loss and damped gradient weights $w_{\\text{DPO}}^{(4)}$.',
        matrices: [
          {
            id: 'd57t4-M',
            symbol: 'M_dpo',
            label: 'Log-Ratio Margins Δ_k Across Training Epochs & Score Gradient Norms ||g_k||_2 (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Epoch-1 Initial Log-Ratio Diffs Δ_k^(1))',
              'Row 2 (Contrastive Score Gradient Norms ||g_k||_2)',
              'Row 3 (Epoch-3 Mid-Training Log-Ratio Diffs Δ_k^(3))',
              'Row 4 (Epoch-4 Converged Log-Ratio Diffs Δ_k^(4))',
            ],
            colLabels: ['Pair 1', 'Pair 2', 'Pair 3', 'Pair 4', 'Pair 5'],
            values: [
              [-15.0, -5.0, 0.0, 5.0, 15.0],
              [2.5, 2.2, 2.0, 1.8, 1.5],
              [4.0, 8.0, 12.0, 16.0, 24.0],
              [18.0, 20.0, 22.0, 25.0, 32.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd57t4-M',
          },
        ],
        givenValuesRich:
          'DPO inverse-temperature coefficient {{d57t4-beta|\\beta = 0.10|User-Defined}}.',
        steps: [
          {
            id: 'd57t4-s1',
            title: 'Compute Initial Implicit Margins u_k^(1) = β Δ_k^(1) & Initial Reward Accuracy',
            formulaRich:
              '$$u_k^{(1)} = {{d57t4-beta|\\beta|User-Defined}}\\,\\Delta_k^{(1)},\\quad \\text{Acc}^{(1)} = \\frac{1}{5}\\sum_{k=1}^5 \\mathbb{I}\\big(u_k^{(1)} > 0\\big)$$',
            arithmeticRich:
              'Multiplying Row 1 initial log-ratio differences $\\Delta_k^{(1)}$ ({{d57t4-M-r0c0|-15.0|User-Defined}}, {{d57t4-M-r0c1|-5.0|User-Defined}}, {{d57t4-M-r0c2|0.0|User-Defined}}, {{d57t4-M-r0c3|5.0|User-Defined}}, {{d57t4-M-r0c4|15.0|User-Defined}}) by {{d57t4-beta|\\beta = 0.10|User-Defined}}: | $u^{(1)} = [-1.50,\\; -0.50,\\; 0.00,\\; +0.50,\\; +1.50]$. | Only 2 of 5 pairs ($k=4, 5$) have $u_k^{(1)} > 0$ ($40.0\\%$ initial preference accuracy) → {{d57t4-res-init|u^{(1)} = [-1.50, -0.50, 0.00, 0.50, 1.50]\\; (40.0\\%\\text{ accuracy})|Formula-Defined}}.',
            resultId: 'd57t4-res-init',
            resultDisplay: 'u^(1) = [−1.50, −0.50, 0.00, 0.50, 1.50] (40.0% Initial Accuracy)',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Initial DPO Loss L_DPO^(1) & Implicit Error Gradient Weights w_DPO^(1)',
            rewrittenFormulaLatex:
              '\\mathcal{L}_{\\text{DPO}}^{(1)} = -\\frac{1}{5}\\sum_{k=1}^5 \\ln \\sigma\\big(u_k^{(1)}\\big),\\qquad w_{\\text{DPO}, k}^{(1)} = \\sigma\\big(-u_k^{(1)}\\big)',
            steps: [
              {
                id: 'd57t4-e1s1',
                title: 'Evaluate Per-Pair Losses −ln σ(u_k^(1)) & Error Weights w_DPO^(1) = σ(−u_k^(1))',
                formulaRich: '$$\\ell_k^{(1)} = -\\ln \\sigma\\big({{d57t4-res-init|u_k^{(1)}|Formula-Defined}}\\big),\\quad w_{\\text{DPO}, k}^{(1)} = \\sigma\\big(-u_k^{(1)}\\big)$$',
                arithmeticRich:
                  'Evaluating on {{d57t4-res-init|u^{(1)} = [-1.50, -0.50, 0.00, 0.50, 1.50]|Formula-Defined}}: | Per-pair DPO losses $\\ell^{(1)} = [1.70141,\\; 0.97408,\\; 0.69315,\\; 0.47408,\\; 0.20141]$, batch mean $\\mathcal{L}_{\\text{DPO}}^{(1)} = 0.80883$. | Adaptive gradient weights $w_{\\text{DPO}}^{(1)} = \\sigma(-u^{(1)}) = [0.81757,\\; 0.62246,\\; 0.50000,\\; 0.37754,\\; 0.18243]$ (misordered Pair 1 receives $4.48\\times$ stronger gradient weight than well-ordered Pair 5!) → {{d57t4-res-e1|\\mathcal{L}_{\\text{DPO}}^{(1)} = 0.80883,\\; w_{\\text{DPO}}^{(1)} = [0.81757, 0.62246, 0.50000, 0.37754, 0.18243]|Formula-Defined}}.',
                resultId: 'd57t4-res-e1',
                resultDisplay: 'L_DPO^(1) = 0.80883, w_DPO^(1) = [0.81757, 0.62246, 0.50000, 0.37754, 0.18243]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Effective Per-Pair Parameter Gradient Magnitudes β w_DPO^(1) ||g_k||_2',
            rewrittenFormulaLatex:
              '\\|\\nabla_\\theta \\ell_k^{(1)}\\|_2 = \\beta\\,w_{\\text{DPO}, k}^{(1)}\\,\\|\\nabla_\\theta \\ln \\pi_\\theta(y_{w,k}) - \\nabla_\\theta \\ln \\pi_\\theta(y_{l,k})\\|_2',
            steps: [
              {
                id: 'd57t4-e2s1',
                title: 'Compute Weighted Parameter Gradient Norms Across All 5 Pairs',
                formulaRich: '$$G_k^{(1)} = {{d57t4-beta|\\beta|User-Defined}}\\,{{d57t4-res-e1|w_{\\text{DPO}, k}^{(1)}|Formula-Defined}}\\,\\|g_k\\|_2$$',
                arithmeticRich:
                  'Multiplying {{d57t4-beta|\\beta = 0.10|User-Defined}}, {{d57t4-res-e1|w_{\\text{DPO}}^{(1)}|Formula-Defined}}, and Row 2 contrastive score gradient norms $\\|g_k\\|_2$ ({{d57t4-M-r1c0|2.5|User-Defined}}, {{d57t4-M-r1c1|2.2|User-Defined}}, {{d57t4-M-r1c2|2.0|User-Defined}}, {{d57t4-M-r1c3|1.8|User-Defined}}, {{d57t4-M-r1c4|1.5|User-Defined}}): | $G^{(1)} = [0.10(0.81757)(2.5),\\; 0.10(0.62246)(2.2),\\; 0.10(0.50000)(2.0),\\; 0.10(0.37754)(1.8),\\; 0.10(0.18243)(1.5)] = [0.20439,\\; 0.13694,\\; 0.10000,\\; 0.06796,\\; 0.02736]$ → {{d57t4-res-e2|G^{(1)} = [0.20439, 0.13694, 0.10000, 0.06796, 0.02736]|Formula-Defined}}.',
                resultId: 'd57t4-res-e2',
                resultDisplay: 'Weighted Gradient Norms G^(1) = [0.20439, 0.13694, 0.10000, 0.06796, 0.02736]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Mid-Training Log-Ratio Margins Δ_k^(3), DPO Loss L_DPO^(3) & 100% Preference Accuracy',
            rewrittenFormulaLatex:
              'u_k^{(3)} = \\beta \\Delta_k^{(3)},\\qquad \\mathcal{L}_{\\text{DPO}}^{(3)} = -\\frac{1}{5}\\sum_{k=1}^5 \\ln \\sigma\\big(u_k^{(3)}\\big)',
            steps: [
              {
                id: 'd57t4-e3s1',
                title: 'Evaluate Mid-Training Implicit Margins u_k^(3) & Batch Loss L_DPO^(3)',
                formulaRich: '$$u_k^{(3)} = {{d57t4-beta|\\beta|User-Defined}}\\,\\Delta_k^{(3)},\\quad \\mathcal{L}_{\\text{DPO}}^{(3)} = -\\frac{1}{5}\\sum_{k=1}^5 \\ln \\sigma\\big(u_k^{(3)}\\big)$$',
                arithmeticRich:
                  'After applying updates {{d57t4-res-e2|G^{(1)}|Formula-Defined}}, scaling Row 3 mid-training log-ratio differences $\\Delta_k^{(3)}$ ({{d57t4-M-r2c0|4.0|User-Defined}}, {{d57t4-M-r2c1|8.0|User-Defined}}, {{d57t4-M-r2c2|12.0|User-Defined}}, {{d57t4-M-r2c3|16.0|User-Defined}}, {{d57t4-M-r2c4|24.0|User-Defined}}) by {{d57t4-beta|\\beta = 0.10|User-Defined}}: | $u^{(3)} = [0.40,\\; 0.80,\\; 1.20,\\; 1.60,\\; 2.40] > 0$ ($100\\%$ preference accuracy!). | Per-pair losses $\\ell^{(3)} = [0.51301,\\; 0.37110,\\; 0.26328,\\; 0.18390,\\; 0.08683]$, reducing batch mean loss to $\\mathcal{L}_{\\text{DPO}}^{(3)} = {{d57t4-res-e3|0.28363|Formula-Defined}}$.',
                resultId: 'd57t4-res-e3',
                resultDisplay: 'L_DPO^(3) = 0.28363 (All Margins u^(3) > 0, 100% Accuracy)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Converged DPO Loss L_DPO^(4) & Self-Damped Gradient Weights w_DPO^(4)',
            rewrittenFormulaLatex:
              'u_k^{(4)} = \\beta \\Delta_k^{(4)},\\qquad w_{\\text{DPO}, k}^{(4)} = \\sigma\\big(-u_k^{(4)}\\big) \\ll w_{\\text{DPO}, k}^{(1)}',
            steps: [
              {
                id: 'd57t4-e4s1',
                title: 'Evaluate Converged Loss L_DPO^(4) & Verify Self-Regulating Gradient Attenuation',
                formulaRich: '$$\\mathcal{L}_{\\text{DPO}}^{(4)} = -\\frac{1}{5}\\sum_{k=1}^5 \\ln \\sigma\\big(\beta \\Delta_k^{(4)}\\big),\\quad w_{\\text{DPO}, k}^{(4)} = \\sigma\\big(-\\beta \\Delta_k^{(4)}\\big)$$',
                arithmeticRich:
                  'Improving from {{d57t4-res-e3|\\mathcal{L}_{\\text{DPO}}^{(3)} = 0.28363|Formula-Defined}}, scaling Row 4 converged log-ratio differences $\\Delta_k^{(4)}$ ({{d57t4-M-r3c0|18.0|User-Defined}}, {{d57t4-M-r3c1|20.0|User-Defined}}, {{d57t4-M-r3c2|22.0|User-Defined}}, {{d57t4-M-r3c3|25.0|User-Defined}}, {{d57t4-M-r3c4|32.0|User-Defined}}) by {{d57t4-beta|\\beta = 0.10|User-Defined}}: | $u^{(4)} = [1.80,\\; 2.00,\\; 2.20,\\; 2.50,\\; 3.20]$. | Batch loss drops to $\\mathcal{L}_{\\text{DPO}}^{(4)} = \\frac{1}{5}(0.15230 + 0.12693 + 0.10508 + 0.07889 + 0.03999) = 0.10064$, and the gradient weights self-attenuate to $w_{\\text{DPO}}^{(4)} = [0.14185,\\; 0.11920,\\; 0.09975,\\; 0.07586,\\; 0.03917]$ so the policy stops drifting from $\\pi_{\\text{ref}}$ → {{d57t4-res-e4|\\mathcal{L}_{\\text{DPO}}^{(4)} = 0.10064,\\; w_{\\text{DPO}}^{(4)} = [0.14185, 0.11920, 0.09975, 0.07586, 0.03917]|Formula-Defined}}.',
                resultId: 'd57t4-res-e4',
                resultDisplay: 'L_DPO^(4) = 0.10064, w_DPO^(4) = [0.14185, 0.11920, 0.09975, 0.07586, 0.03917]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Across the 4 epochs, DPO focuses {{d57t4-res-e1|w_{\\text{DPO}}^{(1)} = 0.81757|Formula-Defined}} gradient weight on misordered pairs, drives the batch loss from $0.80883$ down to {{d57t4-res-e4|\\mathcal{L}_{\\text{DPO}}^{(4)} = 0.10064|Formula-Defined}} with $100\\%$ preference accuracy, and automatically damps gradient weights ($w_{\\text{DPO}}^{(4)} \\le 0.142$) once margins are established.',
      },
      pythonCode: `import numpy as np

delta1 = np.array([-15.0, -5.0, 0.0, 5.0, 15.0])
g_norm = np.array([2.5, 2.2, 2.0, 1.8, 1.5])
delta3 = np.array([4.0, 8.0, 12.0, 16.0, 24.0])
delta4 = np.array([18.0, 20.0, 22.0, 25.0, 32.0])
beta = 0.10

for name, d in [("Epoch 1", delta1), ("Epoch 3", delta3), ("Epoch 4", delta4)]:
    u = beta * d
    loss = float(np.mean(np.log1p(np.exp(-u))))
    w = 1.0 / (1.0 + np.exp(u))
    print(f"{name}: L_DPO = {loss:.5f}, w_DPO = {np.round(w, 5).tolist()}")

w1 = 1.0 / (1.0 + np.exp(beta * delta1))
G1 = beta * w1 * g_norm
print("Epoch 2 G^(1) =", np.round(G1, 5).tolist())`,
      pythonExpectedOutput: `Epoch 1: L_DPO = 0.80883, w_DPO = [0.81757, 0.62246, 0.5, 0.37754, 0.18243]
Epoch 3: L_DPO = 0.28363, w_DPO = [0.40131, 0.31003, 0.23148, 0.16798, 0.08317]
Epoch 4: L_DPO = 0.10064, w_DPO = [0.14185, 0.1192, 0.09975, 0.07586, 0.03917]
Epoch 2 G^(1) = [0.20439, 0.13694, 0.1, 0.06796, 0.02736]`,
      recap: [
        'DPO optimizes $\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\mathbb{E}_{(x, y_w, y_l)}[\\ln \\sigma(\\beta \\ln \\frac{\\pi_\\theta(y_w|x)}{\\pi_{\\text{ref}}(y_w|x)} - \\beta \\ln \\frac{\\pi_\\theta(y_l|x)}{\\pi_{\\text{ref}}(y_l|x)})]$ directly on offline preference pairs.',
        'Its gradient $\\nabla_\\theta \\mathcal{L}_{\\text{DPO}}$ weights each contrastive score difference $(\\nabla_\\theta \\ln \\pi_\\theta(y_w|x) - \\nabla_\\theta \\ln \\pi_\\theta(y_l|x))$ by $w_{\\text{DPO}} = \\sigma(\\hat{r}_\\theta(x, y_l) - \\hat{r}_\\theta(x, y_w))$.',
        'This self-normalizing weight $w_{\\text{DPO}}$ prevents the catastrophic policy degeneration of unregularized likelihood subtraction.',
      ],
      traceEdges: [
        { from: 'd57t4-term-dpoloss', to: 'd57t4-res-init' },
        { from: 'd57t4-term-weight', to: 'd57t4-res-e1' },
        { from: 'd57t4-term-dpograd', to: 'd57t4-res-e2' },
        { from: 'd57t4-term-dir', to: 'd57t4-res-e2' },
        { from: 'd57t4-res-init', to: 'd57t4-res-e1' },
        { from: 'd57t4-res-e1', to: 'd57t4-res-e2' },
        { from: 'd57t4-res-e2', to: 'd57t4-res-e3' },
        { from: 'd57t4-res-e3', to: 'd57t4-res-e4' },
      ],
    },
  ],
};
