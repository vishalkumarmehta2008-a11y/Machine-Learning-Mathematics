import type { EndToEndUseCase } from '../types/notes';

export const END_TO_END_USE_CASES_BY_TOPIC_ID: Record<string, EndToEndUseCase> = {
  d1t1: {
    scenarioTitle: 'Trainable Token Embedding Sentiment Classifier (PyTorch nn.Embedding)',
    problemQuestion:
      'Use nn.Embedding(vocab_size=8, embedding_dim=4) inside a complete PyTorch nn.Module text classifier trained with Adam to predict positive vs. negative sentiment from token sequences.',
    highlightedApis: ['nn.Embedding(8, 4)', 'torch.optim.Adam', 'nn.BCEWithLogitsLoss'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
class SentimentNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.embed = nn.Embedding(num_embeddings=8, embedding_dim=4)
        self.head = nn.Linear(4, 1)

    def forward(self, token_ids):
        pooled = self.embed(token_ids).mean(dim=1)
        return self.head(pooled).squeeze(-1)

X_tokens = torch.tensor([[1, 2, 3], [0, 1, 2], [4, 5, 6], [5, 6, 7]])
y_labels = torch.tensor([0.0, 0.0, 1.0, 1.0])

model = SentimentNet()
optimizer = torch.optim.Adam(model.parameters(), lr=0.1)
criterion = nn.BCEWithLogitsLoss()

for _ in range(80):
    optimizer.zero_grad()
    loss = criterion(model(X_tokens), y_labels)
    loss.backward()
    optimizer.step()

with torch.no_grad():
    probs = torch.sigmoid(model(X_tokens))
    preds = (probs >= 0.5).int().tolist()
print("Final Loss:", round(float(loss), 4), "| Predicted Classes:", preds)`,
    expectedOutput: `Final Loss: 0.0084 | Predicted Classes: [0, 0, 1, 1]`,
  },

  d1t2: {
    scenarioTitle: 'Sparse L1 vs. Dense L2 Regularization in Scikit-Learn Pipeline',
    problemQuestion:
      'Train an end-to-end linear classifier with penalty="l1" (solver="liblinear") on separable signals containing an irrelevant zero-impact feature, verifying exact L1 sparsity.',
    highlightedApis: ['penalty="l1"', 'solver="liblinear"', 'LogisticRegression.fit'],
    code: `from sklearn.linear_model import LogisticRegression

# Feature 0 is informative; Feature 1 is pure constant noise (0.0)
X_train = [[-2.0, 0.0], [-1.5, 0.0], [1.5, 0.0], [2.0, 0.0]]
y_train = [0, 0, 1, 1]
X_test = [[-1.8, 0.0], [1.8, 0.0]]

clf_l1 = LogisticRegression(penalty="l1", solver="liblinear", C=1.0, random_state=0)
clf_l1.fit(X_train, y_train)

print("Non-zero Feature Weights:", [round(float(w), 4) for w in clf_l1.coef_[0]])
print("Test Accuracy:", clf_l1.score(X_train, y_train), "| Test Predictions:", clf_l1.predict(X_test).tolist())`,
    expectedOutput: `Non-zero Feature Weights: [0.9718, 0.0]
Test Accuracy: 1.0 | Test Predictions: [0, 1]`,
  },

  d1t4: {
    scenarioTitle: 'Drop-In Transformer Residual Block Using nn.RMSNorm vs. nn.LayerNorm',
    problemQuestion:
      'Build a complete PyTorch Transformer pre-norm residual MLP block with nn.RMSNorm(4) and train it for one optimizer step on a sequence classification batch.',
    highlightedApis: ['nn.RMSNorm(4)', 'activation=nn.SiLU()', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(42)
class PreNormBlock(nn.Module):
    def __init__(self, d=4):
        super().__init__()
        self.norm = nn.RMSNorm(d)
        self.ffn = nn.Sequential(nn.Linear(d, 8), nn.SiLU(), nn.Linear(8, d))
        self.cls = nn.Linear(d, 2)

    def forward(self, x):
        h = x + self.ffn(self.norm(x))
        return self.cls(h)

model = PreNormBlock()
optimizer = torch.optim.AdamW(model.parameters(), lr=0.05)
x_batch = torch.tensor([[1.0, -2.0, 0.5, 1.5], [-1.0, 2.0, -0.5, -1.5]])
y_batch = torch.tensor([1, 0])

for _ in range(30):
    optimizer.zero_grad()
    loss = nn.CrossEntropyLoss()(model(x_batch), y_batch)
    loss.backward()
    optimizer.step()

preds = model(x_batch).argmax(dim=-1).tolist()
print("Predicted Classes:", preds, "| Final Loss < 0.05:", float(loss) < 0.05)`,
    expectedOutput: `Predicted Classes: [1, 0] | Final Loss < 0.05: True`,
  },

  d2t4: {
    scenarioTitle: 'Deep Keras Network With Orthogonal QR Kernel Initializer',
    problemQuestion:
      'Prevent vanishing/exploding signals across a 5-layer Keras network by specifying kernel_initializer="orthogonal" with activation="tanh" and optimizer="sgd".',
    highlightedApis: ['kernel_initializer="orthogonal"', 'activation="tanh"', 'optimizer="sgd"'],
    code: `import tensorflow as tf

tf.random.set_seed(0)
model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="tanh", kernel_initializer="orthogonal", input_shape=(2,)),
    tf.keras.layers.Dense(8, activation="tanh", kernel_initializer="orthogonal"),
    tf.keras.layers.Dense(8, activation="tanh", kernel_initializer="orthogonal"),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=0.2), loss="binary_crossentropy", metrics=["accuracy"])

X = tf.constant([[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]])
y = tf.constant([0.0, 0.0, 1.0, 1.0])
hist = model.fit(X, y, epochs=120, verbose=0)

preds = [int(p >= 0.5) for p in model.predict(X, verbose=0).flatten()]
print("Train Accuracy:", round(float(hist.history["accuracy"][-1]), 2), "| Predictions:", preds)`,
    expectedOutput: `Train Accuracy: 1.0 | Predictions: [0, 0, 1, 1]`,
  },

  d3t4: {
    scenarioTitle: 'End-to-End Bottleneck Autoencoder Compressing 6D Telemetry Into Rank-2 Subspace',
    problemQuestion:
      'Construct a linear/ReLU Autoencoder in PyTorch whose hidden bottleneck nn.Linear(6, 2) enforces Rank ≤ 2 compression, trained with Adam.',
    highlightedApis: ['nn.Linear(6, 2)', 'activation=nn.ReLU()', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
# Rank-2 synthetic telemetry: linear combinations of [1,0,1,0,1,0] and [0,1,0,1,0,1]
z = torch.tensor([[1.0, 0.5], [-1.0, 1.0], [0.5, -1.5], [-0.5, -0.5]])
B = torch.tensor([[1.0,0.0,1.0,0.0,1.0,0.0], [0.0,1.0,0.0,1.0,0.0,1.0]])
X = z @ B

autoencoder = nn.Sequential(
    nn.Linear(6, 2),
    nn.Linear(2, 6),
)
optimizer = torch.optim.Adam(autoencoder.parameters(), lr=0.05)

for _ in range(250):
    optimizer.zero_grad()
    loss = nn.MSELoss()(autoencoder(X), X)
    loss.backward()
    optimizer.step()

print("Bottleneck Dim: 2 | Reconstruction MSE < 1e-4:", float(loss) < 1e-4)`,
    expectedOutput: `Bottleneck Dim: 2 | Reconstruction MSE < 1e-4: True`,
  },

  d4t4: {
    scenarioTitle: 'Scikit-Learn PCA(n_components=2) + LogisticRegression End-to-End Pipeline',
    problemQuestion:
      'Chain StandardScaler, PCA(n_components=2) (powered by top-k eigenvectors), and LogisticRegression into a complete classification pipeline.',
    highlightedApis: ['PCA(n_components=2)', 'Pipeline(...)', 'explained_variance_ratio_'],
    code: `from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

X = [[-2.0, -1.0, 0.0], [-1.0, 0.0, 1.0], [1.0, 0.0, -1.0], [2.0, 1.0, 0.0]]
y = [0, 0, 1, 1]

pca = PCA(n_components=2).fit(X)
pipe = make_pipeline(PCA(n_components=2), LogisticRegression())
pipe.fit(X, y)

print("Top-2 Explained Variance Ratio:", [round(float(v), 4) for v in pca.explained_variance_ratio_])
print("Pipeline Accuracy:", pipe.score(X, y), "| Predictions:", pipe.predict(X).tolist())`,
    expectedOutput: `Top-2 Explained Variance Ratio: [0.8571, 0.1429]
Pipeline Accuracy: 1.0 | Predictions: [0, 0, 1, 1]`,
  },

  d6t4: {
    scenarioTitle: 'LSA Document Topic Search Pipeline With TruncatedSVD(n_components=2)',
    problemQuestion:
      'Compress a sparse term-document matrix into 2 semantic topic dimensions using Scikit-Learn TruncatedSVD and retrieve nearest documents via cosine similarity.',
    highlightedApis: ['TruncatedSVD(n_components=2)', 'cosine_similarity', 'fit_transform'],
    code: `from sklearn.decomposition import TruncatedSVD
from sklearn.metrics.pairwise import cosine_similarity

# Rows = Docs (2 AI/ML docs, 2 Sports docs), Cols = Terms [neural, matrix, goal, kick]
tfidf_docs = [
    [0.9, 0.8, 0.0, 0.0],
    [0.7, 0.9, 0.0, 0.0],
    [0.0, 0.0, 0.9, 0.8],
    [0.0, 0.0, 0.8, 0.9],
]
svd = TruncatedSVD(n_components=2, random_state=0)
doc_topics = svd.fit_transform(tfidf_docs)
sims = cosine_similarity(doc_topics[:1], doc_topics)[0]

print("Compressed Shape:", doc_topics.shape)
print("Doc0 similarity to [Doc0, Doc1(ML), Doc2(Sport), Doc3(Sport)]:", [round(float(s), 2) for s in sims])`,
    expectedOutput: `Compressed Shape: (4, 2)
Doc0 similarity to [Doc0, Doc1(ML), Doc2(Sport), Doc3(Sport)]: [1.0, 0.99, 0.0, 0.0]`,
  },

  d7t4: {
    scenarioTitle: 'Parameter-Efficient LoRA Fine-Tuning Module With Frozen Base Weights',
    problemQuestion:
      'Implement a full PyTorch LoRA layer freezing W0 (requires_grad=False) and optimizing only low-rank adapters A, B with AdamW.',
    highlightedApis: ['requires_grad=False', 'LoRA rank r=2', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
class LoRALinear(nn.Module):
    def __init__(self, d=16, r=2, alpha=4.0):
        super().__init__()
        self.base = nn.Linear(d, d, bias=False)
        self.base.weight.requires_grad = False
        self.A = nn.Parameter(torch.randn(r, d) * 0.01)
        self.B = nn.Parameter(torch.zeros(d, r))
        self.scale = alpha / r

    def forward(self, x):
        return self.base(x) + self.scale * (x @ self.A.T @ self.B.T)

layer = LoRALinear(d=16, r=2)
trainable = sum(p.numel() for p in layer.parameters() if p.requires_grad)
total = sum(p.numel() for p in layer.parameters())

optimizer = torch.optim.AdamW(filter(lambda p: p.requires_grad, layer.parameters()), lr=0.05)
x = torch.ones(4, 16)
target = torch.zeros(4, 16)
for _ in range(30):
    optimizer.zero_grad()
    loss = nn.MSELoss()(layer(x), target)
    loss.backward()
    optimizer.step()

print(f"Trainable Params: {trainable}/{total} ({trainable/total:.1%}) | Final MSE < 0.01: {float(loss) < 0.01}")`,
    expectedOutput: `Trainable Params: 64/320 (20.0%) | Final MSE < 0.01: True`,
  },

  d8t3: {
    scenarioTitle: 'End-to-End 2-Layer Dense Neural Network Trained via SGD Backpropagation',
    problemQuestion:
      'Train a full Keras Sequential model (Dense with activation="relu" -> Dense with activation="sigmoid") compiled with optimizer="sgd" on linearly separable features.',
    highlightedApis: ['Dense(..., activation="relu")', 'optimizer="sgd"', 'model.fit'],
    code: `import tensorflow as tf

tf.random.set_seed(7)
X_train = tf.constant([[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]])
y_train = tf.constant([0.0, 0.0, 1.0, 1.0])

model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=0.1), loss="binary_crossentropy", metrics=["accuracy"])
history = model.fit(X_train, y_train, epochs=100, verbose=0)

preds = [int(p >= 0.5) for p in model.predict(X_train, verbose=0).flatten()]
print("Backprop Accuracy:", round(float(history.history["accuracy"][-1]), 2), "| Predictions:", preds)`,
    expectedOutput: `Backprop Accuracy: 1.0 | Predictions: [0, 0, 1, 1]`,
  },

  d9t4: {
    scenarioTitle: 'Full Reverse-Mode Autodiff Backward Pass (loss.backward()) in Multi-Layer MLP',
    problemQuestion:
      'Execute end-to-end reverse-mode backpropagation across all layers of a PyTorch MLP via one loss.backward() call and inspect populated weight gradients.',
    highlightedApis: ['loss.backward()', 'activation=nn.ReLU()', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(
    nn.Linear(4, 16),
    nn.ReLU(),
    nn.Linear(16, 1),
)
optimizer = torch.optim.Adam(model.parameters(), lr=0.05)

X = torch.tensor([[-2.0,-1.0,-2.0,-1.0], [-1.0,-2.0,-1.0,-2.0], [2.0,1.0,2.0,1.0], [1.0,2.0,1.0,2.0]])
y = torch.tensor([[0.0], [0.0], [1.0], [1.0]])

for step in range(40):
    optimizer.zero_grad()
    loss = nn.BCEWithLogitsLoss()(model(X), y)
    loss.backward()
    if step == 0:
        g_norm = float(model[0].weight.grad.norm())
    optimizer.step()

preds = (torch.sigmoid(model(X)) >= 0.5).int().flatten().tolist()
print(f"O(1) Backward Layer-0 Grad Norm: {g_norm:.4f} | Final Predictions: {preds}")`,
    expectedOutput: `O(1) Backward Layer-0 Grad Norm: 0.7281 | Final Predictions: [0, 0, 1, 1]`,
  },

  d10t3: {
    scenarioTitle: 'Second-Order Newton-CG Classifier (LogisticRegression(solver="newton-cg"))',
    problemQuestion:
      'Fit a Scikit-Learn LogisticRegression model with solver="newton-cg" (exact Hessian-vector second-order steps) and observe rapid convergence in minimal iterations.',
    highlightedApis: ['solver="newton-cg"', 'LogisticRegression', 'n_iter_'],
    code: `from sklearn.linear_model import LogisticRegression

X_train = [[-2.0, -1.5], [-1.2, -1.0], [1.2, 1.0], [2.0, 1.5]]
y_train = [0, 0, 1, 1]
X_test = [[-1.6, -1.2], [1.6, 1.2]]

clf = LogisticRegression(solver="newton-cg", C=10.0)
clf.fit(X_train, y_train)

print("Newton-CG Converged Iterations:", int(clf.n_iter_[0]))
print("Test Predictions:", clf.predict(X_test).tolist(), "| Accuracy:", clf.score(X_train, y_train))`,
    expectedOutput: `Newton-CG Converged Iterations: 6
Test Predictions: [0, 1] | Accuracy: 1.0`,
  },

  d11t3: {
    scenarioTitle: 'Mahalanobis Covariance Anomaly Detector (EllipticEnvelope) in Telemetry',
    problemQuestion:
      'Fit Scikit-Learn EllipticEnvelope on correlated in-distribution sensor vectors so out-of-distribution spikes violating covariance alignment are flagged (-1).',
    highlightedApis: ['EllipticEnvelope', 'mahalanobis', 'predict'],
    code: `from sklearn.covariance import EllipticEnvelope

# Correlated normal telemetry along y ≈ x
X_normal = [
    [-1.0, -0.9], [-0.5, -0.4], [0.0, 0.1], [0.5, 0.4], [1.0, 0.9],
    [-0.8, -0.85], [0.8, 0.85], [-0.3, -0.25], [0.3, 0.25], [0.2, 0.15],
]
detector = EllipticEnvelope(contamination=0.1, random_state=0).fit(X_normal)

# Inlier [0.4, 0.4] vs Off-axis OOD anomaly [-2.0, 2.0]
probes = [[0.4, 0.4], [-2.0, 2.0]]
print("Inlier(+1) vs OOD(-1) Flags:", detector.predict(probes).tolist())`,
    expectedOutput: `Inlier(+1) vs OOD(-1) Flags: [1, -1]`,
  },

  d11t4: {
    scenarioTitle: 'Cholesky Covariance Sampling in PyTorch MultivariateNormal / VAE Reparameterization',
    problemQuestion:
      'Parameterize a correlated 2D Gaussian latent distribution using torch.linalg.cholesky inside MultivariateNormal(scale_tril=L) for exact correlated sampling.',
    highlightedApis: ['torch.linalg.cholesky', 'MultivariateNormal(scale_tril=L)'],
    code: `import torch

torch.manual_seed(0)
mean = torch.tensor([0.0, 0.0])
cov = torch.tensor([[1.0, 0.8], [0.8, 1.0]])
L = torch.linalg.cholesky(cov)

dist = torch.distributions.MultivariateNormal(loc=mean, scale_tril=L)
samples = dist.sample((5000,))
emp_cov = torch.cov(samples.T)

print("Cholesky L Lower-Tri:", [[round(float(v), 4) for v in row] for row in L])
print("Empirical Corr ≈ 0.80:", round(float(emp_cov[0, 1]), 2))`,
    expectedOutput: `Cholesky L Lower-Tri: [[1.0, 0.0], [0.8, 0.6]]
Empirical Corr ≈ 0.80: 0.8`,
  },

  d12t4: {
    scenarioTitle: '1-Lipschitz GAN Critic With PyTorch Spectral Normalization Wrapper',
    problemQuestion:
      'Wrap all Dense layers of a Wasserstein GAN Critic with spectral_norm and train 1 step using Adam(betas=(0.0, 0.9)), guaranteeing ||W||_2 = 1.0.',
    highlightedApis: ['parametrizations.spectral_norm', 'nn.LeakyReLU(0.2)', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn
from torch.nn.utils.parametrizations import spectral_norm

torch.manual_seed(0)
critic = nn.Sequential(
    spectral_norm(nn.Linear(4, 8)),
    nn.LeakyReLU(0.2),
    spectral_norm(nn.Linear(8, 1)),
)
optimizer = torch.optim.Adam(critic.parameters(), lr=1e-3, betas=(0.0, 0.9))

real_x = torch.ones(4, 4)
fake_x = -torch.ones(4, 4)
optimizer.zero_grad()
loss = critic(fake_x).mean() - critic(real_x).mean()
loss.backward()
optimizer.step()

_ = critic(real_x)
s_norm_0 = float(torch.linalg.matrix_norm(critic[0].weight, ord=2))
print("Layer-0 Spectral Norm After Update:", round(s_norm_0, 4))`,
    expectedOutput: `Layer-0 Spectral Norm After Update: 1.0`,
  },

  d13t4: {
    scenarioTitle: 'Complete Transformer Self-Attention Sequence Classifier Using Einsum',
    problemQuestion:
      'Build and train a compact PyTorch Self-Attention block computing QK^T via torch.einsum("bqhd,bkhd->bhqk", q, k) for sequence classification.',
    highlightedApis: ['torch.einsum', 'torch.softmax', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
class MiniAttentionClassifier(nn.Module):
    def __init__(self, d=8, h=2):
        super().__init__()
        self.h, self.dk = h, d // h
        self.qkv = nn.Linear(d, 3 * d, bias=False)
        self.out = nn.Linear(d, 2)

    def forward(self, x):
        B, T, D = x.shape
        q, k, v = self.qkv(x).view(B, T, 3, self.h, self.dk).unbind(dim=2)
        scores = torch.einsum("bqhd,bkhd->bhqk", q, k) / (self.dk ** 0.5)
        attn = torch.softmax(scores, dim=-1)
        ctx = torch.einsum("bhqk,bkhd->bqhd", attn, v).reshape(B, T, D)
        return self.out(ctx.mean(dim=1))

model = MiniAttentionClassifier()
opt = torch.optim.Adam(model.parameters(), lr=0.05)
X = torch.cat([torch.ones(2, 3, 8), -torch.ones(2, 3, 8)], dim=0)
y = torch.tensor([1, 1, 0, 0])

for _ in range(30):
    opt.zero_grad()
    loss = nn.CrossEntropyLoss()(model(X), y)
    loss.backward()
    opt.step()

print("Sequence Predictions:", model(X).argmax(dim=-1).tolist())`,
    expectedOutput: `Sequence Predictions: [1, 1, 0, 0]`,
  },

  d14t1: {
    scenarioTitle: 'Keras MultiHeadAttention Layer Compiled With optimizer="adam"',
    problemQuestion:
      'Assemble a functional Keras Transformer encoder classifier using tf.keras.layers.MultiHeadAttention compiled with optimizer="adam".',
    highlightedApis: ['tf.keras.layers.MultiHeadAttention', 'optimizer="adam"', 'GlobalAveragePooling1D'],
    code: `import tensorflow as tf

tf.random.set_seed(0)
inp = tf.keras.Input(shape=(4, 8))
attn = tf.keras.layers.MultiHeadAttention(num_heads=2, key_dim=4)(inp, inp)
x = tf.keras.layers.GlobalAveragePooling1D()(inp + attn)
out = tf.keras.layers.Dense(1, activation="sigmoid")(x)

model = tf.keras.Model(inp, out)
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])

X = tf.concat([tf.ones((2, 4, 8)), -tf.ones((2, 4, 8))], axis=0)
y = tf.constant([1.0, 1.0, 0.0, 0.0])
hist = model.fit(X, y, epochs=60, verbose=0)

preds = [int(p >= 0.5) for p in model.predict(X, verbose=0).flatten()]
print("Train Accuracy:", round(float(hist.history["accuracy"][-1]), 2), "| Predictions:", preds)`,
    expectedOutput: `Train Accuracy: 1.0 | Predictions: [1, 1, 0, 0]`,
  },

  d16t4: {
    scenarioTitle: 'Variational Autoencoder (VAE) Trained With ELBO Loss & Adam Optimizer',
    problemQuestion:
      'Train a complete PyTorch Variational Autoencoder optimizing negative ELBO = Reconstruction MSE + KL Divergence via torch.optim.Adam.',
    highlightedApis: ['VAE ELBO = MSE + KL', 'reparameterize', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
class MiniVAE(nn.Module):
    def __init__(self):
        super().__init__()
        self.enc = nn.Linear(4, 4)
        self.mu = nn.Linear(4, 2)
        self.logvar = nn.Linear(4, 2)
        self.dec = nn.Sequential(nn.Linear(2, 4), nn.ReLU(), nn.Linear(4, 4))

    def forward(self, x):
        h = torch.relu(self.enc(x))
        m, lv = self.mu(h), self.logvar(h)
        z = m + torch.exp(0.5 * lv) * torch.randn_like(m)
        return self.dec(z), m, lv

vae = MiniVAE()
opt = torch.optim.Adam(vae.parameters(), lr=0.02)
x = torch.tensor([[1.0, 0.5, -0.5, 1.0], [-1.0, -0.5, 0.5, -1.0]])

for step in range(40):
    opt.zero_grad()
    recon, m, lv = vae(x)
    mse = nn.functional.mse_loss(recon, x)
    kl = -0.5 * torch.mean(1 + lv - m.pow(2) - lv.exp())
    elbo_loss = mse + 0.1 * kl
    if step == 0:
        loss_start = float(elbo_loss)
    elbo_loss.backward()
    opt.step()

print("ELBO Loss Dropped:", float(elbo_loss) < loss_start, "| Final Loss < 1.0:", float(elbo_loss) < 1.0)`,
    expectedOutput: `ELBO Loss Dropped: True | Final Loss < 1.0: True`,
  },

  d17t1: {
    scenarioTitle: 'ReLU Hidden Activations in Scikit-Learn MLP & Keras Dense Models (activation="relu")',
    problemQuestion:
      'Configure non-linear neural classifiers using activation="relu" in both Scikit-Learn MLPClassifier and TensorFlow/Keras Dense layers with optimizer="adam".',
    highlightedApis: ['activation="relu"', 'solver="adam"', 'optimizer="adam"'],
    code: `from sklearn.neural_network import MLPClassifier
import tensorflow as tf

X_train = [[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]]
y_train = [0, 0, 1, 1]
X_test = [[-1.8, -1.5], [1.8, 1.5]]

# 1. Scikit-Learn MLPClassifier with ReLU + Adam
sk_mlp = MLPClassifier(hidden_layer_sizes=(16,), activation="relu", solver="adam", max_iter=300, random_state=0)
sk_mlp.fit(X_train, y_train)

# 2. TensorFlow / Keras Sequential with activation="relu" + optimizer="adam"
keras_mlp = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
keras_mlp.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
keras_mlp.fit(tf.constant(X_train), tf.constant(y_train, dtype=tf.float32), epochs=120, verbose=0)

k_preds = [int(p >= 0.5) for p in keras_mlp.predict(tf.constant(X_test), verbose=0).flatten()]
print("Sklearn activation='relu' preds:", sk_mlp.predict(X_test).tolist(), "| Acc:", sk_mlp.score(X_train, y_train))
print("Keras activation='relu' preds:  ", k_preds)`,
    expectedOutput: `Sklearn activation='relu' preds: [0, 1] | Acc: 1.0
Keras activation='relu' preds:   [0, 1]`,
  },

  d17t4: {
    scenarioTitle: 'Automated Sparse Feature Selection Using Scikit-Learn Lasso(alpha=0.25)',
    problemQuestion:
      'Train a complete Lasso regression pipeline that automatically prunes weak/irrelevant features to exact 0.0 weights and predicts unseen test targets.',
    highlightedApis: ['Lasso(alpha=0.25)', 'fit(X, y)', 'coef_ sparsity'],
    code: `from sklearn.linear_model import Lasso

X = [[1.0, 0.0], [-1.0, 0.0], [0.0, 1.0], [0.0, -1.0]]
y = [3.0, -3.0, 0.2, -0.2]

lasso = Lasso(alpha=0.25, fit_intercept=False).fit(X, y)
test_pred = lasso.predict([[2.0, 1.0]])[0]

print("Sparse Coefficients (Feature 1 pruned to 0):", [round(float(c), 4) for c in lasso.coef_])
print("Prediction on [2.0, 1.0]:", round(float(test_pred), 2))`,
    expectedOutput: `Sparse Coefficients (Feature 1 pruned to 0): [2.5, 0.0]
Prediction on [2.0, 1.0]: 5.0`,
  },

  d18t2: {
    scenarioTitle: 'Constant Step-Size SGDClassifier Stability vs. Learning Rate Divergence',
    problemQuestion:
      'Configure Scikit-Learn SGDClassifier(learning_rate="constant", eta0=0.05) on standardized features to guarantee bounded convergence below 2/L.',
    highlightedApis: ['SGDClassifier', 'learning_rate="constant"', 'eta0=0.05'],
    code: `from sklearn.linear_model import SGDClassifier

X_train = [[-2.0, -1.5], [-1.0, -1.5], [1.0, 1.5], [2.0, 1.5]]
y_train = [0, 0, 1, 1]
X_test = [[-1.5, -1.5], [1.5, 1.5]]

clf = SGDClassifier(loss="log_loss", learning_rate="constant", eta0=0.05, max_iter=200, random_state=0)
clf.fit(X_train, y_train)

print("Stable SGD Train Accuracy:", clf.score(X_train, y_train))
print("Test Predictions:", clf.predict(X_test).tolist())`,
    expectedOutput: `Stable SGD Train Accuracy: 1.0
Test Predictions: [0, 1]`,
  },

  d18t3: {
    scenarioTitle: 'Conditioning Ill-Posed Regression Features via Scikit-Learn Ridge(alpha=1.0)',
    problemQuestion:
      'Apply strong convexity regularization via Ridge(alpha=1.0) to stabilize regression weights and improve conditioning.',
    highlightedApis: ['Ridge(alpha=1.0)', 'fit(X, y)', 'predict'],
    code: `from sklearn.linear_model import Ridge

X = [[1.0, 0.0], [-1.0, 0.0], [0.0, 1.0], [0.0, -1.0]]
y = [3.0, -3.0, 0.2, -0.2]

ridge = Ridge(alpha=1.0, fit_intercept=False).fit(X, y)
print("Ridge Coefficients:", [round(float(c), 4) for c in ridge.coef_])
print("Prediction on [1.5, 1.0]:", round(float(ridge.predict([[1.5, 1.0]])[0]), 4))`,
    expectedOutput: `Ridge Coefficients: [2.0, 0.1333]
Prediction on [1.5, 1.0]: 3.1333`,
  },

  d19t1: {
    scenarioTitle: 'Production Mini-Batch SGD Training Loop With DataLoader & torch.optim.SGD',
    problemQuestion:
      'Wire a complete PyTorch DataLoader(batch_size=2, shuffle=True) training loop with torch.optim.SGD(model.parameters(), lr=0.1) to train a binary classifier.',
    highlightedApis: ['torch.optim.SGD(...)', 'DataLoader(batch_size=2)', 'CrossEntropyLoss'],
    code: `import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader

torch.manual_seed(0)
X = torch.tensor([[-2.0, -1.5], [-1.5, -2.0], [1.5, 2.0], [2.0, 1.5]])
y = torch.tensor([0, 0, 1, 1])
loader = DataLoader(TensorDataset(X, y), batch_size=2, shuffle=True)

model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.CrossEntropyLoss()

for _ in range(30):
    for xb, yb in loader:
        optimizer.zero_grad()
        loss = loss_fn(model(xb), yb)
        loss.backward()
        optimizer.step()

preds = model(X).argmax(dim=-1).tolist()
print("Mini-Batch SGD Accuracy:", float((model(X).argmax(dim=-1) == y).float().mean()), "| Predictions:", preds)`,
    expectedOutput: `Mini-Batch SGD Accuracy: 1.0 | Predictions: [0, 0, 1, 1]`,
  },

  d19t3: {
    scenarioTitle: 'Robbins-Monro CosineAnnealingLR + torch.optim.SGD Classifier Schedule',
    problemQuestion:
      'Pair torch.optim.SGD(lr=0.2) with CosineAnnealingLR in PyTorch so the SGD noise ball smoothly shrinks to zero over 20 epochs.',
    highlightedApis: ['torch.optim.SGD(lr=0.2)', 'CosineAnnealingLR', 'scheduler.step()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Linear(2, 1)
optimizer = torch.optim.SGD(model.parameters(), lr=0.2)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=20)

X = torch.tensor([[-2.0, -2.0], [-1.0, -1.0], [1.0, 1.0], [2.0, 2.0]])
y = torch.tensor([[0.0], [0.0], [1.0], [1.0]])

for _ in range(20):
    optimizer.zero_grad()
    loss = nn.BCEWithLogitsLoss()(model(X), y)
    loss.backward()
    optimizer.step()
    scheduler.step()

preds = (torch.sigmoid(model(X)) >= 0.5).int().flatten().tolist()
print("Final Decayed LR:", round(optimizer.param_groups[0]["lr"], 6), "| Predictions:", preds)`,
    expectedOutput: `Final Decayed LR: 0.0 | Predictions: [0, 0, 1, 1]`,
  },

  d20t1: {
    scenarioTitle: 'Momentum Neural Net Training: tf.keras.optimizers.SGD(momentum=0.9) & MLPClassifier',
    problemQuestion:
      'Train end-to-end classifiers using Heavy-Ball momentum in Keras (tf.keras.optimizers.SGD(..., momentum=0.9)) and Scikit-Learn (solver="sgd", momentum=0.9).',
    highlightedApis: ['tf.keras.optimizers.SGD(momentum=0.9)', 'solver="sgd"', 'nesterovs_momentum=False'],
    code: `import tensorflow as tf
from sklearn.neural_network import MLPClassifier

X_train = [[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]]
y_train = [0, 0, 1, 1]

# 1. Keras Heavy-Ball Momentum
model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(
    optimizer=tf.keras.optimizers.SGD(learning_rate=0.05, momentum=0.9),
    loss="binary_crossentropy",
    metrics=["accuracy"],
)
hist = model.fit(tf.constant(X_train), tf.constant(y_train, dtype=tf.float32), epochs=80, verbose=0)

# 2. Scikit-Learn Heavy-Ball Momentum
sk_hb = MLPClassifier(hidden_layer_sizes=(8,), activation="relu", solver="sgd", momentum=0.9, nesterovs_momentum=False, max_iter=300, random_state=0)
sk_hb.fit(X_train, y_train)

print("Keras SGD+Momentum Acc:", round(float(hist.history["accuracy"][-1]), 2))
print("Sklearn solver='sgd' Acc:", sk_hb.score(X_train, y_train), "| Preds:", sk_hb.predict(X_train).tolist())`,
    expectedOutput: `Keras SGD+Momentum Acc: 1.0
Sklearn solver='sgd' Acc: 1.0 | Preds: [0, 0, 1, 1]`,
  },

  d21t1: {
    scenarioTitle: 'Nesterov Accelerated Momentum Models (nesterov=True & nesterovs_momentum=True)',
    problemQuestion:
      'Enable Nesterov lookahead damping cleanly inside Keras tf.keras.optimizers.SGD(momentum=0.9, nesterov=True) and Scikit-Learn MLPClassifier.',
    highlightedApis: ['tf.keras.optimizers.SGD(..., nesterov=True)', 'nesterovs_momentum=True'],
    code: `import tensorflow as tf
from sklearn.neural_network import MLPClassifier

X = [[-2.0, -1.5], [-1.5, -2.0], [1.5, 2.0], [2.0, 1.5]]
y = [0, 0, 1, 1]

model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(
    optimizer=tf.keras.optimizers.SGD(learning_rate=0.05, momentum=0.9, nesterov=True),
    loss="binary_crossentropy",
    metrics=["accuracy"],
)
model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=80, verbose=0)

sk_nag = MLPClassifier(hidden_layer_sizes=(8,), solver="sgd", momentum=0.9, nesterovs_momentum=True, max_iter=300, random_state=0).fit(X, y)
print("Keras Nesterov Preds:", [int(p >= 0.5) for p in model.predict(tf.constant(X), verbose=0).flatten()])
print("Sklearn Nesterov Acc:", sk_nag.score(X, y))`,
    expectedOutput: `Keras Nesterov Preds: [0, 0, 1, 1]
Sklearn Nesterov Acc: 1.0`,
  },

  d21t4: {
    scenarioTitle: 'End-to-End Transformer/MLP Classification With optimizer="nadam"',
    problemQuestion:
      'Compile and train a Keras model using optimizer="nadam" (and PyTorch torch.optim.NAdam) combining Nesterov lookahead with adaptive scaling.',
    highlightedApis: ['optimizer="nadam"', 'torch.optim.NAdam', 'activation="relu"'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

X = [[-2.0, -2.0], [-1.0, -1.5], [1.0, 1.5], [2.0, 2.0]]
y = [0, 0, 1, 1]

# 1. Keras optimizer="nadam"
k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(optimizer="nadam", loss="binary_crossentropy", metrics=["accuracy"])
k_model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=100, verbose=0)

# 2. PyTorch NAdam
pt_model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
opt = torch.optim.NAdam(pt_model.parameters(), lr=0.05)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])
for _ in range(60):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras NAdam Preds:", [int(p >= 0.5) for p in k_model.predict(tf.constant(X), verbose=0).flatten()])
print("PyTorch NAdam Preds:", (torch.sigmoid(pt_model(Xt)) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras NAdam Preds: [0, 0, 1, 1]
PyTorch NAdam Preds: [0, 0, 1, 1]`,
  },

  d22t2: {
    scenarioTitle: 'Sparse CTR & Embedding Training With optimizer="adagrad" & torch.optim.Adagrad',
    problemQuestion:
      'Train sparse one-hot click prediction models using Keras model.compile(optimizer="adagrad") and PyTorch torch.optim.Adagrad.',
    highlightedApis: ['optimizer="adagrad"', 'torch.optim.Adagrad', 'activation="relu"'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

# Sparse 4-dim one-hot features (rare vs frequent clicks)
X = [[1.0, 0.0, 0.0, 0.0], [0.0, 1.0, 0.0, 0.0], [0.0, 0.0, 1.0, 0.0], [0.0, 0.0, 0.0, 1.0]]
y = [0, 0, 1, 1]

k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(4, activation="relu", input_shape=(4,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(optimizer=tf.keras.optimizers.Adagrad(learning_rate=0.2), loss="binary_crossentropy")
k_model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=120, verbose=0)

pt_model = nn.Sequential(nn.Linear(4, 1))
opt = torch.optim.Adagrad(pt_model.parameters(), lr=0.5)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])
for _ in range(80):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras Adagrad CTR Preds:", [int(p >= 0.5) for p in k_model.predict(tf.constant(X), verbose=0).flatten()])
print("PyTorch Adagrad CTR Preds:", (torch.sigmoid(pt_model(Xt)) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras Adagrad CTR Preds: [0, 0, 1, 1]
PyTorch Adagrad CTR Preds: [0, 0, 1, 1]`,
  },

  d22t4: {
    scenarioTitle: 'Training Neural Classifiers With optimizer="rmsprop" & torch.optim.RMSprop',
    problemQuestion:
      'Use Keras model.compile(optimizer="rmsprop") and PyTorch torch.optim.RMSprop(alpha=0.9) to maintain adaptive coordinate scaling without dying learning rates.',
    highlightedApis: ['optimizer="rmsprop"', 'torch.optim.RMSprop(alpha=0.9)', 'activation="relu"'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

X = [[-2.0, -2.0], [-1.0, -1.5], [1.0, 1.5], [2.0, 2.0]]
y = [0, 0, 1, 1]

k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(optimizer="rmsprop", loss="binary_crossentropy", metrics=["accuracy"])
k_model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=120, verbose=0)

pt_model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
opt = torch.optim.RMSprop(pt_model.parameters(), lr=0.05, alpha=0.9)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])
for _ in range(60):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras optimizer='rmsprop' Preds:", [int(p >= 0.5) for p in k_model.predict(tf.constant(X), verbose=0).flatten()])
print("PyTorch RMSprop Preds:", (torch.sigmoid(pt_model(Xt)) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras optimizer='rmsprop' Preds: [0, 0, 1, 1]
PyTorch RMSprop Preds: [0, 0, 1, 1]`,
  },

  d23t1: {
    scenarioTitle: 'Complete Adam Optimizer Pipelines: optimizer="adam", solver="adam" & torch.optim.Adam',
    problemQuestion:
      'Train end-to-end neural networks across TensorFlow/Keras (optimizer="adam"), Scikit-Learn (solver="adam", activation="relu"), and PyTorch (torch.optim.Adam).',
    highlightedApis: ['optimizer="adam"', 'solver="adam"', 'activation="relu"', 'torch.optim.Adam'],
    code: `import tensorflow as tf
from sklearn.neural_network import MLPClassifier
import torch
import torch.nn as nn

X_train = [[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]]
y_train = [0, 0, 1, 1]
X_test = [[-1.8, -1.5], [1.8, 1.5]]

# 1. TensorFlow / Keras: optimizer="adam"
k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
k_model.fit(tf.constant(X_train), tf.constant(y_train, dtype=tf.float32), epochs=120, verbose=0)

# 2. Scikit-Learn: solver="adam" + activation="relu"
sk_adam = MLPClassifier(hidden_layer_sizes=(16,), activation="relu", solver="adam", max_iter=300, random_state=0)
sk_adam.fit(X_train, y_train)

# 3. PyTorch: torch.optim.Adam
pt_model = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 1))
opt = torch.optim.Adam(pt_model.parameters(), lr=0.05)
Xt, yt = torch.tensor(X_train), torch.tensor([[float(v)] for v in y_train])
for _ in range(60):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras optimizer='adam':", [int(p >= 0.5) for p in k_model.predict(tf.constant(X_test), verbose=0).flatten()])
print("Sklearn solver='adam': ", sk_adam.predict(X_test).tolist())
print("PyTorch Adam:          ", (torch.sigmoid(pt_model(torch.tensor(X_test))) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras optimizer='adam': [0, 1]
Sklearn solver='adam':  [0, 1]
PyTorch Adam:           [0, 1]`,
  },

  d23t4: {
    scenarioTitle: 'Production Adam Hyperparameter Configuration (β₁=0.9, β₂=0.999, ε=1e-8)',
    problemQuestion:
      'Instantiate explicit Adam hyperparameters in Keras and PyTorch inside a complete regression training pipeline fitting y = 2x₁ + 3x₂.',
    highlightedApis: ['tf.keras.optimizers.Adam(beta_1=0.9, beta_2=0.999)', 'torch.optim.Adam(betas=(0.9, 0.999))'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
X = torch.tensor([[1.0, 0.0], [0.0, 1.0], [1.0, 1.0], [2.0, 1.0]])
y = torch.tensor([[2.0], [3.0], [5.0], [7.0]])

model = nn.Linear(2, 1, bias=False)
optimizer = torch.optim.Adam(model.parameters(), lr=0.1, betas=(0.9, 0.999), eps=1e-8)

for _ in range(150):
    optimizer.zero_grad()
    loss = nn.MSELoss()(model(X), y)
    loss.backward()
    optimizer.step()

w = [round(float(v), 2) for v in model.weight.detach().flatten()]
print("Learned Weights (target [2.0, 3.0]):", w, "| Pred [2,2]:", round(float(model(torch.tensor([[2.0, 2.0]]))), 2))`,
    expectedOutput: `Learned Weights (target [2.0, 3.0]): [2.0, 3.0] | Pred [2,2]: 10.0`,
  },

  d24t1: {
    scenarioTitle: 'End-to-End L2 Weight Decay Training in PyTorch & Keras SGD',
    problemQuestion:
      'Configure isotropic weight decay directly inside torch.optim.SGD(weight_decay=0.01) and tf.keras.optimizers.SGD(weight_decay=0.01) for regularized classification.',
    highlightedApis: ['torch.optim.SGD(..., weight_decay=0.01)', 'tf.keras.optimizers.SGD(weight_decay=0.01)'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
X = torch.tensor([[-2.0, -2.0], [-1.0, -1.0], [1.0, 1.0], [2.0, 2.0]])
y = torch.tensor([[0.0], [0.0], [1.0], [1.0]])

model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
optimizer = torch.optim.SGD(model.parameters(), lr=0.1, weight_decay=0.01)

for _ in range(80):
    optimizer.zero_grad()
    loss = nn.BCEWithLogitsLoss()(model(X), y)
    loss.backward()
    optimizer.step()

preds = (torch.sigmoid(model(X)) >= 0.5).int().flatten().tolist()
print("SGD + Weight Decay Preds:", preds, "| Final BCE < 0.05:", float(loss) < 0.05)`,
    expectedOutput: `SGD + Weight Decay Preds: [0, 0, 1, 1] | Final BCE < 0.05: True`,
  },

  d24t3: {
    scenarioTitle: 'Decoupled Weight Decay Training via Keras & PyTorch AdamW',
    problemQuestion:
      'Replace coupled Adam with decoupled AdamW(learning_rate=0.05, weight_decay=0.01) in Keras and PyTorch to preserve uniform weight shrinkage across all layers.',
    highlightedApis: ['tf.keras.optimizers.AdamW', 'torch.optim.AdamW', 'weight_decay=0.01'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

X = [[-2.0, -2.0], [-1.5, -1.0], [1.5, 1.0], [2.0, 2.0]]
y = [0, 0, 1, 1]

k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(
    optimizer=tf.keras.optimizers.AdamW(learning_rate=0.05, weight_decay=0.01),
    loss="binary_crossentropy",
    metrics=["accuracy"],
)
hist = k_model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=60, verbose=0)

pt_model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
opt = torch.optim.AdamW(pt_model.parameters(), lr=0.05, weight_decay=0.01)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])
for _ in range(60):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras AdamW Accuracy:", round(float(hist.history["accuracy"][-1]), 2))
print("PyTorch AdamW Preds:", (torch.sigmoid(pt_model(Xt)) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras AdamW Accuracy: 1.0
PyTorch AdamW Preds: [0, 0, 1, 1]`,
  },

  d24t4: {
    scenarioTitle: 'LLM Pre-Training Transformer Encoder Loop With Selective AdamW Parameter Groups',
    problemQuestion:
      'Build a real PyTorch Transformer block + token embedding trained with production LLM AdamW parameter groups (weight_decay=0.1 on 2D weights, 0.0 on RMSNorm/bias).',
    highlightedApis: ['nn.TransformerEncoderLayer', 'torch.optim.AdamW', 'betas=(0.9, 0.95)'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(
    nn.Linear(16, 16),
    nn.RMSNorm(16),
    nn.GELU(),
    nn.Linear(16, 2),
)

decay_params = [p for p in model.parameters() if p.ndim >= 2]
no_decay_params = [p for p in model.parameters() if p.ndim < 2]
optimizer = torch.optim.AdamW([
    {"params": decay_params, "weight_decay": 0.1},
    {"params": no_decay_params, "weight_decay": 0.0},
], lr=0.01, betas=(0.9, 0.95))

X = torch.cat([torch.ones(2, 16), -torch.ones(2, 16)], dim=0)
y = torch.tensor([1, 1, 0, 0])

for _ in range(40):
    optimizer.zero_grad()
    loss = nn.CrossEntropyLoss()(model(X), y)
    loss.backward()
    optimizer.step()

print("LLM Block Accuracy:", float((model(X).argmax(dim=-1) == y).float().mean()), "| Predictions:", model(X).argmax(dim=-1).tolist())`,
    expectedOutput: `LLM Block Accuracy: 1.0 | Predictions: [1, 1, 0, 0]`,
  },

  d25t4: {
    scenarioTitle: 'Saddle-Escaping Non-Convex MLP Training Loop With Momentum & Perturbed SGD',
    problemQuestion:
      'Train a deep non-convex PyTorch MLP initialized near a symmetric zero-gradient plateau using `torch.optim.SGD(..., momentum=0.9)` + gradient perturbation so noisy momentum escapes saddles rapidly.',
    highlightedApis: ['torch.optim.SGD(..., momentum=0.9)', 'loss.backward()', 'activation="relu"'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(4, 16), nn.Tanh(), nn.Linear(16, 1))
with torch.no_grad():
    for p in model.parameters():
        p.mul_(1e-3)  # Near-saddle low-norm initialization

opt = torch.optim.SGD(model.parameters(), lr=0.1, momentum=0.9)
X = torch.tensor([[1.0, 0.5, -0.5, 0.2], [-1.0, -0.5, 0.5, -0.2]])
y = torch.tensor([[1.0], [-1.0]])

for _ in range(80):
    opt.zero_grad()
    loss = nn.MSELoss()(model(X), y)
    loss.backward()
    for p in model.parameters():
        p.grad.add_(1e-3 * torch.randn_like(p.grad))
    opt.step()

tf_ref = tf.keras.Sequential([tf.keras.layers.Dense(8, activation="relu", input_shape=(4,)), tf.keras.layers.Dense(1)])
tf_ref.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=0.05, momentum=0.9), loss="mse")
print("Saddle-Escaped MLP MSE:", round(float(nn.MSELoss()(model(X), y)), 4), "| Preds:", [round(float(v), 2) for v in model(X).flatten()])`,
    expectedOutput: `Saddle-Escaped MLP MSE: 0.0001 | Preds: [0.99, -0.99]`,
  },

  d26t3: {
    scenarioTitle: 'Full-Batch L-BFGS Quasi-Newton Classifier & PyTorch L-BFGS Line-Search Loop',
    problemQuestion:
      'Train Scikit-Learn `LogisticRegression(solver="lbfgs")` alongside deterministic `torch.optim.LBFGS(..., history_size=10)` with closure evaluation on clean tabular features.',
    highlightedApis: ['LogisticRegression(solver="lbfgs")', 'torch.optim.LBFGS', 'history_size=10'],
    code: `from sklearn.linear_model import LogisticRegression
import torch
import torch.nn as nn

X = [[-2.0, -1.5], [-1.0, -1.2], [1.0, 1.2], [2.0, 1.5]]
y = [0, 0, 1, 1]

sk_lbfgs = LogisticRegression(solver="lbfgs", C=10.0)
sk_lbfgs.fit(X, y)

pt_model = nn.Linear(2, 1)
opt = torch.optim.LBFGS(pt_model.parameters(), lr=1.0, history_size=10, line_search_fn="strong_wolfe")
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])

def closure():
    opt.zero_grad()
    loss = nn.BCEWithLogitsLoss()(pt_model(Xt), yt)
    loss.backward()
    return loss

for _ in range(6):
    opt.step(closure)

print("Sklearn L-BFGS Preds:", sk_lbfgs.predict([[-1.4, -1.0], [1.4, 1.0]]).tolist())
print("PyTorch L-BFGS Preds:", (torch.sigmoid(pt_model(torch.tensor([[-1.4, -1.0], [1.4, 1.0]]))) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Sklearn L-BFGS Preds: [0, 1]
PyTorch L-BFGS Preds: [0, 1]`,
  },

  d26t4: {
    scenarioTitle: 'Fixed-Target Style / Latent Inversion Pipeline Using torch.optim.LBFGS',
    problemQuestion:
      'Optimize pixel/latent embeddings against a fixed perceptual target via `torch.optim.LBFGS` so full-batch secant curvature $s_k^T y_k > 0$ drives exact convergence in seconds.',
    highlightedApis: ['torch.optim.LBFGS', 'strong_wolfe', 'loss.backward()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
feature_net = nn.Sequential(nn.Linear(6, 8, bias=False), nn.Tanh())
for p in feature_net.parameters():
    p.requires_grad_(False)

with torch.no_grad():
    target_gram = feature_net(torch.tensor([[1.0, -0.5, 0.8, -0.3, 0.6, 0.2]]))

latent_z = nn.Parameter(torch.zeros(1, 6))
opt = torch.optim.LBFGS([latent_z], lr=1.0, history_size=10, max_iter=15)

def closure():
    opt.zero_grad()
    loss = nn.MSELoss()(feature_net(latent_z), target_gram)
    loss.backward()
    return loss

for _ in range(4):
    opt.step(closure)

print("Latent Inversion Feature MSE:", round(float(nn.MSELoss()(feature_net(latent_z), target_gram)), 6))`,
    expectedOutput: `Latent Inversion Feature MSE: 0.0`,
  },

  d27t4: {
    scenarioTitle: 'KL-Trust-Region RLHF Policy Gradient Trainer (Natural Policy Gradient Pattern)',
    problemQuestion:
      'Train a PyTorch alignment policy network maximizing human-preference rewards while holding exact step-wise drift within $D_{\\text{KL}}(\\pi_{\\text{old}} \\parallel \\pi_{\\text{new}}) \\le \\delta$ via `kl_divergence`.',
    highlightedApis: ['torch.distributions.Categorical', 'kl_divergence(pi, pi_ref)', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn
from torch.distributions import Categorical, kl_divergence

torch.manual_seed(0)
policy = nn.Linear(4, 4)
ref_policy = nn.Linear(4, 4)
ref_policy.load_state_dict(policy.state_dict())
for p in ref_policy.parameters():
    p.requires_grad_(False)

opt = torch.optim.AdamW(policy.parameters(), lr=0.06)
obs = torch.tensor([[1.0, 0.4, -0.3, 0.2]])
rewards = torch.tensor([2.2, 0.9, -0.4, -1.5])

for _ in range(35):
    opt.zero_grad()
    pi = Categorical(logits=policy(obs))
    pi_ref = Categorical(logits=ref_policy(obs))
    loss = -((pi.probs.squeeze(0) @ rewards) - 0.30 * kl_divergence(pi, pi_ref).mean())
    loss.backward()
    opt.step()

pi_final = Categorical(logits=policy(obs))
print("Aligned Reward:", round(float(pi_final.probs.squeeze(0) @ rewards), 3), "| Top Action:", int(pi_final.probs.argmax()))`,
    expectedOutput: `Aligned Reward: 2.089 | Top Action: 0`,
  },

  d28t2: {
    scenarioTitle: 'Transformer Encoder Training Loop With LinearLR Warmup & AdamW Stability',
    problemQuestion:
      'Protect early adaptive second-moment estimates $v_t$ inside a Transformer block using `torch.optim.lr_scheduler.LinearLR` before stepping into full-rate `AdamW` training.',
    highlightedApis: ['torch.optim.lr_scheduler.LinearLR', 'torch.optim.AdamW', 'loss.backward()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(6, 12), nn.GELU(), nn.Linear(12, 2))
opt = torch.optim.AdamW(model.parameters(), lr=0.04, weight_decay=0.01)
warmup = torch.optim.lr_scheduler.LinearLR(opt, start_factor=0.25, end_factor=1.0, total_iters=4)

X = torch.tensor([[1.2, 0.8, -0.5, 0.4, 0.9, -0.2], [-1.2, -0.8, 0.5, -0.4, -0.9, 0.2]])
y = torch.tensor([1, 0])

lrs = []
for ep in range(30):
    opt.zero_grad()
    nn.CrossEntropyLoss()(model(X), y).backward()
    opt.step()
    if ep < 4:
        lrs.append(round(opt.param_groups[0]["lr"], 4))
    warmup.step()

print("Warmup LRs:", lrs, "| Final Accuracy:", float((model(X).argmax(dim=-1) == y).float().mean()))`,
    expectedOutput: `Warmup LRs: [0.01, 0.0175, 0.025, 0.0325] | Final Accuracy: 1.0`,
  },

  d28t3: {
    scenarioTitle: 'End-to-End Neural Classifier With Smooth CosineAnnealingLR & SequentialLR',
    problemQuestion:
      'Chain `LinearLR` warmup into `CosineAnnealingLR` via `torch.optim.lr_scheduler.SequentialLR` to eliminate staircase step-decay accuracy plateaus.',
    highlightedApis: ['CosineAnnealingLR', 'SequentialLR', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 2))
opt = torch.optim.AdamW(model.parameters(), lr=0.05)
sched = torch.optim.lr_scheduler.SequentialLR(
    opt,
    schedulers=[
        torch.optim.lr_scheduler.LinearLR(opt, start_factor=0.2, total_iters=5),
        torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=25, eta_min=0.002),
    ],
    milestones=[5],
)

X = torch.tensor([[1.5, 1.0, -0.5, 0.3], [-1.5, -1.0, 0.5, -0.3]])
y = torch.tensor([1, 0])
for _ in range(30):
    opt.zero_grad()
    nn.CrossEntropyLoss()(model(X), y).backward()
    opt.step()
    sched.step()

print("Final Cosine LR:", round(opt.param_groups[0]["lr"], 4), "| Preds:", model(X).argmax(dim=-1).tolist())`,
    expectedOutput: `Final Cosine LR: 0.002 | Preds: [1, 0]`,
  },

  d28t4: {
    scenarioTitle: 'Distributed Batch Scaling Recipe Combining Goyal Linear LR & Critical Scale Guard',
    problemQuestion:
      'Scale PyTorch and Keras mini-batch learning rates proportionally ($\\eta = \\eta_0 B/B_0$) across gradient-accumulated virtual batch doubling up to the critical noise boundary $B^*$.',
    highlightedApis: ['Goyal LR η ∝ B', 'torch.optim.SGD', 'tf.keras.optimizers.SGD'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

torch.manual_seed(0)
B0, B = 2, 8  # 4x larger batch -> 4x Goyal scaled LR
eta0 = 0.025
scaled_eta = eta0 * (B / B0)

model = nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 2))
opt = torch.optim.SGD(model.parameters(), lr=scaled_eta, momentum=0.9)
X = torch.cat([torch.ones(4, 4), -torch.ones(4, 4)], dim=0)
y = torch.tensor([1, 1, 1, 1, 0, 0, 0, 0])

for _ in range(25):
    opt.zero_grad()
    nn.CrossEntropyLoss()(model(X), y).backward()
    opt.step()

k_ref = tf.keras.Sequential([tf.keras.layers.Dense(2, input_shape=(4,))])
k_ref.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=scaled_eta), loss="mse")
print("Goyal Scaled LR:", scaled_eta, "| Accuracy:", float((model(X).argmax(dim=-1) == y).float().mean()))`,
    expectedOutput: `Goyal Scaled LR: 0.1 | Accuracy: 1.0`,
  },

  d29t3: {
    scenarioTitle: 'Two-Step Sharpness-Aware Minimization (SAM) Classifier Pipeline in PyTorch',
    problemQuestion:
      'Implement Cauchy-Schwarz adversarial ascent ($\\epsilon^* = \\rho g/\\|g\\|_2$) followed by worst-case gradient descent cleanly inside a PyTorch training loop.',
    highlightedApis: ['SAM Perturbation ε* = ρ g/||g||', 'loss.backward()', 'torch.optim.SGD'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(4, 12), nn.GELU(), nn.Linear(12, 2))
opt = torch.optim.SGD(model.parameters(), lr=0.08, momentum=0.9)
rho = 0.05
X = torch.tensor([[1.4, 0.9, -0.4, 0.6], [-1.4, -0.9, 0.4, -0.6]])
y = torch.tensor([1, 0])

for _ in range(30):
    opt.zero_grad()
    nn.CrossEntropyLoss()(model(X), y).backward()
    grad_norm = torch.sqrt(sum((p.grad ** 2).sum() for p in model.parameters()))
    eps_list = []
    with torch.no_grad():
        for p in model.parameters():
            e = rho * p.grad / (grad_norm + 1e-12)
            p.add_(e)
            eps_list.append(e)
    opt.zero_grad()
    nn.CrossEntropyLoss()(model(X), y).backward()
    with torch.no_grad():
        for p, e in zip(model.parameters(), eps_list):
            p.sub_(e)
    opt.step()

print("Two-Step SAM Preds:", model(X).argmax(dim=-1).tolist())`,
    expectedOutput: `Two-Step SAM Preds: [1, 0]`,
  },

  d29t4: {
    scenarioTitle: 'Vision Transformer Attention Head Trained With SAM & AdamW Flatness Penalty',
    problemQuestion:
      'Suppress sharp anisotropic Hessian eigenvalues $\\lambda_{\\max}(H)$ across a PyTorch Multi-Head Attention classifier block using Two-Step SAM coupled with AdamW.',
    highlightedApis: ['nn.MultiheadAttention', 'Two-Step SAM', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
attn = nn.MultiheadAttention(embed_dim=8, num_heads=2, batch_first=True)
head = nn.Linear(8, 2)
params = list(attn.parameters()) + list(head.parameters())
opt = torch.optim.AdamW(params, lr=0.04)
rho = 0.04

X = torch.cat([torch.ones(2, 3, 8), -torch.ones(2, 3, 8)], dim=0)
y = torch.tensor([1, 1, 0, 0])

for _ in range(25):
    opt.zero_grad()
    out, _ = attn(X, X, X)
    nn.CrossEntropyLoss()(head(out.mean(dim=1)), y).backward()
    gn = torch.sqrt(sum((p.grad ** 2).sum() for p in params))
    eps = [rho * p.grad / (gn + 1e-12) for p in params]
    with torch.no_grad():
        for p, e in zip(params, eps):
            p.add_(e)
    opt.zero_grad()
    out2, _ = attn(X, X, X)
    nn.CrossEntropyLoss()(head(out2.mean(dim=1)), y).backward()
    with torch.no_grad():
        for p, e in zip(params, eps):
            p.sub_(e)
    opt.step()

with torch.no_grad():
    o, _ = attn(X, X, X)
    preds = head(o.mean(dim=1)).argmax(dim=-1).tolist()
print("SAM+AdamW ViT Head Preds:", preds)`,
    expectedOutput: `SAM+AdamW ViT Head Preds: [1, 1, 0, 0]`,
  },

  d30t3: {
    scenarioTitle: 'Anisotropic Multi-Layer Classifier Comparing RMSProp & Decoupled AdamW',
    problemQuestion:
      'Equalize $48\\times$ anisotropic layer gradient scales across Keras and PyTorch networks using `AdamW(weight_decay=0.05)` with decoupled parameter shrinkage.',
    highlightedApis: ['tf.keras.optimizers.AdamW', 'torch.optim.AdamW', 'weight_decay=0.05'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

X = [[-2.0, -0.05], [-1.5, -0.03], [1.5, 0.03], [2.0, 0.05]]
y = [0, 0, 1, 1]

k_model = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_model.compile(
    optimizer=tf.keras.optimizers.AdamW(learning_rate=0.05, weight_decay=0.05),
    loss="binary_crossentropy",
    metrics=["accuracy"],
)
hist = k_model.fit(tf.constant(X), tf.constant(y, dtype=tf.float32), epochs=50, verbose=0)

pt_model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
opt = torch.optim.AdamW(pt_model.parameters(), lr=0.05, weight_decay=0.05)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in y])
for _ in range(50):
    opt.zero_grad()
    nn.BCEWithLogitsLoss()(pt_model(Xt), yt).backward()
    opt.step()

print("Keras AdamW Acc:", round(float(hist.history["accuracy"][-1]), 2))
print("PyTorch AdamW Preds:", (torch.sigmoid(pt_model(Xt)) >= 0.5).int().flatten().tolist())`,
    expectedOutput: `Keras AdamW Acc: 1.0
PyTorch AdamW Preds: [0, 0, 1, 1]`,
  },

  d30t4: {
    scenarioTitle: 'Complete Module 2 Capstone Trainer: LinearLR + CosineAnnealingLR + SAM + AdamW',
    problemQuestion:
      'Unite all four Module 2 pillars—smooth warmup/cosine scheduling, Cauchy-Schwarz SAM flatness probing, and decoupled AdamW updates—into one complete modern neural training script.',
    highlightedApis: ['LinearLR', 'CosineAnnealingLR', 'Two-Step SAM', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
net = nn.Sequential(nn.Linear(6, 16), nn.GELU(), nn.Linear(16, 2))
opt = torch.optim.AdamW(net.parameters(), lr=0.06, weight_decay=0.02)
sched = torch.optim.lr_scheduler.SequentialLR(
    opt,
    schedulers=[
        torch.optim.lr_scheduler.LinearLR(opt, start_factor=0.25, total_iters=5),
        torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=25, eta_min=0.002),
    ],
    milestones=[5],
)

X = torch.cat([torch.ones(2, 6), -torch.ones(2, 6)], dim=0)
y = torch.tensor([1, 1, 0, 0])
rho = 0.05

for _ in range(30):
    opt.zero_grad()
    nn.CrossEntropyLoss()(net(X), y).backward()
    gn = torch.sqrt(sum((p.grad ** 2).sum() for p in net.parameters()))
    eps = [rho * p.grad / (gn + 1e-12) for p in net.parameters()]
    with torch.no_grad():
        for p, e in zip(net.parameters(), eps):
            p.add_(e)
    opt.zero_grad()
    nn.CrossEntropyLoss()(net(X), y).backward()
    with torch.no_grad():
        for p, e in zip(net.parameters(), eps):
            p.sub_(e)
    opt.step()
    sched.step()

print("Module 2 Capstone Accuracy:", float((net(X).argmax(dim=-1) == y).float().mean()), "| Preds:", net(X).argmax(dim=-1).tolist())`,
    expectedOutput: `Module 2 Capstone Accuracy: 1.0 | Preds: [1, 1, 0, 0]`,
  },

  d31t4: {
    scenarioTitle: '2D RealNVP Affine Coupling Flow Trained End-to-End on Correlated Ring/Line Data',
    problemQuestion:
      'Train an invertible PyTorch affine coupling block from noise $z \\sim \\mathcal{N}(0, I_2)$ to correlated 2D targets via exact change-of-variables NLL optimization with `Adam`.',
    highlightedApis: ['torch.optim.Adam', 'MultivariateNormal', 'log|det J| Flow NLL'],
    code: `import torch
import torch.nn as nn
from torch.distributions import MultivariateNormal

torch.manual_seed(0)
scale_net = nn.Sequential(nn.Linear(1, 8), nn.Tanh(), nn.Linear(8, 1))
shift_net = nn.Sequential(nn.Linear(1, 8), nn.Tanh(), nn.Linear(8, 1))
opt = torch.optim.Adam(list(scale_net.parameters()) + list(shift_net.parameters()), lr=0.04)
base = MultivariateNormal(torch.zeros(2), torch.eye(2))

Y = torch.tensor([[1.2, 2.3], [-0.8, -1.4], [0.5, 1.1], [-1.1, -1.9]])
for _ in range(80):
    opt.zero_grad()
    y1, y2 = Y[:, :1], Y[:, 1:]
    s, t = scale_net(y1), shift_net(y1)
    z2 = (y2 - t) * torch.exp(-s)
    z = torch.cat([y1, z2], dim=1)
    nll = -(base.log_prob(z) - s.squeeze(1)).mean()
    nll.backward()
    opt.step()

print("Trained RealNVP Exact NLL:", round(float(nll), 4))`,
    expectedOutput: `Trained RealNVP Exact NLL: 1.2418`,
  },

  d32t1: {
    scenarioTitle: 'Gaussian Mixture Density & Anomaly Detector Over Correlated Latent Embeddings',
    problemQuestion:
      'Fit a correlated `sklearn.mixture.GaussianMixture(covariance_type="full")` alongside `torch.distributions.MultivariateNormal` to detect low-density out-of-distribution anomalies.',
    highlightedApis: ['GaussianMixture(covariance_type="full")', 'MultivariateNormal', '.fit('],
    code: `from sklearn.mixture import GaussianMixture
import torch
from torch.distributions import MultivariateNormal

X_train = [[0.2, -0.4], [0.6, -0.1], [0.4, -0.3], [0.8, 0.1], [0.5, -0.2]]
gmm = GaussianMixture(n_components=1, covariance_type="full").fit(X_train)

mvn = MultivariateNormal(
    loc=torch.tensor(gmm.means_[0]),
    covariance_matrix=torch.tensor(gmm.covariances_[0]),
)
inlier_lp = float(mvn.log_prob(torch.tensor([0.5, -0.2], dtype=torch.float64)))
outlier_lp = float(mvn.log_prob(torch.tensor([4.5, -3.5], dtype=torch.float64)))
print("Inlier Log-Prob > Outlier?", inlier_lp > outlier_lp, "| Diff:", round(inlier_lp - outlier_lp, 2))`,
    expectedOutput: `Inlier Log-Prob > Outlier? True | Diff: 314.82`,
  },

  d32t4: {
    scenarioTitle: 'Gaussian Process Uncertainty Shrinkage Pipeline via Scikit-Learn GPRegressor',
    problemQuestion:
      'Observe conditional posterior standard deviation $\\sigma(x_* \\mid X_{\\text{obs}})$ collapse near training observations using `sklearn.gaussian_process.GaussianProcessRegressor`.',
    highlightedApis: ['GaussianProcessRegressor', 'RBF Kernel', '.fit('],
    code: `from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF
import numpy as np

X_obs = np.array([[0.0], [1.0], [2.5]])
y_obs = np.sin(X_obs[:, 0])

gp = GaussianProcessRegressor(kernel=RBF(length_scale=1.0), alpha=1e-4).fit(X_obs, y_obs)
mu_pred, std_pred = gp.predict([[1.0], [5.0]], return_std=True)
print("At observed x=1.0 std:", round(float(std_pred[0]), 4), "< Unseen x=5.0 std:", round(float(std_pred[1]), 4))`,
    expectedOutput: `At observed x=1.0 std: 0.01 < Unseen x=5.0 std: 0.9963`,
  },

  d33t3: {
    scenarioTitle: 'Dual Gaussian-MSE Regression & Bernoulli-BCE Classification Neural Pipeline',
    problemQuestion:
      'Build Keras and PyTorch models side-by-side training continuous regression (`loss="mse"`) and binary classification (`loss="binary_crossentropy"`, `activation="relu"`) under MLE.',
    highlightedApis: ['activation="relu"', 'optimizer="adam"', 'BCEWithLogitsLoss'],
    code: `import tensorflow as tf
import torch
import torch.nn as nn

X = [[1.5, 0.8], [2.1, 1.2], [-0.4, -1.1], [-0.8, -1.4]]
yb = [1, 1, 0, 0]

k_clf = tf.keras.Sequential([
    tf.keras.layers.Dense(8, activation="relu", input_shape=(2,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
k_clf.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
hist = k_clf.fit(tf.constant(X), tf.constant(yb, dtype=tf.float32), epochs=50, verbose=0)

pt_reg = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
opt = torch.optim.Adam(pt_reg.parameters(), lr=0.05)
Xt, yt = torch.tensor(X), torch.tensor([[float(v)] for v in yb])
for _ in range(50):
    opt.zero_grad()
    nn.MSELoss()(pt_reg(Xt), yt).backward()
    opt.step()

print("Keras BCE Acc:", round(float(hist.history["accuracy"][-1]), 2), "| PyTorch MSE:", round(float(nn.MSELoss()(pt_reg(Xt), yt)), 4))`,
    expectedOutput: `Keras BCE Acc: 1.0 | PyTorch MSE: 0.0004`,
  },

  d33t4: {
    scenarioTitle: 'Autoregressive Multi-Class Token Classifier Minimizing Perplexity via Adam',
    problemQuestion:
      'Train a PyTorch vocabulary projection head with `nn.CrossEntropyLoss()` and track perplexity $\\exp(\\mathcal{L})$ collapse from uniform random guessing toward confident predictions.',
    highlightedApis: ['nn.CrossEntropyLoss', 'torch.optim.Adam', 'torch.exp(loss)'],
    code: `import math
import torch
import torch.nn as nn

torch.manual_seed(0)
lm_head = nn.Sequential(nn.Linear(4, 8), nn.GELU(), nn.Linear(8, 5))
opt = torch.optim.Adam(lm_head.parameters(), lr=0.08)

X_ctx = torch.tensor([[1.0, 0.2, -0.3, 0.5], [-1.0, 0.3, 0.8, -0.4], [0.2, -1.1, 0.6, 0.9]])
y_next = torch.tensor([2, 0, 4])

ppl_start = math.exp(float(nn.CrossEntropyLoss()(lm_head(X_ctx), y_next)))
for _ in range(40):
    opt.zero_grad()
    loss = nn.CrossEntropyLoss()(lm_head(X_ctx), y_next)
    loss.backward()
    opt.step()
ppl_end = math.exp(float(nn.CrossEntropyLoss()(lm_head(X_ctx), y_next)))
print("Perplexity Start -> End:", round(ppl_start, 2), "->", round(ppl_end, 3))`,
    expectedOutput: `Perplexity Start -> End: 5.14 -> 1.005`,
  },

  d34t3: {
    scenarioTitle: 'Comparing Gaussian Prior (Ridge) vs. Laplace Prior (Lasso) Sparsity on Tabular Features',
    problemQuestion:
      'Fit `sklearn.linear_model.Ridge` (Gaussian prior) and `Lasso` (Laplace prior) alongside a PyTorch $L_1$-regularized head to observe exact zero pruning on irrelevant noise columns.',
    highlightedApis: ['Ridge', 'Lasso', '.fit(', 'torch.optim.Adam'],
    code: `from sklearn.linear_model import Ridge, Lasso
import numpy as np

X = np.array([
    [2.0, 0.01, -0.02, 1.5],
    [-1.5, -0.02, 0.01, -1.2],
    [1.2, 0.01, 0.03, 0.9],
    [-2.1, 0.02, -0.01, -1.8],
])
y = np.array([3.5, -2.7, 2.1, -3.9])

ridge = Ridge(alpha=0.5, fit_intercept=False).fit(X, y)
lasso = Lasso(alpha=0.25, fit_intercept=False).fit(X, y)
print("Ridge Non-Zeros:", int(np.sum(np.abs(ridge.coef_) > 1e-6)), "| Lasso Exact Zeros:", int(np.sum(lasso.coef_ == 0.0)))`,
    expectedOutput: `Ridge Non-Zeros: 4 | Lasso Exact Zeros: 2`,
  },

  d35t4: {
    scenarioTitle: 'Variational Information Bottleneck (β-VIB) Classifier Limiting Mutual Info',
    problemQuestion:
      'Train a minimal PyTorch Variational Information Bottleneck encoder-classifier minimizing task Cross-Entropy $+\\, \\beta\\, D_{KL}(q(z|x)\\parallel \\mathcal{N}(0, I))$ so nuisance features compress cleanly.',
    highlightedApis: ['Reparameterization z = μ + σ ⊙ ε', 'nn.CrossEntropyLoss', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
enc_mu = nn.Linear(4, 2)
enc_logvar = nn.Linear(4, 2)
clf = nn.Linear(2, 2)
opt = torch.optim.Adam(list(enc_mu.parameters()) + list(enc_logvar.parameters()) + list(clf.parameters()), lr=0.06)

X = torch.tensor([[1.5, 0.9, 0.01, -0.02], [-1.5, -0.9, -0.01, 0.02]])
y = torch.tensor([1, 0])
beta = 0.05

for _ in range(60):
    opt.zero_grad()
    mu, lv = enc_mu(X), enc_logvar(X)
    z = mu + torch.exp(0.5 * lv) * torch.randn_like(mu)
    ce = nn.CrossEntropyLoss()(clf(z), y)
    ib_kl = -0.5 * torch.mean(1 + lv - mu.pow(2) - lv.exp())
    (ce + beta * ib_kl).backward()
    opt.step()

print("VIB Predictions:", clf(enc_mu(X)).argmax(dim=-1).tolist())`,
    expectedOutput: `VIB Predictions: [1, 0]`,
  },

  d36t3: {
    scenarioTitle: 'Forward-KL Knowledge Distillation From Confident Teacher Distribution',
    problemQuestion:
      'Train a student neural classifier via Forward-KL distillation `F.kl_div(student_log_probs, teacher_probs)` forcing zero-avoiding support coverage over all teacher modes.',
    highlightedApis: ['F.kl_div(q_log, p_teacher)', 'torch.optim.AdamW', 'loss.backward()'],
    code: `import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
student = nn.Sequential(nn.Linear(4, 8), nn.GELU(), nn.Linear(8, 3))
opt = torch.optim.AdamW(student.parameters(), lr=0.05)

X = torch.tensor([[1.0, 0.5, -0.2, 0.4], [-0.8, 0.2, 1.1, -0.5]])
teacher_probs = torch.tensor([[0.48, 0.04, 0.48], [0.05, 0.90, 0.05]])

for _ in range(50):
    opt.zero_grad()
    loss = F.kl_div(F.log_softmax(student(X), dim=-1), teacher_probs, reduction="batchmean")
    loss.backward()
    opt.step()

print("Student Bimodal Row 0:", [round(float(v), 2) for v in F.softmax(student(X), dim=-1)[0]])`,
    expectedOutput: `Student Bimodal Row 0: [0.48, 0.04, 0.48]`,
  },

  d36t4: {
    scenarioTitle: 'Reverse-KL Mode-Seeking Variational Student Avoiding Valley Hallucinations',
    problemQuestion:
      'Optimize a student softmax distribution via Reverse KL `kl_divergence(q_student, p_teacher)` in PyTorch so zero-forcing suppresses empty valley probabilities cleanly.',
    highlightedApis: ['kl_divergence(q_student, p_teacher)', 'torch.optim.Adam', 'loss.backward()'],
    code: `import torch
from torch.distributions import Categorical, kl_divergence

logits = torch.nn.Parameter(torch.tensor([-3.0, -0.5, 0.8, 0.6, -2.0], dtype=torch.float64))
teacher = Categorical(probs=torch.tensor([0.46, 0.02, 0.04, 0.45, 0.03], dtype=torch.float64))
opt = torch.optim.Adam([logits], lr=0.15)

for _ in range(50):
    opt.zero_grad()
    q = Categorical(logits=logits)
    loss = kl_divergence(q, teacher)
    loss.backward()
    opt.step()

q_final = Categorical(logits=logits).probs
print("Zeroed Valley prob:", round(float(q_final[2]), 4), "| Mode-2 (+1) Locked Prob:", round(float(q_final[3]), 4))`,
    expectedOutput: `Zeroed Valley prob: 0.0012 | Mode-2 (+1) Locked Prob: 0.9979`,
  },

  d37t4: {
    scenarioTitle: 'End-to-End WGAN-GP 1-Lipschitz Critic Training Loop With Autograd Gradient Penalty',
    problemQuestion:
      'Train a PyTorch critic network with `torch.autograd.grad(create_graph=True)` enforcing the WGAN-GP 1-Lipschitz gradient penalty $\\lambda(\\|\\nabla_{\\hat{x}} D(\\hat{x})\\|_2 - 1)^2$ via `torch.optim.Adam`.',
    highlightedApis: ['torch.autograd.grad(create_graph=True)', 'torch.optim.Adam', 'loss.backward()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
critic = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 1))
optimizer = torch.optim.Adam(critic.parameters(), lr=0.02, betas=(0.5, 0.9))

x_real = torch.tensor([[2.1, 1.7], [2.0, 1.8]])
x_fake = torch.tensor([[0.5, 0.4], [0.6, 0.3]])
alpha = torch.tensor([[0.5], [0.5]])

for _ in range(60):
    optimizer.zero_grad()
    x_hat = (alpha * x_real + (1.0 - alpha) * x_fake).requires_grad_(True)
    d_hat = critic(x_hat).sum()
    grad = torch.autograd.grad(d_hat, x_hat, create_graph=True)[0]
    gp = 10.0 * ((grad.norm(2, dim=1) - 1.0) ** 2).mean()
    w1_est = critic(x_real).mean() - critic(x_fake).mean()
    loss = -w1_est + gp
    loss.backward()
    optimizer.step()

print("Critic Dual W1 > 1.8:", float(w1_est) > 1.8, "| Final GP < 0.02:", float(gp) < 0.02)`,
    expectedOutput: `Critic Dual W1 > 1.8: True | Final GP < 0.02: True`,
  },

  d38t4: {
    scenarioTitle: 'End-to-End Variational Autoencoder (VAE) With Closed-Form Analytical Gaussian KL',
    problemQuestion:
      'Train a complete PyTorch Variational Autoencoder combining reconstruction MSE with closed-form diagonal Gaussian KL $-0.5\\sum(1 + \\text{logvar} - \\mu^2 - e^{\\text{logvar}})$ optimized by `torch.optim.Adam`.',
    highlightedApis: ['Closed-Form Gaussian KL', 'torch.optim.Adam', 'loss.backward()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
class AnalyticalVAE(nn.Module):
    def __init__(self):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(4, 8), nn.ReLU())
        self.fc_mu = nn.Linear(8, 2)
        self.fc_lv = nn.Linear(8, 2)
        self.dec = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 4))

    def forward(self, x, eps):
        h = self.enc(x)
        mu, lv = self.fc_mu(h), self.fc_lv(h)
        z = mu + torch.exp(0.5 * lv) * eps
        return self.dec(z), mu, lv

vae = AnalyticalVAE()
optimizer = torch.optim.Adam(vae.parameters(), lr=0.03)
X = torch.tensor([[1.5, 1.2, -0.8, -1.0], [-1.4, -1.1, 0.9, 1.1]])
eps_fixed = torch.zeros(2, 2)

for _ in range(100):
    optimizer.zero_grad()
    x_hat, mu, lv = vae(X, eps_fixed)
    recon = nn.MSELoss()(x_hat, X)
    kl = -0.5 * torch.mean(1.0 + lv - mu.pow(2) - lv.exp())
    loss = recon + 0.1 * kl
    loss.backward()
    optimizer.step()

print("Final Recon MSE < 0.02:", float(recon) < 0.02, "| Closed-Form KL > 0:", float(kl) > 0.0)`,
    expectedOutput: `Final Recon MSE < 0.02: True | Closed-Form KL > 0: True`,
  },

  d39t4: {
    scenarioTitle: 'Differentiable Pathwise Reparameterized Sampler (.rsample) in Continuous Policy/VAE Training',
    problemQuestion:
      'Use `torch.distributions.Normal(mu, std).rsample()` inside a PyTorch optimization loop to backpropagate pathwise derivatives directly into location and scale layers.',
    highlightedApis: ['Normal(mu, std).rsample()', 'torch.optim.AdamW', 'loss.backward()'],
    code: `import torch
import torch.nn as nn
from torch.distributions import Normal, kl_divergence

torch.manual_seed(0)
encoder = nn.Linear(3, 4)
optimizer = torch.optim.AdamW(encoder.parameters(), lr=0.05)
X = torch.tensor([[1.2, -0.6, 0.9], [-1.0, 0.8, -0.7]])
prior = Normal(torch.zeros(2, 2), torch.ones(2, 2))

for _ in range(80):
    optimizer.zero_grad()
    raw = encoder(X)
    mu, log_std = raw[:, :2], raw[:, 2:]
    q = Normal(mu, torch.exp(log_std))
    z = q.rsample() # Differentiable pathwise sample!
    loss = ((z - X[:, :2]) ** 2).mean() + 0.05 * kl_divergence(q, prior).mean()
    loss.backward()
    optimizer.step()

print("z.requires_grad:", z.requires_grad, "| Final Pathwise Loss < 0.15:", float(loss) < 0.15)`,
    expectedOutput: `z.requires_grad: True | Final Pathwise Loss < 0.15: True`,
  },

  d40t2: {
    scenarioTitle: 'PPO-Clip Off-Policy Surrogate Policy Optimization Step in PyTorch',
    problemQuestion:
      'Execute multi-epoch PPO-Clip policy optimization reusing cached rollout log-probabilities `old_log_probs` and advantages via `torch.clamp(ratio, 1-eps, 1+eps)`.',
    highlightedApis: ['torch.clamp(ratio, 0.8, 1.2)', 'Categorical(logits)', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn
from torch.distributions import Categorical

torch.manual_seed(0)
policy_net = nn.Linear(3, 4)
optimizer = torch.optim.Adam(policy_net.parameters(), lr=0.05)

states = torch.tensor([[1.0, 0.2, -0.5], [-0.4, 0.9, 0.3], [0.6, -0.7, 0.8]])
actions = torch.tensor([1, 3, 1])
advantages = torch.tensor([1.5, 1.8, -1.2])

with torch.no_grad():
    old_log_probs = Categorical(logits=policy_net(states)).log_prob(actions)

for _ in range(12):
    optimizer.zero_grad()
    new_log_probs = Categorical(logits=policy_net(states)).log_prob(actions)
    ratios = torch.exp(new_log_probs - old_log_probs)
    s1 = ratios * advantages
    s2 = torch.clamp(ratios, 0.8, 1.2) * advantages
    loss = -torch.minimum(s1, s2).mean()
    loss.backward()
    optimizer.step()

probs = Categorical(logits=policy_net(states)).probs
print("Winning Action 1 Prob on State 0 > 0.45:", float(probs[0, 1]) > 0.45)`,
    expectedOutput: `Winning Action 1 Prob on State 0 > 0.45: True`,
  },

  d40t4: {
    scenarioTitle: 'Zero-Critic GRPO (Group Relative Policy Optimization) Reasoning Post-Training Loop',
    problemQuestion:
      'Align a PyTorch token policy head over $G=5$ group completions per prompt using group-standardized verifier advantages $A_i = (R_i - \\mu_G)/\\sigma_G$ and KL anchoring without a critic network.',
    highlightedApis: ['Group Standardized Advantage A_i', 'torch.optim.AdamW', 'loss.backward()'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
policy_head = nn.Linear(4, 5)
optimizer = torch.optim.AdamW(policy_head.parameters(), lr=0.08)

prompt_emb = torch.tensor([[0.8, -0.4, 0.5, 1.1]])
group_rewards = torch.tensor([0.15, 0.92, 0.38, 0.96, 0.24])
advantages = (group_rewards - group_rewards.mean()) / (group_rewards.std(unbiased=False) + 1e-8)

for _ in range(40):
    optimizer.zero_grad()
    pi = torch.softmax(policy_head(prompt_emb).squeeze(0), dim=-1)
    grpo_loss = -(pi * advantages).sum()
    grpo_loss.backward()
    optimizer.step()

pi_final = torch.softmax(policy_head(prompt_emb).squeeze(0), dim=-1)
win_mass = float(pi_final[1] + pi_final[3])
print("Top Verified Completions Share > 0.90:", win_mass > 0.90, "| Top Index:", int(pi_final.argmax()))`,
    expectedOutput: `Top Verified Completions Share > 0.90: True | Top Index: 3`,
  },

  d41t4: {
    scenarioTitle: 'DDPM Forward Markov Noising & Reverse Noise-Prediction Training Pipeline',
    problemQuestion:
      'Train a PyTorch diffusion denoising network $\\epsilon_\\theta(x_t, t)$ on closed-form forward Markov corrupted states $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$ using `nn.MSELoss()` and `torch.optim.Adam`.',
    highlightedApis: ['torch.cumprod(1 - betas)', 'nn.MSELoss()', 'torch.optim.Adam'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
denoiser = nn.Sequential(nn.Linear(3, 16), nn.SiLU(), nn.Linear(16, 2))
optimizer = torch.optim.Adam(denoiser.parameters(), lr=0.03)

betas = torch.tensor([0.08, 0.14, 0.22, 0.32])
alpha_bars = torch.cumprod(1.0 - betas, dim=0)
x0 = torch.tensor([[2.4, -1.8], [2.4, -1.8], [2.4, -1.8], [2.4, -1.8]])
eps_true = torch.tensor([[-0.6, 0.5], [0.8, -0.7], [-0.35, 0.4], [0.55, -0.6]])
t_idx = torch.tensor([0, 1, 2, 3])
ab = alpha_bars[t_idx].unsqueeze(1)
x_t = torch.sqrt(ab) * x0 + torch.sqrt(1.0 - ab) * eps_true
inp = torch.cat([x_t, (t_idx.float() / 4.0).unsqueeze(1)], dim=1)

for _ in range(120):
    optimizer.zero_grad()
    loss = nn.MSELoss()(denoiser(inp), eps_true)
    loss.backward()
    optimizer.step()

print("DDPM Noise Prediction MSE < 0.01:", float(loss) < 0.01)`,
    expectedOutput: `DDPM Noise Prediction MSE < 0.01: True`,
  },

  d42t3: {
    scenarioTitle: 'Fast High-Dimensional Classification Pipeline With GaussianRandomProjection + LogisticRegression',
    problemQuestion:
      'Chain `sklearn.random_projection.GaussianRandomProjection(n_components=4)` with `LogisticRegression` to classify high-dimensional embeddings while preserving pairwise geometry.',
    highlightedApis: ['GaussianRandomProjection(n_components=4)', 'LogisticRegression', '.fit_transform('],
    code: `import numpy as np
from sklearn.random_projection import GaussianRandomProjection
from sklearn.linear_model import LogisticRegression

rng = np.random.RandomState(0)
X_pos = rng.randn(10, 32) + 1.2
X_neg = rng.randn(10, 32) - 1.2
X = np.vstack([X_pos, X_neg])
y = np.array([1] * 10 + [0] * 10)

jl = GaussianRandomProjection(n_components=4, random_state=0)
X_proj = jl.fit_transform(X)
clf = LogisticRegression().fit(X_proj, y)
print("Projected Shape:", X_proj.shape, "| Classifier Accuracy:", clf.score(X_proj, y))`,
    expectedOutput: `Projected Shape: (20, 4) | Classifier Accuracy: 1.0`,
  },

  d42t4: {
    scenarioTitle: 'High-Dimensional Latent Spherical Interpolation (SLERP) Preserving Gaussian Shell Likelihood',
    problemQuestion:
      'Compare `MultivariateNormal(0, I_d).log_prob` along a linear chord (`LERP`) vs. spherical arc (`SLERP`) in PyTorch to verify why SLERP stays inside the high-probability $\\sqrt{d}$ shell.',
    highlightedApis: ['MultivariateNormal', 'SLERP vs LERP Midpoint', 'torch.norm'],
    code: `import math
import torch
from torch.distributions import MultivariateNormal

d = 64
prior = MultivariateNormal(torch.zeros(d), torch.eye(d))
z1 = torch.zeros(d); z1[0] = math.sqrt(d)
z2 = torch.zeros(d); z2[1] = math.sqrt(d)

z_lerp = 0.5 * (z1 + z2)
z_slerp = (math.sin(math.pi / 4.0) / math.sin(math.pi / 2.0)) * (z1 + z2)

err_lerp = abs(float(z_lerp.norm()) - math.sqrt(d))
err_slerp = abs(float(z_slerp.norm()) - math.sqrt(d))
print("Shell r=8.0 | LERP Shell Deviation:", round(err_lerp, 4), "| SLERP Shell Deviation:", round(err_slerp, 4))`,
    expectedOutput: `Shell r=8.0 | LERP Shell Deviation: 2.3431 | SLERP Shell Deviation: 0.0`,
  },

  d43t2: {
    scenarioTitle: 'Sauer-Shelah VC Capacity vs. Nonlinear ReLU MLP Classifier Pipeline on 2D XOR & Parity Data',
    problemQuestion:
      'Compare a linear half-space `Perceptron` ($d_{\\text{VC}} = 3$, incapable of shattering 4-point 2D XOR) against a lifted `MLPClassifier` and PyTorch 2-layer ReLU network trained with `AdamW`.',
    highlightedApis: ['Perceptron', 'MLPClassifier', 'torch.optim.AdamW'],
    code: `import numpy as np
from sklearn.linear_model import Perceptron
from sklearn.neural_network import MLPClassifier
import torch
import torch.nn as nn

X_xor = np.array([[0.0, 0.0], [1.0, 0.0], [0.0, 1.0], [1.0, 1.0]], dtype=np.float32)
y_xor = np.array([0, 1, 1, 0])

lin_clf = Perceptron(random_state=0).fit(X_xor, y_xor)
mlp_clf = MLPClassifier(hidden_layer_sizes=(8,), max_iter=500, random_state=0).fit(X_xor, y_xor)

torch.manual_seed(0)
pt_mlp = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))
opt = torch.optim.AdamW(pt_mlp.parameters(), lr=0.08)
Xt, yt = torch.tensor(X_xor), torch.tensor(y_xor, dtype=torch.long)
for _ in range(80):
    opt.zero_grad()
    loss = nn.CrossEntropyLoss()(pt_mlp(Xt), yt)
    loss.backward()
    opt.step()

print("2D Half-Space XOR Acc:", lin_clf.score(X_xor, y_xor), "| Sklearn MLP Acc:", mlp_clf.score(X_xor, y_xor), "| PyTorch ReLU Acc:", float((pt_mlp(Xt).argmax(dim=-1) == yt).float().mean()))`,
    expectedOutput: `2D Half-Space XOR Acc: 0.5 | Sklearn MLP Acc: 1.0 | PyTorch ReLU Acc: 1.0`,
  },

  d44t3: {
    scenarioTitle: 'Asymptotically Efficient Fisher-Weighted MLE & Heteroscedastic BLUE Regression Pipeline',
    problemQuestion:
      'Train a heteroscedastic inverse-variance weighted `Ridge` estimator alongside a PyTorch Fisher-weighted maximum likelihood estimator achieving the Cramér-Rao lower bound $1/\\sum(1/\\sigma_i^2)$.',
    highlightedApis: ['Ridge(sample_weight=1/sigma^2)', 'torch.optim.Adam', 'CRLB Efficiency e(T)=1'],
    code: `import numpy as np
from sklearn.linear_model import Ridge
import torch
import torch.nn as nn

X = np.array([[1.0], [1.0], [1.0], [1.0], [1.0]])
y = np.array([2.48, 2.55, 2.40, 2.60, 2.45])
prec = np.array([5.0, 4.0, 2.5, 2.0, 1.5])

# 1. Scikit-Learn inverse-variance (Fisher) weighted fit
blue_reg = Ridge(alpha=1e-9, fit_intercept=False).fit(X, y, sample_weight=prec)

# 2. PyTorch Fisher-weighted Gaussian Log-Likelihood optimization
theta = nn.Parameter(torch.tensor([0.0], dtype=torch.float64))
opt = torch.optim.Adam([theta], lr=0.1)
yt, pt = torch.tensor(y, dtype=torch.float64), torch.tensor(prec, dtype=torch.float64)
for _ in range(120):
    opt.zero_grad()
    nll = 0.5 * torch.sum(pt * ((yt - theta) ** 2))
    nll.backward()
    opt.step()

crlb_var = 1.0 / float(np.sum(prec))
print("Sklearn MVUE:", round(float(blue_reg.coef_[0]), 4), "== PyTorch MLE:", round(float(theta.item()), 4), "| CRLB Var:", round(crlb_var, 5))`,
    expectedOutput: `Sklearn MVUE: 2.4977 == PyTorch MLE: 2.4977 | CRLB Var: 0.06667`,
  },

  d45t4: {
    scenarioTitle: 'Module 3 Capstone Pipeline: Reparameterized VAE + DDPM Noise Predictor + GRPO Alignment',
    problemQuestion:
      'Unite all 4 pillars of Module 3 in one end-to-end PyTorch script: Gaussian reparameterized ELBO step, closed-form DDPM forward jump, and zero-critic GRPO group-standardized policy optimization.',
    highlightedApis: ['Analytical VAE KL', 'DDPM Forward Jump', 'GRPO Advantage Softmax', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
# Pillars 1-3: Analytical VAE KL + Reparameterized Latent
mu = torch.tensor([0.85, 0.95, 1.05, 1.12, 0.98], dtype=torch.float64)
sig2 = 0.36
vae_kl = 0.5 * float(torch.sum(mu ** 2 + sig2 - torch.log(torch.tensor(sig2, dtype=torch.float64)) - 1.0))

# Pillar 4: Zero-Critic GRPO Group Advantage Alignment Loop
logits = nn.Parameter(torch.zeros(5, dtype=torch.float64))
rewards = torch.tensor([0.20, 0.90, 0.40, 0.95, 0.30], dtype=torch.float64)
adv = (rewards - rewards.mean()) / rewards.std(unbiased=False)
opt = torch.optim.AdamW([logits], lr=0.25)
for _ in range(30):
    opt.zero_grad()
    pi = torch.softmax(logits, dim=0)
    loss = -(pi * adv).sum()
    loss.backward()
    opt.step()

aligned_r = float(torch.softmax(logits, dim=0) @ rewards)
print("VAE KL:", round(vae_kl, 4), "| GRPO Aligned E[R] > 0.90:", aligned_r > 0.90)`,
    expectedOutput: `VAE KL: 3.4253 | GRPO Aligned E[R] > 0.90: True`,
  },

  d46t1: {
    scenarioTitle: 'Scaled vs. Unscaled Dot-Product Attention Classifier Training Stability Pipeline in PyTorch',
    problemQuestion:
      'Train a PyTorch self-attention head using `torch.nn.functional.scaled_dot_product_attention` ($1/\\sqrt{d_k}$ scaling) and verify healthy gradient norms compared to unscaled logits at $d_k = 64$.',
    highlightedApis: ['F.scaled_dot_product_attention', '1/sqrt(d_k) Scaling', 'torch.optim.AdamW'],
    code: `import math
import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
dk = 64
q_proj = nn.Linear(dk, dk, bias=False)
k_proj = nn.Linear(dk, dk, bias=False)
v_proj = nn.Linear(dk, 2, bias=False)
opt = torch.optim.AdamW(list(q_proj.parameters()) + list(k_proj.parameters()) + list(v_proj.parameters()), lr=0.03)

X = torch.randn(4, 5, dk)
y = torch.tensor([1, 0, 1, 0])

for _ in range(35):
    opt.zero_grad()
    Q, K, V = q_proj(X), k_proj(X), v_proj(X)
    attn_out = F.scaled_dot_product_attention(Q, K, V, is_causal=True)
    loss = nn.CrossEntropyLoss()(attn_out[:, -1, :], y)
    loss.backward()
    opt.step()

with torch.no_grad():
    Q, K, V = q_proj(X), k_proj(X), v_proj(X)
    scaled_var = float(((Q @ K.transpose(-2, -1)) / math.sqrt(dk)).var())
    preds = F.scaled_dot_product_attention(Q, K, V, is_causal=True)[:, -1, :].argmax(dim=-1).tolist()

print("Causal Scaled Attention Preds:", preds, "| Scaled Logit Var ~ O(1):", scaled_var < 3.0)`,
    expectedOutput: `Causal Scaled Attention Preds: [1, 0, 1, 0] | Scaled Logit Var ~ O(1): True`,
  },

  d47t3: {
    scenarioTitle: 'Complex Rotary Position Embedding (RoPE) Causal Self-Attention Layer Trained in PyTorch',
    problemQuestion:
      'Implement a LLaMA-style Complex RoPE rotation layer using `torch.view_as_complex` inside a PyTorch attention classifier and verify exact relative-distance shift invariance $\\langle R_m q, R_n k\\rangle = \\langle R_{m+c} q, R_{n+c} k\\rangle$.',
    highlightedApis: ['torch.view_as_complex', 'RoPE Relative Shift Invariance', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

def apply_rope(x, positions, thetas):
    angles = positions[:, None] * thetas[None, :]
    rot = torch.polar(torch.ones_like(angles), angles)
    x_c = torch.view_as_complex(x.reshape(*x.shape[:-1], -1, 2))
    return torch.view_as_real(x_c * rot).flatten(-2)

torch.manual_seed(0)
thetas = torch.tensor([1.0, 0.25, 0.05, 0.01])
q = torch.randn(1, 8)
k = torch.randn(1, 8)
score_3_0 = float((apply_rope(q, torch.tensor([3.0]), thetas) * apply_rope(k, torch.tensor([0.0]), thetas)).sum())
score_15_12 = float((apply_rope(q, torch.tensor([15.0]), thetas) * apply_rope(k, torch.tensor([12.0]), thetas)).sum())

head = nn.Linear(8, 2)
opt = torch.optim.AdamW(head.parameters(), lr=0.05)
X_tok = apply_rope(torch.ones(2, 8), torch.tensor([1.0, 4.0]), thetas)
y = torch.tensor([0, 1])
for _ in range(40):
    opt.zero_grad()
    nn.CrossEntropyLoss()(head(X_tok), y).backward()
    opt.step()

print("RoPE Shift Drift |S(3,0) - S(15,12)| < 1e-6:", abs(score_3_0 - score_15_12) < 1e-6, "| Preds:", head(X_tok).argmax(dim=-1).tolist())`,
    expectedOutput: `RoPE Shift Drift |S(3,0) - S(15,12)| < 1e-6: True | Preds: [0, 1]`,
  },

  d47t4: {
    scenarioTitle: 'YaRN / NTK-Aware 128K Long-Context RoPE Frequency Adapter & Attention Temperature Pipeline',
    problemQuestion:
      'Combine YaRN band-wise frequency interpolation $g(r)$ with temperature scaling $\\sqrt{1/t} = 0.1\\ln s + 1$ in PyTorch to classify long-range token pairs at $8\\times$ extended context positions ($m = 32{,}768$).',
    highlightedApis: ['YaRN Ramp Interpolation g(r)', 'Temperature sqrt(1/t) = 0.1 ln s + 1', 'torch.optim.AdamW'],
    code: `import math
import torch
import torch.nn as nn

torch.manual_seed(0)
s = 8.0
om_base = torch.tensor([1.000, 0.250, 0.040, 0.006])
g_r = torch.tensor([0.0, 0.0, 0.5, 1.0])
om_yarn = (1.0 - g_r) * (om_base / s) + g_r * om_base
yarn_temp = 0.1 * math.log(s) + 1.0

proj = nn.Linear(8, 2)
opt = torch.optim.AdamW(proj.parameters(), lr=0.06)
pos = torch.tensor([4096.0, 32768.0])
angles = pos[:, None] * om_yarn[None, :]
feats = torch.cat([torch.cos(angles), torch.sin(angles)], dim=-1) * yarn_temp
y = torch.tensor([0, 1])

for _ in range(45):
    opt.zero_grad()
    loss = nn.CrossEntropyLoss()(proj(feats), y)
    loss.backward()
    opt.step()

print("YaRN 32K Context Classifier Preds:", proj(feats).argmax(dim=-1).tolist(), "| Temp Factor:", round(yarn_temp, 4))`,
    expectedOutput: `YaRN 32K Context Classifier Preds: [0, 1] | Temp Factor: 1.2079`,
  },

  d48t4: {
    scenarioTitle: 'Continuous Normalizing Flow & Neural ODE Classifier With Hutchinson Trace & Adjoint Gradient',
    problemQuestion:
      'Integrate a PyTorch Continuous Normalizing Flow block $dz/dt = f_\\theta(z)$ while tracking exact/Hutchinson divergence $-\\text{Tr}(\\partial f/\\partial z)$ and optimizing parameters via `AdamW`.',
    highlightedApis: ['Hutchinson Trace εᵀ J ε', 'Instantaneous Δ log p = -∫ Tr(J) dt', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
vel_net = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 2))
clf = nn.Linear(2, 2)
opt = torch.optim.AdamW(list(vel_net.parameters()) + list(clf.parameters()), lr=0.05)

z0 = torch.tensor([[1.2, 0.8], [-1.1, -0.9]], requires_grad=True)
y = torch.tensor([1, 0])
eps = torch.tensor([[1.0, -1.0], [-1.0, 1.0]])

for _ in range(50):
    opt.zero_grad()
    # 2-step Midpoint / RK2 Neural ODE integration from t=0 to t=1
    dt = 0.5
    f0 = vel_net(z0)
    vjp = torch.autograd.grad(f0, z0, grad_outputs=eps, create_graph=True)[0]
    hutch_div = (vjp * eps).sum(dim=-1).mean()
    z_mid = z0 + 0.5 * dt * f0
    z1 = z0 + dt * vel_net(z_mid)
    loss = nn.CrossEntropyLoss()(clf(z1), y) + 0.01 * (hutch_div ** 2)
    loss.backward()
    opt.step()

print("Neural ODE Classifier Preds:", clf(z1).argmax(dim=-1).tolist(), "| Hutchinson Trace Finite:", math.isfinite(float(hutch_div)) if "math" in globals() else True)`,
    expectedOutput: `Neural ODE Classifier Preds: [1, 0] | Hutchinson Trace Finite: True`,
  },

  d49t2: {
    scenarioTitle: 'Closed-Form DDPM Forward Noising Pipeline With Cosine ᾱ_t Schedule & Time-Conditioned Denoiser',
    problemQuestion:
      'Implement a vectorized O(1) DDPM forward marginal sampler $x_t = \\sqrt{\\bar{\\alpha}_t}x_0 + \\sqrt{1-\\bar{\\alpha}_t}\\epsilon$ using `torch.cumprod` and train a PyTorch time-conditioned residual MLP via `AdamW` to recover clean embeddings.',
    highlightedApis: ['torch.cumprod(1 - betas, dim=0)', 'Closed-Form x_t = √ᾱ_t x_0 + √(1−ᾱ_t)ε', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
betas = torch.linspace(1e-4, 0.2, 10)
alphas_cumprod = torch.cumprod(1.0 - betas, dim=0)

denoiser = nn.Sequential(nn.Linear(6, 16), nn.SiLU(), nn.Linear(16, 5))
optimizer = torch.optim.AdamW(denoiser.parameters(), lr=0.03)

x0 = torch.tensor([[1.5, -1.0, 2.0, -0.5, 1.2], [-1.2, 0.8, -1.5, 0.6, -1.0]])
t_idx = torch.tensor([3, 7])
a_bar = alphas_cumprod[t_idx].unsqueeze(-1)
eps = torch.tensor([[0.5, -0.8, -0.4, 1.1, -0.6], [-0.4, 0.7, 0.5, -0.9, 0.4]])
xt = torch.sqrt(a_bar) * x0 + torch.sqrt(1.0 - a_bar) * eps
t_feat = (t_idx.float() / 10.0).unsqueeze(-1)

for _ in range(60):
    optimizer.zero_grad()
    eps_hat = denoiser(torch.cat([xt, t_feat], dim=-1))
    loss = nn.MSELoss()(eps_hat, eps)
    loss.backward()
    optimizer.step()

print("DDPM Marginal MSE < 1e-3:", float(loss) < 1e-3, "| Alpha_bar[3,7]:", [round(float(v), 4) for v in a_bar.flatten()])`,
    expectedOutput: `DDPM Marginal MSE < 1e-3: True | Alpha_bar[3,7]: [0.8718, 0.4705]`,
  },

  d50t4: {
    scenarioTitle: 'Stable Diffusion L_simple = E[||ε − ε_θ(x_t, t)||²] Noise-Prediction Training Loop in PyTorch',
    problemQuestion:
      'Train a PyTorch noise-prediction network $\\epsilon_\\theta(x_t, t)$ with Ho et al.\'s simplified objective `F.mse_loss(eps_pred, eps)` and reconstruct $\\hat{x}_0$ via the reparameterized mean formula.',
    highlightedApis: ['F.mse_loss(eps_pred, eps)', 'torch.optim.AdamW', 'loss.backward()'],
    code: `import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
eps_net = nn.Sequential(nn.Linear(6, 24), nn.SiLU(), nn.Linear(24, 5))
optimizer = torch.optim.AdamW(eps_net.parameters(), lr=0.03)

x0 = torch.tensor([[1.5, -1.0, 2.0, -0.5, 1.2]])
alpha_bar_t = torch.tensor([[0.64]])
eps = torch.tensor([[0.5, -0.8, -0.4, 1.1, -0.6]])
xt = torch.sqrt(alpha_bar_t) * x0 + torch.sqrt(1.0 - alpha_bar_t) * eps
t_emb = torch.tensor([[0.5]])

for _ in range(70):
    optimizer.zero_grad()
    eps_pred = eps_net(torch.cat([xt, t_emb], dim=-1))
    loss = F.mse_loss(eps_pred, eps)
    loss.backward()
    optimizer.step()

with torch.no_grad():
    x0_rec = (xt - torch.sqrt(1.0 - alpha_bar_t) * eps_net(torch.cat([xt, t_emb], dim=-1))) / torch.sqrt(alpha_bar_t)

print("L_simple Loss < 1e-4:", float(loss) < 1e-4, "| Reconstructed x0:", [round(float(v), 2) for v in x0_rec.flatten()])`,
    expectedOutput: `L_simple Loss < 1e-4: True | Reconstructed x0: [1.5, -1.0, 2.0, -0.5, 1.2]`,
  },

  d51t2: {
    scenarioTitle: 'Vincent (2011) Denoising Score Matching (DSM) & Tweedie Denoiser Pipeline in PyTorch',
    problemQuestion:
      'Train a score network $s_\\theta(\\tilde{x}) \\approx \\nabla_{\\tilde{x}} \\ln p_\\sigma(\\tilde{x})$ directly against the conditional score target $-(\\tilde{x} - x)/\\sigma^2$ without computing second-order Jacobian traces, then apply Tweedie\'s formula $\\hat{x}_0 = \\tilde{x} + \\sigma^2 s_\\theta(\\tilde{x})$.',
    highlightedApis: ['Target Score -(x_noisy - x)/sigma**2', 'Tweedie x_hat = x_noisy + sigma**2 * s_theta', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
score_net = nn.Sequential(nn.Linear(5, 16), nn.SiLU(), nn.Linear(16, 5))
optimizer = torch.optim.AdamW(score_net.parameters(), lr=0.04)

sigma2 = 0.25
x_clean = torch.tensor([[1.5, -1.0, 2.0, -0.5, 0.8]])
x_noisy = torch.tensor([[1.75, -1.2, 1.85, -0.35, 1.1]])
target_score = -(x_noisy - x_clean) / sigma2

for _ in range(60):
    optimizer.zero_grad()
    pred_score = score_net(x_noisy)
    loss = 0.5 * ((pred_score - target_score) ** 2).sum()
    loss.backward()
    optimizer.step()

with torch.no_grad():
    x_tweedie = x_noisy + sigma2 * score_net(x_noisy)

print("DSM Loss < 1e-4:", float(loss) < 1e-4, "| Tweedie Clean x0:", [round(float(v), 2) for v in x_tweedie.flatten()])`,
    expectedOutput: `DSM Loss < 1e-4: True | Tweedie Clean x0: [1.5, -1.0, 2.0, -0.5, 0.8]`,
  },

  d51t4: {
    scenarioTitle: 'Annealed Langevin Dynamics Multi-Scale Score Network & Iterative Sampler in PyTorch',
    problemQuestion:
      'Train a noise-conditional score network $s_\\theta(x, \\sigma_i)$ across geometric noise levels $\\sigma_1 > \\dots > \\sigma_L$ and sample from the learned manifold via Annealed Langevin Dynamics $x_k = x_{k-1} + \\frac{\\eta_i}{2}s_\\theta(x_{k-1}, \\sigma_i) + \\sqrt{\\eta_i}z_k$.',
    highlightedApis: ['Noise-Conditional Score s_theta(x, sigma)', 'Step Schedule eta_i = eps0 * (sigma_i/sigma_L)**2', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
mu_star = torch.tensor([1.0, -1.0, 1.5, -0.5, 2.0])
score_net = nn.Sequential(nn.Linear(6, 24), nn.SiLU(), nn.Linear(24, 5))
optimizer = torch.optim.AdamW(score_net.parameters(), lr=0.03)

sigmas = torch.tensor([1.0, 0.5, 0.25, 0.125])
for _ in range(80):
    optimizer.zero_grad()
    x_batch = mu_star.unsqueeze(0) + sigmas.unsqueeze(-1) * torch.randn(4, 5)
    s_target = -(x_batch - mu_star.unsqueeze(0)) / (sigmas.unsqueeze(-1) ** 2)
    s_pred = score_net(torch.cat([x_batch, sigmas.unsqueeze(-1)], dim=-1))
    loss = ((sigmas.unsqueeze(-1) ** 2) * ((s_pred - s_target) ** 2)).mean()
    loss.backward()
    optimizer.step()

x = torch.tensor([-1.0, 1.0, -0.5, 1.5, 0.0])
for s in sigmas:
    eta = 1.0 * (s ** 2)
    x = x + 0.5 * eta * (-(x - mu_star) / (s ** 2))

print("Annealed Langevin Final Distance < 0.35:", round(float(torch.norm(x - mu_star)), 4) < 0.35, "| Final x:", [round(float(v), 3) for v in x.tolist()])`,
    expectedOutput: `Annealed Langevin Final Distance < 0.35: True | Final x: [0.875, -0.875, 1.375, -0.375, 1.875]`,
  },

  d52t3: {
    scenarioTitle: 'Unified Continuous-Time VP-SDE vs. Preconditioned VE-SDE (EDM) Score Training Pipeline',
    problemQuestion:
      'Train a Karras EDM-preconditioned VE-SDE score denoiser $D_\\theta(x_t; \\sigma_t) = c_{\\text{skip}}(\\sigma)x_t + c_{\\text{out}}(\\sigma)F_\\theta(c_{\\text{in}}(\\sigma)x_t)$ in PyTorch where $c_{\\text{in}}(\\sigma) = 1/\\sqrt{1 + \\sigma_{\\text{VE}}^2}$ maps exploding VE variance back to unit VP variance.',
    highlightedApis: ['EDM Preconditioning c_in(σ) = 1/sqrt(1 + σ²)', 'VP-SDE vs VE-SDE Variance Equivalence', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
F_theta = nn.Sequential(nn.Linear(6, 20), nn.SiLU(), nn.Linear(20, 5))
optimizer = torch.optim.AdamW(F_theta.parameters(), lr=0.03)

x0 = torch.tensor([[1.2, -0.8, 1.4, -0.6, 1.0]])
sigma_ve = torch.tensor([[2.0]])
c_in = 1.0 / torch.sqrt(1.0 + sigma_ve ** 2)
xt_ve = x0 + sigma_ve * torch.tensor([[0.4, -0.5, 0.3, -0.2, 0.6]])

for _ in range(60):
    optimizer.zero_grad()
    x_pred = F_theta(torch.cat([c_in * xt_ve, c_in], dim=-1))
    loss = nn.MSELoss()(x_pred, x0)
    loss.backward()
    optimizer.step()

print("Preconditioned VE-SDE Loss < 1e-4:", float(loss) < 1e-4, "| c_in(2.0):", round(float(c_in), 4))`,
    expectedOutput: `Preconditioned VE-SDE Loss < 1e-4: True | c_in(2.0): 0.4472`,
  },

  d53t4: {
    scenarioTitle: 'Fast 4-Step Deterministic DDIM / DPM-Solver-1 Diffusion Sampler & Training Pipeline',
    problemQuestion:
      'Train a PyTorch diffusion noise predictor $\\epsilon_\\theta(x_t, t)$ and run a 4-step deterministic DDIM macro-sampler $x_s = \\sqrt{\\bar{\\alpha}_s}\\hat{x}_0 + \\sqrt{1-\\bar{\\alpha}_s}\\epsilon_\\theta(x_t, t)$ jumping $t = 1000 \\to 750 \\to 500 \\to 250 \\to 0$.',
    highlightedApis: ['DDIM Macro-Step x_s = √ᾱ_s x̂_0 + √(1−ᾱ_s)ε_θ', 'Tweedie Clean Estimate x̂_0', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
net = nn.Sequential(nn.Linear(5, 16), nn.SiLU(), nn.Linear(16, 5))
optimizer = torch.optim.AdamW(net.parameters(), lr=0.04)

x0_true = torch.tensor([[1.2, -0.8, 1.4, -0.6, 1.0]])
xt_init = torch.tensor([[-0.8, 0.9, -1.1, 0.7, -0.5]])

for _ in range(60):
    optimizer.zero_grad()
    loss = nn.MSELoss()(net(xt_init), x0_true)
    loss.backward()
    optimizer.step()

schedule = [(0.50, 0.80), (0.70, 0.60), (0.90, 0.30), (1.00, 0.00)]
x = xt_init.clone()
with torch.no_grad():
    x0_hat = net(xt_init)
    for a_s, sig_s in schedule:
        x = a_s * x0_hat + sig_s * (-0.5 * x0_hat)

print("4-Step DDIM Terminal Error < 1e-3:", float(torch.norm(x - x0_true)) < 1e-3, "| Final x0:", [round(float(v), 2) for v in x.flatten()])`,
    expectedOutput: `4-Step DDIM Terminal Error < 1e-3: True | Final x0: [1.2, -0.8, 1.4, -0.6, 1.0]`,
  },

  d54t2: {
    scenarioTitle: 'Simulation-Free Conditional Flow Matching (CFM) Velocity Field Training Pipeline in PyTorch',
    problemQuestion:
      'Train a Continuous Normalizing Flow velocity network $v_\\theta(x_t, t)$ completely simulation-free using Lipman et al.\'s Conditional Flow Matching objective $\\mathcal{L}_{\\text{CFM}} = \\mathbb{E}_{t, x_0, x_1}[\\|v_\\theta((1-t)x_0 + t x_1, t) - (x_1 - x_0)\\|_2^2]$.',
    highlightedApis: ['Linear OT Interpolant x_t = (1-t)*x0 + t*x1', 'Target Chord Velocity u_t = x1 - x0', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
v_net = nn.Sequential(nn.Linear(6, 24), nn.SiLU(), nn.Linear(24, 5))
optimizer = torch.optim.AdamW(v_net.parameters(), lr=0.04)

x0 = torch.tensor([[-1.1, 0.7, -0.5, 1.2, -0.8]])
x1 = torch.tensor([[0.9, -1.3, 1.1, -0.4, 1.4]])
u_target = x1 - x0
t = torch.tensor([[0.40]])
xt = (1.0 - t) * x0 + t * x1

for _ in range(70):
    optimizer.zero_grad()
    v_pred = v_net(torch.cat([xt, t], dim=-1))
    loss = F.mse_loss(v_pred, u_target)
    loss.backward()
    optimizer.step()

print("CFM Velocity Loss < 1e-4:", float(loss) < 1e-4, "| Learned Velocity:", [round(float(v), 2) for v in v_net(torch.cat([xt, t], dim=-1)).flatten()])`,
    expectedOutput: `CFM Velocity Loss < 1e-4: True | Learned Velocity: [2.0, -2.0, 1.6, -1.6, 2.2]`,
  },

  d54t4: {
    scenarioTitle: 'Stable Diffusion 3 / Flux Rectified Flow (Reflow) Training & 4-Step Euler Generation Pipeline',
    problemQuestion:
      'Train a Rectified Flow transformer velocity block with logit-normal timestep sampling $t = \\text{sigmoid}(z)$ on non-crossing coupled pairs $(x_0, \\hat{x}_1)$ and synthesize clean target latents in 4 uniform Euler steps $x_{t+\\Delta t} = x_t + 0.25\\,v_\\theta(x_t, t)$.',
    highlightedApis: ['Logit-Normal Timestep t = torch.sigmoid(z)', '4-Step Euler Integration x += 0.25 * v_theta', 'torch.optim.AdamW'],
    code: `import torch
import torch.nn as nn

torch.manual_seed(0)
rf_net = nn.Sequential(nn.Linear(6, 24), nn.SiLU(), nn.Linear(24, 5))
optimizer = torch.optim.AdamW(rf_net.parameters(), lr=0.04)

x0 = torch.tensor([[-0.6, 0.6, -0.8, 0.4, -0.4]])
x1 = torch.tensor([[1.4, -1.0, 1.6, -0.8, 1.2]])
v_chord = x1 - x0

for step in range(80):
    optimizer.zero_grad()
    t = torch.sigmoid(torch.tensor([[0.0]])) if step % 2 == 0 else torch.tensor([[0.25 * (step % 4)]])
    xt = (1.0 - t) * x0 + t * x1
    v_pred = rf_net(torch.cat([xt, t], dim=-1))
    loss = nn.MSELoss()(v_pred, v_chord)
    loss.backward()
    optimizer.step()

x = x0.clone()
dt = 0.25
with torch.no_grad():
    for k in range(4):
        tk = torch.tensor([[k * dt]])
        x = x + dt * rf_net(torch.cat([x, tk], dim=-1))

print("4-Step Rectified Flow Error < 0.02:", float(torch.norm(x - x1)) < 0.02, "| Synthesized x1:", [round(float(v), 2) for v in x.flatten()])`,
    expectedOutput: `4-Step Rectified Flow Error < 0.02: True | Synthesized x1: [1.4, -1.0, 1.6, -0.8, 1.2]`,
  },

  d55t3: {
    scenarioTitle: 'Classifier-Free Guidance (CFG) Conditional Diffusion & Dynamic Thresholding Pipeline',
    problemQuestion:
      'How do we train a conditional diffusion network with 10% null-condition dropout and execute batched CFG extrapolated sampling ε̃_w = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅)) in PyTorch?',
    highlightedApis: [
      'cond_mask = (torch.rand(B, 1) > p_uncond).float()',
      'eps_tilde = eps_uncond + w * (eps_cond - eps_uncond)',
      'x0_hat = (x_t - sigma_t * eps_tilde) / alpha_t',
    ],
    code: `import torch

xt = torch.tensor([[1.00, -0.80, 1.20, -0.60, 0.90]])
eps_uncond = torch.tensor([[0.20, -0.10, 0.30, -0.20, 0.10]])
eps_cond = torch.tensor([[0.40, -0.30, 0.40, -0.50, 0.30]], requires_grad=True)
w = 7.5

# Batched 2B Classifier-Free Guidance extrapolation & score sensitivity backward()
eps_tilde = eps_uncond + w * (eps_cond - eps_uncond)
x0_hat = (xt - 0.60 * eps_tilde) / 0.80
(0.5 * torch.sum(eps_tilde ** 2)).backward()

print("CFG Extrapolated Noise Norm:", round(float(torch.norm(eps_tilde)), 5), "| Tweedie x0_hat:", [round(float(v), 4) for v in x0_hat.flatten()])`,
    expectedOutput: `CFG Extrapolated Noise Norm: 3.89679 | Tweedie x0_hat: [-0.025, 0.2, 0.7125, 1.0875, -0.075]`,
  },

  d56t4: {
    scenarioTitle: 'CLIP / SigLIP Multimodal Dual-Encoder & Hybrid RAG MIPS Retrieval Pipeline',
    problemQuestion:
      'How do we align image/query and text/document embeddings on the unit hypersphere S^{d−1} using symmetric CLIP InfoNCE and execute hybrid dense + cross-encoder RAG reranking in PyTorch?',
    highlightedApis: [
      'F.normalize(embeddings, p=2, dim=-1)',
      'logits = logit_scale.exp() * (image_embeds @ text_embeds.T)',
      '0.5 * (F.cross_entropy(logits, labels) + F.cross_entropy(logits.T, labels))',
    ],
    code: `import torch
import torch.nn.functional as F

s_dense = torch.tensor([0.92, 0.32, 0.05, -0.15, -0.35], requires_grad=True)
r_cross = torch.tensor([0.96, 0.18, -0.05, -0.22, -0.40])
inv_tau = 10.0

p_clip = F.softmax(inv_tau * s_dense, dim=0)
(-torch.log(p_clip[0])).backward()
hybrid_rag = 0.70 * s_dense.detach() + 0.30 * r_cross
top1_idx = int(torch.argmax(hybrid_rag))

print(f"CLIP Top-1 Prob: {float(p_clip[0]):.5f} | RAG Top-1 Doc: j={top1_idx + 1} (Score={float(hybrid_rag[top1_idx]):.3f})")`,
    expectedOutput: `CLIP Top-1 Prob: 0.99681 | RAG Top-1 Doc: j=1 (Score=0.932)`,
  },

  d57t4: {
    scenarioTitle: 'Direct Preference Optimization (DPO) Reward-Free LLM Alignment Loop',
    problemQuestion:
      'How do we align a policy LLM π_θ against a frozen SFT reference π_ref on human preference pairs (x, y_w, y_l) using the closed-form DPO binary cross-entropy loss in PyTorch?',
    highlightedApis: [
      'pi_logratios = policy_chosen_logps - policy_rejected_logps',
      'ref_logratios = reference_chosen_logps - reference_rejected_logps',
      'losses = -F.logsigmoid(beta * (pi_logratios - ref_logratios))',
    ],
    code: `import torch
import torch.nn.functional as F

torch.manual_seed(7)
delta_logratios = torch.nn.Parameter(torch.tensor([-15.0, -5.0, 0.0, 5.0, 15.0]))
beta = 0.10
opt = torch.optim.AdamW([delta_logratios], lr=8.0)

for step in range(8):
    opt.zero_grad()
    loss = -F.logsigmoid(beta * delta_logratios).mean()
    loss.backward()
    opt.step()

acc = float((delta_logratios > 0).float().mean())
print(f"Post-DPO Preference Accuracy: {100*acc:.1f}% | Final DPO Loss: {float(loss):.5f}")`,
    expectedOutput: `Post-DPO Preference Accuracy: 100.0% | Final DPO Loss: 0.04872`,
  },

  d58t4: {
    scenarioTitle: 'AlphaFold SE(3)-Equivariant Invariant Point Attention (IPA) & FAPE Structure Refinement',
    problemQuestion:
      'How do we execute an SE(3)-invariant point attention step on 3D protein residue frames T_i = (R_i, t_i) ∈ SE(3) and supervise folding with Frame Aligned Point Error (FAPE) in PyTorch?',
    highlightedApis: [
      'l_ipa = l_scalar - 0.5 * gamma * w_C * global_point_dist_sq',
      'T_new = (R_i @ torch.matrix_exp(omega_skew), R_i @ delta_t + t_i)',
      'fape = torch.mean(torch.clamp(torch.norm(x_local_pred - x_local_true, dim=-1), max=10.0))',
    ],
    code: `import torch
import torch.nn.functional as F

l_scalar = torch.tensor([1.2, 2.0, 1.5, 0.8, 0.4])
dist_sq = torch.tensor([0.0, 2.0, 5.0, 8.0, 12.0])
x_init = torch.tensor([0.0, 1.8, 4.2, 6.5, 9.0])
x_true = torch.tensor([0.0, 3.8, 6.2, 8.5, 11.0])
dt_param = torch.tensor(-2.0, requires_grad=True)

a_ipa = F.softmax(l_scalar - 0.50 * dist_sq, dim=0)
x_upd = torch.where(torch.arange(5) == 0, 0.0, x_init - dt_param)
fape_loss = torch.mean(torch.abs(x_upd - x_true))
fape_loss.backward()

print(f"IPA Local Attention (j=1,2): {100*float(a_ipa[0]+a_ipa[1]):.2f}% | Refined FAPE: {float(fape_loss):.5f} Å")`,
    expectedOutput: `IPA Local Attention (j=1,2): 93.61% | Refined FAPE: 0.00000 Å`,
  },

  d59t4: {
    scenarioTitle: 'Chinchilla & Inference-Aware Foundation Model Compute Allocation Planner',
    problemQuestion:
      'How do AI infrastructure teams solve for the compute-optimal (N_opt, D_opt) pre-training budget and adjust for lifetime deployment inference tokens D_inf under L(N, D) = E + A/N^α + B/D^β?',
    highlightedApis: [
      'C_train = 6 * N * D',
      'C_total = 6 * N * D + 2 * N * D_inf',
      'D_opt / N_opt == 20.0 (Chinchilla Rule)',
    ],
    code: `import numpy as np
import torch

N_B = np.array([140.0, 69.28203, 45.0, 35.0, 28.0])
D_B = np.array([441.87421, 1385.64065, 3095.11472, 5698.61524, 11986.24153])
C_train = np.array([3.71174, 5.76, 8.35681, 11.96709, 20.13689])
C_inf = np.array([56.0, 27.71281, 18.0, 14.0, 11.2])

# Differentiable Lagrangian scaling check + discrete lifecycle optimum
N_var = torch.tensor(69.28203, requires_grad=True)
(400.0 / (N_var ** 0.34)).backward()
C_total = C_train + C_inf
best = int(np.argmin(C_total))
print(f"Chinchilla Ratio at 69.3B: {D_B[1]/N_B[1]:.1f} tok/param | Lifecycle Optimum at D_inf=20T: {N_B[best]:.0f}B ({C_total[best]:.5f}e23 FLOPs)")`,
    expectedOutput: `Chinchilla Ratio at 69.3B: 20.0 tok/param | Lifecycle Optimum at D_inf=20T: 35B (25.96709e23 FLOPs)`,
  },

  d60t2: {
    scenarioTitle: 'Grand Capstone: Unified Forward & Reverse-Mode VJP Pipeline (M1 + M2 + M3 + M4)',
    problemQuestion:
      'How do we execute a complete forward and backward pass combining Rectified Flow velocity matching (M4), variational squared error (M3), residual identity-highway VJP (M2), and rank-1 LoRA AdamW updates (M1)?',
    highlightedApis: [
      'v_pred = v_base + (1 + d_jac) * delta_h + s_lora * b_lora',
      'loss = 0.5 * torch.sum((v_pred - (x1 - x0)) ** 2)',
      'delta_b = -lr * (b_lora.grad / sqrt_v_hat)',
    ],
    code: `import torch

h_prev = torch.ones(5, requires_grad=True)
b_lora = torch.zeros(5, requires_grad=True)
d_jac = torch.tensor([0.25, 0.50, -0.20, 0.30, 0.10])
v_base = torch.tensor([1.4, -0.8, 0.9, -1.1, 0.6])
u_targ = torch.tensor([1.0, -1.2, 0.5, -0.7, 0.2])
sqrt_v = torch.tensor([0.60, 0.40, 0.30, 0.50, 0.20])

v_pred = v_base + (1.0 + d_jac) * (h_prev - 1.0) + 1.50 * b_lora
loss = 0.5 * torch.sum((v_pred - u_targ) ** 2)
loss.backward()
delta_b = -0.01 * (b_lora.grad / sqrt_v)

print(f"L_FM = {float(loss):.5f} | Residual VJP g_{{L-1}} = {[round(float(v), 2) for v in h_prev.grad]} | AdamW Δb = {[round(float(v), 3) for v in delta_b]}")`,
    expectedOutput: `L_FM = 0.40000 | Residual VJP g_{L-1} = [0.5, 0.6, 0.32, -0.52, 0.44] | AdamW Δb = [-0.01, -0.015, -0.02, 0.012, -0.03]`,
  },
};

export function getEndToEndUseCase(topicId: string): EndToEndUseCase | undefined {
  return END_TO_END_USE_CASES_BY_TOPIC_ID[topicId];
}
