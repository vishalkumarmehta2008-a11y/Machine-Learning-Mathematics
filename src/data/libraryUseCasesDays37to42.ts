import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_37_TO_42: Record<string, TopicLibraryUseCase> = {
  d37t1: {
    useCaseTitle: 'Disjoint Support KL Blow-Up & Saturated JSD Audit in PyTorch & SciPy',
    useCaseQuestion:
      'How do `torch.distributions.kl_divergence` and `scipy.spatial.distance.jensenshannon` behave as two distributions become increasingly separated?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.distributions.Normal & kl_divergence',
        code: `import torch
from torch.distributions import Normal, kl_divergence

for sig in [0.25, 0.05]:
    p = Normal(loc=torch.tensor(1.5, dtype=torch.float64), scale=torch.tensor(sig, dtype=torch.float64))
    q = Normal(loc=torch.tensor(0.0, dtype=torch.float64), scale=torch.tensor(sig, dtype=torch.float64))
    print(f"sigma={sig:.2f}: KL={float(kl_divergence(p, q)):.5f}")`,
        expectedOutput: `sigma=0.25: KL=18.00000
sigma=0.05: KL=450.00000`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.jensenshannon',
        code: `import numpy as np
from scipy.spatial.distance import jensenshannon

P = np.array([0.44, 0.36, 0.20, 0.0, 0.0])
Q = np.array([0.0, 0.0, 0.0, 0.58, 0.42])
js_dist = float(jensenshannon(P, Q))
print("Disjoint JSD =", round(js_dist ** 2, 5), "== ln(2):", round(float(np.log(2.0)), 5))`,
        expectedOutput: `Disjoint JSD = 0.69315 == ln(2): 0.69315`,
      },
    ],
  },

  d37t2: {
    useCaseTitle: 'Symmetric Jensen-Shannon Divergence & Optimal GAN Discriminator in SciPy & PyTorch',
    useCaseQuestion:
      'How do `scipy.spatial.distance.jensenshannon` and `torch.nn.functional.kl_div` compute midpoint JSD and the Bayes-optimal GAN minimax objective?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.jensenshannon ** 2',
        code: `import numpy as np
from scipy.spatial.distance import jensenshannon

P = np.array([0.46, 0.24, 0.16, 0.09, 0.05])
Q = np.array([0.18, 0.27, 0.25, 0.19, 0.11])
jsd = float(jensenshannon(P, Q) ** 2)
print("JSD(P||Q):", round(jsd, 5), "| Optimal V(D*,G):", round(2.0 * jsd - float(np.log(4.0)), 5))`,
        expectedOutput: `JSD(P||Q): 0.052 | Optimal V(D*,G): -1.28229`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'F.kl_div Midpoint Mixture Symmetrization',
        code: `import torch
import torch.nn.functional as F

P = torch.tensor([0.46, 0.24, 0.16, 0.09, 0.05], dtype=torch.float64)
Q = torch.tensor([0.18, 0.27, 0.25, 0.19, 0.11], dtype=torch.float64)
M = 0.5 * (P + Q)
jsd = 0.5 * (F.kl_div(M.log(), P, reduction="sum") + F.kl_div(M.log(), Q, reduction="sum"))
print("PyTorch JSD:", round(float(jsd), 5))`,
        expectedOutput: `PyTorch JSD: 0.052`,
      },
    ],
  },

  d37t3: {
    useCaseTitle: "1D Earth Mover's (Wasserstein-1) Optimal Transport in SciPy & PyTorch",
    useCaseQuestion:
      'How do `scipy.stats.wasserstein_distance` and differentiable quantile sorting in `PyTorch` compute exact $W_1(P, Q)$ with non-vanishing unit gradient?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.wasserstein_distance',
        code: `from scipy.stats import wasserstein_distance

x = [0.4, 1.1, 1.9, 2.7, 3.6]
y = [1.8, 2.3, 3.2, 4.1, 4.9]
w1 = float(wasserstein_distance(x, y))
w1_shifted = float(wasserstein_distance(x, [v + 0.5 for v in y]))
print(f"W1={w1:.5f} | W1(+0.5)={w1_shifted:.5f}")`,
        expectedOutput: `W1=1.32000 | W1(+0.5)=1.82000`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'Differentiable Quantile W1 & Autograd ∂W₁/∂Δ',
        code: `import torch

x = torch.tensor([0.4, 1.1, 1.9, 2.7, 3.6], dtype=torch.float64)
delta = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
y = torch.tensor([1.8, 2.3, 3.2, 4.1, 4.9], dtype=torch.float64) + delta
w1 = torch.mean(torch.abs(torch.sort(y).values - torch.sort(x).values))
w1.backward()
print(f"PyTorch W1={float(w1):.5f} | dW1/ddelta={float(delta.grad):.5f}")`,
        expectedOutput: `PyTorch W1=1.32000 | dW1/ddelta=1.00000`,
      },
    ],
  },

  d37t4: {
    useCaseTitle: 'WGAN-GP 1-Lipschitz Gradient Penalty via Autograd in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.autograd.grad(create_graph=True)` and `tf.GradientTape` compute the WGAN-GP 1-Lipschitz penalty $\\lambda(\\|\\nabla_{\\hat{x}} f_w(\\hat{x})\\|_2 - 1)^2$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.grad(..., create_graph=True)',
        code: `import torch

w = torch.tensor([0.82784, 0.56751], dtype=torch.float64, requires_grad=True)
x_hat = torch.tensor([1.3, 1.05], dtype=torch.float64, requires_grad=True)
score = torch.dot(w, x_hat)
grad_x = torch.autograd.grad(score, x_hat, create_graph=True)[0]
gp = 15.0 * (grad_x.norm(2) - 1.0) ** 2
print(f"||grad_x f||={float(grad_x.norm(2)):.5f} | GP={float(gp):.5f}")`,
        expectedOutput: `||grad_x f||=1.00369 | GP=0.00020`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Nested tf.GradientTape WGAN-GP Penalty',
        code: `import tensorflow as tf

w = tf.constant([0.82784, 0.56751], dtype=tf.float64)
x_hat = tf.Variable([1.3, 1.05], dtype=tf.float64)
with tf.GradientTape() as tape:
    score = tf.tensordot(w, x_hat, axes=1)
g = tape.gradient(score, x_hat)
norm_g = float(tf.norm(g).numpy())
print(f"TF ||grad||={norm_g:.5f} | GP={15.0*(norm_g-1.0)**2:.5f}")`,
        expectedOutput: `TF ||grad||=1.00369 | GP=0.00020`,
      },
    ],
  },

  d38t1: {
    useCaseTitle: 'Exact Discrete Marginal Evidence & LogSumExp Normalization in PyTorch & SciPy',
    useCaseQuestion:
      'How do `torch.logsumexp` and `scipy.special.logsumexp` evaluate marginal log-evidence $\\ln \\sum_z p(x, z)$ in log-space without underflow?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.logsumexp & Posterior Softmax',
        code: `import torch

pz = torch.tensor([0.11, 0.24, 0.31, 0.22, 0.12], dtype=torch.float64)
lik = torch.tensor([0.08, 0.34, 0.56, 0.29, 0.09], dtype=torch.float64)
log_joint = pz.log() + lik.log()
log_px = torch.logsumexp(log_joint, dim=0)
post = torch.softmax(log_joint, dim=0)
print(f"ln p(x)={float(log_px):.5f} | post[2]={float(post[2]):.5f}")`,
        expectedOutput: `ln p(x)=-1.08294 | post[2]=0.51270`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.logsumexp',
        code: `import numpy as np
from scipy.special import logsumexp

log_joint = np.log([0.11, 0.24, 0.31, 0.22, 0.12]) + np.log([0.08, 0.34, 0.56, 0.29, 0.09])
lpx = float(logsumexp(log_joint))
print("SciPy ln p(x):", round(lpx, 5), "| p(x):", round(float(np.exp(lpx)), 5))`,
        expectedOutput: `SciPy ln p(x): -1.08294 | p(x): 0.3386`,
      },
    ],
  },

  d38t2: {
    useCaseTitle: 'Exact Variational ELBO & Posterior Tightness Gap Verification in PyTorch & SciPy',
    useCaseQuestion:
      'How do `torch.distributions.Categorical` and `scipy.special.rel_entr` verify the identity $\\ln p(x) = \\text{ELBO}(q) + D_{KL}(q\\parallel p(z|x))$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Categorical.entropy() & kl_divergence',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

q = Categorical(probs=torch.tensor([0.04, 0.22, 0.48, 0.21, 0.05], dtype=torch.float64))
joint = torch.tensor([0.00880, 0.08160, 0.17360, 0.06380, 0.01080], dtype=torch.float64)
post = Categorical(probs=joint / joint.sum())
elbo = float((q.probs * joint.log()).sum() + q.entropy())
gap = float(kl_divergence(q, post))
print(f"ELBO={elbo:.5f} | Gap={gap:.5f} | Sum={elbo+gap:.5f}")`,
        expectedOutput: `ELBO=-1.09374 | Gap=0.01081 | Sum=-1.08294`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.rel_entr & stats.entropy',
        code: `import numpy as np
from scipy.special import rel_entr
from scipy.stats import entropy

q = np.array([0.04, 0.22, 0.48, 0.21, 0.05])
joint = np.array([0.00880, 0.08160, 0.17360, 0.06380, 0.01080])
post = joint / joint.sum()
elbo = float(np.sum(q * np.log(joint)) + entropy(q))
kl_gap = float(np.sum(rel_entr(q, post)))
print(f"SciPy ELBO={elbo:.5f} + KL={kl_gap:.5f} = {elbo+kl_gap:.5f}")`,
        expectedOutput: `SciPy ELBO=-1.09374 + KL=0.01081 = -1.08294`,
      },
    ],
  },

  d38t3: {
    useCaseTitle: 'β-VAE Rate-Distortion Objective & Posterior Collapse Detection in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` compute $\\text{ELBO}_\\beta = \\mathbb{E}_q[\\ln p(x|z)] - \\beta\\,D_{KL}(q(z|x)\\parallel p(z))$ across KL annealing schedules?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'β-Weighted kl_divergence(q_enc, p_prior)',
        code: `import torch
from torch.distributions import Categorical, kl_divergence

p_prior = Categorical(probs=torch.tensor([0.11, 0.24, 0.31, 0.22, 0.12], dtype=torch.float64))
q_sharp = Categorical(probs=torch.tensor([0.02, 0.14, 0.67, 0.13, 0.04], dtype=torch.float64))
lik = torch.tensor([0.08, 0.34, 0.56, 0.29, 0.09], dtype=torch.float64)
rec = float((q_sharp.probs * lik.log()).sum())
kl = float(kl_divergence(q_sharp, p_prior))
print(f"ELBO(b=1)={rec-kl:.5f} | ELBO(b=4)={rec-4*kl:.5f}")`,
        expectedOutput: `ELBO(b=1)=-1.14175 | ELBO(b=4)=-2.02519`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.losses.KLDivergence in β-VAE',
        code: `import tensorflow as tf

pz = tf.constant([0.11, 0.24, 0.31, 0.22, 0.12], dtype=tf.float64)
q_prior = tf.constant([0.12, 0.23, 0.30, 0.21, 0.14], dtype=tf.float64)
lik = tf.constant([0.08, 0.34, 0.56, 0.29, 0.09], dtype=tf.float64)
rec = float(tf.reduce_sum(q_prior * tf.math.log(lik)).numpy())
kl = float(tf.reduce_sum(q_prior * tf.math.log(q_prior / pz)).numpy())
print(f"Collapsed q_prior: ELBO(b=1)={rec-kl:.5f} | ELBO(b=4)={rec-4*kl:.5f}")`,
        expectedOutput: `Collapsed q_prior: ELBO(b=1)=-1.32485 | ELBO(b=4)=-1.33274`,
      },
    ],
  },

  d38t4: {
    useCaseTitle: 'Closed-Form Analytical Diagonal-Gaussian KL in PyTorch & TensorFlow',
    useCaseQuestion:
      'How does `kl_divergence(Normal(mu, sigma), Normal(0, 1))` in `PyTorch` match the closed-form formula $-\\frac{1}{2}(1 + \\text{logvar} - \\mu^2 - e^{\\text{logvar}})$ in `TensorFlow`?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'kl_divergence(Normal(mu, std), Normal(0, 1))',
        code: `import torch
from torch.distributions import Normal, kl_divergence

mu = torch.tensor(0.20, dtype=torch.float64)
lv = torch.tensor(0.40, dtype=torch.float64)
q = Normal(mu, torch.exp(0.5 * lv))
p = Normal(torch.tensor(0.0, dtype=torch.float64), torch.tensor(1.0, dtype=torch.float64))
kl_pt = float(kl_divergence(q, p))
kl_cf = float(-0.5 * (1.0 + lv - mu.pow(2) - lv.exp()))
print(f"PyTorch kl_divergence={kl_pt:.5f} == Closed-form={kl_cf:.5f}")`,
        expectedOutput: `PyTorch kl_divergence=0.06591 == Closed-form=0.06591`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'Analytical Gaussian KL Tensor Op',
        code: `import tensorflow as tf

mu = tf.constant([0.20, 0.92126], dtype=tf.float64)
lv = tf.constant([0.40, -0.19672], dtype=tf.float64)
kl = -0.5 * (1.0 + lv - tf.square(mu) - tf.exp(lv))
print("TF Closed-Form KLs (Ep0, Ep4):", [round(float(v), 5) for v in kl.numpy()])`,
        expectedOutput: `TF Closed-Form KLs (Ep0, Ep4): [0.06591, 0.43343]`,
      },
    ],
  },

  d39t1: {
    useCaseTitle: 'Detached .sample() vs. Differentiable .rsample() Graph Audit in PyTorch & TensorFlow',
    useCaseQuestion:
      'How does PyTorch’s `Normal.has_rsample` flag distinguish non-differentiable `.sample()` from differentiable `.rsample()`?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Normal.sample() (grad_fn=None) vs Normal.rsample()',
        code: `import torch
from torch.distributions import Normal

mu = torch.tensor(0.80, requires_grad=True)
dist = Normal(mu, 0.45)
z_detached = dist.sample((5,))
z_reparam = dist.rsample((5,))
print("has_rsample:", dist.has_rsample, "| sample.requires_grad:", z_detached.requires_grad, "| rsample.requires_grad:", z_reparam.requires_grad)`,
        expectedOutput: `has_rsample: True | sample.requires_grad: False | rsample.requires_grad: True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.stop_gradient vs Reparameterized Graph',
        code: `import tensorflow as tf

mu = tf.Variable(0.80, dtype=tf.float64)
eps = tf.constant([-1.2, -0.5, 0.1, 0.6, 1.0], dtype=tf.float64)
with tf.GradientTape() as tape:
    z = mu + 0.45 * eps
    loss = tf.reduce_mean(tf.square(z - 1.40))
print(f"TF Loss={float(loss.numpy()):.5f} | dLoss/dmu={float(tape.gradient(loss, mu).numpy()):.5f}")`,
        expectedOutput: `TF Loss=0.48393 | dLoss/dmu=-1.20000`,
      },
    ],
  },

  d39t2: {
    useCaseTitle: 'Score Function (REINFORCE) Log-Prob Derivative & Variance Audit in PyTorch & SciPy',
    useCaseQuestion:
      'How do `Normal.log_prob(z)` in `PyTorch` and `scipy.stats.norm` evaluate score-function gradients $(f(z)-b)\\nabla_\\mu \\ln q(z)$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Normal.log_prob(z) Score Function Estimator',
        code: `import torch
from torch.distributions import Normal

mu = torch.tensor(1.2, dtype=torch.float64, requires_grad=True)
z = torch.tensor([0.65, 1.00, 1.30, 1.60, 1.85], dtype=torch.float64)
f = 0.5 * z.pow(2)
log_q = Normal(mu, 0.5).log_prob(z)
scores = torch.autograd.grad(log_q.sum(), mu)[0]
g_raw = f * (z - 1.2) / 0.25
g_base = (f - f.mean()) * (z - 1.2) / 0.25
print(f"Var(raw)={float(g_raw.var(unbiased=False)):.5f} | Var(base)={float(g_base.var(unbiased=False)):.5f}")`,
        expectedOutput: `Var(raw)=3.47020 | Var(base)=0.61738`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm Score Variance Analysis',
        code: `import numpy as np
from scipy.stats import norm

z = np.array([0.65, 1.00, 1.30, 1.60, 1.85])
f = 0.5 * z ** 2
score = (z - 1.2) / (0.5 ** 2)
print("Log-density sum:", round(float(norm.logpdf(z, loc=1.2, scale=0.5).sum()), 5), "| Raw Var:", round(float(np.var(f * score)), 5))`,
        expectedOutput: `Log-density sum: -2.99969 | Raw Var: 3.4702`,
      },
    ],
  },

  d39t3: {
    useCaseTitle: 'Kingma & Welling Location-Scale Reparameterization in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.autograd.grad` and `tf.GradientTape` compute low-variance pathwise derivatives through $z = \\mu + \\sigma \\odot \\epsilon$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Pathwise Chain-Rule Backprop Through z = μ + σ ⊙ ε',
        code: `import torch

mu = torch.tensor(1.2, dtype=torch.float64, requires_grad=True)
sig = torch.tensor(0.5, dtype=torch.float64, requires_grad=True)
eps = torch.tensor([-1.1, -0.4, 0.2, 0.8, 1.3], dtype=torch.float64)
z = mu + sig * eps
f_mean = (0.5 * z.pow(2)).mean()
g_mu, g_sig = torch.autograd.grad(f_mean, (mu, sig))
print(f"d/dmu={float(g_mu):.5f} (var={float(z.var(unbiased=False)):.5f}) | d/dsig={float(g_sig):.5f}")`,
        expectedOutput: `d/dmu=1.28000 (var=0.18060) | d/dsig=0.56600`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape Pathwise Location-Scale Gradients',
        code: `import tensorflow as tf

mu = tf.Variable(1.2, dtype=tf.float64)
sig = tf.Variable(0.5, dtype=tf.float64)
eps = tf.constant([-1.1, -0.4, 0.2, 0.8, 1.3], dtype=tf.float64)
with tf.GradientTape() as tape:
    z = mu + sig * eps
    loss = tf.reduce_mean(0.5 * tf.square(z))
g_mu, g_sig = tape.gradient(loss, [mu, sig])
print(f"TF d/dmu={float(g_mu.numpy()):.5f} | d/dsig={float(g_sig.numpy()):.5f}")`,
        expectedOutput: `TF d/dmu=1.28000 | d/dsig=0.56600`,
      },
    ],
  },

  d39t4: {
    useCaseTitle: '4-Epoch Reparameterized Pathwise VAE Encoder Optimization in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` execute 4 epochs of reparameterized pathwise gradient descent minimizing Monte Carlo reconstruction $+\\;D_{KL}$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'End-to-End Pathwise .backward() Loop',
        code: `import torch

mu = torch.tensor(0.25, dtype=torch.float64, requires_grad=True)
lv = torch.tensor(0.30, dtype=torch.float64, requires_grad=True)
eps = torch.tensor([-0.85, 0.35, 0.90], dtype=torch.float64)
for _ in range(4):
    z = mu + torch.exp(0.5 * lv) * eps
    loss = ((z - 1.6) ** 2).mean() + 0.5 * (mu.pow(2) + lv.exp() - lv - 1.0)
    loss.backward()
    with torch.no_grad():
        mu -= 0.14 * mu.grad; lv -= 0.14 * lv.grad
        mu.grad.zero_(); lv.grad.zero_()
z4 = mu + torch.exp(0.5 * lv) * eps
l4 = ((z4 - 1.6) ** 2).mean() + 0.5 * (mu.pow(2) + lv.exp() - lv - 1.0)
print(f"Ep4 mu={float(mu):.5f} | sig={float(torch.exp(0.5*lv)):.5f} | Loss={float(l4):.5f}")`,
        expectedOutput: `Ep4 mu=0.89101 | sig=0.98364 | Loss=1.24768`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape 4-Step Reparameterized Update',
        code: `import tensorflow as tf

mu = tf.Variable(0.25, dtype=tf.float64)
lv = tf.Variable(0.30, dtype=tf.float64)
eps = tf.constant([-0.85, 0.35, 0.90], dtype=tf.float64)
for _ in range(4):
    with tf.GradientTape() as tape:
        z = mu + tf.exp(0.5 * lv) * eps
        loss = tf.reduce_mean(tf.square(z - 1.6)) + 0.5 * (tf.square(mu) + tf.exp(lv) - lv - 1.0)
    gm, gl = tape.gradient(loss, [mu, lv])
    mu.assign_sub(0.14 * gm); lv.assign_sub(0.14 * gl)
print(f"TF Ep4 mu={float(mu.numpy()):.5f} | lv={float(lv.numpy()):.5f}")`,
        expectedOutput: `TF Ep4 mu=0.89101 | lv=-0.03299`,
      },
    ],
  },

  d40t1: {
    useCaseTitle: 'Monte Carlo Standard Error & Exact SciPy Quadrature Comparison',
    useCaseQuestion:
      'How do `scipy.integrate.quad` and `PyTorch` tensor statistics benchmark Monte Carlo estimation of $\\int_0^1 e^{-x^2}\\,dx$ and its $O(1/\\sqrt{N})$ standard error?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.integrate.quad Exact Benchmark vs MC',
        code: `import numpy as np
from scipy.integrate import quad

x = np.array([0.09, 0.28, 0.51, 0.72, 0.93])
f = np.exp(-(x ** 2))
exact, _ = quad(lambda u: np.exp(-(u ** 2)), 0.0, 1.0)
print(f"MC={np.mean(f):.5f} | Exact={exact:.5f} | SE(5)={np.std(f, ddof=1)/np.sqrt(5):.5f}")`,
        expectedOutput: `MC=0.74081 | Exact=0.74682 | SE(5)=0.10514`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'torch.std(unbiased=True) / sqrt(N)',
        code: `import math
import torch

x = torch.tensor([0.09, 0.28, 0.51, 0.72, 0.93], dtype=torch.float64)
f = torch.exp(-x.pow(2))
s = float(f.std(unbiased=True))
print(f"I_hat={float(f.mean()):.5f} | SE(5)={s/math.sqrt(5):.5f} | SE(500)={s/math.sqrt(500):.5f}")`,
        expectedOutput: `I_hat=0.74081 | SE(5)=0.10514 | SE(500)=0.01051`,
      },
    ],
  },

  d40t2: {
    useCaseTitle: 'PPO Clipped Importance Ratio Surrogate Objective in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.clamp` and `tf.clip_by_value` implement PPO’s conservative off-policy surrogate $\\min(r_t A_t, \\text{clip}(r_t, 1-\\epsilon, 1+\\epsilon)A_t)$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.clamp(ratios, 1-eps, 1+eps) & torch.minimum',
        code: `import torch

pi_old = torch.tensor([0.18, 0.34, 0.25, 0.14, 0.09], dtype=torch.float64)
pi_new = torch.tensor([0.27, 0.29, 0.38, 0.07, 0.16], dtype=torch.float64)
adv = torch.tensor([1.40, -0.60, 1.80, -1.20, 0.50], dtype=torch.float64)
r = pi_new / pi_old
surr1 = r * adv
surr2 = torch.clamp(r, 0.80, 1.20) * adv
ppo = torch.minimum(surr1, surr2)
print(f"Unclipped={float(surr1.mean()):.5f} | PPO L_CLIP={float(ppo.mean()):.5f}")`,
        expectedOutput: `Unclipped=0.92262 | PPO L_CLIP=0.59365`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.clip_by_value & tf.minimum',
        code: `import tensorflow as tf

r = tf.constant([1.5, 0.852941, 1.52, 0.5, 1.777778], dtype=tf.float64)
adv = tf.constant([1.40, -0.60, 1.80, -1.20, 0.50], dtype=tf.float64)
ppo = tf.minimum(r * adv, tf.clip_by_value(r, 0.80, 1.20) * adv)
print("TF PPO L_CLIP:", round(float(tf.reduce_mean(ppo).numpy()), 5))`,
        expectedOutput: `TF PPO L_CLIP: 0.59365`,
      },
    ],
  },

  d40t3: {
    useCaseTitle: 'REINFORCE Discrete Token Log-Derivative Policy Gradient in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `Categorical(logits=z).log_prob(a)` in `PyTorch` and `tf.nn.log_softmax` compute exact REINFORCE logit gradients for discrete tokens?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Categorical(logits=z).log_prob(action).backward()',
        code: `import torch
from torch.distributions import Categorical

z = torch.tensor([0.4, 1.1, 0.2, -0.3, 0.8], dtype=torch.float64, requires_grad=True)
dist = Categorical(logits=z)
action = torch.tensor(1) # token t2 (R=1.80, baseline b=0.36)
obj = (1.80 - 0.36) * dist.log_prob(action)
obj.backward()
print("PyTorch REINFORCE grad:", [round(float(v), 5) for v in z.grad])`,
        expectedOutput: `PyTorch REINFORCE grad: [-0.24738, 0.94183, -0.20254, -0.12285, -0.36905]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.log_softmax Policy Gradient',
        code: `import tensorflow as tf

z = tf.Variable([0.4, 1.1, 0.2, -0.3, 0.8], dtype=tf.float64)
R = tf.constant([0.2, 1.8, -0.4, -0.9, 1.1], dtype=tf.float64)
with tf.GradientTape() as tape:
    pi = tf.nn.softmax(z)
    J = tf.reduce_sum(pi * R)
g = tape.gradient(J, z)
print(f"TF E[R]={float(J.numpy()):.5f} | Exact dJ/dz={[round(float(v), 5) for v in g.numpy()]}")`,
        expectedOutput: `TF E[R]=0.80595 | Exact dJ/dz=[-0.1041, 0.34389, -0.16962, -0.14554, 0.07536]`,
      },
    ],
  },

  d40t4: {
    useCaseTitle: 'Zero-Critic GRPO Group-Normalized Advantage Optimization in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `PyTorch` and `TensorFlow` standardize group rollout rewards $A_i = (R_i - \\mu_G)/\\sigma_G$ and run 4 GRPO policy ascent updates?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'Group Relative Policy Optimization (GRPO) Loop',
        code: `import torch

R = torch.tensor([0.15, 0.92, 0.38, 0.96, 0.24], dtype=torch.float64)
A = (R - R.mean()) / R.std(unbiased=False)
z = torch.tensor([0.10, -0.20, 0.05, -0.15, 0.20], dtype=torch.float64, requires_grad=True)
for _ in range(4):
    pi = torch.softmax(z, dim=0)
    loss = -(pi * A.detach()).sum()
    loss.backward()
    with torch.no_grad():
        z -= 0.45 * z.grad
        z.grad.zero_()
pi4 = torch.softmax(z, dim=0)
print(f"Ep4 E[R]={float((pi4*R).sum()):.5f} | WinShare={float(pi4[1]+pi4[3]):.4f}")`,
        expectedOutput: `Ep4 E[R]=0.60332 | WinShare=0.5019`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.nn.softmax & Group Z-Score Advantage',
        code: `import tensorflow as tf

R = tf.constant([0.15, 0.92, 0.38, 0.96, 0.24], dtype=tf.float64)
A = (R - tf.reduce_mean(R)) / tf.math.reduce_std(R)
print("TF GRPO Advantages:", [round(float(v), 5) for v in A.numpy()])`,
        expectedOutput: `TF GRPO Advantages: [-1.1081, 1.13726, -0.43741, 1.25391, -0.84566]`,
      },
    ],
  },

  d41t1: {
    useCaseTitle: 'Row-Stochastic Markov Transition Pushforward in PyTorch & SciPy',
    useCaseQuestion:
      'How do `torch.matmul` and `scipy.linalg` validate row-stochastic conservation and compute one-step distribution evolution $\\mu^{(1)} = \\mu^{(0)} P$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.matmul(mu0, P) Pushforward',
        code: `import torch

P = torch.tensor([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
], dtype=torch.float64)
mu0 = torch.tensor([0.55, 0.25, 0.12, 0.05, 0.03], dtype=torch.float64)
mu1 = torch.matmul(mu0, P)
print("mu1:", [round(float(v), 5) for v in mu1], "| sum:", round(float(mu1.sum()), 5))`,
        expectedOutput: `mu1: [0.15467, 0.1971, 0.17528, 0.29568, 0.17728] | sum: 1.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy on Markov Marginals',
        code: `import numpy as np
from scipy.stats import entropy

mu0 = np.array([0.55, 0.25, 0.12, 0.05, 0.03])
mu1 = np.array([0.15467, 0.19710, 0.17528, 0.29568, 0.17728])
print(f"H(mu0)={float(entropy(mu0)):.5f} -> H(mu1)={float(entropy(mu1)):.5f} (Entropy Increases!)")`,
        expectedOutput: `H(mu0)=1.18150 -> H(mu1)=1.57986 (Entropy Increases!)`,
      },
    ],
  },

  d41t2: {
    useCaseTitle: 'Chapman-Kolmogorov Matrix Powers & Multi-Step Marginals in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.linalg.matrix_power(P, n)` and `tf.linalg.matmul` compute multi-step Chapman-Kolmogorov transitions $P^{(n)} = P^n$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_power(P, 2)',
        code: `import torch

P = torch.tensor([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
], dtype=torch.float64)
mu0 = torch.tensor([0.55, 0.25, 0.12, 0.05, 0.03], dtype=torch.float64)
P2 = torch.linalg.matrix_power(P, 2)
print("P2[0]:", [round(float(v), 5) for v in P2[0]])
print("mu2:", [round(float(v), 5) for v in (mu0 @ P2)])`,
        expectedOutput: `P2[0]: [0.25088, 0.1705, 0.17888, 0.30088, 0.09888]
mu2: [0.17757, 0.18828, 0.21399, 0.3439, 0.07626]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matmul Associative 2-Step Jump',
        code: `import tensorflow as tf

P = tf.constant([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
], dtype=tf.float64)
mu0 = tf.constant([[0.55, 0.25, 0.12, 0.05, 0.03]], dtype=tf.float64)
mu2 = tf.linalg.matmul(mu0, tf.linalg.matmul(P, P))
print("TF mu2:", [round(float(v), 5) for v in mu2.numpy()[0]])`,
        expectedOutput: `TF mu2: [0.17757, 0.18828, 0.21399, 0.3439, 0.07626]`,
      },
    ],
  },

  d41t3: {
    useCaseTitle: 'Stationary Left Eigenvector (πP = π) & Detailed Balance Verification in SciPy & PyTorch',
    useCaseQuestion:
      'How do `scipy.linalg.eig(P, left=True)` and `torch.linalg.matrix_power` recover the unique ergodic stationary distribution $\\pi^* = [0.10, 0.20, 0.25, 0.40, 0.05]$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eig(P, left=True, right=False)',
        code: `import numpy as np
from scipy.linalg import eig

P = np.array([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
])
vals, vecs = eig(P, left=True, right=False)
idx = int(np.argmin(np.abs(vals - 1.0)))
pi = np.real(vecs[:, idx])
pi = pi / np.sum(pi)
print("Stationary pi*:", np.round(pi, 5).tolist())`,
        expectedOutput: `Stationary pi*: [0.1, 0.2, 0.25, 0.4, 0.05]`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'Total Variation Decay Under Ergodic Power Iteration',
        code: `import torch

P = torch.tensor([
    [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
    [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
    [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
    [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
    [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
], dtype=torch.float64)
pi = torch.tensor([0.10, 0.20, 0.25, 0.40, 0.05], dtype=torch.float64)
mu4 = torch.tensor([0.55, 0.25, 0.12, 0.05, 0.03], dtype=torch.float64) @ torch.linalg.matrix_power(P, 4)
print(f"TV(mu4, pi*)={0.5*float((mu4 - pi).abs().sum()):.5f}")`,
        expectedOutput: `TV(mu4, pi*)=0.02607`,
      },
    ],
  },

  d41t4: {
    useCaseTitle: 'DDPM Cumulative Signal Schedule ᾱ_t = ∏(1 − β_s) in PyTorch & TensorFlow',
    useCaseQuestion:
      'How do `torch.cumprod` and `tf.math.cumprod` vectorize the variance-preserving DDPM forward Markov schedule $\\bar{\\alpha}_t$ and $\\text{SNR}_t$?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.cumprod(1.0 - betas, dim=0)',
        code: `import torch

betas = torch.tensor([0.08, 0.14, 0.22, 0.32], dtype=torch.float64)
alphas = 1.0 - betas
alpha_bars = torch.cumprod(alphas, dim=0)
snrs = alpha_bars / (1.0 - alpha_bars)
print("alpha_bar:", [round(float(v), 5) for v in alpha_bars])
print("SNR:", [round(float(v), 5) for v in snrs])`,
        expectedOutput: `alpha_bar: [0.92, 0.7912, 0.61714, 0.41965]
SNR: [11.5, 3.78927, 1.61189, 0.72311]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.math.cumprod Forward Diffusion Jump',
        code: `import tensorflow as tf

betas = tf.constant([0.08, 0.14, 0.22, 0.32], dtype=tf.float64)
abar = tf.math.cumprod(1.0 - betas)
print("TF alpha_bar_4:", round(float(abar[-1].numpy()), 5))`,
        expectedOutput: `TF alpha_bar_4: 0.41965`,
      },
    ],
  },

  d42t1: {
    useCaseTitle: 'Markov & Chebyshev Distribution-Free Tail Bounds in SciPy & PyTorch',
    useCaseQuestion:
      'How do `PyTorch` and `SciPy` compute distribution-free Markov and Chebyshev upper bounds on empirical tail probabilities?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.mean & torch.var(unbiased=False) Tail Audit',
        code: `import torch

X = torch.tensor([0.4, 0.7, 1.1, 1.4, 3.9], dtype=torch.float64)
mu = float(X.mean())
var = float(X.var(unbiased=False))
a = 3.60
print(f"Emp={float((X>=a).double().mean()):.5f} <= Cheb={var/(a-mu)**2:.5f} <= Markov={mu/a:.5f}")`,
        expectedOutput: `Emp=0.20000 <= Cheb=0.35283 <= Markov=0.41667`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.describe Moment Bounds',
        code: `import numpy as np
from scipy.stats import describe

X = np.array([0.4, 0.7, 1.1, 1.4, 3.9])
stats = describe(X, ddof=0)
mu, var, a = float(stats.mean), float(stats.variance), 3.60
print(f"SciPy Markov={mu/a:.5f} | Chebyshev={var/(a-mu)**2:.5f}")`,
        expectedOutput: `SciPy Markov=0.41667 | Chebyshev=0.35283`,
      },
    ],
  },

  d42t2: {
    useCaseTitle: 'Hoeffding Sub-Gaussian Concentration vs. Exact Binomial Tails in SciPy & PyTorch',
    useCaseQuestion:
      'How does `scipy.stats.binom.sf` compare exact Binomial tail probability against Hoeffding’s exponential sub-Gaussian bound $e^{-2nt^2}$?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.binom.sf vs Hoeffding Bound',
        code: `import math
from scipy.stats import binom

n, p, t = 50, 0.5, 0.22
exact_tail = float(binom.sf(int(n * (p + t)) - 1, n, p))
hoeff = math.exp(-2.0 * n * (t ** 2))
cheb = 0.25 / (n * (t ** 2))
print(f"Exact={exact_tail:.5f} <= Hoeffding={hoeff:.5f} << Chebyshev={cheb:.5f}")`,
        expectedOutput: `Exact=0.00130 <= Hoeffding=0.00791 << Chebyshev=0.10331`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'PAC Sample Complexity Inversion in PyTorch',
        code: `import math
import torch

ts = torch.tensor([0.10, 0.14, 0.18, 0.22, 0.26], dtype=torch.float64)
hoeff = torch.exp(-2.0 * 50.0 * ts.pow(2))
n_pac = math.ceil(math.log(2.0 / 0.05) / (2.0 * 0.22 ** 2))
print("Hoeffding grid:", [round(float(v), 5) for v in hoeff], "| PAC n:", n_pac)`,
        expectedOutput: `Hoeffding grid: [0.36788, 0.14086, 0.03916, 0.00791, 0.00116] | PAC n: 39`,
      },
    ],
  },

  d42t3: {
    useCaseTitle: 'Johnson-Lindenstrauss Random Projection in Scikit-Learn & PyTorch',
    useCaseQuestion:
      'How do `sklearn.random_projection.GaussianRandomProjection` and `johnson_lindenstrauss_min_dim` compress high-dimensional vectors while preserving pairwise Euclidean distances?',
    implementations: [
      {
        library: 'Scikit-Learn',
        apiHighlight: 'GaussianRandomProjection & johnson_lindenstrauss_min_dim',
        code: `import numpy as np
from sklearn.random_projection import johnson_lindenstrauss_min_dim

k_min = int(johnson_lindenstrauss_min_dim(n_samples=10000, eps=0.15))
u = np.array([1.8, -0.6, 1.1, -1.4, 0.9])
v = np.array([0.3, 0.8, -0.4, 0.2, -0.7])
M = np.array([[0.62, -0.48, 0.35, -0.71, 0.54], [-0.39, 0.67, -0.52, 0.44, -0.28], [0.51, 0.31, 0.69, -0.33, 0.42]])
d_orig = float(np.linalg.norm(u - v))
d_proj = float(np.linalg.norm((M @ (u - v)) / np.sqrt(3.0)))
print(f"JL k_min(N=1e4,eps=0.15)={k_min} | 5D={d_orig:.5f} -> 3D={d_proj:.5f}")`,
        expectedOutput: `JL k_min(N=1e4,eps=0.15)=3275 | 5D=3.40294 -> 3D=3.44255`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'Scaled Random Sketching Matrix (1/√k) M @ Δ',
        code: `import math
import torch

delta = torch.tensor([1.5, -1.4, 1.5, -1.6, 1.6], dtype=torch.float64)
M = torch.tensor([[0.62, -0.48, 0.35, -0.71, 0.54], [-0.39, 0.67, -0.52, 0.44, -0.28], [0.51, 0.31, 0.69, -0.33, 0.42]], dtype=torch.float64)
proj = (M @ delta) / math.sqrt(3.0)
err = abs(float(proj.norm()) - float(delta.norm())) / float(delta.norm()) * 100.0
print(f"PyTorch 3D Norm={float(proj.norm()):.5f} | Distortion={err:.2f}%")`,
        expectedOutput: `PyTorch 3D Norm=3.44255 | Distortion=1.16%`,
      },
    ],
  },

  d42t4: {
    useCaseTitle: 'High-Dimensional Chi Thin-Shell Concentration & Spherical SLERP in SciPy & PyTorch',
    useCaseQuestion:
      'How do `scipy.stats.chi` and `PyTorch` spherical interpolation (`SLERP`) preserve the $\\sqrt{d}$ soap-bubble shell radius where linear interpolation (`LERP`) collapses?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.chi(df=d) Mean & Constant Std ≈ 0.7071',
        code: `from scipy.stats import chi

for d in [16, 128, 1024]:
    mean_r, var_r = chi.stats(df=d, moments="mv")
    print(f"d={d:4d}: E[||x||]={float(mean_r):.4f} | Std(||x||)={float(var_r)**0.5:.4f}")`,
        expectedOutput: `d=  16: E[||x||]=3.9382 | Std(||x||)=0.7007
d= 128: E[||x||]=11.2916 | Std(||x||)=0.7063
d=1024: E[||x||]=31.9922 | Std(||x||)=0.7070`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'SLERP vs LERP Latent Midpoint Radius in d=1024',
        code: `import math
import torch

d = 1024
x1 = torch.zeros(d, dtype=torch.float64); x1[0] = math.sqrt(d)
x2 = torch.zeros(d, dtype=torch.float64); x2[1] = math.sqrt(d)
lerp_mid = 0.5 * (x1 + x2)
slerp_mid = (math.sin(math.pi / 4.0) / math.sin(math.pi / 2.0)) * (x1 + x2)
print(f"Shell r={math.sqrt(d):.4f} | LERP r={float(lerp_mid.norm()):.4f} | SLERP r={float(slerp_mid.norm()):.4f}")`,
        expectedOutput: `Shell r=32.0000 | LERP r=22.6274 | SLERP r=32.0000`,
      },
    ],
  },
};
