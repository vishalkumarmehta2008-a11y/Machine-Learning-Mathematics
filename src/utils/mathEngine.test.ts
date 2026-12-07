import test from 'node:test';
import assert from 'node:assert/strict';
import {
  dot,
  normL1,
  normL2,
  normLInf,
  cosineSimilarity,
  rmsNorm,
  layerNorm,
  gramSchmidt,
  matMul,
  transpose,
  rayleighQuotient,
  validateMatrix4x5,
} from './mathEngine';

test('vector norms and dot product compute accurately', () => {
  const v = [3, -4, 12];
  assert.equal(normL1(v), 19);
  assert.equal(normL2(v), 13);
  assert.equal(normLInf(v), 12);
  assert.equal(dot([1, 2, 3], [4, -5, 6]), 12);
  assert.ok(Math.abs(cosineSimilarity([1, 0, 0], [0, 1, 0])) < 1e-12);
});

test('RMSNorm and LayerNorm match reference equations', () => {
  const x = [2, -2, 4, -4, 0];
  const gamma = [1.1, 0.9, 1.2, 0.8, 1.0];
  const beta = [0.1, -0.1, 0.2, -0.2, 0.0];
  const rms = rmsNorm(x, gamma, 0);
  // meanSq = (4 + 4 + 16 + 16 + 0)/5 = 8 -> rms = sqrt(8)
  assert.ok(Math.abs(rms.rms - Math.sqrt(8)) < 1e-12);
  assert.ok(Math.abs(rms.output[0] - (2 / Math.sqrt(8)) * 1.1) < 1e-12);

  const ln = layerNorm(x, gamma, beta, 0);
  assert.ok(Math.abs(ln.mean - 0) < 1e-12);
  assert.ok(Math.abs(ln.variance - 8) < 1e-12);
});

test('Gram-Schmidt produces orthonormal vectors and exact QR reconstruction', () => {
  const cols = [
    [1, 1, 0, 0],
    [1, 0, 1, 0],
    [0, 1, 1, 1],
  ];
  const { q, r } = gramSchmidt(cols);
  // Check orthonormality
  for (let i = 0; i < q.length; i++) {
    assert.ok(Math.abs(normL2(q[i]) - 1) < 1e-10);
    for (let j = i + 1; j < q.length; j++) {
      assert.ok(Math.abs(dot(q[i], q[j])) < 1e-10);
    }
  }
  const Qmat = transpose(q);
  const A_reconstructed = matMul(Qmat, r);
  const A_orig = transpose(cols);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      assert.ok(Math.abs(A_reconstructed[i][j] - A_orig[i][j]) < 1e-10);
    }
  }
});

test('Rayleigh quotient stays bounded by eigenvalues', () => {
  const A = [
    [5, 0, 0],
    [0, 3, 0],
    [0, 0, 1],
  ];
  const rq = rayleighQuotient(A, [1, 2, 2]);
  assert.ok(rq >= 1 && rq <= 5);
  assert.ok(Math.abs(rq - (5 + 12 + 4) / 9) < 1e-12);
});

test('validateMatrix4x5 enforces 4x5 shape, 20 unique entries, and non-identity', () => {
  const validMatrix = {
    id: 'm1',
    symbol: 'A',
    label: 'Test',
    rowLabels: ['r1', 'r2', 'r3', 'r4'],
    colLabels: ['c1', 'c2', 'c3', 'c4', 'c5'],
    values: [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
    ],
    tag: 'User-Defined' as const,
    tracePrefix: 'm1',
  };
  assert.equal(validateMatrix4x5(validMatrix).valid, true);

  const dupMatrix = {
    ...validMatrix,
    values: [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 1],
    ],
  };
  assert.equal(validateMatrix4x5(dupMatrix).valid, false);
});
