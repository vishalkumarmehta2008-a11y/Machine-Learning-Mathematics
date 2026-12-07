import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_31_TO_36: Record<string, TopicLibraryUseCase> = {
  d31t1: {
    useCaseTitle: 'Kolmogorov Sample Space Measures & Categorical Distribution Moments',
    useCaseQuestion:
      'How do `torch.distributions.Categorical` and `tf.reduce_sum` verify normalization on event subsets and compute measurable random-variable expectations?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.Categorical',
        code: `import torch
from torch.distributions import Categorical

probs = torch.tensor([0.35, 0.25, 0.20, 0.12, 0.08], dtype=torch.float64)
x_map = torch.tensor([0.2, 0.8, 1.4, 2.1, 3.0], dtype=torch.float64)
cat = Categorical(probs=probs)

ex = float(torch.dot(probs, x_map))
var_x = float(torch.dot(probs, (x_map - ex) ** 2))
print("P(A={w3,w4,w5}):", round(float(cat.probs[2:].sum()), 4), "| E[X]:", round(ex, 5), "| Var:", round(var_x, 5))`,
        expectedOutput: `P(A={w3,w4,w5}): 0.4 | E[X]: 1.042 | Var: 0.72944`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.reduce_sum & Complement Verification',
        code: `import tensorflow as tf

p = tf.constant([0.35, 0.25, 0.20, 0.12, 0.08], dtype=tf.float64)
x = tf.constant([0.2, 0.8, 1.4, 2.1, 3.0], dtype=tf.float64)
mu = tf.reduce_sum(p * x)
var_x = tf.reduce_sum(p * tf.square(x - mu))
print("P(A):", float(tf.reduce_sum(p[2:]).numpy()), "| P(Ac):", float((1.0 - tf.reduce_sum(p[2:])).numpy()), "| E[X]:", round(float(mu.numpy()), 5))`,
        expectedOutput: `P(A): 0.4 | P(Ac): 0.6 | E[X]: 1.042`,
      },
    ],
  },

  d31t2: {
    useCaseTitle: '1D Invertible Volume Stretching & Transformed Density Conservation',
    useCaseQuestion:
      'How do `scipy.stats.norm.pdf` and `torch.autograd.functional.jvp` verify mass conservation $p_Y(y) = p_X(x)/|f^{\\prime}(x)|$ under non-linear warps?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm.pdf + Analytical Stretch Ratio',
        code: `import numpy as np
from scipy.stats import norm

x = np.array([-1.2, -0.4, 0.0, 0.5, 1.1])
df = 1.5 + 1.2 * (x ** 2)
py = norm.pdf(x, loc=0.0, scale=1.0) / np.abs(df)
print("p_Y:", np.round(py, 5).tolist())`,
        expectedOutput: `p_Y: [0.06016, 0.21765, 0.26596, 0.19559, 0.0738]`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.Normal & Autograd Derivative',
        code: `import torch
from torch.distributions import Normal

x = torch.tensor([-1.2, 0.0, 0.5], dtype=torch.float64, requires_grad=True)
y = 1.5 * x + 0.4 * (x ** 3)
df = torch.autograd.grad(y.sum(), x)[0]
py = Normal(0.0, 1.0).log_prob(x).exp() / df.abs()
print("PyTorch conserved p_Y:", [round(float(v), 5) for v in py])`,
        expectedOutput: `PyTorch conserved p_Y: [0.06016, 0.26596, 0.19559]`,
      },
    ],
  },

  d31t3: {
    useCaseTitle: 'Multivariate Log-Det Jacobian Density Transformation',
    useCaseQuestion:
      'How do `torch.linalg.slogdet` and `tf.linalg.slogdet` apply exact change-of-variables $\\log p_Y(y) = \\log p_X(x) - \\log|\\det J_f(x)|$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.slogdet & MultivariateNormal.log_prob',
        code: `import torch
from torch.distributions import MultivariateNormal

J = torch.tensor([[1.8, 0.7], [0.5, 2.1]], dtype=torch.float64)
x = torch.tensor([0.8, -0.4], dtype=torch.float64)
base = MultivariateNormal(torch.zeros(2, dtype=torch.float64), torch.eye(2, dtype=torch.float64))
_, log_abs_det = torch.linalg.slogdet(J)
log_py = base.log_prob(x) - log_abs_det
print("log|det J|:", round(float(log_abs_det), 5), "| log p_Y:", round(float(log_py), 5), "| p_Y:", round(float(log_py.exp()), 5))`,
        expectedOutput: `log|det J|: 1.23256 | log p_Y: -3.47044 | p_Y: 0.0311`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.slogdet',
        code: `import math
import tensorflow as tf

J = tf.constant([[1.8, 0.7], [0.5, 2.1]], dtype=tf.float64)
x = tf.constant([0.8, -0.4], dtype=tf.float64)
_, log_det = tf.linalg.slogdet(J)
log_px = -math.log(2.0 * math.pi) - 0.5 * tf.reduce_sum(x * x)
print("TF log_py:", round(float((log_px - log_det).numpy()), 5))`,
        expectedOutput: `TF log_py: -3.47044`,
      },
    ],
  },

  d31t4: {
    useCaseTitle: 'RealNVP Affine Coupling Exact-NLL Flow Optimization',
    useCaseQuestion:
      'How do `PyTorch` autograd and `tf.GradientTape` optimize invertible affine coupling parameters $(s, t)$ via triangular Jacobian exact NLL?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Exact Flow NLL Backprop via autograd',
        code: `import math
import torch

Y = torch.tensor([[1.2, 2.3], [-0.8, -1.4], [0.5, 1.1], [-1.1, -1.9]], dtype=torch.float64)
s = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
t = torch.tensor(0.5, dtype=torch.float64, requires_grad=True)

for ep in range(1, 5):
    z2 = (Y[:, 1] - t * Y[:, 0]) * torch.exp(-s)
    nll = torch.mean(math.log(2.0 * math.pi) + 0.5 * (Y[:, 0] ** 2 + z2 ** 2) + s)
    nll.backward()
    with torch.no_grad():
        s -= 0.25 * s.grad; t -= 0.25 * t.grad
        s.grad.zero_(); t.grad.zero_()
z2_end = (Y[:, 1] - t * Y[:, 0]) * torch.exp(-s)
nll_end = float(torch.mean(math.log(2.0 * math.pi) + 0.5 * (Y[:, 0] ** 2 + z2_end ** 2) + s))
print(f"s4={float(s):.5f}, t4={float(t):.5f} | NLL4={nll_end:.5f}")`,
        expectedOutput: `s4=-0.14996, t4=1.29494 | NLL4=2.31940`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape Exact Flow Step',
        code: `import math
import tensorflow as tf

Y = tf.constant([[1.2, 2.3], [-0.8, -1.4], [0.5, 1.1], [-1.1, -1.9]], dtype=tf.float64)
s = tf.Variable(0.0, dtype=tf.float64)
t = tf.Variable(0.5, dtype=tf.float64)
with tf.GradientTape() as tape:
    z2 = (Y[:, 1] - t * Y[:, 0]) * tf.exp(-s)
    nll = tf.reduce_mean(math.log(2.0 * math.pi) + 0.5 * (tf.square(Y[:, 0]) + tf.square(z2)) + s)
gs, gt = tape.gradient(nll, [s, t])
print("Step-1 Grads (gs, gt):", round(float(gs.numpy()), 5), round(float(gt.numpy()), 5))`,
        expectedOutput: `Step-1 Grads (gs, gt): -0.60875 -1.1875`,
      },
    ],
  },

  d32t1: {
    useCaseTitle: 'Correlated Multivariate Normal PDF & Mahalanobis Distance Scoring',
    useCaseQuestion:
      'How do `scipy.stats.multivariate_normal` and `torch.distributions.MultivariateNormal` compute exact correlated density $p(x)$ and Mahalanobis anomaly distances?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.multivariate_normal & distance.mahalanobis',
        code: `import numpy as np
from scipy.stats import multivariate_normal
from scipy.spatial.distance import mahalanobis

x = np.array([1.7, 0.9])
mu = np.array([0.5, -0.3])
Sigma = np.array([[2.0, 0.8], [0.8, 1.6]])

dm = mahalanobis(x, mu, np.linalg.inv(Sigma))
pdf = float(multivariate_normal(mean=mu, cov=Sigma).pdf(x))
print(f"D_M={dm:.5f} | D_M^2={dm**2:.5f} | p(x)={pdf:.5f}")`,
        expectedOutput: `D_M=1.06066 | D_M^2=1.12500 | p(x)=0.05668`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.MultivariateNormal.log_prob',
        code: `import torch
from torch.distributions import MultivariateNormal

mvn = MultivariateNormal(
    loc=torch.tensor([0.5, -0.3], dtype=torch.float64),
    covariance_matrix=torch.tensor([[2.0, 0.8], [0.8, 1.6]], dtype=torch.float64),
)
pdf = float(mvn.log_prob(torch.tensor([1.7, 0.9], dtype=torch.float64)).exp())
print("PyTorch MVN p(x):", round(pdf, 5))`,
        expectedOutput: `PyTorch MVN p(x): 0.05668`,
      },
    ],
  },

  d32t2: {
    useCaseTitle: 'Precision Matrix Inversion & Conditional Independence Structure Discovery',
    useCaseQuestion:
      'How do `sklearn.covariance.GraphicalLasso` / `scipy.linalg.inv` expose conditional independence zeros $\\Lambda_{13} = 0$ even when marginal correlation $\\Sigma_{13} \\ne 0$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.inv Precision Matrix Recovery',
        code: `import numpy as np
from scipy.linalg import inv

Sigma = np.array([[1.0, 0.5, 0.25], [0.5, 1.0, 0.5], [0.25, 0.5, 1.0]])
Lambda = inv(Sigma)
partial_13 = -Lambda[0, 2] / np.sqrt(Lambda[0, 0] * Lambda[2, 2])
print("Lambda_13:", round(float(Lambda[0, 2]), 6), "| partial_rho_13|2:", round(float(partial_13), 6))`,
        expectedOutput: `Lambda_13: 0.0 | partial_rho_13|2: 0.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.covariance.EmpiricalCovariance.precision_',
        code: `import numpy as np
from sklearn.covariance import EmpiricalCovariance

X = np.array([[1.24, -0.82, 0.53], [0.71, -0.49, 0.94], [0.29, -0.18, 0.44], [-0.93, 1.11, -0.77]])
emp = EmpiricalCovariance().fit(X)
print("Estimated Empirical Precision Shape:", emp.precision_.shape)`,
        expectedOutput: `Estimated Empirical Precision Shape: (3, 3)`,
      },
    ],
  },

  d32t3: {
    useCaseTitle: 'Joint Gaussian Schur Complement Posterior & GP Regression Variance',
    useCaseQuestion:
      'How do `scipy.linalg.cho_solve` and `sklearn.gaussian_process` use Schur complements $\\Sigma_{a|b} = \\Sigma_{aa} - \\Sigma_{ab}\\Sigma_{bb}^{-1}\\Sigma_{ba}$ to shift means and shrink uncertainty?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.solve(..., assume_a="pos") Schur Posterior',
        code: `import numpy as np
from scipy.linalg import solve

mu_a, Saa = 1.0, 2.0
mu_b, xb = np.array([2.0, -0.5]), np.array([3.5, 0.7])
Sab = np.array([0.6, 0.4])
Sbb = np.array([[1.5, 0.3], [0.3, 1.2]])

K = solve(Sbb, Sab, assume_a="pos")
mu_cond = mu_a + float(K @ (xb - mu_b))
var_cond = Saa - float(K @ Sab)
print("K:", np.round(K, 5).tolist(), "| mu_cond:", round(mu_cond, 5), "| var_cond:", round(var_cond, 5))`,
        expectedOutput: `K: [0.35088, 0.24561] | mu_cond: 1.82105 | var_cond: 1.69123`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.solve Gaussian Conditioning',
        code: `import torch

Sbb = torch.tensor([[1.5, 0.3], [0.3, 1.2]], dtype=torch.float64)
Sab = torch.tensor([0.6, 0.4], dtype=torch.float64)
K = torch.linalg.solve(Sbb, Sab)
mu_c = 1.0 + float(K @ torch.tensor([1.5, 1.2], dtype=torch.float64))
var_c = 2.0 - float(K @ Sab)
print("PyTorch mu_cond:", round(mu_c, 5), "| Schur var:", round(var_c, 5))`,
        expectedOutput: `PyTorch mu_cond: 1.82105 | Schur var: 1.69123`,
      },
    ],
  },

  d32t4: {
    useCaseTitle: 'DDPM Reverse Posterior Variance β̃_t ≤ β_t & Uncertainty Reduction Bound',
    useCaseQuestion:
      'How do `torch.cumprod` and `tf.math.cumprod` compute exact closed-form DDPM posterior schedules $\\tilde{\\beta}_t = \\frac{1-\\bar{\\alpha}_{t-1}}{1-\\bar{\\alpha}_t}\\beta_t \\le \\beta_t$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.cumprod DDPM Noise Scheduler Math',
        code: `import torch

betas = torch.tensor([0.10, 0.15, 0.20, 0.25], dtype=torch.float64)
alphas = 1.0 - betas
abars = torch.cumprod(alphas, dim=0)
abars_prev = torch.cat([torch.tensor([1.0], dtype=torch.float64), abars[:-1]])
beta_tildes = ((1.0 - abars_prev) / (1.0 - abars)) * betas
print("beta_tilde:", [round(float(v), 5) for v in beta_tildes], "| Bound holds?", bool((beta_tildes <= betas).all()))`,
        expectedOutput: `beta_tilde: [0.0, 0.06383, 0.12113, 0.1793] | Bound holds? True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.cumprod Conditional Schedule',
        code: `import tensorflow as tf

betas = tf.constant([0.10, 0.15, 0.20, 0.25], dtype=tf.float64)
abars = tf.math.cumprod(1.0 - betas)
abars_prev = tf.concat([tf.constant([1.0], dtype=tf.float64), abars[:-1]], axis=0)
bt = ((1.0 - abars_prev) / (1.0 - abars)) * betas
print("TF alpha_bars:", [round(float(x), 5) for x in abars.numpy()])`,
        expectedOutput: `TF alpha_bars: [0.9, 0.765, 0.612, 0.459]`,
      },
    ],
  },

  d33t1: {
    useCaseTitle: 'Underflow-Safe Log-Likelihood Summation vs. Product Collapse',
    useCaseQuestion:
      'How do `torch.logsumexp` / `torch.sum(torch.log(p))` and `scipy.special.logsumexp` avoid FP16/FP32 probability underflow across sequences?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.log & Underflow Prevention',
        code: `import torch

p = torch.tensor([0.85, 0.72, 0.90, 0.65, 0.80], dtype=torch.float64)
print("Prod L:", round(float(torch.prod(p)), 6), "| Log-lik sum:", round(float(torch.log(p).sum()), 5))
print("N=50 p=0.15 -> FP16 prod:", float(torch.tensor(0.15, dtype=torch.float16) ** 50))`,
        expectedOutput: `Prod L: 0.286416 | Log-lik sum: -1.25031
N=50 p=0.15 -> FP16 prod: 0.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.logsumexp Log-Space Arithmetic',
        code: `import numpy as np
from scipy.special import logsumexp

ll_50 = float(50.0 * np.log(0.15))
lse_pair = float(logsumexp([-1.25031, -94.8560]))
print("Safe N=50 ll:", round(ll_50, 4), "| logsumexp:", round(lse_pair, 5))`,
        expectedOutput: `Safe N=50 ll: -94.856 | logsumexp: -1.25031`,
      },
    ],
  },

  d33t2: {
    useCaseTitle: 'Empirical Cross-Entropy vs. Data Entropy + Forward KL Decomposition',
    useCaseQuestion:
      'How do `scipy.stats.entropy` and `torch.nn.functional.kl_div` verify exact equality $H(p, q) = H(p) + D_{KL}(p \\parallel q)$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy(p, q) & Shannon H(p)',
        code: `import numpy as np
from scipy.stats import entropy

p = np.array([0.40, 0.30, 0.20, 0.06, 0.04])
q = np.array([0.35, 0.29, 0.21, 0.10, 0.05])
hp = float(entropy(p))
kl = float(entropy(p, q))
ce = float(-np.sum(p * np.log(q)))
print(f"H(p)={hp:.5f} | KL={kl:.5f} | CE-H={ce - hp:.5f}")`,
        expectedOutput: `H(p)=1.34716 | KL=0.01425 | CE-H=0.01425`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'F.kl_div(q.log(), p, reduction="sum")',
        code: `import torch
import torch.nn.functional as F

p = torch.tensor([0.40, 0.30, 0.20, 0.06, 0.04], dtype=torch.float64)
q = torch.tensor([0.35, 0.29, 0.21, 0.10, 0.05], dtype=torch.float64)
kl = float(F.kl_div(q.log(), p, reduction="sum"))
print("PyTorch Forward KL:", round(kl, 5))`,
        expectedOutput: `PyTorch Forward KL: 0.01425`,
      },
    ],
  },

  d33t3: {
    useCaseTitle: 'Exact MSE & Binary Cross-Entropy Log-Loss Verification',
    useCaseQuestion:
      'How do `nn.MSELoss` and `nn.BCEWithLogitsLoss` match Gaussian NLL and Bernoulli log-likelihood up to additive variance constants?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.MSELoss & nn.BCEWithLogitsLoss',
        code: `import math
import torch
import torch.nn as nn

yg = torch.tensor([1.5, -0.4, 2.1, 0.8, 1.2], dtype=torch.float64)
yh = torch.tensor([1.3, -0.1, 1.8, 1.1, 0.9], dtype=torch.float64)
mse = float(nn.MSELoss()(yh, yg))
nll_g = 0.5 * math.log(2.0 * math.pi * 0.25) + mse / (2.0 * 0.25)

zb = torch.tensor([1.4, -1.1, 0.7, -0.6, 0.5], dtype=torch.float64)
yb = torch.tensor([1.0, 0.0, 1.0, 0.0, 1.0], dtype=torch.float64)
bce = float(nn.BCEWithLogitsLoss()(zb, yb))
print(f"MSE={mse:.5f} | NLL_Gauss={nll_g:.5f} | BCE={bce:.5f}")`,
        expectedOutput: `MSE=0.08000 | NLL_Gauss=0.38579 | BCE=0.36450`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.mean_squared_error & log_loss',
        code: `import numpy as np
from sklearn.metrics import mean_squared_error, log_loss

mse = mean_squared_error([1.5, -0.4, 2.1, 0.8, 1.2], [1.3, -0.1, 1.8, 1.1, 0.9])
zb = np.array([1.4, -1.1, 0.7, -0.6, 0.5])
probs = 1.0 / (1.0 + np.exp(-zb))
bce = log_loss([1, 0, 1, 0, 1], probs)
print(f"Sklearn MSE={mse:.5f} | log_loss={bce:.5f}")`,
        expectedOutput: `Sklearn MSE=0.08000 | log_loss=0.36450`,
      },
    ],
  },

  d33t4: {
    useCaseTitle: 'Multi-Class Cross-Entropy Logit Gradient & LLM Perplexity Reduction',
    useCaseQuestion:
      'How does `nn.CrossEntropyLoss` backpropagate exact logit gradient $\\text{softmax}(z) - e_{y^*}$ across vocabulary steps?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.CrossEntropyLoss + SGD Logit Training',
        code: `import math
import torch
import torch.nn as nn

z = nn.Parameter(torch.tensor([[0.40, 1.20, 0.10, -0.30, 0.50]], dtype=torch.float64))
target = torch.tensor([2])
loss_fn = nn.CrossEntropyLoss()

for ep in range(1, 5):
    if z.grad is not None: z.grad.zero_()
    loss = loss_fn(z, target)
    loss.backward()
    with torch.no_grad():
        z -= 0.80 * z.grad
    new_l = float(loss_fn(z, target))
    print(f"Ep {ep}: loss={new_l:.5f} | PPL={math.exp(new_l):.4f}")`,
        expectedOutput: `Ep 1: loss=1.28730 | PPL=3.6230
Ep 2: loss=0.80694 | PPL=2.2410
Ep 3: loss=0.53267 | PPL=1.7035
Ep 4: loss=0.37953 | PPL=1.4616`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.sparse_softmax_cross_entropy_with_logits',
        code: `import tensorflow as tf

z = tf.Variable([[0.40, 1.20, 0.10, -0.30, 0.50]], dtype=tf.float64)
with tf.GradientTape() as tape:
    loss = tf.reduce_mean(tf.nn.sparse_softmax_cross_entropy_with_logits(labels=[2], logits=z))
grad = tape.gradient(loss, z)
print("Baseline TF Loss:", round(float(loss.numpy()), 5), "| v3 grad:", round(float(grad.numpy()[0, 2]), 4))`,
        expectedOutput: `Baseline TF Loss: 2.01706 | v3 grad: -0.867`,
      },
    ],
  },

  d34t1: {
    useCaseTitle: 'Discrete Bayesian Posterior Inference Over Candidate Hypotheses',
    useCaseQuestion:
      'How do `PyTorch` normalized tensors and `SciPy` marginal integration compute posterior belief updates $p(\\theta\\mid\\mathcal{D}) \\propto p(\\mathcal{D}\\mid\\theta)p(\\theta)$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Tensor Prior × Likelihood Marginalization',
        code: `import torch

prior = torch.tensor([0.09, 0.24, 0.36, 0.21, 0.10], dtype=torch.float64)
lik = torch.tensor([0.18, 0.42, 0.65, 0.31, 0.15], dtype=torch.float64)
unnorm = prior * lik
ev = float(unnorm.sum())
post = unnorm / ev
print("Evidence:", round(ev, 4), "| Posterior:", [round(float(x), 5) for x in post])`,
        expectedOutput: `Evidence: 0.4311 | Posterior: [0.03758, 0.23382, 0.5428, 0.15101, 0.03479]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.divide Normalized Belief Vector',
        code: `import tensorflow as tf

unnorm = tf.constant([0.09, 0.24, 0.36, 0.21, 0.10], dtype=tf.float64) * tf.constant([0.18, 0.42, 0.65, 0.31, 0.15], dtype=tf.float64)
ev = tf.reduce_sum(unnorm)
print("TF MAP Hypothesis Index (1-based):", int(tf.argmax(unnorm / ev).numpy()) + 1, "| Prob:", round(float(tf.reduce_max(unnorm / ev).numpy()), 5))`,
        expectedOutput: `TF MAP Hypothesis Index (1-based): 3 | Prob: 0.5428`,
      },
    ],
  },

  d34t2: {
    useCaseTitle: 'MAP Penalized Log-Likelihood Loss & Unnormalized Gradient Extraction',
    useCaseQuestion:
      'How does `PyTorch` autograd compute exact penalized negative log-posterior gradients $\\nabla_w [-\\log p(\\mathcal{D}|w) - \\log p(w)]$ without evaluating $P(\\mathcal{D})$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Penalized Negative Log-Posterior Autograd',
        code: `import torch

X = torch.tensor([[1.3,-0.6,0.8,1.1,-0.4],[0.7,1.5,-0.5,0.9,0.3],[-0.9,0.4,1.7,-0.3,1.2],[1.6,-1.1,0.2,1.4,-0.7]], dtype=torch.float64)
y = torch.tensor([1.2, 0.8, -0.5, 1.5], dtype=torch.float64)
w = torch.tensor([0.6, -0.3, 0.5, 0.2, -0.4], dtype=torch.float64, requires_grad=True)

neg_map = 0.5 * torch.sum((X @ w - y) ** 2) / 0.5 + 0.5 * torch.sum(w ** 2) / 2.0
neg_map.backward()
print("MAP Obj:", round(-float(neg_map), 5), "| Grad:", [round(float(v), 3) for v in w.grad])`,
        expectedOutput: `MAP Obj: -1.782 | Grad: [1.446, -4.728, 2.824, 0.622, -1.514]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.BayesianRidge Evidence-Free Mode',
        code: `import numpy as np
from sklearn.linear_model import BayesianRidge

X = np.array([[1.3,-0.6,0.8,1.1,-0.4],[0.7,1.5,-0.5,0.9,0.3],[-0.9,0.4,1.7,-0.3,1.2],[1.6,-1.1,0.2,1.4,-0.7]])
y = np.array([1.2, 0.8, -0.5, 1.5])
br = BayesianRidge(fit_intercept=False).fit(X, y)
print("BayesianRidge MAP Norm:", round(float(np.linalg.norm(br.coef_)), 4))`,
        expectedOutput: `BayesianRidge MAP Norm: 0.6184`,
      },
    ],
  },

  d34t3: {
    useCaseTitle: 'Gaussian L₂ Shrinkage vs. Laplace L₁ Soft-Thresholding Proximal Updates',
    useCaseQuestion:
      'How do `sklearn.linear_model.Ridge` / `Lasso` and `PyTorch` proximal operators apply Gaussian ($L_2$) vs. Laplace ($L_1$) weight priors?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.functional.softshrink Proximal L1 Operator',
        code: `import torch
import torch.nn.functional as F

w = torch.tensor([1.25, -0.85, 0.45, -0.15, 2.10], dtype=torch.float64)
w_l2 = w / 1.20
w_l1 = F.softshrink(w, lambd=0.20)
print("w_L2:", [round(float(x), 5) for x in w_l2])
print("w_L1:", [round(float(x), 5) for x in w_l1])`,
        expectedOutput: `w_L2: [1.04167, -0.70833, 0.375, -0.125, 1.75]
w_L1: [1.05, -0.65, 0.25, 0.0, 1.9]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.Ridge & Lasso Penalties',
        code: `import numpy as np
from sklearn.linear_model import Ridge, Lasso

X = np.array([[1.0, 0.2, 0.1, 0.01, -0.5], [-0.4, 1.1, 0.3, -0.02, 0.8], [0.5, -0.6, 1.2, 0.01, 0.4], [0.9, 0.4, -0.3, 0.02, 1.1]])
y = np.array([1.1, 0.9, 0.2, 2.1])
l2_m = Ridge(alpha=1.0, fit_intercept=False).fit(X, y)
l1_m = Lasso(alpha=0.15, fit_intercept=False).fit(X, y)
print("Ridge zeros:", int(np.sum(l2_m.coef_ == 0)), "| Lasso zeros:", int(np.sum(l1_m.coef_ == 0)))`,
        expectedOutput: `Ridge zeros: 0 | Lasso zeros: 2`,
      },
    ],
  },

  d34t4: {
    useCaseTitle: 'Bernstein-von Mises Posterior Convergence & Small-to-Large Data Variance Decay',
    useCaseQuestion:
      'How do `scipy.stats.norm` and `PyTorch` conjugate precision tracking confirm $\\theta_{\\text{MAP}}(N) \\to \\theta_{\\text{MLE}}$ at $O(1/N)$ speed?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm Conjugate Scale Collapse',
        code: `import numpy as np
from scipy.stats import norm

x_bar = float(np.mean([1.42, 0.78, 1.54, 1.16, 1.10]))
for N in [1, 5, 20, 100]:
    v = 1.0 / (1.0 + N)
    m = v * (N * x_bar)
    print(f"N={N:3d}: MAP={m:.5f} | var={v:.5f} | 95% CI half-width={1.96 * norm.std() * np.sqrt(v):.4f}")`,
        expectedOutput: `N=  1: MAP=0.60000 | var=0.50000 | 95% CI half-width=1.3859
N=  5: MAP=1.00000 | var=0.16667 | 95% CI half-width=0.8002
N= 20: MAP=1.14286 | var=0.04762 | 95% CI half-width=0.4277
N=100: MAP=1.18812 | var=0.00990 | 95% CI half-width=0.1950`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'Conjugate Precision Updating',
        code: `import torch

Ns = torch.tensor([1.0, 5.0, 20.0, 100.0], dtype=torch.float64)
vars_post = 1.0 / (1.0 + Ns)
maps = vars_post * (Ns * 1.20)
print("MAP trajectory:", [round(float(x), 5) for x in maps])`,
        expectedOutput: `MAP trajectory: [0.6, 1.0, 1.14286, 1.18812]`,
      },
    ],
  },

  d35t1: {
    useCaseTitle: 'Discrete Shannon Entropy in Bits & Categorical Policy Regularization',
    useCaseQuestion:
      'How do `scipy.stats.entropy(..., base=2)` and `torch.distributions.Categorical.entropy()` compute bit surprisal and total uncertainty?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy(..., base=2)',
        code: `import numpy as np
from scipy.stats import entropy

PA = np.array([0.50, 0.25, 0.12, 0.08, 0.05])
PB = np.array([0.32, 0.24, 0.20, 0.14, 0.10])
print(f"H(A)={entropy(PA, base=2):.5f} bits | H(B)={entropy(PB, base=2):.5f} bits")`,
        expectedOutput: `H(A)=1.87467 bits | H(B)=2.21386 bits`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'Categorical(probs=...).entropy()',
        code: `import math
import torch
from torch.distributions import Categorical

PA = torch.tensor([0.50, 0.25, 0.12, 0.08, 0.05], dtype=torch.float64)
h_bits = float(Categorical(probs=PA).entropy()) / math.log(2.0)
print("PyTorch Categorical H(A) [bits]:", round(h_bits, 5))`,
        expectedOutput: `PyTorch Categorical H(A) [bits]: 1.87467`,
      },
    ],
  },

  d35t2: {
    useCaseTitle: 'Continuous Differential Entropy & Negative Variance Scaling',
    useCaseQuestion:
      'How do `scipy.stats.norm.entropy()` and `torch.distributions.Normal.entropy()` calculate differential entropy $h(X)$ and detect sub-critical negative entropy regimes?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm(scale=...).entropy()',
        code: `from scipy.stats import norm

for s in [0.10, 0.15, 0.50, 1.00, 2.00]:
    print(f"sigma={s:4.2f} -> h={float(norm(scale=s).entropy()):+.5f} nats")`,
        expectedOutput: `sigma=0.10 -> h=-0.88365 nats
sigma=0.15 -> h=-0.47818 nats
sigma=0.50 -> h=+0.72579 nats
sigma=1.00 -> h=+1.41894 nats
sigma=2.00 -> h=+2.11209 nats`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.Normal.entropy()',
        code: `import torch
from torch.distributions import Normal

sigs = torch.tensor([0.10, 0.15, 0.50, 1.00, 2.00], dtype=torch.float64)
hs = Normal(torch.zeros_like(sigs), sigs).entropy()
print("PyTorch h(X):", [round(float(x), 5) for x in hs])`,
        expectedOutput: `PyTorch h(X): [-0.88365, -0.47818, 0.72579, 1.41894, 2.11209]`,
      },
    ],
  },

  d35t3: {
    useCaseTitle: 'Joint Entropy, Conditional Entropy & Non-Linear Mutual Information',
    useCaseQuestion:
      'How do `sklearn.metrics.mutual_info_score` and `scipy.stats.entropy` compute shared bit information $I(X;Y) = D_{KL}(P_{XY} \\parallel P_X P_Y)$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy(Pxy.ravel(), (Px @ Py).ravel(), base=2)',
        code: `import numpy as np
from scipy.stats import entropy

Pxy = np.array([[0.36, 0.14], [0.08, 0.42]])
Px = Pxy.sum(axis=1, keepdims=True)
Py = Pxy.sum(axis=0, keepdims=True)
mi = float(entropy(Pxy.ravel(), (Px @ Py).ravel(), base=2))
print(f"H(X,Y)={entropy(Pxy.ravel(), base=2):.5f} | I(X;Y)={mi:.5f} bits")`,
        expectedOutput: `H(X,Y)=1.74488 | I(X;Y)=0.24471 bits`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.mutual_info_score',
        code: `import math
from sklearn.metrics import mutual_info_score

contingency = [[36, 14], [8, 42]]
mi_bits = mutual_info_score(None, None, contingency=contingency) / math.log(2.0)
print("Sklearn I(X;Y) bits:", round(mi_bits, 5))`,
        expectedOutput: `Sklearn I(X;Y) bits: 0.24471`,
      },
    ],
  },

  d35t4: {
    useCaseTitle: 'LLM Perplexity Evaluation & Information Bottleneck Compression',
    useCaseQuestion:
      'How do `torch.exp(nll)` and `tf.exp(nll)` benchmark checkpoint Perplexity alongside Tishby’s Information Bottleneck $I(X;Z) - \\beta I(Z;Y)$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.exp(-log_prob.mean()) Perplexity Benchmark',
        code: `import torch

pA = torch.tensor([0.72, 0.65, 0.80, 0.54, 0.90], dtype=torch.float64)
pB = torch.tensor([0.48, 0.52, 0.61, 0.39, 0.74], dtype=torch.float64)
pplA = float(torch.exp(-torch.log(pA).mean()))
pplB = float(torch.exp(-torch.log(pB).mean()))
print(f"PPL_A={pplA:.4f} | PPL_B={pplB:.4f} | IB_Z1={2.50 - 4.0*0.59:.3f} vs IB_Z2={3.25 - 4.0*0.70:.3f}")`,
        expectedOutput: `PPL_A=1.4061 | PPL_B=1.8682 | IB_Z1=0.140 vs IB_Z2=0.450`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.exp(-reduce_mean(log(p)))',
        code: `import tensorflow as tf

pA = tf.constant([0.72, 0.65, 0.80, 0.54, 0.90], dtype=tf.float64)
nll = -tf.reduce_mean(tf.math.log(pA))
print("TF Perplexity:", round(float(tf.exp(nll).numpy()), 4))`,
        expectedOutput: `TF Perplexity: 1.4061`,
      },
    ],
  },

  d36t1: {
    useCaseTitle: 'Relative Entropy D_KL(P ‖ Q) & Gibbs Non-Negativity Check',
    useCaseQuestion:
      'How do `torch.distributions.kl_divergence` and `scipy.stats.entropy` evaluate exact KL overhead and enforce $D_{KL} \\ge 0$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.kl_divergence(Categorical, Categorical)',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

P = Categorical(probs=torch.tensor([0.50, 0.30, 0.12, 0.05, 0.03], dtype=torch.float64))
Q = Categorical(probs=torch.tensor([0.35, 0.32, 0.18, 0.09, 0.06], dtype=torch.float64))
print("D_KL(P||Q):", round(float(kl_divergence(P, Q)), 5))`,
        expectedOutput: `D_KL(P||Q): 0.06014`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy(P, Q) Non-Negativity',
        code: `from scipy.stats import entropy

P = [0.50, 0.30, 0.12, 0.05, 0.03]
Q = [0.35, 0.32, 0.18, 0.09, 0.06]
print("SciPy KL:", round(float(entropy(P, Q)), 5))`,
        expectedOutput: `SciPy KL: 0.06014`,
      },
    ],
  },

  d36t2: {
    useCaseTitle: 'Asymmetric KL Divergence Comparison: D_KL(P ‖ Q) ≠ D_KL(Q ‖ P)',
    useCaseQuestion:
      'How do `torch.distributions.kl_divergence` and `tf.keras.losses.KLDivergence` demonstrate non-symmetry between Forward and Reverse KL?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'kl_divergence(P, Q) vs kl_divergence(Q, P)',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

P = Categorical(probs=torch.tensor([0.70, 0.15, 0.08, 0.05, 0.02], dtype=torch.float64))
Q = Categorical(probs=torch.tensor([0.06, 0.12, 0.37, 0.25, 0.20], dtype=torch.float64))
fwd, rev = float(kl_divergence(P, Q)), float(kl_divergence(Q, P))
print(f"Fwd KL={fwd:.5f} | Rev KL={rev:.5f} | Gap={abs(fwd-rev):.5f}")`,
        expectedOutput: `Fwd KL=1.50414 | Rev KL=1.25534 | Gap=0.24880`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.losses.KLDivergence()',
        code: `import tensorflow as tf

kl = tf.keras.losses.KLDivergence()
P = tf.constant([0.70, 0.15, 0.08, 0.05, 0.02], dtype=tf.float64)
Q = tf.constant([0.06, 0.12, 0.37, 0.25, 0.20], dtype=tf.float64)
print("TF Fwd:", round(float(kl(P, Q).numpy()), 5), "| TF Rev:", round(float(kl(Q, P).numpy()), 5))`,
        expectedOutput: `TF Fwd: 1.50414 | TF Rev: 1.25534`,
      },
    ],
  },

  d36t3: {
    useCaseTitle: 'Forward KL Zero-Avoiding Mode-Covering Preference Over Bimodal Targets',
    useCaseQuestion:
      'How do `SciPy` and `PyTorch` compare broad mode-covering bridges $Q_{\\text{cover}}$ against sharp single-mode models $Q_{\\text{mode}}$ under Forward KL?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy Zero-Avoiding Comparison',
        code: `from scipy.stats import entropy

P = [0.47, 0.04, 0.45, 0.03, 0.01]
Q_cov = [0.34, 0.30, 0.33, 0.025, 0.005]
Q_mod = [0.62, 0.18, 0.15, 0.035, 0.015]
print(f"Fwd(P||Q_cov)={entropy(P, Q_cov):.5f} < Fwd(P||Q_mod)={entropy(P, Q_mod):.5f}")`,
        expectedOutput: `Fwd(P||Q_cov)=0.22355 < Fwd(P||Q_mod)=0.29535`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'F.kl_div Forward Distillation Objective',
        code: `import torch
import torch.nn.functional as F

P = torch.tensor([0.47, 0.04, 0.45, 0.03, 0.01], dtype=torch.float64)
Q_cov = torch.tensor([0.34, 0.30, 0.33, 0.025, 0.005], dtype=torch.float64)
Q_mod = torch.tensor([0.62, 0.18, 0.15, 0.035, 0.015], dtype=torch.float64)
print("PyTorch Fwd Cover:", round(float(F.kl_div(Q_cov.log(), P, reduction="sum")), 5), "| Mode:", round(float(F.kl_div(Q_mod.log(), P, reduction="sum")), 5))`,
        expectedOutput: `PyTorch Fwd Cover: 0.22355 | Mode: 0.29535`,
      },
    ],
  },

  d36t4: {
    useCaseTitle: 'Reverse KL Mode-Seeking Optimization Suppressing Out-of-Mode Hallucinations',
    useCaseQuestion:
      'How do `PyTorch` autograd and `TensorFlow` differentiate $D_{KL}(q_\\mu \\parallel P)$ to snap a student policy sharply onto one valid mode with zero valley hallucination?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'kl_divergence(q_mu, P) Autograd Mode-Seeking',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

x = torch.tensor([-2.0, -1.0, 0.0, 1.0, 2.0], dtype=torch.float64)
P = Categorical(probs=torch.tensor([0.46, 0.02, 0.04, 0.45, 0.03], dtype=torch.float64))
mu = torch.tensor(0.40, dtype=torch.float64, requires_grad=True)

for ep in range(1, 5):
    q = Categorical(logits=-((x - mu) ** 2) / 0.72)
    rkl = kl_divergence(q, P)
    rkl.backward()
    with torch.no_grad():
        mu -= 0.25 * mu.grad
        mu.grad.zero_()
q_fin = Categorical(logits=-((x - mu) ** 2) / 0.72)
print(f"mu4={float(mu):.5f} | RKL4={float(kl_divergence(q_fin, P)):.5f} | q(+1)={float(q_fin.probs[3]):.4f}")`,
        expectedOutput: `mu4=0.96104 | RKL4=0.77172 | q(+1)=0.6638`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape Reverse KL Alignment',
        code: `import tensorflow as tf

x = tf.constant([-2.0, -1.0, 0.0, 1.0, 2.0], dtype=tf.float64)
P = tf.constant([0.46, 0.02, 0.04, 0.45, 0.03], dtype=tf.float64)
mu = tf.Variable(0.40, dtype=tf.float64)
with tf.GradientTape() as tape:
    q = tf.nn.softmax(-tf.square(x - mu) / 0.72)
    rkl = tf.reduce_sum(q * tf.math.log(q / P))
grad = tape.gradient(rkl, mu)
print("TF Init RKL:", round(float(rkl.numpy()), 5), "| Grad:", round(float(grad.numpy()), 4))`,
        expectedOutput: `TF Init RKL: 1.36101 | Grad: -1.7587`,
      },
    ],
  },
};
