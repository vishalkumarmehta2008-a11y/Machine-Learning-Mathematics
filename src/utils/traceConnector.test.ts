import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collectConnectedTrace,
  buildBezierPath,
  splitArithmeticLines,
} from './traceConnector';

test('collectConnectedTrace finds direct 1-hop upstream derivations and downstream uses without cascading', () => {
  const edges = [
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
    { from: 'c', to: 'd' },
    { from: 'x', to: 'b' },
    { from: 'y', to: 'z' },
  ];

  const fromB = collectConnectedTrace('b', edges);
  assert.deepEqual(fromB.relatedIds.sort(), ['a', 'b', 'c', 'x']);
  assert.equal(fromB.edges.length, 3);
  assert.equal(fromB.relatedIds.includes('d'), false);

  const fromY = collectConnectedTrace('y', edges);
  assert.deepEqual(fromY.relatedIds.sort(), ['y', 'z']);
  assert.equal(fromY.edges.length, 1);
});

test('buildBezierPath produces valid SVG cubic Bezier command aligned to vertical exit', () => {
  const path = buildBezierPath({ x: 100, y: 200 }, { x: 320, y: 410 });
  assert.ok(path.startsWith('M 100.0 200.0 C 100.0 '));
  assert.ok(path.endsWith('320.0 410.0'));
});

test('collectConnectedTrace connects per-cell matrixCellEdges cleanly in 1 hop without multi-epoch explosion', () => {
  const core = [
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
  ];
  const mat = new Map([
    ['m-r2c3', [{ from: 'm-r2c3', to: 's1' }]],
  ]);
  const fromCell = collectConnectedTrace('m-r2c3', core, mat);
  assert.deepEqual(fromCell.relatedIds.sort(), ['m-r2c3', 's1']);
  assert.equal(fromCell.edges.length, 1);

  const fromStep = collectConnectedTrace('s1', core, mat);
  assert.deepEqual(fromStep.relatedIds.sort(), ['s1', 's2']);
  assert.equal(fromStep.edges.length, 1);
});

test('splitArithmeticLines splits multi-equation strings into separate lines without breaking trace tokens or brackets', () => {
  const rich =
    'μ = ({{d1t4-X-r0c0|3.0|User-Defined}} + (-1.0) + 5.0) / 3 = 2.33 | std = √(4.00 + 0.00001) = 2.00 | A = [[1, 2], [3, 4]] → L(w₀) = 2.86410.';
  const lines = splitArithmeticLines(rich);
  assert.equal(lines.length, 4);
  assert.equal(lines[0], 'μ = ({{d1t4-X-r0c0|3.0|User-Defined}} + (-1.0) + 5.0) / 3 = 2.33');
  assert.equal(lines[1], 'std = √(4.00 + 0.00001) = 2.00');
  assert.equal(lines[2], 'A = [[1, 2], [3, 4]]');
  assert.equal(lines[3], '→ L(w₀) = 2.86410.');
});
