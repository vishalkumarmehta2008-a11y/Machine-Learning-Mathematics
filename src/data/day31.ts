import type { DayModule } from '../types/notes';

export const day31Module: DayModule = {
  dayNumber: 31,
  title: 'Probability Spaces & Change of Variables',
  shortLabel: 'Prob Spaces & Flows',
  mlApplication: 'Normalizing Flows & Flow Matching Likelihood Estimation',
  topics: [
    {
      id: 'd31t1',
      dayNumber: 31,
      topicNumber: 1,
      title: 'Kolmogorov Probability Triplet (Ω, F, P), Random Variables & PDFs',
      subtitle: 'Measure-Theoretic Foundations: Sigma-Algebras of Measurable Events, Probability Measures & Measurable Mappings X(ω)',
      definition:
        'A rigorous probability space is the **Kolmogorov Triplet** $(\\Omega, \\mathcal{F}, P)$: sample space $\\Omega$ of raw outcomes, $\\sigma$-algebra $\\mathcal{F}$ of measurable event subsets (closed under complements and countable unions), and measure $P:\\mathcal{F}\\to[0,1]$ satisfying $P(\\Omega)=1$ and countable additivity. A **random variable** $X:\\Omega\\to\\mathbb{R}$ maps abstract outcomes into real numbers whose expectation and variance govern stochastic ML models.',
      roleInML:
        'Underlies every stochastic layer, variational prior, and exact-density generative model—ensuring pushforward distributions integrate strictly to $1$ on valid measurable subspaces.',
      mathWorking: {
        mainFormulaLatex:
          '(\\Omega, \\mathcal{F}, P),\\quad P(\\Omega)=1,\\quad \\mathbb{E}[X]=\\sum_{i} X(\\omega_i)\\,p_i,\\quad \\mathrm{Var}(X)=\\mathbb{E}[X^2] - (\\mathbb{E}[X])^2',
        clickableTerms: [
          { id: 'd31t1-term-sigma', latex: 'P(A^c) = 1 - P(A)', label: 'Sigma-Algebra Complement Rule' },
          { id: 'd31t1-term-mom', latex: '\\mathrm{Var}(X)=\\mathbb{E}[X^2] - \\mu^2', label: 'Measurable Moment Identity' },
        ],
        explanationSteps: [
          'Verify {{d31t1-term-sigma|Kolmogorov normalization & complement additivity|Formula-Defined}} across discrete outcomes $\\omega_1\\dots\\omega_5$ inside $(\\Omega, \\mathcal{F}, P)$.',
          'Apply measurable mapping $X(\\omega_i)$ (Row 1 of matrix $M$) to compute {{d31t1-term-mom|exact expectation E[X] and variance Var(X)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd31t1_kolmogorov_triplet_3d',
        title: 'Kolmogorov Space (Ω, F, P): Event Mass Allocation & Random Variable Moments',
        caption:
          'Adjust probability skew α between ω₁ and tail events ω₄..ω₅ to see E[X], Var(X), and sigma-algebra event probability P(A) shift live.',
        is3D: false,
        controls: [
          { id: 'skew', label: 'Head-to-Tail Skew α', min: 0.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Discrete Kolmogorov Space (Ω, F, P) & Random Variable Moment Verification',
        problemStatement:
          'Given $4 \\times 5$ random-variable lookup table $M$ (Row 1: primary token score mapping $X(\\omega_i)$; Rows 2–4: auxiliary feature channels) paired with outcome probabilities $w = [0.35, 0.25, 0.20, 0.12, 0.08]^T$ ($b=0$), verify Kolmogorov axioms on event $A = \\{\\omega_3, \\omega_4, \\omega_5\\}$ and compute $\\mathbb{E}[X]$ and $\\mathrm{Var}(X)$.',
        matrices: [
          {
            id: 'd31t1-mat-M',
            symbol: 'M',
            label: 'Measurable Random-Variable Outcomes M (4×5)',
            rowLabels: ['Primary X(ω)', 'Channel Y₁', 'Channel Y₂', 'Channel Y₃'],
            colLabels: ['ω₁', 'ω₂', 'ω₃', 'ω₄', 'ω₅'],
            values: [
              [0.2, 0.8, 1.4, 2.1, 3.0],
              [0.4, 1.1, 1.7, 2.4, 3.3],
              [-0.5, 0.6, 1.5, 2.7, 3.6],
              [-0.9, 0.3, 1.2, 2.9, 4.1],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd31t1-M',
          },
        ],
        weightLayers: [
          {
            layerName: 'Kolmogorov Outcome Measure P(ωᵢ) (5 distinct) + Offset b',
            weights: [
              { id: 'd31t1-p1', symbol: 'p₁', value: 0.35, tag: 'User-Defined' },
              { id: 'd31t1-p2', symbol: 'p₂', value: 0.25, tag: 'User-Defined' },
              { id: 'd31t1-p3', symbol: 'p₃', value: 0.20, tag: 'User-Defined' },
              { id: 'd31t1-p4', symbol: 'p₄', value: 0.12, tag: 'User-Defined' },
              { id: 'd31t1-p5', symbol: 'p₅', value: 0.08, tag: 'User-Defined' },
            ],
            bias: { id: 'd31t1-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Measurable event {{d31t1-eventA|A = {ω₃, ω₄, ω₅}|User-Defined}}; total sample space norm {{d31t1-omega|P(Ω) = 1.00|Constant}}.',
        steps: [
          {
            id: 'd31t1-s1',
            title: 'Verify Kolmogorov Axioms & Sigma-Algebra Complement Additivity',
            formulaRich: 'Check $\\sum_{i=1}^5 P(\\omega_i) = 1$, $P(A) = P(\\omega_3)+P(\\omega_4)+P(\\omega_5)$, and $P(A^c) = 1 - P(A)$.',
            arithmeticRich:
              'P(Ω) = 0.35 + 0.25 + 0.20 + 0.12 + 0.08 = 1.0000 ✓ | P(A) = 0.20 + 0.12 + 0.08 = 0.4000 | P(Aᶜ) = 0.35 + 0.25 = 0.6000 = 1 − P(A) ✓.',
            resultId: 'd31t1-res-axioms',
            resultDisplay: 'P(A) = 0.4000 | P(Aᶜ) = 0.6000 (Sum = 1.0)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd31t1-s2',
            title: 'Compute Measurable Moments E[X] and Var(X) From Row 1',
            formulaRich: 'Evaluate $\\mathbb{E}[X] = \\sum X(\\omega_i)p_i$, $\\mathbb{E}[X^2] = \\sum X(\\omega_i)^2 p_i$, and $\\mathrm{Var}(X)$.',
            arithmeticRich:
              'E[X] = 0.2(0.35) + 0.8(0.25) + 1.4(0.20) + 2.1(0.12) + 3.0(0.08) = 0.070 + 0.200 + 0.280 + 0.252 + 0.240 = 1.04200 | E[X²] = 0.04(0.35) + 0.64(0.25) + 1.96(0.20) + 4.41(0.12) + 9.00(0.08) = 0.014 + 0.160 + 0.392 + 0.5292 + 0.720 = 1.81520 | Var(X) = 1.81520 − (1.04200)² = 1.81520 − 1.085764 = 0.72944.',
            resultId: 'd31t1-res-mom',
            resultDisplay: 'E[X] = 1.04200 | Var(X) = 0.72944',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Under valid {{d31t1-res-axioms|Kolmogorov measure P(A) = 0.40|Formula-Defined}}, the measurable mapping yields {{d31t1-res-mom|E[X] = 1.04200, Var(X) = 0.72944|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

M = np.array([
    [ 0.2, 0.8, 1.4, 2.1, 3.0],
    [ 0.4, 1.1, 1.7, 2.4, 3.3],
    [-0.5, 0.6, 1.5, 2.7, 3.6],
    [-0.9, 0.3, 1.2, 2.9, 4.1]
], dtype=np.float64)
p = np.array([0.35, 0.25, 0.20, 0.12, 0.08])

x = M[0]
ex = float(x @ p)
ex2 = float((x ** 2) @ p)
var_x = ex2 - ex ** 2
print(f"P(Omega)={p.sum():.4f}, P(A)={p[2:].sum():.4f}, P(Ac)={p[:2].sum():.4f}")
print(f"E[X]={ex:.5f}, E[X^2]={ex2:.5f}, Var(X)={var_x:.5f}")`,
      pythonExpectedOutput: `P(Omega)=1.0000, P(A)=0.4000, P(Ac)=0.6000
E[X]=1.04200, E[X^2]=1.81520, Var(X)=0.72944`,
      recap: [
        'A valid probability space binds sample space $\\Omega$, event $\\sigma$-algebra $\\mathcal{F}$, and normalized measure $P(\\Omega)=1$.',
        'Random variables transport probabilities into real values so moments $\\mathbb{E}[X]$ and $\\mathrm{Var}(X)$ remain well-defined.',
      ],
      traceEdges: [
        { from: 'd31t1-eventA', to: 'd31t1-res-axioms' },
        { from: 'd31t1-omega', to: 'd31t1-res-axioms' },
        { from: 'd31t1-term-sigma', to: 'd31t1-res-axioms' },
        { from: 'd31t1-p1', to: 'd31t1-res-axioms' },
        { from: 'd31t1-p2', to: 'd31t1-res-axioms' },
        { from: 'd31t1-p3', to: 'd31t1-res-axioms' },
        { from: 'd31t1-p4', to: 'd31t1-res-axioms' },
        { from: 'd31t1-p5', to: 'd31t1-res-axioms' },
        { from: 'd31t1-b', to: 'd31t1-res-mom' },
        { from: 'd31t1-term-mom', to: 'd31t1-res-mom' },
      ],
    },
    {
      id: 'd31t2',
      dayNumber: 31,
      topicNumber: 2,
      title: 'Conservation of Probability Mass Under Invertible Maps (p_Y(y)|dy| = p_X(x)|dx|)',
      subtitle: 'Why Warping Coordinates Stretches Local Volume dy = f′(x)dx and Compensates Density by 1/|f′(x)|',
      definition:
        'When a smooth invertible transformation $y = f(x)$ maps continuous random variable $X$ onto $Y$, total probability mass inside any infinitesimal strip must be **conserved**: $p_Y(y)|dy| = p_X(x)|dx|$. Rearranging yields $p_Y(y) = p_X(x)\\,|\\frac{dx}{dy}| = p_X(f^{-1}(y)) / |f^{\\prime}(f^{-1}(y))|$—where local stretching ($|f^{\\prime}(x)| > 1$) dilutes output density while compression concentrates it.',
      roleInML:
        'Directly prevents generative mode cheating: any flow trying to shrink space everywhere pays an immediate probability-mass penalty via $|f^{\\prime}(x)|^{-1}$.',
      mathWorking: {
        mainFormulaLatex:
          'p_Y(y)\\,|dy| = p_X(x)\\,|dx| \\;\\Longrightarrow\\; p_Y(y) = \\frac{p_X(x)}{|f^{\\prime}(x)|},\\qquad f(x) = \\alpha x + \\gamma x^3',
        clickableTerms: [
          { id: 'd31t2-term-cons', latex: 'p_Y(y)|dy| = p_X(x)|dx|', label: 'Infinitesimal Mass Conservation' },
          { id: 'd31t2-term-dil', latex: 'p_Y(y) = p_X(x) / |f^{\\prime}(x)|', label: 'Inverse Stretch Dilution Factor' },
        ],
        explanationSteps: [
          'Apply monotone invertible map $y = 1.5x + 0.4x^3$ to sample points in Row 1 of $X$ and measure {{d31t2-term-cons|local stretch factor f′(x) = 1.5 + 1.2x²|Formula-Defined}}.',
          'Divide Gaussian base density $p_X(x) = \\mathcal{N}(x;0,1)$ by $|f^{\\prime}(x)|$ via {{d31t2-term-dil|exact 1D change-of-variables rule|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd31t2_mass_conservation_3d',
        title: '1D Mass Conservation: Warped Density p_Y(y) = p_X(x) / |f′(x)| Under Cubic-Linear Map',
        caption:
          'Slide cubic warp γ to watch f(x) = 1.5x + γx³ stretch tail intervals faster and push tail density p_Y(y) downward.',
        is3D: false,
        controls: [
          { id: 'gamma', label: 'Cubic Stretch γ', min: 0.0, max: 1.0, step: 0.1, defaultValue: 0.4 },
        ],
      },
      example: {
        scenarioTitle: 'Conserving Gaussian Mass Under Invertible Monotone Transform y = 1.5x + 0.4x³',
        problemStatement:
          'Given $4 \\times 5$ latent coordinate grid $X$ (Row 1: $x = [-1.2, -0.4, 0.0, 0.5, 1.1]$; base density $X \\sim \\mathcal{N}(0, 1)$), warp coefficients $\\alpha = 1.5,\\; \\gamma = 0.4$ ($b=0$), compute $y = f(x)$, local stretch $|f^{\\prime}(x)|$, and transformed densities $p_Y(y)$.',
        matrices: [
          {
            id: 'd31t2-mat-X',
            symbol: 'X',
            label: 'Latent Coordinate Grid Matrix X (4×5)',
            rowLabels: ['Primary Grid x', 'Tier x_a', 'Tier x_b', 'Tier x_c'],
            colLabels: ['pt₁', 'pt₂', 'pt₃', 'pt₄', 'pt₅'],
            values: [
              [-1.2, -0.4, 0.0, 0.5, 1.1],
              [-1.5, -0.6, 0.2, 0.7, 1.3],
              [-1.8, -0.7, 0.3, 0.9, 1.6],
              [-2.0, -0.8, 0.4, 1.0, 1.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd31t2-X',
          },
        ],
        givenValuesRich:
          'Cubic-linear warp params {{d31t2-alpha|α = 1.5|User-Defined}}, {{d31t2-gamma|γ = 0.4|User-Defined}}; base prior {{d31t2-base|p_X(x) = N(0, 1)|Constant}}.',
        steps: [
          {
            id: 'd31t2-s1',
            title: 'Evaluate Invertible Forward Coordinates y and Jacobian Derivatives f′(x)',
            formulaRich: 'Compute $y_i = 1.5 x_i + 0.4 x_i^3$ and strictly positive $f^{\\prime}(x_i) = 1.5 + 1.2 x_i^2$.',
            arithmeticRich:
              'At x₃=0.0: y₃ = 0.00000, f′(0.0) = 1.50000 | At x₄=0.5: y₄ = 1.5(0.5) + 0.4(0.125) = 0.80000, f′(0.5) = 1.5 + 1.2(0.25) = 1.80000 | At x₁=−1.2: y₁ = −1.8 − 0.6912 = −2.49120, f′(−1.2) = 1.5 + 1.2(1.44) = 3.22800.',
            resultId: 'd31t2-res-df',
            resultDisplay: 'f′(0)=1.500, f′(0.5)=1.800, f′(−1.2)=3.228',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd31t2-s2',
            title: 'Apply Mass Conservation Law p_Y(y) = p_X(x) / |f′(x)|',
            formulaRich: 'Divide base normal $p_X(x)$ by stretch factor $|f^{\\prime}(x)|$ to preserve local strip area.',
            arithmeticRich:
              'p_X(0.0) = 0.39894 → p_Y(0.0) = 0.39894 / 1.50000 = 0.26596 | p_X(0.5) = 0.35207 → p_Y(0.8) = 0.35207 / 1.80000 = 0.19559 | p_X(−1.2) = 0.19419 → p_Y(−2.4912) = 0.19419 / 3.22800 = 0.06016.',
            resultId: 'd31t2-res-py',
            resultDisplay: 'p_Y(0)=0.26596 | p_Y(0.8)=0.19559 | p_Y(−2.49)=0.06016',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Because {{d31t2-res-df|volume stretches by f′(−1.2) = 3.228×|Formula-Defined}}, conserving strip probability mass scales density cleanly down to {{d31t2-res-py|p_Y = 0.06016|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([-1.2, -0.4, 0.0, 0.5, 1.1], dtype=np.float64)
alpha, gamma = 1.5, 0.4
y = alpha * x + gamma * (x ** 3)
df_dx = alpha + 3.0 * gamma * (x ** 2)
px = np.exp(-0.5 * (x ** 2)) / np.sqrt(2.0 * np.pi)
py = px / np.abs(df_dx)

for xi, yi, df, pxi, pyi in zip(x, y, df_dx, px, py):
    print(f"x={xi:+5.1f} -> y={yi:+7.4f} | f'={df:.3f} | pX={pxi:.5f} -> pY={pyi:.5f}")`,
      pythonExpectedOutput: `x= -1.2 -> y=-2.4912 | f'=3.228 | pX=0.19419 -> pY=0.06016
x= -0.4 -> y=-0.6256 | f'=1.692 | pX=0.36827 -> pY=0.21765
x= +0.0 -> y=+0.0000 | f'=1.500 | pX=0.39894 -> pY=0.26596
x= +0.5 -> y=+0.8000 | f'=1.800 | pX=0.35207 -> pY=0.19559
x= +1.1 -> y=+2.1824 | f'=2.952 | pX=0.21785 -> pY=0.07380`,
      recap: [
        'Total probability inside an interval cannot be created or destroyed: $p_Y(y)|dy| = p_X(x)|dx|$.',
        'Whenever $f(x)$ stretches coordinates ($|f^{\\prime}(x)| > 1$), density $p_Y(y)$ scales down inversely by $1/|f^{\\prime}(x)|$.',
      ],
      traceEdges: [
        { from: 'd31t2-alpha', to: 'd31t2-res-df' },
        { from: 'd31t2-gamma', to: 'd31t2-res-df' },
        { from: 'd31t2-term-cons', to: 'd31t2-res-df' },
        { from: 'd31t2-base', to: 'd31t2-res-py' },
        { from: 'd31t2-res-df', to: 'd31t2-res-py' },
        { from: 'd31t2-term-dil', to: 'd31t2-res-py' },
      ],
    },
    {
      id: 'd31t3',
      dayNumber: 31,
      topicNumber: 3,
      title: 'Multivariate Change of Variables: log p_Y(y) = log p_X(x) − log |det J_f(x)|',
      subtitle: 'Jacobian Determinant Volume Scaling in R^d Enabling Exact Log-Likelihood Backpropagation',
      definition:
        'In $d$-dimensional spaces, an invertible map $y = f(x)$ deforms an infinitesimal hypercube by the absolute **Jacobian determinant** $|\\det J_f(x)|$. Taking natural logarithms converts division into a numerically stable additive identity: $\\log p_Y(y) = \\log p_X(x) - \\log|\\det J_f(x)|$ (or $\\log p_Z(f^{-1}(y)) + \\log|\\det J_{f^{-1}}(y)|$).',
      roleInML:
        'Forms the exact log-likelihood objective of Normalizing Flows, Continuous Flows, and invertible neural architectures—requiring tractable triangular or structured Jacobians.',
      mathWorking: {
        mainFormulaLatex:
          '\\log p_Y(y) = \\log p_X(x) - \\log|\\det J_f(x)|,\\qquad \\det\\begin{bmatrix}a & b\\\\c & d\\end{bmatrix} = ad - bc',
        clickableTerms: [
          { id: 'd31t3-term-px', latex: '\\log p_X(x) = -\\ln(2\\pi) - \\tfrac{1}{2}\\|x\\|_2^2', label: 'Base Latent Log-Density' },
          { id: 'd31t3-term-det', latex: '-\\log|\\det J_f(x)|', label: 'Log-Determinant Volume Correction' },
        ],
        explanationSteps: [
          'Evaluate base isotropic Gaussian log-density {{d31t3-term-px|log p_X(x) = −2.23788|Formula-Defined}} at latent point $x = [w_1, w_2]^T = [0.8, -0.4]^T$.',
          'Extract $2 \\times 2$ Jacobian block from $J$ to compute $\\det J = 3.4300$ and subtract {{d31t3-term-det|volume term −log|det J| = −1.23256|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd31t3_multivar_jacobian_3d',
        title: '3D Jacobian Volume Distortion: Hypercube Area Stretch |det J_f| vs. Output Log-Density',
        caption:
          'Adjust off-diagonal shear J₁₂ to observe parallelogram area det(J) contract and shifted log p_Y(y) rise accordingly.',
        is3D: true,
        controls: [
          { id: 'shear', label: 'Off-Diagonal Shear J₁₂', min: -1.2, max: 1.5, step: 0.1, defaultValue: 0.7 },
        ],
      },
      example: {
        scenarioTitle: '2D Multivariate Jacobian Determinant & Exact Output Log-Density',
        problemStatement:
          'Given $4 \\times 5$ Jacobian parameter matrix $J$ (upper-left $2 \\times 2$ linear diffeomorphism $J_{2\\times 2}$ in Rows 1–2, Cols 1–2) and latent vector $w = [0.8, -0.4, 0.6, -0.3, 0.5]^T$ ($x = [w_1, w_2]^T$, $b=0$), evaluate $\\log p_X(x)$, $|\\det J_{2\\times 2}|$, and output density $p_Y(y)$.',
        matrices: [
          {
            id: 'd31t3-mat-J',
            symbol: 'J',
            label: 'Jacobian Transformation Matrix J (4×5)',
            rowLabels: ['Jac Row 1', 'Jac Row 2', 'Aux Row 3', 'Aux Row 4'],
            colLabels: ['dx₁', 'dx₂', 'ctx₁', 'ctx₂', 'ctx₃'],
            values: [
              [1.8, 0.7, -0.5, 1.2, 0.4],
              [0.5, 2.1, 0.9, -0.6, 1.3],
              [-0.8, 0.3, 2.4, 0.1, -0.4],
              [1.1, -0.7, 0.2, 2.6, 1.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd31t3-J',
          },
        ],
        weightLayers: [
          {
            layerName: 'Latent Coordinate Vector w (use [w₁, w₂]ᵀ) + Bias b',
            weights: [
              { id: 'd31t3-w1', symbol: 'w₁', value: 0.8, tag: 'User-Defined' },
              { id: 'd31t3-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd31t3-w3', symbol: 'w₃', value: 0.6, tag: 'User-Defined' },
              { id: 'd31t3-w4', symbol: 'w₄', value: -0.3, tag: 'User-Defined' },
              { id: 'd31t3-w5', symbol: 'w₅', value: 0.5, tag: 'User-Defined' },
            ],
            bias: { id: 'd31t3-b', symbol: 'b', value: 0.0, tag: 'Constant' },
          },
        ],
        givenValuesRich:
          'Active $2\\times 2$ Jacobian block in {{d31t3-J-r0c0|J[0:2, 0:2]|User-Defined}}; base prior {{d31t3-prior|N(0, I₂)|Constant}}.',
        steps: [
          {
            id: 'd31t3-s1',
            title: 'Compute Base Isotropic Log-Density log p_X(x) & Output Vector y = J₂ₓ₂ x',
            formulaRich: 'Evaluate $\\|x\\|_2^2 = w_1^2 + w_2^2$ and $\\log p_X(x) = -\\ln(2\\pi) - \\frac{1}{2}\\|x\\|_2^2$.',
            arithmeticRich:
              'y = [1.8(0.8)+0.7(−0.4), 0.5(0.8)+2.1(−0.4)]ᵀ = [1.16, −0.44]ᵀ | ||x||₂² = 0.8² + (−0.4)² = 0.64 + 0.16 = 0.80 | log p_X(x) = −1.83788 − 0.5(0.80) = −2.23788.',
            resultId: 'd31t3-res-px',
            resultDisplay: 'y=[1.16, −0.44]ᵀ | log p_X = −2.23788',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd31t3-s2',
            title: 'Subtract Log Jacobian Determinant log|det J₂ₓ₂| for Exact log p_Y(y)',
            formulaRich: 'Compute $\\det J = J_{11}J_{22} - J_{12}J_{21}$ and $\\log p_Y(y) = \\log p_X(x) - \\ln|\\det J|$.',
            arithmeticRich:
              'det(J₂ₓ₂) = (1.8)(2.1) − (0.7)(0.5) = 3.78 − 0.35 = 3.4300 | ln|3.4300| = 1.23256 | log p_Y(y) = −2.23788 − 1.23256 = −3.47044 ⇒ p_Y(y) = exp(−3.47044) = 0.03110.',
            resultId: 'd31t3-res-py',
            resultDisplay: 'log|det J|=1.23256 | log p_Y=−3.47044 (p_Y=0.03110)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Subtracting {{d31t3-res-py|log|det J| = 1.23256 from log p_X = −2.23788|Formula-Defined}} produces exact normalized log-likelihood $\\log p_Y(y) = -3.47044$.',
      },
      pythonCode: `import numpy as np

J = np.array([[1.8, 0.7], [0.5, 2.1]], dtype=np.float64)
x = np.array([0.8, -0.4], dtype=np.float64)

y = J @ x
log_px = -np.log(2.0 * np.pi) - 0.5 * float(x @ x)
det_j = float(np.linalg.det(J))
log_det = float(np.log(np.abs(det_j)))
log_py = log_px - log_det

print("y:", y, f"| log_px={log_px:.5f}")
print(f"det(J)={det_j:.4f} | log|det J|={log_det:.5f} | log_py={log_py:.5f} | py={np.exp(log_py):.5f}")`,
      pythonExpectedOutput: `y: [ 1.16 -0.44] | log_px=-2.23788
det(J)=3.4300 | log|det J|=1.23256 | log_py=-3.47044 | py=0.03110`,
      recap: [
        'In $\\mathbb{R}^d$, differential volumes scale by $|\\det J_f(x)|$, yielding $\\log p_Y(y) = \\log p_X(x) - \\log|\\det J_f(x)|$.',
        'Triangular and diagonal-coupling Jacobians reduce determinant cost from $\\mathcal{O}(d^3)$ to $\\mathcal{O}(d)$.',
      ],
      traceEdges: [
        { from: 'd31t3-w1', to: 'd31t3-res-px' },
        { from: 'd31t3-w2', to: 'd31t3-res-px' },
        { from: 'd31t3-b', to: 'd31t3-res-px' },
        { from: 'd31t3-prior', to: 'd31t3-res-px' },
        { from: 'd31t3-term-px', to: 'd31t3-res-px' },
        { from: 'd31t3-res-px', to: 'd31t3-res-py' },
        { from: 'd31t3-term-det', to: 'd31t3-res-py' },
      ],
    },
    {
      id: 'd31t4',
      dayNumber: 31,
      topicNumber: 4,
      title: 'Normalizing Flows (RealNVP, Glow) & Exact Likelihood Generative Modeling',
      subtitle: 'Affine Coupling Layers Guaranteeing O(1)-Invertible Triangular Jacobians Optimized Directly via 4-Epoch Exact NLL',
      definition:
        '**Normalizing Flows** (RealNVP, Glow) compose a chain of invertible **affine coupling layers** $y_1 = z_1,\\; y_2 = z_2 \\odot \\exp(s(z_1)) + t(z_1)$. Its inverse is trivial ($z_2 = (y_2 - t(y_1))\\odot\\exp(-s(y_1))$) without inverting $s$ or $t$, and its Jacobian is strictly lower-triangular so $\\log|\\det J_{f^{-1}}(y)| = -\\sum s$ computes in $\\mathcal{O}(d)$ time!',
      roleInML:
        'Enables exact log-likelihood training, invertible latent editing, and exact density estimation in RealNVP, Glow, and modern continuous Flow Matching models.',
      mathWorking: {
        mainFormulaLatex:
          'z_1 = y_1,\\quad z_2 = (y_2 - t\\,y_1)e^{-s},\\qquad \\mathcal{L}_{\\text{NLL}}(s,t) = \\frac{1}{N}\\sum_{i=1}^N\\left[\\ln(2\\pi) + \\frac{1}{2}(z_{1,i}^2 + z_{2,i}^2) + s\\right]',
        clickableTerms: [
          { id: 'd31t4-term-inv', latex: 'z_2 = (y_2 - t\\,y_1)e^{-s}', label: 'O(1) Affine Coupling Inverse' },
          { id: 'd31t4-term-nll', latex: '\\nabla_s \\mathcal{L} = 1 - \\overline{z_2^2},\\; \\nabla_t \\mathcal{L} = -\\overline{z_2 y_1}e^{-s}', label: 'Exact Flow NLL Gradients' },
        ],
        explanationSteps: [
          'Map observed pairs $(y_1, y_2)$ in Cols 1–2 of $X$ backward into base latents $(z_1, z_2)$ using {{d31t4-term-inv|triangular affine inverse|Formula-Defined}}.',
          'Minimize exact flow NLL across 4 gradient descent epochs ($\\eta = 0.25$) via {{d31t4-term-nll|volume-corrected coupling gradients|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd31t4_normalizing_flow_3d',
        title: '3D RealNVP Affine Coupling Training: Flow Parameters (s, t) Reducing Exact NLL Over 4 Epochs',
        caption:
          'Adjust learning rate η to watch affine coupling parameters (s, t) align latent z₂ variance toward 1 and reduce exact NLL.',
        is3D: true,
        controls: [
          { id: 'lrFlow', label: 'Flow Learning Rate η', min: 0.05, max: 0.35, step: 0.05, defaultValue: 0.25 },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch Exact NLL Optimization of a 2D RealNVP Affine Coupling Layer',
        problemStatement:
          'Given $4 \\times 5$ observation matrix $X$ (Cols 1–2 store 4 observed points $(y_1, y_2)$), initial affine scale/shift parameters $s_0 = 0.0$, $t_0 = 0.5$ with step size $\\eta = 0.25$, execute 4 exact gradient descent epochs minimizing $\\mathcal{L}_{\\text{NLL}}(s, t) = \\ln(2\\pi) + \\frac{1}{2}\\overline{(z_1^2 + z_2^2)} + s$.',
        matrices: [
          {
            id: 'd31t4-mat-X',
            symbol: 'X',
            label: 'Observed Data & Coupling Context Matrix X (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['y₁', 'y₂', 'ctx₁', 'ctx₂', 'ctx₃'],
            values: [
              [1.2, 2.3, 0.4, -0.5, 0.9],
              [-0.8, -1.4, 0.6, 0.1, -0.3],
              [0.5, 1.1, -0.7, 0.8, 0.2],
              [-1.1, -1.9, 1.3, -0.2, 1.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd31t4-X',
          },
        ],
        givenValuesRich:
          'Initial flow parameters {{d31t4-s0|s₀ = 0.0|User-Defined}}, {{d31t4-t0|t₀ = 0.5|User-Defined}}; learning rate {{d31t4-eta|η = 0.25|User-Defined}}.',
        steps: [
          {
            id: 'd31t4-s0',
            title: 'Evaluate Initial Latent Mapping z₀ and Baseline Exact Flow NLL',
            formulaRich: 'Compute $z_{2,i} = (y_{2,i} - 0.5 y_{1,i}) e^{-0}$ and baseline $\\mathcal{L}_{\\text{NLL}}(s_0, t_0)$.',
            arithmeticRich:
              'z₂ = [1.70, −1.00, 0.85, −1.35]ᵀ | Sum y₁² = 3.54, Sum z₂² = 6.435 → Mean ½(y₁² + z₂²) = (3.54 + 6.435) / 8 = 1.24688 | Baseline NLL = 1.83788 + 1.24688 + 0.0 = 3.08475.',
            resultId: 'd31t4-res-init',
            resultDisplay: 'Baseline Flow NLL₀ = 3.08475',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Coupling Update Eliminating Linear Correlation & Adjusting Volume',
            rewrittenFormulaLatex:
              '\\nabla_s = 1 - \\overline{z_2^2} = -0.60875,\\quad \\nabla_t = -\\overline{z_2 y_1}e^{-s} = -1.18750',
            steps: [
              {
                id: 'd31t4-e1',
                title: 'Affine Gradient Step 1',
                formulaRich: 'Update $s_1 = 0 - 0.25(-0.60875)$ and $t_1 = 0.5 - 0.25(-1.18750)$.',
                arithmeticRich:
                  's₁ = +0.15219, t₁ = +0.79688 | Updated Flow NLL₁ = 2.79460 (−9.4%).',
                resultId: 'd31t4-res-e1',
                resultDisplay: 's₁=0.15219, t₁=0.79688 | NLL₁=2.79460',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Compressing Excess Scale & Tracking y₂ ≈ t y₁ Slope',
            rewrittenFormulaLatex:
              's_2 = s_1 - 0.25(0.27593),\\qquad t_2 = t_1 - 0.25(-0.68209)',
            steps: [
              {
                id: 'd31t4-e2',
                title: 'Affine Gradient Step 2',
                formulaRich: 'Compute updated scale contraction $s_2$ and coupling slope $t_2$.',
                arithmeticRich:
                  '∇_s = +0.27593, ∇_t = −0.68209 | s₂ = 0.08320, t₂ = 0.96740 | Flow NLL₂ = 2.65655.',
                resultId: 'd31t4-res-e2',
                resultDisplay: 's₂=0.08320, t₂=0.96740 | NLL₂=2.65655',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Tightening Residual Variance via Negative Log-Scale Penalty',
            rewrittenFormulaLatex:
              's_3 = s_2 - 0.25(0.41407),\\qquad t_3 = t_2 - 0.25(-0.65522)',
            steps: [
              {
                id: 'd31t4-e3',
                title: 'Affine Gradient Step 3',
                formulaRich: 'Tighten latent scale toward matched Gaussian unit variance.',
                arithmeticRich:
                  '∇_s = +0.41407, ∇_t = −0.65522 | s₃ = −0.02031, t₃ = 1.13120 | Flow NLL₃ = 2.50077.',
                resultId: 'd31t4-res-e3',
                resultDisplay: 's₃=−0.02031, t₃=1.13120 | NLL₃=2.50077',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Converging Toward Exact Conditional Correlation Slope & Minimal NLL',
            rewrittenFormulaLatex:
              's_4 = s_3 - 0.25(0.51859),\\qquad t_4 = t_3 - 0.25(-0.65496)',
            steps: [
              {
                id: 'd31t4-e4',
                title: 'Affine Gradient Step 4',
                formulaRich: 'Arrive at tightened coupling shift $t_4$ and lowered volume-corrected NLL.',
                arithmeticRich:
                  '∇_s = +0.51859, ∇_t = −0.65496 | s₄ = −0.14996, t₄ = 1.29494 | Final Flow NLL₄ = 2.31940 (−24.8% vs Baseline ✓).',
                resultId: 'd31t4-res-e4',
                resultDisplay: 's₄=−0.14996, t₄=1.29494 | NLL₄=2.31940',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Exact triangular Jacobian log-determinants drive {{d31t4-res-init|baseline NLL = 3.08475|Formula-Defined}} smoothly down by $24.8\\%$ to {{d31t4-res-e4|NLL₄ = 2.31940|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

Y = np.array([[1.2, 2.3], [-0.8, -1.4], [0.5, 1.1], [-1.1, -1.9]], dtype=np.float64)
s, t, eta = 0.0, 0.5, 0.25

for ep in range(1, 5):
    y1, y2 = Y[:, 0], Y[:, 1]
    z2 = (y2 - t * y1) * np.exp(-s)
    nll = float(np.mean(np.log(2.0 * np.pi) + 0.5 * (y1**2 + z2**2) + s))
    gs = float(np.mean(1.0 - z2**2))
    gt = float(np.mean(-z2 * y1 * np.exp(-s)))
    s -= eta * gs
    t -= eta * gt
    z2_new = (y2 - t * y1) * np.exp(-s)
    nll_new = float(np.mean(np.log(2.0 * np.pi) + 0.5 * (y1**2 + z2_new**2) + s))
    print(f"Ep {ep}: s={s:+.5f}, t={t:.5f} | NLL: {nll:.5f} -> {nll_new:.5f}")`,
      pythonExpectedOutput: `Ep 1: s=+0.15219, t=0.79688 | NLL: 3.08475 -> 2.79460
Ep 2: s=+0.08320, t=0.96740 | NLL: 2.79460 -> 2.65655
Ep 3: s=-0.02031, t=1.13120 | NLL: 2.65655 -> 2.50077
Ep 4: s=-0.14996, t=1.29494 | NLL: 2.50077 -> 2.31940`,
      recap: [
        'Affine coupling layers split inputs so the inverse and $\\log|\\det J| = \\sum s$ run in $\\mathcal{O}(d)$ without matrix inversion.',
        'Exact change-of-variables NLL penalizes shrinking latent scales ($s < 0$ vs. $1 - \\overline{z_2^2}$) automatically.',
      ],
      traceEdges: [
        { from: 'd31t4-s0', to: 'd31t4-res-init' },
        { from: 'd31t4-t0', to: 'd31t4-res-init' },
        { from: 'd31t4-eta', to: 'd31t4-res-e1' },
        { from: 'd31t4-term-inv', to: 'd31t4-res-init' },
        { from: 'd31t4-term-nll', to: 'd31t4-res-e1' },
        { from: 'd31t4-res-init', to: 'd31t4-res-e1' },
        { from: 'd31t4-res-e1', to: 'd31t4-res-e2' },
        { from: 'd31t4-res-e2', to: 'd31t4-res-e3' },
        { from: 'd31t4-res-e3', to: 'd31t4-res-e4' },
      ],
    },
  ],
};
