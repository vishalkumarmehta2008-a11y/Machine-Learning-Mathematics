import type { DayModule } from '../types/notes';

export const day20Module: DayModule = {
  dayNumber: 20,
  title: 'Momentum & Heavy-Ball Physical ODE Dynamics',
  shortLabel: 'Momentum & Heavy-Ball',
  mlApplication: 'Accelerated Deep Learning Optimization in Ill-Conditioned Valleys',
  topics: [
    {
      id: 'd20t1',
      dayNumber: 20,
      topicNumber: 1,
      title: 'Polyak Heavy-Ball Recurrence (v_{t+1} = βv_t + g_t, x_{t+1} = x_t − ηv_{t+1})',
      subtitle: 'Accumulating Exponentially Weighted Gradient Velocity to Power Through Shallow Plateaus',
      definition:
        'Polyak’s Heavy-Ball Method (1964) augments gradient descent with an exponential running velocity buffer $v_{t+1} = \\beta v_t + g_t$ (momentum coefficient $\\beta \\in [0, 1)$, typically $0.9$), then updates parameters via $x_{t+1} = x_t - \\eta v_{t+1}$. Expanding recursively gives $v_{t+1} = \\sum_{k=0}^t \\beta^k g_{t-k}$, giving persistent gradient directions cumulative inertia while damping random noise.',
      roleInML:
        'Standard in ResNet / ConvNet Vision pipelines (`torch.optim.SGD(lr=0.1, momentum=0.9)`), accelerating traversal across saddle plateaus and flat accuracy regions where instantaneous gradients $g_t$ are small.',
      mathWorking: {
        mainFormulaLatex:
          'v_{t+1} = \\beta v_t + \\nabla f(x_t), \\qquad x_{t+1} = x_t - \\eta v_{t+1}',
        clickableTerms: [
          { id: 'd20t1-term-v', latex: 'v_{t+1} = \\beta v_t + g_t', label: 'Velocity Accumulation' },
          { id: 'd20t1-term-x', latex: 'x_{t+1} = x_t - \\eta v_{t+1}', label: 'Heavy-Ball Parameter Step' },
        ],
        explanationSteps: [
          'Evaluate instantaneous MSE gradient $g_t = \\frac{1}{4}X^T(X x_t + b - y)$ and blend with decayed prior {{d20t1-term-v|momentum velocity βv_t|User-Defined}} ($\beta = 0.90$).',
          'Step forward using {{d20t1-term-x|x_{t+1} = x_t − η v_{t+1}|Formula-Defined}} across 4 consecutive Epochs as inertia drives an 86% loss drop.',
        ],
      },
      visual: {
        kind: 'd20t1_polyak_momentum_3d',
        title: '3D Heavy-Ball Trajectory Rolling Smoothly Down Canyon Floor via Inertia v_{t+1}',
        caption:
          'Vary momentum coefficient β from 0 (vanilla GD) to 0.95 to watch accumulated velocity carry iterates cleanly into the minimum.',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Momentum Coefficient β', min: 0.0, max: 0.95, step: 0.05, defaultValue: 0.9 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Exact Polyak Heavy-Ball Trajectory on 5-Feature Linear Regressor',
        problemStatement:
          'Minimize MSE $f(x) = \\frac{1}{8}\\|Xx + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($y = [1.5, -0.9, 1.1, 1.9]^T$, $b = 0.20$) starting from $x_0 = [0.8, -0.5, 0.6, -0.3, 0.4]^T$ with zero velocity $v_0 = 0$, momentum $\\beta = 0.90$, and learning rate $\\eta = 0.08$ (initial loss $f(x_0) = 0.17919$). Run 4 full Epochs rewriting the Polyak recurrence in every epoch.',
        matrices: [
          {
            id: 'd20t1-mat-X',
            symbol: 'X',
            label: 'Heavy-Ball Training Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.4, -0.6, 0.9, 1.2, -0.7],
              [-0.5, 1.8, 0.2, -1.1, 0.6],
              [0.7, 0.3, -1.6, 0.8, 1.5],
              [2.0, -0.8, 0.4, 1.3, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd20t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Parameters x₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd20t1-w1', symbol: 'x₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd20t1-w2', symbol: 'x₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd20t1-w3', symbol: 'x₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd20t1-w4', symbol: 'x₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd20t1-w5', symbol: 'x₅', value: 0.4, tag: 'User-Defined' },
            ],
            bias: { id: 'd20t1-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Momentum {{d20t1-beta|β = 0.90|User-Defined}}; learning rate {{d20t1-eta|η = 0.08|User-Defined}}; targets {{d20t1-y|y = [1.5, -0.9, 1.1, 1.9]ᵀ|User-Defined}}; initial velocity {{d20t1-v0|v₀ = 0|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Gradient Evaluation & Initial Velocity Kick (v₁ = g₀)',
            rewrittenFormulaLatex:
              'g_0 = \\frac{1}{4}X^T(Xx_0 + b - y), \\qquad v_1 = \\beta v_0 + g_0, \\qquad x_1 = x_0 - \\eta v_1',
            steps: [
              {
                id: 'd20t1-e1-s1',
                title: 'Epoch 1 Drops Loss from 0.17919 to 0.14167 (-20.9%)',
                formulaRich: 'Compute $g_0$, set $v_1 = 0.90(0) + g_0$, and take $x_1 = x_0 - 0.08 v_1$.',
                arithmeticRich:
                  'g₀ = [-0.2100, 0.1217, 0.4720, -0.3240, -0.3423]ᵀ | v₁ = 0.90(0) + g₀ = [-0.2100, 0.1217, 0.4720, -0.3240, -0.3423]ᵀ | x₁ = x₀ - 0.08 v₁ = [0.8168, -0.5097, 0.5622, -0.2741, 0.4274]ᵀ | Loss f(x₁) = 0.14167.',
                resultId: 'd20t1-res-e1',
                resultDisplay: 'f(x₁) = 0.14167',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Momentum Compounding (v₂ = 0.9 v₁ + g₁)',
            rewrittenFormulaLatex:
              'g_1 = \\frac{1}{4}X^T(Xx_1 + b - y), \\qquad v_2 = \\beta v_1 + g_1, \\qquad x_2 = x_1 - \\eta v_2',
            steps: [
              {
                id: 'd20t1-e2-s1',
                title: 'Epoch 2 Accelerates Loss Drop to 0.08880 (-37.3% Step Drop)',
                formulaRich: 'Compound $0.90 v_1 + g_1$ to double effective valley speed.',
                arithmeticRich:
                  'g₁ = [-0.1516, 0.0991, 0.4244, -0.2653, -0.3039]ᵀ | v₂ = 0.90 v₁ + g₁ = [-0.3406, 0.2086, 0.8492, -0.5569, -0.6120]ᵀ | x₂ = x₁ - 0.08 v₂ = [0.8440, -0.5264, 0.4943, -0.2295, 0.4763]ᵀ | Loss f(x₂) = 0.08880.',
                resultId: 'd20t1-res-e2',
                resultDisplay: 'f(x₂) = 0.08880',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Inertia Surge Across Plateau (v₃ = 0.9 v₂ + g₂)',
            rewrittenFormulaLatex:
              'g_2 = \\frac{1}{4}X^T(Xx_2 + b - y), \\qquad v_3 = \\beta v_2 + g_2, \\qquad x_3 = x_2 - \\eta v_3',
            steps: [
              {
                id: 'd20t1-e3-s1',
                title: 'Epoch 3 Halves Remaining Loss to 0.04532',
                formulaRich: 'Propagate velocity $v_3 = 0.90 v_2 + g_2$ and step $x_3 = x_2 - 0.08 v_3$.',
                arithmeticRich:
                  'g₂ = [-0.0548, 0.0632, 0.3381, -0.1671, -0.2341]ᵀ | v₃ = 0.90 v₂ + g₂ = [-0.3613, 0.2510, 1.1024, -0.6684, -0.7848]ᵀ | x₃ = x₂ - 0.08 v₃ = [0.8729, -0.5465, 0.4061, -0.1761, 0.5391]ᵀ | Loss f(x₃) = 0.04532.',
                resultId: 'd20t1-res-e3',
                resultDisplay: 'f(x₃) = 0.04532',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Peak Heavy-Ball Settling (v₄ = 0.9 v₃ + g₃)',
            rewrittenFormulaLatex:
              'g_3 = \\frac{1}{4}X^T(Xx_3 + b - y), \\qquad v_4 = \\beta v_3 + g_3, \\qquad x_4 = x_3 - \\eta v_4',
            steps: [
              {
                id: 'd20t1-e4-s1',
                title: 'Epoch 4 Reaches 0.02518 (86.0% Total Loss Reduction!)',
                formulaRich: 'Notice gradient $g_3$ along $x_1$ reverses sign while inertia brakes cleanly.',
                arithmeticRich:
                  'g₃ = [0.0530, 0.0268, 0.2248, -0.0550, -0.1415]ᵀ | v₄ = 0.90 v₃ + g₃ = [-0.2722, 0.2526, 1.2169, -0.6565, -0.8478]ᵀ | x₄ = x₃ - 0.08 v₄ = [0.8947, -0.5667, 0.3088, -0.1235, 0.6070]ᵀ | Loss f(x₄) = 0.02518 (-86.0% from f₀ = 0.17919!).',
                resultId: 'd20t1-res-e4',
                resultDisplay: 'f(x₄) = 0.02518 (-86.0% Loss!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Accumulating Polyak velocity drives loss monotonically down across 4 Epochs ({{d20t1-res-e1|0.1417|Formula-Defined}} → {{d20t1-res-e2|0.0888|Formula-Defined}} → {{d20t1-res-e3|0.0453|Formula-Defined}} → {{d20t1-res-e4|0.0252|Formula-Defined}}), slashing MSE by 86% without increasing $\\eta$.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4, -0.6,  0.9,  1.2, -0.7],
    [-0.5,  1.8,  0.2, -1.1,  0.6],
    [ 0.7,  0.3, -1.6,  0.8,  1.5],
    [ 2.0, -0.8,  0.4,  1.3, -0.2]
], dtype=np.float64)
y = np.array([1.5, -0.9, 1.1, 1.9])
x = np.array([0.8, -0.5, 0.6, -0.3, 0.4])
b, beta, eta = 0.20, 0.90, 0.08
v = np.zeros(5)

loss = lambda w: float(0.125 * np.sum((X @ w + b - y)**2))
print(f"Initial Loss={loss(x):.5f}")
for ep in range(1, 5):
    g = (X.T @ (X @ x + b - y)) / 4.0
    v = beta * v + g
    x = x - eta * v
    print(f"Epoch {ep}: Loss={loss(x):.5f}, x={np.round(x, 4)}")`,
      pythonExpectedOutput: `Initial Loss=0.17919
Epoch 1: Loss=0.14167, x=[ 0.8168 -0.5097  0.5622 -0.2741  0.4274]
Epoch 2: Loss=0.08880, x=[ 0.844  -0.5264  0.4943 -0.2295  0.4763]
Epoch 3: Loss=0.04532, x=[ 0.8729 -0.5465  0.4061 -0.1761  0.5391]
Epoch 4: Loss=0.02518, x=[ 0.8947 -0.5667  0.3088 -0.1235  0.607 ]`,
      recap: [
        'Polyak Heavy-Ball integrates past gradients using $v_{t+1} = \\beta v_t + g_t$ to retain momentum.',
        'At $\\beta = 0.9$, persistent valley slopes compound rapidly instead of stalling on small step sizes.',
      ],
      traceEdges: [
        { from: 'd20t1-X-r0c0', to: 'd20t1-res-e1' },
        { from: 'd20t1-w1', to: 'd20t1-res-e1' },
        { from: 'd20t1-b', to: 'd20t1-res-e1' },
        { from: 'd20t1-y', to: 'd20t1-res-e1' },
        { from: 'd20t1-beta', to: 'd20t1-res-e1' },
        { from: 'd20t1-eta', to: 'd20t1-res-e1' },
        { from: 'd20t1-v0', to: 'd20t1-res-e1' },
        { from: 'd20t1-term-v', to: 'd20t1-res-e1' },
        { from: 'd20t1-term-x', to: 'd20t1-res-e2' },
        { from: 'd20t1-res-e1', to: 'd20t1-res-e2' },
        { from: 'd20t1-res-e2', to: 'd20t1-res-e3' },
        { from: 'd20t1-res-e3', to: 'd20t1-res-e4' },
      ],
    },
    {
      id: 'd20t2',
      dayNumber: 20,
      topicNumber: 2,
      title: "Continuous-Time Damped Harmonic Oscillator Physics (m x'' + γ x' + ∇f = 0)",
      subtitle: 'Discretizing Classical Lagrangian Mechanics Into Momentum & Viscous Energy Dissipation',
      definition:
        'Rewriting Polyak momentum in two-step displacement form $x_{t+1} - x_t = \\beta(x_t - x_{t-1}) - \\eta \\nabla f(x_t)$ and dividing by time-step squared $h^2 = \\eta$ yields Newton’s second law in a viscous medium: $m \\ddot{x} + \\gamma \\dot{x} + \\nabla f(x) = 0$, with effective particle mass $m = 1$, continuous time step $h = \\sqrt{\\eta}$, friction coefficient $\\gamma = (1 - \\beta)/\\sqrt{\\eta}$, kinetic energy $K = \\frac{1}{2}m\\|\\dot{x}\\|_2^2$, potential energy $U = f(x)$, and strict mechanical energy decay $\\frac{d}{dt}(K + U) = -\\gamma \\|\\dot{x}\\|_2^2 \\le 0$.',
      roleInML:
        'Provides Hamiltonian/Lyapunov stability guarantees for deep learning optimizers: viscous friction $\\gamma > 0$ guarantees total energy $(K + U)$ drains monotonically, ruling out perpetual oscillation while allowing kinetic energy to coast over tiny saddle bumps.',
      mathWorking: {
        mainFormulaLatex:
          'm \\ddot{x} + \\gamma \\dot{x} + \\nabla f(x) = 0, \\qquad h = \\sqrt{\\eta}, \\quad \\gamma = \\frac{1 - \\beta}{\\sqrt{\\eta}}, \\qquad \\frac{dE}{dt} = -\\gamma \\|\\dot{x}\\|_2^2',
        clickableTerms: [
          { id: 'd20t2-term-ode', latex: 'm\\ddot{x} + \\gamma\\dot{x} + \\nabla f(x) = 0', label: 'Damped Oscillator ODE' },
          { id: 'd20t2-term-dE', latex: '\\frac{dE}{dt} = -\\gamma \\|\\dot{x}\\|_2^2', label: 'Energy Dissipation Rate' },
        ],
        explanationSteps: [
          'Map discrete hyperparameters $(\\eta = 0.16, \\beta = 0.80)$ to physical time step $h = \\sqrt{\\eta} = 0.40$ and damping friction {{d20t2-term-ode|γ = (1−β)/h = 0.50|Formula-Defined}}.',
          'Compute potential energy $U_0 = f(x)$, kinetic energy $K = \\frac{1}{2}\\|\\dot{x}\\|_2^2$, and exact {{d20t2-term-dE|dissipative power dE/dt = −0.24384|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd20t2_heavy_ball_ode_3d',
        title: '3D Hamiltonian Energy Bowl: Potential Surface U(x) & Viscous Damping Spiral',
        caption:
          'Adjust friction β to shift between underdamped fast oscillations (β → 1) and overdamped sluggish viscous crawl (β → 0).',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Momentum β (Inverse Friction)', min: 0.2, max: 0.95, step: 0.05, defaultValue: 0.8 },
        ],
      },
      example: {
        scenarioTitle: 'Mapping Discrete Momentum State (x_t, v_t) to Physical Energy K + U & Dissipation dE/dt',
        problemStatement:
          'For MSE potential $U(x) = f(x) = \\frac{1}{8}\\|Xx + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.15, y = [1.3, -1.0, 0.9, 2.1]^T$) at state $x = [0.7, -0.4, 0.5, -0.6, 0.3]^T$ with incoming momentum buffer $v_{\\text{prev}} = [0.25, -0.15, 0.10, -0.20, 0.12]^T$, $\\beta = 0.80$, and $\\eta = 0.16$, compute physical ODE time step $h = \\sqrt{\\eta}$, friction $\\gamma$, physical velocity $\\dot{x} = -\\sqrt{\\eta} v_{\\text{next}}$, total mechanical energy $E = U + K$, and energy dissipation rate $\\frac{dE}{dt} = -\\gamma \\|\\dot{x}\\|_2^2$.',
        matrices: [
          {
            id: 'd20t2-mat-X',
            symbol: 'X',
            label: 'Harmonic Potential Landscape Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.5, -0.7, 0.6, 1.3, -0.4],
              [-0.5, 1.7, 0.5, -1.2, 0.8],
              [0.9, 0.2, -1.8, 0.7, 1.4],
              [2.2, -1.0, 0.3, 1.6, -0.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd20t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Physical Position x (5 distinct) + Potential Offset b',
            weights: [
              { id: 'd20t2-w1', symbol: 'x₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd20t2-w2', symbol: 'x₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd20t2-w3', symbol: 'x₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd20t2-w4', symbol: 'x₄', value: -0.6, tag: 'User-Defined' },
              { id: 'd20t2-w5', symbol: 'x₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd20t2-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Momentum {{d20t2-beta|β = 0.80|User-Defined}}; step {{d20t2-eta|η = 0.16|User-Defined}}; incoming buffer {{d20t2-vprev|v_prev = [0.25, -0.15, 0.10, -0.20, 0.12]ᵀ|User-Defined}}; targets {{d20t2-y|y = [1.3, -1.0, 0.9, 2.1]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd20t2-s1',
            title: 'Compute ODE Constants (h, γ), Potential Energy U & Physical Velocity ẋ',
            formulaRich: 'Find $h = \\sqrt{\\eta}$, friction $\\gamma = (1-\\beta)/h$, force $-\\nabla f(x)$, and $\\dot{x} = -h(\\beta v_{\\text{prev}} + g)$.',
            arithmeticRich:
              'h = √0.16 = 0.4000 | Friction γ = (1 - 0.80) / 0.40 = 0.5000 (Mass m = 1) | Potential U₀ = 0.125 ||Xx + 0.15 - y||₂² = 0.48473 | Gradient Force g = [-1.0388, 0.7963, 0.5345, -1.0680, -0.0557]ᵀ | v_next = 0.80 v_prev + g = [-0.8388, 0.6763, 0.6145, -1.2280, 0.0403]ᵀ | Physical Velocity ẋ = -0.40 v_next = [0.3355, -0.2705, -0.2458, 0.4912, -0.0161]ᵀ.',
            resultId: 'd20t2-res-vel',
            resultDisplay: 'γ = 0.50, U₀ = 0.48473, ||ẋ||² = 0.48768',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd20t2-s2',
            title: 'Compute Kinetic Energy K, Total Energy E & Friction Power Loss dE/dt',
            formulaRich: 'Evaluate $K = \\frac{1}{2}m\\|\\dot{x}\\|_2^2$, $E = U_0 + K$, and $\\frac{dE}{dt} = -\\gamma \\|\\dot{x}\\|_2^2$.',
            arithmeticRich:
              '||ẋ||₂² = 0.3355² + (-0.2705)² + (-0.2458)² + 0.4912² + (-0.0161)² = 0.48768 | Kinetic Energy K = 0.5(1.0)(0.48768) = 0.24384 | Total Mechanical Energy E = U₀ + K = 0.48473 + 0.24384 = 0.72857 | Energy Drain Rate dE/dt = -γ ||ẋ||₂² = -0.50 × 0.48768 = -0.24384 ≤ 0 (Lyapunov Descent!).',
            resultId: 'd20t2-res-energy',
            resultDisplay: 'E = 0.72857, dE/dt = -0.24384 < 0',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Discrete Heavy-Ball dynamics matches a unit-mass damped oscillator with {{d20t2-res-vel|friction γ = 0.50|Formula-Defined}}, draining total mechanical energy monotonically at rate {{d20t2-res-energy|dE/dt = -0.24384|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.5, -0.7,  0.6,  1.3, -0.4],
    [-0.5,  1.7,  0.5, -1.2,  0.8],
    [ 0.9,  0.2, -1.8,  0.7,  1.4],
    [ 2.2, -1.0,  0.3,  1.6, -0.1]
], dtype=np.float64)
y = np.array([1.3, -1.0, 0.9, 2.1])
x = np.array([0.7, -0.4, 0.5, -0.6, 0.3])
v_prev = np.array([0.25, -0.15, 0.10, -0.20, 0.12])
b, beta, eta = 0.15, 0.80, 0.16

h = np.sqrt(eta)
gamma = (1.0 - beta) / h
r = X @ x + b - y
U0 = float(0.125 * np.sum(r**2))
g = (X.T @ r) / 4.0
v_next = beta * v_prev + g
xdot = -h * v_next
K = float(0.5 * np.sum(xdot**2))
dEdt = -gamma * float(np.sum(xdot**2))
print(f"h={h:.4f}, gamma={gamma:.4f}, U0={U0:.5f}")
print(f"K={K:.5f}, Total E={U0+K:.5f}, dE/dt={dEdt:.5f}")`,
      pythonExpectedOutput: `h=0.4000, gamma=0.5000, U0=0.48473
K=0.24384, Total E=0.72857, dE/dt=-0.24384`,
      recap: [
        'Heavy-Ball momentum discretizes the second-order ODE $m\\ddot{x} + \\gamma \\dot{x} + \\nabla f(x) = 0$ with $h = \\sqrt{\\eta}$.',
        'Total mechanical energy $E = U + K$ decays strictly at rate $-\\gamma \\|\\dot{x}\\|_2^2$ toward rest at the minimum.',
      ],
      traceEdges: [
        { from: 'd20t2-X-r0c0', to: 'd20t2-res-vel' },
        { from: 'd20t2-w1', to: 'd20t2-res-vel' },
        { from: 'd20t2-b', to: 'd20t2-res-vel' },
        { from: 'd20t2-y', to: 'd20t2-res-vel' },
        { from: 'd20t2-beta', to: 'd20t2-res-vel' },
        { from: 'd20t2-eta', to: 'd20t2-res-vel' },
        { from: 'd20t2-vprev', to: 'd20t2-res-vel' },
        { from: 'd20t2-term-ode', to: 'd20t2-res-vel' },
        { from: 'd20t2-term-dE', to: 'd20t2-res-energy' },
        { from: 'd20t2-res-vel', to: 'd20t2-res-energy' },
      ],
    },
    {
      id: 'd20t3',
      dayNumber: 20,
      topicNumber: 3,
      title: 'Canceling Transverse Ravine Oscillations & 1/(1 − β) Velocity Boost',
      subtitle: 'Damping Alternating Canyon Wall Bounce While Amplifying Steady Longitudinal Descent',
      definition:
        'In narrow ill-conditioned optimization ravines, gradients oscillate wildly across the steep transverse wall ($g_\\perp^{(t)} = (-1)^t c$) while pointing consistently down the shallow valley floor ($g_\\parallel^{(t)} = s$). Feeding both into Polyak momentum $v_{t+1} = \\beta v_t + g_t$ algebraically cancels opposite-sign wall gradients while summing geometric series along the steady canyon axis up to steady-state boost factor $\\lim_{t\\to\\infty} \\frac{v_\\parallel^{(t)}}{s} = \\sum_{k=0}^\\infty \\beta^k = \\frac{1}{1 - \\beta}$.',
      roleInML:
        'Ill-conditioned Transformer MLP and ResNet batch-norm layers form deep narrow ravines; setting $\\beta = 0.85$–$0.90$ amplifies useful low-curvature progress by $6.67\\times$–$10\\times$ while smoothing high-frequency gradient zigzags.',
      mathWorking: {
        mainFormulaLatex:
          'v_{\\parallel,\\infty} = g_\\parallel \\sum_{k=0}^\\infty \\beta^k = \\frac{g_\\parallel}{1 - \\beta}, \\qquad v_{\\perp,\\text{osc}} \\approx \\frac{g_\\perp}{1 + \\beta} \\text{ (Alternating Cancellation)}',
        clickableTerms: [
          { id: 'd20t3-term-cancel', latex: 'g_\\perp \\text{ flips } (+,-,+,-)', label: 'Transverse Wall Cancellation' },
          { id: 'd20t3-term-boost', latex: '\\frac{1}{1 - \\beta} = 6.6667\\times', label: 'Longitudinal Velocity Boost' },
        ],
        explanationSteps: [
          'Extract steep wall gradient $g_1 = +2.1795$ and shallow valley gradient $g_2 = -0.0145$ from unique $4 \\times 5$ canyon matrix $X$.',
          'Contrast {{d20t3-term-cancel|alternating transverse cancellation|Formula-Defined}} across 4 bounces against {{d20t3-term-boost|geometric longitudinal buildup toward 6.6667×|Formula-Defined}} at $\\beta = 0.85$.',
        ],
      },
      visual: {
        kind: 'd20t3_ravine_cancel_3d',
        title: '3D Anisotropic Canyon: Vanilla GD Zigzag vs. Momentum Smooth Valley Boost',
        caption:
          'Adjust momentum β to suppress transverse canyon bounce while boosting longitudinal speed by 1 / (1 − β).',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Momentum β', min: 0.0, max: 0.92, step: 0.04, defaultValue: 0.85 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring Transverse Canyon Damping vs. Steady Valley 6.67× Amplification',
        problemStatement:
          'Given an anisotropic ravine $4 \\times 5$ matrix $X$ where column 1 captures steep canyon walls ($\\pm 2.5$) and column 2 captures a gentle valley floor ($\\pm 0.15$) with $w = [0.9, -0.6, 0.4, -0.3, 0.5]^T$, $b = 0.10$, $y = [1.2, -1.1, 1.3, -1.0]^T$, and $\\beta = 0.85$: compute the base gradient components $g_1, g_2$, track 4 steps under alternating steep wall flips $g_\\perp = \\pm g_1$ vs. steady valley slope $g_\\parallel = g_2$, and compute exact steady-state gain $\\frac{1}{1-\\beta}$.',
        matrices: [
          {
            id: 'd20t3-mat-X',
            symbol: 'X',
            label: 'Anisotropic Ravine Feature Matrix (4×5)',
            rowLabels: ['Wall +1', 'Wall −1', 'Wall +2', 'Wall −2'],
            colLabels: ['Steep f₁', 'Valley f₂', 'f₃', 'f₄', 'f₅'],
            values: [
              [2.5, -0.1, 0.4, 0.6, -0.2],
              [-2.4, 0.2, -0.3, -0.5, 0.3],
              [2.6, 0.15, -0.7, 0.5, 0.7],
              [-2.3, -0.15, 0.35, -0.4, 0.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd20t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Canyon Probe Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd20t3-w1', symbol: 'w₁', value: 0.9, tag: 'User-Defined' },
              { id: 'd20t3-w2', symbol: 'w₂', value: -0.6, tag: 'User-Defined' },
              { id: 'd20t3-w3', symbol: 'w₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd20t3-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd20t3-w5', symbol: 'w₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd20t3-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Momentum {{d20t3-beta|β = 0.85|User-Defined}}; targets {{d20t3-y|y = [1.2, -1.1, 1.3, -1.0]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd20t3-s1',
            title: 'Extract Steep Transverse Gradient g₁ vs. Shallow Valley Gradient g₂',
            formulaRich: 'Compute $g_0 = \\frac{1}{4} X^T (Xw + b - y)$ and theoretical steady boost $1 / (1 - \\beta)$.',
            arithmeticRich:
              'g₀ = [2.1795, -0.0145, -0.0431, 0.4543, 0.0335]ᵀ | Steep Transverse Wall Scale: |g₁| = 2.1795 | Shallow Valley Floor Scale: g₂ = -0.0145 (150× Flatter!) | Asymptotic Valley Boost: 1 / (1 - 0.85) = 1 / 0.15 = 6.6667×.',
            resultId: 'd20t3-res-grads',
            resultDisplay: 'g₁ = 2.1795 vs g₂ = -0.0145, Boost = 6.6667×',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd20t3-s2',
            title: 'Track 4 Steps of Wall Cancellation vs. Valley Velocity Amplification',
            formulaRich: 'Simulate $v_\\perp^{(t)} = 0.85 v_\\perp^{(t-1)} + (-1)^{t-1} g_1$ alongside $v_\\parallel^{(t)} = 0.85 v_\\parallel^{(t-1)} + g_2$.',
            arithmeticRich:
              'Step 1: g_⊥ = +2.1795 → v_⊥ = +2.1795; g_∥ = -0.0145 → v_∥ = -0.0145 (1.000×) | Step 2: g_⊥ = -2.1795 → v_⊥ = 0.85(2.1795) - 2.1795 = -0.3269 (-85% Wall Bounce!); v_∥ = -0.0268 (1.850×) | Step 3: g_⊥ = +2.1795 → v_⊥ = +1.9016; v_∥ = -0.0373 (2.573×) | Step 4: g_⊥ = -2.1795 → v_⊥ = -0.5631 (-74.2% Damped!); v_∥ = -0.0462 (3.187× → Limit 6.667×!).',
            resultId: 'd20t3-res-boost',
            resultDisplay: 'Wall −74.2% Damped; Valley ×3.19 → 6.67× Boost',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Opposite-sign ravine gradients cancel transverse bounce {{d20t3-res-boost|by 74.2% by Step 4|Formula-Defined}}, while aligned valley slopes build geometric momentum toward {{d20t3-res-grads|6.6667× boost|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.5, -0.10,  0.40,  0.60, -0.20],
    [-2.4,  0.20, -0.30, -0.50,  0.30],
    [ 2.6,  0.15, -0.70,  0.50,  0.70],
    [-2.3, -0.15,  0.35, -0.40,  0.10]
], dtype=np.float64)
y = np.array([1.2, -1.1, 1.3, -1.0])
w = np.array([0.9, -0.6, 0.4, -0.3, 0.5])
b, beta = 0.10, 0.85

g0 = (X.T @ (X @ w + b - y)) / 4.0
print(f"g_perp={g0[0]:.4f}, g_valley={g0[1]:.4f}, limit_boost={1/(1-beta):.4f}x")
vp, vs = 0.0, 0.0
for t in range(1, 5):
    gp = g0[0] if t % 2 == 1 else -g0[0]
    vp = beta * vp + gp
    vs = beta * vs + g0[1]
    print(f"Step {t}: vp={vp:+.4f}, vs={vs:+.4f} (boost {vs/g0[1]:.3f}x)")`,
      pythonExpectedOutput: `g_perp=2.1795, g_valley=-0.0145, limit_boost=6.6667x
Step 1: vp=+2.1795, vs=-0.0145 (boost 1.000x)
Step 2: vp=-0.3269, vs=-0.0268 (boost 1.850x)
Step 3: vp=+1.9016, vs=-0.0373 (boost 2.573x)
Step 4: vp=-0.5631, vs=-0.0462 (boost 3.187x)`,
      recap: [
        'Momentum suppresses alternating high-curvature oscillations across ravine walls.',
        'Consistent low-curvature descent directions accumulate toward asymptotic speed multiplier $\\frac{1}{1-\\beta}$.',
      ],
      traceEdges: [
        { from: 'd20t3-X-r0c0', to: 'd20t3-res-grads' },
        { from: 'd20t3-w1', to: 'd20t3-res-grads' },
        { from: 'd20t3-b', to: 'd20t3-res-grads' },
        { from: 'd20t3-y', to: 'd20t3-res-grads' },
        { from: 'd20t3-beta', to: 'd20t3-res-grads' },
        { from: 'd20t3-term-cancel', to: 'd20t3-res-boost' },
        { from: 'd20t3-term-boost', to: 'd20t3-res-grads' },
        { from: 'd20t3-res-grads', to: 'd20t3-res-boost' },
      ],
    },
    {
      id: 'd20t4',
      dayNumber: 20,
      topicNumber: 4,
      title: 'Condition Number Acceleration from O(κ) Iterations to O(√κ) Iterations',
      subtitle: 'Cutting Ill-Conditioned Convergence Complexity Quadratic-Root Deep Across 4 Epochs',
      definition:
        'For $\\mu$-strongly convex, $L$-smooth objectives with condition number $\\kappa = L / \\mu$, vanilla Gradient Descent contracts at rate $(1 - 1/\\kappa)$, requiring $T_{\\text{GD}} = O(\\kappa \\log(1/\\varepsilon))$ iterations. Polyak Heavy-Ball breaks this bottleneck via complex-conjugate root placement of its $2\\times 2$ companion matrix, improving contraction from $1 - \\frac{1}{\\kappa}$ to $\\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1} \\approx 1 - \\frac{2}{\\sqrt{\\kappa}}$—reducing total iteration complexity quadratically to $T_{\\text{HB}} = O(\\sqrt{\\kappa} \\log(1/\\varepsilon))$.',
      roleInML:
        'When pretraining Transformers on ill-conditioned feature spectra ($\\kappa \\approx 10^4$), momentum cuts required first-order optimization sweeps from $O(10^4)$ steps down toward $O(10^2)$ steps.',
      mathWorking: {
        mainFormulaLatex:
          'T_{\\text{GD}} = O\\!\\left(\\kappa \\log \\frac{1}{\\varepsilon}\\right) \\quad \\longrightarrow \\quad T_{\\text{HB}} = O\\!\\left(\\sqrt{\\kappa} \\log \\frac{1}{\\varepsilon}\\right), \\qquad \\beta_{\\text{opt}} = \\left(\\frac{\\sqrt{\\kappa}-1}{\\sqrt{\\kappa}+1}\\right)^2',
        clickableTerms: [
          { id: 'd20t4-term-gd', latex: 'T_{\\text{GD}} = \\kappa \\ln(1/\\varepsilon)', label: 'Linear Condition Complexity' },
          { id: 'd20t4-term-hb', latex: 'T_{\\text{HB}} = \\sqrt{\\kappa} \\ln(1/\\varepsilon)', label: 'Square-Root Acceleration' },
        ],
        explanationSteps: [
          'Measure condition number $\\kappa = 27.4129$ ($\\sqrt{\\kappa} = 5.2357$) to compare {{d20t4-term-gd|GD 252.5 steps|Formula-Defined}} against {{d20t4-term-hb|Momentum 48.2 steps|Formula-Defined}} to reach $\\varepsilon = 10^{-4}$.',
          'Track actual 6-parameter optimality gaps $f(\\theta) - f^*$ across 4 Epochs comparing GD ($\\eta = 1/L$) vs. Heavy-Ball ($\\eta = 0.20, \\beta = 0.50$).',
        ],
      },
      visual: {
        kind: 'd20t4_kappa_sqrt_3d',
        title: '3D Iteration Complexity Surface: Linear O(κ) GD Wall vs. Square-Root O(√κ) Momentum Plane',
        caption:
          'Slide condition number κ upward to observe GD iteration requirements skyrocket linearly while Heavy-Ball grows only as √κ.',
        is3D: true,
        controls: [
          { id: 'kappa', label: 'Condition Number κ', min: 4, max: 64, step: 4, defaultValue: 27.4 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Head-to-Head Gap Contraction on Ill-Conditioned κ = 27.41 Basin',
        problemStatement:
          'Optimize strongly convex 6-parameter Ridge objective $f(\\theta) = \\frac{1}{8}\\|Xw + b - y\\|_2^2 + \\frac{\\mu}{2}(\\|w\\|_2^2 + b^2)$ on unique $4 \\times 5$ matrix $X$ ($\\mu = 0.30, y = [1.4, -1.2, 0.8, 2.3]^T$, global minimum $f^* = 0.05757$, Hessian peak $L = 8.2239, \\kappa = 27.4129, \\sqrt{\\kappa} = 5.2357$). Starting from $w_0 = [0.9, -0.7, 0.5, -0.4, 0.3]^T, b_0 = 0.20$ (initial gap $G_0 = 0.54311$), run 4 Epochs contrasting Vanilla GD ($\\eta_{\\text{GD}} = 1/L = 0.12160$) against Heavy-Ball ($\\eta_{\\text{HB}} = 0.20, \\beta = 0.50$).',
        matrices: [
          {
            id: 'd20t4-mat-X',
            symbol: 'X',
            label: 'Ill-Conditioned Ridge Design Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [2.8, -0.5, 0.7, 1.4, -0.6],
              [-0.9, 2.4, 0.3, -1.5, 0.8],
              [1.1, 0.4, -1.9, 0.6, 1.7],
              [3.1, -1.2, 0.2, 1.8, -0.4],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd20t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: '6-Parameter Ridge Weights (5 distinct) + Bias b',
            weights: [
              { id: 'd20t4-w1', symbol: 'w₁', value: 0.9, tag: 'User-Defined' },
              { id: 'd20t4-w2', symbol: 'w₂', value: -0.7, tag: 'User-Defined' },
              { id: 'd20t4-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd20t4-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd20t4-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd20t4-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Condition number {{d20t4-kap|κ = 27.4129 (√κ = 5.2357)|Formula-Defined}}; GD step {{d20t4-etagd|η_GD = 0.12160|Formula-Defined}}; HB step {{d20t4-etahb|η_HB = 0.20, β = 0.50|User-Defined}}; Ridge {{d20t4-mu|μ = 0.30|User-Defined}}; optimum {{d20t4-fstar|f* = 0.05757|Formula-Defined}}; targets {{d20t4-y|y = [1.4, -1.2, 0.8, 2.3]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Iteration Complexity Baseline & Initial Velocity Build',
            rewrittenFormulaLatex:
              'g_\\theta^{(0)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(0)} + \\mu \\theta^{(0)}, \\qquad v^{(1)} = \\beta v^{(0)} + g_\\theta^{(0)}, \\qquad \\theta_{\\text{HB}}^{(1)} = \\theta^{(0)} - \\eta_{\\text{HB}} v^{(1)}',
            steps: [
              {
                id: 'd20t4-e1-s1',
                title: 'Epoch 1: GD Gap = 0.24394 vs. Heavy-Ball Builds Inertia (0.30805)',
                formulaRich: 'Contrast step complexity $T_{\\text{GD}}(\\varepsilon=10^{-4}) \\approx 252.5$ vs. $T_{\\text{HB}} \\approx 48.2$ (5.2× faster) and run Step 1.',
                arithmeticRich:
                  'T_GD(10⁻⁴) = 27.4129 × ln(10⁴) = 252.5 Iters vs. T_HB = 5.2357 × ln(10⁴) = 48.2 Iters! | Initial Gap G₀ = 0.54311 | GD Step (η=0.12160): Gap_GD = 0.24394 | HB Step (v⁽¹⁾=g⁽⁰⁾): θ_HB⁽¹⁾ = [0.5712, -0.5552, 0.3647, -0.5271, 0.3886, 0.1180]ᵀ → Gap_HB = 0.30805.',
                resultId: 'd20t4-res-e1',
                resultDisplay: 'Gap_GD = 0.24394 vs Gap_HB = 0.30805',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Heavy-Ball Overtakes GD via Valley Momentum',
            rewrittenFormulaLatex:
              'g_\\theta^{(1)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(1)} + \\mu \\theta^{(1)}, \\qquad v^{(2)} = 0.50 v^{(1)} + g_\\theta^{(1)}, \\qquad \\theta_{\\text{HB}}^{(2)} = \\theta_{\\text{HB}}^{(1)} - 0.20 v^{(2)}',
            steps: [
              {
                id: 'd20t4-e2-s1',
                title: 'Epoch 2: Heavy-Ball Gap Drops to 0.17593, Beating GD (0.20150)',
                formulaRich: 'Propagate both trajectories cleanly for Step 2.',
                arithmeticRich:
                  'GD Gap_GD = 0.20150 (Slow crawl along λ_min = 0.30) | Heavy-Ball θ_HB⁽²⁾ = [0.5748, -0.5685, 0.2176, -0.4108, 0.4163, 0.1119]ᵀ → Gap_HB = 0.17593 < 0.20150 ✓.',
                resultId: 'd20t4-res-e2',
                resultDisplay: 'Gap_HB = 0.17593 < Gap_GD = 0.20150',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Widening O(√κ) Lead Along Shallow Eigenmodes',
            rewrittenFormulaLatex:
              'g_\\theta^{(2)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(2)} + \\mu \\theta^{(2)}, \\qquad v^{(3)} = 0.50 v^{(2)} + g_\\theta^{(2)}, \\qquad \\theta_{\\text{HB}}^{(3)} = \\theta_{\\text{HB}}^{(2)} - 0.20 v^{(3)}',
            steps: [
              {
                id: 'd20t4-e3-s1',
                title: 'Epoch 3: Heavy-Ball Gap Shrinks to 0.13537 vs. GD 0.17168',
                formulaRich: 'Continue Step 3 along the flat ravine modes.',
                arithmeticRich:
                  'GD Gap_GD = 0.17168 | Heavy-Ball θ_HB⁽³⁾ = [0.6754, -0.6265, 0.1101, -0.2301, 0.3936, 0.1243]ᵀ → Gap_HB = 0.13537 (21.1% Lower Gap than GD!).',
                resultId: 'd20t4-res-e3',
                resultDisplay: 'Gap_HB = 0.13537 vs Gap_GD = 0.17168',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Final 4-Epoch Gap Comparison (HB Cuts GD Remaining Error Nearly in Half)',
            rewrittenFormulaLatex:
              'g_\\theta^{(3)} = \\frac{1}{4} X_{\\text{aug}}^T r^{(3)} + \\mu \\theta^{(3)}, \\qquad v^{(4)} = 0.50 v^{(3)} + g_\\theta^{(3)}, \\qquad \\theta_{\\text{HB}}^{(4)} = \\theta_{\\text{HB}}^{(3)} - 0.20 v^{(4)}',
            steps: [
              {
                id: 'd20t4-e4-s1',
                title: 'Epoch 4: Heavy-Ball Gap Hits 0.08433 vs. GD Stalled at 0.14973!',
                formulaRich: 'Measure final suboptimality gap after 4 steps.',
                arithmeticRich:
                  'GD Gap_GD = 0.14973 (72.4% Total Drop) | Heavy-Ball θ_HB⁽⁴⁾ = [0.5920, -0.5910, 0.0475, -0.1793, 0.3665, 0.0925]ᵀ → Gap_HB = 0.08433 (84.5% Gap Eliminated — Nearly 2× Tighter Than GD in Just 4 Epochs!).',
                resultId: 'd20t4-res-e4',
                resultDisplay: 'Gap_HB = 0.08433 vs Gap_GD = 0.14973',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Momentum cuts asymptotic complexity from {{d20t4-term-gd|O(κ) = 252.5|Formula-Defined}} to {{d20t4-term-hb|O(√κ) = 48.2|Formula-Defined}} steps, pulling ahead across 4 Epochs ({{d20t4-res-e2|0.1759|Formula-Defined}} → {{d20t4-res-e3|0.1354|Formula-Defined}} → {{d20t4-res-e4|0.08433 vs GD 0.14973|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 2.8, -0.5,  0.7,  1.4, -0.6],
    [-0.9,  2.4,  0.3, -1.5,  0.8],
    [ 1.1,  0.4, -1.9,  0.6,  1.7],
    [ 3.1, -1.2,  0.2,  1.8, -0.4]
], dtype=np.float64)
y = np.array([1.4, -1.2, 0.8, 2.3])
mu = 0.30
Xaug = np.column_stack([X, np.ones(4)])
H = (Xaug.T @ Xaug) / 4.0 + mu * np.eye(6)
eigs = np.linalg.eigvalsh(H)
L, kappa = float(eigs[-1]), float(eigs[-1] / eigs[0])
th_star = np.linalg.solve(H, (Xaug.T @ y) / 4.0)
obj = lambda th: float(0.125*np.sum((Xaug@th-y)**2) + 0.5*mu*np.sum(th**2))
fstar = obj(th_star)

th_gd = np.array([0.9, -0.7, 0.5, -0.4, 0.3, 0.2])
th_hb, v_hb = th_gd.copy(), np.zeros(6)
eta_gd, eta_hb, beta = 1.0 / L, 0.20, 0.50
print(f"L={L:.4f}, kappa={kappa:.4f}, sqrt(kappa)={np.sqrt(kappa):.4f}, f*={fstar:.5f}")
for ep in range(1, 5):
    g_gd = (Xaug.T @ (Xaug @ th_gd - y)) / 4.0 + mu * th_gd
    th_gd = th_gd - eta_gd * g_gd
    g_hb = (Xaug.T @ (Xaug @ th_hb - y)) / 4.0 + mu * th_hb
    v_hb = beta * v_hb + g_hb
    th_hb = th_hb - eta_hb * v_hb
    print(f"Epoch {ep}: Gap_GD={obj(th_gd)-fstar:.5f} | Gap_HB={obj(th_hb)-fstar:.5f}")`,
      pythonExpectedOutput: `L=8.2239, kappa=27.4129, sqrt(kappa)=5.2357, f*=0.05757
Epoch 1: Gap_GD=0.24394 | Gap_HB=0.30805
Epoch 2: Gap_GD=0.20150 | Gap_HB=0.17593
Epoch 3: Gap_GD=0.17168 | Gap_HB=0.13537
Epoch 4: Gap_GD=0.14973 | Gap_HB=0.08433`,
      recap: [
        'Heavy-Ball momentum reduces worst-case strongly convex complexity from $O(\\kappa)$ to $O(\\sqrt{\\kappa})$ iterations.',
        'Accumulated inertia accelerates traversal along low-curvature directions while vanilla GD crawls at rate $(1 - 1/\\kappa)$.',
      ],
      traceEdges: [
        { from: 'd20t4-X-r0c0', to: 'd20t4-res-e1' },
        { from: 'd20t4-w1', to: 'd20t4-res-e1' },
        { from: 'd20t4-b', to: 'd20t4-res-e1' },
        { from: 'd20t4-y', to: 'd20t4-res-e1' },
        { from: 'd20t4-mu', to: 'd20t4-res-e1' },
        { from: 'd20t4-kap', to: 'd20t4-res-e1' },
        { from: 'd20t4-etagd', to: 'd20t4-res-e1' },
        { from: 'd20t4-etahb', to: 'd20t4-res-e1' },
        { from: 'd20t4-fstar', to: 'd20t4-res-e1' },
        { from: 'd20t4-term-gd', to: 'd20t4-res-e1' },
        { from: 'd20t4-term-hb', to: 'd20t4-res-e1' },
        { from: 'd20t4-res-e1', to: 'd20t4-res-e2' },
        { from: 'd20t4-res-e2', to: 'd20t4-res-e3' },
        { from: 'd20t4-res-e3', to: 'd20t4-res-e4' },
      ],
    },
  ],
};
