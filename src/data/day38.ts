import type { DayModule } from '../types/notes';

export const day38Module: DayModule = {
  dayNumber: 38,
  title: 'Variational Inference & Full ELBO Derivation',
  shortLabel: 'Variational Inference & ELBO',
  mlApplication: 'Variational Autoencoders (VAEs) & Latent Diffusion Compressors',
  topics: [
    {
      id: 'd38t1',
      dayNumber: 38,
      topicNumber: 1,
      title: 'Intractable True Posterior Integral p(z|x) in Deep Latent Variable Models',
      subtitle: 'Why Non-Linear Neural Decoders Make Marginal Evidence p(x) = ∫ p(x|z)p(z)dz Exponentially Unsolvable',
      definition:
        'In deep latent-variable models $p_\\theta(x, z) = p_\\theta(x\\mid z)\\,p(z)$, exact Bayesian inference requires posterior $p_\\theta(z\\mid x) = \\frac{p_\\theta(x\\mid z)\\,p(z)}{p_\\theta(x)}$. However, computing normalizing evidence $p_\\theta(x) = \\int_{\\mathbb{R}^d} p_\\theta(x\\mid z)\\,p(z)\\,dz$ requires integrating across all $d$ latent dimensions through a non-linear neural decoder—an **intractable integral** whose naive Monte Carlo discretization scales exponentially as $K^d$.',
      roleInML:
        'Motivates the entire machinery of Amortized Variational Inference (VAEs, VQ-VAEs, Latent Diffusion encoders): instead of integrating intractable evidence, we approximate $p(z\\mid x)$ by optimization.',
      mathWorking: {
        mainFormulaLatex:
          'p_\\theta(z\\mid x) = \\frac{p_\\theta(x\\mid z)\\,p(z)}{p_\\theta(x)},\\qquad p_\\theta(x) = \\int_{\\mathbb{R}^d} p_\\theta(x\\mid z)\\,p(z)\\,dz \\quad (\\text{Intractable for } d \\gg 1)',
        clickableTerms: [
          { id: 'd38t1-term-joint', latex: 'p(x,z) = p(x\\mid z)\\,p(z)', label: 'Tractable Joint Generative Density' },
          { id: 'd38t1-term-ev', latex: 'p(x) = \\sum_z p(x,z)', label: 'Intractable Marginal Evidence' },
        ],
        explanationSteps: [
          'Multiply tractable latent prior $p(z)$ (Row 1) and decoder likelihood $p(x\\mid z)$ (Row 2) of $M$ to get {{d38t1-term-joint|joint scores p(x,z)|Formula-Defined}}.',
          'Sum over all states to observe {{d38t1-term-ev|exact evidence p(x) = 0.33860|Formula-Defined}}, which becomes exponentially impossible ($K^d$ terms) for continuous high-dimensional latents.',
        ],
      },
      visual: {
        kind: 'd38t1_intractable_post_3d',
        title: 'Curse of Dimensionality in Posterior Normalization: Grid Cost K^d vs. Amortized Encoder',
        caption:
          'Raise latent dimension d or grid resolution K to visualize why exact numerical integration for p(x) explodes exponentially while a single VAE encoder forward pass stays O(1).',
        is3D: false,
        controls: [
          { id: 'dimD', label: 'Latent Dim d', min: 1, max: 12, step: 1, defaultValue: 6 },
          { id: 'binsK', label: 'Grid Bins K', min: 4, max: 12, step: 2, defaultValue: 8 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Exact Toy Joint p(x,z), Marginal Evidence p(x) & Oracle Posterior p(z|x)',
        problemStatement:
          'On a small 5-state discrete benchmark table $M$ storing latent prior $p(z)$ (Row 1), neural likelihood $p(x\\mid z)$ (Row 2), joint $p(x,z)$ (Row 3), and exact Bayes posterior $p(z\\mid x)$ (Row 4), compute $p(x)$, $\\ln p(x)$, and verify $p(z\\mid x)$ while auditing grid cost at $d=64$.',
        matrices: [
          {
            id: 'd38t1-mat-M',
            symbol: 'M',
            label: 'Discrete Latent Prior, Likelihood, Joint & Oracle Posterior M (4×5)',
            rowLabels: ['Prior p(z)', 'Like p(x|z)', 'Joint p(x,z)', 'Post p(z|x)'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.11, 0.24, 0.31, 0.22, 0.12],
              [0.08, 0.34, 0.56, 0.29, 0.09],
              [0.00880, 0.08160, 0.17360, 0.06380, 0.01080],
              [0.02599, 0.24099, 0.51270, 0.18842, 0.03190],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd38t1-M',
          },
        ],
        givenValuesRich:
          'Latent prior {{d38t1-pz|p(z) (Row 1)|User-Defined}} and non-linear decoder likelihood {{d38t1-lik|p(x|z) (Row 2)|User-Defined}}.',
        steps: [
          {
            id: 'd38t1-s1',
            title: 'Form Pointwise Joint p(x, z) and Marginal Evidence p(x)',
            formulaRich: 'Multiply prior $\\times$ likelihood and sum over all 5 latent buckets.',
            arithmeticRich:
              'p(x, z) = [0.00880, 0.08160, 0.17360, 0.06380, 0.01080] | p(x) = ∑ p(x,z) = 0.33860 | ln p(x) = −1.08294 nats.',
            resultId: 'd38t1-res-ev',
            resultDisplay: 'p(x) = 0.33860 | ln p(x) = −1.08294',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd38t1-s2',
            title: 'Normalize Exact Oracle Posterior p(z|x) & Contrast High-D Cost',
            formulaRich: 'Divide joint by evidence $p(z_i\\mid x) = p(x,z_i)/p(x)$.',
            arithmeticRich:
              'p(z|x) = [0.02599, 0.24099, 0.51270, 0.18842, 0.03190] (Sum = 1.000) | In d = 64 latent space at 5 bins/axis, exact sum needs 5⁶⁴ ≈ 5.4×10⁴⁴ decoder calls (Intractable!).',
            resultId: 'd38t1-res-post',
            resultDisplay: 'p(z|x)=[0.026,0.241,0.513,0.188,0.032]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Even though {{d38t1-res-ev|ln p(x) = −1.08294|Formula-Defined}} yields clean normalized {{d38t1-res-post|oracle posterior p(z|x)|Formula-Defined}} in 5 states, continuous $d$-dimensional latents require amortized variational approximation.',
      },
      pythonCode: `import numpy as np

pz = np.array([0.11, 0.24, 0.31, 0.22, 0.12])
px_z = np.array([0.08, 0.34, 0.56, 0.29, 0.09])
joint = pz * px_z
px = float(np.sum(joint))
post = joint / px
print(f"p(x)={px:.5f} | ln p(x)={np.log(px):.5f}")
print("p(z|x)=", np.round(post, 5).tolist())`,
      pythonExpectedOutput: `p(x)=0.33860 | ln p(x)=-1.08294
p(z|x)= [0.02599, 0.24099, 0.5127, 0.18842, 0.0319]`,
      recap: [
        'Joint generative density $p_\\theta(x, z)$ is easy to evaluate, but denominator $p_\\theta(x) = \\int p_\\theta(x, z)\\,dz$ is intractable in high dimensions.',
        'Variational Inference avoids integrating over all $z$ by turning Bayesian posterior recovery into optimization over a tractable family $q_\\phi(z\\mid x)$.',
      ],
      traceEdges: [
        { from: 'd38t1-pz', to: 'd38t1-res-ev' },
        { from: 'd38t1-lik', to: 'd38t1-res-ev' },
        { from: 'd38t1-term-joint', to: 'd38t1-res-ev' },
        { from: 'd38t1-term-ev', to: 'd38t1-res-ev' },
        { from: 'd38t1-res-ev', to: 'd38t1-res-post' },
      ],
    },
    {
      id: 'd38t2',
      dayNumber: 38,
      topicNumber: 2,
      title: 'Variational Inference Network qφ(z|x) & Complete Algebraic ELBO Derivation',
      subtitle: 'Proving the Exact Fundamental Identity: ln p(x) = ELBO(q) + D_KL(q(z|x) ‖ p(z|x)) ≥ ELBO(q)',
      definition:
        'Amortized Variational Inference introduces neural encoder $q_\\phi(z\\mid x)$ to approximate true posterior $p(z\\mid x)$. Expanding $\\ln p(x) = \\mathbb{E}_{q}[\\ln p(x)]$ via $\\frac{p(x,z)}{p(z\\mid x)} \\cdot \\frac{q_\\phi(z\\mid x)}{q_\\phi(z\\mid x)}$ yields the exact algebraic identity: $\\ln p(x) = \\mathcal{L}_{\\text{ELBO}}(\\theta,\\phi;x) + D_{KL}\\big(q_\\phi(z\\mid x)\\parallel p(z\\mid x)\\big)$, where $\\mathcal{L}_{\\text{ELBO}} = \\mathbb{E}_q[\\ln p(x,z)] + H(q)$. Because $D_{KL} \\ge 0$ by Gibbs’ Inequality, $\\text{ELBO} \\le \\ln p(x)$ always!',
      roleInML:
        'Provides the exact tractable training objective for every VAE and Diffusion model: maximizing ELBO simultaneously pushes $\\ln p_\\theta(x)$ up and shrinks encoder posterior error $D_{KL}(q\\parallel p(\\cdot|x)) \\to 0$.',
      mathWorking: {
        mainFormulaLatex:
          '\\ln p(x) = \\underbrace{\\mathbb{E}_{q_\\phi}\\big[\\ln p(x,z)\\big] + H(q_\\phi)}_{\\text{ELBO}(q,\\theta;x)} + \\underbrace{D_{KL}\\big(q_\\phi(z\\mid x)\\parallel p(z\\mid x)\\big)}_{\\ge\\, 0 \\text{ (Tightness Gap)}}',
        clickableTerms: [
          { id: 'd38t2-term-elbo', latex: '\\text{ELBO} = \\mathbb{E}_q[\\ln p(x,z)] + H(q)', label: 'Evidence Lower Bound' },
          { id: 'd38t2-term-gap', latex: 'D_{KL}(q_\\phi(z\\mid x)\\parallel p(z\\mid x))', label: 'Exact Tightness Gap' },
        ],
        explanationSteps: [
          'Evaluate tractable {{d38t2-term-elbo|ELBO = E_q[ln p(x,z)] + H(q) = −1.09374|Formula-Defined}} using joint Row 2 and variational encoder $q_\\phi(z\\mid x)$ (Row 1).',
          'Compute true posterior {{d38t2-term-gap|KL tightness gap = 0.01081|Formula-Defined}} to verify $\\text{ELBO} + D_{KL} = -1.08294 \\equiv \\ln p(x)$ identically!',
        ],
      },
      visual: {
        kind: 'd38t2_elbo_decomp_3d',
        title: 'Stacked Evidence Decomposition: ln p(x) = ELBO + D_KL(qφ(z|x) ‖ p(z|x))',
        caption:
          'Slide variational mismatch ε away from oracle posterior p(z|x) to observe ELBO sink strictly beneath the fixed ln p(x) ceiling by the exact KL divergence gap.',
        is3D: false,
        controls: [
          { id: 'mismatch', label: 'Posterior Gap Mix γ', min: 0.00, max: 1.00, step: 0.05, defaultValue: 0.25 },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Exact Algebraic Partition ln p(x) ≡ ELBO(q) + D_KL(q ‖ p(z|x))',
        problemStatement:
          'Using the 5-state latent system from Topic 1 ($\\ln p(x) = -1.08294$), evaluate candidate variational encoder $q_\\phi(z\\mid x) = [0.04, 0.22, 0.48, 0.21, 0.05]$ (Row 1) in matrix $M$. Compute $\\mathbb{E}_q[\\ln p(x,z)]$, encoder entropy $H(q)$, ELBO, and the exact residual $D_{KL}(q\\parallel p(z\\mid x))$.',
        matrices: [
          {
            id: 'd38t2-mat-M',
            symbol: 'M',
            label: 'Variational Encoder q, Joint Density & Posterior Audit M (4×5)',
            rowLabels: ['Encoder q', 'Joint p(x,z)', 'True Post', 'Ctx Ratio'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.04, 0.22, 0.48, 0.21, 0.05],
              [0.00880, 0.08160, 0.17360, 0.06380, 0.01080],
              [0.02599, 0.24099, 0.51270, 0.18842, 0.03190],
              [1.539, 0.913, 0.936, 1.115, 1.567],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd38t2-M',
          },
        ],
        givenValuesRich:
          'Variational encoder {{d38t2-q|q(z|x) (Row 1)|User-Defined}}; tractable joint {{d38t2-joint|p(x,z) (Row 2)|User-Defined}}; oracle {{d38t2-post|p(z|x) (Row 3)|Formula-Defined}}.',
        steps: [
          {
            id: 'd38t2-s1',
            title: 'Compute Energy Expectation E_q[ln p(x,z)] & Variational Entropy H(q)',
            formulaRich: 'Evaluate $\\mathbb{E}_q[\\ln p(x,z)] = \\sum q_i \\ln p(x,z_i)$ and $H(q) = -\\sum q_i \\ln q_i$.',
            arithmeticRich:
              'E_q[ln p(x,z)] = −2.38544 nats | H(q) = +1.29169 nats | ELBO = −2.38544 + 1.29169 = −1.09374 nats.',
            resultId: 'd38t2-res-elbo',
            resultDisplay: 'ELBO = −1.09374 nats',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd38t2-s2',
            title: 'Confirm Exact Tightness Identity: ELBO + D_KL(q ‖ p(z|x)) = ln p(x)',
            formulaRich: 'Evaluate exact gap $D_{KL}(q\\parallel p(z\\mid x)) = \\sum q_i\\ln(q_i / p(z_i\\mid x))$.',
            arithmeticRich:
              'D_KL(q ‖ p(z|x)) = +0.01081 nats | Sum check: −1.09374 + 0.01081 = −1.08294 === ln p(x) (−1.08294 ✓).',
            resultId: 'd38t2-res-id',
            resultDisplay: 'ELBO + KL = −1.08294 ≡ ln p(x) ✓',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Tractable {{d38t2-res-elbo|ELBO = −1.09374|Formula-Defined}} tracks $\\ln p(x)$ from below, closing within {{d38t2-res-id|exact gap +0.01081 to match ln p(x) = −1.08294|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

q = np.array([0.04, 0.22, 0.48, 0.21, 0.05])
joint = np.array([0.00880, 0.08160, 0.17360, 0.06380, 0.01080])
post = joint / np.sum(joint)
elbo = float(np.sum(q * np.log(joint)) - np.sum(q * np.log(q)))
kl_gap = float(np.sum(q * np.log(q / post)))
print(f"ELBO={elbo:.5f} | KL_gap={kl_gap:.5f} | ELBO+KL={elbo+kl_gap:.5f} vs ln p(x)={np.log(joint.sum()):.5f}")`,
      pythonExpectedOutput: `ELBO=-1.09374 | KL_gap=0.01081 | ELBO+KL=-1.08294 vs ln p(x)=-1.08294`,
      recap: [
        'ELBO equals $\\mathbb{E}_q[\\ln p(x,z)] + H(q)$, requiring zero knowledge of intractable evidence $p(x)$ or true posterior $p(z\\mid x)$.',
        'True log-evidence decomposes identically as $\\ln p(x) = \\text{ELBO} + D_{KL}(q\\parallel p(z\\mid x)) \\ge \\text{ELBO}$.',
      ],
      traceEdges: [
        { from: 'd38t2-q', to: 'd38t2-res-elbo' },
        { from: 'd38t2-joint', to: 'd38t2-res-elbo' },
        { from: 'd38t2-term-elbo', to: 'd38t2-res-elbo' },
        { from: 'd38t2-post', to: 'd38t2-res-id' },
        { from: 'd38t2-res-elbo', to: 'd38t2-res-id' },
        { from: 'd38t2-term-gap', to: 'd38t2-res-id' },
      ],
    },
    {
      id: 'd38t3',
      dayNumber: 38,
      topicNumber: 3,
      title: 'Two Competing Forces: Reconstruction Fidelity vs. Prior KL Regularization',
      subtitle: 'Rewriting ELBO(β) = E_q[ln p(x|z)] − β·D_KL(q(z|x) ‖ p(z)) & Diagnosing Posterior Collapse',
      definition:
        'Factoring $p(x,z)=p_\\theta(x\\mid z)\\,p(z)$ inside ELBO splits the objective into two opposing forces: **Reconstruction Fidelity** $\\mathbb{E}_{q_\\phi(z|x)}[\\ln p_\\theta(x\\mid z)]$ (which wants sharp, deterministic memorization around best latents) minus weighted **Prior KL Regularizer** $\\beta\\,D_{KL}(q_\\phi(z\\mid x)\\parallel p(z))$ (which pulls every sample’s code toward the uninformative prior $p(z)$, causing **Posterior Collapse** if $\\beta$ is too large).',
      roleInML:
        'Explains the core rate-distortion trade-off in $\\beta$-VAEs, KL annealing schedules in LLM VAEs, and why over-weighting KL breaks sample reconstruction.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{ELBO}_\\beta(x) = \\underbrace{\\mathbb{E}_{q_\\phi(z|x)}[\\ln p_\\theta(x\\mid z)]}_{\\text{Reconstruction Accuracy}} - \\beta\\,\\underbrace{D_{KL}\\big(q_\\phi(z\\mid x)\\parallel p(z)\\big)}_{\\text{Latent Rate / Prior Regularizer}}',
        clickableTerms: [
          { id: 'd38t3-term-rec', latex: '\\mathbb{E}_q[\\ln p(x\\mid z)]', label: 'Expected Reconstruction Log-Likelihood' },
          { id: 'd38t3-term-kl', latex: '\\beta\\,D_{KL}(q(z\\mid x)\\parallel p(z))', label: 'β-Weighted Prior KL Penalty' },
        ],
        explanationSteps: [
          'Compare sharp encoder $q_{\\text{sharp}}$ (Row 1) against collapsed near-prior encoder $q_{\\text{prior}}$ (Row 2) on {{d38t3-term-rec|reconstruction term|Formula-Defined}} vs. {{d38t3-term-kl|KL regularizer|Formula-Defined}}.',
          'Observe why standard $\\beta=1$ selects sharp fidelity ($-1.14175 > -1.32485$), whereas high $\\beta=4$ forces posterior collapse ($-1.33274 > -2.02519$).',
        ],
      },
      visual: {
        kind: 'd38t3_recon_vs_kl_3d',
        title: 'Rate-Distortion Pareto Trade-Off: β-VAE Reconstruction Fidelity vs. Prior KL Penalty',
        caption:
          'Increase β weight from 0.2 to 5.0 to watch high β overwhelm reconstruction fidelity and push the optimal encoder into posterior collapse (q → p(z)).',
        is3D: false,
        controls: [
          { id: 'beta', label: 'KL Penalty β', min: 0.20, max: 5.00, step: 0.20, defaultValue: 1.00 },
        ],
      },
      example: {
        scenarioTitle: 'Diagnosing Posterior Collapse Under Sharp vs. Prior-Matching Encoders (β=1 vs. β=4)',
        problemStatement:
          'Given $4 \\times 5$ matrix $M$ containing sharp encoder $q_{\\text{sharp}}$ (Row 1), collapsed encoder $q_{\\text{prior}}$ (Row 2), prior $p(z)$ (Row 3), and likelihood $p(x\\mid z)$ (Row 4), evaluate Reconstruction $\\mathbb{E}_q[\\ln p(x\\mid z)]$, Rate $D_{KL}(q\\parallel p)$, and $\\text{ELBO}_\\beta$ at $\\beta=1$ and $\\beta=4$.',
        matrices: [
          {
            id: 'd38t3-mat-M',
            symbol: 'M',
            label: 'Sharp vs. Collapsed Encoders, Prior p(z) & Likelihood p(x|z) (4×5)',
            rowLabels: ['q_sharp', 'q_prior', 'Prior p(z)', 'Like p(x|z)'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.02, 0.14, 0.67, 0.13, 0.04],
              [0.12, 0.23, 0.30, 0.21, 0.1401],
              [0.11, 0.24, 0.31, 0.22, 0.1201],
              [0.08, 0.34, 0.56, 0.29, 0.09],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd38t3-M',
          },
        ],
        givenValuesRich:
          'Candidates {{d38t3-enc|q_sharp (Row 1) vs. q_prior (Row 2)|User-Defined}}; fixed prior & likelihood {{d38t3-mod|p(z) & p(x|z) (Rows 3–4)|User-Defined}}.',
        steps: [
          {
            id: 'd38t3-s1',
            title: 'Evaluate Sharp vs. Prior Encoders at Standard β = 1.0 VAE Objective',
            formulaRich: 'Compute $\\text{ELBO}_{\\beta=1} = \\mathbb{E}_q[\\ln p(x\\mid z)] - D_{KL}(q\\parallel p(z))$.',
            arithmeticRich:
              'q_sharp: Recon = −0.84727, KL = 0.29448 → ELBO₁ = −1.14175 | q_prior: Recon = −1.32223, KL = 0.00263 → ELBO₁ = −1.32485 (Sharp wins at β=1 ✓).',
            resultId: 'd38t3-res-b1',
            resultDisplay: 'β=1: Sharp (−1.142) beats Collapse (−1.325)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd38t3-s2',
            title: 'Show Posterior Collapse Flip When Penalty Rises to β = 4.0',
            formulaRich: 'Re-score $\\text{ELBO}_{\\beta=4} = \\text{Recon} - 4\\,D_{KL}(q\\parallel p(z))$.',
            arithmeticRich:
              'q_sharp: −0.84727 − 4(0.29448) = −2.02519 | q_prior: −1.32223 − 4(0.00263) = −1.33274 > −2.02519 → Decoder ignores z (Posterior Collapse!).',
            resultId: 'd38t3-res-b4',
            resultDisplay: 'β=4: Collapse (−1.333) beats Sharp (−2.025)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Standard $\\beta=1$ preserves sharp latent codes ({{d38t3-res-b1|−1.14175 vs. −1.32485|Formula-Defined}}), whereas over-penalizing KL at $\\beta=4$ triggers {{d38t3-res-b4|posterior collapse (−1.33274 vs. −2.02519)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

pz = np.array([0.11, 0.24, 0.31, 0.22, 0.12])
lik = np.array([0.08, 0.34, 0.56, 0.29, 0.09])
for name, q in [("sharp", [0.02, 0.14, 0.67, 0.13, 0.04]), ("prior", [0.12, 0.23, 0.30, 0.21, 0.14])]:
    q = np.array(q)
    rec = float(np.sum(q * np.log(lik)))
    kl = float(np.sum(q * np.log(q / pz)))
    print(f"{name:5s}: recon={rec:.5f} | KL={kl:.5f} | ELBO(b=1)={rec-kl:.5f} | ELBO(b=4)={rec-4*kl:.5f}")`,
      pythonExpectedOutput: `sharp: recon=-0.84727 | KL=0.29448 | ELBO(b=1)=-1.14175 | ELBO(b=4)=-2.02519
prior: recon=-1.32223 | KL=0.00263 | ELBO(b=1)=-1.32485 | ELBO(b=4)=-1.33274`,
      recap: [
        'Splitting ELBO isolates reconstruction quality $\\mathbb{E}_q[\\ln p(x\\mid z)]$ competing directly against latent prior pressure $\\beta\\,D_{KL}(q\\parallel p(z))$.',
        'KL warm-up schedules prevent $\\beta\\,D_{KL}$ from collapsing the encoder onto $p(z)$ early in training.',
      ],
      traceEdges: [
        { from: 'd38t3-enc', to: 'd38t3-res-b1' },
        { from: 'd38t3-mod', to: 'd38t3-res-b1' },
        { from: 'd38t3-term-rec', to: 'd38t3-res-b1' },
        { from: 'd38t3-term-kl', to: 'd38t3-res-b4' },
        { from: 'd38t3-res-b1', to: 'd38t3-res-b4' },
      ],
    },
    {
      id: 'd38t4',
      dayNumber: 38,
      topicNumber: 4,
      title: 'Closed-Form Analytical Gaussian KL Formula & Latent Compression in Stable Diffusion',
      subtitle: 'Zero-Monte-Carlo Variance Penalty ½∑(μⱼ² + σⱼ² − ln σⱼ² − 1) Driving Exact VAE Encoder Convergence',
      definition:
        'When encoder posterior $q_\\phi(z\\mid x) = \\mathcal{N}(\\mu, \\text{diag}(\\sigma^2))$ and latent prior $p(z) = \\mathcal{N}(0, I)$ are diagonal Gaussians, the KL term integrates **analytically in closed form**: $D_{KL}(q_\\phi\\parallel p) = \\frac{1}{2}\\sum_{j=1}^d \\big(\\mu_j^2 + \\sigma_j^2 - \\ln\\sigma_j^2 - 1\\big)$. Eliminating Monte Carlo sampling from the KL term cuts gradient variance sharply and powers the KL-Autoencoder image compressor in **Stable Diffusion** ($512{\\times}512{\\times}3 \\to 64{\\times}64{\\times}4$).',
      roleInML:
        'Used verbatim in virtually every continuous VAE and Latent Diffusion tokenizer (`-0.5 * sum(1 + logvar - mu^2 - exp(logvar))`).',
      mathWorking: {
        mainFormulaLatex:
          'D_{KL}\\!\\big(\\mathcal{N}(\\mu,\\text{diag}(\\sigma^2))\\parallel\\mathcal{N}(0,I)\\big) = \\frac{1}{2}\\sum_{j=1}^d \\big(\\mu_j^2 + \\sigma_j^2 - \\ln(\\sigma_j^2) - 1\\big),\\quad \\sigma_j^2 = e^{\\text{logvar}_j}',
        clickableTerms: [
          { id: 'd38t4-term-kl', latex: '\\tfrac{1}{2}(\\mu^2 + e^{\\ell} - \\ell - 1)', label: 'Closed-Form Gaussian KL' },
          { id: 'd38t4-term-neg', latex: '\\mathcal{L} = (x-\\mu)^2 + \\sigma^2 + D_{KL}', label: 'Total Negative ELBO Loss' },
        ],
        explanationSteps: [
          'Evaluate Epoch 0 closed-form KL and expected squared error $(x-\\mu)^2 + \\sigma^2$ for encoder state $(\\mu_0=0.20, \\ell_0=0.40)$ reconstructing target $x=1.60$.',
          'Update $(\\mu, \\ell=\\ln\\sigma^2)$ for 4 epochs using analytical gradients of {{d38t4-term-kl|closed-form Gaussian KL|Formula-Defined}} and {{d38t4-term-neg|Negative ELBO|Formula-Defined}} as $\\mathcal{L}$ decays from $3.51774 \\to 1.71554$.',
        ],
      },
      visual: {
        kind: 'd38t4_gaussian_kl_vae_3d',
        title: 'Closed-Form Negative ELBO Surface Over Latent Mean μ & Log-Variance ℓ = ln(σ²)',
        caption:
          'Explore the convex optimization bowl over (μ, logvar) to watch analytical Gaussian KL balance reconstruction shrinkage toward latent optimum (μ* = 1.067, σ²* = 0.333).',
        is3D: true,
        controls: [
          { id: 'lr', label: 'Encoder Step Size η', min: 0.04, max: 0.24, step: 0.04, defaultValue: 0.12 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Closed-Form Analytical Gaussian KL & Negative ELBO Optimization',
        problemStatement:
          'For 1D continuous input $x = 1.60$ compressed into diagonal Gaussian latent $q(z\\mid x) = \\mathcal{N}(\\mu, e^\\ell)$ initialized at $\\mu_0 = 0.20$, $\\ell_0 = \\ln\\sigma_0^2 = 0.40$ with step size $\\eta = 0.12$, minimize exact analytical Negative ELBO $\\mathcal{L}(\\mu,\\ell) = (1.6 - \\mu)^2 + e^\\ell + \\tfrac{1}{2}(\\mu^2 + e^\\ell - \\ell - 1)$ across 4 gradient steps.',
        matrices: [
          {
            id: 'd38t4-mat-M',
            symbol: 'M',
            label: 'Analytical VAE Encoder Trajectory Table (Epoch 0–4 Diagnostics) M (4×5)',
            rowLabels: ['Init State', 'Epoch 1–2', 'Epoch 3–4', 'Opt Target'],
            colLabels: ['μ', 'logvar', 'σ²', 'KL', 'NegELBO'],
            values: [
              [0.20000, 0.40000, 1.49182, 0.06591, 3.51774],
              [0.51200, 0.19147, 1.21103, 0.14085, 2.53563],
              [0.83948, -0.09264, 0.91152, 0.35444, 1.84436],
              [0.92126, -0.19672, 0.82142, 0.43343, 1.71554],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd38t4-M',
          },
        ],
        givenValuesRich:
          'Target datum {{d38t4-x|x = 1.60|User-Defined}}; initial variational state {{d38t4-init|μ₀ = 0.20, logvar ℓ₀ = 0.40|User-Defined}}; learning rate {{d38t4-eta|η = 0.12|User-Defined}}.',
        steps: [
          {
            id: 'd38t4-s1',
            title: 'Compute Epoch 0 Exact Reconstruction Expectation, Closed-Form KL & Loss',
            formulaRich: 'Evaluate $\\sigma_0^2 = e^{0.40}$, $\\text{Recon} = (1.6-\\mu_0)^2 + \\sigma_0^2$, and $D_{KL} = \\tfrac{1}{2}(\\mu_0^2 + \\sigma_0^2 - \\ell_0 - 1)$.',
            arithmeticRich:
              'σ₀² = e^0.40 = 1.49182 | Recon₀ = (1.40)² + 1.49182 = 3.45182 | KL₀ = 0.5×(0.04 + 1.49182 − 0.40 − 1) = 0.06591 | NegELBO₀ = 3.45182 + 0.06591 = 3.51774.',
            resultId: 'd38t4-res-init',
            resultDisplay: 'NegELBO₀=3.51774 | σ₀²=1.49182 | KL₀=0.06591',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Mean Shifts Rapidly Toward Signal & Variance Contracts Downward',
            rewrittenFormulaLatex: '\\mu_1 = 0.20 - 0.12(-2.60) = 0.51200,\\quad \\ell_1 = 0.40 - 0.12(1.73774) = 0.19147',
            steps: [
              {
                id: 'd38t4-e1',
                title: 'Encoder Step 1',
                formulaRich: 'Apply analytical gradients $g_\\mu = 3\\mu - 3.2$ and $g_\\ell = 1.5e^\\ell - 0.5$.',
                arithmeticRich:
                  'μ₁ = 0.51200, ℓ₁ = 0.19147 (σ₁² = 1.21103) | Recon₁ = 2.39477 | KL₁ = 0.14085 | NegELBO₁ = 2.53563 (−27.9%).',
                resultId: 'd38t4-res-e1',
                resultDisplay: 'μ₁=0.51200 | σ₁²=1.21103 | Loss=2.53563',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Posterior Sharpens Across Latent Variance & Halves Initial Loss',
            rewrittenFormulaLatex: '\\mu_2 = 0.71168,\\quad \\ell_2 = 0.03349,\\quad \\text{NegELBO}_2 = 2.07669',
            steps: [
              {
                id: 'd38t4-e2',
                title: 'Encoder Step 2',
                formulaRich: 'Continue joint contraction of variance and shift toward optimal latent mean.',
                arithmeticRich:
                  'μ₂ = 0.71168, ℓ₂ = 0.03349 (σ₂² = 1.03405) | Recon₂ = 1.82317 | KL₂ = 0.25353 | NegELBO₂ = 2.07669.',
                resultId: 'd38t4-res-e2',
                resultDisplay: 'μ₂=0.71168 | σ₂²=1.03405 | Loss=2.07669',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Log-Variance Turns Negative as Encoder Concentrates Tighter Than Unit Prior',
            rewrittenFormulaLatex: '\\mu_3 = 0.83948,\\quad \\ell_3 = -0.09264,\\quad \\text{NegELBO}_3 = 1.84436',
            steps: [
              {
                id: 'd38t4-e3',
                title: 'Encoder Step 3',
                formulaRich: 'Observe $\\sigma_3^2 = 0.91152 < 1$ sharpening latent representation cleanly.',
                arithmeticRich:
                  'μ₃ = 0.83948, ℓ₃ = −0.09264 (σ₃² = 0.91152) | Recon₃ = 1.48992 | KL₃ = 0.35444 | NegELBO₃ = 1.84436.',
                resultId: 'd38t4-res-e3',
                resultDisplay: 'μ₃=0.83948 | σ₃²=0.91152 | Loss=1.84436',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Smooth Monotone Negative ELBO Convergence Toward Analytical Equilibrium',
            rewrittenFormulaLatex: '\\mu_4 = 0.92126,\\quad \\ell_4 = -0.19672,\\quad \\text{NegELBO}_4 = 1.71554 \\;(-51.2\\%)',
            steps: [
              {
                id: 'd38t4-e4',
                title: 'Encoder Step 4',
                formulaRich: 'Verify exact closed-form balance between reconstruction error and prior KL.',
                arithmeticRich:
                  'μ₄ = 0.92126, σ₄² = 0.82142 | Recon₄ = 1.28211 | KL₄ = 0.43343 | NegELBO₄ = 1.71554 (−51.2% ✓).',
                resultId: 'd38t4-res-e4',
                resultDisplay: 'μ₄=0.92126 | σ₄²=0.82142 | Loss=1.71554',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting at {{d38t4-res-init|NegELBO₀ = 3.51774|Formula-Defined}}, zero-variance closed-form Gaussian KL drives smooth convergence to {{d38t4-res-e4|NegELBO₄ = 1.71554 (μ₄ = 0.92126, σ₄² = 0.82142)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x, mu, lv, eta = 1.6, 0.20, 0.40, 0.12
for ep in range(5):
    sig2 = np.exp(lv)
    recon = (x - mu) ** 2 + sig2
    kl = 0.5 * (mu ** 2 + sig2 - lv - 1.0)
    print(f"Ep {ep}: mu={mu:.5f} | sig2={sig2:.5f} | KL={kl:.5f} | NegELBO={recon+kl:.5f}")
    mu -= eta * (-2.0 * (x - mu) + mu)
    lv -= eta * (sig2 + 0.5 * (sig2 - 1.0))`,
      pythonExpectedOutput: `Ep 0: mu=0.20000 | sig2=1.49182 | KL=0.06591 | NegELBO=3.51774
Ep 1: mu=0.51200 | sig2=1.21103 | KL=0.14085 | NegELBO=2.53563
Ep 2: mu=0.71168 | sig2=1.03405 | KL=0.25353 | NegELBO=2.07669
Ep 3: mu=0.83948 | sig2=0.91152 | KL=0.35444 | NegELBO=1.84436
Ep 4: mu=0.92126 | sig2=0.82142 | KL=0.43343 | NegELBO=1.71554`,
      recap: [
        'Between diagonal Gaussian $q_\\phi(z\\mid x)$ and unit prior $\\mathcal{N}(0,I)$, $D_{KL}$ evaluates analytically as $\\tfrac{1}{2}\\sum(\\mu_j^2 + \\sigma_j^2 - \\ln\\sigma_j^2 - 1)$ with zero sampling noise.',
        'Stable Diffusion compresses images into a compact spatial latent grid using this exact KL-regularized autoencoder loss.',
      ],
      traceEdges: [
        { from: 'd38t4-x', to: 'd38t4-res-init' },
        { from: 'd38t4-init', to: 'd38t4-res-init' },
        { from: 'd38t4-eta', to: 'd38t4-res-e1' },
        { from: 'd38t4-term-kl', to: 'd38t4-res-init' },
        { from: 'd38t4-term-neg', to: 'd38t4-res-init' },
        { from: 'd38t4-res-init', to: 'd38t4-res-e1' },
        { from: 'd38t4-res-e1', to: 'd38t4-res-e2' },
        { from: 'd38t4-res-e2', to: 'd38t4-res-e3' },
        { from: 'd38t4-res-e3', to: 'd38t4-res-e4' },
      ],
    },
  ],
};
