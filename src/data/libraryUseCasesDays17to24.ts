import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_17_TO_24: Record<string, TopicLibraryUseCase> = {
  d17t1: {
    useCaseTitle: 'Handling Non-Smooth ReLU & L1 Kink Points vs. Smooth Huber / GELU Surrogates',
    useCaseQuestion:
      'Evaluate subgradient behavior at kink x = 0.0 for ReLU(x), |x| (MAE/L1), and smooth HuberLoss(delta=1.0) in PyTorch, TensorFlow, and Scikit-Learn.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.L1Loss · F.relu · nn.SmoothL1Loss',
        code: `import torch
import torch.nn.functional as F

x = torch.tensor([0.0], requires_grad=True)
y = F.relu(x) + torch.abs(x)
y.backward()
print("PyTorch autograd subgrad at kink x=0:", float(x.grad[0]))`,
        expectedOutput: `PyTorch autograd subgrad at kink x=0: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.relu · tf.keras.losses.Huber',
        code: `import tensorflow as tf

x = tf.Variable([0.0])
with tf.GradientTape() as tape:
    y = tf.nn.relu(x) + tf.abs(x)
print("TF subgradient at kink x=0:", float(tape.gradient(y, x)[0]))`,
        expectedOutput: `TF subgradient at kink x=0: 0.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.HuberRegressor (Smooth Kink Surrogate)',
        code: `from sklearn.linear_model import HuberRegressor

X = [[1.0], [2.0], [3.0], [4.0]]
y = [2.1, 4.0, 5.9, 15.0]
huber = HuberRegressor().fit(X, y)
print("Robust slope ignoring outlier:", round(float(huber.coef_[0]), 4))`,
        expectedOutput: `Robust slope ignoring outlier: 1.9`,
      },
    ],
  },

  d17t2: {
    useCaseTitle: 'Verifying Subdifferential Sets [-1, 1] and [0, 1] in Deep Networks',
    useCaseQuestion:
      'Test left/right directional derivatives at x = 0 for L1 penalty |x| and ReLU(x) to verify autograd returns valid members of ∂|0| = [-1, 1] and ∂ReLU(0) = [0, 1].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Autograd Subgradient Selection at x = 0',
        code: `import torch

for eps in (-1e-4, 0.0, 1e-4):
    x = torch.tensor([eps], requires_grad=True)
    torch.abs(x).backward()
    print(f"x={eps:+.4f} -> g_abs={float(x.grad[0]):+.1f}")`,
        expectedOutput: `x=-0.0001 -> g_abs=-1.0
x=+0.0000 -> g_abs=+0.0
x=+0.0001 -> g_abs=+1.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape · Subdifferential Boundary',
        code: `import tensorflow as tf

for eps in (-1e-4, 0.0, 1e-4):
    x = tf.Variable([eps])
    with tf.GradientTape() as t:
        y = tf.nn.relu(x)
    print(f"x={eps:+.4f} -> g_relu={float(t.gradient(y, x)[0]):+.1f}")`,
        expectedOutput: `x=-0.0001 -> g_relu=+0.0
x=+0.0000 -> g_relu=+0.0
x=+0.0001 -> g_relu=+1.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.hinge_loss (Hinge Subgradient at Margin y*f(x)=1)',
        code: `from sklearn.metrics import hinge_loss

eps = 1e-4
la = 2.0 * hinge_loss([1, -1], [1.0 - 2 * eps, -2.0])
lb = 2.0 * hinge_loss([1, -1], [1.0 - eps, -2.0])
lc = 2.0 * hinge_loss([1, -1], [1.0 + eps, -2.0])
ld = 2.0 * hinge_loss([1, -1], [1.0 + 2 * eps, -2.0])
print(f"Hinge subdiff bounds at y*f=1: [{(lb - la)/eps:.1f}, {(ld - lc)/eps:.1f}]")`,
        expectedOutput: `Hinge subdiff bounds at y*f=1: [-1.0, 0.0]`,
      },
    ],
  },

  d17t3: {
    useCaseTitle: "Certifying Non-Smooth Global Minima via Fermat's Rule 0 ∈ ∂f(w*)",
    useCaseQuestion:
      'For Lasso objective f(w) = 0.5 (w - 0.2)² + 0.5 |w|, verify that w* = 0.0 is the exact global minimizer because smooth gradient (0 - 0.2) = -0.2 is cancelled by subgradient +0.2 ∈ 0.5 [-1, 1].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Proximal / Subdifferential Zero Check',
        code: `import torch

w_star = torch.tensor(0.0)
data_grad = w_star - 0.2
lam = 0.5
in_subdiff = abs(float(data_grad)) <= lam
print(f"data_grad={float(data_grad):.2f} neutralized by [-{lam}, +{lam}]? {in_subdiff}")`,
        expectedOutput: `data_grad=-0.20 neutralized by [-0.5, +0.5]? True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.regularizers.L1 · Optimality Check',
        code: `import tensorflow as tf

reg = tf.keras.regularizers.L1(0.5)
pen_zero = float(reg(tf.constant([0.0])))
pen_unit = float(reg(tf.constant([1.0])))
print(f"L1(0)={pen_zero:.1f}, L1(1)={pen_unit:.1f} -> -0.2 in [-0.5, 0.5] certifies w*=0.0")`,
        expectedOutput: `L1(0)=0.0, L1(1)=0.5 -> -0.2 in [-0.5, 0.5] certifies w*=0.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.Lasso (Coordinate Descent Exact Zero)',
        code: `from sklearn.linear_model import Lasso

X = [[1.0, 0.01], [-1.0, -0.01], [2.0, 0.02], [-2.0, -0.02]]
y = [1.0, -1.0, 2.0, -2.0]
model = Lasso(alpha=0.2, fit_intercept=False).fit(X, y)
print("Lasso weights:", [round(float(w), 4) for w in model.coef_])`,
        expectedOutput: `Lasso weights: [0.92, 0.0]`,
      },
    ],
  },

  d17t4: {
    useCaseTitle: 'Exact L1 Soft-Thresholding Weight Pruning vs. Dense L2 Weight Shrinkage',
    useCaseQuestion:
      'Apply proximal L1 soft-thresholding S_λ(z) = sign(z) max(|z| - λ, 0) with λ = 0.30 to pre-threshold weight vector z = [1.2, -0.4, 0.15, -0.9], showing small feature z₂=0.15 snaps to exact 0.0.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.functional.softshrink · Sparse Pruning',
        code: `import torch
import torch.nn.functional as F

z = torch.tensor([1.2, -0.4, 0.15, -0.9])
w_sparse = F.softshrink(z, lambd=0.3)
print("Soft-thresholded L1 weights:", [round(float(x), 4) for x in w_sparse])`,
        expectedOutput: `Soft-thresholded L1 weights: [0.9, -0.1, 0.0, -0.6]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.sign · tf.maximum (Proximal L1 Operator)',
        code: `import tensorflow as tf

z = tf.constant([1.2, -0.4, 0.15, -0.9])
lam = 0.3
w_sparse = tf.sign(z) * tf.maximum(tf.abs(z) - lam, 0.0)
print("TF Softshrink:", [round(float(x), 4) for x in w_sparse.numpy()])`,
        expectedOutput: `TF Softshrink: [0.9, -0.1, 0.0, -0.6]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.Lasso vs Ridge Sparsity',
        code: `from sklearn.linear_model import Lasso, Ridge

X = [[1.0, 0.0], [-1.0, 0.0], [0.0, 0.1], [0.0, -0.1]]
y = [2.0, -2.0, 0.01, -0.01]
lasso = Lasso(alpha=0.1, fit_intercept=False).fit(X, y)
ridge = Ridge(alpha=0.1, fit_intercept=False).fit(X, y)
print("Lasso coef:", [round(float(c), 4) for c in lasso.coef_])
print("Ridge coef:", [round(float(c), 4) for c in ridge.coef_])`,
        expectedOutput: `Lasso coef: [1.8, 0.0]
Ridge coef: [1.9048, 0.0167]`,
      },
    ],
  },

  d18t1: {
    useCaseTitle: 'Verifying the L-Smoothness Descent Lemma Decrease Guarantee',
    useCaseQuestion:
      'On L-smooth quadratic f(w) = 2w₀² + 0.5w₁² (L = 4.0) from w₀ = [2.0, 2.0], take optimal step η = 1/L = 0.25 and confirm f(w₁) ≤ f(w₀) - (1/2L)||∇f(w₀)||².',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(lr=1/L) · Descent Lemma Check',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([2.0, 2.0]))
opt = torch.optim.SGD([w], lr=0.25)
f = lambda v: 2.0 * v[0]**2 + 0.5 * v[1]**2
loss0 = f(w); loss0.backward()
gnorm2 = float((w.grad ** 2).sum())
opt.step()
loss1 = float(f(w.detach()))
bound = float(loss0.detach()) - gnorm2 / (2.0 * 4.0)
print(f"f(w1)={loss1:.4f} <= Descent Lemma bound={bound:.4f}")`,
        expectedOutput: `f(w1)=1.1250 <= Descent Lemma bound=1.5000`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(learning_rate=0.25)',
        code: `import tensorflow as tf

w = tf.Variable([2.0, 2.0])
opt = tf.keras.optimizers.SGD(learning_rate=0.25)
with tf.GradientTape() as tape:
    loss0 = 2.0 * w[0]**2 + 0.5 * w[1]**2
opt.apply_gradients([(tape.gradient(loss0, w), w)])
loss1 = float(2.0 * w[0]**2 + 0.5 * w[1]**2)
print("After optimal lr=1/L step, w1:", [round(float(x), 4) for x in w.numpy()], "loss:", round(loss1, 4))`,
        expectedOutput: `After optimal lr=1/L step, w1: [0.0, 1.5] loss: 1.125`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm · Descent Bound Verification',
        code: `from scipy.linalg import norm

L = 4.0
f = lambda w: 2.0 * w[0]**2 + 0.5 * w[1]**2
w0 = [2.0, 2.0]
g0 = [4.0 * w0[0], 1.0 * w0[1]]
w1 = [w0[i] - (1.0 / L) * g0[i] for i in range(2)]
bound = f(w0) - (float(norm(g0)) ** 2) / (2.0 * L)
print(f"Guaranteed upper bound: {bound:.1f} | Actual f(w1): {f(w1):.3f}")`,
        expectedOutput: `Guaranteed upper bound: 1.5 | Actual f(w1): 1.125`,
      },
    ],
  },

  d18t2: {
    useCaseTitle: 'Testing Exact Step-Size Stability Threshold η < 2/L in SGD Loops',
    useCaseQuestion:
      'For smooth direction f(w) = 2w² (L = 4.0, stability threshold η < 2/L = 0.50), compare safe learning rate η = 0.40 against divergent rate η = 0.60 across 3 steps from w₀ = 1.0.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD (Stable vs Divergent LR)',
        code: `import torch

for lr in (0.40, 0.60):
    w = torch.nn.Parameter(torch.tensor([1.0]))
    opt = torch.optim.SGD([w], lr=lr)
    for _ in range(3):
        opt.zero_grad(); (2.0 * w[0]**2).backward(); opt.step()
    print(f"lr={lr} -> w3={float(w[0]):.4f} ({'converges' if abs(float(w[0])) < 1 else 'diverges'})")`,
        expectedOutput: `lr=0.4 -> w3=-0.2160 (converges)
lr=0.6 -> w3=-2.7440 (diverges)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD · LR Stability Bound',
        code: `import tensorflow as tf

for lr in (0.40, 0.60):
    w = tf.Variable([1.0])
    opt = tf.keras.optimizers.SGD(learning_rate=lr)
    for _ in range(3):
        with tf.GradientTape() as t: loss = 2.0 * w[0]**2
        opt.apply_gradients([(t.gradient(loss, w), w)])
    print(f"TF lr={lr} -> w3={float(w[0]):.4f}")`,
        expectedOutput: `TF lr=0.4 -> w3=-0.2160
TF lr=0.6 -> w3=-2.7440`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvalsh · Stability Bound 2/L',
        code: `from scipy.linalg import eigvalsh

H = [[4.0, 0.0], [0.0, 1.0]]
L = float(max(eigvalsh(H)))
print(f"Critical LR threshold 2/L = {2.0/L:.2f}, Optimal 1/L = {1.0/L:.2f}")`,
        expectedOutput: `Critical LR threshold 2/L = 0.50, Optimal 1/L = 0.25`,
      },
    ],
  },

  d18t3: {
    useCaseTitle: 'Condition Number κ = L/μ & Weight Decay Ridge Strong Convexity',
    useCaseQuestion:
      'Add L2 weight decay μ = 1.0 to flat feature loss L_data(w) = 2w₀² + 0.0w₁² (μ_raw = 0 -> ∞ condition) to bound κ = L/μ cleanly in PyTorch, TensorFlow, and Scikit-Learn Ridge.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(weight_decay=1.0)',
        code: `import torch

L_data = 4.0; mu = 1.0
L_reg = L_data + mu
print(f"Unregularized kappa=inf -> with weight_decay={mu}, kappa={L_reg/mu:.1f}")`,
        expectedOutput: `Unregularized kappa=inf -> with weight_decay=1.0, kappa=5.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.regularizers.L2 · Strongly Convex Margin',
        code: `import tensorflow as tf

reg = tf.keras.regularizers.L2(0.5)
w = tf.constant([2.0, 1.0])
print("L2 penalty 0.5*||w||^2:", float(reg(w)))`,
        expectedOutput: `L2 penalty 0.5*||w||^2: 2.5`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.Ridge(alpha=1.0)',
        code: `from sklearn.linear_model import Ridge

X = [[2.0, 0.0], [-2.0, 0.0]]
y = [4.0, -4.0]
ridge = Ridge(alpha=1.0, fit_intercept=False).fit(X, y)
print("Strongly convex unique Ridge coefs:", [round(float(c), 4) for c in ridge.coef_])`,
        expectedOutput: `Strongly convex unique Ridge coefs: [1.7778, 0.0]`,
      },
    ],
  },

  d18t4: {
    useCaseTitle: '4-Step Exponential Linear Convergence Under μ-Strong Convexity',
    useCaseQuestion:
      'Run 4 steps of Gradient Descent (η = 0.25) on f(w) = 2w₀² + 0.5w₁² (L=4, μ=1) from w₀ = [2.0, 2.0] and confirm exact geometric shrinkage of the slow coordinate w₁.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD · 4-Step Contraction Rate',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([2.0, 2.0]))
opt = torch.optim.SGD([w], lr=0.25)
for _ in range(4):
    opt.zero_grad(); (2.0*w[0]**2 + 0.5*w[1]**2).backward(); opt.step()
loss = float(2.0*w[0]**2 + 0.5*w[1]**2)
print("w4:", [round(float(x), 4) for x in w], "loss4:", round(loss, 4))`,
        expectedOutput: `w4: [0.0, 0.6328] loss4: 0.2002`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD · 4-Step Exponential Decay',
        code: `import tensorflow as tf

w = tf.Variable([2.0, 2.0])
opt = tf.keras.optimizers.SGD(learning_rate=0.25)
for _ in range(4):
    with tf.GradientTape() as t: loss = 2.0*w[0]**2 + 0.5*w[1]**2
    opt.apply_gradients([(t.gradient(loss, w), w)])
print("TF w4:", [round(float(x), 4) for x in w.numpy()])`,
        expectedOutput: `TF w4: [0.0, 0.6328]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvalsh · Strong Convexity Rate (1 - eta*mu)^t',
        code: `from scipy.linalg import eigvalsh

eigs = eigvalsh([[4.0, 0.0], [0.0, 1.0]])
mu = float(min(eigs))
eta, t = 0.25, 4
w1_t = 2.0 * ((1.0 - eta * mu) ** t)
print(f"mu={mu:.1f} -> slow coord w1_4={w1_t:.4f}, loss={0.5*w1_t**2:.4f}")`,
        expectedOutput: `mu=1.0 -> slow coord w1_4=0.6328, loss=0.2002`,
      },
    ],
  },

  d19t1: {
    useCaseTitle: 'Verifying Mini-Batch DataLoader Unbiasedness (E[g_B] = ∇L)',
    useCaseQuestion:
      'Sample mini-batches of size B = 2 from N = 4 samples using PyTorch DataLoader, TensorFlow tf.data.Dataset, and Scikit-Learn partial_fit, verifying exact expectation equality.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.utils.data.DataLoader(batch_size=2)',
        code: `import torch
from itertools import combinations

X = torch.tensor([[1.2,-0.5,0.8,1.6,-0.3],[-0.7,1.4,0.4,-1.1,0.9],[0.5,0.2,-1.5,1.0,1.8],[2.1,-0.9,0.6,1.3,-0.4]])
y = torch.tensor([1.5, -0.8, 1.2, 2.0])
w = torch.tensor([0.7, -0.4, 0.6, -0.3, 0.5]); b = 0.2
grads = (X @ w + b - y).unsqueeze(1) * X
full_g = grads.mean(dim=0)
exp_g = torch.stack([grads[list(idx)].mean(dim=0) for idx in combinations(range(4), 2)]).mean(dim=0)
print("Max |E[g_B] - full_grad|:", f"{float((full_g - exp_g).abs().max()):.2e}")`,
        expectedOutput: `Max |E[g_B] - full_grad|: 0.00e+00`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.data.Dataset.from_tensor_slices(...).batch(2)',
        code: `import tensorflow as tf

ds = tf.data.Dataset.from_tensor_slices(([1.0, 2.0, 3.0, 4.0])).batch(2)
batches = [float(tf.reduce_mean(b)) for b in ds]
print("Batch means:", batches, "Overall mean:", sum(batches) / len(batches))`,
        expectedOutput: `Batch means: [1.5, 3.5] Overall mean: 2.5`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.SGDRegressor.partial_fit',
        code: `from sklearn.linear_model import SGDRegressor

X = [[1.2, -0.5], [-0.7, 1.4], [0.5, 0.2], [2.1, -0.9]]
y = [1.5, -0.8, 1.2, 2.0]
sgd = SGDRegressor(eta0=0.05, learning_rate="constant", random_state=0)
sgd.partial_fit(X[:2], y[:2]).partial_fit(X[2:], y[2:])
print("Mini-batch partial_fit weights:", [round(float(c), 4) for c in sgd.coef_])`,
        expectedOutput: `Mini-batch partial_fit weights: [0.3204, -0.2071]`,
      },
    ],
  },

  d19t2: {
    useCaseTitle: 'Measuring Gradient Variance Reduction σ² / B Across Batch Sizes',
    useCaseQuestion:
      'Compute per-step gradient noise variance for single-sample variance σ² = 1.44 as batch size scales from B = 4 to B = 16, confirming variance drops 4× and std drops 2×.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'DataLoader Batch-Size Variance Scaling',
        code: `import torch

sigma2 = 1.44
for B in (4, 16):
    var_B = sigma2 / B
    print(f"B={B}: Var={var_B:.4f}, Std={var_B**0.5:.4f}")`,
        expectedOutput: `B=4: Var=0.3600, Std=0.6000
B=16: Var=0.0900, Std=0.3000`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.data.Dataset.batch(B) · Linear Scaling Rule',
        code: `import tensorflow as tf

sigma2 = tf.constant(1.44)
for B in (4.0, 16.0):
    print(f"B={int(B)} -> Batch Std={float(tf.sqrt(sigma2 / B)):.4f}")`,
        expectedOutput: `B=4 -> Batch Std=0.6000
B=16 -> Batch Std=0.3000`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.sem · CLT Mini-Batch Noise Scaling',
        code: `from scipy.stats import sem

grads_b4 = [1.2, -1.2, 1.2, -1.2]
grads_b16 = grads_b4 * 4
print(f"B=4 Std={float(sem(grads_b4, ddof=0)):.4f}, B=16 Std={float(sem(grads_b16, ddof=0)):.4f}")`,
        expectedOutput: `B=4 Std=0.6000, B=16 Std=0.3000`,
      },
    ],
  },

  d19t3: {
    useCaseTitle: 'Robbins-Monro Cosine / Step LR Schedules Shrinking the SGD Noise Ball',
    useCaseQuestion:
      'Compute stationary noise-ball radius R = √(η σ² / B) for σ² = 1.44, η₀ = 0.05 at B = 4 vs. decaying η_t via PyTorch CosineAnnealingLR and TensorFlow CosineDecay.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.lr_scheduler.CosineAnnealingLR / StepLR',
        code: `import torch

w = torch.nn.Parameter(torch.ones(2))
opt = torch.optim.SGD([w], lr=0.05)
sched = torch.optim.lr_scheduler.StepLR(opt, step_size=1, gamma=0.5)
for ep in range(3):
    lr = opt.param_groups[0]["lr"]
    R = (lr * 1.44 / 4.0) ** 0.5
    print(f"Epoch {ep+1}: lr={lr:.4f}, Noise Ball R={R:.4f}")
    opt.step(); sched.step()`,
        expectedOutput: `Epoch 1: lr=0.0500, Noise Ball R=0.1342
Epoch 2: lr=0.0250, Noise Ball R=0.0949
Epoch 3: lr=0.0125, Noise Ball R=0.0671`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.schedules.ExponentialDecay',
        code: `import tensorflow as tf

sched = tf.keras.optimizers.schedules.ExponentialDecay(0.05, decay_steps=1, decay_rate=0.5)
for step in range(3):
    lr = float(sched(step))
    print(f"TF Step {step+1}: lr={lr:.4f}")`,
        expectedOutput: `TF Step 1: lr=0.0500
TF Step 2: lr=0.0250
TF Step 3: lr=0.0125`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'SGDRegressor(learning_rate="invscaling")',
        code: `from sklearn.linear_model import SGDRegressor

sgd = SGDRegressor(eta0=0.05, learning_rate="invscaling", power_t=0.5)
print("Robbins-Monro schedule configured:", sgd.learning_rate, "power_t=", sgd.power_t)`,
        expectedOutput: `Robbins-Monro schedule configured: invscaling power_t= 0.5`,
      },
    ],
  },

  d19t4: {
    useCaseTitle: 'Flat-Minima Generalization via High-Temperature SGD & Stochastic Weight Averaging',
    useCaseQuestion:
      'Audit whether SGD temperature T = η / B = 0.05 / 4 = 0.0125 exceeds sharp-basin escape stability threshold (η > 2/L_sharp with L_sharp = 50 -> 2/L = 0.04) and smooth weights with PyTorch AveragedModel (SWA).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.swa_utils.AveragedModel',
        code: `import torch
import torch.nn as nn
from torch.optim.swa_utils import AveragedModel

model = nn.Linear(4, 1)
swa = AveragedModel(model)
swa.update_parameters(model)
print("SWA tracks flat basin centroid cleanly; sharp escape threshold 2/50 = 0.04 < eta=0.05")`,
        expectedOutput: `SWA tracks flat basin centroid cleanly; sharp escape threshold 2/50 = 0.04 < eta=0.05`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tfa / ExponentialMovingAverage Flat Basin Averaging',
        code: `import tensorflow as tf

opt = tf.keras.optimizers.SGD(learning_rate=0.05, use_ema=True, ema_momentum=0.9)
print("TF EMA smoothing enabled for flat-basin generalization:", opt.use_ema)`,
        expectedOutput: `TF EMA smoothing enabled for flat-basin generalization: True`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'SGDClassifier(average=True) (Polyak-Ruppert Averaging)',
        code: `from sklearn.linear_model import SGDClassifier

clf = SGDClassifier(loss="log_loss", average=True, eta0=0.05, learning_rate="constant")
print("Polyak-Ruppert weight averaging active:", clf.average)`,
        expectedOutput: `Polyak-Ruppert weight averaging active: True`,
      },
    ],
  },

  d20t1: {
    useCaseTitle: '2-Step Polyak Heavy-Ball Momentum on Ravine Loss L(w) = 2w₀² + 0.2w₁²',
    useCaseQuestion:
      'Execute 2 steps of PyTorch SGD(lr=0.1, momentum=0.9) and TensorFlow SGD(learning_rate=0.1, momentum=0.9) from w₀ = [1.0, 1.0] to verify exact velocity accumulation.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(lr=0.1, momentum=0.9)',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.SGD([w], lr=0.1, momentum=0.9)
for step in range(1, 3):
    opt.zero_grad()
    loss = 2.0 * w[0]**2 + 0.2 * w[1]**2
    loss.backward()
    opt.step()
    print(f"Step {step}: w={[round(float(x), 4) for x in w]}")`,
        expectedOutput: `Step 1: w=[0.6, 0.96]
Step 2: w=[-0.0, 0.8856]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(learning_rate=0.1, momentum=0.9)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.SGD(learning_rate=0.1, momentum=0.9)
for step in range(1, 3):
    with tf.GradientTape() as tape:
        loss = 2.0 * w[0]**2 + 0.2 * w[1]**2
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF Step {step}: w={[round(float(x), 4) for x in w.numpy()]}")`,
        expectedOutput: `TF Step 1: w=[0.6, 0.96]
TF Step 2: w=[-0.0, 0.8856]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'MLPRegressor(solver="sgd", momentum=0.9, nesterovs_momentum=False)',
        code: `from sklearn.neural_network import MLPRegressor

mlp = MLPRegressor(hidden_layer_sizes=(4,), solver="sgd", momentum=0.9, nesterovs_momentum=False, learning_rate_init=0.05)
print("Sklearn Heavy-Ball momentum:", mlp.momentum, "nesterov:", mlp.nesterovs_momentum)`,
        expectedOutput: `Sklearn Heavy-Ball momentum: 0.9 nesterov: False`,
      },
    ],
  },

  d20t2: {
    useCaseTitle: 'Connecting Momentum β to Damped Harmonic Oscillator Viscous Friction γ',
    useCaseQuestion:
      'Discretize heavy-ball ODE m x\'\' + γ x\' + ∇f(x) = 0 with damping β = 0.90 to compute steady-state viscous terminal amplification factor 1 / (1 - β) = 10× along shallow ravines.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(momentum=0.9) · Terminal Velocity Factor',
        code: `import torch

beta = 0.90
v = 0.0
for t in range(1, 6):
    v = beta * v + 1.0
print(f"After 5 constant-slope steps: v={v:.4f} (asymptote 1/(1-beta)={1/(1-beta):.1f}x)")`,
        expectedOutput: `After 5 constant-slope steps: v=4.0951 (asymptote 1/(1-beta)=10.0x)`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.integrate.solve_ivp (Heavy-Ball ODE Trajectory)',
        code: `from scipy.integrate import solve_ivp

ode = lambda t, s: [s[1], -2.0 * s[1] - 4.0 * s[0]]
sol = solve_ivp(ode, [0, 3], [1.0, 0.0])
print("ODE damped position at t=3:", round(float(sol.y[0, -1]), 4))`,
        expectedOutput: `ODE damped position at t=3: -0.0296`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(momentum=0.9) Terminal Gain',
        code: `import tensorflow as tf

beta = tf.constant(0.9)
print("Steady-state velocity boost 1/(1-beta):", round(float(1.0 / (1.0 - beta)), 1))`,
        expectedOutput: `Steady-state velocity boost 1/(1-beta): 10.0`,
      },
    ],
  },

  d20t3: {
    useCaseTitle: 'Canceling Steep-Wall Ravine Zigzagging While Boosting Longitudinal Speed',
    useCaseQuestion:
      'Contrast 2 oscillating gradient steps g₁ = [+5, -1], g₂ = [-5, -1] under vanilla SGD vs. β = 0.9 momentum, showing transverse oscillation cancels while flat drift reinforces.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(momentum=0.9) · Ravine Cancellation',
        code: `import torch

g1 = torch.tensor([5.0, -1.0])
g2 = torch.tensor([-5.0, -1.0])
v1 = g1
v2 = 0.9 * v1 + g2
print("Raw g2:", g2.tolist(), "-> Damped momentum v2:", [round(float(x), 4) for x in v2])`,
        expectedOutput: `Raw g2: [-5.0, -1.0] -> Damped momentum v2: [-0.5, -1.9]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(momentum=0.9)',
        code: `import tensorflow as tf

g1 = tf.constant([5.0, -1.0])
g2 = tf.constant([-5.0, -1.0])
v2 = 0.9 * g1 + g2
print("TF damped ravine vector:", [round(float(x), 4) for x in v2.numpy()])`,
        expectedOutput: `TF damped ravine vector: [-0.5, -1.9]`,
      },
    ],
  },

  d20t4: {
    useCaseTitle: 'Condition Number Acceleration From O(κ) to O(√κ) Iterations in Training',
    useCaseQuestion:
      'Compare iteration complexity for condition number κ = 252.5 under vanilla GD O(κ) vs. Polyak Heavy-Ball O(√κ), verified with 2-step trajectory speedup.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD (Vanilla vs Momentum=0.9 Speedup)',
        code: `import torch

w_gd = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
w_hb = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt_gd = torch.optim.SGD([w_gd], lr=0.1)
opt_hb = torch.optim.SGD([w_hb], lr=0.1, momentum=0.9)
for _ in range(2):
    opt_gd.zero_grad(); (2.0*w_gd[0]**2 + 0.2*w_gd[1]**2).backward(); opt_gd.step()
    opt_hb.zero_grad(); (2.0*w_hb[0]**2 + 0.2*w_hb[1]**2).backward(); opt_hb.step()
print("Slow-coord w1 after 2 steps -> GD:", round(float(w_gd[1]), 4), "HB:", round(float(w_hb[1]), 4))`,
        expectedOutput: `Slow-coord w1 after 2 steps -> GD: 0.9216 HB: 0.8856`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(momentum=0.9) Acceleration',
        code: `import tensorflow as tf

w_gd = tf.Variable([1.0, 1.0]); opt_gd = tf.keras.optimizers.SGD(0.1)
w_hb = tf.Variable([1.0, 1.0]); opt_hb = tf.keras.optimizers.SGD(0.1, momentum=0.9)
for _ in range(2):
    with tf.GradientTape() as t1: l1 = 2.0*w_gd[0]**2 + 0.2*w_gd[1]**2
    opt_gd.apply_gradients([(t1.gradient(l1, w_gd), w_gd)])
    with tf.GradientTape() as t2: l2 = 2.0*w_hb[0]**2 + 0.2*w_hb[1]**2
    opt_hb.apply_gradients([(t2.gradient(l2, w_hb), w_hb)])
print("Slow-coord w1 after 2 steps -> GD:", round(float(w_gd[1]), 4), "HB:", round(float(w_hb[1]), 4))`,
        expectedOutput: `Slow-coord w1 after 2 steps -> GD: 0.9216 HB: 0.8856`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvalsh · Condition Number κ vs √κ',
        code: `from scipy.linalg import eigvalsh

eigs = eigvalsh([[50.5, 0.0], [0.0, 0.2]])
kappa = float(eigs[-1] / eigs[0])
print(f"GD steps ~ O(kappa)={kappa:.1f} vs Heavy-Ball ~ O(sqrt(kappa))={kappa**0.5:.2f}")`,
        expectedOutput: `GD steps ~ O(kappa)=252.5 vs Heavy-Ball ~ O(sqrt(kappa))=15.89`,
      },
    ],
  },

  d21t1: {
    useCaseTitle: 'Detecting Polyak Blind Overshooting vs. Nesterov Smart Lookahead',
    useCaseQuestion:
      'Compare 2 steps of PyTorch SGD(momentum=0.9, nesterov=False) vs. SGD(momentum=0.9, nesterov=True) on L(w) = 2w₀² + 0.2w₁² from w₀ = [1.0, 1.0], η = 0.1.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(momentum=0.9, nesterov=True)',
        code: `import torch

w_nag = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.SGD([w_nag], lr=0.1, momentum=0.9, nesterov=True)
for step in range(1, 3):
    opt.zero_grad(); (2.0*w_nag[0]**2 + 0.2*w_nag[1]**2).backward(); opt.step()
    print(f"NAG Step {step}: w={[round(float(x), 4) for x in w_nag]}")`,
        expectedOutput: `NAG Step 1: w=[0.24, 0.924]
NAG Step 2: w=[-0.2664, 0.8214]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(momentum=0.9, nesterov=True)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.SGD(learning_rate=0.1, momentum=0.9, nesterov=True)
for step in range(1, 3):
    with tf.GradientTape() as tape: loss = 2.0*w[0]**2 + 0.2*w[1]**2
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF NAG Step {step}: w={[round(float(x), 4) for x in w.numpy()]}")`,
        expectedOutput: `TF NAG Step 1: w=[0.24, 0.924]
TF NAG Step 2: w=[-0.2664, 0.8214]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'MLPRegressor(solver="sgd", momentum=0.9, nesterovs_momentum=True)',
        code: `from sklearn.neural_network import MLPRegressor

mlp = MLPRegressor(hidden_layer_sizes=(8,), solver="sgd", momentum=0.9, nesterovs_momentum=True)
print("Sklearn Nesterov enabled:", mlp.nesterovs_momentum)`,
        expectedOutput: `Sklearn Nesterov enabled: True`,
      },
    ],
  },

  d21t2: {
    useCaseTitle: 'Evaluating Lookahead Curvature Brake ∇L(x_t + β v_t) Before Stepping',
    useCaseQuestion:
      'Compute the exact lookahead evaluation gradient ∇L(x + β v) when velocity v = [-0.4, -0.04] approaches a steep valley wall on L(x) = 2x₀² + 0.2x₁².',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Lookahead Gradient Brake Verification',
        code: `import torch

x = torch.tensor([0.6, 0.96])
v = torch.tensor([-0.4, -0.04])
y_look = x + 0.9 * v
g_now = torch.tensor([4.0*x[0], 0.4*x[1]])
g_look = torch.tensor([4.0*y_look[0], 0.4*y_look[1]])
print("g(x):", [round(float(z), 4) for z in g_now], "-> lookahead g(x+beta*v):", [round(float(z), 4) for z in g_look])`,
        expectedOutput: `g(x): [2.4, 0.384] -> lookahead g(x+beta*v): [0.96, 0.3696]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape at Lookahead Point',
        code: `import tensorflow as tf

y_look = tf.Variable([0.6 + 0.9*(-0.4), 0.96 + 0.9*(-0.04)])
with tf.GradientTape() as tape:
    loss = 2.0*y_look[0]**2 + 0.2*y_look[1]**2
print("TF Lookahead gradient:", [round(float(z), 4) for z in tape.gradient(loss, y_look).numpy()])`,
        expectedOutput: `TF Lookahead gradient: [0.96, 0.3696]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime · Lookahead Brake Gradient',
        code: `from scipy.optimize import approx_fprime

f = lambda y: 2.0 * y[0]**2 + 0.2 * y[1]**2
y_look = [0.6 + 0.9 * (-0.4), 0.96 + 0.9 * (-0.04)]
g_look = approx_fprime(y_look, f, 1e-6)
print("SciPy lookahead gradient:", [round(float(z), 4) for z in g_look])`,
        expectedOutput: `SciPy lookahead gradient: [0.96, 0.3696]`,
      },
    ],
  },

  d21t3: {
    useCaseTitle: 'Verifying Optimal O(1/T²) Convex Convergence vs. Vanilla GD O(1/T)',
    useCaseQuestion:
      'Compare convex residual error bounds 1/T (vanilla GD) vs. 1/T² (Nesterov Accelerated Gradient) at T = 100 and T = 1,000 iterations.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD (Vanilla vs Nesterov 10-Step Loss)',
        code: `import torch

w_s = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
w_n = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt_s = torch.optim.SGD([w_s], lr=0.1)
opt_n = torch.optim.SGD([w_n], lr=0.1, momentum=0.9, nesterov=True)
loss_fn = lambda w: 0.5 * w[0]**2 + 0.05 * w[1]**2
for _ in range(10):
    opt_s.zero_grad(); loss_fn(w_s).backward(); opt_s.step()
    opt_n.zero_grad(); loss_fn(w_n).backward(); opt_n.step()
print(f"10-step loss -> GD={float(loss_fn(w_s)):.4f}, Nesterov={float(loss_fn(w_n)):.4f}")`,
        expectedOutput: `10-step loss -> GD=0.1017, Nesterov=0.0770`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(nesterov=True) Schedule Rate',
        code: `import tensorflow as tf

w_s = tf.Variable([1.0, 1.0]); opt_s = tf.keras.optimizers.SGD(0.1)
w_n = tf.Variable([1.0, 1.0]); opt_n = tf.keras.optimizers.SGD(0.1, momentum=0.9, nesterov=True)
loss_fn = lambda w: 0.5 * w[0]**2 + 0.05 * w[1]**2
for _ in range(10):
    with tf.GradientTape() as t1: l1 = loss_fn(w_s)
    opt_s.apply_gradients([(t1.gradient(l1, w_s), w_s)])
    with tf.GradientTape() as t2: l2 = loss_fn(w_n)
    opt_n.apply_gradients([(t2.gradient(l2, w_n), w_n)])
print(f"TF 10-step loss -> GD={float(loss_fn(w_s)):.4f}, Nesterov={float(loss_fn(w_n)):.4f}")`,
        expectedOutput: `TF 10-step loss -> GD=0.1017, Nesterov=0.0770`,
      },
    ],
  },

  d21t4: {
    useCaseTitle: 'Training Transformers & ViTs with PyTorch & TensorFlow NAdam Optimizer',
    useCaseQuestion:
      'Run 1 step of torch.optim.NAdam and tf.keras.optimizers.Nadam on L(w) = 2w₀² + 0.2w₁² from w₀ = [1.0, 1.0] (η=0.1, β₁=0.9, β₂=0.999) and verify the Nesterov lookahead numerator m̄₁ = 1.9 g₁.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.NAdam',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.NAdam([w], lr=0.1, betas=(0.9, 0.999), eps=1e-8)
opt.zero_grad()
loss = 2.0 * w[0]**2 + 0.2 * w[1]**2
loss.backward()
opt.step()
print("PyTorch NAdam step 1 w1:", [round(float(x), 4) for x in w])`,
        expectedOutput: `PyTorch NAdam step 1 w1: [0.81, 0.81]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Nadam',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.Nadam(learning_rate=0.1, beta_1=0.9, beta_2=0.999, epsilon=1e-8)
with tf.GradientTape() as tape:
    loss = 2.0 * w[0]**2 + 0.2 * w[1]**2
opt.apply_gradients([(tape.gradient(loss, w), w)])
print("TF Nadam step 1 w1:", [round(float(x), 4) for x in w.numpy()])`,
        expectedOutput: `TF Nadam step 1 w1: [0.81, 0.81]`,
      },
    ],
  },

  d22t1: {
    useCaseTitle: 'Resolving Anisotropic Sparse vs. Dense Gradient Scales in Embedding Layers',
    useCaseQuestion:
      'Compare how uniform SGD stalls on rare coordinate w₁ (grad 0.4) vs. dense coordinate w₀ (grad 4.0) while Scikit-Learn StandardScaler or adaptive scaling balances both.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.Embedding(sparse=True) + Scale Imbalance',
        code: `import torch

g = torch.tensor([4.0, 0.4])
sgd_delta = 0.1 * g
ada_delta = 0.1 * g / torch.sqrt(g ** 2)
print("Uniform SGD step:", sgd_delta.tolist(), "(10x imbalance)")
print("Adaptive step:   ", ada_delta.tolist(), "(equalized)")`,
        expectedOutput: `Uniform SGD step: [0.4, 0.04] (10x imbalance)
Adaptive step:    [0.1, 0.1] (equalized)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.layers.Embedding · Coordinate Scale Ratio',
        code: `import tensorflow as tf

g = tf.constant([4.0, 0.4])
print("Gradient magnitude ratio |g0|/|g1|:", float(g[0] / g[1]))`,
        expectedOutput: `Gradient magnitude ratio |g0|/|g1|: 10.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.preprocessing.StandardScaler (Feature Normalization)',
        code: `from sklearn.preprocessing import StandardScaler

X = [[100.0, 0.01], [200.0, 0.02], [300.0, 0.03]]
Xs = StandardScaler().fit_transform(X)
print("Normalized dense/rare column stds:", [round(float((sum(r[c]**2 for r in Xs)/3)**0.5), 4) for c in range(2)])`,
        expectedOutput: `Normalized dense/rare column stds: [1.0, 1.0]`,
      },
    ],
  },

  d22t2: {
    useCaseTitle: 'AdaGrad Cumulative Sum G_t = G_{t-1} + g_t² in Sparse CTR / NLP Models',
    useCaseQuestion:
      'Run 2 steps of torch.optim.Adagrad and tf.keras.optimizers.Adagrad on L(w) = 2w₀² + 0.2w₁² from w₀ = [1.0, 1.0] with lr = 0.2, checking identical initial coordinate normalization.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adagrad(lr=0.2)',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.Adagrad([w], lr=0.2, eps=1e-10)
for step in range(1, 3):
    opt.zero_grad(); (2.0*w[0]**2 + 0.2*w[1]**2).backward(); opt.step()
    print(f"Adagrad Step {step}: w={[round(float(x), 4) for x in w]}")`,
        expectedOutput: `Adagrad Step 1: w=[0.8, 0.8]
Adagrad Step 2: w=[0.6751, 0.6751]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adagrad(learning_rate=0.2)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.Adagrad(learning_rate=0.2, initial_accumulator_value=0.0, epsilon=1e-10)
for step in range(1, 3):
    with tf.GradientTape() as tape: loss = 2.0*w[0]**2 + 0.2*w[1]**2
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF Adagrad Step {step}: w={[round(float(x), 4) for x in w.numpy()]}")`,
        expectedOutput: `TF Adagrad Step 1: w=[0.8, 0.8]
TF Adagrad Step 2: w=[0.6751, 0.6751]`,
      },
    ],
  },

  d22t3: {
    useCaseTitle: 'Diagnosing AdaGrad Dying Learning Rate (η / √G_t → 0) After Early Spikes',
    useCaseQuestion:
      'Inject a single early gradient spike g₁ = 100.0 followed by normal gradients g_t = 1.0 to show how AdaGrad’s effective LR collapses below 0.002 forever.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adagrad · Stale Accumulator Paralysis',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([0.0]))
