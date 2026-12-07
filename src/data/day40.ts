import type { DayModule } from '../types/notes';

export const day40Module: DayModule = {
  dayNumber: 40,
  title: 'Monte Carlo, Importance Sampling & REINFORCE',
  shortLabel: 'MC, Importance & REINFORCE',
  mlApplication: 'RLHF, PPO & GRPO Post-Training Alignment for LLMs',
  topics: [
    {
      id: 'd40t1',
      dayNumber: 40,
      topicNumber: 1,
      title: 'Monte Carlo Integration & Dimension-Free O(1/√N) Standard Error Scaling',
      subtitle: 'Beating the Exponential Curse of Dimensionality via Empirical Averages Over N Independent Draws',
      definition:
        '**Monte Carlo Integration** approximates high-dimensional expectations $I = \\mathbb{E}_{x\\sim p}[f(x)] = \\int f(x)\\,p(x)\\,dx$ via empirical sample average $\\hat{I}_N = \\frac{1}{N}\\sum_{i=1}^N f(x_i)$. By the Central Limit Theorem, estimator standard error decays as $\\text{SE}(\\hat{I}_N) = \\sigma_f / \\sqrt{N}$—completely **independent of dimension $d$**, overcoming grid quadrature’s exponential $O(K^d)$ explosion (though cutting error by $10\\times$ requires $100\\times$ more samples).',
      roleInML:
        'Underpins stochastic minibatch gradient estimation, policy rollout evaluation in RL, and Bayesian posterior predictive sampling in deep models.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{I}_N = \\frac{1}{N}\\sum_{i=1}^N f(x_i),\\qquad \\text{Var}(\\hat{I}_N) = \\frac{\\sigma_f^2}{N},\\qquad \\text{SE}(\\hat{I}_N) = \\frac{\\sigma_f}{\\sqrt{N}} \\;\\perp\\; d',
        clickableTerms: [
          { id: 'd40t1-term-mc', latex: '\\hat{I}_N = \\frac{1}{N}\\sum_{i=1}^N f(x_i)', label: 'Unbiased Monte Carlo Estimate' },
          { id: 'd40t1-term-se', latex: '\\text{SE} = s / \\sqrt{N}', label: 'Dimension-Free 1/√N Scaling' },
        ],
        explanationSteps: [
          'Evaluate $f(x_i) = e^{-x_i^2}$ across 5 draws in Row 1 of $M$ to compute {{d40t1-term-mc|Monte Carlo mean Î₅ = 0.74081|Formula-Defined}} (vs. exact integral `0.74682`).',
          'Compute sample standard deviation $s = 0.23510$ to confirm {{d40t1-term-se|100× more samples (N=5 → 500) shrinks SE exactly 10×|Formula-Defined}} from `0.10514` to `0.01051`.',
        ],
      },
      visual: {
        kind: 'd40t1_mc_scaling_3d',
        title: 'Dimension-Free O(1/√N) Monte Carlo Convergence vs. Exponential Grid Cost',
        caption:
          'Increase sample budget N to see Monte Carlo standard error decay smoothly as s/√N regardless of ambient dimension d.',
        is3D: false,
        controls: [
          { id: 'nSamples', label: 'Sample Count N', min: 5, max: 500, step: 5, defaultValue: 50 },
        ],
      },
      example: {
        scenarioTitle: 'Estimating ∫₀¹ exp(−x²) dx & Verifying 10× Error Reduction at 100× Budget',
        problemStatement:
          'Given 5 draws $x = [0.09, 0.28, 0.51, 0.72, 0.93] \\sim \\text{Uniform}(0,1)$ in Row 1 of matrix $M$ and integrand $f(x) = e^{-x^2}$ in Row 2, compute the unbiased Monte Carlo estimate $\\hat{I}_5$, sample standard deviation $s$, and compare $\\text{SE}(N=5)$ vs. $\\text{SE}(N=500)$.',
        matrices: [
          {
            id: 'd40t1-mat-M',
            symbol: 'M',
            label: 'Monte Carlo Uniform Draws, Integrand Values & Error Diagnostics M (4×5)',
            rowLabels: ['Draws x_i', 'f(x)=e^-x²', 'Squared Dev', 'Scale Ref'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [0.09, 0.28, 0.51, 0.72, 0.93],
              [0.99193, 0.92459, 0.77097, 0.59547, 0.42109],
              [0.06306, 0.03378, 0.00091, 0.02112, 0.10222],
              [0.74081, 0.23510, 0.10514, 0.01051, 0.74682],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd40t1-M',
          },
        ],
        givenValuesRich:
          'Uniform samples {{d40t1-x|x_i (Row 1)|User-Defined}} and integrand values {{d40t1-f|f(x_i) = exp(−x_i²) (Row 2)|Formula-Defined}}.',
        steps: [
          {
            id: 'd40t1-s1',
            title: 'Compute Unbiased Monte Carlo Integral Estimate Î₅',
            formulaRich: 'Average all 5 integrand evaluations $\\hat{I}_5 = \\frac{1}{5}\\sum_{i=1}^5 e^{-x_i^2}$.',
            arithmeticRich:
              'Sum = 0.99193 + 0.92459 + 0.77097 + 0.59547 + 0.42109 = 3.70405 | Î₅ = 3.70405 / 5 = 0.74081 (True integral = 0.74682, err = −0.8%).',
            resultId: 'd40t1-res-est',
            resultDisplay: 'Î₅ = 0.74081 (True = 0.74682)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd40t1-s2',
            title: 'Verify O(1/√N) Standard Error Scaling From N = 5 to N = 500',
            formulaRich: 'Compute sample std $s = \\sqrt{\\frac{1}{4}\\sum (f_i - \\hat{I}_5)^2}$ and $\\text{SE}(N) = s/\\sqrt{N}$.',
            arithmeticRich:
              's² = 0.22109 / 4 = 0.05527 → s = 0.23510 | SE(N=5) = 0.23510/√5 = 0.10514 | SE(N=500) = 0.23510/√500 = 0.01051 (Exact 10× drop for 100× samples ✓).',
            resultId: 'd40t1-res-se',
            resultDisplay: 'SE(5)=0.10514 → SE(500)=0.01051 (10×)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Empirical averaging gives {{d40t1-res-est|Î₅ = 0.74081|Formula-Defined}} with dimension-independent error {{d40t1-res-se|SE = 0.10514 → 0.01051 as N scales 100×|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([0.09, 0.28, 0.51, 0.72, 0.93])
f = np.exp(-(x ** 2))
I_hat = float(np.mean(f))
s = float(np.std(f, ddof=1))
print(f"I_hat={I_hat:.5f} | s={s:.5f} | SE(5)={s/np.sqrt(5):.5f} | SE(500)={s/np.sqrt(500):.5f}")`,
      pythonExpectedOutput: `I_hat=0.74081 | s=0.23510 | SE(5)=0.10514 | SE(500)=0.01051`,
      recap: [
        'Monte Carlo error decays strictly as $O(1/\\sqrt{N})$ independent of ambient dimension $d$, defeating the curse of dimensionality.',
        'Slow square-root convergence motivates variance reduction via Importance Sampling, control variates, and baselines.',
      ],
      traceEdges: [
        { from: 'd40t1-x', to: 'd40t1-res-est' },
        { from: 'd40t1-f', to: 'd40t1-res-est' },
        { from: 'd40t1-term-mc', to: 'd40t1-res-est' },
        { from: 'd40t1-res-est', to: 'd40t1-res-se' },
        { from: 'd40t1-term-se', to: 'd40t1-res-se' },
      ],
    },
    {
      id: 'd40t2',
      dayNumber: 40,
      topicNumber: 2,
      title: 'Importance Sampling Likelihood Ratios (p(x)/q(x)) & PPO Policy Reuse',
      subtitle: 'Reweighting Off-Policy Rollouts via r(θ) = π_θ/π_old & Clipped Surrogate Trust Regions in PPO',
      definition:
        '**Importance Sampling** evaluates an expectation under target distribution $p$ using samples already drawn from proposal $q$: $\\mathbb{E}_p[f(x)] = \\mathbb{E}_q\\big[\\frac{p(x)}{q(x)}f(x)\\big]$. In **Proximal Policy Optimization (PPO)** for RLHF, likelihood ratio $r_t(\\theta) = \\frac{\\pi_\\theta(a_t|s_t)}{\\pi_{\\text{old}}(a_t|s_t)}$ reuses expensive LLM rollouts across multiple gradient steps, while clipping $\\text{clip}(r_t, 1-\\epsilon, 1+\\epsilon)$ prevents exploding off-policy updates when $r_t$ drifts far from 1.',
      roleInML:
        'Core algorithmic mechanism behind PPO-Clip RLHF and multi-epoch policy reuse without regenerating costly trajectory batches.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathbb{E}_{\\pi_\\theta}[A] = \\mathbb{E}_{\\pi_{\\text{old}}}\\!\\left[\\frac{\\pi_\\theta(a|s)}{\\pi_{\\text{old}}(a|s)}\\,A\\right],\\qquad L^{\\text{CLIP}}(\\theta) = \\mathbb{E}\\!\\Big[\\min\\big(r_t A_t,\\; \\text{clip}(r_t, 1-\\epsilon, 1+\\epsilon)\\,A_t\\big)\\Big]',
        clickableTerms: [
          { id: 'd40t2-term-ratio', latex: 'r_t(\\theta) = \\pi_\\theta / \\pi_{\\text{old}}', label: 'Importance Likelihood Ratio' },
          { id: 'd40t2-term-clip', latex: '\\min(r_t A_t,\\;\\text{clip}(r_t, 1\\pm\\epsilon) A_t)', label: 'PPO Conservative Clipped Surrogate' },
        ],
        explanationSteps: [
          'Divide updated policy $\\pi_{\\text{new}}$ (Row 2) by rollout policy $\\pi_{\\text{old}}$ (Row 1) to get {{d40t2-term-ratio|importance ratios r_t = [1.50, 0.85, 1.52, 0.50, 1.78]|Formula-Defined}}.',
          'Apply $\\epsilon = 0.20$ trust-region bounds via {{d40t2-term-clip|PPO pessimistic min-clipping|Formula-Defined}}, capping over-optimistic surrogate `0.92262` safely down to `0.59365`.',
        ],
      },
      visual: {
        kind: 'd40t2_importance_ppo_3d',
        title: 'PPO Clipped Importance Ratio Surrogate L^CLIP(r, A) Across Positive & Negative Advantages',
        caption:
          'Vary clip threshold ε to inspect how PPO flattens incentive once r_t exceeds 1+ε for A > 0 (or drops below 1−ε for A < 0), enforcing a hard trust region.',
        is3D: false,
        controls: [
          { id: 'eps', label: 'PPO Clip Band ε', min: 0.05, max: 0.40, step: 0.05, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Off-Policy Importance Ratios & PPO-Clip Objective Across 5 LLM Rollouts',
        problemStatement:
          'Given 5 rollouts sampled from $\\pi_{\\text{old}}$ (Row 1), updated probabilities $\\pi_{\\text{new}}$ (Row 2), and estimated advantages $A_t$ (Row 3) stored in $4 \\times 5$ table $M$, compute importance ratios $r_t = \\pi_{\\text{new}}/\\pi_{\\text{old}}$, unclipped surrogate $\\frac{1}{5}\\sum r_t A_t$, and clipped PPO surrogate at $\\epsilon = 0.20$.',
        matrices: [
          {
            id: 'd40t2-mat-M',
            symbol: 'M',
            label: 'Off-Policy Rollout Probabilities, Advantages & Importance Ratios M (4×5)',
            rowLabels: ['π_old', 'π_new', 'Adv A_t', 'Ratio r_t'],
            colLabels: ['τ₁', 'τ₂', 'τ₃', 'τ₄', 'τ₅'],
            values: [
              [0.18, 0.34, 0.25, 0.14, 0.09],
              [0.27, 0.29, 0.38, 0.07, 0.16],
              [1.40, -0.60, 1.80, -1.20, 0.50],
              [1.5000, 0.8529, 1.5200, 0.5001, 1.7778],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd40t2-M',
          },
        ],
        givenValuesRich:
          'Rollout proposal {{d40t2-old|π_old (Row 1)|User-Defined}}, target {{d40t2-new|π_new (Row 2)|User-Defined}}, advantages {{d40t2-adv|A_t (Row 3)|User-Defined}}, clip {{d40t2-eps|ε = 0.20 → [0.80, 1.20]|User-Defined}}.',
        steps: [
          {
            id: 'd40t2-s1',
            title: 'Compute Importance Ratios r_t & Unclipped Off-Policy Surrogate',
            formulaRich: 'Evaluate $r_t = \\pi_{\\text{new}} / \\pi_{\\text{old}}$ and raw $r_t A_t$.',
            arithmeticRich:
              'r_t = [1.5000, 0.8529, 1.5200, 0.5000, 1.7778] | r_t A_t = [2.10000, −0.51176, 2.73600, −0.60000, 0.88889] | Mean Unclipped = +0.92262.',
            resultId: 'd40t2-res-raw',
            resultDisplay: 'Unclipped Mean = +0.92262',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd40t2-s2',
            title: 'Apply Pessimistic PPO Clipping min(r_t A_t, clip(r_t, 0.8, 1.2) A_t)',
            formulaRich: 'Clip ratios into $[0.80, 1.20]$ and take the conservative lower bound per rollout.',
            arithmeticRich:
              'clip(r_t) = [1.20, 0.8529, 1.20, 0.80, 1.20] | min(r_t A_t, clip·A_t) = [1.68000, −0.51176, 2.16000, −0.96000, 0.60000] | Mean L^CLIP = +0.59365 (Blocks unsafe jump on τ₁, τ₃, τ₅ ✓).',
            resultId: 'd40t2-res-ppo',
            resultDisplay: 'L^CLIP = +0.59365 (Safe Bound ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Importance reweighting gives {{d40t2-res-raw|unclipped surrogate +0.92262|Formula-Defined}}, which PPO pessimistically tames to {{d40t2-res-ppo|+0.59365|Formula-Defined}} so off-policy variance cannot destabilize alignment.',
      },
      pythonCode: `import numpy as np

pi_old = np.array([0.18, 0.34, 0.25, 0.14, 0.09])
pi_new = np.array([0.27, 0.29, 0.38, 0.07, 0.16])
adv = np.array([1.40, -0.60, 1.80, -1.20, 0.50])
r = pi_new / pi_old
unclipped = r * adv
clipped = np.clip(r, 0.80, 1.20) * adv
ppo_obj = np.minimum(unclipped, clipped)
print(f"Unclipped={np.mean(unclipped):.5f} | PPO L_CLIP={np.mean(ppo_obj):.5f}")`,
      pythonExpectedOutput: `Unclipped=0.92262 | PPO L_CLIP=0.59365`,
      recap: [
        'Importance sampling ratio $r_t = \\pi_\\theta / \\pi_{\\text{old}}$ enables unbiased reuse of off-policy rollouts across multiple gradient steps.',
        'PPO clips $r_t$ to $[1-\\epsilon, 1+\\epsilon]$ inside a pessimistic minimum so extreme ratios cannot trigger destructive policy collapse.',
      ],
      traceEdges: [
        { from: 'd40t2-old', to: 'd40t2-res-raw' },
        { from: 'd40t2-new', to: 'd40t2-res-raw' },
        { from: 'd40t2-adv', to: 'd40t2-res-raw' },
        { from: 'd40t2-term-ratio', to: 'd40t2-res-raw' },
        { from: 'd40t2-eps', to: 'd40t2-res-ppo' },
        { from: 'd40t2-res-raw', to: 'd40t2-res-ppo' },
        { from: 'd40t2-term-clip', to: 'd40t2-res-ppo' },
      ],
    },
    {
      id: 'd40t3',
      dayNumber: 40,
      topicNumber: 3,
      title: 'REINFORCE / Log-Derivative Policy Gradient Theorem for Discrete Text Tokens',
      subtitle: 'Why Discrete Token Sampling Cannot Use Reparameterization & How ∇_θ J = E[R·∇_θ ln π_θ(a)] Works',
      definition:
        'Autoregressive LLMs generate **discrete text tokens** $a \\sim \\text{Categorical}(\\pi_\\theta)$ evaluated by non-differentiable verifiers (unit tests, math graders, reward models). Because discrete `argmax`/categorical indices have zero pathwise derivative, **REINFORCE (Policy Gradient Theorem)** uses $\\nabla_\\theta \\pi_\\theta(a) = \\pi_\\theta(a)\\nabla_\\theta \\ln \\pi_\\theta(a)$ to compute exact unbiased ascent gradients: $\\nabla_\\theta J(\\theta) = \\mathbb{E}_{a\\sim\\pi_\\theta}\\big[(R(a) - b)\\,\\nabla_\\theta \\ln \\pi_\\theta(a)\\big]$.',
      roleInML:
        'Foundation of every reinforcement-learning post-training algorithm for LLMs (RLHF, RLOO, PPO, GRPO) where rewards come from external verifiers.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_\\theta J(\\theta) = \\mathbb{E}_{a\\sim\\pi_\\theta}\\!\\Big[(R(a) - b)\\,\\nabla_\\theta \\ln \\pi_\\theta(a)\\Big],\\qquad \\frac{\\partial \\ln \\pi_\\theta(a^*)}{\\partial z_k} = \\mathbb{1}_{k=a^*} - \\pi_k',
        clickableTerms: [
          { id: 'd40t3-term-pg', latex: '(R(a^*) - b)(\\mathbf{e}_{a^*} - \\pi)', label: 'Softmax Token Score Gradient' },
          { id: 'd40t3-term-ex', latex: '\\mathbb{E}[\\nabla_z J]_k = \\pi_k(R_k - \\mathbb{E}[R])', label: 'Exact Expected Policy Gradient' },
        ],
        explanationSteps: [
          'Convert 5-token logits $z$ (Row 1) into softmax policy $\\pi$ (Row 2) with expected reward $J = \\sum \\pi_k R_k = 0.80595$.',
          'Evaluate {{d40t3-term-pg|REINFORCE score gradient for sampled high-reward token t₂ (R=1.80)|Formula-Defined}} and compare against {{d40t3-term-ex|exact expectation gradient π_k(R_k − J)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd40t3_reinforce_tokens_3d',
        title: 'Discrete Softmax Token Policy Gradient: Pushing Up Positive-Advantage Logits',
        caption:
          'Adjust reward baseline b to inspect how REINFORCE pushes up the sampled token logit z₂ when R(t₂) > b and suppresses competing token logits proportionally to π_k.',
        is3D: false,
        controls: [
          { id: 'baseline', label: 'Reward Baseline b', min: -0.50, max: 1.50, step: 0.10, defaultValue: 0.36 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Log-Derivative Token Logit Gradient for a 5-Token Discrete LLM Vocabulary',
        problemStatement:
          'An LLM policy outputs logits $z = [0.4, 1.1, 0.2, -0.3, 0.8]$ (Row 1) over 5 candidate tokens with verifier rewards $R = [0.2, 1.8, -0.4, -0.9, 1.1]$ (Row 3) in matrix $M$. Compute softmax policy $\\pi$, expected reward $J(\\theta)$, baseline-centered REINFORCE gradient when token $t_2$ ($R=1.8$) is sampled ($b = \\bar{R} = 0.36$), and exact expected gradient $\\nabla_z J$.',
        matrices: [
          {
            id: 'd40t3-mat-M',
            symbol: 'M',
            label: 'Discrete Token Logits, Softmax Policy, Verifier Rewards & Exact Gradients M (4×5)',
            rowLabels: ['Logits z', 'Policy π', 'Reward R', 'Exact ∇J'],
            colLabels: ['t₁', 't₂', 't₃', 't₄', 't₅'],
            values: [
              [0.40, 1.10, 0.20, -0.30, 0.80],
              [0.17179, 0.34595, 0.14065, 0.08531, 0.25629],
              [0.201, 1.80, -0.40, -0.90, 1.101],
              [-0.10410, 0.34389, -0.16962, -0.14554, 0.07536],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd40t3-M',
          },
        ],
        givenValuesRich:
          'Policy logits {{d40t3-z|z (Row 1)|User-Defined}} and verifier rewards {{d40t3-r|R = [0.2, 1.8, −0.4, −0.9, 1.1]|User-Defined}}; baseline {{d40t3-b|b = 0.36|Formula-Defined}}.',
        steps: [
          {
            id: 'd40t3-s1',
            title: 'Compute Softmax Policy π & Expected Verifier Return J = E_π[R]',
            formulaRich: 'Evaluate $\\pi_k = e^{z_k}/\\sum_j e^{z_j}$ and $J = \\sum_k \\pi_k R_k$.',
            arithmeticRich:
              'π = [0.17179, 0.34595, 0.14065, 0.08531, 0.25629] | J = E_π[R] = 0.80595 | Sampled reward for t₂ exceeds baseline: R(t₂) − b = 1.80 − 0.36 = +1.44.',
            resultId: 'd40t3-res-pi',
            resultDisplay: 'E_π[R] = 0.80595 | R(t₂)−b = +1.44',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd40t3-s2',
            title: 'Evaluate Single-Rollout REINFORCE Logit Gradient vs. Exact Expectation',
            formulaRich: 'Apply $g = (R(t_2) - b)(\\mathbf{e}_2 - \\pi)$ and verify exact $\\nabla_z J = \\pi \\odot (R - J)$.',
            arithmeticRich:
              'REINFORCE(t₂): 1.44×(e₂ − π) = [−0.24738, +0.94183, −0.20254, −0.12285, −0.36905] (Boosts winning token t₂ ✓) | Exact ∇J = [−0.10410, +0.34389, −0.16962, −0.14554, +0.07536].',
            resultId: 'd40t3-res-grad',
            resultDisplay: 'g(t₂)=+0.94183 | Exact ∇J₂=+0.34389',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Log-derivative scoring turns discrete reward $R(t_2) = 1.80$ over {{d40t3-res-pi|expected baseline 0.80595|Formula-Defined}} into clean logit updates {{d40t3-res-grad|g(t₂) = +0.94183|Formula-Defined}} without differentiating the reward model.',
      },
      pythonCode: `import numpy as np

z = np.array([0.4, 1.1, 0.2, -0.3, 0.8])
R = np.array([0.2, 1.8, -0.4, -0.9, 1.1])
pi = np.exp(z - z.max()) / np.sum(np.exp(z - z.max()))
J = float(np.dot(pi, R))
b = float(np.mean(R))
e2 = np.array([0.0, 1.0, 0.0, 0.0, 0.0])
g_reinforce = (R[1] - b) * (e2 - pi)
g_exact = pi * (R - J)
print(f"E[R]={J:.5f} | REINFORCE g={np.round(g_reinforce, 5).tolist()}")
print(f"Exact dJ/dz={np.round(g_exact, 5).tolist()}")`,
      pythonExpectedOutput: `E[R]=0.80595 | REINFORCE g=[-0.24738, 0.94183, -0.20254, -0.12285, -0.36905]
Exact dJ/dz=[-0.1041, 0.34389, -0.16962, -0.14554, 0.07536]`,
      recap: [
        'Discrete token generation cannot backprop through `argmax`, so LLMs rely on the log-derivative identity $\\nabla \\ln \\pi_\\theta(a) = \\mathbf{e}_a - \\pi$.',
        'Subtracting any action-independent baseline $b$ leaves the policy gradient strictly unbiased because $\\mathbb{E}[b\\,\\nabla\\ln\\pi] = b\\nabla(1) = 0$.',
      ],
      traceEdges: [
        { from: 'd40t3-z', to: 'd40t3-res-pi' },
        { from: 'd40t3-r', to: 'd40t3-res-pi' },
        { from: 'd40t3-b', to: 'd40t3-res-grad' },
        { from: 'd40t3-res-pi', to: 'd40t3-res-grad' },
        { from: 'd40t3-term-pg', to: 'd40t3-res-grad' },
        { from: 'd40t3-term-ex', to: 'd40t3-res-grad' },
      ],
    },
    {
      id: 'd40t4',
      dayNumber: 40,
      topicNumber: 4,
      title: 'Baseline Subtraction, Leave-One-Out (RLOO) & GRPO in Modern LLM Reasoning Alignment',
      subtitle: 'Eliminating Critic Memory Overhead via Group-Relative Advantage Normalization Across G Rollouts Over 4 Epochs',
      definition:
        'Standard PPO requires training a massive neural Value/Critic network (doubling GPU memory for 70B+ LLMs). Modern reasoning post-training (**RLOO** and DeepSeek’s **GRPO — Group Relative Policy Optimization**) samples $G$ completions $\\{o_1,\\dots,o_G\\}$ for the same prompt and computes zero-critic **group-normalized advantages**: $A_i = \\frac{R_i - \\text{mean}(R)}{\\text{std}(R)}$ (or leave-one-out baseline $b_{-i} = \\frac{1}{G-1}\\sum_{j\\ne i} R_j$), steadily shifting probability mass toward verified winning chains of thought.',
      roleInML:
        'Core post-training alignment engine behind modern open-weights reasoning models (DeepSeek-R1 / GRPO & Cohere RLOO), slashing critic VRAM by ~50%.',
      mathWorking: {
        mainFormulaLatex:
          'A_i^{\\text{GRPO}} = \\frac{R_i - \\mu_G}{\\sigma_G},\\qquad \\mu_G = \\frac{1}{G}\\sum_{j=1}^G R_j,\\qquad z^{(t+1)} = z^{(t)} + \\eta\\,\\pi^{(t)} \\odot \\big(A - \\mathbb{E}_{\\pi^{(t)}}[A]\\big)',
        clickableTerms: [
          { id: 'd40t4-term-grpo', latex: 'A_i = (R_i - \\mu_G)/\\sigma_G', label: 'Zero-Critic Group Relative Advantage' },
          { id: 'd40t4-term-upd', latex: 'z \\leftarrow z + \\eta\\,\\nabla_z \\mathbb{E}_\\pi[A]', label: 'GRPO Policy Ascent Update' },
        ],
        explanationSteps: [
          'Standardize 5 rollout verifier rewards $R = [0.15, 0.92, 0.38, 0.96, 0.24]$ using {{d40t4-term-grpo|GRPO z-score advantages A_i|Formula-Defined}} (no critic network required!).',
          'Apply 4 epochs of {{d40t4-term-upd|GRPO policy gradient ascent (η=0.45)|Formula-Defined}} lifting expected reasoning reward from `0.48206` to `0.60332` (+25.2%).',
        ],
      },
      visual: {
        kind: 'd40t4_grpo_alignment_3d',
        title: 'GRPO 4-Epoch Reasoning Rollout Reweighting: Mass Concentrating on Verified Solutions (o₂, o₄)',
        caption:
          'Adjust ascent learning rate η to watch GRPO concentrate policy probability onto high-reward completions o₂ (0.92) & o₄ (0.96) while suppressing low-reward paths.',
        is3D: false,
        controls: [
          { id: 'eta', label: 'GRPO Ascent LR η', min: 0.15, max: 0.85, step: 0.05, defaultValue: 0.45 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Zero-Critic GRPO Reasoning Alignment Over G = 5 Prompt Completions',
        problemStatement:
          'For a math reasoning prompt, sample $G = 5$ completions with verifier scores $R = [0.15, 0.92, 0.38, 0.96, 0.24]$ (Row 1) and initial policy logits $z_0 = [0.10, -0.20, 0.05, -0.15, 0.20]$ (Row 3) in matrix $M$. Compute group mean $\\mu_G$, std $\\sigma_G$, GRPO advantages $A_i$, and perform 4 policy gradient ascent steps at $\\eta = 0.45$.',
        matrices: [
          {
            id: 'd40t4-mat-M',
            symbol: 'M',
            label: 'GRPO Rollout Rewards, Normalized Advantages & Policy Logits M (4×5)',
            rowLabels: ['Reward R', 'GRPO A_i', 'Init z₀', 'Init π₀'],
            colLabels: ['o₁', 'o₂', 'o₃', 'o₄', 'o₅'],
            values: [
              [0.15, 0.92, 0.38, 0.96, 0.24],
              [-1.10810, 1.13726, -0.43741, 1.25391, -0.84566],
              [0.10, -0.20, 0.05, -0.15, 0.20],
              [0.2185, 0.1619, 0.2079, 0.1702, 0.2415],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd40t4-M',
          },
        ],
        givenValuesRich:
          'Rollout verifier rewards {{d40t4-r|R (Row 1)|User-Defined}}; initial logits {{d40t4-z0|z₀ (Row 3)|User-Defined}}; ascent rate {{d40t4-eta|η = 0.45|User-Defined}}.',
        steps: [
          {
            id: 'd40t4-s1',
            title: 'Compute Group Mean, Std, GRPO Advantages A_i & Baseline Return E[R]',
            formulaRich: 'Evaluate $\\mu_G = \\bar{R}$, $\\sigma_G = \\text{std}(R)$, $A_i = (R_i - \\mu_G)/\\sigma_G$, and $\\mathbb{E}_{\\pi_0}[R]$.',
            arithmeticRich:
              'μ_G = 0.53000, σ_G = 0.34293 | A = [−1.10810, +1.13726, −0.43741, +1.25391, −0.84566] | Epoch 0 E[R] = 0.48206 (winning o₂+o₄ share = 33.21%).',
            resultId: 'd40t4-res-init',
            resultDisplay: 'E₀[R]=0.48206 | Win Mass=33.21%',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Positive Advantages Lift Correct Reasoning Rollouts o₂ & o₄ Immediately',
            rewrittenFormulaLatex: 'z_1 = z_0 + 0.45\\,\\pi_0\\odot(A - \\mathbb{E}_{\\pi_0}[A]),\\quad \\mathbb{E}_{\\pi_1}[R] = 0.50986',
            steps: [
              {
                id: 'd40t4-e1',
                title: 'GRPO Ascent Step 1',
                formulaRich: 'Shift probability upward on $o_2$ (+1.137) and $o_4$ (+1.254).',
                arithmeticRich:
                  'π₁ = [0.2004, 0.1792, 0.2039, 0.1910, 0.2256] | E₁[R] = 0.50986 (+5.8%) | Winning o₂+o₄ share climbs to 37.02%.',
                resultId: 'd40t4-res-e1',
                resultDisplay: 'E₁[R]=0.50986 | Win Mass=37.02%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Expected Return Surpasses Group Mean Baseline 0.530',
            rewrittenFormulaLatex: '\\mathbb{E}_{\\pi_2}[R] = 0.53969,\\quad \\pi_2(o_4) = 0.2141',
            steps: [
              {
                id: 'd40t4-e2',
                title: 'GRPO Ascent Step 2',
                formulaRich: 'Observe best completion $o_4$ overtake wrong completions as top mode.',
                arithmeticRich:
                  'π₂ = [0.1825, 0.1976, 0.1972, 0.2141, 0.2086] | E₂[R] = 0.53969 | Winning o₂+o₄ mass = 41.17%.',
                resultId: 'd40t4-res-e2',
                resultDisplay: 'E₂[R]=0.53969 | Win Mass=41.17%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Wrong Paths o₁ & o₅ Decay Rapidly Under Negative Standardized Advantage',
            rewrittenFormulaLatex: '\\mathbb{E}_{\\pi_3}[R] = 0.57109,\\quad \\pi_3(o_2)+\\pi_3(o_4) = 45.60\\%',
            steps: [
              {
                id: 'd40t4-e3',
                title: 'GRPO Ascent Step 3',
                formulaRich: 'Suppress lowest-score completions $o_1$ (0.15) and $o_5$ (0.24).',
                arithmeticRich:
                  'π₃ = [0.1652, 0.2167, 0.1880, 0.2393, 0.1909] | E₃[R] = 0.57109 | Winning o₂+o₄ mass = 45.60%.',
                resultId: 'd40t4-res-e3',
                resultDisplay: 'E₃[R]=0.57109 | Win Mass=45.60%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Verified Reasoning Completions Dominate Over 50% of Policy Probability',
            rewrittenFormulaLatex: '\\mathbb{E}_{\\pi_4}[R] = 0.60332 \\;(+25.2\\%),\\quad \\pi_4(o_2)+\\pi_4(o_4) = 50.19\\%',
            steps: [
              {
                id: 'd40t4-e4',
                title: 'GRPO Ascent Step 4',
                formulaRich: 'Confirm monotone zero-critic alignment gain across all 4 epochs.',
                arithmeticRich:
                  'π₄ = [0.1485, 0.2356, 0.1766, 0.2663, 0.1730] | E₄[R] = 0.60332 (+25.2%) | Winning o₂+o₄ share = 50.19% (Zero value network needed ✓).',
                resultId: 'd40t4-res-e4',
                resultDisplay: 'E₄[R]=0.60332 | Win Mass=50.19%',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Zero-critic group normalization lifts expected reasoning accuracy monotonically from {{d40t4-res-init|0.48206 (33.2% winners)|Formula-Defined}} up to {{d40t4-res-e4|0.60332 (50.2% verified winners)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

R = np.array([0.15, 0.92, 0.38, 0.96, 0.24])
A = (R - np.mean(R)) / np.std(R)
z = np.array([0.10, -0.20, 0.05, -0.15, 0.20])
eta = 0.45
for ep in range(5):
    pi = np.exp(z - z.max()) / np.sum(np.exp(z - z.max()))
    exp_r = float(np.dot(pi, R))
    print(f"Ep {ep}: E[R]={exp_r:.5f} | pi(o2+o4)={pi[1]+pi[3]:.4f}")
    z = z + eta * pi * (A - float(np.dot(pi, A)))`,
      pythonExpectedOutput: `Ep 0: E[R]=0.48206 | pi(o2+o4)=0.3321
Ep 1: E[R]=0.50986 | pi(o2+o4)=0.3702
Ep 2: E[R]=0.53969 | pi(o2+o4)=0.4117
Ep 3: E[R]=0.57109 | pi(o2+o4)=0.4560
Ep 4: E[R]=0.60332 | pi(o2+o4)=0.5019`,
      recap: [
        'GRPO and RLOO replace PPO’s expensive learned Critic network with empirical group baselines computed across $G$ parallel rollouts of the same prompt.',
        'Standardizing rewards $A_i = (R_i - \\mu_G)/\\sigma_G$ keeps policy gradient scales stable across easy and hard prompts alike.',
      ],
      traceEdges: [
        { from: 'd40t4-r', to: 'd40t4-res-init' },
        { from: 'd40t4-z0', to: 'd40t4-res-init' },
        { from: 'd40t4-eta', to: 'd40t4-res-e1' },
        { from: 'd40t4-term-grpo', to: 'd40t4-res-init' },
        { from: 'd40t4-term-upd', to: 'd40t4-res-e1' },
        { from: 'd40t4-res-init', to: 'd40t4-res-e1' },
        { from: 'd40t4-res-e1', to: 'd40t4-res-e2' },
        { from: 'd40t4-res-e2', to: 'd40t4-res-e3' },
        { from: 'd40t4-res-e3', to: 'd40t4-res-e4' },
      ],
    },
  ],
};
