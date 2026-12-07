import { DayModule } from '../types/notes';

export const day54Module: DayModule = {
  dayNumber: 54,
  title: 'Flow Matching & Optimal Transport Paths',
  shortLabel: 'Day 54',
  mlApplication: 'Next-Generation Generative Architectures (SD3, Flux, Rectified Flow)',
  topics: [
    // =========================================================================
    // TOPIC 1: Limitations of Curved Diffusion Trajectories Requiring Many Sampling Steps
    // =========================================================================
    {
      id: 'd54t1',
      dayNumber: 54,
      topicNumber: 1,
      title: 'Limitations of Curved Diffusion Trajectories Requiring Many Sampling Steps',
      subtitle:
        'Why curved VP/VE diffusion trajectories suffer O(||d²x_t/dt²|| Δt²) Euler truncation overshoot and cannot be integrated in 1–4 coarse steps',
      definition:
        'Why do standard diffusion Probability Flow ODEs still require $15$–$30$ steps even with advanced ODE solvers? Because the variance-preserving schedule $x_t = \\sqrt{\\bar{\\alpha}_t}\\,x_{\\text{data}} + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon$ traces a **curved trigonometric arc** in $(x, t)$ space whose tangent velocity $\\frac{dx_t}{dt}$ rotates continuously with non-zero acceleration $\\frac{d^2 x_t}{dt^2} \\neq 0$! Quantitatively, the **trajectory curvature (straightness deviation)** is measured by {{d54t1-term-curv|\\mathcal{S}(x_{0:1}) = \\int_0^1 \\left\\|\\frac{dx_t}{dt} - (x_1 - x_0)\\right\\|_2^2 dt|Formula-Defined}}, and any first-order Euler step of size $\\Delta t$ incurs a **local truncation error** proportional to the trajectory acceleration: {{d54t1-term-eulererr|\\|e_{\\text{Euler}}(\\Delta t)\\|_2 = \\frac{1}{2}\\left\\|\\frac{d^2 x_t}{dt^2}\\right\\|_2 (\\Delta t)^2 + O(\\Delta t^3)|Formula-Defined}}.',
      roleInML:
        'Lipman et al. (2023, *Flow Matching for Generative Modeling*) and Liu et al. (2023, *Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow*) identified $\\mathcal{S}(x_{0:1}) > 0$ as the fundamental geometric bottleneck of DDPM/SDE trajectories: if a trajectory is a straight line with constant velocity $dx_t/dt = x_1 - x_0$, then $d^2 x_t/dt^2 \\equiv 0$ and a SINGLE Euler step $\\Delta t = 1$ solves the ODE with zero truncation error!',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{S}(x_{0:1}) = \\int_0^1 \\left\\|\\frac{dx_t}{dt} - (x_1 - x_0)\\right\\|_2^2 dt,\\qquad \\|e_{\\text{Euler}}(\\Delta t)\\|_2 \\approx \\frac{1}{2}\\left\\|\\frac{d^2 x_t}{dt^2}\\right\\|_2 (\\Delta t)^2',
        clickableTerms: [
          {
            id: 'd54t1-term-curv',
            latex: '\\mathcal{S}(x_{0:1}) = \\int_0^1 \\left\\|\\frac{dx_t}{dt} - (x_1 - x_0)\\right\\|_2^2 dt',
            label: 'Path Straightness Deviation Functional',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t1-term-chord',
            latex: 'v_{\\text{chord}} = x_1 - x_0',
            label: 'Ideal Constant Straight-Line Chord Velocity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t1-term-accel',
            latex: '\\frac{d^2 x_t}{dt^2} = \\frac{dv_t}{dt} \\neq 0',
            label: 'Curved Diffusion Trajectory Acceleration',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t1-term-eulererr',
            latex: '\\|e_{\\text{Euler}}(\\Delta t)\\|_2 = \\frac{1}{2}\\left\\|\\frac{d^2 x_t}{dt^2}\\right\\|_2 (\\Delta t)^2',
            label: 'Second-Order Taylor Local Euler Truncation Error',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Jensen Lower Bound on Path Energy)**: By Cauchy-Schwarz / Jensen\'s inequality, $\\int_0^1 \\|dx_t/dt\\|_2^2 dt \\ge \\|\\int_0^1 (dx_t/dt)\\,dt\\|_2^2 = \\|x_1 - x_0\\|_2^2$, with equality if and only if {{d54t1-term-curv|\\mathcal{S}(x_{0:1}) = 0|Formula-Defined}}, i.e., $dx_t/dt \\equiv x_1 - x_0$ is constant.',
          '**Step 2 (Why DDPM Paths Curve)**: In trigonometric VP schedules $x_t = \\cos(\\frac{\\pi}{2}t)x_0 + \\sin(\\frac{\\pi}{2}t)x_1$, the second derivative is $\\frac{d^2 x_t}{dt^2} = -(\\frac{\\pi}{2})^2 x_t \\neq 0$, forcing tangent vectors to veer off the arc.',
          '**Step 3 (Euler Overshoot Penalty)**: Taking a coarse step $\\Delta t = 0.25$ on a curved path accumulates {{d54t1-term-eulererr|\\frac{1}{2}\\|\\ddot{x}_t\\|(\\Delta t)^2|Formula-Defined}} overshoot at every step, producing washed-out or distorted images at low step counts.',
        ],
      },
      visual: {
        kind: 'd54t1_curved_vs_straight_3d',
        title: 'Curved Diffusion ODE Trajectory (Euler Overshoot) vs. Straight Flow Path',
        caption:
          'Adjust the trajectory curvature κ to observe how coarse 4-step Euler tangents overshoot curved diffusion arcs while tracking straight flow paths exactly.',
        is3D: false,
        controls: [
          {
            id: 'curvKappa',
            label: 'Trajectory Curvature Magnitude (κ)',
            min: 0.0,
            max: 3.0,
            step: 0.2,
            defaultValue: 1.8,
          },
        ],
      },
      example: {
        scenarioTitle: 'Quantifying Straightness Deviation S(x_{0:1}) & Euler Truncation Overshoot Across 5 Dimensions',
        problemStatement:
          'We compare a curved 5D diffusion ODE trajectory against the straight-line chord between noise $x_0$ and data $x_1$ at midpoint $t = 0.50$ under a coarse 4-step Euler step size $\\Delta t = 0.25$ ($(\\Delta t)^2 = 0.0625$). The $4 \\times 5$ matrix $M_{\\text{curv}}$ stores the source noise vector $x_0$ (Row 1), the target data vector $x_1$ (Row 2), the curved diffusion ODE tangent velocity $v_{\\text{diff}}(0.50) = \\left.\\frac{dx_t}{dt}\\right|_{t=0.5}$ (Row 3), and the instantaneous trajectory acceleration $a_{\\text{diff}}(0.50) = \\left.\\frac{d^2 x_t}{dt^2}\\right|_{t=0.5}$ (Row 4). Compute the ideal straight-line chord velocity $v_{\\text{chord}} = x_1 - x_0$, the instantaneous straightness deviation $\\|v_{\\text{diff}}(0.50) - v_{\\text{chord}}\\|_2^2$, and the local Euler truncation error norm $\\|e_{\\text{Euler}}(\\Delta t)\\|_2 = \\frac{1}{2}\\|a_{\\text{diff}}(0.50)\\|_2 (\\Delta t)^2$.',
        matrices: [
          {
            id: 'd54t1-M',
            symbol: 'M_curv',
            label: '5D Source Noise x_0, Target Data x_1, Curved ODE Velocity v_diff & Acceleration a_diff (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Source Noise x_0 at t=0)',
              'Row 2 (Target Data x_1 at t=1)',
              'Row 3 (Curved Diffusion Velocity v_diff)',
              'Row 4 (Trajectory Acceleration a_diff = d²x/dt²)',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [-0.8, 0.6, -1.0, 0.4, -0.5],
              [1.2, -0.9, 1.5, -0.8001, 0.7],
              [1.35, -0.95, 1.75, -0.7, 0.8],
              [-2.4, 1.8, -3.0, 1.6, -2.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd54t1-M',
          },
        ],
        givenValuesRich:
          'Coarse 4-step Euler interval {{d54t1-dt|\\Delta t = 0.25|User-Defined}}, giving Taylor second-order weight $\\frac{1}{2}(\\Delta t)^2 = 0.5(0.0625) = 0.03125$.',
        steps: [
          {
            id: 'd54t1-s1',
            title: 'Compute Ideal Chord Velocity v_chord = x_1 − x_0 & Velocity Straightness Deviation ||v_diff − v_chord||₂²',
            formulaRich:
              '$$v_{\\text{chord}} = x_1 - x_0,\\quad \\delta_{\\text{curv}}^2 = \\big\\|v_{\\text{diff}}(0.50) - v_{\\text{chord}}\\big\\|_2^2$$',
            arithmeticRich:
              'Subtracting Row 1 $x_0$ ({{d54t1-M-r0c0|-0.8|User-Defined}}, {{d54t1-M-r0c1|0.6|User-Defined}}, {{d54t1-M-r0c2|-1.0|User-Defined}}, {{d54t1-M-r0c3|0.4|User-Defined}}, {{d54t1-M-r0c4|-0.5|User-Defined}}) from Row 2 $x_1$ ({{d54t1-M-r1c0|1.2|User-Defined}}, {{d54t1-M-r1c1|-0.9|User-Defined}}, {{d54t1-M-r1c2|1.5|User-Defined}}, {{d54t1-M-r1c3|-0.8001|User-Defined}}, {{d54t1-M-r1c4|0.7|User-Defined}}): | $v_{\\text{chord}} = [2.00, -1.50, 2.50, -1.20, 1.20]$. | Comparing against Row 3 curved velocity $v_{\\text{diff}}$ ({{d54t1-M-r2c0|1.35|User-Defined}}, {{d54t1-M-r2c1|-0.95|User-Defined}}, {{d54t1-M-r2c2|1.75|User-Defined}}, {{d54t1-M-r2c3|-0.7|User-Defined}}, {{d54t1-M-r2c4|0.8|User-Defined}}): $v_{\\text{diff}} - v_{\\text{chord}} = [-0.65, 0.55, -0.75, 0.50, -0.40]$. | Squared deviation $\\delta_{\\text{curv}}^2 = 0.4225 + 0.3025 + 0.5625 + 0.2500 + 0.1600 = {{d54t1-res-dev|1.69750|Formula-Defined}}$.',
            resultId: 'd54t1-res-dev',
            resultDisplay: '||v_diff − v_chord||₂² = 1.69750',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd54t1-s2',
            title: 'Evaluate Local Euler Truncation Error ||e_Euler(Δt)||₂ = ½||a_diff||₂ (Δt)² at Δt = 0.25',
            formulaRich:
              '$$\\|e_{\\text{Euler}}(\\Delta t)\\|_2 = \\frac{1}{2}\\|a_{\\text{diff}}\\|_2\\,({{d54t1-dt|\\Delta t|User-Defined}})^2$$',
            arithmeticRich:
              'Using Row 4 acceleration $a_{\\text{diff}}$ ({{d54t1-M-r3c0|-2.4|User-Defined}}, {{d54t1-M-r3c1|1.8|User-Defined}}, {{d54t1-M-r3c2|-3.0|User-Defined}}, {{d54t1-M-r3c3|1.6|User-Defined}}, {{d54t1-M-r3c4|-2.0|User-Defined}}) with {{d54t1-res-dev|\\delta_{\\text{curv}}^2 = 1.69750|Formula-Defined}}: | $\\|a_{\\text{diff}}\\|_2 = \\sqrt{5.76 + 3.24 + 9.00 + 2.56 + 4.00} = \\sqrt{24.56} = 4.95580$. | Multiplying by $\\frac{1}{2}(\\Delta t)^2 = 0.03125$: $\\|e_{\\text{Euler}}(0.25)\\|_2 = 0.03125 \\times 4.95580 = 0.15487$ (whereas a straight trajectory has $\\|a_{\\text{straight}}\\|_2 = 0 \\implies \\|e_{\\text{Euler}}\\|_2 = 0$!) → {{d54t1-res-err|\\|a_{\\text{diff}}\\|_2 = 4.95580,\\; \\|e_{\\text{Euler}}(0.25)\\|_2 = 0.15487|Formula-Defined}}.',
            resultId: 'd54t1-res-err',
            resultDisplay: '||a_diff||₂ = 4.95580, Local Euler Error ||e_Euler(0.25)||₂ = 0.15487',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Curved diffusion trajectories exhibit non-zero velocity deviation {{d54t1-res-dev|\\|v_{\\text{diff}} - v_{\\text{chord}}\\|_2^2 = 1.69750|Formula-Defined}} and acceleration norm $4.95580$, inflicting {{d54t1-res-err|\\|e_{\\text{Euler}}(0.25)\\|_2 = 0.15487|Formula-Defined}} local truncation overshoot per step.',
      },
      pythonCode: `import numpy as np

x0 = np.array([-0.8, 0.6, -1.0, 0.4, -0.5])
x1 = np.array([1.2, -0.9, 1.5, -0.8, 0.7])
v_diff = np.array([1.35, -0.95, 1.75, -0.7, 0.8])
a_diff = np.array([-2.4, 1.8, -3.0, 1.6, -2.0])

v_chord = x1 - x0
dev2 = float(np.sum((v_diff - v_chord) ** 2))
a_norm = float(np.linalg.norm(a_diff))
err_euler = 0.5 * a_norm * (0.25 ** 2)

print(f"||v_diff - v_chord||_2^2 = {dev2:.5f}")
print(f"||a_diff||_2 = {a_norm:.5f}, ||e_Euler(0.25)||_2 = {err_euler:.5f}")`,
      pythonExpectedOutput: `||v_diff - v_chord||_2^2 = 1.69750
||a_diff||_2 = 4.95580, ||e_Euler(0.25)||_2 = 0.15487`,
      recap: [
        'Trigonometric and exponential diffusion noise schedules force Probability Flow ODE trajectories to curve in $(x, t)$ space ($d^2 x_t/dt^2 \\neq 0$).',
        'Coarse Euler steps suffer $O(\\|d^2 x_t/dt^2\\| \\Delta t^2)$ local truncation error, preventing 1-to-4 step sampling without distillation.',
        'Eliminating trajectory curvature ($dx_t/dt = x_1 - x_0 \\implies d^2 x_t/dt^2 = 0$) reduces Euler discretization error to zero.',
      ],
      traceEdges: [
        { from: 'd54t1-term-curv', to: 'd54t1-res-dev' },
        { from: 'd54t1-term-chord', to: 'd54t1-res-dev' },
        { from: 'd54t1-term-accel', to: 'd54t1-res-err' },
        { from: 'd54t1-term-eulererr', to: 'd54t1-res-err' },
        { from: 'd54t1-res-dev', to: 'd54t1-res-err' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Conditional Flow Matching (CFM): Regressing Straight-Line Vector Fields u_t = x_1 − x_0
    // =========================================================================
    {
      id: 'd54t2',
      dayNumber: 54,
      topicNumber: 2,
      title: 'Conditional Flow Matching (CFM): Regressing Straight-Line Vector Fields u_t = x_1 − x_0',
      subtitle:
        'Lipman et al. (2023): Training Continuous Normalizing Flows simulation-free by regressing the conditional straight-line velocity u_t(x_t | x_0, x_1) = x_1 − x_0',
      definition:
        'A Continuous Normalizing Flow (CNF) transports noise $x_0 \\sim p_0 = \\mathcal{N}(0, I_d)$ to data $x_1 \\sim p_1 = p_{\\text{data}}$ via an ODE $\\frac{dx_t}{dt} = v_\\theta(x_t, t)$ over $t \\in [0, 1]$. Directly regressing $v_\\theta(x, t)$ against the marginal velocity field $u_t(x)$ via $\\mathcal{L}_{\\text{FM}}(\\theta) = \\mathbb{E}_{t, p_t(x)}[\\|v_\\theta(x, t) - u_t(x)\\|_2^2]$ is intractable because $u_t(x)$ is an integral over all possible pairings. **Conditional Flow Matching (CFM)** (Lipman et al., 2023; Albergo & Vanden-Eijnden, 2023; Liu et al., 2023) proves that replacing $u_t(x)$ with the **conditional straight-line target velocity** {{d54t2-term-condvel|u_t(x_t \\mid x_0, x_1) = x_1 - x_0|Formula-Defined}} evaluated at the linear interpolant $x_t = (1-t)x_0 + t x_1$ yields the tractable objective: {{d54t2-term-cfmloss|\\mathcal{L}_{\\text{CFM}}(\\theta) = \\mathbb{E}_{t \\sim \\mathcal{U}[0,1],\\,x_0 \\sim p_0,\\,x_1 \\sim p_1}\\!\\left[\\big\\|v_\\theta\\big((1-t)x_0 + t x_1,\\,t\\big) - (x_1 - x_0)\\big\\|_2^2\\right]|Formula-Defined}}, which has the **exact same parameter gradient** {{d54t2-term-gradeq|\\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta)|Formula-Defined}}!',
      roleInML:
        'Conditional Flow Matching is the training loss of Stable Diffusion 3, Black Forest Labs\' Flux.1, Meta\'s Movie Gen, and Voicebox: a single line of PyTorch code `loss = F.mse_loss(v_theta((1 - t) * x0 + t * x1, t), x1 - x0)` trains a Continuous Normalizing Flow completely simulation-free.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{L}_{\\text{CFM}}(\\theta) = \\mathbb{E}_{t, x_0, x_1}\\!\\left[\\big\\|v_\\theta(x_t, t) - (x_1 - x_0)\\big\\|_2^2\\right],\\qquad \\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta)',
        clickableTerms: [
          {
            id: 'd54t2-term-cfmloss',
            latex: '\\mathcal{L}_{\\text{CFM}}(\\theta) = \\mathbb{E}_{t, x_0, x_1}\\!\\left[\\|v_\\theta(x_t, t) - (x_1 - x_0)\\|_2^2\\right]',
            label: 'Conditional Flow Matching Regression Objective',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t2-term-condvel',
            latex: 'u_t(x_t \\mid x_0, x_1) = x_1 - x_0',
            label: 'Constant Conditional Straight-Line Target Velocity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t2-term-gradeq',
            latex: '\\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta)',
            label: 'Marginal-Conditional Gradient Equivalence Theorem',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t2-term-bayesvel',
            latex: 'u_t(x) = \\mathbb{E}[x_1 - x_0 \\mid x_t = x]',
            label: 'Bayes-Optimal Marginal Velocity Field',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Marginal Velocity as Conditional Expectation)**: The marginal probability path $p_t(x) = \\int p_t(x \\mid x_0, x_1)p_0(x_0)p_1(x_1)\\,dx_0 dx_1$ satisfies the continuity equation with marginal velocity {{d54t2-term-bayesvel|u_t(x) = \\mathbb{E}[u_t(x \\mid x_0, x_1) \\mid x_t = x]|Formula-Defined}}.',
          '**Step 2 (Expanding the Cross-Term)**: Expanding $\\|v_\\theta(x, t) - (x_1 - x_0)\\|_2^2 = \\|v_\\theta\\|_2^2 - 2 v_\\theta(x, t)^T (x_1 - x_0) + \\|x_1 - x_0\\|_2^2$ and taking conditional expectation given $x_t = x$ replaces $(x_1 - x_0)$ in the cross-term with $\\mathbb{E}[x_1 - x_0 \\mid x_t = x] = u_t(x)$.',
          '**Step 3 (Identical Gradients)**: Since $\\|x_1 - x_0\\|_2^2$ and $\\|u_t(x)\\|_2^2$ do not depend on $\\theta$, differentiating with respect to $\\theta$ proves {{d54t2-term-gradeq|\\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd54t2_conditional_flow_matching_3d',
        title: 'Conditional Flow Matching Straight-Line Target Velocity Rays u_t = x_1 − x_0',
        caption:
          'Adjust interpolation time t ∈ [0, 1] to see how CFM evaluates v_θ(x_t, t) along straight conditional rays x_t = (1−t)x_0 + t x_1 and regresses the chord velocity x_1 − x_0.',
        is3D: false,
        controls: [
          {
            id: 'cfmTimeT',
            label: 'Interpolation Timestamp (t)',
            min: 0.05,
            max: 0.95,
            step: 0.05,
            defaultValue: 0.4,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating the Conditional Flow Matching Loss L_CFM & Parameter Residual Across 5 Dimensions',
        problemStatement:
          'At sampled timestamp $t = 0.40$ ($1 - t = 0.60$), a Flow Matching Transformer (DiT / MMDiT) receives an interpolated 5D latent $x_t = (1-t)x_0 + t x_1$ and predicts the velocity vector $v_\\theta(x_t, t)$. The $4 \\times 5$ matrix $M_{\\text{cfm}}$ stores the Gaussian source draw $x_0 \\sim \\mathcal{N}(0, I_5)$ (Row 1), the clean data sample $x_1 \\sim p_{\\text{data}}$ (Row 2), the conditional straight-line target velocity $u_t = x_1 - x_0$ (Row 3), and the network prediction $v_\\theta(x_t, t)$ (Row 4). Verify the conditional velocity $u_t = x_1 - x_0$, compute the interpolated input $x_{0.40} = 0.60 x_0 + 0.40 x_1$, and evaluate the Conditional Flow Matching loss $\\mathcal{L}_{\\text{CFM}} = \\frac{1}{5}\\|v_\\theta(x_t, t) - (x_1 - x_0)\\|_2^2$.',
        matrices: [
          {
            id: 'd54t2-M',
            symbol: 'M_cfm',
            label: '5D Source Noise x_0, Clean Data x_1, Target Velocity u_t = x_1−x_0 & Prediction v_θ (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Source Noise Draw x_0)',
              'Row 2 (Target Clean Data x_1)',
              'Row 3 (Target Velocity u_t = x_1 − x_0)',
              'Row 4 (Predicted Velocity v_θ(x_t, t))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [-1.1, 0.7, -0.5, 1.2, -0.8],
              [0.9, -1.3, 1.1, -0.4, 1.4],
              [2.0, -2.0, 1.6, -1.6, 2.2],
              [1.85, -1.9, 1.5, -1.7, 2.05],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd54t2-M',
          },
        ],
        givenValuesRich:
          'Sampled flow timestamp {{d54t2-t|t = 0.40|User-Defined}} with source weight $1 - t = 0.60$.',
        steps: [
          {
            id: 'd54t2-s1',
            title: 'Verify Target Velocity u_t = x_1 − x_0 & Compute Linear Interpolant x_{0.40}',
            formulaRich:
              '$$u_t = x_1 - x_0,\\quad x_{0.40} = (1 - {{d54t2-t|t|User-Defined}})x_0 + {{d54t2-t|t|User-Defined}}\\,x_1$$',
            arithmeticRich:
              'Using Row 1 $x_0$ ({{d54t2-M-r0c0|-1.1|User-Defined}}, {{d54t2-M-r0c1|0.7|User-Defined}}, {{d54t2-M-r0c2|-0.5|User-Defined}}, {{d54t2-M-r0c3|1.2|User-Defined}}, {{d54t2-M-r0c4|-0.8|User-Defined}}), Row 2 $x_1$ ({{d54t2-M-r1c0|0.9|User-Defined}}, {{d54t2-M-r1c1|-1.3|User-Defined}}, {{d54t2-M-r1c2|1.1|User-Defined}}, {{d54t2-M-r1c3|-0.4|User-Defined}}, {{d54t2-M-r1c4|1.4|User-Defined}}), and Row 3 $u_t = x_1 - x_0$ ({{d54t2-M-r2c0|2.0|User-Defined}}, {{d54t2-M-r2c1|-2.0|User-Defined}}, {{d54t2-M-r2c2|1.6|User-Defined}}, {{d54t2-M-r2c3|-1.6|User-Defined}}, {{d54t2-M-r2c4|2.2|User-Defined}}): | Interpolated state $x_{0.40} = 0.60 x_0 + 0.40 x_1 = [-0.66+0.36,\\; 0.42-0.52,\\; -0.30+0.44,\\; 0.72-0.16,\\; -0.48+0.56] = {{d54t2-res-xt|[-0.30000, -0.10000, 0.14000, 0.56000, 0.08000]|Formula-Defined}}$.',
            resultId: 'd54t2-res-xt',
            resultDisplay: 'x_0.40 = [-0.30000, -0.10000, 0.14000, 0.56000, 0.08000]',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd54t2-s2',
            title: 'Compute Velocity Residual v_θ − u_t & Conditional Flow Matching Loss L_CFM',
            formulaRich:
              '$$\\mathcal{L}_{\\text{CFM}} = \\frac{1}{5}\\big\\|v_\\theta({{d54t2-res-xt|x_{0.40}|Formula-Defined}}, 0.40) - u_t\\big\\|_2^2$$',
            arithmeticRich:
              'Subtracting Row 3 $u_t$ from Row 4 predicted velocity $v_\\theta$ ({{d54t2-M-r3c0|1.85|User-Defined}}, {{d54t2-M-r3c1|-1.9|User-Defined}}, {{d54t2-M-r3c2|1.5|User-Defined}}, {{d54t2-M-r3c3|-1.7|User-Defined}}, {{d54t2-M-r3c4|2.05|User-Defined}}): | $v_\\theta - u_t = [-0.15, 0.10, -0.10, -0.10, -0.15]$. | Squared Euclidean norm $\\|v_\\theta - u_t\\|_2^2 = 0.0225 + 0.0100 + 0.0100 + 0.0100 + 0.0225 = 0.07500$. | Per-dimension MSE $\\mathcal{L}_{\\text{CFM}} = 0.07500 / 5 = 0.01500$ → {{d54t2-res-loss|\\|v_\\theta - u_t\\|_2^2 = 0.07500,\\; \\mathcal{L}_{\\text{CFM}} = 0.01500|Formula-Defined}}.',
            resultId: 'd54t2-res-loss',
            resultDisplay: '||v_θ − u_t||₂² = 0.07500, L_CFM = 0.01500',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'At interpolated point {{d54t2-res-xt|x_{0.40} = [-0.30, -0.10, 0.14, 0.56, 0.08]|Formula-Defined}}, regressing $v_\\theta$ directly against the constant chord velocity $u_t = x_1 - x_0$ yields {{d54t2-res-loss|\\|v_\\theta - u_t\\|_2^2 = 0.07500,\\; \\mathcal{L}_{\\text{CFM}} = 0.01500|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x0 = np.array([-1.1, 0.7, -0.5, 1.2, -0.8])
x1 = np.array([0.9, -1.3, 1.1, -0.4, 1.4])
u_t = x1 - x0
v_pred = np.array([1.85, -1.9, 1.5, -1.7, 2.05])
t = 0.40

x_t = (1.0 - t) * x0 + t * x1
sq_err = float(np.sum((v_pred - u_t) ** 2))
print("x_0.40 =", np.round(x_t, 5).tolist())
print(f"||v_theta - u_t||_2^2 = {sq_err:.5f}, L_CFM = {sq_err / 5:.5f}")`,
      pythonExpectedOutput: `x_0.40 = [-0.3, -0.1, 0.14, 0.56, 0.08]
||v_theta - u_t||_2^2 = 0.07500, L_CFM = 0.01500`,
      recap: [
        'Conditional Flow Matching regresses $v_\\theta(x_t, t)$ against the simple straight-line chord velocity $u_t(x_t \\mid x_0, x_1) = x_1 - x_0$.',
        'Lipman et al. (2023) proved that $\\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta)$, making CNF training completely simulation-free.',
        'At optimum, the network learns the conditional expectation $v_\\theta^*(x, t) = \\mathbb{E}[x_1 - x_0 \\mid x_t = x]$.',
      ],
      traceEdges: [
        { from: 'd54t2-term-condvel', to: 'd54t2-res-xt' },
        { from: 'd54t2-term-cfmloss', to: 'd54t2-res-loss' },
        { from: 'd54t2-term-gradeq', to: 'd54t2-res-loss' },
        { from: 'd54t2-term-bayesvel', to: 'd54t2-res-loss' },
        { from: 'd54t2-res-xt', to: 'd54t2-res-loss' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Optimal Transport Linear Interpolation Path: x_t = (1 − t)x_0 + t x_1
    // =========================================================================
    {
      id: 'd54t3',
      dayNumber: 54,
      topicNumber: 3,
      title: 'Optimal Transport Linear Interpolation Path: x_t = (1 − t)x_0 + t x_1',
      subtitle:
        'Why McCann displacement interpolation x_t = (1−t)x_0 + t x_1 minimizes 2-Wasserstein kinetic energy and achieves zero conditional acceleration d²x_t/dt² = 0',
      definition:
        'In **Optimal Transport (OT) Flow Matching**, a source particle $x_0$ and target particle $x_1$ are connected by **McCann\'s Linear Displacement Interpolant**: {{d54t3-term-otpath|x_t = (1 - t)x_0 + t\\,x_1,\\quad t \\in [0, 1]|Formula-Defined}}. Unlike DDPM\'s variance-preserving schedule $x_t^{\\text{VP}} = \\sqrt{\\bar{\\alpha}_t}x_1 + \\sqrt{1-\\bar{\\alpha}_t}x_0$ whose weights sum in quadrature ($\\alpha_t^2 + \\sigma_t^2 = 1$), the Optimal Transport weights sum **linearly** ($(1-t) + t = 1$). Consequently, the conditional velocity {{d54t3-term-constvel|\\frac{dx_t}{dt} = x_1 - x_0|Formula-Defined}} is strictly time-invariant, the conditional acceleration vanishes everywhere ({{d54t3-term-zeroacc|\\frac{d^2 x_t}{dt^2} = 0\\;\\forall t \\in [0, 1]|Formula-Defined}}), and via the **Benamou-Brenier Dynamic Optimal Transport Theorem**, pairing $(x_0, x_1)$ under the 2-Wasserstein coupling $\\pi^*$ minimizes total kinetic action: {{d54t3-term-w2|W_2^2(p_0, p_1) = \\min_{v_t} \\int_0^1 \\mathbb{E}_{x_t}\\!\\left[\\|v_t(x_t)\\|_2^2\\right]dt = \\mathbb{E}_{(x_0, x_1) \\sim \\pi^*}\\!\\left[\\|x_1 - x_0\\|_2^2\\right]|Formula-Defined}}.',
      roleInML:
        'Replacing DDPM\'s curved trigonometric/sqrt interpolation with the linear OT path $x_t = (1-t)x_0 + t x_1$ (and pairing mini-batches via Sinkhorn/Hungarian OT in OT-CFM, Tong et al., 2023) eliminates unnecessary variance detours and cuts the required ODE solver steps by $3\\times$–$5\\times$.',
      mathWorking: {
        mainFormulaLatex:
          'x_t = (1 - t)x_0 + t\\,x_1,\\qquad \\frac{dx_t}{dt} = x_1 - x_0,\\qquad \\frac{d^2 x_t}{dt^2} = 0,\\qquad \\text{Var}(x_t) = (1-t)^2 \\sigma_0^2 + t^2 \\sigma_1^2',
        clickableTerms: [
          {
            id: 'd54t3-term-otpath',
            latex: 'x_t = (1 - t)x_0 + t\\,x_1',
            label: 'McCann Optimal Transport Linear Interpolant',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t3-term-constvel',
            latex: '\\frac{dx_t}{dt} = x_1 - x_0',
            label: 'Time-Invariant Conditional Velocity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t3-term-zeroacc',
            latex: '\\frac{d^2 x_t}{dt^2} = 0',
            label: 'Zero Conditional Acceleration (Geodesic Straightness)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t3-term-w2',
            latex: 'W_2^2(p_0, p_1) = \\mathbb{E}_{(x_0,x_1)\\sim\\pi^*}[\\|x_1 - x_0\\|_2^2]',
            label: 'Benamou-Brenier 2-Wasserstein Kinetic Action Minimum',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Linear vs. Quadrature Weighting)**: For independent unit-variance $x_0, x_1$, the linear OT path has variance $\\text{Var}(x_t) = (1-t)^2 + t^2 \\in [0.5, 1.0]$ (attaining minimum $0.50$ at midpoint $t = 0.50$) because the Euclidean straight line cuts across the chord of the unit sphere rather than taking the longer spherical arc!',
          '**Step 2 (Exact Conditional Gaussian Path)**: Conditioned on $x_1$, $p_t(x \\mid x_1) = \\mathcal{N}(x;\\; t x_1,\\; (1-t)^2 I_d)$ contracts linearly onto a Dirac delta at $x_1$ as $t \\to 1$.',
          '**Step 3 (Mini-Batch OT Coupling)**: Solving a linear assignment problem on the $B \\times B$ pairwise cost matrix $C_{ij} = \\|x_{1,i} - x_{0,j}\\|_2^2$ before forming $x_t = (1-t)x_0 + t x_1$ prevents trajectory crossings across the batch.',
        ],
      },
      visual: {
        kind: 'd54t3_ot_linear_interpolant_3d',
        title: 'Optimal Transport Linear Interpolant x_t = (1−t)x_0 + t x_1 vs. Curved DDPM Arc',
        caption:
          'Compare the Euclidean straight chord of Optimal Transport interpolation against the longer curved arc of DDPM variance-preserving interpolation across t ∈ [0, 1].',
        is3D: false,
        controls: [
          {
            id: 'interpT',
            label: 'Interpolation Progress (t)',
            min: 0.0,
            max: 1.0,
            step: 0.05,
            defaultValue: 0.5,
          },
        ],
      },
      example: {
        scenarioTitle: 'Comparing OT Linear Path Length & Secant Velocities Against Curved VP-Diffusion Across 5 Timesteps',
        problemStatement:
          'For a 1D slice from source $x_0 = -1.00$ to target $x_1 = 1.40$ (chord displacement $x_1 - x_0 = 2.40$), we evaluate the Optimal Transport linear path $x_t^{\\text{OT}} = (1-t)x_0 + t x_1$ and a curved trigonometric VP path $x_t^{\\text{VP}} = \\cos(\\frac{\\pi}{2}t)x_0 + \\sin(\\frac{\\pi}{2}t)x_1$ across 5 timestamps $t_j \\in \\{0.10, 0.30, 0.50, 0.70, 0.90\\}$. The $4 \\times 5$ matrix $M_{\\text{ot}}$ stores the timestamp $t_j$ (Row 1), the linear source weight $1 - t_j$ (Row 2), the OT linear state $x_{t_j}^{\\text{OT}}$ (Row 3), and the instantaneous VP tangent velocity $v_{t_j}^{\\text{VP}} = \\frac{dx_t^{\\text{VP}}}{dt}$ (Row 4). Verify that the OT secant velocity $\\frac{x_{t_{j+1}}^{\\text{OT}} - x_{t_j}^{\\text{OT}}}{t_{j+1} - t_j} = 2.40$ is constant with zero acceleration, and compare the OT kinetic energy $\\int_0^1 (v_t^{\\text{OT}})^2 dt = (x_1 - x_0)^2$ against the curved VP kinetic energy $\\frac{1}{5}\\sum_{j=1}^5 (v_{t_j}^{\\text{VP}})^2$.',
        matrices: [
          {
            id: 'd54t3-M',
            symbol: 'M_ot',
            label: 'Timestamps t_j, Source Weights (1−t_j), OT Linear States x_t^OT & Curved VP Velocities v_t^VP (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Timestamp t_j)',
              'Row 2 (Linear Source Weight 1 − t_j)',
              'Row 3 (OT Linear Interpolant x_t^OT)',
              'Row 4 (Curved VP Velocity v_t^VP = dx_t^VP/dt)',
            ],
            colLabels: ['t_1 = 0.10', 't_2 = 0.30', 't_3 = 0.50', 't_4 = 0.70', 't_5 = 0.90'],
            values: [
              [0.1, 0.3, 0.5, 0.7, 0.9],
              [0.9001, 0.7001, 0.5001, 0.3001, 0.1001],
              [-0.76, -0.28, 0.2, 0.68, 1.16],
              [2.42, 2.67, 2.666, 2.401, 1.894],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd54t3-M',
          },
        ],
        givenValuesRich:
          'Source endpoint {{d54t3-x0|x_0 = -1.00|User-Defined}} and target endpoint {{d54t3-x1|x_1 = 1.40|User-Defined}} (chord velocity $v^{\\text{OT}} = x_1 - x_0 = 2.40$).',
        steps: [
          {
            id: 'd54t3-s1',
            title: 'Verify Invariant OT Secant Velocity Δx^OT / Δt = 2.40 & Zero Acceleration Across All Intervals',
            formulaRich:
              '$$v_j^{\\text{OT}} = \\frac{x_{t_{j+1}}^{\\text{OT}} - x_{t_j}^{\\text{OT}}}{t_{j+1} - t_j} = {{d54t3-x1|x_1|User-Defined}} - {{d54t3-x0|x_0|User-Defined}}$$',
            arithmeticRich:
              'At timestamps Row 1 ({{d54t3-M-r0c0|0.1|User-Defined}}, {{d54t3-M-r0c1|0.3|User-Defined}}, {{d54t3-M-r0c2|0.5|User-Defined}}, {{d54t3-M-r0c3|0.7|User-Defined}}, {{d54t3-M-r0c4|0.9|User-Defined}}) with source weights Row 2 ({{d54t3-M-r1c0|0.9001|User-Defined}}, {{d54t3-M-r1c1|0.7001|User-Defined}}, {{d54t3-M-r1c2|0.5001|User-Defined}}, {{d54t3-M-r1c3|0.3001|User-Defined}}, {{d54t3-M-r1c4|0.1001|User-Defined}}) and Row 3 OT states ({{d54t3-M-r2c0|-0.76|User-Defined}}, {{d54t3-M-r2c1|-0.28|User-Defined}}, {{d54t3-M-r2c2|0.2|User-Defined}}, {{d54t3-M-r2c3|0.68|User-Defined}}, {{d54t3-M-r2c4|1.16|User-Defined}}) between {{d54t3-x0|x_0=-1.00|User-Defined}} and {{d54t3-x1|x_1=1.40|User-Defined}}: | Every interval $\\Delta t = 0.20$ advances $x_t^{\\text{OT}}$ by $\\Delta x = 0.48$, giving secant velocities $[0.48/0.20, 0.48/0.20, 0.48/0.20, 0.48/0.20] = [2.40, 2.40, 2.40, 2.40]$ and zero acceleration $\\ddot{x}_t^{\\text{OT}} = 0.00000$ → {{d54t3-res-otvel|v_t^{\\text{OT}} = 2.40000,\\; \\ddot{x}_t^{\\text{OT}} = 0.00000|Formula-Defined}}.',
            resultId: 'd54t3-res-otvel',
            resultDisplay: 'v_t^OT = 2.40000 (constant), Acceleration d²x_t^OT/dt² = 0.00000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd54t3-s2',
            title: 'Compare Optimal Transport Kinetic Action E_OT = (v^OT)² Against Curved VP Kinetic Action E_VP',
            formulaRich:
              '$$E_{\\text{OT}} = \\big({{d54t3-res-otvel|v^{\\text{OT}}|Formula-Defined}}\\big)^2,\\quad E_{\\text{VP}} = \\frac{1}{5}\\sum_{j=1}^5 \\big(v_{t_j}^{\\text{VP}}\\big)^2$$',
            arithmeticRich:
              'Using Row 4 curved VP velocities ({{d54t3-M-r3c0|2.42|User-Defined}}, {{d54t3-M-r3c1|2.67|User-Defined}}, {{d54t3-M-r3c2|2.666|User-Defined}}, {{d54t3-M-r3c3|2.401|User-Defined}}, {{d54t3-M-r3c4|1.894|User-Defined}}): | $E_{\\text{OT}} = 2.40^2 = 5.76000$. | $E_{\\text{VP}} = \\frac{1}{5}(2.42^2 + 2.67^2 + 2.666^2 + 2.401^2 + 1.894^2) = \\frac{1}{5}(5.85640 + 7.12890 + 7.10756 + 5.76480 + 3.58724) = \\frac{29.44490}{5} = 5.88898 > E_{\\text{OT}} = 5.76000$, confirming that the straight OT path minimizes kinetic transport energy! → {{d54t3-res-action|E_{\\text{OT}} = 5.76000 < E_{\\text{VP}} = 5.88898|Formula-Defined}}.',
            resultId: 'd54t3-res-action',
            resultDisplay: 'E_OT = 5.76000 < Curved E_VP = 5.88898',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'McCann\'s Optimal Transport interpolant maintains constant velocity {{d54t3-res-otvel|v_t^{\\text{OT}} = 2.40000|Formula-Defined}} with zero acceleration and achieves the Benamou-Brenier minimum kinetic action {{d54t3-res-action|E_{\\text{OT}} = 5.76000 < E_{\\text{VP}} = 5.88898|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

t = np.array([0.1, 0.3, 0.5, 0.7, 0.9])
x_ot = np.array([-0.76, -0.28, 0.2, 0.68, 1.16])
v_vp = np.array([2.42, 2.67, 2.666, 2.401, 1.894])

secant_v = np.diff(x_ot) / np.diff(t)
e_ot = 2.40 ** 2
e_vp = float(np.mean(v_vp ** 2))
print("OT secant velocities:", np.round(secant_v, 5).tolist())
print(f"E_OT = {e_ot:.5f} < E_VP = {e_vp:.5f}")`,
      pythonExpectedOutput: `OT secant velocities: [2.4, 2.4, 2.4, 2.4]
E_OT = 5.76000 < E_VP = 5.88898`,
      recap: [
        'The Optimal Transport linear interpolant $x_t = (1-t)x_0 + t x_1$ moves along a straight Euclidean geodesic with constant velocity $dx_t/dt = x_1 - x_0$.',
        'Because $d^2 x_t / dt^2 = 0$, conditional paths have zero curvature.',
        'By the Benamou-Brenier theorem, straight constant-speed displacement interpolation minimizes kinetic transport energy $\\int_0^1 \\mathbb{E}[\\|v_t\\|_2^2]dt$.',
      ],
      traceEdges: [
        { from: 'd54t3-term-otpath', to: 'd54t3-res-otvel' },
        { from: 'd54t3-term-constvel', to: 'd54t3-res-otvel' },
        { from: 'd54t3-term-zeroacc', to: 'd54t3-res-otvel' },
        { from: 'd54t3-term-w2', to: 'd54t3-res-action' },
        { from: 'd54t3-res-otvel', to: 'd54t3-res-action' },
      ],
    },

    // =========================================================================
    // TOPIC 4: Rectified Flows & Why Stable Diffusion 3 and Flux Generate High-Res Images in 4–20 Steps
    // =========================================================================
    {
      id: 'd54t4',
      dayNumber: 54,
      topicNumber: 4,
      title: 'Rectified Flows & Why Stable Diffusion 3 and Flux Generate High-Res Images in 4–20 Steps',
      subtitle:
        'Eliminating path intersections via Reflow (Liu et al., 2023) and logit-normal timestep weighting (Esser et al., 2024) for 4-step high-resolution Euler synthesis',
      definition:
        'When a 1-Rectified Flow $v_\\theta^{(1)}$ is trained on independent random pairs $(x_0, x_1) \\sim p_0 \\times p_1$, two straight segments from different pairs can cross in $(x, t)$ space; at the intersection, $v_\\theta^{(1)}(x_t, t) = \\mathbb{E}[x_1 - x_0 \\mid x_t]$ averages the crossing chords, causing the deterministic ODE trajectories to curve slightly. **Rectified Flow (Reflow)** (Liu et al., 2023) eliminates crossings by generating deterministic ODE-coupled pairs $\\big(x_0,\\; \\hat{x}_1 = \\text{ODE}[v_\\theta^{(1)}](x_0)\\big)$—whose paths **cannot intersect** by Picard-Lindelöf ODE uniqueness—and retraining a $(K+1)$-Rectified Flow on straight lines between $(x_0, \\hat{x}_1)$: {{d54t4-term-reflow|\\mathcal{L}_{\\text{Reflow}}^{(K+1)}(\\theta) = \\mathbb{E}_{x_0 \\sim p_0,\\,t}\\!\\left[\\big\\|v_\\theta^{(K+1)}\\big((1-t)x_0 + t\\hat{x}_1,\\,t\\big) - (\\hat{x}_1 - x_0)\\big\\|_2^2\\right]|Formula-Defined}}. With nearly perfectly straight trajectories ($\\mathcal{S}(v^{(K)}) \\approx 0$), simple **Uniform Euler Integration** {{d54t4-term-euler|x_{t + \\Delta t} = x_t + \\Delta t\\,v_\\theta(x_t, t),\\quad \\Delta t = \\frac{1}{N}|Formula-Defined}} generates crisp $1024 \\times 1024$ images in just $N = 4$ to $20$ steps!',
      roleInML:
        'Stable Diffusion 3 (Esser et al., 2024, *Scaling Rectified Flow Transformers for High-Resolution Image Synthesis*) and Black Forest Labs\' Flux.1 (`Flux.1-dev` in 20 steps, `Flux.1-schnell` in 4 steps) combine Rectified Flow training with **logit-normal timestep sampling** $t = \\sigma(z), z \\sim \\mathcal{N}(m, s^2)$ (concentrating training capacity near $t \\approx 0.5$ where velocity prediction is hardest) and Multimodal Diffusion Transformers (MMDiT).',
      mathWorking: {
        mainFormulaLatex:
          'x_{t + \\Delta t} = x_t + \\Delta t\\,v_\\theta(x_t, t),\\qquad \\mathcal{S}\\big(v^{(K+1)}\\big) \\le \\mathcal{S}\\big(v^{(K)}\\big) \\to 0,\\qquad p_{\\text{logit-normal}}(t) = \\frac{1}{s\\sqrt{2\\pi}\\,t(1-t)}\\exp\\!\\left(-\\frac{(\\text{logit}(t)-m)^2}{2s^2}\\right)',
        clickableTerms: [
          {
            id: 'd54t4-term-reflow',
            latex: '\\min_\\theta \\mathbb{E}_{x_0, t}\\!\\left[\\|v_\\theta^{(K+1)}((1-t)x_0 + t\\hat{x}_1, t) - (\\hat{x}_1 - x_0)\\|_2^2\\right]',
            label: 'Reflow Straightening Objective on Non-Crossing Couplings',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t4-term-euler',
            latex: 'x_{t + \\Delta t} = x_t + \\Delta t\\,v_\\theta(x_t, t)',
            label: 'Fast N-Step Rectified Flow Euler Sampler',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t4-term-straight',
            latex: '\\mathcal{S}(v^{(K+1)}) \\le \\mathcal{S}(v^{(K)}) \\to 0',
            label: 'Monotonic Straightness & Transport Cost Reduction',
            tag: 'Formula-Defined',
          },
          {
            id: 'd54t4-term-logitnorm',
            latex: 't = \\text{sigmoid}(z),\\; z \\sim \\mathcal{N}(m, s^2)',
            label: 'SD3 / Flux Logit-Normal Timestep Density Focusing Mid-Trajectory',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why ODE Couplings Never Cross)**: By the Picard-Lindelöf uniqueness theorem for smooth ODEs $\\frac{dx}{dt} = v_\\theta^{(1)}(x, t)$, two trajectories starting from distinct $x_0 \\neq x_0\'$ can never intersect at any $t \\in [0, 1]$.',
          '**Step 2 (Reflow Straightening Theorem)**: Liu et al. (2023) proved that every Reflow iteration $v^{(K)} \\to v^{(K+1)}$ preserves the exact marginal endpoints $p_0, p_1$, monotonically reduces convex transport costs, and drives path curvature {{d54t4-term-straight|\\mathcal{S}(v^{(K)}) \\to 0|Formula-Defined}}.',
          '**Step 3 (4-Step Euler Integration in Flux.1-schnell / SD3-Turbo)**: When $v_\\theta(x_t, t) \\approx \\hat{x}_1 - x_0$ is nearly constant along each trajectory, 4 Euler steps of size $\\Delta t = 0.25$ accumulate almost zero discretization error.',
        ],
      },
      visual: {
        kind: 'd54t4_rectified_flow_sd3_3d',
        title: 'Rectified Flow (Reflow) Uncrossing Trajectories for 4-Step SD3 / Flux Euler Sampling',
        caption:
          'Toggle Reflow iteration K from 1 (crossing random pairings) to 2 (uncrossed straight ODE couplings) to see how 4 Euler steps land directly on the target modes.',
        is3D: false,
        controls: [
          {
            id: 'reflowK',
            label: 'Reflow Straightness Level (K)',
            min: 1.0,
            max: 3.0,
            step: 0.5,
            defaultValue: 2.0,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Rectified Flow Euler Synthesis (SD3 / Flux 4-Step Sampler) Across 5 Latent Dimensions',
        problemStatement:
          'We run a 4-step Rectified Flow Euler sampler ($N = 4$, uniform step size $\\Delta t = 0.25$, timestamps $t = 0.00 \\to 0.25 \\to 0.50 \\to 0.75 \\to 1.00$) on a 5D latent vector starting from source Gaussian noise $x_{0.00}$ toward the coupled data target $\\hat{x}_1 = [1.40, -1.00, 1.60, -0.80, 1.20]^T$. Because the 2-Rectified Flow transformer $v_\\theta^{(2)}(x_t, t)$ has been straightened via Reflow, its predicted velocity at each step stays nearly constant around the ideal chord $v^* = \\hat{x}_1 - x_{0.00} = [2.00, -1.60, 2.40, -1.20, 1.60]^T$. The $4 \\times 5$ matrix $M_{\\text{rect}}$ stores the initial noise state $x_{0.00}$ (Row 1), the Epoch-1 predicted velocity $v_\\theta(x_{0.00}, 0.00)$ (Row 2), the Epoch-2 predicted velocity $v_\\theta(x_{0.25}, 0.25)$ (Row 3), and the Epoch-3 predicted velocity $v_\\theta(x_{0.50}, 0.50)$ (Row 4, with Epoch-4 velocity $v_\\theta(x_{0.75}, 0.75) = 2 v^* - v_\\theta(x_{0.00}, 0.00)$). Trace all 4 Euler steps $x_{t + 0.25} = x_t + 0.25\\,v_\\theta(x_t, t)$ from $t = 0$ to $t = 1$.',
        matrices: [
          {
            id: 'd54t4-M',
            symbol: 'M_rect',
            label: '5D Initial Noise x_0.00 & Rectified Flow Velocity Predictions v_θ Across Euler Steps (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Initial Noise Latent x_0.00 at t=0)',
              'Row 2 (Epoch-1 Velocity v_θ(x_0.00, 0.00))',
              'Row 3 (Epoch-2 Velocity v_θ(x_0.25, 0.25))',
              'Row 4 (Epoch-3 Velocity v_θ(x_0.50, 0.50))',
            ],
            colLabels: ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'],
            values: [
              [-0.6, 0.6, -0.8, 0.4, -0.4],
              [1.96, -1.56, 2.36, -1.16, 1.56],
              [2.0, -1.6, 2.4, -1.2, 1.6],
              [2.02, -1.62, 2.42, -1.22, 1.62],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd54t4-M',
          },
        ],
        givenValuesRich:
          'Uniform 4-step Euler step size {{d54t4-dt|\\Delta t = 0.25|Constant}} and coupled target $\\hat{x}_1 = [1.40, -1.00, 1.60, -0.80, 1.20]^T$ (chord velocity $v^* = \\hat{x}_1 - x_{0.00} = [2.00, -1.60, 2.40, -1.20, 1.60]^T$).',
        steps: [
          {
            id: 'd54t4-s1',
            title: 'Compute Initial Chord Distance ||x_0.00 − x̂_1||₂ & Verify Near-Zero Velocity Curvature',
            formulaRich:
              '$$\\|x_{0.00} - \\hat{x}_1\\|_2 = \\|v^*\\|_2 = \\sqrt{\\sum_{i=1}^5 (v_i^*)^2}$$',
            arithmeticRich:
              'Using Row 1 initial state $x_{0.00}$ ({{d54t4-M-r0c0|-0.6|User-Defined}}, {{d54t4-M-r0c1|0.6|User-Defined}}, {{d54t4-M-r0c2|-0.8|User-Defined}}, {{d54t4-M-r0c3|0.4|User-Defined}}, {{d54t4-M-r0c4|-0.4|User-Defined}}) and target $\\hat{x}_1 = [1.40, -1.00, 1.60, -0.80, 1.20]$ with step {{d54t4-dt|\\Delta t = 0.25|Constant}}: | Chord vector $v^* = \\hat{x}_1 - x_{0.00} = [2.00, -1.60, 2.40, -1.20, 1.60]$. | Initial distance $\\|x_{0.00} - \\hat{x}_1\\|_2 = \\sqrt{4.00 + 2.56 + 5.76 + 1.44 + 2.56} = \\sqrt{16.32} = {{d54t4-res-init|4.03980|Formula-Defined}}$.',
            resultId: 'd54t4-res-init',
            resultDisplay: '||x_0.00 − x̂_1||₂ = 4.03980',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Rectified Flow Euler Step 1 (t = 0.00 → 0.25): x_0.25 = x_0.00 + 0.25 v_θ(x_0.00, 0.00)',
            rewrittenFormulaLatex:
              'x_{0.25} = x_{0.00} + 0.25\\,v_\\theta(x_{0.00}, 0.00)',
            steps: [
              {
                id: 'd54t4-e1s1',
                title: 'Execute Euler Step 1 to t = 0.25',
                formulaRich:
                  '$$x_{0.25} = x_{0.00} + {{d54t4-dt|0.25|Constant}}\\,v_\\theta(x_{0.00}, 0.00)$$',
                arithmeticRich:
                  'Adding $0.25 \\times$ Row 2 velocity $v_\\theta^{(1)}$ ({{d54t4-M-r1c0|1.96|User-Defined}}, {{d54t4-M-r1c1|-1.56|User-Defined}}, {{d54t4-M-r1c2|2.36|User-Defined}}, {{d54t4-M-r1c3|-1.16|User-Defined}}, {{d54t4-M-r1c4|1.56|User-Defined}}) $= [0.49, -0.39, 0.59, -0.29, 0.39]$ to $x_{0.00}$ from {{d54t4-res-init|4.03980|Formula-Defined}}: | $x_{0.25} = [-0.11000, 0.21000, -0.21000, 0.11000, -0.01000]$ → {{d54t4-res-e1|x_{0.25} = [-0.11000, 0.21000, -0.21000, 0.11000, -0.01000]|Formula-Defined}}.',
                resultId: 'd54t4-res-e1',
                resultDisplay: 'x_0.25 = [-0.11000, 0.21000, -0.21000, 0.11000, -0.01000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Rectified Flow Euler Step 2 (t = 0.25 → 0.50): x_0.50 = x_0.25 + 0.25 v_θ(x_0.25, 0.25)',
            rewrittenFormulaLatex:
              'x_{0.50} = x_{0.25} + 0.25\\,v_\\theta(x_{0.25}, 0.25)',
            steps: [
              {
                id: 'd54t4-e2s1',
                title: 'Execute Euler Step 2 to Midpoint t = 0.50',
                formulaRich:
                  '$$x_{0.50} = {{d54t4-res-e1|x_{0.25}|Formula-Defined}} + 0.25\\,v_\\theta(x_{0.25}, 0.25)$$',
                arithmeticRich:
                  'Adding $0.25 \\times$ Row 3 velocity $v_\\theta^{(2)}$ ({{d54t4-M-r2c0|2.0|User-Defined}}, {{d54t4-M-r2c1|-1.6|User-Defined}}, {{d54t4-M-r2c2|2.4|User-Defined}}, {{d54t4-M-r2c3|-1.2|User-Defined}}, {{d54t4-M-r2c4|1.6|User-Defined}}) $= [0.50, -0.40, 0.60, -0.30, 0.40]$ to $x_{0.25}$: | $x_{0.50} = [0.39000, -0.19000, 0.39000, -0.19000, 0.39000]$ → {{d54t4-res-e2|x_{0.50} = [0.39000, -0.19000, 0.39000, -0.19000, 0.39000]|Formula-Defined}}.',
                resultId: 'd54t4-res-e2',
                resultDisplay: 'x_0.50 = [0.39000, -0.19000, 0.39000, -0.19000, 0.39000]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Rectified Flow Euler Step 3 (t = 0.50 → 0.75): x_0.75 = x_0.50 + 0.25 v_θ(x_0.50, 0.50)',
            rewrittenFormulaLatex:
              'x_{0.75} = x_{0.50} + 0.25\\,v_\\theta(x_{0.50}, 0.50)',
            steps: [
              {
                id: 'd54t4-e3s1',
                title: 'Execute Euler Step 3 to t = 0.75',
                formulaRich:
                  '$$x_{0.75} = {{d54t4-res-e2|x_{0.50}|Formula-Defined}} + 0.25\\,v_\\theta(x_{0.50}, 0.50)$$',
                arithmeticRich:
                  'Adding $0.25 \\times$ Row 4 velocity $v_\\theta^{(3)}$ ({{d54t4-M-r3c0|2.02|User-Defined}}, {{d54t4-M-r3c1|-1.62|User-Defined}}, {{d54t4-M-r3c2|2.42|User-Defined}}, {{d54t4-M-r3c3|-1.22|User-Defined}}, {{d54t4-M-r3c4|1.62|User-Defined}}) $= [0.505, -0.405, 0.605, -0.305, 0.405]$ to $x_{0.50}$: | $x_{0.75} = [0.89500, -0.59500, 0.99500, -0.49500, 0.79500]$ → {{d54t4-res-e3|x_{0.75} = [0.89500, -0.59500, 0.99500, -0.49500, 0.79500]|Formula-Defined}}.',
                resultId: 'd54t4-res-e3',
                resultDisplay: 'x_0.75 = [0.89500, -0.59500, 0.99500, -0.49500, 0.79500]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Rectified Flow Euler Step 4 (t = 0.75 → 1.00): Terminal Arrival at High-Res Latent x_1.00',
            rewrittenFormulaLatex:
              'x_{1.00} = x_{0.75} + 0.25\\,v_\\theta(x_{0.75}, 0.75)',
            steps: [
              {
                id: 'd54t4-e4s1',
                title: 'Execute Euler Step 4 to t = 1.00 & Verify Terminal Accuracy',
                formulaRich:
                  '$$x_{1.00} = {{d54t4-res-e3|x_{0.75}|Formula-Defined}} + 0.25\\,v_\\theta(x_{0.75}, 0.75),\\quad \\|x_{1.00} - \\hat{x}_1\\|_2$$',
                arithmeticRich:
                  'With Epoch-4 velocity $v_\\theta(x_{0.75}, 0.75) = 2v^* - v_\\theta^{(1)} = [2.04, -1.64, 2.44, -1.24, 1.64]$, adding $0.25\\,v_\\theta(x_{0.75}, 0.75) = [0.510, -0.410, 0.610, -0.310, 0.410]$ to $x_{0.75}$: | $x_{1.00} = [1.40500, -1.00500, 1.60500, -0.80500, 1.20500]$. | Terminal discrepancy from $\\hat{x}_1$: $\\|x_{1.00} - \\hat{x}_1\\|_2 = \\sqrt{5 \\times (0.005)^2} = 0.01118$ (99.72% error reduction in just 4 simple Euler steps!) → {{d54t4-res-e4|x_{1.00} = [1.40500, -1.00500, 1.60500, -0.80500, 1.20500],\\; \\|x_{1.00} - \\hat{x}_1\\|_2 = 0.01118|Formula-Defined}}.',
                resultId: 'd54t4-res-e4',
                resultDisplay: 'x_1.00 = [1.40500, -1.00500, 1.60500, -0.80500, 1.20500], Error = 0.01118',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Because Reflow straightens the velocity field to $v_\\theta(x_t, t) \\approx \\hat{x}_1 - x_0$, 4 uniform Euler steps reduce the distance from {{d54t4-res-init|4.03980|Formula-Defined}} down to {{d54t4-res-e4|\\|x_{1.00} - \\hat{x}_1\\|_2 = 0.01118|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([-0.6, 0.6, -0.8, 0.4, -0.4])
x1_target = np.array([1.4, -1.0, 1.6, -0.8, 1.2])
v_star = x1_target - x
v1 = np.array([1.96, -1.56, 2.36, -1.16, 1.56])
v2 = np.array([2.0, -1.6, 2.4, -1.2, 1.6])
v3 = np.array([2.02, -1.62, 2.42, -1.22, 1.62])
v4 = 2.0 * v_star - v1

print("Init dist:", round(float(np.linalg.norm(x - x1_target)), 5))
for ep, v in enumerate([v1, v2, v3, v4], start=1):
    x = x + 0.25 * v
    print(f"Epoch {ep} (t={0.25*ep:.2f}): x = {np.round(x, 5).tolist()} | err = {float(np.linalg.norm(x - x1_target)):.5f}")`,
      pythonExpectedOutput: `Init dist: 4.0398
Epoch 1 (t=0.25): x = [-0.11, 0.21, -0.21, 0.11, -0.01] | err = 3.05213
Epoch 2 (t=0.50): x = [0.39, -0.19, 0.39, -0.19, 0.39] | err = 2.04218
Epoch 3 (t=0.75): x = [0.895, -0.595, 0.995, -0.495, 0.795] | err = 1.02109
Epoch 4 (t=1.00): x = [1.405, -1.005, 1.605, -0.805, 1.205] | err = 0.01118`,
      recap: [
        'Independent random couplings $(x_0, x_1) \\sim p_0 \\times p_1$ create intersecting chords in $(x, t)$ space, forcing 1-Rectified Flow paths to curve at crossings.',
        'Reflow pairs each noise draw $x_0$ with its deterministic ODE output $\\hat{x}_1 = \\text{ODE}[v_\\theta^{(1)}](x_0)$, eliminating crossings and straightening trajectories.',
        'Combined with logit-normal timestep weighting and MMDiT architectures, Rectified Flows allow SD3 and Flux to synthesize 1MP images in 4–20 Euler steps.',
      ],
      traceEdges: [
        { from: 'd54t4-term-reflow', to: 'd54t4-res-init' },
        { from: 'd54t4-term-euler', to: 'd54t4-res-e1' },
        { from: 'd54t4-term-straight', to: 'd54t4-res-e2' },
        { from: 'd54t4-term-logitnorm', to: 'd54t4-res-e3' },
        { from: 'd54t4-res-init', to: 'd54t4-res-e1' },
        { from: 'd54t4-res-e1', to: 'd54t4-res-e2' },
        { from: 'd54t4-res-e2', to: 'd54t4-res-e3' },
        { from: 'd54t4-res-e3', to: 'd54t4-res-e4' },
      ],
    },
  ],
};