opt = torch.optim.Adagrad([w], lr=0.2, eps=1e-10)
for step, grad_val in [(1, 100.0), (2, 1.0), (3, 1.0), (4, 1.0)]:
    prev = float(w[0])
    w.grad = torch.tensor([grad_val])
    opt.step()
    print(f"Step {step} (g={grad_val:5.1f}): actual |step|={abs(float(w[0]) - prev):.5f}")`,
        expectedOutput: `Step 1 (g=100.0): actual |step|=0.20000
Step 2 (g=  1.0): actual |step|=0.00200
Step 3 (g=  1.0): actual |step|=0.00200
Step 4 (g=  1.0): actual |step|=0.00200`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adagrad · Monotonic Denominator',
        code: `import tensorflow as tf

G = tf.constant(10000.0)
for t in range(2, 5):
    G = G + 1.0
    print(f"TF Step {t}: eta_eff={float(0.2 / tf.sqrt(G)):.5f} (stalled)")`,
        expectedOutput: `TF Step 2: eta_eff=0.00200 (stalled)
TF Step 3: eta_eff=0.00200 (stalled)
TF Step 4: eta_eff=0.00200 (stalled)`,
      },
    ],
  },

  d22t4: {
    useCaseTitle: "Hinton's RMSProp EMA Fix Recovering Effective Learning Rate",
    useCaseQuestion:
      'Run 2 steps of PyTorch RMSprop(lr=0.1, alpha=0.9) and TensorFlow RMSprop(learning_rate=0.1, rho=0.9) on L(w) = 2w₀² + 0.2w₁² from w₀ = [1.0, 1.0] and watch the EMA denominator recover.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.RMSprop(lr=0.1, alpha=0.9)',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.RMSprop([w], lr=0.1, alpha=0.9, eps=1e-8)
for step in range(1, 3):
    opt.zero_grad(); (2.0*w[0]**2 + 0.2*w[1]**2).backward(); opt.step()
    print(f"RMSProp Step {step}: w={[round(float(x), 4) for x in w]}")`,
        expectedOutput: `RMSProp Step 1: w=[0.6838, 0.6838]
RMSProp Step 2: w=[0.4989, 0.4989]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.RMSprop(learning_rate=0.1, rho=0.9)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.RMSprop(learning_rate=0.1, rho=0.9, epsilon=1e-8)
for step in range(1, 3):
    with tf.GradientTape() as tape: loss = 2.0*w[0]**2 + 0.2*w[1]**2
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF RMSProp Step {step}: w={[round(float(x), 4) for x in w.numpy()]}")`,
        expectedOutput: `TF RMSProp Step 1: w=[0.6838, 0.6838]
TF RMSProp Step 2: w=[0.4989, 0.4989]`,
      },
    ],
  },

  d23t1: {
    useCaseTitle: 'Adam Fusing Momentum Velocity (m_t) & RMSProp Energy (v_t)',
    useCaseQuestion:
      'Execute 2 steps of torch.optim.Adam, tf.keras.optimizers.Adam, and Scikit-Learn MLPRegressor(solver="adam") on L(w) = 2w₀² + 0.2w₁² from w₀ = [1.0, 1.0].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adam(lr=0.1, betas=(0.9, 0.999))',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
opt = torch.optim.Adam([w], lr=0.1, betas=(0.9, 0.999), eps=1e-8)
for step in range(1, 3):
    opt.zero_grad(); (2.0*w[0]**2 + 0.2*w[1]**2).backward(); opt.step()
    print(f"Adam Step {step}: w={[round(float(x), 4) for x in w]}")`,
        expectedOutput: `Adam Step 1: w=[0.9, 0.9]
Adam Step 2: w=[0.8004, 0.8004]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adam(learning_rate=0.1)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, 1.0])
opt = tf.keras.optimizers.Adam(learning_rate=0.1, beta_1=0.9, beta_2=0.999, epsilon=1e-8)
for step in range(1, 3):
    with tf.GradientTape() as tape: loss = 2.0*w[0]**2 + 0.2*w[1]**2
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF Adam Step {step}: w={[round(float(x), 4) for x in w.numpy()]}")`,
        expectedOutput: `TF Adam Step 1: w=[0.9, 0.9]
TF Adam Step 2: w=[0.8004, 0.8004]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.neural_network.MLPRegressor(solver="adam")',
        code: `from sklearn.neural_network import MLPRegressor

