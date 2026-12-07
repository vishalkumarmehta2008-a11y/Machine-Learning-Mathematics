import { DayModule } from '../types/notes';

export const day51Module: DayModule = {
  dayNumber: 51,
  title: 'Score-Based Modeling & Langevin Dynamics',
  shortLabel: 'Score Matching & Langevin',
  mlApplication: 'Score-Based Generative Models (SGM) & Energy-Based Sampling',
  topics: [
    // =========================================================================
    // TOPIC 1: The Stein Score Function: s_θ(x) = ∇_x log p(x) (Independent of Partition Function Z)
    // =========================================================================
    {
      id: 'd51t1',
      dayNumber: 51,
      topicNumber: 1,
      title: 'The Stein Score Function: s_θ(x) = ∇_x log p(x) (Independent of Partition Function Z)',
      subtitle:
        'Bypassing the intractable normalization integral Z_θ = ∫ exp(−E_θ(x)) dx by modeling the data-space gradient field ∇_x log p(x)',
      definition:
        'In an **Energy-Based Model (EBM)**, a probability density is defined via an unconstrained neural energy function $E_\\theta(x)$ as $p_\\theta(x) = \\frac{\\exp(-E_\\theta(x))}{Z_\\theta}$, where {{d51t1-term-z|Z_\\theta = \\int_{\\mathbb{R}^d} \\exp(-E_\\theta(x))\\,dx|Formula-Defined}} is the intractable **Partition Function**. While maximum likelihood fails because $\\nabla_\\theta \\ln Z_\\theta$ cannot be integrated in high dimensions, taking the gradient with respect to the **input data vector $x$** defines the **Stein Score Function** {{d51t1-term-score|s_\\theta(x) = \\nabla_x \\ln p_\\theta(x) = -\\nabla_x E_\\theta(x) - \\underbrace{\\nabla_x \\ln Z_\\theta}_{=\\,0} = -\\nabla_x E_\\theta(x)|Formula-Defined}}. Because $Z_\\theta$ is a constant with respect to $x$, $\\nabla_x \\ln Z_\\theta = 0$ identically!',
      roleInML:
        'Notice the crucial distinction: in Day 44, the **Fisher score** $\\nabla_\\theta \\ln p_\\theta(x)$ differentiated with respect to *parameters* $\\theta$ (where $\\nabla_\\theta \\ln Z_\\theta \\ne 0$). The **Stein score** {{d51t1-term-score|s_\\theta(x) = \\nabla_x \\ln p(x)|Formula-Defined}} differentiates with respect to *data* $x \\in \\mathbb{R}^d$, producing a $d$-dimensional vector field that points uphill toward high-probability data modes without ever computing $Z_\\theta$!',
      mathWorking: {
        mainFormulaLatex:
          'p_\\theta(x) = \\frac{e^{-E_\\theta(x)}}{Z_\\theta} \\implies s_\\theta(x) = \\nabla_x \\ln p_\\theta(x) = -\\nabla_x E_\\theta(x) - \\cancel{\\nabla_x \\ln Z_\\theta}^{\\,0} = -\\nabla_x E_\\theta(x)',
        clickableTerms: [
          {
            id: 'd51t1-term-score',
            latex: 's_\\theta(x) = \\nabla_x \\ln p_\\theta(x)',
            label: 'Stein Score Vector Field in Data Space ℝ^d',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t1-term-energy',
            latex: '-\\nabla_x E_\\theta(x)',
            label: 'Negative Energy Gradient',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t1-term-z',
            latex: '\\nabla_x \\ln Z_\\theta = 0',
            label: 'Vanishing Partition Function Data Gradient',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t1-term-gauss',
            latex: '\\nabla_x \\ln \\mathcal{N}(x; \\mu, \\Sigma) = -\\Sigma^{-1}(x - \\mu)',
            label: 'Exact Gaussian Stein Score Restoring Force',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Log-Density Expansion)**: Taking the natural log of $p_\\theta(x) = e^{-E_\\theta(x)} / Z_\\theta$ gives $\\ln p_\\theta(x) = -E_\\theta(x) - \\ln Z_\\theta$.',
          '**Step 2 (Partition Function Elimination)**: Differentiating with respect to $x$ eliminates $\\ln Z_\\theta$ since $Z_\\theta$ integrates out $x$: {{d51t1-term-z|\\nabla_x \\ln Z_\\theta = 0|Formula-Defined}}, leaving {{d51t1-term-score|s_\\theta(x) = -\\nabla_x E_\\theta(x)|Formula-Defined}}.',
          '**Step 3 (Gaussian Restoring Force Archetype)**: For $p(x) = \\mathcal{N}(\\mu, \\Sigma)$, the energy is $E(x) = \\frac{1}{2}(x-\\mu)^T \\Sigma^{-1}(x-\\mu)$, so the Stein score is {{d51t1-term-gauss|s(x) = -\\Sigma^{-1}(x - \\mu)|Formula-Defined}}, a linear restoring force pointing directly back to the mode $\\mu$ with $s(\\mu) = 0$.',
        ],
      },
      visual: {
        kind: 'd51t1_stein_score_field_3d',
        title: 'Stein Score Vector Field s(x) = ∇_x log p(x) = −Σ⁻¹(x − μ) (Z-Invariant)',
        caption:
          'Adjust the anisotropic precision λ₁ = 1/σ₁² to see how the Stein score arrows point uphill toward the mode μ regardless of the normalization constant Z.',
        is3D: false,
        controls: [
          {
            id: 'prec1',
            label: 'Mode Precision Scale (1 / σ²)',
            min: 0.25,
            max: 2.5,
            step: 0.25,
            defaultValue: 1.25,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating 5D Anisotropic Gaussian Stein Score Field & Verifying Partition-Function Invariance',
        problemStatement:
          'A 5D energy-based density has quadratic energy $E(x) = \\frac{1}{2}\\sum_{i=1}^5 \\lambda_i (x_i - \\mu_i)^2$ with mode $\\mu$, coordinate precisions $\\lambda_i = 1/\\sigma_i^2$, and an arbitrary unknown scaling constant $Z = 482.75$. The $4 \\times 5$ matrix $M_{\\text{stein}}$ stores the query point $x$ (Row 1), the mode location $\\mu$ (Row 2), the coordinate precision $\\lambda_i = 1/\\sigma_i^2$ (Row 3), and the displacement $x_i - \\mu_i$ (Row 4). Compute the 5D Stein score vector $s(x) = \\nabla_x \\ln p(x) = -\\Lambda(x - \\mu)$ and the unnormalized energy $E(x)$.',
        matrices: [
          {
            id: 'd51t1-M',
            symbol: 'M_stein',
            label: '5D Query Point x, Mode μ, Precision λ_i & Displacement x − μ (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Query Point x)',
              'Row 2 (Mode Center μ)',
              'Row 3 (Precision λ_i = 1/σ_i²)',
              'Row 4 (Displacement x_i − μ_i)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [2.2, -0.8, 1.5, 0.4, -1.1],
              [1.0, -1.4, 0.5, 1.2, -0.3],
              [2.5, 1.501, 0.8, 2.0, 1.25],
              [1.201, 0.601, 1.001, -0.801, -0.802],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd51t1-M',
          },
        ],
        givenValuesRich:
          'Arbitrary partition constant {{d51t1-Z|Z = 482.75|Constant}} ($\\nabla_x \\ln Z = 0$) and 5D anisotropic precision vector $\\lambda = [2.50, 1.50, 0.80, 2.00, 1.25]$.',
        steps: [
          {
            id: 'd51t1-s1',
            title: 'Compute 5D Stein Score Vector s(x) = −Λ(x − μ) Independent of Z',
            formulaRich:
              '$$s_i(x) = \\frac{\\partial}{\\partial x_i}\\!\\left(-E(x) - \\ln {{d51t1-Z|Z|Constant}}\\right) = -\\lambda_i(x_i - \\mu_i)$$',
            arithmeticRich:
              'Using Row 1 $x$ ({{d51t1-M-r0c0|2.2|User-Defined}}, {{d51t1-M-r0c1|-0.8|User-Defined}}, {{d51t1-M-r0c2|1.5|User-Defined}}, {{d51t1-M-r0c3|0.4|User-Defined}}, {{d51t1-M-r0c4|-1.1|User-Defined}}), Row 2 $\\mu$ ({{d51t1-M-r1c0|1.0|User-Defined}}, {{d51t1-M-r1c1|-1.4|User-Defined}}, {{d51t1-M-r1c2|0.5|User-Defined}}, {{d51t1-M-r1c3|1.2|User-Defined}}, {{d51t1-M-r1c4|-0.3|User-Defined}}), Row 3 $\\lambda_i$ ({{d51t1-M-r2c0|2.5|User-Defined}}, {{d51t1-M-r2c1|1.501|User-Defined}}, {{d51t1-M-r2c2|0.8|User-Defined}}, {{d51t1-M-r2c3|2.0|User-Defined}}, {{d51t1-M-r2c4|1.25|User-Defined}}), and Row 4 displacements ({{d51t1-M-r3c0|1.201|User-Defined}}, {{d51t1-M-r3c1|0.601|User-Defined}}, {{d51t1-M-r3c2|1.001|User-Defined}}, {{d51t1-M-r3c3|-0.801|User-Defined}}, {{d51t1-M-r3c4|-0.802|User-Defined}}): | $s_1(x) = -2.50(1.20) = -3.00000$. | $s_2(x) = -1.50(0.60) = -0.90000$. | $s_3(x) = -0.80(1.00) = -0.80000$. | $s_4(x) = -2.00(-0.80) = +1.60000$. | $s_5(x) = -1.25(-0.80) = +1.00000$ → {{d51t1-res-score|s(x) = [-3.00000, -0.90000, -0.80000, 1.60000, 1.00000]|Formula-Defined}}.',
            resultId: 'd51t1-res-score',
            resultDisplay: 's(x) = [-3.00000, -0.90000, -0.80000, 1.60000, 1.00000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd51t1-s2',
            title: 'Compute Quadratic Energy E(x) and Score Euclidean Magnitude ||s(x)||₂',
            formulaRich:
              '$$E(x) = \\frac{1}{2}\\sum_{i=1}^5 \\lambda_i(x_i - \\mu_i)^2 = -\\frac{1}{2}\\,(x - \\mu)^T {{d51t1-res-score|s(x)|Formula-Defined}},\\quad \\|s(x)\\|_2 = \\sqrt{\\sum_{i=1}^5 s_i(x)^2}$$',
            arithmeticRich:
              'Using {{d51t1-res-score|s(x)|Formula-Defined}} and $x - \\mu = [1.20, 0.60, 1.00, -0.80, -0.80]$: | $E(x) = 0.5[3.00(1.20) + 0.90(0.60) + 0.80(1.00) + 1.60(0.80) + 1.00(0.80)] = 0.5(3.60 + 0.54 + 0.80 + 1.28 + 0.80) = 3.51000$. | $\\|s(x)\\|_2 = \\sqrt{9.00 + 0.81 + 0.64 + 2.56 + 1.00} = \\sqrt{14.01} = 3.74299$ → {{d51t1-res-energy|E(x) = 3.51000,\\; \\|s(x)\\|_2 = 3.74299|Formula-Defined}}.',
            resultId: 'd51t1-res-energy',
            resultDisplay: 'E(x) = 3.51000, ||s(x)||₂ = 3.74299',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The 5D Stein score {{d51t1-res-score|s(x) = [-3.00000, -0.90000, -0.80000, 1.60000, 1.00000]|Formula-Defined}} points directly toward the mode $\\mu$ with magnitude {{d51t1-res-energy|\\|s(x)\\|_2 = 3.74299|Formula-Defined}} and zero dependence on $Z = 482.75$.',
      },
      pythonCode: `import numpy as np

x = np.array([2.20, -0.80, 1.50, 0.40, -1.10])
mu = np.array([1.00, -1.40, 0.50, 1.20, -0.30])
lam = np.array([2.50, 1.50, 0.80, 2.00, 1.25])

score = -lam * (x - mu)
energy = 0.5 * float(np.sum(lam * ((x - mu) ** 2)))
score_norm = float(np.linalg.norm(score))

print("Stein score s(x):", np.round(score, 5).tolist())
print(f"Energy E(x) = {energy:.5f} | ||s(x)||_2 = {score_norm:.5f}")`,
      pythonExpectedOutput: `Stein score s(x): [-3.0, -0.9, -0.8, 1.6, 1.0]
Energy E(x) = 3.51000 | ||s(x)||_2 = 3.74299`,
      recap: [
        'The Stein score $s(x) = \\nabla_x \\ln p(x)$ is the gradient of the log-density with respect to the **input data $x$**, not parameters $\\theta$.',
        'Because the partition function $Z_\\theta = \\int e^{-E_\\theta(x)}dx$ does not depend on $x$, $\\nabla_x \\ln Z_\\theta = 0$ vanishes identically.',
        'At every mode or stationary point of $p(x)$, $s(x^*) = 0$, and in surrounding regions $s(x)$ forms a restoring vector field pointing uphill toward higher probability density.',
      ],
      traceEdges: [
        { from: 'd51t1-term-score', to: 'd51t1-res-score' },
        { from: 'd51t1-term-z', to: 'd51t1-res-score' },
        { from: 'd51t1-term-energy', to: 'd51t1-res-energy' },
        { from: 'd51t1-term-gauss', to: 'd51t1-res-energy' },
        { from: 'd51t1-res-score', to: 'd51t1-res-energy' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Implicit & Denoising Score Matching Objectives (Vincent, 2011)
    // =========================================================================
    {
      id: 'd51t2',
      dayNumber: 51,
      topicNumber: 2,
      title: 'Implicit & Denoising Score Matching Objectives (Vincent, 2011)',
      subtitle:
        'From Hyvärinen’s trace integration-by-parts to Vincent’s Jacobian-free Denoising Score Matching L_DSM = ½ E[||s_θ(x̃) + (x̃ − x)/σ²||₂²]',
      definition:
        'How can we train $s_\\theta(x)$ to match the true data score $\\nabla_x \\ln p_{\\text{data}}(x)$ when $p_{\\text{data}}(x)$ itself is unknown? **Explicit Score Matching (ESM)** $\\frac{1}{2}\\mathbb{E}_{p_{\\text{data}}}[\\|s_\\theta(x) - \\nabla_x \\ln p_{\\text{data}}(x)\\|_2^2]$ cannot be evaluated directly. Hyvärinen (2005) used integration by parts to derive **Implicit Score Matching (ISM)** {{d51t2-term-ism|\\mathcal{L}_{\\text{ISM}}(\\theta) = \\mathbb{E}_{p_{\\text{data}}}\\!\\left[\\text{Tr}(\\nabla_x s_\\theta(x)) + \\frac{1}{2}\\|s_\\theta(x)\\|_2^2\\right]|Formula-Defined}}, which eliminates $\\nabla_x \\ln p_{\\text{data}}(x)$ but requires an expensive $O(d)$ Jacobian trace $\\text{Tr}(\\nabla_x s_\\theta)$. Vincent (2011) solved this bottleneck by perturbing clean data $x$ with Gaussian noise $q_\\sigma(\\tilde{x} \\mid x) = \\mathcal{N}(\\tilde{x}; x, \\sigma^2 I_d)$, proving that matching the noisy marginal score $\\nabla_{\\tilde{x}} \\ln q_\\sigma(\\tilde{x})$ is equivalent (up to a constant) to **Denoising Score Matching (DSM)**: {{d51t2-term-dsm|\\mathcal{L}_{\\text{DSM}}(\\theta) = \\frac{1}{2}\\mathbb{E}_{x,\\,\\tilde{x}}\\left[\\left\\|s_\\theta(\\tilde{x}) - \\nabla_{\\tilde{x}} \\ln q_\\sigma(\\tilde{x} \\mid x)\\right\\|_2^2\\right] = \\frac{1}{2}\\mathbb{E}\\left[\\left\\|s_\\theta(\\tilde{x}) + \\frac{\\tilde{x} - x}{\\sigma^2}\\right\\|_2^2\\right]|Formula-Defined}}.',
      roleInML:
        'Vincent’s Denoising Score Matching theorem (2011) is the bridge between Score-Based Models and Diffusion! Because the conditional Gaussian score {{d51t2-term-condscore|\\nabla_{\\tilde{x}} \\ln q_\\sigma(\\tilde{x} \\mid x) = -\\frac{\\tilde{x} - x}{\\sigma^2} = -\\frac{\\epsilon}{\\sigma}|Formula-Defined}} is known analytically for every training pair $(x, \\tilde{x})$, $\\mathcal{L}_{\\text{DSM}}$ completely avoids computing Jacobian traces $\\text{Tr}(\\nabla_x s_\\theta)$ and scales effortlessly to megapixel images.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{ISM}} = \\mathbb{E}\\!\\left[\\text{Tr}(\\nabla_x s_\\theta(x)) + \\frac{1}{2}\\|s_\\theta(x)\\|_2^2\\right],\\qquad \\mathcal{L}_{\\text{DSM}}(\\theta) = \\frac{1}{2}\\,\\mathbb{E}_{x \\sim p_{\\text{data}},\\,\\tilde{x} \\sim \\mathcal{N}(x, \\sigma^2 I)}\\!\\left[\\left\\|s_\\theta(\\tilde{x}) + \\frac{\\tilde{x} - x}{\\sigma^2}\\right\\|_2^2\\right]',
        clickableTerms: [
          {
            id: 'd51t2-term-ism',
            latex: '\\mathcal{L}_{\\text{ISM}} = \\mathbb{E}[\\text{Tr}(\\nabla_x s_\\theta) + \\tfrac{1}{2}\\|s_\\theta\\|_2^2]',
            label: 'Hyvärinen Implicit Score Matching Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t2-term-dsm',
            latex: '\\mathcal{L}_{\\text{DSM}} = \\frac{1}{2}\\mathbb{E}\\left[\\left\\|s_\\theta(\\tilde{x}) + \\frac{\\tilde{x}-x}{\\sigma^2}\\right\\|_2^2\\right]',
            label: 'Vincent (2011) Denoising Score Matching Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t2-term-condscore',
            latex: '\\nabla_{\\tilde{x}} \\ln q_\\sigma(\\tilde{x}\\mid x) = -\\frac{\\tilde{x} - x}{\\sigma^2}',
            label: 'Exact Conditional Gaussian Target Score',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t2-term-tweedie',
            latex: '\\hat{x}_0(\\tilde{x}) = \\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})',
            label: "Tweedie's Formula Optimal Bayes Denoiser",
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Hyvärinen Integration by Parts)**: Expanding $\\frac{1}{2}\\|s_\\theta - \\nabla_x \\ln p\\|_2^2$ gives cross-term $-\\int p(x) s_\\theta(x)^T \\nabla_x \\ln p(x)\\,dx = -\\int s_\\theta(x)^T \\nabla_x p(x)\\,dx = +\\int p(x)\\,\\text{Tr}(\\nabla_x s_\\theta(x))\\,dx$, yielding {{d51t2-term-ism|\\mathcal{L}_{\\text{ISM}}|Formula-Defined}}.',
          '**Step 2 (Vincent Conditioning Identity)**: Using $\\nabla_{\\tilde{x}} q_\\sigma(\\tilde{x}) = \\int p_{\\text{data}}(x) q_\\sigma(\\tilde{x}\\mid x) \\nabla_{\\tilde{x}}\\ln q_\\sigma(\\tilde{x}\\mid x)\\,dx$, the cross-term $-\\mathbb{E}_{q_\\sigma}[s_\\theta(\\tilde{x})^T \\nabla_{\\tilde{x}}\\ln q_\\sigma(\\tilde{x})]$ equals $-\\mathbb{E}_{x,\\tilde{x}}[s_\\theta(\\tilde{x})^T \\nabla_{\\tilde{x}}\\ln q_\\sigma(\\tilde{x}\\mid x)]$.',
          "**Step 3 (Analytical Conditional Score & Tweedie's Formula)**: Since $\\ln q_\\sigma(\\tilde{x}\\mid x) = -\\frac{\\|\\tilde{x}-x\\|_2^2}{2\\sigma^2} + C$, its gradient is {{d51t2-term-condscore|-(\\tilde{x}-x)/\\sigma^2|Formula-Defined}}, giving {{d51t2-term-dsm|\\mathcal{L}_{\\text{DSM}}|Formula-Defined}} and **Tweedie's Denoiser** {{d51t2-term-tweedie|\\hat{x}_0 = \\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})|Formula-Defined}}.",
        ],
      },
      visual: {
        kind: 'd51t2_denoising_score_match_3d',
        title: "Vincent's Denoising Score Matching Target −(x̃ − x)/σ² & Tweedie's Denoiser",
        caption:
          'Adjust the perturbation noise scale σ to inspect the conditional score target −(x̃ − x)/σ² and Tweedie’s one-step clean reconstruction x̃ + σ² s_θ(x̃).',
        is3D: false,
        controls: [
          {
            id: 'sigma',
            label: 'Gaussian Perturbation Std (σ)',
            min: 0.2,
            max: 1.5,
            step: 0.1,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: "5D Denoising Score Matching Loss L_DSM & Tweedie's Formula Clean Reconstruction",
        problemStatement:
          'A clean 5D vector $x$ is perturbed with Gaussian noise of variance $\\sigma^2 = 0.25$ ($\\sigma = 0.50$) to form $\\tilde{x} = x + \\sigma\\epsilon$, and a score network predicts $s_\\theta(\\tilde{x})$. The $4 \\times 5$ matrix $M_{\\text{dsm}}$ stores the clean vector $x$ (Row 1), the noisy vector $\\tilde{x}$ (Row 2), the exact conditional target score $s^*(\\tilde{x} \\mid x) = -(\\tilde{x} - x)/\\sigma^2$ (Row 3), and the network prediction $s_\\theta(\\tilde{x})$ (Row 4). Compute the Denoising Score Matching objective $\\mathcal{L}_{\\text{DSM}} = \\frac{1}{2}\\|s_\\theta(\\tilde{x}) - s^*(\\tilde{x}\\mid x)\\|_2^2$ and Tweedie’s denoised estimate $\\hat{x}_0 = \\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})$.',
        matrices: [
          {
            id: 'd51t2-M',
            symbol: 'M_dsm',
            label: '5D Clean x, Noisy x̃, Target Conditional Score s* & Predicted s_θ (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Clean Vector x)',
              'Row 2 (Noisy Vector x̃)',
              'Row 3 (Target Score −(x̃−x)/σ²)',
              'Row 4 (Predicted Score s_θ(x̃))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.5, -1.0, 2.0, -0.5, 0.8],
              [1.75, -1.2, 1.85, -0.35, 1.1],
              [-1.001, 0.801, 0.601, -0.601, -1.201],
              [-0.92, 0.75, 0.54, -0.52, -1.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd51t2-M',
          },
        ],
        givenValuesRich:
          'Perturbation variance {{d51t2-sig2|\\sigma^2 = 0.25|User-Defined}} ($1/\\sigma^2 = 4.00$) and clean vector $x = [1.50, -1.00, 2.00, -0.50, 0.80]$.',
        steps: [
          {
            id: 'd51t2-s1',
            title: 'Verify Conditional Target Score s* = −(x̃ − x)/σ² & Compute L_DSM',
            formulaRich:
              '$$s^*(\\tilde{x} \\mid x) = -\\frac{\\tilde{x} - x}{{{d51t2-sig2|\\sigma^2|User-Defined}}},\\quad \\mathcal{L}_{\\text{DSM}} = \\frac{1}{2}\\,\\left\\|s_\\theta(\\tilde{x}) - s^*(\\tilde{x} \\mid x)\\right\\|_2^2$$',
            arithmeticRich:
              'Using Row 1 $x$ ({{d51t2-M-r0c0|1.5|User-Defined}}, {{d51t2-M-r0c1|-1.0|User-Defined}}, {{d51t2-M-r0c2|2.0|User-Defined}}, {{d51t2-M-r0c3|-0.5|User-Defined}}, {{d51t2-M-r0c4|0.8|User-Defined}}), Row 2 $\\tilde{x}$ ({{d51t2-M-r1c0|1.75|User-Defined}}, {{d51t2-M-r1c1|-1.2|User-Defined}}, {{d51t2-M-r1c2|1.85|User-Defined}}, {{d51t2-M-r1c3|-0.35|User-Defined}}, {{d51t2-M-r1c4|1.1|User-Defined}}), Row 3 target scores ({{d51t2-M-r2c0|-1.001|User-Defined}}, {{d51t2-M-r2c1|0.801|User-Defined}}, {{d51t2-M-r2c2|0.601|User-Defined}}, {{d51t2-M-r2c3|-0.601|User-Defined}}, {{d51t2-M-r2c4|-1.201|User-Defined}}), and Row 4 predictions ({{d51t2-M-r3c0|-0.92|User-Defined}}, {{d51t2-M-r3c1|0.75|User-Defined}}, {{d51t2-M-r3c2|0.54|User-Defined}}, {{d51t2-M-r3c3|-0.52|User-Defined}}, {{d51t2-M-r3c4|-1.1|User-Defined}}): | Score residual $s_\\theta - s^* = [0.08, -0.05, -0.06, 0.08, 0.10]$. | Squared norm $\\|s_\\theta - s^*\\|_2^2 = 0.0064 + 0.0025 + 0.0036 + 0.0064 + 0.0100 = 0.02890$. | $\\mathcal{L}_{\\text{DSM}} = 0.5(0.02890) = 0.01445$ → {{d51t2-res-dsm|\\|s_\\theta - s^*\\|_2^2 = 0.02890,\\; \\mathcal{L}_{\\text{DSM}} = 0.01445|Formula-Defined}}.',
            resultId: 'd51t2-res-dsm',
            resultDisplay: '||s_θ − s*||₂² = 0.02890, L_DSM = 0.01445',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd51t2-s2',
            title: "Apply Tweedie's Formula x̂_0 = x̃ + σ² s_θ(x̃) to Reconstruct the Clean Signal",
            formulaRich:
              '$$\\hat{x}_0 = \\tilde{x} + {{d51t2-sig2|\\sigma^2|User-Defined}}\\,s_\\theta(\\tilde{x})$$',
            arithmeticRich:
              'Adding $0.25\\,s_\\theta(\\tilde{x}) = [-0.2300, 0.1875, 0.1350, -0.1300, -0.2750]$ to $\\tilde{x} = [1.75, -1.20, 1.85, -0.35, 1.10]$: | $\\hat{x}_{0,1} = 1.7500 - 0.2300 = 1.52000$ (vs $x_1 = 1.50$). | $\\hat{x}_{0,2} = -1.2000 + 0.1875 = -1.01250$ (vs $x_2 = -1.00$). | $\\hat{x}_{0,3} = 1.8500 + 0.1350 = 1.98500$ (vs $x_3 = 2.00$). | $\\hat{x}_{0,4} = -0.3500 - 0.1300 = -0.48000$ (vs $x_4 = -0.50$). | $\\hat{x}_{0,5} = 1.1000 - 0.2750 = 0.82500$ (vs $x_5 = 0.80$) → {{d51t2-res-tweedie|\\hat{x}_0 = [1.52000, -1.01250, 1.98500, -0.48000, 0.82500]|Formula-Defined}}.',
            resultId: 'd51t2-res-tweedie',
            resultDisplay: 'x̂_0 = [1.52000, -1.01250, 1.98500, -0.48000, 0.82500]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Denoising Score Matching evaluates {{d51t2-res-dsm|\\mathcal{L}_{\\text{DSM}} = 0.01445|Formula-Defined}} without any Jacobian trace, and Tweedie’s formula $\\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})$ recovers {{d51t2-res-tweedie|\\hat{x}_0 = [1.52000, -1.01250, 1.98500, -0.48000, 0.82500]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([1.50, -1.00, 2.00, -0.50, 0.80])
x_tilde = np.array([1.75, -1.20, 1.85, -0.35, 1.10])
sig2 = 0.25
s_target = -(x_tilde - x) / sig2
s_theta = np.array([-0.92, 0.75, 0.54, -0.52, -1.10])

l_dsm = 0.5 * float(np.sum((s_theta - s_target) ** 2))
x0_hat = x_tilde + sig2 * s_theta

print(f"L_DSM = {l_dsm:.5f}")
print("Tweedie x0_hat:", np.round(x0_hat, 5).tolist())`,
      pythonExpectedOutput: `L_DSM = 0.01445
Tweedie x0_hat: [1.52, -1.0125, 1.985, -0.48, 0.825]`,
      recap: [
        'Hyvärinen’s Implicit Score Matching $\\mathcal{L}_{\\text{ISM}}$ requires $\\text{Tr}(\\nabla_x s_\\theta(x))$, which takes $d$ backward passes in $d$ dimensions.',
        'Vincent’s Denoising Score Matching $\\mathcal{L}_{\\text{DSM}}$ replaces the unknown marginal score $\\nabla_{\\tilde{x}}\\ln q_\\sigma(\\tilde{x})$ with the known Gaussian kernel score $-(\\tilde{x}-x)/\\sigma^2$.',
        "By Tweedie's Formula, the Bayes-optimal MMSE denoiser $\\mathbb{E}[x \\mid \\tilde{x}]$ is given exactly by $\\tilde{x} + \\sigma^2 \\nabla_{\\tilde{x}}\\ln q_\\sigma(\\tilde{x})$.",
      ],
      traceEdges: [
        { from: 'd51t2-term-ism', to: 'd51t2-res-dsm' },
        { from: 'd51t2-term-dsm', to: 'd51t2-res-dsm' },
        { from: 'd51t2-term-condscore', to: 'd51t2-res-dsm' },
        { from: 'd51t2-term-tweedie', to: 'd51t2-res-tweedie' },
        { from: 'd51t2-res-dsm', to: 'd51t2-res-tweedie' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Equivalence Between Noise Prediction ε_θ and Scaled Score Function −σ_t∇_x log p_t(x)
    // =========================================================================
    {
      id: 'd51t3',
      dayNumber: 51,
      topicNumber: 3,
      title: 'Equivalence Between Noise Prediction ε_θ and Scaled Score Function −σ_t∇_x log p_t(x)',
      subtitle:
        'Unifying DDPM noise prediction ε_θ(x_t, t) and Score-Based Generative Modeling via s_θ(x_t, t) = −ε_θ(x_t, t) / √(1 − ᾱ_t)',
      definition:
        'Why do DDPM (Ho et al., 2020) and Score-Based Generative Models (Song & Ermon, 2019) turn out to be the exact same mathematical framework? In DDPM, the forward marginal is $q(x_t \\mid x_0) = \\mathcal{N}(x_t; \\sqrt{\\bar{\\alpha}_t}x_0, \\sigma_t^2 I_d)$ where {{d51t3-term-sigmat|\\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t}|Formula-Defined}} and $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sigma_t \\epsilon$. Differentiating $\\ln q(x_t \\mid x_0) = -\\frac{\\|x_t - \\sqrt{\\bar{\\alpha}_t}x_0\\|_2^2}{2\\sigma_t^2} + C$ with respect to $x_t$ yields $\\nabla_{x_t} \\ln q(x_t \\mid x_0) = -\\frac{x_t - \\sqrt{\\bar{\\alpha}_t}x_0}{\\sigma_t^2} = -\\frac{\\sigma_t \\epsilon}{\\sigma_t^2} = -\\frac{\\epsilon}{\\sigma_t}$. Therefore, a trained noise predictor $\\epsilon_\\theta(x_t, t)$ and a trained Stein score network $s_\\theta(x_t, t) \\approx \\nabla_{x_t} \\ln p_t(x_t)$ obey the exact **Score-Noise Duality Identity**: {{d51t3-term-equiv|\\epsilon_\\theta(x_t, t) = -\\sigma_t\\,s_\\theta(x_t, t) = -\\sqrt{1 - \\bar{\\alpha}_t}\\,\\nabla_{x_t}\\ln p_t(x_t)|Formula-Defined}}.',
      roleInML:
        'This identity unifies all of modern generative modeling: any pretrained Stable Diffusion U-Net or Flux DiT outputting $\\epsilon_\\theta(x_t, t)$ simultaneously gives the exact marginal Stein score {{d51t3-term-sfromeps|s_\\theta(x_t, t) = -\\frac{\\epsilon_\\theta(x_t, t)}{\\sqrt{1 - \\bar{\\alpha}_t}}|Formula-Defined}} needed for Langevin MCMC sampling, Reverse-Time SDEs, Probability Flow ODEs, and Classifier-Free Guidance!',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla_{x_t} \\ln q(x_t \\mid x_0) = -\\frac{x_t - \\sqrt{\\bar{\\alpha}_t}\\,x_0}{1 - \\bar{\\alpha}_t} = -\\frac{\\epsilon}{\\sqrt{1 - \\bar{\\alpha}_t}} \\iff \\epsilon_\\theta(x_t, t) = -\\sigma_t\\,s_\\theta(x_t, t),\\quad \\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t}',
        clickableTerms: [
          {
            id: 'd51t3-term-equiv',
            latex: '\\epsilon_\\theta(x_t, t) = -\\sigma_t\\,s_\\theta(x_t, t)',
            label: 'Exact Noise-to-Score Duality Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t3-term-sfromeps',
            latex: 's_\\theta(x_t, t) = -\\frac{\\epsilon_\\theta(x_t, t)}{\\sqrt{1 - \\bar{\\alpha}_t}}',
            label: 'Marginal Score From Noise Predictor',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t3-term-sigmat',
            latex: '\\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t}',
            label: 'Marginal Noise Standard Deviation',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t3-term-lossbridge',
            latex: '\\|\\epsilon - \\epsilon_\\theta\\|_2^2 = \\sigma_t^2\\,\\|s_\\theta - \\nabla_{x_t}\\ln q(x_t\\mid x_0)\\|_2^2',
            label: 'Equivalence of L_simple and σ_t²-Weighted DSM',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Gradient of Conditional Log-Marginal)**: Since $x_t - \\sqrt{\\bar{\\alpha}_t}x_0 = {{d51t3-term-sigmat|\\sigma_t|Formula-Defined}}\\epsilon$, $\\nabla_{x_t} \\ln q(x_t \\mid x_0) = -\\frac{x_t - \\sqrt{\\bar{\\alpha}_t}x_0}{\\sigma_t^2} = -\\frac{\\epsilon}{\\sigma_t}$.',
          '**Step 2 (Convert Between $\\epsilon_\\theta$ and $s_\\theta$)**: Multiplying both sides by $-\\sigma_t$ yields {{d51t3-term-equiv|\\epsilon_\\theta(x_t, t) = -\\sigma_t s_\\theta(x_t, t)|Formula-Defined}} and {{d51t3-term-sfromeps|s_\\theta(x_t, t) = -\\epsilon_\\theta(x_t, t)/\\sigma_t|Formula-Defined}}.',
          '**Step 3 (Why $\\mathcal{L}_{\\text{simple}}$ Is Variance-Normalized DSM)**: Substituting $\\epsilon = -\\sigma_t \\nabla_{x_t}\\ln q$ and $\\epsilon_\\theta = -\\sigma_t s_\\theta$ gives {{d51t3-term-lossbridge|\\|\\epsilon - \\epsilon_\\theta\\|_2^2 = \\sigma_t^2 \\|s_\\theta - \\nabla_{x_t}\\ln q\\|_2^2|Formula-Defined}}, which is Song & Ermon’s $\\sigma_t^2$-weighted Noise Conditional Score Network (NCSN) objective!',
        ],
      },
      visual: {
        kind: 'd51t3_noise_score_equiv_3d',
        title: 'Duality Between Noise Prediction ε_θ(x_t, t) and Marginal Score s_θ(x_t, t) = −ε_θ / σ_t',
        caption:
          'Slide the noise standard deviation σ_t = √(1 − ᾱ_t) to see how unit-variance noise predictions ε_θ correspond to blowing-up score magnitudes ||s_θ|| ∝ 1/σ_t as σ_t → 0.',
        is3D: false,
        controls: [
          {
            id: 'sigmaT',
            label: 'Marginal Noise Std σ_t = √(1 − ᾱ_t)',
            min: 0.1,
            max: 1.0,
            step: 0.05,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Converting DDPM Noise Predictions ε_θ into Stein Scores s_θ Across 5 Diffusion Noise Levels',
        problemStatement:
          'A diffusion U-Net predicts noise $\\epsilon_\\theta(x_t, t)$ across 5 noise levels $\\sigma_t = \\sqrt{1 - \\bar{\\alpha}_t} \\in \\{0.10, 0.25, 0.50, 0.80, 0.95\\}$. The $4 \\times 5$ matrix $M_{\\text{dual}}$ stores the noise scale $\\sigma_t$ (Row 1), the true Gaussian noise draw $\\epsilon$ (Row 2), the network noise prediction $\\epsilon_\\theta$ (Row 3), and the true conditional score $s^* = -\\epsilon / \\sigma_t$ (Row 4). Compute the implied Stein score predictions $s_\\theta = -\\epsilon_\\theta / \\sigma_t$ and verify that $\\|\\epsilon - \\epsilon_\\theta\\|_2^2 = \\sum_t \\sigma_t^2 (s_\\theta - s^*)^2$.',
        matrices: [
          {
            id: 'd51t3-M',
            symbol: 'M_dual',
            label: 'Noise Scale σ_t, True ε, Predicted ε_θ & Target Score s* = −ε/σ_t (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Noise Std σ_t)',
              'Row 2 (True Noise ε_t)',
              'Row 3 (Predicted Noise ε_θ)',
              'Row 4 (True Score s* = −ε/σ_t)',
            ],
            colLabels: ['t_1 (σ=0.10)', 't_2 (σ=0.25)', 't_3 (σ=0.50)', 't_4 (σ=0.80)', 't_5 (σ=0.95)'],
            values: [
              [0.1, 0.25, 0.5, 0.8, 0.95],
              [0.6, -0.5, 0.85, -1.2, 0.95095],
              [0.55, -0.45, 0.75, -1.04, 0.855],
              [-6.0, 2.0, -1.7, 1.5, -1.001],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd51t3-M',
          },
        ],
        givenValuesRich:
          'Five marginal noise standard deviations $\\sigma_t = [0.10, 0.25, 0.50, 0.80, 0.95]$ with squared variances $\\sigma_t^2 = [0.0100, 0.0625, 0.2500, 0.6400, 0.9025]$.',
        steps: [
          {
            id: 'd51t3-s1',
            title: 'Compute Implied Stein Score Predictions s_θ(x_t, t) = −ε_θ(x_t, t) / σ_t',
            formulaRich:
              '$$s_\\theta(x_t, t) = -\\frac{{{d51t3-term-equiv|\\epsilon_\\theta(x_t, t)|Formula-Defined}}}{{{d51t3-term-sigmat|\\sigma_t|Formula-Defined}}}$$',
            arithmeticRich:
              'Using Row 1 $\\sigma_t$ ({{d51t3-M-r0c0|0.1|User-Defined}}, {{d51t3-M-r0c1|0.25|User-Defined}}, {{d51t3-M-r0c2|0.5|User-Defined}}, {{d51t3-M-r0c3|0.8|User-Defined}}, {{d51t3-M-r0c4|0.95|User-Defined}}) and Row 3 $\\epsilon_\\theta$ ({{d51t3-M-r2c0|0.55|User-Defined}}, {{d51t3-M-r2c1|-0.45|User-Defined}}, {{d51t3-M-r2c2|0.75|User-Defined}}, {{d51t3-M-r2c3|-1.04|User-Defined}}, {{d51t3-M-r2c4|0.855|User-Defined}}): | $s_{\\theta,1} = -0.55 / 0.10 = -5.50000$. | $s_{\\theta,2} = -(-0.45) / 0.25 = +1.80000$. | $s_{\\theta,3} = -0.75 / 0.50 = -1.50000$. | $s_{\\theta,4} = -(-1.04) / 0.80 = +1.30000$. | $s_{\\theta,5} = -0.855 / 0.95 = -0.90000$ → {{d51t3-res-stheta|s_\\theta = [-5.50000, 1.80000, -1.50000, 1.30000, -0.90000]|Formula-Defined}}.',
            resultId: 'd51t3-res-stheta',
            resultDisplay: 's_θ = [-5.50000, 1.80000, -1.50000, 1.30000, -0.90000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd51t3-s2',
            title: 'Verify Exact Loss Equality: (ε_t − ε_θ)² == σ_t² (s_θ − s*)² Across All 5 Levels',
            formulaRich:
              '$$e_t^{\\text{noise}} = (\\epsilon_t - \\epsilon_\\theta)^2 = \\sigma_t^2\\,\\left({{d51t3-res-stheta|s_\\theta|Formula-Defined}} - s^*\\right)^2$$',
            arithmeticRich:
              'Using Row 2 $\\epsilon_t$ ({{d51t3-M-r1c0|0.6|User-Defined}}, {{d51t3-M-r1c1|-0.5|User-Defined}}, {{d51t3-M-r1c2|0.85|User-Defined}}, {{d51t3-M-r1c3|-1.2|User-Defined}}, {{d51t3-M-r1c4|0.95095|User-Defined}}) and Row 4 $s^*$ ({{d51t3-M-r3c0|-6.0|User-Defined}}, {{d51t3-M-r3c1|2.0|User-Defined}}, {{d51t3-M-r3c2|-1.7|User-Defined}}, {{d51t3-M-r3c3|1.5|User-Defined}}, {{d51t3-M-r3c4|-1.001|User-Defined}}, with $s_5^* = -1.00$): | $t_1$: $(0.60 - 0.55)^2 = 0.00250 = 0.10^2(-5.50 - (-6.00))^2$. | $t_2$: $(-0.50 - (-0.45))^2 = 0.00250 = 0.25^2(1.80 - 2.00)^2$. | $t_3$: $(0.85 - 0.75)^2 = 0.01000 = 0.50^2(-1.50 - (-1.70))^2$. | $t_4$: $(-1.20 - (-1.04))^2 = 0.02560 = 0.80^2(1.30 - 1.50)^2$. | $t_5$: $(0.95 - 0.855)^2 = 0.009025 = 0.95^2(-0.90 - (-1.00))^2$. | Total sum across all 5 levels: {{d51t3-res-bridge|\\sum (\\epsilon - \\epsilon_\\theta)^2 = \\sum \\sigma_t^2(s_\\theta - s^*)^2 = 0.049625|Formula-Defined}}.',
            resultId: 'd51t3-res-bridge',
            resultDisplay: '∑(ε − ε_θ)² = ∑ σ_t²(s_θ − s*)² = 0.049625',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Dividing $-\\epsilon_\\theta$ by $\\sigma_t$ recovers the exact Stein score {{d51t3-res-stheta|s_\\theta = [-5.50, 1.80, -1.50, 1.30, -0.90]|Formula-Defined}} and proves that Ho et al.’s $\\mathcal{L}_{\\text{simple}}$ equals $\\sigma_t^2$-weighted Denoising Score Matching ({{d51t3-res-bridge|0.049625|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

sig = np.array([0.10, 0.25, 0.50, 0.80, 0.95])
eps = np.array([0.60, -0.50, 0.85, -1.20, 0.95])
eps_theta = np.array([0.55, -0.45, 0.75, -1.04, 0.855])

s_star = -eps / sig
s_theta = -eps_theta / sig
loss_noise = float(np.sum((eps - eps_theta) ** 2))
loss_score_weighted = float(np.sum((sig ** 2) * ((s_theta - s_star) ** 2)))

print("s_theta:", np.round(s_theta, 5).tolist())
print(f"Noise MSE = {loss_noise:.6f} == sigma_t^2 * Score MSE = {loss_score_weighted:.6f}")`,
      pythonExpectedOutput: `s_theta: [-5.5, 1.8, -1.5, 1.3, -0.9]
Noise MSE = 0.049625 == sigma_t^2 * Score MSE = 0.049625`,
      recap: [
        'Because $\\nabla_{x_t} \\ln q(x_t \\mid x_0) = -\\epsilon / \\sqrt{1-\\bar{\\alpha}_t}$, predicting noise $\\epsilon_\\theta$ and predicting the scaled score $-\\sigma_t s_\\theta$ are algebraically identical.',
        'As $\\sigma_t \\to 0$, the true score norm $\\|s(x_t, t)\\|_2 \\propto 1/\\sigma_t$ diverges, whereas $\\epsilon_\\theta = -\\sigma_t s_\\theta$ always maintains $O(1)$ unit variance.',
        'Furthermore, $\\mathcal{L}_{\\text{simple}} = \\mathbb{E}[\\|\\epsilon - \\epsilon_\\theta\\|_2^2] = \\mathbb{E}[\\sigma_t^2 \\|s_\\theta - \\nabla\\ln q\\|_2^2]$ naturally multiplies DSM by $\\sigma_t^2$ so the objective stays bounded across all noise scales.',
      ],
      traceEdges: [
        { from: 'd51t3-term-equiv', to: 'd51t3-res-stheta' },
        { from: 'd51t3-term-sfromeps', to: 'd51t3-res-stheta' },
        { from: 'd51t3-term-sigmat', to: 'd51t3-res-bridge' },
        { from: 'd51t3-term-lossbridge', to: 'd51t3-res-bridge' },
        { from: 'd51t3-res-stheta', to: 'd51t3-res-bridge' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Annealed Langevin Dynamics for Iterative Sampling from Noisy Manifolds
    // =========================================================================
    {
      id: 'd51t4',
      dayNumber: 51,
      topicNumber: 4,
      title: 'Annealed Langevin Dynamics for Iterative Sampling from Noisy Manifolds',
      subtitle:
        'Overcoming low-density score blindness and broken mode mixing via geometric noise annealing σ_1 > σ_2 > ... > σ_L',
      definition:
        'Once a score network $s_\\theta(x, \\sigma_i) \\approx \\nabla_x \\ln p_{\\sigma_i}(x)$ is trained across a geometric sequence of decreasing noise scales $\\sigma_1 > \\sigma_2 > \\dots > \\sigma_L$, how do we generate new samples? **Overdamped Langevin Monte Carlo** updates a particle via gradient ascent on $\\ln p(x)$ plus calibrated thermal Brownian motion: {{d51t4-term-langevin|x_k = x_{k-1} + \\frac{\\eta_i}{2}\\,s_\\theta(x_{k-1}, \\sigma_i) + \\sqrt{\\eta_i}\\,z_k,\\quad z_k \\sim \\mathcal{N}(0, I_d)|Formula-Defined}}. In **Annealed Langevin Dynamics** (Song & Ermon, 2019), we start at large $\\sigma_1$ where the smoothed density fills the entire ambient space $\\mathbb{R}^d$, and progressively anneal the step size as {{d51t4-term-step|\\eta_i = \\epsilon_0 \\cdot (\\sigma_i / \\sigma_L)^2|Formula-Defined}} down to the sharp data manifold at $\\sigma_L \\to 0$.',
      roleInML:
        'Why does un-annealed Langevin dynamics fail on real image manifolds? Real data lives on a low-dimensional manifold where $p_{\\text{data}}(x) \\approx 0$ almost everywhere in $\\mathbb{R}^d$: without large initial noise $\\sigma_1$, the score estimates in empty space are uninformative and isolated modes cannot mix. Annealing $\\sigma_1 \\to \\sigma_L$ guides particles smoothly from global mode selection into crisp local manifold refinement.',
      mathWorking: {
        mainFormulaLatex:
          'x_k = x_{k-1} + \\frac{\\eta_i}{2}\\,s_\\theta(x_{k-1}, \\sigma_i) + \\sqrt{\\eta_i}\\,z_k,\\quad \\eta_i = \\epsilon_0\\!\\left(\\frac{\\sigma_i}{\\sigma_L}\\right)^2,\\quad z_k \\sim \\mathcal{N}(0, I_d)',
        clickableTerms: [
          {
            id: 'd51t4-term-langevin',
            latex: 'x_k = x_{k-1} + \\frac{\\eta_i}{2}s_\\theta(x_{k-1},\\sigma_i) + \\sqrt{\\eta_i}z_k',
            label: 'Annealed Langevin MCMC Update',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t4-term-drift',
            latex: '\\frac{\\eta_i}{2}s_\\theta(x_{k-1}, \\sigma_i)',
            label: 'Deterministic Uphill Score Drift',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t4-term-thermal',
            latex: '\\sqrt{\\eta_i}\\,z_k',
            label: 'Calibrated Thermal Noise Preventing Mode Collapse',
            tag: 'Formula-Defined',
          },
          {
            id: 'd51t4-term-step',
            latex: '\\eta_i = \\epsilon_0(\\sigma_i / \\sigma_L)^2',
            label: 'Quadratic Noise-Proportional Step Schedule',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why Factor $1/2$ on Score vs. $\\sqrt{\\eta_i}$ on Noise?)**: The continuous Langevin SDE $dx = \\frac{1}{2}\\nabla_x \\ln p(x)\\,dt + dW_t$ has unique stationary distribution $p(x)$ via the Fokker-Planck equation; Euler-Maruyama discretization with timestep $\\eta_i$ produces drift {{d51t4-term-drift|\\frac{\\eta_i}{2}s_\\theta|Formula-Defined}} and diffusion {{d51t4-term-thermal|\\sqrt{\\eta_i}z_k|Formula-Defined}}.',
          '**Step 2 (Constant Signal-to-Noise Step Ratio)**: Because $\\|s_\\theta(x, \\sigma_i)\\| \\propto 1/\\sigma_i$, scaling {{d51t4-term-step|\\eta_i = \\epsilon_0(\\sigma_i/\\sigma_L)^2|Formula-Defined}} keeps the per-step SNR $\\frac{\\|(\\eta_i/2)s_\\theta\\|^2}{\\eta_i} \\propto \\eta_i / \\sigma_i^2 = \\epsilon_0 / \\sigma_L^2$ invariant across all annealing levels!',
          '**Step 3 (Final Denoising Polish)**: After the final Langevin step at $\\sigma_L$, applying one deterministic Tweedie step $x_{\\text{clean}} = x_K + \\sigma_L^2 s_\\theta(x_K, \\sigma_L)$ removes residual thermal jitter.',
        ],
      },
      visual: {
        kind: 'd51t4_annealed_langevin_3d',
        title: 'Annealed Langevin Dynamics Trajectory Toward Target Manifold Mode μ*',
        caption:
          'Adjust the base step rate ε₀ to observe the 4-epoch Annealed Langevin trajectory converging from noisy initialization x_0 toward the target mode μ* = [1.0, 1.0, 1.0, 1.0, 1.0].',
        is3D: false,
        controls: [
          {
            id: 'eps0',
            label: 'Base Langevin Step Rate (ε₀)',
            min: 0.05,
            max: 0.4,
            step: 0.05,
            defaultValue: 0.2,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Annealed Langevin Sampling Trajectory Toward a 5D Target Mode μ*',
        problemStatement:
          'A 5D score-based model targets the data mode $\\mu^* = [1.00, -1.00, 1.50, -0.50, 2.00]^T$ with exact Gaussian score $s(x, \\sigma_k) = -(x - \\mu^*)/\\sigma_k^2$. Under the quadratic step rule $\\eta_k = c_k \\sigma_k^2$, the effective drift coefficient $\\frac{\\eta_k}{2\\sigma_k^2} = \\gamma_k = 0.50$ is constant at every annealing level, so $\\frac{\\eta_k}{2}s(x_{k-1}, \\sigma_k) = -0.50(x_{k-1} - \\mu^*)$, while the thermal noise injection $\\sqrt{\\eta_k}z_k$ shrinks as $\\sigma_k$ decreases. The $4 \\times 5$ matrix $M_{\\text{ald}}$ stores the initial state $x_0$ (Row 1), the target mode $\\mu^*$ (Row 2), the Epoch-1 thermal perturbation $\\sqrt{\\eta_1}z_1$ (Row 3), and the Epoch-2 thermal perturbation $\\sqrt{\\eta_2}z_2$ (Row 4). Trace 4 epochs of Annealed Langevin Dynamics (with $\\sqrt{\\eta_3}z_3 = 0.5\\sqrt{\\eta_2}z_2$ and zero-noise Tweedie polish at Epoch 4).',
        matrices: [
          {
            id: 'd51t4-M',
            symbol: 'M_ald',
            label: '5D Initial State x_0, Target Mode μ* & Annealed Thermal Perturbations (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Initial State x_0)',
              'Row 2 (Target Mode μ*)',
              'Row 3 (Epoch-1 Thermal √η_1 z_1)',
              'Row 4 (Epoch-2 Thermal √η_2 z_2)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [-1.0, 1.0, -0.5, 1.5, 0.0],
              [1.001, -1.001, 1.501, -0.501, 2.001],
              [0.2, -0.16, 0.12, -0.14, 0.18],
              [-0.08, 0.06, -0.04, 0.05, -0.07],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd51t4-M',
          },
        ],
        givenValuesRich:
          'Effective score contraction factor {{d51t4-gamma|\\gamma_k = \\frac{\\eta_k}{2\\sigma_k^2} = 0.50|Constant}} across annealing levels $\\sigma_1 > \\sigma_2 > \\sigma_3 > \\sigma_4$, so $x_{k-1} + \\frac{\\eta_k}{2}s(x_{k-1}, \\sigma_k) = 0.50\\,x_{k-1} + 0.50\\,\\mu^*$.',
        steps: [
          {
            id: 'd51t4-s1',
            title: 'Compute Initial Euclidean Distance ||x_0 − μ*||₂ & Score Vector s(x_0, σ_1)',
            formulaRich:
              '$$\\|x_0 - \\mu^*\\|_2 = \\sqrt{\\sum_{i=1}^5 (x_{0,i} - \\mu_i^*)^2}$$',
            arithmeticRich:
              'Using Row 1 $x_0$ ({{d51t4-M-r0c0|-1.0|User-Defined}}, {{d51t4-M-r0c1|1.0|User-Defined}}, {{d51t4-M-r0c2|-0.5|User-Defined}}, {{d51t4-M-r0c3|1.5|User-Defined}}, {{d51t4-M-r0c4|0.0|User-Defined}}) and Row 2 $\\mu^*$ ({{d51t4-M-r1c0|1.001|User-Defined}}, {{d51t4-M-r1c1|-1.001|User-Defined}}, {{d51t4-M-r1c2|1.501|User-Defined}}, {{d51t4-M-r1c3|-0.501|User-Defined}}, {{d51t4-M-r1c4|2.001|User-Defined}}) with {{d51t4-gamma|\\gamma_k = 0.50|Constant}}: | Initial displacement $x_0 - \\mu^* = [-2.00, 2.00, -2.00, 2.00, -2.00]$. | Initial distance $\\|x_0 - \\mu^*\\|_2 = \\sqrt{5 \\times 4.00} = \\sqrt{20.00} = {{d51t4-res-init|4.47214|Formula-Defined}}$.',
            resultId: 'd51t4-res-init',
            resultDisplay: '||x_0 − μ*||₂ = 4.47214',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Coarse Noise Level σ_1: Langevin Step With Thermal Exploration √η_1 z_1',
            rewrittenFormulaLatex:
              'x_1 = x_0 + \\frac{\\eta_1}{2}s(x_0, \\sigma_1) + \\sqrt{\\eta_1}z_1 = 0.50\\,x_0 + 0.50\\,\\mu^* + \\sqrt{\\eta_1}z_1',
            steps: [
              {
                id: 'd51t4-e1s1',
                title: 'Execute Epoch-1 Langevin Update x_1',
                formulaRich: '$$x_1 = 0.50(x_0 + \\mu^*) + \\sqrt{\\eta_1}z_1$$',
                arithmeticRich:
                  'Midpoint $0.50(x_0 + \\mu^*) = [0.00, 0.00, 0.50, 0.50, 1.00]$ plus Row 3 thermal noise ({{d51t4-M-r2c0|0.2|User-Defined}}, {{d51t4-M-r2c1|-0.16|User-Defined}}, {{d51t4-M-r2c2|0.12|User-Defined}}, {{d51t4-M-r2c3|-0.14|User-Defined}}, {{d51t4-M-r2c4|0.18|User-Defined}}) from {{d51t4-res-init|||x_0-μ*||=4.47214|Formula-Defined}}: | $x_1 = [0.20000, -0.16000, 0.62000, 0.36000, 1.18000]$, cutting mode distance to $\\|x_1 - \\mu^*\\|_2 = 1.87936$ → {{d51t4-res-e1|x_1 = [0.20000, -0.16000, 0.62000, 0.36000, 1.18000]|Formula-Defined}}.',
                resultId: 'd51t4-res-e1',
                resultDisplay: 'x_1 = [0.20000, -0.16000, 0.62000, 0.36000, 1.18000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Medium Noise Level σ_2: Annealed Langevin Step With √η_2 z_2',
            rewrittenFormulaLatex:
              'x_2 = 0.50\\,x_1 + 0.50\\,\\mu^* + \\sqrt{\\eta_2}z_2',
            steps: [
              {
                id: 'd51t4-e2s1',
                title: 'Execute Epoch-2 Langevin Update x_2',
                formulaRich: '$$x_2 = 0.50\\left({{d51t4-res-e1|x_1|Formula-Defined}} + \\mu^*\\right) + \\sqrt{\\eta_2}z_2$$',
                arithmeticRich:
                  'Drift target $0.50(x_1 + \\mu^*) = [0.60, -0.58, 1.06, -0.07, 1.59]$ plus Row 4 thermal noise ({{d51t4-M-r3c0|-0.08|User-Defined}}, {{d51t4-M-r3c1|0.06|User-Defined}}, {{d51t4-M-r3c2|-0.04|User-Defined}}, {{d51t4-M-r3c3|0.05|User-Defined}}, {{d51t4-M-r3c4|-0.07|User-Defined}}): | $x_2 = [0.52000, -0.52000, 1.02000, -0.02000, 1.52000]$, reducing mode distance to $\\|x_2 - \\mu^*\\|_2 = 1.07331$ → {{d51t4-res-e2|x_2 = [0.52000, -0.52000, 1.02000, -0.02000, 1.52000]|Formula-Defined}}.',
                resultId: 'd51t4-res-e2',
                resultDisplay: 'x_2 = [0.52000, -0.52000, 1.02000, -0.02000, 1.52000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Fine Noise Level σ_3: Annealed Langevin Step With √η_3 z_3 = 0.5 √η_2 z_2',
            rewrittenFormulaLatex:
              'x_3 = 0.50\\,x_2 + 0.50\\,\\mu^* + 0.50\\,\\sqrt{\\eta_2}z_2',
            steps: [
              {
                id: 'd51t4-e3s1',
                title: 'Execute Epoch-3 Langevin Update x_3',
                formulaRich: '$$x_3 = 0.50\\left({{d51t4-res-e2|x_2|Formula-Defined}} + \\mu^*\\right) + 0.50\\sqrt{\\eta_2}z_2$$',
                arithmeticRich:
                  'Drift target $0.50(x_2 + \\mu^*) = [0.76, -0.76, 1.26, -0.26, 1.76]$ plus fine thermal noise $0.50\\sqrt{\\eta_2}z_2 = [-0.04, 0.03, -0.02, 0.025, -0.035]$: | $x_3 = [0.72000, -0.73000, 1.24000, -0.23500, 1.72500]$, with $\\|x_3 - \\mu^*\\|_2 = 0.60395$ → {{d51t4-res-e3|x_3 = [0.72000, -0.73000, 1.24000, -0.23500, 1.72500]|Formula-Defined}}.',
                resultId: 'd51t4-res-e3',
                resultDisplay: 'x_3 = [0.72000, -0.73000, 1.24000, -0.23500, 1.72500]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Terminal Manifold Polish σ_L: Deterministic Score / Tweedie Step (z_4 = 0)',
            rewrittenFormulaLatex:
              'x_4 = 0.50\\,x_3 + 0.50\\,\\mu^*',
            steps: [
              {
                id: 'd51t4-e4s1',
                title: 'Execute Epoch-4 Final Manifold Polish & Compute Error Reduction',
                formulaRich: '$$x_4 = 0.50\\left({{d51t4-res-e3|x_3|Formula-Defined}} + \\mu^*\\right),\\quad \\|x_4 - \\mu^*\\|_2$$',
                arithmeticRich:
                  'Applying the noise-free final score step to {{d51t4-res-e3|x_3|Formula-Defined}}: | $x_4 = [0.86000, -0.86500, 1.37000, -0.36750, 1.86250]$. | Terminal distance to mode $\\mu^*$: $\\|x_4 - \\mu^*\\|_2 = \\sqrt{(-0.14)^2 + 0.135^2 + (-0.13)^2 + 0.1325^2 + (-0.1375)^2} = \\sqrt{0.09119} = 0.30197$ (a $14.81\\times$ distance reduction from $4.47214$!) → {{d51t4-res-e4|x_4 = [0.86000, -0.86500, 1.37000, -0.36750, 1.86250],\\; \\|x_4 - \\mu^*\\|_2 = 0.30197|Formula-Defined}}.',
                resultId: 'd51t4-res-e4',
                resultDisplay: 'x_4 = [0.86000, -0.86500, 1.37000, -0.36750, 1.86250], ||x_4 − μ*||₂ = 0.30197',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Annealed Langevin Dynamics guides the 5D state from initial distance {{d51t4-res-init|4.47214|Formula-Defined}} down to {{d51t4-res-e4|\\|x_4 - \\mu^*\\|_2 = 0.30197|Formula-Defined}} ($14.81\\times$ closer to the target manifold mode) while preserving stochastic exploration across coarse noise scales.',
      },
      pythonCode: `import numpy as np

x0 = np.array([-1.00, 1.00, -0.50, 1.50, 0.00])
mu = np.array([1.00, -1.00, 1.50, -0.50, 2.00])
n1 = np.array([0.20, -0.16, 0.12, -0.14, 0.18])
n2 = np.array([-0.08, 0.06, -0.04, 0.05, -0.07])
noises = [n1, n2, 0.5 * n2, np.zeros(5)]

x = x0.copy()
print("Init dist ||x0 - mu||_2:", round(float(np.linalg.norm(x - mu)), 5))
for ep, nz in enumerate(noises, start=1):
    x = 0.5 * (x + mu) + nz
    print(f"Epoch {ep}: x_{ep} = {np.round(x, 5).tolist()} | dist = {float(np.linalg.norm(x - mu)):.5f}")`,
      pythonExpectedOutput: `Init dist ||x0 - mu||_2: 4.47214
Epoch 1: x_1 = [0.2, -0.16, 0.62, 0.36, 1.18] | dist = 1.87936
Epoch 2: x_2 = [0.52, -0.52, 1.02, -0.02, 1.52] | dist = 1.07331
Epoch 3: x_3 = [0.72, -0.73, 1.24, -0.235, 1.725] | dist = 0.60395
Epoch 4: x_4 = [0.86, -0.865, 1.37, -0.3675, 1.8625] | dist = 0.30197`,
      recap: [
        'Pure score ascent $x_k = x_{k-1} + \\frac{\\eta}{2}s_\\theta(x_{k-1})$ collapses onto deterministic local modes; adding $\\sqrt{\\eta}z_k$ samples from the true Boltzmann distribution $p(x)$.',
        'Annealing noise scales $\\sigma_1 > \\sigma_2 > \\dots > \\sigma_L$ fills low-density voids at early steps so separated modes mix properly.',
        'Scaling step size quadratically $\\eta_i = \\epsilon_0(\\sigma_i / \\sigma_L)^2$ keeps the signal-to-noise ratio of each Langevin step invariant across all annealing levels.',
      ],
      traceEdges: [
        { from: 'd51t4-term-langevin', to: 'd51t4-res-init' },
        { from: 'd51t4-term-drift', to: 'd51t4-res-e1' },
        { from: 'd51t4-term-thermal', to: 'd51t4-res-e2' },
        { from: 'd51t4-term-step', to: 'd51t4-res-e3' },
        { from: 'd51t4-res-init', to: 'd51t4-res-e1' },
        { from: 'd51t4-res-e1', to: 'd51t4-res-e2' },
        { from: 'd51t4-res-e2', to: 'd51t4-res-e3' },
        { from: 'd51t4-res-e3', to: 'd51t4-res-e4' },
      ],
    },
  ],
};
