import type { DayModule } from '../types/notes';

export const day21Module: DayModule = {
  dayNumber: 21,
  title: 'Nesterov Accelerated Gradient (NAG) Lookahead',
  shortLabel: 'Nesterov Lookahead (NAG)',
  mlApplication: 'Optimal First-Order Acceleration & NAdam Optimizer',
  topics: [
    {
      id: 'd21t1',
      dayNumber: 21,
      topicNumber: 1,
      title: 'Blind Overshooting Flaw in Standard Polyak Momentum',
      subtitle: 'Why Evaluating Gradient at Current x_t Misses Rising Valley Walls Beyond Minimum',
      definition:
        'Writing Polyak momentum in displacement velocity form $v_t^{\\text{disp}} = x_t - x_{t-1}$ gives $x_{t+1}^{\\text{Polyak}} = x_t + \\beta v_t^{\\text{disp}} - \\eta \\nabla f(x_t)$. When $x_t$ sits near the valley bottom carrying huge forward momentum $\\beta v_t^{\\text{disp}}$, $\\nabla f(x_t)$ is still tiny or negative-aligned—so Polyak blindly fires full inertia straight up the opposite canyon wall, spiking the loss upward instead of braking ahead of the cliff.',
      roleInML:
        'High-momentum Vision & RL optimizers near curved loss minima frequently oscillate or overshoot loss floors unless lookahead curvature correction anticipates the approaching upward slope.',
      mathWorking: {
        mainFormulaLatex:
          'x_{t+1}^{\\text{Polyak}} = \\underbrace{x_t + \\beta v_t}_{y_t \\text{ (Blind Inertia)}} - \\eta \\nabla f(x_t) \\quad \\text{vs.} \\quad x_{t+1}^{\\text{NAG}} = y_t - \\eta \\nabla f(y_t)',
        clickableTerms: [
          { id: 'd21t1-term-blind', latex: '\\nabla f(x_t) \\approx 0', label: 'Blind Pre-Jump Gradient' },
          { id: 'd21t1-term-nag', latex: '\\nabla f(y_t) \\text{ (Wall Slope)}', label: 'Lookahead Brake Gradient' },
        ],
        explanationSteps: [
          'Evaluate tiny gradient {{d21t1-term-blind|∇f(x_t) near minimum|Formula-Defined}} where loss $f(x_t) = 0.03969$, then let blind Polyak momentum fire to $x_{\\text{Polyak}}$ ($12\\times$ loss spike!).',
          'Re-evaluate gradient at lookahead {{d21t1-term-nag|y_t = x_t + β v_t|Formula-Defined}} to detect the 1.4527 upward wall slope and slash overshoot error by **74.4%**.',
        ],
      },
      visual: {
        kind: 'd21t1_overshoot_3d',
        title: '3D Canyon Overshoot: Blind Polyak Spiking Up Far Wall vs. Nesterov Lookahead Stop',
        caption:
          'Increase incoming momentum β v_t near the basin floor to watch blind Polyak climb the opposite wall while NAG brakes early.',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Incoming Momentum β', min: 0.3, max: 0.95, step: 0.05, defaultValue: 0.9 },
        ],
      },
      example: {
        scenarioTitle: 'Measuring Polyak 12× Loss Spike vs. Nesterov Lookahead Braking Near Minimum',
        problemStatement:
          'At near-optimal weights $x_t = [0.42, -0.18, 0.25, -0.12, 0.15]^T$ ($b = 0.15, y = [0.55, -0.25, 0.45, 0.85]^T$) on unique $4 \\times 5$ matrix $X$, initial loss is small ($f(x_t) = 0.03969$) while incoming displacement velocity is large: $v_t = [0.65, -0.45, 0.40, -0.30, 0.25]^T$. With $\\beta = 0.90$ and $\\eta = 0.18$, contrast Blind Polyak $x_t + \\beta v_t - \\eta \\nabla f(x_t)$ against Nesterov Lookahead $y_t - \\eta \\nabla f(y_t)$.',
        matrices: [
          {
            id: 'd21t1-mat-X',
            symbol: 'X',
            label: 'Canyon Overshoot Test Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.7, -0.4, 0.8, 1.5, -0.6],
              [-0.7, 2.0, 0.3, -1.3, 0.9],
              [0.5, 0.2, -1.4, 1.1, 1.6],
              [2.3, -0.9, 0.1, 1.2, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd21t1-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Near-Minimum Weights x_t (5 distinct) + Bias b',
            weights: [
              { id: 'd21t1-w1', symbol: 'x₁', value: 0.42, tag: 'User-Defined' },
              { id: 'd21t1-w2', symbol: 'x₂', value: -0.18, tag: 'User-Defined' },
              { id: 'd21t1-w3', symbol: 'x₃', value: 0.25, tag: 'User-Defined' },
              { id: 'd21t1-w4', symbol: 'x₄', value: -0.12, tag: 'User-Defined' },
              { id: 'd21t1-w5', symbol: 'x₅', value: 0.15, tag: 'User-Defined' },
            ],
            bias: { id: 'd21t1-b', symbol: 'b', value: 0.15, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Incoming displacement velocity {{d21t1-vt|v_t = [0.65, -0.45, 0.40, -0.30, 0.25]ᵀ|User-Defined}}; momentum {{d21t1-beta|β = 0.90|User-Defined}}; step {{d21t1-eta|η = 0.18|User-Defined}}; targets {{d21t1-y|y = [0.55, -0.25, 0.45, 0.85]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd21t1-s1',
            title: 'Compute Blind Polyak Step & 12× Loss Spike (0.03969 → 0.47524)',
            formulaRich: 'Evaluate $g(x_t)$ at $x_t$ and compute $x_{\\text{Polyak}} = x_t + 0.90 v_t - 0.18 g(x_t)$.',
            arithmeticRich:
              'f(x_t) = 0.03969 | Blind Gradient g(x_t) = [0.2205, -0.0534, 0.2070, 0.0601, -0.1892]ᵀ (Small!) | x_Polyak = [0.9653, -0.5754, 0.5727, -0.4008, 0.4091]ᵀ | Resultant Loss f(x_Polyak) = 0.47524 (12.0× Catastrophic Wall Overshoot Spike!).',
            resultId: 'd21t1-res-poly',
            resultDisplay: 'f(x_Polyak) = 0.47524 (12× Spike!)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd21t1-s2',
            title: 'Evaluate Lookahead y_t = x_t + β v_t & Brake Overshoot by 74.4%',
            formulaRich: 'Jump ahead to $y_t = x_t + 0.90 v_t$, read the rising wall slope $g(y_t)$, and brake: $x_{\\text{NAG}} = y_t - 0.18 g(y_t)$.',
            arithmeticRich:
              'y_t = x_t + 0.90 v_t = [1.0050, -0.5850, 0.6100, -0.3900, 0.3750]ᵀ | Wall Lookahead Gradient g(y_t) = [1.4527, -0.7391, 0.4602, 0.9239, -0.6438]ᵀ (6.6× Stronger Opposite Slope!) | x_NAG = y_t - 0.18 g(y_t) = [0.7435, -0.4520, 0.5272, -0.5563, 0.4909]ᵀ | f(x_NAG) = 0.12149 (-74.4% Less Overshoot vs Polyak 0.47524!).',
            resultId: 'd21t1-res-nag',
            resultDisplay: 'f(x_NAG) = 0.12149 (-74.4% Less Overshoot!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Blind Polyak misses the rising slope and spikes loss {{d21t1-res-poly|0.0397 → 0.4752 (12×)|Formula-Defined}}, whereas Nesterov lookahead senses the cliff at $y_t$ and slashes overshoot to {{d21t1-res-nag|0.1215 (-74.4%)|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.7, -0.4,  0.8,  1.5, -0.6],
    [-0.7,  2.0,  0.3, -1.3,  0.9],
    [ 0.5,  0.2, -1.4,  1.1,  1.6],
    [ 2.3, -0.9,  0.1,  1.2, -0.3]
], dtype=np.float64)
y = np.array([0.55, -0.25, 0.45, 0.85])
x = np.array([0.42, -0.18, 0.25, -0.12, 0.15])
v = np.array([0.65, -0.45, 0.40, -0.30, 0.25])
b, beta, eta = 0.15, 0.90, 0.18

f = lambda w: float(0.125 * np.sum((X @ w + b - y)**2))
g = lambda w: (X.T @ (X @ w + b - y)) / 4.0

x_polyak = x + beta * v - eta * g(x)
y_look = x + beta * v
x_nag = y_look - eta * g(y_look)
print(f"Start L={f(x):.5f}, Polyak L={f(x_polyak):.5f}, NAG L={f(x_nag):.5f}")`,
      pythonExpectedOutput: `Start L=0.03969, Polyak L=0.47524, NAG L=0.12149`,
      recap: [
        'Polyak evaluates $\\nabla f(x_t)$ before moving, risking large overshoots past curved minima.',
        'Looking ahead to $y_t = x_t + \\beta v_t$ exposes upcoming steep walls early enough to brake.',
      ],
      traceEdges: [
        { from: 'd21t1-X-r0c0', to: 'd21t1-res-poly' },
        { from: 'd21t1-w1', to: 'd21t1-res-poly' },
        { from: 'd21t1-b', to: 'd21t1-res-poly' },
        { from: 'd21t1-y', to: 'd21t1-res-poly' },
        { from: 'd21t1-vt', to: 'd21t1-res-poly' },
        { from: 'd21t1-beta', to: 'd21t1-res-poly' },
        { from: 'd21t1-eta', to: 'd21t1-res-poly' },
        { from: 'd21t1-term-blind', to: 'd21t1-res-poly' },
        { from: 'd21t1-term-nag', to: 'd21t1-res-nag' },
        { from: 'd21t1-res-poly', to: 'd21t1-res-nag' },
      ],
    },
    {
      id: 'd21t2',
      dayNumber: 21,
      topicNumber: 2,
      title: 'Nesterov Lookahead Evaluation Point (y_t = x_t + βv_t) & Smart Braking',
      subtitle: 'Implicit Hessian Curvature Damping From Gradient Difference β(∇f(y_t) − ∇f(x_t))',
      definition:
        'Nesterov Accelerated Gradient updates displacement velocity $v_{t+1} = \\beta v_t - \\eta \\nabla f(x_t + \\beta v_t)$ and steps $x_{t+1} = x_t + v_{t+1}$. First-order Taylor expansion of the lookahead gradient reveals $\\nabla f(x_t + \\beta v_t) \\approx \\nabla f(x_t) + \\beta \\nabla^2 f(x_t) v_t$: Nesterov injects an automatic **Hessian curvature brake** $\\beta(\\nabla f(y_t) - \\nabla f(x_t)) \\approx \\beta \\nabla^2 f(x_t) v_t$ proportional to how fast curvature turns against velocity—without ever computing a Hessian matrix!',
      roleInML:
        'PyTorch exposes this exact lookahead via `torch.optim.SGD(..., momentum=0.85, nesterov=True)`, delivering sharper curved cornering in CNNs and vision backbones at identical $O(d)$ gradient cost.',
      mathWorking: {
        mainFormulaLatex:
          'y_t = x_t + \\beta v_t, \\qquad v_{t+1} = \\beta v_t - \\eta \\nabla f(y_t), \\qquad \\Delta_{\\text{brake}} = \\beta\\!\\left(\\nabla f(y_t) - \\nabla f(x_t)\\right) \\approx \\beta H v_t',
        clickableTerms: [
          { id: 'd21t2-term-yt', latex: 'y_t = x_t + \\beta v_t', label: 'Lookahead Evaluation Point' },
          { id: 'd21t2-term-brake', latex: '\\beta(\\nabla f(y_t) - \\nabla f(x_t))', label: 'Implicit Curvature Brake' },
        ],
        explanationSteps: [
          'Compute lookahead coordinate {{d21t2-term-yt|y_t = x_t + 0.85 v_t|Formula-Defined}} and evaluate gradient $\\nabla f(y_t)$ along the trajectory.',
          'Quantify the {{d21t2-term-brake|implicit Hessian brake vector||Δ_brake|| = 0.3786|Formula-Defined}} and complete damped step $x_{t+1} = x_t + v_{t+1}$.',
        ],
      },
      visual: {
        kind: 'd21t2_lookahead_brake_3d',
        title: '3D Lookahead Probe Vector Geometry: x_t → y_t → Smart Brake Resultant x_{t+1}',
        caption:
          'Slide momentum β to extend the dashed lookahead jump y_t = x_t + β v_t and enlarge the curvature braking correction.',
        is3D: true,
        controls: [
          { id: 'beta', label: 'Lookahead β', min: 0.2, max: 0.95, step: 0.05, defaultValue: 0.85 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Nesterov Lookahead Gradient, Implicit Hessian Brake Vector & Smart Step',
        problemStatement:
          'On unique $4 \\times 5$ matrix $X$ ($b = 0.20, y = [1.3, -0.9, 1.0, 1.7]^T$) at weights $x_t = [0.6, -0.3, 0.4, -0.2, 0.5]^T$ with incoming velocity $v_t = [0.24, -0.16, 0.12, -0.18, 0.08]^T$, $\\beta = 0.85$, and $\\eta = 0.14$: compute lookahead point $y_t = x_t + \\beta v_t$, lookahead gradient $\\nabla f(y_t)$, implicit curvature brake $\\Delta_{\\text{brake}} = \\beta(\\nabla f(y_t) - \\nabla f(x_t))$, and updated weights $x_{t+1} = x_t + v_{t+1}$.',
        matrices: [
          {
            id: 'd21t2-mat-X',
            symbol: 'X',
            label: 'NAG Curvature Braking Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.6, -0.5, 0.7, 1.4, -0.8],
              [-0.6, 1.9, 0.2, -1.1, 0.5],
              [0.8, 0.3, -1.7, 0.9, 1.5],
              [2.1, -1.0, 0.4, 1.3, -0.2],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd21t2-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Current Weights x_t (5 distinct) + Bias b',
            weights: [
              { id: 'd21t2-w1', symbol: 'x₁', value: 0.6, tag: 'User-Defined' },
              { id: 'd21t2-w2', symbol: 'x₂', value: -0.3, tag: 'User-Defined' },
              { id: 'd21t2-w3', symbol: 'x₃', value: 0.4, tag: 'User-Defined' },
              { id: 'd21t2-w4', symbol: 'x₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd21t2-w5', symbol: 'x₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd21t2-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Displacement velocity {{d21t2-vt|v_t = [0.24, -0.16, 0.12, -0.18, 0.08]ᵀ|User-Defined}}; momentum {{d21t2-beta|β = 0.85|User-Defined}}; step {{d21t2-eta|η = 0.14|User-Defined}}; targets {{d21t2-y|y = [1.3, -0.9, 1.0, 1.7]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd21t2-s1',
            title: 'Evaluate Lookahead Point y_t = x_t + β v_t & Lookahead Gradient ∇f(y_t)',
            formulaRich: 'Project forward along inertia $y_t = x_t + 0.85 v_t$ and compute $\\nabla f(y_t) = \\frac{1}{4} X^T (X y_t + b - y)$.',
            arithmeticRich:
              'Initial Loss f(x_t) = 0.12006 | y_t = x_t + 0.85 v_t = [0.8040, -0.4360, 0.5020, -0.3530, 0.5680]ᵀ | Lookahead Residual r(y_t) = X y_t + 0.20 - y = [0.0082, 0.1268, 0.2738, -0.2283]ᵀ | ∇f(y_t) = [-0.1501, 0.1823, 0.2775, -0.2764, -0.1313]ᵀ.',
            resultId: 'd21t2-res-look',
            resultDisplay: 'y_t = [0.804, -0.436, 0.502, -0.353, 0.568]ᵀ',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd21t2-s2',
            title: 'Extract Implicit Curvature Brake Δ_brake & Execute Smart Step x_{t+1}',
            formulaRich: 'Compute $\\Delta_{\\text{brake}} = 0.85(\\nabla f(y_t) - \\nabla f(x_t))$, velocity $v_{t+1} = 0.85 v_t - 0.14 \\nabla f(y_t)$, and $x_{t+1} = x_t + v_{t+1}$.',
            arithmeticRich:
              '∇f(x_t) = [-0.4415, 0.3868, 0.1748, -0.4970, -0.0200]ᵀ | Implicit Hessian Brake Δ_brake = [0.2477, -0.1738, 0.0873, 0.1875, -0.0946]ᵀ (||Δ_brake||₂ = 0.3786, Free Second-Order Damping!) | v_{t+1} = [0.2250, -0.1615, 0.0632, -0.1143, 0.0864]ᵀ | x_{t+1} = [0.8250, -0.4615, 0.4632, -0.3143, 0.5864]ᵀ | Loss drops cleanly: 0.12006 → 0.07178 (-40.2%!).',
            resultId: 'd21t2-res-step',
            resultDisplay: '||Brake|| = 0.3786 ⇒ f(x_{t+1}) = 0.07178 (-40.2%)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Evaluating at lookahead {{d21t2-res-look|y_t = x_t + β v_t|Formula-Defined}} generates an automatic $O(d)$ curvature brake {{d21t2-res-step|||Brake|| = 0.3786, f = 0.07178|Formula-Defined}} without ever forming the Hessian.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.6, -0.5,  0.7,  1.4, -0.8],
    [-0.6,  1.9,  0.2, -1.1,  0.5],
    [ 0.8,  0.3, -1.7,  0.9,  1.5],
    [ 2.1, -1.0,  0.4,  1.3, -0.2]
], dtype=np.float64)
y = np.array([1.3, -0.9, 1.0, 1.7])
x = np.array([0.6, -0.3, 0.4, -0.2, 0.5])
v = np.array([0.24, -0.16, 0.12, -0.18, 0.08])
b, beta, eta = 0.20, 0.85, 0.14

f = lambda w: float(0.125 * np.sum((X @ w + b - y)**2))
g = lambda w: (X.T @ (X @ w + b - y)) / 4.0

gx = g(x)
y_look = x + beta * v
gy = g(y_look)
brake = beta * (gy - gx)
v_next = beta * v - eta * gy
x_next = x + v_next
print("y_look:", np.round(y_look, 4))
print("||brake||:", round(float(np.linalg.norm(brake)), 4))
print(f"Loss: {f(x):.5f} -> {f(x_next):.5f}")`,
      pythonExpectedOutput: `y_look: [ 0.804 -0.436  0.502 -0.353  0.568]
||brake||: 0.3786
Loss: 0.12006 -> 0.07178`,
      recap: [
        'Nesterov evaluates the gradient at lookahead $y_t = x_t + \\beta v_t$ before finalizing the step.',
        'By Taylor expansion, $\\beta(\\nabla f(y_t) - \\nabla f(x_t)) \\approx \\beta \\nabla^2 f(x_t) v_t$ acts as free second-order curvature braking.',
      ],
      traceEdges: [
        { from: 'd21t2-X-r0c0', to: 'd21t2-res-look' },
        { from: 'd21t2-w1', to: 'd21t2-res-look' },
        { from: 'd21t2-b', to: 'd21t2-res-look' },
        { from: 'd21t2-y', to: 'd21t2-res-look' },
        { from: 'd21t2-vt', to: 'd21t2-res-look' },
        { from: 'd21t2-beta', to: 'd21t2-res-look' },
        { from: 'd21t2-eta', to: 'd21t2-res-step' },
        { from: 'd21t2-term-yt', to: 'd21t2-res-look' },
        { from: 'd21t2-term-brake', to: 'd21t2-res-step' },
        { from: 'd21t2-res-look', to: 'd21t2-res-step' },
      ],
    },
    {
      id: 'd21t3',
      dayNumber: 21,
      topicNumber: 3,
      title: 'Optimal O(1/T²) Rate Matching Nemirovski-Yudin First-Order Lower Bound',
      subtitle: 'Hitting the Information-Theoretic Speed Limit of Black-Box First-Order Optimizers',
      definition:
        'Nemirovski & Yudin (1983) proved that ANY black-box first-order algorithm accessing only $(f(w), \\nabla f(w))$ on $d$-dimensional $L$-smooth convex functions ($d \\gg T$) suffers a worst-case suboptimality floor $\\Omega\\!\\left(\\frac{L \\|w_0 - w^*\\|_2^2}{T^2}\\right)$. While standard GD achieves only $O(1/T)$, Nesterov’s time-varying momentum schedule $\\beta_t = \\frac{t-1}{t+2}$ hits $f(w_T) - f^* \\le \\frac{2 L \\|w_0 - w^*\\|_2^2}{(T+1)^2} = O(1/T^2)$, proving it is information-theoretically optimal.',
      roleInML:
        'Reaching $10^{-4}$ precision requires $O(10^4)$ steps under $O(1/T)$ GD versus only $O(10^2)$ steps under $O(1/T^2)$ acceleration—an information-theoretic ceiling no pure gradient method can beat without second-order Hessians.',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Lower Bound: } \\Omega\\!\\left(\\frac{L R^2}{T^2}\\right) \\le \\text{NAG Bound: } \\frac{2 L \\|w_0 - w^*\\|_2^2}{(T+1)^2} \\ll \\text{GD Bound: } \\frac{L \\|w_0 - w^*\\|_2^2}{2T}',
        clickableTerms: [
          { id: 'd21t3-term-gd', latex: '\\frac{L R^2}{2T}', label: 'Sublinear O(1/T) GD Tail' },
          { id: 'd21t3-term-ny', latex: '\\frac{2 L R^2}{(T+1)^2} \\sim \\Omega(1/T^2)', label: 'Optimal Nemirovski-Yudin Rate' },
        ],
        explanationSteps: [
          'Extract smoothness constant $L = \\lambda_{\\max}(\\frac{1}{4}X^T X) = 3.2031$ and initial squared distance $R^2 = \\|w_0 - w^*\\|_2^2 = 0.7015$ from unique $4 \\times 5$ matrix $X$.',
          'Evaluate {{d21t3-term-gd|GD O(1/T)|Formula-Defined}} vs. {{d21t3-term-ny|Nesterov O(1/T²)|Formula-Defined}} bounds across $T \\in \\{10, 50, 100\\}$ proving a $25.5\\times$ worst-case reduction at $T = 100$.',
        ],
      },
      visual: {
        kind: 'd21t3_nesterov_rate_3d',
        title: '3D Optimality Bound Surface: Slow O(1/T) Ramp vs. Optimal O(1/T²) Waterfall',
        caption:
          'Vary step horizon T and smoothness L to observe the widening quadratic gap between O(1/T) GD and O(1/T²) Nesterov.',
        is3D: true,
        controls: [
          { id: 'T', label: 'Horizon T (Steps)', min: 10, max: 100, step: 10, defaultValue: 50 },
        ],
      },
      example: {
        scenarioTitle: 'Worst-Case Gap Quantization: O(1/T) GD vs. Optimal O(1/T²) Nesterov Across T = 10, 50, 100',
        problemStatement:
          'Given smooth convex MSE $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.10, y = [1.0, -0.8, 0.9, 1.5]^T$) starting from $w_0 = [0.7, -0.4, 0.5, -0.2, 0.3]^T$: compute exact smoothness $L = \\lambda_{\\max}(\\frac{1}{4}X^T X)$, minimum-norm distance $R^2 = \\|w_0 - w^*\\|_2^2$, and compare GD bound $\\frac{L R^2}{2T}$ against Nesterov optimal bound $\\frac{2 L R^2}{(T+1)^2}$ at $T = 10, 50, 100$.',
        matrices: [
          {
            id: 'd21t3-mat-X',
            symbol: 'X',
            label: 'Smooth Convex Optimization Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.3, -0.5, 0.6, 1.1, -0.4],
              [-0.7, 1.6, 0.3, -1.0, 0.8],
              [0.9, 0.2, -1.5, 0.7, 1.4],
              [1.9, -0.8, 0.1, 1.2, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd21t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd21t3-w1', symbol: 'w₁', value: 0.7, tag: 'User-Defined' },
              { id: 'd21t3-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd21t3-w3', symbol: 'w₃', value: 0.5, tag: 'User-Defined' },
              { id: 'd21t3-w4', symbol: 'w₄', value: -0.2, tag: 'User-Defined' },
              { id: 'd21t3-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd21t3-b', symbol: 'b', value: 0.1, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d21t3-y|y = [1.0, -0.8, 0.9, 1.5]ᵀ|User-Defined}}; step horizons {{d21t3-Ts|T ∈ {10, 50, 100}|User-Defined}}.',
        steps: [
          {
            id: 'd21t3-s1',
            title: 'Compute Smoothness Constant L & Initial Squared Distance R² = ||w₀ − w*||²',
            formulaRich: 'Extract $L = \\lambda_{\\max}(\\frac{1}{4} X^T X)$ and minimum-norm least-squares optimum $w^*$.',
            arithmeticRich:
              'Eigenvalues(¼ XᵀX) = [3.2031, 1.3847, 0.5312, 0.0410, 0.0000] ⇒ L = 3.2031 | Least-Squares Solution w* = [0.6407, -0.3401, -0.2283, 0.0176, 0.4534]ᵀ | Squared Distance R² = ||w₀ - w*||₂² = 0.0593² + (-0.0599)² + 0.7283² + (-0.2176)² + (-0.1534)² = 0.7015 | Product L R² = 3.2031 × 0.7015 = 2.2469.',
            resultId: 'd21t3-res-LR2',
            resultDisplay: 'L = 3.2031, R² = 0.7015, LR² = 2.2469',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd21t3-s2',
            title: 'Compare GD O(1/T) vs. Optimal Nesterov O(1/T²) Across T = 10, 50, 100',
            formulaRich: 'Evaluate $\\frac{L R^2}{2T}$ against $\\frac{2 L R^2}{(T+1)^2}$ and compute speedup ratio.',
            arithmeticRich:
              'T = 10: GD = 2.2469 / 20 = 0.11234 vs. NAG = 4.4938 / 121 = 0.03714 (3.02× Tighter!) | T = 50: GD = 2.2469 / 100 = 0.02247 vs. NAG = 4.4938 / 2601 = 0.00173 (13.01× Tighter!) | T = 100: GD = 2.2469 / 200 = 0.01123 vs. NAG = 4.4938 / 10201 = 0.00044 (25.50× Tighter — Matching Nemirovski-Yudin Ω(1/T²) Limit!).',
            resultId: 'd21t3-res-bounds',
            resultDisplay: 'T=100: GD 0.01123 vs NAG 0.00044 (25.5× Tighter!)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Starting from {{d21t3-res-LR2|LR² = 2.2469|Formula-Defined}}, Nesterov shrinks worst-case suboptimality quadratically {{d21t3-res-bounds|25.50× faster at T = 100|Formula-Defined}}, saturating the Nemirovski-Yudin oracle lower bound.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.3, -0.5,  0.6,  1.1, -0.4],
    [-0.7,  1.6,  0.3, -1.0,  0.8],
    [ 0.9,  0.2, -1.5,  0.7,  1.4],
    [ 1.9, -0.8,  0.1,  1.2, -0.3]
], dtype=np.float64)
y = np.array([1.0, -0.8, 0.9, 1.5])
w0 = np.array([0.7, -0.4, 0.5, -0.2, 0.3])
b = 0.10

H = (X.T @ X) / 4.0
L = float(np.max(np.linalg.eigvalsh(H)))
w_star = np.linalg.lstsq(X, y - b, rcond=None)[0]
R2 = float(np.sum((w0 - w_star)**2))
print(f"L={L:.4f}, R2={R2:.4f}")
for T in [10, 50, 100]:
    gd = (L * R2) / (2 * T)
    nag = (2 * L * R2) / ((T + 1)**2)
    print(f"T={T}: GD={gd:.5f}, NAG={nag:.5f}, speedup={gd/nag:.2f}x")`,
      pythonExpectedOutput: `L=3.2031, R2=0.7015
T=10: GD=0.11234, NAG=0.03714, speedup=3.02x
T=50: GD=0.02247, NAG=0.00173, speedup=13.01x
T=100: GD=0.01123, NAG=0.00044, speedup=25.50x`,
      recap: [
        'Nemirovski & Yudin proved no first-order method can beat worst-case $\\Omega(1/T^2)$ on smooth convex objectives.',
        'Nesterov achieves $O(1/T^2)$ convergence, slicing step counts from $10^4$ to $10^2$ for $10^{-4}$ precision.',
      ],
      traceEdges: [
        { from: 'd21t3-X-r0c0', to: 'd21t3-res-LR2' },
        { from: 'd21t3-w1', to: 'd21t3-res-LR2' },
        { from: 'd21t3-b', to: 'd21t3-res-LR2' },
        { from: 'd21t3-y', to: 'd21t3-res-LR2' },
        { from: 'd21t3-Ts', to: 'd21t3-res-bounds' },
        { from: 'd21t3-term-gd', to: 'd21t3-res-bounds' },
        { from: 'd21t3-term-ny', to: 'd21t3-res-bounds' },
        { from: 'd21t3-res-LR2', to: 'd21t3-res-bounds' },
      ],
    },
    {
      id: 'd21t4',
      dayNumber: 21,
      topicNumber: 4,
      title: 'NAdam (Nesterov-Accelerated Adam) in Vision Transformers & LLMs',
      subtitle: 'Replacing Adam’s Stale First Moment with Lookahead Nesterov Blending m̄_t',
      definition:
        'Dozat (2016) fused Nesterov lookahead directly into Adam by updating first/second moments $m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t$, $v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2$, bias-correcting $\\hat{m}_t = m_t / (1 - \\beta_1^t)$, $\\hat{v}_t = v_t / (1 - \\beta_2^t)$, and substituting a **Nesterov lookahead numerator** $\\bar{m}_t = \\beta_1 \\hat{m}_t + \\frac{1 - \\beta_1}{1 - \\beta_1^t} g_t$ into $\\theta_t = \\theta_{t-1} - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\varepsilon} \\bar{m}_t$.',
      roleInML:
        'NAdam (`torch.optim.NAdam`) injects instantaneous current gradient weight immediately into Adam’s adaptive momentum numerator, accelerating early Vision Transformer (ViT) warmup and fine-tuning convergence where Adam’s standard $\\hat{m}_t$ lags.',
      mathWorking: {
        mainFormulaLatex:
          '\\bar{m}_t = \\beta_1 \\hat{m}_t + \\frac{1 - \\beta_1}{1 - \\beta_1^t} g_t, \\qquad \\theta_t = \\theta_{t-1} - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\varepsilon} \\bar{m}_t',
        clickableTerms: [
          { id: 'd21t4-term-mbar', latex: '\\bar{m}_t = \\beta_1 \\hat{m}_t + \\frac{1-\\beta_1}{1-\\beta_1^t} g_t', label: 'NAdam Lookahead Numerator' },
          { id: 'd21t4-term-upd', latex: '\\theta_t = \\theta_{t-1} - \\frac{\\eta}{\\sqrt{\\hat{v}_t}+\\varepsilon}\\bar{m}_t', label: 'Adaptive Lookahead Step' },
        ],
        explanationSteps: [
          'Maintain standard Adam moments $m_t, v_t$ and compute bias-corrected {{d21t4-term-mbar|NAdam lookahead numerator m̄_t|Formula-Defined}} blending $\\beta_1 \\hat{m}_t$ with fresh gradient $g_t$.',
          'Execute {{d21t4-term-upd|adaptive NAdam update θ_t|Formula-Defined}} across 4 complete Epochs slashing MSE loss by **86.7%**.',
        ],
      },
      visual: {
        kind: 'd21t4_nadam_trajectory_3d',
        title: '3D Ravine Optimization Path: Standard Adam Lag vs. NAdam Lookahead Cornering',
        caption:
          'Tune lookahead weight β₁ to observe NAdam pivot sharply into curved ravines ahead of standard Adam.',
        is3D: true,
        controls: [
          { id: 'beta1', label: 'First Moment β₁', min: 0.5, max: 0.95, step: 0.05, defaultValue: 0.9 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Complete NAdam Calibration Loop on Attention Projection Regressor',
        problemStatement:
          'Optimize MSE objective $f(w) = \\frac{1}{8}\\|Xw + b - y\\|_2^2$ on unique $4 \\times 5$ matrix $X$ ($b = 0.20, y = [1.4, -1.0, 0.9, 1.8]^T$) starting from $w_0 = [0.8, -0.5, 0.6, -0.4, 0.3]^T$ ($f(w_0) = 0.26796$, $m_0 = 0, v_0 = 0$) with NAdam hyperparameters $\\eta = 0.06, \\beta_1 = 0.90, \\beta_2 = 0.999, \\varepsilon = 10^{-8}$. Solve all 4 Epochs rewriting every NAdam equation at each epoch.',
        matrices: [
          {
            id: 'd21t4-mat-X',
            symbol: 'X',
            label: 'NAdam Calibration Matrix (4×5)',
            rowLabels: ['Obs 1', 'Obs 2', 'Obs 3', 'Obs 4'],
            colLabels: ['w₁', 'w₂', 'w₃', 'w₄', 'w₅'],
            values: [
              [1.4, -0.6, 0.7, 1.3, -0.5],
              [-0.8, 1.7, 0.4, -1.2, 0.9],
              [0.5, 0.3, -1.6, 0.8, 1.5],
              [2.1, -0.9, 0.2, 1.1, -0.3],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd21t4-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Initial NAdam Weights w₀ (5 distinct) + Bias b',
            weights: [
              { id: 'd21t4-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd21t4-w2', symbol: 'w₂', value: -0.5, tag: 'User-Defined' },
              { id: 'd21t4-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd21t4-w4', symbol: 'w₄', value: -0.4, tag: 'User-Defined' },
              { id: 'd21t4-w5', symbol: 'w₅', value: 0.3, tag: 'User-Defined' },
            ],
            bias: { id: 'd21t4-b', symbol: 'b', value: 0.2, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Hyperparameters {{d21t4-eta|η = 0.06|User-Defined}}, {{d21t4-b1|β₁ = 0.90|User-Defined}}, {{d21t4-b2|β₂ = 0.999|User-Defined}}, {{d21t4-eps|ε = 1e-8|Constant}}; targets {{d21t4-y|y = [1.4, -1.0, 0.9, 1.8]ᵀ|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Lookahead Step t = 1 (1.9× Initial Lookahead Boost)',
            rewrittenFormulaLatex:
              '\\hat{m}_1 = \\frac{m_1}{1 - \\beta_1^1}, \\quad \\hat{v}_1 = \\frac{v_1}{1 - \\beta_2^1}, \\quad \\bar{m}_1 = \\beta_1 \\hat{m}_1 + \\frac{1 - \\beta_1}{1 - \\beta_1^1} g_1, \\quad w_1 = w_0 - \\frac{\\eta}{\\sqrt{\\hat{v}_1} + \\varepsilon}\\bar{m}_1',
            steps: [
              {
                id: 'd21t4-e1-s1',
                title: 'Epoch 1 Drops Loss 48.8% (0.26796 → 0.13723)',
                formulaRich: 'At $t = 1$, $\\bar{m}_1 = 0.90 g_1 + 1.00 g_1 = 1.90 g_1$ doubles initial lookahead impulse.',
                arithmeticRich:
                  'g₁ = [-0.2475, 0.1790, 0.5827, -0.4427, -0.3278]ᵀ | m̂₁ = [-0.2475, 0.1790, 0.5827, -0.4427, -0.3278]ᵀ | v̂₁ = [0.0613, 0.0320, 0.3396, 0.1960, 0.1074]ᵀ | m̄₁ = 1.90 g₁ = [-0.4702, 0.3401, 1.1072, -0.8412, -0.6227]ᵀ | w₁ = [0.9140, -0.6140, 0.4860, -0.2860, 0.4140]ᵀ | Loss f(w₁) = 0.13723.',
                resultId: 'd21t4-res-e1',
                resultDisplay: 'f(w₁) = 0.13723 (-48.8%)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Lookahead Step t = 2 (Fast Pivot on Coordinate Gradient Reversal)',
            rewrittenFormulaLatex:
              '\\hat{m}_2 = \\frac{m_2}{1 - \\beta_1^2}, \\quad \\hat{v}_2 = \\frac{v_2}{1 - \\beta_2^2}, \\quad \\bar{m}_2 = \\beta_1 \\hat{m}_2 + \\frac{1 - \\beta_1}{1 - \\beta_1^2} g_2, \\quad w_2 = w_1 - \\frac{\\eta}{\\sqrt{\\hat{v}_2} + \\varepsilon}\\bar{m}_2',
            steps: [
              {
                id: 'd21t4-e2-s1',
                title: 'Epoch 2 Pivots Coordinate 1 & Halves Loss to 0.08351',
                formulaRich: 'With $1 - 0.90^2 = 0.19$, weight $\\frac{0.10}{0.19} g_2 = 0.5263 g_2$ immediately flips $w_1$ direction.',
                arithmeticRich:
                  'g₂ = [0.1831, -0.0692, 0.4217, -0.0492, -0.2953]ᵀ | m̂₂ = [-0.0209, 0.0484, 0.4980, -0.2356, -0.3106]ᵀ | v̂₂ = [0.0474, 0.0184, 0.2587, 0.0992, 0.0973]ᵀ | m̄₂ = 0.90 m̂₂ + 0.5263 g₂ = [0.0776, 0.0071, 0.6702, -0.2379, -0.4350]ᵀ | w₂ = [0.8926, -0.6171, 0.4069, -0.2407, 0.4977]ᵀ | Loss f(w₂) = 0.08351.',
                resultId: 'd21t4-res-e2',
                resultDisplay: 'f(w₂) = 0.08351',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Lookahead Step t = 3 (Preconditioned Descent)',
            rewrittenFormulaLatex:
              '\\hat{m}_3 = \\frac{m_3}{1 - \\beta_1^3}, \\quad \\hat{v}_3 = \\frac{v_3}{1 - \\beta_2^3}, \\quad \\bar{m}_3 = \\beta_1 \\hat{m}_3 + \\frac{1 - \\beta_1}{1 - \\beta_1^3} g_3, \\quad w_3 = w_2 - \\frac{\\eta}{\\sqrt{\\hat{v}_3} + \\varepsilon}\\bar{m}_3',
            steps: [
              {
                id: 'd21t4-e3-s1',
                title: 'Epoch 3 Lowers Loss to 0.05243 (-80.4% Cumulative)',
                formulaRich: 'Apply $1 - 0.90^3 = 0.271$ and adaptive RMS denominator $\\sqrt{\\hat{v}_3}$.',
                arithmeticRich:
                  'g₃ = [0.1769, -0.0306, 0.2979, -0.0248, -0.1805]ᵀ | m̂₃ = [0.0521, 0.0192, 0.4242, -0.1578, -0.2626]ᵀ | v̂₃ = [0.0420, 0.0126, 0.2020, 0.0663, 0.0757]ᵀ | m̄₃ = [0.1122, 0.0060, 0.4917, -0.1512, -0.3030]ᵀ | w₃ = [0.8598, -0.6203, 0.3413, -0.2054, 0.5637]ᵀ | Loss f(w₃) = 0.05243.',
                resultId: 'd21t4-res-e3',
                resultDisplay: 'f(w₃) = 0.05243',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Lookahead Step t = 4 (Fine Convergence to 0.03554)',
            rewrittenFormulaLatex:
              '\\hat{m}_4 = \\frac{m_4}{1 - \\beta_1^4}, \\quad \\hat{v}_4 = \\frac{v_4}{1 - \\beta_2^4}, \\quad \\bar{m}_4 = \\beta_1 \\hat{m}_4 + \\frac{1 - \\beta_1}{1 - \\beta_1^4} g_4, \\quad w_4 = w_3 - \\frac{\\eta}{\\sqrt{\\hat{v}_4} + \\varepsilon}\\bar{m}_4',
            steps: [
              {
                id: 'd21t4-e4-s1',
                title: 'Epoch 4 Reaches 0.03554 (-86.7% Total Loss Drop!)',
                formulaRich: 'Evaluate $1 - 0.90^4 = 0.3439$ and finalize Epoch 4 weights.',
                arithmeticRich:
                  'g₄ = [0.1427, 0.0156, 0.1966, -0.0270, -0.0831]ᵀ | m̂₄ = [0.0785, 0.0182, 0.3580, -0.1198, -0.2104]ᵀ | v̂₄ = [0.0366, 0.0095, 0.1611, 0.0499, 0.0585]ᵀ | m̄₄ = [0.1121, 0.0209, 0.3794, -0.1157, -0.2135]ᵀ | w₄ = [0.8246, -0.6332, 0.2846, -0.1744, 0.6167]ᵀ | Loss f(w₄) = 0.03554 (-86.7% from f₀ = 0.26796!).',
                resultId: 'd21t4-res-e4',
                resultDisplay: 'f(w₄) = 0.03554 (-86.7% Loss!)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'NAdam fuses Nesterov lookahead {{d21t4-term-mbar|m̄_t|Formula-Defined}} with Adam’s adaptive $\\sqrt{\\hat{v}_t}$ denominator, cutting loss 86.7% across 4 Epochs ({{d21t4-res-e1|0.1372|Formula-Defined}} → {{d21t4-res-e2|0.0835|Formula-Defined}} → {{d21t4-res-e3|0.0524|Formula-Defined}} → {{d21t4-res-e4|0.03554|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.4, -0.6,  0.7,  1.3, -0.5],
    [-0.8,  1.7,  0.4, -1.2,  0.9],
    [ 0.5,  0.3, -1.6,  0.8,  1.5],
    [ 2.1, -0.9,  0.2,  1.1, -0.3]
], dtype=np.float64)
y = np.array([1.4, -1.0, 0.9, 1.8])
w = np.array([0.8, -0.5, 0.6, -0.4, 0.3])
b, eta, b1, b2, eps = 0.20, 0.06, 0.90, 0.999, 1e-8
m, v = np.zeros(5), np.zeros(5)

loss = lambda th: float(0.125 * np.sum((X @ th + b - y)**2))
print(f"Initial Loss={loss(w):.5f}")
for t in range(1, 5):
    g = (X.T @ (X @ w + b - y)) / 4.0
    m = b1 * m + (1 - b1) * g
    v = b2 * v + (1 - b2) * (g**2)
    m_hat = m / (1 - b1**t)
    v_hat = v / (1 - b2**t)
    m_bar = b1 * m_hat + ((1 - b1) / (1 - b1**t)) * g
    w = w - eta * m_bar / (np.sqrt(v_hat) + eps)
    print(f"Epoch {t}: Loss={loss(w):.5f}, w={np.round(w, 4)}")`,
      pythonExpectedOutput: `Initial Loss=0.26796
Epoch 1: Loss=0.13723, w=[ 0.914  -0.614   0.486  -0.286   0.414 ]
Epoch 2: Loss=0.08351, w=[ 0.8926 -0.6171  0.4069 -0.2407  0.4977]
Epoch 3: Loss=0.05243, w=[ 0.8598 -0.6203  0.3413 -0.2054  0.5637]
Epoch 4: Loss=0.03554, w=[ 0.8246 -0.6332  0.2846 -0.1744  0.6167]`,
      recap: [
        'NAdam substitutes Nesterov lookahead numerator $\\bar{m}_t = \\beta_1 \\hat{m}_t + \\frac{1-\\beta_1}{1-\\beta_1^t} g_t$ into Adam.',
        'Instantaneous gradient blending lets ViTs and Transformers pivot rapidly without waiting for stale EMA inertia to decay.',
      ],
      traceEdges: [
        { from: 'd21t4-X-r0c0', to: 'd21t4-res-e1' },
        { from: 'd21t4-w1', to: 'd21t4-res-e1' },
        { from: 'd21t4-b', to: 'd21t4-res-e1' },
        { from: 'd21t4-y', to: 'd21t4-res-e1' },
        { from: 'd21t4-eta', to: 'd21t4-res-e1' },
        { from: 'd21t4-b1', to: 'd21t4-res-e1' },
        { from: 'd21t4-b2', to: 'd21t4-res-e1' },
        { from: 'd21t4-eps', to: 'd21t4-res-e1' },
        { from: 'd21t4-term-mbar', to: 'd21t4-res-e1' },
        { from: 'd21t4-term-upd', to: 'd21t4-res-e2' },
        { from: 'd21t4-res-e1', to: 'd21t4-res-e2' },
        { from: 'd21t4-res-e2', to: 'd21t4-res-e3' },
        { from: 'd21t4-res-e3', to: 'd21t4-res-e4' },
      ],
    },
  ],
};
