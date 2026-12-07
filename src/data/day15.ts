import type { DayModule } from '../types/notes';

export const day15Module: DayModule = {
  dayNumber: 15,
  title: 'Module 1 Cumulative Review & Capstone Synthesis',
  shortLabel: 'Module 1 Capstone',
  mlApplication: 'Unified Linear Algebra Mental Model for Deep Learning',
  topics: [
    {
      id: 'd15t1',
      dayNumber: 15,
      topicNumber: 1,
      title: 'Pillar 1 Review: Vector Norms, Orthogonality, Curse of Dimensionality & RMSNorm',
      subtitle: 'Connecting Token Geometry, Cosine Concentration, and Zero-Mean-Shift Residual Normalization',
      definition:
        'Pillar 1 unifies how Transformer activations live in $\\mathbb{R}^d$: Euclidean magnitude $\\|x\\|_2$, angular separation $\\cos(\\theta) = \\frac{u^T v}{\\|u\\|_2 \\|v\\|_2}$ (which concentrates near $0$ with variance $1/d$ in high dimensions), and RMSNorm $\\text{RMSNorm}(x) = \\frac{x}{\\sqrt{\\frac{1}{d}\\sum x_i^2 + \\varepsilon}} \\odot \\gamma$ which locks vector energy $\\|\\text{RMSNorm}(x)\\|_2 \\approx \\sqrt{d}$ without subtracting the mean.',
      roleInML:
        'Every LLaMA-3 / Mistral Transformer block relies on Pillar 1 principles: RMSNorm stabilizes residual stream norms across 80+ layers, while high-dimensional near-orthogonality keeps thousands of superposed concept vectors separable inside one residual stream.',
      mathWorking: {
        mainFormulaLatex:
          '\\cos(\\theta) = \\frac{h_1^T h_2}{\\|h_1\\|_2 \\|h_2\\|_2}, \\qquad \\operatorname{RMS}(h_1) = \\sqrt{\\frac{1}{d}\\sum_{i=1}^d h_{1,i}^2 + \\varepsilon}, \\qquad \\hat{h}_1 = \\frac{h_1}{\\operatorname{RMS}(h_1)} \\odot \\gamma',
        clickableTerms: [
          { id: 'd15t1-term-rms', latex: '\\operatorname{RMS}(h_1)', label: 'Root-Mean-Square Energy' },
          { id: 'd15t1-term-cos', latex: '\\cos(\\theta)', label: 'Directional Alignment' },
        ],
        explanationSteps: [
          'Measure pairwise token alignment via {{d15t1-term-cos|cos(θ)|Formula-Defined}} using exact inner products and $L_2$ norms.',
          'Compute {{d15t1-term-rms|RMS(h₁)|Formula-Defined}} to rescale Token 1 activation energy directly onto the $\\sqrt{d}$ hypersphere.',
        ],
      },
      visual: {
        kind: 'd15t1_norm_ortho_synthesis_3d',
        title: '3D Pillar 1 Synthesis: Raw Residual Vector vs. RMSNorm Hypersphere & Cosine Cone',
        caption:
          'Adjust residual scale α to watch raw embedding length grow while RMSNorm locks its normalized projection strictly onto radius √d.',
        is3D: true,
        controls: [
          { id: 'scale', label: 'Residual Gain α', min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.5 },
        ],
      },
      example: {
        scenarioTitle: 'End-to-End Pillar 1 Activation Geometry & RMSNorm Synthesis',
        problemStatement:
          'Given a $4 \\times 5$ Transformer residual tensor $H$ ($d = 5$), compute pairwise alignment $\\cos(\\theta)$ between Token 1 ($h_1$) and Token 2 ($h_2$), then apply RMSNorm with constant $\\varepsilon = 10^{-5}$ and unit gain $\\gamma = 1$ to stabilize $h_1$.',
        matrices: [
          {
            id: 'd15t1-mat-H',
            symbol: 'H',
            label: 'Residual Stream Tensor (4×5, d = 5)',
            rowLabels: ['Token 1', 'Token 2', 'Token 3', 'Token 4'],
            colLabels: ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'],
            values: [
              [1.8, -0.9, 1.2, -0.4, 2.1],
              [-1.5, 2.3, 0.5, 1.4, -0.7],
              [0.8, 1.1, -2.0, 0.6, 1.6],
              [2.4, -1.3, 0.2, -1.7, 0.9],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd15t1-H',
          },
        ],
        givenValuesRich:
          'Dimension {{d15t1-d|d = 5|Constant}}; stabilizer {{d15t1-eps|ε = 1e-5|Constant}}; unit scale {{d15t1-gamma|γ = [1,1,1,1,1]ᵀ|User-Defined}}.',
        steps: [
          {
            id: 'd15t1-s1',
            title: 'Compute Euclidean Norms & Cosine Similarity Between h₁ and h₂',
            formulaRich: 'Calculate $\\|h_1\\|_2^2$, $\\|h_2\\|_2^2$, dot product $h_1^T h_2$, and $\\cos(\\theta)$.',
            arithmeticRich:
              '||h₁||² = 1.8² + (-0.9)² + 1.2² + (-0.4)² + 2.1² = 3.24 + 0.81 + 1.44 + 0.16 + 4.41 = 10.06 → ||h₁||₂ = 3.1718 | ||h₂||² = 2.25 + 5.29 + 0.25 + 1.96 + 0.49 = 10.24 → ||h₂||₂ = 3.2000 | h₁ᵀh₂ = 1.8(-1.5) + (-0.9)(2.3) + 1.2(0.5) + (-0.4)(1.4) + 2.1(-0.7) = -2.70 - 2.07 + 0.60 - 0.56 - 1.47 = -6.2000 | cos(θ) = -6.2000 / (3.1718 × 3.2000) = -0.6109.',
            resultId: 'd15t1-res-cos',
            resultDisplay: 'cos(h₁, h₂) = -0.6109, ||h₁||₂ = 3.1718',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd15t1-s2',
            title: 'Apply RMSNorm(h₁) = h₁ / RMS(h₁) ⊙ γ and Verify Output Norm √5',
            formulaRich: 'Divide $\\|h_1\\|_2^2 = 10.06$ by $d = 5$, take square root, and normalize $h_1$.',
            arithmeticRich:
              'Mean Square = 10.06 / 5 = 2.0120 → RMS(h₁) = √(2.0120 + 0.00001) = 1.4185 | ĥ₁ = [1.8, -0.9, 1.2, -0.4, 2.1] / 1.4185 = [1.2690, -0.6345, 0.8460, -0.2820, 1.4805] | Norm check: ||ĥ₁||₂ = √(5.0000) = 2.2361 (exact √d lock!).',
            resultId: 'd15t1-res-rms',
            resultDisplay: 'RMS(h₁) = 1.4185, ||ĥ₁||₂ = 2.2361 = √5',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pillar 1 unifies angular correlation {{d15t1-res-cos|cos = -0.6109|Formula-Defined}} with invariant energy scaling {{d15t1-res-rms|‖ĥ₁‖₂ = √5|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

H = np.array([
    [ 1.8, -0.9,  1.2, -0.4,  2.1],
    [-1.5,  2.3,  0.5,  1.4, -0.7],
    [ 0.8,  1.1, -2.0,  0.6,  1.6],
    [ 2.4, -1.3,  0.2, -1.7,  0.9]
], dtype=np.float64)

h1, h2 = H[0], H[1]
cos_sim = float(np.dot(h1, h2) / (np.linalg.norm(h1) * np.linalg.norm(h2)))
rms = float(np.sqrt(np.mean(h1**2) + 1e-5))
h1_rms = h1 / rms
print("cos(h1, h2):", round(cos_sim, 4))
print("RMS(h1)    :", round(rms, 4), "Output norm:", round(float(np.linalg.norm(h1_rms)), 4))`,
      pythonExpectedOutput: `cos(h1, h2): -0.6109
RMS(h1)    : 1.4185 Output norm: 2.2361`,
      recap: [
        'RMSNorm locks activation norm to $\\sqrt{d}$ in $O(d)$ operations without subtracting the mean.',
        'High-dimensional spaces concentrate random dot products around $0$ with scale $1/\\sqrt{d}$.',
      ],
      traceEdges: [
        { from: 'd15t1-H-r0c0', to: 'd15t1-res-cos' },
        { from: 'd15t1-H-r1c0', to: 'd15t1-res-cos' },
        { from: 'd15t1-d', to: 'd15t1-res-rms' },
        { from: 'd15t1-eps', to: 'd15t1-res-rms' },
        { from: 'd15t1-gamma', to: 'd15t1-res-rms' },
        { from: 'd15t1-res-cos', to: 'd15t1-res-rms' },
      ],
    },
    {
      id: 'd15t2',
      dayNumber: 15,
      topicNumber: 2,
      title: 'Pillar 2 Review: Rank-Nullity, SVD, Eckart-Young Theorem & LoRA Compression',
      subtitle: 'Linking Subspace Bottlenecks, Optimal Low-Rank Approximation, and Parameter-Efficient Fine-Tuning',
      definition:
        'Pillar 2 states that every linear layer $W \\in \\mathbb{R}^{m \\times n}$ splits inputs cleanly via $\\dim(\\text{Col}(W)) + \\dim(\\text{Ker}(W)) = n$, diagonalizes universally via SVD $W = U \\Sigma V^T = \\sum \\sigma_i u_i v_i^T$, achieves provably optimal rank-$k$ compression via Eckart-Young truncation $W_k$, and motivates LoRA fine-tuning $W = W_0 + \\frac{\\alpha}{r} B A$ along low-rank adaptation subspaces.',
      roleInML:
        'LoRA fine-tunes 70B+ parameter foundation models using $<1\\%$ memory because gradient updates naturally occupy a tiny intrinsic rank-$r$ manifold inside the ambient parameter space.',
      mathWorking: {
        mainFormulaLatex:
          'W = W_0 + \\frac{\\alpha}{r} B A, \\qquad \\operatorname{Rank}(\\Delta W) \\le r = 2, \\qquad \\|W_0 - W_{0,k}\\|_F = \\sqrt{\\sum_{i=k+1}^4 \\sigma_i^2}',
        clickableTerms: [
          { id: 'd15t2-term-svd', latex: '\\sqrt{\\sum_{i=k+1}^4 \\sigma_i^2}', label: 'Eckart-Young Tail Error' },
          { id: 'd15t2-term-lora', latex: '\\frac{\\alpha}{r} B A', label: 'LoRA Rank-r Update' },
        ],
        explanationSteps: [
          'Audit rank and singular decay of base weights $W_0 \\in \\mathbb{R}^{4 \\times 5}$ via {{d15t2-term-svd|Eckart-Young SVD tail|Formula-Defined}}.',
          'Inject rank-2 LoRA adapter {{d15t2-term-lora|(α/r)BA|Formula-Defined}} ($\\alpha = 4, r = 2 \\Rightarrow \\text{scale } = 2.0$) to steer Row 0 outputs cleanly.',
        ],
      },
      visual: {
        kind: 'd15t2_svd_lora_synthesis_3d',
        title: '3D Pillar 2 Synthesis: Base Weight Matrix W₀ vs. Rank-2 LoRA Adapter Shift (α/r)BA',
        caption:
          'Adjust LoRA scaling α/r to observe how a rank-2 adapter shifts the high-dimensional weight surface cleanly without modifying W₀.',
        is3D: true,
        controls: [
          { id: 'scale', label: 'LoRA Scale (α/r)', min: 0.0, max: 4.0, step: 0.5, defaultValue: 2.0 },
        ],
      },
      example: {
        scenarioTitle: 'Eckart-Young Rank-2 Energy Audit & Rank-2 LoRA Adaptation Merge',
        problemStatement:
          'Given unique $4 \\times 5$ frozen weight matrix $W_0$, compute its singular spectrum $\\sigma$, Frobenius rank-2 truncation error $\\sqrt{\\sigma_3^2 + \\sigma_4^2}$, and merge a rank-2 LoRA delta $\\Delta W = \\frac{\\alpha}{r} B A$ ($\\alpha = 4, r = 2$) with $B_0 = [0.5, -0.2]$ and $A_{lora}$ rows $[0.8, -0.5, 0.2, 0.4, -0.3]$ and $[-0.2, 0.9, 0.3, -0.6, 0.5]$ for Row 0.',
        matrices: [
          {
            id: 'd15t2-mat-W0',
            symbol: 'W₀',
            label: 'Frozen Base Projection Matrix (4×5)',
            rowLabels: ['Out 1', 'Out 2', 'Out 3', 'Out 4'],
            colLabels: ['i₁', 'i₂', 'i₃', 'i₄', 'i₅'],
            values: [
              [12.0, -4.0, 2.5, -1.5, 6.0],
              [8.0, 14.0, -3.5, 5.5, -2.0],
              [-6.0, 10.0, 9.5, -4.5, 3.0],
              [11.0, -8.5, 1.5, 13.5, -5.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd15t2-W0',
          },
        ],
        givenValuesRich:
          'LoRA hyperparameters {{d15t2-alpha|α = 4|User-Defined}}, {{d15t2-r|r = 2|Constant}} ($\\alpha/r = 2.0$); Row 0 adapter factors {{d15t2-B0|B[0,:] = [0.5, -0.2]|User-Defined}} and {{d15t2-Alora|A_lora = [[0.8,-0.5,0.2,0.4,-0.3], [-0.2,0.9,0.3,-0.6,0.5]]|User-Defined}}.',
        steps: [
          {
            id: 'd15t2-s1',
            title: 'Verify Singular Spectrum & Eckart-Young Rank-2 Truncation Error',
            formulaRich: 'Compute $\\sigma = [\\sigma_1, \\sigma_2, \\sigma_3, \\sigma_4]$ of $W_0$ and rank-2 tail $\\sqrt{\\sigma_3^2 + \\sigma_4^2}$.',
            arithmeticRich:
              'Total ||W₀||_F² = 204.5 + 306.5 + 255.5 + 402.75 = 1,169.25 | Singular values σ(W₀) = [24.5344, 17.7881, 12.7305, 9.4249] | Rank-2 Eckart-Young error = √(12.7305² + 9.4249²) = √(162.07 + 88.83) = √250.90 = 15.8397.',
            resultId: 'd15t2-res-svd',
            resultDisplay: 'σ₁=24.53, Rank-2 Error ||W₀-W₀,₂||_F = 15.8397',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd15t2-s2',
            title: 'Synthesize Rank-2 LoRA Update (α/r)BA & Merge Row 0 Into W_new',
            formulaRich: 'Multiply $B[0,:] A_{\\text{lora}}$, scale by $\\alpha/r = 2.0$, and add to $W_0[0,:]$.',
            arithmeticRich:
              '(BA)[0] = 0.5[0.8, -0.5, 0.2, 0.4, -0.3] - 0.2[-0.2, 0.9, 0.3, -0.6, 0.5] = [0.44, -0.43, 0.04, 0.32, -0.25] | Scaled ΔW[0] = 2.0 × [0.44, -0.43, 0.04, 0.32, -0.25] = [0.88, -0.86, 0.08, 0.64, -0.50] | W_new[0] = W₀[0] + ΔW[0] = [12.88, -4.86, 2.58, -0.86, 5.50].',
            resultId: 'd15t2-res-lora',
            resultDisplay: 'W_new[0] = [12.88, -4.86, 2.58, -0.86, 5.50]',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Pillar 2 bridges Eckart-Young spectral compression ({{d15t2-res-svd|15.8397 residual|Formula-Defined}}) directly with parameter-efficient rank-2 LoRA updates {{d15t2-res-lora|W_new[0]|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

W0 = np.array([
    [12.0, -4.0, 2.5, -1.5,  6.0],
    [ 8.0, 14.0,-3.5,  5.5, -2.0],
    [-6.0, 10.0, 9.5, -4.5,  3.0],
    [11.0, -8.5, 1.5, 13.5, -5.0]
], dtype=np.float64)
S = np.linalg.svd(W0, compute_uv=False)
err_k2 = float(np.sqrt(np.sum(S[2:]**2)))
B0 = np.array([0.5, -0.2])
A_lora = np.array([[0.8, -0.5, 0.2, 0.4, -0.3], [-0.2, 0.9, 0.3, -0.6, 0.5]])
dW0 = 2.0 * (B0 @ A_lora)
print("Singulars:", np.round(S, 4), "Rank-2 err:", round(err_k2, 4))
print("W_new[0] :", np.round(W0[0] + dW0, 4))`,
      pythonExpectedOutput: `Singulars: [24.5344 17.7881 12.7305  9.4249] Rank-2 err: 15.8397
W_new[0] : [12.88 -4.86  2.58 -0.86  5.5 ]`,
      recap: [
        'Eckart-Young guarantees truncated SVD $W_k$ minimizes both $\\|W - B\\|_2$ and $\\|W - B\\|_F$ over all rank-$k$ matrices.',
        'LoRA restricts trainable weight updates to a compact $r$-dimensional factorization $(B A)$ merged cleanly at inference.',
      ],
      traceEdges: [
        { from: 'd15t2-W0-r0c0', to: 'd15t2-res-svd' },
        { from: 'd15t2-alpha', to: 'd15t2-res-lora' },
        { from: 'd15t2-r', to: 'd15t2-res-lora' },
        { from: 'd15t2-B0', to: 'd15t2-res-lora' },
        { from: 'd15t2-Alora', to: 'd15t2-res-lora' },
        { from: 'd15t2-res-svd', to: 'd15t2-res-lora' },
      ],
    },
    {
      id: 'd15t3',
      dayNumber: 15,
      topicNumber: 3,
      title: 'Pillar 3 Review: Matrix Calculus, Jacobians (VJP), Hessians & Backprop',
      subtitle: 'Tracing Reverse-Mode Vector-Jacobian Products & Curvature Through 4 Training Epochs',
      definition:
        'Pillar 3 links forward dense predictions $\\hat{y} = Xw + b$, denominator-layout gradients $\\nabla_w L = \\frac{1}{m} X^T (\\hat{y} - y)$ computed via $O(1)$-pass reverse-mode VJP, and the symmetric Gauss-Newton Hessian $H = \\frac{1}{m} X^T X$ governing curvature and convergence speed.',
      roleInML:
        'Every gradient descent loop in PyTorch computes VJPs layer by layer (`X^T g`, `sum(g)`) in reverse topological order without ever materializing full $d \\times d$ Hessians.',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{y} = X w + b, \\quad \\nabla_w L = \\frac{1}{4} X^T (\\hat{y} - y), \\quad \\nabla_b L = \\frac{1}{4} \\sum (\\hat{y}_i - y_i), \\quad w^{(t)} = w^{(t-1)} - \\eta \\nabla_w L',
        clickableTerms: [
          { id: 'd15t3-term-vjp', latex: '\\frac{1}{4} X^T (\\hat{y} - y)', label: 'Reverse-Mode VJP' },
          { id: 'd15t3-term-upd', latex: 'w - \\eta \\nabla_w L', label: 'Gradient Step' },
        ],
        explanationSteps: [
          'Pull residual error $r = \\hat{y} - y$ backward through transposed features via {{d15t3-term-vjp|¼ Xᵀr VJP|Formula-Defined}}.',
          'Apply gradient descent {{d15t3-term-upd|w - η ∇L|Formula-Defined}} across 4 consecutive epochs while rewriting full equations every epoch.',
        ],
      },
      visual: {
        kind: 'd15t3_autodiff_hessian_3d',
        title: '3D Pillar 3 Curvature Basin L(w₁, w₂) With Reverse-Mode GD Trajectory Across 4 Epochs',
        caption:
          'Adjust learning rate η to watch reverse-mode VJP updates descend smoothly down the Hessian curvature bowl over 4 Epochs.',
        is3D: true,
        controls: [
          { id: 'lr', label: 'Learning Rate η', min: 0.05, max: 0.30, step: 0.05, defaultValue: 0.15 },
        ],
      },
      example: {
        scenarioTitle: 'End-to-End Reverse-Mode VJP & Gradient Descent Over 4 Epochs',
        problemStatement:
          'Train linear predictor $\\hat{y} = Xw + b$ ($4 \\times 5$ matrix $X$, 5 distinct weights $w = [0.5, -0.4, 0.3, 0.6, -0.2]^T$, bias $b = 0.25$) against targets $y = [1.4, -0.8, 0.5, 1.6]^T$ under MSE loss $L = \\frac{1}{8}\\|\\hat{y} - y\\|_2^2$ with $\\eta = 0.15$ for 4 full Epochs.',
        matrices: [
          {
            id: 'd15t3-mat-X',
            symbol: 'X',
            label: 'Batched Design Matrix (4×5)',
            rowLabels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
            colLabels: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅'],
            values: [
              [1.1, -0.7, 0.4, 1.5, -0.2],
              [-0.8, 1.4, 0.9, -0.3, 1.2],
              [0.6, 0.2, -1.3, 0.8, 1.7],
              [1.9, -1.1, 0.3, 1.0, -0.5],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd15t3-X',
          },
        ],
        weightLayers: [
          {
            layerName: 'Dense Regressor Weights (5 distinct weights) + Bias b',
            weights: [
              { id: 'd15t3-w1', symbol: 'w₁', value: 0.5, tag: 'User-Defined' },
              { id: 'd15t3-w2', symbol: 'w₂', value: -0.4, tag: 'User-Defined' },
              { id: 'd15t3-w3', symbol: 'w₃', value: 0.3, tag: 'User-Defined' },
              { id: 'd15t3-w4', symbol: 'w₄', value: 0.6, tag: 'User-Defined' },
              { id: 'd15t3-w5', symbol: 'w₅', value: -0.2, tag: 'User-Defined' },
            ],
            bias: { id: 'd15t3-b', symbol: 'b', value: 0.25, tag: 'User-Defined' },
          },
        ],
        givenValuesRich:
          'Targets {{d15t3-y|y = [1.4, -0.8, 0.5, 1.6]ᵀ|User-Defined}}; learning rate {{d15t3-lr|η = 0.15|User-Defined}}.',
        steps: [],
        epochs: [
          {
            epochNumber: 1,
            title: 'Forward Pass, VJP Gradient & Weight Update',
            rewrittenFormulaLatex:
              'r = Xw + b - y, \\quad L = \\frac{1}{8}\\|r\\|_2^2, \\quad \\nabla_w L = \\frac{1}{4} X^T r, \\quad \\nabla_b L = \\frac{1}{4}\\sum r_i, \\quad \\theta^{(1)} = \\theta^{(0)} - \\eta \\nabla L',
            steps: [
              {
                id: 'd15t3-e1-s1',
                title: 'Epoch 1 Forward Loss L₁, VJP Gradients & Update',
                formulaRich: 'Evaluate $\\hat{y} = Xw + b$, pull residual $r$ backward via $X^T r / 4$, and step $\\eta = 0.15$.',
                arithmeticRich:
                  'ŷ = [2.14, -0.86, 0.22, 2.43]ᵀ → r = ŷ - y = [0.74, -0.06, -0.28, 0.83]ᵀ | L₁ = 0.125(0.5476 + 0.0036 + 0.0784 + 0.6889) = 0.16481 | ∇_w L = [0.5678, -0.3928, 0.2138, 0.4335, -0.2778]ᵀ, ∇_b L = 0.3075 → w⁽¹⁾ = [0.4148, -0.3411, 0.2679, 0.5350, -0.1583]ᵀ, b⁽¹⁾ = 0.2039.',
                resultId: 'd15t3-res-e1',
                resultDisplay: 'L₁ = 0.16481, w₁⁽¹⁾ = 0.4148, b⁽¹⁾ = 0.2039',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Forward Pass, VJP Gradient & Weight Update',
            rewrittenFormulaLatex:
              'r = Xw + b - y, \\quad L = \\frac{1}{8}\\|r\\|_2^2, \\quad \\nabla_w L = \\frac{1}{4} X^T r, \\quad \\nabla_b L = \\frac{1}{4}\\sum r_i, \\quad \\theta^{(2)} = \\theta^{(1)} - \\eta \\nabla L',
            steps: [
              {
                id: 'd15t3-e2-s1',
                title: 'Epoch 2 Loss Drop (0.1648 → 0.0634) & VJP Step',
                formulaRich: 'Propagate updated $(w^{(1)}, b^{(1)})$ and take second VJP step.',
                arithmeticRich:
                  'L₂ = 0.06342 | ∇_b L = 0.1706 → w⁽²⁾ = [0.3732, -0.3127, 0.2384, 0.5030, -0.1308]ᵀ, b⁽²⁾ = 0.1783.',
                resultId: 'd15t3-res-e2',
                resultDisplay: 'L₂ = 0.06342, b⁽²⁾ = 0.1783',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Forward Pass, VJP Gradient & Weight Update',
            rewrittenFormulaLatex:
              'r = Xw + b - y, \\quad L = \\frac{1}{8}\\|r\\|_2^2, \\quad \\nabla_w L = \\frac{1}{4} X^T r, \\quad \\nabla_b L = \\frac{1}{4}\\sum r_i, \\quad \\theta^{(3)} = \\theta^{(2)} - \\eta \\nabla L',
            steps: [
              {
                id: 'd15t3-e3-s1',
                title: 'Epoch 3 Loss Contraction (0.0325) & VJP Step',
                formulaRich: 'Recompute VJP at $w^{(2)}, b^{(2)}$ and update.',
                arithmeticRich:
                  'L₃ = 0.03254 | ∇_b L = 0.1034 → w⁽³⁾ = [0.3532, -0.2997, 0.2119, 0.4873, -0.1118]ᵀ, b⁽³⁾ = 0.1628.',
                resultId: 'd15t3-res-e3',
                resultDisplay: 'L₃ = 0.03254, b⁽³⁾ = 0.1628',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Forward Pass, VJP Gradient & Final Converging Step',
            rewrittenFormulaLatex:
              'r = Xw + b - y, \\quad L = \\frac{1}{8}\\|r\\|_2^2, \\quad \\nabla_w L = \\frac{1}{4} X^T r, \\quad \\nabla_b L = \\frac{1}{4}\\sum r_i, \\quad \\theta^{(4)} = \\theta^{(3)} - \\eta \\nabla L',
            steps: [
              {
                id: 'd15t3-e4-s1',
                title: 'Epoch 4 Loss Reduction (0.0207 — 87.4% Drop)',
                formulaRich: 'Apply fourth reverse-mode VJP update step.',
                arithmeticRich:
                  'L₄ = 0.02074 | ∇_b L = 0.0698 → w⁽⁴⁾ = [0.3438, -0.2945, 0.1885, 0.4794, -0.0981]ᵀ, b⁽⁴⁾ = 0.1523.',
                resultId: 'd15t3-res-e4',
                resultDisplay: 'L₄ = 0.02074 (87.4% Reduction!), b⁽⁴⁾ = 0.1523',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Reverse-mode VJP drives MSE monotonically downward over 4 Epochs ({{d15t3-res-e1|0.1648|Formula-Defined}} → {{d15t3-res-e2|0.0634|Formula-Defined}} → {{d15t3-res-e3|0.0325|Formula-Defined}} → {{d15t3-res-e4|0.0207|Formula-Defined}}).',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 1.1, -0.7,  0.4,  1.5, -0.2],
    [-0.8,  1.4,  0.9, -0.3,  1.2],
    [ 0.6,  0.2, -1.3,  0.8,  1.7],
    [ 1.9, -1.1,  0.3,  1.0, -0.5]
], dtype=np.float64)
y = np.array([1.4, -0.8, 0.5, 1.6])
w = np.array([0.5, -0.4, 0.3, 0.6, -0.2])
b, lr = 0.25, 0.15

for ep in range(1, 5):
    r = (X @ w + b) - y
    loss = float(0.125 * np.sum(r**2))
    w = w - lr * ((X.T @ r) / 4.0)
    b = b - lr * float(np.mean(r))
    print(f"Epoch {ep}: Loss={loss:.5f}, b={b:.4f}, w={np.round(w, 4)}")`,
      pythonExpectedOutput: `Epoch 1: Loss=0.16481, b=0.2039, w=[ 0.4148 -0.3411  0.2679  0.535  -0.1583]
Epoch 2: Loss=0.06342, b=0.1783, w=[ 0.3732 -0.3127  0.2384  0.503  -0.1308]
Epoch 3: Loss=0.03254, b=0.1628, w=[ 0.3532 -0.2997  0.2119  0.4873 -0.1118]
Epoch 4: Loss=0.02074, b=0.1523, w=[ 0.3438 -0.2945  0.1885  0.4794 -0.0981]`,
      recap: [
        'Reverse-mode autodiff propagates adjoint residuals backward via $X^T r$ in a single pass.',
        'Rewriting the VJP gradient equations every epoch systematically links forward residuals to parameter steps.',
      ],
      traceEdges: [
        { from: 'd15t3-X-r0c0', to: 'd15t3-res-e1' },
        { from: 'd15t3-y', to: 'd15t3-res-e1' },
        { from: 'd15t3-lr', to: 'd15t3-res-e1' },
        { from: 'd15t3-w1', to: 'd15t3-res-e1' },
        { from: 'd15t3-b', to: 'd15t3-res-e1' },
        { from: 'd15t3-res-e1', to: 'd15t3-res-e2' },
        { from: 'd15t3-res-e2', to: 'd15t3-res-e3' },
        { from: 'd15t3-res-e3', to: 'd15t3-res-e4' },
      ],
    },
    {
      id: 'd15t4',
      dayNumber: 15,
      topicNumber: 4,
      title: 'Pillar 4 Review: Mahalanobis Metric, Spectral Norm, Einsum & Attention Bottlenecks',
      subtitle: 'Synthesizing Covariance Distance, Lipschitz Gain Control, and Self-Attention Linear Algebra',
      definition:
        'Pillar 4 integrates probabilistic geometry with architectural stability: Mahalanobis distance $D_M(x) = \\sqrt{(x - \\mu)^T \\Sigma^{-1} (x - \\mu)}$ measures variance-normalized novelty, Spectral Norm $\\|X\\|_2 = \\sigma_1$ caps worst-case amplification, and Einsum Softmax Attention routes normalized token alignments across $n$ positions.',
      roleInML:
        'Modern frontier systems inspect $D_M$ for OOD embedding anomalies, enforce Spectral Norm constraints for stable discriminator/residual blocks, and execute Multi-Head Attention via fused Einsum contractions.',
      mathWorking: {
        mainFormulaLatex:
          'D_M(x_1) = \\sqrt{\\sum_{j=1}^5 \\frac{(x_{1,j} - \\mu_j)^2}{\\sigma_j^2}}, \\qquad p = \\operatorname{Softmax}\\!\\left(\\frac{x_1 X^T}{\\sqrt{5}}\\right), \\qquad \\|X\\|_2 = \\sigma_1(X)',
        clickableTerms: [
          { id: 'd15t4-term-dm', latex: 'D_M(x_1)', label: 'Mahalanobis Outlier Score' },
          { id: 'd15t4-term-attn', latex: '\\operatorname{Softmax}(x_1 X^T / \\sqrt{5})', label: 'Einsum Attention Weights' },
        ],
        explanationSteps: [
          'Evaluate diagonal precision-weighted distance {{d15t4-term-dm|D_M(x₁)|Formula-Defined}} using exact feature variances $\\sigma^2 = [4, 4, 2, 2, 1]$.',
          'Contract Token 1 query $x_1$ against all 4 keys in $X$ via {{d15t4-term-attn|Softmax(x₁Xᵀ/√5)|Formula-Defined}} and check spectral norm $\\|X\\|_2 = \\sigma_1$.',
        ],
      },
      visual: {
        kind: 'd15t4_attention_spectral_3d',
        title: '3D Pillar 4 Synthesis: Precision Ellipsoid Surface & Dominant Singular Axis',
        caption:
          'Scale inverse precision factor λ_p to compress outlier contours and highlight how Mahalanobis distance penalizes noisy axes.',
        is3D: true,
        controls: [
          { id: 'prec', label: 'Precision Scale λ_p', min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.0 },
        ],
      },
      example: {
        scenarioTitle: 'Unified Pillar 4 Audit: Mahalanobis Novelty, Spectral Norm & Attention Routing',
        problemStatement:
          'On a $4 \\times 5$ embedding matrix $X$, compute (1) diagonal Mahalanobis distance $D_M(x_1)$ of Token 1 around $\\mu = 0$ with variance vector $v = [4, 4, 2, 2, 1]^T$; (2) scaled self-attention scores $x_1 X^T / \\sqrt{5}$ and Softmax weights; and (3) spectral norm $\\sigma_1(X)$ bounding worst-case Lipschitz amplification.',
        matrices: [
          {
            id: 'd15t4-mat-X',
            symbol: 'X',
            label: 'Token Embedding Matrix (4×5)',
            rowLabels: ['Tok 1', 'Tok 2', 'Tok 3', 'Tok 4'],
            colLabels: ['e₁', 'e₂', 'e₃', 'e₄', 'e₅'],
            values: [
              [3.2, -1.4, 2.6, 0.9, -2.1],
              [-1.9, 4.1, 0.7, -2.8, 1.5],
              [1.2, 2.3, -3.5, 1.8, 0.4],
              [4.5, -0.6, 1.1, -1.7, 3.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd15t4-X',
          },
        ],
        givenValuesRich:
          'Feature variances {{d15t4-var|σ² = [4.0, 4.0, 2.0, 2.0, 1.0]ᵀ|User-Defined}}; center {{d15t4-mu|μ = 0|Constant}}; scaling {{d15t4-dk|√5 = 2.23607|Constant}}.',
        steps: [
          {
            id: 'd15t4-s1',
            title: 'Compute Precision-Weighted Mahalanobis Distance D_M(x₁)',
            formulaRich: 'Divide each squared coordinate of $x_1$ by its variance $\\sigma_j^2$ and take $\\sqrt{\\sum}$.',
            arithmeticRich:
              'D_M²(x₁) = 3.2²/4.0 + (-1.4)²/4.0 + 2.6²/2.0 + 0.9²/2.0 + (-2.1)²/1.0 = 2.5600 + 0.4900 + 3.3800 + 0.4050 + 4.4100 = 11.2450 → D_M(x₁) = √11.2450 = 3.3534.',
            resultId: 'd15t4-res-dm',
            resultDisplay: 'D_M(x₁) = 3.3534 (vs Euclidean 4.9173)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd15t4-s2',
            title: 'Compute Scaled Attention Logits x₁Xᵀ/√5, Softmax & Spectral Norm ||X||₂',
            formulaRich: 'Evaluate $x_1 X^T / \\sqrt{5}$, normalize probabilities, and extract $\\sigma_1(X)$.',
            arithmeticRich:
              'x₁Xᵀ/√5 = [24.18, -15.67, -7.70, 10.27] / 2.23607 = [10.8136, -7.0078, -3.4435, 4.5929] | Softmax(s) = [0.9980, 0.0000, 0.0000, 0.0020] | Spectral Norm ||X||₂ = σ₁(X) = 7.0035 (Frobenius ||X||_F = 10.5485).',
            resultId: 'd15t4-res-attn',
            resultDisplay: 'p = [0.9980, 0, 0, 0.0020], ||X||₂ = 7.0035',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Combining covariance novelty {{d15t4-res-dm|D_M = 3.3534|Formula-Defined}} with scaled self-attention & spectral bound {{d15t4-res-attn|‖X‖₂ = 7.0035|Formula-Defined}} completes Module 1.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [ 3.2, -1.4,  2.6,  0.9, -2.1],
    [-1.9,  4.1,  0.7, -2.8,  1.5],
    [ 1.2,  2.3, -3.5,  1.8,  0.4],
    [ 4.5, -0.6,  1.1, -1.7,  3.0]
], dtype=np.float64)
var = np.array([4.0, 4.0, 2.0, 2.0, 1.0])

dm = float(np.sqrt(np.sum((X[0]**2) / var)))
s = (X[0] @ X.T) / np.sqrt(5.0)
ex = np.exp(s - s.max())
p = ex / ex.sum()
print("D_M(x1):", round(dm, 4), "||X||_2:", round(float(np.linalg.norm(X, 2)), 4))
print("Attn p :", np.round(p, 4))`,
      pythonExpectedOutput: `D_M(x1): 3.3534 ||X||_2: 7.0035
Attn p : [0.998 0.    0.    0.002]`,
      recap: [
        'Mahalanobis distance rescales dimensions by inverse standard deviation $\\Sigma^{-1/2}$.',
        'Spectral norm $\\|X\\|_2 = \\sigma_1$ governs worst-case gain, while Einsum Attention routes token context non-linearly.',
      ],
      traceEdges: [
        { from: 'd15t4-X-r0c0', to: 'd15t4-res-dm' },
        { from: 'd15t4-var', to: 'd15t4-res-dm' },
        { from: 'd15t4-mu', to: 'd15t4-res-dm' },
        { from: 'd15t4-dk', to: 'd15t4-res-attn' },
        { from: 'd15t4-res-dm', to: 'd15t4-res-attn' },
      ],
    },
  ],
};
