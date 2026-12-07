import type { DayModule } from '../types/notes';

export const day43Module: DayModule = {
  dayNumber: 43,
  title: 'Empirical Risk Minimization & Rademacher Complexity',
  shortLabel: 'ERM, VC Dimension, Rademacher & PAC-Bayes',
  mlApplication: 'Statistical Learning Theory & Modern Overparameterization',
  topics: [
    {
      id: 'd43t1',
      dayNumber: 43,
      topicNumber: 1,
      title: 'True Population Risk vs. Empirical Training Risk & Generalization Error',
      subtitle: 'Decomposing Excess Population Risk Into Estimation Error, Approximation Error & The Optimism Generalization Gap',
      definition:
        'For an unknown data-generating distribution $(X, Y) \\sim \\mathcal{D}$ and loss function $\\ell(f(x), y)$, the **True Population Risk** $R(f) = \\mathbb{E}_{(x,y)\\sim\\mathcal{D}}[\\ell(f(x), y)]$ is intractable because $\\mathcal{D}$ is unknown. Given a finite i.i.d. training sample $S = \\{(x_i, y_i)\\}_{i=1}^n \\sim \\mathcal{D}^n$, **Empirical Risk Minimization (ERM)** selects $\\hat{f}_S \\in \\arg\\min_{f \\in \\mathcal{F}} \\hat{R}_S(f)$, where $\\hat{R}_S(f) = \\frac{1}{n}\\sum_{i=1}^n \\ell(f(x_i), y_i)$ is the **Empirical Training Risk**. Because $\\hat{f}_S$ is adaptively chosen to minimize loss on $S$, $\\hat{R}_S(\\hat{f}_S)$ is optimistically biased downward ($\\mathbb{E}_S[\\hat{R}_S(\\hat{f}_S)] \\le \\min_{f\\in\\mathcal{F}} R(f)$), creating the **Generalization Error (Gap)** $\\Delta_{\\text{gen}}(f) = R(f) - \\hat{R}_S(f)$.',
      roleInML:
        'Explains why training loss $\\hat{R}_S(\\hat{f}_S)$ cannot certify test performance, why validation sets provide an unbiased $O(1/\\sqrt{n_{\\text{val}}})$ estimate of $R(\\hat{f}_S)$, and how total excess risk $R(\\hat{f}_S) - R(f_{\\text{Bayes}})$ splits into approximation error ($\\inf_{f\\in\\mathcal{F}} R(f) - R(f_{\\text{Bayes}})$) plus estimation error ($R(\\hat{f}_S) - \\inf_{f\\in\\mathcal{F}} R(f)$).',
      mathWorking: {
        mainFormulaLatex:
          'R(f) = \\mathbb{E}_{(x,y)\\sim\\mathcal{D}}[\\ell(f(x), y)],\\qquad \\hat{R}_S(f) = \\frac{1}{n}\\sum_{i=1}^n \\ell(f(x_i), y_i),\\qquad \\Delta_{\\text{gen}}(\\hat{f}_S) = R(\\hat{f}_S) - \\hat{R}_S(\\hat{f}_S) \\le 2\\sup_{f\\in\\mathcal{F}}\\big|R(f) - \\hat{R}_S(f)\\big|',
        clickableTerms: [
          { id: 'd43t1-term-gap', latex: '\\Delta_{\\text{gen}}(f) = R(f) - \\hat{R}_S(f)', label: 'Empirical-to-Population Generalization Gap' },
          { id: 'd43t1-term-excess', latex: 'R(\\hat{f}_S) - R(f^*) \\le 2\\sup_{f\\in\\mathcal{F}}|R(f)-\\hat{R}_S(f)|', label: 'ERM Excess Risk Uniform Bound' },
        ],
        explanationSteps: [
          'Compare empirical training risk $\\hat{R}_S(f_k)$ (Row 1) against true population risk $R(f_k)$ (Row 2) across 5 model capacities $f_1,\\dots,f_5$ to compute {{d43t1-term-gap|generalization error Δ_gen(f_k) = R(f_k) − R̂_S(f_k)|Formula-Defined}}.',
          'Show why unregularized ERM picks memorizer $f_5$ ($\\hat{R}_S = 0.01500$, $R = 0.31200$), whereas penalizing {{d43t1-term-excess|excess estimation error selects optimal hypothesis f₃ (R = 0.11800)|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd43t1_law_total_exp_3d',
        title: 'True Population Risk R(f) vs. Empirical Training Risk R̂_S(f) & Generalization Gap Δ_gen',
        caption:
          'Drag training sample size n to observe how empirical risk R̂_S(f) converges toward true population risk R(f) at O(1/√n), narrowing the generalization gap Δ_gen = R(f) − R̂_S(f).',
        is3D: false,
        controls: [
          { id: 'deltaH', label: 'Sample Scale Factor', min: 0.40, max: 2.00, step: 0.10, defaultValue: 1.00 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing Empirical Risk Minimization, Optimism Gap & Excess Risk Across 5 Hypothesis Capacities',
        problemStatement:
          'We evaluate 5 nested hypothesis classes $\\mathcal{F}_1 \\subset \\cdots \\subset \\mathcal{F}_5$ with Bayes optimal risk $R(f_{\\text{Bayes}}) = 0.05000$. Matrix $M$ ($4 \\times 5$) records empirical training risk $\\hat{R}_S(\\hat{f}_k)$ (Row 1), true population risk $R(\\hat{f}_k)$ (Row 2), best-in-class oracle risk $R(f^*_k) = \\inf_{f\\in\\mathcal{F}_k} R(f)$ (Row 3), and generalization error $\\Delta_{\\text{gen}}(\\hat{f}_k) = R(\\hat{f}_k) - \\hat{R}_S(\\hat{f}_k)$ (Row 4). Compare pure ERM selection against structural risk minimization and decompose total excess risk $R(\\hat{f}_3) - R(f_{\\text{Bayes}})$ into approximation + estimation error.',
        matrices: [
          {
            id: 'd43t1-mat-M',
            symbol: 'M',
            label: 'Empirical Risk R̂_S, Population Risk R, Oracle Risk R(f*_k) & Generalization Error Δ_gen (4×5)',
            rowLabels: ['Emp Risk R̂_S', 'True Risk R', 'Oracle R(f*_k)', 'Gap Δ_gen'],
            colLabels: ['f₁(Lin)', 'f₂(Quad)', 'f₃(Opt)', 'f₄(Deep)', 'f₅(Memorize)'],
            values: [
              [0.2450, 0.1320, 0.0840, 0.0410, 0.0150],
              [0.2610, 0.1580, 0.1180, 0.1790, 0.3120],
              [0.2520, 0.1410, 0.0920, 0.0680, 0.0540],
              [0.0160, 0.0260, 0.0340, 0.1380, 0.2970],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd43t1-M',
          },
        ],
        givenValuesRich:
          'Empirical risks {{d43t1-px|R̂_S(f̂_k) (Row 1)|User-Defined}}; true population risks {{d43t1-mu|R(f̂_k) (Row 2)|User-Defined}}; class oracle risks {{d43t1-h|R(f*_k) (Row 3, Bayes floor = 0.05000)|User-Defined}}.',
        steps: [
          {
            id: 'd43t1-s1',
            title: 'Evaluate Generalization Error Δ_gen = R(f̂_k) − R̂_S(f̂_k) & Expose Naive ERM Overfitting',
            formulaRich: 'Compute $\\Delta_{\\text{gen}}(\\hat{f}_k) = R(\\hat{f}_k) - \\hat{R}_S(\\hat{f}_k)$ across $k=1,\\dots,5$.',
            arithmeticRich:
              'Naive ERM picks f₅ because R̂_S(f₅) = 0.01500 is smallest, but its generalization error explodes to Δ_gen(f₅) = 0.31200 − 0.01500 = 0.29700 (20.8× higher true risk than training risk!) | True population optimum is f₃ with R(f₃) = 0.11800 and modest gap Δ_gen(f₃) = 0.11800 − 0.08400 = 0.03400.',
            resultId: 'd43t1-res-tower',
            resultDisplay: 'Optimum f₃: R(f₃) = 0.11800 (Δ_gen = 0.03400 vs. f₅ Gap = 0.29700)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd43t1-s2',
            title: 'Decompose Total Excess Risk R(f̂₃) − R(f_Bayes) Into Approximation + Estimation Error',
            formulaRich: 'Split $R(\\hat{f}_3) - R(f_{\\text{Bayes}}) = \\underbrace{[R(f^*_3) - R(f_{\\text{Bayes}})]}_{\\text{Approximation Error}} + \\underbrace{[R(\\hat{f}_3) - R(f^*_3)]}_{\\text{Estimation Error}}$.',
            arithmeticRich:
              'Approximation Error (Class Capacity Gap) = R(f*₃) − R_Bayes = 0.09200 − 0.05000 = 0.04200 | Estimation Error (Finite-Sample Gap) = R(f̂₃) − R(f*₃) = 0.11800 − 0.09200 = 0.02600 | Total Excess Risk = 0.04200 + 0.02600 = 0.06800 (vs. f₅ estimation error 0.31200 − 0.05400 = 0.25800).',
            resultId: 'd43t1-res-l2',
            resultDisplay: 'Excess(f₃) = 0.04200 (Approx) + 0.02600 (Est) = 0.06800',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Empirical training risk drops monotonically to $0.01500$ at $f_5$, but balancing generalization gap identifies {{d43t1-res-tower|f₃ with minimum population risk R(f₃) = 0.11800|Formula-Defined}} and balanced {{d43t1-res-l2|approximation (0.04200) + estimation (0.02600) excess risk|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

r_emp = np.array([0.2450, 0.1320, 0.0840, 0.0410, 0.0150])
r_pop = np.array([0.2610, 0.1580, 0.1180, 0.1790, 0.3120])
r_ora = np.array([0.2520, 0.1410, 0.0920, 0.0680, 0.0540])
r_bayes = 0.0500

gap = r_pop - r_emp
approx_err = r_ora[2] - r_bayes
est_err = r_pop[2] - r_ora[2]
print("Gen Gap:", np.round(gap, 4).tolist(), "| Best Pop Model idx:", int(np.argmin(r_pop)) + 1)
print(f"f3 Excess Risk = {approx_err:.5f} (Approx) + {est_err:.5f} (Est) = {approx_err+est_err:.5f}")`,
      pythonExpectedOutput: `Gen Gap: [0.016, 0.026, 0.034, 0.138, 0.297] | Best Pop Model idx: 3
f3 Excess Risk = 0.04200 (Approx) + 0.02600 (Est) = 0.06800`,
      recap: [
        'Empirical Risk $\\hat{R}_S(f)$ is an unbiased estimator of $R(f)$ for a single fixed function $f$, but $\\min_{f\\in\\mathcal{F}} \\hat{R}_S(f)$ is strictly downward-biased due to taking the minimum over $S$.',
        'Total excess risk decomposes into Approximation Error (reduced by richer architectures) plus Estimation Error (reduced by more data $n$ or stronger regularization).',
      ],
      traceEdges: [
        { from: 'd43t1-px', to: 'd43t1-res-tower' },
        { from: 'd43t1-mu', to: 'd43t1-res-tower' },
        { from: 'd43t1-term-gap', to: 'd43t1-res-tower' },
        { from: 'd43t1-h', to: 'd43t1-res-l2' },
        { from: 'd43t1-res-tower', to: 'd43t1-res-l2' },
        { from: 'd43t1-term-excess', to: 'd43t1-res-l2' },
      ],
    },
    {
      id: 'd43t2',
      dayNumber: 43,
      topicNumber: 2,
      title: 'Uniform Convergence, VC Dimension & Hypothesis Space Capacity',
      subtitle: 'Growth Function Π_H(n), Shattering, XOR Breakpoint (d_VC = d + 1) & Sauer-Shelah Polynomial Phase Transition',
      definition:
        'To bound $R(\\hat{f}_S) - \\hat{R}_S(\\hat{f}_S)$ when $\\hat{f}_S$ depends on $S$, we require **Uniform Convergence** $\\sup_{h\\in\\mathcal{H}} |R(h) - \\hat{R}_S(h)| \\le \\epsilon$. For binary classifiers $\\mathcal{H} \\subseteq \\{\\pm 1\\}^{\\mathcal{X}}$, the **Growth Function** $\\Pi_{\\mathcal{H}}(n) = \\max_{x_1,\\dots,x_n} |\\{(h(x_1),\\dots,h(x_n)) : h\\in\\mathcal{H}\\}| \\le 2^n$ counts realizable dichotomies on $n$ points. The **VC Dimension** $d_{\\text{VC}}(\\mathcal{H})$ is the largest $n$ shattered by $\\mathcal{H}$ ($\\Pi_{\\mathcal{H}}(n) = 2^n$; for affine halfspaces in $\\mathbb{R}^d$, $d_{\\text{VC}} = d + 1$). Once $n > d_{\\text{VC}}$, the **Sauer-Shelah Lemma** proves that $\\Pi_{\\mathcal{H}}(n)$ bends from exponential $2^n$ to polynomial: $\\Pi_{\\mathcal{H}}(n) \\le \\sum_{i=0}^{d_{\\text{VC}}} \\binom{n}{i} \\le \\left(\\frac{e\\,n}{d_{\\text{VC}}}\\right)^{d_{\\text{VC}}}$.',
      roleInML:
        'Proves the Fundamental Theorem of Statistical Learning: uniform convergence holds if and only if $d_{\\text{VC}}(\\mathcal{H}) < \\infty$, with generalization gap $O\\!\\left(\\sqrt{\\frac{d_{\\text{VC}}\\ln(en/d_{\\text{VC}}) + \\ln(1/\\delta)}{n}}\\right)$.',
      mathWorking: {
        mainFormulaLatex:
          'd_{\\text{VC}}(\\text{Halfspaces in }\\mathbb{R}^d) = d + 1,\\qquad \\Pi_{\\mathcal{H}}(n) \\le \\sum_{i=0}^{d_{\\text{VC}}} \\binom{n}{i} \\le \\left(\\frac{e\\,n}{d_{\\text{VC}}}\\right)^{d_{\\text{VC}}} \\implies R(h) \\le \\hat{R}_S(h) + \\sqrt{\\frac{8\\big(d_{\\text{VC}}\\ln(2en/d_{\\text{VC}}) + \\ln(4/\\delta)\\big)}{n}}',
        clickableTerms: [
          { id: 'd43t2-term-alea', latex: '\\Pi_{\\mathcal{H}}(n) \\le \\sum_{i=0}^{d_{\\text{VC}}} \\binom{n}{i}', label: 'Sauer-Shelah Combinatorial Growth Bound' },
          { id: 'd43t2-term-epis', latex: '\\Pi_{\\mathcal{H}}(n) / 2^n \\to 0 \\text{ for } n > d_{\\text{VC}}', label: 'Polynomial Shattering Collapse' },
        ],
        explanationSteps: [
          'Compare full exponential labelings $2^n$ (Row 1) against {{d43t2-term-alea|exact Sauer-Shelah growth ∑_{i=0}^3 C(n,i) for 2D linear halfspaces (d_VC = 3)|Formula-Defined}} (Row 2) across $n \\in \\{2, 3, 4, 5, 10\\}$.',
          'Verify 100% shattering up to $n = 3$, the XOR breakpoint at $n = 4$ ($15 < 16$), and {{d43t2-term-epis|polynomial fraction collapse to 176/1024 (17.19%) at n = 10|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd43t2_law_total_var_3d',
        title: 'VC Dimension & Sauer-Shelah Phase Transition: Exponential 2ⁿ vs. Polynomial ∑_{i≤d_VC} C(n, i)',
        caption:
          'Adjust VC dimension d_VC from 1 to 6 to watch the growth function Π_H(n) match 2ⁿ up to n = d_VC and bend sharply into a polynomial of degree d_VC past the breakpoint.',
        is3D: false,
        controls: [
          { id: 'spreadS', label: 'VC Dimension d_VC', min: 1, max: 6, step: 1, defaultValue: 3 },
        ],
      },
      example: {
        scenarioTitle: 'Auditing 2D Linear Halfspace Shattering (d_VC = 3), XOR Breakpoint & Sauer-Shelah Growth',
        problemStatement:
          'For 2D linear classifiers $h(x) = \\text{sign}(w_1 x_1 + w_2 x_2 + b)$ with $d_{\\text{VC}} = d + 1 = 3$, matrix $M$ ($4 \\times 5$) evaluates sample counts $n \\in \\{2, 3, 4, 5, 10\\}$: Row 1 lists all $2^n$ binary dichotomies; Row 2 lists the exact Sauer-Shelah sum $\\sum_{i=0}^3 \\binom{n}{i}$; Row 3 lists the polynomial upper envelope $(e\\,n/3)^3$; and Row 4 lists the realizable fraction $\\Pi_{\\mathcal{H}}(n)/2^n$. Verify shattering at $n=3$, the XOR breakpoint at $n=4$, and polynomial suppression at $n=10$.',
        matrices: [
          {
            id: 'd43t2-mat-M',
            symbol: 'M',
            label: '2D Halfspace (d_VC=3) Dichotomies 2^n, Sauer-Shelah Sum, Envelope (en/3)³ & Fraction (4×5)',
            rowLabels: ['Full 2^n', 'Sauer ∑C(n,i)', 'Env (en/3)³', 'Ratio Π/2^n'],
            colLabels: ['n=2', 'n=3(Shatter)', 'n=4(Break)', 'n=5', 'n=10'],
            values: [
              [4.0, 8.0, 16.0, 32.0, 1024.0],
              [4.0001, 8.0001, 15.0, 26.0, 176.0],
              [5.9499, 20.0855, 47.6102, 92.9886, 743.9089],
              [1.0000, 1.0001, 0.9375, 0.8125, 0.17188],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd43t2-M',
          },
        ],
        givenValuesRich:
          'Total binary labelings {{d43t2-mu|2^n (Row 1)|Formula-Defined}}; Sauer-Shelah combinatorial sum {{d43t2-sig|∑_{i=0}^3 C(n,i) (Row 2)|Formula-Defined}}; polynomial envelope & ratio {{d43t2-m2|(en/3)³ & Π_H/2^n (Rows 3–4)|Formula-Defined}}.',
        steps: [
          {
            id: 'd43t2-s1',
            title: 'Verify Exact Shattering at n = 3 (d_VC = 3) & XOR Breakpoint at n = 4',
            formulaRich: 'Compare $\\sum_{i=0}^3 \\binom{n}{i}$ against $2^n$ at $n=3$ and $n=4$.',
            arithmeticRich:
              'At n=3: C(3,0)+C(3,1)+C(3,2)+C(3,3) = 1+3+3+1 = 8 = 2³ (All 8 labelings realized → d_VC ≥ 3 ✓) | At n=4 (Breakpoint): C(4,0)+C(4,1)+C(4,2)+C(4,3) = 1+4+6+4 = 15 < 2⁴ = 16 (Missing the non-separable 2D XOR labeling → d_VC = 3 ✓).',
            resultId: 'd43t2-res-decomp',
            resultDisplay: 'n=3: 8/8 Shattered (d_VC=3) | n=4: 15/16 (XOR Breakpoint ✓)',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd43t2-s2',
            title: 'Quantify Sauer-Shelah Polynomial Collapse at n = 10 & Effective Log-Capacity',
            formulaRich: 'Evaluate $\\Pi_{\\mathcal{H}}(10) = \\sum_{i=0}^3 \\binom{10}{i}$ and normalized log-capacity $\\frac{1}{n}\\ln \\Pi_{\\mathcal{H}}(n)$.',
            arithmeticRich:
              'At n=10: 1 + 10 + 45 + 120 = 176 dichotomies out of 2¹⁰ = 1024 (Only 17.1875% realizable!) | Normalized log-growth ln(176)/10 = 0.51705 < ln(2) = 0.69315 (and shrinks to 0.11983 at n=100, guaranteeing uniform convergence ✓).',
            resultId: 'd43t2-res-tot',
            resultDisplay: 'n=10: Π_H(10) = 176 / 1024 (17.19% of 2¹⁰ ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          '2D halfspaces shatter {{d43t2-res-decomp|n = 3 points (8/8) and hit their XOR breakpoint at n = 4 (15/16)|Formula-Defined}}, after which Sauer-Shelah restricts growth to {{d43t2-res-tot|176/1024 dichotomies (17.19%) at n = 10|Formula-Defined}}.',
      },
      pythonCode: `from math import comb, e

d_vc = 3
for n in [2, 3, 4, 5, 10]:
    full = 2 ** n
    sauer = sum(comb(n, i) for i in range(min(n, d_vc) + 1))
    env = (e * n / d_vc) ** d_vc
    print(f"n={n:2d}: 2^n={full:4d} | Sauer={sauer:3d} ({sauer/full*100:6.2f}%) | (en/d)^d={env:7.2f}")`,
      pythonExpectedOutput: `n= 2: 2^n=   4 | Sauer=  4 (100.00%) | (en/d)^d=   5.95
n= 3: 2^n=   8 | Sauer=  8 (100.00%) | (en/d)^d=  20.09
n= 4: 2^n=  16 | Sauer= 15 ( 93.75%) | (en/d)^d=  47.61
n= 5: 2^n=  32 | Sauer= 26 ( 81.25%) | (en/d)^d=  92.99
n=10: 2^n=1024 | Sauer=176 ( 17.19%) | (en/d)^d= 743.91`,
      recap: [
        'Sauer-Shelah proves that any class with finite VC dimension $d_{\\text{VC}}$ transitions from exponential $2^n$ growth to polynomial $O(n^{d_{\\text{VC}}})$ immediately after $n = d_{\\text{VC}}$.',
        'Replacing $2^n$ with $(en/d_{\\text{VC}})^{d_{\\text{VC}}}$ inside the union bound makes $\\ln\\Pi_{\\mathcal{H}}(n)/n \\to 0$ as $n \\to \\infty$.',
      ],
      traceEdges: [
        { from: 'd43t2-mu', to: 'd43t2-res-decomp' },
        { from: 'd43t2-sig', to: 'd43t2-res-decomp' },
        { from: 'd43t2-term-alea', to: 'd43t2-res-decomp' },
        { from: 'd43t2-term-epis', to: 'd43t2-res-decomp' },
        { from: 'd43t2-m2', to: 'd43t2-res-tot' },
        { from: 'd43t2-res-decomp', to: 'd43t2-res-tot' },
      ],
    },
    {
      id: 'd43t3',
      dayNumber: 43,
      topicNumber: 3,
      title: 'Rademacher Complexity: Measuring Ability to Fit Random Noise Labels',
      subtitle: 'Empirical Rademacher Correlation E_σ[sup_{f∈F} (1/n) ∑ σ_i f(z_i)] & Dimension-Free L₂ Norm Generalization Bounds',
      definition:
        'Unlike distribution-free VC dimension, **Empirical Rademacher Complexity** measures how strongly a hypothesis class $\\mathcal{F}$ can correlate with random Rademacher noise signs $\\sigma_i \\in \\{-1, +1\\}$ on the actual observed sample $S = (z_1,\\dots,z_n)$: $\\hat{\\mathfrak{R}}_S(\\mathcal{F}) = \\mathbb{E}_{\\sigma\\sim\\{\\pm 1\\}^n}\\!\\left[\\sup_{f\\in\\mathcal{F}} \\frac{1}{n}\\sum_{i=1}^n \\sigma_i f(z_i)\\right]$. By **Ghost-Sample Symmetrization & McDiarmid’s Inequality**, with probability $\\ge 1-\\delta$, $R(f) \\le \\hat{R}_S(f) + 2\\,\\hat{\\mathfrak{R}}_S(\\mathcal{F}) + 3\\sqrt{\\frac{\\ln(2/\\delta)}{2n}}$. For bounded-$L_2$-norm linear predictors $\\mathcal{F}_B = \\{x \\mapsto w^T x : \\|w\\|_2 \\le B\\}$, Cauchy-Schwarz proves a **dimension-independent** bound: $\\hat{\\mathfrak{R}}_S(\\mathcal{F}_B) \\le \\frac{B\\sqrt{\\sum_{i=1}^n \\|x_i\\|_2^2}}{n} \\le \\frac{B R_X}{\\sqrt{n}}$.',
      roleInML:
        'Explains why $L_2$ weight decay ($\\|w\\|_2 \\le B$) and large margins guarantee generalization even when ambient feature dimension $d$ is huge or infinite (e.g., kernels and wide neural layers).',
      mathWorking: {
        mainFormulaLatex:
          '\\hat{\\mathfrak{R}}_S(\\mathcal{F}) = \\mathbb{E}_{\\sigma}\\!\\left[\\sup_{f\\in\\mathcal{F}} \\frac{1}{n}\\sum_{i=1}^n \\sigma_i f(z_i)\\right],\\qquad R(f) \\le \\hat{R}_S(f) + 2\\,\\hat{\\mathfrak{R}}_S(\\mathcal{F}) + 3\\sqrt{\\frac{\\ln(2/\\delta)}{2n}},\\qquad \\hat{\\mathfrak{R}}_S(\\mathcal{F}_B) \\le \\frac{B\\sqrt{\\sum_{i=1}^n \\|x_i\\|_2^2}}{n}',
        clickableTerms: [
          { id: 'd43t3-term-cgf', latex: '\\hat{\\mathfrak{R}}_S(\\mathcal{F}) = \\mathbb{E}_\\sigma[\\sup_f \\frac{1}{n}\\sum \\sigma_i f(z_i)]', label: 'Empirical Rademacher Noise Alignment' },
          { id: 'd43t3-term-mom', latex: 'B\\sqrt{\\sum_{i=1}^n \\|x_i\\|_2^2} / n', label: 'Dimension-Free Cauchy-Schwarz L₂ Bound' },
        ],
        explanationSteps: [
          'Evaluate {{d43t3-term-cgf|supremum Rademacher correlation sup_{f} (1/5) ∑ σ_i f(z_i)|Formula-Defined}} across hypotheses $f_1, f_2$ (Rows 1–2) under random sign draws.',
          'Compute the {{d43t3-term-mom|dimension-free L₂ norm Rademacher ceiling B√(∑ ||x_i||²)/n = 0.90000|Formula-Defined}} from squared input norms in Row 4.',
        ],
      },
      visual: {
        kind: 'd43t3_moment_method_3d',
        title: 'Rademacher Complexity Bound 2 R̂_S(F_B) = 2 B R_X / √n vs. Sample Size n & Norm Bound B',
        caption:
          'Adjust weight norm bound B = ||w||₂ to watch the Rademacher generalization penalty 2 B R_X / √n decay at rate O(1/√n) completely independent of feature dimension d.',
        is3D: false,
        controls: [
          { id: 'tiltT', label: 'Weight Norm Bound B', min: 0.40, max: 3.00, step: 0.10, defaultValue: 1.50 },
        ],
      },
      example: {
        scenarioTitle: 'Computing Empirical Rademacher Complexity & Dimension-Free L₂ Bound on n = 5 Samples',
        problemStatement:
          'On $n = 5$ training points, candidate hypotheses $f_1, f_2$ output predictions $f_1(z) = [0.80, -0.60, 0.70, -0.90, 0.50]$ (Row 1) and $f_2(z) = [-0.70, 0.85, -0.55, 0.65, -0.75]$ (Row 2) in $4 \\times 5$ matrix $M$ (Row 3 holds an unreferenced baseline $f_0$, and Row 4 stores squared feature norms $\\|x_i\\|_2^2$). Evaluate $\\sup_{k\\in\\{1,2\\}} \\frac{1}{5}\\sum_{i=1}^5 \\sigma_i f_k(z_i)$ under Rademacher signs $\\sigma^{(1)} = [+1,-1,+1,-1,+1]$ and $\\sigma^{(2)} = [-1,+1,-1,+1,-1]$, and verify the analytical $L_2$-norm bound $\\frac{B\\sqrt{\\sum \\|x_i\\|_2^2}}{n}$ for $B = 1.50$.',
        matrices: [
          {
            id: 'd43t3-mat-M',
            symbol: 'M',
            label: 'Hypothesis Predictions f₁, f₂, Standby f₀ & Squared Input Norms ||x_i||²₂ (4×5)',
            rowLabels: ['Hyp f₁(z_i)', 'Hyp f₂(z_i)', 'Standby f₀', 'Norm ||x_i||²'],
            colLabels: ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'],
            values: [
              [0.80, -0.60, 0.70, -0.90, 0.50],
              [-0.70, 0.85, -0.55, 0.65, -0.75],
              [0.10, 0.15, -0.12, 0.08, -0.05],
              [1.44, 1.96, 1.69, 2.25, 1.66],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd43t3-M',
          },
        ],
        givenValuesRich:
          'Active hypothesis outputs {{d43t3-x|f₁(z_i) (Row 1)|User-Defined}} and {{d43t3-x2|f₂(z_i) (Row 2)|User-Defined}}; squared feature norms {{d43t3-exp|||x_i||²₂ (Row 4, ∑=9.00, B=1.50)|User-Defined}}.',
        steps: [
          {
            id: 'd43t3-s1',
            title: 'Evaluate Empirical Rademacher Supremum Correlation Over f₁, f₂',
            formulaRich: 'For $\\sigma^{(1)} = [+1,-1,+1,-1,+1]$ and $\\sigma^{(2)} = -\\sigma^{(1)}$, compute $\\max_{k\\in\\{1,2\\}} \\frac{1}{5}\\sum_{i=1}^5 \\sigma_i f_k(z_i)$.',
            arithmeticRich:
              'Under σ⁽¹⁾: corr(f₁) = (0.80+0.60+0.70+0.90+0.50)/5 = 3.50/5 = 0.70000 (corr(f₂) = −0.70000) → sup₁ = 0.70000 | Under σ⁽²⁾: corr(f₂) = (0.70+0.85+0.55+0.65+0.75)/5 = 3.50/5 = 0.70000 → Empirical R̂_S = 0.70000.',
            resultId: 'd43t3-res-mom',
            resultDisplay: 'Empirical Rademacher R̂_S(F) = 0.70000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd43t3-s2',
            title: 'Compute Dimension-Free L₂ Linear Norm Bound B √(∑ ||x_i||²₂) / n',
            formulaRich: 'Sum $\\sum_{i=1}^5 \\|x_i\\|_2^2$ from Row 4 and evaluate $\\hat{\\mathfrak{R}}_S(\\mathcal{F}_B) \\le \\frac{1.50\\,\\sqrt{\\sum \\|x_i\\|_2^2}}{5}$.',
            arithmeticRich:
              '∑ ||x_i||₂² = 1.44 + 1.96 + 1.69 + 2.25 + 1.66 = 9.00000 | √9.00000 = 3.00000 | Analytical L₂ Bound = 1.50 × 3.00000 / 5 = 0.90000 ≥ 0.70000 (Holds in any ambient dimension d ✓).',
            resultId: 'd43t3-res-cgf',
            resultDisplay: 'L₂ Norm Rademacher Bound = 0.90000 (≥ 0.70000 ✓)',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Noise-sign correlation yields {{d43t3-res-mom|empirical Rademacher complexity R̂_S = 0.70000|Formula-Defined}}, certified by the dimension-independent Cauchy-Schwarz bound {{d43t3-res-cgf|B√(∑||x_i||²)/n = 0.90000|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

f1 = np.array([0.80, -0.60, 0.70, -0.90, 0.50])
f2 = np.array([-0.70, 0.85, -0.55, 0.65, -0.75])
x_norm2 = np.array([1.44, 1.96, 1.69, 2.25, 1.66])
sig1 = np.array([1.0, -1.0, 1.0, -1.0, 1.0])
sup1 = max(float(f1 @ sig1) / 5.0, float(f2 @ sig1) / 5.0)
sup2 = max(float(f1 @ (-sig1)) / 5.0, float(f2 @ (-sig1)) / 5.0)
l2_bound = 1.50 * float(np.sqrt(np.sum(x_norm2))) / 5.0
print(f"R_hat={0.5*(sup1+sup2):.5f} <= L2_Bound={l2_bound:.5f}")`,
      pythonExpectedOutput: `R_hat=0.70000 <= L2_Bound=0.90000`,
      recap: [
        'If a function class $\\mathcal{F}$ can fit random coin-flip labels $\\sigma_i \\in \\{\\pm 1\\}$ ($\hat{\\mathfrak{R}}_S(\\mathcal{F}) \\approx 1$), it will memorize training noise and fail to generalize.',
        'Controlling weight norm $\\|w\\|_2 \\le B$ keeps $\\hat{\\mathfrak{R}}_S(\\mathcal{F}_B) \\le B R_X / \\sqrt{n}$ small regardless of parameter count $d$.',
      ],
      traceEdges: [
        { from: 'd43t3-x', to: 'd43t3-res-mom' },
        { from: 'd43t3-x2', to: 'd43t3-res-mom' },
        { from: 'd43t3-term-mom', to: 'd43t3-res-mom' },
        { from: 'd43t3-exp', to: 'd43t3-res-cgf' },
        { from: 'd43t3-res-mom', to: 'd43t3-res-cgf' },
        { from: 'd43t3-term-cgf', to: 'd43t3-res-cgf' },
      ],
    },
    {
      id: 'd43t4',
      dayNumber: 43,
      topicNumber: 4,
      title: 'PAC-Bayes Bounds & Explaining Double Descent in Overparameterized Deep Nets',
      subtitle: '4-Stage Overparameterization Trajectory (γ = p/n: 0.5 → 1.1 → 2.0 → 4.0) From Interpolation Spike to Minimum-Norm PAC-Bayes Descent',
      definition:
        'Why do overparameterized deep networks ($p \\gg n$) generalize well when classical VC bounds explode? First, **Double Descent (Belkin et al., 2019; Hastie et al., 2022)** proves that test risk under minimum-$L_2$-norm interpolation $\\hat{w} = X^+ y = X^T(XX^T)^{-1}y$ spikes at the **Interpolation Threshold** ($\\gamma = p/n = 1$) where $(XX^T)$ has near-zero eigenvalues ($V(\\gamma) = \\frac{\\sigma_\\epsilon^2 \\gamma}{1-\\gamma}$ for $\\gamma<1$), but **descends a second time** for $\\gamma > 1$ because extra dimensions allow smaller-norm interpolation ($V(\\gamma) = \\frac{\\sigma_\\epsilon^2}{\\gamma-1}$)! Second, **McAllester’s PAC-Bayes Theorem** bounds randomized posterior risk via KL divergence from prior $P$: $\\mathbb{E}_{w\\sim Q}[R(w)] \\le \\mathbb{E}_Q[\\hat{R}_S(w)] + \\sqrt{\\frac{D_{KL}(Q\\parallel P) + \\ln(2\\sqrt{n}/\\delta)}{2n}}$, where $D_{KL}(\\mathcal{N}(\\hat{w},\\sigma^2 I)\\parallel \\mathcal{N}(0,\\sigma^2 I)) = \\frac{\\|\\hat{w}\\|_2^2}{2\\sigma^2}$ shrinks as $\\|\\hat{w}\\|_2^2$ shrinks in the overparameterized regime!',
      roleInML:
        'Unifies minimum-norm implicit regularization of SGD/Pseudoinverse with non-vacuous PAC-Bayesian generalization certificates in modern deep learning.',
      mathWorking: {
        mainFormulaLatex:
          '\\mathcal{R}_{\\text{test}}(\\gamma) = \\begin{cases}\\sigma_\\epsilon^2\\frac{\\gamma}{1-\\gamma} & (\\gamma<1)\\\\ \\|w^*\\|_2^2\\!\\left(1-\\frac{1}{\\gamma}\\right) + \\frac{\\sigma_\\epsilon^2}{\\gamma-1} & (\\gamma>1)\\end{cases},\\qquad \\mathbb{E}_{Q}[R(w)] \\le \\mathbb{E}_Q[\\hat{R}_S(w)] + \\sqrt{\\frac{\\|\\hat{w}\\|_2^2/(2\\sigma^2) + \\ln(2\\sqrt{n}/\\delta)}{2n}}',
        clickableTerms: [
          { id: 'd43t4-term-cgf', latex: 'V(\\gamma) = \\sigma_\\epsilon^2 / |1 - \\gamma|', label: 'Double Descent Interpolation Variance Spike' },
          { id: 'd43t4-term-be', latex: 'D_{KL}(Q\\parallel P) = \\|\\hat{w}\\|_2^2 / (2\\sigma^2)', label: 'Minimum-Norm PAC-Bayes Complexity Contraction' },
        ],
        explanationSteps: [
          'Unroll 4 overparameterization stages across $\\gamma = p/n \\in \\{0.5, 0.9, 1.1, 2.0, 4.0\\}$ in matrix $M$ tracking {{d43t4-term-cgf|interpolation threshold variance explosion at γ ≈ 1|Formula-Defined}}.',
          'Show how minimum-norm interpolation in $\\gamma = 2.0 \\to 4.0$ slashes estimator norm $\\mathbb{E}[\\|\\hat{w}\\|_2^2]$, driving {{d43t4-term-be|both Double Descent test risk and PAC-Bayes KL complexity downward|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd43t4_clt_berry_esseen_3d',
        title: 'Double Descent & PAC-Bayes Norm Collapse Across Overparameterization Ratio γ = p / n',
        caption:
          'Slide sample size / regularization control to inspect the classical underparameterized U-curve (γ < 1), the singular interpolation spike at p = n (γ = 1), and the overparameterized minimum-norm second descent (γ > 1).',
        is3D: false,
        controls: [
          { id: 'sampleN', label: 'Sample Count n (PAC-Bayes Scale)', min: 20, max: 256, step: 4, defaultValue: 100 },
        ],
      },
      example: {
        scenarioTitle: '4-Stage Double Descent & PAC-Bayes Norm Audit Across Overparameterization γ = p/n',
        problemStatement:
          'In an isotropic linear / random-feature network with true signal energy $\\|w^*\\|_2^2 = 0.50$ and label noise $\\sigma_\\epsilon^2 = 0.20$, $4 \\times 5$ matrix $M$ tabulates 5 capacity ratios $\\gamma = p/n \\in \\{0.50, 0.90, 1.10, 2.00, 4.00\\}$: Row 1 stores signal bias $B(\\gamma)$; Row 2 stores noise variance $V(\\gamma)$; Row 3 stores total excess test risk $B(\\gamma)+V(\\gamma)$; and Row 4 stores expected squared weight norm $\\mathbb{E}[\\|\\hat{w}\\|_2^2] = \\|w^*\\|^2\\min(1, 1/\\gamma) + V(\\gamma)$, which governs PAC-Bayes complexity $D_{KL}(Q\\parallel P) = \\|\\hat{w}\\|_2^2 / (2\\sigma_P^2)$. Trace the 4 capacity transitions.',
        matrices: [
          {
            id: 'd43t4-mat-M',
            symbol: 'M',
            label: 'Double Descent Bias B(γ), Variance V(γ), Excess Risk & PAC-Bayes Weight Norm E[||ŵ||²] (4×5)',
            rowLabels: ['Bias B(γ)', 'Var V(γ)', 'Test Risk R', 'Norm E[||ŵ||²]'],
            colLabels: ['γ=0.5(Under)', 'γ=0.9(Near)', 'γ=1.1(Spike)', 'γ=2.0(Over)', 'γ=4.0(Deep)'],
            values: [
              [0.00010, 0.00020, 0.04545, 0.25000, 0.37500],
              [0.20000, 1.80000, 2.00000, 0.20001, 0.06667],
              [0.20002, 1.80001, 2.04545, 0.45000, 0.44167],
              [0.70000, 2.30000, 2.45455, 0.45002, 0.19167],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd43t4-M',
          },
        ],
        givenValuesRich:
          'True signal energy {{d43t4-base|||w*||² = 0.50, σ²_ε = 0.20 (Underparameterized γ=0.5 Baseline)|User-Defined}}; PAC-Bayes prior scale {{d43t4-be|σ²_P = 0.50 (D_KL = ||ŵ||²)|Constant}}.',
        steps: [
          {
            id: 'd43t4-s1',
            title: 'Evaluate Underparameterized Classical Regime Baseline (γ = 0.50, p = 0.5n)',
            formulaRich: 'At $\\gamma = 0.50 < 1$, OLS is unbiased ($B = 0$) with variance $V(0.5) = \\sigma_\\epsilon^2 \\frac{0.5}{1 - 0.5}$ and norm $\\mathbb{E}[\\|\\hat{w}\\|_2^2] = \\|w^*\\|^2 + V(0.5)$.',
            arithmeticRich:
              'γ=0.5: Bias = 0.00000 | Variance = 0.20(0.5/0.5) = 0.20000 | Excess Risk = 0.20000 | Expected Squared Norm E[||ŵ||²] = 0.50000 + 0.20000 = 0.70000.',
            resultId: 'd43t4-res-init',
            resultDisplay: 'γ=0.5 (Classical): Risk=0.20000 | E[||ŵ||²]=0.70000',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Capacity Stage 1 — Approaching the Interpolation Threshold (γ = 0.90)',
            rewrittenFormulaLatex: 'V(0.9) = \\sigma_\\epsilon^2 \\frac{0.9}{1 - 0.9} = 9\\sigma_\\epsilon^2,\\qquad \\mathbb{E}[\\|\\hat{w}\\|_2^2] = \\|w^*\\|_2^2 + 9\\sigma_\\epsilon^2',
            steps: [
              {
                id: 'd43t4-e1-s1',
                title: 'Observe Classical Overfitting Surge at p = 0.9n',
                formulaRich: 'Evaluate $V(0.9) = 0.20(0.9/0.1)$ as smallest singular values of $X$ approach zero.',
                arithmeticRich:
                  'γ=0.9: Variance jumps 9× from 0.20000 to 1.80000 | Excess Risk = 1.80000 | Weight norm E[||ŵ||²] swells to 2.30000.',
                resultId: 'd43t4-res-e1',
                resultDisplay: 'γ=0.9: Risk=1.80000 (9× Surge) | E[||ŵ||²]=2.30000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Capacity Stage 2 — Just Past the Interpolation Threshold Spike (γ = 1.10)',
            rewrittenFormulaLatex: 'B(1.1) = \\|w^*\\|_2^2\\!\\left(1 - \\frac{1}{1.1}\\right),\\qquad V(1.1) = \\frac{\\sigma_\\epsilon^2}{1.1 - 1.0} = 10\\sigma_\\epsilon^2',
            steps: [
              {
                id: 'd43t4-e2-s1',
                title: 'Measure Peak Interpolation Threshold Risk & Norm Explosion at p = 1.1n',
                formulaRich: 'Compute $B(1.1) = 0.50(0.1/1.1)$, $V(1.1) = 0.20/0.1$, and norm $\\|w^*\\|^2/1.1 + V(1.1)$.',
                arithmeticRich:
                  'γ=1.1: Bias = 0.04545 | Variance = 2.00000 → Peak Excess Risk = 2.04545 | Weight norm peaks at E[||ŵ||²] = 0.45455 + 2.00000 = 2.45455 (Forced noise memorization!).',
                resultId: 'd43t4-res-e2',
                resultDisplay: 'γ=1.1 (Threshold Spike): Risk=2.04545 | E[||ŵ||²]=2.45455',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Capacity Stage 3 — Overparameterized Second Descent (γ = 2.00, p = 2n)',
            rewrittenFormulaLatex: 'B(2.0) = \\frac{1}{2}\\|w^*\\|_2^2,\\qquad V(2.0) = \\frac{\\sigma_\\epsilon^2}{2.0 - 1.0},\\qquad \\mathbb{E}[\\|\\hat{w}\\|_2^2] = \\frac{\\|w^*\\|_2^2}{2} + \\sigma_\\epsilon^2',
            steps: [
              {
                id: 'd43t4-e3-s1',
                title: 'Watch Minimum-Norm Pseudoinverse Slash Variance by 90% at p = 2n',
                formulaRich: 'Evaluate $B(2.0) + V(2.0)$ and squared norm $\\mathbb{E}[\\|\\hat{w}\\|_2^2]$ at $\\gamma = 2.0$.',
                arithmeticRich:
                  'γ=2.0: Variance collapses 90% from 2.00000 down to 0.20000! | Excess Risk drops 78% from 2.04545 to 0.45000 | E[||ŵ||²] drops from 2.45455 to 0.45000.',
                resultId: 'd43t4-res-e3',
                resultDisplay: 'γ=2.0 (2nd Descent): Risk=0.45000 (−78%) | E[||ŵ||²]=0.45000',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Capacity Stage 4 — Deep Overparameterization & PAC-Bayes Norm Compression (γ = 4.00)',
            rewrittenFormulaLatex: 'V(4.0) = \\frac{\\sigma_\\epsilon^2}{3},\\qquad \\mathbb{E}[\\|\\hat{w}\\|_2^2] = \\frac{\\|w^*\\|_2^2}{4} + \\frac{\\sigma_\\epsilon^2}{3} = 0.19167',
            steps: [
              {
                id: 'd43t4-e4-s1',
                title: 'Confirm Lowest Weight Norm & Tight PAC-Bayes Generalization at p = 4n',
                formulaRich: 'Evaluate $V(4.0) = 0.20/3$, total risk $B(4)+V(4)$, and PAC-Bayes KL norm $\\mathbb{E}[\\|\\hat{w}\\|_2^2]$ at $\\gamma = 4.0$.',
                arithmeticRich:
                  'γ=4.0: Variance = 0.06667 → Excess Risk = 0.37500 + 0.06667 = 0.44167 | Weight norm E[||ŵ||²] shrinks to 0.12500 + 0.06667 = 0.19167 (92.2% smaller norm than γ=1.1 and 72.6% smaller than γ=0.5 → lowest PAC-Bayes KL complexity!).',
                resultId: 'd43t4-res-e4',
                resultDisplay: 'γ=4.0: Risk=0.44167 | E[||ŵ||²]=0.19167 (−92.2% Norm ✓)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'Starting from {{d43t4-res-init|classical γ=0.5 (Risk=0.200, ||ŵ||²=0.700)|Formula-Defined}}, crossing $p=n$ triggers the {{d43t4-res-e2|γ=1.1 interpolation spike (Risk=2.04545, ||ŵ||²=2.45455)|Formula-Defined}}, after which overparameterized minimum-norm interpolation drives {{d43t4-res-e4|the second descent (Risk=0.44167) and a 92.2% PAC-Bayes norm collapse (||ŵ||²=0.19167) at γ=4.0|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

w2, sig2 = 0.50, 0.20
for g in [0.5, 0.9, 1.1, 2.0, 4.0]:
    b = 0.0 if g < 1.0 else w2 * (1.0 - 1.0 / g)
    v = sig2 * (g / (1.0 - g)) if g < 1.0 else sig2 / (g - 1.0)
    wnorm2 = (w2 if g < 1.0 else w2 / g) + v
    print(f"gamma={g:.1f}: Risk={b+v:.5f} (Bias={b:.5f}, Var={v:.5f}) | E[||w_hat||^2]={wnorm2:.5f}")`,
      pythonExpectedOutput: `gamma=0.5: Risk=0.20000 (Bias=0.00000, Var=0.20000) | E[||w_hat||^2]=0.70000
gamma=0.9: Risk=1.80000 (Bias=0.00000, Var=1.80000) | E[||w_hat||^2]=2.30000
gamma=1.1: Risk=2.04545 (Bias=0.04545, Var=2.00000) | E[||w_hat||^2]=2.45455
gamma=2.0: Risk=0.45000 (Bias=0.25000, Var=0.20000) | E[||w_hat||^2]=0.45000
gamma=4.0: Risk=0.44167 (Bias=0.37500, Var=0.06667) | E[||w_hat||^2]=0.19167`,
      recap: [
        'At the interpolation threshold $p = n$, the model must invert tiny singular values of $X$ to fit noise, causing $\\|\\hat{w}\\|_2^2$ and test variance to explode.',
        'For $p \\gg n$, minimum-norm interpolation spreads label fitting across many orthogonal directions, shrinking $\\|\\hat{w}\\|_2^2$ and tightening the PAC-Bayes KL bound $\\sqrt{D_{KL}(Q\\parallel P)/(2n)}$.',
      ],
      traceEdges: [
        { from: 'd43t4-base', to: 'd43t4-res-init' },
        { from: 'd43t4-be', to: 'd43t4-res-init' },
        { from: 'd43t4-term-cgf', to: 'd43t4-res-e1' },
        { from: 'd43t4-res-init', to: 'd43t4-res-e1' },
        { from: 'd43t4-res-e1', to: 'd43t4-res-e2' },
        { from: 'd43t4-res-e2', to: 'd43t4-res-e3' },
        { from: 'd43t4-res-e3', to: 'd43t4-res-e4' },
        { from: 'd43t4-term-be', to: 'd43t4-res-e4' },
      ],
    },
  ],
};
