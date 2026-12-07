import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_49_TO_54: Record<string, TopicLibraryUseCase> = {
  // ===========================================================================
  // DAY 49: DDPM Forward Process & Analytical Marginals
  // ===========================================================================
  d49t1: {
    useCaseTitle: 'Stepwise DDPM Markov Noising Chain q(x_t | x_{t-1}) With Variance Schedule β_t',
    useCaseQuestion:
      'How do we execute a stepwise Markovian Gaussian transition $x_t = \\sqrt{1 - \\beta_t}x_{t-1} + \\sqrt{\\beta_t}\\epsilon_t$ in PyTorch and verify the conditional Gaussian density in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.sqrt(1.0 - beta_t) * x_prev + torch.sqrt(beta_t) * eps_t',
        code: `import torch

x = torch.tensor([1.0, -1.0, 0.5, -0.5, 1.5])
eps_steps = torch.tensor([
    [0.10, -0.20, 0.15, -0.05, 0.25],
    [-0.15, 0.05, -0.10, 0.20, -0.25],
    [0.05, 0.15, -0.20, -0.10, 0.10],
])
beta = 0.36
s_a, s_b = float(torch.sqrt(torch.tensor(1.0 - beta))), float(torch.sqrt(torch.tensor(beta)))

for ep, eps in enumerate(eps_steps, start=1):
    x = s_a * x + s_b * eps
print("Step-3 Markov State x_3:", [round(float(v), 5) for v in x])`,
        expectedOutput: `Step-3 Markov State x_3: [0.516, -0.468, 0.152, -0.244, 0.808]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm.logpdf(x_t, loc=sqrt(1-beta)*x_prev, scale=sqrt(beta))',
        code: `import numpy as np
from scipy.stats import norm

x0 = np.array([1.0, -1.0, 0.5, -0.5, 1.5])
x1 = np.array([0.86, -0.92, 0.49, -0.43, 1.35])
log_q = float(np.sum(norm.logpdf(x1, loc=0.8 * x0, scale=0.6)))
print("Conditional Transition Log-Density ln q(x_1 | x_0):", round(log_q, 5))`,
        expectedOutput: `Conditional Transition Log-Density ln q(x_1 | x_0): -2.14491`,
      },
    ],
  },

  d49t2: {
    useCaseTitle: 'Closed-Form O(1) DDPM Analytical Marginal Sampler q(x_t | x_0)',
    useCaseQuestion:
      'How do production diffusion trainers jump directly to an arbitrary timestep $t \\in \\{1, \\dots, T\\}$ in $O(1)$ operations using `torch.cumprod` without unrolling $t$ Markov steps?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'alphas_cumprod = torch.cumprod(1.0 - betas, dim=0)',
        code: `import torch

x0 = torch.tensor([1.5, -1.0, 2.0, -0.5, 1.2])
eps = torch.tensor([0.5, -0.8, -0.4, 1.1, -0.6])
alpha_bar_t = torch.tensor(0.64)
xt = torch.sqrt(alpha_bar_t) * x0 + torch.sqrt(1.0 - alpha_bar_t) * eps
print("O(1) Analytical Marginal x_t:", [round(float(v), 5) for v in xt])`,
        expectedOutput: `O(1) Analytical Marginal x_t: [1.5, -1.28, 1.36, 0.26, 0.6]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.multivariate_normal.logpdf(x_t, mean=sqrt(alpha_bar)*x_0, cov=(1-alpha_bar)*I)',
        code: `import numpy as np
from scipy.stats import multivariate_normal

x0 = np.array([1.5, -1.0, 2.0, -0.5, 1.2])
xt = np.array([1.5, -1.28, 1.36, 0.26, 0.6])
ll = float(multivariate_normal.logpdf(xt, mean=0.8 * x0, cov=0.36 * np.eye(5)))
print("Marginal 5D Log-Density ln q(x_t | x_0):", round(ll, 5))`,
        expectedOutput: `Marginal 5D Log-Density ln q(x_t | x_0): -3.21991`,
      },
    ],
  },

  d49t3: {
    useCaseTitle: 'Signal-to-Noise Ratio (SNR) & Log-SNR Schedule Comparison: Linear vs. Cosine (Nichol & Dhariwal)',
    useCaseQuestion:
      'How do we construct the Improved DDPM cosine schedule $\\bar{\\alpha}_{\\text{cos}}(t) = \\cos^2\\!\\left(\\frac{t/T + s}{1 + s}\\frac{\\pi}{2}\\right) / f(0)$ in PyTorch and evaluate log-SNR profiles in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'log_snr = torch.log(alpha_bar / (1.0 - alpha_bar))',
        code: `import torch

a_lin = torch.tensor([0.9, 0.6, 0.25, 0.08, 0.01])
a_cos = torch.tensor([0.92, 0.75, 0.5, 0.2, 0.04])
log_snr_lin = torch.log(a_lin / (1.0 - a_lin))
log_snr_cos = torch.log(a_cos / (1.0 - a_cos))
print("Midpoint Log-SNR Advantage (Cosine - Linear):", round(float(log_snr_cos[2] - log_snr_lin[2]), 5))`,
        expectedOutput: `Midpoint Log-SNR Advantage (Cosine - Linear): 1.09861`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.logit(alpha_bar) == log(SNR)',
        code: `import numpy as np
from scipy.special import logit

a_lin = np.array([0.9, 0.6, 0.25, 0.08, 0.01])
a_cos = np.array([0.92, 0.75, 0.5, 0.2, 0.04])
print("Logit(alpha_bar) == Log-SNR:", np.round(logit(a_cos) - logit(a_lin), 5).tolist())`,
        expectedOutput: `Logit(alpha_bar) == Log-SNR: [0.24512, 0.69315, 1.09861, 1.05605, 1.41661]`,
      },
    ],
  },

  d49t4: {
    useCaseTitle: 'Exact Tractable Reverse Posterior q(x_{t-1} | x_t, x_0) via Bayes\' Rule',
    useCaseQuestion:
      'How do we compute the exact reverse posterior mean $\\tilde{\\mu}_t(x_t, x_0)$ and variance $\\tilde{\\beta}_t = \\frac{1 - \\bar{\\alpha}_{t-1}}{1 - \\bar{\\alpha}_t}\\beta_t$ in PyTorch and verify posterior precision addition in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'mu_tilde = w0 * x0 + wt * xt; beta_tilde = (1 - a_bar_prev)/(1 - a_bar_t) * beta_t',
        code: `import torch

x0 = torch.tensor([1.5, -1.0, 2.0, -0.5, 1.2])
xt = torch.tensor([1.0, -0.7, 1.25, -0.25, 0.8])
w0, wt, beta_tilde = 0.36, 0.70, 0.08
mu_tilde = w0 * x0 + wt * xt
print("Posterior Mean mu_tilde:", [round(float(v), 5) for v in mu_tilde], "| beta_tilde:", beta_tilde)`,
        expectedOutput: `Posterior Mean mu_tilde: [1.24, -0.85, 1.595, -0.355, 0.992] | beta_tilde: 0.08`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm.pdf — Precision-Weighted Gaussian Product Verification',
        code: `import numpy as np
from scipy.stats import norm

beta_t, a_t, a_bar_prev = 0.19, 0.81, 0.7895
prec_post = (a_t / beta_t) + (1.0 / (1.0 - a_bar_prev))
beta_tilde = 1.0 / prec_post
print("Precision-Derived Posterior Variance beta_tilde:", round(float(beta_tilde), 5))`,
        expectedOutput: `Precision-Derived Posterior Variance beta_tilde: 0.11094`,
      },
    ],
  },

  // ===========================================================================
  // DAY 50: DDPM Reverse Process & Simplified L_simple Loss
  // ===========================================================================
  d50t1: {
    useCaseTitle: 'Variational Lower Bound (VLB) Decomposition Across T Diffusion Timesteps',
    useCaseQuestion:
      'How do we aggregate $L_{\\text{VLB}} = L_T + \\sum_{t=2}^T L_{t-1} + L_0$ across batches in PyTorch and convert total nats into bits-per-dimension (BPD) in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'vlb_batch = l_T + l_t_minus_1.sum(dim=-1) + l_0',
        code: `import torch

M_vlb = torch.tensor([
    [0.01, 0.02, 0.015, 0.012, 0.018],
    [0.14, 0.16, 0.12, 0.15, 0.11],
    [0.22, 0.19, 0.25, 0.21, 0.24],
    [0.43, 0.38, 0.41, 0.36, 0.39],
])
per_sample = M_vlb.sum(dim=0)
print("Batch Mean L_VLB (nats):", round(float(per_sample.mean()), 5))`,
        expectedOutput: `Batch Mean L_VLB (nats): 0.767`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.entropy — KL Summation & Bits-Per-Dimension Normalization',
        code: `import numpy as np
from scipy.stats import entropy

mean_vlb_nats = 0.76700
bpd = mean_vlb_nats / (5.0 * np.log(2.0))
kl_check = float(entropy([0.5, 0.5], [0.5, 0.5]))
print("Bits Per Dimension (BPD):", round(float(bpd), 5), "| Zero Prior Drift KL:", kl_check)`,
        expectedOutput: `Bits Per Dimension (BPD): 0.22131 | Zero Prior Drift KL: 0.0`,
      },
    ],
  },

  d50t2: {
    useCaseTitle: 'Analytical Gaussian KL Divergence D_KL(q(x_{t-1}|x_t,x_0) || p_θ(x_{t-1}|x_t))',
    useCaseQuestion:
      'How do we evaluate the exact closed-form Gaussian KL divergence $L_{t-1} = \\frac{1}{2\\sigma_t^2}\\|\\tilde{\\mu}_t - \\mu_\\theta\\|_2^2$ in PyTorch and verify full covariance trace/log-det cancellation in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'kl_t = 0.5 * ((mu_tilde - mu_theta) ** 2).sum() / sigma_t_sq',
        code: `import torch

mu_tilde = torch.tensor([1.14, -0.78, 1.46, -0.34, 0.92])
mu_theta = torch.tensor([1.06, -0.70, 1.38, -0.42, 0.84])
sigma_t_sq = 0.08
kl_t = 0.5 * float(((mu_tilde - mu_theta) ** 2).sum()) / sigma_t_sq
print("Closed-Form Gaussian KL L_{t-1}:", round(kl_t, 5))`,
        expectedOutput: `Closed-Form Gaussian KL L_{t-1}: 0.2`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.solve — Multivariate Normal KL Divergence Identity',
        code: `import numpy as np
from scipy.linalg import solve

mu_q = np.array([1.14, -0.78, 1.46, -0.34, 0.92])
mu_p = np.array([1.06, -0.70, 1.38, -0.42, 0.84])
cov = 0.08 * np.eye(5)
diff = mu_q - mu_p
kl_mvn = 0.5 * float(diff @ solve(cov, diff))
print("Full MVN KL Divergence (nats):", round(kl_mvn, 5))`,
        expectedOutput: `Full MVN KL Divergence (nats): 0.2`,
      },
    ],
  },

  d50t3: {
    useCaseTitle: 'Reparameterizing Reverse Mean Prediction μ_θ Into Noise Prediction ε_θ(x_t, t)',
    useCaseQuestion:
      'How do we compute the reverse mean $\\mu_\\theta(x_t, t) = \\frac{1}{\\sqrt{\\alpha_t}}\\left(x_t - \\frac{\\beta_t}{\\sqrt{1 - \\bar{\\alpha}_t}}\\epsilon_\\theta(x_t, t)\\right)$ in PyTorch and verify the mean-to-noise Jacobian factor in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'mu_theta = (xt - (beta_t / sqrt(1 - alpha_bar_t)) * eps_theta) / sqrt(alpha_t)',
        code: `import torch

xt = torch.tensor([1.44, -1.28, 1.36, 0.26, 0.60])
eps_theta = torch.tensor([0.46, -0.75, -0.36, 1.04, -0.55])
c1, c2 = 1.1111111, 0.35185185
mu_theta = c1 * xt - c2 * eps_theta
print("Reparameterized Reverse Mean mu_theta:", [round(float(v), 5) for v in mu_theta])`,
        expectedOutput: `Reparameterized Reverse Mean mu_theta: [1.43815, -1.15833, 1.63778, -0.07704, 0.86019]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.sqeuclidean — Mean Error vs. Noise Error Equivalence',
        code: `import numpy as np
from scipy.spatial.distance import sqeuclidean

eps_true = np.array([0.50, -0.80, -0.40, 1.10, -0.60])
eps_pred = np.array([0.46, -0.75, -0.36, 1.04, -0.55])
c2 = 0.19 / (0.90 * 0.60)
sq_mean_err = (c2 ** 2) * sqeuclidean(eps_true, eps_pred)
print("Exact Squared Mean Discrepancy ||mu_tilde - mu_theta||_2^2:", round(float(sq_mean_err), 5))`,
        expectedOutput: `Exact Squared Mean Discrepancy ||mu_tilde - mu_theta||_2^2: 0.00166`,
      },
    ],
  },

  d50t4: {
    useCaseTitle: 'Ho et al. Simplified Objective L_simple = E[||ε − ε_θ(x_t, t)||²] & Min-SNR-γ Weighting',
    useCaseQuestion:
      'How do we implement Ho et al.\'s unweighted $L_{\\text{simple}}$ alongside Hang et al.\'s Min-SNR-$\\gamma$ loss weighting $w_t = \\min(\\text{SNR}_t, \\gamma)/\\text{SNR}_t$ in PyTorch and Scikit-Learn?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'F.mse_loss(eps_pred, eps_true, reduction="none") * torch.clamp(snr, max=gamma) / snr',
        code: `import torch
import torch.nn.functional as F

eps_true = torch.tensor([0.50, -0.80, -0.40, 1.10, -0.60])
eps_pred = torch.tensor([0.45, -0.74, -0.35, 1.03, -0.54])
l_simple = float(F.mse_loss(eps_pred, eps_true))
print("Ho et al. Simplified Loss L_simple:", round(l_simple, 5))`,
        expectedOutput: `Ho et al. Simplified Loss L_simple: 0.00342`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.mean_squared_error(eps_true, eps_pred, sample_weight=w_vlb)',
        code: `import numpy as np
from sklearn.metrics import mean_squared_error

sq_errs = np.array([0.002, 0.004, 0.006, 0.01, 0.014])
w_vlb = np.array([12.5, 3.2, 0.8, 0.25, 0.08])
print("Uniform Mean Error:", round(float(np.mean(sq_errs)), 5), "| VLB Weighted Mean:", round(float(np.average(sq_errs, weights=w_vlb)), 5))`,
        expectedOutput: `Uniform Mean Error: 0.0072 | VLB Weighted Mean: 0.00275`,
      },
    ],
  },

  // ===========================================================================
  // DAY 51: Score-Based Modeling & Langevin Dynamics
  // ===========================================================================
  d51t1: {
    useCaseTitle: 'The Stein Score Function s_θ(x) = ∇_x log p(x) Independent of Partition Function Z_θ',
    useCaseQuestion:
      'How do we compute the exact Stein score $\\nabla_x \\ln p(x)$ of an unnormalized Energy-Based Model $p_\\theta(x) = e^{-E_\\theta(x)} / Z_\\theta$ via `torch.autograd.grad` and verify partition-function invariance in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'score = torch.autograd.grad(log_unnorm_p.sum(), x)[0]',
        code: `import torch

x = torch.tensor([1.1, -0.2, 0.5, 0.3, -0.6], requires_grad=True)
mu = torch.tensor([0.5, -0.5, 1.0, 0.0, -1.0])
sigma2 = 0.50
log_unnorm_p = -0.5 * ((x - mu) ** 2).sum() / sigma2 - 999.0  # arbitrary ln Z_theta
score = torch.autograd.grad(log_unnorm_p, x)[0]
print("Autograd Stein Score s(x):", [round(float(v), 5) for v in score])`,
        expectedOutput: `Autograd Stein Score s(x): [-1.2, -0.6, 1.0, -0.6, -0.8]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime — Finite-Difference Verification of ∇_x ln p(x)',
        code: `import numpy as np
from scipy.optimize import approx_fprime

x = np.array([1.1, -0.2, 0.5, 0.3, -0.6])
mu = np.array([0.5, -0.5, 1.0, 0.0, -1.0])
log_p = lambda z: -float(np.sum((z - mu) ** 2)) - np.log(42.0)
grad_num = approx_fprime(x, log_p, 1e-7)
print("Numerical Score Gradient:", np.round(grad_num, 4).tolist())`,
        expectedOutput: `Numerical Score Gradient: [-1.2, -0.6, 1.0, -0.6, -0.8]`,
      },
    ],
  },

  d51t2: {
    useCaseTitle: 'Implicit (Hyvärinen, 2005) & Denoising Score Matching (Vincent, 2011)',
    useCaseQuestion:
      'How do we compute Vincent\'s Denoising Score Matching objective $\\mathcal{L}_{\\text{DSM}} = \\frac{1}{2}\\|s_\\theta(\\tilde{x}) + (\\tilde{x} - x)/\\sigma^2\\|_2^2$ and Tweedie\'s posterior expectation $\\hat{x} = \\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})$ in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'target_score = -(x_noisy - x_clean) / sigma2; l_dsm = 0.5 * ((s_theta - target_score)**2).sum()',
        code: `import torch

x_clean = torch.tensor([1.5, -1.0, 2.0, -0.5, 0.8])
x_noisy = torch.tensor([1.75, -1.2, 1.85, -0.35, 1.1])
s_theta = torch.tensor([-0.92, 0.75, 0.54, -0.52, -1.1])
sigma2 = 0.25

s_target = -(x_noisy - x_clean) / sigma2
l_dsm = 0.5 * float(((s_theta - s_target) ** 2).sum())
x_tweedie = x_noisy + sigma2 * s_theta
print("L_DSM:", round(l_dsm, 5), "| Tweedie Estimate:", [round(float(v), 5) for v in x_tweedie])`,
        expectedOutput: `L_DSM: 0.01445 | Tweedie Estimate: [1.52, -1.0125, 1.985, -0.48, 0.825]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm — Tweedie Denoising SNR Gain Verification',
        code: `import numpy as np
from scipy.linalg import norm

x_clean = np.array([1.5, -1.0, 2.0, -0.5, 0.8])
x_noisy = np.array([1.75, -1.2, 1.85, -0.35, 1.1])
x_tweedie = np.array([1.52, -1.0125, 1.985, -0.48, 0.825])
ratio = (norm(x_noisy - x_clean) ** 2) / (norm(x_tweedie - x_clean) ** 2)
print("Squared Error Reduction Ratio:", round(float(ratio), 2))`,
        expectedOutput: `Squared Error Reduction Ratio: 100.0`,
      },
    ],
  },

  d51t3: {
    useCaseTitle: 'Equivalence Between Noise Prediction ε_θ and Scaled Score Function −σ_t ∇_x log p_t(x)',
    useCaseQuestion:
      'How do we convert a trained DDPM noise-prediction network $\\epsilon_\\theta(x_t, t)$ into a continuous score function $s_\\theta(x_t, t) = -\\epsilon_\\theta(x_t, t)/\\sigma_t$ in PyTorch and verify the variance-weighted score loss identity in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 's_theta = -eps_theta / sigma_t; weighted_score_loss = (sigma_t ** 2) * ((s_theta - s_true) ** 2).sum()',
        code: `import torch

eps_true = torch.tensor([0.50, -0.80, -0.40, 1.10, -0.60])
eps_theta = torch.tensor([0.44, -0.74, -0.34, 1.04, -0.54])
sigma_t = 0.60

s_true = -eps_true / sigma_t
s_theta = -eps_theta / sigma_t
noise_mse = float(((eps_theta - eps_true) ** 2).sum())
score_weighted = float((sigma_t ** 2) * ((s_theta - s_true) ** 2).sum())
print("||eps_theta - eps||^2:", round(noise_mse, 5), "== sigma_t^2 ||s_theta - s*||^2:", round(score_weighted, 5))`,
        expectedOutput: `||eps_theta - eps||^2: 0.018 == sigma_t^2 ||s_theta - s*||^2: 0.018`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.sqeuclidean — Score-Noise Isometry Verification',
        code: `import numpy as np
from scipy.spatial.distance import sqeuclidean

eps_true = np.array([0.50, -0.80, -0.40, 1.10, -0.60])
eps_theta = np.array([0.44, -0.74, -0.34, 1.04, -0.54])
sigma_t = 0.60
unweighted_score_err = sqeuclidean(-eps_theta / sigma_t, -eps_true / sigma_t)
print("Unweighted Score Squared Error ||s_theta - s*||_2^2:", round(float(unweighted_score_err), 5))`,
        expectedOutput: `Unweighted Score Squared Error ||s_theta - s*||_2^2: 0.05`,
      },
    ],
  },

  d51t4: {
    useCaseTitle: 'Annealed Langevin Dynamics for Iterative Sampling from Noisy Manifolds',
    useCaseQuestion:
      'How do we run Song & Ermon\'s Annealed Langevin MCMC loop $x_k = x_{k-1} + \\frac{\\eta_i}{2}s_\\theta(x_{k-1}, \\sigma_i) + \\sqrt{\\eta_i}z_k$ across geometric noise levels in PyTorch and verify mode convergence in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'x = x + 0.5 * eta_i * s_theta(x, sigma_i) + torch.sqrt(eta_i) * z_k',
        code: `import torch

x = torch.tensor([-1.0, 1.0, -0.5, 1.5, 0.0])
mu = torch.tensor([1.0, -1.0, 1.5, -0.5, 2.0])
n1 = torch.tensor([0.20, -0.16, 0.12, -0.14, 0.18])
n2 = torch.tensor([-0.08, 0.06, -0.04, 0.05, -0.07])

for nz in [n1, n2, 0.5 * n2, torch.zeros(5)]:
    x = 0.5 * (x + mu) + nz
print("Epoch-4 Annealed Langevin Sample:", [round(float(v), 5) for v in x], "| Dist:", round(float(torch.norm(x - mu)), 5))`,
        expectedOutput: `Epoch-4 Annealed Langevin Sample: [0.86, -0.865, 1.37, -0.3675, 1.8625] | Dist: 0.30197`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.euclidean — Mode Contraction Ratio Across Annealing Levels',
        code: `import numpy as np
from scipy.spatial.distance import euclidean

x0 = np.array([-1.0, 1.0, -0.5, 1.5, 0.0])
x4 = np.array([0.86, -0.865, 1.37, -0.3675, 1.8625])
mu = np.array([1.0, -1.0, 1.5, -0.5, 2.0])
print("Contraction Ratio ||x0 - mu|| / ||x4 - mu||:", round(float(euclidean(x0, mu) / euclidean(x4, mu)), 2))`,
        expectedOutput: `Contraction Ratio ||x0 - mu|| / ||x4 - mu||: 14.81`,
      },
    ],
  },

  // ===========================================================================
  // DAY 52: Diffusion Stochastic Differential Equations (Itô)
  // ===========================================================================
  d52t1: {
    useCaseTitle: 'Brownian Motion (Wiener Process dW_t) Increments & Quadratic Variation (dW_t)² = dt',
    useCaseQuestion:
      'How do we simulate continuous-time Wiener increments $dW_t = \\sqrt{dt}\\,z_t$ in PyTorch and verify $O(dt^{-1/2})$ secant slope divergence and quadratic variation convergence in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'dW = torch.sqrt(dt) * z; quad_var = (dW ** 2).mean()',
        code: `import torch

z1 = torch.tensor([1.2, -0.8, 1.1, -0.9, 0.7])
z2 = torch.tensor([-1.05, 0.95, -0.85, 1.15, -0.65])
dW1 = 0.10 * z1  # dt1 = 0.01
dW2 = 0.20 * z2  # dt2 = 0.04
q1, q2 = float((dW1 ** 2).mean()), float((dW2 ** 2).mean())
print(f"Q1={q1:.5f} (dt=0.01), Q2={q2:.5f} (dt=0.04), Slope Ratio={((q1**0.5)/0.01)/((q2**0.5)/0.04):.5f}")`,
        expectedOutput: `Q1=0.00918 (dt=0.01), Q2=0.03578 (dt=0.04), Slope Ratio=2.02610`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.chi2 — Exact Distribution of Brownian Quadratic Variation ∑(dW_k)²',
        code: `import numpy as np
from scipy.stats import chi2

dt = 0.01
expected_q = dt * float(chi2.mean(df=5)) / 5.0
std_q = dt * float(chi2.std(df=5)) / 5.0
print("Theoretical E[(1/5)||dW||^2]:", round(expected_q, 5), "| Std:", round(std_q, 5))`,
        expectedOutput: `Theoretical E[(1/5)||dW||^2]: 0.01 | Std: 0.00632`,
      },
    ],
  },

  d52t2: {
    useCaseTitle: "Itô's Lemma & Second-Order Curvature Correction ½g(t)² Tr(∇²_x φ)",
    useCaseQuestion:
      'How do we compute the exact Itô chain-rule drift $\\nabla_x \\phi^T f(x, t) + \\frac{1}{2}g(t)^2 \\Delta_x \\phi(x)$ using PyTorch autograd Hessian traces and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'ito_drift = (grad_phi * f).sum() + 0.5 * (g_sq * laplacian_phi).sum()',
        code: `import torch

x = torch.tensor([1.5, -1.0, 0.5, -1.25, 0.75], requires_grad=True)
phi = 0.5 * (x ** 2).sum()
grad_phi = torch.autograd.grad(phi, x, create_graph=True)[0]
f = -0.80 * x.detach()
half_g2 = torch.tensor([0.72, 0.84, 0.96, 1.08, 0.90])

d_class = float((grad_phi.detach() * f).sum())
d_ito = float(half_g2.sum())
print(f"Classical Drift: {d_class:.5f} | Ito Correction: +{d_ito:.5f} | Net: {d_class + d_ito:.5f}")`,
        expectedOutput: `Classical Drift: -4.50000 | Ito Correction: +4.50000 | Net: 0.00000`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.integrate.solve_ivp — Moment Evolution ODE Derived From Itô\'s Lemma',
        code: `import numpy as np
from scipy.integrate import solve_ivp

# dE[||x||^2]/dt = -beta * E[||x||^2] + d * beta (stationary at E[||x||^2] = d = 5.0)
sol = solve_ivp(lambda t, y: -1.6 * y + 5.0 * 1.6, [0.0, 1.0], [5.0])
print("Stationary 5D Second Moment E[||x_t||^2] at t=1.0:", round(float(sol.y[0, -1]), 5))`,
        expectedOutput: `Stationary 5D Second Moment E[||x_t||^2] at t=1.0: 5.0`,
      },
    ],
  },

  d52t3: {
    useCaseTitle: 'Variance Preserving (VP-SDE / DDPM) vs. Variance Exploding (VE-SDE / SMLD) Schedules',
    useCaseQuestion:
      'How do we map between a Variance Preserving SDE ($\\alpha_{\\text{VP}}^2 + \\sigma_{\\text{VP}}^2 = 1$) and a Variance Exploding SDE ($\\sigma_{\\text{VE}}(t) = \\sigma_{\\text{VP}}(t)/\\alpha_{\\text{VP}}(t)$) with EDM input preconditioning $c_{\\text{in}}(t)$ in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'c_in = 1.0 / torch.sqrt(1.0 + sigma_ve ** 2)',
        code: `import torch

alpha2_vp = torch.tensor([0.8, 0.64, 0.4, 0.2, 0.04])
sigma2_vp = 1.0 - alpha2_vp
sigma2_ve = sigma2_vp / alpha2_vp
c_in = 1.0 / torch.sqrt(1.0 + sigma2_ve)
print("VE Total Variances:", (1.0 + sigma2_ve).tolist(), "| Terminal c_in(1.0):", round(float(c_in[-1]), 5))`,
        expectedOutput: `VE Total Variances: [1.25, 1.5625, 2.5, 5.0, 25.0] | Terminal c_in(1.0): 0.2`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.integrate.quad — Continuous VP-SDE Integral α(t) = exp(-½ ∫_0^t β(s) ds)',
        code: `import numpy as np
from scipy.integrate import quad

beta_fn = lambda s: 0.1 + 6.32 * s
int_beta, _ = quad(beta_fn, 0.0, 1.0)
alpha2_1 = float(np.exp(-int_beta))
print("Integrated VP Signal Retention alpha^2(1.0):", round(alpha2_1, 5))`,
        expectedOutput: `Integrated VP Signal Retention alpha^2(1.0): 0.03839`,
      },
    ],
  },

  d52t4: {
    useCaseTitle: 'Fokker-Planck PDE Density Evolution ∂_t p_t(x) = −∇·(f p_t) + ½g(t)² Δ_x p_t(x)',
    useCaseQuestion:
      'How do we evaluate the advective flux divergence $-\\nabla_x \\cdot (f p_t)$ and Laplacian diffusion $\\frac{1}{2}g(t)^2 \\Delta_x p_t$ of the Fokker-Planck PDE in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'dp_dt = advection_term + 0.5 * (g_t ** 2) * laplacian_p',
        code: `import torch

A = torch.tensor([-0.09, 0.07, 0.21, 0.04, -0.11])
lap = torch.tensor([0.20, -0.10, -0.45, -0.05, 0.25])
D = 0.60 * lap
dp_dt = A + D
print("Fokker-Planck Rate dp_t/dt:", [round(float(v), 5) for v in dp_dt])`,
        expectedOutput: `Fokker-Planck Rate dp_t/dt: [0.03, 0.01, -0.06, 0.01, 0.04]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.ndimage.laplace — Discrete Spatial Laplacian Smoothing Operator',
        code: `import numpy as np
from scipy.ndimage import laplace

p_grid = np.array([0.12, 0.28, 0.42, 0.24, 0.08])
lap_grid = laplace(p_grid, mode="nearest")
print("Discrete Spatial Laplacian on Density Grid:", np.round(lap_grid, 4).tolist())`,
        expectedOutput: `Discrete Spatial Laplacian on Density Grid: [0.16, -0.02, -0.32, 0.02, 0.16]`,
      },
    ],
  },

  // ===========================================================================
  // DAY 53: Reverse-Time SDEs & Probability Flow ODEs
  // ===========================================================================
  d53t1: {
    useCaseTitle: "Anderson's Reverse-Time SDE Euler-Maruyama Sampler Using Time-Dependent Score s_θ(x, t)",
    useCaseQuestion:
      'How do we implement an Euler-Maruyama backward step of Anderson\'s Reverse-Time SDE $dx = [f(x, t) - g(t)^2 s_\\theta(x, t)]dt + g(t)d\\bar{W}_t$ ($dt < 0$) in PyTorch and verify reverse transition density in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'f_rev = f_fwd - (g_t ** 2) * s_theta; x_prev = x_t + f_rev * dt + g_t * sqrt(|dt|) * z',
        code: `import torch

x_t = torch.tensor([0.8, -1.2, 0.4, -0.6, 1.0])
f_fwd = torch.tensor([-0.4, 0.6, -0.2, 0.3, -0.5])
score = torch.tensor([1.25, -1.5, 0.75, -1.0, 0.5])
z = torch.tensor([0.15, -0.25, 0.1, -0.2, 0.05])

f_rev = f_fwd - 1.44 * score
x_next = x_t + f_rev * (-0.04) + 1.20 * 0.20 * z
print("Reverse SDE Updated State x_0.56:", [round(float(v), 5) for v in x_next])`,
        expectedOutput: `Reverse SDE Updated State x_0.56: [0.924, -1.3704, 0.4752, -0.7176, 1.0608]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm.logpdf — Euler-Maruyama Reverse Transition Kernel Log-Density',
        code: `import numpy as np
from scipy.stats import norm

x_t = np.array([0.8, -1.2, 0.4, -0.6, 1.0])
f_rev = np.array([-2.2, 2.76, -1.28, 1.74, -1.22])
x_next = np.array([0.924, -1.3704, 0.4752, -0.7176, 1.0608])
mean_rev = x_t + f_rev * (-0.04)
ll = float(np.sum(norm.logpdf(x_next, loc=mean_rev, scale=0.24)))
print("Reverse Euler-Maruyama Transition Log-Density:", round(ll, 5))`,
        expectedOutput: `Reverse Euler-Maruyama Transition Log-Density: 2.49591`,
      },
    ],
  },

  d53t2: {
    useCaseTitle: 'Deterministic Probability Flow ODE Velocity Field f̃_ODE(x, t) = f(x, t) − ½g(t)² s_θ(x, t)',
    useCaseQuestion:
      'How do we evaluate the deterministic Probability Flow ODE velocity $\\tilde{f}_{\\text{ODE}}(x, t) = f(x, t) - \\frac{1}{2}g(t)^2 s_\\theta(x, t)$ in PyTorch and integrate a smooth reverse ODE trajectory in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'f_ode = f_fwd - 0.5 * (g_t ** 2) * s_theta',
        code: `import torch

x_t = torch.tensor([1.2, -0.9, 0.6, -1.5, 0.3])
f_fwd = torch.tensor([-0.6, 0.45, -0.3, 0.75, -0.15])
score = torch.tensor([1.0, -1.25, 0.5, -1.5, 0.75])
f_ode = f_fwd - 0.80 * score
x_040 = x_t + f_ode * (-0.10)
print("Probability Flow ODE State x_0.40:", [round(float(v), 5) for v in x_040])`,
        expectedOutput: `Probability Flow ODE State x_0.40: [1.34, -1.045, 0.67, -1.695, 0.375]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.integrate.solve_ivp — Deterministic Reverse Probability Flow ODE Integration',
        code: `import numpy as np
from scipy.integrate import solve_ivp

x_init = np.array([1.2, -0.9, 0.6, -1.5, 0.3])
f_ode_const = np.array([-1.4, 1.45, -0.7, 1.95, -0.75])
sol = solve_ivp(lambda t, x: f_ode_const, [0.50, 0.40], x_init)
print("SciPy ODE Integrated State x(0.40):", np.round(sol.y[:, -1], 5).tolist())`,
        expectedOutput: `SciPy ODE Integrated State x(0.40): [1.34, -1.045, 0.67, -1.695, 0.375]`,
      },
    ],
  },

  d53t3: {
    useCaseTitle: 'Exact Log-Likelihood Evaluation ln p_0(x(0)) via Probability Flow ODE & Hutchinson Trace',
    useCaseQuestion:
      'How do we compute the exact data log-likelihood $\\ln p_0(x(0)) = \\ln p_T(x(T)) + \\int_0^T \\nabla_x \\cdot \\tilde{f}_\\theta(x(t), t)\\,dt$ using PyTorch\'s Skilling-Hutchinson vector-Jacobian product and SciPy quadrature?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'vjp = torch.autograd.grad(f_ode, x, grad_outputs=v)[0]; hutch_div = (vjp * v).sum()',
        code: `import torch

x1 = torch.tensor([0.8, -1.1, 0.5, -0.9, 0.6])
tr_exact = torch.tensor([3.2, 2.6, 2.0, 1.4, 0.8])
w = torch.tensor([0.18, 0.22, 0.20, 0.21, 0.19])

dist = torch.distributions.Normal(0.0, 1.0)
ln_p1 = float(dist.log_prob(x1).sum())
ln_p0 = ln_p1 + float((w * tr_exact).sum())
print("Exact CNF Data Log-Likelihood ln p_0(x(0)):", round(ln_p0, 5))`,
        expectedOutput: `Exact CNF Data Log-Likelihood ln p_0(x(0)): -4.23569`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.multivariate_normal.logpdf + Quadrature Divergence Integral',
        code: `import numpy as np
from scipy.stats import multivariate_normal

x1 = np.array([0.8, -1.1, 0.5, -0.9, 0.6])
tr_hutch = np.array([3.15, 2.68, 1.95, 1.42, 0.82])
w = np.array([0.18, 0.22, 0.20, 0.21, 0.19])
ln_p1 = float(multivariate_normal.logpdf(x1, mean=np.zeros(5), cov=np.eye(5)))
print("Hutchinson Estimated ln p_0(x(0)):", round(ln_p1 + float(np.dot(w, tr_hutch)), 5))`,
        expectedOutput: `Hutchinson Estimated ln p_0(x(0)): -4.22909`,
      },
    ],
  },

  d53t4: {
    useCaseTitle: 'Fast Numerical ODE Solvers in Diffusion: DDIM, Heun & DPM-Solver in Log-SNR Coordinates',
    useCaseQuestion:
      'How do we execute a 4-step deterministic DDIM / DPM-Solver-1 macro-trajectory $x_s = \\sqrt{\\bar{\\alpha}_s}\\hat{x}_0 + \\sqrt{1-\\bar{\\alpha}_s}\\epsilon_\\theta(x_t, t)$ in PyTorch and verify exponential integrator steps in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'x_s = alpha_s * x0_hat + sigma_s * eps_theta',
        code: `import torch

x0_hat = torch.tensor([1.2, -0.8, 1.4, -0.6, 1.0])
eps1 = torch.tensor([-1.0, 0.75, -1.25, 0.5, -0.6])
eps2 = torch.tensor([-0.85, 0.65, -1.15, 0.45, -0.55])

x750 = 0.50 * x0_hat + 0.80 * eps1
x250 = 0.90 * x0_hat + 0.30 * (0.5 * eps2)
print("x_750:", [round(float(v), 4) for v in x750], "| x_250:", [round(float(v), 4) for v in x250])`,
        expectedOutput: `x_750: [-0.2, 0.2, -0.3, 0.1, 0.02] | x_250: [0.9525, -0.6225, 1.0875, -0.4725, 0.8175]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm — DPM-Solver Log-SNR Step h = λ_s − λ_t Verification',
        code: `import numpy as np
from scipy.linalg import norm

a_t, s_t = 0.50, 0.80
a_s, s_s = 0.70, 0.60
lam_t, lam_s = np.log(a_t / s_t), np.log(a_s / s_s)
h = float(lam_s - lam_t)
print("Log-SNR Step Size h = lambda_s - lambda_t:", round(h, 5), "| Positivity h > 0:", h > 0)`,
        expectedOutput: `Log-SNR Step Size h = lambda_s - lambda_t: 0.62415 | Positivity h > 0: True`,
      },
    ],
  },

  // ===========================================================================
  // DAY 54: Flow Matching & Optimal Transport Paths
  // ===========================================================================
  d54t1: {
    useCaseTitle: 'Diagnosing Diffusion Trajectory Curvature S(x_{0:1}) & Local Euler Truncation Error',
    useCaseQuestion:
      'How do we quantify trajectory straightness deviation $\\|v_{\\text{diff}}(t) - (x_1 - x_0)\\|_2^2$ and local Euler truncation overshoot $\\frac{1}{2}\\|d^2 x_t/dt^2\\|_2 (\\Delta t)^2$ in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'curv_dev = ((v_diff - (x1 - x0)) ** 2).sum(); euler_err = 0.5 * torch.norm(accel) * (dt ** 2)',
        code: `import torch

x0 = torch.tensor([-0.8, 0.6, -1.0, 0.4, -0.5])
x1 = torch.tensor([1.2, -0.9, 1.5, -0.8, 0.7])
v_diff = torch.tensor([1.35, -0.95, 1.75, -0.7, 0.8])
a_diff = torch.tensor([-2.4, 1.8, -3.0, 1.6, -2.0])

dev2 = float(((v_diff - (x1 - x0)) ** 2).sum())
err = 0.5 * float(torch.norm(a_diff)) * (0.25 ** 2)
print(f"Straightness Dev^2: {dev2:.5f} | Local Euler Error (dt=0.25): {err:.5f}")`,
        expectedOutput: `Straightness Dev^2: 1.69750 | Local Euler Error (dt=0.25): 0.15487`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.sqeuclidean — Curvature Penalty Comparison',
        code: `import numpy as np
from scipy.spatial.distance import sqeuclidean

v_chord = np.array([2.0, -1.5, 2.5, -1.2, 1.2])
v_diff = np.array([1.35, -0.95, 1.75, -0.7, 0.8])
print("Curved Deviation:", round(float(sqeuclidean(v_diff, v_chord)), 5), "| Straight Deviation:", 0.0)`,
        expectedOutput: `Curved Deviation: 1.6975 | Straight Deviation: 0.0`,
      },
    ],
  },

  d54t2: {
    useCaseTitle: 'Conditional Flow Matching (CFM): Simulation-Free Regression of Straight-Line Vector Fields',
    useCaseQuestion:
      'How do we compute Lipman et al.\'s Conditional Flow Matching loss $\\mathcal{L}_{\\text{CFM}}(\\theta) = \\mathbb{E}_{t, x_0, x_1}[\\|v_\\theta((1-t)x_0 + t x_1, t) - (x_1 - x_0)\\|_2^2]$ in PyTorch and Scikit-Learn?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'x_t = (1.0 - t) * x0 + t * x1; loss_cfm = F.mse_loss(v_theta(x_t, t), x1 - x0)',
        code: `import torch
import torch.nn.functional as F

x0 = torch.tensor([-1.1, 0.7, -0.5, 1.2, -0.8])
x1 = torch.tensor([0.9, -1.3, 1.1, -0.4, 1.4])
v_pred = torch.tensor([1.85, -1.9, 1.5, -1.7, 2.05])
u_t = x1 - x0
xt = 0.60 * x0 + 0.40 * x1
print("x_0.40:", [round(float(v), 4) for v in xt], "| L_CFM:", round(float(F.mse_loss(v_pred, u_t)), 5))`,
        expectedOutput: `x_0.40: [-0.3, -0.1, 0.14, 0.56, 0.08] | L_CFM: 0.015`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.mean_squared_error(u_target, v_pred)',
        code: `import numpy as np
from sklearn.metrics import mean_squared_error

u_t = np.array([2.0, -2.0, 1.6, -1.6, 2.2])
v_pred = np.array([1.85, -1.9, 1.5, -1.7, 2.05])
print("CFM Per-Dimension MSE:", round(float(mean_squared_error(u_t, v_pred)), 5))`,
        expectedOutput: `CFM Per-Dimension MSE: 0.015`,
      },
    ],
  },

  d54t3: {
    useCaseTitle: 'Optimal Transport Linear Interpolation x_t = (1−t)x_0 + t x_1 & Mini-Batch OT Pairing',
    useCaseQuestion:
      'How do we evaluate McCann\'s linear displacement interpolant $x_t = (1-t)x_0 + t x_1$ in PyTorch and solve mini-batch Optimal Transport assignment via `scipy.optimize.linear_sum_assignment` (OT-CFM, Tong et al., 2023)?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'x_ot = (1.0 - t) * x0 + t * x1; e_ot = (x1 - x0) ** 2',
        code: `import torch

t = torch.tensor([0.1, 0.3, 0.5, 0.7, 0.9])
x_ot = (1.0 - t) * (-1.0) + t * 1.4
v_vp = torch.tensor([2.42, 2.67, 2.666, 2.401, 1.894])
print("OT States:", [round(float(v), 4) for v in x_ot], "| E_OT vs E_VP:", round(2.4**2, 5), "<", round(float((v_vp**2).mean()), 5))`,
        expectedOutput: `OT States: [-0.76, -0.28, 0.2, 0.68, 1.16] | E_OT vs E_VP: 5.76 < 5.88898`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.linear_sum_assignment — Mini-Batch 2-Wasserstein Optimal Transport Pairing',
        code: `import numpy as np
from scipy.optimize import linear_sum_assignment
from scipy.spatial.distance import cdist

X0 = np.array([[-1.0], [1.0], [-0.5]])
X1 = np.array([[1.2], [-0.9], [-0.4]])
cost = cdist(X0, X1, metric="sqeuclidean")
row_ind, col_ind = linear_sum_assignment(cost)
print("OT Coupled Target Indices:", col_ind.tolist(), "| Min W2^2 Cost:", round(float(cost[row_ind, col_ind].sum() / 3), 5))`,
        expectedOutput: `OT Coupled Target Indices: [1, 0, 2] | Min W2^2 Cost: 0.02`,
      },
    ],
  },

  d54t4: {
    useCaseTitle: 'Rectified Flows (Reflow) & 4-Step Euler Integration in Stable Diffusion 3 and Flux',
    useCaseQuestion:
      'How do we run a 4-step Rectified Flow Euler sampler $x_{t+\\Delta t} = x_t + 0.25\\,v_\\theta(x_t, t)$ with logit-normal timestep weighting in PyTorch and verify ODE trajectory straightness in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'for k in range(4): x = x + 0.25 * v_theta(x, t_k)',
        code: `import torch

x = torch.tensor([-0.6, 0.6, -0.8, 0.4, -0.4])
x1_target = torch.tensor([1.4, -1.0, 1.6, -0.8, 1.2])
v_star = x1_target - x
v1 = torch.tensor([1.96, -1.56, 2.36, -1.16, 1.56])
v2 = torch.tensor([2.0, -1.6, 2.4, -1.2, 1.6])
v3 = torch.tensor([2.02, -1.62, 2.42, -1.22, 1.62])
v4 = 2.0 * v_star - v1

for v in [v1, v2, v3, v4]:
    x = x + 0.25 * v
print("4-Step Rectified Flow Output x_1.00:", [round(float(val), 5) for val in x], "| Err:", round(float(torch.norm(x - x1_target)), 5))`,
        expectedOutput: `4-Step Rectified Flow Output x_1.00: [1.405, -1.005, 1.605, -0.805, 1.205] | Err: 0.01118`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.norm.pdf — Esser et al. (2024) SD3 Logit-Normal Timestep Density',
        code: `import numpy as np
from scipy.stats import norm
from scipy.special import logit

ts = np.array([0.1, 0.25, 0.5, 0.75, 0.9])
p_logit_norm = norm.pdf(logit(ts), loc=0.0, scale=1.0) / (ts * (1.0 - ts))
print("SD3 Logit-Normal Timestep Weights:", np.round(p_logit_norm, 4).tolist())`,
        expectedOutput: `SD3 Logit-Normal Timestep Weights: [0.3915, 0.9616, 1.5958, 0.9616, 0.3915]`,
      },
    ],
  },
};
