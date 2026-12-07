import type { DayModule } from '../types/notes';

export type TopicItem = DayModule['topics'][number];
export type MasteryLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Research Level';

export interface Day0SubtopicMeta {
  id: string;
  topicNumber: number;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export interface Day0Config {
  dayNumber: 0;
  shortLabel: string;
  title: string;
  subtitle: string;
  subtopics: Day0SubtopicMeta[];
}

export const DAY_0_CONFIG: Day0Config = {
  dayNumber: 0,
  shortLabel: 'Index & Levels',
  title: 'Index (Home Page) & Mastery Level Roadmap',
  subtitle:
    'Master directory for direct navigation to any Day or Subtopic, plus structured learning tracks from Beginner to Research Level.',
  subtopics: [
    {
      id: 'd0t1',
      topicNumber: 1,
      shortTitle: 'Index (Home Page)',
      title: 'Index — Master Curriculum Directory (Home Page)',
      subtitle: 'Direct one-click navigation to any of the 60 Days and 240 Topics across Modules 1–4',
    },
    {
      id: 'd0t2',
      topicNumber: 2,
      shortTitle: 'By Mastery Level',
      title: 'Topics & Subtopics by Level (Beginner · Intermediate · Advanced · Research Level)',
      subtitle: 'Structured curriculum organized into Beginner, Intermediate, Advanced, and Research Level',
    },
  ],
};

export interface MasteryLevelMeta {
  level: MasteryLevel;
  badgeLabel: string;
  tagline: string;
  description: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  pillBg: string;
  pillText: string;
  coreFocusAreas: string[];
}

export const MASTERY_LEVELS: MasteryLevelMeta[] = [
  {
    level: 'Beginner',
    badgeLabel: 'Beginner Level',
    tagline: 'Foundational Vectors, Norms, Derivatives & Probability Axioms',
    description:
      'Essential mathematical building blocks for Machine Learning: vector spaces, inner products, distance metrics, univariate/partial derivatives, chain rule fundamentals, and core probability distributions.',
    accentBg: 'bg-emerald-50/70',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-900',
    pillBg: 'bg-emerald-100',
    pillText: 'text-emerald-800',
    coreFocusAreas: [
      'Vector spaces, dot products, cosine similarity & L1/L2/L∞ norms',
      'Linear independence, span, rank & fundamental matrix subspaces',
      'Partial derivatives, gradient vectors, directional slopes & chain rule',
      'Probability axioms, Bayes theorem, expectation, variance & Gaussian basics',
    ],
  },
  {
    level: 'Intermediate',
    badgeLabel: 'Intermediate Level',
    tagline: 'Matrix Decompositions, Jacobians, Optimizers & Statistical Inference',
    description:
      'Core practitioner mathematics powering modern deep networks: orthogonal projections, eigendecompositions, SVD, matrix calculus, momentum/AdamW optimization, MLE/MAP estimation, and information theory.',
    accentBg: 'bg-sky-50/70',
    accentBorder: 'border-sky-200',
    accentText: 'text-sky-900',
    pillBg: 'bg-sky-100',
    pillText: 'text-sky-800',
    coreFocusAreas: [
      'QR factorization, eigen-analysis, spectral theorem, SVD & PCA',
      'Jacobians, Hessians, Taylor approximations, convexity & SGD/Momentum/AdamW',
      'Condition numbers, Einsum tensor contractions & multi-head projections',
      'Multivariate Gaussians, MLE, MAP regularization, Shannon entropy & cross-entropy',
    ],
  },
  {
    level: 'Advanced',
    badgeLabel: 'Advanced Level',
    tagline: 'LoRA, Constrained Duality, Variational Bayes, Transformers & Diffusion',
    description:
      'Advanced mathematical machinery behind modern architectures: low-rank adaptation (LoRA), KKT duality, natural gradients, variational inference (ELBO), REINFORCE/GRPO, scaled dot-product attention, RoPE, and DDPMs.',
    accentBg: 'bg-indigo-50/70',
    accentBorder: 'border-indigo-200',
    accentText: 'text-indigo-900',
    pillBg: 'bg-indigo-100',
    pillText: 'text-indigo-800',
    coreFocusAreas: [
      'Eckart-Young theorem, LoRA low-rank updates & spectral norm regularization',
      'Lagrange multipliers, KKT duality, Fisher information & Natural Gradient / K-FAC',
      'KL divergence asymmetry, Wasserstein optimal transport, VAE ELBO & MCMC/Metropolis-Hastings',
      'Scaled dot-product 1/√d_k proof, Rotary Embeddings (RoPE), Neural ODEs & DDPM forward/reverse chains',
    ],
  },
  {
    level: 'Research Level',
    badgeLabel: 'Research Level',
    tagline: 'Itô SDEs, Flow Matching, CFG, InfoNCE, DPO, Lie Algebras & Scaling Laws',
    description:
      'Frontier theoretical foundations from landmark arXiv papers: Rademacher complexity, Cramér-Rao bounds, Stein score matching, Itô diffusion SDEs, Probability Flow ODEs, Rectified Flow Matching, DPO alignment, SE(3) Lie equivariance, and Chinchilla scaling laws.',
    accentBg: 'bg-amber-50/70',
    accentBorder: 'border-amber-200',
    accentText: 'text-amber-900',
    pillBg: 'bg-amber-100',
    pillText: 'text-amber-900',
    coreFocusAreas: [
      'Rademacher complexity, PAC-Bayes double descent & Cramér-Rao lower bounds',
      'Stein score matching, Itô SDEs, Fokker-Planck PDEs, Anderson reverse SDE & Probability Flow ODEs',
      'Optimal Transport Conditional Flow Matching (SD3 / Flux) & Classifier-Free Guidance (CFG) score geometry',
      'InfoNCE mutual information bounds, RLHF/DPO Bradley-Terry closed-form policies, SO(3)/SE(3) Lie algebras & Chinchilla compute-optimal scaling',
    ],
  },
];

export interface CurriculumModuleMeta {
  moduleNumber: 1 | 2 | 3 | 4;
  shortTitle: string;
  title: string;
  dayRangeLabel: string;
  startDay: number;
  endDay: number;
}

export const CURRICULUM_MODULES: CurriculumModuleMeta[] = [
  {
    moduleNumber: 1,
    shortTitle: 'Module 1 · Linear Algebra',
    title: 'Module 1: Advanced Linear Algebra, Decompositions & Tensor Attention',
    dayRangeLabel: 'Days 1–15',
    startDay: 1,
    endDay: 15,
  },
  {
    moduleNumber: 2,
    shortTitle: 'Module 2 · Calculus & Optimization',
    title: 'Module 2: Multivariate Calculus, Non-Convex Dynamics & Modern Optimizers',
    dayRangeLabel: 'Days 16–30',
    startDay: 16,
    endDay: 30,
  },
  {
    moduleNumber: 3,
    shortTitle: 'Module 3 · Probability & Statistics',
    title: 'Module 3: Probability, Information Theory, Variational Bayes & Generalization',
    dayRangeLabel: 'Days 31–45',
    startDay: 31,
    endDay: 45,
  },
  {
    moduleNumber: 4,
    shortTitle: 'Module 4 · Frontier GenAI & Scaling',
    title: 'Module 4: Mathematics of Frontier Architectures, Diffusion SDEs, Alignment & Scaling',
    dayRangeLabel: 'Days 46–60',
    startDay: 46,
    endDay: 60,
  },
];

export function getModuleForDay(dayNumber: number): CurriculumModuleMeta {
  if (dayNumber <= 15) return CURRICULUM_MODULES[0];
  if (dayNumber <= 30) return CURRICULUM_MODULES[1];
  if (dayNumber <= 45) return CURRICULUM_MODULES[2];
  return CURRICULUM_MODULES[3];
}

export function formatDayShortLabel(dayNumber: number, shortLabel: string, title?: string): string {
  const cleaned = shortLabel.replace(new RegExp(`^Day\\s*${dayNumber}\\s*(?:[·:-]\\s*)?`, 'i'), '').trim();
  if (cleaned.length > 0) return cleaned;
  return title ? title.split(':')[0].trim() : `Day ${dayNumber}`;
}

// Explicit Day-level primary Mastery Level classification across all 60 Days
const DAY_PRIMARY_LEVEL: Record<number, MasteryLevel> = {
  // Module 1 (Days 1-15)
  1: 'Beginner', // Vector Spaces, Norms & High-Dimensional Geometry
  2: 'Beginner', // Linear Independence, Span, Basis & Subspaces
  3: 'Beginner', // Matrix Rank, Nullspace & Fundamental Theorem
  4: 'Intermediate', // Orthogonal Projections, Least Squares & Gram-Schmidt
  5: 'Intermediate', // Eigenvalues, Eigenvectors & Characteristic Polynomials
  6: 'Intermediate', // Spectral Theorem, Positive Definite Matrices & Quadratic Forms
  7: 'Advanced', // SVD, Eckart-Young & LoRA
  8: 'Intermediate', // Pseudoinverse (Moore-Penrose) & Over/Under-Determined Systems
  9: 'Intermediate', // PCA & Covariance Matrix Geometry
  10: 'Intermediate', // Trace, Determinant & Log-Det Optimization
  11: 'Intermediate', // Matrix Calculus: Gradients of Scalar-by-Matrix Functions
  12: 'Advanced', // Matrix Norms, Condition Number & Spectral Regularization
  13: 'Intermediate', // Tensor Contractions, Einsum & Bilinear Forms
  14: 'Advanced', // Linear Algebra of Multi-Head Attention & Projections
  15: 'Intermediate', // Module 1 Cumulative Review & Synthesis

  // Module 2 (Days 16-30)
  16: 'Beginner', // Directional Derivatives, Gradients & Level Sets
  17: 'Beginner', // Multivariate Chain Rule & Computation Graphs
  18: 'Intermediate', // Jacobian Matrices & Vector-Valued Functions
  19: 'Beginner', // Backpropagation Through Linear & Elementwise Layers
  20: 'Intermediate', // Hessian Matrix, Curvature & Second-Order Taylor Series
  21: 'Intermediate', // Convex Sets, Convex Functions & Jensen's Inequality
  22: 'Intermediate', // Gradient Descent Convergence & Lipschitz Smoothness
  23: 'Intermediate', // Momentum, Nesterov Acceleration & Adaptive Learning Rates (Adam/AdamW)
  24: 'Intermediate', // Learning Rate Schedules, Warmup & Cosine Annealing
  25: 'Advanced', // Saddle Points, Strict Saddle Property & Escaping Plateaus
  26: 'Advanced', // Constrained Optimization: Lagrange Multipliers & KKT Duality
  27: 'Advanced', // Natural Gradient Descent, Fisher Information & K-FAC
  28: 'Advanced', // Implicit Differentiation & Bilevel Optimization
  29: 'Advanced', // Sharpness-Aware Minimization (SAM) & Loss Landscape Flatness
  30: 'Advanced', // Module 2 Cumulative Review & Synthesis

  // Module 3 (Days 31-45)
  31: 'Beginner', // Probability Spaces, Conditional Probability & Bayes' Rule
  32: 'Beginner', // Random Variables, Expectation, Variance & Covariance
  33: 'Intermediate', // Change of Variables & Jacobian Determinants in Density Estimation
  34: 'Intermediate', // Multivariate Gaussian, Mahalanobis Distance & Schur Conditioning
  35: 'Intermediate', // Maximum Likelihood Estimation (MLE) & MAP Bayesian Priors
  36: 'Intermediate', // Shannon Entropy, Cross-Entropy & Mutual Information
  37: 'Advanced', // KL Divergence Asymmetry (Forward vs Reverse) & Wasserstein Distance
  38: 'Advanced', // Variational Inference, ELBO Derivation & Reparameterization Trick
  39: 'Advanced', // Monte Carlo Estimation, Importance Sampling & Variance Reduction
  40: 'Advanced', // Score-Function Estimator (REINFORCE) vs Pathwise Gradients & GRPO
  41: 'Advanced', // Markov Chains, Stationary Distributions & Metropolis-Hastings MCMC
  42: 'Advanced', // Concentration Inequalities (Markov, Chebyshev, Hoeffding)
  43: 'Research Level', // Empirical Risk Minimization & Rademacher Complexity
  44: 'Research Level', // Fisher Information & Cramér-Rao Lower Bound
  45: 'Advanced', // Module 3 Cumulative Review & Mastery Quiz

  // Module 4 (Days 46-60)
  46: 'Advanced', // Scaled Dot-Product Attention (1/sqrt(d_k) Proof)
  47: 'Advanced', // Rotary Position Embeddings (RoPE) & Complex Numbers
  48: 'Advanced', // Continuous Normalizing Flows & Neural ODEs
  49: 'Advanced', // DDPM Forward Process & Analytical Marginals
  50: 'Advanced', // DDPM Reverse Process & Simplified L_simple Loss
  51: 'Research Level', // Score-Based Modeling & Langevin Dynamics
  52: 'Research Level', // Diffusion Stochastic Differential Equations (Itô)
  53: 'Research Level', // Reverse-Time SDEs & Probability Flow ODEs
  54: 'Research Level', // Flow Matching & Optimal Transport Paths
  55: 'Research Level', // Classifier-Free Guidance (CFG) Score Math
  56: 'Research Level', // Contrastive Learning & InfoNCE Loss Bounds
  57: 'Research Level', // Alignment Math: DPO & Bradley-Terry Model
  58: 'Research Level', // Group Theory, Equivariance & Lie Algebras
  59: 'Research Level', // Compute Scaling Laws: Kaplan & Chinchilla
  60: 'Research Level', // Grand Capstone: Unified Mathematical AI Framework
};

export function getDayMasteryLevel(dayNumber: number): MasteryLevel {
  return DAY_PRIMARY_LEVEL[dayNumber] ?? 'Intermediate';
}

/**
 * Classifies each individual subtopic (1..4) of any day (1..60) into a MasteryLevel.
 * While each Day has a primary level, within a day Topic 1 often introduces foundational
 * intuition while Topic 4 explores advanced or research-level ML extensions.
 */
export function getTopicMasteryLevel(dayNumber: number, topicNumber: number): MasteryLevel {
  const dayLevel = getDayMasteryLevel(dayNumber);

  if (dayLevel === 'Beginner') {
    // On Beginner days, Topics 1-3 are Beginner, while Topic 4 (deep ML application like LoRA/RAG/Backprop scaling) is Intermediate
    return topicNumber === 4 && (dayNumber === 3 || dayNumber === 17 || dayNumber === 19 || dayNumber === 32)
      ? 'Intermediate'
      : 'Beginner';
  }

  if (dayLevel === 'Intermediate') {
    // On early Intermediate days, Topic 1 is a Beginner bridge; Topic 4 on advanced application days reaches Advanced
    if (topicNumber === 1 && (dayNumber === 4 || dayNumber === 5 || dayNumber === 18 || dayNumber === 21 || dayNumber === 34 || dayNumber === 35)) {
      return 'Beginner';
    }
    if (topicNumber === 4 && (dayNumber === 6 || dayNumber === 10 || dayNumber === 11 || dayNumber === 13 || dayNumber === 20 || dayNumber === 23 || dayNumber === 33 || dayNumber === 36)) {
      return 'Advanced';
    }
    return 'Intermediate';
  }

  if (dayLevel === 'Advanced') {
    // On Advanced days, Topic 4 on frontier topics (e.g. LoRA, K-FAC, SAM, GRPO, NTK/YaRN RoPE, Adjoint Neural ODEs, Stable Diffusion L_simple) reaches Research Level
    if (
      topicNumber === 4 &&
      (dayNumber === 7 ||
        dayNumber === 27 ||
        dayNumber === 28 ||
        dayNumber === 29 ||
        dayNumber === 38 ||
        dayNumber === 40 ||
        dayNumber === 46 ||
        dayNumber === 47 ||
        dayNumber === 48 ||
        dayNumber === 50)
    ) {
      return 'Research Level';
    }
    return 'Advanced';
  }

  // Research Level days
  return 'Research Level';
}

export function getMasteryLevelMeta(level: MasteryLevel): MasteryLevelMeta {
  return MASTERY_LEVELS.find((m) => m.level === level) ?? MASTERY_LEVELS[0];
}

export interface LevelDayEntry {
  day: DayModule;
  primaryDayLevel: MasteryLevel;
  moduleMeta: CurriculumModuleMeta;
  topicsWithLevels: Array<{
    topic: TopicItem;
    topicIndex: number;
    topicLevel: MasteryLevel;
  }>;
}

export interface MasteryLevelGroup {
  meta: MasteryLevelMeta;
  primaryDays: LevelDayEntry[];
  matchingSubtopics: Array<{
    dayNumber: number;
    dayTitle: string;
    dayShortLabel: string;
    moduleNumber: 1 | 2 | 3 | 4;
    topicIndex: number;
    topic: TopicItem;
    topicLevel: MasteryLevel;
    isPrimaryDayInThisLevel: boolean;
  }>;
}

export function buildMasteryLevelGroups(days: DayModule[]): MasteryLevelGroup[] {
  const enrichedDays: LevelDayEntry[] = days.map((day) => ({
    day,
    primaryDayLevel: getDayMasteryLevel(day.dayNumber),
    moduleMeta: getModuleForDay(day.dayNumber),
    topicsWithLevels: day.topics.map((topic, idx) => ({
      topic,
      topicIndex: idx,
      topicLevel: getTopicMasteryLevel(day.dayNumber, topic.topicNumber),
    })),
  }));

  return MASTERY_LEVELS.map((meta) => {
    const primaryDays = enrichedDays.filter((d) => d.primaryDayLevel === meta.level);
    const matchingSubtopics: MasteryLevelGroup['matchingSubtopics'] = [];

    for (const d of enrichedDays) {
      for (const t of d.topicsWithLevels) {
        if (t.topicLevel === meta.level || d.primaryDayLevel === meta.level) {
          matchingSubtopics.push({
            dayNumber: d.day.dayNumber,
            dayTitle: d.day.title,
            dayShortLabel: d.day.shortLabel,
            moduleNumber: d.moduleMeta.moduleNumber,
            topicIndex: t.topicIndex,
            topic: t.topic,
            topicLevel: t.topicLevel,
            isPrimaryDayInThisLevel: d.primaryDayLevel === meta.level,
          });
        }
      }
    }

    return {
      meta,
      primaryDays,
      matchingSubtopics,
    };
  });
}
