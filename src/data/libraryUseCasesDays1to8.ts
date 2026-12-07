import type { TopicLibraryUseCase } from '../types/notes';

export const LIBRARY_USE_CASES_DAYS_1_TO_8: Record<string, TopicLibraryUseCase> = {
  d1t1: {
    useCaseTitle: 'Semantic RAG Retrieval: Scoring Query vs. Document Chunk Embeddings',
    useCaseQuestion:
      'Given a normalized user query embedding q = [0.8, 0.6, -0.4, 0.2] and two candidate document chunk vectors c1 = [0.7, 0.5, -0.3, 0.1] and c2 = [-0.4, 0.2, 0.9, -0.5], compute cosine similarity in PyTorch, TensorFlow, and Scikit-Learn to rank which chunk should be retrieved.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.functional.cosine_similarity · torch.linalg.vector_norm',
        code: `import torch
import torch.nn.functional as F

q = torch.tensor([[0.8, 0.6, -0.4, 0.2]])
chunks = torch.tensor([[0.7, 0.5, -0.3, 0.1], [-0.4, 0.2, 0.9, -0.5]])
sims = F.cosine_similarity(q, chunks, dim=-1)
best_idx = int(torch.argmax(sims))
print("L2 norm(q):", round(float(torch.linalg.vector_norm(q)), 4))
print("Cosine sims [c1, c2]:", [round(float(s), 4) for s in sims])
print(f"Retrieved chunk: c{best_idx + 1}")`,
        expectedOutput: `L2 norm(q): 1.0954
Cosine sims [c1, c2]: [0.996, -0.5367]
Retrieved chunk: c1`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.l2_normalize · tf.linalg.matvec',
        code: `import tensorflow as tf

q = tf.constant([0.8, 0.6, -0.4, 0.2], dtype=tf.float32)
chunks = tf.constant([[0.7, 0.5, -0.3, 0.1], [-0.4, 0.2, 0.9, -0.5]], dtype=tf.float32)
q_unit = tf.linalg.l2_normalize(q, axis=0)
c_unit = tf.linalg.l2_normalize(chunks, axis=1)
sims = tf.linalg.matvec(c_unit, q_unit)
print("Unit norm ||q_unit||_2:", round(float(tf.norm(q_unit)), 4))
print("Cosine sims:", [round(float(x), 4) for x in sims.numpy()])`,
        expectedOutput: `Unit norm ||q_unit||_2: 1.0
Cosine sims: [0.996, -0.5367]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.metrics.pairwise.cosine_similarity',
        code: `from sklearn.metrics.pairwise import cosine_similarity

q = [[0.8, 0.6, -0.4, 0.2]]
chunks = [[0.7, 0.5, -0.3, 0.1], [-0.4, 0.2, 0.9, -0.5]]
scores = cosine_similarity(q, chunks)[0]
print("Chunk similarity scores:", [round(float(s), 4) for s in scores])
print("Top rank index:", int(scores.argmax()))`,
        expectedOutput: `Chunk similarity scores: [0.996, -0.5367]
Top rank index: 0`,
      },
    ],
  },

  d1t2: {
    useCaseTitle: 'LLM Gradient Clipping (L2) & Feature Selection Regularization (L1 / L∞)',
    useCaseQuestion:
      'During Transformer fine-tuning, a parameter gradient vector spikes to g = [3.0, -4.0, 1.5, -2.5]. Measure its L1, L2, and L∞ norms, and clip its L2 norm to max_norm = 2.0 across PyTorch, TensorFlow, and Scikit-Learn.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.utils.clip_grad_norm_ · torch.linalg.norm',
        code: `import torch

w = torch.nn.Parameter(torch.zeros(4))
w.grad = torch.tensor([3.0, -4.0, 1.5, -2.5])
l1 = float(torch.linalg.norm(w.grad, ord=1))
linf = float(torch.linalg.norm(w.grad, ord=float("inf")))
orig_l2 = float(torch.nn.utils.clip_grad_norm_([w], max_norm=2.0))
print(f"L1={l1:.1f}, L2={orig_l2:.4f}, Linf={linf:.1f}")
print("Clipped grad:", [round(float(x), 4) for x in w.grad])`,
        expectedOutput: `L1=11.0, L2=5.7879, Linf=4.0
Clipped grad: [1.0366, -1.3822, 0.5183, -0.8639]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.clip_by_norm · tf.keras.regularizers.L1L2',
        code: `import tensorflow as tf

g = tf.constant([3.0, -4.0, 1.5, -2.5], dtype=tf.float32)
g_clip = tf.clip_by_norm(g, clip_norm=2.0)
reg = tf.keras.regularizers.L1L2(l1=0.01, l2=0.001)
print("Norm before:", round(float(tf.norm(g, ord=2)), 4), "after:", round(float(tf.norm(g_clip, ord=2)), 4))
print("L1L2 penalty on g:", round(float(reg(g)), 4))`,
        expectedOutput: `Norm before: 5.7879 after: 2.0
L1L2 penalty on g: 0.1435`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.preprocessing.Normalizer (l1 / l2 / max)',
        code: `from sklearn.preprocessing import normalize

g = [[3.0, -4.0, 1.5, -2.5]]
print("L1-normalized:", [round(float(x), 4) for x in normalize(g, norm="l1")[0]])
print("L2-normalized:", [round(float(x), 4) for x in normalize(g, norm="l2")[0]])
print("Linf-normalized:", [round(float(x), 4) for x in normalize(g, norm="max")[0]])`,
        expectedOutput: `L1-normalized: [0.2727, -0.3636, 0.1364, -0.2273]
L2-normalized: [0.5183, -0.6911, 0.2592, -0.4319]
Linf-normalized: [0.75, -1.0, 0.375, -0.625]`,
      },
    ],
  },

  d1t3: {
    useCaseTitle: 'High-Dimensional k-NN Concentration & Vector Quantization Diagnostic',
    useCaseQuestion:
      'Compare pairwise Euclidean distance and cosine similarity between x1 = [1.0, 0.5, -0.5, 0.2] and x2 = [-0.5, 1.0, 0.3, -0.4] vs. orthogonal high-dimensional embeddings, using PyTorch, TensorFlow, and Scikit-Learn NearestNeighbors.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.cdist · F.cosine_similarity',
        code: `import torch
import torch.nn.functional as F

x1 = torch.tensor([[1.0, 0.5, -0.5, 0.2]])
x2 = torch.tensor([[-0.5, 1.0, 0.3, -0.4]])
dist = float(torch.cdist(x1, x2).item())
cos = float(F.cosine_similarity(x1, x2).item())
print(f"Pairwise L2={dist:.4f}, Cosine={cos:.4f}")`,
        expectedOutput: `Pairwise L2=1.8708, Cosine=-0.1513`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.neighbors.NearestNeighbors',
        code: `from sklearn.neighbors import NearestNeighbors

X = [[1.0, 0.5, -0.5, 0.2], [-0.5, 1.0, 0.3, -0.4], [0.9, 0.4, -0.5, 0.1]]
nn = NearestNeighbors(n_neighbors=2, metric="euclidean").fit(X)
dists, idxs = nn.kneighbors([X[0]])
print("Nearest neighbor indices:", idxs[0].tolist())
print("Distances:", [round(float(d), 4) for d in dists[0]])`,
        expectedOutput: `Nearest neighbor indices: [0, 2]
Distances: [0.0, 0.1732]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.norm · tf.math.reduce_std',
        code: `import tensorflow as tf

x1 = tf.constant([1.0, 0.5, -0.5, 0.2])
x2 = tf.constant([-0.5, 1.0, 0.3, -0.4])
dist = tf.norm(x1 - x2)
print("Euclidean distance:", round(float(dist), 4))`,
        expectedOutput: `Euclidean distance: 1.8708`,
      },
    ],
  },

  d1t4: {
    useCaseTitle: 'LLM Residual Normalization: LayerNorm vs. LLaMA-Style RMSNorm',
    useCaseQuestion:
      'Normalize an attention residual activation x = [2.0, -1.0, 3.0, 0.0] (eps = 1e-5, gamma = 1, beta = 0) with LayerNorm and RMSNorm to compare mean-centering vs. pure root-mean-square scaling.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.LayerNorm · torch.nn.RMSNorm (torch.rsqrt)',
        code: `import torch
import torch.nn as nn

x = torch.tensor([[2.0, -1.0, 3.0, 0.0]])
ln = nn.LayerNorm(4, eps=1e-5, elementwise_affine=False)
rms_out = x * torch.rsqrt(x.pow(2).mean(dim=-1, keepdim=True) + 1e-5)
print("LayerNorm:", [round(float(v), 4) for v in ln(x)[0]])
print("RMSNorm:  ", [round(float(v), 4) for v in rms_out[0]])`,
        expectedOutput: `LayerNorm: [0.6325, -1.2649, 1.2649, -0.6325]
RMSNorm:   [1.069, -0.5345, 1.6036, 0.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.layers.LayerNormalization · tf.math.rsqrt',
        code: `import tensorflow as tf

x = tf.constant([[2.0, -1.0, 3.0, 0.0]], dtype=tf.float32)
ln = tf.keras.layers.LayerNormalization(axis=-1, epsilon=1e-5, center=False, scale=False)
rms = x * tf.math.rsqrt(tf.reduce_mean(tf.square(x), axis=-1, keepdims=True) + 1e-5)
print("LayerNorm (centered):", [round(float(v), 4) for v in tf.keras.layers.LayerNormalization(epsilon=1e-5)(x)[0]])
print("RMSNorm:", [round(float(v), 4) for v in rms[0]])`,
        expectedOutput: `LayerNorm (centered): [0.6325, -1.2649, 1.2649, -0.6325]
RMSNorm: [1.069, -0.5345, 1.6036, 0.0]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.preprocessing.StandardScaler (Feature-Wise vs Token-Wise)',
        code: `from sklearn.preprocessing import StandardScaler

x_col = [[2.0], [-1.0], [3.0], [0.0]]
z = StandardScaler().fit_transform(x_col).ravel()
print("Zero-mean unit-var across token dims:", [round(float(v), 4) for v in z])`,
        expectedOutput: `Zero-mean unit-var across token dims: [0.6325, -1.2649, 1.2649, -0.6325]`,
      },
    ],
  },

  d2t1: {
    useCaseTitle: 'Orthogonal Gradient Projection in Continual Learning (A-GEM)',
    useCaseQuestion:
      'In continual learning, new-task gradient u = [1.2, -0.6, 0.8] interferes with anchor direction v = [0.6, 0.8, 0.0]. Project u onto v and subtract it so the remaining update satisfies <u_orth, v> = 0.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.dot · Orthogonal Gradient Subtraction',
        code: `import torch

u = torch.tensor([1.2, -0.6, 0.8])
v = torch.tensor([0.6, 0.8, 0.0])
coeff = torch.dot(u, v) / torch.dot(v, v)
proj = coeff * v
u_orth = u - proj
print("Projection coeff:", round(float(coeff), 4))
print("u_orth:", [round(float(x), 4) for x in u_orth], "dot(u_orth, v):", round(float(torch.dot(u_orth, v)), 6))`,
        expectedOutput: `Projection coeff: 0.24
u_orth: [1.056, -0.792, 0.8] dot(u_orth, v): 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.tensordot · Subspace Residual',
        code: `import tensorflow as tf

u = tf.constant([1.2, -0.6, 0.8])
v = tf.constant([0.6, 0.8, 0.0])
coeff = tf.tensordot(u, v, axes=1) / tf.tensordot(v, v, axes=1)
u_orth = u - coeff * v
print("proj_v(u):", [round(float(x), 4) for x in (coeff * v).numpy()])
print("Orthogonal residual:", [round(float(x), 4) for x in u_orth.numpy()])`,
        expectedOutput: `proj_v(u): [0.144, 0.192, 0.0]
Orthogonal residual: [1.056, -0.792, 0.8]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.norm · Subspace Residual Check',
        code: `from scipy.linalg import norm

u = [1.2, -0.6, 0.8]
v = [0.6, 0.8, 0.0]
coeff = sum(a * b for a, b in zip(u, v)) / (float(norm(v)) ** 2)
orth = [a - coeff * b for a, b in zip(u, v)]
print("Residual norm ||u_orth||:", round(float(norm(orth)), 4))`,
        expectedOutput: `Residual norm ||u_orth||: 1.54`,
      },
    ],
  },

  d2t2: {
    useCaseTitle: 'Norm-Preserving Orthonormal Rotation Layers in Deep ResNets',
    useCaseQuestion:
      'Apply an orthonormal basis matrix Q = [[2/3, -2/3, 1/3], [2/3, 1/3, -2/3], [1/3, 2/3, 2/3]] to activation x = [3.0, -6.0, 9.0] and verify exact ||Qx||₂ = ||x||₂ preservation across PyTorch, TensorFlow, and SciPy.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.utils.parametrizations.orthogonal · torch.linalg.norm',
        code: `import torch

Q = torch.tensor([[2/3, -2/3, 1/3], [2/3, 1/3, -2/3], [1/3, 2/3, 2/3]])
x = torch.tensor([3.0, -6.0, 9.0])
y = Q @ x
print("||x||_2:", round(float(torch.linalg.norm(x)), 4), "||Qx||_2:", round(float(torch.linalg.norm(y)), 4))
print("Qx:", [round(float(v), 4) for v in y])`,
        expectedOutput: `||x||_2: 11.225 ||Qx||_2: 11.225
Qx: [9.0, -6.0, 3.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matvec · Orthonormal Isometry',
        code: `import tensorflow as tf

Q = tf.constant([[2/3, -2/3, 1/3], [2/3, 1/3, -2/3], [1/3, 2/3, 2/3]], dtype=tf.float32)
x = tf.constant([3.0, -6.0, 9.0], dtype=tf.float32)
y = tf.linalg.matvec(Q, x)
print("||Qx||_2:", round(float(tf.norm(y)), 4), "max|Q^T Q - I|:", round(float(tf.reduce_max(tf.abs(tf.matmul(Q, Q, transpose_a=True) - tf.eye(3)))), 6))`,
        expectedOutput: `||Qx||_2: 11.225 max|Q^T Q - I|: 0.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.stats.ortho_group · Isometry Verification',
        code: `from scipy.linalg import norm

Q = [[2/3, -2/3, 1/3], [2/3, 1/3, -2/3], [1/3, 2/3, 2/3]]
x = [3.0, -6.0, 9.0]
y = [sum(Q[r][c] * x[c] for c in range(3)) for r in range(3)]
print("SciPy norm(x):", round(float(norm(x)), 4), "norm(Qx):", round(float(norm(y)), 4))`,
        expectedOutput: `SciPy norm(x): 11.225 norm(Qx): 11.225`,
      },
    ],
  },

  d2t3: {
    useCaseTitle: 'Orthogonalizing LoRA Adapter Directions via Gram-Schmidt / QR',
    useCaseQuestion:
      'Orthonormalize correlated adapter feature columns a1 = [1, 1, 0]^T and a2 = [1, 0, 1]^T so adapter heads capture non-redundant directions (<q1, q2> = 0).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.qr(mode="reduced")',
        code: `import torch

A = torch.tensor([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
Q, R = torch.linalg.qr(A, mode="reduced")
print("q1:", [round(float(v), 4) for v in Q[:, 0]])
print("q2:", [round(float(v), 4) for v in Q[:, 1]])
print("<q1, q2>:", round(float(torch.dot(Q[:, 0], Q[:, 1])), 6))`,
        expectedOutput: `q1: [0.7071, 0.7071, 0.0]
q2: [0.4082, -0.4082, 0.8165]
<q1, q2>: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.qr',
        code: `import tensorflow as tf

A = tf.constant([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
Q, R = tf.linalg.qr(A)
print("Orthogonal columns Q^T Q diag:", [round(float(x), 4) for x in tf.linalg.diag_part(tf.matmul(Q, Q, transpose_a=True)).numpy()])
print("q2:", [round(float(v), 4) for v in Q[:, 1].numpy()])`,
        expectedOutput: `Orthogonal columns Q^T Q diag: [1.0, 1.0]
q2: [0.4082, -0.4082, 0.8165]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.qr(mode="economic")',
        code: `from scipy.linalg import qr

A = [[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]]
Q, R = qr(A, mode="economic")
print("q1:", [round(float(v), 4) for v in Q[:, 0]])
print("R[0, 1]:", round(float(R[0, 1]), 4))`,
        expectedOutput: `q1: [-0.7071, -0.7071, -0.0]
R[0, 1]: -0.7071`,
      },
    ],
  },

  d2t4: {
    useCaseTitle: 'Orthogonal Weight Initialization & Numerically Stable QR Linear Solvers',
    useCaseQuestion:
      'Initialize a deep MLP weight layer orthogonally for unit Jacobian singular values and solve least-squares regression A x = b with A = [[1, 1], [1, 0], [0, 1]] and b = [3, 1, 2]^T via QR factorization.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.init.orthogonal_ · torch.linalg.lstsq',
        code: `import torch
import torch.nn as nn

lin = nn.Linear(3, 3, bias=False)
nn.init.orthogonal_(lin.weight, gain=1.0)
sv = torch.linalg.svdvals(lin.weight)
A = torch.tensor([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
b = torch.tensor([3.0, 1.0, 2.0])
Q, R = torch.linalg.qr(A)
x_hat = torch.linalg.solve_triangular(R, (Q.T @ b).unsqueeze(-1), upper=True).squeeze(-1)
print("Orthogonal init singular values:", [round(float(s), 4) for s in sv])
print("QR OLS solution x_hat:", [round(float(v), 4) for v in x_hat])`,
        expectedOutput: `Orthogonal init singular values: [1.0, 1.0, 1.0]
QR OLS solution x_hat: [1.0, 2.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.initializers.Orthogonal · tf.linalg.lstsq',
        code: `import tensorflow as tf

init = tf.keras.initializers.Orthogonal(seed=42)
W = init(shape=(3, 3))
A = tf.constant([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
b = tf.constant([[3.0], [1.0], [2.0]])
x_hat = tf.linalg.lstsq(A, b)
print("max|W^T W - I|:", round(float(tf.reduce_max(tf.abs(tf.matmul(W, W, transpose_a=True) - tf.eye(3)))), 6))
print("QR-backed lstsq x_hat:", [round(float(v), 4) for v in tf.reshape(x_hat, [-1]).numpy()])`,
        expectedOutput: `max|W^T W - I|: 0.0
QR-backed lstsq x_hat: [1.0, 2.0]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.linear_model.LinearRegression (LAPACK QR/SVD)',
        code: `from sklearn.linear_model import LinearRegression

A = [[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]]
b = [3.0, 1.0, 2.0]
reg = LinearRegression(fit_intercept=False).fit(A, b)
print("Fitted coefs:", [round(float(c), 4) for c in reg.coef_])
print("R^2 score:", round(float(reg.score(A, b)), 4))`,
        expectedOutput: `Fitted coefs: [1.0, 2.0]
R^2 score: 1.0`,
      },
    ],
  },

  d3t1: {
    useCaseTitle: 'Transformer Projection Head y = Wx + b as an Affine Linear Map',
    useCaseQuestion:
      'Project an embedding x = [2.0, 1.0, -1.0]^T through a 3 -> 2 linear layer with weight W = [[1.5, -0.5, 0.2], [0.0, 1.2, -0.8]] and bias b = [0.1, -0.2]^T using PyTorch nn.Linear, TensorFlow Dense, and Scikit-Learn.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.nn.Linear',
        code: `import torch
import torch.nn as nn

layer = nn.Linear(3, 2)
with torch.no_grad():
    layer.weight.copy_(torch.tensor([[1.5, -0.5, 0.2], [0.0, 1.2, -0.8]]))
    layer.bias.copy_(torch.tensor([0.1, -0.2]))
x = torch.tensor([[2.0, 1.0, -1.0]])
print("nn.Linear output:", [round(float(v), 4) for v in layer(x)[0]])`,
        expectedOutput: `nn.Linear output: [2.4, 1.8]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.layers.Dense',
        code: `import tensorflow as tf

dense = tf.keras.layers.Dense(2, use_bias=True)
dense.build((None, 3))
W_T = tf.constant([[1.5, 0.0], [-0.5, 1.2], [0.2, -0.8]])
b = tf.constant([0.1, -0.2])
dense.set_weights([W_T.numpy(), b.numpy()])
y = dense(tf.constant([[2.0, 1.0, -1.0]]))
print("Keras Dense output:", [round(float(v), 4) for v in y[0].numpy()])`,
        expectedOutput: `Keras Dense output: [2.4, 1.8]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.random_projection / Linear Regression Inference',
        code: `from sklearn.linear_model import LinearRegression

reg = LinearRegression()
reg.coef_ = [[1.5, -0.5, 0.2], [0.0, 1.2, -0.8]]
reg.intercept_ = [0.1, -0.2]
y = reg.predict([[2.0, 1.0, -1.0]])
print("Linear map prediction:", [round(float(v), 4) for v in y[0]])`,
        expectedOutput: `Linear map prediction: [2.4, 1.8]`,
      },
    ],
  },

  d3t2: {
    useCaseTitle: 'Detecting Rank Collapse & Dead Features via Matrix Rank Diagnostics',
    useCaseQuestion:
      'Audit an embedding projection matrix W = [[1, 2, 3], [2, 4, 6], [0, 1, 1]] for collinear feature redundancy by computing rank(W) and checking effective column span in PyTorch, TensorFlow, and Scikit-Learn.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_rank',
        code: `import torch

W = torch.tensor([[1.0, 2.0, 3.0], [2.0, 4.0, 6.0], [0.0, 1.0, 1.0]])
r = int(torch.linalg.matrix_rank(W))
sv = torch.linalg.svdvals(W)
print("Matrix rank:", r, "of max 3")
print("Singular values:", [round(float(s), 4) for s in sv])`,
        expectedOutput: `Matrix rank: 2 of max 3
Singular values: [8.3168, 0.9114, 0.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matrix_rank',
        code: `import tensorflow as tf

W = tf.constant([[1.0, 2.0, 3.0], [2.0, 4.0, 6.0], [0.0, 1.0, 1.0]])
r = int(tf.linalg.matrix_rank(W))
print("TensorFlow matrix rank:", r)`,
        expectedOutput: `TensorFlow matrix rank: 2`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.PCA (Effective Subspace Rank)',
        code: `from sklearn.decomposition import PCA

W = [[1.0, 2.0, 3.0], [2.0, 4.0, 6.0], [0.0, 1.0, 1.0]]
pca = PCA().fit(W)
print("Explained variance ratios:", [round(float(v), 4) for v in pca.explained_variance_ratio_])`,
        expectedOutput: `Explained variance ratios: [0.9557, 0.0443, 0.0]`,
      },
    ],
  },

  d3t3: {
    useCaseTitle: 'Adversarial Invariance & Extracting Null-Space (Kernel) Vectors',
    useCaseQuestion:
      'Find all hidden perturbations v in Null(W) where W = [[1, 2, -1], [2, 4, -2]] crushes Wv = 0 so a classifier cannot distinguish x from x + v.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd (Right Singular Vectors with σ = 0)',
        code: `import torch

W = torch.tensor([[1.0, 2.0, -1.0], [2.0, 4.0, -2.0]])
_, S, Vh = torch.linalg.svd(W, full_matrices=True)
null_basis = Vh[len(S[S > 1e-6]):].T
check = torch.linalg.norm(W @ null_basis)
print("Nullity dim:", null_basis.shape[1])
print("||W @ null_basis||:", round(float(check), 6))`,
        expectedOutput: `Nullity dim: 2
||W @ null_basis||: 0.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.null_space',
        code: `from scipy.linalg import null_space

W = [[1.0, 2.0, -1.0], [2.0, 4.0, -2.0]]
N = null_space(W)
print("Null space shape:", N.shape)
print("First null vector norm check:", round(float(sum((sum(W[r][c]*N[c,0] for c in range(3)))**2 for r in range(2))), 6))`,
        expectedOutput: `Null space shape: (3, 2)
First null vector norm check: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd(full_matrices=True)',
        code: `import tensorflow as tf

W = tf.constant([[1.0, 2.0, -1.0], [2.0, 4.0, -2.0]])
s, u, v = tf.linalg.svd(W, full_matrices=True)
print("Non-zero singular values:", [round(float(x), 4) for x in s.numpy()])
print("Null vector W @ v[:,1]:", [round(float(x), 6) for x in tf.linalg.matvec(W, v[:, 1]).numpy()])`,
        expectedOutput: `Non-zero singular values: [5.4772, 0.0]
Null vector W @ v[:,1]: [0.0, 0.0]`,
      },
    ],
  },

  d3t4: {
    useCaseTitle: 'Verifying Autoencoder Bottleneck Rank-Nullity Tradeoff',
    useCaseQuestion:
      'An autoencoder encoder W_enc has shape (2, 4) with linearly independent rows (rank = 2). Verify rank(W) + nullity(W) = n = 4 columns using PyTorch, TensorFlow, and Scikit-Learn PCA/LinearRegression.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.Linear(4, 2) · Rank + Nullity Verification',
        code: `import torch

W_enc = torch.tensor([[1.0, 0.0, 1.0, 2.0], [0.0, 1.0, -1.0, 1.0]])
n_in = W_enc.shape[1]
rank = int(torch.linalg.matrix_rank(W_enc))
_, S, Vh = torch.linalg.svd(W_enc, full_matrices=True)
nullity = Vh[rank:].shape[0]
print(f"Rank={rank} + Nullity={nullity} == n={n_in}")`,
        expectedOutput: `Rank=2 + Nullity=2 == n=4`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.matrix_rank · tf.keras.Sequential Encoder',
        code: `import tensorflow as tf

W_enc = tf.constant([[1.0, 0.0, 1.0, 2.0], [0.0, 1.0, -1.0, 1.0]])
r = int(tf.linalg.matrix_rank(W_enc))
nullity = W_enc.shape[1] - r
print(f"Rank={r}, Discarded Kernel Dim (Nullity)={nullity}")`,
        expectedOutput: `Rank=2, Discarded Kernel Dim (Nullity)=2`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD',
        code: `from sklearn.decomposition import TruncatedSVD

W_enc = [[1.0, 0.0, 1.0, 2.0], [0.0, 1.0, -1.0, 1.0]]
svd = TruncatedSVD(n_components=2).fit(W_enc)
print("Bottleneck components retained:", svd.n_components, "out of", len(W_enc[0]))`,
        expectedOutput: `Bottleneck components retained: 2 out of 4`,
      },
    ],
  },

  d4t1: {
    useCaseTitle: 'Extracting Principal Feature Directions via Eigenvector Equation Av = λv',
    useCaseQuestion:
      'Compute the eigenvalues and unit eigenvectors of symmetric feature covariance C = [[2.0, 1.0], [1.0, 2.0]] and verify Cv = λv in PyTorch, TensorFlow, and Scikit-Learn PCA.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigh',
        code: `import torch

C = torch.tensor([[2.0, 1.0], [1.0, 2.0]])
evals, evecs = torch.linalg.eigh(C)
v1 = evecs[:, 1]
lam1 = evals[1]
residual = torch.linalg.norm(C @ v1 - lam1 * v1)
print("Eigenvalues:", [round(float(e), 4) for e in evals])
print("||C v1 - lam1 v1||:", round(float(residual), 6))`,
        expectedOutput: `Eigenvalues: [1.0, 3.0]
||C v1 - lam1 v1||: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigh',
        code: `import tensorflow as tf

C = tf.constant([[2.0, 1.0], [1.0, 2.0]])
evals, evecs = tf.linalg.eigh(C)
print("Eigenvalues:", [round(float(e), 4) for e in evals.numpy()])
print("Top eigenvector:", [round(float(x), 4) for x in evecs[:, 1].numpy()])`,
        expectedOutput: `Eigenvalues: [1.0, 3.0]
Top eigenvector: [0.7071, 0.7071]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.PCA',
        code: `from sklearn.decomposition import PCA

X = [[1.0, 1.0], [-1.0, -1.0], [1.0, 0.0], [-1.0, 0.0]]
pca = PCA(n_components=2).fit(X)
print("Principal component 1:", [round(float(x), 4) for x in pca.components_[0]])`,
        expectedOutput: `Principal component 1: [-0.8507, -0.5257]`,
      },
    ],
  },

  d4t2: {
    useCaseTitle: 'Transition Matrix Spectrum & Characteristic Equation Root Audit',
    useCaseQuestion:
      'Find all roots of det(A - λI) = 0 for Markov transition-like operator A = [[4.0, 1.0], [2.0, 3.0]] using PyTorch, TensorFlow, and SciPy eigensolvers.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigvals · Characteristic Trace/Det Check',
        code: `import torch

A = torch.tensor([[4.0, 1.0], [2.0, 3.0]])
vals = torch.linalg.eigvals(A).real
print("Eigenvalues:", sorted([round(float(v), 4) for v in vals], reverse=True))
print("Sum==Trace(7):", round(float(vals.sum()), 4), "Prod==Det(10):", round(float(vals.prod()), 4))`,
        expectedOutput: `Eigenvalues: [5.0, 2.0]
Sum==Trace(7): 7.0 Prod==Det(10): 10.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigvals',
        code: `import tensorflow as tf

A = tf.constant([[4.0, 1.0], [2.0, 3.0]])
vals = tf.math.real(tf.linalg.eigvals(A))
print("Eigenvalues:", sorted([round(float(v), 4) for v in vals.numpy()], reverse=True))`,
        expectedOutput: `Eigenvalues: [5.0, 2.0]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvals',
        code: `from scipy.linalg import eigvals

A = [[4.0, 1.0], [2.0, 3.0]]
vals = sorted([round(float(v.real), 4) for v in eigvals(A)], reverse=True)
print("SciPy roots of det(A - lam*I)=0:", vals)`,
        expectedOutput: `SciPy roots of det(A - lam*I)=0: [5.0, 2.0]`,
      },
    ],
  },

  d4t3: {
    useCaseTitle: 'Fast Graph Diffusion & Markov Chain k-Step Powers via Diagonalization',
    useCaseQuestion:
      'Propagate a 2-state Graph Neural Network / Markov transition operator M = [[0.8, 0.2], [0.1, 0.9]] for k = 4 diffusion steps using matrix power A^k = P D^k P^{-1}.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.matrix_power · torch.linalg.eig',
        code: `import torch

M = torch.tensor([[0.8, 0.2], [0.1, 0.9]])
M4 = torch.linalg.matrix_power(M, 4)
print("M^4 row 0:", [round(float(x), 4) for x in M4[0]])
print("M^4 row 1:", [round(float(x), 4) for x in M4[1]])`,
        expectedOutput: `M^4 row 0: [0.4934, 0.5066]
M^4 row 1: [0.2533, 0.7467]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eig · P @ diag(lambda^k) @ inv(P)',
        code: `import tensorflow as tf

M = tf.constant([[0.8, 0.2], [0.1, 0.9]], dtype=tf.complex64)
vals, P = tf.linalg.eig(M)
M4 = tf.math.real(P @ tf.linalg.diag(vals ** 4) @ tf.linalg.inv(P))
print("M^4:", [[round(float(v), 4) for v in row] for row in M4.numpy()])`,
        expectedOutput: `M^4: [[0.4934, 0.5066], [0.2533, 0.7467]]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.fractional_matrix_power / eig',
        code: `from scipy.linalg import fractional_matrix_power

M = [[0.8, 0.2], [0.1, 0.9]]
M4 = fractional_matrix_power(M, 4)
print("M^4:", [[round(float(v), 4) for v in row] for row in M4])`,
        expectedOutput: `M^4: [[0.4934, 0.5066], [0.2533, 0.7467]]`,
      },
    ],
  },

  d4t4: {
    useCaseTitle: 'RNN / SSM Hidden-State Gradient Stability via Spectral Radius ρ(W_hh)',
    useCaseQuestion:
      'Verify whether a recurrent layer transition matrix W_hh = [[0.6, 0.3], [-0.2, 0.5]] prevents exploding gradients over long sequences by checking ρ(W_hh) = max|λᵢ| < 1.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigvals · nn.RNN Stability Check',
        code: `import torch

W_hh = torch.tensor([[0.6, 0.3], [-0.2, 0.5]])
rho = float(torch.linalg.eigvals(W_hh).abs().max())
print("Spectral radius rho(W_hh):", round(rho, 4), "Stable (<1)?", rho < 1.0)`,
        expectedOutput: `Spectral radius rho(W_hh): 0.6 Stable (<1)? True`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigvals · tf.keras.layers.SimpleRNN Audit',
        code: `import tensorflow as tf

W_hh = tf.constant([[0.6, 0.3], [-0.2, 0.5]])
rho = float(tf.reduce_max(tf.abs(tf.linalg.eigvals(W_hh))))
print("Spectral radius rho:", round(rho, 4), "Contracting?", rho < 1.0)`,
        expectedOutput: `Spectral radius rho: 0.6 Contracting? True`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvals · Spectral Contraction',
        code: `from scipy.linalg import eigvals

W_hh = [[0.6, 0.3], [-0.2, 0.5]]
rho = max(abs(v) for v in eigvals(W_hh))
print("Spectral radius:", round(float(rho), 4))`,
        expectedOutput: `Spectral radius: 0.6`,
      },
    ],
  },

  d5t1: {
    useCaseTitle: 'Symmetric Covariance Spectral Decomposition A = Q Λ Qᵀ in PCA',
    useCaseQuestion:
      'Factorize symmetric covariance matrix A = [[5.0, 2.0], [2.0, 2.0]] into orthogonal eigenvectors Q and real eigenvalues Λ = diag(λ₁, λ₂), verifying Q Λ Qᵀ == A.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigh · Spectral Reconstruction',
        code: `import torch

A = torch.tensor([[5.0, 2.0], [2.0, 2.0]])
evals, Q = torch.linalg.eigh(A)
recon = Q @ torch.diag(evals) @ Q.T
print("Eigenvalues (Lambda):", [round(float(e), 4) for e in evals])
print("Reconstruction error:", round(float(torch.linalg.norm(A - recon)), 6))`,
        expectedOutput: `Eigenvalues (Lambda): [1.0, 6.0]
Reconstruction error: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigh',
        code: `import tensorflow as tf

A = tf.constant([[5.0, 2.0], [2.0, 2.0]])
evals, Q = tf.linalg.eigh(A)
recon = Q @ tf.linalg.diag(evals) @ tf.transpose(Q)
print("Lambda:", [round(float(e), 4) for e in evals.numpy()])
print("Max diff:", round(float(tf.reduce_max(tf.abs(A - recon))), 6))`,
        expectedOutput: `Lambda: [1.0, 6.0]
Max diff: 0.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.discriminant_analysis.QuadraticDiscriminantAnalysis / PCA',
        code: `from scipy.linalg import eigh

A = [[5.0, 2.0], [2.0, 2.0]]
evals, Q = eigh(A)
print("Real eigenvalues:", [round(float(e), 4) for e in evals])`,
        expectedOutput: `Real eigenvalues: [1.0, 6.0]`,
      },
    ],
  },

  d5t2: {
    useCaseTitle: 'Evaluating Anisotropic Quadratic Loss Curvature q(x) = xᵀAx',
    useCaseQuestion:
      'Evaluate quadratic loss bowl q(x) = xᵀAx for perturbation x = [1.0, 2.0]ᵀ on Hessian A = [[5.0, 2.0], [2.0, 2.0]] and compare against principal-axis squared projections.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.einsum("i,ij,j->", x, A, x)',
        code: `import torch

A = torch.tensor([[5.0, 2.0], [2.0, 2.0]])
x = torch.tensor([1.0, 2.0])
q = float(torch.einsum("i,ij,j->", x, A, x))
print("Quadratic form x^T A x:", round(q, 4))`,
        expectedOutput: `Quadratic form x^T A x: 21.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.einsum("i,ij,j->", x, A, x)',
        code: `import tensorflow as tf

A = tf.constant([[5.0, 2.0], [2.0, 2.0]])
x = tf.constant([1.0, 2.0])
q = float(tf.einsum("i,ij,j->", x, A, x))
print("TensorFlow q(x):", round(q, 4))`,
        expectedOutput: `TensorFlow q(x): 21.0`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigh · Principal Axis Form',
        code: `from scipy.linalg import eigh

A = [[5.0, 2.0], [2.0, 2.0]]
x = [1.0, 2.0]
q = sum(x[i] * A[i][j] * x[j] for i in range(2) for j in range(2))
evals, _ = eigh(A)
print("q(x):", round(q, 4), "Eig bounds:", [round(float(e), 4) for e in evals])`,
        expectedOutput: `q(x): 21.0 Eig bounds: [1.0, 6.0]`,
      },
    ],
  },

  d5t3: {
    useCaseTitle: 'Bounding Directional Loss Curvature (L-Smoothness) via Rayleigh Quotient',
    useCaseQuestion:
      'Compute the Rayleigh quotient R(A, x) = (xᵀAx)/(xᵀx) at gradient direction x = [1.0, 2.0]ᵀ for A = [[5.0, 2.0], [2.0, 2.0]] and confirm λₘᵢₙ=1.0 ≤ R ≤ λₘₐₓ=6.0.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.eigh · Rayleigh Quotient Bound',
        code: `import torch

A = torch.tensor([[5.0, 2.0], [2.0, 2.0]])
x = torch.tensor([1.0, 2.0])
rayleigh = float((x @ A @ x) / (x @ x))
evals = torch.linalg.eigvalsh(A)
print(f"Rayleigh={rayleigh:.4f}, Bounded in [{float(evals[0]):.1f}, {float(evals[1]):.1f}]")`,
        expectedOutput: `Rayleigh=4.2000, Bounded in [1.0, 6.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.eigvalsh · Directional Curvature',
        code: `import tensorflow as tf

A = tf.constant([[5.0, 2.0], [2.0, 2.0]])
x = tf.constant([1.0, 2.0])
num = tf.tensordot(x, tf.linalg.matvec(A, x), axes=1)
den = tf.tensordot(x, x, axes=1)
print("Rayleigh R(A, x):", round(float(num / den), 4))`,
        expectedOutput: `Rayleigh R(A, x): 4.2`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.sparse.linalg.eigsh (Top Eigenvalue Bound)',
        code: `from scipy.linalg import eigvalsh

A = [[5.0, 2.0], [2.0, 2.0]]
x = [1.0, 2.0]
num = sum(x[i] * A[i][j] * x[j] for i in range(2) for j in range(2))
den = sum(v * v for v in x)
vals = eigvalsh(A)
print(f"R={num/den:.4f}, lam_min={vals[0]:.1f}, lam_max={vals[1]:.1f}")`,
        expectedOutput: `R=4.2000, lam_min=1.0, lam_max=6.0`,
      },
    ],
  },

  d5t4: {
    useCaseTitle: 'Classifying Neural Saddle Points Using Exact Autodiff Hessians',
    useCaseQuestion:
      'Compute the Hessian at critical point w = [0.0, 0.0] for loss L(w) = 2 w₀² - w₁² and classify it as a strict minimum, maximum, or saddle point via eigenvalue signs.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd.functional.hessian · torch.linalg.eigvalsh',
        code: `import torch

w = torch.tensor([0.0, 0.0], requires_grad=True)
def loss_fn(v):
    return 2.0 * v[0]**2 - 1.0 * v[1]**2
H = torch.autograd.functional.hessian(loss_fn, w)
evals = torch.linalg.eigvalsh(H)
kind = "Saddle" if (evals.min() < 0 < evals.max()) else "Local Min"
print("Hessian eigvals:", [round(float(e), 4) for e in evals], "->", kind)`,
        expectedOutput: `Hessian eigvals: [-2.0, 4.0] -> Saddle`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape (Nested Hessian) · tf.linalg.eigvalsh',
        code: `import tensorflow as tf

w = tf.Variable([0.0, 0.0], dtype=tf.float32)
with tf.GradientTape() as outer:
    with tf.GradientTape() as inner:
        loss = 2.0 * w[0]**2 - w[1]**2
    grad = inner.gradient(loss, w)
H = outer.jacobian(grad, w)
evals = tf.linalg.eigvalsh(H)
print("TF Hessian eigvals:", [round(float(e), 4) for e in evals.numpy()], "-> Saddle Point")`,
        expectedOutput: `TF Hessian eigvals: [-2.0, 4.0] -> Saddle Point`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.eigvalsh · Second-Derivative Test',
        code: `from scipy.linalg import eigvalsh

H = [[4.0, 0.0], [0.0, -2.0]]
evals = eigvalsh(H)
print("Mixed signs detected -> Saddle:", [round(float(e), 4) for e in evals])`,
        expectedOutput: `Mixed signs detected -> Saddle: [-2.0, 4.0]`,
      },
    ],
  },

  d6t1: {
    useCaseTitle: 'SVD Factorization of Rectangular User-Item / Document Matrices',
    useCaseQuestion:
      'Factorize rectangular embedding interaction matrix A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]] (3×2) into U, Σ, Vᵀ across PyTorch, TensorFlow, and Scikit-Learn TruncatedSVD.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd(full_matrices=False)',
        code: `import torch

A = torch.tensor([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
U, S, Vh = torch.linalg.svd(A, full_matrices=False)
recon_err = torch.linalg.norm(A - U @ torch.diag(S) @ Vh)
print("Singular values:", [round(float(s), 4) for s in S])
print("Recon error:", round(float(recon_err), 6))`,
        expectedOutput: `Singular values: [3.2907, 2.2741]
Recon error: 0.0`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd',
        code: `import tensorflow as tf

A = tf.constant([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
S, U, V = tf.linalg.svd(A)
print("TF Singular values:", [round(float(s), 4) for s in S.numpy()])`,
        expectedOutput: `TF Singular values: [3.2907, 2.2741]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD',
        code: `from sklearn.decomposition import TruncatedSVD

A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]]
svd = TruncatedSVD(n_components=2).fit(A)
print("Sklearn singular values:", [round(float(s), 4) for s in svd.singular_values_])`,
        expectedOutput: `Sklearn singular values: [3.2907, 2.2741]`,
      },
    ],
  },

  d6t2: {
    useCaseTitle: 'Geometric Rotate-Stretch-Rotate Action of SVD in Representation Spaces',
    useCaseQuestion:
      'Trace how A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]] transforms vector x = [1.0, 1.0]^T via the three SVD steps: (1) Vᵀx, (2) Σ(Vᵀx), and (3) U(ΣVᵀx).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd · 3-Step Pipeline',
        code: `import torch