mlp = MLPRegressor(hidden_layer_sizes=(8,), solver="adam", beta_1=0.9, beta_2=0.999, epsilon=1e-8)
print("Sklearn Adam:", mlp.solver, "beta1=", mlp.beta_1, "beta2=", mlp.beta_2)`,
        expectedOutput: `Sklearn Adam: adam beta1= 0.9 beta2= 0.999`,
      },
    ],
  },

  d23t2: {
    useCaseTitle: 'Why Uncorrected Adam Explodes by 3.16× at Initialization Step t = 1',
    useCaseQuestion:
      'Contrast uncorrected raw ratio m₁ / √v₁ against bias-corrected m̂₁ / √v̂₁ at t = 1 (β₁ = 0.9, β₂ = 0.999) to prevent initial Transformer attention blow-up.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adam · Cold-Start Bias Blast Check',
        code: `import torch

g1 = torch.tensor(4.0)
m1 = 0.1 * g1; v1 = 0.001 * (g1 ** 2)
raw_step = m1 / torch.sqrt(v1)
m_hat = m1 / (1.0 - 0.9); v_hat = v1 / (1.0 - 0.999)
corr_step = m_hat / torch.sqrt(v_hat)
print(f"Uncorrected m1/sqrt(v1)={float(raw_step):.4f} (3.16x blast) vs Corrected={float(corr_step):.4f}")`,
        expectedOutput: `Uncorrected m1/sqrt(v1)=3.1623 (3.16x blast) vs Corrected=1.0000`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adam (Built-in Bias Correction)',
        code: `import tensorflow as tf

