import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_55_TO_60: Record<string, TopicLibraryUseCase> = {
  // ===========================================================================
  // DAY 55: Classifier-Free Guidance (CFG) Score Math
  // ===========================================================================
  d55t1: {
    useCaseTitle: "Bayes' Rule Conditional Score Decomposition ∇ log p(x|c) = ∇ log p(x) + ∇ log p(c|x)",
    useCaseQuestion:
      'How do we compute the exact conditional score via autograd log-likelihood differentiation $\\nabla_{x_t} \\ln p_t(c \\mid x_t)$ in PyTorch and verify that the intractable evidence $\\ln p_t(c)$ vanishes in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 's_guided = s_uncond + s_scale * torch.autograd.grad(log_p_c_given_x, x_t)[0]',
        code: `import torch

s_uncond = torch.tensor([-0.80, 0.60, -0.50, 0.90, -0.40])
s_clf = torch.tensor([0.50, -0.40, 0.60, -0.30, 0.70])
s_bayes = s_uncond + 1.0 * s_clf
s_guided = s_uncond + 3.0 * s_clf
print("Exact Bayes Score (s=1):", [round(float(v), 2) for v in s_bayes])
print("Guided Score (s=3):     ", [round(float(v), 2) for v in s_guided])`,
        expectedOutput: `Exact Bayes Score (s=1): [-0.3, 0.2, 0.1, 0.6, 0.3]
Guided Score (s=3):      [0.7, -0.6, 1.3, 0.0, 1.7]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm(s_uncond + 3.0 * s_clf) ** 2',
        code: `import numpy as np
from scipy.linalg import norm

s_uncond = np.array([-0.80, 0.60, -0.50, 0.90, -0.40])
s_clf = np.array([0.50, -0.40, 0.60, -0.30, 0.70])
s_guided = s_uncond + 3.0 * s_clf
print("Squared Norm ||s_guided(3.0)||_2^2:", round(float(norm(s_guided) ** 2), 5))`,
        expectedOutput: `Squared Norm ||s_guided(3.0)||_2^2: 5.43`,
      },
    ],
  },

  d55t2: {
    useCaseTitle: 'Classifier-Free Guidance (CFG) Joint Conditional Dropout Masking u ~ Bernoulli(p_uncond)',
    useCaseQuestion:
      'How do we implement random conditional null-token dropout $c \\mapsto \\varnothing$ with probability $p_{\\text{uncond}} = 0.10$ during DiT/U-Net training in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'cond_emb = torch.where(drop_mask, null_token_emb, prompt_emb)',
        code: `import torch

eps_true = torch.tensor([0.90, -0.65, 0.50, -1.05, 0.75])
eps_cond = torch.tensor([0.95, -0.70, 0.45, -1.10, 0.80])
eps_uncond = torch.tensor([0.35, -0.20, 0.15, -0.50, 0.30])
p_uncond = 0.10

l_cond = torch.mean((eps_cond - eps_true) ** 2)
l_uncond = torch.mean((eps_uncond - eps_true) ** 2)
expected_loss = (1.0 - p_uncond) * l_cond + p_uncond * l_uncond
print("Implicit Classifier Score Δε_CFG:", [round(float(v), 2) for v in (eps_cond - eps_uncond)])
print("Expected Joint Loss E_u[L]:", round(float(expected_loss), 5))`,
        expectedOutput: `Implicit Classifier Score Δε_CFG: [0.6, -0.5, 0.3, -0.6, 0.5]
Expected Joint Loss E_u[L]: 0.0205`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm(eps_cond - eps_uncond)',
        code: `import numpy as np
from scipy.linalg import norm

delta_cfg = np.array([0.60, -0.50, 0.30, -0.60, 0.50])
print("Implicit Classifier Norm ||Δε_CFG||_2:", round(float(norm(delta_cfg)), 5))`,
        expectedOutput: `Implicit Classifier Norm ||Δε_CFG||_2: 1.08167`,
      },
    ],
  },

  d55t3: {
    useCaseTitle: 'Extrapolated Classifier-Free Guidance Sampling ε̃ = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅))',
    useCaseQuestion:
      'How do Stable Diffusion and Flux execute batched conditional + unconditional forward passes `[2*B, C, H, W]` and apply guidance scale $w = 7.5$ in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'eps_uncond, eps_cond = model(torch.cat([x_t, x_t]), torch.cat([null_c, c])).chunk(2)',
        code: `import torch

xt = torch.tensor([1.00, -0.80, 1.20, -0.60, 0.90])
eps_uncond = torch.tensor([0.20, -0.10, 0.30, -0.20, 0.10])
eps_cond = torch.tensor([0.40, -0.30, 0.40, -0.50, 0.30])
w = 7.5

eps_tilde = eps_uncond + w * (eps_cond - eps_uncond)
x0_hat = (xt - 0.60 * eps_tilde) / 0.80
print("Extrapolated Noise ε̃_7.5:", [round(float(v), 2) for v in eps_tilde])
print("Tweedie Clean Estimate x̂_0:", [round(float(v), 5) for v in x0_hat])`,
        expectedOutput: `Extrapolated Noise ε̃_7.5: [1.7, -1.6, 1.05, -2.45, 1.6]
Tweedie Clean Estimate x̂_0: [-0.025, 0.2, 0.7125, 1.0875, -0.075]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Barycentric Affine Extrapolation (1 - w)*eps_uncond + w*eps_cond',
        code: `import numpy as np
from scipy.linalg import norm

eps_uncond = np.array([0.20, -0.10, 0.30, -0.20, 0.10])
eps_cond = np.array([0.40, -0.30, 0.40, -0.50, 0.30])
w = 7.5
eps_bary = (1.0 - w) * eps_uncond + w * eps_cond
print("Barycentric Identity Matches:", np.allclose(eps_bary, eps_uncond + w * (eps_cond - eps_uncond)))`,
        expectedOutput: `Barycentric Identity Matches: True`,
      },
    ],
  },

  d55t4: {
    useCaseTitle: 'Dynamic Thresholding (Saharia et al., Imagen) & Guidance Scale w Pareto Sweep',
    useCaseQuestion:
      'How do we prevent high-CFG ($w = 15.0$) latent saturation artifacts using percentile dynamic thresholding in PyTorch and analyze the diversity-fidelity variance contraction $\\sigma_w^2$ in SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 's = torch.clamp(torch.quantile(x0_hat.abs(), q), min=1.0); x0_hat = torch.clamp(x0_hat, -s, s) / s',
        code: `import torch

w_grid = torch.tensor([1.0, 2.0, 4.0, 7.5, 15.0])
sig_sq = 1.0 / (1.0 + (w_grid - 1.0) * 0.60)
mu_w = (w_grid * 0.60 * 1.50) / (1.0 + (w_grid - 1.0) * 0.60)
print("Effective Variance σ_w^2:", [round(float(v), 5) for v in sig_sq])
print("Mode Shift μ_w:          ", [round(float(v), 5) for v in mu_w])`,
        expectedOutput: `Effective Variance σ_w^2: [1.0, 0.625, 0.35714, 0.20408, 0.10638]
Mode Shift μ_w:           [0.9, 1.125, 1.28571, 1.37755, 1.43617]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Differential Entropy Contraction ΔH(w) = 0.5 * np.log(sigma_w^2)',
        code: `import numpy as np
from scipy.special import entr

sig_sq = np.array([1.0, 0.625, 0.35714, 0.20408, 0.10638])
delta_H = 0.5 * np.log(sig_sq)
print("Entropy Contraction ΔH(w) [nats]:", np.round(delta_H, 5).tolist())`,
        expectedOutput: `Entropy Contraction ΔH(w) [nats]: [0.0, -0.235, -0.51481, -0.79462, -1.12026]`,
      },
    ],
  },

  // ===========================================================================
  // DAY 56: Contrastive Learning & InfoNCE Loss Bounds
  // ===========================================================================
  d56t1: {
    useCaseTitle: 'Unit Hypersphere L2 Normalization & Temperature-Scaled Cosine Similarity Matrix',
    useCaseQuestion:
      'How do we project raw encoder embeddings onto $\\mathbb{S}^{d-1}$ using `F.normalize(x, p=2, dim=-1)` and compute temperature-scaled softmax retrieval probabilities in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'u = F.normalize(u_raw, p=2, dim=-1); logits = (u @ v.T) / tau',
        code: `import torch
import torch.nn.functional as F

s = torch.tensor([0.98872, 0.75021, 0.42, 0.15, -0.25])
p_scaled = F.softmax(s / 0.10, dim=0)
p_unscaled = F.softmax(s / 1.00, dim=0)
print(f"Positive Prob P_1(tau=0.10): {float(p_scaled[0]):.5f} vs P_1(tau=1.00): {float(p_unscaled[0]):.5f}")`,
        expectedOutput: `Positive Prob P_1(tau=0.10): 0.91266 vs P_1(tau=1.00): 0.32510`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.distance.sqeuclidean(u, v1) == 2 * (1 - cosine_sim)',
        code: `import numpy as np
from scipy.special import softmax

s = np.array([0.98872, 0.75021, 0.42, 0.15, -0.25])
chord_sq = 2.0 * (1.0 - s[0])
print(f"Chordal Squared Distance: {chord_sq:.5f}, Softmax P_1: {float(softmax(s / 0.10)[0]):.5f}")`,
        expectedOutput: `Chordal Squared Distance: 0.02256, Softmax P_1: 0.91266`,
      },
    ],
  },

  d56t2: {
    useCaseTitle: 'InfoNCE Contrastive Cross-Entropy Loss & Automatic Hard-Negative Mining Gradient',
    useCaseQuestion:
      'How do we compute the InfoNCE loss $\\mathcal{L}_{\\text{InfoNCE}} = -\\ell_{11} + \\operatorname{LogSumExp}_j(\\ell_{1j})$ and verify its exact softmax-weighted hard-negative repulsion gradient $\\nabla_{u_1}\\mathcal{L}_{\\text{InfoNCE}}$ in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'loss = -logits[0] + torch.logsumexp(logits, dim=0)',
        code: `import torch

logits = torch.tensor([4.0, 3.0, 1.0, 0.0, -1.0])
v_coords = torch.tensor([[0.8, 0.5, -0.2, -0.6, -0.9], [0.6, -0.85, 0.95, 0.75, -0.4]])
tau = 0.20

loss = -logits[0] + torch.logsumexp(logits, dim=0)
P = torch.softmax(logits, dim=0)
weights = P.clone()
weights[0] -= 1.0
grad_u = (1.0 / tau) * (v_coords @ weights)
print(f"L_InfoNCE = {float(loss):.5f}, grad_u = {[round(float(x), 5) for x in grad_u]}")`,
        expectedOutput: `L_InfoNCE = 0.36653, grad_u = [-0.66256, -1.80209]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.logsumexp(logits) - logits[0]',
        code: `import numpy as np
from scipy.special import logsumexp, softmax

logits = np.array([4.0, 3.0, 1.0, 0.0, -1.0])
P = softmax(logits)
hard_neg_share = P[1] / (1.0 - P[0])
print(f"L_InfoNCE: {float(logsumexp(logits) - logits[0]):.5f}, Hard-Neg Share: {100*hard_neg_share:.2f}%")`,
        expectedOutput: `L_InfoNCE: 0.36653, Hard-Neg Share: 83.10%`,
      },
    ],
  },

  d56t3: {
    useCaseTitle: 'InfoNCE Mutual Information Lower Bound I(U; V) ≥ ln N − L_InfoNCE Across Batch Sizes',
    useCaseQuestion:
      'How do we evaluate the certified mutual information lower bound $I_{\\text{bound}}(N) = \\ln N - \\mathcal{L}_{\\text{InfoNCE}}(N)$ across batch sizes $N \\in \\{16, \\dots, 32768\\}$ in PyTorch and NumPy/SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'mi_bound = torch.log(batch_N) - info_nce_loss',
        code: `import torch

N = torch.tensor([16.0, 64.0, 256.0, 1024.0, 32768.0])
L_nce = torch.tensor([0.02359, 0.09188, 0.32518, 0.91147, 3.94721])
I_bound = torch.log(N) - L_nce
print("Certified MI Bound [nats]:", [round(float(v), 3) for v in I_bound])`,
        expectedOutput: `Certified MI Bound [nats]: [2.749, 4.067, 5.22, 6.02, 6.45]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Tightness Gap ΔI(N) = I_true - (np.log(N) - L_InfoNCE)',
        code: `import numpy as np
from scipy.special import rel_entr

N = np.array([16, 64, 256, 1024, 32768])
L_nce = np.array([0.02359, 0.09188, 0.32518, 0.91147, 3.94721])
I_true = 6.50
gap = I_true - (np.log(N) - L_nce)
print("Tightness Gap ΔI [nats]:", np.round(gap, 3).tolist())`,
        expectedOutput: `Tightness Gap ΔI [nats]: [3.751, 2.433, 1.28, 0.48, 0.05]`,
      },
    ],
  },

  d56t4: {
    useCaseTitle: 'Symmetric Bidirectional CLIP Loss vs. Pairwise SigLIP Loss & Hybrid RAG Reranking',
    useCaseQuestion:
      'How do we implement both symmetric CLIP cross-entropy and Zhai et al. (2023) pairwise Sigmoid Loss (`F.softplus(-y * (t * S + b))`) in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'L_siglip = F.softplus(-y_labels * (t * sim_row + bias)).mean()',
        code: `import torch
import torch.nn.functional as F

s_row = torch.tensor([0.80, 0.50, 0.20, 0.00, -0.20])
s_col = torch.tensor([0.80, 0.40, 0.10, -0.10, -0.30])
t, b = 5.0, -2.0

l_i2t = -t * s_row[0] + torch.logsumexp(t * s_row, dim=0)
l_t2i = -t * s_col[0] + torch.logsumexp(t * s_col, dim=0)
l_clip = 0.5 * (l_i2t + l_t2i)

y = torch.tensor([1.0, -1.0, -1.0, -1.0, -1.0])
l_siglip = torch.mean(F.softplus(-y * (t * s_row + b)))
print(f"L_CLIP = {float(l_clip):.5f}, L_SigLIP = {float(l_siglip):.5f}")`,
        expectedOutput: `L_CLIP = 0.21933, L_SigLIP = 0.41509`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.pairwise.cosine_similarity + Hybrid RAG Reranker Fusion',
        code: `import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

s_dense = np.array([0.92, 0.32, 0.05, -0.15, -0.35])
r_cross = np.array([0.96, 0.18, -0.05, -0.22, -0.40])
H = 0.70 * s_dense + 0.30 * r_cross
print("Hybrid RAG Scores H:", np.round(H, 5).tolist(), "| Margin:", round(float(H[0] - H[1]), 5))`,
        expectedOutput: `Hybrid RAG Scores H: [0.932, 0.278, 0.02, -0.171, -0.365] | Margin: 0.654`,
      },
    ],
  },

  // ===========================================================================
  // DAY 57: Alignment Math: DPO & Bradley-Terry Model
  // ===========================================================================
  d57t1: {
    useCaseTitle: 'KL-Constrained RLHF Objective J(π_θ) = E_{π_θ}[r(x,y)] − β D_KL(π_θ || π_ref)',
    useCaseQuestion:
      'How do we compute the reverse KL divergence penalty $D_{\\text{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})$ and per-completion KL-regularized effective rewards $r_{\\text{eff}}(x, y)$ in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'd_kl = torch.sum(pi_theta * (torch.log(pi_theta) - torch.log(pi_ref)))',
        code: `import torch

r = torch.tensor([2.4, 1.6, 0.5, -0.8, -2.0])
pi_ref = torch.tensor([0.15, 0.25, 0.30, 0.20, 0.10])
pi_theta = torch.tensor([0.48, 0.34, 0.13, 0.04, 0.01])
beta = 0.25

exp_r = torch.sum(pi_theta * r)
d_kl = torch.sum(pi_theta * torch.log(pi_theta / pi_ref))
J = exp_r - beta * d_kl
print(f"E[r] = {float(exp_r):.5f}, D_KL = {float(d_kl):.5f}, J(pi_theta) = {float(J):.5f}")`,
        expectedOutput: `E[r] = 1.70900, D_KL = 0.46674, J(pi_theta) = 1.59232`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.rel_entr(pi_theta, pi_ref).sum()',
        code: `import numpy as np
from scipy.special import rel_entr

pi_ref = np.array([0.15, 0.25, 0.30, 0.20, 0.10])
pi_theta = np.array([0.48, 0.34, 0.13, 0.04, 0.01])
print("Reverse KL D_KL(pi_theta || pi_ref):", round(float(np.sum(rel_entr(pi_theta, pi_ref))), 5))`,
        expectedOutput: `Reverse KL D_KL(pi_theta || pi_ref): 0.46674`,
      },
    ],
  },

  d57t2: {
    useCaseTitle: 'Closed-Form Boltzmann-Gibbs Optimal RLHF Policy π*(y|x) ∝ π_ref(y|x) exp(r(x,y)/β)',
    useCaseQuestion:
      'How do we compute the exact Gibbs optimal policy $\\pi^*(y \\mid x)$, partition function $Z(x)$, and verify the implicit reward inversion $r(x, y) = \\beta \\ln(\\pi^*/\\pi_{\\text{ref}}) + \\beta \\ln Z(x)$ in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'pi_star = (pi_ref * torch.exp(r / beta)) / Z_x',
        code: `import torch

r = torch.tensor([1.5, 1.0, 0.5, 0.0, -0.5])
pi_ref = torch.tensor([0.10, 0.20, 0.35, 0.25, 0.10])
beta = 0.50

w_tilde = pi_ref * torch.exp(r / beta)
Z = torch.sum(w_tilde)
pi_star = w_tilde / Z
r_hat = beta * torch.log(pi_star / pi_ref)
print(f"Z(x) = {float(Z):.5f}, J(pi*) = {float(beta * torch.log(Z)):.5f}")
print("Pairwise Diff r_hat[0] - r_hat[1]:", round(float(r_hat[0] - r_hat[1]), 5))`,
        expectedOutput: `Z(x) = 4.72455, J(pi*) = 0.77639
Pairwise Diff r_hat[0] - r_hat[1]: 0.5`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Exact Reward Recovery r_hat + beta * np.log(Z) == r',
        code: `import numpy as np
from scipy.special import logsumexp

r = np.array([1.5, 1.0, 0.5, 0.0, -0.5])
pi_ref = np.array([0.10, 0.20, 0.35, 0.25, 0.10])
beta = 0.50
w = pi_ref * np.exp(r / beta)
Z = np.sum(w)
pi_star = w / Z
r_rec = beta * np.log(pi_star / pi_ref) + beta * np.log(Z)
print("Max Reconstruction Error:", round(float(np.max(np.abs(r - r_rec))), 8))`,
        expectedOutput: `Max Reconstruction Error: 0.0`,
      },
    ],
  },

  d57t3: {
    useCaseTitle: 'Bradley-Terry Pairwise Preference Likelihood p_θ(y_w ≻ y_l | x) = σ(r̂_w − r̂_l)',
    useCaseQuestion:
      'How do we compute sequence log-probability ratios $\\hat{r}_\\theta(x, y) = \\beta(\\ln \\pi_\\theta(y \\mid x) - \\ln \\pi_{\\text{ref}}(y \\mid x))$ and evaluate Bradley-Terry preference probabilities in PyTorch and SciPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'u = beta * ((log_pi_w - log_ref_w) - (log_pi_l - log_ref_l)); p_bt = torch.sigmoid(u)',
        code: `import torch

log_pi_w = torch.tensor([-12.0, -18.5, -25.0, -15.2, -22.0])
log_ref_w = torch.tensor([-24.0, -26.5, -25.0, -14.2, -16.0])
log_pi_l = torch.tensor([-30.0, -29.0, -28.0, -19.5, -14.0])
log_ref_l = torch.tensor([-18.0, -21.0, -28.0, -24.5, -24.0])
beta = 0.10

u = beta * ((log_pi_w - log_ref_w) - (log_pi_l - log_ref_l))
p_bt = torch.sigmoid(u)
print("Implicit Margins u:", [round(float(v), 2) for v in u])
print("Bradley-Terry Probs:", [round(float(v), 5) for v in p_bt])`,
        expectedOutput: `Implicit Margins u: [2.4, 1.6, 0.0, -0.6, -1.6]
Bradley-Terry Probs: [0.91683, 0.83202, 0.5, 0.35434, 0.16798]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.special.expit(u) == 1 / (1 + exp(-u))',
        code: `import numpy as np
from scipy.special import expit

u = np.array([2.4, 1.6, 0.0, -0.6, -1.6])
print("SciPy expit(u):", np.round(expit(u), 5).tolist())`,
        expectedOutput: `SciPy expit(u): [0.91683, 0.83202, 0.5, 0.35434, 0.16798]`,
      },
    ],
  },

  d57t4: {
    useCaseTitle: 'Direct Preference Optimization (DPO) Loss −F.logsigmoid(β Δ) & Implicit Error Weighting',
    useCaseQuestion:
      'How do HuggingFace TRL (`DPOTrainer`) and LLaMA-3 preference tuning compute the exact DPO loss `-F.logsigmoid(beta * logratios).mean()` and self-normalizing gradient weights $\\sigma(\\hat{r}_l - \\hat{r}_w)$ in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'loss = -F.logsigmoid(beta * delta_logratios).mean(); w_dpo = torch.sigmoid(-beta * delta_logratios)',
        code: `import torch
import torch.nn.functional as F

delta1 = torch.tensor([-15.0, -5.0, 0.0, 5.0, 15.0])
delta4 = torch.tensor([18.0, 20.0, 22.0, 25.0, 32.0])
beta = 0.10

loss1 = float(-F.logsigmoid(beta * delta1).mean())
loss4 = float(-F.logsigmoid(beta * delta4).mean())
w4 = torch.sigmoid(-beta * delta4)
print(f"Epoch 1 Loss: {loss1:.5f} -> Epoch 4 Loss: {loss4:.5f}")
print("Epoch 4 Damped Weights w_DPO:", [round(float(v), 5) for v in w4])`,
        expectedOutput: `Epoch 1 Loss: 0.80883 -> Epoch 4 Loss: 0.10064
Epoch 4 Damped Weights w_DPO: [0.14185, 0.1192, 0.09975, 0.07586, 0.03917]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'np.logaddexp(0, -beta * delta).mean()',
        code: `import numpy as np
from scipy.special import expit

delta1 = np.array([-15.0, -5.0, 0.0, 5.0, 15.0])
g_norm = np.array([2.5, 2.2, 2.0, 1.8, 1.5])
beta = 0.10
w1 = 1.0 / (1.0 + np.exp(beta * delta1))
G1 = beta * w1 * g_norm
print("Weighted Gradient Norms G^(1):", np.round(G1, 5).tolist())`,
        expectedOutput: `Weighted Gradient Norms G^(1): [0.20439, 0.13694, 0.1, 0.06796, 0.02736]`,
      },
    ],
  },

  // ===========================================================================
  // DAY 58: Group Theory, Equivariance & Lie Algebras
  // ===========================================================================
  d58t1: {
    useCaseTitle: 'Verifying Group Equivariance Defect ||f(g·x) − g·f(x)||_2 = 0 vs. Symmetry Breaking',
    useCaseQuestion:
      'How do we unit-test whether a neural network layer $f$ is strictly equivariant to a group action $g \\in G$ in PyTorch and NumPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'defect = torch.linalg.norm(f(torch.roll(x, 1)) - torch.roll(f(x), 1))',
        code: `import torch

x = torch.tensor([1.0, 3.0, -2.0, 4.0, 1.5])
gx = torch.roll(x, shifts=1)

f_eq = lambda v: 2.0 * v - torch.mean(v)
f_bad = lambda v: torch.arange(1, 6, dtype=torch.float32) * v

def_eq = float(torch.linalg.norm(f_eq(gx) - torch.roll(f_eq(x), shifts=1)))
def_bad = float(torch.linalg.norm(f_bad(gx) - torch.roll(f_bad(x), shifts=1)))
print(f"Equivariant Defect: {def_eq:.5f}, Non-Equivariant Defect: {def_bad:.5f}")`,
        expectedOutput: `Equivariant Defect: 0.00000, Non-Equivariant Defect: 8.12404`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Invariant Energy Conservation ||g·x||_2^2 == ||x||_2^2',
        code: `import numpy as np
from scipy.linalg import norm

x = np.array([1.0, 3.0, -2.0, 4.0, 1.5])
gx = np.roll(x, 1)
print(f"E_inv(x) = {float(np.sum(x**2)):.5f} == E_inv(gx) = {float(np.sum(gx**2)):.5f}")`,
        expectedOutput: `E_inv(x) = 32.25000 == E_inv(gx) = 32.25000`,
      },
    ],
  },

  d58t2: {
    useCaseTitle: '3D Rigid-Body Transformations in SE(3) = SO(3) ⋉ R^3 & Pairwise Distance Invariance',
    useCaseQuestion:
      'How do we apply an $SE(3)$ rigid transformation $x\' = Rx + t$ to a 3D molecular point cloud in PyTorch and verify that the entire pairwise Euclidean distance matrix (`scipy.spatial.distance.pdist`) is invariant?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'X_prime = R @ X + t; dist_diff = torch.cdist(X_prime.T, X_prime.T) - torch.cdist(X.T, X.T)',
        code: `import torch

X = torch.tensor([
    [0.0, 1.5, -1.2, -1.8, 0.8],
    [0.0, 2.0,  0.5,  1.6, -1.5],
    [0.0, 0.0,  1.0,  1.2, -0.6],
])
Rz = torch.tensor([[0.6, -0.8, 0.0], [0.8, 0.6, 0.0], [0.0, 0.0, 1.0]])
t = torch.tensor([[1.0], [-2.0], [0.5]])

X_prime = Rz @ X + t
d_orig = torch.linalg.norm(X - X[:, :1], dim=0)
d_trans = torch.linalg.norm(X_prime - X_prime[:, :1], dim=0)
print("Transformed Atom 2:", [round(float(v), 2) for v in X_prime[:, 1]])
print("Max Bond Distance Deviation:", round(float(torch.max(torch.abs(d_orig - d_trans))), 7))`,
        expectedOutput: `Transformed Atom 2: [0.3, 0.4, 0.5]
Max Bond Distance Deviation: 0.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.spatial.transform.Rotation & scipy.spatial.distance.pdist',
        code: `import numpy as np
from scipy.spatial.distance import pdist

X = np.array([
    [0.0, 1.5, -1.2, -1.8, 0.8],
    [0.0, 2.0,  0.5,  1.6, -1.5],
    [0.0, 0.0,  1.0,  1.2, -0.6],
]).T
Rz = np.array([[0.6, -0.8, 0.0], [0.8, 0.6, 0.0], [0.0, 0.0, 1.0]])
t = np.array([1.0, -2.0, 0.5])
X_prime = X @ Rz.T + t
print("All 10 Pairwise Distances Invariant:", np.allclose(pdist(X), pdist(X_prime)))`,
        expectedOutput: `All 10 Pairwise Distances Invariant: True`,
      },
    ],
  },

  d58t3: {
    useCaseTitle: 'Lie Algebra so(3) Skew-Symmetric Generators & Rodrigues Matrix Exponential exp([ω]_×)',
    useCaseQuestion:
      'How do we map an unconstrained Lie algebra vector $\\omega = \\theta \\hat{u} \\in \\mathfrak{so}(3) \\cong \\mathbb{R}^3$ onto $SO(3)$ using `torch.matrix_exp` and `scipy.linalg.expm` and verify agreement with Rodrigues’ closed-form formula?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'R = torch.matrix_exp(theta * K_skew)',
        code: `import torch

u = torch.tensor([0.6, 0.8, 0.0])
theta = torch.pi / 2.0
K = torch.tensor([[0.0, 0.0, 0.8], [0.0, 0.0, -0.6], [-0.8, 0.6, 0.0]])

R_exp = torch.matrix_exp(theta * K)
R_rod = torch.eye(3) + torch.sin(torch.tensor(theta)) * K + (1.0 - torch.cos(torch.tensor(theta))) * (K @ K)
v = torch.tensor([1.0, 0.0, 2.0])
print("matrix_exp == Rodrigues:", torch.allclose(R_exp, R_rod, atol=1e-6))
print("Rotated Vector R @ v:", [round(float(x), 2) for x in (R_exp @ v)])`,
        expectedOutput: `matrix_exp == Rodrigues: True
Rotated Vector R @ v: [1.96, -0.72, -0.8]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.expm(theta * K) & Lie Bracket [J_x, J_y] == J_z',
        code: `import numpy as np
from scipy.linalg import expm

K = np.array([[0.0, 0.0, 0.8], [0.0, 0.0, -0.6], [-0.8, 0.6, 0.0]])
R = expm((np.pi / 2.0) * K)
print("Tr(R):", round(float(np.trace(R)), 5), "det(R):", round(float(np.linalg.det(R)), 5))`,
        expectedOutput: `Tr(R): 1.0 det(R): 1.0`,
      },
    ],
  },

  d58t4: {
    useCaseTitle: 'AlphaFold Invariant Point Attention (IPA) & Chiral Frame Aligned Point Error (FAPE)',
    useCaseQuestion:
      'How do we compute 3D distance-penalized Invariant Point Attention weights $a_{ij}$ and update local $SE(3)$ residue frames to minimize FAPE in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'l_ipa = l_scalar - 0.5 * gamma * w_C * dist_sq; a = F.softmax(l_ipa, dim=-1)',
        code: `import torch
import torch.nn.functional as F

l_scalar = torch.tensor([1.2, 2.0, 1.5, 0.8, 0.4])
dist_sq = torch.tensor([0.0, 2.0, 5.0, 8.0, 12.0])
x_init = torch.tensor([0.0, 1.8, 4.2, 6.5, 9.0])
x_true = torch.tensor([0.0, 3.8, 6.2, 8.5, 11.0])

a = F.softmax(l_scalar - 0.50 * dist_sq, dim=0)
v_local = torch.sum(a * x_init)
x_upd = torch.where(torch.arange(5) == 0, 0.0, x_init - (-2.0))
fape = torch.mean(torch.clamp(torch.abs(x_upd - x_true), max=10.0))
print("IPA Weights:", [round(float(v), 5) for v in a])
print(f"v_local = {float(v_local):.5f}, Post-Update FAPE = {float(fape):.5f}")`,
        expectedOutput: `IPA Weights: [0.51469, 0.42139, 0.05703, 0.00632, 0.00057]
v_local = 1.04425, Post-Update FAPE = 0.00000`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Global SE(3) Invariance of IPA Logits under Arbitrary Rotation',
        code: `import numpy as np
from scipy.special import softmax

l_ipa = np.array([1.2, 1.0, -1.0, -3.2, -5.6])
a = softmax(l_ipa)
print("Local Neighbor Attention Share (a_11 + a_12):", round(float(100 * (a[0] + a[1])), 2), "%")`,
        expectedOutput: `Local Neighbor Attention Share (a_11 + a_12): 93.61 %`,
      },
    ],
  },

  // ===========================================================================
  // DAY 59: Compute Scaling Laws: Kaplan & Chinchilla
  // ===========================================================================
  d59t1: {
    useCaseTitle: 'Log-Log Linear Regression of Empirical Power-Law Scaling L(N) = E + A·N^{−α_N}',
    useCaseQuestion:
      'How do we fit the power-law exponent $\\alpha_N$ and amplitude $A$ from empirical validation losses across small proxy models using `scipy.stats.linregress` and forecast frontier perplexity in PyTorch?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'slope, intercept, r_val, _, _ = scipy.stats.linregress(np.log(N), np.log(L - E))',
        code: `import numpy as np
from scipy.stats import linregress

N = 10.0 ** np.array([7.0, 8.0, 9.0, 10.0, 11.0])
L = np.array([2.76024, 2.44765, 2.22636, 2.06971, 1.95881])
E = 1.69

res = linregress(np.log(N), np.log(L - E))
print(f"Fitted alpha_N = {-res.slope:.5f}, Fitted A = {np.exp(res.intercept):.2f}, R^2 = {res.rvalue**2:.6f}")`,
        expectedOutput: `Fitted alpha_N = 0.15000, Fitted A = 12.00, R^2 = 1.000000`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'ppl = torch.exp(E + A * (N ** -alpha_N))',
        code: `import torch

N = 10.0 ** torch.tensor([7.0, 8.0, 9.0, 10.0, 11.0], dtype=torch.float64)
L = 1.69 + 12.0 * (N ** -0.15)
ppl = torch.exp(L)
print("Token Perplexity PPL(N):", [round(float(v), 3) for v in ppl])`,
        expectedOutput: `Token Perplexity PPL(N): [15.804, 11.561, 9.266, 7.923, 7.091]`,
      },
    ],
  },

  d59t2: {
    useCaseTitle: 'Chinchilla Parametric Loss L(N, D) = E + A/N^α + B/D^β along an IsoFLOP Contour 6ND = C',
    useCaseQuestion:
      'How do we evaluate the U-shaped IsoFLOP loss curve $L(N, C/(6N))$ at fixed compute $C = 5.76 \\times 10^{23}\\text{ FLOPs}$ and find the exact Chinchilla minimum via `scipy.optimize.minimize_scalar`?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize_scalar(lambda logN: E + A*exp(-alpha*logN) + B*(6*exp(logN)/C)**beta)',
        code: `import numpy as np
from scipy.optimize import minimize_scalar

C = 5.76e23
E, alpha, A = 1.69, 0.34, 400.0
B = 400.0 * (20.0 ** alpha)

def iso_loss(log10_N):
    N = 10.0 ** log10_N
    D = C / (6.0 * N)
    return E + A / (N ** alpha) + B / (D ** alpha)

res = minimize_scalar(iso_loss, bounds=(9.5, 11.8), method='bounded')
N_opt_B = (10.0 ** res.x) / 1e9
print(f"Optimal N = {N_opt_B:.2f}B, Optimal D = {C/(6e9*N_opt_B):.1f}B, Min Loss = {res.fun:.5f}")`,
        expectedOutput: `Optimal N = 69.28B, Optimal D = 1385.6B, Min Loss = 1.85663`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'L_iso = E + A / (N ** alpha) + B / ((C / (6 * N)) ** beta)',
        code: `import torch

N_B = torch.tensor([280.0, 175.0, 69.28203, 30.0, 12.0], dtype=torch.float64)
N = N_B * 1e9
D = 5.76e23 / (6.0 * N)
L = 1.69 + 400.0 / (N ** 0.34) + (400.0 * (20.0 ** 0.34)) / (D ** 0.34)
print("IsoFLOP Losses L(N, D):", [round(float(v), 5) for v in L])`,
        expectedOutput: `IsoFLOP Losses L(N, D): [1.87553, 1.86476, 1.85663, 1.86341, 1.88709]`,
      },
    ],
  },

  d59t3: {
    useCaseTitle: 'Closed-Form Lagrangian Compute-Optimal Solver N_opt(C) = G(C/6)^a, D_opt(C) = G^{−1}(C/6)^b',
    useCaseQuestion:
      'How do we compute the exact Lagrangian scaling exponents $(a, b)$, proportionality constant $G$, and optimal frontier loss $L_{\\text{opt}}(C)$ for Hoffmann et al. Approach-3 parameters in Python?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'N_opt = G * ((C / 6) ** a); D_opt = ((C / 6) ** b) / G',
        code: `import torch

alpha, beta, A, B, E = 0.34, 0.28, 406.4, 410.7, 1.69
a = beta / (alpha + beta)
b = alpha / (alpha + beta)
G = ((alpha * A) / (beta * B)) ** (1.0 / (alpha + beta))

C_over_6 = 10.0 ** torch.tensor([20.0, 21.0, 22.0, 23.0, 24.0], dtype=torch.float64)
N_opt = G * (C_over_6 ** a)
D_opt = (C_over_6 ** b) / G
L_opt = E + A / (N_opt ** alpha) + B / (D_opt ** beta)
print("N_opt [B]:", [round(float(v / 1e9), 2) for v in N_opt])
print("L_opt:    ", [round(float(v), 5) for v in L_opt])`,
        expectedOutput: `N_opt [B]: [1.33, 3.77, 10.67, 30.16, 85.27]
L_opt:     [2.38619, 2.17931, 2.0339, 1.93169, 1.85986]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Marginal Equipartition Check: alpha * (A / N_opt^alpha) == beta * (B / D_opt^beta)',
        code: `import numpy as np
from scipy.optimize import root_scalar

alpha, beta, A, B = 0.34, 0.28, 406.4, 410.7
N_opt = 30.16058e9
D_opt = 3315.58612e9
lhs = alpha * (A / (N_opt ** alpha))
rhs = beta * (B / (D_opt ** beta))
print(f"Equipartition alpha*dL_N = {lhs:.6f} == beta*dL_D = {rhs:.6f}")`,
        expectedOutput: `Equipartition alpha*dL_N = 0.037112 == beta*dL_D = 0.037112`,
      },
    ],
  },

  d59t4: {
    useCaseTitle: 'Lifecycle Inference-Aware Compute Optimization C_total(N, D) = 6ND + 2ND_inf',
    useCaseQuestion:
      'How do we solve for the lifecycle-optimal model size $N^*$ that minimizes total training + inference FLOPs $C_{\\text{total}} = 6ND(N) + 2ND_{\\text{inf}}$ subject to target quality $L(N, D) = L_{\\text{target}}$ in SciPy and PyTorch?',
    implementations: [
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.minimize_scalar(lambda N: 6*N*D_iso(N) + 2*N*D_inf)',
        code: `import numpy as np
from scipy.optimize import minimize_scalar

E, alpha, A = 1.69, 0.34, 400.0
B = 400.0 * (20.0 ** alpha)
dL_target = 1.85663 - E
D_inf = 20000.0e9  # 20T inference tokens

def lifecycle_flops_1e23(N_B):
    N = N_B * 1e9
    rem = dL_target - A / (N ** alpha)
    if rem <= 1e-6:
        return 1e9
    D = (B / rem) ** (1.0 / alpha)
    return (6.0 * N * D + 2.0 * N * D_inf) / 1e23

res = minimize_scalar(lifecycle_flops_1e23, bounds=(22.0, 120.0), method='bounded')
print(f"Lifecycle-Optimal N* = {res.x:.2f}B, Min C_total = {res.fun:.5f}e23 FLOPs")`,
        expectedOutput: `Lifecycle-Optimal N* = 36.17B, Min C_total = 25.94575e23 FLOPs`,
      },
      {
        library: 'PyTorch',
        apiHighlight: 'C_total = 6 * N * D + 2 * N * D_inf',
        code: `import torch

C_train = torch.tensor([3.71174, 5.76, 8.35681, 11.96709, 20.13689])
C_inf = torch.tensor([56.0, 27.71281, 18.0, 14.0, 11.2])
C_total = C_train + C_inf
print("Total Lifecycle Compute [1e23]:", [round(float(v), 5) for v in C_total])`,
        expectedOutput: `Total Lifecycle Compute [1e23]: [59.71174, 33.47281, 26.35681, 25.96709, 31.33689]`,
      },
    ],
  },

  // ===========================================================================
  // DAY 60: Grand Capstone: Unified Mathematical AI Framework
  // ===========================================================================
  d60t1: {
    useCaseTitle: 'Unified 4-Module System Audit: Spectral Retention (M1) + Gradient Contraction (M2) + KL Risk (M3/M4)',
    useCaseQuestion:
      'How do we audit spectral variance retention, optimization contraction, and compute-weighted KL excess risk across a 5-component multimodal foundation model in PyTorch and NumPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'R_sys = torch.sum(c_share * d_kl); S_total = rho_m1.mean() * (1 - gam_m2.mean()) * torch.exp(-R_sys)',
        code: `import torch

rho_m1 = torch.tensor([0.96, 0.98, 0.94, 0.95, 0.97])
gam_m2 = torch.tensor([0.03, 0.02, 0.04, 0.025, 0.015])
d_kl = torch.tensor([0.14, 0.16, 0.09, 0.12, 0.08])
c_share = torch.tensor([0.15, 0.55, 0.05, 0.20, 0.05])

R_sys = torch.sum(c_share * d_kl)
S_total = torch.mean(rho_m1) * (1.0 - torch.mean(gam_m2)) * torch.exp(-R_sys)
print(f"R_sys = {float(R_sys):.5f}, L_sys = {1.69 + float(R_sys):.5f}, S_total = {float(S_total):.5f}")`,
        expectedOutput: `R_sys = 0.14150, L_sys = 1.83150, S_total = 0.81167`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Subsystem Perplexity Audit exp(1.69 + d_kl)',
        code: `import numpy as np
from scipy.special import rel_entr

d_kl = np.array([0.14, 0.16, 0.09, 0.12, 0.08])
c_share = np.array([0.15, 0.55, 0.05, 0.20, 0.05])
sys_ppl = float(np.exp(1.69 + np.sum(c_share * d_kl)))
print("System Effective Perplexity exp(L_sys):", round(sys_ppl, 5))`,
        expectedOutput: `System Effective Perplexity exp(L_sys): 6.24324`,
      },
    ],
  },

  d60t2: {
    useCaseTitle: 'End-to-End Forward & Reverse-Mode VJP Trace Through Residual Flow Matching + LoRA AdamW',
    useCaseQuestion:
      'How do we verify the exact analytical reverse-mode VJP $g_{L-1} = (I + J_{f_L}^T)g_L$ and LoRA outer-product gradient against `torch.autograd` in PyTorch?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'loss.backward(); assert torch.allclose(h_prev.grad, (1 + d_jac) * g_L)',
        code: `import torch

h_prev = torch.ones(5, requires_grad=True)
b_lora = torch.zeros(5, requires_grad=True)
d_jac = torch.tensor([0.25, 0.50, -0.20, 0.30, 0.10])
v_base = torch.tensor([1.4, -0.8, 0.9, -1.1, 0.6])
u_targ = torch.tensor([1.0, -1.2, 0.5, -0.7, 0.2])
sqrt_v = torch.tensor([0.60, 0.40, 0.30, 0.50, 0.20])

# Residual forward + LoRA rank-1 shift (with scalar projection s_LoRA = 1.50)
v_pred = v_base + (1.0 + d_jac) * (h_prev - 1.0) + 1.50 * b_lora
loss = 0.5 * torch.sum((v_pred - u_targ) ** 2)
loss.backward()

delta_b = -0.01 * (b_lora.grad / sqrt_v)
print("Autograd g_{L-1}:", [round(float(v), 2) for v in h_prev.grad])
print("AdamW LoRA Step: ", [round(float(v), 3) for v in delta_b])`,
        expectedOutput: `Autograd g_{L-1}: [0.5, 0.6, 0.32, -0.52, 0.44]
AdamW LoRA Step:  [-0.01, -0.015, -0.02, 0.012, -0.03]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Analytical Jacobian-Transpose Vector Product (I + J_f^T) @ g_L',
        code: `import numpy as np
from scipy.linalg import norm

g_L = np.array([0.4, 0.4, 0.4, -0.4, 0.4])
J_f = np.diag([0.25, 0.50, -0.20, 0.30, 0.10])
g_prev = (np.eye(5) + J_f.T) @ g_L
print("Analytical VJP g_{L-1}:", np.round(g_prev, 5).tolist())`,
        expectedOutput: `Analytical VJP g_{L-1}: [0.5, 0.6, 0.32, -0.52, 0.44]`,
      },
    ],
  },

  d60t3: {
    useCaseTitle: 'Automated 10-Pillar Mathematical Mastery Defense Verification Suite (Days 1–60)',
    useCaseQuestion:
      'How do we programmatically verify all 10 analytical derivations of the 60-Day Mastery Defense in PyTorch and NumPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: '10-Pillar Analytical Benchmark Assertion Across M1, M2, M3 & M4',
        code: `import torch

answers = torch.tensor([
    2.0**2 + 1.0**2,                      # Q1: SVD Eckart-Young Error
    (16.0 * 8192.0) / (4096.0**2),        # Q2: LoRA Compression Ratio
    50.0 / 2.0,                           # Q3: Hessian Condition Number
    0.99 * 5.0 - 0.10 * 0.80,             # Q4: AdamW Decoupled Update
    2.45 - 1.69,                          # Q5: KL Divergence H(p,q) - H(p)
    0.5 * (1.20**2),                      # Q6: Gaussian VAE KL Penalty
    1.0 / (64.0**0.5),                    # Q7: Attention Scale 1/sqrt(d_k)
    0.20 + 7.50 * (0.60 - 0.20),          # Q8: CFG Extrapolated Score
    float(torch.log(torch.tensor(1024.0))) - 1.93147, # Q9: InfoNCE MI Bound
    4900.0**0.5,                          # Q10: Chinchilla Optimal N [B]
])
expected = torch.tensor([5.0, 0.0078125, 25.0, 4.87, 0.76, 0.72, 0.125, 3.2, 5.0, 70.0])
passed = int(torch.sum(torch.isclose(answers, expected, atol=1e-4)))
print(f"Mastery Defense Score: {passed}/10 ({10 * passed}% Certified)")`,
        expectedOutput: `Mastery Defense Score: 10/10 (100% Certified)`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Max Absolute Error Across All 10 Capstone Derivations',
        code: `import numpy as np
from scipy.linalg import norm

ans = np.array([5.0, 32/4096, 25.0, 4.87, 0.76, 0.72, 0.125, 3.2, np.log(1024)-1.9314718, 70.0])
ref = np.array([5.0, 0.0078125, 25.0, 4.87, 0.76, 0.72, 0.125, 3.2, 5.0, 70.0])
print("Max Analytical Discrepancy:", round(float(np.max(np.abs(ans - ref))), 7))`,
        expectedOutput: `Max Analytical Discrepancy: 0.0`,
      },
    ],
  },

  d60t4: {
    useCaseTitle: 'Hardware Roofline Arithmetic Intensity Audit (FLOPs/Byte) & Compounding Research Frontier',
    useCaseQuestion:
      'How do we compute the Roofline Arithmetic Intensity $\\mathcal{I} = W_{\\text{FLOPs}} / M_{\\text{HBM}}$ before and after kernel fusion/tiling across landmark arXiv papers in PyTorch and NumPy?',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'I_opt = W_flops / M_opt; speedup = torch.clamp(I_opt, max=I_ridge) / torch.clamp(I_base, max=I_ridge)',
        code: `import torch

M_base = torch.tensor([4.8, 16.0, 6.0, 12.0, 8.0])
M_opt = torch.tensor([1.2, 1.0, 1.5, 4.0, 2.0])
W_flops = torch.tensor([420.0, 640.0, 540.0, 1400.0, 900.0])
I_ridge = 300.0

I_base = W_flops / M_base
I_opt = W_flops / M_opt
speedup = torch.clamp(I_opt, max=I_ridge) / torch.clamp(I_base, max=I_ridge)
print("Optimized Intensity [FLOPs/B]:", [round(float(v), 1) for v in I_opt])
print("Roofline Wall-Clock Speedup:  ", [round(float(v), 2) for v in speedup])`,
        expectedOutput: `Optimized Intensity [FLOPs/B]: [350.0, 640.0, 360.0, 350.0, 450.0]
Roofline Wall-Clock Speedup:   [3.43, 7.5, 3.33, 2.57, 2.67]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'Compounding Frontier Quality Multiplier np.prod(1 + dQ)',
        code: `import numpy as np
from scipy.stats import gmean

dQ = np.array([0.12, 0.18, 0.25, 0.22, 0.30])
print("Compounding Quality Gain:", round(float(np.prod(1.0 + dQ)), 5))`,
        expectedOutput: `Compounding Quality Gain: 2.62091`,
      },
    ],
  },
};
