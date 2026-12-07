import { DayModule } from '../types/notes';

export const day50Module: DayModule = {
  dayNumber: 50,
  title: 'DDPM Reverse Process & Simplified L_simple Loss',
  shortLabel: 'DDPM Reverse & L_simple',
  mlApplication: 'Training Objectives for Modern Image & Video Diffusion Models',
  topics: [
    // =========================================================================
    // TOPIC 1: Variational Lower Bound (VLB) Decomposition Across T Diffusion Timesteps
    // =========================================================================
    {
      id: 'd50t1',
      dayNumber: 50,
      topicNumber: 1,
      title: 'Variational Lower Bound (VLB) Decomposition Across T Diffusion Timesteps',
      subtitle:
        'Decomposing negative log-likelihood −log p_θ(x_0) ≤ L_VLB into Prior Matching L_T, Denoising Matching L_{t-1}, and Reconstruction L_0',
      definition:
        'To train the learned reverse Markov chain $p_\\theta(x_{0:T}) = p(x_T)\\prod_{t=1}^T p_\\theta(x_{t-1} \\mid x_t)$ where $p(x_T) = \\mathcal{N}(0, I_d)$, we upper-bound the negative log-likelihood $-\\ln p_\\theta(x_0)$ using Jensen’s Inequality over the forward trajectory $q(x_{1:T} \\mid x_0)$. Conditioning the intermediate transitions on $x_0$ via Bayes’ Rule decomposes the **Variational Lower Bound (VLB)** into a sum of $T+1$ decoupled terms: {{d50t1-term-vlb|\\mathcal{L}_{\\text{VLB}} = \\mathcal{L}_T + \\sum_{t=2}^T \\mathcal{L}_{t-1} + \\mathcal{L}_0|Formula-Defined}}, where {{d50t1-term-lt|\\mathcal{L}_T = D_{\\text{KL}}(q(x_T \\mid x_0) \\parallel p(x_T))|Formula-Defined}} is parameter-free prior matching, {{d50t1-term-ltm1|\\mathcal{L}_{t-1} = D_{\\text{KL}}(q(x_{t-1} \\mid x_t, x_0) \\parallel p_\\theta(x_{t-1} \\mid x_t))|Formula-Defined}} are step-wise denoising KL terms, and {{d50t1-term-l0|\\mathcal{L}_0 = -\\ln p_\\theta(x_0 \\mid x_1)|Formula-Defined}} is the final reconstruction NLL.',
      roleInML:
        'Without conditioning on $x_0$, evaluating $\\mathbb{E}_q[\\ln \\frac{q(x_{t-1}\\mid x_t)}{p_\\theta(x_{t-1}\\mid x_t)}]$ would be impossible because $q(x_{t-1} \\mid x_t)$ is unknown. Rewriting the ratio telescoping product via $q(x_t \\mid x_{t-1}) = \\frac{q(x_{t-1}\\mid x_t, x_0)q(x_t\\mid x_0)}{q(x_{t-1}\\mid x_0)}$ cancels all intermediate marginals and turns $\\mathcal{L}_{\\text{VLB}}$ into independent, Monte-Carlo-sampleable Gaussian KL divergences!',
      mathWorking: {
        mainFormulaLatex:
          '-\\ln p_\\theta(x_0) \\le \\mathcal{L}_{\\text{VLB}} = \\underbrace{D_{\\text{KL}}\\!\\left(q(x_T \\mid x_0) \\parallel p(x_T)\\right)}_{\\mathcal{L}_T} + \\sum_{t=2}^T \\underbrace{D_{\\text{KL}}\\!\\left(q(x_{t-1} \\mid x_t, x_0) \\parallel p_\\theta(x_{t-1} \\mid x_t)\\right)}_{\\mathcal{L}_{t-1}} \\underbrace{- \\ln p_\\theta(x_0 \\mid x_1)}_{\\mathcal{L}_0}',
        clickableTerms: [
          {
            id: 'd50t1-term-vlb',
            latex: '\\mathcal{L}_{\\text{VLB}} = \\mathcal{L}_T + \\sum_{t=2}^T \\mathcal{L}_{t-1} + \\mathcal{L}_0',
            label: 'Full Variational Upper Bound on NLL',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t1-term-lt',
            latex: '\\mathcal{L}_T = D_{\\text{KL}}(q(x_T \\mid x_0) \\parallel p(x_T))',
            label: 'Parameter-Free Prior Matching KL',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t1-term-ltm1',
            latex: '\\mathcal{L}_{t-1} = D_{\\text{KL}}(q(x_{t-1}\\mid x_t,x_0) \\parallel p_\\theta(x_{t-1}\\mid x_t))',
            label: 'Step-t Denoising Posterior KL',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t1-term-l0',
            latex: '\\mathcal{L}_0 = -\\ln p_\\theta(x_0 \\mid x_1)',
            label: 'Terminal Reconstruction NLL',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          "**Step 1 (Jensen's Inequality Upper Bound)**: $-\\ln p_\\theta(x_0) = -\\ln \\int q(x_{1:T}\\mid x_0) \\frac{p_\\theta(x_{0:T})}{q(x_{1:T}\\mid x_0)}\\,dx_{1:T} \\le \\mathbb{E}_q\\!\\left[\\ln \\frac{q(x_{1:T}\\mid x_0)}{p_\\theta(x_{0:T})}\\right] = {{d50t1-term-vlb|\\mathcal{L}_{\\text{VLB}}|Formula-Defined}}$.",
          "**Step 2 (Telescoping Bayes Replacement)**: Substitute $q(x_t \\mid x_{t-1}, x_0) = \\frac{q(x_{t-1} \\mid x_t, x_0) q(x_t \\mid x_0)}{q(x_{t-1} \\mid x_0)}$ for $t \\ge 2$; the telescoping product $\\prod_{t=2}^T \\frac{q(x_t \\mid x_0)}{q(x_{t-1} \\mid x_0)}$ collapses to $\\frac{q(x_T \\mid x_0)}{q(x_1 \\mid x_0)}$.",
          '**Step 3 (Three-Part VLB Decomposition)**: Grouping terms yields {{d50t1-term-lt|\\mathcal{L}_T|Formula-Defined}} (constant w.r.t. $\\theta$), the sum of tractable Gaussian KLs {{d50t1-term-ltm1|\\sum_{t=2}^T \\mathcal{L}_{t-1}|Formula-Defined}}, and the decoder step {{d50t1-term-l0|\\mathcal{L}_0|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd50t1_vlb_decomposition_3d',
        title: 'Variational Lower Bound (VLB) Decomposition & Bits-Per-Dimension Audit',
        caption:
          'Adjust the model alignment quality across the 5 checkpoints to inspect how the step-wise denoising terms L_{t-1} + L_0 sum to L_VLB ≥ −ln p_θ(x_0).',
        is3D: false,
        controls: [
          {
            id: 'klScale',
            label: 'Denoising KL Alignment Factor',
            min: 0.2,
            max: 2.0,
            step: 0.1,
            defaultValue: 1.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Auditing VLB Decomposition & Bits-Per-Dimension Across 5 Candidate Diffusion Checkpoints',
        problemStatement:
          'Evaluate the Variational Lower Bound $\\mathcal{L}_{\\text{VLB}} = \\mathcal{L}_T + (\\mathcal{L}_3 + \\mathcal{L}_2 + \\mathcal{L}_1) + \\mathcal{L}_0$ (in nats and in Bits-Per-Dimension $\\text{BPD} = \\mathcal{L}_{\\text{VLB}} / (d \\ln 2)$ for $d = 4$) across 5 candidate model checkpoints $m \\in \\{1,\\dots,5\\}$, with fixed prior term $\\mathcal{L}_T = 0.00200$ nats. The $4 \\times 5$ matrix $M_{\\text{vlb}}$ stores $\\mathcal{L}_3$ (Row 1), $\\mathcal{L}_2$ (Row 2), $\\mathcal{L}_1$ (Row 3), and $\\mathcal{L}_0$ (Row 4). Compute total $\\mathcal{L}_{\\text{VLB}}$, active trainable loss $\\mathcal{L}_{\\text{train}} = \\mathcal{L}_{\\text{VLB}} - \\mathcal{L}_T$, and BPD.',
        matrices: [
          {
            id: 'd50t1-M',
            symbol: 'M_vlb',
            label: 'Step-Wise VLB Loss Components Across 5 Checkpoints (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Step KL L_3)',
              'Row 2 (Step KL L_2)',
              'Row 3 (Step KL L_1)',
              'Row 4 (Recon NLL L_0)',
            ],
            colLabels: ['Ckpt 1', 'Ckpt 2', 'Ckpt 3', 'Ckpt 4', 'Ckpt 5'],
            values: [
              [1.45, 0.92, 0.54, 0.31, 0.18],
              [1.82, 1.15, 0.68, 0.42, 0.25],
              [2.1, 1.38, 0.85, 0.51, 0.32],
              [1.25, 0.84, 0.52, 0.34, 0.21],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd50t1-M',
          },
        ],
        givenValuesRich:
          'Fixed prior matching term {{d50t1-lt|\\mathcal{L}_T = 0.00200|Constant}} nats, data dimension {{d50t1-d|d = 4|Constant}}, and conversion divisor $d \\ln 2 = 4(0.69315) = 2.77259$.',
        steps: [
          {
            id: 'd50t1-s1',
            title: 'Sum Denoising & Reconstruction Terms L_train = L_3 + L_2 + L_1 + L_0 and Total L_VLB',
            formulaRich:
              '$$\\mathcal{L}_{\\text{VLB}}^{(m)} = {{d50t1-lt|\\mathcal{L}_T|Constant}} + \\mathcal{L}_3^{(m)} + \\mathcal{L}_2^{(m)} + \\mathcal{L}_1^{(m)} + \\mathcal{L}_0^{(m)}$$',
            arithmeticRich:
              'Summing Row 1 ({{d50t1-M-r0c0|1.45|User-Defined}}, {{d50t1-M-r0c1|0.92|User-Defined}}, {{d50t1-M-r0c2|0.54|User-Defined}}, {{d50t1-M-r0c3|0.31|User-Defined}}, {{d50t1-M-r0c4|0.18|User-Defined}}), Row 2 ({{d50t1-M-r1c0|1.82|User-Defined}}, {{d50t1-M-r1c1|1.15|User-Defined}}, {{d50t1-M-r1c2|0.68|User-Defined}}, {{d50t1-M-r1c3|0.42|User-Defined}}, {{d50t1-M-r1c4|0.25|User-Defined}}), Row 3 ({{d50t1-M-r2c0|2.1|User-Defined}}, {{d50t1-M-r2c1|1.38|User-Defined}}, {{d50t1-M-r2c2|0.85|User-Defined}}, {{d50t1-M-r2c3|0.51|User-Defined}}, {{d50t1-M-r2c4|0.32|User-Defined}}), and Row 4 ({{d50t1-M-r3c0|1.25|User-Defined}}, {{d50t1-M-r3c1|0.84|User-Defined}}, {{d50t1-M-r3c2|0.52|User-Defined}}, {{d50t1-M-r3c3|0.34|User-Defined}}, {{d50t1-M-r3c4|0.21|User-Defined}}) plus $\\mathcal{L}_T = 0.00200$: | Ckpt 1: $0.002 + 1.45 + 1.82 + 2.10 + 1.25 = 6.62200$ nats. | Ckpt 2: $0.002 + 0.92 + 1.15 + 1.38 + 0.84 = 4.29200$ nats. | Ckpt 3: $0.002 + 0.54 + 0.68 + 0.85 + 0.52 = 2.59200$ nats. | Ckpt 4: $0.002 + 0.31 + 0.42 + 0.51 + 0.34 = 1.58200$ nats. | Ckpt 5: $0.002 + 0.18 + 0.25 + 0.32 + 0.21 = 0.96200$ nats → {{d50t1-res-vlb|\\mathcal{L}_{\\text{VLB}} = [6.62200, 4.29200, 2.59200, 1.58200, 0.96200]|Formula-Defined}}.',
            resultId: 'd50t1-res-vlb',
            resultDisplay: 'L_VLB = [6.62200, 4.29200, 2.59200, 1.58200, 0.96200]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd50t1-s2',
            title: 'Convert VLB Nats to Bits-Per-Dimension (BPD = L_VLB / [d ln 2])',
            formulaRich:
              '$$\\text{BPD}^{(m)} = \\frac{{{d50t1-res-vlb|\\mathcal{L}_{\\text{VLB}}^{(m)}|Formula-Defined}}}{{{d50t1-d|d|Constant}} \\ln 2} = \\frac{\\mathcal{L}_{\\text{VLB}}^{(m)}}{2.77259}$$',
            arithmeticRich:
              'Dividing each VLB total by $4 \\ln 2 = 2.77259$: | Ckpt 1: $6.62200 / 2.77259 = 2.38838$ BPD. | Ckpt 2: $4.29200 / 2.77259 = 1.54801$ BPD. | Ckpt 3: $2.59200 / 2.77259 = 0.93487$ BPD. | Ckpt 4: $1.58200 / 2.77259 = 0.57059$ BPD. | Ckpt 5: $0.96200 / 2.77259 = 0.34697$ BPD → {{d50t1-res-bpd|\\text{BPD} = [2.38838, 1.54801, 0.93487, 0.57059, 0.34697]|Formula-Defined}}.',
            resultId: 'd50t1-res-bpd',
            resultDisplay: 'BPD = [2.38838, 1.54801, 0.93487, 0.57059, 0.34697]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Decomposing $\\mathcal{L}_{\\text{VLB}}$ into independent step-wise KLs reduces total negative log-likelihood from $6.62200$ nats down to $0.96200$ nats ({{d50t1-res-vlb|\\mathcal{L}_{\\text{VLB}}|Formula-Defined}}), achieving {{d50t1-res-bpd|0.34697\\text{ bits/dim}|Formula-Defined}} at Checkpoint 5.',
      },
      pythonCode: `import numpy as np

M_vlb = np.array([
    [1.45, 0.92, 0.54, 0.31, 0.18],
    [1.82, 1.15, 0.68, 0.42, 0.25],
    [2.10, 1.38, 0.85, 0.51, 0.32],
    [1.25, 0.84, 0.52, 0.34, 0.21],
])
L_T = 0.002
L_vlb = L_T + M_vlb.sum(axis=0)
bpd = L_vlb / (4.0 * np.log(2.0))

print("L_VLB (nats):", np.round(L_vlb, 5).tolist())
print("BPD (bits/dim):", np.round(bpd, 5).tolist())`,
      pythonExpectedOutput: `L_VLB (nats): [6.622, 4.292, 2.592, 1.582, 0.962]
BPD (bits/dim): [2.38838, 1.54801, 0.93487, 0.57059, 0.34697]`,
      recap: [
        'Conditioning on $x_0$ inside the VLB expectation turns intractable marginal ratios into tractable step-wise posterior KLs $\\mathcal{L}_{t-1} = D_{\\text{KL}}(q(x_{t-1}\\mid x_t,x_0) \\parallel p_\\theta(x_{t-1}\\mid x_t))$.',
        'Because the forward schedule is fixed, $\\mathcal{L}_T = D_{\\text{KL}}(q(x_T\\mid x_0)\\parallel p(x_T))$ has zero gradient with respect to $\\theta$.',
        'Instead of summing all $T$ terms every step, training samples a single uniform index $t \\sim \\text{Uniform}(\\{1,\\dots,T\\})$ and optimizes $T \\cdot \\mathcal{L}_{t-1}$ as an unbiased Monte Carlo estimator of $\\mathcal{L}_{\\text{VLB}}$.',
      ],
      traceEdges: [
        { from: 'd50t1-term-lt', to: 'd50t1-res-vlb' },
        { from: 'd50t1-term-ltm1', to: 'd50t1-res-vlb' },
        { from: 'd50t1-term-l0', to: 'd50t1-res-vlb' },
        { from: 'd50t1-term-vlb', to: 'd50t1-res-bpd' },
        { from: 'd50t1-res-vlb', to: 'd50t1-res-bpd' },
      ],
    },

    // =========================================================================
    // TOPIC 2: KL Divergence Between Tractable Posterior q(x_{t-1}|x_t, x_0) & Model p_θ(x_{t-1}|x_t)
    // =========================================================================
    {
      id: 'd50t2',
      dayNumber: 50,
      topicNumber: 2,
      title: 'KL Divergence Between Tractable Posterior q(x_{t-1}|x_t, x_0) & Model p_θ(x_{t-1}|x_t)',
      subtitle:
        'Analytical Gaussian KL reduction showing L_{t-1} = (1 / 2σ_t²) ||μ̃_t(x_t, x_0) − μ_θ(x_t, t)||₂² + C',
      definition:
        'In DDPM, each reverse transition is parameterized as an isotropic Gaussian {{d50t2-term-ptheta|p_\\theta(x_{t-1} \\mid x_t) = \\mathcal{N}(x_{t-1};\\, \\mu_\\theta(x_t, t),\\, \\sigma_t^2 I_d)|Formula-Defined}} with fixed variance $\\sigma_t^2$ (set either to $\\tilde{\\beta}_t$ or $\\beta_t$). Because both the target forward posterior $q(x_{t-1} \\mid x_t, x_0) = \\mathcal{N}(\\tilde{\\mu}_t(x_t, x_0), \\tilde{\\beta}_t I_d)$ and the model $p_\\theta(x_{t-1} \\mid x_t)$ are diagonal Gaussians, their KL divergence $\\mathcal{L}_{t-1}$ reduces analytically to a weighted squared Euclidean distance between the true posterior mean {{d50t2-term-mutilde|\\tilde{\\mu}_t(x_t, x_0)|Formula-Defined}} and the predicted mean {{d50t2-term-mutheta|\\mu_\\theta(x_t, t)|Formula-Defined}}: {{d50t2-term-kl|\\mathcal{L}_{t-1} = \\frac{1}{2\\sigma_t^2}\\,\\left\\|\\tilde{\\mu}_t(x_t, x_0) - \\mu_\\theta(x_t, t)\\right\\|_2^2 + C_t|Formula-Defined}}.',
      roleInML:
        'This identity reveals why diffusion models are trained with simple $L_2$ regression (Mean Squared Error) even though they are full probabilistic generative models maximizing log-likelihood! Whenever two Gaussians share a fixed covariance $\\sigma_t^2 I_d = \\tilde{\\beta}_t I_d$, the log-determinant and trace terms cancel to $C_t = 0$, leaving pure $L_2$ mean matching scaled by $1/(2\\sigma_t^2)$.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{t-1} = D_{\\text{KL}}\\!\\left(\\mathcal{N}(\\tilde{\\mu}_t, \\tilde{\\beta}_t I_d) \\parallel \\mathcal{N}(\\mu_\\theta, \\sigma_t^2 I_d)\\right) = \\frac{1}{2\\sigma_t^2}\\,\\left\\|\\tilde{\\mu}_t(x_t, x_0) - \\mu_\\theta(x_t, t)\\right\\|_2^2 + \\underbrace{\\frac{d}{2}\\!\\left(\\frac{\\tilde{\\beta}_t}{\\sigma_t^2} - 1 - \\ln \\frac{\\tilde{\\beta}_t}{\\sigma_t^2}\\right)}_{C_t}',
        clickableTerms: [
          {
            id: 'd50t2-term-ptheta',
            latex: 'p_\\theta(x_{t-1} \\mid x_t) = \\mathcal{N}(\\mu_\\theta, \\sigma_t^2 I_d)',
            label: 'Learned Reverse Gaussian Kernel',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t2-term-mutilde',
            latex: '\\tilde{\\mu}_t(x_t, x_0)',
            label: 'Target Forward Posterior Mean',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t2-term-mutheta',
            latex: '\\mu_\\theta(x_t, t)',
            label: 'Neural Network Reverse Mean',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t2-term-kl',
            latex: '\\frac{1}{2\\sigma_t^2}\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2 + C_t',
            label: 'Closed-Form Gaussian KL Loss',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (General Multivariate Gaussian KL Formula)**: For $P = \\mathcal{N}(\\tilde{\\mu}_t, \\tilde{\\beta}_t I_d)$ and $Q = \\mathcal{N}(\\mu_\\theta, \\sigma_t^2 I_d)$, $D_{\\text{KL}}(P \\parallel Q) = \\frac{1}{2}\\!\\left[d\\frac{\\tilde{\\beta}_t}{\\sigma_t^2} + \\frac{\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2}{\\sigma_t^2} - d + d\\ln \\frac{\\sigma_t^2}{\\tilde{\\beta}_t}\\right]$.',
          '**Step 2 (Exact Variance Match $\\sigma_t^2 = \\tilde{\\beta}_t \\implies C_t = 0$)**: When we fix $\\sigma_t^2 = \\tilde{\\beta}_t$, the variance mismatch offset $C_t = \\frac{d}{2}(1 - 1 - \\ln 1) = 0$, leaving $\\mathcal{L}_{t-1} = \\frac{1}{2\\tilde{\\beta}_t}\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2$.',
          '**Step 3 (Upper-Bound Variance Choice $\\sigma_t^2 = \\beta_t$)**: Even when Ho et al. choose $\\sigma_t^2 = \\beta_t > \\tilde{\\beta}_t$, $C_t$ is completely independent of $\\theta$, so minimizing {{d50t2-term-kl|\\mathcal{L}_{t-1}|Formula-Defined}} with respect to $\\theta$ reduces solely to minimizing $\\frac{1}{2\\sigma_t^2}\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2$.',
        ],
      },
      visual: {
        kind: 'd50t2_gaussian_kl_posterior_3d',
        title: 'Closed-Form Posterior KL L_{t-1} = (1 / 2σ_t²) ||μ̃_t − μ_θ||₂² + C_t',
        caption:
          'Adjust the reverse model variance σ_t² relative to β̃_t = 0.10 to inspect the quadratic mean-matching penalty and the variance mismatch offset C_t.',
        is3D: false,
        controls: [
          {
            id: 'sigma2',
            label: 'Reverse Model Variance (σ_t²)',
            min: 0.04,
            max: 0.3,
            step: 0.02,
            defaultValue: 0.1,
          },
        ],
      },
      example: {
        scenarioTitle: '5D Gaussian Posterior KL Evaluation Under Exact Variance Match (σ_t² = β̃_t) vs. Upper Variance (σ_t² = β_t)',
        problemStatement:
          'At timestep $t$ with $d = 5$, true posterior variance $\\tilde{\\beta}_t = 0.10$, and forward step variance $\\beta_t = 0.16$, evaluate the exact Gaussian KL divergence $\\mathcal{L}_{t-1}$ between the 5D target posterior mean $\\tilde{\\mu}_t$ and the network prediction $\\mu_\\theta$. The $4 \\times 5$ matrix $M_{\\text{kl}}$ stores $\\tilde{\\mu}_t$ (Row 1), $\\mu_\\theta$ (Row 2), the mean residual $\\tilde{\\mu}_t - \\mu_\\theta$ (Row 3), and the squared coordinate errors $(\\tilde{\\mu}_{t,i} - \\mu_{\\theta,i})^2$ (Row 4). Compare $\\mathcal{L}_{t-1}$ under both $\\sigma_t^2 = \\tilde{\\beta}_t = 0.10$ and $\\sigma_t^2 = \\beta_t = 0.16$.',
        matrices: [
          {
            id: 'd50t2-M',
            symbol: 'M_kl',
            label: '5D Target Mean μ̃_t, Predicted Mean μ_θ & Squared Errors (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Target Mean μ̃_t)',
              'Row 2 (Predicted Mean μ_θ)',
              'Row 3 (Residual μ̃_t − μ_θ)',
              'Row 4 (Squared Error Δμ_i²)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.4, -1.1, 0.85, -0.3, 0.9],
              [1.2, -0.95, 0.75, -0.45, 0.82],
              [0.2, -0.15, 0.1, 0.1501, 0.08],
              [0.04, 0.0225, 0.01, 0.02251, 0.0064],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd50t2-M',
          },
        ],
        givenValuesRich:
          'Dimension $d = 5$, posterior variance {{d50t2-btilde|\\tilde{\\beta}_t = 0.10|User-Defined}}, forward step variance {{d50t2-beta|\\beta_t = 0.16|User-Defined}}, and squared error sum $\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2 = 0.10140$.',
        steps: [
          {
            id: 'd50t2-s1',
            title: 'Compute Squared Mean Error ||μ̃_t − μ_θ||₂² & Exact-Variance KL (σ_t² = β̃_t = 0.10)',
            formulaRich:
              '$$\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2 = \\sum_{i=1}^5 (\\tilde{\\mu}_{t,i} - \\mu_{\\theta,i})^2,\\quad \\mathcal{L}_{t-1}(\\sigma_t^2 = \\tilde{\\beta}_t) = \\frac{\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2}{2\\,{{d50t2-btilde|\\tilde{\\beta}_t|User-Defined}}}$$',
            arithmeticRich:
              'Using Row 1 $\\tilde{\\mu}_t$ ({{d50t2-M-r0c0|1.4|User-Defined}}, {{d50t2-M-r0c1|-1.1|User-Defined}}, {{d50t2-M-r0c2|0.85|User-Defined}}, {{d50t2-M-r0c3|-0.3|User-Defined}}, {{d50t2-M-r0c4|0.9|User-Defined}}), Row 2 $\\mu_\\theta$ ({{d50t2-M-r1c0|1.2|User-Defined}}, {{d50t2-M-r1c1|-0.95|User-Defined}}, {{d50t2-M-r1c2|0.75|User-Defined}}, {{d50t2-M-r1c3|-0.45|User-Defined}}, {{d50t2-M-r1c4|0.82|User-Defined}}), Row 3 residuals ({{d50t2-M-r2c0|0.2|User-Defined}}, {{d50t2-M-r2c1|-0.15|User-Defined}}, {{d50t2-M-r2c2|0.1|User-Defined}}, {{d50t2-M-r2c3|0.1501|User-Defined}}, {{d50t2-M-r2c4|0.08|User-Defined}}), and Row 4 squared errors ({{d50t2-M-r3c0|0.04|User-Defined}}, {{d50t2-M-r3c1|0.0225|User-Defined}}, {{d50t2-M-r3c2|0.01|User-Defined}}, {{d50t2-M-r3c3|0.02251|User-Defined}}, {{d50t2-M-r3c4|0.0064|User-Defined}}): | $\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2 = 0.0400 + 0.0225 + 0.0100 + 0.0225 + 0.0064 = 0.10140$. | At $\\sigma_t^2 = \\tilde{\\beta}_t = 0.10$: $C_t = 0$ and $\\mathcal{L}_{t-1} = 0.10140 / (2 \\times 0.10) = 0.50700$ nats → {{d50t2-res-klexact|\\|\\Delta\\mu\\|_2^2 = 0.10140,\\; \\mathcal{L}_{t-1}(\\tilde{\\beta}_t) = 0.50700|Formula-Defined}}.',
            resultId: 'd50t2-res-klexact',
            resultDisplay: '||Δμ||₂² = 0.10140, L_{t-1}(β̃_t) = 0.50700',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd50t2-s2',
            title: 'Evaluate Upper-Variance KL (σ_t² = β_t = 0.16) & Constant Offset C_t',
            formulaRich:
              '$$C_t = \\frac{5}{2}\\!\\left(\\frac{\\tilde{\\beta}_t}{{{d50t2-beta|\\beta_t|User-Defined}}} - 1 - \\ln \\frac{\\tilde{\\beta}_t}{\\beta_t}\\right),\\quad \\mathcal{L}_{t-1}(\\beta_t) = \\frac{\\|\\Delta\\mu\\|_2^2}{2\\beta_t} + C_t$$',
            arithmeticRich:
              'With variance ratio $\\tilde{\\beta}_t / \\beta_t = 0.10 / 0.16 = 0.625$ and $\\ln(0.625) = -0.47000$: | Constant offset $C_t = 2.5(0.625 - 1.0 - (-0.47000)) = 2.5(0.09500) = 0.23751$ nats. | Mean term: $0.10140 / (2 \\times 0.16) = 0.10140 / 0.32 = 0.31688$ nats. | Total KL: $\\mathcal{L}_{t-1}(\\beta_t) = 0.31688 + 0.23751 = 0.55438$ nats → {{d50t2-res-klbeta|C_t = 0.23751,\\; \\mathcal{L}_{t-1}(\\beta_t) = 0.55438|Formula-Defined}}.',
            resultId: 'd50t2-res-klbeta',
            resultDisplay: 'C_t = 0.23751, L_{t-1}(β_t) = 0.55438',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Under exact variance matching $\\sigma_t^2 = \\tilde{\\beta}_t$, the posterior KL equals pure weighted MSE {{d50t2-res-klexact|\\mathcal{L}_{t-1} = 0.50700\\text{ nats}|Formula-Defined}}, whereas setting $\\sigma_t^2 = \\beta_t$ adds a $\\theta$-independent constant {{d50t2-res-klbeta|C_t = 0.23751\\text{ nats}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

mu_tilde = np.array([1.40, -1.10, 0.85, -0.30, 0.90])
mu_theta = np.array([1.20, -0.95, 0.75, -0.45, 0.82])
sq_err = float(np.sum((mu_tilde - mu_theta) ** 2))

b_tilde, b_t, d = 0.10, 0.16, 5
kl_exact = sq_err / (2.0 * b_tilde)
c_t = 0.5 * d * (b_tilde / b_t - 1.0 - np.log(b_tilde / b_t))
kl_beta = sq_err / (2.0 * b_t) + c_t

print(f"||mu_tilde - mu_theta||^2 = {sq_err:.5f} | KL(b_tilde) = {kl_exact:.5f}")
print(f"C_t = {c_t:.5f} | KL(beta_t) = {kl_beta:.5f}")`,
      pythonExpectedOutput: `||mu_tilde - mu_theta||^2 = 0.10140 | KL(b_tilde) = 0.50700
C_t = 0.23751 | KL(beta_t) = 0.55438`,
      recap: [
        'Because $q(x_{t-1}\\mid x_t, x_0)$ and $p_\\theta(x_{t-1}\\mid x_t)$ are both Gaussian, $\\mathcal{L}_{t-1}$ has an exact closed form with zero Monte Carlo sampling needed inside the KL.',
        'When $\\sigma_t^2$ is fixed, the variance terms collapse into a constant $C_t$ with $\\nabla_\\theta C_t = 0$.',
        'Thus, minimizing variational KL divergence in diffusion models is mathematically equivalent to weighted $L_2$ regression on the posterior mean $\\tilde{\\mu}_t(x_t, x_0)$.',
      ],
      traceEdges: [
        { from: 'd50t2-term-mutilde', to: 'd50t2-res-klexact' },
        { from: 'd50t2-term-mutheta', to: 'd50t2-res-klexact' },
        { from: 'd50t2-term-ptheta', to: 'd50t2-res-klbeta' },
        { from: 'd50t2-term-kl', to: 'd50t2-res-klbeta' },
        { from: 'd50t2-res-klexact', to: 'd50t2-res-klbeta' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Reparameterizing Mean Prediction into Noise Prediction (ε_θ(x_t, t))
    // =========================================================================
    {
      id: 'd50t3',
      dayNumber: 50,
      topicNumber: 3,
      title: 'Reparameterizing Mean Prediction into Noise Prediction (ε_θ(x_t, t))',
      subtitle:
        'Substituting x_0 = (x_t − √(1−ᾱ_t)ε) / √ᾱ_t into μ̃_t to derive μ_θ(x_t, t) = (1/√α_t)(x_t − [β_t / √(1−ᾱ_t)]ε_θ(x_t, t))',
      definition:
        'Instead of training a neural network to predict the posterior mean $\\tilde{\\mu}_t$ directly, Ho et al. (2020) solved the forward marginal $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$ for the clean image {{d50t3-term-x0hat|x_0 = \\frac{1}{\\sqrt{\\bar{\\alpha}_t}}\\left(x_t - \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon\\right)|Formula-Defined}} and substituted it into $\\tilde{\\mu}_t(x_t, x_0) = c_0 x_0 + c_t x_t$. Algebraically simplifying the coefficients of $x_t$ yields the famous **Noise-Prediction Reparameterization**: {{d50t3-term-mureparam|\\tilde{\\mu}_t = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{\\beta_t}{\\sqrt{1 - \\bar{\\alpha}_t}}\\,\\epsilon\\right)|Formula-Defined}}. Parameterizing the reverse mean identically with a U-Net / DiT noise predictor {{d50t3-term-epstheta|\\epsilon_\\theta(x_t, t)|Formula-Defined}} turns mean matching $\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2$ into direct noise regression {{d50t3-term-noiseloss|\\mathcal{L}_{t-1} - C_t = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t (1 - \\bar{\\alpha}_t)}\\,\\left\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\right\\|_2^2|Formula-Defined}}!',
      roleInML:
        'Why is predicting the zero-mean unit-variance noise $\\epsilon \\sim \\mathcal{N}(0, I_d)$ vastly superior to predicting $\\tilde{\\mu}_t$ or $x_0$ directly across all $t$? At small $t$, $\\tilde{\\mu}_t \\approx x_t$, so a residual network predicting $\\epsilon_\\theta(x_t, t)$ always predicts a well-conditioned target of unit variance $\\text{Var}(\\epsilon) = 1$ at every single timestep $t \\in \\{1,\\dots,T\\}$.',
      mathWorking: {
        mainFormulaLatex:
          '\\tilde{\\mu}_t(x_t, x_0) = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{\\beta_t}{\\sqrt{1 - \\bar{\\alpha}_t}}\\,\\epsilon\\right) \\implies \\left\\|\\tilde{\\mu}_t - \\mu_\\theta\\right\\|_2^2 = \\frac{\\beta_t^2}{\\alpha_t(1 - \\bar{\\alpha}_t)}\\,\\left\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\right\\|_2^2',
        clickableTerms: [
          {
            id: 'd50t3-term-x0hat',
            latex: '\\hat{x}_0 = \\frac{x_t - \\sqrt{1 - \\bar{\\alpha}_t}\\epsilon_\\theta}{\\sqrt{\\bar{\\alpha}_t}}',
            label: 'Implied One-Step Clean Reconstruction',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t3-term-mureparam',
            latex: '\\mu_\\theta(x_t, t) = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}}\\epsilon_\\theta\\right)',
            label: 'Noise-Parameterized Reverse Mean',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t3-term-epstheta',
            latex: '\\epsilon_\\theta(x_t, t)',
            label: 'U-Net / DiT Noise Predictor Network',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t3-term-noiseloss',
            latex: '\\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t(1-\\bar{\\alpha}_t)}\\|\\epsilon - \\epsilon_\\theta\\|_2^2',
            label: 'Exact VLB Noise-Matching Objective',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Invert Forward Marginal for $x_0$)**: From $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$, isolate {{d50t3-term-x0hat|x_0 = (x_t - \\sqrt{1-\\bar{\\alpha}_t}\\epsilon)/\\sqrt{\\bar{\\alpha}_t}|Formula-Defined}}.',
          '**Step 2 (Cancel $x_t$ Fractions in $\\tilde{\\mu}_t$)**: Plugging $x_0$ into $\\tilde{\\mu}_t = \\frac{\\sqrt{\\bar{\\alpha}_{t-1}}\\beta_t}{1-\\bar{\\alpha}_t}x_0 + \\frac{\\sqrt{\\alpha_t}(1-\\bar{\\alpha}_{t-1})}{1-\\bar{\\alpha}_t}x_t$ and using $\\frac{\\sqrt{\\bar{\\alpha}_{t-1}}}{\\sqrt{\\bar{\\alpha}_t}} = \\frac{1}{\\sqrt{\\alpha_t}}$ combines the $x_t$ multipliers into $\\frac{\\beta_t + \\alpha_t(1-\\bar{\\alpha}_{t-1})}{\\sqrt{\\alpha_t}(1-\\bar{\\alpha}_t)} = \\frac{1 - \\bar{\\alpha}_t}{\\sqrt{\\alpha_t}(1-\\bar{\\alpha}_t)} = \\frac{1}{\\sqrt{\\alpha_t}}$, giving {{d50t3-term-mureparam|\\tilde{\\mu}_t = \\frac{1}{\\sqrt{\\alpha_t}}(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}}\\epsilon)|Formula-Defined}}.',
          '**Step 3 (Factor Out Noise Difference)**: Subtracting $\\mu_\\theta$ from $\\tilde{\\mu}_t$ cancels $x_t/\\sqrt{\\alpha_t}$ completely, leaving $\\tilde{\\mu}_t - \\mu_\\theta = \\frac{\\beta_t}{\\sqrt{\\alpha_t}\\sqrt{1-\\bar{\\alpha}_t}}(\\epsilon_\\theta - \\epsilon)$ and yielding {{d50t3-term-noiseloss|\\mathcal{L}_{t-1} - C_t|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd50t3_mean_to_noise_reparam_3d',
        title: 'Equivalence of Posterior Mean Formula c_0 x_0 + c_t x_t and Noise Formula (1/√α_t)(x_t − [β_t/√(1−ᾱ_t)]ε)',
        caption:
          'Verify across all 5 dimensions that the noise-reparameterized posterior mean matches the Bayes-Rule posterior mean to 0.00000 discrepancy.',
        is3D: false,
        controls: [
          {
            id: 'betaStep',
            label: 'Step Variance (β_t)',
            min: 0.05,
            max: 0.4,
            step: 0.05,
            defaultValue: 0.2,
          },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Exact Mean-to-Noise Reparameterization Identity in 5D Latent Space',
        problemStatement:
          'At timestep $t$ with $\\beta_t = 0.20$ ($\\alpha_t = 0.80, \\sqrt{\\alpha_t} = 0.89443$) and $\\bar{\\alpha}_t = 0.64$ ($\\sqrt{\\bar{\\alpha}_t} = 0.80, \\sqrt{1-\\bar{\\alpha}_t} = 0.60, \\bar{\\alpha}_{t-1} = 0.64/0.80 = 0.80$), a 5D clean vector $x_0$ is corrupted by true noise $\\epsilon$ into $x_t = 0.80 x_0 + 0.60 \\epsilon$, and the network predicts $\\epsilon_\\theta$. The $4 \\times 5$ matrix $M_{\\text{reparam}}$ stores $x_0$ (Row 1), true noise $\\epsilon$ (Row 2), noisy state $x_t$ (Row 3), and predicted noise $\\epsilon_\\theta$ (Row 4). Verify that the noise-reparameterized mean $\\tilde{\\mu}_t = \\frac{1}{\\sqrt{\\alpha_t}}(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}}\\epsilon)$ equals $c_0 x_0 + c_t x_t$ and compute $\\mu_\\theta$.',
        matrices: [
          {
            id: 'd50t3-M',
            symbol: 'M_reparam',
            label: '5D Clean x_0, True Noise ε, Noisy x_t & Predicted ε_θ (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Clean Vector x_0)',
              'Row 2 (True Noise ε)',
              'Row 3 (Noisy State x_t)',
              'Row 4 (Predicted Noise ε_θ)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [2.0, -1.5, 1.0, -0.5, 1.25],
              [0.5, -0.4, 0.3, -0.2, 0.6],
              [1.9, -1.44, 0.98, -0.52, 1.36],
              [0.45, -0.32, 0.25, -0.15, 0.52],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd50t3-M',
          },
        ],
        givenValuesRich:
          'Parameters {{d50t3-beta|\\beta_t = 0.20|User-Defined}}, $\\alpha_t = 0.80$ ($1/\\sqrt{\\alpha_t} = 1.11803$), $\\bar{\\alpha}_t = 0.64$ ($\\sqrt{1-\\bar{\\alpha}_t} = 0.60$), and noise subtraction scale $\\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}} = \\frac{0.20}{0.60} = \\frac{1}{3} \\approx 0.33333$.',
        steps: [
          {
            id: 'd50t3-s1',
            title: 'Evaluate Noise-Parameterized Target Mean μ̃_t = (1/√α_t)(x_t − [β_t/√(1−ᾱ_t)]ε)',
            formulaRich:
              '$$\\tilde{\\mu}_t = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{{{d50t3-beta|\\beta_t|User-Defined}}}{\\sqrt{1 - \\bar{\\alpha}_t}}\\,\\epsilon\\right) = 1.11803\\!\\left(x_t - \\frac{1}{3}\\epsilon\\right)$$',
            arithmeticRich:
              'Using Row 1 $x_0$ ({{d50t3-M-r0c0|2.0|User-Defined}}, {{d50t3-M-r0c1|-1.5|User-Defined}}, {{d50t3-M-r0c2|1.0|User-Defined}}, {{d50t3-M-r0c3|-0.5|User-Defined}}, {{d50t3-M-r0c4|1.25|User-Defined}}), Row 2 $\\epsilon$ ({{d50t3-M-r1c0|0.5|User-Defined}}, {{d50t3-M-r1c1|-0.4|User-Defined}}, {{d50t3-M-r1c2|0.3|User-Defined}}, {{d50t3-M-r1c3|-0.2|User-Defined}}, {{d50t3-M-r1c4|0.6|User-Defined}}), and Row 3 $x_t$ ({{d50t3-M-r2c0|1.9|User-Defined}}, {{d50t3-M-r2c1|-1.44|User-Defined}}, {{d50t3-M-r2c2|0.98|User-Defined}}, {{d50t3-M-r2c3|-0.52|User-Defined}}, {{d50t3-M-r2c4|1.36|User-Defined}}): | $\\tilde{\\mu}_{t,1} = 1.11803(1.90 - 0.50/3) = 1.11803(1.73333) = 1.93792$. | $\\tilde{\\mu}_{t,2} = 1.11803(-1.44 + 0.40/3) = 1.11803(-1.30667) = -1.46089$. | $\\tilde{\\mu}_{t,3} = 1.11803(0.98 - 0.30/3) = 1.11803(0.88000) = 0.98387$. | $\\tilde{\\mu}_{t,4} = 1.11803(-0.52 + 0.20/3) = 1.11803(-0.45333) = -0.50684$. | $\\tilde{\\mu}_{t,5} = 1.11803(1.36 - 0.60/3) = 1.11803(1.16000) = 1.29692$ → {{d50t3-res-mutilde|\\tilde{\\mu}_t = [1.93792, -1.46089, 0.98387, -0.50684, 1.29692]|Formula-Defined}}.',
            resultId: 'd50t3-res-mutilde',
            resultDisplay: 'μ̃_t = [1.93792, -1.46089, 0.98387, -0.50684, 1.29692]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd50t3-s2',
            title: 'Compute Reverse Model Mean μ_θ(x_t, t) & Verify ||μ̃_t − μ_θ||₂² == [β_t² / (α_t(1−ᾱ_t))] ||ε − ε_θ||₂²',
            formulaRich:
              '$$\\mu_\\theta = 1.11803\\!\\left(x_t - \\frac{1}{3}\\epsilon_\\theta\\right),\\quad \\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2 = \\frac{\\beta_t^2}{\\alpha_t(1 - \\bar{\\alpha}_t)}\\,\\|\\epsilon - \\epsilon_\\theta\\|_2^2$$',
            arithmeticRich:
              'Using Row 4 predicted noise $\\epsilon_\\theta$ ({{d50t3-M-r3c0|0.45|User-Defined}}, {{d50t3-M-r3c1|-0.32|User-Defined}}, {{d50t3-M-r3c2|0.25|User-Defined}}, {{d50t3-M-r3c3|-0.15|User-Defined}}, {{d50t3-M-r3c4|0.52|User-Defined}}): | $\\mu_\\theta = [1.95656, -1.49071, 1.00250, -0.52548, 1.32673]$. | Noise error: $\\epsilon - \\epsilon_\\theta = [0.05, -0.08, 0.05, -0.05, 0.08] \\implies \\|\\epsilon - \\epsilon_\\theta\\|_2^2 = 0.0025 + 0.0064 + 0.0025 + 0.0025 + 0.0064 = 0.02030$. | Prefactor $\\frac{\\beta_t^2}{\\alpha_t(1-\\bar{\\alpha}_t)} = \\frac{0.04}{0.80 \\times 0.36} = \\frac{0.04}{0.288} = 0.13889$. | Squared mean error: $0.13889 \\times 0.02030 = {{d50t3-res-equiv|0.00282,\\; \\|\\epsilon - \\epsilon_\\theta\\|_2^2 = 0.02030|Formula-Defined}}$.',
            resultId: 'd50t3-res-equiv',
            resultDisplay: '||μ̃_t − μ_θ||₂² = 0.00282, ||ε − ε_θ||₂² = 0.02030',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Reparameterizing the posterior mean into {{d50t3-res-mutilde|\\tilde{\\mu}_t = \\frac{1}{\\sqrt{\\alpha_t}}(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}}\\epsilon)|Formula-Defined}} locks $\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2$ directly to the noise MSE {{d50t3-res-equiv|\\|\\epsilon - \\epsilon_\\theta\\|_2^2 = 0.02030|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

beta_t, alpha_t, ab_t = 0.20, 0.80, 0.64
x0 = np.array([2.0, -1.5, 1.0, -0.5, 1.25])
eps = np.array([0.5, -0.4, 0.3, -0.2, 0.6])
xt = np.sqrt(ab_t) * x0 + np.sqrt(1.0 - ab_t) * eps
eps_theta = np.array([0.45, -0.32, 0.25, -0.15, 0.52])

mu_tilde = (xt - (beta_t / np.sqrt(1.0 - ab_t)) * eps) / np.sqrt(alpha_t)
mu_theta = (xt - (beta_t / np.sqrt(1.0 - ab_t)) * eps_theta) / np.sqrt(alpha_t)
mean_sq_err = float(np.sum((mu_tilde - mu_theta) ** 2))
noise_sq_err = float(np.sum((eps - eps_theta) ** 2))
prefactor = (beta_t ** 2) / (alpha_t * (1.0 - ab_t))

print("mu_tilde:", np.round(mu_tilde, 5).tolist())
print(f"||mu_tilde - mu_theta||^2 = {mean_sq_err:.5f} == prefactor * ||eps - eps_theta||^2 = {prefactor * noise_sq_err:.5f}")`,
      pythonExpectedOutput: `mu_tilde: [1.93792, -1.46089, 0.98387, -0.50684, 1.29692]
||mu_tilde - mu_theta||^2 = 0.00282 == prefactor * ||eps - eps_theta||^2 = 0.00282`,
      recap: [
        'Solving $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$ for $x_0$ eliminates $x_0$ from the posterior mean $\\tilde{\\mu}_t(x_t, x_0)$.',
        'During reverse generation, a single U-Net / DiT evaluation $\\epsilon_\\theta(x_t, t)$ immediately provides the reverse Gaussian mean $\\mu_\\theta(x_t, t) = \\frac{1}{\\sqrt{\\alpha_t}}(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar{\\alpha}_t}}\\epsilon_\\theta(x_t, t))$.',
        'The exact VLB step loss is proportional to $\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2$ weighted by $w_t^{\\text{VLB}} = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t(1-\\bar{\\alpha}_t)}$.',
      ],
      traceEdges: [
        { from: 'd50t3-term-x0hat', to: 'd50t3-res-mutilde' },
        { from: 'd50t3-term-mureparam', to: 'd50t3-res-mutilde' },
        { from: 'd50t3-term-epstheta', to: 'd50t3-res-equiv' },
        { from: 'd50t3-term-noiseloss', to: 'd50t3-res-equiv' },
        { from: 'd50t3-res-mutilde', to: 'd50t3-res-equiv' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Ho et al. Simplified Objective L_simple = E[||ε − ε_θ(x_t, t)||²] in Stable Diffusion
    // =========================================================================
    {
      id: 'd50t4',
      dayNumber: 50,
      topicNumber: 4,
      title: 'Ho et al. Simplified Objective L_simple = E[||ε − ε_θ(x_t, t)||²] in Stable Diffusion',
      subtitle:
        'Dropping the exploding low-t VLB prefactor w_t^VLB to emphasize global semantic structure and perceptual image quality',
      definition:
        'In Topic 3, we derived the exact variational step loss $\\mathcal{L}_{t-1} - C_t = w_t^{\\text{VLB}}\\,\\mathbb{E}[\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2]$, where the theoretical VLB weight is {{d50t4-term-wvlb|w_t^{\\text{VLB}} = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t (1 - \\bar{\\alpha}_t)}|Formula-Defined}}. However, at very small timesteps ($t \\to 1$), $\\beta_t$ and $1 - \\bar{\\alpha}_t$ are tiny, causing $w_t^{\\text{VLB}}$ to place massive weight on imperceptible single-pixel high-frequency noise while starving mid-to-large timesteps ($t \\in [200, 800]$) where global object layout and semantics are formed. Ho et al. (2020) discovered that setting the weight to unity ($w_t = 1$)—defining the **Simplified Diffusion Objective** {{d50t4-term-lsimple|\\mathcal{L}_{\\text{simple}}(\\theta) = \\mathbb{E}_{t, x_0, \\epsilon}\\!\\left[\\left\\|\\epsilon - \\epsilon_\\theta\\!\\left(\\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\epsilon,\\, t\\right)\\right\\|_2^2\\right]|Formula-Defined}}—dramatically improves sample quality (FID) and training stability.',
      roleInML:
        '$\\mathcal{L}_{\\text{simple}}$ is the exact training objective inside **Stable Diffusion (LDM)**, **DALL-E 2/3**, **Imagen**, and **Midjourney**. By down-weighting $t \\ll T$ relative to $\\mathcal{L}_{\\text{VLB}}$, $\\mathcal{L}_{\\text{simple}}$ allocates gradient capacity to semantically meaningful noise levels where perceptual structures emerge.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{simple}}(\\theta) = \\mathbb{E}_{t \\sim \\mathcal{U}(1, T),\\, x_0 \\sim q(x_0),\\, \\epsilon \\sim \\mathcal{N}(0, I)}\\!\\left[\\left\\|\\epsilon - \\epsilon_\\theta\\!\\left(\\sqrt{\\bar{\\alpha}_t}\\,x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon,\\, t\\right)\\right\\|_2^2\\right],\\quad w_t^{\\text{simple}} = 1 \\;\\text{vs.}\\; w_t^{\\text{VLB}} = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t(1-\\bar{\\alpha}_t)}',
        clickableTerms: [
          {
            id: 'd50t4-term-lsimple',
            latex: '\\mathcal{L}_{\\text{simple}} = \\mathbb{E}[\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2]',
            label: 'Ho et al. Simplified Uniform-Weight Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t4-term-wvlb',
            latex: 'w_t^{\\text{VLB}} = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t(1 - \\bar{\\alpha}_t)}',
            label: 'Theoretical VLB Timestep Weight',
            tag: 'Formula-Defined',
          },
          {
            id: 'd50t4-term-ut',
            latex: 't \\sim \\text{Uniform}(\\{1, \\dots, T\\})',
            label: 'Uniform Timestep Sampler',
            tag: 'User-Defined',
          },
          {
            id: 'd50t4-term-mse',
            latex: '\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2',
            label: 'Unweighted Per-Timestep Noise MSE',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (VLB Weight Singularity at Small $t$)**: When $\\sigma_t^2 = \\beta_t$, {{d50t4-term-wvlb|w_t^{\\text{VLB}} = \\frac{\\beta_t}{2\\alpha_t(1-\\bar{\\alpha}_t)}|Formula-Defined}}. At $t=1$, $1 - \\bar{\\alpha}_1 = \\beta_1$, so $w_1^{\\text{VLB}} = \\frac{1}{2(1-\\beta_1)} \\approx 0.50$, whereas at $t = 500$ ($\\beta_{500} \\approx 0.01, 1-\\bar{\\alpha}_{500} \\approx 0.92$), $w_{500}^{\\text{VLB}} \\approx 0.0055$—nearly $100\\times$ smaller!',
          '**Step 2 (Uniform Re-Weighting $w_t = 1$)**: Replacing $w_t^{\\text{VLB}}$ with $1$ defines {{d50t4-term-lsimple|\\mathcal{L}_{\\text{simple}}|Formula-Defined}}, which amplifies gradient signal at intermediate/high noise steps ($t \\in [200, 900]$) by $20\\times$ to $100\\times$.',
          '**Step 3 (Single-Line Stable Diffusion Training Step)**: Sample $x_0$, sample {{d50t4-term-ut|t \\sim \\mathcal{U}(1, T)|User-Defined}}, sample $\\epsilon \\sim \\mathcal{N}(0, I)$, form $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$, and backpropagate {{d50t4-term-mse|\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd50t4_l_simple_weighting_3d',
        title: 'Theoretical VLB Weight w_t^VLB vs. Ho et al. L_simple Uniform Weight (w_t = 1)',
        caption:
          'Inspect how w_t^VLB concentrates over 80% of gradient budget on tiny-noise steps (t/T ≤ 0.10), while L_simple distributes gradient capacity evenly across structural timesteps.',
        is3D: false,
        controls: [
          {
            id: 'gammaBlend',
            label: 'Interpolation Between VLB (0) and L_simple (1)',
            min: 0.0,
            max: 1.0,
            step: 0.1,
            defaultValue: 1.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing VLB-Weighted vs. L_simple Gradient Budget Allocation Across 5 Timestep Buckets',
        problemStatement:
          'A diffusion U-Net is evaluated across 5 timestep buckets $t \\in \\{10, 100, 300, 600, 900\\}$. The $4 \\times 5$ matrix $M_{\\text{simple}}$ stores the VLB weight $w_t^{\\text{VLB}}$ (Row 1), the raw noise prediction error $e_t = \\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2$ (Row 2), the VLB-weighted step loss $\\mathcal{L}_t^{\\text{VLB}} = w_t^{\\text{VLB}} e_t$ (Row 3), and the normalized VLB gradient share $s_t^{\\text{VLB}} = \\mathcal{L}_t^{\\text{VLB}} / \\sum_k \\mathcal{L}_k^{\\text{VLB}}$ (Row 4). Compare total $\\mathcal{L}_{\\text{VLB}}$ against $\\mathcal{L}_{\\text{simple}} = \\frac{1}{5}\\sum_{t} e_t$ and compute the mid-to-high-noise ($t \\ge 300$) gradient share under both objectives.',
        matrices: [
          {
            id: 'd50t4-M',
            symbol: 'M_simple',
            label: 'VLB Weights, Raw Noise MSE e_t & Weighted Contributions Across 5 Timesteps (4×5 Matrix)',
            rowLabels: [
              'Row 1 (VLB Weight w_t^VLB)',
              'Row 2 (Raw Noise MSE e_t)',
              'Row 3 (Weighted Loss w_t e_t)',
              'Row 4 (VLB Share s_t^VLB)',
            ],
            colLabels: ['t=10 (Fine)', 't=100 (Tex)', 't=300 (Mid)', 't=600 (Struct)', 't=900 (Global)'],
            values: [
              [2.5, 0.4, 0.08, 0.025, 0.01],
              [0.12, 0.25, 0.45, 0.6, 0.78],
              [0.3, 0.1, 0.036, 0.015, 0.0078],
              [0.65388, 0.21796, 0.07847, 0.03269, 0.017],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd50t4-M',
          },
        ],
        givenValuesRich:
          'Five uniformly sampled timestep buckets $t \\in \\{10, 100, 300, 600, 900\\}$ with uniform weight {{d50t4-w1|w_t^{\\text{simple}} = 1.0|Constant}}.',
        steps: [
          {
            id: 'd50t4-s1',
            title: 'Compute VLB-Weighted Mean Loss vs. Ho et al. L_simple Mean Loss',
            formulaRich:
              '$$\\bar{\\mathcal{L}}_{\\text{VLB}} = \\frac{1}{5}\\sum_{k=1}^5 w_k^{\\text{VLB}} e_k,\\quad \\mathcal{L}_{\\text{simple}} = \\frac{1}{5}\\sum_{k=1}^5 {{d50t4-w1|1.0|Constant}}\\cdot e_k$$',
            arithmeticRich:
              'Using Row 1 VLB weights ({{d50t4-M-r0c0|2.5|User-Defined}}, {{d50t4-M-r0c1|0.4|User-Defined}}, {{d50t4-M-r0c2|0.08|User-Defined}}, {{d50t4-M-r0c3|0.025|User-Defined}}, {{d50t4-M-r0c4|0.01|User-Defined}}), Row 2 raw noise MSEs ({{d50t4-M-r1c0|0.12|User-Defined}}, {{d50t4-M-r1c1|0.25|User-Defined}}, {{d50t4-M-r1c2|0.45|User-Defined}}, {{d50t4-M-r1c3|0.6|User-Defined}}, {{d50t4-M-r1c4|0.78|User-Defined}}), and Row 3 weighted losses ({{d50t4-M-r2c0|0.3|User-Defined}}, {{d50t4-M-r2c1|0.1|User-Defined}}, {{d50t4-M-r2c2|0.036|User-Defined}}, {{d50t4-M-r2c3|0.015|User-Defined}}, {{d50t4-M-r2c4|0.0078|User-Defined}}): | Sum of VLB weighted terms: $0.3000 + 0.1000 + 0.0360 + 0.0150 + 0.0078 = 0.45880 \\implies \\bar{\\mathcal{L}}_{\\text{VLB}} = 0.45880 / 5 = 0.09176$. | Sum of raw MSEs for $\\mathcal{L}_{\\text{simple}}$: $0.12 + 0.25 + 0.45 + 0.60 + 0.78 = 2.20000 \\implies \\mathcal{L}_{\\text{simple}} = 2.20000 / 5 = 0.44000$ → {{d50t4-res-losses|\\bar{\\mathcal{L}}_{\\text{VLB}} = 0.09176,\\; \\mathcal{L}_{\\text{simple}} = 0.44000|Formula-Defined}}.',
            resultId: 'd50t4-res-losses',
            resultDisplay: 'L̄_VLB = 0.09176, L_simple = 0.44000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd50t4-s2',
            title: 'Compare Structural Timestep (t ≥ 300) Loss Share: VLB vs. L_simple',
            formulaRich:
              '$$S_{t \\ge 300}^{\\text{VLB}} = \\sum_{k=3}^5 s_k^{\\text{VLB}},\\quad S_{t \\ge 300}^{\\text{simple}} = \\frac{e_3 + e_4 + e_5}{\\sum_{k=1}^5 e_k}$$',
            arithmeticRich:
              'Using Row 4 VLB shares ({{d50t4-M-r3c0|0.65388|User-Defined}}, {{d50t4-M-r3c1|0.21796|User-Defined}}, {{d50t4-M-r3c2|0.07847|User-Defined}}, {{d50t4-M-r3c3|0.03269|User-Defined}}, {{d50t4-M-r3c4|0.017|User-Defined}}): | Under VLB weighting, structural steps $t \\in \\{300, 600, 900\\}$ receive only $S_{t\\ge 300}^{\\text{VLB}} = 0.07847 + 0.03269 + 0.01700 = 0.12816$ ($12.82\\%$ of total loss, while $87.18\\%$ goes to $t \\le 100$!). | Under $\\mathcal{L}_{\\text{simple}}$, structural steps receive $S_{t\\ge 300}^{\\text{simple}} = (0.45 + 0.60 + 0.78) / 2.20 = 1.83 / 2.20 = 0.83182$ ($83.18\\%$ of total loss, a $6.49\\times$ boost to structural semantics!) → {{d50t4-res-share|S_{t\\ge 300}^{\\text{VLB}} = 0.12816 \\;\\text{vs.}\\; S_{t\\ge 300}^{\\text{simple}} = 0.83182|Formula-Defined}}.',
            resultId: 'd50t4-res-share',
            resultDisplay: 'S_VLB(t≥300) = 0.12816 vs. S_simple(t≥300) = 0.83182',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Replacing $w_t^{\\text{VLB}}$ with uniform $w_t = 1$ in {{d50t4-res-losses|\\mathcal{L}_{\\text{simple}} = 0.44000|Formula-Defined}} shifts the training focus on structural timesteps ($t \\ge 300$) from a starved $12.82\\%$ up to {{d50t4-res-share|83.18\\%|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

w_vlb = np.array([2.50, 0.40, 0.08, 0.025, 0.01])
e_t = np.array([0.12, 0.25, 0.45, 0.60, 0.78])

l_vlb_vec = w_vlb * e_t
s_vlb_struct = float(np.sum(l_vlb_vec[2:]) / np.sum(l_vlb_vec))
s_simple_struct = float(np.sum(e_t[2:]) / np.sum(e_t))

print(f"L_VLB mean = {float(np.mean(l_vlb_vec)):.5f} | L_simple mean = {float(np.mean(e_t)):.5f}")
print(f"Structural share (t>=300): VLB = {s_vlb_struct:.5f} vs L_simple = {s_simple_struct:.5f}")`,
      pythonExpectedOutput: `L_VLB mean = 0.09176 | L_simple mean = 0.44000
Structural share (t>=300): VLB = 0.12816 vs L_simple = 0.83182`,
      recap: [
        'The theoretical VLB weight $w_t^{\\text{VLB}} = \\frac{\\beta_t^2}{2\\sigma_t^2 \\alpha_t(1-\\bar{\\alpha}_t)}$ diverges as $t \\to 1$, spending nearly $90\\%$ of gradient capacity on sub-pixel noise.',
        'Ho et al. (2020) dropped $w_t^{\\text{VLB}}$ to create $\\mathcal{L}_{\\text{simple}} = \\mathbb{E}_{t,x_0,\\epsilon}[\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|_2^2]$, which weights all timesteps $t \\in \\{1,\\dots,T\\}$ equally.',
        'Modern variants (Min-SNR-$\\gamma$, EDM, SDXL) refine $w_t$ slightly around $1$, but $\\mathcal{L}_{\\text{simple}}$ remains the foundational objective of diffusion models.',
      ],
      traceEdges: [
        { from: 'd50t4-term-wvlb', to: 'd50t4-res-losses' },
        { from: 'd50t4-term-lsimple', to: 'd50t4-res-losses' },
        { from: 'd50t4-term-ut', to: 'd50t4-res-share' },
        { from: 'd50t4-term-mse', to: 'd50t4-res-share' },
        { from: 'd50t4-res-losses', to: 'd50t4-res-share' },
      ],
    },
  ],
};
