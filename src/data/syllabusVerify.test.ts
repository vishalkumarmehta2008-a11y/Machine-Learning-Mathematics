import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_DAYS_1_TO_60 } from './syllabusDays1to60';
import { validateTopicIntegrity } from '../utils/mathEngine';
import {
  buildTopicTraceGraph,
  collectConnectedTrace,
  UNUSED_DISTRACTOR_TOKENS,
} from '../utils/traceConnector';
import { getTopicLibraryUseCases } from './libraryUseCasesIndex';
import { END_TO_END_USE_CASES_BY_TOPIC_ID, getEndToEndUseCase } from './endToEndUseCases';

const EXPECTED_UNUSED_MATRIX_CELLS = (id: string): boolean => {
  // Explicitly unused distractor/context rows and columns in selective tables
  if (/^d1t1-E-r[23]c\d$/.test(id)) return true;
  if (/^d1t4-X-r[123]c\d$/.test(id)) return true;
  if (/^d2t1-K-r[123]c\d$/.test(id)) return true;
  if (/^d2t2-B-r[123]c\d$/.test(id)) return true;
  if (/^d2t3-A-r3c\d$/.test(id)) return true;
  if (/^d2t4-A-r[23]c\d$/.test(id)) return true;
  if (/^d4t4-Wxh-r[23]c\d$/.test(id)) return true;
  if (/^d11t3-X-r\dc[234]$/.test(id)) return true;
  if (/^d13t4-X-r[123]c\d$/.test(id)) return true;
  if (/^d13t4-X-r0c4$/.test(id)) return true;
  if (/^d14t1-Q-r[123]c\d$/.test(id)) return true;
  if (/^d14t4-X-r\dc[134]$/.test(id)) return true;
  if (/^d15t1-H-r[23]c\d$/.test(id)) return true;
  if (/^d16t3-M-r[123]c\d$/.test(id)) return true;
  if (/^d25t1-H-r2c\d$/.test(id)) return true;
  if (/^d26t4-X-r3c\d$/.test(id)) return true;
  if (/^d27t1-X-r0c[123]$/.test(id)) return true;
  if (/^d27t1-X-r[123]c\d$/.test(id)) return true;
  if (/^d28t1-X-r[03]c[1234]$/.test(id)) return true;
  if (/^d28t1-X-r[12]c\d$/.test(id)) return true;
  if (/^d28t3-X-r[12]c\d$/.test(id)) return true;
  if (/^d28t4-X-r[23]c\d$/.test(id)) return true;
  if (/^d29t1-H-r[23]c\d$/.test(id)) return true;
  if (/^d29t2-X-r[23]c\d$/.test(id)) return true;
  if (/^d29t4-M-r[123]c\d$/.test(id)) return true;
  if (/^d30t1-X-r3c\d$/.test(id)) return true;
  if (/^d30t2-X-r[23]c\d$/.test(id)) return true;
  if (/^d31t1-M-r[123]c\d$/.test(id)) return true;
  if (/^d31t2-X-r[123]c\d$/.test(id)) return true;
  if (/^d31t3-J-r[01]c[234]$/.test(id)) return true;
  if (/^d31t3-J-r[23]c\d$/.test(id)) return true;
  if (/^d31t4-X-r\dc[234]$/.test(id)) return true;
  if (/^d32t1-X-r0c[234]$/.test(id)) return true;
  if (/^d32t1-X-r[123]c\d$/.test(id)) return true;
  if (/^d32t2-D-r3c\d$/.test(id)) return true;
  if (/^d32t3-M-r[23]c\d$/.test(id)) return true;
  if (/^d32t4-S-r[01]c4$/.test(id)) return true;
  if (/^d32t4-S-r[23]c\d$/.test(id)) return true;
  if (/^d33t1-P-r[123]c\d$/.test(id)) return true;
  if (/^d33t2-D-r[23]c\d$/.test(id)) return true;
  if (/^d33t3-B-r3c\d$/.test(id)) return true;
  if (/^d33t4-Z-r[123]c\d$/.test(id)) return true;
  if (/^d34t1-M-r[23]c\d$/.test(id)) return true;
  if (/^d34t3-W-r[123]c\d$/.test(id)) return true;
  if (/^d34t4-X-r[123]c\d$/.test(id)) return true;
  if (/^d35t1-P-r[23]c\d$/.test(id)) return true;
  if (/^d35t2-S-r[123]c\d$/.test(id)) return true;
  if (/^d35t3-P-r[01]c[234]$/.test(id)) return true;
  if (/^d35t3-P-r[23]c\d$/.test(id)) return true;
  if (/^d35t4-P-r[23]c\d$/.test(id)) return true;
  if (/^d36t1-M-r[23]c\d$/.test(id)) return true;
  if (/^d36t2-M-r[23]c\d$/.test(id)) return true;
  if (/^d36t3-M-r3c\d$/.test(id)) return true;
  if (/^d36t4-M-r[123]c\d$/.test(id)) return true;
  if (/^d37t3-M-r3c\d$/.test(id)) return true;
  if (/^d38t2-M-r3c\d$/.test(id)) return true;
  if (/^d39t1-M-r3c\d$/.test(id)) return true;
  if (/^d40t1-M-r3c\d$/.test(id)) return true;
  if (/^d42t1-M-r[23]c\d$/.test(id)) return true;
  if (/^d42t2-M-r3c\d$/.test(id)) return true;
  if (/^d43t3-M-r2c\d$/.test(id)) return true;
  if (/^d47t1-M-r3c\d$/.test(id)) return true;
  if (/^d47t2-M-r3c\d$/.test(id)) return true;
  if (/^d47t4-M-r3c\d$/.test(id)) return true;
  return false;
};

