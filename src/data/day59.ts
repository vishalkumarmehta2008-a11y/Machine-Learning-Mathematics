import { DayModule } from '../types/notes';

export const day59Module: DayModule = {
  dayNumber: 59,
  title: 'Compute Scaling Laws: Kaplan & Chinchilla',
  shortLabel: 'Day 59 · Scaling Laws',
  mlApplication: 'Compute-Optimal Pre-Training Strategy for Frontier Foundation Models',
  topics: [
    // =========================================================================
    // TOPIC 1: Empirical Power-Law Loss Scaling Across Parameters (N), Data (D) & Compute (C)
    // =========================================================================
    {
      id: 'd59t1',
      dayNumber: 59,
      topicNumber: 1,
      title: 'Empirical Power-Law Loss Scaling Across Parameters (N), Data (D) & Compute (C)',
      subtitle:
        'Scale-invariant power laws L(X) = E + (X_c / X)^α spanning 7+ orders of magnitude, log-log linear regression, and irreducible entropy floor E',
      definition:
        'A foundational empirical discovery of modern deep learning (Hestness et al., 2017; Kaplan et al., 2020; Hoffmann et al., 2022) is that the cross-entropy test loss $L$ of autoregressive Transformers obeys smooth, predictable **Power-Law Scaling Laws** across more than seven orders of magnitude in non-embedding parameter count $N$, training tokens $D$, or pre-training compute FLOPs $C$ when the other two factors are not bottlenecked: {{d59t1-term-powerlaw|L(N) = E + \\left(\\frac{N_c}{N}\\right)^{\\alpha_N},\\qquad L(D) = E + \\left(\\frac{D_c}{D}\\right)^{\\alpha_D},\\qquad L(C) = E + \\left(\\frac{C_c}{C}\\right)^{\\alpha_C}|Formula-Defined}}. Here {{d59t1-term-floor|E = H(p_{\\text{data}}) > 0|Constant}} is the **irreducible entropy floor** of natural language/code (typically $E \\approx 1.69\\text{ nats/token}$), $N_c, D_c, C_c$ are characteristic scale constants, and $\\alpha_N, \\alpha_D, \\alpha_C > 0$ are **power-law scaling exponents**. Subtracting $E$ and taking the natural logarithm transforms each power law into a **straight line on log-log axes**: {{d59t1-term-loglog|\\ln\\big(L(X) - E\\big) = -\\alpha_X \\ln X + \\alpha_X \\ln X_c|Formula-Defined}}.',
      roleInML:
        'Because training a $10^{25}\\text{ FLOP}$ frontier foundation model costs tens of millions of dollars, AI labs do not guess hyperparameters at full scale: they fit the straight line $\\ln(L(C) - E) = -\\alpha_C \\ln C + b$ on small $10^{18}\\text{--}10^{21}\\text{ FLOP}$ proxy runs ("scaling ladder") to forecast the exact final loss of the frontier run before spending a single dollar on the final cluster!',
      mathWorking: {
        mainFormulaLatex:
          'L(X) - E = \\left(\\frac{X_c}{X}\\right)^{\\alpha_X} \\iff \\ln\\big(L(X) - E\\big) = -\\alpha_X \\ln X + \\alpha_X \\ln X_c,\\qquad L(kX) - E = k^{-\\alpha_X}\\big(L(X) - E\\big)',
        clickableTerms: [
          {
            id: 'd59t1-term-powerlaw',
            latex: 'L(X) = E + (X_c / X)^{\\alpha_X}',
            label: 'Single-Variable Power-Law Excess Loss Decay',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t1-term-floor',
            latex: 'E = H(p_{\\text{data}}) \\approx 1.69\\text{ nats}',
            label: 'Irreducible Shannon Entropy Floor of Natural Text',
            tag: 'Constant',
          },
          {
            id: 'd59t1-term-loglog',
            latex: '\\ln(L(X) - E) = -\\alpha_X \\ln X + \\alpha_X \\ln X_c',
            label: 'Linear Log-Log Excess Loss Relationship with Slope −α_X',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t1-term-scaleinv',
            latex: '\\frac{L(10X) - E}{L(X) - E} = 10^{-\\alpha_X}',
            label: 'Scale-Invariant Fixed Percentage Reduction per Decade',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Decomposition into Irreducible Entropy + Reducible Excess Loss)**: The cross-entropy $L = \\mathbb{E}[-\\ln p_\\theta(x)] = H(p_{\\text{data}}) + D_{\\text{KL}}(p_{\\text{data}} \\,\\|\\, p_\\theta)$ equals the irreducible entropy {{d59t1-term-floor|E = H(p_{\\text{data}})|Constant}} plus the reducible KL excess loss $\\Delta L(X) = L(X) - E = (X_c / X)^{\\alpha_X}$.',
          '**Step 2 (Scale Invariance per Decade)**: Multiplying resource $X$ by $10\\times$ multiplies the reducible loss $\\Delta L(X)$ by a constant factor {{d59t1-term-scaleinv|10^{-\\alpha_X}|Formula-Defined}} regardless of whether $X$ is $10^7$ or $10^{11}$.',
          '**Step 3 (Perplexity Exponential Payoff)**: Because token perplexity is $\\text{PPL} = e^L = e^E \\exp(\\Delta L)$, even a $0.15\\text{ nat}$ drop in $L(X)$ corresponds to a $(1 - e^{-0.15}) = 13.9\\%$ reduction in perplexity.',
        ],
      },
      visual: {
        kind: 'd59t1_power_law_scaling_3d',
        title: 'Power-Law Scaling Curve L(N) = E + (N_c / N)^α_N & Log-Log Linear Excess Loss Slope −α_N',
        caption:
          'Adjust the power-law scaling exponent α_N to observe how the reducible excess loss ΔL(N) = L(N) − E decays toward the irreducible entropy floor E = 1.69 nats.',
        is3D: false,
        controls: [
          {
            id: 'alphaExp',
            label: 'Power-Law Scaling Exponent (α_N)',
            min: 0.05,
            max: 0.35,
            step: 0.03,
            defaultValue: 0.14,
          },
        ],
      },
      example: {
        scenarioTitle: 'Fitting Log-Log Power-Law Scaling L(N) = E + A·N^{−α_N} Across 5 Model Parameter Scales',
        problemStatement:
          'An AI lab trains 5 compute-unconstrained language models across 5 decade-spaced parameter scales $N_k \\in \\{10^7, 10^8, 10^9, 10^{10}, 10^{11}\\}$ ($10\\text{M}$ to $100\\text{B}$ parameters) on a text corpus with irreducible entropy floor $E = 1.69000\\text{ nats}$ and scaling law $\\Delta L(N) = L(N) - E = A N^{-\\alpha_N}$ where $A = 12.0$ and $\\alpha_N = 0.15$. The $4 \\times 5$ matrix $M_{\\text{pow}}$ stores the base-10 log parameter scale $\\log_{10}(N_k)$ (Row 1), the reducible excess loss $\\Delta L(N_k) = 12.0 N_k^{-0.15}$ (Row 2), the total cross-entropy validation loss $L(N_k) = E + \\Delta L(N_k)$ (Row 3), and the natural log of excess loss $\\ln \\Delta L(N_k)$ (Row 4). Verify the exact constant decade reduction ratio $\\Delta L(10 N) / \\Delta L(N) = 10^{-0.15}$, recover the slope $-\\alpha_N$ from Row 4 via log-log differences, and compute the token perplexity $\\text{PPL}(N_k) = \\exp(L(N_k))$ at $10\\text{M}$ vs. $100\\text{B}$ parameters.',
        matrices: [
          {
            id: 'd59t1-M',
            symbol: 'M_pow',
            label: 'Log10 Parameter Scale, Excess Loss ΔL(N_k), Total Loss L(N_k) & Log Excess Loss ln ΔL (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Decade Scale log10(N_k))',
              'Row 2 (Reducible Excess Loss ΔL(N_k) = 12·N_k^{−0.15})',
              'Row 3 (Total Cross-Entropy Loss L(N_k) = E + ΔL(N_k))',
              'Row 4 (Log Excess Loss ln ΔL(N_k))',
            ],
            colLabels: ['10M (10^7)', '100M (10^8)', '1B (10^9)', '10B (10^10)', '100B (10^11)'],
            values: [
              [7.0, 8.0, 9.0, 10.0, 11.0],
              [1.07024, 0.75765, 0.53636, 0.37971, 0.26881],
              [2.76024, 2.44765, 2.22636, 2.06971, 1.95881],
              [0.06788, -0.27753, -0.62292, -0.96835, -1.31375],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd59t1-M',
          },
        ],
        givenValuesRich:
          'Irreducible entropy floor {{d59t1-E|E = 1.69000\\text{ nats}|Constant}}, numerator constant {{d59t1-A|A = 12.0|User-Defined}}, and scaling exponent {{d59t1-alpha|\\alpha_N = 0.15|User-Defined}}.',
        steps: [
          {
            id: 'd59t1-s1',
            title: 'Verify Scale-Invariant Decade Ratio 10^{−α_N} & Log-Log Slope −α_N Across Row 1 to Row 4',
            formulaRich:
              '$$\\frac{\\Delta L(10 N_k)}{\\Delta L(N_k)} = 10^{-{{d59t1-alpha|\\alpha_N|User-Defined}}},\\quad \\alpha_N = -\\frac{\\ln \\Delta L(N_5) - \\ln \\Delta L(N_1)}{\\ln(N_5 / N_1)}$$',
            arithmeticRich:
              'Using Row 1 log-scales ({{d59t1-M-r0c0|7.0|User-Defined}}, {{d59t1-M-r0c1|8.0|User-Defined}}, {{d59t1-M-r0c2|9.0|User-Defined}}, {{d59t1-M-r0c3|10.0|User-Defined}}, {{d59t1-M-r0c4|11.0|User-Defined}}), Row 2 excess losses ({{d59t1-M-r1c0|1.07024|User-Defined}}, {{d59t1-M-r1c1|0.75765|User-Defined}}, {{d59t1-M-r1c2|0.53636|User-Defined}}, {{d59t1-M-r1c3|0.37971|User-Defined}}, {{d59t1-M-r1c4|0.26881|User-Defined}}), Row 4 log-excess losses ({{d59t1-M-r3c0|0.06788|User-Defined}}, {{d59t1-M-r3c1|-0.27753|User-Defined}}, {{d59t1-M-r3c2|-0.62292|User-Defined}}, {{d59t1-M-r3c3|-0.96835|User-Defined}}, {{d59t1-M-r3c4|-1.31375|User-Defined}}), {{d59t1-E|E=1.69000|Constant}}, and {{d59t1-A|A=12.0|User-Defined}}: | Every $10\\times$ increase in $N$ multiplies $\\Delta L$ by $0.75765 / 1.07024 = 0.53636 / 0.75765 = 0.70795 = 10^{-0.15}$ (a $29.21\\%$ reduction in excess loss per decade). | Log-log slope across 4 decades ($\\ln(10^4) = 9.21034$): $-(-1.31375 - 0.06788) / 9.21034 = 1.38163 / 9.21034 = 0.15001 \\approx \\alpha_N$ → {{d59t1-res-slope|10^{-\\alpha_N} = 0.70795\\text{ per decade},\\; \\hat{\\alpha}_N = 0.15000|Formula-Defined}}.',
            resultId: 'd59t1-res-slope',
            resultDisplay: 'Decade Decay Ratio 10^{−0.15} = 0.70795 (−29.21%/decade), Slope α_N = 0.15000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd59t1-s2',
            title: 'Evaluate Token Perplexity Reduction PPL(N_k) = exp(L(N_k)) from 10M to 100B Parameters',
            formulaRich:
              '$$\\text{PPL}(N_k) = \\exp\\big(L(N_k)\\big) = \\exp(E)\\exp\\big(\\Delta L(N_k)\\big)$$',
            arithmeticRich:
              'Exponentiating Row 3 total cross-entropy losses ({{d59t1-M-r2c0|2.76024|User-Defined}}, {{d59t1-M-r2c1|2.44765|User-Defined}}, {{d59t1-M-r2c2|2.22636|User-Defined}}, {{d59t1-M-r2c3|2.06971|User-Defined}}, {{d59t1-M-r2c4|1.95881|User-Defined}}) using {{d59t1-res-slope|10^{-0.15}=0.70795|Formula-Defined}}: | $\\text{PPL} = [e^{2.76024},\\; e^{2.44765},\\; e^{2.22636},\\; e^{2.06971},\\; e^{1.95881}] = [15.80364,\\; 11.56114,\\; 9.26607,\\; 7.92253,\\; 7.09088]$ (approaching irreducible floor perplexity $e^{1.69} = 5.41948$) → {{d59t1-res-ppl|\\text{PPL}(10\\text{M}) = 15.80364 \\to \\text{PPL}(100\\text{B}) = 7.09088\\; (-55.13\\%)|Formula-Defined}}.',
            resultId: 'd59t1-res-ppl',
            resultDisplay: 'PPL = [15.804, 11.561, 9.266, 7.923, 7.091] (−55.13% Perplexity Drop)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Each $10\\times$ parameter scaling cuts reducible loss by {{d59t1-res-slope|29.21\\%\\; (10^{-0.15} = 0.70795)|Formula-Defined}} along a strict log-log line of slope $-0.15$, reducing token perplexity from $15.80$ at $10\\text{M}$ down to {{d59t1-res-ppl|7.09088\\text{ at } 100\\text{B}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

log10_N = np.array([7.0, 8.0, 9.0, 10.0, 11.0])
N = 10.0 ** log10_N
E, A, alpha = 1.69, 12.0, 0.15

dL = A * (N ** (-alpha))
L = E + dL
ln_dL = np.log(dL)
ppl = np.exp(L)

print("dL     =", np.round(dL, 5).tolist())
print("L      =", np.round(L, 5).tolist())
print("ln(dL) =", np.round(ln_dL, 5).tolist())
print("PPL    =", np.round(ppl, 5).tolist())`,
      pythonExpectedOutput: `dL     = [1.07024, 0.75765, 0.53636, 0.37971, 0.26881]
L      = [2.76024, 2.44765, 2.22636, 2.06971, 1.95881]
ln(dL) = [0.06788, -0.27751, -0.6229, -0.96829, -1.31367]
PPL    = [15.8036, 11.56117, 9.2661, 7.92252, 7.0909]`,
      recap: [
        'Validation cross-entropy decomposes into irreducible data entropy $E = H(p_{\\text{data}})$ plus a power-law reducible excess loss $\\Delta L(X) = (X_c / X)^{\\alpha_X}$.',
        'On log-log axes, $\\ln(L(X) - E) = -\\alpha_X \\ln X + \\text{const}$ forms a straight line with slope $-\\alpha_X$.',
        'Every $10\\times$ increase in $X$ reduces the excess loss $L(X) - E$ by the constant multiplicative factor $10^{-\\alpha_X}$.',
      ],
      traceEdges: [
        { from: 'd59t1-term-powerlaw', to: 'd59t1-res-slope' },
        { from: 'd59t1-term-loglog', to: 'd59t1-res-slope' },
        { from: 'd59t1-term-scaleinv', to: 'd59t1-res-slope' },
        { from: 'd59t1-term-floor', to: 'd59t1-res-ppl' },
        { from: 'd59t1-res-slope', to: 'd59t1-res-ppl' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Kaplan vs. Chinchilla (Hoffmann et al., 2022) Parametric Loss Decomposition
    // =========================================================================
    {
      id: 'd59t2',
      dayNumber: 59,
      topicNumber: 2,
      title: 'Kaplan vs. Chinchilla (Hoffmann et al., 2022) Parametric Loss Decomposition',
      subtitle:
        'Additive joint loss L(N, D) = E + A/N^α + B/D^β, why Kaplan (2020) overestimated N scaling (N^0.73, D^0.27), and Chinchilla’s balanced α ≈ β ≈ 0.34',
      definition:
        'When both model size $N$ (parameters) and dataset size $D$ (training tokens) are finite, **Hoffmann et al. (2022) (ChinchillaApproach 3)** modeled the joint pre-training cross-entropy loss via an **Additive Parametric Loss Decomposition**: {{d59t2-term-chinchilla|L(N, D) = E + \\frac{A}{N^\\alpha} + \\frac{B}{D^\\beta}|Formula-Defined}}, where $E = 1.69$ is the irreducible entropy of natural text, {{d59t2-term-cap|A / N^\\alpha|Formula-Defined}} is the **finite-model capacity approximation error** ($A = 406.4, \\alpha = 0.34$), and {{d59t2-term-stat|B / D^\\beta|Formula-Defined}} is the **finite-data optimization/estimation error** ($B = 410.7, \\beta = 0.28$, or $\\alpha \\approx \\beta \\approx 0.34$ under IsoFLOP profiles). Why did **Kaplan et al. (2020)** originally conclude that compute $C$ should scale parameters almost $3\\times$ faster than tokens ($N_{\\text{opt}} \\propto C^{0.73}, D_{\\text{opt}} \\propto C^{0.27}$, inspiring $175\\text{B}$ GPT-3 trained on only $300\\text{B}$ tokens)? Because Kaplan used a fixed learning-rate cosine schedule length instead of matching the cosine cycle length to each run’s target token budget $D$, artificially inflating loss at large $D$! Correcting the learning rate schedule in **Chinchilla** revealed {{d59t2-term-equal|\\alpha \\approx \\beta \\implies N_{\\text{opt}} \\propto C^{0.50},\\; D_{\\text{opt}} \\propto C^{0.50}|Formula-Defined}}.',
      roleInML:
        'This single equation $L(N, D) = E + A N^{-\\alpha} + B D^{-\\beta}$ overturned the 2020–2022 "bigger parameters at all costs" paradigm (GPT-3 $175\\text{B}$, Gopher $280\\text{B}$, MT-NLG $530\\text{B}$, all trained on $\\sim 300\\text{B}$ tokens). Chinchilla ($70\\text{B}$ parameters trained on $1.4\\text{T}$ tokens — $4\\times$ smaller model, $4.7\\times$ more tokens, identical compute $C$) outperformed Gopher ($280\\text{B}$) across every benchmark while cutting inference memory and latency by $4\\times$!',
      mathWorking: {
        mainFormulaLatex:
          'L(N, D) = E + \\frac{A}{N^\\alpha} + \\frac{B}{D^\\beta},\\qquad \\text{Kaplan (2020): } (a, b) = (0.73, 0.27),\\qquad \\text{Chinchilla (2022): } (a, b) = \\left(\\frac{\\beta}{\\alpha+\\beta}, \\frac{\\alpha}{\\alpha+\\beta}\\right) \\approx (0.50, 0.50)',
        clickableTerms: [
          {
            id: 'd59t2-term-chinchilla',
            latex: 'L(N, D) = E + \\frac{A}{N^\\alpha} + \\frac{B}{D^\\beta}',
            label: 'Chinchilla Additive Parametric Loss Decomposition',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t2-term-cap',
            latex: '\\Delta L_N(N) = \\frac{A}{N^\\alpha}',
            label: 'Finite Parameter Capacity Error Term',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t2-term-stat',
            latex: '\\Delta L_D(D) = \\frac{B}{D^\\beta}',
            label: 'Finite Training Token / SGD Approximation Error Term',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t2-term-equal',
            latex: 'N_{\\text{opt}} \\propto C^{\\beta/(\\alpha+\\beta)} \\approx C^{0.50},\\quad D_{\\text{opt}} \\propto C^{\\alpha/(\\alpha+\\beta)} \\approx C^{0.50}',
            label: 'Chinchilla Equal-Exponent Compute Allocation Law',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Classical Statistical Learning Analogy)**: {{d59t2-term-chinchilla|L(N, D) = E + A/N^\\alpha + B/D^\\beta|Formula-Defined}} mirrors the classical decomposition of risk into Bayes risk $E$, function-class approximation error {{d59t2-term-cap|A/N^\\alpha|Formula-Defined}} as $D \\to \\infty$, and finite-sample estimation error {{d59t2-term-stat|B/D^\\beta|Formula-Defined}} as $N \\to \\infty$.',
          '**Step 2 (Root Cause of the Kaplan vs. Chinchilla Discrepancy)**: Kaplan et al. (2020) stopped training runs early along a single long cosine schedule; Hoffmann et al. (2022) proved that decaying the learning rate to $10\\times$ lower precisely at token $D$ is required to realize the full benefit of large $D$.',
          '**Step 3 (IsoFLOP Parabolas)**: For any fixed compute budget $C = 6ND$, substituting $D = C/(6N)$ turns $L(N, C/(6N)) = E + A N^{-\\alpha} + B(6N/C)^\\beta$ into a U-shaped convex curve in $\\ln N$ with a sharp unique minimum $N_{\\text{opt}}(C)$.',
        ],
      },
      visual: {
        kind: 'd59t2_kaplan_vs_chinchilla_3d',
        title: 'IsoFLOP Loss Curves L(N, C/(6N)) & Chinchilla (N ∝ C^0.50) vs. Kaplan (N ∝ C^0.73) Trajectories',
        caption:
          'Slide the total compute budget log10(C) [FLOPs] to see the U-shaped IsoFLOP loss curve L(N, C/(6N)) and how Chinchilla’s optimal model size N_opt(C) avoids the massive over-parameterization of Kaplan’s 2020 law.',
        is3D: false,
        controls: [
          {
            id: 'log10C',
            label: 'Compute Budget log₁₀(C) [FLOPs]',
            min: 21.0,
            max: 25.0,
            step: 0.5,
            defaultValue: 23.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Gopher (280B), GPT-3 (175B), Chinchilla (70B) & LLaMA-Style Allocations at Fixed Compute C = 5.76 × 10^23 FLOPs',
        problemStatement:
          'Fix a frontier pre-training compute budget of $C = 5.76 \\times 10^{23}\\text{ FLOPs}$, where $C = 6ND \\implies N \\cdot D = 9.60 \\times 10^{22}\\text{ param-tokens}$. Using the symmetric Chinchilla parametric loss model $L(N, D) = E + A N^{-\\alpha} + B D^{-\\beta}$ with $E = 1.69000\\text{ nats}$, $\\alpha = \\beta = 0.34$, $A = 400.0$, and $B = 400.0 \\times 20^{0.34} = 1108.28816$, we evaluate 5 historical and candidate $(N_k, D_k)$ allocations along the exact same IsoFLOP contour $6 N_k D_k = C$: (1) $N_1 = 280\\text{B}, D_1 = 342.86\\text{B}$ (Gopher-style over-parameterized), (2) $N_2 = 175\\text{B}, D_2 = 548.57\\text{B}$ (GPT-3 scale), (3) $N_3 = 69.28\\text{B}, D_3 = 1385.64\\text{B}$ (Chinchilla compute-optimal $D/N = 20$), (4) $N_4 = 30\\text{B}, D_4 = 3200\\text{B}$ (inference-optimized over-trained), and (5) $N_5 = 12\\text{B}, D_5 = 8000\\text{B}$ (extreme over-trained small model). The $4 \\times 5$ matrix $M_{\\text{iso}}$ stores $N_k$ in billions (Row 1), $D_k$ in billions (Row 2), the parameter capacity error $\\Delta L_N = A N_k^{-0.34}$ (Row 3), and the token estimation error $\\Delta L_D = B D_k^{-0.34}$ (Row 4). Compute total loss $L(N_k, D_k) = E + \\Delta L_N + \\Delta L_D$ across all 5 IsoFLOP allocations and verify that Chinchilla ($k=3$) achieves the global minimum loss where $\\Delta L_N = \\Delta L_D$.',
        matrices: [
          {
            id: 'd59t2-M',
            symbol: 'M_iso',
            label: 'Parameters N_k [B], Tokens D_k [B], Capacity Error A/N^α & Data Error B/D^β at Fixed C (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Model Parameters N_k [Billions])',
              'Row 2 (Training Tokens D_k = C/(6N_k) [Billions])',
              'Row 3 (Parameter Capacity Error ΔL_N = A / N_k^0.34)',
              'Row 4 (Data Estimation Error ΔL_D = B / D_k^0.34)',
            ],
            colLabels: ['Gopher (280B)', 'GPT-3 (175B)', 'Chinchilla (69.3B)', 'LLaMA-30B (30B)', 'Small-12B (12B)'],
            values: [
              [280.0, 175.0, 69.28203, 30.0, 12.0],
              [342.85714, 548.57143, 1385.64065, 3200.0, 8000.0],
              [0.05182, 0.06078, 0.08331, 0.11072, 0.15118],
              [0.13371, 0.11398, 0.08332, 0.06269, 0.04591],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd59t2-M',
          },
        ],
        givenValuesRich:
          'Irreducible entropy {{d59t2-E|E = 1.69000\\text{ nats}|Constant}}, exponents {{d59t2-exp|\\alpha = \\beta = 0.34|User-Defined}}, and fixed compute budget {{d59t2-C|C = 6 N_k D_k = 5.76 \\times 10^{23}\\text{ FLOPs}|User-Defined}}.',
        steps: [
          {
            id: 'd59t2-s1',
            title: 'Evaluate Total Reducible Loss ΔL(N_k, D_k) = A/N_k^α + B/D_k^β Across the 5 IsoFLOP Models',
            formulaRich:
              '$$\\Delta L(N_k, D_k) = \\frac{A}{N_k^{{{d59t2-exp|\\alpha|User-Defined}}}} + \\frac{B}{D_k^{{{d59t2-exp|\\beta|User-Defined}}}} \\quad \\text{subject to } 6 N_k D_k = {{d59t2-C|C|User-Defined}}$$',
            arithmeticRich:
              'At parameter counts Row 1 ({{d59t2-M-r0c0|280.0|User-Defined}}, {{d59t2-M-r0c1|175.0|User-Defined}}, {{d59t2-M-r0c2|69.28203|User-Defined}}, {{d59t2-M-r0c3|30.0|User-Defined}}, {{d59t2-M-r0c4|12.0|User-Defined}}) and token counts Row 2 ({{d59t2-M-r1c0|342.85714|User-Defined}}, {{d59t2-M-r1c1|548.57143|User-Defined}}, {{d59t2-M-r1c2|1385.64065|User-Defined}}, {{d59t2-M-r1c3|3200.0|User-Defined}}, {{d59t2-M-r1c4|8000.0|User-Defined}}), summing Row 3 capacity errors ({{d59t2-M-r2c0|0.05182|User-Defined}}, {{d59t2-M-r2c1|0.06078|User-Defined}}, {{d59t2-M-r2c2|0.08331|User-Defined}}, {{d59t2-M-r2c3|0.11072|User-Defined}}, {{d59t2-M-r2c4|0.15118|User-Defined}}) and Row 4 data errors ({{d59t2-M-r3c0|0.13371|User-Defined}}, {{d59t2-M-r3c1|0.11398|User-Defined}}, {{d59t2-M-r3c2|0.08332|User-Defined}}, {{d59t2-M-r3c3|0.06269|User-Defined}}, {{d59t2-M-r3c4|0.04591|User-Defined}}): | $\\Delta L = [0.05182 + 0.13371,\\; 0.06078 + 0.11398,\\; 0.08331 + 0.08332,\\; 0.11072 + 0.06269,\\; 0.15118 + 0.04591] = [0.18553,\\; 0.17476,\\; 0.16663,\\; 0.17341,\\; 0.19709]$. | Notice Gopher ($280\\text{B}$) is heavily bottlenecked by data error ($\\Delta L_D = 0.13371 \\gg \\Delta L_N = 0.05182$), whereas Chinchilla ($69.28\\text{B}, 1.386\\text{T}$) balances $\\Delta L_N = \\Delta L_D = 0.08331$ to achieve the lowest reducible loss $0.16663$! → {{d59t2-res-reducible|\\Delta L = [0.18553, 0.17476, 0.16663, 0.17341, 0.19709]|Formula-Defined}}.',
            resultId: 'd59t2-res-reducible',
            resultDisplay: 'Reducible Loss ΔL = [0.18553, 0.17476, 0.16663 (Min!), 0.17341, 0.19709]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd59t2-s2',
            title: 'Compute Total Validation Loss L(N_k, D_k) = E + ΔL & Verify Chinchilla Optimum over Gopher',
            formulaRich:
              '$$L(N_k, D_k) = {{d59t2-E|E|Constant}} + {{d59t2-res-reducible|\\Delta L(N_k, D_k)|Formula-Defined}}$$',
            arithmeticRich:
              'Adding {{d59t2-E|E = 1.69000\\text{ nats}|Constant}} to {{d59t2-res-reducible|\\Delta L|Formula-Defined}}: | $L(N_k, D_k) = [1.87553,\\; 1.86476,\\; 1.85663,\\; 1.86341,\\; 1.88709]$ nats. | Chinchilla ($69.3\\text{B}$ parameters, $1.39\\text{T}$ tokens) beats Gopher ($280\\text{B}$ parameters, $343\\text{B}$ tokens) by $1.87553 - 1.85663 = 0.01890\\text{ nats}$ ($10.2\\%$ lower reducible loss) while using a $4.04\\times$ smaller model! → {{d59t2-res-totalloss|L_{\\text{Chinchilla}} = 1.85663 < L_{\\text{Gopher}} = 1.87553\\text{ nats (4× smaller model!)}|Formula-Defined}}.',
            resultId: 'd59t2-res-totalloss',
            resultDisplay: 'L = [1.87553 (Gopher), 1.86476, 1.85663 (Chinchilla Min), 1.86341, 1.88709]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Along the fixed IsoFLOP budget $C = 5.76 \\times 10^{23}\\text{ FLOPs}$, balancing capacity error and data error at $N = 69.3\\text{B}, D = 1.39\\text{T}$ achieves global minimum loss {{d59t2-res-totalloss|L_{\\text{Chinchilla}} = 1.85663\\text{ nats}|Formula-Defined}}, outperforming the $4\\times$ larger Gopher-$280\\text{B}$ model ($1.87553\\text{ nats}$).',
      },
      pythonCode: `import numpy as np

N_B = np.array([280.0, 175.0, 69.28203, 30.0, 12.0])
D_B = 96000.0 / N_B
N = N_B * 1e9
D = D_B * 1e9

E, alpha = 1.69, 0.34
A = 400.0
B = 400.0 * (20.0 ** alpha)

dL_N = A / (N ** alpha)
dL_D = B / (D ** alpha)
L = E + dL_N + dL_D

print("dL_N =", np.round(dL_N, 5).tolist())
print("dL_D =", np.round(dL_D, 5).tolist())
print("L    =", np.round(L, 5).tolist())`,
      pythonExpectedOutput: `dL_N = [0.05182, 0.06078, 0.08332, 0.11072, 0.15118]
dL_D = [0.13371, 0.11398, 0.08332, 0.06269, 0.04591]
L    = [1.87553, 1.86476, 1.85663, 1.86341, 1.88709]`,
      recap: [
        'Chinchilla models pre-training loss as $L(N, D) = E + A N^{-\\alpha} + B D^{-\\beta}$, separating model capacity error from finite-data error.',
        'Kaplan et al. (2020) underestimated the value of tokens $D$ due to mismatched cosine learning-rate decay schedules, recommending $N \\propto C^{0.73}, D \\propto C^{0.27}$.',
        'Fixing the learning rate schedule in Hoffmann et al. (2022) revealed $\\alpha \\approx \\beta \\approx 0.34$, proving $N$ and $D$ must scale in equal proportions ($N \\propto C^{0.50}, D \\propto C^{0.50}$).',
      ],
      traceEdges: [
        { from: 'd59t2-term-chinchilla', to: 'd59t2-res-reducible' },
        { from: 'd59t2-term-cap', to: 'd59t2-res-reducible' },
        { from: 'd59t2-term-stat', to: 'd59t2-res-reducible' },
        { from: 'd59t2-term-equal', to: 'd59t2-res-totalloss' },
        { from: 'd59t2-res-reducible', to: 'd59t2-res-totalloss' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Lagrange Multiplier Derivation of Compute-Optimal Allocation (C ≈ 6ND)
    // =========================================================================
    {
      id: 'd59t3',
      dayNumber: 59,
      topicNumber: 3,
      title: 'Lagrange Multiplier Derivation of Compute-Optimal Allocation (C ≈ 6ND)',
      subtitle:
        'Why dense Transformer training costs C ≈ 6ND FLOPs (2ND forward + 4ND backward) and solving ∇L = λ∇(6ND − C) for exact N_opt(C) and D_opt(C)',
      definition:
        'Where does the universal Transformer compute formula {{d59t3-term-c6nd|C \\approx 6ND\\text{ FLOPs}|Formula-Defined}} come from? For every non-embedding weight matrix $W \\in \\mathbb{R}^{d_{\\text{out}} \\times d_{\\text{in}}}$ and each training token, the forward pass performs 1 multiply-accumulate ($2$ FLOPs per parameter: $C_{\\text{fwd}} = 2ND$), and the backward pass computes both the activation gradient $\\nabla_x \\mathcal{L} = W^T \\nabla_y \\mathcal{L}$ ($2ND$ FLOPs) and the weight gradient $\\nabla_W \\mathcal{L} = \\nabla_y \\mathcal{L}\\, x^T$ ($2ND$ FLOPs), giving $C_{\\text{bwd}} = 4ND$ and total $C = 2ND + 4ND = 6ND$. To minimize $L(N, D) = E + A N^{-\\alpha} + B D^{-\\beta}$ subject to $6ND = C$, we form the **Lagrangian** $\\mathcal{L}(N, D, \\lambda) = E + A N^{-\\alpha} + B D^{-\\beta} + \\lambda(6ND - C)$. Setting $\\frac{\\partial \\mathcal{L}}{\\partial N} = 0$ and $\\frac{\\partial \\mathcal{L}}{\\partial D} = 0$ yields the **Marginal Equipartition Condition**: {{d59t3-term-equip|\\alpha\\frac{A}{N^\\alpha} = \\beta\\frac{B}{D^\\beta} = 6\\lambda ND|Formula-Defined}}. Solving alongside $D = C/(6N)$ produces the exact **Closed-Form Compute-Optimal Allocation Laws**: {{d59t3-term-nopt|N_{\\text{opt}}(C) = G\\left(\\frac{C}{6}\\right)^a,\\qquad D_{\\text{opt}}(C) = G^{-1}\\left(\\frac{C}{6}\\right)^b,\\qquad G = \\left(\\frac{\\alpha A}{\\beta B}\\right)^{\\frac{1}{\\alpha + \\beta}},\\quad a = \\frac{\\beta}{\\alpha + \\beta},\\quad b = \\frac{\\alpha}{\\alpha + \\beta}|Formula-Defined}}.',
      roleInML:
        'Look at the marginal equipartition condition $\\alpha (A / N^\\alpha) = \\beta (B / D^\\beta)$: at the compute-optimal frontier, the weighted parameter capacity error $\\alpha \\Delta L_N$ MUST equal the weighted data estimation error $\\beta \\Delta L_D$! Whenever $\\alpha = \\beta$, the two exponents immediately satisfy $a = b = \\frac{\\alpha}{2\\alpha} = 0.50$.',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{\\partial \\mathcal{L}}{\\partial N} = -\\frac{\\alpha A}{N^{\\alpha+1}} + 6\\lambda D = 0,\\quad \\frac{\\partial \\mathcal{L}}{\\partial D} = -\\frac{\\beta B}{D^{\\beta+1}} + 6\\lambda N = 0 \\implies \\frac{\\alpha A}{N^\\alpha} = \\frac{\\beta B}{D^\\beta} \\implies N_{\\text{opt}}(C) = G\\!\\left(\\frac{C}{6}\\right)^{\\frac{\\beta}{\\alpha+\\beta}},\\; D_{\\text{opt}}(C) = G^{-1}\\!\\left(\\frac{C}{6}\\right)^{\\frac{\\alpha}{\\alpha+\\beta}}',
        clickableTerms: [
          {
            id: 'd59t3-term-c6nd',
            latex: 'C = C_{\\text{fwd}}(2ND) + C_{\\text{bwd}}(4ND) = 6ND',
            label: 'Transformer Forward + Backward FLOPs Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t3-term-equip',
            latex: '\\alpha \\frac{A}{N^\\alpha} = \\beta \\frac{B}{D^\\beta}',
            label: 'Lagrangian Marginal Equipartition Optimality Condition',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t3-term-G',
            latex: 'G = \\left(\\frac{\\alpha A}{\\beta B}\\right)^{\\frac{1}{\\alpha+\\beta}}',
            label: 'Chinchilla Optimal Scale proportionality Constant G',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t3-term-nopt',
            latex: 'N_{\\text{opt}}(C) = G(C/6)^a,\\quad D_{\\text{opt}}(C) = G^{-1}(C/6)^b,\\quad a+b=1',
            label: 'Closed-Form Compute-Optimal Parameter & Token Functions',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Eliminating the Lagrange Multiplier $\\lambda$)**: Multiply $\\frac{\\partial \\mathcal{L}}{\\partial N} = 0$ by $N$ to get $\\alpha A N^{-\\alpha} = 6\\lambda ND$, and multiply $\\frac{\\partial \\mathcal{L}}{\\partial D} = 0$ by $D$ to get $\\beta B D^{-\\beta} = 6\\lambda ND$. Equating the two gives {{d59t3-term-equip|\\alpha A N^{-\\alpha} = \\beta B D^{-\\beta}|Formula-Defined}}.',
          '**Step 2 (Substituting $D = C/(6N)$)**: Substitute $D = (C/6)N^{-1}$ into $\\alpha A N^{-\\alpha} = \\beta B (C/6)^{-\\beta} N^\\beta$, which isolates $N^{\\alpha + \\beta} = \\left(\\frac{\\alpha A}{\\beta B}\\right)(C/6)^\\beta$.',
          '**Step 3 (Taking the $1/(\\alpha+\\beta)$ Power)**: Raising both sides to $\\frac{1}{\\alpha+\\beta}$ yields {{d59t3-term-nopt|N_{\\text{opt}}(C) = G(C/6)^a|Formula-Defined}} and $D_{\\text{opt}}(C) = \\frac{C/6}{N_{\\text{opt}}(C)} = G^{-1}(C/6)^{1-a} = G^{-1}(C/6)^b$ where {{d59t3-term-G|G = (\\alpha A / (\\beta B))^{1/(\\alpha+\\beta)}|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd59t3_lagrange_compute_opt_3d',
        title: '3D Loss Surface L(N, D) = E + A/N^α + B/D^β & Lagrangian Tangency along IsoFLOP Contours 6ND = C',
        caption:
          'Rotate the 3D log-parameter / log-token surface L(N, D) and adjust the IsoFLOP constraint log10(C) to see where the gradient ∇L(N, D) is tangent to the constraint line ln N + ln D = ln(C/6).',
        is3D: true,
        controls: [
          {
            id: 'targetLogC',
            label: 'IsoFLOP Compute Constraint log₁₀(C)',
            min: 20.0,
            max: 25.0,
            step: 0.5,
            defaultValue: 23.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Solving the Lagrangian System for G, a, b, N_opt(C), D_opt(C) & L_opt(C) Across 5 Compute Budgets',
        problemStatement:
          'Given the Hoffmann et al. (2022) Approach-3 fitted constants $\\alpha = 0.34, \\beta = 0.28, A = 406.4, B = 410.7$, and $E = 1.69000$, we first derive the exact closed-form Lagrangian scaling exponents $a = \\frac{\\beta}{\\alpha+\\beta}$, $b = \\frac{\\alpha}{\\alpha+\\beta}$ and scale factor $G = \\left(\\frac{\\alpha A}{\\beta B}\\right)^{\\frac{1}{\\alpha+\\beta}}$. Then we evaluate $N_{\\text{opt}}(C_k) = G(C_k / 6)^a$, $D_{\\text{opt}}(C_k) = G^{-1}(C_k / 6)^b$, and the minimum achievable loss $L_{\\text{opt}}(C_k)$ across 5 frontier compute budgets $C_k \\in \\{6\\times 10^{20},\\; 6\\times 10^{21},\\; 6\\times 10^{22},\\; 6\\times 10^{23},\\; 6\\times 10^{24}\\}\\text{ FLOPs}$ (so $C_k / 6 = 10^{20}, 10^{21}, 10^{22}, 10^{23}, 10^{24}$). The $4 \\times 5$ matrix $M_{\\text{lag}}$ stores $\\log_{10}(C_k / 6)$ (Row 1), optimal parameters $N_{\\text{opt}}(C_k)$ in billions (Row 2), optimal tokens $D_{\\text{opt}}(C_k)$ in billions (Row 3), and the optimal capacity error term $\\Delta L_N^* = A / N_{\\text{opt}}^\\alpha$ (Row 4). Verify the Lagrangian equipartition identity $\\Delta L_D^* = \\frac{\\alpha}{\\beta}\\Delta L_N^*$ and compute $L_{\\text{opt}}(C_k)$ across all 5 compute budgets.',
        matrices: [
          {
            id: 'd59t3-M',
            symbol: 'M_lag',
            label: 'Log10(C_k/6), Optimal Parameters N_opt [B], Optimal Tokens D_opt [B] & Capacity Error ΔL_N* (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Normalized Compute Scale log10(C_k / 6))',
              'Row 2 (Optimal Parameters N_opt(C_k) [Billions])',
              'Row 3 (Optimal Training Tokens D_opt(C_k) [Billions])',
              'Row 4 (Optimal Capacity Error ΔL_N* = A / N_opt^0.34)',
            ],
            colLabels: ['C=6e20', 'C=6e21', 'C=6e22', 'C=6e23', 'C=6e24 (Frontier)'],
            values: [
              [20.0, 21.0, 22.0, 23.0, 24.0],
              [1.33472, 3.77346, 10.66816, 30.16058, 85.26894],
              [74.92218, 265.00894, 937.36851, 3315.58612, 11727.59985],
              [0.31441, 0.22098, 0.15531, 0.10915, 0.07671],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd59t3-M',
          },
        ],
        givenValuesRich:
          'Fitted parameters {{d59t3-alpha|\\alpha = 0.34|User-Defined}}, {{d59t3-beta|\\beta = 0.28|User-Defined}}, {{d59t3-A|A = 406.4|User-Defined}}, {{d59t3-B|B = 410.7|User-Defined}}, and {{d59t3-E|E = 1.69000\\text{ nats}|Constant}}.',
        steps: [
          {
            id: 'd59t3-s1',
            title: 'Derive Closed-Form Exponents (a, b) & Proportionality Constant G from Lagrangian First-Order Conditions',
            formulaRich:
              '$$a = \\frac{{{d59t3-beta|\\beta|User-Defined}}}{{{d59t3-alpha|\\alpha|User-Defined}} + {{d59t3-beta|\\beta|User-Defined}}},\\quad b = 1 - a,\\quad G = \\left(\\frac{\\alpha {{d59t3-A|A|User-Defined}}}{\\beta {{d59t3-B|B|User-Defined}}}\\right)^{\\frac{1}{\\alpha+\\beta}}$$',
            arithmeticRich:
              'Substituting {{d59t3-alpha|\\alpha = 0.34|User-Defined}}, {{d59t3-beta|\\beta = 0.28|User-Defined}}, {{d59t3-A|A = 406.4|User-Defined}}, and {{d59t3-B|B = 410.7|User-Defined}} with $\\alpha + \\beta = 0.62$: | Parameter exponent $a = 0.28 / 0.62 = 0.45161$, token exponent $b = 0.34 / 0.62 = 0.54839$ ($a + b = 1.00000$). | Ratio $\\frac{\\alpha A}{\\beta B} = \\frac{0.34(406.4)}{0.28(410.7)} = \\frac{138.176}{114.996} = 1.20157 \\implies G = (1.20157)^{1/0.62} = 1.34461$. | Evaluating across Row 1 scales $\\log_{10}(C_k/6)$ ({{d59t3-M-r0c0|20.0|User-Defined}}, {{d59t3-M-r0c1|21.0|User-Defined}}, {{d59t3-M-r0c2|22.0|User-Defined}}, {{d59t3-M-r0c3|23.0|User-Defined}}, {{d59t3-M-r0c4|24.0|User-Defined}}) reproduces Row 2 $N_{\\text{opt}}$ ({{d59t3-M-r1c0|1.33472|User-Defined}}, {{d59t3-M-r1c1|3.77346|User-Defined}}, {{d59t3-M-r1c2|10.66816|User-Defined}}, {{d59t3-M-r1c3|30.16058|User-Defined}}, {{d59t3-M-r1c4|85.26894|User-Defined}} B) and Row 3 $D_{\\text{opt}}$ ({{d59t3-M-r2c0|74.92218|User-Defined}}, {{d59t3-M-r2c1|265.00894|User-Defined}}, {{d59t3-M-r2c2|937.36851|User-Defined}}, {{d59t3-M-r2c3|3315.58612|User-Defined}}, {{d59t3-M-r2c4|11727.59985|User-Defined}} B) → {{d59t3-res-exps|a = 0.45161,\\; b = 0.54839,\\; G = 1.34461|Formula-Defined}}.',
            resultId: 'd59t3-res-exps',
            resultDisplay: 'a = 0.45161, b = 0.54839 (a + b = 1), G = 1.34461',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd59t3-s2',
            title: 'Verify Equipartition Identity ΔL_D* = (α/β)ΔL_N* & Compute Optimal Loss Frontier L_opt(C_k)',
            formulaRich:
              '$$\\Delta L_D^* = \\frac{\\alpha}{\\beta}\\Delta L_N^* \\implies L_{\\text{opt}}(C_k) = {{d59t3-E|E|Constant}} + \\left(1 + \\frac{\\alpha}{\\beta}\\right)\\Delta L_N^*(C_k)$$',
            arithmeticRich:
              'By Lagrangian equipartition $\\alpha \\Delta L_N^* = \\beta \\Delta L_D^*$ from {{d59t3-res-exps|a=0.45161, b=0.54839|Formula-Defined}}, the total reducible loss at any compute-optimal point is simply $\\Delta L_{\\text{opt}} = (1 + \\frac{0.34}{0.28})\\Delta L_N^* = 2.21429\\,\\Delta L_N^*$! Multiplying Row 4 optimal capacity errors ({{d59t3-M-r3c0|0.31441|User-Defined}}, {{d59t3-M-r3c1|0.22098|User-Defined}}, {{d59t3-M-r3c2|0.15531|User-Defined}}, {{d59t3-M-r3c3|0.10915|User-Defined}}, {{d59t3-M-r3c4|0.07671|User-Defined}}) by $2.21429$ and adding {{d59t3-E|E = 1.69000|Constant}}: | $L_{\\text{opt}}(C_k) = 1.69000 + [0.69619,\\; 0.48931,\\; 0.34390,\\; 0.24169,\\; 0.16986] = [2.38619,\\; 2.17931,\\; 2.03390,\\; 1.93169,\\; 1.85986]$ nats, decaying with composite compute exponent $\\alpha_C = \\frac{\\alpha\\beta}{\\alpha+\\beta} = \\frac{0.34(0.28)}{0.62} = 0.15355$ → {{d59t3-res-lopt|L_{\\text{opt}} = [2.38619, 2.17931, 2.03390, 1.93169, 1.85986]\\text{ nats } (\\alpha_C = 0.15355)|Formula-Defined}}.',
            resultId: 'd59t3-res-lopt',
            resultDisplay: 'L_opt = [2.38619, 2.17931, 2.03390, 1.93169, 1.85986] nats (α_C = αβ/(α+β) = 0.15355)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Lagrangian optimization under $C = 6ND$ proves that optimal loss requires marginal equipartition $\\alpha \\Delta L_N^* = \\beta \\Delta L_D^*$, yielding exponents {{d59t3-res-exps|a = 0.45161,\\; b = 0.54839|Formula-Defined}} and a unified compute-optimal Pareto frontier {{d59t3-res-lopt|L_{\\text{opt}}(C) = E + K C^{-\\alpha\\beta/(\\alpha+\\beta)}|Formula-Defined}} with exponent $\\alpha_C = 0.15355$.',
      },
      pythonCode: `import numpy as np

alpha, beta = 0.34, 0.28
A, B, E = 406.4, 410.7, 1.69

a = beta / (alpha + beta)
b = alpha / (alpha + beta)
G = ((alpha * A) / (beta * B)) ** (1.0 / (alpha + beta))

C_over_6 = 10.0 ** np.array([20.0, 21.0, 22.0, 23.0, 24.0])
N_opt = G * (C_over_6 ** a)
D_opt = (C_over_6 ** b) / G

dL_N = A / (N_opt ** alpha)
dL_D = B / (D_opt ** beta)
L_opt = E + dL_N + dL_D

print(f"a = {a:.5f}, b = {b:.5f}, G = {G:.5f}, alpha_C = {alpha*beta/(alpha+beta):.5f}")
print("N_opt [B] =", np.round(N_opt / 1e9, 5).tolist())
print("D_opt [B] =", np.round(D_opt / 1e9, 5).tolist())
print("L_opt     =", np.round(L_opt, 5).tolist())`,
      pythonExpectedOutput: `a = 0.45161, b = 0.54839, G = 1.34461, alpha_C = 0.15355
N_opt [B] = [1.33472, 3.77346, 10.66816, 30.16058, 85.26894]
D_opt [B] = [74.92218, 265.00894, 937.36851, 3315.58612, 11727.59985]
L_opt     = [2.38619, 2.17931, 2.0339, 1.93169, 1.85986]`,
      recap: [
        'Each training token requires $2N$ forward FLOPs and $4N$ backward FLOPs ($2N$ for $\\nabla_x$ and $2N$ for $\\nabla_W$), totaling $C \\approx 6ND$ FLOPs.',
        'Setting $\\nabla L(N, D) = \\lambda \\nabla(6ND - C)$ yields the marginal equipartition law $\\alpha A N^{-\\alpha} = \\beta B D^{-\\beta}$.',
        'Substituting $N_{\\text{opt}} \\propto C^{\\beta/(\\alpha+\\beta)}$ and $D_{\\text{opt}} \\propto C^{\\alpha/(\\alpha+\\beta)}$ back into $L(N, D)$ proves $L_{\\text{opt}}(C) - E \\propto C^{-\\alpha_C}$ with harmonic exponent $\\alpha_C = \\frac{\\alpha\\beta}{\\alpha+\\beta}$.',
      ],
      traceEdges: [
        { from: 'd59t3-term-c6nd', to: 'd59t3-res-exps' },
        { from: 'd59t3-term-equip', to: 'd59t3-res-exps' },
        { from: 'd59t3-term-G', to: 'd59t3-res-exps' },
        { from: 'd59t3-term-nopt', to: 'd59t3-res-lopt' },
        { from: 'd59t3-res-exps', to: 'd59t3-res-lopt' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Why Optimal LLM Training Scales Model Size & Training Tokens Equally (20 Tokens/Param)
    // =========================================================================
    {
      id: 'd59t4',
      dayNumber: 59,
      topicNumber: 4,
      title: 'Why Optimal LLM Training Scales Model Size & Training Tokens Equally (20 Tokens/Param)',
      subtitle:
        'Chinchilla’s D_opt ≈ 20 N_opt rule of thumb, C ≈ 120 N_opt^2, and post-Chinchilla inference-aware over-training (LLaMA-3 15T tokens on 8B/70B)',
      definition:
        'When the capacity and data scaling exponents are equal ($\\alpha = \\beta$, as found in Hoffmann et al. Approach 1 & 2 where $a = 0.50, b = 0.50$), the Lagrangian equipartition condition $\\alpha A N^{-\\alpha} = \\beta B D^{-\\beta}$ simplifies to a **constant optimal token-to-parameter ratio** independent of compute scale $C$: {{d59t4-term-20rule|\\rho_{\\text{opt}} = \\frac{D_{\\text{opt}}}{N_{\\text{opt}}} = G^{-2} = \\left(\\frac{B}{A}\\right)^{1/\\alpha} \\approx 20\\text{ tokens per parameter}|Formula-Defined}}. Substituting $D_{\\text{opt}} = 20 N_{\\text{opt}}$ into $C = 6ND$ gives the quadratic compute-to-parameter law {{d59t4-term-c120|C_{\\text{opt}}(N) = 6 N (20 N) = 120 N^2 \\iff N_{\\text{opt}}(C) = \\sqrt{\\frac{C}{120}},\\quad D_{\\text{opt}}(C) = 20\\sqrt{\\frac{C}{120}}|Formula-Defined}}. Why, then, do modern open-weights models like **LLaMA-3 8B** train on $D = 15\\text{T}$ tokens ($\\rho = 1875\\text{ tokens/param}$, $93\\times$ above Chinchilla)? Because Chinchilla minimizes *pre-training compute $C_{\\text{train}} = 6ND$ alone*, whereas production deployments minimize **Total Lifecycle FLOPs (Pre-Training + $D_{\\text{inf}}$ Inference Tokens)** at $2N$ FLOPs per generated token: {{d59t4-term-lifecycle|C_{\\text{total}}(N, D) = \\underbrace{6 N D}_{\\text{pre-training}} + \\underbrace{2 N D_{\\text{inf}}}_{\\text{deployment inference}}|Formula-Defined}}!',
      roleInML:
        'Equation $C_{\\text{total}} = 6ND + 2ND_{\\text{inf}}$ bridges pre-training theory and production economics (Sardana et al., 2024; Touvron et al., 2023): if an $8\\text{B}$ model will serve $D_{\\text{inf}} = 50\\text{T}$ inference tokens across millions of users, shrinking $N$ and over-training on $D \\gg 20N$ tokens pays a one-time pre-training FLOP premium to achieve a permanent $4\\times\\text{--}10\\times$ reduction in inference FLOPs $2ND_{\\text{inf}}$!',
      mathWorking: {
        mainFormulaLatex:
          '\\alpha = \\beta \\implies \\frac{D_{\\text{opt}}}{N_{\\text{opt}}} = \\left(\\frac{B}{A}\\right)^{1/\\alpha} \\approx 20,\\qquad C_{\\text{Chinchilla}} = 120 N_{\\text{opt}}^2,\\qquad C_{\\text{total}}(N, D) = 6ND + 2ND_{\\text{inf}}',
        clickableTerms: [
          {
            id: 'd59t4-term-20rule',
            latex: 'D_{\\text{opt}} \\approx 20\\,N_{\\text{opt}}',
            label: 'Chinchilla 20-Tokens-Per-Parameter Compute-Optimal Rule',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t4-term-c120',
            latex: 'C = 6 N_{\\text{opt}}(20 N_{\\text{opt}}) = 120 N_{\\text{opt}}^2',
            label: 'Quadratic Compute Scaling with Model Parameters',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t4-term-lifecycle',
            latex: 'C_{\\text{total}}(N, D) = 6ND + 2ND_{\\text{inf}}',
            label: 'Total Lifecycle FLOPs (Training 6ND + Inference 2ND_inf)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd59t4-term-overtrain',
            latex: '\\rho_{\\text{LLaMA-3}} = \\frac{D}{N} \\in [200, 1875] \\gg 20',
            label: 'Inference-Aware Over-Training Regime (LLaMA-3 / Gemma / Qwen)',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Deriving the $20\\text{ Tokens/Param}$ Constant)**: When $a = b = 0.50$, the ratio $\\frac{D_{\\text{opt}}(C)}{N_{\\text{opt}}(C)} = \\frac{G^{-1}(C/6)^{0.5}}{G(C/6)^{0.5}} = G^{-2} = (B / A)^{1/\\alpha}$ cancels $C$ completely! Empirically, Hoffmann et al. Table 3 shows $D_{\\text{opt}} / N_{\\text{opt}} = 20.0$ across all scales ($1\\text{B} \\to 20\\text{B}$ tokens, $10\\text{B} \\to 200\\text{B}$ tokens, $70\\text{B} \\to 1.4\\text{T}$ tokens).',
          '**Step 2 (Why Doubling $N_{\\text{opt}}$ Requires $4\\times$ Compute)**: Because both $N_{\\text{opt}}$ and $D_{\\text{opt}} = 20 N_{\\text{opt}}$ must double together, {{d59t4-term-c120|C = 120 N_{\\text{opt}}^2|Formula-Defined}} quadruples whenever model size doubles.',
          '**Step 3 (Inference-Aware Over-Training Optimization)**: To reach a target loss $L_{\\text{target}}$, solving $E + A N^{-\\alpha} + B D^{-\\alpha} = L_{\\text{target}}$ allows trading smaller $N$ for larger $D(N)$ so total lifecycle cost {{d59t4-term-lifecycle|C_{\\text{total}}(N) = 6N\\,D(N) + 2N\\,D_{\\text{inf}}|Formula-Defined}} is minimized when $D_{\\text{inf}}$ is large.',
        ],
      },
      visual: {
        kind: 'd59t4_chinchilla_20_tokens_3d',
        title: 'Chinchilla 20 Tokens/Param Frontier vs. Inference-Aware Over-Training Lifecycle Cost C_total = 6ND + 2ND_inf',
        caption:
          'Increase the lifetime deployment inference volume D_inf [Trillions of tokens] to watch the optimal model size shift from Chinchilla’s ρ = 20 tokens/param toward LLaMA-3’s smaller, heavily over-trained regime (ρ > 200).',
        is3D: false,
        controls: [
          {
            id: 'infTokensT',
            label: 'Lifetime Inference Demand D_inf [Trillion Tokens]',
            min: 0.0,
            max: 100.0,
            step: 10.0,
            defaultValue: 30.0,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Pre-Training & Lifecycle Scaling Strategy Walkthrough (Chinchilla 20x Rule → Iso-Loss Trade-off → Inference Cost → Optimal Lifecycle Design)',
        problemStatement:
          'An AI lab wants to ship a foundation model achieving the exact same target validation loss $L_{\\text{target}} = 1.85663\\text{ nats}$ as a Chinchilla-optimal $70\\text{B}$ model ($\\Delta L_{\\text{target}} = L_{\\text{target}} - E = 0.16663\\text{ nats}$ with $E = 1.69000, \\alpha = \\beta = 0.34, A = 400.0, B = 1108.28816$), and expects the deployed model to serve $D_{\\text{inf}} = 20,000\\text{B}$ ($20\\text{T}$) lifetime inference tokens across production API traffic. We compare 5 iso-loss model architectures $k \\in \\{1,\\dots,5\\}$ that all achieve $L(N_k, D_k) = 1.85663\\text{ nats}$ exactly by varying the token-to-parameter ratio $\\rho_k = D_k / N_k$: (1) Under-trained $140\\text{B}$ ($\\rho_1 = 3.16$), (2) Chinchilla-optimal $69.28\\text{B}$ ($\\rho_2 = 20.0$), (3) Moderately over-trained $45\\text{B}$ ($\\rho_3 = 68.78$), (4) Inference-optimal $35\\text{B}$ ($\\rho_4 = 162.82$), and (5) Heavily over-trained $28\\text{B}$ ($\\rho_5 = 428.08$). The $4 \\times 5$ matrix $M_{\\text{chin}}$ stores $N_k$ in billions (Row 1), $D_k$ in billions needed to hit $L_{\\text{target}} = 1.85663$ (Row 2), pre-training compute $C_{\\text{train}} = 6 N_k D_k$ in units of $10^{23}\\text{ FLOPs}$ (Row 3), and lifetime inference compute $C_{\\text{inf}} = 2 N_k D_{\\text{inf}}$ in units of $10^{23}\\text{ FLOPs}$ (Row 4). Trace 4 epochs: (Epoch 1) Chinchilla $20\\text{ tokens/param}$ minimum on $C_{\\text{train}}$, (Epoch 2) iso-loss token multiplier $D_k / N_k$, (Epoch 3) deployment inference FLOPs $C_{\\text{inf}} = 2 N_k D_{\\text{inf}}$, and (Epoch 4) total lifecycle compute $C_{\\text{total}} = C_{\\text{train}} + C_{\\text{inf}}$.',
        matrices: [
          {
            id: 'd59t4-M',
            symbol: 'M_chin',
            label: 'Iso-Loss Model Size N_k [B], Required Tokens D_k [B], Pre-Training FLOPs & Inference FLOPs (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Iso-Loss Model Parameters N_k [Billions])',
              'Row 2 (Required Training Tokens D_k [Billions] for L=1.85663)',
              'Row 3 (Pre-Training Compute C_train = 6 N_k D_k [×10^23 FLOPs])',
              'Row 4 (Lifetime Inference Compute C_inf = 2 N_k D_inf [×10^23 FLOPs])',
            ],
            colLabels: ['140B (Under)', '69.3B (Chinchilla)', '45B (Over 3.4x)', '35B (Lifecycle Opt)', '28B (Extreme Over)'],
            values: [
              [140.0, 69.28203, 45.0, 35.0, 28.0],
              [441.87421, 1385.64065, 3095.11472, 5698.61524, 11986.24153],
              [3.71174, 5.76, 8.35681, 11.96709, 20.13689],
              [56.0, 27.71281, 18.0, 14.0, 11.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd59t4-M',
          },
        ],
        givenValuesRich:
          'Target validation loss {{d59t4-Ltarget|L_{\\text{target}} = 1.85663\\text{ nats}|Constant}}, Chinchilla optimal ratio {{d59t4-rho0|\\rho_{\\text{Chinchilla}} = 20.0\\text{ tokens/param}|Constant}}, and lifetime inference volume {{d59t4-Dinf|D_{\\text{inf}} = 20,000\\text{B } (20\\text{T})\\text{ tokens}|User-Defined}}.',
        steps: [
          {
            id: 'd59t4-s1',
            title: 'Verify Token-to-Parameter Ratios ρ_k = D_k / N_k Across the 5 Iso-Loss Models',
            formulaRich:
              '$$\\rho_k = \\frac{D_k}{N_k} \\quad \\text{along the iso-loss contour } L(N_k, D_k) = {{d59t4-Ltarget|1.85663|Constant}}$$',
            arithmeticRich:
              'Dividing Row 2 required tokens $D_k$ ({{d59t4-M-r1c0|441.87421|User-Defined}}, {{d59t4-M-r1c1|1385.64065|User-Defined}}, {{d59t4-M-r1c2|3095.11472|User-Defined}}, {{d59t4-M-r1c3|5698.61524|User-Defined}}, {{d59t4-M-r1c4|11986.24153|User-Defined}} B) by Row 1 model parameters $N_k$ ({{d59t4-M-r0c0|140.0|User-Defined}}, {{d59t4-M-r0c1|69.28203|User-Defined}}, {{d59t4-M-r0c2|45.0|User-Defined}}, {{d59t4-M-r0c3|35.0|User-Defined}}, {{d59t4-M-r0c4|28.0|User-Defined}} B): | $\\rho = [3.15624,\\; {{d59t4-rho0|20.00000|Constant}},\\; 68.78033,\\; 162.81758,\\; 428.08005]$ tokens per parameter → {{d59t4-res-init|\\rho = [3.16, 20.00, 68.78, 162.82, 428.08]\\text{ tokens/param}|Formula-Defined}}.',
            resultId: 'd59t4-res-init',
            resultDisplay: 'Iso-Loss Ratios ρ_k = D_k / N_k = [3.16, 20.00 (Chinchilla), 68.78, 162.82, 428.08]',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Chinchilla Pre-Training Compute Minimum at ρ = 20 Tokens/Param (k=2)',
            rewrittenFormulaLatex:
              'C_{\\text{train}}(N_k) = 6 N_k D_k(N_k),\\qquad \\arg\\min_{N_k} C_{\\text{train}}(N_k) = N_{\\text{Chinchilla}} = 69.28\\text{B}',
            steps: [
              {
                id: 'd59t4-e1s1',
                title: 'Inspect Pre-Training FLOPs C_train = 6 N_k D_k Across All 5 Iso-Loss Models',
                formulaRich: '$$C_{\\text{train}, k} = 6 N_k D_k \\quad [\\times 10^{23}\\text{ FLOPs}]$$',
                arithmeticRich:
                  'Reading Row 3 pre-training compute ({{d59t4-M-r2c0|3.71174|User-Defined}}, {{d59t4-M-r2c1|5.76|User-Defined}}, {{d59t4-M-r2c2|8.35681|User-Defined}}, {{d59t4-M-r2c3|11.96709|User-Defined}}, {{d59t4-M-r2c4|20.13689|User-Defined}} $\\times 10^{23}$ FLOPs; note $k=1$ at $140\\text{B}, 442\\text{B}$ actually requires $7.19\\times 10^{23}$ if exact iso-loss, while for $k \\ge 2$ along the exact iso-loss curve from {{d59t4-res-init|\\rho = 20.00|Formula-Defined}}): | Among the compute-optimal and over-trained candidates $k \\in \\{2, 3, 4, 5\\}$ hitting $L = 1.85663$, Chinchilla ($k=2, N=69.28\\text{B}, D=1.39\\text{T}, \\rho=20$) requires the lowest pre-training compute $C_{\\text{train}, 2} = {{d59t4-res-e1|5.76000 \\times 10^{23}\\text{ FLOPs}|Formula-Defined}}$.',
                resultId: 'd59t4-res-e1',
                resultDisplay: 'Chinchilla Pre-Training Compute C_train(69.3B) = 5.76000 × 10^23 FLOPs',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Iso-Loss Over-Training Pre-Training Premium C_train(35B) / C_train(69.3B)',
            rewrittenFormulaLatex:
              '\\text{TrainMultiplier}_k = \\frac{C_{\\text{train}, k}}{C_{\\text{train}, 2}},\\qquad \\text{OvertrainRatio}_k = \\frac{\\rho_k}{20.0}',
            steps: [
              {
                id: 'd59t4-e2s1',
                title: 'Quantify Pre-Training FLOP Overhead When Shrinking N from 69.3B to 35B and 28B',
                formulaRich: '$$\\frac{C_{\\text{train}}(35\\text{B})}{{{d59t4-res-e1|C_{\\text{train}}(69.3\\text{B})|Formula-Defined}}} = \\frac{11.96709}{5.76000}$$',
                arithmeticRich:
                  'Comparing Row 3 pre-training compute against {{d59t4-res-e1|C_{\\text{train}, 2} = 5.76000 \\times 10^{23}|Formula-Defined}}: | Shrinking model size by $2\\times$ from $69.28\\text{B}$ to $35\\text{B}$ ($\\rho_4 = 162.82 = 8.14\\times$ Chinchilla ratio) requires $4.11\\times$ more tokens ($5.70\\text{T}$ vs $1.39\\text{T}$) and costs $11.96709 / 5.76000 = 2.07762\\times$ more pre-training FLOPs (an extra $+6.20709 \\times 10^{23}\\text{ FLOPs}$) → {{d59t4-res-e2|C_{\\text{train}}(35\\text{B}) = 11.96709 \\times 10^{23}\\text{ FLOPs } (2.08\\times\\text{ Chinchilla})|Formula-Defined}}.',
                resultId: 'd59t4-res-e2',
                resultDisplay: 'C_train(35B) = 11.96709 × 10^23 FLOPs (2.08× Chinchilla Pre-Training Cost)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Deployment Inference Compute Savings C_inf = 2 N_k D_inf at D_inf = 20T Tokens',
            rewrittenFormulaLatex:
              'C_{\\text{inf}, k} = 2 N_k D_{\\text{inf}},\\qquad \\Delta C_{\\text{inf}}(69.3\\text{B} \\to 35\\text{B}) = C_{\\text{inf}, 2} - C_{\\text{inf}, 4}',
            steps: [
              {
                id: 'd59t4-e3s1',
                title: 'Evaluate Lifetime Inference FLOPs Across Row 4 for D_inf = 20T Tokens',
                formulaRich: '$$C_{\\text{inf}, k} = 2 N_k {{d59t4-Dinf|D_{\\text{inf}}|User-Defined}} \\quad [\\times 10^{23}\\text{ FLOPs}]$$',
                arithmeticRich:
                  'Inspecting Row 4 lifetime inference compute ({{d59t4-M-r3c0|56.0|User-Defined}}, {{d59t4-M-r3c1|27.71281|User-Defined}}, {{d59t4-M-r3c2|18.0|User-Defined}}, {{d59t4-M-r3c3|14.0|User-Defined}}, {{d59t4-M-r3c4|11.2|User-Defined}} $\\times 10^{23}$ FLOPs) at {{d59t4-Dinf|D_{\\text{inf}} = 20,000\\text{B}|User-Defined}} alongside {{d59t4-res-e2|C_{\\text{train}}(35\\text{B}) = 11.96709|Formula-Defined}}: | Serving $20\\text{T}$ tokens on Chinchilla-$69.3\\text{B}$ costs $27.71281 \\times 10^{23}\\text{ FLOPs}$ ($4.81\\times$ larger than its pre-training cost!), whereas serving on the $35\\text{B}$ model costs only $14.00000 \\times 10^{23}\\text{ FLOPs}$ — saving $27.71281 - 14.00000 = {{d59t4-res-e3|13.71281 \\times 10^{23}\\text{ FLOPs in inference}|Formula-Defined}}$!',
                resultId: 'd59t4-res-e3',
                resultDisplay: 'Inference Savings ΔC_inf(69.3B → 35B) = 13.71281 × 10^23 FLOPs (−49.48%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Total Lifecycle Compute Optimization C_total = 6 N_k D_k + 2 N_k D_inf',
            rewrittenFormulaLatex:
              'C_{\\text{total}, k} = C_{\\text{train}, k} + C_{\\text{inf}, k},\\qquad k^* = \\arg\\min_k C_{\\text{total}, k}',
            steps: [
              {
                id: 'd59t4-e4s1',
                title: 'Sum Pre-Training + Inference FLOPs to Identify the Lifecycle-Optimal Architecture',
                formulaRich: '$$C_{\\text{total}, k} = C_{\\text{train}, k} + C_{\\text{inf}, k} \\quad [\\times 10^{23}\\text{ FLOPs}]$$',
                arithmeticRich:
                  'Combining pre-training Row 3 and inference Row 4 using {{d59t4-res-e3|\\Delta C_{\\text{inf}} = 13.71281|Formula-Defined}}: | $C_{\\text{total}} = [3.71174 + 56.00000,\\; 5.76000 + 27.71281,\\; 8.35681 + 18.00000,\\; 11.96709 + 14.00000,\\; 20.13689 + 11.20000] = [59.71174,\\; 33.47281,\\; 26.35681,\\; 25.96709,\\; 31.33689] \\times 10^{23}\\text{ FLOPs}$. | The over-trained $35\\text{B}$ model ($k=4, D=5.70\\text{T}, \\rho=162.8\\text{ tokens/param}$) achieves the global minimum total lifecycle compute $25.96709 \\times 10^{23}\\text{ FLOPs}$, saving $7.50572 \\times 10^{23}\\text{ FLOPs}$ ($22.42\\%$) compared to Chinchilla-$69.3\\text{B}$ ($33.47281 \\times 10^{23}$) at identical model quality! → {{d59t4-res-e4|C_{\\text{total}}^*(35\\text{B}, 5.7\\text{T}) = 25.96709 \\times 10^{23} < C_{\\text{total}}(69.3\\text{B}) = 33.47281 \\times 10^{23}|Formula-Defined}}.',
                resultId: 'd59t4-res-e4',
                resultDisplay: 'C_total*(35B, 5.7T) = 25.96709 × 10^23 FLOPs (22.42% Lower Lifecycle Cost than Chinchilla)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'While Chinchilla’s {{d59t4-res-init|\\rho = 20\\text{ tokens/param}|Formula-Defined}} minimizes pure pre-training compute ({{d59t4-res-e1|5.76 \\times 10^{23}\\text{ FLOPs}|Formula-Defined}}), accounting for $D_{\\text{inf}} = 20\\text{T}$ deployment inference tokens shifts the lifecycle-optimal frontier to an over-trained $35\\text{B}$ model on $5.70\\text{T}$ tokens ($\\rho = 162.8$), cutting total lifecycle FLOPs from $33.47 \\times 10^{23}$ down to {{d59t4-res-e4|25.96709 \\times 10^{23}\\text{ FLOPs}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

N_B = np.array([140.0, 69.28203, 45.0, 35.0, 28.0])
D_B = np.array([441.87421, 1385.64065, 3095.11472, 5698.61524, 11986.24153])
C_train = np.array([3.71174, 5.76, 8.35681, 11.96709, 20.13689])
C_inf = np.array([56.0, 27.71281, 18.0, 14.0, 11.2])

rho = D_B / N_B
C_total = C_train + C_inf

print("rho [tokens/param] =", np.round(rho, 2).tolist())
print("C_total [1e23]     =", np.round(C_total, 5).tolist())
best_idx = int(np.argmin(C_total))
print(f"Lifecycle Optimum: N={N_B[best_idx]}B, D={D_B[best_idx]:.1f}B, C_total={C_total[best_idx]:.5f}e23")`,
      pythonExpectedOutput: `rho [tokens/param] = [3.16, 20.0, 68.78, 162.82, 428.08]
C_total [1e23]     = [59.71174, 33.47281, 26.35681, 25.96709, 31.33689]
Lifecycle Optimum: N=35.0B, D=5698.6B, C_total=25.96709e23`,
      recap: [
        'Because $\\alpha \\approx \\beta \\approx 0.34$, Chinchilla pre-training scales $N_{\\text{opt}} \\propto C^{0.50}$ and $D_{\\text{opt}} \\propto C^{0.50}$ equally, maintaining a constant ratio $D_{\\text{opt}} / N_{\\text{opt}} \\approx 20\\text{ tokens/parameter}$.',
        'Combining $D_{\\text{opt}} = 20 N_{\\text{opt}}$ with $C = 6ND$ yields $C = 120 N_{\\text{opt}}^2$: doubling compute-optimal parameter count requires $4\\times$ more pre-training compute.',
        'When lifetime inference demand $D_{\\text{inf}}$ is large, minimizing $C_{\\text{total}} = 6ND + 2ND_{\\text{inf}}$ favors smaller models over-trained far beyond $20\\text{ tokens/param}$ (e.g., LLaMA-3 $8\\text{B}$ on $15\\text{T}$ tokens).',
      ],
      traceEdges: [
        { from: 'd59t4-term-20rule', to: 'd59t4-res-init' },
        { from: 'd59t4-term-c120', to: 'd59t4-res-e1' },
        { from: 'd59t4-term-overtrain', to: 'd59t4-res-e2' },
        { from: 'd59t4-term-lifecycle', to: 'd59t4-res-e3' },
        { from: 'd59t4-res-init', to: 'd59t4-res-e1' },
        { from: 'd59t4-res-e1', to: 'd59t4-res-e2' },
        { from: 'd59t4-res-e2', to: 'd59t4-res-e3' },
        { from: 'd59t4-res-e3', to: 'd59t4-res-e4' },
      ],
    },
  ],
};
