import type { TopicNote, TraceEdge } from '../types/notes';

export interface ActiveTrace {
  sourceId: string;
  color: string;
  edges: TraceEdge[];
  relatedIds: string[];
}

export interface Point2D {
  x: number;
  y: number;
}

export interface TopicTraceGraph {
  coreEdges: TraceEdge[];
  matrixCellEdges: Map<string, TraceEdge[]>;
}

// Semi-transparent ink palette paired with mix-blend-mode: multiply so lines are crisp while text underneath stays 100% legible
export const TRACE_COLORS = [
  'rgba(2, 132, 199, 0.44)',   // Azure
  'rgba(5, 150, 105, 0.44)',   // Emerald
  'rgba(217, 119, 6, 0.44)',   // Amber
  'rgba(124, 58, 237, 0.42)',  // Violet
  'rgba(225, 29, 72, 0.42)',   // Rose
  'rgba(13, 148, 136, 0.44)',  // Teal
];

export const TRACE_SOLID_BORDERS = [
  '#0284c7',
  '#059669',
  '#d97706',
  '#7c3aed',
  '#e11d48',
  '#0d9488',
];

const TOKEN_RE = /\{\{([a-zA-Z0-9_-]+)\|((?:(?!\|(?:User-Defined|Constant|Formula-Defined)\}\})[\s\S])*?)\|(User-Defined|Constant|Formula-Defined)\}\}/g;

function extractTokens(text?: string): Array<{ id: string; display: string }> {
  if (!text) return [];
  const out: Array<{ id: string; display: string }> = [];
  const re = new RegExp(TOKEN_RE.source, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    out.push({ id: m[1], display: m[2] });
  }
  return out;
}

function isMatrixCellId(id: string): boolean {
  return /-r\dc\d$/.test(id);
}

/**
 * Curated mathematically verified dependency edges supplementing authored `topic.traceEdges`
 * so formula terms, weights, biases, and hyperparameters point to exact steps rather than heuristic guesses.
 */