test('Days 1 to 60 contain 60 days and 240 complete topics matching the official PDF syllabus', () => {
  assert.equal(SYLLABUS_DAYS_1_TO_60.length, 60);
  const totalTopics = SYLLABUS_DAYS_1_TO_60.reduce((sum, d) => sum + d.topics.length, 0);
  assert.equal(totalTopics, 240);

  const expectedPdfDays43To60: Record<number, { title: string; topics: string[] }> = {
    43: {
      title: 'Empirical Risk Minimization & Rademacher Complexity',
      topics: [
        'True Population Risk vs. Empirical Training Risk & Generalization Error',
        'Uniform Convergence, VC Dimension & Hypothesis Space Capacity',
        'Rademacher Complexity: Measuring Ability to Fit Random Noise Labels',
        'PAC-Bayes Bounds & Explaining Double Descent in Overparameterized Deep Nets',
      ],
    },
    44: {
      title: 'Fisher Information & Cramér-Rao Lower Bound',
      topics: [
        'Score Function Zero-Mean Identity & Fisher Information as Score Variance',
        'Derivation of the Cramér-Rao Lower Bound: Var(θ̂) ≥ 1 / I(θ)',
        'Minimum Variance Unbiased Estimators (MVUE) & Asymptotic Efficiency',
        'Parameter Identifiability & Sensitivity Analysis in Deep Neural Models',
      ],
    },
    45: {
      title: 'Module 3 Cumulative Review & Mastery Quiz',
      topics: [
        'Pillar 1 Review: Change of Variables, Multivariate Gaussians & Schur Conditioning',
        'Pillar 2 Review: MLE, MAP Bayesian Priors, Entropy & Mutual Information',
        'Pillar 3 Review: Forward/Reverse KL, Wasserstein Distance & ELBO / Reparameterization',
        'Pillar 4 Review: Monte Carlo, REINFORCE/GRPO, Markov Chains & Concentration Bounds',
      ],
    },
    46: {
      title: 'Scaled Dot-Product Attention (1/sqrt(d_k) Proof)',
      topics: [
        'Variance Explosion of Dot Products qᵀk Under Unit-Variance Inputs (Var = d_k)',
        'Softmax Saturation & Vanishing Gradient Crisis at High Logit Magnitudes',
        'Exact Derivation of the 1/√d_k Scaling Factor Restoring Unit Variance',
        'Temperature Scaling, Causal Masking & FlashAttention Numerical Stability',
      ],
    },
    47: {
      title: 'Rotary Position Embeddings (RoPE) & Complex Numbers',
      topics: [
        'Absolute vs. Relative Positional Encodings in Sequence Modeling',
        "2D Rotation Matrices & Euler's Complex Exponential Representation (e^{imθ})",
        'Deriving Relative Distance Dependence: <R_m q, R_n k> = f(q, k, m − n)',
        'Frequency Base Scaling (NTK-Aware / YaRN) for 128K+ Context Length Extension',
      ],
    },
    48: {
      title: 'Continuous Normalizing Flows & Neural ODEs',
      topics: [
        'From Discrete Residual Layers to Continuous Ordinary Differential Equations (dz/dt = f(z, t))',
        'Instantaneous Change of Variables Theorem Using Matrix Trace: d log p / dt = −Tr(∂f/∂z)',
        "Hutchinson's Trace Estimator for Scalable O(d) Unbiased Trace Computation",
        'Adjoint Sensitivity Method for O(1) Memory Backpropagation Through ODE Solvers',
      ],
    },
    49: {
      title: 'DDPM Forward Process & Analytical Marginals',
      topics: [
        'Forward Markov Noising Chain q(x_t | x_{t-1}) with Variance Schedule β_t',
        'Closed-Form Analytical Marginal Derivation: x_t = √ᾱ_t x_0 + √(1−ᾱ_t)ε',
        'Signal-to-Noise Ratio (SNR) Schedules: Linear vs. Cosine Noise Schedules',
        "Deriving the Exact Tractable Posterior q(x_{t-1} | x_t, x_0) via Bayes' Rule",
      ],
    },
    50: {
      title: 'DDPM Reverse Process & Simplified L_simple Loss',
      topics: [
        'Variational Lower Bound (VLB) Decomposition Across T Diffusion Timesteps',
        'KL Divergence Between Tractable Posterior q(x_{t-1}|x_t, x_0) & Model p_θ(x_{t-1}|x_t)',
        'Reparameterizing Mean Prediction into Noise Prediction (ε_θ(x_t, t))',
        'Ho et al. Simplified Objective L_simple = E[||ε − ε_θ(x_t, t)||²] in Stable Diffusion',
      ],
    },
    51: {
      title: 'Score-Based Modeling & Langevin Dynamics',
      topics: [
        'The Stein Score Function: s_θ(x) = ∇_x log p(x) (Independent of Partition Function Z)',
        'Implicit & Denoising Score Matching Objectives (Vincent, 2011)',
        'Equivalence Between Noise Prediction ε_θ and Scaled Score Function −σ_t∇_x log p_t(x)',
        'Annealed Langevin Dynamics for Iterative Sampling from Noisy Manifolds',
      ],
    },
    52: {
      title: 'Diffusion Stochastic Differential Equations (Itô)',
      topics: [
        'Brownian Motion (Wiener Process dW_t) & Non-Differentiable Noise Paths',
        "Itô's Lemma & Continuous-Time Forward Diffusion SDE: dx = f(x, t)dt + g(t)dW_t",
        'Variance Preserving (VP-SDE / DDPM) vs. Variance Exploding (VE-SDE / SMLD)',
        'Fokker-Planck Equation Governing Time Evolution of Probability Density p_t(x)',
      ],
    },
    53: {
      title: 'Reverse-Time SDEs & Probability Flow ODEs',
      topics: [
        "Anderson's Reverse-Time SDE Theorem Using the Time-Dependent Score ∇_x log p_t(x)",
        'Deriving the Deterministic Probability Flow ODE Sharing Identical Marginal Densities',
        'Deterministic Fast Sampling & Exact Likelihood Evaluation via ODE Integration',
        'Numerical ODE Solvers in Diffusion: DDIM, Heun & DPM-Solver (10× Faster Generation)',
      ],
    },
    54: {
      title: 'Flow Matching & Optimal Transport Paths',
      topics: [
        'Limitations of Curved Diffusion Trajectories Requiring Many Sampling Steps',
        'Conditional Flow Matching (CFM): Regressing Straight-Line Vector Fields u_t = x_1 − x_0',
        'Optimal Transport Linear Interpolation Path: x_t = (1 − t)x_0 + t x_1',
        'Rectified Flows & Why Stable Diffusion 3 and Flux Generate High-Res Images in 4–20 Steps',
      ],
    },
    55: {
      title: 'Classifier-Free Guidance (CFG) Score Math',
      topics: [
        "Bayes' Rule Decomposition of Conditional Score: ∇ log p(x|c) = ∇ log p(x) + ∇ log p(c|x)",
        'Classifier Guidance vs. Classifier-Free Guidance (CFG) via Implicit Conditional Dropout',
        'Extrapolated Score Formula: ε̃ = ε_θ(x_t, ∅) + w(ε_θ(x_t, c) − ε_θ(x_t, ∅))',
        'Geometric Trade-Off Between Sample Diversity & Text-Prompt Fidelity (Guidance Scale w)',
      ],
    },
    56: {
      title: 'Contrastive Learning & InfoNCE Loss Bounds',
      topics: [
        'Cosine Similarity Alignment on Unit Hyperspheres with Temperature τ',
        'InfoNCE Loss Objective: Pulling Positive Pairs Together & Pushing Negatives Apart',
        'Theoretical Proof: Minimizing InfoNCE Maximizes Mutual Information Lower Bound (log N − L)',
        'Multimodal Alignment in CLIP, SigLIP, Dense Embeddings & RAG Retrieval',
      ],
    },
    57: {
      title: 'Alignment Math: DPO & Bradley-Terry Model',
      topics: [
        'KL-Constrained Reward Maximization Objective in RLHF',
        'Analytical Closed-Form Optimal Policy Derivation: π*(y|x) ∝ π_ref(y|x) exp(r(x,y)/β)',
        'Bradley-Terry Human Preference Model & Eliminating the Explicit Reward Model',
        'Direct Preference Optimization (DPO) Loss & Implicit Reward Gradient Scaling',
      ],
    },
    58: {
      title: 'Group Theory, Equivariance & Lie Algebras',
      topics: [
        "Symmetry Groups, Invariance (f(gx) = f(x)) vs. Equivariance (f(gx) = g'f(x))",
        'Euclidean & Rotation Groups SO(3) and SE(3) in 3D Physical Space',
        'Continuous Symmetries: Lie Groups, Tangent Spaces & Lie Algebras',
        'SE(3)-Equivariant Transformers in AlphaFold, Protein Folding & Drug Discovery',
      ],
    },
    59: {
      title: 'Compute Scaling Laws: Kaplan & Chinchilla',
      topics: [
        'Empirical Power-Law Loss Scaling Across Parameters (N), Data (D) & Compute (C)',
        'Kaplan vs. Chinchilla (Hoffmann et al., 2022) Parametric Loss Decomposition',
        'Lagrange Multiplier Derivation of Compute-Optimal Allocation (C ≈ 6ND)',
        'Why Optimal LLM Training Scales Model Size & Training Tokens Equally (20 Tokens/Param)',
      ],
    },
    60: {
      title: 'Grand Capstone: Unified Mathematical AI Framework',
      topics: [
        'End-to-End Synthesis: Linear Algebra (M1) + Optimization (M2) + Probability (M3) + GenAI (M4)',
        'Tracing One Forward & Backward Pass Through a Multimodal / LLM / Diffusion System',
        'Mastery Defense: 10-Question Comprehensive Assessment Across All 60 Days',
        'Next-Step Research Roadmap: Reading Frontier arXiv Papers Independently',
      ],
    },
  };

  for (const [dayNumStr, spec] of Object.entries(expectedPdfDays43To60)) {
    const dayNum = Number(dayNumStr);
    const day = SYLLABUS_DAYS_1_TO_60.find((d) => d.dayNumber === dayNum)!;
    assert.equal(day.title, spec.title, `Day ${dayNum} title mismatch`);
    assert.deepEqual(
      day.topics.map((t) => t.title),
      spec.topics,
      `Day ${dayNum} topic titles mismatch`
    );
  }
});

