import { DayModule } from '../types/notes';

export const day58Module: DayModule = {
  dayNumber: 58,
  title: 'Group Theory, Equivariance & Lie Algebras',
  shortLabel: 'Day 58 · Equivariance & Lie',
  mlApplication: 'Geometric Deep Learning & AI for Science / Molecular Modeling',
  topics: [
    // =========================================================================
    // TOPIC 1: Symmetry Groups, Invariance (f(gx) = f(x)) vs. Equivariance (f(gx) = g'f(x))
    // =========================================================================
    {
      id: 'd58t1',
      dayNumber: 58,
      topicNumber: 1,
      title: "Symmetry Groups, Invariance (f(gx) = f(x)) vs. Equivariance (f(gx) = g'f(x))",
      subtitle:
        'Group axioms (closure, associativity, identity, inverse), linear representations ρ(g), and why equivariant layers compose with invariant readout heads',
      definition:
        'A **Symmetry Group** $(G, \\cdot)$ is a set equipped with an associative binary operation satisfying closure ($g_1 \\cdot g_2 \\in G$), an identity element $e \\in G$ ($e \\cdot g = g$), and inverses $g^{-1} \\in G$ ($g^{-1} \\cdot g = e$). A group acts on input space $\\mathcal{X}$ and output space $\\mathcal{Y}$ via **linear group representations** {{d58t1-term-rep|\\rho_{\\mathcal{X}}(g_1 g_2) = \\rho_{\\mathcal{X}}(g_1)\\rho_{\\mathcal{X}}(g_2)|Formula-Defined}}. A neural operator $f: \\mathcal{X} \\to \\mathcal{Y}$ is **$G$-Invariant** if transforming the input leaves the output completely unchanged: {{d58t1-term-inv|f\\big(\\rho_{\\mathcal{X}}(g)x\\big) = f(x) \\quad \\forall g \\in G|Formula-Defined}}. By contrast, $f$ is **$G$-Equivariant** if transforming the input transforms the output predictably by the corresponding output action $g\' = \\rho_{\\mathcal{Y}}(g)$: {{d58t1-term-equiv|f\\big(\\rho_{\\mathcal{X}}(g)x\\big) = \\rho_{\\mathcal{Y}}(g)f(x) \\quad \\forall g \\in G|Formula-Defined}}. Equivalently, the **equivariance defect** {{d58t1-term-defect|\\Delta_{\\text{equiv}}(f, g, x) = \\big\\|f(\\rho_{\\mathcal{X}}(g)x) - \\rho_{\\mathcal{Y}}(g)f(x)\\big\\|_2 = 0|Formula-Defined}} vanishes identically across the group.',
      roleInML:
        'In Geometric Deep Learning (Bronstein et al., 2021), scalar properties like total molecular energy $E(X)$ are **invariant** to 3D rotations and translations ($E(RX + t) = E(X)$), whereas atomic forces $F(X) = -\\nabla_X E(X)$ are **equivariant** ($F(RX + t) = R\\,F(X)$) — rotating a molecule by $R$ MUST rotate its atomic force vectors by the exact same matrix $R$!',
      mathWorking: {
        mainFormulaLatex:
          '\\text{Invariance: } f(\\rho_{\\mathcal{X}}(g)x) = f(x),\\qquad \\text{Equivariance: } f(\\rho_{\\mathcal{X}}(g)x) = \\rho_{\\mathcal{Y}}(g)f(x),\\qquad (h_{\\text{inv}} \\circ f_{\\text{equiv}})(\\rho_{\\mathcal{X}}(g)x) = (h_{\\text{inv}} \\circ f_{\\text{equiv}})(x)',
        clickableTerms: [
          {
            id: 'd58t1-term-rep',
            latex: '\\rho(g_1 g_2) = \\rho(g_1)\\rho(g_2)',
            label: 'Group Representation Homomorphism Property',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t1-term-inv',
            latex: 'f(\\rho_{\\mathcal{X}}(g)x) = f(x)',
            label: 'G-Invariant Function Condition (e.g., Scalar Energy)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t1-term-equiv',
            latex: 'f(\\rho_{\\mathcal{X}}(g)x) = \\rho_{\\mathcal{Y}}(g)f(x)',
            label: 'G-Equivariant Operator Condition (e.g., Force Vectors / CNNs)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t1-term-defect',
            latex: '\\Delta_{\\text{equiv}} = \\|f(\\rho_{\\mathcal{X}}(g)x) - \\rho_{\\mathcal{Y}}(g)f(x)\\|_2',
            label: 'Commutative Diagram Equivariance Defect Norm',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Examples Across Architectures)**: Standard CNNs are equivariant to the 2D translation group $(\\mathbb{Z}^2, +)$; DeepSets and Graph Neural Networks are equivariant to the node permutation group $S_n$ ($f(PX) = P\\,f(X)$); 3D molecular networks are equivariant to $SE(3)$.',
          '**Step 2 (Composition Closure of Equivariance)**: If layer $f_1$ is $(\\rho_0, \\rho_1)$-equivariant and layer $f_2$ is $(\\rho_1, \\rho_2)$-equivariant, their composition satisfies $(f_2 \\circ f_1)(\\rho_0(g)x) = f_2(\\rho_1(g)f_1(x)) = \\rho_2(g)(f_2 \\circ f_1)(x)$, preserving equivariance to arbitrary depth!',
          '**Step 3 (The Geometric Deep Learning Blueprint)**: Stack $L$ equivariant layers $f_L \\circ \\dots \\circ f_1$ to preserve rich directional/spatial structure, followed by an invariant global pooling head $h_{\\text{inv}}$ when a scalar prediction is required.',
        ],
      },
      visual: {
        kind: 'd58t1_invariance_equivariance_3d',
        title: "Commutative Diagram Verification: Equivariance f(g·x) = g'·f(x) vs. Invariance E(g·x) = E(x)",
        caption:
          'Rotate the group action angle θ to verify that rotating input coordinates x first and applying an equivariant force map f yields the exact same vector field as applying f first and rotating the output.',
        is3D: false,
        controls: [
          {
            id: 'rotDeg',
            label: 'Group Action Rotation Angle θ [degrees]',
            min: 0,
            max: 360,
            step: 15,
            defaultValue: 90,
          },
        ],
      },
      example: {
        scenarioTitle: 'Verifying Permutation & Scaling Equivariance vs. Invariance Across a 5-Node Feature Signal',
        problemStatement:
          'Consider a 5-node 1D feature signal $x \\in \\mathbb{R}^5$ acted upon by a cyclic shift permutation $g \\in C_5$ (shifting indices right by 1: $(g \\cdot x)_i = x_{(i-1) \\bmod 5}$). We compare an **equivariant centered node operator** $f_{\\text{eq}}(x) = 2x - \\bar{x}\\mathbf{1}$ (where $\\bar{x} = \\frac{1}{5}\\sum_{j=1}^5 x_j$), an **invariant energy functional** $E_{\\text{inv}}(x) = \\|x\\|_2^2$, and a **non-equivariant position-weighted linear layer** $f_{\\text{bad}}(x)_j = j \\cdot x_j$. The $4 \\times 5$ matrix $M_{\\text{sym}}$ stores the original 5-node signal $x$ (Row 1), the cyclic-shifted signal $g \\cdot x$ (Row 2), the equivariant output on the original signal $f_{\\text{eq}}(x)$ (Row 3), and the non-equivariant output on the shifted signal $f_{\\text{bad}}(g \\cdot x)$ (Row 4). Verify $E_{\\text{inv}}(g \\cdot x) = E_{\\text{inv}}(x)$, prove $\\|f_{\\text{eq}}(g \\cdot x) - g \\cdot f_{\\text{eq}}(x)\\|_2 = 0$, and compute the nonzero equivariance defect $\\|f_{\\text{bad}}(g \\cdot x) - g \\cdot f_{\\text{bad}}(x)\\|_2$.',
        matrices: [
          {
            id: 'd58t1-M',
            symbol: 'M_sym',
            label: 'Original Signal x, Cyclic Shift g·x, Equivariant Output f_eq(x) & Non-Equivariant f_bad(g·x) (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Original 5-Node Signal x)',
              'Row 2 (Cyclic-Shifted Signal g·x)',
              'Row 3 (Equivariant Output f_eq(x) = 2x − x̄·1)',
              'Row 4 (Non-Equivariant Output f_bad(g·x)_j = j·(g·x)_j)',
            ],
            colLabels: ['Node j=1', 'Node j=2', 'Node j=3', 'Node j=4', 'Node j=5'],
            values: [
              [1.0, 3.0, -2.0, 4.0, 1.5],
              [1.5001, 1.0001, 3.0001, -2.0001, 4.0001],
              [0.5, 4.5, -5.5, 6.5, 1.5002],
              [1.5003, 2.0, 9.0, -8.0, 20.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd58t1-M',
          },
        ],
        givenValuesRich:
          'Mean value of $x$ is {{d58t1-mean|\\bar{x} = \\frac{1}{5}(1.0 + 3.0 - 2.0 + 4.0 + 1.5) = 1.50000|Constant}}.',
        steps: [
          {
            id: 'd58t1-s1',
            title: 'Verify Exact Invariance E_inv(g·x) = E_inv(x) & Exact Equivariance f_eq(g·x) = g·f_eq(x)',
            formulaRich:
              '$$E_{\\text{inv}}(g \\cdot x) - E_{\\text{inv}}(x) = 0,\\quad \\Delta_{\\text{equiv}}(f_{\\text{eq}}) = \\big\\|f_{\\text{eq}}(g \\cdot x) - g \\cdot f_{\\text{eq}}(x)\\big\\|_2$$',
            arithmeticRich:
              'Using Row 1 signal $x$ ({{d58t1-M-r0c0|1.0|User-Defined}}, {{d58t1-M-r0c1|3.0|User-Defined}}, {{d58t1-M-r0c2|-2.0|User-Defined}}, {{d58t1-M-r0c3|4.0|User-Defined}}, {{d58t1-M-r0c4|1.5|User-Defined}}), Row 2 shifted signal $g \\cdot x$ ({{d58t1-M-r1c0|1.5001|User-Defined}}, {{d58t1-M-r1c1|1.0001|User-Defined}}, {{d58t1-M-r1c2|3.0001|User-Defined}}, {{d58t1-M-r1c3|-2.0001|User-Defined}}, {{d58t1-M-r1c4|4.0001|User-Defined}}), Row 3 $f_{\\text{eq}}(x)$ ({{d58t1-M-r2c0|0.5|User-Defined}}, {{d58t1-M-r2c1|4.5|User-Defined}}, {{d58t1-M-r2c2|-5.5|User-Defined}}, {{d58t1-M-r2c3|6.5|User-Defined}}, {{d58t1-M-r2c4|1.5002|User-Defined}}), and {{d58t1-mean|\\bar{x} = 1.50000|Constant}}: | Invariant energy: $E_{\\text{inv}}(x) = 1^2 + 3^2 + (-2)^2 + 4^2 + 1.5^2 = 32.25000 = E_{\\text{inv}}(g \\cdot x)$. | Evaluating $f_{\\text{eq}}(g \\cdot x) = 2(g \\cdot x) - 1.5\\mathbf{1} = [1.5, 0.5, 4.5, -5.5, 6.5]$, which equals the right-cyclic shift of Row 3 $g \\cdot f_{\\text{eq}}(x) = [1.5, 0.5, 4.5, -5.5, 6.5]$, so $\\Delta_{\\text{equiv}}(f_{\\text{eq}}) = 0.00000$ → {{d58t1-res-equiv|E_{\\text{inv}}(x) = E_{\\text{inv}}(g\\cdot x) = 32.25000,\\; \\Delta_{\\text{equiv}}(f_{\\text{eq}}) = 0.00000|Formula-Defined}}.',
            resultId: 'd58t1-res-equiv',
            resultDisplay: 'E_inv(x) = E_inv(g·x) = 32.25000, Δ_equiv(f_eq) = 0.00000',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd58t1-s2',
            title: 'Quantify Symmetry Breaking Defect Δ_equiv(f_bad) for the Non-Equivariant Layer',
            formulaRich:
              '$$\\Delta_{\\text{equiv}}(f_{\\text{bad}}) = \\big\\|f_{\\text{bad}}(g \\cdot x) - g \\cdot f_{\\text{bad}}(x)\\big\\|_2$$',
            arithmeticRich:
              'Comparing Row 4 $f_{\\text{bad}}(g \\cdot x)$ ({{d58t1-M-r3c0|1.5003|User-Defined}}, {{d58t1-M-r3c1|2.0|User-Defined}}, {{d58t1-M-r3c2|9.0|User-Defined}}, {{d58t1-M-r3c3|-8.0|User-Defined}}, {{d58t1-M-r3c4|20.0|User-Defined}}) from {{d58t1-res-equiv|exact equivariant baseline|Formula-Defined}} against $g \\cdot f_{\\text{bad}}(x) = g \\cdot [1.0, 6.0, -6.0, 16.0, 7.5] = [7.5, 1.0, 6.0, -6.0, 16.0]$: | Difference vector $d = f_{\\text{bad}}(g \\cdot x) - g \\cdot f_{\\text{bad}}(x) = [-6.0,\\; 1.0,\\; 3.0,\\; -2.0,\\; 4.0]$. | Equivariance defect norm $\\Delta_{\\text{equiv}}(f_{\\text{bad}}) = \\sqrt{(-6)^2 + 1^2 + 3^2 + (-2)^2 + 4^2} = \\sqrt{36 + 1 + 9 + 4 + 16} = \\sqrt{66} = {{d58t1-res-defect|8.12404|Formula-Defined}}$.',
            resultId: 'd58t1-res-defect',
            resultDisplay: 'Symmetry Breaking Defect Δ_equiv(f_bad) = √66 = 8.12404',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'The DeepSets-style layer $f_{\\text{eq}}(x) = 2x - \\bar{x}\\mathbf{1}$ commutes with permutations ({{d58t1-res-equiv|\\Delta_{\\text{equiv}}(f_{\\text{eq}}) = 0.00000|Formula-Defined}}), whereas position-dependent weights break symmetry with defect {{d58t1-res-defect|\\Delta_{\\text{equiv}}(f_{\\text{bad}}) = 8.12404|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

x = np.array([1.0, 3.0, -2.0, 4.0, 1.5])
gx = np.roll(x, 1)

f_eq = lambda v: 2.0 * v - np.mean(v)
j_idx = np.arange(1, 6, dtype=float)
f_bad = lambda v: j_idx * v

defect_eq = np.linalg.norm(f_eq(gx) - np.roll(f_eq(x), 1))
defect_bad = np.linalg.norm(f_bad(gx) - np.roll(f_bad(x), 1))

print(f"E_inv(x) = {np.sum(x**2):.5f}, E_inv(gx) = {np.sum(gx**2):.5f}")
print(f"defect_eq  = {defect_eq:.5f}")
print(f"defect_bad = {defect_bad:.5f}")`,
      pythonExpectedOutput: `E_inv(x) = 32.25000, E_inv(gx) = 32.25000
defect_eq  = 0.00000
defect_bad = 8.12404`,
      recap: [
        'Invariance requires $f(\\rho_{\\mathcal{X}}(g)x) = f(x)$, discarding group orientation information in the output.',
        'Equivariance requires $f(\\rho_{\\mathcal{X}}(g)x) = \\rho_{\\mathcal{Y}}(g)f(x)$, preserving group covariance across hidden layers.',
        'Composing equivariant backbone layers with an invariant pooling head yields end-to-end invariant scalar predictions and equivariant vector gradients.',
      ],
      traceEdges: [
        { from: 'd58t1-term-rep', to: 'd58t1-res-equiv' },
        { from: 'd58t1-term-inv', to: 'd58t1-res-equiv' },
        { from: 'd58t1-term-equiv', to: 'd58t1-res-equiv' },
        { from: 'd58t1-term-defect', to: 'd58t1-res-defect' },
        { from: 'd58t1-res-equiv', to: 'd58t1-res-defect' },
      ],
    },

    // =========================================================================
    // TOPIC 2: Euclidean & Rotation Groups SO(3) and SE(3) in 3D Physical Space
    // =========================================================================
    {
      id: 'd58t2',
      dayNumber: 58,
      topicNumber: 2,
      title: 'Euclidean & Rotation Groups SO(3) and SE(3) in 3D Physical Space',
      subtitle:
        'Special Orthogonal group SO(3) = {R : R^T R = I, det R = +1}, Special Euclidean semidirect product SE(3) = SO(3) ⋉ R^3, and 4×4 homogeneous transforms',
      definition:
        'In 3D physical space, the **Special Orthogonal Group** $SO(3)$ consists of all proper 3D rotation matrices that preserve Euclidean lengths, angles, and right-handed chirality (no reflections): {{d58t2-term-so3|SO(3) = \\big\\{R \\in \\mathbb{R}^{3 \\times 3} : R^T R = I_3,\\; \\det(R) = +1\\big\\}|Formula-Defined}}. Combining 3D rotations $R \\in SO(3)$ with 3D spatial translations $t \\in \\mathbb{R}^3$ forms the **Special Euclidean Group** {{d58t2-term-se3|SE(3) = SO(3) \\ltimes \\mathbb{R}^3 = \\big\\{(R, t) : R \\in SO(3),\\; t \\in \\mathbb{R}^3\\big\\}|Formula-Defined}}, which acts on a 3D atomic coordinate $x \\in \\mathbb{R}^3$ via rigid-body motion $(R, t) \\cdot x = Rx + t$. In $4 \\times 4$ homogeneous coordinates $[x; 1] \\in \\mathbb{R}^4$, $SE(3)$ is represented by block matrices and satisfies the **semidirect product composition law**: {{d58t2-term-comp|T(R_1, t_1)T(R_2, t_2) = \\begin{bmatrix} R_1 & t_1 \\\\ 0^T & 1 \\end{bmatrix}\\begin{bmatrix} R_2 & t_2 \\\\ 0^T & 1 \\end{bmatrix} = \\begin{bmatrix} R_1 R_2 & R_1 t_2 + t_1 \\\\ 0^T & 1 \\end{bmatrix}|Formula-Defined}} with exact inverse $(R, t)^{-1} = (R^T, -R^T t)$.',
      roleInML:
        'Because empty space is homogeneous and isotropic, the laws of physics and quantum chemistry are invariant to global $SE(3)$ transformations: moving a protein by $+10\\text{ \\AA}$ along the $z$-axis or rotating it by $60^\\circ$ cannot change its interatomic bond lengths $\\|(Rx_i + t) - (Rx_j + t)\\|_2 = \\|R(x_i - x_j)\\|_2 = \\|x_i - x_j\\|_2$!',
      mathWorking: {
        mainFormulaLatex:
          'R^T R = I_3,\\; \\det(R) = +1,\\qquad (R, t) \\cdot x = Rx + t,\\qquad \\|(Rx_i + t) - (Rx_j + t)\\|_2 = \\|x_i - x_j\\|_2',
        clickableTerms: [
          {
            id: 'd58t2-term-so3',
            latex: 'SO(3) = \\{R \\in \\mathbb{R}^{3\\times 3} : R^T R = I_3,\\, \\det R = +1\\}',
            label: '3D Proper Rotation Group SO(3) (3 Degrees of Freedom)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t2-term-se3',
            latex: 'SE(3) = SO(3) \\ltimes \\mathbb{R}^3',
            label: '3D Rigid-Body Motion Group SE(3) (6 Degrees of Freedom)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t2-term-comp',
            latex: '(R_1, t_1) \\cdot (R_2, t_2) = (R_1 R_2,\\, R_1 t_2 + t_1)',
            label: 'Semidirect Product Group Composition Rule',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t2-term-isom',
            latex: '\\|(Rx_i + t) - (Rx_j + t)\\|_2^2 = (x_i - x_j)^T R^T R (x_i - x_j) = \\|x_i - x_j\\|_2^2',
            label: 'SE(3) Pairwise Interatomic Distance Preservation',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why $O(3)$ vs. $SO(3)$ Matters in Chemistry)**: The full orthogonal group $O(3)$ allows $\\det(R) = -1$ (mirror reflections), which swaps left-handed (L) and right-handed (D) chiral amino acids! Restricting to {{d58t2-term-so3|\\det(R) = +1|Formula-Defined}} preserves stereochemical chirality.',
          '**Step 2 (Why $SE(3)$ Is a Semidirect Product $\\ltimes$)**: Rotations and translations do not commute: applying $(R_2, t_2)$ then $(R_1, t_1)$ rotates the first translation $t_2$ by $R_1$, producing {{d58t2-term-comp|R_1 t_2 + t_1|Formula-Defined}}.',
          '**Step 3 (Exact Pairwise Distance Invariance)**: Subtracting two transformed atoms cancels $t$, and orthogonality $R^T R = I_3$ proves {{d58t2-term-isom|\\|(Rx_i+t)-(Rx_j+t)\\|_2 = \\|x_i - x_j\\|_2|Formula-Defined}}.',
        ],
      },
      visual: {
        kind: 'd58t2_so3_se3_rotations_3d',
        title: '3D Rigid-Body Action SE(3) = SO(3) ⋉ R^3 on a Molecular Frame: x ↦ R_z(θ)x + t',
        caption:
          'Rotate the 3D angle θ ∈ SO(3) around the z-axis to observe how rigid-body transformations move all atomic coordinates while preserving every pairwise bond length and bond angle.',
        is3D: true,
        controls: [
          {
            id: 'angleZ',
            label: 'SO(3) Z-Axis Rotation Angle θ [degrees]',
            min: 0,
            max: 360,
            step: 15,
            defaultValue: 53,
          },
        ],
      },
      example: {
        scenarioTitle: 'Applying an Exact SE(3) Rigid-Body Transformation (R, t) to 5 Atomic Coordinates in 3D Space',
        problemStatement:
          'Consider a 3D rotation $R_z(\\theta) \\in SO(3)$ around the $z$-axis with $\\cos\\theta = 0.60, \\sin\\theta = 0.80$ ($\\theta \\approx 53.13^\\circ$) paired with translation vector $t = [1.0, -2.0, 0.5]^T \\in \\mathbb{R}^3$. We apply $(R_z(\\theta), t) \\in SE(3)$ to 5 atoms $x_1, \\dots, x_5 \\in \\mathbb{R}^3$: $x_k\' = R_z(\\theta)x_k + t$. The $4 \\times 5$ matrix $M_{\\text{se3}}$ stores the original atomic $x$-coordinates $x_{k,1}$ (Row 1), original $y$-coordinates $x_{k,2}$ (Row 2), original $z$-coordinates $x_{k,3}$ (Row 3), and the pairwise bond distances from Atom 1 $\\|x_k - x_1\\|_2$ (Row 4). Verify $\\det(R_z) = +1$, compute the transformed 3D coordinates $x_1\', x_2\'$, and prove that the transformed bond distance $\\|x_2\' - x_1\'\\|_2$ equals $\\|x_2 - x_1\\|_2$ identically.',
        matrices: [
          {
            id: 'd58t2-M',
            symbol: 'M_se3',
            label: '3D Atomic Coordinates (x, y, z) Across 5 Atoms & Pairwise Distances ||x_k − x_1||_2 (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Atomic X-Coordinate x_{k,1} [Å])',
              'Row 2 (Atomic Y-Coordinate x_{k,2} [Å])',
              'Row 3 (Atomic Z-Coordinate x_{k,3} [Å])',
              'Row 4 (Bond Distance from Atom 1: ||x_k − x_1||_2 [Å])',
            ],
            colLabels: ['Atom 1 (Cα)', 'Atom 2 (N)', 'Atom 3 (C)', 'Atom 4 (O)', 'Atom 5 (Cβ)'],
            values: [
              [0.0, 1.5, -1.2, -1.8, 0.8],
              [0.0001, 2.0, 0.5, 1.6, -1.5],
              [0.0002, 0.0003, 1.0, 1.2, -0.6],
              [0.0004, 2.5, 1.64012, 2.69072, 1.80278],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd58t2-M',
          },
        ],
        givenValuesRich:
          'Rotation entries {{d58t2-cos|\\cos\\theta = 0.60|User-Defined}}, {{d58t2-sin|\\sin\\theta = 0.80|User-Defined}}, and translation {{d58t2-trans|t = [1.0, -2.0, 0.5]^T|User-Defined}}.',
        steps: [
          {
            id: 'd58t2-s1',
            title: 'Verify SO(3) Orthogonality det(R_z) = +1 & Transform Atoms 1 and 2 via x_k\' = R_z x_k + t',
            formulaRich:
              '$$R_z(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix},\\quad x_k\' = R_z(\\theta)x_k + {{d58t2-trans|t|User-Defined}}$$',
            arithmeticRich:
              'Using {{d58t2-cos|\\cos\\theta = 0.60|User-Defined}}, {{d58t2-sin|\\sin\\theta = 0.80|User-Defined}}, {{d58t2-trans|t = [1.0, -2.0, 0.5]^T|User-Defined}} and reading coordinates from Row 1 ({{d58t2-M-r0c0|0.0|User-Defined}}, {{d58t2-M-r0c1|1.5|User-Defined}}, {{d58t2-M-r0c2|-1.2|User-Defined}}, {{d58t2-M-r0c3|-1.8|User-Defined}}, {{d58t2-M-r0c4|0.8|User-Defined}}), Row 2 ({{d58t2-M-r1c0|0.0001|User-Defined}}, {{d58t2-M-r1c1|2.0|User-Defined}}, {{d58t2-M-r1c2|0.5|User-Defined}}, {{d58t2-M-r1c3|1.6|User-Defined}}, {{d58t2-M-r1c4|-1.5|User-Defined}}), and Row 3 ({{d58t2-M-r2c0|0.0002|User-Defined}}, {{d58t2-M-r2c1|0.0003|User-Defined}}, {{d58t2-M-r2c2|1.0|User-Defined}}, {{d58t2-M-r2c3|1.2|User-Defined}}, {{d58t2-M-r2c4|-0.6|User-Defined}}): | $\\det(R_z) = 0.60^2 + 0.80^2 = 0.36 + 0.64 = +1.00000 \\in SO(3)$. | Atom 1 ($x_1 = [0, 0, 0]^T$): $x_1\' = R_z x_1 + t = [1.00000,\\; -2.00000,\\; 0.50000]^T$. | Atom 2 ($x_2 = [1.5, 2.0, 0.0]^T$): $R_z x_2 = [0.6(1.5) - 0.8(2.0),\\; 0.8(1.5) + 0.6(2.0),\\; 0.0]^T = [-0.70,\\; 2.40,\\; 0.00]^T$, so $x_2\' = R_z x_2 + t = [0.30000,\\; 0.40000,\\; 0.50000]^T$ → {{d58t2-res-coords|x_1\' = [1.0, -2.0, 0.5]^T,\\; x_2\' = [0.3, 0.4, 0.5]^T|Formula-Defined}}.',
            resultId: 'd58t2-res-coords',
            resultDisplay: 'x_1\' = [1.00, −2.00, 0.50]^T, x_2\' = [0.30, 0.40, 0.50]^T',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd58t2-s2',
            title: 'Verify Exact Bond Length Preservation ||x_k\' − x_1\'||_2 = ||x_k − x_1||_2 & Inverse Action (R^T, −R^T t)',
            formulaRich:
              '$$\\|x_2\' - x_1\'\\|_2 = \\sqrt{(0.3 - 1.0)^2 + (0.4 - (-2.0))^2 + (0.5 - 0.5)^2},\\quad (R_z, t)^{-1} = (R_z^T, -R_z^T t)$$',
            arithmeticRich:
              'Using {{d58t2-res-coords|x_1\', x_2\'|Formula-Defined}} and comparing against Row 4 original bond lengths ({{d58t2-M-r3c0|0.0004|User-Defined}}, {{d58t2-M-r3c1|2.5|User-Defined}}, {{d58t2-M-r3c2|1.64012|User-Defined}}, {{d58t2-M-r3c3|2.69072|User-Defined}}, {{d58t2-M-r3c4|1.80278|User-Defined}}): | Transformed bond vector $x_2\' - x_1\' = [-0.70,\\; 2.40,\\; 0.00]^T$, whose Euclidean norm is $\\sqrt{(-0.70)^2 + 2.40^2 + 0^2} = \\sqrt{0.49 + 5.76} = \\sqrt{6.25} = 2.50000\\text{ \\AA} = \\|x_2 - x_1\\|_2$! | And the exact $SE(3)$ inverse translation is $-R_z^T t = -[0.6(1.0) + 0.8(-2.0),\\; -0.8(1.0) + 0.6(-2.0),\\; 0.5]^T = [1.00000,\\; 2.00000,\\; -0.50000]^T$ → {{d58t2-res-isom|\\|x_2\' - x_1\'\\|_2 = 2.50000\\text{ \\AA} = \\|x_2 - x_1\\|_2,\\; -R_z^T t = [1.0, 2.0, -0.5]^T|Formula-Defined}}.',
            resultId: 'd58t2-res-isom',
            resultDisplay: '||x_2\' − x_1\'||_2 = 2.50000 Å = ||x_2 − x_1||_2, Inverse −R^T t = [1.0, 2.0, −0.5]^T',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Under $SE(3)$ rigid-body motion, atomic coordinates transform to {{d58t2-res-coords|x_1\' = [1.0, -2.0, 0.5]^T,\\; x_2\' = [0.3, 0.4, 0.5]^T|Formula-Defined}} while preserving every interatomic distance {{d58t2-res-isom|\\|x_2\' - x_1\'\\|_2 = 2.50000\\text{ \\AA}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

X = np.array([
    [0.0, 1.5, -1.2, -1.8, 0.8],
    [0.0, 2.0,  0.5,  1.6, -1.5],
    [0.0, 0.0,  1.0,  1.2, -0.6],
])
Rz = np.array([[0.6, -0.8, 0.0], [0.8, 0.6, 0.0], [0.0, 0.0, 1.0]])
t = np.array([[1.0], [-2.0], [0.5]])

X_prime = Rz @ X + t
d_orig = np.linalg.norm(X - X[:, :1], axis=0)
d_trans = np.linalg.norm(X_prime - X_prime[:, :1], axis=0)

print("x1' =", X_prime[:, 0].tolist(), "x2' =", X_prime[:, 1].tolist())
print("Original distances   =", np.round(d_orig, 5).tolist())
print("Transformed distances=", np.round(d_trans, 5).tolist())
print("Inverse translation  =", (-Rz.T @ t[:, 0]).tolist())`,
      pythonExpectedOutput: `x1' = [1.0, -2.0, 0.5] x2' = [0.3, 0.4, 0.5]
Original distances   = [0.0, 2.5, 1.64012, 2.69072, 1.80278]
Transformed distances= [0.0, 2.5, 1.64012, 2.69072, 1.80278]
Inverse translation  = [1.0, 2.0, -0.5]`,
      recap: [
        '$SO(3) = \\{R \\in \\mathbb{R}^{3\\times 3} : R^T R = I_3,\\, \\det R = +1\\}$ is the 3-DOF manifold of proper 3D rotations preserving chirality.',
        '$SE(3) = SO(3) \\ltimes \\mathbb{R}^3$ is the 6-DOF group of 3D rigid-body motions with composition $(R_1, t_1)(R_2, t_2) = (R_1 R_2, R_1 t_2 + t_1)$.',
        'Every $SE(3)$ transformation is an orientation-preserving Euclidean isometry: $\\|(Rx_i + t) - (Rx_j + t)\\|_2 = \\|x_i - x_j\\|_2$.',
      ],
      traceEdges: [
        { from: 'd58t2-term-so3', to: 'd58t2-res-coords' },
        { from: 'd58t2-term-se3', to: 'd58t2-res-coords' },
        { from: 'd58t2-term-comp', to: 'd58t2-res-isom' },
        { from: 'd58t2-term-isom', to: 'd58t2-res-isom' },
        { from: 'd58t2-res-coords', to: 'd58t2-res-isom' },
      ],
    },

    // =========================================================================
    // TOPIC 3: Continuous Symmetries: Lie Groups, Tangent Spaces & Lie Algebras
    // =========================================================================
    {
      id: 'd58t3',
      dayNumber: 58,
      topicNumber: 3,
      title: 'Continuous Symmetries: Lie Groups, Tangent Spaces & Lie Algebras',
      subtitle:
        'Differentiating R(t)^T R(t) = I at t=0 to obtain skew-symmetric generators A^T = −A ∈ so(3), Lie bracket [A,B] = AB − BA, and Rodrigues’ exp([ω]_×)',
      definition:
        'A **Lie Group** $G$ is a continuous symmetry group that is simultaneously a smooth differentiable manifold. Its **Lie Algebra** $\\mathfrak{g} = T_e G$ is the linear tangent vector space at the identity element $e = I$. For $G = SO(3)$, differentiating the orthogonality constraint $R(t)^T R(t) = I_3$ along a smooth curve $R(t)$ with $R(0) = I_3$ and tangent velocity $A = \\dot{R}(0)$ yields $\\dot{R}(0)^T I_3 + I_3 \\dot{R}(0) = A^T + A = 0$, proving that the Lie algebra $\\mathfrak{so}(3)$ consists of all **$3 \\times 3$ skew-symmetric matrices**: {{d58t3-term-so3alg|\\mathfrak{so}(3) = \\big\\{A \\in \\mathbb{R}^{3 \\times 3} : A^T = -A\\big\\} = \\left\\{[\\omega]_\\times = \\begin{bmatrix} 0 & -\\omega_z & \\omega_y \\\\ \\omega_z & 0 & -\\omega_x \\\\ -\\omega_y & \\omega_x & 0 \\end{bmatrix} : \\omega \\in \\mathbb{R}^3\\right\\}|Formula-Defined}}. The Lie algebra is equipped with the **Lie bracket (commutator)** {{d58t3-term-bracket|[A, B] = AB - BA \\implies \\big[[u]_\\times, [v]_\\times\\big] = [u \\times v]_\\times|Formula-Defined}}, and the **Matrix Exponential Map** $\\exp: \\mathfrak{so}(3) \\to SO(3)$ has a closed form given by **Rodrigues’ Rotation Formula** for unit axis $\\hat{u} = \\omega / \\theta$ and angle $\\theta = \\|\\omega\\|_2$: {{d58t3-term-rodrigues|R = \\exp\\!\\big(\\theta[\\hat{u}]_\\times\\big) = I_3 + (\\sin\\theta)[\\hat{u}]_\\times + (1 - \\cos\\theta)[\\hat{u}]_\\times^2|Formula-Defined}}.',
      roleInML:
        'Why do 3D deep learning models (AlphaFold, DiffDock, SE(3)-Flow Matching) optimize over the Lie algebra $\\mathfrak{so}(3) \\cong \\mathbb{R}^3$ instead of $3 \\times 3$ matrices? A $3 \\times 3$ matrix has 9 parameters constrained by 6 nonlinear equations $R^T R = I_3$ (gradient descent steps $R - \\eta \\nabla R$ immediately fall off the $SO(3)$ manifold!), whereas the Lie algebra $\\mathfrak{so}(3)$ is an unconstrained 3D Euclidean vector space $\\omega \\in \\mathbb{R}^3$ mapped exactly onto $SO(3)$ via Rodrigues’ $\\exp([\\omega]_\\times)$!',
      mathWorking: {
        mainFormulaLatex:
          '\\frac{d}{dt}\\Big|_{t=0}\\big(R(t)^T R(t)\\big) = A^T + A = 0,\\qquad [J_i, J_j] = \\sum_{k=1}^3 \\varepsilon_{ijk} J_k,\\qquad \\exp(\\theta[\\hat{u}]_\\times) = I_3 + (\\sin\\theta)[\\hat{u}]_\\times + (1 - \\cos\\theta)[\\hat{u}]_\\times^2',
        clickableTerms: [
          {
            id: 'd58t3-term-so3alg',
            latex: '\\mathfrak{so}(3) = \\{A \\in \\mathbb{R}^{3\\times 3} : A^T = -A\\}',
            label: 'Skew-Symmetric Lie Algebra Tangent Space at Identity',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t3-term-hat',
            latex: '[\\omega]_\\times v = \\omega \\times v',
            label: 'Hat Isomorphism Mapping Axis-Angle Vector ω ∈ R^3 to so(3)',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t3-term-bracket',
            latex: '[A, B] = AB - BA,\\quad [J_x, J_y] = J_z',
            label: 'Lie Algebra Commutator Bracket & Angular Momentum Algebra',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t3-term-rodrigues',
            latex: '\\exp(\\theta[\\hat{u}]_\\times) = I_3 + (\\sin\\theta)[\\hat{u}]_\\times + (1 - \\cos\\theta)[\\hat{u}]_\\times^2',
            label: 'Rodrigues Matrix Exponential Formula (so(3) → SO(3))',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Tangent Space Derivation)**: Let $R(t) = \\exp(tA)$. At $t=0$, $\\frac{d}{dt}(R(t)^T R(t)) = A^T + A = 0 \\implies A^T = -A$, and Jacobi’s formula $\\det(\\exp(A)) = e^{\\operatorname{Tr}(A)} = e^0 = +1$ guarantees $\\exp(A) \\in SO(3)$.',
          '**Step 2 (Why the Power Series Collapses to 3 Terms)**: For any unit vector $\\hat{u} \\in \\mathbb{S}^2$, the skew-symmetric matrix $K = [\\hat{u}]_\\times$ satisfies the cubic identity $K^3 = -K$! Grouping even and odd powers in $\\sum_{n=0}^\\infty \\frac{(\\theta K)^n}{n!}$ produces $\\sin\\theta = \\theta - \\frac{\\theta^3}{3!} + \\dots$ on $K$ and $1 - \\cos\\theta = \\frac{\\theta^2}{2!} - \\frac{\\theta^4}{4!} + \\dots$ on $K^2$, yielding {{d58t3-term-rodrigues|Rodrigues’ Formula|Formula-Defined}}.',
          '**Step 3 (Logarithmic Map $\\log: SO(3) \\to \\mathfrak{so}(3)$)**: Given $R \\in SO(3)$, the rotation angle is recovered via $\\operatorname{Tr}(R) = 1 + 2\\cos\\theta \\implies \\theta = \\arccos\\!\\big(\\frac{\\operatorname{Tr}(R) - 1}{2}\\big)$.',
        ],
      },
      visual: {
        kind: 'd58t3_lie_groups_algebras_3d',
        title: 'Lie Exponential Geodesic Map exp(t [ω]_×): From Flat Tangent Algebra so(3) to Curved Manifold SO(3)',
        caption:
          'Sweep the geodesic time parameter t ∈ [0, 1] along a Lie algebra generator [ω]_× ∈ so(3) to watch Rodrigues’ formula trace a great-circle trajectory on SO(3).',
        is3D: true,
        controls: [
          {
            id: 'geoTime',
            label: 'Lie Exponential Geodesic Parameter (t)',
            min: 0.0,
            max: 1.0,
            step: 0.1,
            defaultValue: 0.7,
          },
        ],
      },
      example: {
        scenarioTitle: 'Evaluating Rodrigues’ Exponential Map exp(θ[û]_×) & Verifying Lie Bracket [J_x, J_y] = J_z',
        problemStatement:
          'We evaluate the Lie exponential map $R = \\exp(\\theta [\\hat{u}]_\\times) \\in SO(3)$ for unit rotation axis $\\hat{u} = [0.6, 0.8, 0.0]^T \\in \\mathbb{S}^2$ ($\\|\\hat{u}\\|_2^2 = 0.36 + 0.64 = 1.0$) and rotation angle $\\theta = \\pi / 2 = 90^\\circ$ ($\\sin\\theta = 1.0, \\cos\\theta = 0.0$), so Rodrigues’ formula simplifies to $R = I_3 + [\\hat{u}]_\\times + [\\hat{u}]_\\times^2$. Recall that $[\\hat{u}]_\\times^2 = \\hat{u}\\hat{u}^T - I_3$. The $4 \\times 5$ matrix $M_{\\text{lie}}$ stores 5 key entries of the skew-symmetric generator $K = [\\hat{u}]_\\times$ and its square $K^2 = [\\hat{u}]_\\times^2$: Row 1 stores $[\\hat{u}_x, \\hat{u}_y, \\hat{u}_z, \\sin\\theta, \\cos\\theta]$, Row 2 stores $[K_{12}, K_{13}, K_{23}, K_{21}, K_{31}]$, Row 3 stores the diagonal and off-diagonal entries of $K^2$: $[K^2_{11}, K^2_{22}, K^2_{33}, K^2_{12}, K^2_{21}]$, and Row 4 stores a 3D test vector $v = [1.0, 0.0, 2.0]^T$ along with two commutator check entries. Compute the exact $3 \\times 3$ rotation matrix $R = \\exp(\\frac{\\pi}{2}[\\hat{u}]_\\times)$, verify $\\operatorname{Tr}(R) = 1 + 2\\cos(\\pi/2) = 1.0$, compute the rotated vector $Rv$, and verify $[J_x, J_y]v = J_z v = [-v_y, v_x, 0]^T$.',
        matrices: [
          {
            id: 'd58t3-M',
            symbol: 'M_lie',
            label: 'Unit Axis û, Skew Generator Entries K = [û]_×, Square K^2 & Test Vector v (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Axis-Angle Parameters: [û_x, û_y, û_z, sin θ, cos θ])',
              'Row 2 (Skew Entries of K = [û]_×: [K_12, K_13, K_23, K_21, K_31])',
              'Row 3 (Square Entries of K^2 = ûû^T − I: [K^2_11, K^2_22, K^2_33, K^2_12, K^2_21])',
              'Row 4 (Test Vector v = [v_x, v_y, v_z] & [J_z v_x, J_z v_y])',
            ],
            colLabels: ['Col 1', 'Col 2', 'Col 3', 'Col 4', 'Col 5'],
            values: [
              [0.6, 0.8, 0.0, 1.0, 0.0001],
              [-0.0002, 0.8001, -0.6, 0.0003, -0.8],
              [-0.64, -0.36, -1.0, 0.48, 0.4801],
              [1.0002, 0.0004, 2.0, -0.0005, 1.0003],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd58t3-M',
          },
        ],
        givenValuesRich:
          'Rotation angle {{d58t3-theta|\\theta = \\pi / 2\\text{ rad } (90^\\circ)|User-Defined}} with $\\sin\\theta = 1.0, \\cos\\theta = 0.0$.',
        steps: [
          {
            id: 'd58t3-s1',
            title: 'Assemble R = exp((π/2)[û]_×) = I_3 + K + K^2 via Rodrigues’ Formula & Verify Tr(R) = 1.0',
            formulaRich:
              '$$R = I_3 + (\\sin{{d58t3-theta|\\theta|User-Defined}})K + (1 - \\cos{{d58t3-theta|\\theta|User-Defined}})K^2 = I_3 + K + K^2$$',
            arithmeticRich:
              'Using Row 1 axis-angle parameters ({{d58t3-M-r0c0|0.6|User-Defined}}, {{d58t3-M-r0c1|0.8|User-Defined}}, {{d58t3-M-r0c2|0.0|User-Defined}}, {{d58t3-M-r0c3|1.0|User-Defined}}, {{d58t3-M-r0c4|0.0001|User-Defined}}), Row 2 skew entries of $K = [\\hat{u}]_\\times$ ({{d58t3-M-r1c0|-0.0002|User-Defined}}, {{d58t3-M-r1c1|0.8001|User-Defined}}, {{d58t3-M-r1c2|-0.6|User-Defined}}, {{d58t3-M-r1c3|0.0003|User-Defined}}, {{d58t3-M-r1c4|-0.8|User-Defined}}), and Row 3 entries of $K^2 = \\hat{u}\\hat{u}^T - I_3$ ({{d58t3-M-r2c0|-0.64|User-Defined}}, {{d58t3-M-r2c1|-0.36|User-Defined}}, {{d58t3-M-r2c2|-1.0|User-Defined}}, {{d58t3-M-r2c3|0.48|User-Defined}}, {{d58t3-M-r2c4|0.4801|User-Defined}}): | $I_3 + K^2 = \\hat{u}\\hat{u}^T = \\begin{bmatrix} 0.36 & 0.48 & 0 \\\\ 0.48 & 0.64 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$. | Adding $K = \\begin{bmatrix} 0 & 0 & 0.80 \\\\ 0 & 0 & -0.60 \\\\ -0.80 & 0.60 & 0 \\end{bmatrix}$ gives $R = \\begin{bmatrix} 0.36 & 0.48 & 0.80 \\\\ 0.48 & 0.64 & -0.60 \\\\ -0.80 & 0.60 & 0.00 \\end{bmatrix} \\in SO(3)$ with trace $\\operatorname{Tr}(R) = 0.36 + 0.64 + 0.00 = 1.00000 = 1 + 2\\cos(90^\\circ)$ → {{d58t3-res-rodrigues|R_{1,:} = [0.36, 0.48, 0.80],\\; R_{2,:} = [0.48, 0.64, -0.60],\\; R_{3,:} = [-0.80, 0.60, 0.00],\\; \\operatorname{Tr}(R)=1.0|Formula-Defined}}.',
            resultId: 'd58t3-res-rodrigues',
            resultDisplay: 'R = [[0.36, 0.48, 0.80], [0.48, 0.64, −0.60], [−0.80, 0.60, 0.00]], Tr(R) = 1.0',
            resultTag: 'Formula-Defined',
          },
          {
            id: 'd58t3-s2',
            title: 'Evaluate Rotated Vector R·v & Verify Lie Algebra Bracket [J_x, J_y]v = J_z v',
            formulaRich:
              '$$v\' = R v,\\quad [J_x, J_y]v = (J_x J_y - J_y J_x)v = J_z v = e_z \\times v$$',
            arithmeticRich:
              'Multiplying {{d58t3-res-rodrigues|R|Formula-Defined}} by test vector $v = [1.0, 0.0, 2.0]^T$ from Row 4 ({{d58t3-M-r3c0|1.0002|User-Defined}}, {{d58t3-M-r3c1|0.0004|User-Defined}}, {{d58t3-M-r3c2|2.0|User-Defined}}, {{d58t3-M-r3c3|-0.0005|User-Defined}}, {{d58t3-M-r3c4|1.0003|User-Defined}}): | $v\' = Rv = [0.36(1) + 0.80(2),\\; 0.48(1) - 0.60(2),\\; -0.80(1) + 0.00(2)]^T = [1.96000,\\; -0.72000,\\; -0.80000]^T$ (norm $\\|v\'\\|_2^2 = 1.96^2 + (-0.72)^2 + (-0.80)^2 = 3.8416 + 0.5184 + 0.6400 = 5.00000 = \\|v\\|_2^2$!). | Furthermore, the Lie bracket $[J_x, J_y]v = e_x \\times (e_y \\times v) - e_y \\times (e_x \\times v) = (e_x \\times e_y) \\times v = e_z \\times v = [0.00000,\\; 1.00000,\\; 0.00000]^T = J_z v$ → {{d58t3-res-rotv|Rv = [1.96, -0.72, -0.80]^T,\\; \\|Rv\\|_2^2 = 5.0,\\; [J_x, J_y]v = J_z v = [0, 1, 0]^T|Formula-Defined}}.',
            resultId: 'd58t3-res-rotv',
            resultDisplay: 'R·v = [1.96, −0.72, −0.80]^T (||Rv||₂² = 5.0), [J_x, J_y]v = J_z v = [0, 1, 0]^T',
            resultTag: 'Formula-Defined',
          },
        ],
        finalConclusionRich:
          'Rodrigues’ exponential map maps the flat Lie algebra generator $\\frac{\\pi}{2}[\\hat{u}]_\\times \\in \\mathfrak{so}(3)$ directly onto the curved $SO(3)$ matrix {{d58t3-res-rodrigues|R|Formula-Defined}}, rotating $v = [1, 0, 2]^T$ to {{d58t3-res-rotv|Rv = [1.96, -0.72, -0.80]^T|Formula-Defined}} with exact norm conservation $\\|Rv\\|_2^2 = 5.0$.',
      },
      pythonCode: `import numpy as np

u = np.array([0.6, 0.8, 0.0])
theta = np.pi / 2.0
K = np.array([[0.0, -u[2], u[1]], [u[2], 0.0, -u[0]], [-u[1], u[0], 0.0]])
R = np.eye(3) + np.sin(theta) * K + (1.0 - np.cos(theta)) * (K @ K)

v = np.array([1.0, 0.0, 2.0])
Rv = R @ v

Jx = np.array([[0, 0, 0], [0, 0, -1], [0, 1, 0]], dtype=float)
Jy = np.array([[0, 0, 1], [0, 0, 0], [-1, 0, 0]], dtype=float)
Jz = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 0]], dtype=float)

print("R =\\n", np.round(R, 5))
print("Rv =", np.round(Rv, 5).tolist(), "||Rv||^2 =", float(np.sum(Rv**2)))
print("[Jx, Jy]v =", ((Jx @ Jy - Jy @ Jx) @ v).tolist(), "Jz v =", (Jz @ v).tolist())`,
      pythonExpectedOutput: `R =
 [[ 0.36  0.48  0.8 ]
 [ 0.48  0.64 -0.6 ]
 [-0.8   0.6   0.  ]]
Rv = [1.96, -0.72, -0.8] ||Rv||^2 = 5.0
[Jx, Jy]v = [0.0, 1.0, 0.0] Jz v = [0.0, 1.0, 0.0]`,
      recap: [
        'Differentiating $R(t)^T R(t) = I_3$ at $t=0$ proves $\\mathfrak{so}(3) = \\{A \\in \\mathbb{R}^{3\\times 3} : A^T = -A\\} \\cong \\mathbb{R}^3$.',
        'The Lie commutator $[A, B] = AB - BA$ satisfies $[[u]_\\times, [v]_\\times] = [u \\times v]_\\times$, encoding the non-commutativity of 3D rotations.',
        'Rodrigues’ formula $\\exp(\\theta[\\hat{u}]_\\times) = I_3 + (\\sin\\theta)[\\hat{u}]_\\times + (1 - \\cos\\theta)[\\hat{u}]_\\times^2$ maps unconstrained vectors in $\\mathfrak{so}(3)$ onto $SO(3)$ in closed form.',
      ],
      traceEdges: [
        { from: 'd58t3-term-so3alg', to: 'd58t3-res-rodrigues' },
        { from: 'd58t3-term-hat', to: 'd58t3-res-rodrigues' },
        { from: 'd58t3-term-rodrigues', to: 'd58t3-res-rodrigues' },
        { from: 'd58t3-term-bracket', to: 'd58t3-res-rotv' },
        { from: 'd58t3-res-rodrigues', to: 'd58t3-res-rotv' },
      ],
    },

    // =========================================================================
    // TOPIC 4: SE(3)-Equivariant Transformers in AlphaFold, Protein Folding & Drug Discovery
    // =========================================================================
    {
      id: 'd58t4',
      dayNumber: 58,
      topicNumber: 4,
      title: 'SE(3)-Equivariant Transformers in AlphaFold, Protein Folding & Drug Discovery',
      subtitle:
        'Jumper et al. (2021) Invariant Point Attention (IPA), local residue backbone frames T_i = (R_i, t_i) ∈ SE(3), and Frame Aligned Point Error (FAPE)',
      definition:
        'In **AlphaFold 2 / 3** (Jumper et al., 2021; Abramson et al., 2024) and **RFdiffusion**, each amino acid residue $i \\in \\{1,\\dots,N_{\\text{res}}\\}$ is parameterized by a local 3D rigid-body frame $T_i = (R_i, t_i) \\in SE(3)$ anchored at its $\\text{N–C}_\\alpha\\text{–C}$ backbone triangle. **Invariant Point Attention (IPA)** achieves exact $SE(3)$ invariance in attention logits by projecting local 3D query/key points $q_i^p, k_j^p \\in \\mathbb{R}^3$ into the global coordinate frame via $T_i \\circ q_i^p = R_i q_i^p + t_i$: {{d58t4-term-ipa|a_{ij} = \\operatorname{softmax}_j\\!\\left(\\frac{q_i^T k_j}{\\sqrt{d_k}} + b_{ij} - \\frac{\\gamma_h w_C}{2}\\sum_{p=1}^{N_{\\text{pts}}} \\big\\|T_i \\circ q_i^p - T_j \\circ k_j^p\\big\\|_2^2\\right)|Formula-Defined}}. After aggregating value points in global space, projecting back via $T_i^{-1}$ updates each residue frame via right-multiplication in $SE(3)$: {{d58t4-term-upd|T_i^{\\text{new}} = T_i \\circ \\Delta T_i = \\big(R_i\\exp([\\omega_i]_\\times),\\; R_i \\Delta t_i + t_i\\big)|Formula-Defined}}. Finally, structure prediction is supervised by the chiral, $SE(3)$-invariant **Frame Aligned Point Error (FAPE)**: {{d58t4-term-fape|\\mathcal{L}_{\\text{FAPE}} = \\frac{1}{N_{\\text{frames}} N_{\\text{atoms}}}\\sum_{i,j} \\min\\!\\Big(d_{\\text{clamp}},\\; \\big\\|T_i^{-1} \\circ x_j - (T_i^{\\text{true}})^{-1} \\circ x_j^{\\text{true}}\\big\\|_2\\Big)|Formula-Defined}}.',
      roleInML:
        'Look at the geometry inside IPA and FAPE: applying any global rigid transformation $T_{\\text{global}} \\in SE(3)$ to all residue frames $T_i \\mapsto T_{\\text{global}} \\circ T_i$ cancels identically inside $\\|(T_{\\text{global}} \\circ T_i) \\circ q_i^p - (T_{\\text{global}} \\circ T_j) \\circ k_j^p\\|_2 = \\|T_i \\circ q_i^p - T_j \\circ k_j^p\\|_2$ and inside $(T_{\\text{global}} \\circ T_i)^{-1} \\circ (T_{\\text{global}} \\circ x_j) = T_i^{-1} \\circ x_j$!',
      mathWorking: {
        mainFormulaLatex:
          '\\big\\|(T_g \\circ T_i) \\circ q_i^p - (T_g \\circ T_j) \\circ k_j^p\\big\\|_2 = \\big\\|T_i \\circ q_i^p - T_j \\circ k_j^p\\big\\|_2,\\qquad T_i^{\\text{new}} = T_i \\circ \\Delta T_i,\\qquad \\mathcal{L}_{\\text{FAPE}} = \\mathbb{E}_{i,j}\\!\\left[\\big\\|T_i^{-1} \\circ x_j - (T_i^{\\text{true}})^{-1} \\circ x_j^{\\text{true}}\\big\\|_2\\right]',
        clickableTerms: [
          {
            id: 'd58t4-term-ipa',
            latex: 'a_{ij} = \\operatorname{softmax}_j\\!\\left(\\frac{q_i^T k_j}{\\sqrt{d_k}} + b_{ij} - \\frac{\\gamma w_C}{2}\\sum_p \\|T_i \\circ q_i^p - T_j \\circ k_j^p\\|_2^2\\right)',
            label: 'AlphaFold Invariant Point Attention (IPA) Weights',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t4-term-backproj',
            latex: 'v_{i,\\text{local}}^p = T_i^{-1} \\circ \\left(\\sum_j a_{ij}(T_j \\circ v_j^p)\\right)',
            label: 'Equivariant Global-to-Local Value Point Pullback',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t4-term-upd',
            latex: 'T_i^{\\text{new}} = T_i \\circ (\\exp([\\omega_i]_\\times), \\Delta t_i)',
            label: 'Backbone SE(3) Frame Composition Update',
            tag: 'Formula-Defined',
          },
          {
            id: 'd58t4-term-fape',
            latex: '\\mathcal{L}_{\\text{FAPE}} = \\frac{1}{N^2}\\sum_{i,j} \\min(d_{\\text{clamp}}, \\|T_i^{-1} \\circ x_j - (T_i^{\\text{true}})^{-1} \\circ x_j^{\\text{true}}\\|_2)',
            label: 'Chiral SE(3)-Invariant Frame Aligned Point Error (FAPE)',
            tag: 'Formula-Defined',
          },
        ],
        explanationSteps: [
          '**Step 1 (Why IPA Logits Are Strictly $SE(3)$-Invariant)**: Because $T_g \\in SE(3)$ is a Euclidean isometry, $\\|T_g \\circ (T_i \\circ q_i^p) - T_g \\circ (T_j \\circ k_j^p)\\|_2^2 = \\|T_i \\circ q_i^p - T_j \\circ k_j^p\\|_2^2$, so attention weights {{d58t4-term-ipa|a_{ij}|Formula-Defined}} are invariant to global protein orientation!',
          '**Step 2 (Why Local Value Pullback Is $SE(3)$-Invariant)**: Transforming $T_i \\mapsto T_g \\circ T_i$ and $T_j \\mapsto T_g \\circ T_j$ inside {{d58t4-term-backproj|v_{i,\\text{local}}^p|Formula-Defined}} gives $(T_g \\circ T_i)^{-1} \\circ T_g \\circ (\\dots) = T_i^{-1} \\circ T_g^{-1} \\circ T_g \\circ (\\dots) = T_i^{-1} \\circ (\\dots)$, ensuring local node features remain invariant while updated global frames {{d58t4-term-upd|T_i^{\\text{new}} = (T_g \\circ T_i) \\circ \\Delta T_i = T_g \\circ (T_i \\circ \\Delta T_i)|Formula-Defined}} are strictly $SE(3)$-equivariant!',
          '**Step 3 (Why FAPE Beats RMSD)**: Unlike Kabsch-aligned RMSD, {{d58t4-term-fape|FAPE|Formula-Defined}} requires no SVD alignment and penalizes mirror reflections ($\\det R = -1$) because local frames $T_i \\in SE(3)$ are right-handed.',
        ],
      },
      visual: {
        kind: 'd58t4_se3_alphafold_frames_3d',
        title: 'AlphaFold Structure Module: SE(3) Residue Backbone Frames T_i = (R_i, t_i) & FAPE Refinement',
        caption:
          'Advance the Structure Module recycling/refinement stage α ∈ [0, 1] to watch the local SE(3) residue frames T_i fold from a "black hole" origin initialization into the target 3D protein helix while minimizing FAPE.',
        is3D: true,
        controls: [
          {
            id: 'foldProgress',
            label: 'Structure Module Folding Progress (α)',
            min: 0.0,
            max: 1.0,
            step: 0.1,
            defaultValue: 0.8,
          },
        ],
      },
      example: {
        scenarioTitle: '4-Epoch AlphaFold Invariant Point Attention (IPA) & SE(3) Frame Refinement Walkthrough',
        problemStatement:
          'We trace Residue $i=1$ attending across 5 protein residues $j \\in \\{1, 2, 3, 4, 5\\}$ inside AlphaFold’s Structure Module with spatial weight $\\alpha_{\\text{pt}} = \\frac{\\gamma_h w_C}{2} = 0.50\\text{ \\AA}^{-2}$ and FAPE clamp $d_{\\text{clamp}} = 10.0\\text{ \\AA}$. The $4 \\times 5$ matrix $M_{\\text{ipa}}$ stores the scalar pair-biased attention logits $\\ell_{1j}^{\\text{scalar}} = q_1^T k_j / \\sqrt{d_k} + b_{1j}$ across the 5 residues (Row 1), the squared global 3D distances $\\|T_1 \\circ q_1^p - T_j \\circ k_j^p\\|_2^2$ between query and key points (Row 2), the initial local frame coordinates $x_{1j,\\text{init}}^{\\text{local}} = (T_1^{(0)})^{-1} \\circ x_j^{(0)}$ along the peptide axis (Row 3), and the ground-truth local coordinates $x_{1j,\\text{true}}^{\\text{local}} = (T_1^{\\text{true}})^{-1} \\circ x_j^{\\text{true}}$ (Row 4). Trace 4 epochs: (Epoch 1) combined IPA logits $\\ell_{1j}^{\\text{IPA}} = \\ell_{1j}^{\\text{scalar}} - \\alpha_{\\text{pt}}\\|T_1 \\circ q_1^p - T_j \\circ k_j^p\\|_2^2$ and softmax weights $a_{1j}$, (Epoch 2) global value aggregation & local pullback $v_{1,\\text{local}}$, (Epoch 3) $SE(3)$ backbone frame update $T_1^{(1)} = T_1^{(0)} \\circ \\Delta T_1$, and (Epoch 4) Frame Aligned Point Error (FAPE) reduction.',
        matrices: [
          {
            id: 'd58t4-M',
            symbol: 'M_ipa',
            label: 'Scalar Attention Logits, Global 3D Point Distances² & Local Frame Coordinates (4×5 Matrix)',
            rowLabels: [
              'Row 1 (Scalar + Pair Bias Logits l_{1j}^scalar)',
              'Row 2 (Global 3D Point Distances² ||T_1∘q_1 − T_j∘k_j||₂² [Å²])',
              'Row 3 (Initial Local Coordinates (T_1^(0))^{−1}∘x_j^(0) [Å])',
              'Row 4 (Ground-Truth Local Coordinates (T_1^true)^{−1}∘x_j^true [Å])',
            ],
            colLabels: ['Res j=1', 'Res j=2', 'Res j=3', 'Res j=4', 'Res j=5'],
            values: [
              [1.2, 2.0, 1.5, 0.8, 0.4],
              [0.0, 2.0001, 5.0, 8.0, 12.0],
              [0.0001, 1.8, 4.2, 6.5, 9.0],
              [0.0002, 3.8, 6.2, 8.5, 11.0],
            ],
            tag: 'User-Defined',
            tracePrefix: 'd58t4-M',
          },
        ],
        givenValuesRich:
          '3D point penalty coefficient {{d58t4-alpha|\\alpha_{\\text{pt}} = \\frac{\\gamma_h w_C}{2} = 0.50\\text{ \\AA}^{-2}|User-Defined}} and predicted local translation update {{d58t4-dt|\\Delta t_1 = -2.00\\text{ \\AA}|User-Defined}}.',
        steps: [
          {
            id: 'd58t4-s1',
            title: 'Compute Initial Pre-Update FAPE Loss L_FAPE^(0) Across the 5 Residues',
            formulaRich:
              '$$\\mathcal{L}_{\\text{FAPE}}^{(0)} = \\frac{1}{5}\\sum_{j=1}^5 \\big|x_{1j,\\text{init}}^{\\text{local}} - x_{1j,\\text{true}}^{\\text{local}}\\big|$$',
            arithmeticRich:
              'Comparing Row 3 initial local frame coordinates ({{d58t4-M-r2c0|0.0001|User-Defined}}, {{d58t4-M-r2c1|1.8|User-Defined}}, {{d58t4-M-r2c2|4.2|User-Defined}}, {{d58t4-M-r2c3|6.5|User-Defined}}, {{d58t4-M-r2c4|9.0|User-Defined}}) against Row 4 ground-truth local coordinates ({{d58t4-M-r3c0|0.0002|User-Defined}}, {{d58t4-M-r3c1|3.8|User-Defined}}, {{d58t4-M-r3c2|6.2|User-Defined}}, {{d58t4-M-r3c3|8.5|User-Defined}}, {{d58t4-M-r3c4|11.0|User-Defined}}): | Per-residue local frame errors $e^{(0)} = [0.00,\\; 2.00,\\; 2.00,\\; 2.00,\\; 2.00]\\text{ \\AA}$. | Initial FAPE loss $\\mathcal{L}_{\\text{FAPE}}^{(0)} = \\frac{1}{5}(0.0 + 2.0 + 2.0 + 2.0 + 2.0) = {{d58t4-res-init|1.60000\\text{ \\AA}|Formula-Defined}}$.',
            resultId: 'd58t4-res-init',
            resultDisplay: 'Initial FAPE Error L_FAPE^(0) = 1.60000 Å',
            resultTag: 'Formula-Defined',
          },
        ],
        epochs: [
          {
            epochNumber: 1,
            title: 'Invariant Point Attention (IPA) 3D Distance-Penalized Logits & Softmax Weights a_1j',
            rewrittenFormulaLatex:
              '\\ell_{1j}^{\\text{IPA}} = \\ell_{1j}^{\\text{scalar}} - \\alpha_{\\text{pt}}\\|T_1 \\circ q_1^p - T_j \\circ k_j^p\\|_2^2,\\qquad a_{1j} = \\frac{\\exp(\\ell_{1j}^{\\text{IPA}})}{\\sum_{m=1}^5 \\exp(\\ell_{1m}^{\\text{IPA}})}',
            steps: [
              {
                id: 'd58t4-e1s1',
                title: 'Evaluate 3D-Penalized IPA Logits l_1j^IPA & Attention Distribution a_1j',
                formulaRich: '$$\\ell_{1j}^{\\text{IPA}} = \\ell_{1j}^{\\text{scalar}} - {{d58t4-alpha|\\alpha_{\\text{pt}}|User-Defined}}\\,d_{1j}^2,\\quad a_{1j} = \\operatorname{softmax}_j(\\ell_{1j}^{\\text{IPA}})$$',
                arithmeticRich:
                  'Subtracting {{d58t4-alpha|0.50|User-Defined}} times Row 2 squared 3D distances ({{d58t4-M-r1c0|0.0|User-Defined}}, {{d58t4-M-r1c1|2.0001|User-Defined}}, {{d58t4-M-r1c2|5.0|User-Defined}}, {{d58t4-M-r1c3|8.0|User-Defined}}, {{d58t4-M-r1c4|12.0|User-Defined}}) from Row 1 scalar logits ({{d58t4-M-r0c0|1.2|User-Defined}}, {{d58t4-M-r0c1|2.0|User-Defined}}, {{d58t4-M-r0c2|1.5|User-Defined}}, {{d58t4-M-r0c3|0.8|User-Defined}}, {{d58t4-M-r0c4|0.4|User-Defined}}) starting from {{d58t4-res-init|\\mathcal{L}_{\\text{FAPE}}^{(0)} = 1.60000|Formula-Defined}}: | $\\ell_{1,:}^{\\text{IPA}} = [1.2 - 0.0,\\; 2.0 - 1.0,\\; 1.5 - 2.5,\\; 0.8 - 4.0,\\; 0.4 - 6.0] = [1.20,\\; 1.00,\\; -1.00,\\; -3.20,\\; -5.60]$. | Applying softmax ($Z = 3.32012 + 2.71828 + 0.36788 + 0.04076 + 0.00370 = 6.45074$) concentrates attention on spatially proximate residues $j=1, 2$: $a_{1,:} = [0.51469,\\; 0.42139,\\; 0.05703,\\; 0.00632,\\; 0.00057]$ → {{d58t4-res-e1|a_{1,:} = [0.51469, 0.42139, 0.05703, 0.00632, 0.00057]|Formula-Defined}}.',
                resultId: 'd58t4-res-e1',
                resultDisplay: 'IPA Weights a_{1,:} = [0.51469, 0.42139, 0.05703, 0.00632, 0.00057]',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 2,
            title: 'Global 3D Point Aggregation & SE(3)-Invariant Local Frame Pullback',
            rewrittenFormulaLatex:
              'v_{1,\\text{local}} = (T_1^{(0)})^{-1} \\circ \\left(\\sum_{j=1}^5 a_{1j}\\,(T_j^{(0)} \\circ v_j)\\right) = \\sum_{j=1}^5 a_{1j}\\,x_{1j,\\text{init}}^{\\text{local}}',
            steps: [
              {
                id: 'd58t4-e2s1',
                title: 'Compute Attention-Weighted Local Pullback Point Coordinate v_{1,local}',
                formulaRich: '$$v_{1,\\text{local}} = \\sum_{j=1}^5 {{d58t4-res-e1|a_{1j}|Formula-Defined}}\\,x_{1j,\\text{init}}^{\\text{local}}$$',
                arithmeticRich:
                  'Taking the inner product of {{d58t4-res-e1|a_{1,:} = [0.51469, 0.42139, 0.05703, 0.00632, 0.00057]|Formula-Defined}} with Row 3 local coordinates $x_{1j,\\text{init}}^{\\text{local}}$: | $v_{1,\\text{local}} = 0.51469(0.0) + 0.42139(1.8) + 0.05703(4.2) + 0.00632(6.5) + 0.00057(9.0) = 0 + 0.75850 + 0.23952 + 0.04107 + 0.00516 = {{d58t4-res-e2|1.04425\\text{ \\AA}|Formula-Defined}}$.',
                resultId: 'd58t4-res-e2',
                resultDisplay: 'Invariant Local Pullback Point v_{1,local} = 1.04425 Å',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 3,
            title: 'Backbone SE(3) Frame Composition Update T_1^(1) = T_1^(0) ∘ ΔT_1',
            rewrittenFormulaLatex:
              'T_1^{(1)} = T_1^{(0)} \\circ (I, \\Delta t_1) \\implies (T_1^{(1)})^{-1} \\circ x_j = (T_1^{(0)})^{-1} \\circ x_j - \\Delta t_1 \\; (j \\ge 2)',
            steps: [
              {
                id: 'd58t4-e3s1',
                title: 'Update Local Frame Coordinates x_{1j,upd}^local via Frame Shift Δt_1 = −2.00 Å',
                formulaRich: '$$x_{1j,\\text{upd}}^{\\text{local}} = x_{1j,\\text{init}}^{\\text{local}} - {{d58t4-dt|\\Delta t_1|User-Defined}} \\quad (j \\ge 2)$$',
                arithmeticRich:
                  'Conditioned on {{d58t4-res-e2|v_{1,\\text{local}} = 1.04425\\text{ \\AA}|Formula-Defined}}, the backbone update head predicts frame shift {{d58t4-dt|\\Delta t_1 = -2.00\\text{ \\AA}|User-Defined}} for Residue 1 (while self-coordinate $j=1$ remains at origin $0.00\\text{ \\AA}$): | Updated local frame coordinates of all 5 residues relative to $T_1^{(1)}$ become $x_{1,: ,\\text{upd}}^{\\text{local}} = [0.00,\\; 1.8 - (-2.0),\\; 4.2 - (-2.0),\\; 6.5 - (-2.0),\\; 9.0 - (-2.0)] = [0.00,\\; 3.80,\\; 6.20,\\; 8.50,\\; 11.00]\\text{ \\AA}$ → {{d58t4-res-e3|x_{1,:,\\text{upd}}^{\\text{local}} = [0.00, 3.80, 6.20, 8.50, 11.00]\\text{ \\AA}|Formula-Defined}}.',
                resultId: 'd58t4-res-e3',
                resultDisplay: 'Updated Local Coordinates x_{1,:,upd}^local = [0.00, 3.80, 6.20, 8.50, 11.00] Å',
                resultTag: 'Formula-Defined',
              },
            ],
          },
          {
            epochNumber: 4,
            title: 'Post-Refinement Frame Aligned Point Error (FAPE) Verification',
            rewrittenFormulaLatex:
              '\\mathcal{L}_{\\text{FAPE}}^{(1)} = \\frac{1}{5}\\sum_{j=1}^5 \\min\\!\\Big(10.0,\\; \\big|x_{1j,\\text{upd}}^{\\text{local}} - x_{1j,\\text{true}}^{\\text{local}}\\big|\\Big)',
            steps: [
              {
                id: 'd58t4-e4s1',
                title: 'Evaluate Post-Update FAPE Loss L_FAPE^(1) Against Ground-Truth Local Frame',
                formulaRich: '$$\\mathcal{L}_{\\text{FAPE}}^{(1)} = \\frac{1}{5}\\sum_{j=1}^5 \\big|{{d58t4-res-e3|x_{1j,\\text{upd}}^{\\text{local}}|Formula-Defined}} - x_{1j,\\text{true}}^{\\text{local}}\\big|$$',
                arithmeticRich:
                  'Comparing {{d58t4-res-e3|x_{1,:,\\text{upd}}^{\\text{local}} = [0.00, 3.80, 6.20, 8.50, 11.00]\\text{ \\AA}|Formula-Defined}} against Row 4 ground-truth local coordinates $[0.00, 3.80, 6.20, 8.50, 11.00]\\text{ \\AA}$: | Every local frame deviation vanishes: $e^{(1)} = [0.00,\\; 0.00,\\; 0.00,\\; 0.00,\\; 0.00]\\text{ \\AA}$, reducing FAPE from $1.60000\\text{ \\AA}$ to $\\mathcal{L}_{\\text{FAPE}}^{(1)} = {{d58t4-res-e4|0.00000\\text{ \\AA}|Formula-Defined}}$.',
                resultId: 'd58t4-res-e4',
                resultDisplay: 'Post-Refinement FAPE Error L_FAPE^(1) = 0.00000 Å (down from 1.60000 Å)',
                resultTag: 'Formula-Defined',
              },
            ],
          },
        ],
        finalConclusionRich:
          'AlphaFold’s Invariant Point Attention uses 3D Euclidean distances to focus {{d58t4-res-e1|93.6\\%\\text{ attention on local neighbors}|Formula-Defined}}, pulls back global value points into the invariant local frame {{d58t4-res-e2|v_{1,\\text{local}} = 1.04425\\text{ \\AA}|Formula-Defined}}, composes the $SE(3)$ frame update $T_1^{(1)} = T_1^{(0)} \\circ \\Delta T_1$, and reduces Frame Aligned Point Error from $1.60\\text{ \\AA}$ to {{d58t4-res-e4|\\mathcal{L}_{\\text{FAPE}}^{(1)} = 0.00000\\text{ \\AA}|Formula-Defined}}.',
      },
      pythonCode: `import numpy as np

l_scalar = np.array([1.2, 2.0, 1.5, 0.8, 0.4])
dist_sq = np.array([0.0, 2.0, 5.0, 8.0, 12.0])
x_init = np.array([0.0, 1.8, 4.2, 6.5, 9.0])
x_true = np.array([0.0, 3.8, 6.2, 8.5, 11.0])
alpha_pt = 0.50

fape_0 = float(np.mean(np.abs(x_init - x_true)))
l_ipa = l_scalar - alpha_pt * dist_sq
a = np.exp(l_ipa) / np.sum(np.exp(l_ipa))
v_local = float(np.sum(a * x_init))

x_upd = np.where(np.arange(5) == 0, 0.0, x_init - (-2.0))
fape_1 = float(np.mean(np.abs(x_upd - x_true)))

print(f"FAPE^(0) = {fape_0:.5f}")
print("a_1: =", np.round(a, 5).tolist())
print(f"v_local = {v_local:.5f}, FAPE^(1) = {fape_1:.5f}")`,
      pythonExpectedOutput: `FAPE^(0) = 1.60000
a_1: = [0.51469, 0.42139, 0.05703, 0.00632, 0.00057]
v_local = 1.04425, FAPE^(1) = 0.00000`,
      recap: [
        'Each residue $i$ carries a local rigid-body frame $T_i = (R_i, t_i) \\in SE(3)$ mapping local coordinates to global 3D space via $T_i \\circ q = R_i q + t_i$.',
        'Invariant Point Attention (IPA) subtracts squared global Euclidean distances $\\|T_i \\circ q_i^p - T_j \\circ k_j^p\\|_2^2$ inside attention logits and pulls aggregated points back via $T_i^{-1}$, guaranteeing exact $SE(3)$ invariance of node features and $SE(3)$ equivariance of frame updates $T_i^{\\text{new}} = T_i \\circ \\Delta T_i$.',
        'Frame Aligned Point Error (FAPE) compares all atoms inside every local residue frame $T_i^{-1} \\circ x_j$, achieving alignment-free, chirality-sensitive $SE(3)$-invariant supervision.',
      ],
      traceEdges: [
        { from: 'd58t4-term-fape', to: 'd58t4-res-init' },
        { from: 'd58t4-term-ipa', to: 'd58t4-res-e1' },
        { from: 'd58t4-term-backproj', to: 'd58t4-res-e2' },
        { from: 'd58t4-term-upd', to: 'd58t4-res-e3' },
        { from: 'd58t4-res-init', to: 'd58t4-res-e1' },
        { from: 'd58t4-res-e1', to: 'd58t4-res-e2' },
        { from: 'd58t4-res-e2', to: 'd58t4-res-e3' },
        { from: 'd58t4-res-e3', to: 'd58t4-res-e4' },
      ],
    },
  ],
};
