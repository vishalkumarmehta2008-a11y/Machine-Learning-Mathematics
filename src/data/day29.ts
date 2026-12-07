import type { DayModule } from '../types/notes';

export const day29Module: DayModule = {
  dayNumber: 29,
  title: 'Sharpness-Aware Minimization (SAM)',
  shortLabel: 'Sharpness-Aware Min (SAM)',
  mlApplication: 'Out-of-Distribution Robustness & Training Vision Transformers (ViT)',
  topics: [
    {
      id: 'd29t1',
      dayNumber: 29,
      topicNumber: 1,
      title: 'Generalization Gap: Sharp Narrow Minima (Overfitting) vs. Flat Wide Basins',
      subtitle: 'How Domain Shift δ Moves Sharp Overfitted Minima Onto Steep Walls While Flat Wide Basins Preserve Test Accuracy',
      definition:
        'Training loss minimization treats every zero-gradient basin identically, yet out-of-distribution (OOD) test data effectively shifts the loss landscape by a small offset $\\delta$ relative to training weights. By second-order Taylor approximation $L_{\\text{test}}(w) \\approx L_{\\text{train}}(w) + \\frac{1}{2} \\delta^T H \\delta$, a **sharp narrow minimum** with large Hessian eigenvalues experiences catastrophic test-loss spikes under shift $\\delta$, whereas a **flat wide basin** keeps test degradation tiny even at slightly higher training loss.',
      roleInML:
        'Explains why Vision Transformers (ViT) trained from scratch without heavy augmentations overfit sharp basins unless regularized toward flat curvature.',
      mathWorking: {
        mainFormulaLatex:
          '\\Delta L_{\\text{shift}} \\approx \\frac{1}{2}\\sum_{i=1}^{5} H_i \\delta_i^2,\\qquad L_{\\text{test}}(w) \\approx L_{\\text{train}}(w) + \\Delta L_{\\text{shift}}',
        clickableTerms: [
          { id: 'd29t1-term-sharp', latex: 'L_{\\text{test}}^A = 0.02 + 0.09988 = 0.11988', label: 'Sharp Basin Test Spike' },
          { id: 'd29t1-term-flat', latex: 'L_{\\text{test}}^B = 0.04 + 0.00865 = 0.04865', label: 'Flat Basin Robust Generalization' },
        ],
        explanationSteps: [
          'Evaluate Hessian curvature shift penalty $\\frac{1}{2} \\sum H_i \\delta_i^2$ for sharp Minimum A (Row 1) vs. flat Basin B (Row 2) of matrix $H$.',
          'Demonstrate how slightly higher train loss $0.04 > 0.02$ in Basin B reverses on test shift: {{d29t1-term-flat|Flat L_test = 0.04865|Formula-Defined}} beats {{d29t1-term-sharp|Sharp L_test = 0.11988 (2.46× worse)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd29t1_sharp_vs_flat_3d',
        title: 'Generalization Shift: Sharp Basin Overfit Spike vs. Flat Wide Basin Stability',
        caption:
          'Increase distribution shift δ to watch sharp Minimum A shoot upward while wide Basin B stays low on out-of-distribution test data.',
        is3D: false,
        controls: [
          { id: 'shiftMag', label: 'Domain Shift Scale δ', min: 0.2, max: 2.0, step: 0.2, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Out-of-Distribution Shift Penalties Between Sharp & Flat Minima',
        problemStatement:
          'Given $4 \\times 5$ local basin curvature matrix $H$ (Row 1: Sharp Minimum A; Row 2: Flat Basin B; Row 3: Medium C; Row 4: Pathological Spike D) and distribution shift $\\delta = [0.08, -0.06, 0.05, -0.04, 0.03]^T$ ($b=0$), compare test losses when $L_{\\text{train}}(w_A) = 0.02$ vs. $L_{\\text{train}}(w_B) = 0.04$.',
        matrices: [
          {
            id: 'd29t1-mat-H',
            symbol: 'H',
            label: 'Local Minimum Hessian Spectrum Matrix (4×5)',
            rowLabels: ['Sharp Min A', 'Flat Basin B', 'Medium C', 'Spike Min D'],
            colLabels: ['λ₁', 'λ₂', 'λ₃', 'λ₄', 'λ₅'],
            values: [
              [18.4, 12.2, 9.6, 6.5, 4.1],
              [1.5, 1.1, 0.9, 0.7, 0.4],
              [7.8, 5.4, 3.9, 2.8, 1.7],
              [24.1, 16.3, 11.9, 8.2, 5.6],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd29t1-H',
          },
        ],
        weightLayers: [
          {
            layerName: 'OOD Test Shift Vector δ (5 distinct) + Ref Shift b',
            weights: [
              { id: 'd29t1-w1', symbol: 'δ₁', value: 0.08, tag: 'User-Defined' },
              { id: 'd29t1-w2', symbol: 'δ₂', value: -0.06, tag: 'User-Defined' },
              { id: 'd29t1-w3', symbol: 'δ₃', value: 0.05, tag: 'User-Defined' },
              { id: 'd29t1-w4', symbol: 'δ₄', value: -0.04, tag: 'User-Defined' },
              { id: 'd29t1-w5', symbol: 'δ₅', value: 0.03, tag: 'User-Defined' },
            ],
            bias: { id: 'd29t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Train loss {{d29t1-lA|L_train(A) = 0.02|User-Defined}} vs. {{d29t1-lB|L_train(B) = 0.04|User-Defined}}; spectra rows {{d29t1-H-r0c0|H|User-Defined}}.',
        steps: [
          {
            id: 'd29t1-s1',
            title: 'Compute OOD Curvature Penalty ΔL_shift = ½ ∑ H_i δ_i²',
            formulaRich: 'Evaluate quadratic test degradation under shift $\\delta^2 = [0.0064, 0.0036, 0.0025, 0.0016, 0.0009]^T$.',
            arithmeticRich:
              'Sharp Min A ΔL_A = 0.5(18.4(0.0064) + 12.2(0.0036) + 9.6(0.0025) + 6.5(0.0016) + 4.1(0.0009)) = +0.09988 | Flat Basin B ΔL_B = 0.5(1.5(0.0064) + 1.1(0.0036) + 0.9(0.0025) + 0.7(0.0016) + 0.4(0.0009)) = +0.00865 (11.5× lower!).',
            resultId: 'd29t1-res-pen',
            resultDisplay: 'ΔL_sharp=+0.09988 vs. ΔL_flat=+0.00865',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd29t1-s2',
            title: 'Compare Out-of-Distribution Test Loss Reversal',
            formulaRich: 'Add $L_{\\text{train}} + \\Delta L_{\\text{shift}}$ to rank true generalization performance.',
            arithmeticRich:
              'Sharp Min A: L_test = 0.02000 + 0.09988 = 0.11988 | Flat Basin B: L_test = 0.04000 + 0.00865 = 0.04865 (Flat Basin wins by 59.4% lower test error despite higher training loss!).',
            resultId: 'd29t1-res-test',
            resultDisplay: 'Test Loss: Flat 0.04865 vs. Sharp 0.11988 (Wins ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Under test shift $\\delta$, sharp minimum penalty {{d29t1-res-pen|+0.09988 vs +0.00865|Formula-Defined}} causes {{d29t1-res-test|flat Basin B (0.04865) to beat sharp Min A (0.11988)|Formula-Defined}} cleanly.',
      },
      pythonCode: `import numpy as np

H = np.array([
    [18.4, 12.2,  9.6, 6.5, 4.1],
    [ 1.5,  1.1,  0.9, 0.7, 0.4],
    [ 7.8,  5.4,  3.9, 2.8, 1.7],
    [24.1, 16.3, 11.9, 8.2, 5.6]
], dtype=np.float64)
delta = np.array([0.08, -0.06, 0.05, -0.04, 0.03])
shifts = 0.5 * (H @ (delta ** 2))
print("Shift penalties [A,B,C,D]:", np.round(shifts, 5))
print(f"L_test(Sharp A)={0.02 + shifts[0]:.5f} | L_test(Flat B)={0.04 + shifts[1]:.5f}")`,
      pythonExpectedOutput: `Shift penalties [A,B,C,D]: [0.09988 0.00865 0.04198 0.13063]
L_test(Sharp A)=0.11988 | L_test(Flat B)=0.04865`,
      recap: [
        'Zero training loss inside a sharp needle fails catastrophically when test distributions shift slightly.',
        'Flat basins sacrifice tiny training accuracy for large curvature immunity on unseen OOD inputs.',
      ],
      traceEdges: [
        { from: 'd29t1-w1', to: 'd29t1-res-pen' },
        { from: 'd29t1-w2', to: 'd29t1-res-pen' },
        { from: 'd29t1-w3', to: 'd29t1-res-pen' },
        { from: 'd29t1-w4', to: 'd29t1-res-pen' },
        { from: 'd29t1-w5', to: 'd29t1-res-pen' },
        { from: 'd29t1-b', to: 'd29t1-res-pen' },
        { from: 'd29t1-lA', to: 'd29t1-res-test' },
        { from: 'd29t1-lB', to: 'd29t1-res-test' },
        { from: 'd29t1-res-pen', to: 'd29t1-res-test' },
        { from: 'd29t1-term-sharp', to: 'd29t1-res-test' },
        { from: 'd29t1-term-flat', to: 'd29t1-res-test' },
      ],
    },
    {
      id: 'd29t2',
      dayNumber: 29,
      topicNumber: 2,
      title: 'Foret et al. Minimax Objective: min_w max_{||ε||≤ρ} L(w + ε)',
      subtitle: 'Simultaneously Minimizing Nominal Empirical Loss L(w) and Worst-Case Neighborhood Sharpness S(w) = max L(w+ε) − L(w)',
      definition:
        'To systematically steer optimization away from brittle sharp minima, Foret et al. (2021) reformulated empirical risk minimization into the minimax objective **Sharpness-Aware Minimization (SAM)**: $\\min_w L_S^{\\text{SAM}}(w) \\triangleq \\min_w \\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon)$. Algebraically rewriting this identity as $\\min_w [\\underbrace{L(w)}_{\\text{Loss}} + \\underbrace{(\\max_{\\|\\epsilon\\|\\le \\rho} L(w+\\epsilon) - L(w))}_{\\text{Sharpness }}]$ reveals how SAM jointly penalizes both value and worst-case local height.',
      roleInML:
        'Gives deep neural nets a direct PAC-Bayes generalization objective—ranking candidate parameter balls by their worst-case corner inside radius $\\rho$.',
      mathWorking: {
        mainFormulaLatex:
          'L^{\\text{SAM}}(w) = \\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon) = L(w) + \\underbrace{\\left[\\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon) - L(w)\\right]}_{\\text{Sharpness}(w)}',
        clickableTerms: [
          { id: 'd29t2-term-max', latex: '\\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon)', label: 'Worst-Case Neighbor Loss' },
          { id: 'd29t2-term-sharp', latex: '\\text{Sharpness}(w) = L_{\\text{adv}} - L(w)', label: 'Neighborhood Sharpness Penalty' },
        ],
        explanationSteps: [
          'Extract {{d29t2-term-max|worst-case ball loss L_adv = max L(w + ε)|Formula-Defined}} across 5 candidate checkpoints in matrix $X$.',
          'Decompose {{d29t2-term-sharp|Sharpness(w) = L_adv − L(w)|Formula-Defined}} to expose why Checkpoint 2 ($L_{\\text{SAM}} = 0.29$, Sharpness $0.07$) beats lower-train-loss Checkpoint 3 ($L_{\\text{SAM}} = 0.88$).',
        ],
      },
      visual: {
        kind: 'd29t2_sam_minimax_3d',
        title: 'SAM Minimax Decomposition: Empirical L(w) + Sharpness(w) Across Candidate Basins',
        caption:
          'Compare base loss L(w) vs. worst-case adversarial lift L(w+ε*) − L(w) across all 5 checkpoints.',
        is3D: false,
        controls: [
          { id: 'rhoScale', label: 'Ball Weight Factor', min: 0.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Ranking 5 Checkpoints Under Foret et al. Loss + Sharpness Decomposition',
        problemStatement:
          'Given $4 \\times 5$ SAM evaluation matrix $X$ recording base loss $L(w)$ (Row 1) and worst-case $\\rho$-ball loss $L_{\\text{adv}}$ (Row 2) across 5 checkpoints with prior confidence weights $u = [0.25, 0.35, 0.18, 0.12, 0.10]^T$ ($b=0$), rank the candidates by true minimax objective $L^{\\text{SAM}}(w) = L(w) + \\text{Sharpness}(w)$.',
        matrices: [
          {
            id: 'd29t2-mat-X',
            symbol: 'X',
            label: 'Checkpoint Base vs. Worst-Case Ball Loss Matrix (4×5)',
            rowLabels: ['Base Loss L(w)', 'Worst L(w+ε*)', 'Gradient Norm', 'OOD Test Gap'],
            colLabels: ['Ckpt 1', 'Ckpt 2', 'Ckpt 3', 'Ckpt 4', 'Ckpt 5'],
            values: [
              [0.18, 0.22, 0.15, 0.23, 0.21],
              [1.45, 0.29, 0.88, 1.12, 0.64],
              [0.09, -0.04, 0.07, -0.05, 0.06],
              [0.42, 0.16, 0.31, 0.24, 0.19],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd29t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Checkpoint Priors u (5 distinct) + Ball Offset b',
            weights: [
              { id: 'd29t2-w1', symbol: 'u₁', value: 0.25, tag: 'User-Defined' },
              { id: 'd29t2-w2', symbol: 'u₂', value: 0.35, tag: 'User-Defined' },
              { id: 'd29t2-w3', symbol: 'u₃', value: 0.18, tag: 'User-Defined' },
              { id: 'd29t2-w4', symbol: 'u₄', value: 0.12, tag: 'User-Defined' },
              { id: 'd29t2-w5', symbol: 'u₅', value: 0.1, tag: 'User-Defined' },
            ],
            bias: { id: 'd29t2-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Perturbation radius {{d29t2-rho|ρ = 0.05|User-Defined}}; candidate rows in {{d29t2-X-r0c0|X|User-Defined}}.',
        steps: [
          {
            id: 'd29t2-s1',
            title: 'Decompose Sharpness(w) = L_adv − L(w) Across All 5 Candidates',
            formulaRich: 'Subtract Row 1 $L(w)$ from Row 2 $\\max_{\\|\\epsilon\\|\\le \\rho} L(w + \\epsilon)$.',
            arithmeticRich:
              'Ckpt 1: 1.45 − 0.18 = 1.2700 | Ckpt 2: 0.29 − 0.22 = 0.0700 (Ultra-Flat!) | Ckpt 3: 0.88 − 0.15 = 0.7300 | Ckpt 4: 1.12 − 0.23 = 0.8900 | Ckpt 5: 0.64 − 0.21 = 0.4300.',
            resultId: 'd29t2-res-sharp',
            resultDisplay: 'Sharpness: Ckpt 2 = 0.0700 (Min) vs. Ckpt 3 = 0.7300',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd29t2-s2',
            title: 'Select SAM Minimax Winner argmin_w L(w) + Sharpness(w)',
            formulaRich: 'Compare worst-case minimax score $L^{\\text{SAM}}(w) = L_{\\text{adv}}$ across checkpoints.',
            arithmeticRich:
              'Naive ERM picks Ckpt 3 (L=0.15 < 0.22), suffering L_SAM = 0.8800! | Foret et al. SAM picks Ckpt 2 with L_SAM = 0.22 + 0.07 = 0.2900 (Lowest Minimax Loss ✓).',
            resultId: 'd29t2-res-win',
            resultDisplay: 'SAM Selects Ckpt 2 (L_SAM=0.2900 vs. 0.8800 ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Decomposing worst-case ball loss into {{d29t2-res-sharp|sharpness penalties|Formula-Defined}} makes SAM reject brittle Ckpt 3 and lock onto {{d29t2-res-win|flat minimax winner Ckpt 2 (L_SAM = 0.29)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [0.18, 0.22, 0.15, 0.23, 0.21],
    [1.45, 0.29, 0.88, 1.12, 0.64],
    [0.09,-0.04, 0.07,-0.05, 0.06],
    [0.42, 0.16, 0.31, 0.24, 0.19]
], dtype=np.float64)
L_base, L_adv = X[0], X[1]
sharpness = L_adv - L_base
print("Sharpness :", np.round(sharpness, 4))
print("ERM winner:", int(np.argmin(L_base) + 1), "| SAM winner:", int(np.argmin(L_adv) + 1))`,
      pythonExpectedOutput: `Sharpness : [1.27 0.07 0.73 0.89 0.43]
ERM winner: 3 | SAM winner: 2`,
      recap: [
        'SAM replaces point-loss minimization with worst-case $\\rho$-ball minimax optimization $\\min_w \\max_{\\|\\epsilon\\|\\le \\rho} L(w+\\epsilon)$.',
        'Equivalently, SAM adds explicit neighborhood sharpness $[\\max L(w+\\epsilon) - L(w)]$ onto ordinary loss.',
      ],
      traceEdges: [
        { from: 'd29t2-rho', to: 'd29t2-res-sharp' },
        { from: 'd29t2-w1', to: 'd29t2-res-sharp' },
        { from: 'd29t2-w2', to: 'd29t2-res-sharp' },
        { from: 'd29t2-w3', to: 'd29t2-res-sharp' },
        { from: 'd29t2-w4', to: 'd29t2-res-sharp' },
        { from: 'd29t2-w5', to: 'd29t2-res-sharp' },
        { from: 'd29t2-b', to: 'd29t2-res-sharp' },
        { from: 'd29t2-term-max', to: 'd29t2-res-sharp' },
        { from: 'd29t2-term-sharp', to: 'd29t2-res-sharp' },
        { from: 'd29t2-res-sharp', to: 'd29t2-res-win' },
      ],
    },
    {
      id: 'd29t3',
      dayNumber: 29,
      topicNumber: 3,
      title: 'Cauchy-Schwarz Adversarial Perturbation (ε* = ρ g/||g||) & Two-Step Update',
      subtitle: 'Closed-Form Linear Dual Maximizer Eliminates Inner Loops by Probing Gradient at Ascent Point w_adv = w + ε*',
      definition:
        'Solving the inner maximization $\\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon)$ via first-order Taylor expansion gives $\\max_{\\|\\epsilon\\|_2 \\le \\rho} g^T \\epsilon$. By the **Cauchy-Schwarz Inequality** ($g^T \\epsilon \\le \\|g\\|_2 \\|\\epsilon\\|_2$), the exact maximizer is $\\epsilon^*(w) = \\rho \\, g / \\|g\\|_2$. **Two-Step SAM** then computes the gradient at the worst-case hill point $w_{\\text{adv}} = w + \\epsilon^*$ and steps the original weights via $w_{t+1} = w_t - \\eta \\nabla L(w_{\\text{adv}})$.',
      roleInML:
        'Makes SAM effortless to drop into any PyTorch training loop via 2 forward/backward passes: `optimizer.first_step()` to climb $+\\epsilon^*$, then `optimizer.second_step()` using $\\nabla L(w_{\\text{adv}})$.',
      mathWorking: {
        mainFormulaLatex:
          '\\epsilon^* = \\rho \\frac{g_0}{\\|g_0\\|_2},\\qquad w_{\\text{adv}} = w_0 + \\epsilon^*,\\qquad w_1 = w_0 - \\eta \\nabla L(w_{\\text{adv}})',
        clickableTerms: [
          { id: 'd29t3-term-eps', latex: '\\epsilon^* = \\rho \\, g_0 / \\|g_0\\|_2', label: 'Cauchy-Schwarz Adversarial Ascent' },
          { id: 'd29t3-term-step', latex: 'w_1 = w_0 - \\eta \\nabla L(w_0 + \\epsilon^*)', label: 'Look-Aside Two-Step Descent' },
        ],
        explanationSteps: [
          'Evaluate nominal gradient $g_0 = \\frac{1}{4} X^T(Xw_0 - y)$ and normalize via {{d29t3-term-eps|Cauchy-Schwarz optimal ε* = ρ g₀/‖g₀‖₂|Formula-Defined}} to climb onto $w_{\\text{adv}}$.',
          'Recompute gradient at $w_{\\text{adv}}$ and execute {{d29t3-term-step|Two-Step SAM update from original w₀|Formula-Defined}} using $\\eta = 0.10$.',
        ],
      },
      visual: {
        kind: 'd29t3_sam_twostep_3d',
        title: '3D Two-Step SAM Geometry: Ascent Climb w₀ → w_adv = w₀ + ε* & Gradient Transfer',
        caption:
          'Sweep perturbation radius ρ to watch w_adv probe farther uphill before transporting the adversarial gradient back to w₀.',
        is3D: true,
        controls: [
          { id: 'rho', label: 'SAM Radius ρ', min: 0.05, max: 0.40, step: 0.05, defaultValue: 0.20 },
        ],
      },
      example: {
        scenarioTitle: 'Manual Two-Step SAM Pass (Ascent ε* + Descent From w₀)',
        problemStatement:
          'Given $4 \\times 5$ feature matrix $X$ and targets $y = [1.2, -0.6, 0.8, 1.5]^T$ under MSE loss $\\frac{1}{8}\\|Xw - y\\|_2^2$, weights $w_0 = [0.5, -0.3, 0.4, 0.6, -0.2]^T$ ($b=0$), radius $\\rho = 0.20$, and $\\eta = 0.10$, execute both SAM steps completely.',
        matrices: [
          {
            id: 'd29t3-mat-X',
            symbol: 'X',
            label: 'Linear Feature Design Matrix X (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.3, -0.8, 0.6, 1.1, -0.4],
              [-0.7, 1.6, 0.5, -0.9, 1.2],
              [0.9, 0.4, -1.4, 0.7, -0.5],
              [1.8, -1.1, 0.3, 1.5, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd29t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Model Weights w₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd29t3-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd29t3-w2', symbol: 'w₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd29t3-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd29t3-w4', symbol: 'w₄', value: 0.6, tag: 'User-Defined' },
              { id: 'd29t3-w5', symbol: 'w₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd29t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Targets {{d29t3-y|y = [1.2, −0.6, 0.8, 1.5]ᵀ|User-Defined}}; SAM radius {{d29t3-rho|ρ = 0.20|User-Defined}}; learning rate {{d29t3-eta|η = 0.10|User-Defined}}.',
        steps: [
          {
            id: 'd29t3-s1',
            title: 'Step 1 (SAM Ascent): Compute Nominal Gradient g₀ & Worst-Case Point w_adv',
            formulaRich: 'Evaluate $g_0 = \\nabla L(w_0)$, $\\epsilon^* = 0.20\\, g_0 / \\|g_0\\|_2$, and $w_{\\text{adv}} = w_0 + \\epsilon^*$.',
            arithmeticRich:
              'L(w₀) = 0.24865 | g₀ = [0.60025, −0.72625, 0.23700, 0.57350, −0.28575]ᵀ (||g₀||₂ = 1.16381) | ε* = [0.10315, −0.12481, 0.04073, 0.09856, −0.04911]ᵀ | w_adv = [0.60315, −0.42481, 0.44073, 0.69856, −0.24911]ᵀ.',
            resultId: 'd29t3-res-adv',
            resultDisplay: 'w_adv = [0.60315, −0.42481, 0.44073, 0.69856, −0.24911]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd29t3-s2',
            title: 'Step 2 (SAM Descent): Evaluate ∇L(w_adv) & Update Original w₀',
            formulaRich: 'Compute $L(w_{\\text{adv}})$, $g_{\\text{adv}} = \\nabla L(w_{\\text{adv}})$, and $w_1 = w_0 - 0.10\\, g_{\\text{adv}}$.',
            arithmeticRich:
              'L(w_adv) = 0.55114 (Up +0.30249 on Hill!) | g_adv = [1.03526, −1.09080, 0.25425, 0.96827, −0.47873]ᵀ | w₁ = w₀ − 0.10 g_adv = [0.39647, −0.19092, 0.37458, 0.50317, −0.15213]ᵀ.',
            resultId: 'd29t3-res-next',
            resultDisplay: 'L(w_adv)=0.55114 ⇒ w₁=[0.39647, −0.19092, 0.37458, 0.50317, −0.15213]ᵀ',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Climbing along Cauchy-Schwarz perturbation to {{d29t3-res-adv|worst-case ball point w_adv|Formula-Defined}} yields the curvature-penalized step {{d29t3-res-next|w₁ = w₀ − η∇L(w_adv)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.3, -0.8,  0.6,  1.1, -0.4],
    [-0.7,  1.6,  0.5, -0.9,  1.2],
    [ 0.9,  0.4, -1.4,  0.7, -0.5],
    [ 1.8, -1.1,  0.3,  1.5, -0.2]
], dtype=np.float64)
y = np.array([1.2, -0.6, 0.8, 1.5])
w0 = np.array([0.5, -0.3, 0.4, 0.6, -0.2])
rho, eta = 0.20, 0.10

def mse_grad(w):
    res = X @ w - y
    return 0.125 * float(res @ res), 0.25 * (X.T @ res)

l0, g0 = mse_grad(w0)
eps = rho * g0 / np.linalg.norm(g0)
w_adv = w0 + eps
l_adv, g_adv = mse_grad(w_adv)
w1 = w0 - eta * g_adv
print(f"L0={l0:.5f} | ||g0||={np.linalg.norm(g0):.5f}")
print("w_adv:", np.round(w_adv, 5), f"| L_adv={l_adv:.5f}")
print("w1   :", np.round(w1, 5))`,
      pythonExpectedOutput: `L0=0.24865 | ||g0||=1.16381
w_adv: [ 0.60315 -0.42481  0.44073  0.69856 -0.24911] | L_adv=0.55114
w1   : [ 0.39647 -0.19092  0.37458  0.50317 -0.15213]`,
      recap: [
        'By Cauchy-Schwarz, the exact linearized maximizer in an $L_2$-ball is $\\epsilon^* = \\rho g / \\|g\\|_2$.',
        'Two-step SAM climbs $+\\epsilon^*$, reads $\\nabla L(w_{\\text{adv}})$, and applies that smoothed-curvature gradient at $w_0$.',
      ],
      traceEdges: [
        { from: 'd29t3-y', to: 'd29t3-res-adv' },
        { from: 'd29t3-rho', to: 'd29t3-res-adv' },
        { from: 'd29t3-eta', to: 'd29t3-res-next' },
        { from: 'd29t3-w1', to: 'd29t3-res-adv' },
        { from: 'd29t3-w2', to: 'd29t3-res-adv' },
        { from: 'd29t3-w3', to: 'd29t3-res-adv' },
        { from: 'd29t3-w4', to: 'd29t3-res-adv' },
        { from: 'd29t3-w5', to: 'd29t3-res-adv' },
        { from: 'd29t3-b', to: 'd29t3-res-adv' },
        { from: 'd29t3-term-eps', to: 'd29t3-res-adv' },
        { from: 'd29t3-res-adv', to: 'd29t3-res-next' },
        { from: 'd29t3-term-step', to: 'd29t3-res-next' },
      ],
    },
    {
      id: 'd29t4',
      dayNumber: 29,
      topicNumber: 4,
      title: 'Implicit Penalization of Dominant Hessian Eigenvalue λ_max(H) in Vision Transformers',
      subtitle: 'Expanding ∇L(w + ρ g/||g||) ≈ g + ρ H g/||g|| Suppresses Steepest Eigenmodes Automatically Across ViT Attention Blocks',
      definition:
        'Expanding SAM’s adversarial gradient $\\nabla L(w + \\rho g/\\|g\\|_2) \\approx \\nabla L(w) + \\rho \\nabla \\|g\\|_2 = \\nabla L(w) + \\rho H \\frac{g}{\\|g\\|_2}$ shows that SAM implicitly optimizes an effective sharpness penalty proportional to the **dominant Hessian eigenvalue** $\\lambda_{\\max}(H)$ along the gradient direction! Unlike CNNs with inductive spatial translation priors, **Vision Transformers (ViT)** exhibit extreme spectral anisotropy across patch-attention heads—where SAM dramatically crushes $\\lambda_{\\max}(H)$ to unlock ImageNet/OOD gains.',
      roleInML:
        'Revealed by Chen et al. (2022, *"When Vision Transformers Outperform ResNets"*): training ViTs with SAM drops $\\lambda_{\\max}(H)$ dramatically, curing ViT overfitting without external data.',
      mathWorking: {
        mainFormulaLatex:
          '\\nabla L(w + \\epsilon^*) \\approx g + \\rho H \\frac{g}{\\|g\\|_2} = g + \\frac{\\rho}{2} \\nabla\\|g\\|_2^2,\\qquad R_H(w_t) = \\frac{w_t^T H w_t}{\\|w_t\\|_2^2} \\downarrow',
        clickableTerms: [
          { id: 'd29t4-term-hv', latex: 'g_{\\text{adv}} \\approx g + \\rho H (g/\\|g\\|_2)', label: 'Implicit Hessian-Vector Regularizer' },
          { id: 'd29t4-term-ray', latex: 'R_H(w_t): 5.8496 \\to 2.3893', label: 'Suppressed ViT Curvature Rayleigh Quotient' },
        ],
        explanationSteps: [
          'Observe how {{d29t4-term-hv|adversarial shift ε* adds implicit Hessian damping ρ H(g/‖g‖)|Formula-Defined}} weighted linearly by $\\lambda_1 = 12.0$ vs. flat $\\lambda_5 = 0.8$.',
          'Track 4 ViT SAM epochs ($\\eta=0.03, \\rho=0.04$) watching {{d29t4-term-ray|Rayleigh curvature plunge 5.8496 → 2.3893|Formula-Defined}} and sharpness collapse by $70\\%$.',
        ],
      },
      visual: {
        kind: 'd29t4_vit_hessian_sam_3d',
        title: '3D ViT Spectral Suppression: SAM Crushes Sharp Eigenmode λ₁ = 12.0 Across 4 Epochs',
        caption:
          'Adjust SAM radius ρ to observe faster attenuation of dominant Hessian directional curvature R_H and sharpness.',
        is3D: true,
        controls: [
          { id: 'rhoVit', label: 'ViT SAM Radius ρ', min: 0.01, max: 0.08, step: 0.01, defaultValue: 0.04 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Implicit Suppression of λ_max(H) = 12.0 Across Anisotropic ViT Blocks',
        problemStatement:
          'Minimize anisotropic ViT loss $L(w) = \\frac{1}{2}\\sum_{j=1}^5 H_j w_j^2$ where Row 1 of $4 \\times 5$ matrix $M$ holds ViT block eigenvalues $H = [12.0, 4.5, 2.2, 1.3, 0.8]^T$, from initial weights $w_0 = [0.7, 0.5, -0.4, 0.6, -0.3]^T$ ($b=0$), using $\\eta = 0.03$ and SAM radius $\\rho = 0.04$ for 4 epochs.',
        matrices: [
          {
            id: 'd29t4-mat-M',
            symbol: 'M',
            label: 'ViT Anisotropic Hessian & Benchmark Context Matrix (4×5)',
            rowLabels: ['ViT Curvature H', 'Init Snap w_snap', 'Layer Scales', 'OOD Probes'],
            colLabels: ['Head 1', 'Head 2', 'Head 3', 'FFN 1', 'FFN 2'],
            values: [
              [12.0, 4.5, 2.2, 1.3, 0.8],
              [0.7, 0.5, -0.4, 0.6, -0.3],
              [0.12, 0.08, 0.05, 0.03, 0.02],
              [-0.25, 0.35, -0.15, 0.45, -0.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd29t4-M',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial ViT Block Weights w₀ (5 distinct) + Offset b',
            weights: [
              { id: 'd29t4-w1', symbol: 'w₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd29t4-w2', symbol: 'w₂', value: 0.5, tag: 'User-Defined' },
              { id: 'd29t4-w3', symbol: 'w₃', value: -0.4, tag: 'User-Defined' },
              { id: 'd29t4-w4', symbol: 'w₄', value: 0.6, tag: 'User-Defined' },
              { id: 'd29t4-w5', symbol: 'w₅', value: -0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd29t4-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Learning rate {{d29t4-eta|η = 0.03|User-Defined}}; SAM radius {{d29t4-rho|ρ = 0.04|User-Defined}}.',
        steps: [
          {
            id: 'd29t4-s0',
            title: 'Measure Initial ViT Loss & Dominant Spectral Alignment',
            formulaRich: 'Compute $L(w_0)$ and directional Hessian curvature $R_H(w_0) = (w_0^T H w_0)/\\|w_0\\|_2^2$.',
            arithmeticRich:
              'L(w₀) = 0.5(12(0.49) + 4.5(0.25) + 2.2(0.16) + 1.3(0.36) + 0.8(0.09)) = 3.94850 | Initial Directional Curvature R_H(w₀) = 7.897 / 1.35 = 5.8496 (Heavily Exposed to λ₁ = 12.0!).',
            resultId: 'd29t4-res-init',
            resultDisplay: 'L₀ = 3.94850 | Directional Curvature R_H = 5.8496',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Sharp Head-1 Eigenmode Attacked First by SAM',
            rewrittenFormulaLatex:
              '\\epsilon_1 = 0.04\\frac{g_0}{\\|g_0\\|_2},\\qquad w_1 = w_0 - 0.03\\, H(w_0 + \\epsilon_1)',
            steps: [
              {
                id: 'd29t4-e1',
                title: 'Epoch 1 Spectral Penalization',
                formulaRich: 'Apply Two-Step SAM update and inspect $w_1$, sharpness, and loss.',
                arithmeticRich:
                  'w₁ = [0.43422, 0.43112, −0.37334, 0.57646, −0.29277]ᵀ | Loss: 3.94850 → 1.95308 (−50.5%) | Sharpness: 0.36019.',
                resultId: 'd29t4-res-e1',
                resultDisplay: 'Loss=1.95308 | Sharpness=0.36019 | w[0]=0.4342',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Continued Eigenmode Shrinkage Toward Flatter Subspace',
            rewrittenFormulaLatex:
              '\\epsilon_2 = 0.04\\frac{g_1}{\\|g_1\\|_2},\\qquad w_2 = w_1 - 0.03\\, H(w_1 + \\epsilon_2)',
            steps: [
              {
                id: 'd29t4-e2',
                title: 'Epoch 2 SAM Step',
                formulaRich: 'Update weights along $w_{\\text{adv}, 1}$ and recompute Rayleigh curvature $R_H(w_1)$.',
                arithmeticRich:
                  'Directional Curvature R_H(w₁) = 4.1920 (Down −28.3%!) | w₂ = [0.26468, 0.37107, −0.34831, 0.55377, −0.28571]ᵀ | Loss = 1.09558 | Sharpness = 0.23557.',
                resultId: 'd29t4-res-e2',
                resultDisplay: 'Loss=1.09558 | R_H=4.1920 | Sharpness=0.23557',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Transition Into Broad Flat Directions',
            rewrittenFormulaLatex:
              '\\epsilon_3 = 0.04\\frac{g_2}{\\|g_2\\|_2},\\qquad w_3 = w_2 - 0.03\\, H(w_2 + \\epsilon_3)',
            steps: [
              {
                id: 'd29t4-e3',
                title: 'Epoch 3 SAM Step',
                formulaRich: 'Update weights $w_3$ as Head 1 settles while flat FFN directions hold steadily.',
                arithmeticRich:
                  'Directional Curvature R_H(w₂) = 3.0545 | w₃ = [0.15719, 0.31857, −0.32478, 0.53188, −0.27879]ᵀ | Loss = 0.70759 | Sharpness = 0.15758.',
                resultId: 'd29t4-res-e3',
                resultDisplay: 'Loss=0.70759 | R_H=3.0545 | Sharpness=0.15758',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Flat ViT Basin Achieved (70% Sharpness Collapse)',
            rewrittenFormulaLatex:
              '\\epsilon_4 = 0.04\\frac{g_3}{\\|g_3\\|_2},\\qquad w_4 = w_3 - 0.03\\, H(w_3 + \\epsilon_4)',
            steps: [
              {
                id: 'd29t4-e4',
                title: 'Epoch 4 Spectral Outcome',
                formulaRich: 'Evaluate final Epoch-4 ViT weights, Rayleigh curvature, and sharpness drop.',
                arithmeticRich:
                  'Directional Curvature R_H(w₃) = 2.3893 (−59.2% vs init!) | w₄ = [0.09007, 0.27256, −0.30262, 0.51072, −0.27202]ᵀ | Final Loss = 0.51569 | Final Sharpness = 0.10962 (−69.6% vs Epoch 1!).',
                resultId: 'd29t4-res-e4',
                resultDisplay: 'Loss=0.51569 | R_H=2.3893 | Sharpness=0.10962 (−70%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'From {{d29t4-res-init|initial curvature R_H = 5.8496|Formula-Defined}}, SAM’s implicit $\\rho H g/\\|g\\|_2$ regularizer collapses steep Head-1 energy to settle in {{d29t4-res-e4|flat ViT basin R_H = 2.3893 with 70% lower sharpness|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

H = np.array([12.0, 4.5, 2.2, 1.3, 0.8])
w = np.array([0.7, 0.5, -0.4, 0.6, -0.3])
eta, rho = 0.03, 0.04

for ep in range(1, 5):
    g = H * w
    loss0 = 0.5 * float(np.sum(H * (w ** 2)))
    rayleigh = float(w @ (H * w)) / float(w @ w)
    w_adv = w + rho * g / np.linalg.norm(g)
    loss_adv = 0.5 * float(np.sum(H * (w_adv ** 2)))
    w = w - eta * (H * w_adv)
    loss_next = 0.5 * float(np.sum(H * (w ** 2)))
    print(f"Ep {ep}: L={loss_next:.5f} | R_H={rayleigh:.4f} | Sharp={loss_adv - loss0:.5f}")`,
      pythonExpectedOutput: `Ep 1: L=1.95308 | R_H=5.8496 | Sharp=0.36019
Ep 2: L=1.09558 | R_H=4.1920 | Sharp=0.23557
Ep 3: L=0.70759 | R_H=3.0545 | Sharp=0.15758
Ep 4: L=0.51569 | R_H=2.3893 | Sharp=0.10962`,
      recap: [
        'Taylor expanding $\\nabla L(w + \\rho g/\\|g\\|_2)$ reveals an implicit penalty proportional to $H(g/\\|g\\|_2)$, selectively flattening $\\lambda_{\\max}(H)$.',
        'Vision Transformers trained with SAM achieve flatter basins and substantially better OOD generalization.',
      ],
      traceEdges: [
        { from: 'd29t4-eta', to: 'd29t4-res-e1' },
        { from: 'd29t4-rho', to: 'd29t4-res-e1' },
        { from: 'd29t4-w1', to: 'd29t4-res-init' },
        { from: 'd29t4-w2', to: 'd29t4-res-init' },
        { from: 'd29t4-w3', to: 'd29t4-res-init' },
        { from: 'd29t4-w4', to: 'd29t4-res-init' },
        { from: 'd29t4-w5', to: 'd29t4-res-init' },
        { from: 'd29t4-b', to: 'd29t4-res-init' },
        { from: 'd29t4-term-hv', to: 'd29t4-res-e1' },
        { from: 'd29t4-term-ray', to: 'd29t4-res-e4' },
        { from: 'd29t4-res-init', to: 'd29t4-res-e1' },
        { from: 'd29t4-res-e1', to: 'd29t4-res-e2' },
        { from: 'd29t4-res-e2', to: 'd29t4-res-e3' },
        { from: 'd29t4-res-e3', to: 'd29t4-res-e4' },
      ],
    },
  ],
};
