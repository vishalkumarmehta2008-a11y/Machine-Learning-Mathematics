import type { DayModule } from '../types/notes';

export const day28Module: DayModule = {
  dayNumber: 28,
  title: 'LR Schedules: Warmup, Cosine & Scaling Laws',
  shortLabel: 'LR Warmup, Cosine & Scaling',
  mlApplication: 'Multi-GPU Distributed LLM Training Recipes (LLaMA-3, GPT-4)',
  topics: [
    {
      id: 'd28t1',
      dayNumber: 28,
      topicNumber: 1,
      title: 'Failure of Constant Learning Rates at Random Initialization & Late Convergence',
      subtitle: 'Too Large at High Early Curvature (η ≥ 2/L₁ Diverges) vs. Noise-Ball Plateau r ≈ √(ησ²/B) Near Convergence',
      definition:
        'A static constant learning rate faces an irreconcilable dilemma across training phases. At random initialization, sharp Hessian curvature $L_{\\text{init}}$ sets a tight stability limit $\\eta < 2/L_{\\text{init}}$, causing large constant $\\eta$ to **diverge** ($|1 - \\eta L_1| > 1$). Conversely, late in training when gradients shrink toward the flat valley ($L_{\\text{late}} \\ll L_{\\text{init}}$), keeping $\\eta$ large traps iterates inside a wide stochastic noise ball of radius $r = \\sqrt{\\eta\\sigma^2/B}$.',
      roleInML:
        'Establishes why every modern foundation model replaces constant $\\eta$ with dynamic schedules—starting gentle, peaking cleanly, and decaying toward zero.',
      mathWorking: {
        mainFormulaLatex:
          '|1 - \\eta L_{\\text{init}}| > 1 \\;\\text{(Early Blow-Up)} \\qquad\\text{and}\\qquad r_{\\text{floor}} = \\sqrt{\\frac{\\eta \\sigma^2}{B}} \\;\\text{(Late Noise Floor)}',
        clickableTerms: [
          { id: 'd28t1-term-blow', latex: '\\eta > 2 / L_{\\text{init}} \\;\\Rightarrow\\; \\text{Divergence}', label: 'Early Curvature Instability Bound' },
          { id: 'd28t1-term-noise', latex: 'r = \\sqrt{\\eta\\sigma^2 / B}', label: 'Late SGD Noise Floor Radius' },
        ],
        explanationSteps: [
          'Evaluate the early stability ceiling $2/L_1 = 0.10811$ on Row 1 vs. constant $\\eta = 0.14$ to expose {{d28t1-term-blow|exponential oscillation factor 1.5900× > 1|Formula-Defined}}.',
          'Measure the late-stage contraction factor $0.7760$ and irreducible {{d28t1-term-noise|noise-ball plateau r = 0.05292|Formula-Defined}} blocking fine convergence.',
        ],
      },
      visual: {
        kind: 'd28t1_constant_lr_flaw_3d',
        title: 'Constant Learning Rate Dilemma: Early Instability vs. Late Noise Floor',
        caption:
          'Slide constant learning rate η to inspect early amplification |1 − η L₁| crossing 1.0 alongside rising late noise-ball radius.',
        is3D: false,
        controls: [
          { id: 'etaConst', label: 'Constant LR η', min: 0.02, max: 0.20, step: 0.01, defaultValue: 0.14 },
        ],
      },
      example: {
        scenarioTitle: 'Constant LR η = 0.14 Across Early Sharp vs. Late Flat Curvature Phases',
        problemStatement:
          'Given $4 \\times 5$ phase-curvature matrix $X$ from random init ($L_1 = 18.5$) down to late flat valley ($L_4 = 1.6$), test constant $\\eta = 0.14$ ($\\sigma^2 = 0.64, B = 32$) over test perturbations $u = [0.5, 0.35, -0.25, 0.4, -0.15]^T$ ($b = 0.0$).',
        matrices: [
          {
            id: 'd28t1-mat-X',
            symbol: 'X',
            label: 'Training-Phase Hessian Spectrum Matrix (4×5)',
            rowLabels: ['Init Sharp L₁', 'Early Mid', 'Mid Plateau', 'Late Valley L₄'],
            colLabels: ['λ₁', 'λ₂', 'λ₃', 'λ₄', 'λ₅'],
            values: [
              [18.5, 14.2, 11.4, 8.6, 5.1],
              [9.8, 7.3, 6.2, 4.9, 3.1],
              [4.5, 3.4, 2.7, 1.9, 1.2],
              [1.6, 1.1, 0.8, 0.5, 0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd28t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Phase Test Perturbations u (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd28t1-w1', symbol: 'u₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd28t1-w2', symbol: 'u₂', value: 0.35, tag: 'User-Defined' },
              { id: 'd28t1-w3', symbol: 'u₃', value: -0.25, tag: 'User-Defined' },
              { id: 'd28t1-w4', symbol: 'u₄', value: 0.4, tag: 'User-Defined' },
              { id: 'd28t1-w5', symbol: 'u₅', value: -0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd28t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Constant learning rate {{d28t1-eta|η = 0.14|User-Defined}}; gradient noise {{d28t1-sig|σ² = 0.64|User-Defined}}; batch size {{d28t1-B|B = 32|Constant}}.',
        steps: [
          {
            id: 'd28t1-s1',
            title: 'Check Early Stability Limit 2/L₁ Against Constant η = 0.14',
            formulaRich: 'Evaluate $2/L_1$ from $L_1 = 18.5$ and amplification $|1 - \\eta L_1|$.',
            arithmeticRich:
              'Init Stability Limit 2 / L₁ = 2 / 18.5 = 0.10811 < η = 0.14! | Amplification Factor |1 − 0.14(18.5)| = |−1.5900| = 1.5900× > 1 (Early Oscillation & Loss Spike!).',
            resultId: 'd28t1-res-blow',
            resultDisplay: '2/L₁ = 0.10811 < 0.14 ⇒ 1.5900× Blow-Up',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd28t1-s2',
            title: 'Measure Late-Stage Contraction & Non-Vanishing Noise Floor',
            formulaRich: 'Evaluate $|1 - \\eta L_4|$ at $L_4 = 1.6$ and steady-state noise radius $r = \\sqrt{\\eta\\sigma^2/B}$.',
            arithmeticRich:
              'Late Contraction |1 − 0.14(1.6)| = 0.7760 (< 1 Stable) | Persistent Noise Radius r = √(0.14 × 0.64 / 32) = √(0.0028) = 0.05292 (Cannot Settle Into Basin Floor!).',
            resultId: 'd28t1-res-floor',
            resultDisplay: 'Late Amp=0.7760 | Noise Plateau r=0.05292',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Constant $\\eta=0.14$ exceeds {{d28t1-res-blow|early limit 2/L₁ = 0.10811 (1.59× blowup)|Formula-Defined}} at start yet still leaves {{d28t1-res-floor|irreducible noise r = 0.05292|Formula-Defined}} at end.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [18.5, 14.2, 11.4, 8.6, 5.1],
    [ 9.8,  7.3,  6.2, 4.9, 3.1],
    [ 4.5,  3.4,  2.7, 1.9, 1.2],
    [ 1.6,  1.1,  0.8, 0.5, 0.3]
], dtype=np.float64)
eta, sig2, B = 0.14, 0.64, 32
L1, L4 = X[0, 0], X[3, 0]
print(f"Init 2/L1 = {2/L1:.5f} | |1 - eta*L1| = {abs(1 - eta*L1):.4f}")
print(f"Late |1 - eta*L4| = {abs(1 - eta*L4):.4f} | Noise r = {np.sqrt(eta*sig2/B):.5f}")`,
      pythonExpectedOutput: `Init 2/L1 = 0.10811 | |1 - eta*L1| = 1.5900
Late |1 - eta*L4| = 0.7760 | Noise r = 0.05292`,
      recap: [
        'Early training exhibits steep random-init curvature ($2/L_1$ small), causing large initial steps to diverge.',
        'Late training needs small $\\eta_t \\to 0$ to shrink the SGD noise ball $\\sqrt{\\eta\\sigma^2/B}$ into the global minimum.',
      ],
      traceEdges: [
        { from: 'd28t1-eta', to: 'd28t1-res-blow' },
        { from: 'd28t1-sig', to: 'd28t1-res-floor' },
        { from: 'd28t1-B', to: 'd28t1-res-floor' },
        { from: 'd28t1-w1', to: 'd28t1-res-blow' },
        { from: 'd28t1-w2', to: 'd28t1-res-blow' },
        { from: 'd28t1-w3', to: 'd28t1-res-blow' },
        { from: 'd28t1-w4', to: 'd28t1-res-blow' },
        { from: 'd28t1-w5', to: 'd28t1-res-blow' },
        { from: 'd28t1-b', to: 'd28t1-res-blow' },
        { from: 'd28t1-term-blow', to: 'd28t1-res-blow' },
        { from: 'd28t1-res-blow', to: 'd28t1-res-floor' },
        { from: 'd28t1-term-noise', to: 'd28t1-res-floor' },
      ],
    },
    {
      id: 'd28t2',
      dayNumber: 28,
      topicNumber: 2,
      title: 'Linear Warmup (η_max · t/T_w) for Stabilizing Early AdamW Moments',
      subtitle: 'Ramping Step Size Gradually While Adaptive Second Moment v̂_t Has High Variance Across Initial Mini-Batches',
      definition:
        'At steps $t = 1, 2, \\dots, T_w$, Adam’s second-moment EMA $v_t = \\beta_2 v_{t-1} + (1 - \\beta_2) g_t^2$ has seen only a handful of spiky initial gradients near random weights, giving $\\hat{v}_t$ extreme variance and erratic preconditioning. **Linear Warmup** scales $\\eta_t = \\eta_{\\max} \\cdot (t / T_w)$, suppressing the step magnitude $\\|\\eta_t g_t\\|$ by $75\\%$ on Step 1 until $m_t, v_t$ accumulate reliable curvature statistics.',
      roleInML:
        'Mandatory first 500–2,000 steps in Transformer pre-training (GPT, LLaMA, ViT)—eliminating early attention logit explosions without sacrificing peak learning rate.',
      mathWorking: {
        mainFormulaLatex:
          '\\eta_t = \\eta_{\\max} \\cdot \\frac{t}{T_w} \\quad (1 \\le t \\le T_w),\\qquad \\text{StepNorm}_t = \\eta_t \\|g_t\\|_2 \\ll \\eta_{\\max}\\|g_t\\|_2',
        clickableTerms: [
          { id: 'd28t2-term-ramp', latex: '\\eta_t = \\eta_{\\max}(t / T_w)', label: 'Linear Warmup Ramp' },
          { id: 'd28t2-term-clamp', latex: '\\text{Step}_1 = 0.05527 \\ll 0.22109', label: '75% Step Spike Suppression' },
        ],
        explanationSteps: [
          'Compute {{d28t2-term-ramp|linear ramp η_t = 0.04 · t/4|Formula-Defined}} across warmup steps $t = 1 \\dots 4$.',
          'Measure ||g_t||₂ across rows of spiky gradient trace $G$ to verify {{d28t2-term-clamp|Step-1 jump clamped from 0.22109 down to 0.05527|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd28t2_linear_warmup_3d',
        title: 'Linear Warmup Suppression: Warmed Step η_t ||g_t|| vs. Unwarmed Spike η_max ||g_t||',
        caption:
          'Adjust peak learning rate η_max to watch linear warmup damp early spiky steps until gradient norms calm by t = T_w.',
        is3D: false,
        controls: [
          { id: 'etaMax', label: 'Peak LR η_max', min: 0.01, max: 0.10, step: 0.01, defaultValue: 0.04 },
        ],
      },
      example: {
        scenarioTitle: '4-Step Linear Warmup Ramping Into Peak η_max = 0.04 Under Spiky Init Gradients',
        problemStatement:
          'Given $4 \\times 5$ early gradient trace $G$ with spiky step-1 gradients ($g_1 = [3.4, 2.8, 1.9, 2.3, 1.5]^T$) calming by step 4 and baseline weights $w_0 = [0.2, -0.3, 0.5, -0.1, 0.4]^T$ ($b=0$), compare warmed step norms vs. unwarmed $\\eta_{\\max} = 0.04$ over $T_w = 4$ steps.',
        matrices: [
          {
            id: 'd28t2-mat-G',
            symbol: 'G',
            label: 'Early Training Spiky Gradient Trace (4×5)',
            rowLabels: ['Step t=1', 'Step t=2', 'Step t=3', 'Step t=4'],
            colLabels: ['g₁', 'g₂', 'g₃', 'g₄', 'g₅'],
            values: [
              [3.4, 2.8, 1.9, 2.3, 1.5],
              [2.7, 2.1, 1.6, 1.8, 1.2],
              [1.4, 1.1, 0.9, 1.3, 0.8],
              [0.7, 0.6, 0.5, 0.4, 0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd28t2-G',
          },
        ],
        weightLayers: [
          {
            layerName: 'Transformer Init Weights w₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd28t2-w1', symbol: 'w₁', value: 0.2, tag: 'User-Defined' },
              { id: 'd28t2-w2', symbol: 'w₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd28t2-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd28t2-w4', symbol: 'w₄', value: -0.1, tag: 'User-Defined' },
              { id: 'd28t2-w5', symbol: 'w₅', value: 0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd28t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Peak learning rate {{d28t2-emax|η_max = 0.04|User-Defined}}; warmup horizon {{d28t2-Tw|T_w = 4|Constant}}.',
        steps: [
          {
            id: 'd28t2-s1',
            title: 'Compute Warmup Ramp η_t & Gradient Norms ||g_t||₂',
            formulaRich: 'Evaluate $\\eta_t = 0.04(t/4)$ and Euclidean norm $\\|g_t\\|_2$ at $t=1,2,3,4$.',
            arithmeticRich:
              't=1: η₁ = 0.0100, ||g₁||₂ = 5.5272 | t=2: η₂ = 0.0200, ||g₂||₂ = 4.3520 | t=3: η₃ = 0.0300, ||g₃||₂ = 2.5120 | t=4: η₄ = 0.0400, ||g₄||₂ = 1.1619.',
            resultId: 'd28t2-res-ramp',
            resultDisplay: 'η_t: 0.01 → 0.02 → 0.03 → 0.04 as ||g|| calms',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd28t2-s2',
            title: 'Compare Warmed Step Norm η_t||g_t|| Against Unwarmed Shock η_max||g_t||',
            formulaRich: 'Check parameter jump size at steps 1–4 with vs. without linear warmup.',
            arithmeticRich:
              't=1 Warmed: 0.01(5.5272) = 0.05527 vs Unwarmed: 0.04(5.5272) = 0.22109 (−75% spike suppression!) | t=2 Warmed: 0.08704 vs Unwarmed: 0.17408 (−50%) | t=3 Warmed: 0.07536 | t=4 Transition: Both hit 0.04648 seamlessly.',
            resultId: 'd28t2-res-step',
            resultDisplay: 'Step-1 Jump 0.05527 vs 0.22109 Unwarmed (−75%)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Scaling learning rate via {{d28t2-res-ramp|linear ramp η_t = 0.01..0.04|Formula-Defined}} prevents early AdamW shock ({{d28t2-res-step|75% smaller Step-1 jump|Formula-Defined}}) while smoothly entering peak speed.',
      },
      pythonCode: `import numpy as np

G = np.array([
    [3.4, 2.8, 1.9, 2.3, 1.5],
    [2.7, 2.1, 1.6, 1.8, 1.2],
    [1.4, 1.1, 0.9, 1.3, 0.8],
    [0.7, 0.6, 0.5, 0.4, 0.3]
], dtype=np.float64)
eta_max, Tw = 0.04, 4
for t in range(1, Tw + 1):
    eta_t = eta_max * (t / Tw)
    gn = float(np.linalg.norm(G[t - 1]))
    print(f"t={t}: eta={eta_t:.4f} | ||g||={gn:.4f} | warm={eta_t*gn:.5f} vs cold={eta_max*gn:.5f}")`,
      pythonExpectedOutput: `t=1: eta=0.0100 | ||g||=5.5272 | warm=0.05527 vs cold=0.22109
t=2: eta=0.0200 | ||g||=4.3520 | warm=0.08704 vs cold=0.17408
t=3: eta=0.0300 | ||g||=2.5120 | warm=0.07536 vs cold=0.10048
t=4: eta=0.0400 | ||g||=1.1619 | warm=0.04648 vs cold=0.04648`,
      recap: [
        'Early mini-batches distort $v_t$ before enough gradient history accumulates.',
        'Linear warmup $\\eta_{\\max} \\cdot t/T_w$ caps initial step magnitudes cleanly without losing peak LR throughput.',
      ],
      traceEdges: [
        { from: 'd28t2-emax', to: 'd28t2-res-ramp' },
        { from: 'd28t2-Tw', to: 'd28t2-res-ramp' },
        { from: 'd28t2-w1', to: 'd28t2-res-step' },
        { from: 'd28t2-w2', to: 'd28t2-res-step' },
        { from: 'd28t2-w3', to: 'd28t2-res-step' },
        { from: 'd28t2-w4', to: 'd28t2-res-step' },
        { from: 'd28t2-w5', to: 'd28t2-res-step' },
        { from: 'd28t2-b', to: 'd28t2-res-step' },
        { from: 'd28t2-term-ramp', to: 'd28t2-res-ramp' },
        { from: 'd28t2-res-ramp', to: 'd28t2-res-step' },
        { from: 'd28t2-term-clamp', to: 'd28t2-res-step' },
      ],
    },
    {
      id: 'd28t3',
      dayNumber: 28,
      topicNumber: 3,
      title: 'Smooth Cosine Annealing Decay Avoiding Step-Decay Performance Plateaus',
      subtitle: 'Continuous Derivative Decay η_t = η_min + ½(η_max − η_min)(1 + cos(π · p)) Eliminates Sudden Step-Drop Shocks',
      definition:
        'Discontinuous step-decay schedules hold $\\eta$ flat—leaving loss bouncing inside plateaus—until sudden $10\\times$ drops jar the optimizer out of equilibrium. **Cosine Annealing** smoothly decays along a half-cosine wave $\\eta_t = \\eta_{\\min} + \\frac{1}{2}(\\eta_{\\max} - \\eta_{\\min})(1 + \\cos(\\pi \\cdot p))$, where progress $p = (t - T_w)/(T_{\\max} - T_w) \\in [0, 1]$, allocating slow initial cool-down for exploration, brisk mid-run annealing, and soft landing at $\\eta_{\\min}$.',
      roleInML:
        'Standard learning-rate decay in LLaMA-3, Chinchilla, ViT, and ResNet recipes (`CosineAnnealingLR`) for reliably beating multi-step staircases.',
      mathWorking: {
        mainFormulaLatex:
          '\\eta_t = \\eta_{\\min} + \\frac{1}{2}(\\eta_{\\max} - \\eta_{\\min})\\!\\left(1 + \\cos\\!\\left(\\pi \\cdot \\frac{t - T_w}{T_{\\max} - T_w}\\right)\\right)',
        clickableTerms: [
          { id: 'd28t3-term-cos', latex: '\\frac{1}{2}(1 + \\cos(\\pi p))', label: 'Smooth Cosine Decay Envelope' },
          { id: 'd28t3-term-mid', latex: 'p = 0.50 \\;\\Rightarrow\\; \\eta = 0.02100', label: 'Midpoint Mean Learning Rate' },
        ],
        explanationSteps: [
          'Evaluate the {{d28t3-term-cos|cosine envelope m(p) = 0.5(1 + cos(π p))|Formula-Defined}} at progress quarters $p \\in \\{0.25, 0.50, 0.75, 1.00\\}$.',
          'Interpolate cleanly from $\\eta_{\\max} = 0.04$ through {{d28t3-term-mid|exact midpoint 0.02100|Formula-Defined}} down to floor $\\eta_{\\min} = 0.002$ with smoother loss descent across matrix $X$.',
        ],
      },
      visual: {
        kind: 'd28t3_cosine_decay_3d',
        title: 'Warmup + Cosine Annealing Envelope vs. Staircase Step-Decay Plateaus',
        caption:
          'Adjust minimum cosine floor η_min to compare smooth cosine annealing against piecewise constant step drops.',
        is3D: false,
        controls: [
          { id: 'etaMin', label: 'Cosine Floor η_min', min: 0.0005, max: 0.01, step: 0.0005, defaultValue: 0.002 },
        ],
      },
      example: {
        scenarioTitle: 'Quarter-Progress Cosine Decay Evaluation With Warmup Peak η_max = 0.04',
        problemStatement:
          'From $\\eta_{\\max} = 0.04$ down to floor $\\eta_{\\min} = 0.002$ ($0.05 \\eta_{\\max}$) over residual loss benchmark matrix $X$ ($4\\times 5$) with layer-decay weight priors $u = [0.6, 0.45, 0.3, 0.15, 0.05]^T$ ($b=0$), compute exact cosine multipliers and annealed learning rates at $p = 25\\%, 50\\%, 75\\%, 100\\%$.',
        matrices: [
          {
            id: 'd28t3-mat-X',
            symbol: 'X',
            label: 'Residual Loss Milestones Across Progress Quarters (4×5)',
            rowLabels: ['Quarter 25%', 'Midpoint 50%', 'Quarter 75%', 'End 100%'],
            colLabels: ['B1', 'B2', 'B3', 'B4', 'B5'],
            values: [
              [1.8, 1.5, 1.2, 0.9, 0.6],
              [0.85, 0.72, 0.61, 0.48, 0.35],
              [0.42, 0.38, 0.31, 0.24, 0.18],
              [0.14, 0.11, 0.09, 0.06, 0.04],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd28t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Block Milestone Weights u (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd28t3-w1', symbol: 'u₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd28t3-w2', symbol: 'u₂', value: 0.45, tag: 'User-Defined' },
              { id: 'd28t3-w3', symbol: 'u₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd28t3-w4', symbol: 'u₄', value: 0.15, tag: 'User-Defined' },
              { id: 'd28t3-w5', symbol: 'u₅', value: 0.05, tag: 'User-Defined' },
            ],
            bias: { id: 'd28t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Peak rate {{d28t3-emax|η_max = 0.04|User-Defined}}; cosine floor {{d28t3-emin|η_min = 0.002|User-Defined}}.',
        steps: [
          {
            id: 'd28t3-s1',
            title: 'Compute Smooth Cosine Multipliers m(p) = ½(1 + cos(π p))',
            formulaRich: 'Evaluate $m(p)$ at $p = 0.25, 0.50, 0.75, 1.00$ without abrupt step jumps.',
            arithmeticRich:
              'm(0.25) = 0.5(1 + √2/2) = 0.85355 | m(0.50) = 0.5(1 + 0) = 0.50000 | m(0.75) = 0.5(1 − √2/2) = 0.14645 | m(1.00) = 0.5(1 − 1) = 0.00000.',
            resultId: 'd28t3-res-mult',
            resultDisplay: 'm(p): 0.85355 → 0.50000 → 0.14645 → 0.00000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd28t3-s2',
            title: 'Compute Exact Annealed Learning Rates η_cos(p) Along Milestones',
            formulaRich: 'Interpolate $\\eta_{\\text{cos}}(p) = 0.002 + (0.040 - 0.002) \\cdot m(p)$.',
            arithmeticRich:
              'p=0.25: 0.002 + 0.038(0.85355) = 0.03444 (Smooth Exploration) | p=0.50: 0.02100 (Halfway) | p=0.75: 0.00756 (Gentle Settling) | p=1.00: 0.00200 (Zero Plateau Jump! Mean Milestone Loss drops 1.20 → 0.088).',
            resultId: 'd28t3-res-eta',
            resultDisplay: 'η_cos: 0.03444 → 0.02100 → 0.00756 → 0.00200',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Smooth cosine multipliers {{d28t3-res-mult|0.854 → 0.500 → 0.146 → 0|Formula-Defined}} anneal learning rate cleanly via {{d28t3-res-eta|0.03444 → 0.02100 → 0.00756 → 0.00200|Formula-Defined}} with zero plateau shocks.',
      },
      pythonCode: `import numpy as np

eta_max, eta_min = 0.04, 0.002
for p in [0.25, 0.50, 0.75, 1.00]:
    mult = 0.5 * (1.0 + np.cos(np.pi * p))
    eta = eta_min + (eta_max - eta_min) * mult
    print(f"p={p:.2f} -> cos_mult={mult:.5f}, eta_cos={eta:.5f}")`,
      pythonExpectedOutput: `p=0.25 -> cos_mult=0.85355, eta_cos=0.03444
p=0.50 -> cos_mult=0.50000, eta_cos=0.02100
p=0.75 -> cos_mult=0.14645, eta_cos=0.00756
p=1.00 -> cos_mult=0.00000, eta_cos=0.00200`,
      recap: [
        'Cosine annealing follows $0.5(1 + \\cos(\\pi p))$, holding high LR early for global exploration and cooling smoothly to $\\eta_{\\min}$.',
        'Continuous LR decay prevents the stalled flat accuracy plateaus typical of coarse step-decay schedules.',
      ],
      traceEdges: [
        { from: 'd28t3-emax', to: 'd28t3-res-eta' },
        { from: 'd28t3-emin', to: 'd28t3-res-eta' },
        { from: 'd28t3-w1', to: 'd28t3-res-eta' },
        { from: 'd28t3-w2', to: 'd28t3-res-eta' },
        { from: 'd28t3-w3', to: 'd28t3-res-eta' },
        { from: 'd28t3-w4', to: 'd28t3-res-eta' },
        { from: 'd28t3-w5', to: 'd28t3-res-eta' },
        { from: 'd28t3-b', to: 'd28t3-res-eta' },
        { from: 'd28t3-term-cos', to: 'd28t3-res-mult' },
        { from: 'd28t3-res-mult', to: 'd28t3-res-eta' },
        { from: 'd28t3-term-mid', to: 'd28t3-res-eta' },
      ],
    },
    {
      id: 'd28t4',
      dayNumber: 28,
      topicNumber: 4,
      title: 'Goyal’s Linear Batch Scaling Rule (η ∝ B) & OpenAI Critical Batch Size B*',
      subtitle: 'Multi-GPU Scaling Speeds Until Mini-Batch Variance Falls Below Gradient Signal at B* = Tr(Σ)/||g||²',
      definition:
        'To train on larger multi-GPU batches $B = k B_0$ while matching sample-efficiency of batch $B_0$, **Goyal et al.’s Linear Scaling Rule** scales $\\eta = \\eta_0 (B/B_0)$ (for SGD) plus warmup, preserving total drift per epoch. However, McCandlish et al. (OpenAI) proved that speedup saturates past the **Critical Batch Size** $B^* \\approx \\text{Tr}(\\Sigma_{\\text{noise}}) / \\|g_{\\text{true}}\\|_2^2$: below $B^*$, compute scales nearly linearly; above $B^*$, extra GPUs merely reduce variance that is already negligible.',
      roleInML:
        'Determines optimal GPU cluster global batch sizes in LLaMA-3, GPT-4, and ResNet-ImageNet distributed data-parallel runs.',
      mathWorking: {
        mainFormulaLatex:
          '\\eta(B) = \\eta_0 \\frac{B}{B_0},\\qquad B^* \\approx \\frac{\\text{Tr}(\\Sigma)}{\\|g_{\\text{true}}\\|_2^2},\\qquad E_{\\text{eff}}(B) = \\frac{B}{1 + B/B^*}',
        clickableTerms: [
          { id: 'd28t4-term-goyal', latex: '\\eta(B) = \\eta_0 (B / B_0)', label: 'Goyal Linear LR Scaling Rule' },
          { id: 'd28t4-term-bstar', latex: 'B^* = \\text{Tr}(\\Sigma) / \\|g\\|_2^2 = 143.24', label: 'OpenAI Critical Noise Scale B*' },
        ],
        explanationSteps: [
          'Compute true gradient signal $\\|g_{\\text{true}}\\|_2^2 = 3.15$ and scaled noise trace from matrix $X$ to identify {{d28t4-term-bstar|OpenAI critical batch size B* = 143.24|Formula-Defined}}.',
          'Track 4 distributed batch-doubling stages ($B = 32 \\to 64 \\to 256 \\to 1024$) applying {{d28t4-term-goyal|Goyal LR scaling η ∝ B|Formula-Defined}} and observe sublinear throughput saturation past $B^*$.',
        ],
      },
      visual: {
        kind: 'd28t4_batch_scaling_3d',
        title: '3D Distributed Batch Scaling: Goyal LR η(B) & OpenAI Saturation Past B* = 143.2',
        caption:
          'Sweep critical noise scale B* to see how high gradient noise shifts the ceiling where adding GPUs stops accelerating convergence.',
        is3D: true,
        controls: [
          { id: 'bStar', label: 'Critical Batch B*', min: 40, max: 400, step: 20, defaultValue: 143 },
        ],
      },
      example: {
        scenarioTitle: '4-Stage Multi-GPU Batch Doubling Under Goyal Scaling & Critical Batch B*',
        problemStatement:
          'Given $4 \\times 5$ distributed scaling matrix $X$ (Row 1: true gradient $g_{\\text{true}}$; Row 2: scaled per-sample variance contributions; Row 3: scaled LRs; Row 4: base batch grid) and initial optimizer prior $u = [0.4, 0.3, -0.2, 0.25, 0.15]^T$ ($\\eta_0 = 0.01, B_0 = 32$), compute $B^* = (48\\sum \\text{var}_j) / \\|g_{\\text{true}}\\|_2^2$ and track 4 GPU scaling stages $B \\in \\{32, 64, 256, 1024\\}$.',
        matrices: [
          {
            id: 'd28t4-mat-X',
            symbol: 'X',
            label: 'Distributed Gradient Signal & Variance Matrix (4×5)',
            rowLabels: ['True Grad g', 'Noise Trace v', 'LR Ladder', 'Batch Grid'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.2, 0.9, -0.5, 0.7, 0.4],
              [2.4, 1.8, 1.5, 2.1, 1.6],
              [0.03, 0.06, 0.12, 0.24, 0.48],
              [32, 64, 128, 256, 512],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd28t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Worker Update Priors u (5 distinct) + Base LR η₀',
            weights: [
              { id: 'd28t4-w1', symbol: 'u₁', value: 0.4, tag: 'User-Defined' },
              { id: 'd28t4-w2', symbol: 'u₂', value: 0.3, tag: 'User-Defined' },
              { id: 'd28t4-w3', symbol: 'u₃', value: -0.2, tag: 'User-Defined' },
              { id: 'd28t4-w4', symbol: 'u₄', value: 0.25, tag: 'User-Defined' },
              { id: 'd28t4-w5', symbol: 'u₅', value: 0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd28t4-b', symbol: 'η₀', value: 0.01, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Base batch {{d28t4-B0|B₀ = 32|Constant}}; variance multiplier {{d28t4-k|k_var = 48|Constant}}.',
        steps: [
          {
            id: 'd28t4-s0',
            title: 'Compute Signal Norm ||g||² & OpenAI Critical Batch Size B*',
            formulaRich: 'Evaluate $\\|g\\|_2^2 = \\sum g_j^2$ and $B^* = \\text{Tr}(\\Sigma) / \\|g\\|_2^2$.',
            arithmeticRich:
              '||g_true||₂² = 1.44 + 0.81 + 0.25 + 0.49 + 0.16 = 3.1500 | Tr(Σ) = 48 × (2.4 + 1.8 + 1.5 + 2.1 + 1.6) = 48 × 9.40 = 451.20 | Critical Batch Size B* = 451.20 / 3.1500 = 143.24 samples.',
            resultId: 'd28t4-res-init',
            resultDisplay: '||g||²=3.1500 | Critical Batch B* = 143.24',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Single-Node Baseline (B = 32 < B*)',
            rewrittenFormulaLatex:
              '\\eta(32) = 0.01 \\cdot \\frac{32}{32} = 0.0100,\\qquad E_{\\text{eff}}(32) = \\frac{32}{1 + 32/143.24}',
            steps: [
              {
                id: 'd28t4-e1',
                title: 'Stage 1 Scaling (B = 32)',
                formulaRich: 'Compute Goyal $\\eta(32)$ and effective gradient speedup $E_{\\text{eff}}(32)$.',
                arithmeticRich:
                  'B = 32 (< B*): Goyal η = 0.0100 | Effective Step Gain E_eff = 32 / (1 + 0.2234) = 26.16 (81.7% Parallel Efficiency!).',
                resultId: 'd28t4-res-e1',
                resultDisplay: 'B=32: η=0.0100, E_eff=26.16 (82% eff)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Near-Linear Cluster Doubling (B = 64 < B*)',
            rewrittenFormulaLatex:
              '\\eta(64) = 0.01 \\cdot \\frac{64}{32} = 0.0200,\\qquad E_{\\text{eff}}(64) = \\frac{64}{1 + 64/143.24}',
            steps: [
              {
                id: 'd28t4-e2',
                title: 'Stage 2 Scaling (B = 64)',
                formulaRich: 'Double LR linearly to $0.0200$ and evaluate $E_{\\text{eff}}(64)$.',
                arithmeticRich:
                  'B = 64: Goyal η = 0.0200 (2×) | E_eff = 64 / (1 + 0.4468) = 44.24 (69.1% Efficiency — Fast Sweet Spot!).',
                resultId: 'd28t4-res-e2',
                resultDisplay: 'B=64: η=0.0200, E_eff=44.24 (69% eff)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Crossing Critical Noise Boundary (B = 256 > B*)',
            rewrittenFormulaLatex:
              '\\eta(256) = 0.01 \\cdot \\frac{256}{32} = 0.0800,\\qquad E_{\\text{eff}}(256) = \\frac{256}{1 + 256/143.24}',
            steps: [
              {
                id: 'd28t4-e3',
                title: 'Stage 3 Scaling (B = 256)',
                formulaRich: 'Scale LR $8\\times$ to $0.0800$ and inspect diminishing return past $B^*$.',
                arithmeticRich:
                  'B = 256 (> B*): Goyal η = 0.0800 (8×) | E_eff = 256 / (1 + 1.7872) = 91.85 (Only 35.9% Parallel Efficiency!).',
                resultId: 'd28t4-res-e3',
                resultDisplay: 'B=256: η=0.0800, E_eff=91.85 (36% eff)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Diminishing Returns Regime (B = 1024 ≫ B*)',
            rewrittenFormulaLatex:
              '\\eta(1024) = 0.01 \\cdot \\frac{1024}{32} = 0.3200,\\qquad E_{\\text{eff}}(1024) = \\frac{1024}{1 + 1024/143.24}',
            steps: [
              {
                id: 'd28t4-e4',
                title: 'Stage 4 Scaling (B = 1024)',
                formulaRich: 'Compare $32\\times$ compute ($B=1024$) against theoretical ceiling $B^* = 143.24$.',
                arithmeticRich:
                  'B = 1024 (32× B₀!): Goyal η = 0.3200 | E_eff = 1024 / 8.1489 = 125.66 (4× more GPUs than B=256 yielded only +37% speed — Asymptote = B*!).',
                resultId: 'd28t4-res-e4',
                resultDisplay: 'B=1024: E_eff=125.66 (12.3% eff, capped by B*)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Past {{d28t4-res-init|critical noise scale B* = 143.24|Formula-Defined}}, scaling GPUs $32\\times$ under Goyal LR scaling saturates near {{d28t4-res-e4|E_eff = 125.66 < B*|Formula-Defined}}, revealing the exact compute-vs-time frontier.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [1.2, 0.9, -0.5, 0.7, 0.4],
    [2.4, 1.8,  1.5, 2.1, 1.6],
    [0.03, 0.06, 0.12, 0.24, 0.48],
    [32,   64,  128,  256,  512]
], dtype=np.float64)
g_sq = float(X[0] @ X[0])
B_star = (48.0 * float(np.sum(X[1]))) / g_sq
print(f"||g||^2 = {g_sq:.4f} | B* = {B_star:.2f}")
for B in [32, 64, 256, 1024]:
    eta_g = 0.01 * (B / 32.0)
    eff = B / (1.0 + B / B_star)
    print(f"B={B:4d}: Goyal eta={eta_g:.4f} | E_eff={eff:6.2f} ({100*eff/B:4.1f}% eff)")`,
      pythonExpectedOutput: `||g||^2 = 3.1500 | B* = 143.24
B=  32: Goyal eta=0.0100 | E_eff= 26.16 (81.7% eff)
B=  64: Goyal eta=0.0200 | E_eff= 44.24 (69.1% eff)
B= 256: Goyal eta=0.0800 | E_eff= 91.85 (35.9% eff)
B=1024: Goyal eta=0.3200 | E_eff=125.66 (12.3% eff)`,
      recap: [
        'Goyal’s linear scaling rule $\\eta \\propto B$ maintains optimization dynamics across multi-GPU batch increases up to $B^*$.',
        'Beyond critical batch size $B^* = \\text{Tr}(\\Sigma)/\\|g\\|_2^2$, extra parallelism saturates sublinearly and wastes FLOPs.',
      ],
      traceEdges: [
        { from: 'd28t4-B0', to: 'd28t4-res-e1' },
        { from: 'd28t4-k', to: 'd28t4-res-init' },
        { from: 'd28t4-w1', to: 'd28t4-res-init' },
        { from: 'd28t4-w2', to: 'd28t4-res-init' },
        { from: 'd28t4-w3', to: 'd28t4-res-init' },
        { from: 'd28t4-w4', to: 'd28t4-res-init' },
        { from: 'd28t4-w5', to: 'd28t4-res-init' },
        { from: 'd28t4-b', to: 'd28t4-res-e1' },
        { from: 'd28t4-term-bstar', to: 'd28t4-res-init' },
        { from: 'd28t4-term-goyal', to: 'd28t4-res-e2' },
        { from: 'd28t4-res-init', to: 'd28t4-res-e1' },
        { from: 'd28t4-res-e1', to: 'd28t4-res-e2' },
        { from: 'd28t4-res-e2', to: 'd28t4-res-e3' },
        { from: 'd28t4-res-e3', to: 'd28t4-res-e4' },
      ],
    },
  ],
};