const EXPLICIT_TOPIC_EDGES: Record<string, TraceEdge[]> = {
  d1t1: [
    { from: 'd1t1-term-e1', to: 'd1t1-res-mix' },
    { from: 'd1t1-term-e1', to: 'd1t1-res-z' },
    { from: 'd1t1-term-e2', to: 'd1t1-res-mix' },
    { from: 'd1t1-c1', to: 'd1t1-res-mix' },
    { from: 'd1t1-c2', to: 'd1t1-res-mix' },
    { from: 'd1t1-d', to: 'd1t1-res-norms' },
    { from: 'd1t1-E-r0c0', to: 'd1t1-res-norms' },
    { from: 'd1t1-E-r1c0', to: 'd1t1-res-norms' },
  ],
  d1t2: [
    { from: 'd1t2-term-l1', to: 'd1t2-res-w1norms' },
    { from: 'd1t2-term-l2', to: 'd1t2-res-w1norms' },
    { from: 'd1t2-term-linf', to: 'd1t2-res-w1norms' },
    { from: 'd1t2-x1', to: 'd1t2-res-y' },
    { from: 'd1t2-x2', to: 'd1t2-res-y' },
    { from: 'd1t2-x3', to: 'd1t2-res-y' },
    { from: 'd1t2-x4', to: 'd1t2-res-y' },
    { from: 'd1t2-b1', to: 'd1t2-res-y' },
    { from: 'd1t2-b2', to: 'd1t2-res-y' },
    { from: 'd1t2-b3', to: 'd1t2-res-y' },
  ],
  d1t3: [
    { from: 'd1t3-term-d', to: 'd1t3-res-cos12' },
    { from: 'd1t3-term-d', to: 'd1t3-res-cos34' },
    { from: 'd1t3-term-eps', to: 'd1t3-res-shell' },
    { from: 'd1t3-term-shell', to: 'd1t3-res-shell' },
    { from: 'd1t3-term-std', to: 'd1t3-res-shell' },
  ],
  d1t4: [
    { from: 'd1t4-term-x', to: 'd1t4-res-lnstats' },
    { from: 'd1t4-term-x', to: 'd1t4-res-rms' },
    { from: 'd1t4-term-rms', to: 'd1t4-res-rms' },
    { from: 'd1t4-term-eps', to: 'd1t4-res-lnstats' },
    { from: 'd1t4-term-eps', to: 'd1t4-res-rms' },
    { from: 'd1t4-eps', to: 'd1t4-res-lnstats' },
    { from: 'd1t4-d', to: 'd1t4-res-lnstats' },
    { from: 'd1t4-d', to: 'd1t4-res-rms' },
    { from: 'd1t4-term-gamma', to: 'd1t4-res-lnout' },
    { from: 'd1t4-term-gamma', to: 'd1t4-res-rnout' },
    { from: 'd1t4-g1', to: 'd1t4-res-lnout' },
    { from: 'd1t4-g1', to: 'd1t4-res-rnout' },
    { from: 'd1t4-g2', to: 'd1t4-res-lnout' },
    { from: 'd1t4-g2', to: 'd1t4-res-rnout' },
    { from: 'd1t4-g3', to: 'd1t4-res-lnout' },
    { from: 'd1t4-g3', to: 'd1t4-res-rnout' },
    { from: 'd1t4-g4', to: 'd1t4-res-lnout' },
    { from: 'd1t4-g4', to: 'd1t4-res-rnout' },
  ],
  d2t1: [
    { from: 'd2t1-term-uv', to: 'd2t1-res-dot' },
    { from: 'd2t1-term-vv', to: 'd2t1-res-dot' },
    { from: 'd2t1-term-proj', to: 'd2t1-res-proj' },
    { from: 'd2t1-q1', to: 'd2t1-res-dot' },
    { from: 'd2t1-q2', to: 'd2t1-res-dot' },
    { from: 'd2t1-q3', to: 'd2t1-res-dot' },
    { from: 'd2t1-q4', to: 'd2t1-res-dot' },
    { from: 'd2t1-q0', to: 'd2t1-res-resid' },
  ],
  d2t2: [
    { from: 'd2t2-term-delta', to: 'd2t2-res-ortho' },
    { from: 'd2t2-term-ci', to: 'd2t2-res-coords' },
    { from: 'd2t2-term-parseval', to: 'd2t2-res-parseval' },
    { from: 'd2t2-p6', to: 'd2t2-res-ortho' },
    { from: 'd2t2-p8', to: 'd2t2-res-ortho' },
    { from: 'd2t2-m8', to: 'd2t2-res-ortho' },
    { from: 'd2t2-m8', to: 'd2t2-res-coords' },
    { from: 'd2t2-p1', to: 'd2t2-res-coords' },
  ],
  d2t4: [
    { from: 'd2t4-term-M', to: 'd2t4-res-q1' },
    { from: 'd2t4-term-Q', to: 'd2t4-res-q1' },
    { from: 'd2t4-term-Q', to: 'd2t4-res-r2' },
    { from: 'd2t4-term-R', to: 'd2t4-res-r2' },
    { from: 'd2t4-x1', to: 'd2t4-res-ep1' },
    { from: 'd2t4-x2', to: 'd2t4-res-ep1' },
    { from: 'd2t4-yt', to: 'd2t4-res-ep1' },
    { from: 'd2t4-eta', to: 'd2t4-res-ep1' },
    { from: 'd2t4-w2', to: 'd2t4-res-ep1' },
    { from: 'd2t4-b', to: 'd2t4-res-ep1' },
  ],
  d3t1: [
    { from: 'd3t1-term-W', to: 'd3t1-res-wx' },
    { from: 'd3t1-term-x', to: 'd3t1-res-wx' },
    { from: 'd3t1-term-b', to: 'd3t1-res-y' },
    { from: 'd3t1-term-y', to: 'd3t1-res-y' },
    { from: 'd3t1-c1', to: 'd3t1-res-super' },
    { from: 'd3t1-c2', to: 'd3t1-res-super' },
    { from: 'd3t1-x1', to: 'd3t1-res-super' },
    { from: 'd3t1-x1', to: 'd3t1-res-y' },
    { from: 'd3t1-x2', to: 'd3t1-res-super' },
    { from: 'd3t1-b1', to: 'd3t1-res-y' },
    { from: 'd3t1-b2', to: 'd3t1-res-y' },
    { from: 'd3t1-b3', to: 'd3t1-res-y' },
  ],
  d3t4: [
    { from: 'd3t4-term-n', to: 'd3t4-res-nullity' },
    { from: 'd3t4-term-rank', to: 'd3t4-res-rank' },
    { from: 'd3t4-term-null', to: 'd3t4-res-nullity' },
    { from: 'd3t4-d', to: 'd3t4-res-lora' },
    { from: 'd3t4-r', to: 'd3t4-res-lora' },
    { from: 'd3t4-x1', to: 'd3t4-res-lora' },
    { from: 'd3t4-x2', to: 'd3t4-res-lora' },
    { from: 'd3t4-x3', to: 'd3t4-res-lora' },
    { from: 'd3t4-x4', to: 'd3t4-res-lora' },
  ],
  d4t3: [
    { from: 'd4t3-term-Pinv', to: 'd4t3-res-c' },
    { from: 'd4t3-term-P', to: 'd4t3-res-ep1' },
    { from: 'd4t3-term-D', to: 'd4t3-res-ep1' },
  ],
  d4t4: [
    { from: 'd4t4-term-rho', to: 'd4t4-res-rho' },
    { from: 'd4t4-term-Whh', to: 'd4t4-res-rho' },
    { from: 'd4t4-term-Whh', to: 'd4t4-res-ep1' },
    { from: 'd4t4-term-bh', to: 'd4t4-res-u' },
    { from: 'd4t4-bh1', to: 'd4t4-res-u' },
    { from: 'd4t4-w01', to: 'd4t4-res-rho' },
    { from: 'd4t4-w01', to: 'd4t4-res-ep1' },
    { from: 'd4t4-w10', to: 'd4t4-res-rho' },
    { from: 'd4t4-w10', to: 'd4t4-res-ep1' },
    { from: 'd4t4-w00', to: 'd4t4-res-ep1' },
    { from: 'd4t4-w11', to: 'd4t4-res-ep1' },
  ],
  d5t4: [
    { from: 'd5t4-term-H', to: 'd5t4-res-hess' },
    { from: 'd5t4-term-pos', to: 'd5t4-res-hess' },
    { from: 'd5t4-term-neg', to: 'd5t4-res-hess' },
    { from: 'd5t4-term-neg', to: 'd5t4-res-ep1' },
    { from: 'd5t4-eta', to: 'd5t4-res-ep1' },
    { from: 'd5t4-bstar', to: 'd5t4-res-ep1' },
  ],
  d6t1: [
    { from: 'd6t1-U', to: 'd6t1-res-usig' },
    { from: 'd6t1-V', to: 'd6t1-res-reconstruct' },
  ],
  d6t2: [
    { from: 'd6t2-term-step1', to: 'd6t2-res-p' },
    { from: 'd6t2-term-step2', to: 'd6t2-res-s' },
    { from: 'd6t2-term-step3', to: 'd6t2-res-y' },
  ],
  d6t3: [
    { from: 'd6t3-term-aat', to: 'd6t3-res-sig1' },
    { from: 'd6t3-term-sig', to: 'd6t3-res-sig1' },
    { from: 'd6t3-term-vi', to: 'd6t3-res-v1' },
  ],
  d7t1: [
    { from: 'd7t1-term-outer', to: 'd7t1-res-m1' },
    { from: 'd7t1-term-ak', to: 'd7t1-res-a2' },
    { from: 'd7t1-term-res', to: 'd7t1-res-err' },
    { from: 'd7t1-sig', to: 'd7t1-res-a2' },
  ],
  d7t2: [
    { from: 'd7t2-term-ak', to: 'd7t2-res-a2' },
    { from: 'd7t2-term-min', to: 'd7t2-res-opt' },
    { from: 'd7t2-term-b', to: 'd7t2-res-sub' },
    { from: 'd7t2-v1', to: 'd7t2-res-a2' },
    { from: 'd7t2-v2', to: 'd7t2-res-a2' },
    { from: 'd7t2-u3', to: 'd7t2-res-sub' },
  ],
  d7t3: [
    { from: 'd7t3-term-spec', to: 'd7t3-res-spec' },
    { from: 'd7t3-term-frob', to: 'd7t3-res-frob' },
    { from: 'd7t3-term-eta', to: 'd7t3-res-eta' },
    { from: 'd7t3-k', to: 'd7t3-res-frob' },
    { from: 'd7t3-a2', to: 'd7t3-res-eta' },
  ],
  d7t4: [
    { from: 'd7t4-term-w0', to: 'd7t4-res-pct' },
    { from: 'd7t4-term-w0', to: 'd7t4-res-e1L' },
    { from: 'd7t4-term-scale', to: 'd7t4-res-e1L' },
    { from: 'd7t4-term-ba', to: 'd7t4-res-e1L' },
    { from: 'd7t4-x', to: 'd7t4-res-e1L' },
    { from: 'd7t4-y', to: 'd7t4-res-e1L' },
    { from: 'd7t4-alpha', to: 'd7t4-res-e1L' },
    { from: 'd7t4-W0x', to: 'd7t4-res-e1L' },
    { from: 'd7t4-lr', to: 'd7t4-res-e1u' },
    { from: 'd7t4-B2', to: 'd7t4-res-e1L' },
    { from: 'd7t4-B3', to: 'd7t4-res-e1L' },
    { from: 'd7t4-B4', to: 'd7t4-res-e1L' },
    { from: 'd7t4-A2', to: 'd7t4-res-e1L' },
    { from: 'd7t4-A3', to: 'd7t4-res-e1L' },
    { from: 'd7t4-A4', to: 'd7t4-res-e1L' },
    { from: 'd7t4-A5', to: 'd7t4-res-e1L' },
  ],
  d8t1: [
    { from: 'd8t1-term-w', to: 'd8t1-res-loss' },
    { from: 'd8t1-term-gradw', to: 'd8t1-res-gradw' },
    { from: 'd8t1-term-gradb', to: 'd8t1-res-gradb' },
    { from: 'd8t1-c1', to: 'd8t1-res-loss' },
    { from: 'd8t1-c2', to: 'd8t1-res-loss' },
    { from: 'd8t1-c2', to: 'd8t1-res-gradw' },
    { from: 'd8t1-c2', to: 'd8t1-res-gradb' },
    { from: 'd8t1-c3', to: 'd8t1-res-loss' },
    { from: 'd8t1-c3', to: 'd8t1-res-gradw' },
    { from: 'd8t1-c3', to: 'd8t1-res-gradb' },
    { from: 'd8t1-c4', to: 'd8t1-res-loss' },
    { from: 'd8t1-c4', to: 'd8t1-res-gradw' },
    { from: 'd8t1-c4', to: 'd8t1-res-gradb' },
  ],
  d8t2: [
    { from: 'd8t2-term-lin', to: 'd8t2-res-L' },
    { from: 'd8t2-term-lin', to: 'd8t2-res-grad' },
    { from: 'd8t2-term-quad', to: 'd8t2-res-L' },
    { from: 'd8t2-term-quad', to: 'd8t2-res-grad' },
    { from: 'd8t2-term-tr', to: 'd8t2-res-M' },
  ],
  d8t3: [
    { from: 'd8t3-term-g', to: 'd8t3-res-e1L' },
    { from: 'd8t3-term-dw', to: 'd8t3-res-e1u' },
    { from: 'd8t3-term-dx', to: 'd8t3-res-e1u' },
    { from: 'd8t3-B', to: 'd8t3-res-e1u' },
    { from: 'd8t3-lr', to: 'd8t3-res-e1u' },
    { from: 'd8t3-Yt', to: 'd8t3-res-e1L' },
    { from: 'd8t3-b1', to: 'd8t3-res-e1L' },
    { from: 'd8t3-b2', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w21', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w31', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w41', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w51', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w12', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w22', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w32', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w42', to: 'd8t3-res-e1L' },
    { from: 'd8t3-w52', to: 'd8t3-res-e1L' },
  ],
  d8t4: [
    { from: 'd8t4-term-dwshape', to: 'd8t4-res-rules' },
    { from: 'd8t4-term-dwshape', to: 'd8t4-res-dw' },
    { from: 'd8t4-term-dxshape', to: 'd8t4-res-rules' },
    { from: 'd8t4-term-dxshape', to: 'd8t4-res-dx' },
    { from: 'd8t4-res-rules', to: 'd8t4-res-dx' },
    { from: 'd8t4-w11', to: 'd8t4-res-dx' },
    { from: 'd8t4-w21', to: 'd8t4-res-dx' },
    { from: 'd8t4-w31', to: 'd8t4-res-dx' },
    { from: 'd8t4-w41', to: 'd8t4-res-dx' },
    { from: 'd8t4-w51', to: 'd8t4-res-dx' },
  ],
  d9t1: [
    { from: 'd9t1-term-z', to: 'd9t1-res-z' },
    { from: 'd9t1-term-diag', to: 'd9t1-res-J' },
    { from: 'd9t1-term-J', to: 'd9t1-res-J' },
    { from: 'd9t1-w12', to: 'd9t1-res-z' },
    { from: 'd9t1-w12', to: 'd9t1-res-J' },
    { from: 'd9t1-w13', to: 'd9t1-res-z' },
    { from: 'd9t1-w13', to: 'd9t1-res-J' },
  ],
  d9t2: [
    { from: 'd9t2-term-jf', to: 'd9t2-res-jf' },
    { from: 'd9t2-term-jg', to: 'd9t2-res-jcomp' },
    { from: 'd9t2-term-jcomp', to: 'd9t2-res-jcomp' },
    { from: 'd9t2-w21', to: 'd9t2-res-jcomp' },
    { from: 'd9t2-w22', to: 'd9t2-res-jcomp' },
    { from: 'd9t2-w23', to: 'd9t2-res-jcomp' },
    { from: 'd9t2-w24', to: 'd9t2-res-jcomp' },
  ],
  d9t4: [
    { from: 'd9t4-term-n', to: 'd9t4-res-passes' },
    { from: 'd9t4-term-m1', to: 'd9t4-res-passes' },
    { from: 'd9t4-term-vjp', to: 'd9t4-res-e1' },
    { from: 'd9t4-seed', to: 'd9t4-res-e1' },
    { from: 'd9t4-yt', to: 'd9t4-res-e1' },
    { from: 'd9t4-lr', to: 'd9t4-res-e1' },
    { from: 'd9t4-w2', to: 'd9t4-res-e1' },
    { from: 'd9t4-w3', to: 'd9t4-res-e1' },
    { from: 'd9t4-w4', to: 'd9t4-res-e1' },
    { from: 'd9t4-w5', to: 'd9t4-res-e1' },
    { from: 'd9t4-b', to: 'd9t4-res-e1' },
  ],
  d10t1: [
    { from: 'd10t1-term-h', to: 'd10t1-res-diag' },
    { from: 'd10t1-term-reg', to: 'd10t1-res-diag' },
    { from: 'd10t1-term-sym', to: 'd10t1-res-sym' },
    { from: 'd10t1-B', to: 'd10t1-res-diag' },
    { from: 'd10t1-B', to: 'd10t1-res-sym' },
    { from: 'd10t1-y', to: 'd10t1-res-diag' },
    { from: 'd10t1-w1', to: 'd10t1-res-diag' },
    { from: 'd10t1-w2', to: 'd10t1-res-diag' },
    { from: 'd10t1-w3', to: 'd10t1-res-diag' },
    { from: 'd10t1-w4', to: 'd10t1-res-diag' },
    { from: 'd10t1-w5', to: 'd10t1-res-diag' },
    { from: 'd10t1-b', to: 'd10t1-res-diag' },
  ],
  d10t2: [
    { from: 'd10t2-term-t1', to: 'd10t2-res-t1' },
    { from: 'd10t2-term-curv', to: 'd10t2-res-t2' },
    { from: 'd10t2-term-t2', to: 'd10t2-res-t2' },
    { from: 'd10t2-dw', to: 'd10t2-res-exact' },
    { from: 'd10t2-dw', to: 'd10t2-res-t2' },
    { from: 'd10t2-w1v', to: 'd10t2-res-exact' },
    { from: 'd10t2-w2', to: 'd10t2-res-exact' },
    { from: 'd10t2-w3', to: 'd10t2-res-exact' },
    { from: 'd10t2-w4', to: 'd10t2-res-exact' },
    { from: 'd10t2-w5', to: 'd10t2-res-exact' },
    { from: 'd10t2-b', to: 'd10t2-res-exact' },
  ],
  d10t3: [
    { from: 'd10t3-term-g', to: 'd10t3-res-e1g' },
    { from: 'd10t3-term-hinv', to: 'd10t3-res-e1u' },
    { from: 'd10t3-term-step', to: 'd10t3-res-e1u' },
    { from: 'd10t3-FtF', to: 'd10t3-res-e1g' },
    { from: 'd10t3-y', to: 'd10t3-res-e1g' },
    { from: 'd10t3-w2', to: 'd10t3-res-e1g' },
    { from: 'd10t3-b', to: 'd10t3-res-e1g' },
  ],
  d10t4: [
    { from: 'd10t4-term-od3', to: 'd10t4-res-mem' },
    { from: 'd10t4-term-mt', to: 'd10t4-res-e1' },
    { from: 'd10t4-term-mt', to: 'd10t4-res-e2' },
    { from: 'd10t4-term-vt', to: 'd10t4-res-e1' },
    { from: 'd10t4-term-vt', to: 'd10t4-res-e2' },
    { from: 'd10t4-b1', to: 'd10t4-res-e2' },
    { from: 'd10t4-b2', to: 'd10t4-res-e2' },
    { from: 'd10t4-lr', to: 'd10t4-res-e1' },
    { from: 'd10t4-eps', to: 'd10t4-res-e1' },
    { from: 'd10t4-w2', to: 'd10t4-res-e1' },
    { from: 'd10t4-b', to: 'd10t4-res-e1' },
  ],
  d11t1: [
    { from: 'd11t1-term-pd', to: 'd11t1-res-pd3' },
    { from: 'd11t1-term-sylv', to: 'd11t1-res-minors' },
    { from: 'd11t1-term-psd', to: 'd11t1-res-quad' },
    { from: 'd11t1-rank', to: 'd11t1-res-quad' },
  ],
  d11t2: [
    { from: 'd11t2-term-qi', to: 'd11t2-res-eig' },
    { from: 'd11t2-term-ri', to: 'd11t2-res-axes' },
    { from: 'd11t2-term-quad', to: 'd11t2-res-axes' },
  ],
  d11t3: [
    { from: 'd11t3-term-cov', to: 'd11t3-res-inv' },
    { from: 'd11t3-term-l2', to: 'd11t3-res-A' },
    { from: 'd11t3-term-l2', to: 'd11t3-res-B' },
    { from: 'd11t3-term-dm', to: 'd11t3-res-A' },
    { from: 'd11t3-term-dm', to: 'd11t3-res-B' },
    { from: 'd11t3-mu', to: 'd11t3-res-B' },
    { from: 'd11t3-res-inv', to: 'd11t3-res-A' },
    { from: 'd11t3-sig', to: 'd11t3-res-inv' },
  ],
  d12t1: [
    { from: 'd12t1-term-f', to: 'd12t1-res-frob' },
    { from: 'd12t1-term-s', to: 'd12t1-res-norms' },
    { from: 'd12t1-term-n', to: 'd12t1-res-norms' },
  ],
  d12t2: [
    { from: 'd12t2-term-kappa', to: 'd12t2-res-kap' },
    { from: 'd12t2-term-zig', to: 'd12t2-res-e1' },
    { from: 'd12t2-lr', to: 'd12t2-res-e1' },
    { from: 'd12t2-w2', to: 'd12t2-res-e1' },
    { from: 'd12t2-b', to: 'd12t2-res-e1' },
  ],
  d12t3: [
    { from: 'd12t3-term-k', to: 'd12t3-res-K' },
    { from: 'd12t3-term-adv', to: 'd12t3-res-drift' },
    { from: 'd12t3-W1-r0c0', to: 'd12t3-res-drift' },
    { from: 'd12t3-w21', to: 'd12t3-res-K' },
    { from: 'd12t3-w22', to: 'd12t3-res-K' },
    { from: 'd12t3-w22', to: 'd12t3-res-drift' },
    { from: 'd12t3-w23', to: 'd12t3-res-K' },
    { from: 'd12t3-w24', to: 'd12t3-res-drift' },
    { from: 'd12t3-b2', to: 'd12t3-res-drift' },
  ],
  d12t4: [
    { from: 'd12t4-term-uv', to: 'd12t4-res-e1' },
    { from: 'd12t4-term-sig', to: 'd12t4-res-e1' },
    { from: 'd12t4-term-wsn', to: 'd12t4-res-e4' },
    { from: 'd12t4-gap', to: 'd12t4-res-e2' },
    { from: 'd12t4-gap', to: 'd12t4-res-e3' },
  ],
  d13t1: [
    { from: 'd13t1-term-outer', to: 'd13t1-res-outer' },
    { from: 'd13t1-term-3d', to: 'd13t1-res-entry' },
    { from: 'd13t1-term-proj', to: 'd13t1-res-proj' },
  ],
  d13t2: [
    { from: 'd13t2-term-mat', to: 'd13t2-res-mat' },
    { from: 'd13t2-term-tr', to: 'd13t2-res-tr' },
    { from: 'd13t2-w11', to: 'd13t2-res-mat' },
    { from: 'd13t2-w21', to: 'd13t2-res-mat' },
    { from: 'd13t2-w31', to: 'd13t2-res-mat' },
    { from: 'd13t2-w51', to: 'd13t2-res-mat' },
    { from: 'd13t2-w22', to: 'd13t2-res-mat' },
    { from: 'd13t2-b', to: 'd13t2-res-mat' },
  ],
  d13t3: [
    { from: 'd13t3-term-free', to: 'd13t3-res-y' },
    { from: 'd13t3-term-sum', to: 'd13t3-res-s' },
  ],
  d13t4: [
    { from: 'd13t4-term-qk', to: 'd13t4-res-scores' },
    { from: 'd13t4-term-av', to: 'd13t4-res-out' },
  ],
  d14t1: [
    { from: 'd14t1-term-qk', to: 'd14t1-res-scaled' },
    { from: 'd14t1-term-scale', to: 'd14t1-res-scaled' },
    { from: 'd14t1-term-v', to: 'd14t1-res-out' },
  ],
  d14t2: [
    { from: 'd14t2-term-dot', to: 'd14t2-res-dots' },
    { from: 'd14t2-term-cos', to: 'd14t2-res-cos' },
  ],
  d14t3: [
    { from: 'd14t3-term-proj', to: 'd14t3-res-qk' },
    { from: 'd14t3-term-rank', to: 'd14t3-res-rank' },
  ],
  d14t4: [
    { from: 'd14t4-term-simp', to: 'd14t4-res-h1' },
    { from: 'd14t4-term-simp', to: 'd14t4-res-h2' },
    { from: 'd14t4-term-ent', to: 'd14t4-res-h1' },
    { from: 'd14t4-term-ent', to: 'd14t4-res-h2' },
    { from: 'd14t4-tau', to: 'd14t4-res-h2' },
    { from: 'd14t4-simp', to: 'd14t4-res-h2' },
  ],
  d15t1: [
    { from: 'd15t1-term-cos', to: 'd15t1-res-cos' },
    { from: 'd15t1-term-rms', to: 'd15t1-res-rms' },
  ],
  d15t2: [
    { from: 'd15t2-term-svd', to: 'd15t2-res-svd' },
    { from: 'd15t2-term-lora', to: 'd15t2-res-lora' },
  ],
  d15t3: [
    { from: 'd15t3-term-vjp', to: 'd15t3-res-e1' },
    { from: 'd15t3-term-upd', to: 'd15t3-res-e1' },
    { from: 'd15t3-w2', to: 'd15t3-res-e1' },
    { from: 'd15t3-w3', to: 'd15t3-res-e1' },
    { from: 'd15t3-w4', to: 'd15t3-res-e1' },
    { from: 'd15t3-w5', to: 'd15t3-res-e1' },
  ],
  d15t4: [
    { from: 'd15t4-term-dm', to: 'd15t4-res-dm' },
    { from: 'd15t4-term-attn', to: 'd15t4-res-attn' },
  ],
  d16t1: [
    { from: 'd16t1-term-z', to: 'd16t1-res-end' },
    { from: 'd16t1-term-chord', to: 'd16t1-res-chord' },
  ],
  d16t2: [
    { from: 'd16t2-term-tan', to: 'd16t2-res-tan' },
    { from: 'd16t2-term-psd', to: 'd16t2-res-hess' },
    { from: 'd16t2-w2', to: 'd16t2-res-tan' },
    { from: 'd16t2-w3', to: 'd16t2-res-tan' },
    { from: 'd16t2-w4', to: 'd16t2-res-tan' },
    { from: 'd16t2-w5', to: 'd16t2-res-tan' },
  ],
  d16t3: [
    { from: 'd16t3-term-conv', to: 'd16t3-res-conv' },
    { from: 'd16t3-term-log', to: 'd16t3-res-log' },
  ],
  d16t4: [
    { from: 'd16t4-term-rec', to: 'd16t4-res-recon' },
    { from: 'd16t4-term-kl', to: 'd16t4-res-elbo' },
  ],
  d17t1: [
    { from: 'd17t1-term-relu', to: 'd17t1-res-relu' },
    { from: 'd17t1-term-l1', to: 'd17t1-res-kink' },
  ],
  d17t2: [
    { from: 'd17t2-term-reluset', to: 'd17t2-res-relu' },
    { from: 'd17t2-term-l1set', to: 'd17t2-res-sub' },
  ],
  d17t3: [
    { from: 'd17t3-term-act', to: 'd17t3-res-fermat' },
    { from: 'd17t3-term-zero', to: 'd17t3-res-fermat' },
  ],
  d17t4: [
    { from: 'd17t4-term-grad', to: 'd17t4-res-e1' },
    { from: 'd17t4-term-soft', to: 'd17t4-res-e3' },
    { from: 'd17t4-w2', to: 'd17t4-res-e1' },
    { from: 'd17t4-w3', to: 'd17t4-res-e1' },
    { from: 'd17t4-w4', to: 'd17t4-res-e1' },
    { from: 'd17t4-w5', to: 'd17t4-res-e1' },
    { from: 'd17t4-w5', to: 'd17t4-res-e3' },
  ],
  d18t1: [
    { from: 'd18t1-term-L', to: 'd18t1-res-L' },
    { from: 'd18t1-term-desc', to: 'd18t1-res-desc' },
    { from: 'd18t1-w2', to: 'd18t1-res-L' },
    { from: 'd18t1-w3', to: 'd18t1-res-L' },
    { from: 'd18t1-w4', to: 'd18t1-res-L' },
    { from: 'd18t1-w5', to: 'd18t1-res-L' },
  ],
  d18t2: [
    { from: 'd18t2-term-opt', to: 'd18t2-res-thresh' },
    { from: 'd18t2-term-edge', to: 'd18t2-res-thresh' },
    { from: 'd18t2-w2', to: 'd18t2-res-paths' },
    { from: 'd18t2-w3', to: 'd18t2-res-paths' },
    { from: 'd18t2-w4', to: 'd18t2-res-paths' },
    { from: 'd18t2-w5', to: 'd18t2-res-paths' },
  ],
  d18t3: [
    { from: 'd18t3-term-mu', to: 'd18t3-res-kap' },
    { from: 'd18t3-term-kap', to: 'd18t3-res-kap' },
    { from: 'd18t3-w2', to: 'd18t3-res-squeeze' },
    { from: 'd18t3-w3', to: 'd18t3-res-squeeze' },
    { from: 'd18t3-w4', to: 'd18t3-res-squeeze' },
    { from: 'd18t3-w5', to: 'd18t3-res-squeeze' },
  ],
  d18t4: [
    { from: 'd18t4-term-sub', to: 'd18t4-res-e1' },
    { from: 'd18t4-term-lin', to: 'd18t4-res-e4' },
    { from: 'd18t4-w2', to: 'd18t4-res-e1' },
    { from: 'd18t4-w3', to: 'd18t4-res-e1' },
    { from: 'd18t4-w4', to: 'd18t4-res-e1' },
    { from: 'd18t4-w5', to: 'd18t4-res-e1' },
  ],
  d19t1: [
    { from: 'd19t1-term-mb', to: 'd19t1-res-exp' },
    { from: 'd19t1-term-unbias', to: 'd19t1-res-exp' },
    { from: 'd19t1-w2', to: 'd19t1-res-full' },
    { from: 'd19t1-w3', to: 'd19t1-res-full' },
    { from: 'd19t1-w4', to: 'd19t1-res-full' },
    { from: 'd19t1-w5', to: 'd19t1-res-full' },
  ],
  d19t2: [
    { from: 'd19t2-term-sig', to: 'd19t2-res-sig' },
    { from: 'd19t2-term-var', to: 'd19t2-res-scale' },
    { from: 'd19t2-w2', to: 'd19t2-res-sig' },
    { from: 'd19t2-w3', to: 'd19t2-res-sig' },
    { from: 'd19t2-w4', to: 'd19t2-res-sig' },
    { from: 'd19t2-w5', to: 'd19t2-res-sig' },
  ],
  d19t3: [
    { from: 'd19t3-term-ball', to: 'd19t3-res-e1' },
    { from: 'd19t3-term-rm', to: 'd19t3-res-e2' },
    { from: 'd19t3-w2', to: 'd19t3-res-e1' },
    { from: 'd19t3-w3', to: 'd19t3-res-e1' },
    { from: 'd19t3-w4', to: 'd19t3-res-e1' },
    { from: 'd19t3-w5', to: 'd19t3-res-e1' },
  ],
  d19t4: [
    { from: 'd19t4-term-sharp', to: 'd19t4-res-curv' },
    { from: 'd19t4-term-temp', to: 'd19t4-res-noise' },
    { from: 'd19t4-w2', to: 'd19t4-res-noise' },
    { from: 'd19t4-w3', to: 'd19t4-res-noise' },
    { from: 'd19t4-w4', to: 'd19t4-res-noise' },
    { from: 'd19t4-w5', to: 'd19t4-res-noise' },
  ],
  d20t1: [
    { from: 'd20t1-term-v', to: 'd20t1-res-e1' },
    { from: 'd20t1-term-x', to: 'd20t1-res-e2' },
    { from: 'd20t1-w2', to: 'd20t1-res-e1' },
    { from: 'd20t1-w3', to: 'd20t1-res-e1' },
    { from: 'd20t1-w4', to: 'd20t1-res-e1' },
    { from: 'd20t1-w5', to: 'd20t1-res-e1' },
  ],
  d20t2: [
    { from: 'd20t2-term-ode', to: 'd20t2-res-vel' },
    { from: 'd20t2-term-dE', to: 'd20t2-res-energy' },
    { from: 'd20t2-w2', to: 'd20t2-res-vel' },
    { from: 'd20t2-w3', to: 'd20t2-res-vel' },
    { from: 'd20t2-w4', to: 'd20t2-res-vel' },
    { from: 'd20t2-w5', to: 'd20t2-res-vel' },
  ],
  d20t3: [
    { from: 'd20t3-term-cancel', to: 'd20t3-res-boost' },
    { from: 'd20t3-term-boost', to: 'd20t3-res-grads' },
    { from: 'd20t3-w2', to: 'd20t3-res-grads' },
    { from: 'd20t3-w3', to: 'd20t3-res-grads' },
    { from: 'd20t3-w4', to: 'd20t3-res-grads' },
    { from: 'd20t3-w5', to: 'd20t3-res-grads' },
  ],
  d20t4: [
    { from: 'd20t4-term-gd', to: 'd20t4-res-e1' },
    { from: 'd20t4-term-hb', to: 'd20t4-res-e1' },
    { from: 'd20t4-w2', to: 'd20t4-res-e1' },
    { from: 'd20t4-w3', to: 'd20t4-res-e1' },
    { from: 'd20t4-w4', to: 'd20t4-res-e1' },
    { from: 'd20t4-w5', to: 'd20t4-res-e1' },
  ],
  d21t1: [
    { from: 'd21t1-term-blind', to: 'd21t1-res-poly' },
    { from: 'd21t1-term-nag', to: 'd21t1-res-nag' },
    { from: 'd21t1-w2', to: 'd21t1-res-poly' },
    { from: 'd21t1-w3', to: 'd21t1-res-poly' },
    { from: 'd21t1-w4', to: 'd21t1-res-poly' },
    { from: 'd21t1-w5', to: 'd21t1-res-poly' },
  ],
  d21t2: [
    { from: 'd21t2-term-yt', to: 'd21t2-res-look' },
    { from: 'd21t2-term-brake', to: 'd21t2-res-step' },
    { from: 'd21t2-w2', to: 'd21t2-res-look' },
    { from: 'd21t2-w3', to: 'd21t2-res-look' },
    { from: 'd21t2-w4', to: 'd21t2-res-look' },
    { from: 'd21t2-w5', to: 'd21t2-res-look' },
  ],
  d21t3: [
    { from: 'd21t3-term-gd', to: 'd21t3-res-bounds' },
    { from: 'd21t3-term-ny', to: 'd21t3-res-bounds' },
    { from: 'd21t3-w2', to: 'd21t3-res-LR2' },
    { from: 'd21t3-w3', to: 'd21t3-res-LR2' },
    { from: 'd21t3-w4', to: 'd21t3-res-LR2' },
    { from: 'd21t3-w5', to: 'd21t3-res-LR2' },
  ],
  d21t4: [
    { from: 'd21t4-term-mbar', to: 'd21t4-res-e1' },
    { from: 'd21t4-term-upd', to: 'd21t4-res-e2' },
    { from: 'd21t4-w2', to: 'd21t4-res-e1' },
    { from: 'd21t4-w3', to: 'd21t4-res-e1' },
    { from: 'd21t4-w4', to: 'd21t4-res-e1' },
    { from: 'd21t4-w5', to: 'd21t4-res-e1' },
  ],
  d22t1: [
    { from: 'd22t1-term-dense', to: 'd22t1-res-ratio' },
    { from: 'd22t1-term-sparse', to: 'd22t1-res-ratio' },
    { from: 'd22t1-w2', to: 'd22t1-res-ratio' },
    { from: 'd22t1-w3', to: 'd22t1-res-ratio' },
    { from: 'd22t1-w4', to: 'd22t1-res-ratio' },
    { from: 'd22t1-w5', to: 'd22t1-res-ratio' },
  ],
  d22t2: [
    { from: 'd22t2-term-Gt', to: 'd22t2-res-s1' },
    { from: 'd22t2-term-lr', to: 'd22t2-res-s2' },
    { from: 'd22t2-w2', to: 'd22t2-res-s1' },
    { from: 'd22t2-w3', to: 'd22t2-res-s1' },
    { from: 'd22t2-w4', to: 'd22t2-res-s1' },
    { from: 'd22t2-w5', to: 'd22t2-res-s1' },
  ],
  d22t3: [
    { from: 'd22t3-term-grow', to: 'd22t3-res-s12' },
    { from: 'd22t3-term-die', to: 'd22t3-res-s34' },
    { from: 'd22t3-w2', to: 'd22t3-res-s12' },
    { from: 'd22t3-w3', to: 'd22t3-res-s12' },
    { from: 'd22t3-w4', to: 'd22t3-res-s12' },
    { from: 'd22t3-w5', to: 'd22t3-res-s12' },
  ],
  d22t4: [
    { from: 'd22t4-term-ema', to: 'd22t4-res-e1' },
    { from: 'd22t4-term-step', to: 'd22t4-res-e3' },
    { from: 'd22t4-w2', to: 'd22t4-res-e1' },
    { from: 'd22t4-w3', to: 'd22t4-res-e1' },
    { from: 'd22t4-w4', to: 'd22t4-res-e1' },
    { from: 'd22t4-w5', to: 'd22t4-res-e1' },
  ],
  d23t1: [
    { from: 'd23t1-term-mt', to: 'd23t1-res-mv' },
    { from: 'd23t1-term-vt', to: 'd23t1-res-mv' },
    { from: 'd23t1-w2', to: 'd23t1-res-mv' },
    { from: 'd23t1-w3', to: 'd23t1-res-mv' },
    { from: 'd23t1-w4', to: 'd23t1-res-mv' },
    { from: 'd23t1-w5', to: 'd23t1-res-mv' },
  ],
  d23t2: [
    { from: 'd23t2-term-shrink', to: 'd23t2-res-raw' },
    { from: 'd23t2-term-spike', to: 'd23t2-res-spike' },
    { from: 'd23t2-w2', to: 'd23t2-res-raw' },
    { from: 'd23t2-w3', to: 'd23t2-res-raw' },
    { from: 'd23t2-w4', to: 'd23t2-res-raw' },
    { from: 'd23t2-w5', to: 'd23t2-res-raw' },
  ],
  d23t3: [
    { from: 'd23t3-term-series', to: 'd23t3-res-rec' },
    { from: 'd23t3-term-hat', to: 'd23t3-res-rec' },
    { from: 'd23t3-w2', to: 'd23t3-res-sig' },
    { from: 'd23t3-w3', to: 'd23t3-res-sig' },
    { from: 'd23t3-w4', to: 'd23t3-res-sig' },
    { from: 'd23t3-w5', to: 'd23t3-res-sig' },
  ],
  d23t4: [
    { from: 'd23t4-term-inv', to: 'd23t4-res-e4' },
    { from: 'd23t4-term-def', to: 'd23t4-res-e1' },
    { from: 'd23t4-w2', to: 'd23t4-res-e1' },
    { from: 'd23t4-w3', to: 'd23t4-res-e1' },
    { from: 'd23t4-w4', to: 'd23t4-res-e1' },
    { from: 'd23t4-w5', to: 'd23t4-res-e1' },
  ],
  d24t1: [
    { from: 'd24t1-term-l2', to: 'd24t1-res-l2' },
    { from: 'd24t1-term-wd', to: 'd24t1-res-wd' },
    { from: 'd24t1-w2', to: 'd24t1-res-l2' },
    { from: 'd24t1-w3', to: 'd24t1-res-l2' },
    { from: 'd24t1-w4', to: 'd24t1-res-l2' },
    { from: 'd24t1-w5', to: 'd24t1-res-l2' },
  ],
  d24t2: [
    { from: 'd24t2-term-weak', to: 'd24t2-res-distort' },
    { from: 'd24t2-term-distort', to: 'd24t2-res-distort' },
    { from: 'd24t2-w2', to: 'd24t2-res-gl2' },
    { from: 'd24t2-w3', to: 'd24t2-res-gl2' },
    { from: 'd24t2-w4', to: 'd24t2-res-gl2' },
    { from: 'd24t2-w5', to: 'd24t2-res-gl2' },
  ],
  d24t3: [
    { from: 'd24t3-term-dec', to: 'd24t3-res-decay' },
    { from: 'd24t3-term-pure', to: 'd24t3-res-aw' },
    { from: 'd24t3-w2', to: 'd24t3-res-decay' },
    { from: 'd24t3-w3', to: 'd24t3-res-decay' },
    { from: 'd24t3-w4', to: 'd24t3-res-decay' },
    { from: 'd24t3-w5', to: 'd24t3-res-decay' },
  ],
  d24t4: [
    { from: 'd24t4-term-norm', to: 'd24t4-res-e3' },
    { from: 'd24t4-term-loss', to: 'd24t4-res-e4' },
    { from: 'd24t4-w2', to: 'd24t4-res-e1' },
    { from: 'd24t4-w3', to: 'd24t4-res-e1' },
    { from: 'd24t4-w4', to: 'd24t4-res-e1' },
    { from: 'd24t4-w5', to: 'd24t4-res-e1' },
  ],
};

