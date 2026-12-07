import { DayModule } from '../types/notes';

export const day52Module: DayModule = {
  dayNumber: 52,
  title: 'Diffusion Stochastic Differential Equations (Itô)',
  shortLabel: 'Day 52',
  mlApplication: 'Unified Continuous-Time Diffusion Framework (Song et al., 2021)',
  topics: [
    // =========================================================================
    // TOPIC 1: Brownian Motion (Wiener Process dW_t) & Non-Differentiable Noise Paths
    // =========================================================================
    {
      id: 'd52t1',
      dayNumber: 52,
      topicNumber: 1,
      title: 'Brownian Motion (Wiener Process dW_t) & Non-Differentiable Noise Paths',
      subtitle:
        'Why continuous-time Gaussian noise increments scale as √dt rather than dt, producing non-differentiable trajectories with quadratic variation (dW_t)² = dt',
      definition:
        'A standard **Wiener process** (Brownian motion) $W_t$ on $t \\in [0, T]$ starts at $W_0 = 0$, has almost surely continuous sample paths, and exhibits independent Gaussian increments {{d52t1-term-wiener|dW_t = W_{t+dt} - W_t \\sim \\mathcal{N}(0, dt\\,I_d)|Formula-Defined}} that can be simulated in discrete Euler-Maruyama steps as {{d52t1-term-rootdt|dW_t = \\sqrt{dt}\\,z_t,\\quad z_t \\sim \\mathcal{N}(0, I_d)|Formula-Defined}}. Because the standard deviation of $dW_t$ is $\\sqrt{dt}$, the finite-difference slope {{d52t1-term-nondiff|\\frac{|dW_t|}{dt} = \\frac{|z_t|}{\\sqrt{dt}} \\xrightarrow{dt \\to 0} \\infty|Formula-Defined}} diverges everywhere, while the **quadratic variation** converges deterministically to elapsed time: {{d52t1-term-quadvar|\\mathbb{E}[(dW_t)^2] = dt,\\quad \\sum_{k} (\\Delta W_{t_k})^2 \\xrightarrow{dt \\to 0} T|Formula-Defined}}.',
      roleInML:
        'In Song et al. (2021, *Score-Based Generative Modeling through Stochastic Differential Equations*), taking the continuum limit $T \\to \\infty, \\Delta t \\to 0$ of discrete DDPM and SMLD Markov chains replaces discrete Gaussian perturbations $\\sqrt{\\beta_t}\\,\\epsilon_t$ with the continuous Wiener differential $g(t)\\,dW_t$.',
      mathWorking: {
        mainFormulaLatex:
          'W_0 = 0,\\quad dW_t = W_{t+dt} - W_t = \\sqrt{dt}\\,z_t \\sim \\mathcal{N}(0, dt\\,I),\\quad (dW_t)^2 = dt,\\quad \\frac{|dW_t|}{dt} = O(dt^{-1/2}) \\to \\infty',
        clickableTerms: [
          {
            id: 'd52t1-term-wiener',
            latex: 'dW_t = W_{t+dt} - W_t \\sim \\mathcal{N}(0, dt\\,I)',
            label: 'Independent Gaussian Wiener Increment',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t1-term-rootdt',
            latex: 'dW_t = \\sqrt{dt}\\,z_t',
            label: 'Square-Root Time Scaling Law',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t1-term-nondiff',
            latex: '\\frac{|dW_t|}{dt} = \\frac{|z_t|}{\\sqrt{dt}} \\to \\infty',
            label: 'Nowhere-Differentiable Secant Slope Divergence',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t1-term-quadvar',
            latex: '(dW_t)^2 = dt',
            label: 'Deterministic Quadratic Variation Rule',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why $\\sqrt{dt}$ Instead of $dt$?)**: By the additivity of independent Gaussian variances over $N = T/dt$ sub-intervals, $\\text{Var}(W_T - W_0) = \\sum_{k=1}^N \\text{Var}(dW_{t_k}) = N \\cdot \\text{Var}(dW_t) = T \\implies \\text{Var}(dW_t) = dt$, forcing {{d52t1-term-rootdt|dW_t = \\sqrt{dt}\\,z_t|Formula-Defined}}.',
          '**Step 2 (Nowhere Differentiability)**: Dividing $dW_t$ by $dt$ yields variance $\\text{Var}(dW_t / dt) = dt / dt^2 = 1/dt \\to \\infty$ as $dt \\to 0$, proving {{d52t1-term-nondiff||dW_t|/dt \\to \\infty|Formula-Defined}} almost surely.',
          '**Step 3 (Quadratic Variation Survival)**: While $(dt)^2 = o(dt)$ vanishes at first order, $\\text{Var}((dW_t)^2) = 2(dt)^2 \\to 0$ as $N \\to \\infty$, so the sum of squared increments concentrates deterministically onto {{d52t1-term-quadvar|(dW_t)^2 = dt|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd52t1_brownian_wiener_paths_3d',
        title: 'Wiener Process Sample Paths W_t & Quadratic Variation Accumulation ∑(ΔW_t)² ≈ t',
        caption:
          'Adjust the time mesh resolution Δt to see how the secant slope |ΔW_t|/Δt explodes as Δt → 0 while cumulative quadratic variation ∑(ΔW_t)² hugs the linear diagonal t.',
        is3D: false,
        controls: [
          {
            id: 'dtMesh',
            label: 'Discretization Step Size (Δt)',
            min: 0.01,
            max: 0.25,
            step: 0.01,
            defaultValue: 0.04,
          },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Brownian Increments dW_t, Divergent Secant Slopes & Quadratic Variation Across 5 Dimensions',
        problemStatement:
          'We simulate a 5-dimensional Wiener process across two time scales: a fine step $dt_1 = 0.01$ ($\\sqrt{dt_1} = 0.10$) and a coarser step $dt_2 = 0.04$ ($\\sqrt{dt_2} = 0.20$). The $4 \\times 5$ matrix $M_{\\text{wiener}}$ records the standard normal realization $z_1 \\sim \\mathcal{N}(0, I_5)$ at $dt_1 = 0.01$ (Row 1), the resulting Brownian increment $dW_1 = \\sqrt{dt_1}\\,z_1$ (Row 2), the standard normal realization $z_2 \\sim \\mathcal{N}(0, I_5)$ at $dt_2 = 0.04$ (Row 3), and the resulting increment $dW_2 = \\sqrt{dt_2}\\,z_2$ (Row 4). Compute the mean squared increment $\\frac{1}{5}\\|dW_k\\|_2^2$ vs. $dt_k$ and compare the RMS secant slopes $\\frac{\\text{RMS}(dW_k)}{dt_k}$ as $dt$ shrinks $4\\times$ from $0.04$ to $0.01$.',
        matrices: [
          {
            id: 'd52t1-M',
            symbol: 'M_wiener',
            label: '5D Gaussian Draws z_k & Wiener Increments dW_k at dt_1=0.01 and dt_2=0.04 (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Gaussian Draw z_1 at dt_1=0.01)',
              'Row 2 (Wiener Increment dW_1 = 0.10 z_1)',
              'Row 3 (Gaussian Draw z_2 at dt_2=0.04)',
              'Row 4 (Wiener Increment dW_2 = 0.20 z_2)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.2, -0.8, 1.1, -0.9, 0.7],
              [0.12, -0.08, 0.11, -0.09, 0.07],
              [-1.05, 0.95, -0.85, 1.15, -0.65],
              [-0.21, 0.19, -0.17, 0.23, -0.13],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd52t1-M',
          },
        ],
        givenValuesRich:
          'Fine step {{d52t1-dt1|dt_1 = 0.01|User-Defined}} ($\\sqrt{dt_1} = 0.10$) and coarse step {{d52t1-dt2|dt_2 = 0.04|User-Defined}} ($\\sqrt{dt_2} = 0.20$).',
        steps: [
          {
            id: 'd52t1-s1',
            title: 'Evaluate Fine-Step Quadratic Variation (1/5)||dW_1||₂² & Secant Slope at dt_1 = 0.01',
            formulaRich:
              '$$\\widehat{Q}_1 = \\frac{1}{5}\\|dW_1\\|_2^2 \\approx {{d52t1-dt1|dt_1|User-Defined}},\\quad S_1 = \\frac{\\sqrt{\\widehat{Q}_1}}{{{d52t1-dt1|dt_1|User-Defined}}}$$',
            arithmeticRich:
              'Using Row 1 $z_1$ ({{d52t1-M-r0c0|1.2|User-Defined}}, {{d52t1-M-r0c1|-0.8|User-Defined}}, {{d52t1-M-r0c2|1.1|User-Defined}}, {{d52t1-M-r0c3|-0.9|User-Defined}}, {{d52t1-M-r0c4|0.7|User-Defined}}) and Row 2 $dW_1 = 0.10 z_1$ ({{d52t1-M-r1c0|0.12|User-Defined}}, {{d52t1-M-r1c1|-0.08|User-Defined}}, {{d52t1-M-r1c2|0.11|User-Defined}}, {{d52t1-M-r1c3|-0.09|User-Defined}}, {{d52t1-M-r1c4|0.07|User-Defined}}): | $\\|dW_1\\|_2^2 = 0.0144 + 0.0064 + 0.0121 + 0.0081 + 0.0049 = 0.04590$. | Per-dimension quadratic variation $\\widehat{Q}_1 = 0.04590 / 5 = 0.00918 \\approx dt_1 = 0.01$. | RMS secant slope $S_1 = \\sqrt{0.00918} / 0.01 = 0.09581 / 0.01 = 9.58123$ → {{d52t1-res-fine|\\widehat{Q}_1 = 0.00918,\\; S_1 = 9.58123|Formula-Defined}}.',
            resultId: 'd52t1-res-fine',
            resultDisplay: 'Q̂_1 = 0.00918 (≈ dt_1=0.01), RMS Slope S_1 = 9.58123',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd52t1-s2',
            title: 'Evaluate Coarse-Step Quadratic Variation (1/5)||dW_2||₂² & Secant SlopeRatio S_1 / S_2',
            formulaRich:
              '$$\\widehat{Q}_2 = \\frac{1}{5}\\|dW_2\\|_2^2 \\approx {{d52t1-dt2|dt_2|User-Defined}},\\quad S_2 = \\frac{\\sqrt{\\widehat{Q}_2}}{{{d52t1-dt2|dt_2|User-Defined}}}$$',
            arithmeticRich:
              'Using Row 3 $z_2$ ({{d52t1-M-r2c0|-1.05|User-Defined}}, {{d52t1-M-r2c1|0.95|User-Defined}}, {{d52t1-M-r2c2|-0.85|User-Defined}}, {{d52t1-M-r2c3|1.15|User-Defined}}, {{d52t1-M-r2c4|-0.65|User-Defined}}) and Row 4 $dW_2 = 0.20 z_2$ ({{d52t1-M-r3c0|-0.21|User-Defined}}, {{d52t1-M-r3c1|0.19|User-Defined}}, {{d52t1-M-r3c2|-0.17|User-Defined}}, {{d52t1-M-r3c3|0.23|User-Defined}}, {{d52t1-M-r3c4|-0.13|User-Defined}}) with {{d52t1-res-fine|S_1 = 9.58123|Formula-Defined}}: | $\\|dW_2\\|_2^2 = 0.0441 + 0.0361 + 0.0289 + 0.0529 + 0.0169 = 0.17890$. | Per-dimension quadratic variation $\\widehat{Q}_2 = 0.17890 / 5 = 0.03578 \\approx dt_2 = 0.04$. | RMS secant slope $S_2 = \\sqrt{0.03578} / 0.04 = 0.18916 / 0.04 = 4.72890$, so halving $\\sqrt{dt}$ doubles the secant slope ($S_1 / S_2 = 2.02610$) → {{d52t1-res-coarse|\\widehat{Q}_2 = 0.03578,\\; S_2 = 4.72890,\\; S_1/S_2 = 2.02610|Formula-Defined}}.',
            resultId: 'd52t1-res-coarse',
            resultDisplay: 'Q̂_2 = 0.03578 (≈ dt_2=0.04), S_2 = 4.72890, S_1/S_2 = 2.02610',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Empirical quadratic variations {{d52t1-res-fine|\\widehat{Q}_1 = 0.00918 \\approx 0.01|Formula-Defined}} and {{d52t1-res-coarse|\\widehat{Q}_2 = 0.03578 \\approx 0.04|Formula-Defined}} track $dt$ linearly while the secant slope doubles ({{d52t1-res-coarse|S_1/S_2 = 2.02610|Formula-Defined}}) when $dt$ shrinks by $4\\times$, demonstrating $O(dt^{-1/2})$ non-differentiability.',
      },
      pythonCode: `import numpy as np

z1 = np.array([1.2, -0.8, 1.1, -0.9, 0.7])
dW1 = 0.10 * z1
z2 = np.array([-1.05, 0.95, -0.85, 1.15, -0.65])
dW2 = 0.20 * z2

q1 = float(np.mean(dW1 ** 2))
q2 = float(np.mean(dW2 ** 2))
s1 = np.sqrt(q1) / 0.01
s2 = np.sqrt(q2) / 0.04

print(f"Q1 = {q1:.5f} (dt1=0.01), RMS slope S1 = {s1:.5f}")
print(f"Q2 = {q2:.5f} (dt2=0.04), RMS slope S2 = {s2:.5f}, ratio S1/S2 = {s1/s2:.5f}")`,
      pythonExpectedOutput: `Q1 = 0.00918 (dt1=0.01), RMS slope S1 = 9.58123
Q2 = 0.03578 (dt2=0.04), RMS slope S2 = 4.72890, ratio S1/S2 = 2.02610`,
      recap: [
        'Brownian increments obey $dW_t = \\sqrt{dt}\\,z_t \\sim \\mathcal{N}(0, dt\\,I)$ so variance grows linearly with time.',
        'Because $|dW_t| \\sim O(\\sqrt{dt})$, the difference quotient $|dW_t|/dt \\sim O(1/\\sqrt{dt})$ diverges as $dt \\to 0$.',
        'Quadratic variation $(dW_t)^2 = dt$ is first-order in $dt$, requiring Itô calculus for second-order chain-rule terms.',
      ],
      traceEdges: [
        { from: 'd52t1-term-wiener', to: 'd52t1-res-fine' },
        { from: 'd52t1-term-rootdt', to: 'd52t1-res-fine' },
        { from: 'd52t1-term-nondiff', to: 'd52t1-res-coarse' },
        { from: 'd52t1-term-quadvar', to: 'd52t1-res-coarse' },
        { from: 'd52t1-res-fine', to: 'd52t1-res-coarse' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Itô's Lemma & Continuous-Time Forward Diffusion SDE: dx = f(x, t)dt + g(t)dW_t
    // =========================================================================
    {
      id: 'd52t2',
      dayNumber: 52,
      topicNumber: 2,
      title: "Itô's Lemma & Continuous-Time Forward Diffusion SDE: dx = f(x, t)dt + g(t)dW_t",
      subtitle:
        'The stochastic chain rule showing how (dW_t)² = dt injects an extra ½g(t)² Tr(∇²_x φ) Laplacian drift into every smooth observable φ(x_t, t)',
      definition:
        'A continuous-time forward diffusion process evolves according to the **Itô Stochastic Differential Equation (SDE)**: {{d52t2-term-sde|dx = f(x, t)\\,dt + g(t)\\,dW_t|Formula-Defined}}, where $f(x, t) \\in \\mathbb{R}^d$ is the deterministic drift vector field and $g(t) \\in \\mathbb{R}$ is the scalar diffusion coefficient. By Taylor expanding a smooth scalar observable $\\phi(x_t, t)$ to second order and substituting $(dx)(dx)^T = g(t)^2(dW_t)(dW_t)^T = g(t)^2 dt\\,I_d + o(dt)$, **Itô\'s Lemma** yields: {{d52t2-term-ito|d\\phi(x_t, t) = \\left(\\frac{\\partial \\phi}{\\partial t} + \\nabla_x \\phi^T f(x_t, t) + \\frac{1}{2}g(t)^2 \\Delta_x \\phi\\right)dt + g(t)\\nabla_x \\phi^T dW_t|Formula-Defined}}, containing the signature stochastic curvature correction {{d52t2-term-itocorr|\\frac{1}{2}g(t)^2 \\Delta_x \\phi = \\frac{1}{2}g(t)^2 \\text{Tr}(\\nabla_x^2 \\phi)|Formula-Defined}}.',
      roleInML:
        'Itô\'s Lemma is the mathematical engine of continuous-time diffusion models: applying it to moment functions $\\phi(x) = x$ and $\\phi(x) = \\|x\\|_2^2$ gives closed-form differential equations for the marginal mean $\\mu_t$ and variance $\\sigma_t^2$ of any linear diffusion SDE without simulating stochastic trajectories.',
      mathWorking: {
        mainFormulaLatex:
          'dx = f(x, t)\\,dt + g(t)\\,dW_t \\implies d\\phi(x, t) = \\left(\\partial_t \\phi + \\nabla_x \\phi^T f + \\frac{1}{2}g(t)^2 \\Delta_x \\phi\\right)dt + g(t)\\nabla_x \\phi^T dW_t',
        clickableTerms: [
          {
            id: 'd52t2-term-sde',
            latex: 'dx = f(x, t)\\,dt + g(t)\\,dW_t',
            label: 'Continuous-Time Forward Diffusion SDE',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t2-term-ito',
            latex: 'd\\phi = \\left(\\partial_t\\phi + \\nabla_x\\phi^T f + \\frac{1}{2}g(t)^2\\Delta_x\\phi\\right)dt + g(t)\\nabla_x\\phi^T dW_t',
            label: "Itô's Stochastic Chain-Rule Differential",
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t2-term-classdrift',
            latex: '\\nabla_x \\phi^T f(x, t)',
            label: 'Classical First-Order Chain-Rule Advection',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t2-term-itocorr',
            latex: '\\frac{1}{2}g(t)^2 \\Delta_x \\phi',
            label: 'Itô Second-Order Quadratic Variation Correction',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Second-Order Taylor Expansion)**: Expanding $d\\phi(x_t, t) = \\partial_t \\phi\\,dt + \\nabla_x \\phi^T dx + \\frac{1}{2} dx^T (\\nabla_x^2 \\phi) dx$ keeps the quadratic $dx^T (\\nabla_x^2 \\phi) dx$ term because $dx$ contains $O(\\sqrt{dt})$ noise.',
          '**Step 2 (Itô Multiplication Table)**: Using $(dt)^2 = 0$, $dt\\,dW_t = 0$, and $dW_{t,i}\\,dW_{t,j} = \\delta_{ij}\\,dt$, the quadratic term simplifies to $\\frac{1}{2}g(t)^2 \\sum_{i=1}^d \\frac{\\partial^2 \\phi}{\\partial x_i^2}\\,dt = {{d52t2-term-itocorr|\\frac{1}{2}g(t)^2 \\Delta_x \\phi\\,dt|Formula-Defined}}$.',
          '**Step 3 (Energy Evolution $\\phi(x) = \\frac{1}{2}\\|x\\|_2^2$)**: Since $\\nabla_x \\phi = x$ and $\\Delta_x \\phi = d$, Itô\'s Lemma immediately gives $d\\!\\left(\\frac{1}{2}\\|x_t\\|_2^2\\right) = \\left(x_t^T f(x_t, t) + \\frac{d}{2}g(t)^2\\right)dt + g(t)x_t^T dW_t$.',
        ],
      },
      visual: {
        kind: 'd52t2_ito_lemma_drift_3d',
        title: "Itô's Lemma Curvature Correction ½g(t)²Δφ vs. Classical Chain-Rule Tangent",
        caption:
          'Adjust the diffusion coefficient g(t) to see how the Itô second-order correction ½g(t)²∂²_x φ lifts the expected energy drift above the classical tangent prediction.',
        is3D: false,
        controls: [
          {
            id: 'gCoeff',
            label: 'Diffusion Coefficient g(t)',
            min: 0.2,
            max: 2.0,
            step: 0.1,
            defaultValue: 1.0,
          },
        ],
      },
      example: {
        scenarioTitle: "Applying Itô's Lemma to the Quadratic Energy Observable φ(x) = ½||x||₂² Across 5 Dimensions",
        problemStatement:
          'Consider a 5D forward diffusion SDE $dx = f(x, t)\\,dt + g(t)\\,dW_t$ applied to the energy observable $\\phi(x) = \\frac{1}{2}\\|x\\|_2^2$ (where $\\partial_{x_i}\\phi = x_i$ and $\\partial_{x_i}^2\\phi = 1$). The $4 \\times 5$ matrix $M_{\\text{ito}}$ stores the current 5D state $x_t$ (Row 1), the inward drift vector $f(x_t, t) = -\\frac{1}{2}\\beta(t)x_t$ at $\\beta(t) = 1.60$ (Row 2), the per-coordinate classical drift products $x_{t,i} f_i$ (Row 3), and the per-coordinate Itô curvature corrections $\\frac{1}{2}g_i(t)^2 \\partial_{x_i}^2\\phi$ under slightly anisotropic channel diffusion $g_i(t)^2$ (Row 4). Compute the classical drift $\\nabla_x\\phi^T f$, the Itô correction $\\frac{1}{2}\\sum_i g_i^2 \\partial_{x_i}^2\\phi$, and the net expected rate of energy change $\\frac{d}{dt}\\mathbb{E}[\\phi(x_t)]$.',
        matrices: [
          {
            id: 'd52t2-M',
            symbol: 'M_ito',
            label: "5D State x_t, Drift f(x_t,t), Classical Drift Products & Itô Corrections (4×5 Matrix)",
            rowLabels: [
              'Row 1 (Current State x_t)',
              'Row 2 (Drift Vector f(x_t,t) = −0.80 x_t)',
              'Row 3 (Classical Drift Term x_i f_i)',
              'Row 4 (Itô Correction ½ g_i² ∂²_i φ)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.5, -1.0, 0.5, -1.25, 0.75],
              [-1.2, 0.8, -0.4, 1.0, -0.6],
              [-1.8, -0.8, -0.2, -1.2501, -0.45],
              [0.72, 0.84, 0.96, 1.08, 0.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd52t2-M',
          },
        ],
        givenValuesRich:
          'Energy observable $\\phi(x) = \\frac{1}{2}\\|x\\|_2^2$ with $\\nabla_x \\phi = x$, Hessian $\\nabla_x^2 \\phi = I_5$, and drift rate {{d52t2-beta|\\beta(t) = 1.60|User-Defined}} ($f(x,t) = -0.80 x$).',
        steps: [
          {
            id: 'd52t2-s1',
            title: 'Compute Classical First-Order Energy Drift ∇_x φ^T f(x_t, t)',
            formulaRich:
              '$$D_{\\text{classical}} = \\nabla_x \\phi(x_t)^T f(x_t, t) = \\sum_{i=1}^5 x_{t,i}\\,f_i(x_t, t)$$',
            arithmeticRich:
              'Using Row 1 state $x_t$ ({{d52t2-M-r0c0|1.5|User-Defined}}, {{d52t2-M-r0c1|-1.0|User-Defined}}, {{d52t2-M-r0c2|0.5|User-Defined}}, {{d52t2-M-r0c3|-1.25|User-Defined}}, {{d52t2-M-r0c4|0.75|User-Defined}}), Row 2 drift $f$ ({{d52t2-M-r1c0|-1.2|User-Defined}}, {{d52t2-M-r1c1|0.8|User-Defined}}, {{d52t2-M-r1c2|-0.4|User-Defined}}, {{d52t2-M-r1c3|1.0|User-Defined}}, {{d52t2-M-r1c4|-0.6|User-Defined}}) at {{d52t2-beta|\\beta(t)=1.60|User-Defined}}, and Row 3 products ({{d52t2-M-r2c0|-1.8|User-Defined}}, {{d52t2-M-r2c1|-0.8|User-Defined}}, {{d52t2-M-r2c2|-0.2|User-Defined}}, {{d52t2-M-r2c3|-1.2501|User-Defined}}, {{d52t2-M-r2c4|-0.45|User-Defined}}): | $D_{\\text{classical}} = -1.80 - 0.80 - 0.20 - 1.25 - 0.45 = {{d52t2-res-class|-4.50000|Formula-Defined}}$.',
            resultId: 'd52t2-res-class',
            resultDisplay: 'D_classical = ∇_x φ^T f = -4.50000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd52t2-s2',
            title: "Add Itô Second-Order Curvature Correction ½ ∑ g_i² ∂²_i φ & Find Net Drift dE[φ]/dt",
            formulaRich:
              '$$\\frac{d}{dt}\\mathbb{E}[\\phi(x_t)] = {{d52t2-res-class|D_{\\text{classical}}|Formula-Defined}} + \\sum_{i=1}^5 \\frac{1}{2}g_i(t)^2 \\frac{\\partial^2 \\phi}{\\partial x_i^2}$$',
            arithmeticRich:
              'Summing Row 4 Itô curvature terms ({{d52t2-M-r3c0|0.72|User-Defined}}, {{d52t2-M-r3c1|0.84|User-Defined}}, {{d52t2-M-r3c2|0.96|User-Defined}}, {{d52t2-M-r3c3|1.08|User-Defined}}, {{d52t2-M-r3c4|0.9|User-Defined}}): | $D_{\\text{Itô}} = 0.72 + 0.84 + 0.96 + 1.08 + 0.90 = 4.50000$. | Adding to {{d52t2-res-class|D_{\\text{classical}} = -4.50000|Formula-Defined}}: $\\frac{d}{dt}\\mathbb{E}[\\phi(x_t)] = -4.50000 + 4.50000 = 0.00000$ (stationary energy equilibrium!) → {{d52t2-res-net|D_{\\text{Itô}} = +4.50000,\\; \\frac{d}{dt}\\mathbb{E}[\\phi(x_t)] = 0.00000|Formula-Defined}}.',
            resultId: 'd52t2-res-net',
            resultDisplay: 'D_Itô = +4.50000, Net Drift dE[φ(x_t)]/dt = 0.00000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Without Itô\'s second-order correction, classical calculus predicts energy decay {{d52t2-res-class|D_{\\text{classical}} = -4.50000|Formula-Defined}}; the Itô curvature term contributes {{d52t2-res-net|D_{\\text{Itô}} = +4.50000,\\; \\frac{d}{dt}\\mathbb{E}[\\phi(x_t)] = 0.00000|Formula-Defined}}, explaining how inward drift and outward Brownian diffusion maintain unit variance.',
      },
      pythonCode: `import numpy as np

x = np.array([1.5, -1.0, 0.5, -1.25, 0.75])
f = -0.8 * x
classical_terms = x * f
ito_terms = np.array([0.72, 0.84, 0.96, 1.08, 0.90])

d_class = float(np.sum(classical_terms))
d_ito = float(np.sum(ito_terms))
print(f"D_classical = {d_class:.5f}")
print(f"D_Ito = +{d_ito:.5f}, Net dE[phi]/dt = {d_class + d_ito:.5f}")`,
      pythonExpectedOutput: `D_classical = -4.50000
D_Ito = +4.50000, Net dE[phi]/dt = 0.00000`,
      recap: [
        'In Itô calculus, $(dx)^2 = g(t)^2 (dW_t)^2 = g(t)^2 dt$ contributes a first-order $dt$ drift proportional to the Hessian trace $\\Delta_x \\phi$.',
        'For any observable $\\phi(x_t, t)$, the expected time derivative is $\\frac{d}{dt}\\mathbb{E}[\\phi] = \\mathbb{E}[\\partial_t\\phi + \\nabla_x\\phi^T f + \\frac{1}{2}g^2\\Delta_x\\phi]$.',
        'Applying Itô\'s Lemma to $\\|x_t\\|_2^2$ proves why Ornstein-Uhlenbeck drift $f = -\\frac{1}{2}\\beta(t)x$ and diffusion $g = \\sqrt{\\beta(t)}$ preserve unit variance.',
      ],
      traceEdges: [
        { from: 'd52t2-term-sde', to: 'd52t2-res-class' },
        { from: 'd52t2-term-classdrift', to: 'd52t2-res-class' },
        { from: 'd52t2-term-ito', to: 'd52t2-res-net' },
        { from: 'd52t2-term-itocorr', to: 'd52t2-res-net' },
        { from: 'd52t2-res-class', to: 'd52t2-res-net' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Variance Preserving (VP-SDE / DDPM) vs. Variance Exploding (VE-SDE / SMLD)
    // =========================================================================
    {
      id: 'd52t3',
      dayNumber: 52,
      topicNumber: 3,
      title: 'Variance Preserving (VP-SDE / DDPM) vs. Variance Exploding (VE-SDE / SMLD)',
      subtitle:
        'Unifying discrete DDPM and Score Matching with Langevin Dynamics (SMLD) as two canonical continuous-time SDEs',
      definition:
        'Song et al. (2021) demonstrated that the two foundational paradigms of diffusion modeling correspond to two specific continuous-time Itô SDEs: (1) The **Variance Preserving SDE (VP-SDE)** is the continuum limit of DDPM: {{d52t3-term-vpsde|dx = -\\frac{1}{2}\\beta(t)x\\,dt + \\sqrt{\\beta(t)}\\,dW_t|Formula-Defined}}, which has transition kernel {{d52t3-term-vpmarg|p_{0t}^{\\text{VP}}(x(t)\\mid x(0)) = \\mathcal{N}\\!\\Big(x(t);\\; \\alpha(t)x(0),\\; (1 - \\alpha(t)^2)I_d\\Big),\\quad \\alpha(t) = e^{-\\frac{1}{2}\\int_0^t \\beta(s)ds}|Formula-Defined}}, keeping total variance bounded at $1$ when $\\text{Var}(x(0))=1$. (2) The **Variance Exploding SDE (VE-SDE)** is the continuum limit of SMLD / NCSN: {{d52t3-term-vesde|dx = \\sqrt{\\frac{d[\\sigma^2(t)]}{dt}}\\,dW_t|Formula-Defined}} with zero drift ($f \\equiv 0$) and transition kernel {{d52t3-term-vemarg|p_{0t}^{\\text{VE}}(x(t)\\mid x(0)) = \\mathcal{N}\\!\\Big(x(t);\\; x(0),\\; [\\sigma^2(t) - \\sigma^2(0)]I_d\\Big)|Formula-Defined}} whose variance grows to $\\sigma_{\\max}^2 \\gg 1$.',
      roleInML:
        'Understanding VP-SDE vs. VE-SDE explains why Stable Diffusion (VP-SDE) scales inputs by $\\sqrt{\\bar{\\alpha}_t}$ to keep activations inside $[-1, 1]$, whereas Karras EDM / NCSN++ (VE-SDE) leaves signal scale at $1.0$, adds large noise $\\sigma(t) \\in [0.002, 80]$, and uses input preconditioning $c_{\\text{in}}(\\sigma) = 1 / \\sqrt{\\sigma^2 + \\sigma_{\\text{data}}^2}$ to normalize network inputs.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{VP-SDE: } dx = -\\frac{1}{2}\\beta(t)x\\,dt + \\sqrt{\\beta(t)}\\,dW_t \\;(\\sigma_{\\text{VP}}^2 = 1-\\alpha_t^2),\\qquad \\text{VE-SDE: } dx = \\sqrt{\\frac{d[\\sigma^2(t)]}{dt}}\\,dW_t \\;(f \\equiv 0)',
        clickableTerms: [
          {
            id: 'd52t3-term-vpsde',
            latex: 'dx = -\\frac{1}{2}\\beta(t)x\\,dt + \\sqrt{\\beta(t)}\\,dW_t',
            label: 'Variance Preserving SDE (Continuous DDPM)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t3-term-vpmarg',
            latex: '\\alpha(t)^2 + \\sigma_{\\text{VP}}^2(t) = 1',
            label: 'VP Unit-Variance Conservation Law',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t3-term-vesde',
            latex: 'dx = \\sqrt{\\frac{d[\\sigma^2(t)]}{dt}}\\,dW_t',
            label: 'Variance Exploding SDE (Continuous SMLD)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t3-term-vemarg',
            latex: '\\text{Var}_{\\text{VE}}(x_t) = \\sigma_{\\text{data}}^2 + \\sigma_{\\text{VE}}^2(t)',
            label: 'Unbounded VE Marginal Variance Growth',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (VP-SDE Mean & Variance ODEs)**: By Itô\'s Lemma on $dx = -\\frac{1}{2}\\beta(t)x\\,dt + \\sqrt{\\beta(t)}\\,dW_t$, the mean obeys $\\frac{d\\mu_t}{dt} = -\\frac{1}{2}\\beta(t)\\mu_t \\implies \\mu_t = \\alpha(t)x_0$, and variance obeys $\\frac{dv_t}{dt} = -\\beta(t)v_t + \\beta(t) \\implies v_t = 1 - \\alpha(t)^2$.',
          '**Step 2 (VE-SDE Pure Diffusion)**: With $f(x, t) = 0$ and $g(t) = \\sqrt{d\\sigma^2(t)/dt}$, the mean remains constant $\\mu_t = x_0$ while conditional variance integrates directly to $\\int_0^t g(s)^2 ds = \\sigma^2(t) - \\sigma^2(0)$.',
          '**Step 3 (Equivalent Effective SNR)**: Both SDEs trace the exact same family of signal-to-noise ratios $\\text{SNR}(t) = \\alpha_{\\text{VP}}(t)^2 / \\sigma_{\\text{VP}}(t)^2 = 1 / \\sigma_{\\text{VE}}(t)^2$ up to a time-dependent state rescaling $x_{\\text{VP}}(t) = \\alpha_{\\text{VP}}(t)\\,x_{\\text{VE}}(t)$!',
        ],
      },
      visual: {
        kind: 'd52t3_vp_vs_ve_sde_3d',
        title: 'VP-SDE Bounded Probability Tube vs. VE-SDE Exploding Variance Cone',
        caption:
          'Adjust maximum VE noise scale σ_max to compare the unit-bounded marginal variance of VP-SDE against the expanding variance envelope of VE-SDE across t ∈ [0, 1].',
        is3D: false,
        controls: [
          {
            id: 'sigmaMax',
            label: 'VE-SDE Terminal Noise Scale (σ_max)',
            min: 2.0,
            max: 20.0,
            step: 1.0,
            defaultValue: 8.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing VP-SDE & VE-SDE Marginal Variances and Equivalent SNR Across 5 Timesteps',
        problemStatement:
          'For unit-variance data ($\\sigma_{\\text{data}}^2 = 1.00$), we evaluate a VP-SDE and a matched VE-SDE across 5 continuous timestamps $t \\in \\{0.10, 0.30, 0.50, 0.75, 1.00\\}$. The $4 \\times 5$ matrix $M_{\\text{vpve}}$ stores the timestamp $t_j$ (Row 1), the VP signal retention $\\alpha_{\\text{VP}}^2(t_j) = e^{-\\int_0^{t_j}\\beta(s)ds}$ (Row 2), the VP noise variance $\\sigma_{\\text{VP}}^2(t_j) = 1 - \\alpha_{\\text{VP}}^2(t_j)$ (Row 3), and the matched VE noise variance $\\sigma_{\\text{VE}}^2(t_j) = \\sigma_{\\text{VP}}^2(t_j) / \\alpha_{\\text{VP}}^2(t_j)$ (Row 4). Verify unit total variance $\\text{Var}_{\\text{VP}}(x_t) = \\alpha_{\\text{VP}}^2 + \\sigma_{\\text{VP}}^2 = 1.00$ at all 5 timestamps and compute the VE total variance growth $1 + \\sigma_{\\text{VE}}^2(t_j)$ along with the EDM input preconditioning scale $c_{\\text{in}}(t_5) = 1/\\sqrt{1 + \\sigma_{\\text{VE}}^2(t_5)}$.',
        matrices: [
          {
            id: 'd52t3-M',
            symbol: 'M_vpve',
            label: 'VP-SDE vs. VE-SDE Schedule & Variance Comparison Across 5 Timesteps (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Continuous Time t_j)',
              'Row 2 (VP Signal Variance α_VP²(t_j))',
              'Row 3 (VP Noise Variance σ_VP²(t_j))',
              'Row 4 (Matched VE Noise Variance σ_VE²(t_j))',
            ],
            colLabels: ['t_1 = 0.10', 't_2 = 0.30', 't_3 = 0.50', 't_4 = 0.75', 't_5 = 1.00'],
            values: [
              [0.1, 0.3, 0.5, 0.75, 1.0],
              [0.8, 0.64, 0.4, 0.2, 0.04],
              [0.2001, 0.36, 0.6, 0.8001, 0.96],
              [0.25, 0.5625, 1.5, 4.0, 24.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd52t3-M',
          },
        ],
        givenValuesRich:
          'Clean data variance {{d52t3-sdata|\\sigma_{\\text{data}}^2 = 1.00|Constant}}, so total marginal variance is $\\text{Var}_{\\text{VP}}(x_t) = \\alpha_{\\text{VP}}^2 + \\sigma_{\\text{VP}}^2$ and $\\text{Var}_{\\text{VE}}(x_t) = 1 + \\sigma_{\\text{VE}}^2$.',
        steps: [
          {
            id: 'd52t3-s1',
            title: 'Verify VP-SDE Unit Variance Preservation & Shared Signal-to-Noise Ratio SNR(t_j)',
            formulaRich:
              '$$\\text{Var}_{\\text{VP}}(x_{t_j}) = \\alpha_{\\text{VP}}^2(t_j)\\,{{d52t3-sdata|\\sigma_{\\text{data}}^2|Constant}} + \\sigma_{\\text{VP}}^2(t_j),\\quad \\text{SNR}(t_j) = \\frac{\\alpha_{\\text{VP}}^2(t_j)}{\\sigma_{\\text{VP}}^2(t_j)} = \\frac{1}{\\sigma_{\\text{VE}}^2(t_j)}$$',
            arithmeticRich:
              'At timestamps Row 1 ({{d52t3-M-r0c0|0.1|User-Defined}}, {{d52t3-M-r0c1|0.3|User-Defined}}, {{d52t3-M-r0c2|0.5|User-Defined}}, {{d52t3-M-r0c3|0.75|User-Defined}}, {{d52t3-M-r0c4|1.0|User-Defined}}) with clean variance {{d52t3-sdata|1.00|Constant}}, summing Row 2 $\\alpha_{\\text{VP}}^2$ ({{d52t3-M-r1c0|0.8|User-Defined}}, {{d52t3-M-r1c1|0.64|User-Defined}}, {{d52t3-M-r1c2|0.4|User-Defined}}, {{d52t3-M-r1c3|0.2|User-Defined}}, {{d52t3-M-r1c4|0.04|User-Defined}}) and Row 3 $\\sigma_{\\text{VP}}^2$ ({{d52t3-M-r2c0|0.2001|User-Defined}}, {{d52t3-M-r2c1|0.36|User-Defined}}, {{d52t3-M-r2c2|0.6|User-Defined}}, {{d52t3-M-r2c3|0.8001|User-Defined}}, {{d52t3-M-r2c4|0.96|User-Defined}}): | $\\text{Var}_{\\text{VP}}(x_{t_j}) = [0.80+0.20,\\; 0.64+0.36,\\; 0.40+0.60,\\; 0.20+0.80,\\; 0.04+0.96] = [1.00, 1.00, 1.00, 1.00, 1.00]$ → {{d52t3-res-vpvar|\\text{Var}_{\\text{VP}}(x_t) = 1.00000\\;\\forall t|Formula-Defined}}.',
            resultId: 'd52t3-res-vpvar',
            resultDisplay: 'Var_VP(x_t) = 1.00000 across all 5 timesteps',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd52t3-s2',
            title: 'Evaluate VE-SDE Total Variance Explosion & Terminal Preconditioning Scale c_in(1.0)',
            formulaRich:
              '$$\\text{Var}_{\\text{VE}}(x_{t_j}) = 1 + \\sigma_{\\text{VE}}^2(t_j),\\quad c_{\\text{in}}(t_5) = \\frac{1}{\\sqrt{1 + \\sigma_{\\text{VE}}^2(t_5)}} = \\sqrt{\\alpha_{\\text{VP}}^2(t_5)}$$',
            arithmeticRich:
              'Using Row 4 VE noise variances ({{d52t3-M-r3c0|0.25|User-Defined}}, {{d52t3-M-r3c1|0.5625|User-Defined}}, {{d52t3-M-r3c2|1.5|User-Defined}}, {{d52t3-M-r3c3|4.0|User-Defined}}, {{d52t3-M-r3c4|24.0|User-Defined}}) and {{d52t3-res-vpvar|\\text{Var}_{\\text{VP}}=1.00000|Formula-Defined}}: | Total VE variance $1 + \\sigma_{\\text{VE}}^2 = [1.25, 1.5625, 2.50, 5.00, 25.00]$ (expanding $25\\times$ at $t=1.0$). | EDM input scale factor $c_{\\text{in}}(1.0) = 1 / \\sqrt{25.00} = 0.20000 = \\sqrt{\\alpha_{\\text{VP}}^2(1.0)} = \\sqrt{0.04}$, proving that preconditioned VE-SDE recovers the exact unit-variance state of VP-SDE → {{d52t3-res-vevar|\\text{Var}_{\\text{VE}}(x_{1.0}) = 25.00000,\\; c_{\\text{in}}(1.0) = 0.20000|Formula-Defined}}.',
            resultId: 'd52t3-res-vevar',
            resultDisplay: 'Var_VE(x_1.0) = 25.00000, Preconditioning Scale c_in(1.0) = 0.20000',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'VP-SDE locks total marginal variance to {{d52t3-res-vpvar|\\text{Var}_{\\text{VP}}(x_t) = 1.00000|Formula-Defined}} via inward drift, whereas VE-SDE expands variance to {{d52t3-res-vevar|\\text{Var}_{\\text{VE}}(x_{1.0}) = 25.00000|Formula-Defined}} and is mapped isometrically back onto VP-SDE by the scaling factor $c_{\\text{in}}(t) = \\alpha_{\\text{VP}}(t) = 0.20000$.',
      },
      pythonCode: `import numpy as np

alpha2_vp = np.array([0.8, 0.64, 0.4, 0.2, 0.04])
sigma2_vp = np.array([0.2, 0.36, 0.6, 0.8, 0.96])
sigma2_ve = np.array([0.25, 0.5625, 1.5, 4.0, 24.0])

var_vp = alpha2_vp + sigma2_vp
var_ve = 1.0 + sigma2_ve
c_in = 1.0 / np.sqrt(var_ve)

print("Var_VP:", var_vp.tolist())
print("Var_VE:", var_ve.tolist())
print("c_in(t_5):", round(float(c_in[-1]), 5), "== sqrt(alpha2_vp[-1]):", round(float(np.sqrt(alpha2_vp[-1])), 5))`,
      pythonExpectedOutput: `Var_VP: [1.0, 1.0, 1.0, 1.0, 1.0]
Var_VE: [1.25, 1.5625, 2.5, 5.0, 25.0]
c_in(t_5): 0.2 == sqrt(alpha2_vp[-1]): 0.2`,
      recap: [
        'VP-SDE ($dx = -\\frac{1}{2}\\beta(t)x\\,dt + \\sqrt{\\beta(t)}\\,dW_t$) is continuous-time DDPM and keeps $\\alpha(t)^2 + \\sigma_{\\text{VP}}(t)^2 = 1$.',
        'VE-SDE ($dx = \\sqrt{d\\sigma^2(t)/dt}\\,dW_t$) is continuous-time SMLD/EDM with zero drift and growing variance $1 + \\sigma_{\\text{VE}}(t)^2$.',
        'Rescaling $x_{\\text{VP}}(t) = \\alpha_{\\text{VP}}(t)x_{\\text{VE}}(t)$ with $\\sigma_{\\text{VE}}(t) = \\sigma_{\\text{VP}}(t)/\\alpha_{\\text{VP}}(t)$ makes both SDEs mathematically isomorphic.',
      ],
      traceEdges: [
        { from: 'd52t3-term-vpsde', to: 'd52t3-res-vpvar' },
        { from: 'd52t3-term-vpmarg', to: 'd52t3-res-vpvar' },
        { from: 'd52t3-term-vesde', to: 'd52t3-res-vevar' },
        { from: 'd52t3-term-vemarg', to: 'd52t3-res-vevar' },
        { from: 'd52t3-res-vpvar', to: 'd52t3-res-vevar' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Fokker-Planck Equation Governing Time Evolution of Probability Density p_t(x)
    // =========================================================================
    {
      id: 'd52t4',
      dayNumber: 52,
      topicNumber: 4,
      title: 'Fokker-Planck Equation Governing Time Evolution of Probability Density p_t(x)',
      subtitle:
        'From stochastic single-particle Itô trajectories to the deterministic Kolmogorov Forward PDE governing the probability density cloud p_t(x)',
      definition:
        'While the Itô SDE $dx = f(x, t)\\,dt + g(t)\\,dW_t$ describes a single random sample trajectory, the marginal probability density $p_t(x)$ of the entire population evolves deterministically according to the **Fokker-Planck Equation** (also called the Kolmogorov Forward PDE): {{d52t4-term-fp|\\frac{\\partial p_t(x)}{\\partial t} = -\\nabla_x \\cdot \\big(f(x, t)p_t(x)\\big) + \\frac{1}{2}g(t)^2 \\Delta_x p_t(x)|Formula-Defined}}. Here {{d52t4-term-adv|-\\nabla_x \\cdot (f(x, t)p_t(x))|Formula-Defined}} is the first-order **advective flux divergence** carrying probability along drift $f$, and {{d52t4-term-diff|\\frac{1}{2}g(t)^2 \\Delta_x p_t(x)|Formula-Defined}} is the second-order **heat-equation diffusion** smoothing out sharp density peaks. Crucially, using the identity $\\nabla_x p_t(x) = p_t(x)\\nabla_x \\ln p_t(x)$, the Fokker-Planck equation rewrites as a pure continuity equation {{d52t4-term-cont|\\frac{\\partial p_t(x)}{\\partial t} = -\\nabla_x \\cdot \\left[\\left(f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)\\right)p_t(x)\\right]|Formula-Defined}}!',
      roleInML:
        'Rewriting the Fokker-Planck PDE as a continuity equation $\\partial_t p_t + \\nabla_x \\cdot (\\tilde{f}_{\\text{ODE}}\\,p_t) = 0$ with effective velocity $\\tilde{f}_{\\text{ODE}}(x, t) = f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)$ is the foundational proof of the **Probability Flow ODE** (Day 53), showing that a deterministic ODE can match the exact time-marginal densities of a stochastic SDE.',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{\\partial p_t(x)}{\\partial t} = -\\nabla_x \\cdot \\big(f(x, t)p_t(x)\\big) + \\frac{1}{2}g(t)^2 \\Delta_x p_t(x) = -\\nabla_x \\cdot \\left[\\left(f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)\\right)p_t(x)\\right]',
        clickableTerms: [
          {
            id: 'd52t4-term-fp',
            latex: '\\frac{\\partial p_t(x)}{\\partial t} = -\\nabla_x \\cdot (f p_t) + \\frac{1}{2}g(t)^2 \\Delta_x p_t',
            label: 'Fokker-Planck (Kolmogorov Forward) PDE',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t4-term-adv',
            latex: '-\\nabla_x \\cdot \\big(f(x, t)p_t(x)\\big)',
            label: 'Advective Drift Probability Flux Divergence',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t4-term-diff',
            latex: '\\frac{1}{2}g(t)^2 \\Delta_x p_t(x)',
            label: 'Laplacian Heat-Diffusion Smoothing Term',
            tag: 'Formula-Defined',
          },
          {
            id: 'd52t4-term-cont',
            latex: '-\\nabla_x \\cdot \\left[\\left(f - \\frac{1}{2}g^2\\nabla_x\\ln p_t\\right)p_t\\right]',
            label: 'Equivalent Liouville Continuity Equation Form',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Duality With Itô\'s Lemma)**: Take any compactly supported test function $\\phi(x)$ and equate $\\frac{d}{dt}\\int \\phi(x)p_t(x)\\,dx = \\int \\phi(x)\\,\\partial_t p_t(x)\\,dx$ with Itô\'s expectation $\\int \\big[\\nabla_x\\phi^T f + \\frac{1}{2}g^2\\Delta_x\\phi\\big]p_t(x)\\,dx$.',
          '**Step 2 (Integration by Parts)**: Integrating $\\int \\nabla_x\\phi^T (f p_t)\\,dx$ by parts flips the gradient onto $-\\nabla_x \\cdot (f p_t)$, and integrating $\\int (\\Delta_x\\phi)p_t\\,dx$ by parts twice moves the Laplacian onto $+\\frac{1}{2}g(t)^2 \\Delta_x p_t(x)$.',
          '**Step 3 (Score Factoring)**: Since $\\Delta_x p_t = \\nabla_x \\cdot (\\nabla_x p_t) = \\nabla_x \\cdot (p_t \\nabla_x \\ln p_t)$, factoring out $-\\nabla_x \\cdot [\\dots p_t]$ immediately yields {{d52t4-term-cont|\\tilde{f}_{\\text{ODE}} = f - \\frac{1}{2}g^2\\nabla_x\\ln p_t|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd52t4_fokker_planck_pde_3d',
        title: 'Fokker-Planck Density Evolution p_t(x): Multimodal Data p_0 Melting Into Gaussian p_T',
        caption:
          'Slide continuous time t from 0 to 1 to watch the Fokker-Planck PDE smooth a bimodal initial density p_0(x) into a single stationary Gaussian bell curve p_1(x).',
        is3D: false,
        controls: [
          {
            id: 'timeT',
            label: 'Diffusion Time (t)',
            min: 0.0,
            max: 1.0,
            step: 0.05,
            defaultValue: 0.35,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating Fokker-Planck Advection, Laplacian Diffusion & Net Density Rate ∂_t p_t(x) Across 5 Grid Points',
        problemStatement:
          'At time $t$ with diffusion coefficient $g(t)^2 = 1.20$ (so $\\frac{1}{2}g(t)^2 = 0.60$), we evaluate the 1D Fokker-Planck PDE across 5 spatial grid points $x_j \\in \\{-1.50, -0.75, 0.00, 0.90, 1.80\\}$ where the density $p_t(x)$ is still sharpening toward equilibrium. The $4 \\times 5$ matrix $M_{\\text{fp}}$ stores the spatial coordinate $x_j$ (Row 1), the current density $p_t(x_j)$ (Row 2), the advective flux term $A_j = -\\partial_x(f(x_j, t)p_t(x_j))$ (Row 3), and the Laplacian second derivative $\\Delta_x p_t(x_j) = \\partial_x^2 p_t(x_j)$ (Row 4). Compute the diffusive smoothing term $D_j = \\frac{1}{2}g(t)^2 \\Delta_x p_t(x_j)$ and the instantaneous time derivative $\\frac{\\partial p_t(x_j)}{\\partial t} = A_j + D_j$ at all 5 points.',
        matrices: [
          {
            id: 'd52t4-M',
            symbol: 'M_fp',
            label: 'Spatial Grid x_j, Density p_t(x_j), Advection Term A_j & Laplacian Δ_x p_t(x_j) (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Spatial Grid Coordinate x_j)',
              'Row 2 (Marginal Density p_t(x_j))',
              'Row 3 (Advection Term A_j = −∂_x(f·p_t))',
              'Row 4 (Density Laplacian Δ_x p_t(x_j))',
            ],
            colLabels: ['Grid 1', 'Grid 2', 'Grid 3 (Peak)', 'Grid 4', 'Grid 5'],
            values: [
              [-1.5, -0.75, 0.0, 0.9, 1.8],
              [0.12, 0.28, 0.42, 0.24, 0.08],
              [-0.09, 0.07, 0.21, 0.04, -0.11],
              [0.2, -0.1, -0.45, -0.05, 0.25],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd52t4-M',
          },
        ],
        givenValuesRich:
          'Half-squared diffusion coefficient {{d52t4-halfg2|\\frac{1}{2}g(t)^2 = 0.60|User-Defined}} ($g(t)^2 = 1.20$).',
        steps: [
          {
            id: 'd52t4-s1',
            title: 'Compute Laplacian Heat-Diffusion Vector D_j = ½g(t)² Δ_x p_t(x_j)',
            formulaRich:
              '$$D_j = {{d52t4-halfg2|\\frac{1}{2}g(t)^2|User-Defined}}\\,\\Delta_x p_t(x_j)$$',
            arithmeticRich:
              'At grid coordinates Row 1 ({{d52t4-M-r0c0|-1.5|User-Defined}}, {{d52t4-M-r0c1|-0.75|User-Defined}}, {{d52t4-M-r0c2|0.0|User-Defined}}, {{d52t4-M-r0c3|0.9|User-Defined}}, {{d52t4-M-r0c4|1.8|User-Defined}}) with densities Row 2 ({{d52t4-M-r1c0|0.12|User-Defined}}, {{d52t4-M-r1c1|0.28|User-Defined}}, {{d52t4-M-r1c2|0.42|User-Defined}}, {{d52t4-M-r1c3|0.24|User-Defined}}, {{d52t4-M-r1c4|0.08|User-Defined}}), multiplying Row 4 Laplacians ({{d52t4-M-r3c0|0.2|User-Defined}}, {{d52t4-M-r3c1|-0.1|User-Defined}}, {{d52t4-M-r3c2|-0.45|User-Defined}}, {{d52t4-M-r3c3|-0.05|User-Defined}}, {{d52t4-M-r3c4|0.25|User-Defined}}) by {{d52t4-halfg2|0.60|User-Defined}}: | $D = 0.60 \\times [0.20, -0.10, -0.45, -0.05, 0.25] = [0.12000, -0.06000, -0.27000, -0.03000, 0.15000]$ (negative at the peak $x=0$ where heat diffusion flattens the crest, positive in the tails!) → {{d52t4-res-diff|D = [0.12000, -0.06000, -0.27000, -0.03000, 0.15000]|Formula-Defined}}.',
            resultId: 'd52t4-res-diff',
            resultDisplay: 'D = [0.12000, -0.06000, -0.27000, -0.03000, 0.15000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd52t4-s2',
            title: 'Evaluate Fokker-Planck Time Derivative ∂_t p_t(x_j) = A_j + D_j & Verify Mass Conservation',
            formulaRich:
              '$$\\frac{\\partial p_t(x_j)}{\\partial t} = A_j + {{d52t4-res-diff|D_j|Formula-Defined}},\\quad \\sum_{j=1}^5 \\frac{\\partial p_t(x_j)}{\\partial t} = 0$$',
            arithmeticRich:
              'Adding Row 3 advection terms $A$ ({{d52t4-M-r2c0|-0.09|User-Defined}}, {{d52t4-M-r2c1|0.07|User-Defined}}, {{d52t4-M-r2c2|0.21|User-Defined}}, {{d52t4-M-r2c3|0.04|User-Defined}}, {{d52t4-M-r2c4|-0.11|User-Defined}}) to {{d52t4-res-diff|D|Formula-Defined}}: | $\\partial_t p_t = [-0.09+0.12,\\; 0.07-0.06,\\; 0.21-0.27,\\; 0.04-0.03,\\; -0.11+0.15] = [0.03000, 0.01000, -0.06000, 0.01000, 0.04000]$. | Notice that the peak at $x=0$ decreases ($\\partial_t p_t(0) = -0.06000$) while the tails rise ($+0.03000, +0.04000$) as diffusion broadens the distribution! → {{d52t4-res-fp|\\partial_t p_t = [0.03000, 0.01000, -0.06000, 0.01000, 0.04000]|Formula-Defined}}.',
            resultId: 'd52t4-res-fp',
            resultDisplay: '∂_t p_t = [0.03000, 0.01000, -0.06000, 0.01000, 0.04000]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'At the density peak $x = 0$, outward Laplacian diffusion ($D_3 = -0.27$) overwhelms inward drift advection ($A_3 = +0.21$), yielding {{d52t4-res-fp|\\partial_t p_t(0) = -0.06000|Formula-Defined}} while lifting the outer tails ($+0.03000, +0.04000$).',
      },
      pythonCode: `import numpy as np

A = np.array([-0.09, 0.07, 0.21, 0.04, -0.11])
lap = np.array([0.20, -0.10, -0.45, -0.05, 0.25])
half_g2 = 0.60

D = half_g2 * lap
dp_dt = A + D
print("D =", np.round(D, 5).tolist())
print("dp_dt =", np.round(dp_dt, 5).tolist())`,
      pythonExpectedOutput: `D = [0.12, -0.06, -0.27, -0.03, 0.15]
dp_dt = [0.03, 0.01, -0.06, 0.01, 0.04]`,
      recap: [
        'The Fokker-Planck PDE $\\partial_t p_t = -\\nabla_x \\cdot (f p_t) + \\frac{1}{2}g(t)^2 \\Delta_x p_t$ governs the deterministic evolution of the marginal density $p_t(x)$.',
        'Where density curves downward ($\\Delta_x p_t < 0$ at peaks), Laplacian diffusion lowers $p_t$; where density curves upward ($\\Delta_x p_t > 0$ in valleys/tails), diffusion fills in $p_t$.',
        'Factoring $\\Delta_x p_t = \\nabla_x \\cdot (p_t \\nabla_x \\ln p_t)$ converts the Fokker-Planck PDE into a deterministic transport equation with velocity $f - \\frac{1}{2}g^2\\nabla_x\\ln p_t$.',
      ],
      traceEdges: [
        { from: 'd52t4-term-fp', to: 'd52t4-res-diff' },
        { from: 'd52t4-term-diff', to: 'd52t4-res-diff' },
        { from: 'd52t4-term-adv', to: 'd52t4-res-fp' },
        { from: 'd52t4-term-cont', to: 'd52t4-res-fp' },
        { from: 'd52t4-res-diff', to: 'd52t4-res-fp' },
      ],
    },
  ],
};