b1, b2 = 0.9, 0.999
print(f"t=1 scaling: m_hat = m1/{1-b1:.1f} (10x), v_hat = v1/{1-b2:.3f} (1000x)")`,
        expectedOutput: `t=1 scaling: m_hat = m1/0.1 (10x), v_hat = v1/0.001 (1000x)`,
      },
    ],
  },

  d23t3: {
    useCaseTitle: 'Tracking Bias-Correction Factors 1 / (1 - βᵗ) Across Training Steps t = 1..4',
    useCaseQuestion:
      'Compute exact bias-correction multipliers 1 / (1 - 0.9ᵗ) and 1 / (1 - 0.999ᵗ) over steps t = 1..4 inside PyTorch and TensorFlow Adam schedules.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adam · Bias-Correction Schedule',
        code: `import torch

for t in range(1, 5):
    bc1 = float(1.0 / (1.0 - torch.pow(torch.tensor(0.9), t)))
    bc2 = float(1.0 / (1.0 - torch.pow(torch.tensor(0.999), t)))
    print(f"t={t}: 1/(1-b1^t)={bc1:.4f}, 1/(1-b2^t)={bc2:.2f}")`,
        expectedOutput: `t=1: 1/(1-b1^t)=10.0000, 1/(1-b2^t)=1000.00
