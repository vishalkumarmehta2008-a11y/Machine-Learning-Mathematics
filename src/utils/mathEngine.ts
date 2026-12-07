import type { Matrix4x5Spec, TopicNote } from '../types/notes';

export function dot(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error(`Vector length mismatch: ${a.length} vs ${b.length}`);
  }
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += a[i] * b[i];
  }
  return sum;
}

export function normL1(v: number[]): number {
  return v.reduce((acc, val) => acc + Math.abs(val), 0);
}

export function normL2(v: number[]): number {
  return Math.sqrt(dot(v, v));
}

export function normLInf(v: number[]): number {
  return v.reduce((acc, val) => Math.max(acc, Math.abs(val)), 0);
}

export function normLp(v: number[], p: number): number {
  if (!Number.isFinite(p)) return normLInf(v);
  return Math.pow(
    v.reduce((acc, val) => acc + Math.pow(Math.abs(val), p), 0),
    1 / p
  );
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const na = normL2(a);
  const nb = normL2(b);
  if (na === 0 || nb === 0) return 0;
  return dot(a, b) / (na * nb);
}

export function rmsNorm(x: number[], gamma: number[], eps = 1e-5): { rms: number; output: number[] } {
  const meanSq = x.reduce((acc, v) => acc + v * v, 0) / x.length;
  const rms = Math.sqrt(meanSq + eps);
  const output = x.map((v, i) => (v / rms) * gamma[i]);
  return { rms, output };
}

export function layerNorm(
  x: number[],
  gamma: number[],
  beta: number[],
  eps = 1e-5
): { mean: number; variance: number; std: number; output: number[] } {
  const mean = x.reduce((acc, v) => acc + v, 0) / x.length;
  const variance = x.reduce((acc, v) => acc + (v - mean) ** 2, 0) / x.length;
  const std = Math.sqrt(variance + eps);
  const output = x.map((v, i) => ((v - mean) / std) * gamma[i] + beta[i]);
  return { mean, variance, std, output };
}

export function matVecMul(A: number[][], x: number[]): number[] {
  return A.map((row) => dot(row, x));
}

export function matMul(A: number[][], B: number[][]): number[][] {
  const rowsA = A.length;
  const colsA = A[0].length;
  const rowsB = B.length;
  const colsB = B[0].length;
  if (colsA !== rowsB) {
    throw new Error(`Matrix multiplication dimension mismatch: ${rowsA}x${colsA} * ${rowsB}x${colsB}`);
  }
  const res: number[][] = Array.from({ length: rowsA }, () => Array(colsB).fill(0));
  for (let i = 0; i < rowsA; i++) {
    for (let j = 0; j < colsB; j++) {
      let s = 0;
      for (let k = 0; k < colsA; k++) {
        s += A[i][k] * B[k][j];
      }
      res[i][j] = s;
    }
  }
  return res;
}

export function transpose(A: number[][]): number[][] {
  const rows = A.length;
  const cols = A[0].length;
  return Array.from({ length: cols }, (_, j) => Array.from({ length: rows }, (__, i) => A[i][j]));
}

export function gramSchmidt(vectors: number[][]): { u: number[][]; q: number[][]; r: number[][] } {
  const k = vectors.length;
  const d = vectors[0].length;
  const u: number[][] = [];
  const q: number[][] = [];
  const r: number[][] = Array.from({ length: k }, () => Array(k).fill(0));

  for (let i = 0; i < k; i++) {
    const v = [...vectors[i]];
    for (let j = 0; j < i; j++) {
      const projCoeff = dot(vectors[i], q[j]);
      r[j][i] = projCoeff;
      for (let m = 0; m < d; m++) {
        v[m] -= projCoeff * q[j][m];
      }
    }
    const normVal = normL2(v);
    r[i][i] = normVal;
    u.push(v);
    q.push(v.map((val) => val / normVal));
  }
  return { u, q, r };
}

export function rayleighQuotient(A: number[][], x: number[]): number {
  const Ax = matVecMul(A, x);
  return dot(x, Ax) / dot(x, x);
}

export function validateMatrix4x5(matrix: Matrix4x5Spec): { valid: boolean; reason?: string } {
  if (matrix.values.length !== 4) {
    return { valid: false, reason: `${matrix.id} has ${matrix.values.length} rows instead of 4` };
  }
  for (let r = 0; r < 4; r++) {
    if (matrix.values[r].length !== 5) {
      return { valid: false, reason: `${matrix.id} row ${r} has ${matrix.values[r].length} cols instead of 5` };
    }
  }
  const flat = matrix.values.flat();
  const unique = new Set(flat.map((n) => Number(n.toFixed(8))));
  if (unique.size !== 20) {
    return { valid: false, reason: `${matrix.id} has duplicate numbers (${unique.size}/20 unique)` };
  }
  // Check not identity-like (rows 0..3 diagonal 1s and zeros elsewhere)
  let isIdentityLike = true;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const expected = r === c ? 1 : 0;
      if (Math.abs(matrix.values[r][c] - expected) > 1e-9) {
        isIdentityLike = false;
      }
    }
  }
  if (isIdentityLike) {
    return { valid: false, reason: `${matrix.id} is an identity-like matrix` };
  }
  return { valid: true };
}

export function validateTopicIntegrity(topic: TopicNote): string[] {
  const errors: string[] = [];
  for (const m of topic.example.matrices) {
    const res = validateMatrix4x5(m);
    if (!res.valid && res.reason) errors.push(res.reason);
  }
  if (topic.example.weightLayers) {
    for (const layer of topic.example.weightLayers) {
      if (layer.weights.length < 2) {
        errors.push(`${topic.id} layer ${layer.layerName} has < 2 weights`);
      }
      const uniqueWeights = new Set(layer.weights.map((w) => Number(w.value.toFixed(8))));
      if (uniqueWeights.size !== layer.weights.length) {
        errors.push(`${topic.id} layer ${layer.layerName} has duplicate weight values`);
      }
    }
  }
  return errors;
}
