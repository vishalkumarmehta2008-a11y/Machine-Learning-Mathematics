import { DayModule } from '../types/notes';

export const day49Module: DayModule = {
  dayNumber: 49,
  title: 'DDPM Forward Process & Analytical Marginals',
  shortLabel: 'DDPM Forward & Marginals',
  mlApplication: 'Denoising Diffusion Probabilistic Models (DDPM) Forward Math',
  topics: [
    // =========================================================================
    // TOPIC 1: Forward Markov Noising Chain q(x_t | x_{t-1}) with Variance Schedule β_t
    // =========================================================================
    {
      id: 'd49t1',
      dayNumber: 49,
      topicNumber: 1,
      title: 'Forward Markov Noising Chain q(x_t | x_{t-1}) with Variance Schedule β_t',
      subtitle:
        'Autoregressive Gaussian diffusion transitions, variance-preserving drift √(1 − β_t), and step-by-step latent corruption toward isotropic white noise',
      definition:
        'In a **Denoising Diffusion Probabilistic Model (DDPM)** (Sohl-Dickstein et al., 2015; Ho et al., 2020), the **Forward (Diffusion) Process** is a fixed first-order Markov chain $q(x_{1:T} \\mid x_0) = \\prod_{t=1}^T {{d49t1-term-qstep|q(x_t \\mid x_{t-1})|Formula-Defined}}$ that gradually destroys the structure of a clean data sample $x_0 \\sim q(x_0)$ over $T$ discrete timesteps according to a pre-defined **Variance Schedule** $\\{\\beta_t \\in (0, 1)\\}_{t=1}^T$. At each step $t$, the transition kernel scales the previous state by the retention factor $\\sqrt{\\alpha_t} = \\sqrt{1 - \\beta_t}$ and injects independent Gaussian noise with variance {{d49t1-term-beta|\\beta_t|User-Defined}}: $q(x_t \\mid x_{t-1}) = \\mathcal{N}(x_t; \\sqrt{1 - \\beta_t}\\,x_{t-1},\\, \\beta_t I_d)$.',
      roleInML:
        'Why multiply $x_{t-1}$ by $\\sqrt{1 - \\beta_t}$ instead of simply adding noise $x_{t-1} + \\sqrt{\\beta_t}\\epsilon_t$? Without the $\\sqrt{1 - \\beta_t}$ shrinkage factor (the **Variance-Preserving** design), the total variance of $x_t$ would explode linearly as $1 + \\sum_{s=1}^t \\beta_s$. Scaling by {{d49t1-term-alpha|\\sqrt{1 - \\beta_t}|Formula-Defined}} guarantees that if $\\text{Var}(x_{t-1}) = I_d$, then $\\text{Var}(x_t) = (1 - \\beta_t)I_d + \\beta_t I_d = I_d$, keeping latent activations strictly unit-variance across all $T = 1000$ diffusion steps in Stable Diffusion, Imagen, and Sora.',
      mathWorking: {
        mainFormulaLatex:
          'q(x_t \\mid x_{t-1}) = \\mathcal{N}\\!\\left(x_t;\\, \\sqrt{1 - \\beta_t}\\,x_{t-1},\\, \\beta_t I_d\\right) \\iff x_t = \\sqrt{\\alpha_t}\\,x_{t-1} + \\sqrt{\\beta_t}\\,\\epsilon_t,\\quad \\alpha_t = 1 - \\beta_t',
        clickableTerms: [
          {
            id: 'd49t1-term-qstep',
            latex: 'q(x_t \\mid x_{t-1})',
            label: 'Single-Step Forward Markov Kernel',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t1-term-beta',
            latex: '\\beta_t \\in (0, 1)',
            label: 'Step Noise Variance Schedule',
            tag: 'User-Defined',
          },
          {
            id: 'd49t1-term-alpha',
            latex: '\\sqrt{\\alpha_t} = \\sqrt{1 - \\beta_t}',
            label: 'Signal Retention Drift Factor',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t1-term-xt',
            latex: 'x_t = \\sqrt{\\alpha_t}x_{t-1} + \\sqrt{\\beta_t}\\epsilon_t',
            label: 'Reparameterized Forward Step',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (First-Order Markov Factorization)**: By the Markov property, $x_t$ depends only on $x_{t-1}$, so the joint forward trajectory factorizes into $q(x_{1:T} \\mid x_0) = \\prod_{t=1}^T {{d49t1-term-qstep|q(x_t \\mid x_{t-1})|Formula-Defined}}$.',
          '**Step 2 (Signal Shrinkage & Noise Injection)**: Defining $\\alpha_t = 1 - {{d49t1-term-beta|\\beta_t|User-Defined}}$, each step applies the affine reparameterization {{d49t1-term-xt|x_t = \\sqrt{\\alpha_t}x_{t-1} + \\sqrt{\\beta_t}\\epsilon_t|Formula-Defined}} where $\\epsilon_t \\sim \\mathcal{N}(0, I_d)$.',
          '**Step 3 (Exact Unit-Variance Preservation Proof)**: If $\\mathbb{E}[x_{t-1}] = 0$ and $\\text{Cov}(x_{t-1}) = I_d$ independent of $\\epsilon_t$, then $\\text{Cov}(x_t) = (\\sqrt{1-\\beta_t})^2 I_d + (\\sqrt{\\beta_t})^2 I_d = (1 - \\beta_t + \\beta_t)I_d = I_d$.',
        ],
      },
      visual: {
        kind: 'd49t1_ddpm_markov_chain_3d',
        title: 'Interactive Forward Markov Noising Chain q(x_t | x_{t-1}) & Variance Preservation',
        caption:
          'Adjust the step variance β_t to inspect how the retention drift √(1 − β_t) shrinks the clean signal mean while the noise injection √β_t maintains exact unit total variance.',
        is3D: false,
        controls: [
          {
            id: 'beta',
            label: 'Forward Step Variance (β_t)',
            min: 0.02,
            max: 0.5,
            step: 0.02,
            defaultValue: 0.19,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Step Forward Markov Noising Trajectory Across 5 Latent Channels',
        problemStatement:
          'A 5D latent patch starts at clean state $x_0 = [2.000, -1.500, 1.200, -0.800, 1.600]^T$. The $4 \\times 5$ matrix $M_{\\text{markov}}$ stores the clean vector $x_0$ (Row 1), the 4-step retention/noise schedule parameters & Step-1 noise draw $\\epsilon_1$ (Row 2), the Step-2 noise draw $\\epsilon_2$ (Row 3), and the Step-3/Step-4 noise draws (Row 4) with step variances $\\beta_1 = 0.19, \\beta_2 = 0.36, \\beta_3 = 0.51, \\beta_4 = 0.64$ (so $\\sqrt{\\alpha_1} = 0.90, \\sqrt{\\alpha_2} = 0.80, \\sqrt{\\alpha_3} = 0.70, \\sqrt{\\alpha_4} = 0.60$). Execute 4 sequential forward Markov transitions $x_t = \\sqrt{\\alpha_t} x_{t-1} + \\sqrt{\\beta_t}\\epsilon_t$ across Epochs 1 to 4.',
        matrices: [
          {
            id: 'd49t1-M',
            symbol: 'M_markov',
            label: '5D Clean Latent x_0 & Step Noise Draws ε_1..ε_4 (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Clean Latent x_0)',
              'Row 2 (Step-1 Noise ε_1)',
              'Row 3 (Step-2 Noise ε_2)',
              'Row 4 (Step-3/4 Noise ε_3)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [2.001, -1.501, 1.201, -0.801, 1.601],
              [0.501, -0.401, 0.301, -0.201, 0.601],
              [-0.601, 0.701, -0.501, 0.401, -0.301],
              [0.251, -0.351, 0.451, -0.151, 0.551],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd49t1-M',
          },
        ],
        givenValuesRich:
          'Clean latent $x_0 = [2.00, -1.50, 1.20, -0.80, 1.60]$ (Row 1 rounded), variance schedule {{d49t1-b1|\\beta_1 = 0.19|User-Defined}} ($\\sqrt{\\alpha_1}=0.90, \\sqrt{\\beta_1}\\approx 0.43589$), {{d49t1-b2|\\beta_2 = 0.36|User-Defined}} ($\\sqrt{\\alpha_2}=0.80, \\sqrt{\\beta_2}=0.60$), {{d49t1-b3|\\beta_3 = 0.51|User-Defined}} ($\\sqrt{\\alpha_3}=0.70, \\sqrt{\\beta_3}\\approx 0.71414$), and {{d49t1-b4|\\beta_4 = 0.64|User-Defined}} ($\\sqrt{\\alpha_4}=0.60, \\sqrt{\\beta_4}=0.80$).',
        steps: [
          {
            id: 'd49t1-s1',
            title: 'Verify Variance-Preserving Condition α_t + β_t = 1 Across All 4 Steps',
            formulaRich:
              '$$\\alpha_t = 1 - {{d49t1-term-beta|\\beta_t|User-Defined}},\\quad (\\sqrt{\\alpha_t})^2 + (\\sqrt{\\beta_t})^2 = 1$$',
            arithmeticRich:
              'Using clean state {{d49t1-M-r0c0|2.001|User-Defined}}, {{d49t1-M-r0c1|-1.501|User-Defined}}, {{d49t1-M-r0c2|1.201|User-Defined}}, {{d49t1-M-r0c3|-0.801|User-Defined}}, {{d49t1-M-r0c4|1.601|User-Defined}} ($x_0 = [2.00, -1.50, 1.20, -0.80, 1.60]$): | Step 1: $\\alpha_1 = 1 - {{d49t1-b1|0.19|User-Defined}} = 0.81 \\implies \\sqrt{\\alpha_1} = 0.90000,\\, \\sqrt{\\beta_1} = 0.43589$. | Step 2: $\\alpha_2 = 1 - {{d49t1-b2|0.36|User-Defined}} = 0.64 \\implies \\sqrt{\\alpha_2} = 0.80000,\\, \\sqrt{\\beta_2} = 0.60000$. | Step 3: $\\alpha_3 = 1 - {{d49t1-b3|0.51|User-Defined}} = 0.49 \\implies \\sqrt{\\alpha_3} = 0.70000,\\, \\sqrt{\\beta_3} = 0.71414$. | Step 4: $\\alpha_4 = 1 - {{d49t1-b4|0.64|User-Defined}} = 0.36 \\implies \\sqrt{\\alpha_4} = 0.60000,\\, \\sqrt{\\beta_4} = 0.80000$. | Total variance factor at every transition: {{d49t1-res-init|\\alpha_t + \\beta_t = [1.00000, 1.00000, 1.00000, 1.00000]|Formula-Defined}}.',
            resultId: 'd49t1-res-init',
            resultDisplay: 'α_t + β_t = [1.00000, 1.00000, 1.00000, 1.00000]',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Markov Transition t = 1 (β_1 = 0.19, √α_1 = 0.90)',
            rewrittenFormulaLatex:
              'x_1 = \\sqrt{1 - \\beta_1}\\,x_0 + \\sqrt{\\beta_1}\\,\\epsilon_1 = 0.90\\,x_0 + 0.43589\\,\\epsilon_1',
            steps: [
              {
                id: 'd49t1-e1s1',
                title: 'Apply Step-1 Forward Transition Kernel q(x_1 | x_0)',
                formulaRich: '$$x_1 = 0.90\\,x_0 + 0.43589\\,\\epsilon_1$$',
                arithmeticRich:
                  'Using Step-1 noise draw {{d49t1-M-r1c0|0.501|User-Defined}}, {{d49t1-M-r1c1|-0.401|User-Defined}}, {{d49t1-M-r1c2|0.301|User-Defined}}, {{d49t1-M-r1c3|-0.201|User-Defined}}, {{d49t1-M-r1c4|0.601|User-Defined}} ($\\epsilon_1 = [0.50, -0.40, 0.30, -0.20, 0.60]$) and {{d49t1-res-init|α_1=0.81|Formula-Defined}}: | $x_{1,1} = 0.90(2.00) + 0.43589(0.50) = 1.80000 + 0.21794 = 2.01794$. | $x_{1,2} = 0.90(-1.50) + 0.43589(-0.40) = -1.35000 - 0.17436 = -1.52436$. | $x_{1,3} = 0.90(1.20) + 0.43589(0.30) = 1.08000 + 0.13077 = 1.21077$. | $x_{1,4} = 0.90(-0.80) + 0.43589(-0.20) = -0.72000 - 0.08718 = -0.80718$. | $x_{1,5} = 0.90(1.60) + 0.43589(0.60) = 1.44000 + 0.26153 = 1.70153$ → {{d49t1-res-e1|x_1 = [2.01794, -1.52436, 1.21077, -0.80718, 1.70153]|Formula-Defined}}.',
                resultId: 'd49t1-res-e1',
                resultDisplay: 'x_1 = [2.01794, -1.52436, 1.21077, -0.80718, 1.70153]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Markov Transition t = 2 (β_2 = 0.36, √α_2 = 0.80)',
            rewrittenFormulaLatex:
              'x_2 = \\sqrt{1 - \\beta_2}\\,x_1 + \\sqrt{\\beta_2}\\,\\epsilon_2 = 0.80\\,x_1 + 0.60\\,\\epsilon_2',
            steps: [
              {
                id: 'd49t1-e2s1',
                title: 'Apply Step-2 Forward Transition Kernel q(x_2 | x_1)',
                formulaRich: '$$x_2 = 0.80\\,{{d49t1-res-e1|x_1|Formula-Defined}} + 0.60\\,\\epsilon_2$$',
                arithmeticRich:
                  'Using Step-2 noise draw {{d49t1-M-r2c0|-0.601|User-Defined}}, {{d49t1-M-r2c1|0.701|User-Defined}}, {{d49t1-M-r2c2|-0.501|User-Defined}}, {{d49t1-M-r2c3|0.401|User-Defined}}, {{d49t1-M-r2c4|-0.301|User-Defined}} ($\\epsilon_2 = [-0.60, 0.70, -0.50, 0.40, -0.30]$): | $x_{2,1} = 0.80(2.01794) + 0.60(-0.60) = 1.61436 - 0.36000 = 1.25436$. | $x_{2,2} = 0.80(-1.52436) + 0.60(0.70) = -1.21948 + 0.42000 = -0.79948$. | $x_{2,3} = 0.80(1.21077) + 0.60(-0.50) = 0.96861 - 0.30000 = 0.66861$. | $x_{2,4} = 0.80(-0.80718) + 0.60(0.40) = -0.64574 + 0.24000 = -0.40574$. | $x_{2,5} = 0.80(1.70153) + 0.60(-0.30) = 1.36123 - 0.18000 = 1.18123$ → {{d49t1-res-e2|x_2 = [1.25436, -0.79948, 0.66861, -0.40574, 1.18123]|Formula-Defined}}.',
                resultId: 'd49t1-res-e2',
                resultDisplay: 'x_2 = [1.25436, -0.79948, 0.66861, -0.40574, 1.18123]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Markov Transition t = 3 (β_3 = 0.51, √α_3 = 0.70)',
            rewrittenFormulaLatex:
              'x_3 = \\sqrt{1 - \\beta_3}\\,x_2 + \\sqrt{\\beta_3}\\,\\epsilon_3 = 0.70\\,x_2 + 0.71414\\,\\epsilon_3',
            steps: [
              {
                id: 'd49t1-e3s1',
                title: 'Apply Step-3 Forward Transition Kernel q(x_3 | x_2)',
                formulaRich: '$$x_3 = 0.70\\,{{d49t1-res-e2|x_2|Formula-Defined}} + 0.71414\\,\\epsilon_3$$',
                arithmeticRich:
                  'Using Step-3 noise draw {{d49t1-M-r3c0|0.251|User-Defined}}, {{d49t1-M-r3c1|-0.351|User-Defined}}, {{d49t1-M-r3c2|0.451|User-Defined}}, {{d49t1-M-r3c3|-0.151|User-Defined}}, {{d49t1-M-r3c4|0.551|User-Defined}} ($\\epsilon_3 = [0.25, -0.35, 0.45, -0.15, 0.55]$): | $x_{3,1} = 0.70(1.25436) + 0.71414(0.25) = 0.87805 + 0.17854 = 1.05658$. | $x_{3,2} = 0.70(-0.79948) + 0.71414(-0.35) = -0.55964 - 0.24995 = -0.80959$. | $x_{3,3} = 0.70(0.66861) + 0.71414(0.45) = 0.46803 + 0.32136 = 0.78939$. | $x_{3,4} = 0.70(-0.40574) + 0.71414(-0.15) = -0.28402 - 0.10712 = -0.39114$. | $x_{3,5} = 0.70(1.18123) + 0.71414(0.55) = 0.82686 + 0.39278 = 1.21964$ → {{d49t1-res-e3|x_3 = [1.05658, -0.80959, 0.78939, -0.39114, 1.21964]|Formula-Defined}}.',
                resultId: 'd49t1-res-e3',
                resultDisplay: 'x_3 = [1.05658, -0.80959, 0.78939, -0.39114, 1.21964]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Markov Transition t = 4 (β_4 = 0.64, √α_4 = 0.60, ε_4 = 0)',
            rewrittenFormulaLatex:
              '\\mathbb{E}[x_4 \\mid x_3] = \\sqrt{1 - \\beta_4}\\,x_3 = 0.60\\,x_3,\\quad \\bar{\\alpha}_4 = \\prod_{s=1}^4 \\alpha_s = 0.09145',
            steps: [
              {
                id: 'd49t1-e4s1',
                title: 'Compute Conditional Mean E[x_4 | x_3] & Cumulative Signal Retention ᾱ_4',
                formulaRich:
                  '$$\\mu_4 = 0.60\\,{{d49t1-res-e3|x_3|Formula-Defined}},\\quad \\bar{\\alpha}_4 = \\alpha_1 \\alpha_2 \\alpha_3 \\alpha_4$$',
                arithmeticRich:
                  'Applying Step-4 drift $\\sqrt{\\alpha_4} = 0.60$ to {{d49t1-res-e3|x_3|Formula-Defined}}: | $\\mu_4 = 0.60 \\times [1.05658, -0.80959, 0.78939, -0.39114, 1.21964] = [0.63395, -0.48575, 0.47364, -0.23468, 0.73178]$. | Cumulative signal power after 4 steps: $\\bar{\\alpha}_4 = 0.81 \\times 0.64 \\times 0.49 \\times 0.36 = 0.09145$ (only $9.15\\%$ of original variance remains, while $1 - \\bar{\\alpha}_4 = 90.85\\%$ is pure Gaussian noise) → {{d49t1-res-e4|\\mu_4 = [0.63395, -0.48575, 0.47364, -0.23468, 0.73178],\\; \\bar{\\alpha}_4 = 0.09145|Formula-Defined}}.',
                resultId: 'd49t1-res-e4',
                resultDisplay: 'μ_4 = [0.63395, -0.48575, 0.47364, -0.23468, 0.73178], ᾱ_4 = 0.09145',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Over 4 forward Markov transitions, the clean signal amplitude shrinks by $\\prod_{s=1}^4 \\sqrt{\\alpha_s} = 0.30240$ ({{d49t1-res-e4|\\bar{\\alpha}_4 = 0.09145|Formula-Defined}}), while each step preserves unit total variance $\\alpha_t + \\beta_t = 1$ so the terminal distribution converges smoothly to $\\mathcal{N}(0, I_5)$.',
      },
      pythonCode: `import numpy as np

x0 = np.array([2.00, -1.50, 1.20, -0.80, 1.60])
betas = [0.19, 0.36, 0.51, 0.64]
eps_list = [
    np.array([0.50, -0.40, 0.30, -0.20, 0.60]),
    np.array([-0.60, 0.70, -0.50, 0.40, -0.30]),
    np.array([0.25, -0.35, 0.45, -0.15, 0.55]),
    np.zeros(5),
]

x = x0.copy()
alpha_bar = 1.0
for t, (b, eps) in enumerate(zip(betas, eps_list), start=1):
    a = 1.0 - b
    alpha_bar *= a
    x = np.sqrt(a) * x + np.sqrt(b) * eps
    print(f"Step t={t} (alpha_bar={alpha_bar:.5f}): x_{t} = {np.round(x, 5).tolist()}")`,
      pythonExpectedOutput: `Step t=1 (alpha_bar=0.81000): x_1 = [2.01794, -1.52436, 1.21077, -0.80718, 1.70153]
Step t=2 (alpha_bar=0.51840): x_2 = [1.25436, -0.79948, 0.66861, -0.40574, 1.18123]
Step t=3 (alpha_bar=0.25402): x_3 = [1.05658, -0.80959, 0.78939, -0.39114, 1.21964]
Step t=4 (alpha_bar=0.09145): x_4 = [0.63395, -0.48575, 0.47364, -0.23468, 0.73178]`,
      recap: [
        'The DDPM forward process is a fixed Markov chain $q(x_t \\mid x_{t-1}) = \\mathcal{N}(\\sqrt{1-\\beta_t}x_{t-1}, \\beta_t I_d)$ with no learnable parameters.',
        'Scaling by $\\sqrt{1 - \\beta_t}$ makes the process **Variance-Preserving (VP)**: $(\\sqrt{1-\\beta_t})^2 + (\\sqrt{\\beta_t})^2 = 1$.',
        'As $\\bar{\\alpha}_T = \\prod_{t=1}^T (1 - \\beta_t) \\to 0$, $q(x_T \\mid x_0) \\to \\mathcal{N}(0, I_d)$ regardless of the complexity of the initial data distribution.',
      ],
      traceEdges: [
        { from: 'd49t1-term-beta', to: 'd49t1-res-init' },
        { from: 'd49t1-term-alpha', to: 'd49t1-res-init' },
        { from: 'd49t1-term-qstep', to: 'd49t1-res-e1' },
        { from: 'd49t1-term-xt', to: 'd49t1-res-e2' },
        { from: 'd49t1-res-init', to: 'd49t1-res-e1' },
        { from: 'd49t1-res-e1', to: 'd49t1-res-e2' },
        { from: 'd49t1-res-e2', to: 'd49t1-res-e3' },
        { from: 'd49t1-res-e3', to: 'd49t1-res-e4' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Closed-Form Analytical Marginal Derivation: x_t = √ᾱ_t x_0 + √(1−ᾱ_t)ε
    // =========================================================================
    {
      id: 'd49t2',
      dayNumber: 49,
      topicNumber: 2,
      title: 'Closed-Form Analytical Marginal Derivation: x_t = √ᾱ_t x_0 + √(1−ᾱ_t)ε',
      subtitle:
        'Sum-of-independent-Gaussians induction proof enabling O(1) random-timestep sampling during diffusion training',
      definition:
        'A remarkable mathematical property of the Gaussian forward chain is that we never need to unroll $t$ sequential steps during training. By recursively substituting $x_t = \\sqrt{\\alpha_t}x_{t-1} + \\sqrt{1-\\alpha_t}\\epsilon_t$ and merging independent zero-mean Gaussian terms via $\\mathcal{N}(0, \\sigma_1^2 I) + \\mathcal{N}(0, \\sigma_2^2 I) = \\mathcal{N}(0, (\\sigma_1^2 + \\sigma_2^2)I)$, the **Closed-Form Marginal Distribution** at any arbitrary timestep $t \\in \\{1, \\dots, T\\}$ is given analytically by {{d49t2-term-qmarg|q(x_t \\mid x_0) = \\mathcal{N}(x_t;\\, \\sqrt{\\bar{\\alpha}_t}\\,x_0,\\, (1 - \\bar{\\alpha}_t)I_d)|Formula-Defined}}, where {{d49t2-term-abar|\\bar{\\alpha}_t = \\prod_{s=1}^t \\alpha_s = \\prod_{s=1}^t (1 - \\beta_s)|Formula-Defined}} is the cumulative signal product.',
      roleInML:
        'If training a $T=1000$-step diffusion model required running $t$ forward pass steps to produce $x_t$, every SGD mini-batch would be $500\\times$ slower. Because {{d49t2-term-jump|x_t = \\sqrt{\\bar{\\alpha}_t}\\,x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon|Formula-Defined}} jumps directly from clean image $x_0$ to any noisy timestep $t$ in a single $O(1)$ vector operation using one standard normal draw $\\epsilon \\sim \\mathcal{N}(0, I_d)$, diffusion models can sample random timesteps $t \\sim \\text{Uniform}(\\{1,\\dots,T\\})$ independently for every image in a batch.',
      mathWorking: {
        mainFormulaLatex:
          'q(x_t \\mid x_0) = \\mathcal{N}\\!\\left(x_t;\\, \\sqrt{\\bar{\\alpha}_t}\\,x_0,\\, (1 - \\bar{\\alpha}_t)I_d\\right) \\iff x_t = \\sqrt{\\bar{\\alpha}_t}\\,x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon,\\quad \\bar{\\alpha}_t = \\prod_{s=1}^t (1 - \\beta_s)',
        clickableTerms: [
          {
            id: 'd49t2-term-qmarg',
            latex: 'q(x_t \\mid x_0)',
            label: 'Closed-Form Marginal Kernel',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t2-term-abar',
            latex: '\\bar{\\alpha}_t = \\prod_{s=1}^t \\alpha_s',
            label: 'Cumulative Signal Retention Product',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t2-term-noisevar',
            latex: '1 - \\bar{\\alpha}_t',
            label: 'Cumulative Noise Variance',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t2-term-jump',
            latex: 'x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\epsilon',
            label: 'O(1) One-Shot Noising Formula',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Base Case $t = 2$ Expansion)**: Substitute $x_1 = \\sqrt{\\alpha_1}x_0 + \\sqrt{1-\\alpha_1}\\epsilon_1$ into $x_2 = \\sqrt{\\alpha_2}x_1 + \\sqrt{1-\\alpha_2}\\epsilon_2$ to obtain $x_2 = \\sqrt{\\alpha_1\\alpha_2}x_0 + \\sqrt{\\alpha_2(1-\\alpha_1)}\\epsilon_1 + \\sqrt{1-\\alpha_2}\\epsilon_2$.',
          '**Step 2 (Gaussian Variance Addition Cancellation)**: Because $\\epsilon_1, \\epsilon_2 \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, I_d)$, the sum of the two noise terms is Gaussian with variance $\\alpha_2(1 - \\alpha_1) + (1 - \\alpha_2) = \\alpha_2 - \\alpha_1\\alpha_2 + 1 - \\alpha_2 = 1 - \\alpha_1\\alpha_2 = {{d49t2-term-noisevar|1 - \\bar{\\alpha}_2|Formula-Defined}}$.',
          '**Step 3 (General Induction to Arbitrary $t$)**: Repeating for $s = 1,\\dots,t$ yields {{d49t2-term-abar|\\bar{\\alpha}_t = \\prod_{s=1}^t \\alpha_s|Formula-Defined}} and the exact $O(1)$ one-shot jump {{d49t2-term-jump|x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\epsilon|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd49t2_closed_form_marginal_3d',
        title: 'Closed-Form Marginal q(x_t | x_0): Signal Scale √ᾱ_t vs. Noise Scale √(1 − ᾱ_t)',
        caption:
          'Slide the cumulative product ᾱ_t to inspect the exact circular identity (√ᾱ_t)² + (√(1 − ᾱ_t))² = 1 and the resulting 1-shot noisy sample x_t.',
        is3D: false,
        controls: [
          {
            id: 'alphaBar',
            label: 'Cumulative Signal Retention (ᾱ_t)',
            min: 0.01,
            max: 0.99,
            step: 0.01,
            defaultValue: 0.64,
          },
        ],
      },
      example: {
        scenarioTitle: 'One-Shot Closed-Form Marginal Sampling Across 5 Timesteps t ∈ {50, 200, 500, 750, 950}',
        problemStatement:
          'Evaluate the $O(1)$ closed-form marginal $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$ for clean scalar feature $x_0 = 2.50$ and standard normal draw $\\epsilon = -0.80$ across 5 diffusion timesteps $t \\in \\{50, 200, 500, 750, 950\\}$. The $4 \\times 5$ matrix $M_{\\text{marg}}$ stores the cumulative product $\\bar{\\alpha}_t$ (Row 1), the signal coefficient $\\sqrt{\\bar{\\alpha}_t}$ (Row 2), the noise coefficient $\\sqrt{1 - \\bar{\\alpha}_t}$ (Row 3), and the conditional mean $\\mu_t = \\sqrt{\\bar{\\alpha}_t}x_0$ (Row 4). Verify the circular unit-variance identity and compute the exact one-shot states $x_t$.',
        matrices: [
          {
            id: 'd49t2-M',
            symbol: 'M_marg',
            label: 'Closed-Form Marginal Coefficients Across 5 Timesteps (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Cumulative ᾱ_t)',
              'Row 2 (Signal Coeff √ᾱ_t)',
              'Row 3 (Noise Coeff √(1−ᾱ_t))',
              'Row 4 (Marginal Mean μ_t)',
            ],
            colLabels: ['t=50', 't=200', 't=500', 't=750', 't=950'],
            values: [
              [0.9216, 0.64, 0.36, 0.1296, 0.0144],
              [0.96, 0.8, 0.6, 0.3601, 0.12],
              [0.28, 0.6001, 0.8001, 0.93295, 0.99277],
              [2.4, 2.0, 1.5, 0.9, 0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd49t2-M',
          },
        ],
        givenValuesRich:
          'Clean scalar feature {{d49t2-x0|x_0 = 2.50|User-Defined}}, single Gaussian noise draw {{d49t2-eps|\\epsilon = -0.80|User-Defined}}, and cumulative retention products $\\bar{\\alpha}_t = [0.9216, 0.6400, 0.3600, 0.1296, 0.0144]$.',
        steps: [
          {
            id: 'd49t2-s1',
            title: 'Verify Unit Hypersphere Variance Identity (√ᾱ_t)² + (√(1−ᾱ_t))² = 1',
            formulaRich:
              '$$\\left(\\sqrt{{{d49t2-term-abar|\\bar{\\alpha}_t|Formula-Defined}}}\\right)^2 + \\left(\\sqrt{{{d49t2-term-noisevar|1 - \\bar{\\alpha}_t|Formula-Defined}}}\\right)^2 = \\bar{\\alpha}_t + (1 - \\bar{\\alpha}_t) = 1$$',
            arithmeticRich:
              'Using Row 1 ({{d49t2-M-r0c0|0.9216|User-Defined}}, {{d49t2-M-r0c1|0.64|User-Defined}}, {{d49t2-M-r0c2|0.36|User-Defined}}, {{d49t2-M-r0c3|0.1296|User-Defined}}, {{d49t2-M-r0c4|0.0144|User-Defined}}), Row 2 ({{d49t2-M-r1c0|0.96|User-Defined}}, {{d49t2-M-r1c1|0.8|User-Defined}}, {{d49t2-M-r1c2|0.6|User-Defined}}, {{d49t2-M-r1c3|0.3601|User-Defined}}, {{d49t2-M-r1c4|0.12|User-Defined}}), and Row 3 ({{d49t2-M-r2c0|0.28|User-Defined}}, {{d49t2-M-r2c1|0.6001|User-Defined}}, {{d49t2-M-r2c2|0.8001|User-Defined}}, {{d49t2-M-r2c3|0.93295|User-Defined}}, {{d49t2-M-r2c4|0.99277|User-Defined}}): | $t=50$: $0.96^2 + 0.28^2 = 0.9216 + 0.0784 = 1.00000$. | $t=200$: $0.80^2 + 0.60^2 = 0.6400 + 0.3600 = 1.00000$. | $t=500$: $0.60^2 + 0.80^2 = 0.3600 + 0.6400 = 1.00000$. | $t=750$: $0.36^2 + 0.93295^2 = 0.1296 + 0.8704 = 1.00000$. | $t=950$: $0.12^2 + 0.99277^2 = 0.0144 + 0.9856 = 1.00000$ → {{d49t2-res-circ|S_{\\text{sq}} = [1.00000, 1.00000, 1.00000, 1.00000, 1.00000]|Formula-Defined}}.',
            resultId: 'd49t2-res-circ',
            resultDisplay: 'S_sq = [1.00000, 1.00000, 1.00000, 1.00000, 1.00000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd49t2-s2',
            title: 'Compute Exact O(1) One-Shot Noisy States x_t = √ᾱ_t x_0 + √(1−ᾱ_t)ε',
            formulaRich:
              '$$x_t = \\mu_t + \\sqrt{1 - \\bar{\\alpha}_t}\\,{{d49t2-eps|\\epsilon|User-Defined}},\\quad \\mu_t = \\sqrt{\\bar{\\alpha}_t}\\,{{d49t2-x0|x_0|User-Defined}}$$',
            arithmeticRich:
              'Combining Row 4 marginal means ({{d49t2-M-r3c0|2.4|User-Defined}}, {{d49t2-M-r3c1|2.0|User-Defined}}, {{d49t2-M-r3c2|1.5|User-Defined}}, {{d49t2-M-r3c3|0.9|User-Defined}}, {{d49t2-M-r3c4|0.3|User-Defined}}) with noise scale $\\sqrt{1-\\bar{\\alpha}_t}\\times (-0.80)$: | $x_{50} = 2.40000 + 0.28000(-0.80) = 2.40000 - 0.22400 = 2.17600$. | $x_{200} = 2.00000 + 0.60000(-0.80) = 2.00000 - 0.48000 = 1.52000$. | $x_{500} = 1.50000 + 0.80000(-0.80) = 1.50000 - 0.64000 = 0.86000$. | $x_{750} = 0.90000 + 0.93295(-0.80) = 0.90000 - 0.74636 = 0.15364$. | $x_{950} = 0.30000 + 0.99277(-0.80) = 0.30000 - 0.79422 = -0.49422$ → {{d49t2-res-xt|x_t = [2.17600, 1.52000, 0.86000, 0.15364, -0.49422]|Formula-Defined}}.',
            resultId: 'd49t2-res-xt',
            resultDisplay: 'x_t = [2.17600, 1.52000, 0.86000, 0.15364, -0.49422]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'At every timestep $t$, the closed-form marginal satisfies {{d49t2-res-circ|(\\sqrt{\\bar{\\alpha}_t})^2 + (\\sqrt{1-\\bar{\\alpha}_t})^2 = 1|Formula-Defined}} and produces the exact noisy state {{d49t2-res-xt|x_t = [2.17600, 1.52000, 0.86000, 0.15364, -0.49422]|Formula-Defined}} in $O(1)$ time without unrolling the Markov chain.',
      },
      pythonCode: `import numpy as np

x0 = 2.50
eps = -0.80
alpha_bars = np.array([0.9216, 0.6400, 0.3600, 0.1296, 0.0144])
sig_coeff = np.sqrt(alpha_bars)
noise_coeff = np.sqrt(1.0 - alpha_bars)
x_t = sig_coeff * x0 + noise_coeff * eps

print("Circular sum (sig^2 + noise^2):", np.round(sig_coeff**2 + noise_coeff**2, 5).tolist())
print("One-shot noisy states x_t:", np.round(x_t, 5).tolist())`,
      pythonExpectedOutput: `Circular sum (sig^2 + noise^2): [1.0, 1.0, 1.0, 1.0, 1.0]
One-shot noisy states x_t: [2.176, 1.52, 0.86, 0.15364, -0.49422]`,
      recap: [
        'Because the sum of independent Gaussians is Gaussian, $t$ steps of forward diffusion collapse analytically into $q(x_t \\mid x_0) = \\mathcal{N}(\\sqrt{\\bar{\\alpha}_t}x_0, (1-\\bar{\\alpha}_t)I_d)$.',
        'Notice that $(\\sqrt{\\bar{\\alpha}_t}, \\sqrt{1-\\bar{\\alpha}_t}) = (\\cos\\phi_t, \\sin\\phi_t)$ traces a quarter-circle on the unit circle from $(1, 0)$ at $t=0$ to $(0, 1)$ at $t=T$.',
        'One-shot $O(1)$ marginal sampling enables parallelized mini-batch training across random timesteps $t \\sim \\text{Uniform}(\\{1,\\dots,T\\})$.',
      ],
      traceEdges: [
        { from: 'd49t2-term-abar', to: 'd49t2-res-circ' },
        { from: 'd49t2-term-noisevar', to: 'd49t2-res-circ' },
        { from: 'd49t2-term-qmarg', to: 'd49t2-res-xt' },
        { from: 'd49t2-term-jump', to: 'd49t2-res-xt' },
        { from: 'd49t2-res-circ', to: 'd49t2-res-xt' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Signal-to-Noise Ratio (SNR) Schedules: Linear vs. Cosine Noise Schedules
    // =========================================================================
    {
      id: 'd49t3',
      dayNumber: 49,
      topicNumber: 3,
      title: 'Signal-to-Noise Ratio (SNR) Schedules: Linear vs. Cosine Noise Schedules',
      subtitle:
        'Why Ho et al. linear β_t crushes ᾱ_t prematurely and how Nichol & Dhariwal’s cosine schedule log-SNR(t) preserves mid-trajectory information',
      definition:
        'From the closed-form marginal $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$, the instantaneous **Signal-to-Noise Ratio (SNR)** at timestep $t$ is the ratio of signal variance to noise variance: {{d49t3-term-snr|\\text{SNR}(t) = \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t}|Formula-Defined}}, often parameterized via its log-odds {{d49t3-term-logsnr|\\lambda_t = \\ln \\text{SNR}(t) = \\ln \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t}|Formula-Defined}}. While Ho et al. (2020) used a **Linear Schedule** $\\beta_t \\in [10^{-4}, 0.02]$, Nichol & Dhariwal (2021, *Improved DDPM*) proved that linear $\\beta_t$ destroys $\\bar{\\alpha}_t$ exponentially fast in the first half of the chain, leaving the last $25\\%$ of timesteps as redundant white noise. They introduced the **Cosine Schedule** {{d49t3-term-cosine|\\bar{\\alpha}_t^{\\text{cos}} = \\frac{f(t)}{f(0)},\\; f(t) = \\cos^2\\!\\left(\\frac{t/T + s}{1 + s}\\cdot \\frac{\\pi}{2}\\right)|Formula-Defined}} with offset $s = 0.008$.',
      roleInML:
        'In modern diffusion theory (Kingma et al., 2021 *Variational Diffusion Models*), the entire forward schedule is uniquely determined by the monotonically decreasing log-SNR curve $\\lambda_t = \\ln(\\bar{\\alpha}_t / (1-\\bar{\\alpha}_t))$, with $\\bar{\\alpha}_t = \\sigma(\\lambda_t)$ (the logistic sigmoid!). The cosine schedule produces a smooth linear-like decay of $\\bar{\\alpha}_t$ through the middle of training ($t/T \\approx 0.5$), dramatically improving FID and log-likelihood on high-resolution images and audio.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{SNR}(t) = \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t},\\quad \\lambda_t = \\ln \\text{SNR}(t),\\quad \\bar{\\alpha}_t^{\\text{cos}} = \\frac{\\cos^2\\!\\left(\\frac{t/T + s}{1 + s}\\frac{\\pi}{2}\\right)}{\\cos^2\\!\\left(\\frac{s}{1 + s}\\frac{\\pi}{2}\\right)}',
        clickableTerms: [
          {
            id: 'd49t3-term-snr',
            latex: '\\text{SNR}(t) = \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t}',
            label: 'Diffusion Signal-to-Noise Ratio',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t3-term-logsnr',
            latex: '\\lambda_t = \\ln \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t}',
            label: 'Log-SNR Coordinate (Logit of ᾱ_t)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t3-term-cosine',
            latex: '\\bar{\\alpha}_t^{\\text{cos}} = f(t)/f(0)',
            label: 'Nichol-Dhariwal Cosine Schedule',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t3-term-offset',
            latex: 's = 0.008',
            label: 'Small Boundary Offset Preventing β_1 → 0',
            tag: 'Constant',
          },
        ],
        explanationSteps: [
          '**Step 1 (Signal-to-Noise Variance Ratio)**: In $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$, signal power is $\\bar{\\alpha}_t$ and noise power is $1 - \\bar{\\alpha}_t$, giving {{d49t3-term-snr|\\text{SNR}(t) = \\bar{\\alpha}_t / (1 - \\bar{\\alpha}_t)|Formula-Defined}}.',
          '**Step 2 (Bijection with Logistic Sigmoid)**: Taking the natural log defines {{d49t3-term-logsnr|\\lambda_t = \\ln(\\bar{\\alpha}_t/(1-\\bar{\\alpha}_t))|Formula-Defined}}, which inverts cleanly to $\\bar{\\alpha}_t = \\frac{1}{1 + e^{-\\lambda_t}} = \\sigma(\\lambda_t)$ and $1 - \\bar{\\alpha}_t = \\sigma(-\\lambda_t)$.',
          '**Step 3 (Cosine Schedule Construction)**: Setting {{d49t3-term-cosine|\\bar{\\alpha}_t^{\\text{cos}} = f(t)/f(0)|Formula-Defined}} with {{d49t3-term-offset|s = 0.008|Constant}} keeps $\\bar{\\alpha}_{0.5T}^{\\text{cos}} \\approx 0.50$ at the midpoint ($\\lambda_{0.5T} \\approx 0$), whereas linear $\\beta_t$ collapses to $\\bar{\\alpha}_{0.5T}^{\\text{lin}} \\approx 0.08$.',
        ],
      },
      visual: {
        kind: 'd49t3_snr_linear_cosine_3d',
        title: 'Linear vs. Cosine Noise Schedules: ᾱ_t & Log-SNR λ_t = ln(ᾱ_t / (1 − ᾱ_t))',
        caption:
          'Compare how the Cosine schedule preserves ᾱ_t ≈ 0.50 at t/T = 0.5 (log-SNR ≈ 0) while the Linear schedule crushes ᾱ_t early in the trajectory.',
        is3D: false,
        controls: [
          {
            id: 'tFrac',
            label: 'Normalized Timestep (t / T)',
            min: 0.05,
            max: 0.95,
            step: 0.05,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Linear vs. Cosine ᾱ_t and Log-SNR Across 5 Normalized Timesteps t/T',
        problemStatement:
          'Evaluate the cumulative signal retention $\\bar{\\alpha}_t$ and $\\text{SNR}(t) = \\bar{\\alpha}_t / (1 - \\bar{\\alpha}_t)$ across 5 normalized timesteps $t/T \\in \\{0.10, 0.30, 0.50, 0.70, 0.90\\}$ for both the Linear schedule and the Cosine schedule. The $4 \\times 5$ matrix $M_{\\text{snr}}$ stores $\\bar{\\alpha}_t^{\\text{lin}}$ (Row 1), $\\bar{\\alpha}_t^{\\text{cos}}$ (Row 2), linear $\\text{SNR}_{\\text{lin}}(t)$ (Row 3), and cosine $\\text{SNR}_{\\text{cos}}(t)$ (Row 4). Compute the log-SNR profiles $\\lambda_t = \\ln \\text{SNR}(t)$ and midpoint retention gain.',
        matrices: [
          {
            id: 'd49t3-M',
            symbol: 'M_snr',
            label: 'Linear vs. Cosine ᾱ_t and SNR(t) Across 5 Timesteps (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Linear ᾱ_t^lin)',
              'Row 2 (Cosine ᾱ_t^cos)',
              'Row 3 (Linear SNR_lin)',
              'Row 4 (Cosine SNR_cos)',
            ],
            colLabels: ['t/T=0.10', 't/T=0.30', 't/T=0.50', 't/T=0.70', 't/T=0.90'],
            values: [
              [0.895, 0.405, 0.082, 0.0067, 0.00018],
              [0.968, 0.792, 0.496, 0.204, 0.0245],
              [8.52381, 0.68067, 0.08932, 0.00675, 0.000181],
              [30.25, 3.80769, 0.98413, 0.25628, 0.02512],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd49t3-M',
          },
        ],
        givenValuesRich:
          'Normalized timesteps $t/T \\in \\{0.10, 0.30, 0.50, 0.70, 0.90\\}$ and cosine boundary offset {{d49t3-s|s = 0.008|Constant}}.',
        steps: [
          {
            id: 'd49t3-s1',
            title: 'Verify SNR(t) = ᾱ_t / (1 − ᾱ_t) & Midpoint Retention Ratio at t/T = 0.50',
            formulaRich:
              '$$\\text{SNR}(t) = \\frac{\\bar{\\alpha}_t}{1 - \\bar{\\alpha}_t},\\quad R_{0.50} = \\frac{\\bar{\\alpha}_{0.50}^{\\text{cos}}}{\\bar{\\alpha}_{0.50}^{\\text{lin}}}$$',
            arithmeticRich:
              'Using Row 1 linear $\\bar{\\alpha}_t^{\\text{lin}}$ ({{d49t3-M-r0c0|0.895|User-Defined}}, {{d49t3-M-r0c1|0.405|User-Defined}}, {{d49t3-M-r0c2|0.082|User-Defined}}, {{d49t3-M-r0c3|0.0067|User-Defined}}, {{d49t3-M-r0c4|0.00018|User-Defined}}) and Row 2 cosine $\\bar{\\alpha}_t^{\\text{cos}}$ ({{d49t3-M-r1c0|0.968|User-Defined}}, {{d49t3-M-r1c1|0.792|User-Defined}}, {{d49t3-M-r1c2|0.496|User-Defined}}, {{d49t3-M-r1c3|0.204|User-Defined}}, {{d49t3-M-r1c4|0.0245|User-Defined}}): | At midpoint $t/T = 0.50$: $\\text{SNR}_{\\text{lin}}(0.50) = 0.082 / 0.918 = {{d49t3-M-r2c2|0.08932|User-Defined}}$, whereas $\\text{SNR}_{\\text{cos}}(0.50) = 0.496 / 0.504 = {{d49t3-M-r3c2|0.98413|User-Defined}}$. | Midpoint signal power ratio: $R_{0.50} = 0.496 / 0.082 = 6.04878\\times$ ($11.018\\times$ higher SNR under Cosine!) → {{d49t3-res-mid|R_{0.50} = 6.04878,\\; \\text{SNR}_{\\text{cos}}(0.50) = 0.98413|Formula-Defined}}.',
            resultId: 'd49t3-res-mid',
            resultDisplay: 'R_0.50 = 6.04878, SNR_cos(0.50) = 0.98413',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd49t3-s2',
            title: 'Compute Log-SNR Profiles λ_t = ln SNR(t) for Linear vs. Cosine Schedules',
            formulaRich:
              '$$\\lambda_t^{\\text{lin}} = \\ln \\text{SNR}_{\\text{lin}}(t),\\quad \\lambda_t^{\\text{cos}} = \\ln \\text{SNR}_{\\text{cos}}(t)$$',
            arithmeticRich:
              'Taking natural logs of Row 3 ({{d49t3-M-r2c0|8.52381|User-Defined}}, {{d49t3-M-r2c1|0.68067|User-Defined}}, {{d49t3-M-r2c2|0.08932|User-Defined}}, {{d49t3-M-r2c3|0.00675|User-Defined}}, {{d49t3-M-r2c4|0.000181|User-Defined}}) and Row 4 ({{d49t3-M-r3c0|30.25|User-Defined}}, {{d49t3-M-r3c1|3.80769|User-Defined}}, {{d49t3-M-r3c2|0.98413|User-Defined}}, {{d49t3-M-r3c3|0.25628|User-Defined}}, {{d49t3-M-r3c4|0.02512|User-Defined}}) with {{d49t3-s|s=0.008|Constant}}: | Linear log-SNR: $\\lambda^{\\text{lin}} = [\\ln(8.52381), \\ln(0.68067), \\ln(0.08932), \\ln(0.00675), \\ln(0.00018)] = [2.14286, -0.38468, -2.41553, -4.99821, -8.62237]$. | Cosine log-SNR: $\\lambda^{\\text{cos}} = [\\ln(30.25), \\ln(3.80769), \\ln(0.98413), \\ln(0.25628), \\ln(0.02512)] = {{d49t3-res-logsnr|[3.40950, 1.33702, -0.01600, -1.36148, -3.68410]|Formula-Defined}}$.',
            resultId: 'd49t3-res-logsnr',
            resultDisplay: 'λ_cos = [3.40950, 1.33702, -0.01600, -1.36148, -3.68410]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The Cosine schedule centers its log-SNR crossover $\\lambda_{0.50}^{\\text{cos}} = -0.01600 \\approx 0$ ({{d49t3-res-logsnr|\\lambda_{\\text{cos}}|Formula-Defined}}) right at $t/T = 0.50$, retaining {{d49t3-res-mid|6.05\\times|Formula-Defined}} more signal variance at the midpoint than the Linear schedule.',
      },
      pythonCode: `import numpy as np

ab_lin = np.array([0.895, 0.405, 0.082, 0.0067, 0.00018])
ab_cos = np.array([0.968, 0.792, 0.496, 0.204, 0.0245])

snr_lin = ab_lin / (1.0 - ab_lin)
snr_cos = ab_cos / (1.0 - ab_cos)
log_snr_lin = np.log(snr_lin)
log_snr_cos = np.log(snr_cos)

print("Midpoint ᾱ_cos / ᾱ_lin:", round(float(ab_cos[2] / ab_lin[2]), 5))
print("Linear log-SNR:", np.round(log_snr_lin, 5).tolist())
print("Cosine log-SNR:", np.round(log_snr_cos, 5).tolist())`,
      pythonExpectedOutput: `Midpoint ᾱ_cos / ᾱ_lin: 6.04878
Linear log-SNR: [2.14286, -0.38468, -2.41548, -4.9986, -8.62237]
Cosine log-SNR: [3.4095, 1.33702, -0.016, -1.36148, -3.68428]`,
      recap: [
        '$\\text{SNR}(t) = \\bar{\\alpha}_t / (1 - \\bar{\\alpha}_t)$ and $\\lambda_t = \\ln \\text{SNR}(t)$ provide a reparameterization-invariant coordinate for any variance-preserving diffusion schedule.',
        'Linear $\\beta_t$ causes $\\bar{\\alpha}_t$ to decay like $\\exp(-c t^2)$, destroying almost all signal before $t = 0.6T$.',
        'Nichol & Dhariwal’s cosine schedule $\\bar{\\alpha}_t^{\\text{cos}} \\propto \\cos^2(\\frac{t/T+s}{1+s}\\frac{\\pi}{2})$ keeps $\\lambda_t$ balanced around $0$ at $t = 0.5T$.',
      ],
      traceEdges: [
        { from: 'd49t3-term-snr', to: 'd49t3-res-mid' },
        { from: 'd49t3-term-cosine', to: 'd49t3-res-mid' },
        { from: 'd49t3-term-logsnr', to: 'd49t3-res-logsnr' },
        { from: 'd49t3-term-offset', to: 'd49t3-res-logsnr' },
        { from: 'd49t3-res-mid', to: 'd49t3-res-logsnr' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Deriving the Exact Tractable Posterior q(x_{t-1} | x_t, x_0) via Bayes' Rule
    // =========================================================================
    {
      id: 'd49t4',
      dayNumber: 49,
      topicNumber: 4,
      title: "Deriving the Exact Tractable Posterior q(x_{t-1} | x_t, x_0) via Bayes' Rule",
      subtitle:
        'Completing the Gaussian square to obtain the analytical reverse target mean μ̃_t(x_t, x_0) and variance β̃_t',
      definition:
        "While the unconditional reverse transition $q(x_{t-1} \\mid x_t)$ is intractable because it depends on the unknown data distribution $q(x_0)$, conditioning on the clean image $x_0$ makes the **Forward Posterior** {{d49t4-term-qpost|q(x_{t-1} \\mid x_t, x_0) = \\mathcal{N}(x_{t-1};\\, \\tilde{\\mu}_t(x_t, x_0),\\, \\tilde{\\beta}_t I_d)|Formula-Defined}} completely tractable! By Bayes' Rule and the Markov property, $q(x_{t-1} \\mid x_t, x_0) = \\frac{q(x_t \\mid x_{t-1})\\,q(x_{t-1} \\mid x_0)}{q(x_t \\mid x_0)}$. Completing the quadratic square in $x_{t-1}$ yields the exact posterior variance {{d49t4-term-betatilde|\\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\,\\beta_t|Formula-Defined}} and the exact posterior mean interpolation {{d49t4-term-mutilde|\\tilde{\\mu}_t(x_t, x_0) = \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1 - \\bar{\\alpha}_t}\\,x_0 + \\frac{\\sqrt{\\alpha_t}(1 - \\bar{\\alpha}_{t-1})}{1 - \\bar{\\alpha}_t}\\,x_t|Formula-Defined}}.",
      roleInML:
        'This closed-form Gaussian posterior $q(x_{t-1} \\mid x_t, x_0)$ is the mathematical cornerstone of diffusion training: during training we know $x_0$, so we can compute $\\tilde{\\mu}_t(x_t, x_0)$ and $\\tilde{\\beta}_t$ analytically and train our neural network $p_\\theta(x_{t-1} \\mid x_t)$ to match this exact Gaussian target via closed-form KL divergence.',
      mathWorking: {
        mainFormulaLatex:
          'q(x_{t-1} \\mid x_t, x_0) = \\mathcal{N}\\!\\left(x_{t-1};\\, \\tilde{\\mu}_t(x_t, x_0),\\, \\tilde{\\beta}_t I_d\\right),\\quad \\tilde{\\mu}_t = \\underbrace{\\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1 - \\bar{\\alpha}_t}}_{c_0}\\,x_0 + \\underbrace{\\frac{\\sqrt{\\alpha_t}(1 - \\bar{\\alpha}_{t-1})}{1 - \\bar{\\alpha}_t}}_{c_t}\\,x_t,\\quad \\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\beta_t',
        clickableTerms: [
          {
            id: 'd49t4-term-qpost',
            latex: 'q(x_{t-1} \\mid x_t, x_0)',
            label: 'Tractable Forward Posterior',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t4-term-mutilde',
            latex: '\\tilde{\\mu}_t(x_t, x_0) = c_0 x_0 + c_t x_t',
            label: 'Posterior Mean Linear Combination',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t4-term-c0',
            latex: 'c_0 = \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1 - \\bar{\\alpha}_t}',
            label: 'Clean Data Weight in Posterior Mean',
            tag: 'Formula-Defined',
          },
          {
            id: 'd49t4-term-betatilde',
            latex: '\\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\beta_t',
            label: 'Posterior Variance (< β_t)',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          "**Step 1 (Bayes' Rule on Markov Triplet)**: Because $q(x_t \\mid x_{t-1}, x_0) = q(x_t \\mid x_{t-1})$, Bayes' Rule gives $\\ln q(x_{t-1} \\mid x_t, x_0) = \\ln q(x_t \\mid x_{t-1}) + \\ln q(x_{t-1} \\mid x_0) - \\ln q(x_t \\mid x_0)$.",
          '**Step 2 (Precision Addition for $\\tilde{\\beta}_t$)**: Adding the quadratic precisions in $x_{t-1}$ gives $\\frac{1}{\\tilde{\\beta}_t} = \\frac{\\alpha_t}{\\beta_t} + \\frac{1}{1 - \\bar{\\alpha}_{t-1}} = \\frac{\\alpha_t(1 - \\bar{\\alpha}_{t-1}) + \\beta_t}{\\beta_t(1 - \\bar{\\alpha}_{t-1})} = \\frac{1 - \\bar{\\alpha}_t}{\\beta_t(1 - \\bar{\\alpha}_{t-1})}$, inverting to {{d49t4-term-betatilde|\\tilde{\\beta}_t = \\frac{1-\\bar{\\alpha}_{t-1}}{1-\\bar{\\alpha}_t}\\beta_t|Formula-Defined}}.',
          '**Step 3 (Linear Term Matching for $\\tilde{\\mu}_t$)**: Multiplying the linear coefficient $\\frac{\\sqrt{\\alpha_t}}{\\beta_t}x_t + \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}}{1-\\bar{\\alpha}_{t-1}}x_0$ by $\\tilde{\\beta}_t$ produces {{d49t4-term-mutilde|\\tilde{\\mu}_t(x_t, x_0) = c_0 x_0 + c_t x_t|Formula-Defined}} with {{d49t4-term-c0|c_0 = \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1-\\bar{\\alpha}_t}|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd49t4_tractable_posterior_3d',
        title: "Bayes' Rule Tractable Posterior q(x_{t-1} | x_t, x_0): Weights (c_0, c_t) & Shrinkage β̃_t / β_t",
        caption:
          'Adjust the previous cumulative retention ᾱ_{t-1} (for fixed β_t = 0.20) to see how the posterior mean shifts weight between x_0 and x_t and how β̃_t stays strictly smaller than β_t.',
        is3D: false,
        controls: [
          {
            id: 'alphaBarPrev',
            label: 'Previous Cumulative Retention (ᾱ_{t-1})',
            min: 0.1,
            max: 0.95,
            step: 0.05,
            defaultValue: 0.64,
          },
        ],
      },
      example: {
        scenarioTitle: '5D Tractable Posterior Mean μ̃_t(x_t, x_0) and Variance β̃_t Derivation',
        problemStatement:
          'At timestep $t$ with $\\beta_t = 0.20$ ($\\alpha_t = 0.80, \\sqrt{\\alpha_t} = 0.89443$) and $\\bar{\\alpha}_{t-1} = 0.64$ ($\\sqrt{\\bar{\\alpha}_{t-1}} = 0.80, \\bar{\\alpha}_t = \\alpha_t \\bar{\\alpha}_{t-1} = 0.512, 1 - \\bar{\\alpha}_t = 0.488$), compute the exact posterior variance $\\tilde{\\beta}_t$, posterior weights $(c_0, c_t)$, and 5D posterior mean $\\tilde{\\mu}_t(x_t, x_0)$. The $4 \\times 5$ matrix $M_{\\text{post}}$ stores the clean 5D vector $x_0$ (Row 1), the noisy 5D state $x_t$ (Row 2), the weighted clean contribution $c_0 x_0$ (Row 3), and the weighted noisy contribution $c_t x_t$ (Row 4).',
        matrices: [
          {
            id: 'd49t4-M',
            symbol: 'M_post',
            label: '5D Clean x_0, Noisy x_t & Posterior Mean Contributions (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Clean Vector x_0)',
              'Row 2 (Noisy State x_t)',
              'Row 3 (Clean Term c_0 x_0)',
              'Row 4 (Noisy Term c_t x_t)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [2.0, -1.5, 1.0, -0.5, 1.2],
              [1.1, -0.9, 0.8, -0.2, 0.7],
              [0.65574, -0.4918, 0.32787, -0.16393, 0.39344],
              [0.72597, -0.59398, 0.52798, -0.13199, 0.46198],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd49t4-M',
          },
        ],
        givenValuesRich:
          'Step variance {{d49t4-beta|\\beta_t = 0.20|User-Defined}} ($\\alpha_t = 0.80$), previous cumulative signal {{d49t4-abprev|\\bar{\\alpha}_{t-1} = 0.64|User-Defined}} ($1 - \\bar{\\alpha}_{t-1} = 0.36$), and current cumulative signal $\\bar{\\alpha}_t = 0.80(0.64) = 0.512$ ($1 - \\bar{\\alpha}_t = 0.488$).',
        steps: [
          {
            id: 'd49t4-s1',
            title: 'Compute Posterior Variance β̃_t and Interpolation Coefficients (c_0, c_t)',
            formulaRich:
              '$$\\tilde{\\beta}_t = \\frac{1 - {{d49t4-abprev|\\bar{\\alpha}_{t-1}|User-Defined}}}{1 - \\bar{\\alpha}_t}\\,{{d49t4-beta|\\beta_t|User-Defined}},\\quad c_0 = \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1 - \\bar{\\alpha}_t},\\quad c_t = \\frac{\\sqrt{\\alpha_t}(1 - \\bar{\\alpha}_{t-1})}{1 - \\bar{\\alpha}_t}$$',
            arithmeticRich:
              'Substituting $1 - \\bar{\\alpha}_{t-1} = 0.36$, $1 - \\bar{\\alpha}_t = 0.488$, $\\sqrt{\\bar{\\alpha}_{t-1}} = 0.80$, and $\\sqrt{\\alpha_t} = \\sqrt{0.80} = 0.89443$: | $\\tilde{\\beta}_t = \\frac{0.36}{0.488}(0.20) = 0.737705 \\times 0.20 = 0.14754 < \\beta_t = 0.20$. | Clean weight $c_0 = \\frac{0.80 \\times 0.20}{0.488} = \\frac{0.16}{0.488} = 0.32787$. | Noisy weight $c_t = \\frac{0.89443 \\times 0.36}{0.488} = \\frac{0.32199}{0.488} = 0.65982$ → {{d49t4-res-coeffs|\\tilde{\\beta}_t = 0.14754,\\; c_0 = 0.32787,\\; c_t = 0.65982|Formula-Defined}}.',
            resultId: 'd49t4-res-coeffs',
            resultDisplay: 'β̃_t = 0.14754, c_0 = 0.32787, c_t = 0.65982',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd49t4-s2',
            title: 'Evaluate Exact 5D Tractable Posterior Mean μ̃_t(x_t, x_0) = c_0 x_0 + c_t x_t',
            formulaRich:
              '$$\\tilde{\\mu}_t(x_t, x_0) = c_0\\,x_0 + c_t\\,x_t$$',
            arithmeticRich:
              'Using Row 1 $x_0$ ({{d49t4-M-r0c0|2.0|User-Defined}}, {{d49t4-M-r0c1|-1.5|User-Defined}}, {{d49t4-M-r0c2|1.0|User-Defined}}, {{d49t4-M-r0c3|-0.5|User-Defined}}, {{d49t4-M-r0c4|1.2|User-Defined}}), Row 2 $x_t$ ({{d49t4-M-r1c0|1.1|User-Defined}}, {{d49t4-M-r1c1|-0.9|User-Defined}}, {{d49t4-M-r1c2|0.8|User-Defined}}, {{d49t4-M-r1c3|-0.2|User-Defined}}, {{d49t4-M-r1c4|0.7|User-Defined}}), Row 3 $c_0 x_0$ ({{d49t4-M-r2c0|0.65574|User-Defined}}, {{d49t4-M-r2c1|-0.4918|User-Defined}}, {{d49t4-M-r2c2|0.32787|User-Defined}}, {{d49t4-M-r2c3|-0.16393|User-Defined}}, {{d49t4-M-r2c4|0.39344|User-Defined}}), and Row 4 $c_t x_t$ ({{d49t4-M-r3c0|0.72597|User-Defined}}, {{d49t4-M-r3c1|-0.59398|User-Defined}}, {{d49t4-M-r3c2|0.52798|User-Defined}}, {{d49t4-M-r3c3|-0.13199|User-Defined}}, {{d49t4-M-r3c4|0.46198|User-Defined}}): | $\\tilde{\\mu}_{t,1} = 0.65574 + 0.72597 = 1.38171$. | $\\tilde{\\mu}_{t,2} = -0.49180 - 0.59398 = -1.08578$. | $\\tilde{\\mu}_{t,3} = 0.32787 + 0.52798 = 0.85585$. | $\\tilde{\\mu}_{t,4} = -0.16393 - 0.13199 = -0.29593$. | $\\tilde{\\mu}_{t,5} = 0.39344 + 0.46198 = 0.85543$ → {{d49t4-res-mutilde|\\tilde{\\mu}_t = [1.38171, -1.08578, 0.85585, -0.29593, 0.85543]|Formula-Defined}}.',
            resultId: 'd49t4-res-mutilde',
            resultDisplay: 'μ̃_t = [1.38171, -1.08578, 0.85585, -0.29593, 0.85543]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Conditioning on $x_0$ reduces the reverse step uncertainty from $\\beta_t = 0.20$ to {{d49t4-res-coeffs|\\tilde{\\beta}_t = 0.14754|Formula-Defined}} and anchors the analytical posterior mean at {{d49t4-res-mutilde|\\tilde{\\mu}_t = [1.38171, -1.08578, 0.85585, -0.29593, 0.85543]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

beta_t = 0.20
alpha_t = 1.0 - beta_t
ab_prev = 0.64
ab_curr = alpha_t * ab_prev

beta_tilde = ((1.0 - ab_prev) / (1.0 - ab_curr)) * beta_t
c0 = (np.sqrt(ab_prev) * beta_t) / (1.0 - ab_curr)
ct = (np.sqrt(alpha_t) * (1.0 - ab_prev)) / (1.0 - ab_curr)

x0 = np.array([2.0, -1.5, 1.0, -0.5, 1.2])
xt = np.array([1.1, -0.9, 0.8, -0.2, 0.7])
mu_tilde = c0 * x0 + ct * xt

print(f"beta_tilde={beta_tilde:.5f} | c0={c0:.5f} | ct={ct:.5f}")
print("Posterior mean mu_tilde:", np.round(mu_tilde, 5).tolist())`,
      pythonExpectedOutput: `beta_tilde=0.14754 | c0=0.32787 | ct=0.65982
Posterior mean mu_tilde: [1.38171, -1.08578, 0.85585, -0.29593, 0.85543]`,
      recap: [
        "By Bayes' Rule, $q(x_{t-1} \\mid x_t, x_0) \\propto q(x_t \\mid x_{t-1})\\,q(x_{t-1} \\mid x_0)$ is a product of two Gaussians in $x_{t-1}$.",
        'The posterior variance $\\tilde{\\beta}_t = \\frac{1-\\bar{\\alpha}_{t-1}}{1-\\bar{\\alpha}_t}\\beta_t$ is deterministic and strictly smaller than $\\beta_t$.',
        'The posterior mean $\\tilde{\\mu}_t(x_t, x_0) = c_0 x_0 + c_t x_t$ is a convex-like linear combination of the clean image $x_0$ and current noisy state $x_t$.',
      ],
      traceEdges: [
        { from: 'd49t4-term-betatilde', to: 'd49t4-res-coeffs' },
        { from: 'd49t4-term-c0', to: 'd49t4-res-coeffs' },
        { from: 'd49t4-term-qpost', to: 'd49t4-res-mutilde' },
        { from: 'd49t4-term-mutilde', to: 'd49t4-res-mutilde' },
        { from: 'd49t4-res-coeffs', to: 'd49t4-res-mutilde' },
      ],
    },
  ],
};