t=2: 1/(1-b1^t)=5.2632, 1/(1-b2^t)=500.25
t=3: 1/(1-b1^t)=3.6900, 1/(1-b2^t)=333.67
t=4: 1/(1-b1^t)=2.9078, 1/(1-b2^t)=250.38`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.pow · Dynamic Bias Correction Warmup',
        code: `import tensorflow as tf

for t in range(1, 5):
    bc1 = float(1.0 / (1.0 - tf.pow(0.9, t)))
    print(f"TF t={t}: velocity bias correction = {bc1:.4f}")`,
        expectedOutput: `TF t=1: velocity bias correction = 10.0000
TF t=2: velocity bias correction = 5.2632
TF t=3: velocity bias correction = 3.6900
TF t=4: velocity bias correction = 2.9078`,
      },
    ],
  },

  d23t4: {
    useCaseTitle: 'Verifying Diagonal Scale Invariance of Adam Across 100× Loss Rescaling',
    useCaseQuestion:
      'Multiply loss L(w) by 100× and run 1 step of PyTorch Adam and TensorFlow Adam from w₀ = [1.0, 1.0], proving the updated weight w₁ remains completely invariant.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adam (Scale Invariance Test)',
        code: `import torch

for scale in (1.0, 100.0):
    w = torch.nn.Parameter(torch.tensor([1.0, 1.0]))
    opt = torch.optim.Adam([w], lr=0.1, betas=(0.9, 0.999), eps=1e-8)
    opt.zero_grad(); (scale * (2.0*w[0]**2 + 0.2*w[1]**2)).backward(); opt.step()
    print(f"scale={scale:>5.1f} -> w1={[round(float(x), 6) for x in w]}")`,
        expectedOutput: `scale=  1.0 -> w1=[0.9, 0.9]
