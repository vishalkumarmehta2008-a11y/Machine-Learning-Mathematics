import { DayModule } from '../types/notes';

export const day55Module: DayModule = {
  dayNumber: 55,
  title: 'Classifier-Free Guidance (CFG) Score Math',
  shortLabel: 'Day 55 · CFG Score Math',
  mlApplication: 'Controlling Prompt Adherence in Text-to-Image & Video Diffusion',
  topics: [
    // =========================================================================
    // TOPIC 1: Bayes' Rule Decomposition of Conditional Score: ∇ log p(x|c) = ∇ log p(x) + ∇ log p(c|x)
    // =========================================================================
    {
      id: 'd55t1',
      dayNumber: 55,
      topicNumber: 1,
      title: "Bayes' Rule Decomposition of Conditional Score: ∇ log p(x|c) = ∇ log p(x) + ∇ log p(c|x)",
      subtitle:
        'Decomposing the conditional Stein score into the unconditional prior score plus the likelihood score while canceling the intractable marginal p(c)',
      definition:
        "To steer a generative diffusion model toward a text prompt or class label $c$ (e.g., *\"an astronaut riding a horse\"*), we need the **conditional Stein score** $\\nabla_{x_t} \\ln p_t(x_t \\mid c)$ at every noise level $t$. By **Bayes' Rule**, the conditional density satisfies $p_t(x_t \\mid c) = \\frac{p_t(x_t)\\,p_t(c \\mid x_t)}{p(c)}$. Taking the natural logarithm yields $\\ln p_t(x_t \\mid c) = \\ln p_t(x_t) + \\ln p_t(c \\mid x_t) - \\ln p(c)$. Because the prior prompt probability $p(c)$ has zero dependence on the noisy latent $x_t$ ({{d55t1-term-zero|\\nabla_{x_t} \\ln p(c) = 0|Formula-Defined}}), differentiating with respect to $x_t$ produces the exact **Conditional Score Decomposition**: {{d55t1-term-bayes|\\nabla_{x_t} \\ln p_t(x_t \\mid c) = \\nabla_{x_t} \\ln p_t(x_t) + \\nabla_{x_t} \\ln p_t(c \\mid x_t)|Formula-Defined}}, where {{d55t1-term-uncond|s_{\\text{uncond}}(x_t) = \\nabla_{x_t} \\ln p_t(x_t)|Formula-Defined}} is the unconditional score and {{d55t1-term-lik|s_{\\text{lik}}(x_t, c) = \\nabla_{x_t} \\ln p_t(c \\mid x_t)|Formula-Defined}} is the conditional likelihood gradient.",
      roleInML:
        'This Bayes decomposition is the mathematical foundation of all guided diffusion (Dhariwal & Nichol, 2021; Ho & Salimans, 2022). Furthermore, amplifying the likelihood term by a guidance weight $\\gamma > 1$ corresponds to sampling from the temperature-sharpened pseudo-posterior $\\tilde{p}_t(x_t \\mid c) \\propto p_t(x_t)\\,p_t(c \\mid x_t)^\\gamma$, concentrating probability mass onto samples that unmistakably exhibit prompt $c$.',
      mathWorking: {
        mainFormulaLatex:
          'p_t(x_t \\mid c) = \\frac{p_t(x_t)\\,p_t(c \\mid x_t)}{p(c)} \\implies \\nabla_{x_t} \\ln p_t(x_t \\mid c) = \\nabla_{x_t} \\ln p_t(x_t) + \\nabla_{x_t} \\ln p_t(c \\mid x_t)',
        clickableTerms: [
          {
            id: 'd55t1-term-bayes',
            latex: '\\nabla_{x_t} \\ln p_t(x_t \\mid c) = \\nabla_{x_t} \\ln p_t(x_t) + \\nabla_{x_t} \\ln p_t(c \\mid x_t)',
            label: "Bayes' Rule Conditional Score Identity",
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t1-term-uncond',
            latex: '\\nabla_{x_t} \\ln p_t(x_t)',
            label: 'Unconditional Prior Score Field',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t1-term-lik',
            latex: '\\nabla_{x_t} \\ln p_t(c \\mid x_t)',
            label: 'Prompt / Class Likelihood Score Shift',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t1-term-zero',
            latex: '\\nabla_{x_t} \\ln p(c) = 0',
            label: 'Vanishing Prompt-Evidence Gradient',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          "**Step 1 (Log-Bayes Expansion)**: Writing $p_t(x_t \\mid c) = p_t(x_t)p_t(c \\mid x_t) / p(c)$ and taking $\\ln(\\cdot)$ separates the product into a sum: $\\ln p_t(x_t \\mid c) = \\ln p_t(x_t) + \\ln p_t(c \\mid x_t) - \\ln p(c)$.",
          "**Step 2 (Eliminating the Prompt Evidence $p(c)$)**: Because $p(c)$ is constant with respect to the image latent $x_t$, {{d55t1-term-zero|\\nabla_{x_t} \\ln p(c) = 0|Formula-Defined}}, leaving {{d55t1-term-bayes|\\nabla_{x_t} \\ln p_t(x_t \\mid c) = \\nabla_{x_t} \\ln p_t(x_t) + \\nabla_{x_t} \\ln p_t(c \\mid x_t)|Formula-Defined}}.",
          "**Step 3 (Implicit Classifier Gradient)**: Rearranging the identity isolates the classifier gradient purely in terms of generative scores: {{d55t1-term-lik|\\nabla_{x_t} \\ln p_t(c \\mid x_t) = \\nabla_{x_t} \\ln p_t(x_t \\mid c) - \\nabla_{x_t} \\ln p_t(x_t)|Formula-Defined}}.",
        ],
      },
      visual: {
        kind: 'd55t1_bayes_cond_score_3d',
        title: "Bayes' Rule Vector Addition: ∇ log p(x|c) = ∇ log p(x) + ∇ log p(c|x)",
        caption:
          'Adjust the likelihood sharpness γ to see how adding γ ∇_x log p(c|x) to the unconditional score field ∇_x log p(x) shifts the basin of attraction toward the conditional mode.',
        is3D: false,
        controls: [
          {
            id: 'gammaLik',
            label: 'Likelihood Score Multiplier (γ)',
            min: 0.0,
            max: 4.0,
            step: 0.25,
            defaultValue: 1.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Decomposing & Reconstructing a 5D Conditional Score Vector via Bayes’ Rule',
        problemStatement:
          'At diffusion timestep $t = 400$, a 5D latent state $x_t$ is evaluated under prompt condition $c$ with prior prompt probability $\\ln p(c) = -3.45$. The $4 \\times 5$ matrix $M_{\\text{bayes}}$ stores the noisy latent coordinates $x_t$ (Row 1), the unconditional Stein score $s_{\\text{uncond}}(x_t) = \\nabla_{x_t} \\ln p_t(x_t)$ (Row 2), the prompt likelihood gradient $s_{\\text{lik}}(x_t, c) = \\nabla_{x_t} \\ln p_t(c \\mid x_t)$ (Row 3), and the conditional target mode $\\mu_c$ (Row 4). Compute the exact Bayes conditional score $s_{\\text{cond}}(x_t, c) = \\nabla_{x_t} \\ln p_t(x_t \\mid c)$ and the temperature-amplified score $\\tilde{s}_{\\gamma}(x_t, c) = s_{\\text{uncond}}(x_t) + \\gamma\\,s_{\\text{lik}}(x_t, c)$ at $\\gamma = 2.50$.',
        matrices: [
          {
            id: 'd55t1-M',
            symbol: 'M_bayes',
            label: '5D Noisy State x_t, Unconditional Score, Likelihood Score & Conditional Mode μ_c (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Noisy Latent State x_t)',
              'Row 2 (Unconditional Score ∇ ln p(x_t))',
              'Row 3 (Likelihood Score ∇ ln p(c | x_t))',
              'Row 4 (Prompt Target Mode μ_c)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [0.45, -0.75, 0.35, -0.55, 0.65],
              [-0.9, 1.5, -0.7, 1.1, -1.3],
              [1.2, -0.8, 1.6, -0.4, 1.0],
              [1.85, -1.35, 2.15, -0.85, 1.45],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd55t1-M',
          },
        ],
        givenValuesRich:
          'Prompt log-prior {{d55t1-lnpc|\\ln p(c) = -3.45|Constant}} ($\\nabla_{x_t}\\ln p(c) = 0$) and likelihood amplification scale {{d55t1-gamma|\\gamma = 2.50|User-Defined}}.',
        steps: [
          {
            id: 'd55t1-s1',
            title: "Evaluate Exact Conditional Score ∇_x ln p(x_t | c) = ∇_x ln p(x_t) + ∇_x ln p(c | x_t)",
            formulaRich:
              '$$s_{\\text{cond}}(x_t, c) = \\nabla_{x_t} \\ln p_t(x_t) + \\nabla_{x_t} \\ln p_t(c \\mid x_t) - \\nabla_{x_t}({{d55t1-lnpc|\\ln p(c)|Constant}})$$',
            arithmeticRich:
              'At state Row 1 ({{d55t1-M-r0c0|0.45|User-Defined}}, {{d55t1-M-r0c1|-0.75|User-Defined}}, {{d55t1-M-r0c2|0.35|User-Defined}}, {{d55t1-M-r0c3|-0.55|User-Defined}}, {{d55t1-M-r0c4|0.65|User-Defined}}) with $\\nabla_{x_t}({{d55t1-lnpc|-3.45|Constant}}) = 0$, adding Row 2 unconditional score ({{d55t1-M-r1c0|-0.9|User-Defined}}, {{d55t1-M-r1c1|1.5|User-Defined}}, {{d55t1-M-r1c2|-0.7|User-Defined}}, {{d55t1-M-r1c3|1.1|User-Defined}}, {{d55t1-M-r1c4|-1.3|User-Defined}}) and Row 3 likelihood score ({{d55t1-M-r2c0|1.2|User-Defined}}, {{d55t1-M-r2c1|-0.8|User-Defined}}, {{d55t1-M-r2c2|1.6|User-Defined}}, {{d55t1-M-r2c3|-0.4|User-Defined}}, {{d55t1-M-r2c4|1.0|User-Defined}}): | $s_{\\text{cond}} = [-0.90+1.20,\\; 1.50-0.80,\\; -0.70+1.60,\\; 1.10-0.40,\\; -1.30+1.00] = {{d55t1-res-scond|[0.30000, 0.70000, 0.90000, 0.70000, -0.30000]|Formula-Defined}}$.',
            resultId: 'd55t1-res-scond',
            resultDisplay: 's_cond(x_t, c) = [0.30000, 0.70000, 0.90000, 0.70000, -0.30000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd55t1-s2',
            title: 'Compute Temperature-Sharpened Guided Score s̃_γ = s_uncond + γ s_lik & Alignment With Mode Displacement',
            formulaRich:
              '$$\\tilde{s}_{\\gamma}(x_t, c) = s_{\\text{uncond}}(x_t) + {{d55t1-gamma|\\gamma|User-Defined}}\\,s_{\\text{lik}}(x_t, c),\\quad \\Delta \\mu_c = \\mu_c - x_t$$',
            arithmeticRich:
              'Using {{d55t1-res-scond|s_{\\text{cond}}|Formula-Defined}}, scaling Row 3 $s_{\\text{lik}}$ by {{d55t1-gamma|\\gamma = 2.50|User-Defined}} gives $2.50\\,s_{\\text{lik}} = [3.00, -2.00, 4.00, -1.00, 2.50]$, and adding Row 2 $s_{\\text{uncond}}$ yields $\\tilde{s}_{2.5} = [2.10000, -0.50000, 3.30000, 0.10000, 1.20000]$. | Comparing with Row 4 target mode $\\mu_c$ ({{d55t1-M-r3c0|1.85|User-Defined}}, {{d55t1-M-r3c1|-1.35|User-Defined}}, {{d55t1-M-r3c2|2.15|User-Defined}}, {{d55t1-M-r3c3|-0.85|User-Defined}}, {{d55t1-M-r3c4|1.45|User-Defined}}), mode displacement is $\\mu_c - x_t = [1.40, -0.60, 1.80, -0.30, 0.80]$, and inner product $\\tilde{s}_{2.5}^T(\\mu_c - x_t) = 2.94 + 0.30 + 5.94 - 0.03 + 0.96 = 10.11000 > s_{\\text{cond}}^T(\\mu_c - x_t) = 1.17000$ ($8.64\\times$ stronger pull toward $\\mu_c$!) → {{d55t1-res-sgamma|\\tilde{s}_{2.5} = [2.10000, -0.50000, 3.30000, 0.10000, 1.20000],\\; \\tilde{s}_{2.5}^T\\Delta\\mu_c = 10.11000|Formula-Defined}}.',
            resultId: 'd55t1-res-sgamma',
            resultDisplay: 's̃_2.5 = [2.10000, -0.50000, 3.30000, 0.10000, 1.20000], Pull = 10.11000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Bayes’ Rule decomposes the conditional score into {{d55t1-res-scond|s_{\\text{cond}} = [0.30, 0.70, 0.90, 0.70, -0.30]|Formula-Defined}}, and amplifying the likelihood term by $\\gamma = 2.50$ produces {{d55t1-res-sgamma|\\tilde{s}_{2.5} = [2.10, -0.50, 3.30, 0.10, 1.20]|Formula-Defined}} with $8.64\\times$ stronger alignment toward the conditional mode $\\mu_c$.',
      },
      pythonCode: `import numpy as np

x_t = np.array([0.45, -0.75, 0.35, -0.55, 0.65])
s_uncond = np.array([-0.9, 1.5, -0.7, 1.1, -1.3])
s_lik = np.array([1.2, -0.8, 1.6, -0.4, 1.0])
mu_c = np.array([1.85, -1.35, 2.15, -0.85, 1.45])

s_cond = s_uncond + s_lik
s_gamma = s_uncond + 2.50 * s_lik
d_mu = mu_c - x_t
print("s_cond =", np.round(s_cond, 5).tolist(), "| pull =", round(float(s_cond @ d_mu), 5))
print("s_2.5  =", np.round(s_gamma, 5).tolist(), "| pull =", round(float(s_gamma @ d_mu), 5))`,
      pythonExpectedOutput: `s_cond = [0.3, 0.7, 0.9, 0.7, -0.3] | pull = 1.17
s_2.5  = [2.1, -0.5, 3.3, 0.1, 1.2] | pull = 10.11`,
      recap: [
        "By Bayes' Rule, $\\nabla_x \\ln p(x \\mid c) = \\nabla_x \\ln p(x) + \\nabla_x \\ln p(c \\mid x)$ because $\\nabla_x \\ln p(c) = 0$.",
        'Scaling the likelihood gradient by $\\gamma > 1$ samples from the sharpened distribution $\\tilde{p}(x \\mid c) \\propto p(x)\\,p(c \\mid x)^\\gamma$.',
        'Subtracting the unconditional score from the conditional score isolates the implicit classifier gradient $\\nabla_x \\ln p(c \\mid x) = \\nabla_x \\ln p(x \\mid c) - \\nabla_x \\ln p(x)$.',
      ],
      traceEdges: [
        { from: 'd55t1-term-bayes', to: 'd55t1-res-scond' },
        { from: 'd55t1-term-uncond', to: 'd55t1-res-scond' },
        { from: 'd55t1-term-zero', to: 'd55t1-res-scond' },
        { from: 'd55t1-term-lik', to: 'd55t1-res-sgamma' },
        { from: 'd55t1-res-scond', to: 'd55t1-res-sgamma' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Classifier Guidance vs. Classifier-Free Guidance (CFG) via Implicit Conditional Dropout
    // =========================================================================
    {
      id: 'd55t2',
      dayNumber: 55,
      topicNumber: 2,
      title: 'Classifier Guidance vs. Classifier-Free Guidance (CFG) via Implicit Conditional Dropout',
      subtitle:
        'Replacing an external noise-aware classifier p_φ(c | x_t) with a single diffusion network trained with p_uncond = 10%–20% null-token (∅) dropout',
      definition:
        'In **Classifier Guidance** (Dhariwal & Nichol, 2021), guiding a diffusion model requires training a separate noise-conditioned classifier $p_\\phi(c \\mid x_t)$ on noisy images $x_t$ and backpropagating $\\nabla_{x_t} \\ln p_\\phi(c \\mid x_t)$ at every sampling step: {{d55t2-term-cg|\\tilde{\\epsilon}_{\\text{CG}}(x_t, c) = \\epsilon_\\theta(x_t) - \\sqrt{1 - \\bar{\\alpha}_t}\\,\\gamma\\,\\nabla_{x_t}\\ln p_\\phi(c \\mid x_t)|Formula-Defined}}. **Classifier-Free Guidance (CFG)** (Ho & Salimans, 2022) eliminates the external classifier entirely by training a **single conditional denoiser** $\\epsilon_\\theta(x_t, c)$ where the conditioning signal $c$ is randomly replaced with a learned **null embedding** $c = \\varnothing$ with dropout probability {{d55t2-term-pdrop|p_{\\text{uncond}} \\in [0.10, 0.20]|Formula-Defined}}. Using score-noise duality $\\nabla_{x_t}\\ln p_t(x_t \\mid c) = -\\epsilon_\\theta(x_t, c)/\\sigma_t$, the implicit classifier gradient is recovered directly from the difference of two forward passes: {{d55t2-term-impgrad|\\nabla_{x_t} \\ln p_t(c \\mid x_t) = -\\frac{1}{\\sqrt{1 - \\bar{\\alpha}_t}}\\Big(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)\\Big)|Formula-Defined}}.',
      roleInML:
        'Classifier Guidance struggles on open-vocabulary text prompts because training a noisy image-to-text classifier across 1,000 noise levels is brittle and vulnerable to adversarial gradient exploitation. Classifier-Free Guidance trains one U-Net or DiT for both $\\epsilon_\\theta(x_t, c)$ and $\\epsilon_\\theta(x_t, \\varnothing)$ simply by dropping the text condition $10\\%$ of the time during training.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_{x_t} \\ln p_t(c \\mid x_t) = \\nabla_{x_t}\\ln p_t(x_t \\mid c) - \\nabla_{x_t}\\ln p_t(x_t) = -\\frac{\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)}{\\sqrt{1 - \\bar{\\alpha}_t}}',
        clickableTerms: [
          {
            id: 'd55t2-term-cg',
            latex: '\\tilde{\\epsilon}_{\\text{CG}} = \\epsilon_\\theta(x_t) - \\sigma_t \\gamma \\nabla_{x_t} \\ln p_\\phi(c \\mid x_t)',
            label: 'Dhariwal & Nichol External Classifier Guidance',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t2-term-pdrop',
            latex: 'c \\leftarrow \\varnothing \\text{ with prob } p_{\\text{uncond}} \\in [0.1, 0.2]',
            label: 'Joint Conditional/Unconditional Null-Token Dropout',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t2-term-impgrad',
            latex: '\\nabla_{x_t}\\ln p_t(c \\mid x_t) = -\\frac{\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)}{\\sigma_t}',
            label: 'Implicit Classifier Score Difference',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t2-term-jointloss',
            latex: '\\mathcal{L}_{\\text{CFG}}(\\theta) = \\mathbb{E}_{x_0, c, \\epsilon, t,\\, b \\sim \\text{Bern}(p_{\\text{uncond}})}\\!\\left[\\|\\epsilon - \\epsilon_\\theta(x_t, (1-b)c + b\\varnothing)\\|_2^2\\right]',
            label: 'Unified Single-Network CFG Training Objective',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Score-Noise Substitution)**: Substitute $\\nabla_{x_t}\\ln p_t(x_t \\mid c) = -\\epsilon_\\theta(x_t, c)/\\sigma_t$ and $\\nabla_{x_t}\\ln p_t(x_t) = -\\epsilon_\\theta(x_t, \\varnothing)/\\sigma_t$ (where $\\sigma_t = \\sqrt{1-\\bar{\\alpha}_t}$) into Bayes’ identity.',
          '**Step 2 (Exact Implicit Classifier Score)**: Subtracting the two gives {{d55t2-term-impgrad|\\nabla_{x_t}\\ln p_t(c \\mid x_t) = -(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))/\\sigma_t|Formula-Defined}} without ever instantiating an external classifier $p_\\phi(c \\mid x_t)$.',
          '**Step 3 (Null-Token Conditioning Dropout)**: Setting {{d55t2-term-pdrop|p_{\\text{uncond}} = 0.10|Formula-Defined}} during training allocates $90\\%$ of updates to conditional $\\epsilon_\\theta(x_t, c)$ and $10\\%$ to unconditional $\\epsilon_\\theta(x_t, \\varnothing)$ inside the exact same network weights $\\theta$.',
        ],
      },
      visual: {
        kind: 'd55t2_cfg_cond_dropout_3d',
        title: 'Implicit Classifier Gradient −(ε_θ(x_t, c) − ε_θ(x_t, ∅))/σ_t vs. External Classifier Guidance',
        caption:
          'Adjust the noise standard deviation σ_t = √(1 − ᾱ_t) to compare the implicit CFG log-likelihood gradient against an external noisy classifier gradient across 5 latent channels.',
        is3D: false,
        controls: [
          {
            id: 'sigmaT',
            label: 'Marginal Noise Scale σ_t = √(1 − ᾱ_t)',
            min: 0.2,
            max: 1.0,
            step: 0.05,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Recovering the Implicit Classifier Gradient ∇_x ln p(c | x_t) From Conditional & Null-Token Noise Predictions',
        problemStatement:
          'At timestep $t$ with noise standard deviation $\\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t} = 0.50$, a jointly trained diffusion model ($p_{\\text{uncond}} = 0.10$) is evaluated twice on a 5D latent $x_t$: once with prompt embedding $c$ and once with null embedding $\\varnothing$. The $4 \\times 5$ matrix $M_{\\text{drop}}$ stores the unconditional noise prediction $\\epsilon_\\theta(x_t, \\varnothing)$ (Row 1), the conditional noise prediction $\\epsilon_\\theta(x_t, c)$ (Row 2), the true ground-truth noise $\\epsilon$ (Row 3), and an external noisy classifier’s gradient $\\nabla_{x_t}\\ln p_\\phi(c \\mid x_t)$ (Row 4). Compute the implicit CFG classifier gradient $\\nabla_{x_t}\\ln \\hat{p}_\\theta(c \\mid x_t) = -(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))/\\sigma_t$, compare its alignment with the external classifier gradient, and evaluate the joint training loss $\\mathcal{L}_{\\text{CFG}} = (1 - p_{\\text{uncond}})\\|\\epsilon - \\epsilon_\\theta(x_t, c)\\|_2^2 + p_{\\text{uncond}}\\|\\epsilon - \\epsilon_\\theta(x_t, \\varnothing)\\|_2^2$.',
        matrices: [
          {
            id: 'd55t2-M',
            symbol: 'M_drop',
            label: 'Unconditional ε_θ(x_t, ∅), Conditional ε_θ(x_t, c), True Noise ε & External Classifier Gradient (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Unconditional Pred ε_θ(x_t, ∅))',
              'Row 2 (Conditional Pred ε_θ(x_t, c))',
              'Row 3 (Ground-Truth Noise ε)',
              'Row 4 (External Classifier ∇_x ln p_φ(c|x_t))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [0.85, -0.6, 1.1, -0.45, 0.7],
              [0.45, -0.3, 0.6, -0.75, 0.3],
              [0.5, -0.35, 0.65, -0.7, 0.35],
              [0.78, -0.58, 0.98, 0.62, 0.82],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd55t2-M',
          },
        ],
        givenValuesRich:
          'Marginal noise standard deviation {{d55t2-sigt|\\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t} = 0.50|User-Defined}} ($1/\\sigma_t = 2.00$) and unconditional dropout probability {{d55t2-pdrop|p_{\\text{uncond}} = 0.10|User-Defined}}.',
        steps: [
          {
            id: 'd55t2-s1',
            title: 'Extract Implicit Classifier Gradient ∇_x ln p̂_θ(c | x_t) = −(ε_θ(x_t, c) − ε_θ(x_t, ∅)) / σ_t',
            formulaRich:
              '$$g_{\\text{imp}} = \\nabla_{x_t}\\ln \\hat{p}_\\theta(c \\mid x_t) = -\\frac{\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)}{{{d55t2-sigt|\\sigma_t|User-Defined}}}$$',
            arithmeticRich:
              'Subtracting Row 1 $\\epsilon_\\theta(x_t, \\varnothing)$ ({{d55t2-M-r0c0|0.85|User-Defined}}, {{d55t2-M-r0c1|-0.6|User-Defined}}, {{d55t2-M-r0c2|1.1|User-Defined}}, {{d55t2-M-r0c3|-0.45|User-Defined}}, {{d55t2-M-r0c4|0.7|User-Defined}}) from Row 2 $\\epsilon_\\theta(x_t, c)$ ({{d55t2-M-r1c0|0.45|User-Defined}}, {{d55t2-M-r1c1|-0.3|User-Defined}}, {{d55t2-M-r1c2|0.6|User-Defined}}, {{d55t2-M-r1c3|-0.75|User-Defined}}, {{d55t2-M-r1c4|0.3|User-Defined}}) gives $\\Delta \\epsilon = \\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing) = [-0.40, 0.30, -0.50, -0.30, -0.40]$. | Dividing by $-{{d55t2-sigt|0.50|User-Defined}}$: $g_{\\text{imp}} = -\\Delta\\epsilon / 0.50 = {{d55t2-res-gimp|[0.80000, -0.60000, 1.00000, 0.60000, 0.80000]|Formula-Defined}}$.',
            resultId: 'd55t2-res-gimp',
            resultDisplay: 'g_imp = ∇_x ln p̂_θ(c|x_t) = [0.80000, -0.60000, 1.00000, 0.60000, 0.80000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd55t2-s2',
            title: 'Verify L2 Discrepancy Against External Classifier & Expected Joint Dropout Loss L_CFG',
            formulaRich:
              '$$\\|g_{\\text{imp}} - g_\\phi\\|_2^2,\\qquad \\mathcal{L}_{\\text{CFG}} = (1 - {{d55t2-pdrop|p_{\\text{uncond}}|User-Defined}})\\|\\epsilon - \\epsilon_\\theta(x_t, c)\\|_2^2 + {{d55t2-pdrop|p_{\\text{uncond}}|User-Defined}}\\|\\epsilon - \\epsilon_\\theta(x_t, \\varnothing)\\|_2^2$$',
            arithmeticRich:
              'Comparing {{d55t2-res-gimp|g_{\\text{imp}}|Formula-Defined}} against Row 4 external classifier gradient $g_\\phi$ ({{d55t2-M-r3c0|0.78|User-Defined}}, {{d55t2-M-r3c1|-0.58|User-Defined}}, {{d55t2-M-r3c2|0.98|User-Defined}}, {{d55t2-M-r3c3|0.62|User-Defined}}, {{d55t2-M-r3c4|0.82|User-Defined}}): $\\|g_{\\text{imp}} - g_\\phi\\|_2^2 = 5 \\times (0.02)^2 = 0.00200$. | Using Row 3 true noise $\\epsilon$ ({{d55t2-M-r2c0|0.5|User-Defined}}, {{d55t2-M-r2c1|-0.35|User-Defined}}, {{d55t2-M-r2c2|0.65|User-Defined}}, {{d55t2-M-r2c3|-0.7|User-Defined}}, {{d55t2-M-r2c4|0.35|User-Defined}}) and {{d55t2-pdrop|p_{\\text{uncond}} = 0.10|User-Defined}}: $\\|\\epsilon - \\epsilon_\\theta(c)\\|_2^2 = 5 \\times 0.05^2 = 0.01250$, $\\|\\epsilon - \\epsilon_\\theta(\\varnothing)\\|_2^2 = 0.1225 + 0.0625 + 0.2025 + 0.0625 + 0.1225 = 0.57250$, giving $\\mathcal{L}_{\\text{CFG}} = 0.90(0.01250) + 0.10(0.57250) = 0.01125 + 0.05725 = 0.06850$ → {{d55t2-res-lcfg|\\|g_{\\text{imp}} - g_\\phi\\|_2^2 = 0.00200,\\; \\mathcal{L}_{\\text{CFG}} = 0.06850|Formula-Defined}}.',
            resultId: 'd55t2-res-lcfg',
            resultDisplay: '||g_imp − g_φ||₂² = 0.00200, Expected Joint Loss L_CFG = 0.06850',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'By taking the difference between conditional and null-token predictions, CFG recovers the implicit classifier gradient {{d55t2-res-gimp|g_{\\text{imp}} = [0.80, -0.60, 1.00, 0.60, 0.80]|Formula-Defined}} within {{d55t2-res-lcfg|\\|g_{\\text{imp}} - g_\\phi\\|_2^2 = 0.00200|Formula-Defined}} of an external classifier while training a single network with expected loss $0.06850$.',
      },
      pythonCode: `import numpy as np

eps_uncond = np.array([0.85, -0.60, 1.10, -0.45, 0.70])
eps_cond = np.array([0.45, -0.30, 0.60, -0.75, 0.30])
eps_true = np.array([0.50, -0.35, 0.65, -0.70, 0.35])
g_ext = np.array([0.78, -0.58, 0.98, 0.62, 0.82])

sigma_t, p_uncond = 0.50, 0.10
g_imp = -(eps_cond - eps_uncond) / sigma_t
l_cond = float(np.sum((eps_true - eps_cond) ** 2))
l_uncond = float(np.sum((eps_true - eps_uncond) ** 2))
l_cfg = (1.0 - p_uncond) * l_cond + p_uncond * l_uncond

print("g_imp =", np.round(g_imp, 5).tolist())
print(f"||g_imp - g_phi||_2^2 = {float(np.sum((g_imp - g_ext)**2)):.5f}, L_CFG = {l_cfg:.5f}")`,
      pythonExpectedOutput: `g_imp = [0.8, -0.6, 1.0, 0.6, 0.8]
||g_imp - g_phi||_2^2 = 0.00200, L_CFG = 0.06850`,
      recap: [
        'Classifier Guidance requires training an extra noise-conditioned classifier $p_\\phi(c \\mid x_t)$ and computing $\\nabla_{x_t}\\ln p_\\phi(c \\mid x_t)$.',
        'Classifier-Free Guidance trains one conditional diffusion model $\\epsilon_\\theta(x_t, c)$ with $10\\%$–$20\\%$ dropout to a null token $c = \\varnothing$.',
        'The implicit classifier gradient is $-(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))/\\sqrt{1-\\bar{\\alpha}_t}$.',
      ],
      traceEdges: [
        { from: 'd55t2-term-impgrad', to: 'd55t2-res-gimp' },
        { from: 'd55t2-term-pdrop', to: 'd55t2-res-lcfg' },
        { from: 'd55t2-term-cg', to: 'd55t2-res-lcfg' },
        { from: 'd55t2-term-jointloss', to: 'd55t2-res-lcfg' },
        { from: 'd55t2-res-gimp', to: 'd55t2-res-lcfg' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Extrapolated Score Formula: ε̃ = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅))
    // =========================================================================
    {
      id: 'd55t3',
      dayNumber: 55,
      topicNumber: 3,
      title: 'Extrapolated Score Formula: ε̃ = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅))',
      subtitle:
        'Affine extrapolation beyond the convex hull (w > 1) in noise prediction space and its exact equivalence in velocity / x̂_0 space',
      definition:
        'Substituting the implicit classifier gradient $\\nabla_{x_t}\\ln p_t(c \\mid x_t) = -(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))/\\sigma_t$ into the guided score yields the canonical **Classifier-Free Guidance Extrapolation Formula** used across Stable Diffusion, Midjourney, DALL-E 3, and Sora: {{d55t3-term-cfgeps|\\tilde{\\epsilon}_\\theta(x_t, c, w) = \\epsilon_\\theta(x_t, \\varnothing) + w\\Big(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)\\Big)|Formula-Defined}}, which can also be written as the **affine combination** {{d55t3-term-affine|\\tilde{\\epsilon}_\\theta(x_t, c, w) = (1 - w)\\,\\epsilon_\\theta(x_t, \\varnothing) + w\\,\\epsilon_\\theta(x_t, c)|Formula-Defined}} with coefficients summing to $(1 - w) + w = 1$. Here $w = 0$ recovers pure unconditional generation, $w = 1$ recovers standard conditional generation $\\epsilon_\\theta(x_t, c)$, and {{d55t3-term-extrap|w > 1\\;(\\text{e.g., } w \\in [3.5, 7.5])|Formula-Defined}} **extrapolates** along the semantic direction $\\Delta\\epsilon = \\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)$ away from the unconditional baseline $\\varnothing$ (or a negative prompt $c_{\\text{neg}}$).',
      roleInML:
        'Because Tweedie clean reconstruction $\\hat{x}_0 = (x_t - \\sigma_t \\epsilon_\\theta)/\\alpha_t$ and Flow Matching velocity $v_\\theta$ are linear in $\\epsilon_\\theta$, the exact same affine extrapolation formula holds in clean-image space $\\tilde{x}_0 = \\hat{x}_0(\\varnothing) + w(\\hat{x}_0(c) - \\hat{x}_0(\\varnothing))$ and Rectified Flow velocity space $\\tilde{v}_\\theta = v_\\theta(x_t, \\varnothing) + w(v_\\theta(x_t, c) - v_\\theta(x_t, \\varnothing))$!',
      mathWorking: {
        mainFormulaLatex:
          '\\tilde{\\epsilon}_\\theta(x_t, c, w) = \\epsilon_\\theta(x_t, \\varnothing) + w\\Big(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)\\Big) = (1 - w)\\,\\epsilon_\\theta(x_t, \\varnothing) + w\\,\\epsilon_\\theta(x_t, c)',
        clickableTerms: [
          {
            id: 'd55t3-term-cfgeps',
            latex: '\\tilde{\\epsilon}_\\theta = \\epsilon_\\theta(x_t, \\varnothing) + w(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))',
            label: 'CFG Extrapolated Noise Prediction',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t3-term-affine',
            latex: '\\tilde{\\epsilon}_\\theta = (1 - w)\\,\\epsilon_\\theta(x_t, \\varnothing) + w\\,\\epsilon_\\theta(x_t, c)',
            label: 'Unit-Sum Affine Combination Form',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t3-term-delta',
            latex: '\\Delta \\epsilon = \\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)',
            label: 'Semantic Prompt Guidance Vector',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t3-term-extrap',
            latex: 'w > 1 \\implies 1 - w < 0',
            label: 'Non-Convex Extrapolation Regime (Negative Unconditional Weight)',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (From Difference Form to Affine Form)**: Expanding $\\epsilon_\\theta(x_t, \\varnothing) + w(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))$ collects terms into {{d55t3-term-affine|(1-w)\\epsilon_\\theta(x_t, \\varnothing) + w\\,\\epsilon_\\theta(x_t, c)|Formula-Defined}}.',
          '**Step 2 (Why $w > 1$ Is Extrapolation, Not Interpolation)**: For $w \\in [0, 1]$, $\\tilde{\\epsilon}_\\theta$ lies on the line segment between $\\epsilon_\\theta(\\varnothing)$ and $\\epsilon_\\theta(c)$. For {{d55t3-term-extrap|w > 1|Formula-Defined}}, the weight $1 - w < 0$ is negative, shooting past $\\epsilon_\\theta(c)$ along the ray {{d55t3-term-delta|\\Delta\\epsilon|Formula-Defined}}.',
          '**Step 3 (Negative Prompting)**: Replacing $\\varnothing$ with an explicit negative prompt $c_{\\text{neg}}$ (e.g., *\"blurry, low quality\"*) pushes the sample directly away from $c_{\\text{neg}}$ toward $c_{\\text{pos}}$.',
        ],
      },
      visual: {
        kind: 'd55t3_cfg_extrapolated_score_3d',
        title: 'Affine Ray Extrapolation: ε̃ = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅))',
        caption:
          'Slide the guidance scale w from 0 (unconditional) through 1 (conditional) up to 7.5 (strong CFG extrapolation) to visualize the extrapolated noise and Tweedie clean prediction.',
        is3D: false,
        controls: [
          {
            id: 'cfgW',
            label: 'CFG Guidance Scale (w)',
            min: 0.0,
            max: 10.0,
            step: 0.5,
            defaultValue: 5.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Computing CFG Extrapolated Noise ε̃ & Tweedie Clean Reconstruction x̂_0(w) at w = 5.0',
        problemStatement:
          'At diffusion timestep $t$ where $\\sqrt{\\bar{\\alpha}_t} = 0.80$ and $\\sqrt{1 - \\bar{\\alpha}_t} = 0.60$, we apply Classifier-Free Guidance with guidance scale $w = 5.0$ (so affine weights are $1 - w = -4.0$ and $w = 5.0$) across 5 latent channels. The $4 \\times 5$ matrix $M_{\\text{cfg}}$ stores the current noisy latent $x_t$ (Row 1), the unconditional noise prediction $\\epsilon_\\theta(x_t, \\varnothing)$ (Row 2), the conditional noise prediction $\\epsilon_\\theta(x_t, c)$ (Row 3), and the semantic difference vector $\\Delta\\epsilon = \\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing)$ (Row 4). Compute the extrapolated noise prediction $\\tilde{\\epsilon}_\\theta(x_t, c, 5.0)$ and the resulting Tweedie clean prediction $\\hat{x}_0(w) = (x_t - 0.60\\,\\tilde{\\epsilon}_\\theta) / 0.80$.',
        matrices: [
          {
            id: 'd55t3-M',
            symbol: 'M_cfg',
            label: '5D Noisy Latent x_t, Unconditional ε_θ(∅), Conditional ε_θ(c) & Guidance Vector Δε (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Noisy Latent x_t)',
              'Row 2 (Unconditional Noise ε_θ(x_t, ∅))',
              'Row 3 (Conditional Noise ε_θ(x_t, c))',
              'Row 4 (Guidance Delta Δε = ε_θ(c) − ε_θ(∅))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.1, -0.7, 0.9, -0.5, 1.3],
              [0.6, -0.4, 0.5, -0.3, 0.7],
              [0.44, -0.28, 0.3, -0.42, 0.52],
              [-0.16, 0.12, -0.2, -0.12, -0.18],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd55t3-M',
          },
        ],
        givenValuesRich:
          'CFG guidance scale {{d55t3-w|w = 5.0|User-Defined}} (affine weights $1 - w = -4.0, w = 5.0$), signal scale {{d55t3-sa|\\sqrt{\\bar{\\alpha}_t} = 0.80|Constant}}, and noise scale {{d55t3-sb|\\sqrt{1 - \\bar{\\alpha}_t} = 0.60|Constant}}.',
        steps: [
          {
            id: 'd55t3-s1',
            title: 'Evaluate CFG Extrapolated Noise Prediction ε̃ = ε_θ(x_t, ∅) + w Δε at w = 5.0',
            formulaRich:
              '$$\\tilde{\\epsilon}_\\theta = \\epsilon_\\theta(x_t, \\varnothing) + {{d55t3-w|w|User-Defined}}\\,\\Delta\\epsilon = (1 - {{d55t3-w|w|User-Defined}})\\,\\epsilon_\\theta(x_t, \\varnothing) + {{d55t3-w|w|User-Defined}}\\,\\epsilon_\\theta(x_t, c)$$',
            arithmeticRich:
              'Using Row 2 $\\epsilon_\\theta(x_t, \\varnothing)$ ({{d55t3-M-r1c0|0.6|User-Defined}}, {{d55t3-M-r1c1|-0.4|User-Defined}}, {{d55t3-M-r1c2|0.5|User-Defined}}, {{d55t3-M-r1c3|-0.3|User-Defined}}, {{d55t3-M-r1c4|0.7|User-Defined}}), Row 3 $\\epsilon_\\theta(x_t, c)$ ({{d55t3-M-r2c0|0.44|User-Defined}}, {{d55t3-M-r2c1|-0.28|User-Defined}}, {{d55t3-M-r2c2|0.3|User-Defined}}, {{d55t3-M-r2c3|-0.42|User-Defined}}, {{d55t3-M-r2c4|0.52|User-Defined}}), and Row 4 $\\Delta\\epsilon$ ({{d55t3-M-r3c0|-0.16|User-Defined}}, {{d55t3-M-r3c1|0.12|User-Defined}}, {{d55t3-M-r3c2|-0.2|User-Defined}}, {{d55t3-M-r3c3|-0.12|User-Defined}}, {{d55t3-M-r3c4|-0.18|User-Defined}}) with {{d55t3-w|w = 5.0|User-Defined}}: | $5.0\\,\\Delta\\epsilon = [-0.80, 0.60, -1.00, -0.60, -0.90]$. | $\\tilde{\\epsilon}_\\theta = [0.60-0.80,\\; -0.40+0.60,\\; 0.50-1.00,\\; -0.30-0.60,\\; 0.70-0.90] = {{d55t3-res-epstilde|[-0.20000, 0.20000, -0.50000, -0.90000, -0.20000]|Formula-Defined}}$.',
            resultId: 'd55t3-res-epstilde',
            resultDisplay: 'ε̃_θ(w=5.0) = [-0.20000, 0.20000, -0.50000, -0.90000, -0.20000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd55t3-s2',
            title: 'Compute Extrapolated Tweedie Clean Prediction x̂_0(w=5.0) = (x_t − √(1−ᾱ_t) ε̃_θ) / √ᾱ_t',
            formulaRich:
              '$$\\hat{x}_0(w) = \\frac{x_t - {{d55t3-sb|\\sqrt{1-\\bar{\\alpha}_t}|Constant}}\\,{{d55t3-res-epstilde|\\tilde{\\epsilon}_\\theta|Formula-Defined}}}{{{d55t3-sa|\\sqrt{\\bar{\\alpha}_t}|Constant}}}$$',
            arithmeticRich:
              'Using Row 1 noisy latent $x_t$ ({{d55t3-M-r0c0|1.1|User-Defined}}, {{d55t3-M-r0c1|-0.7|User-Defined}}, {{d55t3-M-r0c2|0.9|User-Defined}}, {{d55t3-M-r0c3|-0.5|User-Defined}}, {{d55t3-M-r0c4|1.3|User-Defined}}), {{d55t3-sb|\\sigma_t = 0.60|Constant}}, {{d55t3-sa|\\alpha_t = 0.80|Constant}}, and {{d55t3-res-epstilde|\\tilde{\\epsilon}_\\theta|Formula-Defined}}: | $0.60\\,\\tilde{\\epsilon}_\\theta = [-0.12, 0.12, -0.30, -0.54, -0.12]$. | $x_t - 0.60\\,\\tilde{\\epsilon}_\\theta = [1.22, -0.82, 1.20, 0.04, 1.42]$. | Dividing by $0.80$: $\\hat{x}_0(5.0) = [1.52500, -1.02500, 1.50000, 0.05000, 1.77500]$ → {{d55t3-res-x0hat|\\hat{x}_0(5.0) = [1.52500, -1.02500, 1.50000, 0.05000, 1.77500]|Formula-Defined}}.',
            resultId: 'd55t3-res-x0hat',
            resultDisplay: 'x̂_0(w=5.0) = [1.52500, -1.02500, 1.50000, 0.05000, 1.77500]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'At guidance scale $w = 5.0$, affine extrapolation produces {{d55t3-res-epstilde|\\tilde{\\epsilon}_\\theta = [-0.20, 0.20, -0.50, -0.90, -0.20]|Formula-Defined}} and pushes the Tweedie clean reconstruction to {{d55t3-res-x0hat|\\hat{x}_0(5.0) = [1.52500, -1.02500, 1.50000, 0.05000, 1.77500]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x_t = np.array([1.10, -0.70, 0.90, -0.50, 1.30])
eps_uncond = np.array([0.60, -0.40, 0.50, -0.30, 0.70])
eps_cond = np.array([0.44, -0.28, 0.30, -0.42, 0.52])
w, s_a, s_b = 5.0, 0.80, 0.60

eps_tilde = eps_uncond + w * (eps_cond - eps_uncond)
x0_hat = (x_t - s_b * eps_tilde) / s_a

print("eps_tilde(w=5.0) =", np.round(eps_tilde, 5).tolist())
print("x0_hat(w=5.0)    =", np.round(x0_hat, 5).tolist())`,
      pythonExpectedOutput: `eps_tilde(w=5.0) = [-0.2, 0.2, -0.5, -0.9, -0.2]
x0_hat(w=5.0)    = [1.525, -1.025, 1.5, 0.05, 1.775]`,
      recap: [
        'The CFG formula $\\tilde{\\epsilon}_\\theta = \\epsilon_\\theta(x_t, \\varnothing) + w(\\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\varnothing))$ is an affine combination with weights $(1-w)$ and $w$ summing to $1$.',
        'When $w > 1$, the unconditional weight $(1-w) < 0$ is negative, extrapolating beyond $\\epsilon_\\theta(x_t, c)$ along the semantic vector $\\Delta\\epsilon$.',
        'Because Tweedie reconstruction $\\hat{x}_0$ is linear in $\\epsilon_\\theta$, the exact same affine extrapolation holds in clean-data space $\\hat{x}_0(w) = (1-w)\\hat{x}_0(\\varnothing) + w\\hat{x}_0(c)$.',
      ],
      traceEdges: [
        { from: 'd55t3-term-cfgeps', to: 'd55t3-res-epstilde' },
        { from: 'd55t3-term-affine', to: 'd55t3-res-epstilde' },
        { from: 'd55t3-term-delta', to: 'd55t3-res-epstilde' },
        { from: 'd55t3-term-extrap', to: 'd55t3-res-x0hat' },
        { from: 'd55t3-res-epstilde', to: 'd55t3-res-x0hat' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Geometric Trade-Off Between Sample Diversity & Text-Prompt Fidelity (Guidance Scale w)
    // =========================================================================
    {
      id: 'd55t4',
      dayNumber: 55,
      topicNumber: 4,
      title: 'Geometric Trade-Off Between Sample Diversity & Text-Prompt Fidelity (Guidance Scale w)',
      subtitle:
        'Why increasing w shrinks conditional covariance Σ_w = Σ / w (diversity collapse), increases CLIP alignment, and causes oversaturation unless rescaled',
      definition:
        'What happens geometrically to the generated distribution as the guidance scale $w$ increases? For a Gaussian conditional distribution $p(x \\mid c) = \\mathcal{N}(\\mu_c, \\sigma^2 I_d)$ and wider unconditional distribution $p(x) = \\mathcal{N}(\\mu_0, \\sigma_0^2 I_d)$ ($\sigma_0 > \\sigma$), the CFG-guided score $\\tilde{s}_w(x) = (1-w)\\nabla_x\\ln p(x) + w\\nabla_x\\ln p(x \\mid c)$ integrates to an effective guided Gaussian density $\\tilde{p}_w(x \\mid c) = \\mathcal{N}(\\tilde{\\mu}_w, \\tilde{\\sigma}_w^2 I_d)$ whose **effective precision** is {{d55t4-term-prec|\\frac{1}{\\tilde{\\sigma}_w^2} = \\frac{w}{\\sigma^2} - \\frac{w - 1}{\\sigma_0^2} \\approx \\frac{w}{\\sigma^2}|Formula-Defined}} and whose **effective mean** shifts outward beyond $\\mu_c$: {{d55t4-term-mean|\\tilde{\\mu}_w = \\mu_c + \\frac{(w - 1)(\\sigma^2 / \\sigma_0^2)}{w - (w - 1)(\\sigma^2 / \\sigma_0^2)}\\,(\\mu_c - \\mu_0)|Formula-Defined}}. Thus, increasing $w$ simultaneously: (1) contracts sample variance as $\\tilde{\\sigma}_w^2 \\approx \\sigma^2 / w$ (**reducing sample diversity / entropy**), (2) boosts prompt alignment (**CLIP score / classifier confidence**), and (3) at excessive $w > 10$, pushes $\\|\\tilde{x}_0\\|_\\infty > 1$ into **pixel saturation**, which is cured by **Dynamic Thresholding** (Imagen, Saharia et al., 2022) or **Guidance Rescaling** {{d55t4-term-rescale|\\hat{x}_{0,\\text{rescaled}} = \\hat{x}_0(w)\\cdot \\frac{\\text{std}(\\hat{x}_0(1))}{\\text{std}(\\hat{x}_0(w))}|Formula-Defined}}.',
      roleInML:
        'Every diffusion practitioner tunes $w$ along the Pareto frontier between FID (diversity + realism, optimal around $w \\in [1.5, 3.0]$) and CLIP Score / human aesthetic preference (prompt fidelity, optimal around $w \\in [4.5, 7.5]$). In video and high-CFG synthesis, Lin et al. (2024) use Guidance Rescaling ($\\phi \\approx 0.7$) to prevent contrast blow-out.',
      mathWorking: {
        mainFormulaLatex:
          '\\tilde{s}_w(x) = -\\frac{w}{\\sigma^2}(x - \\mu_c) + \\frac{w-1}{\\sigma_0^2}(x - \\mu_0) \\implies \\tilde{\\sigma}_w^2 = \\frac{\\sigma^2}{w - (w-1)(\\sigma^2/\\sigma_0^2)},\\qquad \\hat{x}_{0,\\text{res}} = \\frac{\\text{std}(\\hat{x}_0(1))}{\\text{std}(\\hat{x}_0(w))}\\,\\hat{x}_0(w)',
        clickableTerms: [
          {
            id: 'd55t4-term-prec',
            latex: '\\tilde{\\sigma}_w^2 = \\frac{\\sigma^2}{w - (w-1)(\\sigma^2/\\sigma_0^2)} \\propto \\frac{1}{w}',
            label: 'CFG Variance Contraction (Sample Diversity Collapse)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t4-term-mean',
            latex: '\\tilde{\\mu}_w = \\mu_c + \\frac{(w-1)\\rho}{w - (w-1)\\rho}(\\mu_c - \\mu_0)',
            label: 'Outward Mode Shift Enhancing Prompt Salience',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t4-term-pareto',
            latex: '\\text{FID}(w) \\text{ vs. } \\text{CLIP-Score}(w)',
            label: 'Diversity-Fidelity Pareto Frontier',
            tag: 'Formula-Defined',
          },
          {
            id: 'd55t4-term-rescale',
            latex: '\\hat{x}_{0,\\text{res}} = \\hat{x}_0(w)\\,\\frac{\\text{std}(\\hat{x}_0(1))}{\\text{std}(\\hat{x}_0(w))}',
            label: 'Standard-Deviation Guidance Rescaling Preventing Saturation',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Guided Gaussian Score Integration)**: Substituting $\\nabla_x\\ln p(x \\mid c) = -(x-\\mu_c)/\\sigma^2$ and $\\nabla_x\\ln p(x) = -(x-\\mu_0)/\\sigma_0^2$ into $\\tilde{s}_w(x)$ yields a linear restorative force $-\\tilde{\\sigma}_w^{-2}(x - \\tilde{\\mu}_w)$ with precision $\\tilde{\\sigma}_w^{-2} = w/\\sigma^2 - (w-1)/\\sigma_0^2$.',
          '**Step 2 (Why Diversity Shrinks as $O(1/w)$)**: Because conditional variance $\\sigma^2 < \\sigma_0^2$, the ratio $\\rho = \\sigma^2 / \\sigma_0^2 < 1$ makes effective variance {{d55t4-term-prec|\\tilde{\\sigma}_w^2 = \\sigma^2 / (w(1-\\rho) + \\rho)|Formula-Defined}} decay monotonically as $1/w$.',
          '**Step 3 (Preventing Saturation at High $w$)**: Large $w$ inflates the channel standard deviation $\\text{std}(\\hat{x}_0(w))$; {{d55t4-term-rescale|Guidance Rescaling|Formula-Defined}} normalizes $\\hat{x}_0(w)$ back to the natural conditional spread $\\text{std}(\\hat{x}_0(1))$.',
        ],
      },
      visual: {
        kind: 'd55t4_cfg_diversity_fidelity_3d',
        title: 'CFG Diversity-Fidelity Trade-Off: Mode Sharpening σ̃_w² vs. Prompt Alignment & Saturation',
        caption:
          'Sweep guidance scale w across [1, 12] to observe the Gaussian mode sharpening, outward mode shift μ̃_w, and the FID vs. CLIP Pareto curve.',
        is3D: false,
        controls: [
          {
            id: 'guidanceW',
            label: 'Guidance Scale (w)',
            min: 1.0,
            max: 12.0,
            step: 0.5,
            defaultValue: 6.0,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch CFG Sweep (w = 1.0 → 3.0 → 7.5 → 12.0 Rescaled) Across a 5D Latent Prompt Vector',
        problemStatement:
          'We trace how a 5D Tweedie clean latent prediction $\\hat{x}_0(w) = \\hat{x}_0(\\varnothing) + w(\\hat{x}_0(c) - \\hat{x}_0(\\varnothing))$ evolves across 4 guidance regimes (Epochs 1 to 4: $w_1 = 1.0$, $w_2 = 3.0$, $w_3 = 7.5$, and $w_4 = 12.0$ with Guidance Rescaling) when theconditional variance ratio is $\\rho = \\sigma^2 / \\sigma_0^2 = 0.25$. The $4 \\times 5$ matrix $M_{\\text{trade}}$ stores the unconditional clean prediction $\\hat{x}_0(\\varnothing)$ (Row 1), the conditional clean prediction $\\hat{x}_0(c)$ at $w=1.0$ (Row 2), the prompt difference vector $\\Delta x_0 = \\hat{x}_0(c) - \\hat{x}_0(\\varnothing)$ (Row 3), and the unit-norm target CLIP text embedding $e_{\\text{text}}$ (Row 4). Across 4 epochs, evaluate $\\hat{x}_0(w_k)$, the prompt alignment $e_{\\text{text}}^T \\hat{x}_0(w_k)$, the effective diversity variance $\\tilde{\\sigma}_w^2 / \\sigma^2 = 1 / [w - 0.25(w-1)]$, and apply Guidance Rescaling at Epoch 4 ($w = 12.0$) to eliminate saturation ($\\|\\hat{x}_0\\|_\\infty > 1.0$).',
        matrices: [
          {
            id: 'd55t4-M',
            symbol: 'M_trade',
            label: '5D Unconditional x̂_0(∅), Conditional x̂_0(c), Prompt Shift Δx_0 & Text Embedding e_text (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Unconditional Clean Pred x̂_0(∅))',
              'Row 2 (Conditional Clean Pred x̂_0(c), w=1)',
              'Row 3 (Prompt Shift Vector Δx_0 = x̂_0(c) − x̂_0(∅))',
              'Row 4 (Target Text Embedding e_text)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [0.1, -0.15, 0.05, -0.05, 0.2],
              [0.22, -0.25, 0.19, -0.17, 0.36],
              [0.12, -0.1, 0.14, -0.1201, 0.16],
              [0.48, -0.36, 0.52, -0.4, 0.453],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd55t4-M',
          },
        ],
        givenValuesRich:
          'Conditional-to-unconditional variance ratio {{d55t4-rho|\\rho = \\sigma^2 / \\sigma_0^2 = 0.25|Constant}} and dynamic-range saturation bound $\\|x\\|_\\infty \\le 1.00$.',
        steps: [
          {
            id: 'd55t4-s1',
            title: 'Compute Unconditional Baseline (w = 0) Alignment & RMS Spread',
            formulaRich:
              '$$A_0 = e_{\\text{text}}^T \\hat{x}_0(\\varnothing),\\quad S(\\hat{x}_0) = \\sqrt{\\frac{1}{5}\\sum_{i=1}^5 \\hat{x}_{0,i}^2}$$',
            arithmeticRich:
              'Using Row 1 $\\hat{x}_0(\\varnothing)$ ({{d55t4-M-r0c0|0.1|User-Defined}}, {{d55t4-M-r0c1|-0.15|User-Defined}}, {{d55t4-M-r0c2|0.05|User-Defined}}, {{d55t4-M-r0c3|-0.05|User-Defined}}, {{d55t4-M-r0c4|0.2|User-Defined}}) and Row 4 text embedding $e_{\\text{text}}$ ({{d55t4-M-r3c0|0.48|User-Defined}}, {{d55t4-M-r3c1|-0.36|User-Defined}}, {{d55t4-M-r3c2|0.52|User-Defined}}, {{d55t4-M-r3c3|-0.4|User-Defined}}, {{d55t4-M-r3c4|0.453|User-Defined}}) with {{d55t4-rho|\\rho = 0.25|Constant}}: | Unconditional prompt alignment $A_0 = 0.48(0.10) + (-0.36)(-0.15) + 0.52(0.05) + (-0.40)(-0.05) + 0.453(0.20) = 0.048 + 0.054 + 0.026 + 0.020 + 0.0906 = {{d55t4-res-init|0.23860|Formula-Defined}}$.',
            resultId: 'd55t4-res-init',
            resultDisplay: 'Unconditional Alignment A_0 = 0.23860',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Standard Conditional Guidance w = 1.0 (100% Diversity, Baseline Fidelity)',
            rewrittenFormulaLatex:
              '\\hat{x}_0(1.0) = \\hat{x}_0(c),\\quad \\frac{\\tilde{\\sigma}_{1.0}^2}{\\sigma^2} = 1.00000',
            steps: [
              {
                id: 'd55t4-e1s1',
                title: 'Evaluate w = 1.0 Conditional Prediction, Alignment A_1 & RMS Scale S_1',
                formulaRich: '$$A_1 = e_{\\text{text}}^T \\hat{x}_0(1.0),\\quad S_1 = \\text{RMS}(\\hat{x}_0(1.0))$$',
                arithmeticRich:
                  'Using Row 2 $\\hat{x}_0(c)$ ({{d55t4-M-r1c0|0.22|User-Defined}}, {{d55t4-M-r1c1|-0.25|User-Defined}}, {{d55t4-M-r1c2|0.19|User-Defined}}, {{d55t4-M-r1c3|-0.17|User-Defined}}, {{d55t4-M-r1c4|0.36|User-Defined}}) and Row 3 $\\Delta x_0$ ({{d55t4-M-r2c0|0.12|User-Defined}}, {{d55t4-M-r2c1|-0.1|User-Defined}}, {{d55t4-M-r2c2|0.14|User-Defined}}, {{d55t4-M-r2c3|-0.1201|User-Defined}}, {{d55t4-M-r2c4|0.16|User-Defined}}) from {{d55t4-res-init|A_0=0.23860|Formula-Defined}}: | Prompt shift alignment $\\Delta A = e_{\\text{text}}^T \\Delta x_0 = 0.0576 + 0.0360 + 0.0728 + 0.0480 + 0.07248 = 0.28688$. | $A_1 = A_0 + 1.0\\,\\Delta A = 0.52548$, RMS amplitude $S_1 = \\sqrt{0.30550 / 5} = 0.24718$, and diversity variance $\\tilde{\\sigma}_{1.0}^2/\\sigma^2 = 1.00000$ → {{d55t4-res-e1|A_{1.0} = 0.52548,\\; S_1 = 0.24718,\\; \\tilde{\\sigma}_{1.0}^2/\\sigma^2 = 1.00000|Formula-Defined}}.',
                resultId: 'd55t4-res-e1',
                resultDisplay: 'w=1.0: Alignment A_1 = 0.52548, RMS S_1 = 0.24718, Var Ratio = 1.00000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Moderate CFG Scale w = 3.0 (FID-Optimal Balanced Regime)',
            rewrittenFormulaLatex:
              '\\hat{x}_0(3.0) = \\hat{x}_0(\\varnothing) + 3.0\\,\\Delta x_0,\\quad \\frac{\\tilde{\\sigma}_{3.0}^2}{\\sigma^2} = \\frac{1}{3.0 - 0.25(2.0)} = 0.40000',
            steps: [
              {
                id: 'd55t4-e2s1',
                title: 'Evaluate w = 3.0 Extrapolated State, Alignment A_3 & Diversity Compression',
                formulaRich: '$$\\hat{x}_0(3.0) = \\hat{x}_0(\\varnothing) + 3.0\\,\\Delta x_0$$',
                arithmeticRich:
                  'Advancing from {{d55t4-res-e1|w=1.0|Formula-Defined}}: $\\hat{x}_0(3.0) = [0.46, -0.45, 0.47, -0.41, 0.68]$ (all channels safely inside $[-1, 1]$ with $\\|\\hat{x}_0(3.0)\\|_\\infty = 0.68$). | Prompt alignment $A_3 = 0.23860 + 3.0(0.28688) = 1.09924$, while conditional variance contracts to $\\tilde{\\sigma}_{3.0}^2/\\sigma^2 = 1 / 2.50 = 0.40000$ → {{d55t4-res-e2|\\hat{x}_0(3.0) = [0.46, -0.45, 0.47, -0.41, 0.68],\\; A_{3.0} = 1.09924,\\; \\tilde{\\sigma}_{3.0}^2/\\sigma^2 = 0.40000|Formula-Defined}}.',
                resultId: 'd55t4-res-e2',
                resultDisplay: 'w=3.0: x̂_0 = [0.46, -0.45, 0.47, -0.41, 0.68], A_3 = 1.09924, Var = 0.40000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Standard Production CFG w = 7.5 (High Text-Prompt Fidelity Regime)',
            rewrittenFormulaLatex:
              '\\hat{x}_0(7.5) = \\hat{x}_0(\\varnothing) + 7.5\\,\\Delta x_0,\\quad \\frac{\\tilde{\\sigma}_{7.5}^2}{\\sigma^2} = \\frac{1}{7.5 - 0.25(6.5)} = 0.17021',
            steps: [
              {
                id: 'd55t4-e3s1',
                title: 'Evaluate w = 7.5 State, Alignment A_7.5 & Variance Contraction',
                formulaRich: '$$\\hat{x}_0(7.5) = \\hat{x}_0(\\varnothing) + 7.5\\,\\Delta x_0$$',
                arithmeticRich:
                  'Building on {{d55t4-res-e2|w=3.0|Formula-Defined}}: $\\hat{x}_0(7.5) = [1.00, -0.90, 1.10, -0.95, 1.40]$ (notice Dim 3 $= 1.10$ and Dim 5 $= 1.40$ begin crossing the $[-1, 1]$ dynamic range threshold!). | Alignment jumps to $A_{7.5} = 0.23860 + 7.5(0.28688) = 2.39020$, while sample variance shrinks to $1 / 5.875 = 0.17021$ → {{d55t4-res-e3|\\hat{x}_0(7.5) = [1.00, -0.90, 1.10, -0.95, 1.40],\\; A_{7.5} = 2.39020,\\; \\tilde{\\sigma}_{7.5}^2/\\sigma^2 = 0.17021|Formula-Defined}}.',
                resultId: 'd55t4-res-e3',
                resultDisplay: 'w=7.5: x̂_0 = [1.00, -0.90, 1.10, -0.95, 1.40], A_7.5 = 2.39020, Var = 0.17021',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Extreme CFG w = 12.0 + Guidance Rescaling (Curing Oversaturation while Keeping Direction)',
            rewrittenFormulaLatex:
              '\\hat{x}_{0,\\text{res}}(12.0) = \\hat{x}_0(12.0) \\cdot \\frac{\\text{RMS}(\\hat{x}_0(1.0))}{\\text{RMS}(\\hat{x}_0(12.0))}',
            steps: [
              {
                id: 'd55t4-e4s1',
                title: 'Detect w = 12.0 Saturation & Apply RMS Guidance Rescaling',
                formulaRich: '$$\\hat{x}_{0,\\text{res}}(12.0) = \\hat{x}_0(12.0)\\,\\frac{S_1}{S_{12}}$$',
                arithmeticRich:
                  'From {{d55t4-res-e3|w=7.5|Formula-Defined}}, unrescaled $\\hat{x}_0(12.0) = [1.54, -1.35, 1.73, -1.49, 2.12]$ severely saturates ($\\|\\hat{x}_0(12.0)\\|_\\infty = 2.12 > 1.0$) with RMS amplitude $S_{12} = \\sqrt{13.9015 / 5} = 1.66742$. | Rescaling by $S_1 / S_{12} = 0.24718 / 1.66742 = 0.14824$ yields $\\hat{x}_{0,\\text{res}}(12.0) = [0.22830, -0.20013, 0.25646, -0.22088, 0.31428]$ — preserving the exact $w=12.0$ cosine prompt direction ($\\cos\\theta = 0.99985$) while restoring every coordinate safely inside $[-1, 1]$! → {{d55t4-res-e4|\\hat{x}_{0,\\text{res}}(12.0) = [0.22830, -0.20013, 0.25646, -0.22088, 0.31428],\\; \\|\\hat{x}_{0,\\text{res}}\\|_\\infty = 0.31428 \\le 1|Formula-Defined}}.',
                resultId: 'd55t4-res-e4',
                resultDisplay: 'w=12.0 Rescaled: x̂_0,res = [0.22830, -0.20013, 0.25646, -0.22088, 0.31428]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Sweeping $w$ from $1.0$ to $12.0$ increases prompt alignment while compressing effective sample variance from $1.00000$ to $0.10811$; applying Guidance Rescaling at $w = 12.0$ produces {{d55t4-res-e4|\\hat{x}_{0,\\text{res}}(12.0) = [0.22830, -0.20013, 0.25646, -0.22088, 0.31428]|Formula-Defined}}, preserving the high-fidelity direction without dynamic-range clipping.',
      },
      pythonCode: `import numpy as np

x0_uncond = np.array([0.10, -0.15, 0.05, -0.05, 0.20])
dx0 = np.array([0.12, -0.10, 0.14, -0.12, 0.16])
e_text = np.array([0.48, -0.36, 0.52, -0.40, 0.453])
rho = 0.25

s1 = np.sqrt(np.mean((x0_uncond + 1.0 * dx0) ** 2))
for w in [1.0, 3.0, 7.5, 12.0]:
    xw = x0_uncond + w * dx0
    align = float(e_text @ xw)
    var_ratio = 1.0 / (w - rho * (w - 1.0))
    print(f"w={w:4.1f}: max|x|={np.max(np.abs(xw)):.2f}, align={align:.5f}, var_ratio={var_ratio:.5f}")

x12 = x0_uncond + 12.0 * dx0
s12 = np.sqrt(np.mean(x12 ** 2))
print("Rescaled w=12.0:", np.round(x12 * (s1 / s12), 5).tolist())`,
      pythonExpectedOutput: `w= 1.0: max|x|=0.36, align=0.52548, var_ratio=1.00000
w= 3.0: max|x|=0.68, align=1.09924, var_ratio=0.40000
w= 7.5: max|x|=1.40, align=2.39020, var_ratio=0.17021
w=12.0: max|x|=2.12, align=3.68116, var_ratio=0.10811
Rescaled w=12.0: [0.2283, -0.20013, 0.25646, -0.22088, 0.31428]`,
      recap: [
        'Increasing CFG scale $w$ contracts the effective conditional covariance as $\\tilde{\\sigma}_w^2 \\approx \\sigma^2 / w$, trading sample diversity for mode sharpness.',
        'At moderate $w \\in [1.5, 3.0]$, FID reaches its minimum; at higher $w \\in [5.0, 8.0]$, CLIP prompt alignment peaks.',
        'At extreme $w > 8$, extrapolated latents exceed $[-1, 1]$, requiring Dynamic Thresholding (Imagen) or Standard-Deviation Guidance Rescaling.',
      ],
      traceEdges: [
        { from: 'd55t4-term-pareto', to: 'd55t4-res-init' },
        { from: 'd55t4-term-prec', to: 'd55t4-res-e2' },
        { from: 'd55t4-term-mean', to: 'd55t4-res-e3' },
        { from: 'd55t4-term-rescale', to: 'd55t4-res-e4' },
        { from: 'd55t4-res-init', to: 'd55t4-res-e1' },
        { from: 'd55t4-res-e1', to: 'd55t4-res-e2' },
        { from: 'd55t4-res-e2', to: 'd55t4-res-e3' },
        { from: 'd55t4-res-e3', to: 'd55t4-res-e4' },
      ],
    },
  ],
};