test('Every 4x5 matrix across all 240 topics has 20 unique entries and is never reused', () => {
  const seenMatrixSignatures = new Set<string>();
  for (const day of SYLLABUS_DAYS_1_TO_60) {
    for (const topic of day.topics) {
      const errs = validateTopicIntegrity(topic);
      assert.deepEqual(errs, [], `Integrity errors in ${topic.id}: ${errs.join('; ')}`);
      assert.ok(topic.example.matrices.length >= 1, `${topic.id} missing 4x5 matrix`);

      for (const mat of topic.example.matrices) {
        const sig = JSON.stringify(mat.values);
        assert.equal(seenMatrixSignatures.has(sig), false, `Matrix reused in ${topic.id}`);
        seenMatrixSignatures.add(sig);
      }
    }
  }
  assert.equal(seenMatrixSignatures.size, 240);
});

test('Iterative topics across Days 1-60 contain all 4 epochs with rewritten formulas', () => {
  const iterativeIds = new Set([
    'd2t4',
    'd4t3',
    'd4t4',
    'd5t3',
    'd5t4',
    'd7t4',
    'd8t3',
    'd9t4',
    'd10t3',
    'd10t4',
    'd12t2',
    'd12t4',
    'd15t3',
    'd17t4',
    'd18t4',
    'd19t3',
    'd20t1',
    'd20t4',
    'd21t4',
    'd22t4',
    'd23t4',
    'd24t4',
    'd25t4',
    'd27t4',
    'd28t4',
    'd29t4',
    'd30t3',
    'd30t4',
    'd31t4',
    'd32t4',
    'd33t4',
    'd34t4',
    'd36t4',
    'd37t4',
    'd38t4',
    'd39t4',
    'd40t4',
    'd41t4',
    'd43t4',
    'd44t4',
    'd45t4',
    'd47t4',
    'd48t4',
    'd49t1',
    'd51t4',
    'd53t4',
    'd54t4',
    'd55t4',
    'd56t4',
    'd57t4',
    'd58t4',
    'd59t4',
    'd60t4',
  ]);
  for (const day of SYLLABUS_DAYS_1_TO_60) {
    for (const topic of day.topics) {
      if (iterativeIds.has(topic.id)) {
        assert.ok(topic.example.epochs, `${topic.id} missing epochs`);
        assert.equal(topic.example.epochs.length, 4, `${topic.id} must have 4 epochs`);
        assert.deepEqual(
          topic.example.epochs.map((e) => e.epochNumber),
          [1, 2, 3, 4]
        );
        for (const ep of topic.example.epochs) {
          assert.ok(ep.rewrittenFormulaLatex.length > 10);
        }
      }
    }
  }
});