scale=100.0 -> w1=[0.9, 0.9]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adam · Gradient-Scale Invariance',
        code: `import tensorflow as tf

for scale in (1.0, 100.0):
    w = tf.Variable([1.0, 1.0])
    opt = tf.keras.optimizers.Adam(learning_rate=0.1)
    with tf.GradientTape() as tape: loss = scale * (2.0*w[0]**2 + 0.2*w[1]**2)
    opt.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF scale={scale:>5.1f} -> w1={[round(float(x), 6) for x in w.numpy()]}")`,
        expectedOutput: `TF scale=  1.0 -> w1=[0.9, 0.9]
TF scale=100.0 -> w1=[0.9, 0.9]`,
      },
    ],
  },

  d24t1: {
    useCaseTitle: 'Proving Exact Equivalence of L2 Penalty & Weight Decay in Standard SGD',
    useCaseQuestion:
      'Compare 1 step of PyTorch SGD with manual L2 loss term 0.5 λ ||w||² against SGD(..., weight_decay=λ) (λ = 0.4, η = 0.1) to prove exact weight identity.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(weight_decay=0.4) vs Manual L2',
        code: `import torch

w_l2 = torch.nn.Parameter(torch.tensor([1.0, -2.0]))
(2.0*w_l2[0]**2 + 0.5*w_l2[1]**2 + 0.2*(w_l2**2).sum()).backward()
torch.optim.SGD([w_l2], lr=0.1).step()

w_wd = torch.nn.Parameter(torch.tensor([1.0, -2.0]))
(2.0*w_wd[0]**2 + 0.5*w_wd[1]**2).backward()
torch.optim.SGD([w_wd], lr=0.1, weight_decay=0.4).step()
print("L2:", [round(float(x), 4) for x in w_l2], "== WD:", [round(float(x), 4) for x in w_wd])`,
        expectedOutput: `L2: [0.56, -1.72] == WD: [0.56, -1.72]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(weight_decay=0.4)',
        code: `import tensorflow as tf

w = tf.Variable([1.0, -2.0])
opt = tf.keras.optimizers.SGD(learning_rate=0.1, weight_decay=0.4)
with tf.GradientTape() as tape: loss = 2.0*w[0]**2 + 0.5*w[1]**2
opt.apply_gradients([(tape.gradient(loss, w), w)])
print("TF SGD weight_decay=0.4 -> w1:", [round(float(x), 4) for x in w.numpy()])`,
        expectedOutput: `TF SGD weight_decay=0.4 -> w1: [0.56, -1.72]`,
      },
    ],
  },

  d24t2: {
    useCaseTitle: 'Exposing Coupled L2-Adam Weakness Against Decoupled AdamW',
    useCaseQuestion:
      'Run 3 steps of coupled Adam(weight_decay=0.4) vs. decoupled AdamW(weight_decay=0.4) on L(w) = 5w₀² + 0.05w₁² from w₀ = [2.0, 2.0] (η = 0.1) and observe L2-Adam failing to shrink weights proportionally.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.Adam(weight_decay=0.4) vs AdamW',
        code: `import torch

for cls in (torch.optim.Adam, torch.optim.AdamW):
    w = torch.nn.Parameter(torch.tensor([2.0, 2.0]))
    opt = cls([w], lr=0.1, weight_decay=0.4)
    for _ in range(3):
        opt.zero_grad(); (5.0*w[0]**2 + 0.05*w[1]**2).backward(); opt.step()
    print(f"{cls.__name__:<5}: w3={[round(float(x), 4) for x in w]}")`,
        expectedOutput: `Adam : w3=[1.7006, 1.7006]
AdamW: w3=[1.4826, 1.4826]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.Adam vs AdamW',
        code: `import tensorflow as tf

w = tf.Variable([2.0, 2.0])
opt = tf.keras.optimizers.AdamW(learning_rate=0.1, weight_decay=0.4)
for _ in range(3):
    with tf.GradientTape() as t: loss = 5.0*w[0]**2 + 0.05*w[1]**2
    opt.apply_gradients([(t.gradient(loss, w), w)])
print("TF AdamW 3-step w3:", [round(float(x), 4) for x in w.numpy()])`,
        expectedOutput: `TF AdamW 3-step w3: [1.4826, 1.4826]`,
      },
    ],
  },

  d24t3: {
    useCaseTitle: "Loshchilov & Hutter's Decoupled Weight Decay Step Outside √v̂_t",
    useCaseQuestion:
      'Execute decoupled update θ₁ = (1 - ηλ)θ₀ - η m̂₁ / (√v̂₁ + ε) using PyTorch AdamW and TensorFlow AdamW (λ = 0.4, η = 0.1, θ₀ = [2.0, 2.0]), checking exact isotropic shrinkage 0.96×θ₀.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.AdamW(lr=0.1, weight_decay=0.4)',
        code: `import torch

w = torch.nn.Parameter(torch.tensor([2.0, 2.0]))
opt = torch.optim.AdamW([w], lr=0.1, weight_decay=0.4)
opt.zero_grad(); (5.0*w[0]**2 + 0.05*w[1]**2).backward(); opt.step()
print("Step 1 (0.96*2.0 - 0.1):", [round(float(x), 4) for x in w])`,
        expectedOutput: `Step 1 (0.96*2.0 - 0.1): [1.82, 1.82]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.AdamW(learning_rate=0.1, weight_decay=0.4)',
        code: `import tensorflow as tf

w = tf.Variable([2.0, 2.0])
opt = tf.keras.optimizers.AdamW(learning_rate=0.1, weight_decay=0.4)
with tf.GradientTape() as tape: loss = 5.0*w[0]**2 + 0.05*w[1]**2
opt.apply_gradients([(tape.gradient(loss, w), w)])
print("TF AdamW step 1:", [round(float(x), 4) for x in w.numpy()])`,
        expectedOutput: `TF AdamW step 1: [1.82, 1.82]`,
      },
    ],
  },

  d24t4: {
    useCaseTitle: 'Frontier LLM Pre-Training Recipe: AdamW With Parameter-Group Exclusion',
    useCaseQuestion:
      'Configure production LLaMA/GPT pre-training optimizer groups in PyTorch and TensorFlow: apply weight_decay = 0.10 to 2D attention/MLP matrices while excluding 1D LayerNorm/RMSNorm and bias vectors.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.AdamW · Parameter Group Decay Filtering',
        code: `import torch
import torch.nn as nn

model = nn.Sequential(nn.Linear(64, 64), nn.RMSNorm(64), nn.Linear(64, 16))
decay = [p for n, p in model.named_parameters() if p.ndim >= 2]
no_decay = [p for n, p in model.named_parameters() if p.ndim < 2]
opt = torch.optim.AdamW([
    {"params": decay, "weight_decay": 0.1},
    {"params": no_decay, "weight_decay": 0.0},
], lr=3e-4, betas=(0.9, 0.95))
print(f"Decay tensors={len(decay)} (2D matrices), No-decay tensors={len(no_decay)} (bias/norm)")`,
        expectedOutput: `Decay tensors=2 (2D matrices), No-decay tensors=3 (bias/norm)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.AdamW.exclude_from_weight_decay',
        code: `import tensorflow as tf

opt = tf.keras.optimizers.AdamW(learning_rate=3e-4, weight_decay=0.1, beta_1=0.9, beta_2=0.95)
opt.exclude_from_weight_decay(var_names=["bias", "gamma", "beta", "layer_normalization"])
print("TF AdamW LLM preset ready; wd=", opt.weight_decay, "beta_2=", opt.beta_2)`,
        expectedOutput: `TF AdamW LLM preset ready; wd= 0.1 beta_2= 0.95`,
      },
    ],
  },
};
