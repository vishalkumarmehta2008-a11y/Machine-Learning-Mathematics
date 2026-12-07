# ML Math Atlas — 60-Day AI & Machine Learning Mathematics Curriculum

Interactive 60-Day AI & Machine Learning Mathematics Atlas covering **Day 0 (Index & Mastery Level Roadmap)** through **Day 60 (Grand Capstone)** with **240 deep-dive topics**, interactive 2D/3D visual labs, clickable dependency-traced derivations, unique $4 \times 5$ worked matrix proofs, and PyTorch / TensorFlow / Scikit-Learn / SciPy implementations.

## Curriculum Structure

- **Day 0 · Home & Mastery Level Roadmap**
  - **Subtopic 0.1 (`Index`)**: Master curriculum directory (Home Page) with direct one-click navigation to all 60 Days and 240 Topics.
  - **Subtopic 0.2 (`By Mastery Level`)**: All topics and subtopics organized into **Beginner**, **Intermediate**, **Advanced**, and **Research Level** tracks.
- **Module 1 (Days 1–15)**: Advanced Linear Algebra, Decompositions (QR, Eigen, SVD, LoRA) & Tensor Attention
- **Module 2 (Days 16–30)**: Multivariate Calculus, Non-Convex Dynamics, Second-Order Curvature & Modern Optimizers (SGD, Momentum, AdamW, SAM)
- **Module 3 (Days 31–45)**: Probability, Information Theory, Variational Inference (ELBO), MCMC, Concentration Bounds & Statistical Learning Theory
- **Module 4 (Days 46–60)**: Mathematics of Frontier Architectures (Scaled Dot-Product Attention, RoPE, Neural ODEs, DDPMs, Itô Diffusion SDEs, Flow Matching, CFG, InfoNCE, DPO, Lie Groups/SE(3) & Chinchilla Scaling Laws)

## Local Development

```bash
npm install
npm run dev
```

## Running Verification Tests & Type Checks

```bash
npx --yes tsx --test src/data/syllabusVerify.test.ts src/utils/mathEngine.test.ts
npm run lint
npm run build
```

## Running with Docker

```bash
# Build and run with Docker CLI
docker build -t ml-math-atlas .
docker run -d -p 3000:3000 --name ml-math-atlas ml-math-atlas

# Or run with Docker Compose
docker compose up --build -d
```

Then open `http://localhost:3000` in your browser.

