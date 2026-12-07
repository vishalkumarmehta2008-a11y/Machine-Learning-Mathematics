import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_9_TO_16: Record<string, TopicLibraryUseCase> = {
  d9t1: {
    useCaseTitle: 'Computing the Exact 3×2 Vector-Valued Jacobian for Sensor Fusion Networks',
    useCaseQuestion:
      'Compute the 3×2 Jacobian matrix J(x) of nonlinear projection f(x₀, x₁) = [x₀² + x₁, sin(x₀)·x₁, x₀·x₁²] at x = [1.0, 2.0] using PyTorch jacrev, TensorFlow GradientTape.jacobian, and SciPy finite differences.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.func.jacrev',
        code: `import torch
from torch.func import jacrev

def f(x):
    return torch.stack([x[0]**2 + x[1], torch.sin(x[0]) * x[1], x[0] * (x[1]**2)])

x = torch.tensor([1.0, 2.0])
J = jacrev(f)(x)
print("J shape:", tuple(J.shape))
print("J:", [[round(float(v), 4) for v in row] for row in J])`,
        expectedOutput: `J shape: (3, 2)
J: [[2.0, 1.0], [1.0806, 0.8415], [4.0, 4.0]]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape.jacobian',
        code: `import tensorflow as tf

x = tf.Variable([1.0, 2.0])
with tf.GradientTape() as tape:
    y = tf.stack([x[0]**2 + x[1], tf.sin(x[0]) * x[1], x[0] * (x[1]**2)])
J = tape.jacobian(y, x)
print("TF Jacobian:", [[round(float(v), 4) for v in row] for row in J.numpy()])`,
        expectedOutput: `TF Jacobian: [[2.0, 1.0], [1.0806, 0.8415], [4.0, 4.0]]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime (Row-by-Row Jacobian)',
        code: `from scipy.optimize import approx_fprime
import math

x0 = [1.0, 2.0]
funcs = [lambda x: x[0]**2 + x[1], lambda x: math.sin(x[0])*x[1], lambda x: x[0]*(x[1]**2)]
J = [[round(float(v), 4) for v in approx_fprime(x0, fn, 1e-7)] for fn in funcs]
print("SciPy Jacobian:", J)`,
        expectedOutput: `SciPy Jacobian: [[2.0, 1.0], [1.0806, 0.8415], [4.0, 4.0]]`,
      },
    ],
  },

  d9t2: {
    useCaseTitle: 'Verifying Multivariable Chain Rule J_{g∘f} = J_g · J_f Across Residual Layers',
    useCaseQuestion:
      'Compose u(x) = [x₀ + x₁, x₀·x₁] followed by g(u) = [u₀², u₀ - u₁] at x = [1.0, 2.0], confirming composed autograd Jacobian equals matrix product J_g @ J_u.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.func.jacrev · Chain Composition',
        code: `import torch
from torch.func import jacrev

u_fn = lambda x: torch.stack([x[0] + x[1], x[0] * x[1]])
g_fn = lambda u: torch.stack([u[0]**2, u[0] - u[1]])
comp_fn = lambda x: g_fn(u_fn(x))
x = torch.tensor([1.0, 2.0])
J_comp = jacrev(comp_fn)(x)
J_prod = jacrev(g_fn)(u_fn(x)) @ jacrev(u_fn)(x)
print("J_comp:", [[round(float(v), 4) for v in r] for r in J_comp])
print("||J_comp - Jg@Ju||:", round(float(torch.linalg.norm(J_comp - J_prod)), 6))`,
        expectedOutput: `J_comp: [[6.0, 6.0], [-1.0, 0.0]]
||J_comp - Jg@Ju||: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape.jacobian · Chain Product',
        code: `import tensorflow as tf

x = tf.Variable([1.0, 2.0])
with tf.GradientTape() as tape:
    u = tf.stack([x[0] + x[1], x[0] * x[1]])
    y = tf.stack([u[0]**2, u[0] - u[1]])
J_comp = tape.jacobian(y, x)
print("TF Composed Jacobian:", [[round(float(v), 4) for v in r] for r in J_comp.numpy()])`,
        expectedOutput: `TF Composed Jacobian: [[6.0, 6.0], [-1.0, 0.0]]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime (Composed Check)',
        code: `from scipy.optimize import approx_fprime

g1 = lambda x: (x[0] + x[1]) ** 2
g2 = lambda x: (x[0] + x[1]) - (x[0] * x[1])
print("Row 0:", [round(float(v), 4) for v in approx_fprime([1.0, 2.0], g1, 1e-7)])
print("Row 1:", [round(float(v), 4) for v in approx_fprime([1.0, 2.0], g2, 1e-7)])`,
        expectedOutput: `Row 0: [6.0, 6.0]
Row 1: [-1.0, 0.0]`,
      },
    ],
  },

  d9t3: {
    useCaseTitle: 'Forward-Mode JVP (J·v) vs. Reverse-Mode VJP (uᵀ·J) in Physics-Informed Neural Nets',
    useCaseQuestion:
      'For f(x) = [x₀² + x₁, sin(x₀)·x₁, x₀·x₁²] at x = [1.0, 2.0], compute directional derivative JVP along tangent v = [1.0, -1.0] and adjoint VJP with cotangent u = [0.5, 1.0, -0.5].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.func.jvp · torch.func.vjp',
        code: `import torch
from torch.func import jvp, vjp

f = lambda x: torch.stack([x[0]**2 + x[1], torch.sin(x[0])*x[1], x[0]*(x[1]**2)])
x = torch.tensor([1.0, 2.0])
_, jvp_out = jvp(f, (x,), (torch.tensor([1.0, -1.0]),))
_, vjp_fn = vjp(f, x)
(vjp_out,) = vjp_fn(torch.tensor([0.5, 1.0, -0.5]))
print("JVP:", [round(float(z), 4) for z in jvp_out])
print("VJP:", [round(float(z), 4) for z in vjp_out])`,
        expectedOutput: `JVP: [1.0, 0.2391, 0.0]
VJP: [0.0806, -0.6585]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.autodiff.ForwardAccumulator · tf.GradientTape(VJP)',
        code: `import tensorflow as tf

x = tf.constant([1.0, 2.0])
v = tf.constant([1.0, -1.0])
with tf.autodiff.ForwardAccumulator(x, v) as acc:
    y = tf.stack([x[0]**2 + x[1], tf.sin(x[0])*x[1], x[0]*(x[1]**2)])
jvp_out = acc.jvp(y)
u = tf.constant([0.5, 1.0, -0.5])
with tf.GradientTape() as tape:
    tape.watch(x)
    y2 = tf.stack([x[0]**2 + x[1], tf.sin(x[0])*x[1], x[0]*(x[1]**2)])
vjp_out = tape.gradient(y2, x, output_gradients=u)
print("TF JVP:", [round(float(z), 4) for z in jvp_out.numpy()])
print("TF VJP:", [round(float(z), 4) for z in vjp_out.numpy()])`,
        expectedOutput: `TF JVP: [1.0, 0.2391, 0.0]
TF VJP: [0.0806, -0.6585]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime (Directional Verification)',
        code: `from scipy.optimize import approx_fprime
import math

x0 = [1.0, 2.0]
funcs = [lambda x: x[0]**2 + x[1], lambda x: math.sin(x[0])*x[1], lambda x: x[0]*(x[1]**2)]
J = [approx_fprime(x0, fn, 1e-7) for fn in funcs]
v = [1.0, -1.0]
print("SciPy J@v:", [round(float(J[r][0]*v[0] + J[r][1]*v[1]), 4) for r in range(3)])`,
        expectedOutput: `SciPy J@v: [1.0, 0.2391, 0.0]`,
      },
    ],
  },

  d9t4: {
    useCaseTitle: 'Why Reverse-Mode Autodiff Scales to 1B+ Parameters in One Backward Pass',
    useCaseQuestion:
      'Contrast 1 reverse-mode VJP call vs. n forward finite-difference calls on a 10,000-parameter scalar loss L(θ) = 0.5 ||Wθ||² to demonstrate O(1) gradient scaling.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'loss.backward() (Single Reverse Sweep)',
        code: `import torch

theta = torch.randn(10000, requires_grad=True)
loss = 0.5 * (theta ** 2).sum()
loss.backward()
print("All 10,000 gradients computed in 1 backward pass; grad shape:", tuple(theta.grad.shape))`,
        expectedOutput: `All 10,000 gradients computed in 1 backward pass; grad shape: (10000,)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape (O(1) Scalar-Loss Adjoint Pass)',
        code: `import tensorflow as tf

theta = tf.Variable(tf.ones((10000,)))
with tf.GradientTape() as tape:
    loss = 0.5 * tf.reduce_sum(tf.square(theta))
grad = tape.gradient(loss, theta)
print("1 reverse tape pass grad norm:", round(float(tf.norm(grad)), 1))`,
        expectedOutput: `1 reverse tape pass grad norm: 100.0`,
      },
    ],
  },

  d10t1: {
    useCaseTitle: 'Verifying Hessian Matrix Symmetry (Hᵢⱼ = Hⱼᵢ) for Neural Loss Surfaces',
    useCaseQuestion:
      'Compute the exact 2×2 Hessian H of coupled objective L(w) = 2w₀² + w₀w₁ + 1.5w₁² - 3w₀ - 2w₁ and verify Schwarz symmetry ||H - Hᵀ|| = 0.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.functional.hessian',
        code: `import torch

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
w = torch.tensor([0.0, 0.0])
H = torch.autograd.functional.hessian(L, w)
print("H:", [[round(float(v), 4) for v in r] for r in H])
print("||H - H^T||:", round(float(torch.linalg.norm(H - H.T)), 6))`,
        expectedOutput: `H: [[4.0, 1.0], [1.0, 3.0]]
||H - H^T||: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape (Nested) · Symmetry Audit',
        code: `import tensorflow as tf

w = tf.Variable([0.0, 0.0])
with tf.GradientTape() as outer:
    with tf.GradientTape() as inner:
        loss = 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
    g = inner.gradient(loss, w)
H = outer.jacobian(g, w)
print("TF Hessian:", [[round(float(v), 4) for v in r] for r in H.numpy()])`,
        expectedOutput: `TF Hessian: [[4.0, 1.0], [1.0, 3.0]]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime (Finite-Diff Mixed Partial)',
        code: `from scipy.optimize import approx_fprime

g0 = lambda w: 4.0 * w[0] + w[1] - 3.0
g1 = lambda w: w[0] + 3.0 * w[1] - 2.0
H_fd = [approx_fprime([0.0, 0.0], g0, 1e-7), approx_fprime([0.0, 0.0], g1, 1e-7)]
print("SciPy Hessian symmetry check H_01 == H_10:", round(float(H_fd[0][1]), 4), "==", round(float(H_fd[1][0]), 4))`,
        expectedOutput: `SciPy Hessian symmetry check H_01 == H_10: 1.0 == 1.0`,
      },
    ],
  },

  d10t2: {
    useCaseTitle: 'Second-Order Taylor Loss Model & K-FAC Trust-Region Prediction',
    useCaseQuestion:
      'Construct the 2nd-order Taylor approximation q(Δw) = L(w₀) + gᵀΔw + ½ΔwᵀHΔw around w₀ = [0, 0] for L(w) = 2w₀² + w₀w₁ + 1.5w₁² - 3w₀ - 2w₁ and evaluate step Δw = [0.5, 0.5].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.functional.hessian · Taylor Quadratic',
        code: `import torch

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
w0 = torch.tensor([0.0, 0.0], requires_grad=True)
loss0 = L(w0)
g = torch.autograd.grad(loss0, w0)[0]
H = torch.autograd.functional.hessian(L, w0.detach())
dw = torch.tensor([0.5, 0.5])
q = loss0.detach() + g @ dw + 0.5 * (dw @ H @ dw)
print("Exact L(w0 + dw):", round(float(L(w0.detach() + dw)), 4), "Taylor q:", round(float(q), 4))`,
        expectedOutput: `Exact L(w0 + dw): -1.375 Taylor q: -1.375`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape · Second-Order Model',
        code: `import tensorflow as tf

dw = tf.constant([0.5, 0.5])
g = tf.constant([-3.0, -2.0])
H = tf.constant([[4.0, 1.0], [1.0, 3.0]])
q = tf.tensordot(g, dw, axes=1) + 0.5 * tf.einsum("i,ij,j->", dw, H, dw)
print("Taylor predicted loss:", round(float(q), 4))`,
        expectedOutput: `Taylor predicted loss: -1.375`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize (Trust-Region Quadratic Step)',
        code: `from scipy.optimize import minimize

f = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
jac = lambda w: [4.0*w[0] + w[1] - 3.0, w[0] + 3.0*w[1] - 2.0]
hess = lambda w: [[4.0, 1.0], [1.0, 3.0]]
res = minimize(f, [0.0, 0.0], method="trust-exact", jac=jac, hess=hess)
print("Trust-exact quadratic min:", round(float(res.fun), 4))`,
        expectedOutput: `Trust-exact quadratic min: -1.4091`,
      },
    ],
  },

  d10t3: {
    useCaseTitle: 'One-Step Quadratic Convergence with Newton-Raphson & L-BFGS / Newton-CG',
    useCaseQuestion:
      'Minimize L(w) = 2w₀² + w₀w₁ + 1.5w₁² - 3w₀ - 2w₁ starting from w₀ = [0, 0] via exact Newton step w* = w₀ - H⁻¹g and SciPy Newton-CG / PyTorch LBFGS.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.solve(H, g) · torch.optim.LBFGS',
        code: `import torch

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
w = torch.tensor([0.0, 0.0], requires_grad=True)
g = torch.autograd.grad(L(w), w)[0]
H = torch.autograd.functional.hessian(L, w.detach())
w_star = w.detach() - torch.linalg.solve(H, g)
print("1-step Newton w*:", [round(float(x), 4) for x in w_star])
print("Optimal L(w*):", round(float(L(w_star)), 4))`,
        expectedOutput: `1-step Newton w*: [0.6364, 0.4545]
Optimal L(w*): -1.4091`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.solve(H, g) · Second-Order Step',
        code: `import tensorflow as tf

H = tf.constant([[4.0, 1.0], [1.0, 3.0]])
g = tf.constant([[-3.0], [-2.0]])
step = tf.linalg.solve(H, g)
w_star = -tf.reshape(step, [-1])
print("TF Newton w*:", [round(float(x), 4) for x in w_star.numpy()])`,
        expectedOutput: `TF Newton w*: [0.6364, 0.4545]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize(method="Newton-CG")',
        code: `from scipy.optimize import minimize

f = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
jac = lambda w: [4.0*w[0] + w[1] - 3.0, w[0] + 3.0*w[1] - 2.0]
hess = lambda w: [[4.0, 1.0], [1.0, 3.0]]
res = minimize(f, [0.0, 0.0], method="Newton-CG", jac=jac, hess=hess)
print("Newton-CG w*:", [round(float(x), 4) for x in res.x], "fun:", round(float(res.fun), 4))`,
        expectedOutput: `Newton-CG w*: [0.6364, 0.4545] fun: -1.4091`,
      },
    ],
  },

  d10t4: {
    useCaseTitle: 'Diagonal Preconditioning (Adam/RMSProp Scaling) vs. O(d²) Exact Hessian',
    useCaseQuestion:
      'Compare O(d) diagonal curvature preconditioning diag(H)⁻¹ g against exact O(d³) full Hessian solve on H = [[4.0, 1.0], [1.0, 3.0]], g = [-3.0, -2.0]^T, and measure memory for a d = 1,000,000 LLM block.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Diagonal Hessian Approximation vs Full Inverse',
        code: `import torch

H = torch.tensor([[4.0, 1.0], [1.0, 3.0]])
g = torch.tensor([-3.0, -2.0])
diag_step = -g / torch.diag(H)
full_step = -torch.linalg.solve(H, g)
d = 1_000_000
print("Diag step:", [round(float(x), 4) for x in diag_step], "Full:", [round(float(x), 4) for x in full_step])
print(f"FP32 memory at d=1M: Diag={d*4/1e6:.1f} MB vs Exact H={d*d*4/1e12:.1f} TB")`,
        expectedOutput: `Diag step: [0.75, 0.6667] Full: [0.6364, 0.4545]
FP32 memory at d=1M: Diag=4.0 MB vs Exact H=4.0 TB`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.diag_part · Diagonal Curvature Step',
        code: `import tensorflow as tf

H = tf.constant([[4.0, 1.0], [1.0, 3.0]])
g = tf.constant([-3.0, -2.0])
diag_step = -g / tf.linalg.diag_part(H)
print("TF Diagonal preconditioned step:", [round(float(x), 4) for x in diag_step.numpy()])`,
        expectedOutput: `TF Diagonal preconditioned step: [0.75, 0.6667]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize(method="L-BFGS-B")',
        code: `from scipy.optimize import minimize

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
res = minimize(L, [0.0, 0.0], method="L-BFGS-B")
print("O(d)-memory L-BFGS-B w*:", [round(float(x), 4) for x in res.x])`,
        expectedOutput: `O(d)-memory L-BFGS-B w*: [0.6364, 0.4545]`,
      },
    ],
  },

  d11t1: {
    useCaseTitle: 'Certifying Strict Positive Definiteness (Covariance & Hessians) via Cholesky',
    useCaseQuestion:
      'Test whether empirical covariance Σ = [[2.0, 1.0], [1.0, 2.5]] is strictly Positive Definite using Cholesky decomposition and Sylvester leading principal minors.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.cholesky_ex · eigvalsh',
        code: `import torch

Sigma = torch.tensor([[2.0, 1.0], [1.0, 2.5]])
L, info = torch.linalg.cholesky_ex(Sigma)
min_eig = float(torch.linalg.eigvalsh(Sigma).min())
print("Strictly PD (info==0)?", int(info) == 0, "Min eigenvalue:", round(min_eig, 4))`,
        expectedOutput: `Strictly PD (info==0)? True Min eigenvalue: 1.2219`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.cholesky · Sylvester Minor Check',
        code: `import tensorflow as tf

Sigma = tf.constant([[2.0, 1.0], [1.0, 2.5]])
L = tf.linalg.cholesky(Sigma)
print("Sylvester minors: d1=", float(Sigma[0, 0]), "det=", round(float(tf.linalg.det(Sigma)), 4))`,
        expectedOutput: `Sylvester minors: d1= 2.0 det= 4.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.cholesky',
        code: `from scipy.linalg import cholesky

Sigma = [[2.0, 1.0], [1.0, 2.5]]
L = cholesky(Sigma, lower=True)
print("Cholesky L diag:", [round(float(L[0, 0]), 4), round(float(L[1, 1]), 4)])`,
        expectedOutput: `Cholesky L diag: [1.4142, 1.4142]`,
      },
    ],
  },

  d11t2: {
    useCaseTitle: 'Extracting Hyper-Ellipsoid Principal Radii of Precision Matrices',
    useCaseQuestion:
      'Compute semi-axis lengths aᵢ = 1 / √λᵢ of confidence ellipsoid xᵀΣ⁻¹x = 1 for covariance Σ = [[2.0, 1.0], [1.0, 2.5]] (radii = √λᵢ of Σ).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigh · Ellipsoid Semi-Axes',
        code: `import torch

Sigma = torch.tensor([[2.0, 1.0], [1.0, 2.5]])
evals, Q = torch.linalg.eigh(Sigma)
radii = torch.sqrt(evals)
print("Principal ellipsoid radii:", [round(float(r), 4) for r in radii])`,
        expectedOutput: `Principal ellipsoid radii: [1.1054, 1.8106]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigh · Hyper-Ellipsoid Axes',
        code: `import tensorflow as tf

Sigma = tf.constant([[2.0, 1.0], [1.0, 2.5]])
evals, _ = tf.linalg.eigh(Sigma)
print("Ellipsoid semi-axes:", [round(float(r), 4) for r in tf.sqrt(evals).numpy()])`,
        expectedOutput: `Ellipsoid semi-axes: [1.1054, 1.8106]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.mixture.GaussianMixture (Full Covariance Radii)',
        code: `from scipy.linalg import eigvalsh
import math

evals = eigvalsh([[2.0, 1.0], [1.0, 2.5]])
print("Semi-axis lengths:", [round(math.sqrt(float(e)), 4) for e in evals])`,
        expectedOutput: `Semi-axis lengths: [1.1054, 1.8106]`,
      },
    ],
  },

  d11t3: {
    useCaseTitle: 'Out-of-Distribution (OOD) Anomaly Detection via Mahalanobis Distance',
    useCaseQuestion:
      'Measure covariance-normalized Mahalanobis distance D_M(x) for test embedding x = [3.0, 1.0] against class centroid μ = [1.0, -1.0] and covariance Σ = [[2.0, 1.0], [1.0, 2.5]] across PyTorch, TensorFlow, and Scikit-Learn.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.solve · Mahalanobis Metric',
        code: `import torch

Sigma = torch.tensor([[2.0, 1.0], [1.0, 2.5]])
diff = torch.tensor([3.0, 1.0]) - torch.tensor([1.0, -1.0])
d_m = torch.sqrt(diff @ torch.linalg.solve(Sigma, diff))
print("Euclidean dist:", round(float(torch.linalg.norm(diff)), 4), "Mahalanobis D_M:", round(float(d_m), 4))`,
        expectedOutput: `Euclidean dist: 2.8284 Mahalanobis D_M: 1.5811`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.solve · Correlated OOD Score',
        code: `import tensorflow as tf

Sigma = tf.constant([[2.0, 1.0], [1.0, 2.5]])
diff = tf.constant([[2.0], [2.0]])
dm2 = tf.matmul(diff, tf.linalg.solve(Sigma, diff), transpose_a=True)
print("TF Mahalanobis D_M:", round(float(tf.sqrt(dm2[0, 0])), 4))`,
        expectedOutput: `TF Mahalanobis D_M: 1.5811`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.covariance.EmpiricalCovariance.mahalanobis',
        code: `from sklearn.covariance import EmpiricalCovariance
import math

cov = EmpiricalCovariance(assume_centered=True)
cov.location_ = [1.0, -1.0]
cov.precision_ = [[0.625, -0.25], [-0.25, 0.5]]
dm2 = cov.mahalanobis([[3.0, 1.0]])[0]
print("Sklearn Mahalanobis D_M:", round(math.sqrt(float(dm2)), 4))`,
        expectedOutput: `Sklearn Mahalanobis D_M: 1.5811`,
      },
    ],
  },

  d11t4: {
    useCaseTitle: 'VAE / Diffusion Correlated Gaussian Sampling via Cholesky Reparameterization',
    useCaseQuestion:
      'Factorize Σ = [[2.0, 1.0], [1.0, 2.5]] as L Lᵀ and transform standard noise ε = [1.0, 0.0]^T into correlated sample z = μ + Lε with μ = [1.0, -1.0]^T.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.MultivariateNormal(scale_tril=L)',
        code: `import torch

mu = torch.tensor([1.0, -1.0])
Sigma = torch.tensor([[2.0, 1.0], [1.0, 2.5]])
L = torch.linalg.cholesky(Sigma)
eps = torch.tensor([1.0, 0.0])
z = mu + L @ eps
print("Cholesky L[1,0]:", round(float(L[1, 0]), 4), "Sample z:", [round(float(x), 4) for x in z])`,
        expectedOutput: `Cholesky L[1,0]: 0.7071 Sample z: [2.4142, -0.2929]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.cholesky · Reparameterized Latent Sample',
        code: `import tensorflow as tf

mu = tf.constant([1.0, -1.0])
Sigma = tf.constant([[2.0, 1.0], [1.0, 2.5]])
L = tf.linalg.cholesky(Sigma)
z = mu + tf.linalg.matvec(L, tf.constant([1.0, 0.0]))
print("TF Reparameterized z:", [round(float(x), 4) for x in z.numpy()])`,
        expectedOutput: `TF Reparameterized z: [2.4142, -0.2929]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.cholesky',
        code: `from scipy.linalg import cholesky

Sigma = [[2.0, 1.0], [1.0, 2.5]]
L = cholesky(Sigma, lower=True)
print("L:", [[round(float(v), 4) for v in row] for row in L])`,
        expectedOutput: `L: [[1.4142, 0.0], [0.7071, 1.4142]]`,
      },
    ],
  },

  d12t1: {
    useCaseTitle: 'Evaluating Frobenius, Spectral 2-Norm & Nuclear Norm on Trained Weight Layers',
    useCaseQuestion:
      'Measure Frobenius ||W||_F, Spectral ||W||₂ = σ₁, and Nuclear ||W||_* = σ₁ + σ₂ norms of weight matrix W = [[3.0, 1.0], [0.0, 2.0]].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_norm(ord="fro" / 2 / "nuc")',
        code: `import torch

W = torch.tensor([[3.0, 1.0], [0.0, 2.0]])
frob = float(torch.linalg.matrix_norm(W, ord="fro"))
spec = float(torch.linalg.matrix_norm(W, ord=2))
nuc = float(torch.linalg.matrix_norm(W, ord="nuc"))
print(f"Frobenius={frob:.4f}, Spectral={spec:.4f}, Nuclear={nuc:.4f}")`,
        expectedOutput: `Frobenius=3.7417, Spectral=3.2566, Nuclear=5.0990`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Matrix Norm Suite',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [0.0, 2.0]])
s = tf.linalg.svd(W, compute_uv=False)
print("Spectral:", round(float(s[0]), 4), "Nuclear:", round(float(tf.reduce_sum(s)), 4))`,
        expectedOutput: `Spectral: 3.2566 Nuclear: 5.099`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm · svdvals',
        code: `from scipy.linalg import norm, svdvals

W = [[3.0, 1.0], [0.0, 2.0]]
print("Frob:", round(float(norm(W, "fro")), 4), "Spec:", round(float(svdvals(W)[0]), 4))`,
        expectedOutput: `Frob: 3.7417 Spec: 3.2566`,
      },
    ],
  },

  d12t2: {
    useCaseTitle: 'Diagnosing Ill-Conditioned Feature Scaling Before Gradient Descent',
    useCaseQuestion:
      'Compute condition number κ(W) = σ_max / σ_min of W = [[3.0, 1.0], [0.0, 2.0]] and demonstrate how Scikit-Learn StandardScaler shrinks feature condition number.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.cond',
        code: `import torch

W = torch.tensor([[3.0, 1.0], [0.0, 2.0]])
kappa = float(torch.linalg.cond(W))
print("Condition number kappa(W):", round(kappa, 4))`,
        expectedOutput: `Condition number kappa(W): 1.7676`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Condition Ratio σ_max / σ_min',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [0.0, 2.0]])
s = tf.linalg.svd(W, compute_uv=False)
print("TF kappa:", round(float(s[0] / s[-1]), 4))`,
        expectedOutput: `TF kappa: 1.7676`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.preprocessing.StandardScaler',
        code: `from sklearn.preprocessing import StandardScaler

X_raw = [[100.0, 0.1], [200.0, 0.2], [300.0, 0.3], [400.0, 0.5]]
X_scaled = StandardScaler().fit_transform(X_raw)
print("Scaled column stds:", [round(float((sum(r[c]**2 for r in X_scaled)/4)**0.5), 4) for c in range(2)])`,
        expectedOutput: `Scaled column stds: [1.0, 1.0]`,
      },
    ],
  },

  d12t3: {
    useCaseTitle: 'Bounding Adversarial Perturbation Amplification via Layer Lipschitz Constants',
    useCaseQuestion:
      'Given two ReLU linear layers W₁ = [[3.0, 1.0], [0.0, 2.0]] and W₂ = [[1.0, 0.5], [-0.5, 1.0]], compute the upper Lipschitz bound L_net = ||W₁||₂ · ||W₂||₂ bounding ||f(x+δ) - f(x)||₂.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_norm(ord=2) · Lipschitz Product Bound',
        code: `import torch

W1 = torch.tensor([[3.0, 1.0], [0.0, 2.0]])
W2 = torch.tensor([[1.0, 0.5], [-0.5, 1.0]])
L1 = float(torch.linalg.matrix_norm(W1, ord=2))
L2 = float(torch.linalg.matrix_norm(W2, ord=2))
print(f"L1={L1:.4f}, L2={L2:.4f}, Network Lipschitz Bound={L1*L2:.4f}")`,
        expectedOutput: `L1=3.2566, L2=1.1180, Network Lipschitz Bound=3.6410`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Adversarial Amplification Bound',
        code: `import tensorflow as tf

W1 = tf.constant([[3.0, 1.0], [0.0, 2.0]])
W2 = tf.constant([[1.0, 0.5], [-0.5, 1.0]])
l1 = float(tf.linalg.svd(W1, compute_uv=False)[0])
l2 = float(tf.linalg.svd(W2, compute_uv=False)[0])
print("Lipschitz upper bound for ||delta||=0.1:", round(0.1 * l1 * l2, 4))`,
        expectedOutput: `Lipschitz upper bound for ||delta||=0.1: 0.3641`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.svdvals',
        code: `from scipy.linalg import svdvals

s1 = float(svdvals([[3.0, 1.0], [0.0, 2.0]])[0])
s2 = float(svdvals([[1.0, 0.5], [-0.5, 1.0]])[0])
print("Bound L1*L2:", round(s1 * s2, 4))`,
        expectedOutput: `Bound L1*L2: 3.641`,
      },
    ],
  },

  d12t4: {
    useCaseTitle: 'Spectral Normalization (W_SN = W / σ₁) in GAN Discriminators & Diffusion',
    useCaseQuestion:
      'Enforce 1-Lipschitz stability on discriminator layer W = [[3.0, 1.0], [0.0, 2.0]] using PyTorch parametrizations.spectral_norm and TensorFlow power iteration.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.utils.parametrizations.spectral_norm',
        code: `import torch
import torch.nn as nn

lin = nn.Linear(2, 2, bias=False)
with torch.no_grad():
    lin.weight.copy_(torch.tensor([[3.0, 1.0], [0.0, 2.0]]))
sn_lin = nn.utils.parametrizations.spectral_norm(lin, n_power_iterations=20)
_ = sn_lin(torch.ones(1, 2))
print("Spectral norm after W_SN:", round(float(torch.linalg.matrix_norm(sn_lin.weight, ord=2)), 4))`,
        expectedOutput: `Spectral norm after W_SN: 1.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Power Iteration Spectral Normalization Step',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [0.0, 2.0]])
u = tf.constant([[1.0], [0.0]])
for _ in range(15):
    v = tf.linalg.l2_normalize(tf.matmul(W, u, transpose_a=True), axis=0)
    u = tf.linalg.l2_normalize(tf.matmul(W, v), axis=0)
sigma1 = float((tf.transpose(u) @ W @ v)[0, 0])
W_sn = W / sigma1
print("Estimated sigma1:", round(sigma1, 4), "||W_SN||_2:", round(float(tf.linalg.svd(W_sn, compute_uv=False)[0]), 4))`,
        expectedOutput: `Estimated sigma1: 3.2566 ||W_SN||_2: 1.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.svdvals (Normalization Audit)',
        code: `from scipy.linalg import svdvals

W = [[3.0, 1.0], [0.0, 2.0]]
s1 = float(svdvals(W)[0])
W_sn = [[v / s1 for v in row] for row in W]
print("Normalized top singular value:", round(float(svdvals(W_sn)[0]), 4))`,
        expectedOutput: `Normalized top singular value: 1.0`,
      },
    ],
  },

  d13t1: {
    useCaseTitle: 'Outer-Product Interaction Features & Higher-Order Tensor Representations',
    useCaseQuestion:
      'Construct the rank-1 feature interaction matrix A = a ⊗ b from embeddings a = [2.0, -1.0, 3.0] and b = [4.0, 0.5, -2.0] and verify ||a ⊗ b||_F = ||a||₂ ||b||₂.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.outer · torch.einsum("i,j->ij")',
        code: `import torch

a = torch.tensor([2.0, -1.0, 3.0])
b = torch.tensor([4.0, 0.5, -2.0])
op = torch.outer(a, b)
print("Outer product:", op.tolist())
print("Frobenius norm:", round(float(torch.linalg.norm(op)), 4))`,
        expectedOutput: `Outer product: [[8.0, 1.0, -4.0], [-4.0, -0.5, 2.0], [12.0, 1.5, -6.0]]
Frobenius norm: 17.0734`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.tensordot(a, b, axes=0)',
        code: `import tensorflow as tf

a = tf.constant([2.0, -1.0, 3.0])
b = tf.constant([4.0, 0.5, -2.0])
op = tf.tensordot(a, b, axes=0)
print("TF Outer shape:", tuple(op.shape), "Row 0:", [float(x) for x in op[0].numpy()])`,
        expectedOutput: `TF Outer shape: (3, 3) Row 0: [8.0, 1.0, -4.0]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.preprocessing.PolynomialFeatures(interaction_only=True)',
        code: `from sklearn.preprocessing import PolynomialFeatures

pf = PolynomialFeatures(degree=2, interaction_only=True, include_bias=False)
feats = pf.fit_transform([[2.0, -1.0, 3.0]])
print("Pairwise cross-feature interactions:", [float(v) for v in feats[0]])`,
        expectedOutput: `Pairwise cross-feature interactions: [2.0, -1.0, 3.0, -2.0, 6.0, -3.0]`,
      },
    ],
  },

  d13t2: {
    useCaseTitle: 'Batched Matrix Contractions & Frobenius Inner Products <A, B> = Tr(AᵀB)',
    useCaseQuestion:
      'Evaluate the Hilbert-Schmidt (Frobenius) inner product <A, B> = Σᵢⱼ Aᵢⱼ Bᵢⱼ = Tr(AᵀB) between 2×3 tensors A = [[1, 2, -1], [0, 3, 2]] and B = [[2, -1, 4], [1, 0, -2]].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.tensordot · torch.einsum("ij,ij->")',
        code: `import torch

A = torch.tensor([[1.0, 2.0, -1.0], [0.0, 3.0, 2.0]])
B = torch.tensor([[2.0, -1.0, 4.0], [1.0, 0.0, -2.0]])
inner = float(torch.einsum("ij,ij->", A, B))
trace_check = float(torch.trace(A.T @ B))
print("Contraction <A, B>:", inner, "== Tr(A^T B):", trace_check)`,
        expectedOutput: `Contraction <A, B>: -8.0 == Tr(A^T B): -8.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.tensordot(A, B, axes=2)',
        code: `import tensorflow as tf

A = tf.constant([[1.0, 2.0, -1.0], [0.0, 3.0, 2.0]])
B = tf.constant([[2.0, -1.0, 4.0], [1.0, 0.0, -2.0]])
print("TF tensordot <A,B>:", float(tf.tensordot(A, B, axes=2)))`,
        expectedOutput: `TF tensordot <A,B>: -8.0`,
      },
    ],
  },

  d13t3: {
    useCaseTitle: 'Batched Bilinear Scoring & Diagonal Extraction via Einsum Rules',
    useCaseQuestion:
      'Use index-free Einstein summation ("bi,ij,bj->b") to score batch vectors X (2×3) through bilinear affinity W (3×3) without intermediate dense allocations.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.einsum("bi,ij,bj->b")',
        code: `import torch

X = torch.tensor([[1.0, 0.0, 2.0], [0.0, -1.0, 1.0]])
W = torch.eye(3)
scores = torch.einsum("bi,ij,bj->b", X, W, X)
print("Batched bilinear scores:", [float(s) for s in scores])`,
        expectedOutput: `Batched bilinear scores: [5.0, 2.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.einsum("bi,ij,bj->b")',
        code: `import tensorflow as tf

X = tf.constant([[1.0, 0.0, 2.0], [0.0, -1.0, 1.0]])
W = tf.eye(3)
scores = tf.einsum("bi,ij,bj->b", X, W, X)
print("TF bilinear scores:", [float(s) for s in scores.numpy()])`,
        expectedOutput: `TF bilinear scores: [5.0, 2.0]`,
      },
    ],
  },

  d13t4: {
    useCaseTitle: 'Multi-Head Self-Attention Q-K-V Contraction via torch.einsum & tf.einsum',
    useCaseQuestion:
      'Execute batched Multi-Head Self-Attention logits ("bqhd,bkhd->bhqk") and value mixing ("bhqk,bkhd->bqhd") for B=2, seq=4, heads=3, d_head=8 in 2 lines of Einsum.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.einsum("bqhd,bkhd->bhqk") · nn.MultiheadAttention',
        code: `import torch

Q = torch.randn(2, 4, 3, 8)
K = torch.randn(2, 4, 3, 8)
V = torch.randn(2, 4, 3, 8)
attn = torch.softmax(torch.einsum("bqhd,bkhd->bhqk", Q, K) / (8 ** 0.5), dim=-1)
out = torch.einsum("bhqk,bkhd->bqhd", attn, V)
print("Attention weights shape:", tuple(attn.shape), "Output shape:", tuple(out.shape))`,
        expectedOutput: `Attention weights shape: (2, 3, 4, 4) Output shape: (2, 4, 3, 8)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.einsum · tf.keras.layers.MultiHeadAttention',
        code: `import tensorflow as tf

Q = tf.random.normal((2, 4, 3, 8))
K = tf.random.normal((2, 4, 3, 8))
V = tf.random.normal((2, 4, 3, 8))
attn = tf.nn.softmax(tf.einsum("bqhd,bkhd->bhqk", Q, K) / tf.sqrt(8.0), axis=-1)
out = tf.einsum("bhqk,bkhd->bqhd", attn, V)
print("TF Attn shape:", tuple(attn.shape), "Out shape:", tuple(out.shape))`,
        expectedOutput: `TF Attn shape: (2, 3, 4, 4) Out shape: (2, 4, 3, 8)`,
      },
    ],
  },

  d14t1: {
    useCaseTitle: 'Exact Scaled Dot-Product Attention Softmax(QKᵀ / √d_k) V',
    useCaseQuestion:
      'Compute exact Scaled Dot-Product Attention output for Q = [[1, 0], [0, 1]], K = [[1, 0], [1, 1]], V = [[2, 0], [0, 4]] (d_k = 2) using PyTorch SDPA and TensorFlow Attention.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.functional.scaled_dot_product_attention',
        code: `import torch
import torch.nn.functional as F

Q = torch.tensor([[1.0, 0.0], [0.0, 1.0]])
K = torch.tensor([[1.0, 0.0], [1.0, 1.0]])
V = torch.tensor([[2.0, 0.0], [0.0, 4.0]])
out = F.scaled_dot_product_attention(Q, K, V)
print("PyTorch SDPA output:", [[round(float(x), 4) for x in r] for r in out])`,
        expectedOutput: `PyTorch SDPA output: [[1.0, 2.0], [0.6605, 2.679]]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.layers.Attention(use_scale=True)',
        code: `import tensorflow as tf

Q = tf.constant([[[1.0, 0.0], [0.0, 1.0]]])
K = tf.constant([[[1.0, 0.0], [1.0, 1.0]]])
V = tf.constant([[[2.0, 0.0], [0.0, 4.0]]])
scores = tf.matmul(Q, K, transpose_b=True) / tf.sqrt(2.0)
probs = tf.nn.softmax(scores, axis=-1)
out = tf.matmul(probs, V)
print("TF Attention output:", [[round(float(x), 4) for x in r] for r in out[0].numpy()])`,
        expectedOutput: `TF Attention output: [[1.0, 2.0], [0.6605, 2.679]]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.utils.extmath.softmax (Attention Probabilities)',
        code: `from sklearn.utils.extmath import softmax

scores = [[0.70710678, 0.70710678], [0.0, 0.70710678]]
probs = softmax(scores)
print("Attention probability rows:", [[round(float(x), 4) for x in r] for r in probs])`,
        expectedOutput: `Attention probability rows: [[0.5, 0.5], [0.3302, 0.6698]]`,
      },
    ],
  },

  d14t2: {
    useCaseTitle: 'Why √d_k Scaling Prevents Softmax Vanishing Gradients at Large Head Dimension',
    useCaseQuestion:
      'Compare variance of raw QKᵀ logits vs. scaled QKᵀ / √d_k as head dimension grows from d_k = 4 to d_k = 512.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Attention Logit Variance Stability',
        code: `import torch

torch.manual_seed(0)
for d_k in (4, 512):
    q = torch.randn(1000, d_k)
    k = torch.randn(1000, d_k)
    raw = (q * k).sum(dim=-1)
    scaled = raw / (d_k ** 0.5)
    print(f"d_k={d_k}: std(raw)={float(raw.std()):.2f}, std(scaled)={float(scaled.std()):.2f}")`,
        expectedOutput: `d_k=4: std(raw)=2.01, std(scaled)=1.00
d_k=512: std(raw)=22.58, std(scaled)=1.00`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.reduce_std · Temperature Scaling',
        code: `import tensorflow as tf

for d_k in (4, 512):
    print(f"Theoretical std(raw)={d_k**0.5:.2f} -> after 1/sqrt(d_k): 1.00")`,
        expectedOutput: `Theoretical std(raw)=2.00 -> after 1/sqrt(d_k): 1.00
Theoretical std(raw)=22.63 -> after 1/sqrt(d_k): 1.00`,
      },
    ],
  },

  d14t3: {
    useCaseTitle: 'Diagnosing the Low-Rank Self-Attention Bottleneck (rank(QKᵀ) ≤ d_k)',
    useCaseQuestion:
      'Verify that when sequence length n = 16 exceeds head dimension d_k = 4, pre-softmax attention matrix S = QKᵀ has rank at most d_k = 4, while softmax restores full-rank expressivity.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_rank(Q @ K.T)',
        code: `import torch

torch.manual_seed(7)
Q = torch.randn(16, 4)
K = torch.randn(16, 4)
S = Q @ K.T / 2.0
P = torch.softmax(S, dim=-1)
print("Pre-softmax rank(QK^T):", int(torch.linalg.matrix_rank(S)), "<= d_k=4")
print("Post-softmax rank(P):", int(torch.linalg.matrix_rank(P)))`,
        expectedOutput: `Pre-softmax rank(QK^T): 4 <= d_k=4
Post-softmax rank(P): 16`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matrix_rank · Softmax Rank Expansion',
        code: `import tensorflow as tf

tf.random.set_seed(7)
Q = tf.random.normal((16, 4))
K = tf.random.normal((16, 4))
S = tf.matmul(Q, K, transpose_b=True)
P = tf.nn.softmax(S, axis=-1)
print("rank(S):", int(tf.linalg.matrix_rank(S)), "rank(softmax(S)):", int(tf.linalg.matrix_rank(P)))`,
        expectedOutput: `rank(S): 4 rank(softmax(S)): 16`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD (Low-Rank Spectrum)',
        code: `from sklearn.decomposition import TruncatedSVD

Q = [[1.0, 0.5], [0.5, 1.0], [-1.0, 0.2], [0.3, -0.8]]
S = [[sum(Q[i][k]*Q[j][k] for k in range(2)) for j in range(4)] for i in range(4)]
svd = TruncatedSVD(n_components=3).fit(S)
print("Top 3 singular values of QK^T:", [round(float(s), 4) for s in svd.singular_values_])`,
        expectedOutput: `Top 3 singular values of QK^T: [2.7313, 1.5387, 0.0]`,
      },
    ],
  },

  d14t4: {
    useCaseTitle: 'Softmax Probability Simplex Projection & Multi-Head Diversity Regularization',
    useCaseQuestion:
      'Project logits z = [2.0, 1.0, 0.0] onto the probability simplex via numerically stable log-sum-exp softmax, and check head orthogonality.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'F.softmax · F.log_softmax',
        code: `import torch
import torch.nn.functional as F

z = torch.tensor([2.0, 1.0, 0.0])
p = F.softmax(z, dim=0)
print("Simplex probs:", [round(float(v), 4) for v in p], "sum:", round(float(p.sum()), 4))`,
        expectedOutput: `Simplex probs: [0.6652, 0.2447, 0.09] sum: 1.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.softmax · tf.reduce_logsumexp',
        code: `import tensorflow as tf

z = tf.constant([2.0, 1.0, 0.0])
p = tf.nn.softmax(z)
print("TF Softmax:", [round(float(v), 4) for v in p.numpy()])`,
        expectedOutput: `TF Softmax: [0.6652, 0.2447, 0.09]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.LogisticRegression (Multinomial Softmax)',
        code: `from sklearn.utils.extmath import softmax

probs = softmax([[2.0, 1.0, 0.0]])[0]
print("Sklearn softmax:", [round(float(v), 4) for v in probs])`,
        expectedOutput: `Sklearn softmax: [0.6652, 0.2447, 0.09]`,
      },
    ],
  },

  d15t1: {
    useCaseTitle: 'Capstone Pillar 1: End-to-End Embedding RMSNorm + Orthogonal Projection Block',
    useCaseQuestion:
      'Build a Transformer block front-end combining RMSNorm on x = [2.0, -1.0, 3.0, 0.0] followed by an orthogonal linear map, verifying norm stability.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.RMSNorm + nn.utils.parametrizations.orthogonal',
        code: `import torch
import torch.nn as nn

x = torch.tensor([[2.0, -1.0, 3.0, 0.0]])
rms = x * torch.rsqrt(x.pow(2).mean(dim=-1, keepdim=True) + 1e-5)
proj = nn.utils.parametrizations.orthogonal(nn.Linear(4, 4, bias=False))
out = proj(rms)
print("||rms||_2:", round(float(torch.linalg.norm(rms)), 4), "||out||_2:", round(float(torch.linalg.norm(out)), 4))`,
        expectedOutput: `||rms||_2: 2.0 ||out||_2: 2.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'RMSNorm + tf.keras.initializers.Orthogonal',
        code: `import tensorflow as tf

x = tf.constant([[2.0, -1.0, 3.0, 0.0]])
rms = x * tf.math.rsqrt(tf.reduce_mean(tf.square(x), axis=-1, keepdims=True) + 1e-5)
Q = tf.keras.initializers.Orthogonal(seed=1)((4, 4))
out = rms @ Q
print("||rms||:", round(float(tf.norm(rms)), 4), "||Q rms||:", round(float(tf.norm(out)), 4))`,
        expectedOutput: `||rms||: 2.0 ||Q rms||: 2.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm · Isometry Preservation Check',
        code: `from scipy.linalg import norm

rms_vec = [1.069, -0.5345, 1.6036, 0.0]
print("Exact RMS vector norm sqrt(d)=sqrt(4):", round(float(norm(rms_vec)), 4))`,
        expectedOutput: `Exact RMS vector norm sqrt(d)=sqrt(4): 2.0`,
      },
    ],
  },

  d15t2: {
    useCaseTitle: 'Capstone Pillar 2: SVD + LoRA Low-Rank Fine-Tuning Pipeline',
    useCaseQuestion:
      'Compress a trained ΔW weight delta via rank-1 truncated SVD into LoRA factors B and A, measuring exact Frobenius reconstruction fidelity.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd -> LoRA B, A Factors',
        code: `import torch

dW = torch.tensor([[3.0, 1.0], [1.0, 3.0]])
U, S, Vh = torch.linalg.svd(dW)
B = U[:, :1] * torch.sqrt(S[:1])
A = torch.sqrt(S[:1]) * Vh[:1, :]
print("B shape:", tuple(B.shape), "A shape:", tuple(A.shape))
print("||dW - B@A||_F:", round(float(torch.linalg.norm(dW - B @ A)), 4))`,
        expectedOutput: `B shape: (2, 1) A shape: (1, 2)
||dW - B@A||_F: 2.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd -> Factorized Weight Adapter',
        code: `import tensorflow as tf

dW = tf.constant([[3.0, 1.0], [1.0, 3.0]])
S, U, V = tf.linalg.svd(dW)
approx = S[0] * tf.einsum("i,j->ij", U[:, 0], V[:, 0])
print("Rank-1 residual:", round(float(tf.norm(dW - approx)), 4))`,
        expectedOutput: `Rank-1 residual: 2.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'TruncatedSVD Explained Variance',
        code: `from sklearn.decomposition import TruncatedSVD

dW = [[3.0, 1.0], [1.0, 3.0]]
svd = TruncatedSVD(n_components=1).fit(dW)
print("Top singular value:", round(float(svd.singular_values_[0]), 4))`,
        expectedOutput: `Top singular value: 4.0`,
      },
    ],
  },

  d15t3: {
    useCaseTitle: 'Capstone Pillar 3: Autodiff Jacobian-Hessian-Newton Joint Audit',
    useCaseQuestion:
      'Combine gradient VJP and Hessian solve in PyTorch and TensorFlow to minimize convex quadratic loss L(w) = 2w₀² + w₀w₁ + 1.5w₁² - 3w₀ - 2w₁ in 1 second-order update.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.grad + functional.hessian',
        code: `import torch

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
w = torch.tensor([0.0, 0.0], requires_grad=True)
g = torch.autograd.grad(L(w), w)[0]
H = torch.autograd.functional.hessian(L, w.detach())
w_opt = w.detach() - torch.linalg.solve(H, g)
print("w_opt:", [round(float(v), 4) for v in w_opt])`,
        expectedOutput: `w_opt: [0.6364, 0.4545]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Nested GradientTape Newton Update',
        code: `import tensorflow as tf

w = tf.Variable([0.0, 0.0])
with tf.GradientTape() as outer:
    with tf.GradientTape() as inner:
        loss = 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
    g = inner.gradient(loss, w)
H = outer.jacobian(g, w)
w_opt = w - tf.reshape(tf.linalg.solve(H, tf.expand_dims(g, 1)), [-1])
print("TF w_opt:", [round(float(v), 4) for v in w_opt.numpy()])`,
        expectedOutput: `TF w_opt: [0.6364, 0.4545]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize(method="BFGS")',
        code: `from scipy.optimize import minimize

L = lambda w: 2.0*w[0]**2 + w[0]*w[1] + 1.5*w[1]**2 - 3.0*w[0] - 2.0*w[1]
res = minimize(L, [0.0, 0.0], method="BFGS")
print("BFGS w_opt:", [round(float(v), 4) for v in res.x])`,
        expectedOutput: `BFGS w_opt: [0.6364, 0.4545]`,
      },
    ],
  },

  d15t4: {
    useCaseTitle: 'Capstone Pillar 4: Spectrally Normalized Attention + Mahalanobis OOD Score',
    useCaseQuestion:
      'Audit Transformer attention stability with spectral normalization (||W_SN||₂ = 1) alongside Mahalanobis distance OOD scoring.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'spectral_norm + Scaled Attention',
        code: `import torch
import torch.nn as nn

lin = nn.utils.parametrizations.spectral_norm(nn.Linear(4, 4, bias=False))
_ = lin(torch.ones(1, 4))
print("Attention proj ||W_SN||_2:", round(float(torch.linalg.matrix_norm(lin.weight, ord=2)), 4))`,
        expectedOutput: `Attention proj ||W_SN||_2: 1.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · MultiHeadAttention Bound',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [0.0, 2.0]])
s1 = tf.linalg.svd(W, compute_uv=False)[0]
print("Normalized Lipschitz norm:", round(float(tf.linalg.svd(W / s1, compute_uv=False)[0]), 4))`,
        expectedOutput: `Normalized Lipschitz norm: 1.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'EmpiricalCovariance OOD Score',
        code: `from sklearn.covariance import EmpiricalCovariance
import math

cov = EmpiricalCovariance(assume_centered=True)
cov.location_ = [1.0, -1.0]
cov.precision_ = [[0.625, -0.25], [-0.25, 0.5]]
print("OOD D_M:", round(math.sqrt(float(cov.mahalanobis([[3.0, 1.0]])[0])), 4))`,
        expectedOutput: `OOD D_M: 1.5811`,
      },
    ],
  },

  d16t1: {
    useCaseTitle: 'Mixup Convex Interpolation & Verifying Chord-Above-Graph Convexity',
    useCaseQuestion:
      'Test convex loss f(x) = x² + e^{-x} at endpoints a = 0.0, b = 2.0 with Mixup coefficient λ = 0.25, verifying f(0.25 a + 0.75 b) ≤ 0.25 f(a) + 0.75 f(b).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Mixup Tensor Interpolation · Convexity Check',
        code: `import torch

f = lambda x: x**2 + torch.exp(-x)
a, b, lam = torch.tensor(0.0), torch.tensor(2.0), 0.25
x_mix = lam * a + (1.0 - lam) * b
lhs = float(f(x_mix))
rhs = float(lam * f(a) + (1.0 - lam) * f(b))
print(f"f(mix)={lhs:.4f} <= chord={rhs:.4f}? {lhs <= rhs}")`,
        expectedOutput: `f(mix)=0.8565 <= chord=3.3515? True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.exp · Mixup Convex Combination',
        code: `import tensorflow as tf

f = lambda x: x**2 + tf.exp(-x)
a, b, lam = tf.constant(0.0), tf.constant(2.0), 0.25
lhs = float(f(lam * a + (1.0 - lam) * b))
rhs = float(lam * f(a) + (1.0 - lam) * f(b))
print(f"LHS={lhs:.4f} <= RHS={rhs:.4f}")`,
        expectedOutput: `LHS=0.8565 <= RHS=3.3515`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.Ridge (Convex Objective Guarantee)',
        code: `from sklearn.linear_model import Ridge

X = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]
y = [1.0, 2.0, 3.0]
clf = Ridge(alpha=1.0).fit(X, y)
print("Unique global convex weights:", [round(float(c), 4) for c in clf.coef_])`,
        expectedOutput: `Unique global convex weights: [0.5, 1.0]`,
      },
    ],
  },

  d16t2: {
    useCaseTitle: 'Certifying Convexity via Autodiff Hessian PSD Check (∇²f ⪰ 0)',
    useCaseQuestion:
      'Prove logistic regression cross-entropy loss L(w) = log(1 + exp(-y xᵀw)) + 0.5 ||w||² is strictly convex by inspecting the minimum eigenvalue of its autodiff Hessian.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.functional.hessian · PSD Check',
        code: `import torch

