import { DayModule } from '../types/notes';

export const day53Module: DayModule = {
  dayNumber: 53,
  title: 'Reverse-Time SDEs & Probability Flow ODEs',
  shortLabel: 'Day 53',
  mlApplication: 'Fast Deterministic Sampling in Stable Diffusion & Video Generators',
  topics: [
    // =========================================================================
    // TOPIC 1: Anderson's Reverse-Time SDE Theorem Using the Time-Dependent Score ∇_x log p_t(x)
    // =========================================================================
    {
      id: 'd53t1',
      dayNumber: 53,
      topicNumber: 1,
      title: "Anderson's Reverse-Time SDE Theorem Using the Time-Dependent Score ∇_x log p_t(x)",
      subtitle:
        'Reversing any forward Itô diffusion process in continuous time by subtracting g(t)² ∇_x ln p_t(x) from the forward drift',
      definition:
        'Given a forward Itô SDE $dx = f(x, t)\\,dt + g(t)\\,dW_t$ running from $t = 0$ to $t = T$, **Anderson\'s Reverse-Time SDE Theorem** (Anderson, 1982; Song et al., 2021) proves that the exact time-reversed process running backward from $t = T$ to $t = 0$ obeys the stochastic differential equation: {{d53t1-term-revsde|dx = \\Big[f(x, t) - g(t)^2 \\nabla_x \\ln p_t(x)\\Big]dt + g(t)\\,d\\bar{W}_t,\\quad (dt < 0)|Formula-Defined}}, where $\\bar{W}_t$ is a reverse-time Wiener process and {{d53t1-term-revdrift|\\tilde{f}_{\\text{SDE}}(x, t) = f(x, t) - g(t)^2 \\nabla_x \\ln p_t(x)|Formula-Defined}} is the reverse drift field. Since $dt < 0$ when integrating backward from $T$ to $0$, the displacement over a backward step $-|dt|$ points in the direction of {{d53t1-term-scorepull|-\\tilde{f}_{\\text{SDE}}(x, t)\\,|dt| = \\big[-f(x, t) + g(t)^2 s_\\theta(x, t)\\big]|dt||Formula-Defined}}, climbing uphill along the score $+g(t)^2 \\nabla_x \\ln p_t(x)$!',
      roleInML:
        'Anderson\'s theorem is the continuous-time heart of generative diffusion: once a neural network $s_\\theta(x, t) \\approx \\nabla_x \\ln p_t(x)$ (or $-\\epsilon_\\theta(x, t)/\\sigma_t$) is trained across $t \\in [0, T]$, substituting $s_\\theta$ into Anderson\'s reverse SDE transforms prior Gaussian noise $x(T) \\sim \\mathcal{N}(0, I)$ into realistic samples $x(0) \\sim p_{\\text{data}}$.',
      mathWorking: {
        mainFormulaLatex:
          'dx = \\Big[f(x, t) - g(t)^2 \\nabla_x \\ln p_t(x)\\Big]dt + g(t)\\,d\\bar{W}_t \\quad (dt < 0),\\qquad \\Delta x = -\\tilde{f}_{\\text{SDE}}(x, t)|dt| + g(t)\\sqrt{|dt|}\\,z',
        clickableTerms: [
          {
            id: 'd53t1-term-revsde',
            latex: 'dx = [f(x, t) - g(t)^2 \\nabla_x \\ln p_t(x)]\\,dt + g(t)\\,d\\bar{W}_t',
            label: "Anderson's Reverse-Time SDE (dt < 0)",
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t1-term-revdrift',
            latex: '\\tilde{f}_{\\text{SDE}}(x, t) = f(x, t) - g(t)^2 s_\\theta(x, t)',
            label: 'Reverse-Time SDE Drift Coefficient',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t1-term-scorepull',
            latex: 'g(t)^2 \\nabla_x \\ln p_t(x)',
            label: 'Score-Guided Restorative Velocity Pull',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t1-term-revnoise',
            latex: 'g(t)\\,d\\bar{W}_t = g(t)\\sqrt{|dt|}\\,z',
            label: 'Reverse-Time Brownian Diffusion Injection',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why Does Subtracting $g(t)^2 \\nabla_x \\ln p_t$ Reverse Time?)**: The forward Fokker-Planck equation has flux $J_{\\text{fwd}} = f p_t - \\frac{1}{2}g^2 \\nabla_x p_t$. Reversing time ($t \\to T - t$) requires a backward stochastic process whose backward Kolmogorov/Fokker-Planck diffusion $+\\frac{1}{2}g^2\\Delta_x p_t$ is counterbalanced by twice the score flux $-g(t)^2 \\nabla_x \\ln p_t(x)$.',
          '**Step 2 (Sign Convention for Backward Step $dt = -\\Delta\\tau < 0$)**: In Euler-Maruyama backward stepping $x_{t - \\Delta\\tau} = x_t + \\tilde{f}_{\\text{SDE}}(x_t, t)(-\\Delta\\tau) + g(t)\\sqrt{\\Delta\\tau}\\,z$, the negative sign on $-\\Delta\\tau$ flips $-g(t)^2 s_\\theta(x_t, t)(-\\Delta\\tau) = +g(t)^2 s_\\theta(x_t, t)\\Delta\\tau$, pushing $x$ uphill toward high probability density!',
          '**Step 3 (Predictor-Corrector Sampling)**: Song et al. (2021) combine an Euler-Maruyama reverse-SDE predictor step with an Annealed Langevin MCMC corrector step at each timestep $t$.',
        ],
      },
      visual: {
        kind: 'd53t1_anderson_reverse_sde_3d',
        title: "Anderson's Reverse-Time SDE Trajectories Guided by Time-Dependent Score ∇_x ln p_t(x)",
        caption:
          'Adjust the diffusion strength g(t) to inspect how the score pull +g(t)²s_θ(x, t)|dt| steers noisy reverse trajectories from t = 1 back onto the data modes at t = 0.',
        is3D: false,
        controls: [
          {
            id: 'gScale',
            label: 'Diffusion Scale g(t)',
            min: 0.4,
            max: 1.8,
            step: 0.1,
            defaultValue: 1.2,
          },
        ],
      },
      example: {
        scenarioTitle: 'Executing an Euler-Maruyama Reverse-Time SDE Step Across 5 Latent Dimensions',
        problemStatement:
          'At time $t = 0.60$ with squared diffusion coefficient $g(t)^2 = 1.44$ ($g(t) = 1.20$) and backward step $dt = -0.04$ ($|dt| = 0.04, \\sqrt{|dt|} = 0.20$), we take one reverse-time Euler-Maruyama step in 5D latent space. The $4 \\times 5$ matrix $M_{\\text{revsde}}$ stores the current state $x_t$ (Row 1), the forward drift $f(x_t, t) = -0.50 x_t$ (Row 2), the predicted Stein score $s_\\theta(x_t, t) \\approx \\nabla_x \\ln p_t(x_t)$ (Row 3), and the reverse Brownian draw $z \\sim \\mathcal{N}(0, I_5)$ (Row 4). Compute the reverse drift coefficient $\\tilde{f}_{\\text{SDE}}(x_t, t) = f(x_t, t) - g(t)^2 s_\\theta(x_t, t)$ and the updated backward state $x_{t - 0.04} = x_t + \\tilde{f}_{\\text{SDE}}(x_t, t)\\,dt + g(t)\\sqrt{|dt|}\\,z$.',
        matrices: [
          {
            id: 'd53t1-M',
            symbol: 'M_revsde',
            label: '5D State x_t, Forward Drift f, Score s_θ & Reverse Wiener Draw z (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Current State x_t at t=0.60)',
              'Row 2 (Forward Drift f(x_t, t) = −0.50 x_t)',
              'Row 3 (Predicted Score s_θ(x_t, t))',
              'Row 4 (Reverse Brownian Draw z)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [0.8, -1.2, 0.4, -0.6, 1.0],
              [-0.4, 0.6, -0.2, 0.3, -0.5],
              [1.25, -1.5, 0.75, -1.0, 0.5],
              [0.15, -0.25, 0.1, -0.2001, 0.05],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd53t1-M',
          },
        ],
        givenValuesRich:
          'Diffusion squared {{d53t1-g2|g(t)^2 = 1.44|User-Defined}} ($g(t) = 1.20$), backward time step {{d53t1-dt|dt = -0.04|User-Defined}} ($|dt| = 0.04$), and noise multiplier $g(t)\\sqrt{|dt|} = 1.20 \\times 0.20 = 0.24$.',
        steps: [
          {
            id: 'd53t1-s1',
            title: 'Compute Anderson Reverse-Time SDE Drift Coefficient f̃_SDE = f − g(t)² s_θ',
            formulaRich:
              '$$\\tilde{f}_{\\text{SDE}}(x_t, t) = f(x_t, t) - {{d53t1-g2|g(t)^2|User-Defined}}\\,s_\\theta(x_t, t)$$',
            arithmeticRich:
              'Using Row 1 state $x_t$ ({{d53t1-M-r0c0|0.8|User-Defined}}, {{d53t1-M-r0c1|-1.2|User-Defined}}, {{d53t1-M-r0c2|0.4|User-Defined}}, {{d53t1-M-r0c3|-0.6|User-Defined}}, {{d53t1-M-r0c4|1.0|User-Defined}}), Row 2 forward drift $f$ ({{d53t1-M-r1c0|-0.4|User-Defined}}, {{d53t1-M-r1c1|0.6|User-Defined}}, {{d53t1-M-r1c2|-0.2|User-Defined}}, {{d53t1-M-r1c3|0.3|User-Defined}}, {{d53t1-M-r1c4|-0.5|User-Defined}}), and Row 3 score $s_\\theta$ ({{d53t1-M-r2c0|1.25|User-Defined}}, {{d53t1-M-r2c1|-1.5|User-Defined}}, {{d53t1-M-r2c2|0.75|User-Defined}}, {{d53t1-M-r2c3|-1.0|User-Defined}}, {{d53t1-M-r2c4|0.5|User-Defined}}) with {{d53t1-g2|g^2 = 1.44|User-Defined}}: | $g^2 s_\\theta = [1.80, -2.16, 1.08, -1.44, 0.72]$. | $\\tilde{f}_{\\text{SDE}} = f - g^2 s_\\theta = [-0.40 - 1.80,\\; 0.60 - (-2.16),\\; -0.20 - 1.08,\\; 0.30 - (-1.44),\\; -0.50 - 0.72] = [-2.20000, 2.76000, -1.28000, 1.74000, -1.22000]$ → {{d53t1-res-frev|\\tilde{f}_{\\text{SDE}} = [-2.20000, 2.76000, -1.28000, 1.74000, -1.22000]|Formula-Defined}}.',
            resultId: 'd53t1-res-frev',
            resultDisplay: 'f̃_SDE = [-2.20000, 2.76000, -1.28000, 1.74000, -1.22000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd53t1-s2',
            title: 'Execute Backward Euler-Maruyama Update x_{t−0.04} = x_t + f̃_SDE · dt + g(t)√|dt| z',
            formulaRich:
              '$$x_{t-0.04} = x_t + {{d53t1-res-frev|\\tilde{f}_{\\text{SDE}}|Formula-Defined}}\\,({{d53t1-dt|dt|User-Defined}}) + g(t)\\sqrt{|dt|}\\,z$$',
            arithmeticRich:
              'Multiplying {{d53t1-res-frev|\\tilde{f}_{\\text{SDE}}|Formula-Defined}} by {{d53t1-dt|dt = -0.04|User-Defined}} gives deterministic step $\\Delta x_{\\text{det}} = [0.08800, -0.11040, 0.05120, -0.06960, 0.04880]$. | Multiplying Row 4 noise $z$ ({{d53t1-M-r3c0|0.15|User-Defined}}, {{d53t1-M-r3c1|-0.25|User-Defined}}, {{d53t1-M-r3c2|0.1|User-Defined}}, {{d53t1-M-r3c3|-0.2001|User-Defined}}, {{d53t1-M-r3c4|0.05|User-Defined}}) by $g\\sqrt{|dt|} = 0.24$ gives stochastic step $\\Delta x_{\\text{stoch}} = [0.03600, -0.06000, 0.02400, -0.04800, 0.01200]$. | Adding both to $x_t$: $x_{0.56} = [0.92400, -1.37040, 0.47520, -0.71760, 1.06080]$ → {{d53t1-res-xnext|x_{0.56} = [0.92400, -1.37040, 0.47520, -0.71760, 1.06080]|Formula-Defined}}.',
            resultId: 'd53t1-res-xnext',
            resultDisplay: 'x_0.56 = [0.92400, -1.37040, 0.47520, -0.71760, 1.06080]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Anderson\'s reverse drift {{d53t1-res-frev|\\tilde{f}_{\\text{SDE}} = [-2.20, 2.76, -1.28, 1.74, -1.22]|Formula-Defined}} multiplied by $dt = -0.04$ pushes every coordinate uphill along the score $s_\\theta$, updating the state to {{d53t1-res-xnext|x_{0.56} = [0.92400, -1.37040, 0.47520, -0.71760, 1.06080]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x_t = np.array([0.8, -1.2, 0.4, -0.6, 1.0])
f = np.array([-0.4, 0.6, -0.2, 0.3, -0.5])
score = np.array([1.25, -1.5, 0.75, -1.0, 0.5])
z = np.array([0.15, -0.25, 0.1, -0.2, 0.05])

g2, g, dt = 1.44, 1.20, -0.04
f_rev = f - g2 * score
x_next = x_t + f_rev * dt + g * np.sqrt(abs(dt)) * z

print("f_rev =", np.round(f_rev, 5).tolist())
print("x_0.56 =", np.round(x_next, 5).tolist())`,
      pythonExpectedOutput: `f_rev = [-2.2, 2.76, -1.28, 1.74, -1.22]
x_0.56 = [0.924, -1.3704, 0.4752, -0.7176, 1.0608]`,
      recap: [
        'Anderson\'s Reverse-Time SDE has drift $\\tilde{f}_{\\text{SDE}}(x, t) = f(x, t) - g(t)^2 \\nabla_x \\ln p_t(x)$ with backward differential $dt < 0$.',
        'Over a backward step $-|dt|$, the score term contributes $+g(t)^2 \\nabla_x \\ln p_t(x)|dt|$, pulling particles toward high-density regions.',
        'Replacing the true score $\\nabla_x \\ln p_t(x)$ with a learned score network $s_\\theta(x, t)$ enables generative sampling via Euler-Maruyama discretization.',
      ],
      traceEdges: [
        { from: 'd53t1-term-revsde', to: 'd53t1-res-frev' },
        { from: 'd53t1-term-revdrift', to: 'd53t1-res-frev' },
        { from: 'd53t1-term-scorepull', to: 'd53t1-res-xnext' },
        { from: 'd53t1-term-revnoise', to: 'd53t1-res-xnext' },
        { from: 'd53t1-res-frev', to: 'd53t1-res-xnext' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Deriving the Deterministic Probability Flow ODE Sharing Identical Marginal Densities
    // =========================================================================
    {
      id: 'd53t2',
      dayNumber: 53,
      topicNumber: 2,
      title: 'Deriving the Deterministic Probability Flow ODE Sharing Identical Marginal Densities',
      subtitle:
        'Why removing Brownian noise dW̄_t and halving the score correction to −½g(t)²∇_x ln p_t(x) preserves the exact same marginal density p_t(x) at every instant t',
      definition:
        'Every forward diffusion SDE $dx = f(x, t)\\,dt + g(t)\\,dW_t$ induces a deterministic **Probability Flow Ordinary Differential Equation (ODE)** (Song et al., 2021): {{d53t2-term-ode|\\frac{dx}{dt} = \\tilde{f}_{\\text{ODE}}(x, t) = f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)|Formula-Defined}} that shares the **exact same marginal probability densities** $p_t(x)$ for all $t \\in [0, T]$! Notice the crucial factor of {{d53t2-term-half|\\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)|Formula-Defined}} instead of the full $g(t)^2 \\nabla_x \\ln p_t(x)$ in Anderson\'s Reverse SDE: in fact, the Probability Flow ODE velocity is the exact arithmetic midpoint of the forward drift and the reverse SDE drift: {{d53t2-term-midpoint|\\tilde{f}_{\\text{ODE}}(x, t) = \\frac{1}{2}\\Big(f(x, t) + \\tilde{f}_{\\text{SDE}}(x, t)\\Big)|Formula-Defined}}.',
      roleInML:
        'By converting a stochastic diffusion model into a deterministic ODE without retraining a single weight, the Probability Flow ODE enables: (1) deterministic bijective encoding $x(0) \\leftrightarrow x(T)$ for exact image inversion and latent semantic editing, (2) exact log-likelihood computation, and (3) $10\\times$–$50\\times$ faster sampling using adaptive or high-order numerical ODE solvers.',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{dx}{dt} = \\tilde{f}_{\\text{ODE}}(x, t) = f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x) = \\frac{f(x, t) + \\tilde{f}_{\\text{SDE}}(x, t)}{2}',
        clickableTerms: [
          {
            id: 'd53t2-term-ode',
            latex: '\\frac{dx}{dt} = f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)',
            label: 'Deterministic Probability Flow ODE',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t2-term-half',
            latex: '-\\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)',
            label: 'Half-Amplitude Score Correction Matching Fokker-Planck Flux',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t2-term-midpoint',
            latex: '\\tilde{f}_{\\text{ODE}} = \\frac{1}{2}(f + \\tilde{f}_{\\text{SDE}})',
            label: 'Forward/Reverse Drift Midpoint Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t2-term-liouville',
            latex: '\\partial_t p_t = -\\nabla_x \\cdot (\\tilde{f}_{\\text{ODE}}\\,p_t)',
            label: 'Liouville Continuity Equation Matching SDE Marginals',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Fokker-Planck to Liouville Equivalence)**: In Topic 52.4 we rewrote the Fokker-Planck PDE of the SDE as $\\partial_t p_t(x) = -\\nabla_x \\cdot \\big[(f - \\frac{1}{2}g^2 \\nabla_x \\ln p_t)p_t\\big]$.',
          '**Step 2 (Zero-Diffusion SDE = ODE)**: A deterministic ODE $dx/dt = \\tilde{f}_{\\text{ODE}}(x, t)$ is an SDE with $g_{\\text{ODE}}(t) = 0$, whose Fokker-Planck equation is the Liouville continuity PDE {{d53t2-term-liouville|\\partial_t p_t = -\\nabla_x \\cdot (\\tilde{f}_{\\text{ODE}}\\,p_t)|Formula-Defined}}.',
          '**Step 3 (Identical Marginals)**: Because both PDEs are identical and start from the same initial density $p_0(x)$, uniqueness of the PDE solution guarantees $p_t^{\\text{ODE}}(x) = p_t^{\\text{SDE}}(x)$ for every $t \\in [0, T]$!',
        ],
      },
      visual: {
        kind: 'd53t2_prob_flow_ode_3d',
        title: 'Deterministic Probability Flow ODE Streamlines vs. Stochastic Reverse SDE Paths',
        caption:
          'Compare smooth laminar Probability Flow ODE streamlines against jittery Reverse-Time SDE sample paths sharing the exact same cross-sectional density p_t(x).',
        is3D: false,
        controls: [
          {
            id: 'stochEta',
            label: 'Stochasticity Interpolation (0 = Pure ODE, 1 = Full Reverse SDE)',
            min: 0.0,
            max: 1.0,
            step: 0.1,
            defaultValue: 0.0,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing Probability Flow ODE Velocity f̃_ODE Against Reverse SDE Drift f̃_SDE Across 5 Dimensions',
        problemStatement:
          'At time $t = 0.50$ with squared diffusion coefficient $g(t)^2 = 1.60$ (so $\\frac{1}{2}g(t)^2 = 0.80$) and backward step $dt = -0.10$, we evaluate the deterministic Probability Flow ODE velocity $\\tilde{f}_{\\text{ODE}}(x_t, t)$ across 5 latent dimensions. The $4 \\times 5$ matrix $M_{\\text{pfode}}$ stores the current state $x_t$ (Row 1), the forward drift $f(x_t, t)$ (Row 2), the score vector $s_\\theta(x_t, t) = \\nabla_x \\ln p_t(x_t)$ (Row 3), and the full Anderson reverse-SDE drift $\\tilde{f}_{\\text{SDE}}(x_t, t) = f(x_t, t) - g(t)^2 s_\\theta(x_t, t)$ (Row 4). Compute the Probability Flow ODE velocity $\\tilde{f}_{\\text{ODE}}(x_t, t) = f(x_t, t) - \\frac{1}{2}g(t)^2 s_\\theta(x_t, t)$, verify the midpoint identity $\\tilde{f}_{\\text{ODE}} = \\frac{1}{2}(f + \\tilde{f}_{\\text{SDE}})$, and compute the deterministic backward state $x_{0.40} = x_t + \\tilde{f}_{\\text{ODE}}\\,dt$.',
        matrices: [
          {
            id: 'd53t2-M',
            symbol: 'M_pfode',
            label: '5D State x_t, Forward Drift f, Score s_θ & Reverse SDE Drift f̃_SDE (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Current State x_t at t=0.50)',
              'Row 2 (Forward Drift f(x_t, t))',
              'Row 3 (Score Vector s_θ(x_t, t))',
              'Row 4 (Reverse SDE Drift f̃_SDE = f − 1.60 s_θ)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [1.2, -0.9, 0.6, -1.5, 0.3],
              [-0.6, 0.45, -0.3, 0.75, -0.15],
              [1.0, -1.25, 0.5, -1.5001, 0.7501],
              [-2.2, 2.45, -1.1, 3.15, -1.35],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd53t2-M',
          },
        ],
        givenValuesRich:
          'Half-squared diffusion {{d53t2-halfg2|\\frac{1}{2}g(t)^2 = 0.80|User-Defined}} ($g(t)^2 = 1.60$) and backward ODE step {{d53t2-dt|dt = -0.10|User-Defined}}.',
        steps: [
          {
            id: 'd53t2-s1',
            title: 'Compute Probability Flow ODE Velocity f̃_ODE = f − ½g(t)² s_θ & Verify Midpoint Identity',
            formulaRich:
              '$$\\tilde{f}_{\\text{ODE}}(x_t, t) = f(x_t, t) - {{d53t2-halfg2|\\frac{1}{2}g(t)^2|User-Defined}}\\,s_\\theta(x_t, t) = \\frac{f(x_t, t) + \\tilde{f}_{\\text{SDE}}(x_t, t)}{2}$$',
            arithmeticRich:
              'Using Row 2 forward drift $f$ ({{d53t2-M-r1c0|-0.6|User-Defined}}, {{d53t2-M-r1c1|0.45|User-Defined}}, {{d53t2-M-r1c2|-0.3|User-Defined}}, {{d53t2-M-r1c3|0.75|User-Defined}}, {{d53t2-M-r1c4|-0.15|User-Defined}}), Row 3 score $s_\\theta$ ({{d53t2-M-r2c0|1.0|User-Defined}}, {{d53t2-M-r2c1|-1.25|User-Defined}}, {{d53t2-M-r2c2|0.5|User-Defined}}, {{d53t2-M-r2c3|-1.5001|User-Defined}}, {{d53t2-M-r2c4|0.7501|User-Defined}}), and Row 4 reverse SDE drift $\\tilde{f}_{\\text{SDE}}$ ({{d53t2-M-r3c0|-2.2|User-Defined}}, {{d53t2-M-r3c1|2.45|User-Defined}}, {{d53t2-M-r3c2|-1.1|User-Defined}}, {{d53t2-M-r3c3|3.15|User-Defined}}, {{d53t2-M-r3c4|-1.35|User-Defined}}): | $\\frac{1}{2}g^2 s_\\theta = 0.80 s_\\theta = [0.80, -1.00, 0.40, -1.20, 0.60]$. | $\\tilde{f}_{\\text{ODE}} = f - 0.80 s_\\theta = [-1.40000, 1.45000, -0.70000, 1.95000, -0.75000]$, which equals $\\frac{1}{2}(f + \\tilde{f}_{\\text{SDE}})$ in every coordinate! → {{d53t2-res-fode|\\tilde{f}_{\\text{ODE}} = [-1.40000, 1.45000, -0.70000, 1.95000, -0.75000]|Formula-Defined}}.',
            resultId: 'd53t2-res-fode',
            resultDisplay: 'f̃_ODE = [-1.40000, 1.45000, -0.70000, 1.95000, -0.75000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd53t2-s2',
            title: 'Take Deterministic Backward ODE Step x_{0.40} = x_{0.50} + f̃_ODE · dt',
            formulaRich:
              '$$x_{0.40} = x_{0.50} + {{d53t2-res-fode|\\tilde{f}_{\\text{ODE}}|Formula-Defined}}\\,({{d53t2-dt|dt|User-Defined}})$$',
            arithmeticRich:
              'Using Row 1 state $x_{0.50}$ ({{d53t2-M-r0c0|1.2|User-Defined}}, {{d53t2-M-r0c1|-0.9|User-Defined}}, {{d53t2-M-r0c2|0.6|User-Defined}}, {{d53t2-M-r0c3|-1.5|User-Defined}}, {{d53t2-M-r0c4|0.3|User-Defined}}) and multiplying {{d53t2-res-fode|\\tilde{f}_{\\text{ODE}}|Formula-Defined}} by {{d53t2-dt|dt = -0.10|User-Defined}}: | $\\Delta x_{\\text{ODE}} = [0.14000, -0.14500, 0.07000, -0.19500, 0.07500]$. | $x_{0.40} = [1.34000, -1.04500, 0.67000, -1.69500, 0.37500]$ → {{d53t2-res-xode|x_{0.40} = [1.34000, -1.04500, 0.67000, -1.69500, 0.37500]|Formula-Defined}}.',
            resultId: 'd53t2-res-xode',
            resultDisplay: 'x_0.40 = [1.34000, -1.04500, 0.67000, -1.69500, 0.37500]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The deterministic Probability Flow ODE velocity {{d53t2-res-fode|\\tilde{f}_{\\text{ODE}} = [-1.40, 1.45, -0.70, 1.95, -0.75]|Formula-Defined}} sits halfway between forward drift $f$ and reverse SDE drift $\\tilde{f}_{\\text{SDE}}$, advancing the state noise-free to {{d53t2-res-xode|x_{0.40} = [1.34000, -1.04500, 0.67000, -1.69500, 0.37500]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x_t = np.array([1.2, -0.9, 0.6, -1.5, 0.3])
f = np.array([-0.6, 0.45, -0.3, 0.75, -0.15])
score = np.array([1.0, -1.25, 0.5, -1.5, 0.75])
f_sde = np.array([-2.2, 2.45, -1.1, 3.15, -1.35])

f_ode = f - 0.80 * score
x_040 = x_t + f_ode * (-0.10)
print("f_ode =", np.round(f_ode, 5).tolist(), "== 0.5*(f + f_sde):", np.allclose(f_ode, 0.5*(f + f_sde)))
print("x_0.40 =", np.round(x_040, 5).tolist())`,
      pythonExpectedOutput: `f_ode = [-1.4, 1.45, -0.7, 1.95, -0.75] == 0.5*(f + f_sde): True
x_0.40 = [1.34, -1.045, 0.67, -1.695, 0.375]`,
      recap: [
        'The Probability Flow ODE $dx/dt = f(x, t) - \\frac{1}{2}g(t)^2 \\nabla_x \\ln p_t(x)$ has the exact same marginal density $p_t(x)$ as the forward and reverse SDEs.',
        'Its velocity field is the midpoint $\\frac{1}{2}(f + \\tilde{f}_{\\text{SDE}})$ because zeroing out Brownian diffusion halves the required score drift correction.',
        'Because the ODE is deterministic and reversible, integrating forward $0 \\to T$ encodes any real image $x(0)$ uniquely into a latent code $x(T)$.',
      ],
      traceEdges: [
        { from: 'd53t2-term-ode', to: 'd53t2-res-fode' },
        { from: 'd53t2-term-half', to: 'd53t2-res-fode' },
        { from: 'd53t2-term-midpoint', to: 'd53t2-res-fode' },
        { from: 'd53t2-term-liouville', to: 'd53t2-res-xode' },
        { from: 'd53t2-res-fode', to: 'd53t2-res-xode' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Deterministic Fast Sampling & Exact Likelihood Evaluation via ODE Integration
    // =========================================================================
    {
      id: 'd53t3',
      dayNumber: 53,
      topicNumber: 3,
      title: 'Deterministic Fast Sampling & Exact Likelihood Evaluation via ODE Integration',
      subtitle:
        'Computing exact data log-likelihoods ln p_0(x_0) via the Instantaneous Change-of-Variables Theorem and Skilling-Hutchinson trace estimation',
      definition:
        'Because the Probability Flow ODE $\\frac{dx}{dt} = \\tilde{f}_\\theta(x(t), t)$ defines a smooth deterministic flow between data $x(0) \\sim p_0$ and Gaussian prior $x(T) \\sim p_T = \\mathcal{N}(0, I_d)$, the **Instantaneous Change-of-Variables Formula** (Continuous Normalizing Flow theorem of Chen et al., 2018; Song et al., 2021) gives the time rate of change of log-density along any trajectory as $\\frac{\\partial \\ln p_t(x(t))}{\\partial t} = -\\nabla_x \\cdot \\tilde{f}_\\theta(x(t), t)$. Integrating from $t = 0$ to $t = T$ yields the **exact log-likelihood**: {{d53t3-term-exactll|\\ln p_0(x(0)) = \\ln p_T(x(T)) + \\int_0^T \\nabla_x \\cdot \\tilde{f}_\\theta(x(t), t)\\,dt|Formula-Defined}}, where {{d53t3-term-div|\\nabla_x \\cdot \\tilde{f}_\\theta(x, t) = \\text{Tr}\\!\\left(\\frac{\\partial \\tilde{f}_\\theta(x, t)}{\\partial x}\\right)|Formula-Defined}} is the velocity divergence, estimated in $O(1)$ vector-Jacobian products via the **Skilling-Hutchinson Trace Estimator**: {{d53t3-term-hutch|\\nabla_x \\cdot \\tilde{f}_\\theta(x, t) = \\mathbb{E}_{v \\sim \\mathcal{N}(0, I)}\\!\\left[v^T \\frac{\\partial \\tilde{f}_\\theta(x, t)}{\\partial x} v\\right]|Formula-Defined}}.',
      roleInML:
        'Discrete DDPMs can only evaluate a variational lower bound (ELBO / VLB), never the exact likelihood $\\ln p_0(x_0)$. The Probability Flow ODE turns any trained score/diffusion model into an exact likelihood model achieving state-of-the-art negative log-likelihood (bits/dim) on CIFAR-10 and ImageNet without architectural constraints like invertible coupling layers.',
      mathWorking: {
        mainFormulaLatex:
          '\\ln p_0(x(0)) = \\ln p_T(x(T)) + \\int_0^T \\text{Tr}\\!\\left(\\frac{\\partial \\tilde{f}_\\theta(x(t), t)}{\\partial x}\\right)dt,\\qquad \\text{Tr}(J_{\\tilde{f}}) = \\mathbb{E}_{v \\sim \\mathcal{N}(0,I)}\\!\\left[v^T J_{\\tilde{f}}\\,v\\right]',
        clickableTerms: [
          {
            id: 'd53t3-term-exactll',
            latex: '\\ln p_0(x(0)) = \\ln p_T(x(T)) + \\int_0^T \\nabla_x \\cdot \\tilde{f}_\\theta(x(t), t)\\,dt',
            label: 'Exact Continuous Change-of-Variables Log-Likelihood',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t3-term-priorll',
            latex: '\\ln p_T(x(T)) = -\\frac{d}{2}\\ln(2\\pi) - \\frac{1}{2}\\|x(T)\\|_2^2',
            label: 'Exact Isotropic Gaussian Prior Log-Density',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t3-term-div',
            latex: '\\nabla_x \\cdot \\tilde{f}_\\theta = \\text{Tr}\\!\\left(\\frac{\\partial \\tilde{f}_\\theta}{\\partial x}\\right) = \\sum_{i=1}^d \\frac{\\partial \\tilde{f}_{\\theta, i}}{\\partial x_i}',
            label: 'Jacobian Trace / Velocity Divergence',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t3-term-hutch',
            latex: '\\mathbb{E}_{v}[v^T J_{\\tilde{f}} v] = \\text{Tr}(J_{\\tilde{f}})',
            label: 'Skilling-Hutchinson Unbiased Trace Estimator',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (From Discrete Jacobian Determinant to Continuous Trace)**: For an infinitesimal flow map $T_{dt}(x) = x + \\tilde{f}_\\theta(x, t)\\,dt$, the Jacobian matrix is $I + J_{\\tilde{f}}\\,dt$. By $\\ln \\det(I + A\\,dt) = \\text{Tr}(A)\\,dt + O(dt^2)$, discrete change-of-variables $\\ln p_t(x_t) = \\ln p_{t+dt}(x_{t+dt}) + \\ln|\\det J_{T_{dt}}|$ becomes the ODE $\\frac{d}{dt}\\ln p_t(x(t)) = -\\text{Tr}(J_{\\tilde{f}})$.',
          '**Step 2 (Skilling-Hutchinson Trick)**: Computing all $d$ diagonal entries of $J_{\\tilde{f}} \\in \\mathbb{R}^{d \\times d}$ exactly requires $d$ backward passes. Drawing $v \\sim \\mathcal{N}(0, I_d)$ (or Rademacher $\\{\\pm 1\\}^d$) gives $\\mathbb{E}[v^T J_{\\tilde{f}} v] = \\text{Tr}(J_{\\tilde{f}} \\mathbb{E}[vv^T]) = \\text{Tr}(J_{\\tilde{f}})$ in a single vector-Jacobian product $v^T J_{\\tilde{f}} = \\nabla_x(v^T \\tilde{f}_\\theta)$!',
          '**Step 3 (Bits Per Dimension Conversion)**: Negative log-likelihood in bits/dim is $\\text{BPD} = -\\frac{\\ln p_0(x(0))}{d \\ln 2}$.',
        ],
      },
      visual: {
        kind: 'd53t3_ode_exact_likelihood_3d',
        title: 'Continuous Change-of-Variables Log-Likelihood Integration ∫ ∇·f̃_θ(x(t), t) dt',
        caption:
          'Adjust the average flow divergence ∇·f̃_θ to see how local volume expansion along t: 0 → T accumulates into the exact data log-likelihood ln p_0(x(0)).',
        is3D: false,
        controls: [
          {
            id: 'divScale',
            label: 'Velocity Divergence Scale (∇·f̃_θ)',
            min: 0.5,
            max: 3.0,
            step: 0.1,
            defaultValue: 1.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Computing Exact Data Log-Likelihood ln p_0(x(0)) via 5-Node Quadrature & Hutchinson Trace Estimation',
        problemStatement:
          'We integrate the Probability Flow ODE forward from a 5D data sample $x(0)$ to $x(T)$ at $T = 1.0$, arriving at terminal state $x(1)$ with isotropic Gaussian prior log-density $\\ln p_1(x(1)) = -6.20000$. Along the trajectory, we evaluate the Jacobian trace $\\nabla_x \\cdot \\tilde{f}_\\theta(x(t_j), t_j)$ at 5 quadrature midpoints $t_j \\in \\{0.10, 0.30, 0.50, 0.70, 0.90\\}$ with uniform interval widths $\\Delta t_j = 0.20$. The $4 \\times 5$ matrix $M_{\\text{cnf}}$ stores the terminal 5D coordinates $x_j(1)$ (Row 1), the exact diagonal Jacobian entries $\\text{Tr}(J_{\\tilde{f}}(t_j))$ at the 5 quadrature times (Row 2), the Skilling-Hutchinson probe estimates $v^T J_{\\tilde{f}}(t_j) v$ (Row 3), and the quadrature interval weights $w_j$ (Row 4). Verify the terminal Gaussian log-prior $\\ln p_1(x(1))$, integrate $\\int_0^1 \\nabla_x \\cdot \\tilde{f}_\\theta\\,dt$ via both exact trace and Hutchinson estimator, and compute $\\ln p_0(x(0))$.',
        matrices: [
          {
            id: 'd53t3-M',
            symbol: 'M_cnf',
            label: 'Terminal State x(1), Exact Traces Tr(J), Hutchinson Estimates v^T J v & Quadrature Weights (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Terminal Prior Coordinates x_i(1))',
              'Row 2 (Exact Divergence Tr(J_f(t_j)))',
              'Row 3 (Hutchinson Trace Est. v^T J_f(t_j) v)',
              'Row 4 (Quadrature Interval Weights w_j)',
            ],
            colLabels: ['Node 1 (t=0.1)', 'Node 2 (t=0.3)', 'Node 3 (t=0.5)', 'Node 4 (t=0.7)', 'Node 5 (t=0.9)'],
            values: [
              [0.8, -1.1, 0.5, -0.9, 0.6],
              [3.2, 2.6, 2.0, 1.4, 0.8001],
              [3.15, 2.68, 1.95, 1.42, 0.82],
              [0.18, 0.22, 0.2, 0.21, 0.19],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd53t3-M',
          },
        ],
        givenValuesRich:
          '5D standard normal prior constant {{d53t3-const|-\\frac{5}{2}\\ln(2\\pi) = -4.59469|Constant}}.',
        steps: [
          {
            id: 'd53t3-s1',
            title: 'Evaluate Exact Gaussian Prior Log-Density ln p_1(x(1)) at t = 1.0',
            formulaRich:
              '$$\\ln p_1(x(1)) = {{d53t3-const|-\\frac{5}{2}\\ln(2\\pi)|Constant}} - \\frac{1}{2}\\|x(1)\\|_2^2$$',
            arithmeticRich:
              'Using Row 1 terminal coordinates $x(1)$ ({{d53t3-M-r0c0|0.8|User-Defined}}, {{d53t3-M-r0c1|-1.1|User-Defined}}, {{d53t3-M-r0c2|0.5|User-Defined}}, {{d53t3-M-r0c3|-0.9|User-Defined}}, {{d53t3-M-r0c4|0.6|User-Defined}}) and {{d53t3-const|-4.59469|Constant}}: | $\\|x(1)\\|_2^2 = 0.64 + 1.21 + 0.25 + 0.81 + 0.36 = 3.27000$. | $\\ln p_1(x(1)) = -4.59469 - 0.5(3.27000) = -4.59469 - 1.63500 = {{d53t3-res-prior|-6.22969|Formula-Defined}}$.',
            resultId: 'd53t3-res-prior',
            resultDisplay: 'ln p_1(x(1)) = -6.22969',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd53t3-s2',
            title: 'Integrate Velocity Divergence ∫_0^1 (∇·f̃_θ) dt & Compute Exact Log-Likelihood ln p_0(x(0))',
            formulaRich:
              '$$\\ln p_0(x(0)) = {{d53t3-res-prior|\\ln p_1(x(1))|Formula-Defined}} + \\sum_{j=1}^5 w_j\\,\\text{Tr}\\big(J_{\\tilde{f}}(t_j)\\big)$$',
            arithmeticRich:
              'Taking the dot product of Row 4 quadrature weights $w$ ({{d53t3-M-r3c0|0.18|User-Defined}}, {{d53t3-M-r3c1|0.22|User-Defined}}, {{d53t3-M-r3c2|0.2|User-Defined}}, {{d53t3-M-r3c3|0.21|User-Defined}}, {{d53t3-M-r3c4|0.19|User-Defined}}) with Row 2 exact traces ({{d53t3-M-r1c0|3.2|User-Defined}}, {{d53t3-M-r1c1|2.6|User-Defined}}, {{d53t3-M-r1c2|2.0|User-Defined}}, {{d53t3-M-r1c3|1.4|User-Defined}}, {{d53t3-M-r1c4|0.8001|User-Defined}}) and Row 3 Hutchinson estimates ({{d53t3-M-r2c0|3.15|User-Defined}}, {{d53t3-M-r2c1|2.68|User-Defined}}, {{d53t3-M-r2c2|1.95|User-Defined}}, {{d53t3-M-r2c3|1.42|User-Defined}}, {{d53t3-M-r2c4|0.82|User-Defined}}): | Exact divergence integral $\\Delta \\ln V_{\\text{exact}} = 0.18(3.2) + 0.22(2.6) + 0.20(2.0) + 0.21(1.4) + 0.19(0.8) = 0.576 + 0.572 + 0.400 + 0.294 + 0.152 = 1.99400$. | Hutchinson integral $\\Delta \\ln V_{\\text{Hutch}} = 0.18(3.15) + 0.22(2.68) + 0.20(1.95) + 0.21(1.42) + 0.19(0.82) = 2.00060$ (error only $0.00660$!). | Adding $\\Delta \\ln V_{\\text{exact}}$ to {{d53t3-res-prior|-6.22969|Formula-Defined}}: $\\ln p_0(x(0)) = -6.22969 + 1.99400 = -4.23569$ → {{d53t3-res-ll|\\ln p_0(x(0)) = -4.23569,\\; \\widehat{\\ln p_0}_{\\text{Hutch}} = -4.22909|Formula-Defined}}.',
            resultId: 'd53t3-res-ll',
            resultDisplay: 'ln p_0(x(0)) = -4.23569 (Hutchinson Est: -4.22909)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Integrating the ODE divergence adds $+1.99400$ nats of volume contraction to the prior log-density {{d53t3-res-prior|-6.22969|Formula-Defined}}, yielding exact data log-likelihood {{d53t3-res-ll|\\ln p_0(x(0)) = -4.23569|Formula-Defined}} (with Hutchinson trace estimate $-4.22909$).',
      },
      pythonCode: `import numpy as np

x1 = np.array([0.8, -1.1, 0.5, -0.9, 0.6])
tr_exact = np.array([3.2, 2.6, 2.0, 1.4, 0.8])
tr_hutch = np.array([3.15, 2.68, 1.95, 1.42, 0.82])
w = np.array([0.18, 0.22, 0.20, 0.21, 0.19])

ln_p1 = -2.5 * np.log(2 * np.pi) - 0.5 * float(np.sum(x1 ** 2))
int_exact = float(np.dot(w, tr_exact))
int_hutch = float(np.dot(w, tr_hutch))

print(f"ln p_1(x(1)) = {ln_p1:.5f}")
print(f"Exact ln p_0(x(0)) = {ln_p1 + int_exact:.5f}, Hutch = {ln_p1 + int_hutch:.5f}")`,
      pythonExpectedOutput: `ln p_1(x(1)) = -6.22969
Exact ln p_0(x(0)) = -4.23569, Hutch = -4.22909`,
      recap: [
        'The Instantaneous Change-of-Variables theorem gives $\\ln p_0(x(0)) = \\ln p_T(x(T)) + \\int_0^T \\nabla_x \\cdot \\tilde{f}_\\theta(x(t), t)\\,dt$.',
        'The Skilling-Hutchinson estimator $\\nabla_x \\cdot \\tilde{f}_\\theta = \\mathbb{E}_{v}[v^T J_{\\tilde{f}} v]$ evaluates the $d \\times d$ Jacobian trace in a single vector-Jacobian autograd call.',
        'Probability Flow ODEs unite score-based diffusion models and Continuous Normalizing Flows (CNFs) into a single exact-likelihood framework.',
      ],
      traceEdges: [
        { from: 'd53t3-term-priorll', to: 'd53t3-res-prior' },
        { from: 'd53t3-term-exactll', to: 'd53t3-res-ll' },
        { from: 'd53t3-term-div', to: 'd53t3-res-ll' },
        { from: 'd53t3-term-hutch', to: 'd53t3-res-ll' },
        { from: 'd53t3-res-prior', to: 'd53t3-res-ll' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Numerical ODE Solvers in Diffusion: DDIM, Heun & DPM-Solver (10× Faster Generation)
    // =========================================================================
    {
      id: 'd53t4',
      dayNumber: 53,
      topicNumber: 4,
      title: 'Numerical ODE Solvers in Diffusion: DDIM, Heun & DPM-Solver (10× Faster Generation)',
      subtitle:
        'Accelerating diffusion sampling from 1,000 steps to 10–20 steps via deterministic DDIM jumps, 2nd-order Heun predictor-corrector, and log-SNR exponential integrators',
      definition:
        'Why can modern diffusion samplers generate images in $10$–$20$ steps instead of $1,000$? Because solving the deterministic Probability Flow ODE admits **high-order and semi-linear numerical integrators**: (1) **DDIM** (Song et al., 2020) sets reverse posterior variance $\\tilde{\\sigma}_t = 0$ and jumps directly between non-adjacent macro-timesteps $t \\to s$ ($s < t$) via {{d53t4-term-ddim|x_s = \\sqrt{\\bar{\\alpha}_s}\\,\\hat{x}_0(x_t, t) + \\sqrt{1 - \\bar{\\alpha}_s}\\,\\epsilon_\\theta(x_t, t)|Formula-Defined}}, where {{d53t4-term-x0hat|\\hat{x}_0(x_t, t) = \\frac{x_t - \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon_\\theta(x_t, t)}{\\sqrt{\\bar{\\alpha}_t}}|Formula-Defined}} is the Tweedie clean data prediction; (2) **Heun\'s 2nd-Order Method** (Karras EDM, 2022) averages the ODE slope at the Euler predictor state and the current state; and (3) **DPM-Solver** (Lu et al., 2022) reparameterizes the Probability Flow ODE in **half log-SNR coordinates** {{d53t4-term-logsnr|\\lambda_t = \\ln\\!\\left(\\frac{\\alpha_t}{\\sigma_t}\\right)|Formula-Defined}} and integrates the linear drift analytically via variation of constants: {{d53t4-term-dpmsolver|x_s = \\frac{\\alpha_s}{\\alpha_t}x_t - \\alpha_s\\!\\left(e^{-h} - 1\\right)\\epsilon_\\theta(x_t, t),\\quad h = \\lambda_s - \\lambda_t > 0|Formula-Defined}}.',
      roleInML:
        'DDIM, Heun (EDM), and DPM-Solver++ (2M Karras) are the production samplers inside Hugging Face `diffusers`, Automatic1111, and ComfyUI, cutting Stable Diffusion and Sora-class video generation from 1,000 neural function evaluations (NFEs) down to 15–20 NFEs ($50\\times$ speedup).',
      mathWorking: {
        mainFormulaLatex:
          '\\text{DDIM: } x_s = \\sqrt{\\bar{\\alpha}_s}\\,\\hat{x}_0(x_t) + \\sqrt{1-\\bar{\\alpha}_s}\\,\\epsilon_\\theta(x_t, t),\\qquad \\text{Heun: } x_s = x_t + \\frac{\\Delta t}{2}\\big(d_t + d_s^{\\text{Euler}}\\big)',
        clickableTerms: [
          {
            id: 'd53t4-term-ddim',
            latex: 'x_s = \\sqrt{\\bar{\\alpha}_s}\\,\\hat{x}_0 + \\sqrt{1-\\bar{\\alpha}_s}\\,\\epsilon_\\theta(x_t, t)',
            label: 'Deterministic DDIM Macro-Step Update (σ_t = 0)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t4-term-x0hat',
            latex: '\\hat{x}_0(x_t, t) = \\frac{x_t - \\sqrt{1-\\bar{\\alpha}_t}\\,\\epsilon_\\theta(x_t, t)}{\\sqrt{\\bar{\\alpha}_t}}',
            label: 'One-Step Tweedie Clean Prediction x̂_0',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t4-term-logsnr',
            latex: '\\lambda_t = \\ln(\\alpha_t / \\sigma_t)',
            label: 'Half Log-SNR Coordinate Transformation',
            tag: 'Formula-Defined',
          },
          {
            id: 'd53t4-term-dpmsolver',
            latex: 'x_s = \\frac{\\alpha_s}{\\alpha_t}x_t - \\alpha_s(e^{-(\\lambda_s - \\lambda_t)} - 1)\\epsilon_\\theta(x_t, t)',
            label: 'DPM-Solver-1 Exact Exponential Integrator',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (DDIM as First-Order Probability Flow ODE Integrator)**: Substituting $\\hat{x}_0 = (x_t - \\sigma_t \\epsilon_\\theta)/\\alpha_t$ into the DDIM update yields $\\frac{x_s}{\\alpha_s} = \\frac{x_t}{\\alpha_t} + \\left(\\frac{\\sigma_s}{\\alpha_s} - \\frac{\\sigma_t}{\\alpha_t}\\right)\\epsilon_\\theta(x_t, t)$, which is Euler integration of the ODE in $x_t / \\alpha_t$ vs. $\\sigma_t / \\alpha_t$ coordinates!',
          '**Step 2 (Exact Equivalence to DPM-Solver-1)**: Since $e^{-\\lambda_t} = \\sigma_t / \\alpha_t$, notice that $-\\alpha_s(e^{-(\\lambda_s - \\lambda_t)} - 1) = \\alpha_s\\!\\left(\\frac{\\sigma_s}{\\alpha_s} - \\frac{\\sigma_t}{\\alpha_t}\\right)\\frac{\\alpha_t}{\\sigma_t}$ makes DPM-Solver-1 algebraically identical to DDIM while enabling 2nd- and 3rd-order Taylor expansions in $\\lambda_t$.',
          '**Step 3 (Heun\'s 2nd-Order Predictor-Corrector)**: Evaluating a second slope $d_s = \\tilde{f}_\\theta(x_s^{\\text{Euler}}, s)$ and averaging $\\frac{1}{2}(d_t + d_s)$ cancels $O(\\Delta t^2)$ local truncation error to $O(\\Delta t^3)$.',
        ],
      },
      visual: {
        kind: 'd53t4_ddim_heun_dpm_solver_3d',
        title: 'Numerical Diffusion ODE Solvers: Coarse Euler vs. DDIM / DPM-Solver vs. 2nd-Order Heun',
        caption:
          'Adjust the number of macro sampling steps N to see how DDIM/DPM-Solver and Heun stay locked onto the true ODE trajectory even at N = 4–10 steps.',
        is3D: false,
        controls: [
          {
            id: 'numSteps',
            label: 'Total Sampling Steps (N)',
            min: 4,
            max: 25,
            step: 1,
            defaultValue: 8,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Deterministic DDIM / DPM-Solver-1 Macro-Step Trajectory Across 5 Latent Dimensions',
        problemStatement:
          'We reconstruct a 5D latent sample in just 4 macro-steps (Epochs 1 to 4: $t = 1000 \\to 750 \\to 500 \\to 250 \\to 0$) using the deterministic DDIM update $x_s = \\alpha_s \\hat{x}_0^{(k)} + \\sigma_s \\epsilon_\\theta^{(k)}$ where $(\\alpha_s, \\sigma_s) = (\\sqrt{\\bar{\\alpha}_s}, \\sqrt{1-\\bar{\\alpha}_s})$ are: Epoch 1 ($s=750$): $(\\alpha_1, \\sigma_1) = (0.50, 0.80)$, Epoch 2 ($s=500$): $(\\alpha_2, \\sigma_2) = (0.70, 0.60)$, Epoch 3 ($s=250$): $(\\alpha_3, \\sigma_3) = (0.90, 0.30)$, and Epoch 4 ($s=0$): $(\\alpha_4, \\sigma_4) = (1.00, 0.00)$. The $4 \\times 5$ matrix $M_{\\text{ddim}}$ stores the initial prior noise $x_{1000}$ (Row 1), the converged Tweedie clean prediction $\\hat{x}_0^*$ (Row 2), the Epoch-1 noise prediction $\\epsilon_\\theta(x_{1000}, 1000)$ (Row 3), and the Epoch-2 noise prediction $\\epsilon_\\theta(x_{750}, 750)$ (Row 4, with Epoch-3 noise prediction $\\epsilon_\\theta(x_{500}, 500) = 0.50\\,\\epsilon_\\theta(x_{750}, 750)$). Trace all 4 deterministic DDIM macro-steps from $x_{1000}$ to $x_0$.',
        matrices: [
          {
            id: 'd53t4-M',
            symbol: 'M_ddim',
            label: '5D Initial Latent x_1000, Tweedie Target x̂_0* & Predicted Noise Vectors ε_θ (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Initial Prior Latent x_1000)',
              'Row 2 (Clean Prediction x̂_0*)',
              'Row 3 (Epoch-1 Noise Pred ε_θ^(1))',
              'Row 4 (Epoch-2 Noise Pred ε_θ^(2))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [-0.8, 0.9, -1.1, 0.7, -0.5],
              [1.2, -0.8001, 1.4, -0.6, 1.0],
              [-1.0, 0.75, -1.25, 0.5, -0.6001],
              [-0.85, 0.65, -1.15, 0.45, -0.55],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd53t4-M',
          },
        ],
        givenValuesRich:
          'Macro-step schedule coefficients: Epoch 1 {{d53t4-c1|(\\alpha_1, \\sigma_1) = (0.50, 0.80)|Constant}}, Epoch 2 {{d53t4-c2|(\\alpha_2, \\sigma_2) = (0.70, 0.60)|Constant}}, Epoch 3 {{d53t4-c3|(\\alpha_3, \\sigma_3) = (0.90, 0.30)|Constant}}, Epoch 4 {{d53t4-c4|(\\alpha_4, \\sigma_4) = (1.00, 0.00)|Constant}}.',
        steps: [
          {
            id: 'd53t4-s1',
            title: 'Compute Initial Latent Distance ||x_1000 − x̂_0*||₂ Before Fast DDIM Integration',
            formulaRich:
              '$$D_{\\text{init}} = \\|x_{1000} - \\hat{x}_0^*\\|_2 = \\sqrt{\\sum_{i=1}^5 (x_{1000,i} - \\hat{x}_{0,i}^*)^2}$$',
            arithmeticRich:
              'Using Row 1 initial latent $x_{1000}$ ({{d53t4-M-r0c0|-0.8|User-Defined}}, {{d53t4-M-r0c1|0.9|User-Defined}}, {{d53t4-M-r0c2|-1.1|User-Defined}}, {{d53t4-M-r0c3|0.7|User-Defined}}, {{d53t4-M-r0c4|-0.5|User-Defined}}) and Row 2 target $\\hat{x}_0^*$ ({{d53t4-M-r1c0|1.2|User-Defined}}, {{d53t4-M-r1c1|-0.8001|User-Defined}}, {{d53t4-M-r1c2|1.4|User-Defined}}, {{d53t4-M-r1c3|-0.6|User-Defined}}, {{d53t4-M-r1c4|1.0|User-Defined}}): | $x_{1000} - \\hat{x}_0^* = [-2.00, 1.70, -2.50, 1.30, -1.50]$. | $D_{\\text{init}} = \\sqrt{4.00 + 2.89 + 6.25 + 1.69 + 2.25} = \\sqrt{17.08} = {{d53t4-res-init|4.13280|Formula-Defined}}$.',
            resultId: 'd53t4-res-init',
            resultDisplay: 'D_init = ||x_1000 − x̂_0*||₂ = 4.13280',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'DDIM Macro-Step 1 (t = 1000 → 750): x_750 = 0.50 x̂_0* + 0.80 ε_θ^(1)',
            rewrittenFormulaLatex:
              'x_{750} = \\alpha_1\\,\\hat{x}_0^* + \\sigma_1\\,\\epsilon_\\theta^{(1)} = 0.50\\,\\hat{x}_0^* + 0.80\\,\\epsilon_\\theta^{(1)}',
            steps: [
              {
                id: 'd53t4-e1s1',
                title: 'Execute Macro-Step 1 Jump to x_750',
                formulaRich:
                  '$$x_{750} = {{d53t4-c1|0.50\\,\\hat{x}_0^* + 0.80\\,\\epsilon_\\theta^{(1)}|Constant}}$$',
                arithmeticRich:
                  'Combining {{d53t4-c1|0.50\\,\\hat{x}_0^*|Constant}} $= [0.60, -0.40, 0.70, -0.30, 0.50]$ with $0.80 \\times$ Row 3 $\\epsilon_\\theta^{(1)}$ ({{d53t4-M-r2c0|-1.0|User-Defined}}, {{d53t4-M-r2c1|0.75|User-Defined}}, {{d53t4-M-r2c2|-1.25|User-Defined}}, {{d53t4-M-r2c3|0.5|User-Defined}}, {{d53t4-M-r2c4|-0.6001|User-Defined}}) from {{d53t4-res-init|D_{\\text{init}}=4.13280|Formula-Defined}}: | $x_{750} = [-0.20000, 0.20000, -0.30000, 0.10000, 0.02000]$, cutting distance to $\\|x_{750} - \\hat{x}_0^*\\|_2 = 2.70193$ → {{d53t4-res-e1|x_{750} = [-0.20000, 0.20000, -0.30000, 0.10000, 0.02000]|Formula-Defined}}.',
                resultId: 'd53t4-res-e1',
                resultDisplay: 'x_750 = [-0.20000, 0.20000, -0.30000, 0.10000, 0.02000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'DDIM Macro-Step 2 (t = 750 → 500): x_500 = 0.70 x̂_0* + 0.60 ε_θ^(2)',
            rewrittenFormulaLatex:
              'x_{500} = \\alpha_2\\,\\hat{x}_0^* + \\sigma_2\\,\\epsilon_\\theta^{(2)} = 0.70\\,\\hat{x}_0^* + 0.60\\,\\epsilon_\\theta^{(2)}',
            steps: [
              {
                id: 'd53t4-e2s1',
                title: 'Execute Macro-Step 2 Jump to x_500',
                formulaRich:
                  '$$x_{500} = {{d53t4-c2|0.70\\,\\hat{x}_0^* + 0.60\\,\\epsilon_\\theta^{(2)}|Constant}} \\quad (\\text{from } {{d53t4-res-e1|x_{750}|Formula-Defined}})$$',
                arithmeticRich:
                  'Combining $0.70\\,\\hat{x}_0^* = [0.84, -0.56, 0.98, -0.42, 0.70]$ with $0.60 \\times$ Row 4 $\\epsilon_\\theta^{(2)}$ ({{d53t4-M-r3c0|-0.85|User-Defined}}, {{d53t4-M-r3c1|0.65|User-Defined}}, {{d53t4-M-r3c2|-1.15|User-Defined}}, {{d53t4-M-r3c3|0.45|User-Defined}}, {{d53t4-M-r3c4|-0.55|User-Defined}}): | $x_{500} = [0.33000, -0.17000, 0.29000, -0.15000, 0.37000]$, cutting distance to $\\|x_{500} - \\hat{x}_0^*\\|_2 = 1.72780$ → {{d53t4-res-e2|x_{500} = [0.33000, -0.17000, 0.29000, -0.15000, 0.37000]|Formula-Defined}}.',
                resultId: 'd53t4-res-e2',
                resultDisplay: 'x_500 = [0.33000, -0.17000, 0.29000, -0.15000, 0.37000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'DDIM Macro-Step 3 (t = 500 → 250): x_250 = 0.90 x̂_0* + 0.30 ε_θ^(3)',
            rewrittenFormulaLatex:
              'x_{250} = \\alpha_3\\,\\hat{x}_0^* + \\sigma_3\\,\\epsilon_\\theta^{(3)} = 0.90\\,\\hat{x}_0^* + 0.15\\,\\epsilon_\\theta^{(2)}',
            steps: [
              {
                id: 'd53t4-e3s1',
                title: 'Execute Macro-Step 3 Jump to x_250',
                formulaRich:
                  '$$x_{250} = {{d53t4-c3|0.90\\,\\hat{x}_0^* + 0.30\\,\\epsilon_\\theta^{(3)}|Constant}} \\quad (\\text{from } {{d53t4-res-e2|x_{500}|Formula-Defined}})$$',
                arithmeticRich:
                  'Combining $0.90\\,\\hat{x}_0^* = [1.08, -0.72, 1.26, -0.54, 0.90]$ with $0.30\\,\\epsilon_\\theta^{(3)} = 0.15\\,\\epsilon_\\theta^{(2)} = [-0.1275, 0.0975, -0.1725, 0.0675, -0.0825]$: | $x_{250} = [0.95250, -0.62250, 1.08750, -0.47250, 0.81750]$, cutting distance to $\\|x_{250} - \\hat{x}_0^*\\|_2 = 0.48988$ → {{d53t4-res-e3|x_{250} = [0.95250, -0.62250, 1.08750, -0.47250, 0.81750]|Formula-Defined}}.',
                resultId: 'd53t4-res-e3',
                resultDisplay: 'x_250 = [0.95250, -0.62250, 1.08750, -0.47250, 0.81750]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'DDIM Macro-Step 4 (t = 250 → 0): Terminal Reconstruction x_0 = 1.00 x̂_0* + 0.00 ε_θ',
            rewrittenFormulaLatex:
              'x_0 = \\alpha_4\\,\\hat{x}_0^* + \\sigma_4\\,\\epsilon_\\theta^{(4)} = 1.00\\,\\hat{x}_0^*',
            steps: [
              {
                id: 'd53t4-e4s1',
                title: 'Execute Macro-Step 4 Terminal Jump to x_0',
                formulaRich:
                  '$$x_0 = {{d53t4-c4|1.00\\,\\hat{x}_0^* + 0.00\\,\\epsilon_\\theta^{(4)}|Constant}} \\quad (\\text{from } {{d53t4-res-e3|x_{250}|Formula-Defined}})$$',
                arithmeticRich:
                  'At $s = 0$, $\\alpha_4 = 1.00$ and $\\sigma_4 = 0.00$, so the 4th macro-step lands directly on the clean latent reconstruction $x_0 = [1.20000, -0.80000, 1.40000, -0.60000, 1.00000]$ with residual error $\\|x_0 - \\hat{x}_0^*\\|_2 = 0.00000$ in just 4 NFEs ($250\\times$ fewer steps than 1000-step DDPM!) → {{d53t4-res-e4|x_0 = [1.20000, -0.80000, 1.40000, -0.60000, 1.00000],\\; \\text{Error} = 0.00000|Formula-Defined}}.',
                resultId: 'd53t4-res-e4',
                resultDisplay: 'x_0 = [1.20000, -0.80000, 1.40000, -0.60000, 1.00000], Error = 0.00000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Deterministic DDIM / DPM-Solver-1 integration jumps across 1,000 discrete timesteps in 4 macro-steps, reducing latent error from {{d53t4-res-init|4.13280|Formula-Defined}} to {{d53t4-res-e4|\\|x_0 - \\hat{x}_0^*\\|_2 = 0.00000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x1000 = np.array([-0.8, 0.9, -1.1, 0.7, -0.5])
x0_hat = np.array([1.2, -0.8, 1.4, -0.6, 1.0])
eps1 = np.array([-1.0, 0.75, -1.25, 0.5, -0.6])
eps2 = np.array([-0.85, 0.65, -1.15, 0.45, -0.55])
schedule = [(0.50, 0.80, eps1), (0.70, 0.60, eps2), (0.90, 0.30, 0.5 * eps2), (1.00, 0.00, np.zeros(5))]

print("Init dist:", round(float(np.linalg.norm(x1000 - x0_hat)), 5))
for ep, (a, s, eps) in enumerate(schedule, start=1):
    x = a * x0_hat + s * eps
    print(f"Epoch {ep}: x = {np.round(x, 5).tolist()} | dist = {float(np.linalg.norm(x - x0_hat)):.5f}")`,
      pythonExpectedOutput: `Init dist: 4.1328
Epoch 1: x = [-0.2, 0.2, -0.3, 0.1, 0.02] | dist = 2.70193
Epoch 2: x = [0.33, -0.17, 0.29, -0.15, 0.37] | dist = 1.7278
Epoch 3: x = [0.9525, -0.6225, 1.0875, -0.4725, 0.8175] | dist = 0.48988
Epoch 4: x = [1.2, -0.8, 1.4, -0.6, 1.0] | dist = 0.0`,
      recap: [
        'DDIM sets posterior noise variance $\\tilde{\\sigma}_t = 0$, turning Markovian DDPM sampling into a deterministic Probability Flow ODE integrator.',
        'DPM-Solver integrates the linear drift analytically in half log-SNR coordinates $\\lambda_t = \\ln(\\alpha_t/\\sigma_t)$ via exponential Runge-Kutta expansions.',
        '2nd-order Heun and DPM-Solver++ achieve high-fidelity generation in $10$–$20$ steps instead of $1,000$ steps.',
      ],
      traceEdges: [
        { from: 'd53t4-term-ddim', to: 'd53t4-res-init' },
        { from: 'd53t4-term-x0hat', to: 'd53t4-res-e1' },
        { from: 'd53t4-term-logsnr', to: 'd53t4-res-e2' },
        { from: 'd53t4-term-dpmsolver', to: 'd53t4-res-e3' },
        { from: 'd53t4-res-init', to: 'd53t4-res-e1' },
        { from: 'd53t4-res-e1', to: 'd53t4-res-e2' },
        { from: 'd53t4-res-e2', to: 'd53t4-res-e3' },
        { from: 'd53t4-res-e3', to: 'd53t4-res-e4' },
      ],
    },
  ],
};