interface MatrixRowTarget {
  targetIds: string[];
  colMax?: number; // inclusive max column index if only a column subset is used
  colTargets?: Record<number, string[]>; // per-column overrides; unlisted columns remain unused
}

/**
 * Exact row-level matrix mappings so used rows connect to the exact step(s) consuming them,
 * and unused distractor rows (e.g., e₃ banana / e₄ orbit in d1t1, Token 2-4 in d1t4) do not draw false lines.
 */
const MATRIX_ROW_TARGETS: Record<string, Record<number, MatrixRowTarget>> = {
  'd1t1-E': {
    0: { targetIds: ['d1t1-res-mix', 'd1t1-res-z', 'd1t1-res-norms'] },
    1: { targetIds: ['d1t1-res-mix', 'd1t1-res-norms'] },
    2: { targetIds: [] }, // e₃ (banana) unused distractor
    3: { targetIds: [] }, // e₄ (orbit) unused distractor
  },
  'd1t2-W': {
    0: { targetIds: ['d1t2-res-y', 'd1t2-res-w1norms'] },
    1: { targetIds: ['d1t2-res-y'] },
    2: { targetIds: ['d1t2-res-y'] },
    3: { targetIds: ['d1t2-res-y'] },
  },
  'd1t3-D': {
    0: { targetIds: ['d1t3-res-cos12'] },
    1: { targetIds: ['d1t3-res-cos12'] },
    2: { targetIds: ['d1t3-res-cos34'] },
    3: { targetIds: ['d1t3-res-cos34'] },
  },
  'd1t4-X': {
    0: { targetIds: ['d1t4-res-lnstats', 'd1t4-res-rms'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd2t1-K': {
    0: { targetIds: ['d2t1-res-dot'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd2t2-B': {
    0: { targetIds: ['d2t2-res-coords'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd2t3-A': {
    0: { targetIds: ['d2t3-res-q1'] },
    1: { targetIds: ['d2t3-res-q2'] },
    2: { targetIds: ['d2t3-res-q3'] },
    3: { targetIds: [] },
  },
  'd2t4-A': {
    0: { targetIds: ['d2t4-res-q1'] },
    1: { targetIds: ['d2t4-res-r2'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd4t4-Wxh': {
    0: { targetIds: ['d4t4-res-u'] },
    1: { targetIds: ['d4t4-res-u'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd6t1-A': {
    0: { targetIds: ['d6t1-res-reconstruct', 'd6t1-res-energy'] },
    1: { targetIds: ['d6t1-res-energy'] },
    2: { targetIds: ['d6t1-res-energy'] },
    3: { targetIds: ['d6t1-res-energy'] },
  },
  'd6t3-A': {
    0: { targetIds: ['d6t3-G', 'd6t3-res-atu'] },
    1: { targetIds: ['d6t3-G', 'd6t3-res-atu'] },
    2: { targetIds: ['d6t3-G', 'd6t3-res-atu'] },
    3: { targetIds: ['d6t3-G', 'd6t3-res-atu'] },
  },
  'd7t4-W0': {
    0: { targetIds: ['d7t4-W0x'] },
    1: { targetIds: ['d7t4-W0x'] },
    2: { targetIds: ['d7t4-W0x'] },
    3: { targetIds: ['d7t4-W0x'] },
  },
  'd9t1-W': {
    0: { targetIds: ['d9t1-res-z', 'd9t1-res-J'] },
    1: { targetIds: ['d9t1-res-z', 'd9t1-res-J'] },
    2: { targetIds: ['d9t1-res-z', 'd9t1-res-J'] },
    3: { targetIds: ['d9t1-res-z', 'd9t1-res-J'] },
  },
  'd10t1-X': {
    0: { targetIds: ['d10t1-res-diag', 'd10t1-res-sym'] },
    1: { targetIds: ['d10t1-res-diag', 'd10t1-res-sym'] },
    2: { targetIds: ['d10t1-res-diag', 'd10t1-res-sym'] },
    3: { targetIds: ['d10t1-res-diag', 'd10t1-res-sym'] },
  },
  'd10t4-X': {
    0: { targetIds: ['d10t4-res-e1'] },
    1: { targetIds: ['d10t4-res-e1'] },
    2: { targetIds: ['d10t4-res-e1'] },
    3: { targetIds: ['d10t4-res-e1'] },
  },
  'd11t3-X': {
    0: { targetIds: ['d11t3-res-inv'], colMax: 1 },
    1: { targetIds: ['d11t3-res-inv'], colMax: 1 },
    2: { targetIds: ['d11t3-res-inv'], colMax: 1 },
    3: { targetIds: ['d11t3-res-inv'], colMax: 1 },
  },
  'd12t1-W': {
    0: { targetIds: ['d12t1-res-frob'] },
    1: { targetIds: ['d12t1-res-frob'] },
    2: { targetIds: ['d12t1-res-frob'] },
    3: { targetIds: ['d12t1-res-frob'] },
  },
  'd12t2-A': {
    0: { targetIds: ['d12t2-res-kap'] },
    1: { targetIds: ['d12t2-res-kap'] },
    2: { targetIds: ['d12t2-res-kap'] },
    3: { targetIds: ['d12t2-res-kap'] },
  },
  'd12t3-W1': {
    0: { targetIds: ['d12t3-res-K', 'd12t3-res-drift'] },
    1: { targetIds: ['d12t3-res-K', 'd12t3-res-drift'] },
    2: { targetIds: ['d12t3-res-K', 'd12t3-res-drift'] },
    3: { targetIds: ['d12t3-res-K', 'd12t3-res-drift'] },
  },
  'd12t4-W': {
    0: { targetIds: ['d12t4-res-e1', 'd12t4-res-e4'] },
    1: { targetIds: ['d12t4-res-e1'] },
    2: { targetIds: ['d12t4-res-e1'] },
    3: { targetIds: ['d12t4-res-e1'] },
  },
  'd13t1-M': {
    0: { targetIds: ['d13t1-res-proj'] },
    1: { targetIds: ['d13t1-res-proj'] },
    2: { targetIds: ['d13t1-res-proj'] },
    3: { targetIds: ['d13t1-res-proj'] },
  },
  'd13t2-A': {
    0: { targetIds: ['d13t2-res-mat', 'd13t2-res-tr'] },
    1: { targetIds: ['d13t2-res-mat', 'd13t2-res-tr'] },
    2: { targetIds: ['d13t2-res-mat', 'd13t2-res-tr'] },
    3: { targetIds: ['d13t2-res-mat', 'd13t2-res-tr'] },
  },
  'd13t3-M': {
    0: { targetIds: ['d13t3-res-y'] },
    1: { targetIds: ['d13t3-res-y'] },
    2: { targetIds: ['d13t3-res-y'] },
    3: { targetIds: ['d13t3-res-y'] },
  },
  'd13t4-X': {
    0: { targetIds: ['d13t4-res-scores'], colMax: 3 }, // col 4 ctx5 unused
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd14t1-Q': {
    0: { targetIds: ['d14t1-res-scaled'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd14t2-K': {
    0: { targetIds: ['d14t2-res-dots'] },
    1: { targetIds: ['d14t2-res-dots'] },
    2: { targetIds: ['d14t2-res-dots'] },
    3: { targetIds: ['d14t2-res-dots'] },
  },
  'd14t3-X': {
    0: { targetIds: ['d14t3-res-qk'] },
    1: { targetIds: ['d14t3-res-qk'] },
    2: { targetIds: ['d14t3-res-qk'] },
    3: { targetIds: ['d14t3-res-qk'] },
  },
  'd14t4-X': {
    0: { targetIds: [], colTargets: { 0: ['d14t4-res-h1'], 2: ['d14t4-res-h2'] } },
    1: { targetIds: [], colTargets: { 0: ['d14t4-res-h1'], 2: ['d14t4-res-h2'] } },
    2: { targetIds: [], colTargets: { 0: ['d14t4-res-h1'], 2: ['d14t4-res-h2'] } },
    3: { targetIds: [], colTargets: { 0: ['d14t4-res-h1'], 2: ['d14t4-res-h2'] } },
  },
  'd15t1-H': {
    0: { targetIds: ['d15t1-res-cos', 'd15t1-res-rms'] },
    1: { targetIds: ['d15t1-res-cos'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd15t2-W0': {
    0: { targetIds: ['d15t2-res-svd', 'd15t2-res-lora'] },
    1: { targetIds: ['d15t2-res-svd'] },
    2: { targetIds: ['d15t2-res-svd'] },
    3: { targetIds: ['d15t2-res-svd'] },
  },
  'd15t3-X': {
    0: { targetIds: ['d15t3-res-e1'] },
    1: { targetIds: ['d15t3-res-e1'] },
    2: { targetIds: ['d15t3-res-e1'] },
    3: { targetIds: ['d15t3-res-e1'] },
  },
  'd15t4-X': {
    0: { targetIds: ['d15t4-res-dm', 'd15t4-res-attn'] },
    1: { targetIds: ['d15t4-res-attn'] },
    2: { targetIds: ['d15t4-res-attn'] },
    3: { targetIds: ['d15t4-res-attn'] },
  },
  'd16t1-X': {
    0: { targetIds: ['d16t1-res-end', 'd16t1-res-chord'] },
    1: { targetIds: ['d16t1-res-end', 'd16t1-res-chord'] },
    2: { targetIds: ['d16t1-res-end', 'd16t1-res-chord'] },
    3: { targetIds: ['d16t1-res-end', 'd16t1-res-chord'] },
  },
  'd16t2-X': {
    0: { targetIds: ['d16t2-res-tan', 'd16t2-res-hess'] },
    1: { targetIds: ['d16t2-res-tan', 'd16t2-res-hess'] },
    2: { targetIds: ['d16t2-res-tan', 'd16t2-res-hess'] },
    3: { targetIds: ['d16t2-res-tan', 'd16t2-res-hess'] },
  },
  'd16t3-M': {
    0: { targetIds: ['d16t3-res-conv', 'd16t3-res-log'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd16t4-W': {
    0: { targetIds: ['d16t4-res-recon'] },
    1: { targetIds: ['d16t4-res-recon'] },
    2: { targetIds: ['d16t4-res-recon'] },
    3: { targetIds: ['d16t4-res-recon'] },
  },
  'd17t1-X': {
    0: { targetIds: ['d17t1-res-relu'] },
    1: { targetIds: ['d17t1-res-relu'] },
    2: { targetIds: ['d17t1-res-relu'] },
    3: { targetIds: ['d17t1-res-relu'] },
  },
  'd17t2-X': {
    0: { targetIds: ['d17t2-res-relu'] },
    1: { targetIds: ['d17t2-res-relu'] },
    2: { targetIds: ['d17t2-res-relu'] },
    3: { targetIds: ['d17t2-res-relu'] },
  },
  'd17t3-X': {
    0: { targetIds: ['d17t3-res-grad'] },
    1: { targetIds: ['d17t3-res-grad'] },
    2: { targetIds: ['d17t3-res-grad'] },
    3: { targetIds: ['d17t3-res-grad'] },
  },
  'd17t4-X': {
    0: { targetIds: ['d17t4-res-e1'] },
    1: { targetIds: ['d17t4-res-e1'] },
    2: { targetIds: ['d17t4-res-e1'] },
    3: { targetIds: ['d17t4-res-e1'] },
  },
  'd18t1-X': {
    0: { targetIds: ['d18t1-res-L'] },
    1: { targetIds: ['d18t1-res-L'] },
    2: { targetIds: ['d18t1-res-L'] },
    3: { targetIds: ['d18t1-res-L'] },
  },
  'd18t2-X': {
    0: { targetIds: ['d18t2-res-thresh', 'd18t2-res-paths'] },
    1: { targetIds: ['d18t2-res-thresh', 'd18t2-res-paths'] },
    2: { targetIds: ['d18t2-res-thresh', 'd18t2-res-paths'] },
    3: { targetIds: ['d18t2-res-thresh', 'd18t2-res-paths'] },
  },
  'd18t3-X': {
    0: { targetIds: ['d18t3-res-kap', 'd18t3-res-squeeze'] },
    1: { targetIds: ['d18t3-res-kap', 'd18t3-res-squeeze'] },
    2: { targetIds: ['d18t3-res-kap', 'd18t3-res-squeeze'] },
    3: { targetIds: ['d18t3-res-kap', 'd18t3-res-squeeze'] },
  },
  'd18t4-X': {
    0: { targetIds: ['d18t4-res-e1'] },
    1: { targetIds: ['d18t4-res-e1'] },
    2: { targetIds: ['d18t4-res-e1'] },
    3: { targetIds: ['d18t4-res-e1'] },
  },
  'd19t1-X': {
    0: { targetIds: ['d19t1-res-full'] },
    1: { targetIds: ['d19t1-res-full'] },
    2: { targetIds: ['d19t1-res-full'] },
    3: { targetIds: ['d19t1-res-full'] },
  },
  'd19t2-X': {
    0: { targetIds: ['d19t2-res-sig'] },
    1: { targetIds: ['d19t2-res-sig'] },
    2: { targetIds: ['d19t2-res-sig'] },
    3: { targetIds: ['d19t2-res-sig'] },
  },
  'd19t3-X': {
    0: { targetIds: ['d19t3-res-e1'] },
    1: { targetIds: ['d19t3-res-e1'] },
    2: { targetIds: ['d19t3-res-e2'] },
    3: { targetIds: ['d19t3-res-e2'] },
  },
  'd19t4-X': {
    0: { targetIds: ['d19t4-res-curv', 'd19t4-res-noise'] },
    1: { targetIds: ['d19t4-res-curv', 'd19t4-res-noise'] },
    2: { targetIds: ['d19t4-res-curv', 'd19t4-res-noise'] },
    3: { targetIds: ['d19t4-res-curv', 'd19t4-res-noise'] },
  },
  'd20t1-X': {
    0: { targetIds: ['d20t1-res-e1'] },
    1: { targetIds: ['d20t1-res-e1'] },
    2: { targetIds: ['d20t1-res-e1'] },
    3: { targetIds: ['d20t1-res-e1'] },
  },
  'd20t2-X': {
    0: { targetIds: ['d20t2-res-vel'] },
    1: { targetIds: ['d20t2-res-vel'] },
    2: { targetIds: ['d20t2-res-vel'] },
    3: { targetIds: ['d20t2-res-vel'] },
  },
  'd20t3-X': {
    0: { targetIds: ['d20t3-res-grads'] },
    1: { targetIds: ['d20t3-res-grads'] },
    2: { targetIds: ['d20t3-res-grads'] },
    3: { targetIds: ['d20t3-res-grads'] },
  },
  'd20t4-X': {
    0: { targetIds: ['d20t4-res-e1'] },
    1: { targetIds: ['d20t4-res-e1'] },
    2: { targetIds: ['d20t4-res-e1'] },
    3: { targetIds: ['d20t4-res-e1'] },
  },
  'd21t1-X': {
    0: { targetIds: ['d21t1-res-poly', 'd21t1-res-nag'] },
    1: { targetIds: ['d21t1-res-poly', 'd21t1-res-nag'] },
    2: { targetIds: ['d21t1-res-poly', 'd21t1-res-nag'] },
    3: { targetIds: ['d21t1-res-poly', 'd21t1-res-nag'] },
  },
  'd21t2-X': {
    0: { targetIds: ['d21t2-res-look'] },
    1: { targetIds: ['d21t2-res-look'] },
    2: { targetIds: ['d21t2-res-look'] },
    3: { targetIds: ['d21t2-res-look'] },
  },
  'd21t3-X': {
    0: { targetIds: ['d21t3-res-LR2'] },
    1: { targetIds: ['d21t3-res-LR2'] },
    2: { targetIds: ['d21t3-res-LR2'] },
    3: { targetIds: ['d21t3-res-LR2'] },
  },
  'd21t4-X': {
    0: { targetIds: ['d21t4-res-e1'] },
    1: { targetIds: ['d21t4-res-e1'] },
    2: { targetIds: ['d21t4-res-e1'] },
    3: { targetIds: ['d21t4-res-e1'] },
  },
  'd22t1-X': {
    0: { targetIds: ['d22t1-res-ratio'] },
    1: { targetIds: ['d22t1-res-ratio'] },
    2: { targetIds: ['d22t1-res-ratio'] },
    3: { targetIds: ['d22t1-res-ratio'] },
  },
  'd22t2-X': {
    0: { targetIds: ['d22t2-res-s1'] },
    1: { targetIds: ['d22t2-res-s1'] },
    2: { targetIds: ['d22t2-res-s2'] },
    3: { targetIds: ['d22t2-res-s2'] },
  },
  'd22t3-X': {
    0: { targetIds: ['d22t3-res-s12'] },
    1: { targetIds: ['d22t3-res-s12'] },
    2: { targetIds: ['d22t3-res-s12'] },
    3: { targetIds: ['d22t3-res-s12'] },
  },
  'd22t4-X': {
    0: { targetIds: ['d22t4-res-e1'] },
    1: { targetIds: ['d22t4-res-e1'] },
    2: { targetIds: ['d22t4-res-e1'] },
    3: { targetIds: ['d22t4-res-e1'] },
  },
  'd23t1-X': {
    0: { targetIds: ['d23t1-res-mv'] },
    1: { targetIds: ['d23t1-res-mv'] },
    2: { targetIds: ['d23t1-res-mv'] },
    3: { targetIds: ['d23t1-res-mv'] },
  },
  'd23t2-X': {
    0: { targetIds: ['d23t2-res-raw'] },
    1: { targetIds: ['d23t2-res-raw'] },
    2: { targetIds: ['d23t2-res-raw'] },
    3: { targetIds: ['d23t2-res-raw'] },
  },
  'd23t3-X': {
    0: { targetIds: ['d23t3-res-sig'] },
    1: { targetIds: ['d23t3-res-sig'] },
    2: { targetIds: ['d23t3-res-sig'] },
    3: { targetIds: ['d23t3-res-sig'] },
  },
  'd23t4-X': {
    0: { targetIds: ['d23t4-res-e1'] },
    1: { targetIds: ['d23t4-res-e1'] },
    2: { targetIds: ['d23t4-res-e1'] },
    3: { targetIds: ['d23t4-res-e1'] },
  },
  'd24t1-X': {
    0: { targetIds: ['d24t1-res-l2'] },
    1: { targetIds: ['d24t1-res-l2'] },
    2: { targetIds: ['d24t1-res-l2'] },
    3: { targetIds: ['d24t1-res-l2'] },
  },
  'd24t2-X': {
    0: { targetIds: ['d24t2-res-gl2'] },
    1: { targetIds: ['d24t2-res-gl2'] },
    2: { targetIds: ['d24t2-res-gl2'] },
    3: { targetIds: ['d24t2-res-gl2'] },
  },
  'd24t3-X': {
    0: { targetIds: ['d24t3-res-decay'] },
    1: { targetIds: ['d24t3-res-decay'] },
    2: { targetIds: ['d24t3-res-decay'] },
    3: { targetIds: ['d24t3-res-decay'] },
  },
  'd24t4-X': {
    0: { targetIds: ['d24t4-res-e1'] },
    1: { targetIds: ['d24t4-res-e1'] },
    2: { targetIds: ['d24t4-res-e1'] },
    3: { targetIds: ['d24t4-res-e1'] },
  },
  'd25t1-H': {
    0: { targetIds: ['d25t1-res-quad'] },
    1: { targetIds: ['d25t1-res-quad'] },
    2: { targetIds: [] },
    3: { targetIds: ['d25t1-res-quad'] },
  },
  'd25t2-E': {
    0: { targetIds: ['d25t2-res-curv'] },
    1: { targetIds: ['d25t2-res-curv'] },
    2: { targetIds: ['d25t2-res-curv'] },
    3: { targetIds: ['d25t2-res-curv'] },
  },
  'd25t3-X': {
    0: { targetIds: ['d25t3-res-eig'] },
    1: { targetIds: ['d25t3-res-eig'] },
    2: { targetIds: ['d25t3-res-eig'] },
    3: { targetIds: ['d25t3-res-eig'] },
  },
  'd25t4-M': {
    0: { targetIds: ['d25t4-res-init', 'd25t4-res-e1'] },
    1: { targetIds: ['d25t4-res-e1'] },
    2: { targetIds: ['d25t4-res-e2'] },
    3: { targetIds: ['d25t4-res-e3'] },
  },
  'd26t1-X': {
    0: { targetIds: ['d26t1-res-step'] },
    1: { targetIds: ['d26t1-res-step'] },
    2: { targetIds: ['d26t1-res-step'] },
    3: { targetIds: ['d26t1-res-step'] },
  },
  'd26t2-L': {
    0: { targetIds: ['d26t2-res-sy'] },
    1: { targetIds: ['d26t2-res-sy'] },
    2: { targetIds: ['d26t2-res-sy'] },
    3: { targetIds: ['d26t2-res-sy'] },
  },
  'd26t3-M': {
    0: { targetIds: ['d26t3-res-bw'] },
    1: { targetIds: ['d26t3-res-bw'] },
    2: { targetIds: ['d26t3-res-bw'] },
    3: { targetIds: ['d26t3-res-bw'] },
  },
  'd26t4-X': {
    0: { targetIds: ['d26t4-res-clean', 'd26t4-res-noisy'] },
    1: { targetIds: ['d26t4-res-clean'] },
    2: { targetIds: ['d26t4-res-noisy'] },
    3: { targetIds: [] },
  },
  'd27t1-X': {
    0: { targetIds: [], colTargets: { 0: ['d27t1-res-kl'], 4: ['d27t1-res-kl'] } },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd27t2-S': {
    0: { targetIds: ['d27t2-res-fim'] },
    1: { targetIds: ['d27t2-res-fim'] },
    2: { targetIds: ['d27t2-res-fim'] },
    3: { targetIds: ['d27t2-res-fim'] },
  },
  'd27t3-X': {
    0: { targetIds: ['d27t3-res-gnat'] },
    1: { targetIds: ['d27t3-res-gnat'] },
    2: { targetIds: ['d27t3-res-gnat'] },
    3: { targetIds: ['d27t3-res-gnat'] },
  },
  'd27t4-X': {
    0: { targetIds: ['d27t4-res-init'] },
    1: { targetIds: ['d27t4-res-init'] },
    2: { targetIds: ['d27t4-res-init'] },
    3: { targetIds: ['d27t4-res-init'] },
  },
  'd28t1-X': {
    0: { targetIds: ['d28t1-res-blow'], colMax: 0 },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: ['d28t1-res-floor'], colMax: 0 },
  },
  'd28t2-G': {
    0: { targetIds: ['d28t2-res-ramp'] },
    1: { targetIds: ['d28t2-res-ramp'] },
    2: { targetIds: ['d28t2-res-ramp'] },
    3: { targetIds: ['d28t2-res-ramp'] },
  },
  'd28t3-X': {
    0: { targetIds: ['d28t3-res-eta'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: ['d28t3-res-eta'] },
  },
  'd28t4-X': {
    0: { targetIds: ['d28t4-res-init'] },
    1: { targetIds: ['d28t4-res-init'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd29t1-H': {
    0: { targetIds: ['d29t1-res-pen'] },
    1: { targetIds: ['d29t1-res-pen'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd29t2-X': {
    0: { targetIds: ['d29t2-res-sharp'] },
    1: { targetIds: ['d29t2-res-sharp'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd29t3-X': {
    0: { targetIds: ['d29t3-res-adv'] },
    1: { targetIds: ['d29t3-res-adv'] },
    2: { targetIds: ['d29t3-res-adv'] },
    3: { targetIds: ['d29t3-res-adv'] },
  },
  'd29t4-M': {
    0: { targetIds: ['d29t4-res-init'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd30t1-X': {
    0: { targetIds: ['d30t1-res-kap'] },
    1: { targetIds: ['d30t1-res-rate'] },
    2: { targetIds: ['d30t1-res-rate'] },
    3: { targetIds: [] },
  },
  'd30t2-X': {
    0: { targetIds: ['d30t2-res-s1'] },
    1: { targetIds: ['d30t2-res-s1'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd30t3-G': {
    0: { targetIds: ['d30t3-res-e1'] },
    1: { targetIds: ['d30t3-res-e2'] },
    2: { targetIds: ['d30t3-res-e3'] },
    3: { targetIds: ['d30t3-res-e4'] },
  },
  'd30t4-X': {
    0: { targetIds: ['d30t4-res-init'] },
    1: { targetIds: ['d30t4-res-init'] },
    2: { targetIds: ['d30t4-res-init'] },
    3: { targetIds: ['d30t4-res-init'] },
  },
  'd31t1-M': {
    0: { targetIds: ['d31t1-res-mom'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd31t2-X': {
    0: { targetIds: ['d31t2-res-df'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd31t3-J': {
    0: { targetIds: ['d31t3-res-py'], colMax: 1 },
    1: { targetIds: ['d31t3-res-py'], colMax: 1 },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd31t4-X': {
    0: { targetIds: ['d31t4-res-init'], colMax: 1 },
    1: { targetIds: ['d31t4-res-init'], colMax: 1 },
    2: { targetIds: ['d31t4-res-init'], colMax: 1 },
    3: { targetIds: ['d31t4-res-init'], colMax: 1 },
  },
  'd32t1-X': {
    0: { targetIds: ['d32t1-res-dm'], colMax: 1 },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd32t2-D': {
    0: { targetIds: ['d32t2-res-prec'] },
    1: { targetIds: ['d32t2-res-prec'] },
    2: { targetIds: ['d32t2-res-prec'] },
    3: { targetIds: [] },
  },
  'd32t3-M': {
    0: { targetIds: ['d32t3-res-mu'] },
    1: { targetIds: ['d32t3-res-mu'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd32t4-S': {
    0: { targetIds: ['d32t4-res-init'], colMax: 3 },
    1: { targetIds: ['d32t4-res-init'], colMax: 3 },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd33t1-P': {
    0: { targetIds: ['d33t1-res-prod'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd33t2-D': {
    0: { targetIds: ['d33t2-res-ce'] },
    1: { targetIds: ['d33t2-res-ce'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd33t3-B': {
    0: { targetIds: ['d33t3-res-mse'] },
    1: { targetIds: ['d33t3-res-mse'] },
    2: { targetIds: ['d33t3-res-bce'] },
    3: { targetIds: [] },
  },
  'd33t4-Z': {
    0: { targetIds: ['d33t4-res-init'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd34t1-M': {
    0: { targetIds: ['d34t1-res-ev'] },
    1: { targetIds: ['d34t1-res-ev'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd34t2-X': {
    0: { targetIds: ['d34t2-res-obj'] },
    1: { targetIds: ['d34t2-res-obj'] },
    2: { targetIds: ['d34t2-res-obj'] },
    3: { targetIds: ['d34t2-res-obj'] },
  },
  'd34t3-W': {
    0: { targetIds: ['d34t3-res-pen'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd34t4-X': {
    0: { targetIds: ['d34t4-res-mle'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd35t1-P': {
    0: { targetIds: ['d35t1-res-surp'] },
    1: { targetIds: ['d35t1-res-ent'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd35t2-S': {
    0: { targetIds: ['d35t2-res-h'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd35t3-P': {
    0: { targetIds: ['d35t3-res-ent'], colMax: 1 },
    1: { targetIds: ['d35t3-res-ent'], colMax: 1 },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd35t4-P': {
    0: { targetIds: ['d35t4-res-ppl'] },
    1: { targetIds: ['d35t4-res-ppl'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd36t1-M': {
    0: { targetIds: ['d36t1-res-kl'] },
    1: { targetIds: ['d36t1-res-kl'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd36t2-M': {
    0: { targetIds: ['d36t2-res-fwd'] },
    1: { targetIds: ['d36t2-res-fwd'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd36t3-M': {
    0: { targetIds: ['d36t3-res-cov'] },
    1: { targetIds: ['d36t3-res-cov'] },
    2: { targetIds: ['d36t3-res-mod'] },
    3: { targetIds: [] },
  },
  'd36t4-M': {
    0: { targetIds: ['d36t4-res-init'] },
    1: { targetIds: [] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd37t1-M': {
    0: { targetIds: ['d37t1-res-kl'] },
    1: { targetIds: ['d37t1-res-kl'] },
    2: { targetIds: ['d37t1-res-jsd'] },
    3: { targetIds: ['d37t1-res-jsd'] },
  },
  'd37t2-M': {
    0: { targetIds: ['d37t2-res-jsd'] },
    1: { targetIds: ['d37t2-res-jsd'] },
    2: { targetIds: ['d37t2-res-jsd'] },
    3: { targetIds: ['d37t2-res-gan'] },
  },
  'd37t3-M': {
    0: { targetIds: ['d37t3-res-w1'] },
    1: { targetIds: ['d37t3-res-w1'] },
    2: { targetIds: ['d37t3-res-grad'] },
    3: { targetIds: [] },
  },
  'd37t4-M': {
    0: { targetIds: ['d37t4-res-init'] },
    1: { targetIds: ['d37t4-res-init'] },
    2: { targetIds: ['d37t4-res-e1'] },
    3: { targetIds: ['d37t4-res-e4'] },
  },
  'd38t1-M': {
    0: { targetIds: ['d38t1-res-ev'] },
    1: { targetIds: ['d38t1-res-ev'] },
    2: { targetIds: ['d38t1-res-ev'] },
    3: { targetIds: ['d38t1-res-post'] },
  },
  'd38t2-M': {
    0: { targetIds: ['d38t2-res-elbo'] },
    1: { targetIds: ['d38t2-res-elbo'] },
    2: { targetIds: ['d38t2-res-id'] },
    3: { targetIds: [] },
  },
  'd38t3-M': {
    0: { targetIds: ['d38t3-res-b1'] },
    1: { targetIds: ['d38t3-res-b1'] },
    2: { targetIds: ['d38t3-res-b1'] },
    3: { targetIds: ['d38t3-res-b1'] },
  },
  'd38t4-M': {
    0: { targetIds: ['d38t4-res-init'] },
    1: { targetIds: ['d38t4-res-e1'] },
    2: { targetIds: ['d38t4-res-e3'] },
    3: { targetIds: ['d38t4-res-e4'] },
  },
  'd39t1-M': {
    0: { targetIds: ['d39t1-res-fwd'] },
    1: { targetIds: ['d39t1-res-fwd'] },
    2: { targetIds: ['d39t1-res-fwd'] },
    3: { targetIds: [] },
  },
  'd39t2-M': {
    0: { targetIds: ['d39t2-res-raw'] },
    1: { targetIds: ['d39t2-res-raw'] },
    2: { targetIds: ['d39t2-res-raw'] },
    3: { targetIds: ['d39t2-res-raw'] },
  },
  'd39t3-M': {
    0: { targetIds: ['d39t3-res-grad'] },
    1: { targetIds: ['d39t3-res-grad'] },
    2: { targetIds: ['d39t3-res-var'] },
    3: { targetIds: ['d39t3-res-grad'] },
  },
  'd39t4-M': {
    0: { targetIds: ['d39t4-res-init'] },
    1: { targetIds: ['d39t4-res-init'] },
    2: { targetIds: ['d39t4-res-e2'] },
    3: { targetIds: ['d39t4-res-e4'] },
  },
  'd40t1-M': {
    0: { targetIds: ['d40t1-res-est'] },
    1: { targetIds: ['d40t1-res-est'] },
    2: { targetIds: ['d40t1-res-se'] },
    3: { targetIds: [] },
  },
  'd40t2-M': {
    0: { targetIds: ['d40t2-res-raw'] },
    1: { targetIds: ['d40t2-res-raw'] },
    2: { targetIds: ['d40t2-res-raw'] },
    3: { targetIds: ['d40t2-res-ppo'] },
  },
  'd40t3-M': {
    0: { targetIds: ['d40t3-res-pi'] },
    1: { targetIds: ['d40t3-res-pi'] },
    2: { targetIds: ['d40t3-res-pi'] },
    3: { targetIds: ['d40t3-res-grad'] },
  },
  'd40t4-M': {
    0: { targetIds: ['d40t4-res-init'] },
    1: { targetIds: ['d40t4-res-init'] },
    2: { targetIds: ['d40t4-res-init'] },
    3: { targetIds: ['d40t4-res-init'] },
  },
  'd41t1-M': {
    0: { targetIds: ['d41t1-res-row'] },
    1: { targetIds: ['d41t1-res-row'] },
    2: { targetIds: ['d41t1-res-row'] },
    3: { targetIds: ['d41t1-res-row'] },
  },
  'd41t2-M': {
    0: { targetIds: ['d41t2-res-p2'] },
    1: { targetIds: ['d41t2-res-p2'] },
    2: { targetIds: ['d41t2-res-mu2'] },
    3: { targetIds: ['d41t2-res-mu2'] },
  },
  'd41t3-M': {
    0: { targetIds: ['d41t3-res-db'] },
    1: { targetIds: ['d41t3-res-tv'] },
    2: { targetIds: ['d41t3-res-tv'] },
    3: { targetIds: ['d41t3-res-tv'] },
  },
  'd41t4-M': {
    0: { targetIds: ['d41t4-res-e1'] },
    1: { targetIds: ['d41t4-res-e1'] },
    2: { targetIds: ['d41t4-res-e1'] },
    3: { targetIds: ['d41t4-res-e4'] },
  },
  'd42t1-M': {
    0: { targetIds: ['d42t1-res-mk'] },
    1: { targetIds: ['d42t1-res-mk'] },
    2: { targetIds: [] },
    3: { targetIds: [] },
  },
  'd42t2-M': {
    0: { targetIds: ['d42t2-res-hf'] },
    1: { targetIds: ['d42t2-res-hf'] },
    2: { targetIds: ['d42t2-res-hf'] },
    3: { targetIds: [] },
  },
  'd42t3-M': {
    0: { targetIds: ['d42t3-res-proj'] },
    1: { targetIds: ['d42t3-res-proj'] },
    2: { targetIds: ['d42t3-res-proj'] },
    3: { targetIds: ['d42t3-res-orig'] },
  },
  'd42t4-M': {
    0: { targetIds: ['d42t4-res-shell'] },
    1: { targetIds: ['d42t4-res-shell'] },
    2: { targetIds: ['d42t4-res-shell'] },
    3: { targetIds: ['d42t4-res-slerp'] },
  },
  'd43t1-M': {
    0: { targetIds: ['d43t1-res-tower'] },
    1: { targetIds: ['d43t1-res-tower'] },
    2: { targetIds: ['d43t1-res-l2'] },
    3: { targetIds: ['d43t1-res-l2'] },
  },
  'd43t2-M': {
    0: { targetIds: ['d43t2-res-decomp'] },
    1: { targetIds: ['d43t2-res-decomp'] },
    2: { targetIds: ['d43t2-res-decomp'] },
    3: { targetIds: ['d43t2-res-tot'] },
  },
  'd43t3-M': {
    0: { targetIds: ['d43t3-res-mom'] },
    1: { targetIds: ['d43t3-res-mom'] },
    2: { targetIds: [] },
    3: { targetIds: ['d43t3-res-cgf'] },
  },
  'd43t4-M': {
    0: { targetIds: ['d43t4-res-e1'] },
    1: { targetIds: ['d43t4-res-e2'] },
    2: { targetIds: ['d43t4-res-e3'] },
    3: { targetIds: ['d43t4-res-e4'] },
  },
  'd44t1-M': {
    0: { targetIds: ['d44t1-res-ump'] },
    1: { targetIds: ['d44t1-res-ump'] },
    2: { targetIds: ['d44t1-res-ump'] },
    3: { targetIds: ['d44t1-res-auc'] },
  },
  'd44t2-M': {
    0: { targetIds: ['d44t2-res-wilks'] },
    1: { targetIds: ['d44t2-res-wilks', 'd44t2-res-aic'] },
    2: { targetIds: ['d44t2-res-wilks'] },
    3: { targetIds: ['d44t2-res-wilks'] },
  },
  'd44t3-M': {
    0: { targetIds: ['d44t3-res-bonf'] },
    1: { targetIds: ['d44t3-res-bh'] },
    2: { targetIds: ['d44t3-res-bh'] },
    3: { targetIds: ['d44t3-res-bh'] },
  },
  'd44t4-M': {
    0: { targetIds: ['d44t4-res-init'] },
    1: { targetIds: ['d44t4-res-e1'] },
    2: { targetIds: ['d44t4-res-e2'] },
    3: { targetIds: ['d44t4-res-e3', 'd44t4-res-e4'] },
  },
  'd45t1-M': {
    0: { targetIds: ['d45t1-res-flow'] },
    1: { targetIds: ['d45t1-res-flow'] },
    2: { targetIds: ['d45t1-res-schur'] },
    3: { targetIds: ['d45t1-res-schur'] },
  },
  'd45t2-M': {
    0: { targetIds: ['d45t2-res-kl'] },
    1: { targetIds: ['d45t2-res-kl'] },
    2: { targetIds: ['d45t2-res-kl'] },
    3: { targetIds: ['d45t2-res-w1'] },
  },
  'd45t3-M': {
    0: { targetIds: ['d45t3-res-var'] },
    1: { targetIds: ['d45t3-res-var'] },
    2: { targetIds: ['d45t3-res-snr'] },
    3: { targetIds: ['d45t3-res-snr'] },
  },
  'd45t4-M': {
    0: { targetIds: ['d45t4-res-e1'] },
    1: { targetIds: ['d45t4-res-e2'] },
    2: { targetIds: ['d45t4-res-e3'] },
    3: { targetIds: ['d45t4-res-e4'] },
  },
  'd46t1-M': {
    0: { targetIds: ['d46t1-res-ucurve'] },
    1: { targetIds: ['d46t1-res-ucurve'] },
    2: { targetIds: ['d46t1-res-ucurve'] },
    3: { targetIds: ['d46t1-res-bag'] },
  },
  'd46t2-M': {
    0: { targetIds: ['d46t2-res-spike'] },
    1: { targetIds: ['d46t2-res-spike'] },
    2: { targetIds: ['d46t2-res-spike'] },
    3: { targetIds: ['d46t2-res-over'] },
  },
  'd46t3-M': {
    0: { targetIds: ['d46t3-res-rad'] },
    1: { targetIds: ['d46t3-res-rad'] },
    2: { targetIds: ['d46t3-res-rad'] },
    3: { targetIds: ['d46t3-res-norm'] },
  },
  'd46t4-M': {
    0: { targetIds: ['d46t4-res-break'] },
    1: { targetIds: ['d46t4-res-break'] },
    2: { targetIds: ['d46t4-res-poly'] },
    3: { targetIds: ['d46t4-res-poly'] },
  },
  'd47t1-M': {
    0: { targetIds: ['d47t1-res-poly', 'd47t1-res-psd'] },
    1: { targetIds: ['d47t1-res-poly', 'd47t1-res-psd'] },
    2: { targetIds: ['d47t1-res-poly', 'd47t1-res-psd'] },
    3: { targetIds: [] },
  },
  'd47t2-M': {
    0: { targetIds: ['d47t2-res-rkhs', 'd47t2-res-orth'] },
    1: { targetIds: ['d47t2-res-rkhs', 'd47t2-res-orth'] },
    2: { targetIds: ['d47t2-res-rkhs', 'd47t2-res-orth'] },
    3: { targetIds: [] },
  },
  'd47t3-M': {
    0: { targetIds: ['d47t3-res-mean'] },
    1: { targetIds: ['d47t3-res-mean'] },
    2: { targetIds: ['d47t3-res-mean'] },
    3: { targetIds: ['d47t3-res-var'] },
  },
  'd47t4-M': {
    0: { targetIds: ['d47t4-res-init', 'd47t4-res-e4'] },
    1: { targetIds: ['d47t4-res-init', 'd47t4-res-e4'] },
    2: { targetIds: ['d47t4-res-init', 'd47t4-res-e4'] },
    3: { targetIds: [] },
  },
  'd48t1-M': {
    0: { targetIds: ['d48t1-res-bound'] },
    1: { targetIds: ['d48t1-res-kl'] },
    2: { targetIds: ['d48t1-res-kl'] },
    3: { targetIds: ['d48t1-res-kl'] },
  },
  'd48t2-M': {
    0: { targetIds: ['d48t2-res-beta'] },
    1: { targetIds: ['d48t2-res-opt'] },
    2: { targetIds: ['d48t2-res-beta'] },
    3: { targetIds: ['d48t2-res-opt'] },
  },
  'd48t3-M': {
    0: { targetIds: ['d48t3-res-mi'] },
    1: { targetIds: ['d48t3-res-xu'] },
    2: { targetIds: ['d48t3-res-mi'] },
    3: { targetIds: ['d48t3-res-xu'] },
  },
  'd48t4-M': {
    0: { targetIds: ['d48t4-res-e1'] },
    1: { targetIds: ['d48t4-res-e2'] },
    2: { targetIds: ['d48t4-res-e3'] },
    3: { targetIds: ['d48t4-res-e4'] },
  },
};

// Context-only tokens explicitly not used in step arithmetic (should highlight cleanly without false arrows)
export const UNUSED_DISTRACTOR_TOKENS = new Set<string>([
  'd8t4-b1',
]);

function matchesWholeToken(text: string, token: string): boolean {
  if (!token || token.length < 2) return false;
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-zA-Z0-9_])${escaped}(?:$|[^a-zA-Z0-9_])`, 'i').test(text);
}

/**
 * Builds an accurate, semantically verified dependency graph for a TopicNote so
 * every used formula term, parameter, matrix cell, and step connects only where it is mathematically derived or used.
 */
export function buildTopicTraceGraph(topic: TopicNote): TopicTraceGraph {
  const renderedIds = new Set<string>();
  const nonMatrixDisplays = new Map<string, string>();

  const registerRich = (text?: string) => {
    for (const tok of extractTokens(text)) {
      renderedIds.add(tok.id);
      if (!nonMatrixDisplays.has(tok.id)) {
        nonMatrixDisplays.set(tok.id, tok.display);
      }
    }
  };

  registerRich(topic.definition);
  registerRich(topic.roleInML);
  topic.mathWorking.explanationSteps.forEach(registerRich);
  registerRich(topic.example.problemStatement);
  registerRich(topic.example.givenValuesRich);
  registerRich(topic.example.finalConclusionRich);
  topic.recap.forEach(registerRich);

  for (const term of topic.mathWorking.clickableTerms) {
    renderedIds.add(term.id);
    nonMatrixDisplays.set(term.id, `${term.label} ${term.latex}`);
  }

  for (const mat of topic.example.matrices) {
    for (let r = 0; r < mat.values.length; r++) {
      for (let c = 0; c < (mat.values[r]?.length ?? 0); c++) {
        renderedIds.add(`${mat.tracePrefix}-r${r}c${c}`);
      }
    }
  }

  for (const wl of topic.example.weightLayers ?? []) {
    for (const w of wl.weights) {
      renderedIds.add(w.id);
      nonMatrixDisplays.set(w.id, w.symbol);
    }
    renderedIds.add(wl.bias.id);
    nonMatrixDisplays.set(wl.bias.id, wl.bias.symbol);
  }

  const stepEntries = [
    ...topic.example.steps.map((s) => {
      renderedIds.add(s.resultId);
      registerRich(s.formulaRich);
      registerRich(s.arithmeticRich);
      return {
        resultId: s.resultId,
        isEpoch: false,
        title: s.title,
        text: `${s.id} ${s.resultId} ${s.title} ${s.formulaRich} ${s.arithmeticRich} ${s.resultDisplay}`,
        inlineIds: new Set([
          ...extractTokens(s.formulaRich).map((t) => t.id),
          ...extractTokens(s.arithmeticRich).map((t) => t.id),
        ]),
      };
    }),
    ...(topic.example.epochs ?? []).flatMap((ep) =>
      ep.steps.map((s) => {
        renderedIds.add(s.resultId);
        registerRich(s.formulaRich);
        registerRich(s.arithmeticRich);
        return {
          resultId: s.resultId,
          isEpoch: true,
          title: `Epoch ${ep.epochNumber} ${s.title}`,
          text: `${s.id} ${s.resultId} Epoch ${ep.epochNumber} ${ep.title} ${s.title} ${s.formulaRich ?? ''} ${s.arithmeticRich} ${s.resultDisplay}`,
          inlineIds: new Set([
            ...extractTokens(s.formulaRich).map((t) => t.id),
            ...extractTokens(s.arithmeticRich).map((t) => t.id),
          ]),
        };
      })
    ),
  ];

  const conclusionTokens = new Set(extractTokens(topic.example.finalConclusionRich).map((t) => t.id));
  const recapTokens = new Set(topic.recap.flatMap((r) => extractTokens(r).map((t) => t.id)));

  const coreEdges: TraceEdge[] = [];
  const edgeKeys = new Set<string>();
  const incidentSet = new Set<string>();

  const addCoreEdge = (from: string, to: string) => {
    if (!from || !to || from === to) return;
    if (!renderedIds.has(from) || !renderedIds.has(to)) return;
    const key = `${from}->${to}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    coreEdges.push({ from, to });
    incidentSet.add(from);
    incidentSet.add(to);
  };

  // 0a. Authored topic traceEdges
  for (const e of topic.traceEdges) {
    addCoreEdge(e.from, e.to);
  }

  // 0b. Explicit mathematically curated topic edges
  for (const e of EXPLICIT_TOPIC_EDGES[topic.id] ?? []) {
    addCoreEdge(e.from, e.to);
  }

  // 1. Ensure calculation/epoch step results connect cleanly sequentially when not already connected
  for (let i = 0; i < stepEntries.length; i++) {
    const curr = stepEntries[i].resultId;
    if (!incidentSet.has(curr)) {
      if (i > 0) addCoreEdge(stepEntries[i - 1].resultId, curr);
      if (i + 1 < stepEntries.length) addCoreEdge(curr, stepEntries[i + 1].resultId);
    }
  }

  // 2. Any token explicitly referenced inline inside a step's formula or arithmetic connects to THAT step's result
  for (const st of stepEntries) {
    for (const inlineId of st.inlineIds) {
      addCoreEdge(inlineId, st.resultId);
    }
  }

  const firstTrainingStep = stepEntries.find((s) => s.isEpoch) ?? stepEntries[0];
  const lastStepId = stepEntries[stepEntries.length - 1]?.resultId;

  // 3. Connect remaining clickable formula terms by exact step suffix or explanation mapping
  topic.mathWorking.clickableTerms.forEach((term, idx) => {
    if (incidentSet.has(term.id) || stepEntries.length === 0) return;

    const suffix = term.id.split('-term-')[1]?.toLowerCase() ?? '';
    const latexNorm = term.latex.toLowerCase();

    let matched = stepEntries.find((st) => {
      const rid = st.resultId.toLowerCase();
      if (suffix && rid.includes(suffix)) return true;
      if (latexNorm.includes('frob') && rid.includes('frob')) return true;
      if (latexNorm.includes('w_{sn}') && rid.includes('e4')) return true;
      if (latexNorm.includes('h^{-1}') && rid.includes('e1')) return true;
      return false;
    });

    if (!matched) {
      const explIdx = topic.mathWorking.explanationSteps.findIndex((s) => s.includes(`{{${term.id}|`));
      const targetIdx =
        explIdx >= 0 && topic.mathWorking.explanationSteps.length > 1
          ? Math.min(
              stepEntries.length - 1,
              Math.round((explIdx / (topic.mathWorking.explanationSteps.length - 1)) * (stepEntries.length - 1))
            )
          : Math.min(idx, stepEntries.length - 1);
      matched = stepEntries[targetIdx];
    }

    if (matched) {
      addCoreEdge(term.id, matched.resultId);
    }
  });

  // 4. Connect remaining weights, biases, given parameters, and conclusion/recap tokens accurately
  for (const wl of topic.example.weightLayers ?? []) {
    const allLayerTokens = [...wl.weights, wl.bias];
    for (const item of allLayerTokens) {
      if (incidentSet.has(item.id) || UNUSED_DISTRACTOR_TOKENS.has(item.id) || !firstTrainingStep) continue;
      const symBase = item.symbol.replace(/[₀₁₂₃₄₅₆₇₈₉_]/g, '').toLowerCase();
      const matched =
        stepEntries.find((st) => st.inlineIds.has(item.id)) ??
        stepEntries.find((st) => matchesWholeToken(st.text, item.symbol)) ??
        (symBase.length >= 2 ? stepEntries.find((st) => matchesWholeToken(st.text, symBase)) : undefined) ??
        firstTrainingStep;
      if (matched) {
        addCoreEdge(item.id, matched.resultId);
      }
    }
  }

  for (const id of renderedIds) {
    if (isMatrixCellId(id) || incidentSet.has(id) || UNUSED_DISTRACTOR_TOKENS.has(id) || !firstTrainingStep) continue;
    if (conclusionTokens.has(id) || recapTokens.has(id)) {
      if (lastStepId) addCoreEdge(lastStepId, id);
      continue;
    }

    const disp = (nonMatrixDisplays.get(id) ?? id).split('=')[0].trim().toLowerCase();
    const matched =
      stepEntries.find((st) => st.inlineIds.has(id)) ??
      (disp.length >= 2 ? stepEntries.find((st) => matchesWholeToken(st.text, disp)) : undefined) ??
      firstTrainingStep;

    if (matched) {
      addCoreEdge(id, matched.resultId);
    }
  }

  // 5. Row-accurate matrix cell mapping (keeps matrix cell clicks accurate & avoids overloading step BFS)
  const matrixCellEdges = new Map<string, TraceEdge[]>();
  for (const mat of topic.example.matrices) {
    const explicitRowCfg = MATRIX_ROW_TARGETS[mat.tracePrefix];
    const anchorEdge = coreEdges.find((e) => e.from.startsWith(`${mat.tracePrefix}-r`));
    const defaultTarget =
      anchorEdge?.to ??
      stepEntries.find((st) => matchesWholeToken(st.text, mat.symbol))?.resultId ??
      stepEntries[0]?.resultId;

    for (let r = 0; r < mat.values.length; r++) {
      const rowCfg = explicitRowCfg?.[r];
      let targets: string[] = [];
      let colMax = (mat.values[r]?.length ?? 0) - 1;

      if (rowCfg) {
        targets = rowCfg.targetIds.filter((tid) => renderedIds.has(tid));
        if (typeof rowCfg.colMax === 'number') {
          colMax = rowCfg.colMax;
        }
      } else {
        const inlineTarget = stepEntries.find((st) => st.inlineIds.has(`${mat.tracePrefix}-r${r}c0`))?.resultId;
        const rowEdgeTarget = coreEdges.find((e) => e.from.startsWith(`${mat.tracePrefix}-r${r}c`))?.to;
        const resolved = inlineTarget ?? rowEdgeTarget ?? defaultTarget;
        if (resolved) targets = [resolved];
      }

      for (let c = 0; c <= colMax; c++) {
        const cellId = `${mat.tracePrefix}-r${r}c${c}`;
        const activeTargets = rowCfg?.colTargets
          ? (rowCfg.colTargets[c] ?? []).filter((tid) => renderedIds.has(tid))
          : targets;
        const cellTargets = activeTargets.filter((tId) => !edgeKeys.has(`${cellId}->${tId}`));
        if (cellTargets.length > 0) {
          matrixCellEdges.set(
            cellId,
            cellTargets.map((to) => ({ from: cellId, to }))
          );
        }
      }
    }
  }

  return { coreEdges, matrixCellEdges };
}

/**
 * Given a clicked token ID and the topic's dependency edges (plus optional per-cell matrix fallback edges),
 * finds direct 1-hop upstream derivations & downstream uses without exploding across unrelated epochs.
 */
export function collectConnectedTrace(
  nodeId: string,
  coreEdges: TraceEdge[],
  matrixCellEdges?: Map<string, TraceEdge[]>
): { edges: TraceEdge[]; relatedIds: string[] } {
  const extra = matrixCellEdges?.get(nodeId) ?? [];
  const allEdges = extra.length > 0 ? [...extra, ...coreEdges] : coreEdges;

  const visitedNodes = new Set<string>([nodeId]);
  const collectedEdgeKeys = new Set<string>();
  const collectedEdges: TraceEdge[] = [];

  for (const edge of allEdges) {
    if (edge.from === nodeId || edge.to === nodeId) {
      const key = `${edge.from}->${edge.to}`;
      if (!collectedEdgeKeys.has(key)) {
        collectedEdgeKeys.add(key);
        collectedEdges.push(edge);
      }
      visitedNodes.add(edge.from);
      visitedNodes.add(edge.to);
    }
  }

  return {
    edges: collectedEdges,
    relatedIds: Array.from(visitedNodes),
  };
}

export function buildBezierPath(start: Point2D, end: Point2D): string {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  // Match exit/entry orientation from getBorderAnchors (vertical when |dy| > 16, horizontal otherwise)
  if (Math.abs(dy) > 16) {
    const dir = Math.sign(dy);
    const offsetY = Math.min(115, Math.max(28, Math.abs(dy) * 0.45));
    const c1x = start.x;
    const c1y = start.y + dir * offsetY;
    const c2x = end.x;
    const c2y = end.y - dir * offsetY;
    return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  }

  const dirX = Math.sign(dx || 1);
  const offsetX = Math.min(48, Math.max(16, Math.abs(dx) * 0.25));
  const arcY = Math.min(28, Math.max(12, Math.abs(dx) * 0.12));
  const c1x = start.x + dirX * offsetX;
  const c1y = start.y - arcY;
  const c2x = end.x - dirX * offsetX;
  const c2y = end.y - arcY;

  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

/**
 * Splits a dense single-line `arithmeticRich` solution string into clean, individual equation lines
 * without breaking inside {{id|display|tag}} trace tokens, $...$ / $$...$$ math blocks, or [...] / (...) groups.
 */
export function splitArithmeticLines(text: string): string[] {
  if (!text) return [];
  const rawLines: string[] = [];
  let buf = '';
  let i = 0;
  let bracketDepth = 0;
  let parenDepth = 0;

  const flush = () => {
    const trimmed = buf.trim();
    if (trimmed) rawLines.push(trimmed);
    buf = '';
  };

  while (i < text.length) {
    // 1. Protect {{id|display|tag}} trace tokens verbatim
    if (text[i] === '{' && text[i + 1] === '{') {
      const end = text.indexOf('}}', i + 2);
      if (end !== -1) {
        buf += text.slice(i, end + 2);
        i = end + 2;
        continue;
      }
    }

    // 2. Protect $$...$$ and $...$ math blocks verbatim
    if (text[i] === '$') {
      const isDouble = text[i + 1] === '$';
      const delim = isDouble ? '$$' : '$';
      const end = text.indexOf(delim, i + delim.length);
      if (end !== -1) {
        buf += text.slice(i, end + delim.length);
        i = end + delim.length;
        continue;
      }
    }

    const ch = text[i];
    if (ch === '[') bracketDepth++;
    else if (ch === ']' && bracketDepth > 0) bracketDepth--;
    else if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;

    const atTopLevel = bracketDepth === 0 && parenDepth === 0;

    // 3. Explicit newline
    if (ch === '\n') {
      flush();
      i++;
      continue;
    }

    // 4. Pipe equation separator " | " (outside {{...}} and norms ||...||)
    if (ch === '|' && text[i - 1] === ' ' && text[i + 1] === ' ') {
      flush();
      i += 2;
      continue;
    }

    // 5. Double-space sentence break after ".", "!", or ")"
    if (
      atTopLevel &&
      (ch === '.' || ch === '!') &&
      text[i + 1] === ' ' &&
      text[i + 2] === ' '
    ) {
      buf += ch;
      flush();
      i += 2;
      while (i < text.length && text[i] === ' ') i++;
      continue;
    }

    // 6. Single-space sentence break after "]", ")", or digit-period followed by a clear new equation/clause
    if (
      atTopLevel &&
      ch === '.' &&
      text[i + 1] === ' ' &&
      /[)\]\d!]/.test(text[i - 1] ?? '') &&
      /^(?:[A-Z∇∑∥λσμ]|Step\b|Row\b|Col\b|Total\b|Full\b|Remaining\b|Ordering\b|Quadratic\b|Linear\b|Actual\b|Meanwhile\b|By\b|For\b|At\b|Notice\b|Update\b|Direct\b|Single\b)/.test(
        text.slice(i + 2)
      )
    ) {
      buf += ch;
      flush();
      i += 2;
      continue;
    }

    // 7. Top-level semicolon between independent equations
    if (atTopLevel && ch === ';' && text[i + 1] === ' ') {
      flush();
      i += 2;
      continue;
    }

    // 8. Top-level implication arrow " → " when current line already has an equation and RHS starts a result clause
    if (
      atTopLevel &&
      text.slice(i, i + 3) === ' → ' &&
      buf.includes('=') &&
      buf.trim().length >= 16 &&
      /^(?:[A-Za-z∇∑∥λσμ]|W_SN\b|L\(|T[₁₂]|g[ᵀ₀-₉]|\|\|)/.test(text.slice(i + 3))
    ) {
      flush();
      buf = '→ ';
      i += 3;
      continue;
    }

    buf += ch;
    i++;
  }

  flush();
  return rawLines;
}