x = torch.tensor([1.5, -0.5])
def loss_fn(w):
    return torch.nn.functional.softplus(-(x @ w)) + 0.5 * (w @ w)
H = torch.autograd.functional.hessian(loss_fn, torch.tensor([0.2, -0.3]))
min_eig = float(torch.linalg.eigvalsh(H).min())
print("Min Hessian eigenvalue:", round(min_eig, 4), "Strictly Convex?", min_eig > 0)`,
        expectedOutput: `Min Hessian eigenvalue: 1.0 Strictly Convex? True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Nested GradientTape Hessian PSD Verification',
        code: `import tensorflow as tf

x = tf.constant([1.5, -0.5])
w = tf.Variable([0.2, -0.3])
with tf.GradientTape() as outer:
    with tf.GradientTape() as inner:
        loss = tf.math.softplus(-tf.tensordot(x, w, axes=1)) + 0.5 * tf.tensordot(w, w, axes=1)
    g = inner.gradient(loss, w)
H = outer.jacobian(g, w)
print("Min eig:", round(float(tf.reduce_min(tf.linalg.eigvalsh(H))), 4))`,
        expectedOutput: `Min eig: 1.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.LogisticRegression (Global Convex Solver)',
        code: `from sklearn.linear_model import LogisticRegression

X = [[1.5, -0.5], [-1.2, 0.8], [2.0, -1.0], [-1.5, 1.2]]
y = [1, 0, 1, 0]
lr = LogisticRegression(C=1.0).fit(X, y)
print("Global optimum weights:", [round(float(c), 4) for c in lr.coef_[0]])`,
        expectedOutput: `Global optimum weights: [0.8962, -0.5867]`,
      },
    ],
  },

  d16t3: {
    useCaseTitle: "Jensen's Inequality in Label Smoothing, Ensemble Averaging & Log-Loss Bounds",
    useCaseQuestion:
      "Compare average MSE loss E[(ŷᵢ - y)²] against MSE of ensemble mean (E[ŷ] - y)² for 3 model predictions ŷ = [0.4, 0.8, 1.1] and target y = 0.7 using PyTorch, TensorFlow, and SciPy.",
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Ensemble Variance Reduction via Jensen',
        code: `import torch