A = torch.tensor([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
x = torch.tensor([1.0, 1.0])
U, S, Vh = torch.linalg.svd(A, full_matrices=False)
step1 = Vh @ x
step2 = S * step1
step3 = U @ step2
print("Ax direct:", [round(float(v), 4) for v in A @ x])
print("U(S(V^T x)):", [round(float(v), 4) for v in step3])`,
        expectedOutput: `Ax direct: [4.0, 2.0, 0.0]
U(S(V^T x)): [4.0, 2.0, 0.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Stepwise Geometric Action',
        code: `import tensorflow as tf

A = tf.constant([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
x = tf.constant([1.0, 1.0])
s, u, v = tf.linalg.svd(A)
y = tf.linalg.matvec(u, s * tf.linalg.matvec(tf.transpose(v), x))
print("3-Step output:", [round(float(val), 4) for val in y.numpy()])`,
        expectedOutput: `3-Step output: [4.0, 2.0, 0.0]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.svd',
        code: `from scipy.linalg import svd

A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]]
U, S, Vt = svd(A, full_matrices=False)
print("Stretch scales Sigma:", [round(float(s), 4) for s in S])`,
        expectedOutput: `Stretch scales Sigma: [3.2907, 2.2741]`,
      },
    ],
  },

  d6t3: {
    useCaseTitle: 'Connecting Gram Matrices AᵀA to Singular Values Without Forming Covariance Bloat',
    useCaseQuestion:
      'Show that the square roots of eigenvalues of Gram matrix AᵀA match the singular values of A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]].',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svdvals vs torch.linalg.eigvalsh(A.T @ A)',
        code: `import torch

A = torch.tensor([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
sv = torch.linalg.svdvals(A)
gram_sv = torch.sqrt(torch.linalg.eigvalsh(A.T @ A)).flip(0)
print("svdvals(A):", [round(float(s), 4) for s in sv])
print("sqrt(eig(A^T A)):", [round(float(s), 4) for s in gram_sv])`,
        expectedOutput: `svdvals(A): [3.2907, 2.2741]
sqrt(eig(A^T A)): [3.2907, 2.2741]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · tf.linalg.eigvalsh',
        code: `import tensorflow as tf

A = tf.constant([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
s = tf.linalg.svd(A, compute_uv=False)
g = tf.sqrt(tf.linalg.eigvalsh(tf.matmul(A, A, transpose_a=True)))
print("Direct SVD:", [round(float(v), 4) for v in s.numpy()])
print("Gram sqrt:", sorted([round(float(v), 4) for v in g.numpy()], reverse=True))`,
        expectedOutput: `Direct SVD: [3.2907, 2.2741]
Gram sqrt: [3.2907, 2.2741]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.svdvals · eigh',
        code: `from scipy.linalg import svdvals

A = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]]
print("Singular values:", [round(float(s), 4) for s in svdvals(A)])`,
        expectedOutput: `Singular values: [3.2907, 2.2741]`,
      },
    ],
  },

  d6t4: {
    useCaseTitle: 'Latent Semantic Analysis (LSA) & Moore-Penrose Pseudoinverse Regression',
    useCaseQuestion:
      'Solve overdetermined linear feature regression A w = y with A = [[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]] and y = [3.0, 1.0, 2.0]^T via Moore-Penrose pseudoinverse A⁺, and compress with TruncatedSVD.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.pinv',
        code: `import torch

A = torch.tensor([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
y = torch.tensor([3.0, 1.0, 2.0])
w = torch.linalg.pinv(A) @ y
print("Pseudoinverse solution A^+ y:", [round(float(x), 4) for x in w])`,
        expectedOutput: `Pseudoinverse solution A^+ y: [1.0, 2.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.pinv',
        code: `import tensorflow as tf

A = tf.constant([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
y = tf.constant([[3.0], [1.0], [2.0]])
w = tf.linalg.pinv(A) @ y
print("TF pinv weights:", [round(float(x), 4) for x in tf.reshape(w, [-1]).numpy()])`,
        expectedOutput: `TF pinv weights: [1.0, 2.0]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD (LSA Projection)',
        code: `from sklearn.decomposition import TruncatedSVD

A = [[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]]
lsa = TruncatedSVD(n_components=1).fit_transform(A)
print("Rank-1 LSA doc scores:", [round(float(x), 4) for x in lsa.ravel()])`,
        expectedOutput: `Rank-1 LSA doc scores: [1.4142, 0.7071, 0.7071]`,
      },
    ],
  },

  d7t1: {
    useCaseTitle: 'Rank-1 Outer Product Weight Compression in Linear Layers',
    useCaseQuestion:
      'Decompose a 2×2 weight block W = [[3.0, 1.0], [1.0, 3.0]] into rank-1 outer product σ₁ u₁ v₁ᵀ and inspect how much energy the leading rank-1 factor retains.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd · Rank-1 Outer Product',
        code: `import torch

W = torch.tensor([[3.0, 1.0], [1.0, 3.0]])
U, S, Vh = torch.linalg.svd(W)
W1 = S[0] * torch.outer(U[:, 0], Vh[0, :])
energy = (S[0]**2) / (S**2).sum() * 100.0
print("Rank-1 approx:", [[round(float(x), 4) for x in r] for r in W1])
print("Energy captured:", round(float(energy), 1), "%")`,
        expectedOutput: `Rank-1 approx: [[2.0, 2.0], [2.0, 2.0]]
Energy captured: 80.0 %`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · tf.einsum("i,j->ij")',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [1.0, 3.0]])
S, U, V = tf.linalg.svd(W)
W1 = S[0] * tf.einsum("i,j->ij", U[:, 0], V[:, 0])
print("Rank-1 approximation:", [[round(float(x), 4) for x in r] for r in W1.numpy()])`,
        expectedOutput: `Rank-1 approximation: [[2.0, 2.0], [2.0, 2.0]]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD(n_components=1)',
        code: `from sklearn.decomposition import TruncatedSVD

W = [[3.0, 1.0], [1.0, 3.0]]
svd = TruncatedSVD(n_components=1).fit(W)
W1 = svd.inverse_transform(svd.transform(W))
print("TruncatedSVD W1:", [[round(float(x), 4) for x in r] for r in W1])`,
        expectedOutput: `TruncatedSVD W1: [[2.0, 2.0], [2.0, 2.0]]`,
      },
    ],
  },

  d7t2: {
    useCaseTitle: 'Eckart-Young Optimality Verification for Quantized/Pruned Weight Matrices',
    useCaseQuestion:
      'Compare rank-1 truncated SVD W₁ against a naive zeroed-column approximation on W = [[3.0, 1.0], [1.0, 3.0]] to verify Eckart-Young global Frobenius optimality.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.svd · Frobenius Error Proof',
        code: `import torch

W = torch.tensor([[3.0, 1.0], [1.0, 3.0]])
U, S, Vh = torch.linalg.svd(W)
W1_opt = S[0] * torch.outer(U[:, 0], Vh[0, :])
W1_naive = torch.tensor([[3.0, 0.0], [1.0, 0.0]])
print("SVD rank-1 error:", round(float(torch.linalg.norm(W - W1_opt)), 4))
print("Naive col-prune err:", round(float(torch.linalg.norm(W - W1_naive)), 4))`,
        expectedOutput: `SVD rank-1 error: 2.0
Naive col-prune err: 3.1623`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Optimal Rank-k Matrix',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [1.0, 3.0]])
S, U, V = tf.linalg.svd(W)
W1 = S[0] * tf.tensordot(U[:, 0], V[:, 0], axes=0)
print("Optimal ||W - W1||_F:", round(float(tf.norm(W - W1)), 4))`,
        expectedOutput: `Optimal ||W - W1||_F: 2.0`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD',
        code: `from sklearn.decomposition import TruncatedSVD

W = [[3.0, 1.0], [1.0, 3.0]]
svd = TruncatedSVD(n_components=1).fit(W)
print("Singular value kept:", round(float(svd.singular_values_[0]), 4))`,
        expectedOutput: `Singular value kept: 4.0`,
      },
    ],
  },

  d7t3: {
    useCaseTitle: 'Measuring Exact Spectral & Frobenius Truncation Error Bounds',
    useCaseQuestion:
      'For weight matrix W = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]] with singular values [3.2907, 2.2741], verify that rank-1 truncation has exact Spectral error σ₂ = 2.2741.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.linalg.norm(ord=2) · Singular Value Tail Bound',
        code: `import torch

W = torch.tensor([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
U, S, Vh = torch.linalg.svd(W, full_matrices=False)
W1 = S[0] * torch.outer(U[:, 0], Vh[0, :])
spec_err = float(torch.linalg.matrix_norm(W - W1, ord=2))
print("Exact ||W - W1||_2:", round(spec_err, 4), "== sigma_2:", round(float(S[1]), 4))`,
        expectedOutput: `Exact ||W - W1||_2: 2.2741 == sigma_2: 2.2741`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.linalg.svd · Tail Energy Error',
        code: `import tensorflow as tf

W = tf.constant([[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]])
S, U, V = tf.linalg.svd(W)
W1 = S[0] * tf.einsum("i,j->ij", U[:, 0], V[:, 0])
frob_err = float(tf.norm(W - W1))
print("||W - W1||_F:", round(frob_err, 4), "== sigma_2:", round(float(S[1]), 4))`,
        expectedOutput: `||W - W1||_F: 2.2741 == sigma_2: 2.2741`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.linalg.svdvals · Error Tail Audit',
        code: `from scipy.linalg import svdvals

W = [[3.0, 1.0], [0.0, 2.0], [-1.0, 1.0]]
s = svdvals(W)
print("Guaranteed rank-1 error:", round(float(s[1]), 4))`,
        expectedOutput: `Guaranteed rank-1 error: 2.2741`,
      },
    ],
  },

  d7t4: {
    useCaseTitle: 'Implementing a Parameter-Efficient LoRA Linear Adapter (r = 8 on 512×512)',
    useCaseQuestion:
      'Replace full fine-tuning of a 512×512 Transformer projection with a frozen base W₀ plus trainable rank-8 LoRA factor (α/r) B A, measuring trainable parameter reduction.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.Module · LoRA B @ A Adapter',
        code: `import torch
import torch.nn as nn

class LoRALinear(nn.Module):
    def __init__(self, d_in=512, d_out=512, r=8, alpha=16):
        super().__init__()
        self.base = nn.Linear(d_in, d_out, bias=False)
        self.base.weight.requires_grad_(False)
        self.A = nn.Parameter(torch.randn(r, d_in) * 0.01)
        self.B = nn.Parameter(torch.zeros(d_out, r))
        self.scale = alpha / r
    def forward(self, x):
        return self.base(x) + self.scale * ((x @ self.A.T) @ self.B.T)

m = LoRALinear()
total = m.base.weight.numel()
trainable = sum(p.numel() for p in m.parameters() if p.requires_grad)
print(f"Base={total}, LoRA trainable={trainable}, Reduction={(1-trainable/total)*100:.2f}%")`,
        expectedOutput: `Base=262144, LoRA trainable=8192, Reduction=96.88%`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.layers.Layer · Frozen Base + Low-Rank Adapter',
        code: `import tensorflow as tf

class LoRADense(tf.keras.layers.Layer):
    def __init__(self, units=512, r=8, alpha=16):
        super().__init__()
        self.base = tf.keras.layers.Dense(units, use_bias=False, trainable=False)
        self.lora_a = tf.keras.layers.Dense(r, use_bias=False)
        self.lora_b = tf.keras.layers.Dense(units, use_bias=False, kernel_initializer="zeros")
        self.scale = alpha / r
    def call(self, x):
        return self.base(x) + self.scale * self.lora_b(self.lora_a(x))

layer = LoRADense()
_ = layer(tf.zeros((1, 512)))
tr = sum(tf.size(v).numpy() for v in layer.trainable_variables)
print(f"Keras LoRA trainable params: {tr} vs 262144 ({(1-tr/262144)*100:.2f}% saved)")`,
        expectedOutput: `Keras LoRA trainable params: 8192 vs 262144 (96.88% saved)`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.decomposition.TruncatedSVD (Rank-k Weight Factorization)',
        code: `from sklearn.decomposition import TruncatedSVD

W_delta = [[3.0, 1.0, 0.0], [1.0, 3.0, 0.0], [0.0, 0.0, 0.1]]
svd = TruncatedSVD(n_components=1).fit(W_delta)
print("Rank-1 dominant singular value:", round(float(svd.singular_values_[0]), 4))`,
        expectedOutput: `Rank-1 dominant singular value: 4.0`,
      },
    ],
  },

  d8t1: {
    useCaseTitle: 'Denominator-Layout Gradient Verification with Autograd & Finite Differences',
    useCaseQuestion:
      'Verify that PyTorch autograd and TensorFlow GradientTape return gradients matching the exact denominator-layout shape of parameter vector w = [0.5, -0.3, 0.2]^T for L(w) = 0.5 ||Xw + b - y||².',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd · loss.backward()',
        code: `import torch

w = torch.tensor([0.5, -0.3, 0.2], requires_grad=True)
x = torch.tensor([1.0, 2.0, -1.0])
y_true = 1.0
loss = 0.5 * (torch.dot(x, w) - y_true) ** 2
loss.backward()
print("w shape:", tuple(w.shape), "grad shape:", tuple(w.grad.shape))
print("grad:", [round(float(g), 4) for g in w.grad])`,
        expectedOutput: `w shape: (3,) grad shape: (3,)
grad: [-1.3, -2.6, 1.3]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape',
        code: `import tensorflow as tf

w = tf.Variable([0.5, -0.3, 0.2])
x = tf.constant([1.0, 2.0, -1.0])
with tf.GradientTape() as tape:
    loss = 0.5 * tf.square(tf.tensordot(x, w, axes=1) - 1.0)
grad = tape.gradient(loss, w)
print("TF grad shape:", tuple(grad.shape), "values:", [round(float(g), 4) for g in grad.numpy()])`,
        expectedOutput: `TF grad shape: (3,) values: [-1.3, -2.6, 1.3]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime',
        code: `from scipy.optimize import approx_fprime

x = [1.0, 2.0, -1.0]
f = lambda w: 0.5 * (sum(a * b for a, b in zip(x, w)) - 1.0) ** 2
g = approx_fprime([0.5, -0.3, 0.2], f, 1e-7)
print("Finite-diff grad:", [round(float(v), 4) for v in g])`,
        expectedOutput: `Finite-diff grad: [-1.3, -2.6, 1.3]`,
      },
    ],
  },

  d8t2: {
    useCaseTitle: 'Exact Matrix Quadratic Gradient ∇ₓ(xᵀAx) = 2Ax in Energy Models',
    useCaseQuestion:
      'Compute gradient of symmetric quadratic energy E(x) = xᵀAx for A = [[5.0, 2.0], [2.0, 2.0]] at x = [1.0, 2.0]^T using autograd and compare against the closed-form identity 2Ax.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'torch.autograd · Quadratic Identity Check',
        code: `import torch

A = torch.tensor([[5.0, 2.0], [2.0, 2.0]])
x = torch.tensor([1.0, 2.0], requires_grad=True)
E = x @ A @ x
E.backward()
analytic = 2.0 * (A @ x.detach())
print("Autograd:", [round(float(v), 4) for v in x.grad])
print("2 A x:   ", [round(float(v), 4) for v in analytic])`,
        expectedOutput: `Autograd: [18.0, 12.0]
2 A x:    [18.0, 12.0]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape · Quadratic Form Derivative',
        code: `import tensorflow as tf

A = tf.constant([[5.0, 2.0], [2.0, 2.0]])
x = tf.Variable([1.0, 2.0])
with tf.GradientTape() as tape:
    E = tf.tensordot(x, tf.linalg.matvec(A, x), axes=1)
grad = tape.gradient(E, x)
print("TF Autograd:", [round(float(v), 4) for v in grad.numpy()])`,
        expectedOutput: `TF Autograd: [18.0, 12.0]`,
      },
      {
        library: 'SciPy',
        apiHighlight: 'scipy.optimize.approx_fprime (Quadratic Gradient Check)',
        code: `from scipy.optimize import approx_fprime

A = [[5.0, 2.0], [2.0, 2.0]]
E = lambda x: sum(x[i] * A[i][j] * x[j] for i in range(2) for j in range(2))
grad = approx_fprime([1.0, 2.0], E, 1e-7)
print("SciPy numerical grad (== 2Ax):", [round(float(v), 4) for v in grad])`,
        expectedOutput: `SciPy numerical grad (== 2Ax): [18.0, 12.0]`,
      },
    ],
  },

  d8t3: {
    useCaseTitle: 'Verifying Dense Layer Backpropagation ∂L/∂W = XᵀG in PyTorch & TensorFlow',
    useCaseQuestion:
      'For batch X = [[1, 2, -1], [0, 1, 2]] (2×3), weights W = [[0.5, -0.3], [0.2, 0.4], [-0.1, 0.6]] (3×2), bias b = [0.1, -0.2], targets Y = I₂, verify that autograd produces exact ∂L/∂W matching Xᵀ(Z - Y).',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.Linear · Backprop Gradient Verification',
        code: `import torch

X = torch.tensor([[1.0, 2.0, -1.0], [0.0, 1.0, 2.0]])
W = torch.tensor([[0.5, -0.3], [0.2, 0.4], [-0.1, 0.6]], requires_grad=True)
b = torch.tensor([0.1, -0.2], requires_grad=True)
Y = torch.eye(2)
Z = X @ W + b
loss = 0.5 * ((Z - Y) ** 2).sum()
loss.backward()
print("Loss:", round(float(loss), 4))
print("dW row 0:", [round(float(v), 4) for v in W.grad[0]])`,
        expectedOutput: `Loss: 0.135
dW row 0: [0.1, -0.3]`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.GradientTape · Dense Kernel Gradient',
        code: `import tensorflow as tf

X = tf.constant([[1.0, 2.0, -1.0], [0.0, 1.0, 2.0]])
W = tf.Variable([[0.5, -0.3], [0.2, 0.4], [-0.1, 0.6]])
b = tf.Variable([0.1, -0.2])
Y = tf.eye(2)
with tf.GradientTape() as tape:
    loss = 0.5 * tf.reduce_sum(tf.square(X @ W + b - Y))
dW, db = tape.gradient(loss, [W, b])
print("dW:", [[round(float(v), 4) for v in row] for row in dW.numpy()])`,
        expectedOutput: `dW: [[0.1, -0.3], [0.3, -0.2], [0.1, 1.1]]`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.neural_network.MLPRegressor (SGD Weight Step)',
        code: `from sklearn.neural_network import MLPRegressor

X = [[1.0, 2.0, -1.0], [0.0, 1.0, 2.0]]
Y = [[1.0, 0.0], [0.0, 1.0]]
mlp = MLPRegressor(hidden_layer_sizes=(), activation="identity", solver="sgd", max_iter=200, random_state=0).fit(X, Y)
print("MLP fitted coef shape:", mlp.coefs_[0].shape)`,
        expectedOutput: `MLP fitted coef shape: (3, 2)`,
      },
    ],
  },

  d8t4: {
    useCaseTitle: 'Auditing Batched Tensor Shapes Across Multi-Layer Linear Backprop',
    useCaseQuestion:
      'Use the Golden Dimension Rule on a batched input (B=8, d_in=64) -> Dense(64, 32) -> Dense(32, 10) to confirm ∂L/∂W matches W.shape and ∂L/∂X matches X.shape in PyTorch and TensorFlow.',
    implementations: [
      {
        library: 'PyTorch',
        apiHighlight: 'nn.Sequential · Parameter & Input Gradient Shapes',
        code: `import torch
import torch.nn as nn

X = torch.randn(8, 64, requires_grad=True)
net = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
out = net(X).sum()
out.backward()
print("dX shape:", tuple(X.grad.shape), "W1 grad shape:", tuple(net[0].weight.grad.shape))`,
        expectedOutput: `dX shape: (8, 64) W1 grad shape: (32, 64)`,
      },
      {
        library: 'TensorFlow',
        apiHighlight: 'tf.keras.Sequential · Gradient Shape Verification',
        code: `import tensorflow as tf

X = tf.Variable(tf.random.normal((8, 64)))
net = tf.keras.Sequential([tf.keras.layers.Dense(32, activation="relu"), tf.keras.layers.Dense(10)])
with tf.GradientTape() as tape:
    loss = tf.reduce_sum(net(X))
grads = tape.gradient(loss, [X] + net.trainable_variables)
print("dX shape:", tuple(grads[0].shape), "W1 grad shape:", tuple(grads[1].shape))`,
        expectedOutput: `dX shape: (8, 64) W1 grad shape: (64, 32)`,
      },
      {
        library: 'Scikit-Learn',
        apiHighlight: 'sklearn.neural_network.MLPClassifier (Layer Weight Shapes)',
        code: `from sklearn.neural_network import MLPClassifier

X = [[float(i == j) for j in range(8)] for i in range(8)]
y = [0, 1, 0, 1, 0, 1, 0, 1]
clf = MLPClassifier(hidden_layer_sizes=(4,), max_iter=5, random_state=0).fit(X, y)
print("Layer coef shapes:", [c.shape for c in clf.coefs_])`,
        expectedOutput: `Layer coef shapes: [(8, 4), (4, 1)]`,
      },
    ],
  },
};
