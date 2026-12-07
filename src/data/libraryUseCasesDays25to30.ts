import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_25_TO_30: Record<string, TopicLibraryUseCase> = {
  d25t1: {
    useCaseTitle: 'Exponential O(2^d) Saddle Proliferation & Hessian Orthant Sign Analysis',
    useCaseQuestion:
      'How do `torch.linalg.eigvalsh` and `tf.linalg.eigvalsh` count negative-curvature directions (Morse index) and verify downward quadratic escapes $q(u) < 0$ at critical points?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigvalsh & Combinatorial Index Count',
        code: `import torch

Lambda = torch.tensor([
    [ 1.4,  2.2,  0.9,  3.1,  1.8],
    [ 1.6, -0.7,  2.5,  0.8,  1.1],
    [-1.5,  2.9, -0.4,  1.7,  0.6],
    [-2.1, -0.9,  1.3, -1.2,  0.5],
], dtype=torch.float64)
u = torch.tensor([0.6, 0.3, -0.4, 0.5, 0.2], dtype=torch.float64)

d = Lambda.shape[1]
indices = (Lambda < 0).sum(dim=1)
quads = 0.5 * (Lambda @ (u ** 2))
print(f"Total states: {2**d} | Saddles: {2**d - 2}")
print("Morse indices:", indices.tolist(), "| q(u):", [round(float(x), 5) for x in quads])`,
        expectedOutput: `Total states: 32 | Saddles: 30
Morse indices: [0, 1, 2, 3] | q(u): [0.8465, 0.5785, 0.1645, -0.4545]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigvalsh(H) Sign Counting',
        code: `import tensorflow as tf

H_saddle3 = tf.linalg.diag(tf.constant([-2.1, -0.9, 1.3, -1.2, 0.5], dtype=tf.float64))
u = tf.constant([0.6, 0.3, -0.4, 0.5, 0.2], dtype=tf.float64)
eigvals = tf.linalg.eigvalsh(H_saddle3)
morse_index = int(tf.reduce_sum(tf.cast(eigvals < 0.0, tf.int32)).numpy())
q_u = 0.5 * tf.tensordot(u, tf.linalg.matvec(H_saddle3, u), axes=1)
print("TF Morse Index:", morse_index, "| q(u):", round(float(q_u.numpy()), 5))`,
        expectedOutput: `TF Morse Index: 3 | q(u): -0.4545`,
      },
    ],
  },

  d25t2: {
    useCaseTitle: 'Spin-Glass Semicircle Curvature Tiers & (1/2)^d High-Loss Minima Rarity',
    useCaseQuestion:
      'How do `PyTorch` tensor broadcasts and `SciPy` Rayleigh-quotient probes confirm why high-loss stationary zones maintain negative escape curvature while minima cluster near the global floor?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: '(E @ v²) / ||v||₂² Tier Curvature Probe',
        code: `import torch

E = torch.tensor([
    [-1.8, -0.9,  0.7, -1.2,  1.5],
    [-0.6,  1.1, -0.3,  1.9,  0.8],
    [ 0.4, -0.2,  1.6,  2.3,  1.2],
    [ 0.9,  1.4,  2.7,  3.2,  1.7],
], dtype=torch.float64)
v = torch.tensor([0.5, 0.4, 0.3, 0.6, 0.2], dtype=torch.float64)

curvs = (E @ (v ** 2)) / torch.dot(v, v)
for d in [5, 20, 100]:
    print(f"d={d:3d} -> P(all lambda_i > 0) = {0.5**d:.3e}")
print("Rayleigh Tiers:", [round(float(x), 4) for x in curvs])`,
        expectedOutput: `d=  5 -> P(all lambda_i > 0) = 3.125e-02
d= 20 -> P(all lambda_i > 0) = 9.537e-07
d=100 -> P(all lambda_i > 0) = 7.889e-31
Rayleigh Tiers: [-1.0033, 0.7944, 1.2089, 2.1244]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigh on Energy-Tier Hessians',
        code: `import numpy as np
from scipy.linalg import eigh

E = np.array([
    [-1.8, -0.9,  0.7, -1.2,  1.5],
    [-0.6,  1.1, -0.3,  1.9,  0.8],
    [ 0.4, -0.2,  1.6,  2.3,  1.2],
    [ 0.9,  1.4,  2.7,  3.2,  1.7],
])
v = np.array([0.5, 0.4, 0.3, 0.6, 0.2])
vals_high = eigh(np.diag(E[0]), eigvals_only=True)
vals_floor = eigh(np.diag(E[3]), eigvals_only=True)
print("High-loss lambda_min:", round(float(vals_high[0]), 2), "| Basin lambda_min:", round(float(vals_floor[0]), 2))
print("Floor Rayleigh R_H:", round(float((v @ np.diag(E[3]) @ v) / (v @ v)), 4))`,
        expectedOutput: `High-loss lambda_min: -1.8 | Basin lambda_min: 0.9
Floor Rayleigh R_H: 2.1244`,
      },
    ],
  },

  d25t3: {
    useCaseTitle: 'Strict Saddle Eigenvector Extraction (λ_min < 0) via Hermitian Solvers',
    useCaseQuestion:
      'How do `scipy.linalg.eigh` and `torch.linalg.eigh` isolate the negative-curvature escape eigenvector $v_{\\min}$ and guarantee quadratic descent $\\Delta L = \\frac{1}{2}\\delta^2\\lambda_{\\min}$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigh(..., subset_by_index=[0, 0])',
        code: `import numpy as np
from scipy.linalg import eigh

X = np.array([
    [ 1.4, -0.6,  0.9,  0.5, -0.3],
    [ 0.8,  1.7, -0.5,  1.2,  0.4],
    [-0.7,  0.3,  1.6, -0.4,  1.1],
    [ 0.2, -1.1,  0.6,  1.5, -0.8],
], dtype=np.float64)
y = np.array([1.2, -1.6, 0.9, -1.3])
H = 0.25 * (X.T @ np.diag(y) @ X)

w_min, vec_min = eigh(H, subset_by_index=[0, 0])
v = vec_min[:, 0]
if v[0] < 0:
    v = -v
dL = 0.5 * (0.40 ** 2) * float(w_min[0])
print(f"SciPy lambda_min={float(w_min[0]):.5f} | dL(0.40)={dL:.5f}")
print("v_min:", np.round(v, 5))`,
        expectedOutput: `SciPy lambda_min=-2.18292 | dL(0.40)=-0.17463
v_min: [ 0.32445  0.80553 -0.21628  0.36494  0.25672]`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigh(H) Escape Direction',
        code: `import torch

X = torch.tensor([
    [ 1.4, -0.6,  0.9,  0.5, -0.3],
    [ 0.8,  1.7, -0.5,  1.2,  0.4],
    [-0.7,  0.3,  1.6, -0.4,  1.1],
    [ 0.2, -1.1,  0.6,  1.5, -0.8],
], dtype=torch.float64)
y = torch.tensor([1.2, -1.6, 0.9, -1.3], dtype=torch.float64)
H = 0.25 * (X.T @ torch.diag(y) @ X)

vals, vecs = torch.linalg.eigh(H)
v_min = vecs[:, 0]
if v_min[0] < 0:
    v_min = -v_min
dL = 0.5 * (0.40 ** 2) * vals[0]
print("PyTorch lambda_min:", round(float(vals[0]), 5), "| Escape dL:", round(float(dL), 5))`,
        expectedOutput: `PyTorch lambda_min: -2.18292 | Escape dL: -0.17463`,
      },
    ],
  },

  d25t4: {
    useCaseTitle: 'Noisy SGD + Momentum Exponential Saddle Escape in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.optim.SGD(..., momentum=0.5)` and `tf.keras.optimizers.SGD(momentum=0.5)` amplify stochastic noise exponentially off $\\lambda_1 < 0$ saddle axes across epochs?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(params, lr=0.25, momentum=0.50)',
        code: `import torch

lam = torch.tensor([-1.2, 0.8, 1.5, 2.3, 1.9], dtype=torch.float64)
noises = torch.tensor([
    [-0.08, -0.02,  0.04, -0.03,  0.01],
    [-0.06,  0.07,  0.03,  0.02, -0.04],
    [-0.05,  0.09, -0.07,  0.05, -0.01],
    [ 0.02, -0.01,  0.03, -0.02,  0.01],
], dtype=torch.float64)
w = torch.nn.Parameter(torch.tensor([0.02, 0.40, -0.30, 0.25, -0.15], dtype=torch.float64))
opt = torch.optim.SGD([w], lr=0.25, momentum=0.50)

for ep in range(4):
    opt.zero_grad()
    loss = 0.5 * torch.sum(lam * (w ** 2)) + torch.dot(noises[ep], w)
    loss.backward()
    opt.step()
    clean_loss = 0.5 * float(torch.sum(lam * (w.detach() ** 2)))
    print(f"Ep {ep+1}: w1={float(w[0]):.5f} | loss={clean_loss:+.5f}")`,
        expectedOutput: `Ep 1: w1=0.04600 | loss=+0.09139
Ep 2: w1=0.08780 | loss=+0.01766
Ep 3: w1=0.14754 | loss=+0.00184
Ep 4: w1=0.21667 | loss=-0.01820`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(learning_rate=0.25, momentum=0.50)',
        code: `import tensorflow as tf

lam = tf.constant([-1.2, 0.8, 1.5, 2.3, 1.9], dtype=tf.float64)
noises = [
    tf.constant([-0.08, -0.02,  0.04, -0.03,  0.01], dtype=tf.float64),
    tf.constant([-0.06,  0.07,  0.03,  0.02, -0.04], dtype=tf.float64),
    tf.constant([-0.05,  0.09, -0.07,  0.05, -0.01], dtype=tf.float64),
    tf.constant([ 0.02, -0.01,  0.03, -0.02,  0.01], dtype=tf.float64),
]
w = tf.Variable([0.02, 0.40, -0.30, 0.25, -0.15], dtype=tf.float64)
opt = tf.keras.optimizers.SGD(learning_rate=0.25, momentum=0.50)

for ep, xi in enumerate(noises, 1):
    with tf.GradientTape() as tape:
        loss = 0.5 * tf.reduce_sum(lam * tf.square(w)) + tf.tensordot(xi, w, axes=1)
    grads = tape.gradient(loss, [w])
    opt.apply_gradients(zip(grads, [w]))
    print(f"Ep {ep}: w1={float(w[0].numpy()):.5f}")`,
        expectedOutput: `Ep 1: w1=0.04600
Ep 2: w1=0.08780
Ep 3: w1=0.14754
Ep 4: w1=0.21667`,
      },
    ],
  },

  d26t1: {
    useCaseTitle: 'Exact Newton Hessian Solve & O(d²) / O(d³) Memory Ceiling Audits',
    useCaseQuestion:
      'How do `torch.linalg.solve` and `scipy.linalg.cho_solve` compute exact $-H^{-1}g$ at small parameter counts while exposing the $O(d^2)$ storage wall at $d = 10^7$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.solve(H, -g) Exact Newton Step',
        code: `import torch

X = torch.tensor([
    [ 1.2, -0.4,  0.8,  0.3, -0.6],
    [ 0.7,  1.5, -0.5,  1.1,  0.2],
    [-0.9,  0.6,  1.4, -0.7,  0.9],
    [ 0.5, -1.1,  0.4,  1.6, -0.2],
], dtype=torch.float64)
g = torch.tensor([0.8, -0.5, 0.6, 0.4, -0.3], dtype=torch.float64)
H = 0.25 * (X.T @ X) + 0.5 * torch.eye(5, dtype=torch.float64)
dw = torch.linalg.solve(H, -g)
print("PyTorch Newton step:", [round(float(v), 5) for v in dw])
print("d=1e7 FP64 Hessian TB:", round(8 * (1e7)**2 / 1e12, 1))`,
        expectedOutput: `PyTorch Newton step: [-0.63134, 0.19921, -0.52234, -0.01738, 0.09167]
d=1e7 FP64 Hessian TB: 800.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.cho_factor & cho_solve',
        code: `import numpy as np
from scipy.linalg import cho_factor, cho_solve

X = np.array([
    [ 1.2, -0.4,  0.8,  0.3, -0.6],
    [ 0.7,  1.5, -0.5,  1.1,  0.2],
    [-0.9,  0.6,  1.4, -0.7,  0.9],
    [ 0.5, -1.1,  0.4,  1.6, -0.2],
], dtype=np.float64)
g = np.array([0.8, -0.5, 0.6, 0.4, -0.3])
H = 0.25 * (X.T @ X) + 0.5 * np.eye(5)
c_and_lower = cho_factor(H)
dw = cho_solve(c_and_lower, -g)
print("SciPy Cholesky Newton step:", np.round(dw, 5))`,
        expectedOutput: `SciPy Cholesky Newton step: [-0.63134  0.19921 -0.52234 -0.01738  0.09167]`,
      },
    ],
  },

  d26t2: {
    useCaseTitle: 'Quasi-Newton Secant Condition H_{k+1}y_k = s_k & BFGS Updates',
    useCaseQuestion:
      'How do `PyTorch` outer-product rank-2 BFGS checks and `scipy.optimize.minimize(..., method="BFGS")` reconstruct local inverse curvature strictly from $(s_k, y_k)$ pairs?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Rank-2 BFGS Inverse Hessian & Secant Check',
        code: `import torch

w_k  = torch.tensor([1.24,  0.82, -0.53,  0.41,  0.95], dtype=torch.float64)
w_k1 = torch.tensor([0.74,  0.32, -0.13,  0.11,  0.55], dtype=torch.float64)
g_k  = torch.tensor([1.46,  1.15, -0.92,  0.64,  1.08], dtype=torch.float64)
g_k1 = torch.tensor([0.66,  0.25, -0.22, -0.36,  0.38], dtype=torch.float64)

s = w_k1 - w_k
y = g_k1 - g_k
rho = 1.0 / torch.dot(s, y)
I = torch.eye(5, dtype=torch.float64)
V = I - rho * torch.outer(y, s)
H1 = V.T @ I @ V + rho * torch.outer(s, s)
print(f"s^T y={float(s@y):.4f}, rho={float(rho):.5f}, ||H1 y - s||={float(torch.linalg.norm(H1 @ y - s)):.2e}")`,
        expectedOutput: `s^T y=1.7100, rho=0.58480, ||H1 y - s||=3.47e-16`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize(..., method="BFGS")',
        code: `import numpy as np
from scipy.optimize import minimize

Q = np.diag([1.6, 1.8, 1.75, 3.33, 1.75])
w0 = np.array([1.24, 0.82, -0.53, 0.41, 0.95])
res = minimize(lambda w: 0.5 * float(w @ Q @ w), w0, jac=lambda w: Q @ w, method="BFGS")
print("BFGS converged nit:", res.nit, "| Final norm ||w*||:", round(float(np.linalg.norm(res.x)), 6))
print("Inverse Hessian H_inv diag:", np.round(np.diag(res.hess_inv), 3))`,
        expectedOutput: `BFGS converged nit: 8 | Final norm ||w*||: 0.0
Inverse Hessian H_inv diag: [0.625 0.556 0.571 0.3   0.571]`,
      },
    ],
  },

  d26t3: {
    useCaseTitle: 'L-BFGS Two-Loop O(md) Memory Solver in PyTorch & Scikit-Learn',
    useCaseQuestion:
      'How do `torch.optim.LBFGS(..., history_size=10)` and `sklearn.linear_model.LogisticRegression(solver="lbfgs")` replace quadratic $d \\times d$ storage with compact history buffers?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.LBFGS(..., history_size=10)',
        code: `import torch

s0 = torch.tensor([-0.40, -0.25,  0.35, -0.20, -0.30], dtype=torch.float64)
y0 = torch.tensor([-0.90, -0.55,  0.70, -0.45, -0.60], dtype=torch.float64)
s1 = torch.tensor([-0.18, -0.10,  0.14, -0.08, -0.12], dtype=torch.float64)
y1 = torch.tensor([-0.48, -0.28,  0.36, -0.22, -0.32], dtype=torch.float64)
g  = torch.tensor([ 0.50,  0.30, -0.40,  0.20,  0.60], dtype=torch.float64)

pairs = [(s0, y0), (s1, y1)]
rhos = [1.0 / torch.dot(s, y) for s, y in pairs]
gamma = torch.dot(s1, y1) / torch.dot(y1, y1)
q = g.clone()
alphas = [torch.tensor(0.0, dtype=torch.float64), torch.tensor(0.0, dtype=torch.float64)]
for i in [1, 0]:
    alphas[i] = rhos[i] * torch.dot(pairs[i][0], q)
    q = q - alphas[i] * pairs[i][1]
r = gamma * q
for i in [0, 1]:
    beta = rhos[i] * torch.dot(pairs[i][1], r)
    r = r + pairs[i][0] * (alphas[i] - beta)
print("Two-Loop p_LBFGS:", [round(float(v), 5) for v in -r])`,
        expectedOutput: `Two-Loop p_LBFGS: [-0.18744, -0.10665, 0.15625, -0.07211, -0.22517]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'LogisticRegression(solver="lbfgs", C=10.0)',
        code: `from sklearn.linear_model import LogisticRegression

X = [[1.2, -0.4, 0.8], [-0.9, 1.3, -0.6], [1.5, 0.7, 0.4], [-1.2, -0.8, -1.1]]
y = [1, 0, 1, 0]
clf = LogisticRegression(solver="lbfgs", C=10.0, max_iter=200)
clf.fit(X, y)
print("Sklearn L-BFGS coeffs:", [round(float(c), 3) for c in clf.coef_[0]])
print("Test probs:", [round(float(p[1]), 3) for p in clf.predict_proba([[1.1, -0.2, 0.7], [-1.0, 0.6, -0.8]])])`,
        expectedOutput: `Sklearn L-BFGS coeffs: [1.529, -0.207, 1.072]
Test probs: [0.962, 0.044]`,
      },
    ],
  },

  d26t4: {
    useCaseTitle: 'Fixed-Target Latent / Style Inversion vs. Mini-Batch Curvature Breakdown',
    useCaseQuestion:
      'Why does deterministic full-batch optimization via `torch.optim.LBFGS` or `scipy.optimize.minimize(method="L-BFGS-B")` converge cleanly ($s_k^T y_k > 0$), whereas shuffled mini-batches break secant positivity ($s_k^T y_k < 0$)?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.LBFGS Deterministic Latent Inversion',
        code: `import torch

s = torch.tensor([-0.30, -0.20,  0.40, -0.10,  0.25], dtype=torch.float64)
y_clean = torch.tensor([-0.65, -0.45,  0.85, -0.25,  0.55], dtype=torch.float64)
y_noisy = torch.tensor([ 0.75,  0.50, -0.90,  0.30, -0.40], dtype=torch.float64)
print(f"Det s^T y_clean: {float(s @ y_clean):+.5f} | Batch s^T y_noisy: {float(s @ y_noisy):+.5f}")

z = torch.nn.Parameter(torch.zeros(5, dtype=torch.float64))
target = torch.tensor([0.4, -0.2, 0.5, 0.1, -0.3], dtype=torch.float64)
opt = torch.optim.LBFGS([z], lr=1.0, max_iter=15)
def closure():
    opt.zero_grad()
    loss = 0.5 * torch.sum((z - target) ** 2)
    loss.backward()
    return loss
opt.step(closure)
print("Inverted latent z:", [round(float(v), 4) for v in z.detach()])`,
        expectedOutput: `Det s^T y_clean: +0.78750 | Batch s^T y_noisy: -0.81500
Inverted latent z: [0.4, -0.2, 0.5, 0.1, -0.3]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize(..., method="L-BFGS-B")',
        code: `import numpy as np
from scipy.optimize import minimize

s = np.array([-0.30, -0.20, 0.40, -0.10, 0.25])
y_clean = np.array([-0.65, -0.45, 0.85, -0.25, 0.55])
y_noisy = np.array([0.75, 0.50, -0.90, 0.30, -0.40])
target = np.array([0.4, -0.2, 0.5, 0.1, -0.3])

res = minimize(lambda z: 0.5 * float(np.sum((z - target) ** 2)), np.zeros(5), method="L-BFGS-B")
print("L-BFGS-B Style/Latent Loss:", round(float(res.fun), 8), "| Det PSD:", bool(s @ y_clean > 0), "| Noisy PSD:", bool(s @ y_noisy > 0))`,
        expectedOutput: `L-BFGS-B Style/Latent Loss: 0.0 | Det PSD: True | Noisy PSD: False`,
      },
    ],
  },

  d27t1: {
    useCaseTitle: 'Exposed Euclidean Blindness: Exact 100× KL Disparity via PyTorch & SciPy',
    useCaseQuestion:
      'How do `torch.distributions.kl_divergence` and `scipy.stats.norm` prove that identical Euclidean shifts $\\Delta\\mu = 0.20$ distort narrow policies $100\\times$ harder than wide policies?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.Normal & kl_divergence',
        code: `import torch
from torch.distributions import Normal, kl_divergence

sigmas = torch.tensor([0.25, 0.40, 0.80, 1.50, 2.50], dtype=torch.float64)
mu = torch.tensor([1.10, 1.35, 1.65, 1.90, 2.20], dtype=torch.float64)
dmu = 0.20

p_old = Normal(mu, sigmas)
p_new = Normal(mu + dmu, sigmas)
kls = kl_divergence(p_old, p_new)
print("Exact Gaussian KLs:", [round(float(x), 5) for x in kls])
print("Narrow / Wide Ratio:", round(float(kls[0] / kls[4]), 1))`,
        expectedOutput: `Exact Gaussian KLs: [0.32, 0.125, 0.03125, 0.00889, 0.0032]
Narrow / Wide Ratio: 100.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm Analytical KL Comparison',
        code: `import numpy as np
from scipy.stats import norm

sigmas = np.array([0.25, 0.40, 0.80, 1.50, 2.50])
dmu = 0.20
# Same Euclidean ||Delta mu||_2 = 0.20 across every sigma
kl_vals = (dmu ** 2) / (2.0 * (sigmas ** 2))
print("Same Euclidean ||dmu||=0.20 -> KL:", np.round(kl_vals, 5))
print("Ratio KL(sigma=0.25) / KL(sigma=2.50):", round(float(kl_vals[0] / kl_vals[-1]), 1))`,
        expectedOutput: `Same Euclidean ||dmu||=0.20 -> KL: [0.32    0.125   0.03125 0.00889 0.0032 ]
Ratio KL(sigma=0.25) / KL(sigma=2.50): 100.0`,
      },
    ],
  },

  d27t2: {
    useCaseTitle: 'Empirical Fisher Information Tensor F = ¼ SᵀS as KL Riemannian Metric',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` score outer products build the Riemannian metric tensor $F$ so second-order KL shifts equal $\\frac{1}{2}\\Delta\\theta^T F \\Delta\\theta$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Empirical Fisher Score Covariance (S.T @ S) / N',
        code: `import torch

S = torch.tensor([
    [ 1.4, -0.6,  0.3,  0.8, -0.2],
    [ 0.9,  0.5, -0.4,  0.2,  0.7],
    [-1.2,  0.4,  0.6, -0.5,  0.1],
    [-0.8, -0.7,  1.1, -0.3,  1.3],
], dtype=torch.float64)
dth = torch.tensor([0.20, -0.10, 0.15, 0.05, -0.08], dtype=torch.float64)

F = 0.25 * (S.T @ S)
kl_fim = 0.5 * (dth @ F @ dth)
euc = 0.5 * (dth @ dth)
print("diag(F):", [round(float(v), 5) for v in torch.diag(F)])
print(f"KL_FIM={float(kl_fim):.5f} vs Euclidean={float(euc):.5f}")`,
        expectedOutput: `diag(F): [1.2125, 0.315, 0.455, 0.255, 0.5575]
KL_FIM=0.03084 vs Euclidean=0.04070`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matmul(..., transpose_a=True) Riemannian KL',
        code: `import tensorflow as tf

S = tf.constant([
    [ 1.4, -0.6,  0.3,  0.8, -0.2],
    [ 0.9,  0.5, -0.4,  0.2,  0.7],
    [-1.2,  0.4,  0.6, -0.5,  0.1],
    [-0.8, -0.7,  1.1, -0.3,  1.3],
], dtype=tf.float64)
dth = tf.constant([0.20, -0.10, 0.15, 0.05, -0.08], dtype=tf.float64)

F = 0.25 * tf.linalg.matmul(S, S, transpose_a=True)
kl_fim = 0.5 * tf.tensordot(dth, tf.linalg.matvec(F, dth), axes=1)
print("TF diag(F):", [round(float(v), 4) for v in tf.linalg.diag_part(F).numpy()])
print("TF Fisher KL Metric:", round(float(kl_fim.numpy()), 5))`,
        expectedOutput: `TF diag(F): [1.2125, 0.315, 0.455, 0.255, 0.5575]
TF Fisher KL Metric: 0.03084`,
      },
    ],
  },

  d27t3: {
    useCaseTitle: 'Solving Amari’s Natural Gradient F⁻¹g With Exact KL Trust Budget Δ_KL',
    useCaseQuestion:
      'How do `torch.linalg.solve(F, g)` and `scipy.linalg.solve(F, g)` precondition gradients by inverse Fisher curvature and rescale $\\eta$ to saturate $\\Delta_{\\text{KL}} = 0.05$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.solve(F, g) Natural Gradient',
        code: `import torch

X = torch.tensor([
    [ 1.5, -0.5,  0.7,  0.3, -0.4],
    [ 0.8,  1.3, -0.6,  0.9,  0.2],
    [-1.1,  0.4,  1.6, -0.2,  0.5],
    [ 1.2, -0.9,  0.1,  1.4, -0.7],
], dtype=torch.float64)
g = torch.tensor([0.6, -0.4, 0.5, 0.3, -0.2], dtype=torch.float64)
F = 0.25 * (X.T @ X) + 0.25 * torch.eye(5, dtype=torch.float64)

g_nat = torch.linalg.solve(F, g)
eta = torch.sqrt(2.0 * 0.05 / torch.dot(g, g_nat))
dth = eta * g_nat
kl_check = 0.5 * (dth @ F @ dth)
print("PyTorch g_nat:", [round(float(v), 5) for v in g_nat])
print(f"eta={float(eta):.5f} | KL_check={float(kl_check):.5f}")`,
        expectedOutput: `PyTorch g_nat: [0.39849, -0.2179, 0.52329, 0.05755, 0.04966]
eta=0.40988 | KL_check=0.05000`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.solve(F, g, assume_a="pos")',
        code: `import numpy as np
from scipy.linalg import solve

X = np.array([
    [ 1.5, -0.5,  0.7,  0.3, -0.4],
    [ 0.8,  1.3, -0.6,  0.9,  0.2],
    [-1.1,  0.4,  1.6, -0.2,  0.5],
    [ 1.2, -0.9,  0.1,  1.4, -0.7],
], dtype=np.float64)
g = np.array([0.6, -0.4, 0.5, 0.3, -0.2])
F = 0.25 * (X.T @ X) + 0.25 * np.eye(5)

g_nat = solve(F, g, assume_a="pos")
eta = np.sqrt(0.10 / float(g @ g_nat))
print("SciPy g_nat:", np.round(g_nat, 5), "| eta:", round(float(eta), 5))`,
        expectedOutput: `SciPy g_nat: [ 0.39849 -0.2179   0.52329  0.05755  0.04966] | eta: 0.40988`,
      },
    ],
  },

  d27t4: {
    useCaseTitle: 'RLHF Natural Policy Gradient / TRPO Loop Bounded by D_KL ≤ 0.04',
    useCaseQuestion:
      'How do `torch.distributions.Categorical` + `kl_divergence` and `tf.nn.softmax` Fisher trust regions raise human preference reward safely without policy collapse?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Categorical + Exact KL Trust Cap δ = 0.04',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

X = torch.tensor([
    [ 1.3,  0.8, -0.4,  0.9,  0.5],
    [ 0.6,  1.4,  0.3, -0.5,  0.7],
    [-0.7,  0.2,  1.5,  0.4, -0.6],
    [-1.2, -0.9,  0.1,  1.1, -0.3],
], dtype=torch.float64)
r = torch.tensor([2.2, 0.9, -0.4, -1.5], dtype=torch.float64)
th = torch.tensor([0.30, 0.20, -0.10, 0.25, -0.15], dtype=torch.float64)
delta = 0.04

for ep in range(1, 5):
    p_old = Categorical(logits=X @ th)
    pi = p_old.probs
    er = float(pi @ r)
    g = X.T @ (pi * (r - er))
    Ex = pi @ X
    F = ((X - Ex).T @ torch.diag(pi) @ (X - Ex)) + 0.05 * torch.eye(5, dtype=torch.float64)
    nat = torch.linalg.solve(F, g)
    alpha = torch.sqrt(2 * delta / torch.dot(g, nat))
    th = th + alpha * nat
    p_new = Categorical(logits=X @ th)
    print(f"Ep {ep}: E[r]={er:.4f}->{float(p_new.probs @ r):.4f} | KL={float(kl_divergence(p_old, p_new)):.5f}")`,
        expectedOutput: `Ep 1: E[r]=0.8351->1.1862 | KL=0.03619
Ep 2: E[r]=1.1862->1.4877 | KL=0.03464
Ep 3: E[r]=1.4877->1.7312 | KL=0.03291
Ep 4: E[r]=1.7312->1.9155 | KL=0.03095`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.softmax + Fisher Policy Trust Step',
        code: `import tensorflow as tf

X = tf.constant([
    [ 1.3,  0.8, -0.4,  0.9,  0.5],
    [ 0.6,  1.4,  0.3, -0.5,  0.7],
    [-0.7,  0.2,  1.5,  0.4, -0.6],
    [-1.2, -0.9,  0.1,  1.1, -0.3],
], dtype=tf.float64)
r = tf.constant([2.2, 0.9, -0.4, -1.5], dtype=tf.float64)
th = tf.constant([0.30, 0.20, -0.10, 0.25, -0.15], dtype=tf.float64)

for ep in range(1, 5):
    pi = tf.nn.softmax(tf.linalg.matvec(X, th))
    er = tf.tensordot(pi, r, axes=1)
    g = tf.linalg.matvec(X, pi * (r - er), transpose_a=True)
    Ex = tf.linalg.matvec(X, pi, transpose_a=True)
    Xc = X - Ex
    F = tf.linalg.matmul(Xc, tf.linalg.diag(pi) @ Xc, transpose_a=True) + 0.05 * tf.eye(5, dtype=tf.float64)
    nat = tf.linalg.solve(F, tf.expand_dims(g, 1))[:, 0]
    alpha = tf.sqrt(0.08 / tf.tensordot(g, nat, axes=1))
    th = th + alpha * nat
    pi_new = tf.nn.softmax(tf.linalg.matvec(X, th))
    print(f"TF Ep {ep}: E[r]={float(pi_new @ r):.4f} | alpha={float(alpha):.4f}")`,
        expectedOutput: `TF Ep 1: E[r]=1.1862 | alpha=0.2094
TF Ep 2: E[r]=1.4877 | alpha=0.2309
TF Ep 3: E[r]=1.7312 | alpha=0.2702
TF Ep 4: E[r]=1.9155 | alpha=0.3370`,
      },
    ],
  },

  d28t1: {
    useCaseTitle: 'Static Constant Learning Rate Instability (η ≥ 2/L₁) & Late Noise Plateau',
    useCaseQuestion:
      'How do `torch.optim.SGD(..., lr=0.14)` and `tf.keras.optimizers.SGD(learning_rate=0.14)` demonstrate early oscillation ($|1 - \\eta L_1| = 1.59 > 1$) alongside non-vanishing noise-ball radius $r$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(..., lr=0.14) Phase Instability',
        code: `import math
import torch

eta, sig2, B = 0.14, 0.64, 32
L1, L4 = 18.5, 1.6
w_init = torch.nn.Parameter(torch.tensor([0.5], dtype=torch.float64))
opt = torch.optim.SGD([w_init], lr=eta)
opt.zero_grad()
(0.5 * L1 * w_init ** 2).backward()
opt.step()

print(f"2/L1={2/L1:.5f} | w_after_init={float(w_init):.4f} (ratio={abs(float(w_init))/0.5:.4f}x)")
print(f"Late |1-eta*L4|={abs(1-eta*L4):.4f} | Noise radius r={math.sqrt(eta*sig2/B):.5f}")`,
        expectedOutput: `2/L1=0.10811 | w_after_init=-0.7950 (ratio=1.5900x)
Late |1-eta*L4|=0.7760 | Noise radius r=0.05292`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(learning_rate=0.14)',
        code: `import tensorflow as tf

eta, sig2, B = 0.14, 0.64, 32
L1 = tf.constant(18.5, dtype=tf.float64)
w = tf.Variable(0.5, dtype=tf.float64)
opt = tf.keras.optimizers.SGD(learning_rate=eta)

with tf.GradientTape() as tape:
    loss = 0.5 * L1 * tf.square(w)
opt.apply_gradients([(tape.gradient(loss, w), w)])
print("TF Init Blowup Ratio:", round(abs(float(w.numpy())) / 0.5, 4), "| Noise floor r:", round(float(tf.sqrt(eta * sig2 / B).numpy()), 5))`,
        expectedOutput: `TF Init Blowup Ratio: 1.59 | Noise floor r: 0.05292`,
      },
    ],
  },

  d28t2: {
    useCaseTitle: 'PyTorch LinearLR & TensorFlow Linear Warmup Schedules for Early Moments',
    useCaseQuestion:
      'How do `torch.optim.lr_scheduler.LinearLR` and custom Keras `LearningRateSchedule` warm up $\\eta_t = \\eta_{\\max}\\cdot t/T_w$ so spiky initial gradients do not destabilize AdamW?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.lr_scheduler.LinearLR(start_factor=0.25, total_iters=3)',
        code: `import torch

G = torch.tensor([
    [3.4, 2.8, 1.9, 2.3, 1.5],
    [2.7, 2.1, 1.6, 1.8, 1.2],
    [1.4, 1.1, 0.9, 1.3, 0.8],
    [0.7, 0.6, 0.5, 0.4, 0.3],
], dtype=torch.float64)
p = torch.nn.Parameter(torch.zeros(5))
opt = torch.optim.AdamW([p], lr=0.04)
sched = torch.optim.lr_scheduler.LinearLR(opt, start_factor=0.25, end_factor=1.0, total_iters=3)

for t in range(1, 5):
    eta_t = opt.param_groups[0]["lr"]
    gn = float(torch.linalg.norm(G[t - 1]))
    print(f"t={t}: eta={eta_t:.4f} | warm={eta_t*gn:.5f} vs cold={0.04*gn:.5f}")
    sched.step()`,
        expectedOutput: `t=1: eta=0.0100 | warm=0.05527 vs cold=0.22109
t=2: eta=0.0200 | warm=0.08704 vs cold=0.17408
t=3: eta=0.0300 | warm=0.07536 vs cold=0.10048
t=4: eta=0.0400 | warm=0.04648 vs cold=0.04648`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.schedules.LearningRateSchedule Warmup',
        code: `import tensorflow as tf

class LinearWarmup(tf.keras.optimizers.schedules.LearningRateSchedule):
    def __init__(self, eta_max=0.04, warmup_steps=4):
        self.eta_max = tf.cast(eta_max, tf.float32)
        self.warmup_steps = tf.cast(warmup_steps, tf.float32)
    def __call__(self, step):
        return self.eta_max * tf.minimum(1.0, (tf.cast(step, tf.float32) + 1.0) / self.warmup_steps)

sched = LinearWarmup(0.04, 4)
print("TF Warmup Etas:", [round(float(sched(s).numpy()), 4) for s in range(4)])`,
        expectedOutput: `TF Warmup Etas: [0.01, 0.02, 0.03, 0.04]`,
      },
    ],
  },

  d28t3: {
    useCaseTitle: 'Smooth Cosine Annealing via PyTorch CosineAnnealingLR & Keras CosineDecay',
    useCaseQuestion:
      'How do `torch.optim.lr_scheduler.CosineAnnealingLR` and `tf.keras.optimizers.schedules.CosineDecay` interpolate cleanly from $\\eta_{\\max}=0.04$ down to $\\eta_{\\min}=0.002$ without step-decay stalls?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.lr_scheduler.CosineAnnealingLR(eta_min=0.002)',
        code: `import torch

p = torch.nn.Parameter(torch.zeros(5))
opt = torch.optim.SGD([p], lr=0.04)
sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=4, eta_min=0.002)

etas = []
for step in range(1, 5):
    sched.step()
    etas.append(round(opt.param_groups[0]["lr"], 5))
print("PyTorch CosineAnnealingLR etas (p=0.25..1.00):", etas)`,
        expectedOutput: `PyTorch CosineAnnealingLR etas (p=0.25..1.00): [0.03444, 0.021, 0.00756, 0.002]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.schedules.CosineDecay(alpha=0.05)',
        code: `import tensorflow as tf

cosine = tf.keras.optimizers.schedules.CosineDecay(
    initial_learning_rate=0.04,
    decay_steps=4,
    alpha=0.002 / 0.04,  # 0.05 floor fraction -> eta_min = 0.002
)
print("TF CosineDecay (p=0.25..1.00):", [round(float(cosine(s).numpy()), 5) for s in [1, 2, 3, 4]])`,
        expectedOutput: `TF CosineDecay (p=0.25..1.00): [0.03444, 0.021, 0.00756, 0.002]`,
      },
    ],
  },

  d28t4: {
    useCaseTitle: 'Multi-GPU Goyal Linear LR Scaling & OpenAI Critical Batch Size B*',
    useCaseQuestion:
      'How do `PyTorch` distributed cluster calculations and `TensorFlow` multi-worker batch schedulers compute the noise-scale ceiling $B^* = \\text{Tr}(\\Sigma)/\\|g\\|_2^2$ and Goyal LR ladder?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Goyal LR η ∝ B & OpenAI B* Throughput Curve',
        code: `import torch

g_true = torch.tensor([1.2, 0.9, -0.5, 0.7, 0.4], dtype=torch.float64)
noise_diag = torch.tensor([2.4, 1.8, 1.5, 2.1, 1.6], dtype=torch.float64)
g_sq = float(torch.dot(g_true, g_true))
B_star = (48.0 * float(noise_diag.sum())) / g_sq

print(f"||g||^2={g_sq:.4f} | OpenAI Critical Batch B*={B_star:.2f}")
for B in [32, 64, 256, 1024]:
    eta_g = 0.01 * (B / 32.0)
    eff = B / (1.0 + B / B_star)
    print(f"B={B:4d}: Goyal eta={eta_g:.4f} | E_eff={eff:6.2f} ({100*eff/B:4.1f}% eff)")`,
        expectedOutput: `||g||^2=3.1500 | OpenAI Critical Batch B*=143.24
B=  32: Goyal eta=0.0100 | E_eff= 26.16 (81.7% eff)
B=  64: Goyal eta=0.0200 | E_eff= 44.24 (69.1% eff)
B= 256: Goyal eta=0.0800 | E_eff= 91.85 (35.9% eff)
B=1024: Goyal eta=0.3200 | E_eff=125.66 (12.3% eff)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD Multi-Worker Scaled LR',
        code: `import tensorflow as tf

base_lr, base_batch = 0.01, 32.0
batches = tf.constant([32.0, 64.0, 256.0, 1024.0], dtype=tf.float64)
b_star = tf.constant(143.238095, dtype=tf.float64)
goyal_lrs = base_lr * (batches / base_batch)
eff_scale = batches / (1.0 + batches / b_star)
opt = tf.keras.optimizers.SGD(learning_rate=float(goyal_lrs[1].numpy()))
print("TF Worker-64 LR:", round(float(opt.learning_rate.numpy()), 4))
print("Effective gains:", [round(float(x), 2) for x in eff_scale.numpy()])`,
        expectedOutput: `TF Worker-64 LR: 0.02
Effective gains: [26.16, 44.24, 91.85, 125.66]`,
      },
    ],
  },

  d29t1: {
    useCaseTitle: 'Measuring OOD Generalization Gaps: Sharp Overfit Needles vs. Flat Basins',
    useCaseQuestion:
      'How do `PyTorch` Hessian-shift quadratic checks and `Scikit-Learn` MSE OOD evaluations quantify why flat Basin B beats sharp Minimum A once test distributions shift by $\\delta$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Hessian Curvature Shift Penalty ½ ∑ H_i δ_i²',
        code: `import torch

H = torch.tensor([
    [18.4, 12.2,  9.6, 6.5, 4.1],
    [ 1.5,  1.1,  0.9, 0.7, 0.4],
    [ 7.8,  5.4,  3.9, 2.8, 1.7],
    [24.1, 16.3, 11.9, 8.2, 5.6],
], dtype=torch.float64)
delta = torch.tensor([0.08, -0.06, 0.05, -0.04, 0.03], dtype=torch.float64)
shifts = 0.5 * (H @ (delta ** 2))
print("Shift penalties [A,B,C,D]:", [round(float(x), 5) for x in shifts])
print(f"OOD L_test Sharp A={0.02+float(shifts[0]):.5f} vs Flat B={0.04+float(shifts[1]):.5f}")`,
        expectedOutput: `Shift penalties [A,B,C,D]: [0.09988, 0.00865, 0.04198, 0.13063]
OOD L_test Sharp A=0.11988 vs Flat B=0.04865`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'mean_squared_error Curvature Sensitivity Gap',
        code: `import numpy as np
from sklearn.metrics import mean_squared_error

# Compare predicted OOD test loss vs ideal flat invariance (0 shift penalty)
y_ideal = np.array([0.02, 0.04])
l_train = np.array([0.02, 0.04])
l_test  = np.array([0.11988, 0.04865])
print("Sharp vs Flat OOD degradation RMSE:", round(float(np.sqrt(mean_squared_error(l_train, l_test))), 5))
print("Winning generalization basin:", "Flat Basin B" if l_test[1] < l_test[0] else "Sharp A")`,
        expectedOutput: `Sharp vs Flat OOD degradation RMSE: 0.07089
Winning generalization basin: Flat Basin B`,
      },
    ],
  },

  d29t2: {
    useCaseTitle: 'Foret et al. SAM Minimax Evaluation & Sharpness Checkpoint Selection',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` checkpoint selectors decompose $L^{\\text{SAM}}(w) = L(w) + \\text{Sharpness}(w)$ so brittle ERM winners are rejected in favor of flat minima?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.argmin(L_base + Sharpness) Minimax Selector',
        code: `import torch

L_base = torch.tensor([0.18, 0.22, 0.15, 0.23, 0.21], dtype=torch.float64)
L_adv  = torch.tensor([1.45, 0.29, 0.88, 1.12, 0.64], dtype=torch.float64)
sharpness = L_adv - L_base
print("Sharpness(w):", [round(float(s), 4) for s in sharpness])
print("ERM Ckpt:", int(torch.argmin(L_base) + 1), "| SAM Minimax Ckpt:", int(torch.argmin(L_adv) + 1))`,
        expectedOutput: `Sharpness(w): [1.27, 0.07, 0.73, 0.89, 0.43]
ERM Ckpt: 3 | SAM Minimax Ckpt: 2`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.argmin Adversarial Sharpness Ranker',
        code: `import tensorflow as tf

L_base = tf.constant([0.18, 0.22, 0.15, 0.23, 0.21], dtype=tf.float64)
L_adv  = tf.constant([1.45, 0.29, 0.88, 1.12, 0.64], dtype=tf.float64)
sharp = L_adv - L_base
print("TF Ckpt 2 L_SAM:", float((L_base[1] + sharp[1]).numpy()), "| Selected Ckpt:", int(tf.math.argmin(L_adv).numpy() + 1))`,
        expectedOutput: `TF Ckpt 2 L_SAM: 0.29 | Selected Ckpt: 2`,
      },
    ],
  },

  d29t3: {
    useCaseTitle: 'Two-Step SAM Ascent (ε* = ρ g/||g||) & Gradient Transfer in PyTorch & TF',
    useCaseQuestion:
      'How do `PyTorch` autograd and `TensorFlow` `tf.GradientTape` implement Two-Step SAM by climbing $+\\epsilon^*$ on pass 1 and updating original $w_0$ using $\\nabla L(w_{\\text{adv}})$ on pass 2?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Two-Step SAM first_step (+ε*) & second_step (-η g_adv)',
        code: `import torch

X = torch.tensor([
    [ 1.3, -0.8,  0.6,  1.1, -0.4],
    [-0.7,  1.6,  0.5, -0.9,  1.2],
    [ 0.9,  0.4, -1.4,  0.7, -0.5],
    [ 1.8, -1.1,  0.3,  1.5, -0.2],
], dtype=torch.float64)
y = torch.tensor([1.2, -0.6, 0.8, 1.5], dtype=torch.float64)
w = torch.nn.Parameter(torch.tensor([0.5, -0.3, 0.4, 0.6, -0.2], dtype=torch.float64))
rho, eta = 0.20, 0.10

# Pass 1: Nominal gradient & Cauchy-Schwarz climb
l0 = 0.125 * torch.sum((X @ w - y) ** 2)
l0.backward()
with torch.no_grad():
    eps = rho * w.grad / torch.linalg.norm(w.grad)
    w_orig = w.detach().clone()
    w.add_(eps)

# Pass 2: Evaluate gradient at w_adv, restore w0, and step
w.grad.zero_()
l_adv = 0.125 * torch.sum((X @ w - y) ** 2)
l_adv.backward()
with torch.no_grad():
    w.copy_(w_orig - eta * w.grad)
print(f"L0={float(l0):.5f} | L_adv={float(l_adv):.5f}")
print("SAM w1:", [round(float(v), 5) for v in w.detach()])`,
        expectedOutput: `L0=0.24865 | L_adv=0.55114
SAM w1: [0.39647, -0.19092, 0.37458, 0.50317, -0.15213]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape Two-Pass Adversarial Perturbation',
        code: `import tensorflow as tf

X = tf.constant([
    [ 1.3, -0.8,  0.6,  1.1, -0.4],
    [-0.7,  1.6,  0.5, -0.9,  1.2],
    [ 0.9,  0.4, -1.4,  0.7, -0.5],
    [ 1.8, -1.1,  0.3,  1.5, -0.2],
], dtype=tf.float64)
y = tf.constant([1.2, -0.6, 0.8, 1.5], dtype=tf.float64)
w = tf.Variable([0.5, -0.3, 0.4, 0.6, -0.2], dtype=tf.float64)
rho, eta = 0.20, 0.10

with tf.GradientTape() as t1:
    l0 = 0.125 * tf.reduce_sum(tf.square(tf.linalg.matvec(X, w) - y))
g0 = t1.gradient(l0, w)
eps = rho * g0 / tf.linalg.norm(g0)
w_adv = w + eps
with tf.GradientTape() as t2:
    l_adv = 0.125 * tf.reduce_sum(tf.square(tf.linalg.matvec(X, w_adv) - y))
g_adv = t2.gradient(l_adv, w_adv)
w.assign(w - eta * g_adv)
print("TF SAM w1:", [round(float(v), 5) for v in w.numpy()])`,
        expectedOutput: `TF SAM w1: [0.39647, -0.19092, 0.37458, 0.50317, -0.15213]`,
      },
    ],
  },

  d29t4: {
    useCaseTitle: 'SAM Suppressing ViT Dominant Hessian Mode λ_max(H) Across Attention Heads',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` autograd SAM loops track anisotropic Rayleigh curvature $R_H(w_t)$ collapsing by $59\\%$ across ViT head and FFN eigenmodes?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'ViT Anisotropic Two-Step SAM Rayleigh Curvature Tracker',
        code: `import torch

H = torch.tensor([12.0, 4.5, 2.2, 1.3, 0.8], dtype=torch.float64)
w = torch.nn.Parameter(torch.tensor([0.7, 0.5, -0.4, 0.6, -0.3], dtype=torch.float64))
eta, rho = 0.03, 0.04

for ep in range(1, 5):
    l0 = 0.5 * torch.sum(H * (w ** 2))
    ray = float((w @ (H * w)) / (w @ w))
    g0 = torch.autograd.grad(l0, w)[0]
    w_adv = w.detach() + rho * g0 / torch.linalg.norm(g0)
    l_adv = 0.5 * torch.sum(H * (w_adv ** 2))
    g_adv = H * w_adv
    with torch.no_grad():
        w.sub_(eta * g_adv)
    l_next = 0.5 * torch.sum(H * (w ** 2))
    print(f"Ep {ep}: L={float(l_next):.5f} | R_H={ray:.4f} | Sharp={float(l_adv - l0):.5f}")`,
        expectedOutput: `Ep 1: L=1.95308 | R_H=5.8496 | Sharp=0.36019
Ep 2: L=1.09558 | R_H=4.1920 | Sharp=0.23557
Ep 3: L=0.70759 | R_H=3.0545 | Sharp=0.15758
Ep 4: L=0.51569 | R_H=2.3893 | Sharp=0.10962`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape ViT Curvature Spectral Attenuation',
        code: `import tensorflow as tf

H = tf.constant([12.0, 4.5, 2.2, 1.3, 0.8], dtype=tf.float64)
w = tf.Variable([0.7, 0.5, -0.4, 0.6, -0.3], dtype=tf.float64)
eta, rho = 0.03, 0.04

for ep in range(1, 5):
    with tf.GradientTape() as t:
        l0 = 0.5 * tf.reduce_sum(H * tf.square(w))
    g0 = t.gradient(l0, w)
    w_adv = w + rho * g0 / tf.linalg.norm(g0)
    g_adv = H * w_adv
    w.assign_sub(eta * g_adv)
    print(f"TF ViT Ep {ep}: L={float(0.5 * tf.reduce_sum(H * tf.square(w)).numpy()):.5f}")`,
        expectedOutput: `TF ViT Ep 1: L=1.95308
TF ViT Ep 2: L=1.09558
TF ViT Ep 3: L=0.70759
TF ViT Ep 4: L=0.51569`,
      },
    ],
  },

  d30t1: {
    useCaseTitle: 'Pillar 1 Synthesis: Condition Number κ = L/μ, 2/L Bound & Contraction Rate',
    useCaseQuestion:
      'How do `torch.linalg.eigvalsh` and `scipy.linalg.eigvalsh` audit Hessian conditioning $\\kappa = L/\\mu$, stability ceiling $2/L$, and linear decay $(1 - 1/\\kappa)^4$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigvalsh Condition Number & (1-1/κ)^T',
        code: `import torch

H = torch.diag(torch.tensor([8.4, 4.2, 2.8, 1.9, 1.4], dtype=torch.float64))
x0 = torch.tensor([0.6, -0.5, 0.8, -0.4, 0.9], dtype=torch.float64)
y = torch.tensor([0.3, -0.2, 0.5, -0.1, 0.4], dtype=torch.float64)

eigs = torch.linalg.eigvalsh(H)
L, mu = float(eigs.max()), float(eigs.min())
kappa = L / mu
f_x0 = 0.5 * float(x0 @ H @ x0)
f_y = 0.5 * float(y @ H @ y)
tan_lb = f_y + float((H @ y) @ (x0 - y))
print(f"kappa={kappa:.2f} | 2/L={2/L:.5f} | eta*={1/L:.5f}")
print(f"f(x0)={f_x0:.4f} >= LB={tan_lb:.4f} | (1-1/kappa)^4={(1-1/kappa)**4:.5f}")`,
        expectedOutput: `kappa=6.00 | 2/L=0.23810 | eta*=0.11905
f(x0)=3.6530 >= LB=2.6815 | (1-1/kappa)^4=0.48225`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvalsh Stability Audit',
        code: `import numpy as np
from scipy.linalg import eigvalsh

H = np.diag([8.4, 4.2, 2.8, 1.9, 1.4])
eigs = eigvalsh(H)
L, mu = float(eigs[-1]), float(eigs[0])
print(f"SciPy kappa={L/mu:.2f} | Stability limit 2/L={2/L:.5f} | Linear rate={(1 - mu/L)**4:.5f}")`,
        expectedOutput: `SciPy kappa=6.00 | Stability limit 2/L=0.23810 | Linear rate=0.48225`,
      },
    ],
  },

  d30t2: {
    useCaseTitle: 'Pillar 2 Synthesis: Heavy-Ball vs. Nesterov Acceleration Across κ = 25 Ravines',
    useCaseQuestion:
      'How do `torch.optim.SGD(..., momentum=0.6, nesterov=True)` and `tf.keras.optimizers.SGD(..., nesterov=True)` apply lookahead braking to outperform standard Heavy-Ball momentum inside ill-conditioned valleys?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.SGD(..., momentum=0.60, nesterov=True)',
        code: `import torch

lam = torch.tensor([12.5, 5.2, 3.1, 1.8, 0.5], dtype=torch.float64)
w_hb = torch.nn.Parameter(torch.tensor([0.8, -0.6, 0.4, -0.2, 0.9], dtype=torch.float64))
w_nag = torch.nn.Parameter(torch.tensor([0.8, -0.6, 0.4, -0.2, 0.9], dtype=torch.float64))
opt_hb = torch.optim.SGD([w_hb], lr=0.06, momentum=0.60, nesterov=False)
opt_nag = torch.optim.SGD([w_nag], lr=0.06, momentum=0.60, nesterov=True)

for s in [1, 2]:
    opt_hb.zero_grad()
    (0.5 * torch.sum(lam * w_hb ** 2)).backward()
    opt_hb.step()
    opt_nag.zero_grad()
    (0.5 * torch.sum(lam * w_nag ** 2)).backward()
    opt_nag.step()
    l_hb = float(0.5 * torch.sum(lam * w_hb.detach() ** 2))
    l_nag = float(0.5 * torch.sum(lam * w_nag.detach() ** 2))
    print(f"PT Step {s}: L_HB={l_hb:.5f} | L_NAG={l_nag:.5f}")`,
        expectedOutput: `PT Step 1: L_HB=1.07655 | L_NAG=0.72526
PT Step 2: L_HB=0.94426 | L_NAG=0.45203`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.SGD(momentum=0.60, nesterov=True)',
        code: `import tensorflow as tf

lam = tf.constant([12.5, 5.2, 3.1, 1.8, 0.5], dtype=tf.float64)
w = tf.Variable([0.8, -0.6, 0.4, -0.2, 0.9], dtype=tf.float64)
opt_nag = tf.keras.optimizers.SGD(learning_rate=0.06, momentum=0.60, nesterov=True)

for s in [1, 2]:
    with tf.GradientTape() as tape:
        loss = 0.5 * tf.reduce_sum(lam * tf.square(w))
    opt_nag.apply_gradients([(tape.gradient(loss, w), w)])
    print(f"TF NAG Step {s}: Loss={float(0.5 * tf.reduce_sum(lam * tf.square(w)).numpy()):.5f}")`,
        expectedOutput: `TF NAG Step 1: Loss=0.72526
TF NAG Step 2: Loss=0.45203`,
      },
    ],
  },

  d30t3: {
    useCaseTitle: 'Pillar 3 Synthesis: Anisotropic 48× Scale Equalization With AdamW',
    useCaseQuestion:
      'How do `torch.optim.AdamW` and `tf.keras.optimizers.AdamW` apply bias correction and decoupled decay $(1 - \\eta\\lambda)\\theta$ cleanly across gradients spanning $48\\times$ dynamic range?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.optim.AdamW(betas=(0.8, 0.9), weight_decay=0.05)',
        code: `import torch

G = torch.tensor([
    [2.4, -0.08, 1.8, -0.05, 1.2],
    [2.1, -0.07, 1.5, -0.04, 1.0],
    [1.7, -0.06, 1.3, -0.03, 0.8],
    [1.4, -0.02, 1.1, -0.01, 0.6],
], dtype=torch.float64)
th = torch.nn.Parameter(torch.tensor([0.6, 0.4, -0.5, 0.3, -0.2], dtype=torch.float64))
opt = torch.optim.AdamW([th], lr=0.10, betas=(0.8, 0.9), eps=1e-8, weight_decay=0.05)

for ep in range(4):
    opt.zero_grad()
    th.grad = G[ep].clone()
    opt.step()
    print(f"Ep {ep+1}: th={[round(float(v), 5) for v in th.detach()]}")`,
        expectedOutput: `Ep 1: th=[0.497, 0.498, -0.5975, 0.3985, -0.299]
Ep 2: th=[0.39513, 0.5949, -0.69357, 0.49524, -0.39656]
Ep 3: th=[0.29545, 0.69013, -0.78796, 0.58876, -0.49169]
Ep 4: th=[0.19858, 0.77386, -0.88009, 0.67014, -0.58295]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.optimizers.AdamW(learning_rate=0.10, weight_decay=0.05)',
        code: `import tensorflow as tf

G = tf.constant([
    [2.4, -0.08, 1.8, -0.05, 1.2],
    [2.1, -0.07, 1.5, -0.04, 1.0],
    [1.7, -0.06, 1.3, -0.03, 0.8],
    [1.4, -0.02, 1.1, -0.01, 0.6],
], dtype=tf.float64)
th = tf.Variable([0.6, 0.4, -0.5, 0.3, -0.2], dtype=tf.float64)
opt = tf.keras.optimizers.AdamW(learning_rate=0.10, beta_1=0.8, beta_2=0.9, epsilon=1e-8, weight_decay=0.05)

for ep in range(4):
    opt.apply_gradients([(G[ep], th)])
print("TF Final AdamW th:", [round(float(v), 5) for v in th.numpy()])`,
        expectedOutput: `TF Final AdamW th: [0.19858, 0.77386, -0.88009, 0.67014, -0.58295]`,
      },
    ],
  },

  d30t4: {
    useCaseTitle: 'Module 2 Capstone: Warmup + Cosine LR + Two-Step SAM + AdamW in PyTorch & TF',
    useCaseQuestion:
      'How do production deep learning stacks fuse Linear Warmup, Cosine Annealing, Cauchy-Schwarz SAM ascent, and `AdamW` into one unified optimization loop?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Warmup + Cosine + Two-Step SAM + torch.optim.AdamW',
        code: `import math
import torch

X = torch.tensor([
    [ 1.4,  0.8, -0.5,  1.1,  0.3],
    [ 0.7,  1.5,  0.4, -0.6,  0.9],
    [-0.8,  0.2,  1.6,  0.5, -0.4],
    [ 1.9, -0.9,  0.1,  1.7, -0.7],
], dtype=torch.float64)
y = torch.tensor([1.2, 0.9, -0.3, 1.4], dtype=torch.float64)
w = torch.nn.Parameter(torch.tensor([0.5, -0.4, 0.6, 0.2, -0.3], dtype=torch.float64))
opt = torch.optim.AdamW([w], lr=0.12, betas=(0.8, 0.9), weight_decay=0.02)
rho, eta_max = 0.15, 0.12

for ep in range(1, 5):
    eta = eta_max * (ep / 2) if ep <= 2 else eta_max * 0.5 * (1 + math.cos(math.pi * (ep - 2) / 3))
    opt.param_groups[0]["lr"] = eta
    opt.zero_grad()
    loss = 0.125 * torch.sum((X @ w - y) ** 2)
    loss.backward()
    with torch.no_grad():
        eps = rho * w.grad / torch.linalg.norm(w.grad)
        w_orig = w.detach().clone()
        w.add_(eps)
    opt.zero_grad()
    l_adv = 0.125 * torch.sum((X @ w - y) ** 2)
    l_adv.backward()
    with torch.no_grad():
        w.copy_(w_orig)
    opt.step()
    l_after = 0.125 * torch.sum((X @ w.detach() - y) ** 2)
    print(f"Ep {ep}: eta={eta:.4f} | L={float(l_after):.5f} | Sharp={float(l_adv - loss):.5f}")`,
        expectedOutput: `Ep 1: eta=0.0600 | L=0.35316 | Sharp=0.19307
Ep 2: eta=0.1200 | L=0.14744 | Sharp=0.16623
Ep 3: eta=0.0900 | L=0.05700 | Sharp=0.11363
Ep 4: eta=0.0300 | L=0.03834 | Sharp=0.07684`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Warmup + Cosine Schedule + GradientTape SAM + tf.keras.optimizers.AdamW',
        code: `import math
import tensorflow as tf

X = tf.constant([
    [ 1.4,  0.8, -0.5,  1.1,  0.3],
    [ 0.7,  1.5,  0.4, -0.6,  0.9],
    [-0.8,  0.2,  1.6,  0.5, -0.4],
    [ 1.9, -0.9,  0.1,  1.7, -0.7],
], dtype=tf.float64)
y = tf.constant([1.2, 0.9, -0.3, 1.4], dtype=tf.float64)
w = tf.Variable([0.5, -0.4, 0.6, 0.2, -0.3], dtype=tf.float64)
opt = tf.keras.optimizers.AdamW(learning_rate=0.12, beta_1=0.8, beta_2=0.9, weight_decay=0.02)

for ep in range(1, 5):
    eta = 0.12 * (ep / 2) if ep <= 2 else 0.12 * 0.5 * (1 + math.cos(math.pi * (ep - 2) / 3))
    opt.learning_rate.assign(eta)
    with tf.GradientTape() as t1:
        loss = 0.125 * tf.reduce_sum(tf.square(tf.linalg.matvec(X, w) - y))
    g = t1.gradient(loss, w)
    eps = 0.15 * g / tf.linalg.norm(g)
    w_adv = w + eps
    with tf.GradientTape() as t2:
        l_adv = 0.125 * tf.reduce_sum(tf.square(tf.linalg.matvec(X, w_adv) - y))
    g_adv = t2.gradient(l_adv, w_adv)
    opt.apply_gradients([(g_adv, w)])
    l_after = 0.125 * tf.reduce_sum(tf.square(tf.linalg.matvec(X, w) - y))
    print(f"TF Ep {ep}: L={float(l_after.numpy()):.5f}")`,
        expectedOutput: `TF Ep 1: L=0.35316
TF Ep 2: L=0.14744
TF Ep 3: L=0.05700
TF Ep 4: L=0.03834`,
      },
    ],
  },
};