test('Every mathematically used token across Days 1-60 connects to valid steps, and unused rows never falsely connect', () => {
  const tokenRe = /\{\{([a-zA-Z0-9_-]+)\|(?:(?!\|(?:User-Defined|Constant|Formula-Defined)\}\})[\s\S])*?\|(?:User-Defined|Constant|Formula-Defined)\}\}/g;
  const extract = (str?: string) => {
    const out: string[] = [];
    if (!str) return out;
    const re = new RegExp(tokenRe.source, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(str)) !== null) out.push(m[1]);
    return out;
  };

  let totalChecked = 0;
  for (const day of SYLLABUS_DAYS_1_TO_60) {
    for (const topic of day.topics) {
      const renderedIds = new Set<string>();
      for (const s of [
        topic.definition,
        topic.roleInML,
        ...topic.mathWorking.explanationSteps,
        topic.example.problemStatement,
        topic.example.givenValuesRich,
        topic.example.finalConclusionRich,
        ...topic.recap,
      ]) {
        extract(s).forEach((id) => renderedIds.add(id));
      }
      topic.mathWorking.clickableTerms.forEach((ct) => renderedIds.add(ct.id));
      topic.example.matrices.forEach((mat) => {
        mat.values.forEach((row, ri) => row.forEach((_, ci) => renderedIds.add(`${mat.tracePrefix}-r${ri}c${ci}`)));
      });
      topic.example.weightLayers?.forEach((wl) => {
        wl.weights.forEach((w) => renderedIds.add(w.id));
        renderedIds.add(wl.bias.id);
      });
      topic.example.steps.forEach((st) => {
        renderedIds.add(st.resultId);
        extract(st.formulaRich).forEach((id) => renderedIds.add(id));
        extract(st.arithmeticRich).forEach((id) => renderedIds.add(id));
      });
      topic.example.epochs?.forEach((ep) => {
        ep.steps.forEach((st) => {
          renderedIds.add(st.resultId);
          extract(st.arithmeticRich).forEach((id) => renderedIds.add(id));
        });
      });

      const graph = buildTopicTraceGraph(topic);
      for (const edge of graph.coreEdges) {
        assert.ok(renderedIds.has(edge.from), `${topic.id} missing edge.from ${edge.from}`);
        assert.ok(renderedIds.has(edge.to), `${topic.id} missing edge.to ${edge.to}`);
      }

      for (const id of renderedIds) {
        const trace = collectConnectedTrace(id, graph.coreEdges, graph.matrixCellEdges);
        if (EXPECTED_UNUSED_MATRIX_CELLS(id) || UNUSED_DISTRACTOR_TOKENS.has(id)) {
          assert.equal(
            trace.edges.length,
            0,
            `${topic.id}: unused distractor token "${id}" must not connect to wrong calculation steps`
          );
        } else {
          totalChecked++;
          assert.ok(
            trace.edges.length >= 1,
            `${topic.id}: used clickable token "${id}" has 0 trace edges`
          );
        }
      }
    }
  }
  assert.ok(totalChecked >= 6400, `Expected at least 6400 active trace tokens, got ${totalChecked}`);
});

