import type { DayModule } from '../types/notes';

export const day39Module: DayModule = {
  dayNumber: 39,
  title: 'Reparameterization Trick & Pathwise Derivatives',
  shortLabel: 'Reparameterization Trick',
  mlApplication: 'End-to-End Differentiable Backpropagation Through Random Latents',
  topics: [
    {
      id: 'd39t1',
      dayNumber: 39,
      topicNumber: 1,
      title: 'Non-Differentiable Stochastic Sampling Node Bottleneck in Computation Graphs',
      subtitle: 'Why Standard PyTorch/TF Autograd Halts Dead at z ~ N(μ, σ²) Inside Generative Encoders',
      definition:
        'A neural VAE encoder outputs mean $\\mu_\\phi(x)$ and scale $\\sigma_\\phi(x)$, then feeds sample $z \\sim \\mathcal{N}(\\mu_\\phi, \\sigma_\\phi^2)$ into the decoder to evaluate $\\mathcal{L}(z)$. Because random draw $z \\sim q_\\phi$ is a **stochastic node**, reverse-mode autodiff cannot push partial derivative $\\frac{\\partial z}{\\partial \\mu}$ or $\\frac{\\partial z}{\\partial \\sigma}$ backward across an unparameterized RNG call—leaving encoder parameters $\\phi$ with zero pathwise gradient!',
      roleInML:
        'Identifies why `.rsample()` exists alongside `.sample()` in PyTorch Distributions: calling un-reparameterized `.sample()` silently detaches $\\mu_\\phi, \\sigma_\\phi$ from the computation graph.',
      mathWorking: {
        mainFormulaLatex:
          '\\phi \\xrightarrow{\\text{enc}} (\\mu_\\phi, \\sigma_\\phi) \\xrightarrow{z \\sim \\mathcal{N}(\\mu_\\phi,\\sigma_\\phi^2) \\;\\text{(BLOCKED)}} \\mathcal{L}(z) \\implies \\frac{\\partial z}{\\partial \\phi} \\text{ undefined (Graph Broken)}',
        clickableTerms: [
          { id: 'd39t1-term-block', latex: 'z \\sim q_\\phi(z\\mid x)', label: 'Blocked Stochastic RNG Node' },
          { id: 'd39t1-term-loss', latex: '\\mathbb{E}[(z - x_{\\text{tgt}})^2]', label: 'Downstream Decoder Loss' },
        ],
        explanationSteps: [
          'Observe forward latent samples $z$ (Row 2) generated from encoder $(\\mu=0.80, \\sigma=0.45)$ producing {{d39t1-term-loss|mean reconstruction MSE = 0.48393|Formula-Defined}}.',
          'Trace backward flow across {{d39t1-term-block|blocked stochastic node z ~ N(μ, σ²)|Formula-Defined}}: decoder weights receive gradient $\\partial \\mathcal{L}/\\partial z$, yet zero chain-rule signal passes through `.sample()` to $(\\mu, \\sigma)$.',
        ],
      },
      visual: {
        kind: 'd39t1_stochastic_node_3d',
        title: 'Computation Graph Gradient Flow: Blocked .sample() vs. Unblocked .rsample()',
        caption:
          'Toggle scale σ and shift μ to inspect how upstream gradient ∂L/∂μ drops to 0.0 under blocked sampling vs. clean nonzero gradient under reparameterized rsample.',
        is3D: false,
        controls: [
          { id: 'mu', label: 'Encoder Mean μ', min: 0.20, max: 1.80, step: 0.10, defaultValue: 0.80 },
          { id: 'sigma', label: 'Encoder Scale σ', min: 0.10, max: 0.90, step: 0.05, defaultValue: 0.45 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Blocked Graph Gradients vs. Decoder Loss Signals at Stochastic Node z',
        problemStatement:
          'Suppose encoder outputs $\\mu = 0.80$, $\\sigma = 0.45$ to reconstruct target $x_{\\text{tgt}} = 1.40$ across 5 draws $\\epsilon = [-1.2, -0.5, 0.1, 0.6, 1.0]$ stored in matrix $M$. Compute forward latent samples $z_i$, downstream loss $(z_i - 1.4)^2$, and demonstrate that blocked `.sample()` yields $\\partial \\mathcal{L}/\\partial \\mu = 0$ unless reparameterized.',
        matrices: [
          {
            id: 'd39t1-mat-M',
            symbol: 'M',
            label: 'Latent Draws, Downstream Decoder Losses & Autodiff Flow Audit M (4×5)',
            rowLabels: ['Noise ε', 'Sample z', 'Sq Loss', 'Aux Ref'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [-1.20, -0.50, 0.10, 0.60, 1.00],
              [0.2600, 0.5750, 0.8450, 1.0700, 1.2500],
              [1.29960, 0.68063, 0.30803, 0.10890, 0.02250],
              [0.80, 0.45, 1.40, 0.48393, 0.00],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd39t1-M',
          },
        ],
        givenValuesRich:
          'Auxiliary noise {{d39t1-eps|ε (Row 1)|User-Defined}} and encoder parameters {{d39t1-enc|μ = 0.80, σ = 0.45, target 1.40|User-Defined}}.',
        steps: [
          {
            id: 'd39t1-s1',
            title: 'Evaluate Forward Latent Samples & Downstream Decoder Reconstruction MSE',
            formulaRich: 'Compute forward draws $z_i = 0.80 + 0.45\\epsilon_i$ and squared error $(z_i - 1.40)^2$.',
            arithmeticRich:
              'z = [0.2600, 0.5750, 0.8450, 1.0700, 1.2500] | (z−1.4)² = [1.29960, 0.68063, 0.30803, 0.10890, 0.02250] | Mean MSE = 0.48393.',
            resultId: 'd39t1-res-fwd',
            resultDisplay: 'Forward MSE = 0.48393',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd39t1-s2',
            title: 'Diagnose Disconnected Autograd Jacobian ∂L/∂μ When Node z Is Stochastic',
            formulaRich: 'Compare downstream $\\partial \\mathcal{L}/\\partial z_i = 2(z_i - 1.40)/5$ against detached graph `.sample()`.',
            arithmeticRich:
              '∂L/∂z = [−0.456, −0.330, −0.222, −0.132, −0.060] | Un-reparameterized z.requires_grad = False → Enc grad ∂L/∂μ = 0.00000 (Broken Backprop! vs. true −1.20000).',
            resultId: 'd39t1-res-blk',
            resultDisplay: '∂L/∂μ = 0.0 (Detached Graph ✗)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'While forward {{d39t1-res-fwd|decoder loss = 0.48393|Formula-Defined}} produces crisp downstream signals $\\partial\\mathcal{L}/\\partial z$, a raw stochastic sampling node renders {{d39t1-res-blk|encoder gradient ∂L/∂μ = 0 (graph severed)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

eps = np.array([-1.2, -0.5, 0.1, 0.6, 1.0])
mu, sig, x_tgt = 0.80, 0.45, 1.40
z = mu + sig * eps
mse = float(np.mean((z - x_tgt) ** 2))
print(f"Forward MSE={mse:.5f} | True dMSE/dmu={np.mean(2*(z - x_tgt)):.5f} | Detached .sample() grad=0.00000")`,
      pythonExpectedOutput: `Forward MSE=0.48393 | True dMSE/dmu=-1.20000 | Detached .sample() grad=0.00000`,
      recap: [
        'Sampling directly from $z \\sim q_\\phi(z\\mid x)$ breaks the deterministic backpropagation chain because random numbers cannot differentiate with respect to distribution parameters.',
        'Always verify `has_rsample` / `.rsample()` when training continuous variational latents—calling `.sample()` silently drops encoder gradients.',
      ],
      traceEdges: [
        { from: 'd39t1-eps', to: 'd39t1-res-fwd' },
        { from: 'd39t1-enc', to: 'd39t1-res-fwd' },
        { from: 'd39t1-term-loss', to: 'd39t1-res-fwd' },
        { from: 'd39t1-res-fwd', to: 'd39t1-res-blk' },
        { from: 'd39t1-term-block', to: 'd39t1-res-blk' },
      ],
    },
    {
      id: 'd39t2',
      dayNumber: 39,
      topicNumber: 2,
      title: 'High-Variance Disaster of Score Function (REINFORCE) Estimators in VAEs',
      subtitle: 'Computing E[f(z) ∇ log qφ(z)] Without Differentiating f(z) & Quantifying Its Variance Explosion vs. Pathwise Gradients',
      definition:
        'Before reparameterization, researchers bypassed blocked sampling using the **Score Function (REINFORCE)** identity: $\\nabla_\\phi \\mathbb{E}_{q_\\phi}[f(z)] = \\mathbb{E}_{q_\\phi}\\big[f(z)\\,\\nabla_\\phi \\ln q_\\phi(z)\\big]$. Because this treats $f(z)$ as a black-box scalar multiplier and ignores its slope $f\'(z)$, Gaussian score $\\frac{z-\\mu}{\\sigma^2}$ amplifies variance dramatically (by $\\sim 1/\\sigma^2$), requiring massive batch sizes or learned baselines to stabilize VAE training.',
      roleInML:
        'Explains why score-function REINFORCE fails to scale continuous-latent VAEs/diffusion yet remains indispensable for discrete tokens in LLMs (RLHF/GRPO).',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_\\mu \\mathbb{E}_{q_\\mu}[f(z)] = \\mathbb{E}_{q_\\mu}\\!\\left[f(z)\\,\\frac{z - \\mu}{\\sigma^2}\\right],\\qquad \\text{Var}\\big(\\hat{g}_{\\text{REINFORCE}}\\big) \\propto \\frac{1}{\\sigma^2} \\gg \\text{Var}\\big(\\nabla_\\mu f(\\mu+\\sigma\\epsilon)\\big)',
        clickableTerms: [
          { id: 'd39t2-term-score', latex: 'f(z)\\,\\nabla_\\mu\\ln q_\\mu(z)', label: 'Raw REINFORCE Score Estimator' },
          { id: 'd39t2-term-base', latex: '(f(z)-b)\\,\\nabla_\\mu\\ln q_\\mu(z)', label: 'Baseline Variance Reduction' },
        ],
        explanationSteps: [
          'Evaluate naive {{d39t2-term-score|REINFORCE sample gradients f(z)(z−μ)/σ²|Formula-Defined}} across Row 1–3 of $M$, observing severe variance `3.47020`.',
          'Subtract batch mean baseline $b = \\bar{f} = 0.90950$ via {{d39t2-term-base|control variate (f−b)·score|Formula-Defined}} reducing variance by 82.2% to `0.61738`—still $3.4\\times$ noisier than pathwise!',
        ],
      },
      visual: {
        kind: 'd39t2_reinforce_var_3d',
        title: 'Variance Explosion as σ → 0: Score Function REINFORCE (1/σ²) vs. Pathwise Gradient',
        caption:
          'Shrink standard deviation σ toward 0.15 to watch Gaussian score estimator variance blow up catastrophically while pathwise gradient variance smoothly shrinks toward zero.',
        is3D: false,
        controls: [
          { id: 'sigma', label: 'Latent Std σ', min: 0.15, max: 1.00, step: 0.05, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Sample Gradient Variance: Naive REINFORCE vs. Baseline Control Variate',
        problemStatement:
          'Estimate $\\frac{d}{d\\mu}\\mathbb{E}_{z\\sim\\mathcal{N}(\\mu,\\sigma^2)}[\\tfrac{1}{2}z^2]$ at $\\mu = 1.20$, $\\sigma = 0.50$ using 5 samples $z = [0.65, 1.00, 1.30, 1.60, 1.85]$ recorded in matrix $M$. Compute exact score $\\frac{z-\\mu}{\\sigma^2}$, naive REINFORCE sample variance, and baseline-subtracted variance ($b = \\bar{f}$).',
        matrices: [
          {
            id: 'd39t2-mat-M',
            symbol: 'M',
            label: 'REINFORCE Score Estimator & Baseline Control Variate Table M (4×5)',
            rowLabels: ['Sample z', 'f(z)=½z²', 'Score ∇lnq', 'No-Base g'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [0.65, 1.00, 1.30, 1.60, 1.85],
              [0.21125, 0.50000, 0.84500, 1.28000, 1.71125],
              [-2.20, -0.80, 0.40, 1.6001, 2.60],
              [-0.46475, -0.40000, 0.33800, 2.04800, 4.44925],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd39t2-M',
          },
        ],
        givenValuesRich:
          'Draws {{d39t2-z|z (Row 1)|User-Defined}} at $\\mu = 1.20, \\sigma = 0.50$; cost values {{d39t2-f|f(z) (Row 2)|Formula-Defined}}; scores {{d39t2-sc|(z−μ)/σ² (Row 3)|Formula-Defined}}.',
        steps: [
          {
            id: 'd39t2-s1',
            title: 'Compute Raw REINFORCE Sample Estimates & High Variance',
            formulaRich: 'Multiply $g_i^{\\text{raw}} = f(z_i)\\,\\frac{z_i - 1.20}{0.25}$ across the 5 draws.',
            arithmeticRich:
              'g_raw = [−0.46475, −0.40000, +0.33800, +2.04800, +4.44925] | Mean = 1.19410 (true d/dμ = 1.20) | Var(g_raw) = 3.47020 (Severe swing from −0.46 to +4.45!).',
            resultId: 'd39t2-res-raw',
            resultDisplay: 'Var(Raw REINFORCE) = 3.47020',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd39t2-s2',
            title: 'Subtract Mean Baseline b = 0.90950 & Measure Remaining Variance',
            formulaRich: 'Evaluate baseline-reduced estimates $g_i^{\\text{base}} = (f(z_i) - \\bar{f})\\,\\text{score}_i$.',
            arithmeticRich:
              'g_base = [1.53615, 0.32760, −0.02580, 0.59280, 2.08455] | Mean = 0.90306 | Var(g_base) = 0.61738 (−82.2% drop, yet still 3.4× noisier than pathwise 0.18060).',
            resultId: 'd39t2-res-base',
            resultDisplay: 'Var(Baseline REINFORCE) = 0.61738',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Naive score estimation suffers {{d39t2-res-raw|huge variance = 3.47020|Formula-Defined}}; even after baseline subtraction ({{d39t2-res-base|0.61738|Formula-Defined}}), ignoring $f\'(z)$ leaves far higher noise than pathwise differentiation.',
      },
      pythonCode: `import numpy as np

mu, sig = 1.2, 0.5
z = np.array([0.65, 1.00, 1.30, 1.60, 1.85])
f = 0.5 * z ** 2
score = (z - mu) / (sig ** 2)
g_raw = f * score
g_base = (f - np.mean(f)) * score
print(f"Raw REINFORCE: mean={np.mean(g_raw):.5f}, var={np.var(g_raw):.5f}")
print(f"With Baseline: mean={np.mean(g_base):.5f}, var={np.var(g_base):.5f}")`,
      pythonExpectedOutput: `Raw REINFORCE: mean=1.19410, var=3.47020
With Baseline: mean=0.90306, var=0.61738`,
      recap: [
        'REINFORCE treats $f(z)$ as a black box via $\\mathbb{E}[f(z)\\nabla\\ln q_\\phi(z)]$, ignoring valuable geometric slope $f\'(z)$.',
        'Score variance grows like $O(1/\\sigma^2)$ as posteriors sharpen, making vanilla REINFORCE unusable for large continuous VAE encoders.',
      ],
      traceEdges: [
        { from: 'd39t2-z', to: 'd39t2-res-raw' },
        { from: 'd39t2-f', to: 'd39t2-res-raw' },
        { from: 'd39t2-sc', to: 'd39t2-res-raw' },
        { from: 'd39t2-term-score', to: 'd39t2-res-raw' },
        { from: 'd39t2-res-raw', to: 'd39t2-res-base' },
        { from: 'd39t2-term-base', to: 'd39t2-res-base' },
      ],
    },
    {
      id: 'd39t3',
      dayNumber: 39,
      topicNumber: 3,
      title: 'Kingma & Welling Reparameterization (z = μ + σ ⊙ ε) & LOTUS Identity',
      subtitle: 'Moving Randomness Out to Fixed Parameter-Free Prior ε ~ N(0, I) to Unlock Chain-Rule Gradients',
      definition:
        'Kingma & Welling (2013) cured broken VAE backpropagation by writing $z = g_\\phi(\\epsilon, x) = \\mu_\\phi(x) + \\sigma_\\phi(x) \\odot \\epsilon$, where $\\epsilon \\sim \\mathcal{N}(0, I)$ has **zero dependence on $\\phi$**. By the **Law of the Unconscious Statistician (LOTUS)**, $\\nabla_\\phi \\mathbb{E}_{q_\\phi}[f(z)] = \\nabla_\\phi \\mathbb{E}_{p(\\epsilon)}[f(\\mu_\\phi + \\sigma_\\phi\\odot\\epsilon)] = \\mathbb{E}_{p(\\epsilon)}[\\nabla_z f(z)\\cdot \\nabla_\\phi(\\mu_\\phi + \\sigma_\\phi\\odot\\epsilon)]$, shrinking estimator variance directly via the exact function slope $f\'(z)$!',
      roleInML:
        'Powerhouse behind every PyTorch/TensorFlow `.rsample()` implementation in VAEs, Diffusion probabilistic samplers, and Normalizing Flows.',
      mathWorking: {
        mainFormulaLatex:
          'z = \\mu_\\phi + \\sigma_\\phi \\odot \\epsilon,\\;\\epsilon\\sim\\mathcal{N}(0,I) \\implies \\nabla_\\phi \\mathbb{E}_{q_\\phi}[f(z)] = \\mathbb{E}_{p(\\epsilon)}\\!\\left[f\'(z)\\,\\nabla_\\phi(\\mu_\\phi + \\sigma_\\phi\\odot\\epsilon)\\right]',
        clickableTerms: [
          { id: 'd39t3-term-lotus', latex: 'z = \\mu + \\sigma \\odot \\epsilon', label: 'Deterministic Affine Location-Scale Map' },
          { id: 'd39t3-term-path', latex: '\\mathbb{E}_\\epsilon[f\'(z)\\,\\partial z/\\partial \\mu]', label: 'Pathwise Chain-Rule Derivative' },
        ],
        explanationSteps: [
          'Recover fixed noise vector $\\epsilon = (z - \\mu)/\\sigma$ from $M$ Row 1 so {{d39t3-term-lotus|z = μ + σ ⊙ ε becomes deterministic in (μ, σ)|Formula-Defined}}.',
          'Differentiate directly through $z$ via {{d39t3-term-path|pathwise derivative ∂f/∂μ = z and ∂f/∂σ = z·ε|Formula-Defined}}, cutting sample variance by 94.8% down to `0.18060`!',
        ],
      },
      visual: {
        kind: 'd39t3_reparam_lotus_3d',
        title: 'Pathwise Variance Collapse: 94.8% Variance Reduction vs. REINFORCE',
        caption:
          'Adjust parameter-free noise scale σ to confirm pathwise gradient variance scales smoothly as O(σ²) → 0 while directly propagating exact slope ∂f/∂z.',
        is3D: false,
        controls: [
          { id: 'sigma', label: 'Scale σ', min: 0.10, max: 1.00, step: 0.05, defaultValue: 0.50 },
        ],
      },
      example: {
        scenarioTitle: 'Recovering Exact Pathwise Gradients ∂f/∂μ & ∂f/∂σ via LOTUS on 5 ε-Draws',
        problemStatement:
          'Revisit $f(z) = \\tfrac{1}{2}z^2$ at $\\mu = 1.20, \\sigma = 0.50$ using fixed noise $\\epsilon = [-1.1, -0.4, 0.2, 0.8, 1.3]$ in $4 \\times 5$ matrix $M$. Compute $z = \\mu + \\sigma\\epsilon$, pathwise derivatives $g^{\\text{path}}_\\mu = f\'(z)\\frac{\\partial z}{\\partial \\mu} = z$ and $g^{\\text{path}}_\\sigma = z\\epsilon$, and compare variance against Topic 2 REINFORCE (`3.47020`).',
        matrices: [
          {
            id: 'd39t3-mat-M',
            symbol: 'M',
            label: 'Reparameterized Noise ε, Latents z & Pathwise Gradients M (4×5)',
            rowLabels: ['Fixed ε', 'z=μ+σε', 'Path ∂f/∂μ', 'Path ∂f/∂σ'],
            colLabels: ['s₁', 's₂', 's₃', 's₄', 's₅'],
            values: [
              [-1.10, -0.40, 0.20, 0.80, 1.3001],
              [0.65, 1.00, 1.30, 1.60, 1.85],
              [0.65001, 1.00001, 1.30001, 1.60001, 1.85001],
              [-0.71500, -0.40001, 0.26000, 1.28000, 2.40500],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd39t3-M',
          },
        ],
        givenValuesRich:
          'Parameter-free standard normal draws {{d39t3-eps|ε (Row 1)|User-Defined}} at $\\mu = 1.20, \\sigma = 0.50$; reparameterized samples {{d39t3-z|z = μ + σε (Row 2)|Formula-Defined}}.',
        steps: [
          {
            id: 'd39t3-s1',
            title: 'Compute Pathwise Mean & Scale Gradients via Chain Rule',
            formulaRich: 'Apply $f\'(z) = z$, $\\partial z/\\partial\\mu = 1$, and $\\partial z/\\partial\\sigma = \\epsilon$.',
            arithmeticRich:
              '∂f/∂μ = z = [0.65, 1.00, 1.30, 1.60, 1.85] → Mean = 1.28000 | ∂f/∂σ = z⊙ε = [−0.7150, −0.4000, +0.2600, +1.2800, +2.4050] → Mean = +0.56600 (true E[zε] = σ = 0.50).',
            resultId: 'd39t3-res-grad',
            resultDisplay: 'Path Mean ∂/∂μ=1.28000 | ∂/∂σ=0.56600',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd39t3-s2',
            title: 'Verify 94.8% Variance Collapse vs. Vanilla REINFORCE',
            formulaRich: 'Compute sample variance of $g^{\\text{path}}_\\mu = z_i$ around mean $1.28000$.',
            arithmeticRich:
              'Var(Pathwise) = [(−0.63)² + (−0.28)² + (0.02)² + (0.32)² + (0.57)²]/5 = 0.18060 | Reduction vs. Raw REINFORCE (3.47020): −94.8% (−70.7% vs. Baseline 0.61738 ✓).',
            resultId: 'd39t3-res-var',
            resultDisplay: 'Var(Pathwise)=0.18060 (−94.8% ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Writing $z = \\mu + \\sigma\\odot\\epsilon$ delivers exact {{d39t3-res-grad|pathwise gradients via chain rule|Formula-Defined}} while collapsing variance to {{d39t3-res-var|0.18060 (−94.8% vs. REINFORCE)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

mu, sig = 1.2, 0.5
eps = np.array([-1.1, -0.4, 0.2, 0.8, 1.3])
z = mu + sig * eps
path_mu = z # df/dz * dz/dmu = z * 1
path_sig = z * eps # df/dz * dz/dsig = z * eps
print(f"Pathwise d/dmu={np.mean(path_mu):.5f} (var={np.var(path_mu):.5f}) | d/dsig={np.mean(path_sig):.5f}")`,
      pythonExpectedOutput: `Pathwise d/dmu=1.28000 (var=0.18060) | d/dsig=0.56600`,
      recap: [
        'Reparameterization isolates stochasticity inside fixed prior $\\epsilon\\sim\\mathcal{N}(0,I)$, turning random node $z = \\mu + \\sigma\\odot\\epsilon$ into a deterministic differentiable graph.',
        'By passing the exact slope $f\'(z)$ backward, pathwise gradients slash variance by orders of magnitude compared to score-function REINFORCE.',
      ],
      traceEdges: [
        { from: 'd39t3-eps', to: 'd39t3-res-grad' },
        { from: 'd39t3-z', to: 'd39t3-res-grad' },
        { from: 'd39t3-term-lotus', to: 'd39t3-res-grad' },
        { from: 'd39t3-term-path', to: 'd39t3-res-grad' },
        { from: 'd39t3-res-grad', to: 'd39t3-res-var' },
      ],
    },
    {
      id: 'd39t4',
      dayNumber: 39,
      topicNumber: 4,
      title: 'Low-Variance Pathwise Gradients in VAEs, Stable Diffusion & Soft Actor-Critic (SAC)',
      subtitle: '4-Epoch Reparameterized Monte Carlo VAE Optimization Tracking Multi-Sample Pathwise Loss Convergence',
      definition:
        'Combining **reparameterized Monte Carlo reconstruction** $z^{(m)} = \\mu + e^{\\ell/2}\\epsilon^{(m)}$ with **closed-form Gaussian KL** creates the exact production training loop powering **VAEs**, **Latent Diffusion tokenizers**, and **Soft Actor-Critic (SAC)** continuous control policies (`tanh(μ + σ ⊙ ε)`), smoothly balancing sample likelihood against entropy regularization without gradient noise blow-up.',
      roleInML:
        'Unifies continuous generative models and deep continuous reinforcement learning (`rsample()` in both `torch.distributions` and Stable-Baselines SAC).',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}(\\mu,\\ell) = \\frac{1}{M}\\sum_{m=1}^M (\\mu + e^{\\ell/2}\\epsilon^{(m)} - x)^2 + \\frac{1}{2}(\\mu^2 + e^\\ell - \\ell - 1),\\qquad \\theta_{t+1} = \\theta_t - \\eta\\,\\nabla_\\theta \\mathcal{L}',
        clickableTerms: [
          { id: 'd39t4-term-mc', latex: '\\frac{1}{M}\\sum_m (z^{(m)}-x)^2', label: 'Reparameterized MC Reconstruction Loss' },
          { id: 'd39t4-term-sac', latex: 'z^{(m)} = \\mu + e^{\\ell/2}\\epsilon^{(m)}', label: 'Pathwise .rsample() Encoder Forward' },
        ],
        explanationSteps: [
          'Generate reparameterized mini-batch $z^{(1..3)} = \\mu_0 + e^{\\ell_0/2}\\epsilon$ from fixed noise batch $\\epsilon = [-0.85, 0.35, 0.90]$ at Epoch 0.',
          'Run 4 epochs of {{d39t4-term-mc|Monte Carlo pathwise gradient descent|Formula-Defined}} through {{d39t4-term-sac|differentiable .rsample() latents|Formula-Defined}}, cutting total loss monotonically from `2.20509` to `1.24768`.',
        ],
      },
      visual: {
        kind: 'd39t4_pathwise_vae_3d',
        title: '4-Epoch Reparameterized Pathwise Encoder Descent Trajectory on (μ, logvar, Loss)',
        caption:
          'Adjust learning rate η to compare pathwise mini-batch trajectory moving across the ELBO surface from wide uncertain initialization toward compressed equilibrium.',
        is3D: true,
        controls: [
          { id: 'eta', label: 'Pathwise Step η', min: 0.05, max: 0.22, step: 0.01, defaultValue: 0.14 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch End-to-End Reparameterized VAE Encoder Training Using 3 Fixed ε-Draws',
        problemStatement:
          'Train a reparameterized Gaussian encoder $(\\mu_0 = 0.25, \\ell_0 = \\ln\\sigma_0^2 = 0.30)$ reconstructing target $x = 1.60$ using Monte Carlo noise batch $\\epsilon = [-0.85, 0.35, 0.90]$ ($M = 3$) and learning rate $\\eta = 0.14$. Track $z = \\mu + e^{\\ell/2}\\epsilon$, pathwise gradients $g_\\mu, g_\\ell$, Recon MSE, KL, and total loss across 4 epochs.',
        matrices: [
          {
            id: 'd39t4-mat-M',
            symbol: 'M',
            label: 'Reparameterized Batch Setup & 4-Epoch Trajectory Snapshot M (4×5)',
            rowLabels: ['Setup', 'Epoch 0', 'Epoch 2', 'Epoch 4'],
            colLabels: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'],
            values: [
              [-0.85, 0.35, 0.90, 1.60, 0.14],
              [0.25000, 0.30000, 1.16183, 2.14891, 2.20509],
              [0.72551, 0.11228, 1.05775, 1.13529, 1.40174],
              [0.89101, -0.03299, 0.98364, 0.85046, 1.24768],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd39t4-M',
          },
        ],
        givenValuesRich:
          'Noise batch {{d39t4-eps|ε = [−0.85, 0.35, 0.90], target x = 1.60, η = 0.14|User-Defined}}; initial state {{d39t4-init|μ₀ = 0.25, ℓ₀ = 0.30 (σ₀ = 1.16183)|User-Defined}}.',
        steps: [
          {
            id: 'd39t4-s1',
            title: 'Evaluate Epoch 0 Reparameterized Samples z = μ + σε & Pathwise Gradients',
            formulaRich: 'Evaluate $z_i = 0.25 + 1.16183\\epsilon_i$, Recon MSE, analytical KL, and pathwise slopes.',
            arithmeticRich:
              'z = [−0.73756, 0.65664, 1.29565] | Recon₀ = 2.14891, KL₀ = 0.05618 → Loss₀ = 2.20509 | g_μ = −2.14018, g_ℓ = +0.71047.',
            resultId: 'd39t4-res-init',
            resultDisplay: 'Loss₀=2.20509 | g_μ=−2.14018 | g_ℓ=+0.71047',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Large Pathwise Gradient Pulls Mean +0.30 Toward Target x = 1.60',
            rewrittenFormulaLatex: '\\mu_1 = 0.25 - 0.14(-2.14018) = 0.54962,\\quad \\ell_1 = 0.30 - 0.14(0.71047) = 0.20053',
            steps: [
              {
                id: 'd39t4-e1',
                title: 'Pathwise Update 1',
                formulaRich: 'Propagate exact $\\partial z/\\partial\\mu = 1$ and $\\partial z/\\partial\\ell = \\tfrac{1}{2}\\sigma\\epsilon$.',
                arithmeticRich:
                  'μ₁ = 0.54962, ℓ₁ = 0.20053 (σ₁ = 1.10547) | Recon₁ = 1.46781, KL₁ = 0.16180 | Loss₁ = 1.62962 (−26.1%).',
                resultId: 'd39t4-res-e1',
                resultDisplay: 'μ₁=0.54962 | σ₁=1.10547 | Loss=1.62962',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Reconstruction Drops Near 1.14 as Variational Std Tightens',
            rewrittenFormulaLatex: '\\mu_2 = 0.72551,\\quad \\ell_2 = 0.11228,\\quad \\text{Loss}_2 = 1.40174',
            steps: [
              {
                id: 'd39t4-e2',
                title: 'Pathwise Update 2',
                formulaRich: 'Update both location and scale jointly along pathwise gradient.',
                arithmeticRich:
                  'μ₂ = 0.72551, ℓ₂ = 0.11228 (σ₂ = 1.05775) | Recon₂ = 1.13529, KL₂ = 0.26646 | Loss₂ = 1.40174.',
                resultId: 'd39t4-res-e2',
                resultDisplay: 'μ₂=0.72551 | σ₂=1.05775 | Loss=1.40174',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Encoder Balances Reconstruction Error Against Rising KL Rate',
            rewrittenFormulaLatex: '\\mu_3 = 0.82931,\\quad \\ell_3 = 0.03482,\\quad \\text{Loss}_3 = 1.30024',
            steps: [
              {
                id: 'd39t4-e3',
                title: 'Pathwise Update 3',
                formulaRich: 'Watch reconstruction fall below 1.0 as scale σ approaches 1.0.',
                arithmeticRich:
                  'μ₃ = 0.82931, ℓ₃ = 0.03482 (σ₃ = 1.01756) | Recon₃ = 0.95605, KL₃ = 0.34418 | Loss₃ = 1.30024.',
                resultId: 'd39t4-res-e3',
                resultDisplay: 'μ₃=0.82931 | σ₃=1.01756 | Loss=1.30024',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Smooth Low-Variance Pathwise Convergence Completed',
            rewrittenFormulaLatex: '\\mu_4 = 0.89101,\\quad \\ell_4 = -0.03299,\\quad \\text{Loss}_4 = 1.24768 \\;(-43.4\\%)',
            steps: [
              {
                id: 'd39t4-e4',
                title: 'Pathwise Update 4',
                formulaRich: 'Verify smooth monotonic descent without noisy sample jumps.',
                arithmeticRich:
                  'μ₄ = 0.89101, ℓ₄ = −0.03299 (σ₄ = 0.98364) | Recon₄ = 0.85046, KL₄ = 0.39722 | Loss₄ = 1.24768 (−43.4% ✓).',
                resultId: 'd39t4-res-e4',
                resultDisplay: 'μ₄=0.89101 | σ₄=0.98364 | Loss=1.24768',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Pathwise differentiation through `.rsample()` drives clean monotone loss descent from {{d39t4-res-init|2.20509|Formula-Defined}} down to {{d39t4-res-e4|1.24768 (μ₄ = 0.89101, σ₄ = 0.98364)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x, eps = 1.6, np.array([-0.85, 0.35, 0.90])
mu, lv, eta = 0.25, 0.30, 0.14
for ep in range(5):
    sig = np.exp(0.5 * lv)
    z = mu + sig * eps
    recon = float(np.mean((z - x) ** 2))
    kl = 0.5 * (mu ** 2 + np.exp(lv) - lv - 1.0)
    print(f"Ep {ep}: mu={mu:.5f} | sig={sig:.5f} | Recon={recon:.5f} | Loss={recon+kl:.5f}")
    g_mu = float(np.mean(2.0 * (z - x))) + mu
    g_lv = float(np.mean(2.0 * (z - x) * 0.5 * sig * eps)) + 0.5 * (np.exp(lv) - 1.0)
    mu -= eta * g_mu
    lv -= eta * g_lv`,
      pythonExpectedOutput: `Ep 0: mu=0.25000 | sig=1.16183 | Recon=2.14891 | Loss=2.20509
Ep 1: mu=0.54962 | sig=1.10547 | Recon=1.46781 | Loss=1.62962
Ep 2: mu=0.72551 | sig=1.05775 | Recon=1.13529 | Loss=1.40174
Ep 3: mu=0.82931 | sig=1.01756 | Recon=0.95605 | Loss=1.30024
Ep 4: mu=0.89101 | sig=0.98364 | Recon=0.85046 | Loss=1.24768`,
      recap: [
        'Monte Carlo pathwise backprop flows seamlessly through $z = \\mu + e^{\\ell/2}\\epsilon$, powering VAEs, Stable Diffusion autoencoders, and SAC actor-critics.',
        'Holding $\\epsilon$ fixed reveals smooth deterministic descent across $(\\mu, \\log\\sigma^2)$ without variance blow-up.',
      ],
      traceEdges: [
        { from: 'd39t4-eps', to: 'd39t4-res-init' },
        { from: 'd39t4-init', to: 'd39t4-res-init' },
        { from: 'd39t4-term-mc', to: 'd39t4-res-init' },
        { from: 'd39t4-term-sac', to: 'd39t4-res-init' },
        { from: 'd39t4-res-init', to: 'd39t4-res-e1' },
        { from: 'd39t4-res-e1', to: 'd39t4-res-e2' },
        { from: 'd39t4-res-e2', to: 'd39t4-res-e3' },
        { from: 'd39t4-res-e3', to: 'd39t4-res-e4' },
      ],
    },
  ],
};