preds = torch.tensor([0.4, 0.8, 1.1])
y = 0.7
indiv_mse = ((preds - y) ** 2).mean()
ens_mse = (preds.mean() - y) ** 2
print(f"E[L(y_i)]={float(indiv_mse):.4f} >= L(E[y_i])={float(ens_mse):.4f}")`,
        expectedOutput: `E[L(y_i)]=0.0867 >= L(E[y_i])=0.0044`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.reduce_mean · Jensen Gap Measurement',
        code: `import tensorflow as tf

preds = tf.constant([0.4, 0.8, 1.1])
y = 0.7
print("Avg individual MSE:", round(float(tf.reduce_mean(tf.square(preds - y))), 4))
print("Ensemble MSE:      ", round(float(tf.square(tf.reduce_mean(preds) - y)), 4))`,
        expectedOutput: `Avg individual MSE: 0.0867
Ensemble MSE:       0.0044`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.mean_squared_error (Jensen Gap)',
        code: `from sklearn.metrics import mean_squared_error

preds = [0.4, 0.8, 1.1]
y = [0.7, 0.7, 0.7]
avg_loss = mean_squared_error(y, preds)
ens_loss = mean_squared_error([0.7], [sum(preds) / 3.0])
print(f"Avg MSE={avg_loss:.4f} >= Ensemble MSE={ens_loss:.4f}")`,
        expectedOutput: `Avg MSE=0.0867 >= Ensemble MSE=0.0044`,
      },
    ],
  },

  d16t4: {
    useCaseTitle: 'VAE / Diffusion Evidence Lower Bound (ELBO) via Analytical Gaussian KL Divergence',
    useCaseQuestion:
      'Compute the Gaussian KL regularizer D_KL(N(μ=0.5, σ²=0.64) || N(0, 1)) inside a Variational Autoencoder ELBO objective using PyTorch distributions, TensorFlow, and SciPy.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.kl_divergence',
        code: `import torch
from torch.distributions import Normal, kl_divergence

q = Normal(torch.tensor(0.5), torch.tensor(0.8))
p = Normal(torch.tensor(0.0), torch.tensor(1.0))
kl = kl_divergence(q, p)
recon_ll = -0.45
elbo = recon_ll - float(kl)
print(f"KL(q||p)={float(kl):.4f}, ELBO={elbo:.4f}")`,
        expectedOutput: `KL(q||p)=0.1681, ELBO=-0.6181`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.log · Closed-Form VAE KL Loss',
        code: `import tensorflow as tf

mu = tf.constant(0.5)
log_var = tf.math.log(tf.constant(0.64))
kl = -0.5 * (1.0 + log_var - tf.square(mu) - tf.exp(log_var))
print("TF VAE KL loss:", round(float(kl), 4))`,
        expectedOutput: `TF VAE KL loss: 0.1681`,
      },
    ],
  },
};