test('Regression checks for exact mathematical targets across Days 1-60', () => {
  const byId = new Map(
    SYLLABUS_DAYS_1_TO_60.flatMap((d) => d.topics).map((t) => [t.id, t])
  );

  // d1t1: w3 connects ONLY to d1t1-res-z; unused e3 banana row has 0 edges
  {
    const g = buildTopicTraceGraph(byId.get('d1t1')!);
    const w3 = collectConnectedTrace('d1t1-w3', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(w3.edges, [{ from: 'd1t1-w3', to: 'd1t1-res-z' }]);
    const banana = collectConnectedTrace('d1t1-E-r2c3', g.coreEdges, g.matrixCellEdges);
    assert.equal(banana.edges.length, 0);
  }

  // d1t3: Chunk 3 row goes to cos34 (not cos12)
  {
    const g = buildTopicTraceGraph(byId.get('d1t3')!);
    const r2 = collectConnectedTrace('d1t3-D-r2c2', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(r2.edges, [{ from: 'd1t3-D-r2c2', to: 'd1t3-res-cos34' }]);
  }

  // d2t4: eta goes to Epoch 1, NOT QR step q1
  {
    const g = buildTopicTraceGraph(byId.get('d2t4')!);
    const eta = collectConnectedTrace('d2t4-eta', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(eta.edges, [{ from: 'd2t4-eta', to: 'd2t4-res-ep1' }]);
  }

  // d7t4: lr goes to e1u (NOT param reduction % step)
  {
    const g = buildTopicTraceGraph(byId.get('d7t4')!);
    const lr = collectConnectedTrace('d7t4-lr', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(lr.edges, [{ from: 'd7t4-lr', to: 'd7t4-res-e1u' }]);
  }

  // d10t3: b goes to e1g (NOT e4 basin)
  {
    const g = buildTopicTraceGraph(byId.get('d10t3')!);
    const b = collectConnectedTrace('d10t3-b', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(b.edges, [{ from: 'd10t3-b', to: 'd10t3-res-e1g' }]);
  }

  // d11t2: term-ri goes to res-axes (NOT res-eig)
  {
    const g = buildTopicTraceGraph(byId.get('d11t2')!);
    const ri = collectConnectedTrace('d11t2-term-ri', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(ri.edges, [{ from: 'd11t2-term-ri', to: 'd11t2-res-axes' }]);
  }

  // d12t1: spectral and nuclear norms go to res-norms (NOT res-frob)
  {
    const g = buildTopicTraceGraph(byId.get('d12t1')!);
    const s = collectConnectedTrace('d12t1-term-s', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(s.edges, [{ from: 'd12t1-term-s', to: 'd12t1-res-norms' }]);
  }

  // d12t2: lr goes to e1 (NOT res-kap), matrix A goes to res-kap
  {
    const g = buildTopicTraceGraph(byId.get('d12t2')!);
    const lr = collectConnectedTrace('d12t2-lr', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(lr.edges, [{ from: 'd12t2-lr', to: 'd12t2-res-e1' }]);
    const matA = collectConnectedTrace('d12t2-A-r2c1', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(matA.edges, [{ from: 'd12t2-A-r2c1', to: 'd12t2-res-kap' }]);
  }

  // d12t4: W-r2c4 stays 1-hop to e1 (no 57-line cascade); gap goes to e2 & e3
  {
    const g = buildTopicTraceGraph(byId.get('d12t4')!);
    const cell = collectConnectedTrace('d12t4-W-r2c4', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(cell.edges, [{ from: 'd12t4-W-r2c4', to: 'd12t4-res-e1' }]);
    const gap = collectConnectedTrace('d12t4-gap', g.coreEdges, g.matrixCellEdges);
    assert.deepEqual(
      gap.edges.map((e) => e.to),
      ['d12t4-res-e2', 'd12t4-res-e3']
    );
  }

  // d13..d54 regression checks
  {
    const g13 = buildTopicTraceGraph(byId.get('d13t4')!);
    assert.equal(collectConnectedTrace('d13t4-X-r0c4', g13.coreEdges, g13.matrixCellEdges).edges.length, 0);
    assert.deepEqual(collectConnectedTrace('d13t4-X-r0c2', g13.coreEdges, g13.matrixCellEdges).edges, [
      { from: 'd13t4-X-r0c2', to: 'd13t4-res-scores' },
    ]);

    const g14 = buildTopicTraceGraph(byId.get('d14t4')!);
    assert.deepEqual(collectConnectedTrace('d14t4-X-r2c0', g14.coreEdges, g14.matrixCellEdges).edges, [
      { from: 'd14t4-X-r2c0', to: 'd14t4-res-h1' },
    ]);
    assert.deepEqual(collectConnectedTrace('d14t4-X-r2c2', g14.coreEdges, g14.matrixCellEdges).edges, [
      { from: 'd14t4-X-r2c2', to: 'd14t4-res-h2' },
    ]);

    const g17 = buildTopicTraceGraph(byId.get('d17t4')!);
    assert.deepEqual(
      collectConnectedTrace('d17t4-w5', g17.coreEdges, g17.matrixCellEdges).edges.map((e) => e.to),
      ['d17t4-res-e1', 'd17t4-res-e3']
    );

    const g18 = buildTopicTraceGraph(byId.get('d18t4')!);
    assert.deepEqual(collectConnectedTrace('d18t4-term-lin', g18.coreEdges, g18.matrixCellEdges).edges, [
      { from: 'd18t4-term-lin', to: 'd18t4-res-e4' },
    ]);

    const g19 = buildTopicTraceGraph(byId.get('d19t1')!);
    assert.deepEqual(collectConnectedTrace('d19t1-term-unbias', g19.coreEdges, g19.matrixCellEdges).edges, [
      { from: 'd19t1-term-unbias', to: 'd19t1-res-exp' },
    ]);

    const g20 = buildTopicTraceGraph(byId.get('d20t4')!);
    assert.deepEqual(collectConnectedTrace('d20t4-etahb', g20.coreEdges, g20.matrixCellEdges).edges, [
      { from: 'd20t4-etahb', to: 'd20t4-res-e1' },
    ]);

    const g22 = buildTopicTraceGraph(byId.get('d22t2')!);
    assert.deepEqual(collectConnectedTrace('d22t2-X-r0c3', g22.coreEdges, g22.matrixCellEdges).edges, [
      { from: 'd22t2-X-r0c3', to: 'd22t2-res-s1' },
    ]);
    assert.deepEqual(collectConnectedTrace('d22t2-X-r2c4', g22.coreEdges, g22.matrixCellEdges).edges, [
      { from: 'd22t2-X-r2c4', to: 'd22t2-res-s2' },
    ]);

    const g23 = buildTopicTraceGraph(byId.get('d23t4')!);
    assert.deepEqual(collectConnectedTrace('d23t4-scale', g23.coreEdges, g23.matrixCellEdges).edges, [
      { from: 'd23t4-scale', to: 'd23t4-res-e4' },
    ]);

    const g24 = buildTopicTraceGraph(byId.get('d24t4')!);
    assert.deepEqual(collectConnectedTrace('d24t4-term-loss', g24.coreEdges, g24.matrixCellEdges).edges, [
      { from: 'd24t4-term-loss', to: 'd24t4-res-e4' },
    ]);

    const g25a = buildTopicTraceGraph(byId.get('d25t1')!);
    assert.equal(collectConnectedTrace('d25t1-H-r2c1', g25a.coreEdges, g25a.matrixCellEdges).edges.length, 0);

    const g25b = buildTopicTraceGraph(byId.get('d25t3')!);
    assert.deepEqual(collectConnectedTrace('d25t3-X-r1c0', g25b.coreEdges, g25b.matrixCellEdges).edges, [
      { from: 'd25t3-X-r1c0', to: 'd25t3-res-eig' },
    ]);

    const g26 = buildTopicTraceGraph(byId.get('d26t4')!);
    assert.equal(collectConnectedTrace('d26t4-X-r3c2', g26.coreEdges, g26.matrixCellEdges).edges.length, 0);

    const g27 = buildTopicTraceGraph(byId.get('d27t1')!);
    assert.deepEqual(collectConnectedTrace('d27t1-X-r0c0', g27.coreEdges, g27.matrixCellEdges).edges, [
      { from: 'd27t1-X-r0c0', to: 'd27t1-res-kl' },
    ]);
    assert.equal(collectConnectedTrace('d27t1-X-r0c2', g27.coreEdges, g27.matrixCellEdges).edges.length, 0);

    const g29 = buildTopicTraceGraph(byId.get('d29t3')!);
    assert.deepEqual(collectConnectedTrace('d29t3-rho', g29.coreEdges, g29.matrixCellEdges).edges, [
      { from: 'd29t3-rho', to: 'd29t3-res-adv' },
    ]);

    const g31 = buildTopicTraceGraph(byId.get('d31t3')!);
    assert.deepEqual(collectConnectedTrace('d31t3-J-r0c1', g31.coreEdges, g31.matrixCellEdges).edges, [
      { from: 'd31t3-J-r0c1', to: 'd31t3-res-py' },
    ]);
    assert.equal(collectConnectedTrace('d31t3-J-r0c3', g31.coreEdges, g31.matrixCellEdges).edges.length, 0);

    const g32 = buildTopicTraceGraph(byId.get('d32t4')!);
    assert.equal(collectConnectedTrace('d32t4-S-r0c4', g32.coreEdges, g32.matrixCellEdges).edges.length, 0);

    const g34 = buildTopicTraceGraph(byId.get('d34t3')!);
    assert.equal(collectConnectedTrace('d34t3-W-r2c1', g34.coreEdges, g34.matrixCellEdges).edges.length, 0);

    const g35 = buildTopicTraceGraph(byId.get('d35t3')!);
    assert.deepEqual(collectConnectedTrace('d35t3-P-r1c1', g35.coreEdges, g35.matrixCellEdges).edges, [
      { from: 'd35t3-P-r1c1', to: 'd35t3-res-ent' },
    ]);
    assert.equal(collectConnectedTrace('d35t3-P-r0c2', g35.coreEdges, g35.matrixCellEdges).edges.length, 0);

    const g36 = buildTopicTraceGraph(byId.get('d36t4')!);
    assert.deepEqual(collectConnectedTrace('d36t4-term-mode', g36.coreEdges, g36.matrixCellEdges).edges, [
      { from: 'd36t4-term-mode', to: 'd36t4-res-e4' },
    ]);

    // Days 37..42 regression checks
    const g37 = buildTopicTraceGraph(byId.get('d37t3')!);
    assert.deepEqual(collectConnectedTrace('d37t3-M-r0c1', g37.coreEdges, g37.matrixCellEdges).edges, [
      { from: 'd37t3-M-r0c1', to: 'd37t3-res-w1' },
    ]);
    assert.equal(collectConnectedTrace('d37t3-M-r3c2', g37.coreEdges, g37.matrixCellEdges).edges.length, 0);

    const g38 = buildTopicTraceGraph(byId.get('d38t2')!);
    assert.deepEqual(collectConnectedTrace('d38t2-M-r2c2', g38.coreEdges, g38.matrixCellEdges).edges, [
      { from: 'd38t2-M-r2c2', to: 'd38t2-res-id' },
    ]);
    assert.equal(collectConnectedTrace('d38t2-M-r3c0', g38.coreEdges, g38.matrixCellEdges).edges.length, 0);

    const g40 = buildTopicTraceGraph(byId.get('d40t2')!);
    assert.deepEqual(collectConnectedTrace('d40t2-M-r3c0', g40.coreEdges, g40.matrixCellEdges).edges, [
      { from: 'd40t2-M-r3c0', to: 'd40t2-res-ppo' },
    ]);

    const g41 = buildTopicTraceGraph(byId.get('d41t3')!);
    assert.deepEqual(collectConnectedTrace('d41t3-M-r0c3', g41.coreEdges, g41.matrixCellEdges).edges, [
      { from: 'd41t3-M-r0c3', to: 'd41t3-res-db' },
    ]);

    const g42 = buildTopicTraceGraph(byId.get('d42t3')!);
    assert.deepEqual(collectConnectedTrace('d42t3-M-r0c0', g42.coreEdges, g42.matrixCellEdges).edges, [
      { from: 'd42t3-M-r0c0', to: 'd42t3-res-proj' },
    ]);

    // Days 43..48 regression checks
    const g43 = buildTopicTraceGraph(byId.get('d43t3')!);
    assert.deepEqual(collectConnectedTrace('d43t3-M-r0c1', g43.coreEdges, g43.matrixCellEdges).edges, [
      { from: 'd43t3-M-r0c1', to: 'd43t3-res-mom' },
    ]);
    assert.equal(collectConnectedTrace('d43t3-M-r2c1', g43.coreEdges, g43.matrixCellEdges).edges.length, 0);

    const g44 = buildTopicTraceGraph(byId.get('d44t3')!);
    assert.deepEqual(collectConnectedTrace('d44t3-M-r0c0', g44.coreEdges, g44.matrixCellEdges).edges, [
      { from: 'd44t3-M-r0c0', to: 'd44t3-res-bonf' },
    ]);

    const g46 = buildTopicTraceGraph(byId.get('d46t1')!);
    assert.deepEqual(collectConnectedTrace('d46t1-M-r3c2', g46.coreEdges, g46.matrixCellEdges).edges, [
      { from: 'd46t1-M-r3c2', to: 'd46t1-res-bag' },
    ]);

    const g47 = buildTopicTraceGraph(byId.get('d47t1')!);
    assert.equal(collectConnectedTrace('d47t1-M-r3c0', g47.coreEdges, g47.matrixCellEdges).edges.length, 0);

    const g48 = buildTopicTraceGraph(byId.get('d48t4')!);
    assert.deepEqual(collectConnectedTrace('d48t4-M-r3c2', g48.coreEdges, g48.matrixCellEdges).edges, [
      { from: 'd48t4-M-r3c2', to: 'd48t4-res-e4' },
    ]);

    // Days 49..54 regression checks
    const g49 = buildTopicTraceGraph(byId.get('d49t1')!);
    assert.deepEqual(collectConnectedTrace('d49t1-M-r1c2', g49.coreEdges, g49.matrixCellEdges).edges, [
      { from: 'd49t1-M-r1c2', to: 'd49t1-res-e1' },
    ]);

    const g50 = buildTopicTraceGraph(byId.get('d50t2')!);
    assert.deepEqual(collectConnectedTrace('d50t2-M-r3c3', g50.coreEdges, g50.matrixCellEdges).edges, [
      { from: 'd50t2-M-r3c3', to: 'd50t2-res-klexact' },
    ]);

    const g51 = buildTopicTraceGraph(byId.get('d51t4')!);
    assert.deepEqual(collectConnectedTrace('d51t4-M-r3c4', g51.coreEdges, g51.matrixCellEdges).edges, [
      { from: 'd51t4-M-r3c4', to: 'd51t4-res-e2' },
    ]);

    const g52 = buildTopicTraceGraph(byId.get('d52t2')!);
    assert.deepEqual(collectConnectedTrace('d52t2-M-r3c4', g52.coreEdges, g52.matrixCellEdges).edges, [
      { from: 'd52t2-M-r3c4', to: 'd52t2-res-net' },
    ]);

    const g53 = buildTopicTraceGraph(byId.get('d53t4')!);
    assert.deepEqual(collectConnectedTrace('d53t4-M-r3c4', g53.coreEdges, g53.matrixCellEdges).edges, [
      { from: 'd53t4-M-r3c4', to: 'd53t4-res-e2' },
    ]);

    const g54 = buildTopicTraceGraph(byId.get('d54t4')!);
    assert.deepEqual(collectConnectedTrace('d54t4-M-r3c4', g54.coreEdges, g54.matrixCellEdges).edges, [
      { from: 'd54t4-M-r3c4', to: 'd54t4-res-e3' },
    ]);

    // Days 55..60 regression checks
    const g55 = buildTopicTraceGraph(byId.get('d55t4')!);
    assert.deepEqual(collectConnectedTrace('d55t4-M-r3c4', g55.coreEdges, g55.matrixCellEdges).edges, [
      { from: 'd55t4-M-r3c4', to: 'd55t4-res-init' },
    ]);

    const g56 = buildTopicTraceGraph(byId.get('d56t4')!);
    assert.deepEqual(collectConnectedTrace('d56t4-M-r3c4', g56.coreEdges, g56.matrixCellEdges).edges, [
      { from: 'd56t4-M-r3c4', to: 'd56t4-res-e4' },
    ]);

    const g57 = buildTopicTraceGraph(byId.get('d57t4')!);
    assert.deepEqual(collectConnectedTrace('d57t4-M-r3c4', g57.coreEdges, g57.matrixCellEdges).edges, [
      { from: 'd57t4-M-r3c4', to: 'd57t4-res-e4' },
    ]);

    const g58 = buildTopicTraceGraph(byId.get('d58t4')!);
    assert.deepEqual(collectConnectedTrace('d58t4-M-r3c4', g58.coreEdges, g58.matrixCellEdges).edges, [
      { from: 'd58t4-M-r3c4', to: 'd58t4-res-init' },
    ]);

    const g59 = buildTopicTraceGraph(byId.get('d59t4')!);
    assert.deepEqual(collectConnectedTrace('d59t4-M-r3c4', g59.coreEdges, g59.matrixCellEdges).edges, [
      { from: 'd59t4-M-r3c4', to: 'd59t4-res-e3' },
    ]);

    const g60 = buildTopicTraceGraph(byId.get('d60t4')!);
    assert.deepEqual(collectConnectedTrace('d60t4-M-r3c4', g60.coreEdges, g60.matrixCellEdges).edges, [
      { from: 'd60t4-M-r3c4', to: 'd60t4-res-e4' },
    ]);
  }
});

test('Corrected math and clean epoch titles across all 240 topics', () => {
  const byId = new Map(
    SYLLABUS_DAYS_1_TO_60.flatMap((d) => d.topics).map((t) => [t.id, t])
  );
  const d4t1 = byId.get('d4t1')!;
  assert.ok(d4t1.example.givenValuesRich.includes('0.7, 0.1, 0.7, 0.1'));
  assert.equal(/\bwait\b/i.test(d4t1.example.steps[2].arithmeticRich), false);

  const d10t2 = byId.get('d10t2')!;
  assert.ok(d10t2.example.steps[0].arithmeticRich.includes('-1.04'));
  assert.ok(d10t2.example.steps[0].arithmeticRich.includes('2.78310'));
  assert.equal(/\bwait\b/i.test(d10t2.example.steps[0].arithmeticRich), false);

  for (const day of SYLLABUS_DAYS_1_TO_60) {
    for (const topic of day.topics) {
      for (const st of topic.example.steps) {
        assert.equal(/\bwait check\b/i.test(st.arithmeticRich), false, `${topic.id} ${st.id} has draft text`);
      }
      for (const ep of topic.example.epochs ?? []) {
        assert.equal(/^Epoch \d+/i.test(ep.title), false, `${topic.id} ep${ep.epochNumber} has duplicate Epoch prefix`);
      }
    }
  }
});

test('All 240 topics have genuine PyTorch / TensorFlow / Scikit-Learn / SciPy use-case implementations', () => {
  let implCount = 0;
  for (const day of SYLLABUS_DAYS_1_TO_60) {
    for (const topic of day.topics) {
      const lib = getTopicLibraryUseCases(topic.id);
      assert.ok(lib, `${topic.id} missing library use-case entry`);
      assert.ok(lib.useCaseTitle.trim().length > 8, `${topic.id} empty useCaseTitle`);
      assert.ok(lib.useCaseQuestion.trim().length > 15, `${topic.id} empty useCaseQuestion`);
      assert.ok(lib.implementations.length >= 2, `${topic.id} needs >= 2 library implementations`);

      const seenLibs = new Set<string>();
      for (const impl of lib.implementations) {
        assert.equal(seenLibs.has(impl.library), false, `${topic.id} duplicate library ${impl.library}`);
        seenLibs.add(impl.library);
        assert.ok(impl.apiHighlight.trim().length > 3, `${topic.id} ${impl.library} empty apiHighlight`);
        assert.ok(impl.expectedOutput.trim().length > 2, `${topic.id} ${impl.library} empty expectedOutput`);
        const hasAuthenticImport =
          impl.code.includes('import torch') ||
          impl.code.includes('import tensorflow') ||
          impl.code.includes('from sklearn') ||
          impl.code.includes('import sklearn') ||
          impl.code.includes('from scipy') ||
          impl.code.includes('import scipy');
        assert.equal(
          hasAuthenticImport,
          true,
          `${topic.id} ${impl.library} code missing genuine framework import`
        );
        implCount++;
      }
    }
  }
  assert.ok(implCount >= 520, `Expected at least 520 library implementations, got ${implCount}`);
});

test('Selective End-to-End Use Case sections contain genuine ML pipelines and omit pure proof topics', () => {
  const validIds = new Set(SYLLABUS_DAYS_1_TO_60.flatMap((d) => d.topics.map((t) => t.id)));
  const entries = Object.entries(END_TO_END_USE_CASES_BY_TOPIC_ID);
  assert.ok(entries.length >= 74, `Expected at least 74 genuine Use Cases, got ${entries.length}`);

  for (const [id, uc] of entries) {
    assert.equal(validIds.has(id), true, `Unknown topic id ${id} in END_TO_END_USE_CASES_BY_TOPIC_ID`);
    assert.ok(uc.scenarioTitle.trim().length > 10, `${id} empty scenarioTitle`);
    assert.ok(uc.problemQuestion.trim().length > 15, `${id} empty problemQuestion`);
    assert.ok(uc.highlightedApis.length >= 2, `${id} needs >= 2 highlightedApis`);
    assert.ok(uc.expectedOutput.trim().length > 3, `${id} empty expectedOutput`);
    const hasPipelineApi =
      uc.code.includes('.fit(') ||
      uc.code.includes('.fit_transform(') ||
      uc.code.includes('.backward()') ||
      uc.code.includes('.compile(') ||
      uc.code.includes('optimizer') ||
      uc.code.includes('solver=') ||
      uc.code.includes('activation=') ||
      uc.code.includes('MultivariateNormal');
    assert.equal(hasPipelineApi, true, `${id} Use Case code must include real end-to-end ML training/estimator usage`);
  }

  // Explicitly ensure signature examples requested by user exist cleanly
  assert.ok(getEndToEndUseCase('d23t1')?.code.includes('optimizer="adam"'));
  assert.ok(getEndToEndUseCase('d23t1')?.code.includes('solver="adam"'));
  assert.ok(getEndToEndUseCase('d17t1')?.code.includes('activation="relu"'));
  assert.ok(getEndToEndUseCase('d19t1')?.code.includes('.SGD('));

  // Purely abstract/proof topics must not be forced
  assert.equal(getEndToEndUseCase('d5t1'), undefined);
  assert.equal(getEndToEndUseCase('d15t1'), undefined);
  assert.equal(getEndToEndUseCase('d21t3'), undefined);
  assert.equal(getEndToEndUseCase('d23t2'), undefined);
  assert.equal(getEndToEndUseCase('d25t1'), undefined);
  assert.equal(getEndToEndUseCase('d29t1'), undefined);
  assert.equal(getEndToEndUseCase('d30t1'), undefined);
  assert.equal(getEndToEndUseCase('d31t1'), undefined);
  assert.equal(getEndToEndUseCase('d32t2'), undefined);
  assert.equal(getEndToEndUseCase('d33t2'), undefined);
  assert.equal(getEndToEndUseCase('d34t1'), undefined);
  assert.equal(getEndToEndUseCase('d35t1'), undefined);
  assert.equal(getEndToEndUseCase('d36t1'), undefined);
  assert.equal(getEndToEndUseCase('d37t1'), undefined);
  assert.equal(getEndToEndUseCase('d38t1'), undefined);
  assert.equal(getEndToEndUseCase('d39t1'), undefined);
  assert.equal(getEndToEndUseCase('d41t1'), undefined);
  assert.equal(getEndToEndUseCase('d42t1'), undefined);
  assert.equal(getEndToEndUseCase('d43t1'), undefined);
  assert.equal(getEndToEndUseCase('d47t1'), undefined);
  assert.equal(getEndToEndUseCase('d48t2'), undefined);
  assert.equal(getEndToEndUseCase('d49t1'), undefined);
  assert.equal(getEndToEndUseCase('d50t1'), undefined);
  assert.equal(getEndToEndUseCase('d51t1'), undefined);
  assert.equal(getEndToEndUseCase('d52t1'), undefined);
  assert.equal(getEndToEndUseCase('d53t1'), undefined);
  assert.equal(getEndToEndUseCase('d54t1'), undefined);
  assert.equal(getEndToEndUseCase('d55t1'), undefined);
  assert.equal(getEndToEndUseCase('d56t1'), undefined);
  assert.equal(getEndToEndUseCase('d57t1'), undefined);
  assert.equal(getEndToEndUseCase('d58t1'), undefined);
  assert.equal(getEndToEndUseCase('d59t1'), undefined);
  assert.equal(getEndToEndUseCase('d60t1'), undefined);
});

test('Day 0 contains Index (Home Page) and Mastery Level Roadmap subtopics covering all 60 days and 240 topics', async () => {
  const { DAY_0_CONFIG, buildMasteryLevelGroups, MASTERY_LEVELS } = await import('./day0Navigation');
  assert.equal(DAY_0_CONFIG.dayNumber, 0);
  assert.equal(DAY_0_CONFIG.subtopics.length, 2);
  assert.ok(DAY_0_CONFIG.subtopics[0].title.includes('Index'));
  assert.ok(DAY_0_CONFIG.subtopics[1].title.includes('Beginner'));

  const groups = buildMasteryLevelGroups(SYLLABUS_DAYS_1_TO_60);
  assert.equal(groups.length, 4);
  assert.deepEqual(
    groups.map((g) => g.meta.level),
    ['Beginner', 'Intermediate', 'Advanced', 'Research Level']
  );

  const totalPrimaryDays = groups.reduce((acc, g) => acc + g.primaryDays.length, 0);
  assert.equal(totalPrimaryDays, 60);

  for (const g of groups) {
    assert.ok(g.primaryDays.length >= 8, `Level ${g.meta.level} should have at least 8 primary days`);
    assert.ok(g.matchingSubtopics.length >= 30, `Level ${g.meta.level} should have at least 30 matching subtopics`);
  }
  assert.equal(MASTERY_LEVELS.length, 4);
});

