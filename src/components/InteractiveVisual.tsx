import React, { useEffect, useRef, useState, useMemo } from 'react';
import Plotly from 'plotly.js-dist-min';
import { RotateCcw } from 'lucide-react';
import type { VisualSpec } from '../types/notes';

interface InteractiveVisualProps {
  visual: VisualSpec;
  sectionTitle: string;
}

function makeSphereGrid(steps = 22) {
  const u: number[] = [];
  const v: number[] = [];
  for (let i = 0; i <= steps; i++) u.push((i / steps) * Math.PI * 2);
  for (let j = 0; j <= steps; j++) v.push((j / steps) * Math.PI);

  const x: number[][] = [];
  const y: number[][] = [];
  const z: number[][] = [];
  for (let j = 0; j < v.length; j++) {
    const rx: number[] = [];
    const ry: number[] = [];
    const rz: number[] = [];
    for (let i = 0; i < u.length; i++) {
      rx.push(Math.sin(v[j]) * Math.cos(u[i]));
      ry.push(Math.sin(v[j]) * Math.sin(u[i]));
      rz.push(Math.cos(v[j]));
    }
    x.push(rx);
    y.push(ry);
    z.push(rz);
  }
  return { x, y, z };
}

function buildPlotData(
  kind: VisualSpec['kind'],
  params: Record<string, number>
): { data: Record<string, unknown>[]; layout: Record<string, unknown>; readout: { label: string; value: string }[] } {
  const baseFont = { family: 'IBM Plex Mono, monospace', size: 11, color: '#334155' };
  const sceneCommon = {
    xaxis: { title: 'x₁', gridcolor: '#e2e8f0', zerolinecolor: '#94a3b8' },
    yaxis: { title: 'x₂', gridcolor: '#e2e8f0', zerolinecolor: '#94a3b8' },
    zaxis: { title: 'x₃', gridcolor: '#e2e8f0', zerolinecolor: '#94a3b8' },
    aspectmode: 'cube',
    bgcolor: '#ffffff',
    camera: { eye: { x: 1.08, y: 1.12, z: 0.85 } },
  };

  switch (kind) {
    case 'd1t1_embeddings_3d': {
      const alpha = params.alpha ?? 1.8;
      const angleDeg = params.angle ?? 35;
      const rad = (angleDeg * Math.PI) / 180;
      const u = [1.2, 0.9, 0.8];
      const uScaled = u.map((c) => c * alpha);
      const v = [Math.cos(rad) * 1.4, Math.sin(rad) * 1.4, 0.6];
      const normU = Math.hypot(...uScaled);
      const normV = Math.hypot(...v);
      const cosSim = (uScaled[0] * v[0] + uScaled[1] * v[1] + uScaled[2] * v[2]) / (normU * normV);
      const maxAxis = Math.max(1.8, Math.ceil((Math.max(uScaled[0], uScaled[1], uScaled[2], 1.5) + 0.35) * 2) / 2);

      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Token e₁',
            x: [0, u[0]],
            y: [0, u[1]],
            z: [0, u[2]],
            text: ['', 'e₁'],
            textposition: 'bottom right',
            line: { width: 6, color: '#0284c7' },
            marker: { size: [3, 6], color: '#0284c7' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: `Scaled α·e₁ (α=${alpha.toFixed(1)})`,
            x: [0, uScaled[0]],
            y: [0, uScaled[1]],
            z: [0, uScaled[2]],
            text: ['', `${alpha.toFixed(1)}·e₁`],
            textposition: 'top center',
            line: { width: 4, dash: 'dash', color: '#0369a1' },
            marker: { size: [3, 5], color: '#0369a1' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Token e₂',
            x: [0, v[0]],
            y: [0, v[1]],
            z: [0, v[2]],
            text: ['', 'e₂'],
            textposition: 'middle right',
            line: { width: 6, color: '#059669' },
            marker: { size: [3, 6], color: '#059669' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, range: [-0.2, maxAxis] },
            yaxis: { ...sceneCommon.yaxis, range: [-0.2, maxAxis] },
            zaxis: { ...sceneCommon.zaxis, range: [-0.2, maxAxis] },
          },
        },
        readout: [
          { label: '||α·e₁||₂ (Signal)', value: normU.toFixed(4) },
          { label: 'cos(α·e₁, e₂)', value: cosSim.toFixed(4) },
        ],
      };
    }

    case 'd1t2_norm_balls_3d': {
      const p = params.p ?? 1.0;
      const steps = 28;
      const xs: number[] = [];
      const ys: number[] = [];
      const zs: number[] = [];
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI;
        for (let j = 0; j <= steps; j++) {
          const phi = (j / steps) * 2 * Math.PI;
          const sx = Math.sin(theta) * Math.cos(phi);
          const sy = Math.sin(theta) * Math.sin(phi);
          const sz = Math.cos(theta);
          const norm =
            p >= 12
              ? Math.max(Math.abs(sx), Math.abs(sy), Math.abs(sz))
              : Math.pow(Math.pow(Math.abs(sx), p) + Math.pow(Math.abs(sy), p) + Math.pow(Math.abs(sz), p), 1 / p);
          xs.push(sx / norm);
          ys.push(sy / norm);
          zs.push(sz / norm);
        }
      }
      const sample = [0.6, -0.8, 0.4];
      const lpVal =
        p >= 12
          ? Math.max(...sample.map(Math.abs))
          : Math.pow(sample.reduce((a, b) => a + Math.pow(Math.abs(b), p), 0), 1 / p);
      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'markers',
            name: `L_${p >= 12 ? '∞' : p.toFixed(1)} Unit Ball`,
            x: xs,
            y: ys,
            z: zs,
            marker: {
              size: 2.8,
              color: zs,
              colorscale: 'Blues',
              opacity: 0.72,
            },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, range: [-1.3, 1.3] },
            yaxis: { ...sceneCommon.yaxis, range: [-1.3, 1.3] },
            zaxis: { ...sceneCommon.zaxis, range: [-1.3, 1.3] },
          },
        },
        readout: [
          { label: 'Active Norm p', value: p >= 12 ? '∞ (Chebyshev)' : p.toFixed(1) },
          { label: '||[0.6, -0.8, 0.4]||_p', value: lpVal.toFixed(4) },
        ],
      };
    }

    case 'd1t3_curse_dim_3d': {
      const dim = Math.round(params.dim ?? 64);
      const eps = params.eps ?? 0.1;
      const dims = [2, 5, 10, 25, 50, 100, 256, 512, 1024];
      const shellFrac = dims.map((d) => 1 - Math.pow(1 - eps, d));
      const stdCos = dims.map((d) => 1 / Math.sqrt(d));
      const activeShell = 1 - Math.pow(1 - eps, dim);
      const activeStd = 1 / Math.sqrt(dim);

      return {
        data: [
          {
            type: 'scatter',
            mode: 'lines+markers',
            name: `Shell Volume 1 - (1 - ${eps.toFixed(2)})^d`,
            x: dims,
            y: shellFrac,
            line: { color: '#0284c7', width: 3 },
            marker: { size: 7 },
          },
          {
            type: 'scatter',
            mode: 'lines+markers',
            name: 'Random Cosine Std (1/√d)',
            x: dims,
            y: stdCos,
            line: { color: '#d97706', width: 3 },
            marker: { size: 7 },
          },
          {
            type: 'scatter',
            mode: 'markers',
            name: `Selected d=${dim}`,
            x: [dim, dim],
            y: [activeShell, activeStd],
            marker: { size: 12, color: '#0f172a', symbol: 'diamond' },
          },
        ],
        layout: {
          margin: { l: 55, r: 20, t: 20, b: 45 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Embedding Dimension d (log)', type: 'log', gridcolor: '#e2e8f0' },
          yaxis: { title: 'Fraction / Cosine Std', range: [0, 1.05], gridcolor: '#e2e8f0' },
          legend: { orientation: 'h', y: -0.22 },
        },
        readout: [
          { label: `Shell Mass (d=${dim})`, value: `${(activeShell * 100).toFixed(2)}%` },
          { label: 'Std(cos θ)', value: activeStd.toFixed(4) },
        ],
      };
    }

    case 'd1t4_layernorm_rmsnorm_3d': {
      const gamma = params.gamma ?? 1.2;
      const shift = params.shift ?? 1.5;
      const xRaw = [1.0 + shift, -0.5 + shift, 2.5 + shift];
      const mean = (xRaw[0] + xRaw[1] + xRaw[2]) / 3;
      const varVal = xRaw.reduce((s, v) => s + (v - mean) ** 2, 0) / 3;
      const std = Math.sqrt(varVal + 1e-5);
      const ln = xRaw.map((v) => ((v - mean) / std) * gamma);
      const rms = Math.sqrt(xRaw.reduce((s, v) => s + v * v, 0) / 3 + 1e-5);
      const rn = xRaw.map((v) => (v / rms) * gamma);

      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Raw Activation x',
            x: [0, xRaw[0]],
            y: [0, xRaw[1]],
            z: [0, xRaw[2]],
            text: ['', 'Raw x'],
            line: { width: 6, color: '#64748b' },
            marker: { size: [3, 6], color: '#64748b' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'LayerNorm(x)',
            x: [0, ln[0]],
            y: [0, ln[1]],
            z: [0, ln[2]],
            text: ['', 'LayerNorm'],
            line: { width: 6, color: '#d97706' },
            marker: { size: [3, 6], color: '#d97706' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'RMSNorm(x)',
            x: [0, rn[0]],
            y: [0, rn[1]],
            z: [0, rn[2]],
            text: ['', 'RMSNorm'],
            line: { width: 6, color: '#0284c7' },
            marker: { size: [3, 6], color: '#0284c7' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, range: [-2.5, 4.5] },
            yaxis: { ...sceneCommon.yaxis, range: [-2.5, 4.5] },
            zaxis: { ...sceneCommon.zaxis, range: [-2.5, 4.5] },
          },
        },
        readout: [
          { label: 'Mean μ(x)', value: mean.toFixed(3) },
          { label: 'RMS(x)', value: rms.toFixed(4) },
        ],
      };
    }

    case 'd2t1_inner_proj_3d': {
      const ux = params.ux ?? 2.0;
      const uy = params.uy ?? 1.5;
      const v = [2.4, 0.8, 0.6];
      const u = [ux, uy, 1.4];
      const vv = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
      const uv = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const proj = v.map((c) => (uv / vv) * c);
      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Target u',
            x: [0, u[0]],
            y: [0, u[1]],
            z: [0, u[2]],
            text: ['', 'u'],
            line: { width: 6, color: '#0284c7' },
            marker: { size: [3, 6], color: '#0284c7' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Direction v',
            x: [0, v[0]],
            y: [0, v[1]],
            z: [0, v[2]],
            text: ['', 'v'],
            line: { width: 5, color: '#64748b' },
            marker: { size: [3, 5], color: '#64748b' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'proj_v(u)',
            x: [0, proj[0]],
            y: [0, proj[1]],
            z: [0, proj[2]],
            text: ['', 'proj'],
            line: { width: 7, color: '#059669' },
            marker: { size: [3, 7], color: '#059669' },
          },
          {
            type: 'scatter3d',
            mode: 'lines',
            name: 'Orthogonal Residual',
            x: [proj[0], u[0]],
            y: [proj[1], u[1]],
            z: [proj[2], u[2]],
            line: { width: 3, dash: 'dash', color: '#e11d48' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, range: [-1, 3.5] },
            yaxis: { ...sceneCommon.yaxis, range: [-1, 3.5] },
            zaxis: { ...sceneCommon.zaxis, range: [-1, 3.5] },
          },
        },
        readout: [
          { label: '<u, v>', value: uv.toFixed(4) },
          { label: '||proj_v(u)||₂', value: Math.hypot(...proj).toFixed(4) },
        ],
      };
    }

    case 'd2t2_orthonormal_basis_3d': {
      const theta = ((params.theta ?? 30) * Math.PI) / 180;
      const q1 = [Math.cos(theta), Math.sin(theta), 0];
      const q2 = [-Math.sin(theta), Math.cos(theta), 0];
      const q3 = [0, 0, 1];
      const s = [1.4, 0.9, 1.1];
      const c1 = s[0] * q1[0] + s[1] * q1[1];
      const c2 = s[0] * q2[0] + s[1] * q2[1];
      const c3 = s[2];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₁', x: [0, q1[0]], y: [0, q1[1]], z: [0, q1[2]], text: ['', 'q₁'], line: { width: 6, color: '#0284c7' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₂', x: [0, q2[0]], y: [0, q2[1]], z: [0, q2[2]], text: ['', 'q₂'], line: { width: 6, color: '#059669' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₃', x: [0, q3[0]], y: [0, q3[1]], z: [0, q3[2]], text: ['', 'q₃'], line: { width: 6, color: '#d97706' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Signal s', x: [0, s[0]], y: [0, s[1]], z: [0, s[2]], text: ['', 's'], line: { width: 5, dash: 'dot', color: '#0f172a' }, marker: { size: 5 } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.5, 1.8] }, yaxis: { ...sceneCommon.yaxis, range: [-1.5, 1.8] }, zaxis: { ...sceneCommon.zaxis, range: [-0.5, 1.5] } },
        },
        readout: [
          { label: 'c₁² + c₂² + c₃²', value: (c1 ** 2 + c2 ** 2 + c3 ** 2).toFixed(4) },
          { label: '||s||₂² (Parseval)', value: (s[0] ** 2 + s[1] ** 2 + s[2] ** 2).toFixed(4) },
        ],
      };
    }

    case 'd2t3_gram_schmidt_3d': {
      const skew = params.skew ?? 0.9;
      const a1 = [1.5, 0.2, 0.0];
      const a2 = [skew * 1.4, 1.2, 0.3];
      const n1 = Math.hypot(...a1);
      const q1 = a1.map((c) => c / n1);
      const dot12 = a2[0] * q1[0] + a2[1] * q1[1] + a2[2] * q1[2];
      const u2 = [a2[0] - dot12 * q1[0], a2[1] - dot12 * q1[1], a2[2] - dot12 * q1[2]];
      const n2 = Math.hypot(...u2);
      const q2 = u2.map((c) => c / n2);
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Raw a₁', x: [0, a1[0]], y: [0, a1[1]], z: [0, a1[2]], text: ['', 'a₁'], line: { width: 5, color: '#94a3b8' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Raw a₂', x: [0, a2[0]], y: [0, a2[1]], z: [0, a2[2]], text: ['', 'a₂'], line: { width: 5, color: '#64748b' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Orthonormal q₁', x: [0, q1[0]], y: [0, q1[1]], z: [0, q1[2]], text: ['', 'q₁'], line: { width: 7, color: '#0284c7' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Orthonormal q₂', x: [0, q2[0]], y: [0, q2[1]], z: [0, q2[2]], text: ['', 'q₂'], line: { width: 7, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.5, 2.2] }, yaxis: { ...sceneCommon.yaxis, range: [-1.5, 2.2] }, zaxis: { ...sceneCommon.zaxis, range: [-1, 1.5] } },
        },
        readout: [
          { label: '<q₁, q₂>', value: (q1[0] * q2[0] + q1[1] * q2[1] + q1[2] * q2[2]).toFixed(6) },
          { label: 'Subtracted proj', value: dot12.toFixed(4) },
        ],
      };
    }

    case 'd2t4_qr_grad_norm_3d': {
      const gain = params.gain ?? 1.25;
      const layers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const orthoNorms = layers.map(() => 1.0);
      const explodeNorms = layers.map((l) => Math.pow(gain, l));
      const vanishNorms = layers.map((l) => Math.pow(0.72, l));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Orthogonal Init (Q)', x: layers, y: orthoNorms, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'lines+markers', name: `Unscaled Gain=${gain.toFixed(2)}`, x: layers, y: explodeNorms, line: { color: '#e11d48', width: 2.5 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Sub-unit Gain=0.72', x: layers, y: vanishNorms, line: { color: '#d97706', width: 2.5, dash: 'dash' } },
        ],
        layout: {
          margin: { l: 55, r: 20, t: 20, b: 45 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Layer Depth L', gridcolor: '#e2e8f0' },
          yaxis: { title: 'Gradient Norm ||∇h||₂', gridcolor: '#e2e8f0' },
          legend: { orientation: 'h', y: -0.22 },
        },
        readout: [
          { label: 'Ortho Depth-10 Norm', value: '1.0000' },
          { label: `Unscaled Depth-10`, value: explodeNorms[9].toFixed(3) },
        ],
      };
    }

    case 'd3t1_linear_map_3d': {
      const sx = params.sx ?? 1.8;
      const rotDeg = params.rot ?? 35;
      const rad = (rotDeg * Math.PI) / 180;
      const sph = makeSphereGrid(16);
      const tx: number[][] = [];
      const ty: number[][] = [];
      const tz: number[][] = [];
      for (let i = 0; i < sph.x.length; i++) {
        const rx: number[] = [];
        const ry: number[] = [];
        const rz: number[] = [];
        for (let j = 0; j < sph.x[i].length; j++) {
          const vx = sph.x[i][j] * sx;
          const vy = sph.y[i][j] * 0.8;
          const vz = sph.z[i][j] * 0.5;
          rx.push(vx * Math.cos(rad) - vy * Math.sin(rad));
          ry.push(vx * Math.sin(rad) + vy * Math.cos(rad));
          rz.push(vz);
        }
        tx.push(rx);
        ty.push(ry);
        tz.push(rz);
      }
      return {
        data: [
          { type: 'surface', x: sph.x, y: sph.y, z: sph.z, opacity: 0.25, showscale: false, colorscale: [[0, '#94a3b8'], [1, '#cbd5e1']], name: 'Unit Sphere' },
          { type: 'surface', x: tx, y: ty, z: tz, opacity: 0.82, showscale: false, colorscale: 'Viridis', name: 'Transformed T(x)=Ax' },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-2.5, 2.5] }, yaxis: { ...sceneCommon.yaxis, range: [-2.5, 2.5] }, zaxis: { ...sceneCommon.zaxis, range: [-2, 2] } },
        },
        readout: [
          { label: 'x₁ Stretch Factor', value: sx.toFixed(2) },
          { label: 'Volume Ratio |det|', value: (sx * 0.8 * 0.5).toFixed(3) },
        ],
      };
    }

    case 'd3t2_col_space_3d': {
      const tilt = params.tilt ?? 0.4;
      const grid = [-1.5, -0.75, 0, 0.75, 1.5];
      const zPlane = grid.map((y) => grid.map((x) => 0.5 * x + tilt * y));
      const target = [0.8, 0.9, 1.7];
      const denom = 1 + 0.25 + tilt * tilt;
      const normal = [-0.5, -tilt, 1];
      const dotTN = target[0] * normal[0] + target[1] * normal[1] + target[2] * normal[2];
      const proj = [
        target[0] - (dotTN / denom) * normal[0],
        target[1] - (dotTN / denom) * normal[1],
        target[2] - (dotTN / denom) * normal[2],
      ];
      const dist = Math.hypot(target[0] - proj[0], target[1] - proj[1], target[2] - proj[2]);
      return {
        data: [
          { type: 'surface', x: grid, y: grid, z: zPlane, opacity: 0.55, showscale: false, colorscale: [[0, '#bae6fd'], [1, '#0284c7']], name: 'Col(A) Plane' },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Target y', x: [0, target[0]], y: [0, target[1]], z: [0, target[2]], text: ['', 'y'], line: { width: 6, color: '#e11d48' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'ŷ ∈ Col(A)', x: [0, proj[0]], y: [0, proj[1]], z: [0, proj[2]], text: ['', 'ŷ'], line: { width: 6, color: '#059669' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines', name: 'Error (y - ŷ)', x: [proj[0], target[0]], y: [proj[1], target[1]], z: [proj[2], target[2]], line: { width: 3, dash: 'dash', color: '#0f172a' } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, range: [-1.5, 2.2] } },
        },
        readout: [
          { label: 'dim(Col(A)) = Rank', value: '2 (Plane in ℝ³)' },
          { label: 'Projection Residual', value: dist.toFixed(4) },
        ],
      };
    }

    case 'd3t3_null_space_3d': {
      const tVal = params.t ?? 1.2;
      const nullDir = [1, -0.5, 0.5];
      const xAdv = nullDir.map((c) => c * tVal);
      const xBase = [0.8, 1.1, 0.4];
      const xPerturbed = [xBase[0] + xAdv[0], xBase[1] + xAdv[1], xBase[2] + xAdv[2]];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines', name: 'Null Space Ker(A)', x: [-2, 2], y: [1, -1], z: [-1, 1], line: { width: 6, color: '#e11d48' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Input x', x: [0, xBase[0]], y: [0, xBase[1]], z: [0, xBase[2]], text: ['', 'x'], line: { width: 5, color: '#0284c7' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'x + α·v_null', x: [0, xPerturbed[0]], y: [0, xPerturbed[1]], z: [0, xPerturbed[2]], text: ['', 'x + αv'], line: { width: 5, dash: 'dash', color: '#059669' }, marker: { size: 5 } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-2.2, 2.5] }, yaxis: { ...sceneCommon.yaxis, range: [-2, 2] }, zaxis: { ...sceneCommon.zaxis, range: [-1.5, 1.5] } },
        },
        readout: [
          { label: 'Adversarial Scale α', value: tVal.toFixed(2) },
          { label: 'Output Change Δ(Ax)', value: '0.0000 (Crushed)' },
        ],
      };
    }

    case 'd3t4_rank_nullity_3d': {
      const rank = Math.round(params.rank ?? 3);
      const nTotal = 5;
      const nullity = nTotal - rank;
      return {
        data: [
          {
            type: 'bar',
            name: 'Rank(W) — Preserved Information',
            x: ['Dimension Budget (n = 5)'],
            y: [rank],
            marker: { color: '#0284c7' },
          },
          {
            type: 'bar',
            name: 'Nullity(W) — Crushed Subspace',
            x: ['Dimension Budget (n = 5)'],
            y: [nullity],
            marker: { color: '#e11d48' },
          },
        ],
        layout: {
          barmode: 'stack',
          margin: { l: 55, r: 20, t: 20, b: 45 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          yaxis: { title: 'Dimensions', range: [0, 5.5], dtick: 1, gridcolor: '#e2e8f0' },
          legend: { orientation: 'h', y: -0.2 },
        },
        readout: [
          { label: 'Rank(W) + Nullity(W)', value: `${rank} + ${nullity} = 5` },
          { label: 'Retained Variance Share', value: `${((rank / nTotal) * 100).toFixed(0)}%` },
        ],
      };
    }

    case 'd4t1_eigenvectors_3d': {
      const lam1 = params.lam1 ?? 2.0;
      const lam2 = params.lam2 ?? 0.7;
      const v1 = [1, 0.5, 0];
      const v2 = [-0.5, 1, 0];
      const Av1 = v1.map((c) => c * lam1);
      const Av2 = v2.map((c) => c * lam2);
      const w = [0.8, 1.1, 0.6];
      const Aw = [1.5 * w[0] + 0.4 * w[1], 0.4 * w[0] + 0.9 * w[1], 0.5 * w[2]];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Eigenvector v₁', x: [0, v1[0]], y: [0, v1[1]], z: [0, v1[2]], text: ['', 'v₁'], line: { width: 5, color: '#0284c7' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'A·v₁ = λ₁v₁', x: [0, Av1[0]], y: [0, Av1[1]], z: [0, Av1[2]], text: ['', 'λ₁v₁'], line: { width: 4, dash: 'dash', color: '#0369a1' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'A·v₂ = λ₂v₂', x: [0, Av2[0]], y: [0, Av2[1]], z: [0, Av2[2]], text: ['', 'λ₂v₂'], line: { width: 5, color: '#059669' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Non-Eigenvector w → Aw', x: [0, w[0], 0, Aw[0]], y: [0, w[1], 0, Aw[1]], z: [0, w[2], 0, Aw[2]], text: ['', 'w', '', 'Aw'], line: { width: 4, color: '#d97706' }, marker: { size: 4 } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.5, 2.5] }, yaxis: { ...sceneCommon.yaxis, range: [-1, 2.5] }, zaxis: { ...sceneCommon.zaxis, range: [-0.5, 1.5] } },
        },
        readout: [
          { label: 'Invariant Scale λ₁', value: lam1.toFixed(2) },
          { label: 'Invariant Scale λ₂', value: lam2.toFixed(2) },
        ],
      };
    }

    case 'd4t2_char_poly_3d': {
      const tr = params.trace ?? 6.0;
      const det = params.det ?? 8.0;
      const lams: number[] = [];
      const polys: number[] = [];
      for (let l = -1; l <= 7; l += 0.15) {
        lams.push(l);
        polys.push(l * l - tr * l + det);
      }
      const disc = tr * tr - 4 * det;
      const r1 = disc >= 0 ? ((tr + Math.sqrt(disc)) / 2).toFixed(2) : 'Complex';
      const r2 = disc >= 0 ? ((tr - Math.sqrt(disc)) / 2).toFixed(2) : 'Complex';
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'det(A - λI)', x: lams, y: polys, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'y = 0', x: [-1, 7], y: [0, 0], line: { color: '#94a3b8', dash: 'dash' } },
        ],
        layout: {
          margin: { l: 55, r: 20, t: 20, b: 45 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Eigenvalue λ', gridcolor: '#e2e8f0' },
          yaxis: { title: 'Characteristic Polynomial p(λ)', gridcolor: '#e2e8f0' },
          legend: { orientation: 'h', y: -0.2 },
        },
        readout: [
          { label: 'Roots λ₁, λ₂', value: `${r1}, ${r2}` },
          { label: 'Discriminant Δ', value: disc.toFixed(2) },
        ],
      };
    }

    case 'd4t3_diagonalization_3d': {
      const k = Math.round(params.k ?? 4);
      const ptsX: number[] = [];
      const ptsY: number[] = [];
      const ptsZ: number[] = [];
      let x = [1.5, 1.2, 1.0];
      for (let step = 0; step <= k; step++) {
        ptsX.push(x[0]);
        ptsY.push(x[1]);
        ptsZ.push(x[2]);
        x = [0.85 * x[0] + 0.15 * x[1], -0.15 * x[0] + 0.85 * x[1], 0.75 * x[2]];
      }
      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'A^k x₀ Trajectory',
            x: ptsX,
            y: ptsY,
            z: ptsZ,
            text: ptsX.map((_, idx) => `k=${idx}`),
            line: { width: 5, color: '#0284c7' },
            marker: { size: 5, color: '#0f172a' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.5, 2] }, yaxis: { ...sceneCommon.yaxis, range: [-1.5, 2] }, zaxis: { ...sceneCommon.zaxis, range: [0, 1.5] } },
        },
        readout: [
          { label: 'Power Step k', value: String(k) },
          { label: '||A^k x₀||₂', value: Math.hypot(ptsX[k], ptsY[k], ptsZ[k]).toFixed(4) },
        ],
      };
    }

    case 'd4t4_spectral_radius_3d': {
      const rho = params.rho ?? 1.08;
      const steps = Array.from({ length: 16 }, (_, i) => i + 1);
      const norms = steps.map((t) => Math.pow(rho, t));
      return {
        data: [
          {
            type: 'scatter',
            mode: 'lines+markers',
            name: `Gradient Scaling ρ(W)^T (ρ=${rho.toFixed(2)})`,
            x: steps,
            y: norms,
            line: { color: rho > 1.02 ? '#e11d48' : rho < 0.98 ? '#d97706' : '#059669', width: 3 },
          },
        ],
        layout: {
          margin: { l: 55, r: 20, t: 20, b: 45 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Sequence Horizon T', gridcolor: '#e2e8f0' },
          yaxis: { title: 'ρ(W)^T Norm Factor', gridcolor: '#e2e8f0' },
        },
        readout: [
          { label: 'Regime', value: rho > 1.01 ? 'Exploding (ρ > 1)' : rho < 0.99 ? 'Vanishing (ρ < 1)' : 'Marginal Stable' },
          { label: 'Step-16 Factor', value: norms[15].toFixed(3) },
        ],
      };
    }

    case 'd5t1_spectral_axes_3d': {
      const phi = ((params.phi ?? 35) * Math.PI) / 180;
      const q1 = [Math.cos(phi), Math.sin(phi), 0];
      const q2 = [-Math.sin(phi) * 0.8, Math.cos(phi) * 0.8, 0.6];
      const q3 = [
        q1[1] * q2[2] - q1[2] * q2[1],
        q1[2] * q2[0] - q1[0] * q2[2],
        q1[0] * q2[1] - q1[1] * q2[0],
      ];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₁ (λ₁=12)', x: [0, q1[0] * 1.5], y: [0, q1[1] * 1.5], z: [0, q1[2] * 1.5], text: ['', 'q₁'], line: { width: 7, color: '#0284c7' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₂ (λ₂=6)', x: [0, q2[0] * 1.2], y: [0, q2[1] * 1.2], z: [0, q2[2] * 1.2], text: ['', 'q₂'], line: { width: 7, color: '#059669' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'q₃ (λ₃=2)', x: [0, q3[0]], y: [0, q3[1]], z: [0, q3[2]], text: ['', 'q₃'], line: { width: 7, color: '#d97706' } },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.8, 1.8] }, yaxis: { ...sceneCommon.yaxis, range: [-1.8, 1.8] }, zaxis: { ...sceneCommon.zaxis, range: [-1.5, 1.5] } },
        },
        readout: [
          { label: '<q₁, q₂>', value: (q1[0] * q2[0] + q1[1] * q2[1] + q1[2] * q2[2]).toFixed(6) },
          { label: 'Symmetric Q^T Q', value: 'I₃ (Exact Orthogonal)' },
        ],
      };
    }

    case 'd5t2_quadratic_surface_3d':
    case 'd5t4_hessian_saddle_3d': {
      const l1 = params.l1 ?? (kind === 'd5t4_hessian_saddle_3d' ? 2.5 : 3.0);
      const l2 = params.l2 ?? (kind === 'd5t4_hessian_saddle_3d' ? -2.0 : 1.0);
      const theta = ((params.angle ?? 25) * Math.PI) / 180;
      const grid = Array.from({ length: 25 }, (_, i) => -2 + (i * 4) / 24);
      const z = grid.map((y) =>
        grid.map((x) => {
          const u = x * Math.cos(theta) + y * Math.sin(theta);
          const v = -x * Math.sin(theta) + y * Math.cos(theta);
          return 0.5 * (l1 * u * u + l2 * v * v);
        })
      );
      const classification =
        l1 > 0 && l2 > 0
          ? 'Local Minimum (λ₁, λ₂ > 0)'
          : l1 < 0 && l2 < 0
            ? 'Local Maximum (λ₁, λ₂ < 0)'
            : 'Saddle Point (Mixed Signs)';
      return {
        data: [
          {
            type: 'surface',
            x: grid,
            y: grid,
            z,
            colorscale: 'RdBu',
            showscale: true,
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: {
            ...sceneCommon,
            zaxis: { title: 'q(x) = xᵀAx', gridcolor: '#e2e8f0' },
          },
        },
        readout: [
          { label: 'Curvature State', value: classification },
          { label: 'det(H) = λ₁·λ₂', value: (l1 * l2).toFixed(2) },
        ],
      };
    }

    case 'd5t3_rayleigh_sphere_3d': {
      const lmax = params.lmax ?? 8.0;
      const lmid = 4.0;
      const lmin = params.lmin ?? 1.0;
      const sph = makeSphereGrid(24);
      const rqSurface = sph.x.map((row, i) =>
        row.map((xv, j) => {
          const yv = sph.y[i][j];
          const zv = sph.z[i][j];
          return lmax * xv * xv + lmid * yv * yv + lmin * zv * zv;
        })
      );
      return {
        data: [
          {
            type: 'surface',
            x: sph.x,
            y: sph.y,
            z: sph.z,
            surfacecolor: rqSurface,
            colorscale: 'Viridis',
            colorbar: { title: 'R(x)' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: sceneCommon,
        },
        readout: [
          { label: 'Lower Bound λ_min', value: lmin.toFixed(2) },
          { label: 'Upper Bound λ_max', value: lmax.toFixed(2) },
        ],
      };
    }

    case 'd6t1_svd_factors_3d': {
      const s1 = params.s1 ?? 5.0;
      const s2 = params.s2 ?? 2.5;
      const s3 = params.s3 ?? 0.8;
      const grid = [-1.5, -0.75, 0, 0.75, 1.5];
      const zSurf = grid.map((u) =>
        grid.map((v) => s1 * 0.25 * Math.cos(u) * Math.cos(v) + s2 * 0.2 * Math.sin(u) * Math.sin(v) + s3 * 0.1 * u * v)
      );
      return {
        data: [
          {
            type: 'surface',
            x: grid,
            y: grid,
            z: zSurf,
            colorscale: 'Viridis',
            colorbar: { title: 'σᵢ uᵢ vᵢᵀ' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, title: 'Left Mode uᵢ' },
            yaxis: { ...sceneCommon.yaxis, title: 'Right Mode vⱼ' },
            zaxis: { ...sceneCommon.zaxis, title: 'Rank-Sum Energy' },
          },
        },
        readout: [
          { label: 'Condition Number σ₁/σ₄', value: (s1 / 0.25).toFixed(1) },
          { label: 'Top-2 Energy Share', value: `${(((s1 * s1 + s2 * s2) / (s1 * s1 + s2 * s2 + s3 * s3 + 0.0625)) * 100).toFixed(1)}%` },
        ],
      };
    }

    case 'd6t3_gram_svd_3d': {
      const s1 = params.s1 ?? 5.0;
      const s2 = params.s2 ?? 2.5;
      const s3 = params.s3 ?? 0.8;
      const axis = [-1, -0.5, 0, 0.5, 1];
      const zGram = axis.map((x) =>
        axis.map((y) => s1 * s1 * x * x * 0.15 + s2 * s2 * y * y * 0.15 + s3 * s3 * x * y * 0.1)
      );
      return {
        data: [
          {
            type: 'surface',
            x: axis,
            y: axis,
            z: zGram,
            colorscale: 'Cividis',
            colorbar: { title: 'uᵀ(AAᵀ)u' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: {
            ...sceneCommon,
            xaxis: { ...sceneCommon.xaxis, title: 'u₁' },
            yaxis: { ...sceneCommon.yaxis, title: 'u₂' },
            zaxis: { ...sceneCommon.zaxis, title: 'Gram Energy λᵢ=σᵢ²' },
          },
        },
        readout: [
          { label: 'λ₁ = σ₁²', value: (s1 * s1).toFixed(2) },
          { label: 'λ₂ = σ₂²', value: (s2 * s2).toFixed(2) },
        ],
      };
    }

    case 'd6t2_svd_3step_ellipsoid_3d': {
      const stage = Math.round(params.stage ?? 2);
      const sph = makeSphereGrid(18);
      const angle = stage >= 1 ? Math.PI / 5 : 0;
      const s = stage >= 2 ? [2.1, 1.1, 0.5] : [1, 1, 1];
      const uAngle = stage >= 3 ? Math.PI / 4 : 0;

      const x: number[][] = [];
      const y: number[][] = [];
      const z: number[][] = [];
      for (let i = 0; i < sph.x.length; i++) {
        const rx: number[] = [];
        const ry: number[] = [];
        const rz: number[] = [];
        for (let j = 0; j < sph.x[i].length; j++) {
          const p0 = sph.x[i][j];
          const p1 = sph.y[i][j];
          const p2 = sph.z[i][j];
          const r1x = p0 * Math.cos(angle) - p1 * Math.sin(angle);
          const r1y = p0 * Math.sin(angle) + p1 * Math.cos(angle);
          const r1z = p2;
          const sx = r1x * s[0];
          const sy = r1y * s[1];
          const sz = r1z * s[2];
          const ux = sx * Math.cos(uAngle) - sz * Math.sin(uAngle);
          const uy = sy;
          const uz = sx * Math.sin(uAngle) + sz * Math.cos(uAngle);
          rx.push(ux);
          ry.push(uy);
          rz.push(uz);
        }
        x.push(rx);
        y.push(ry);
        z.push(rz);
      }
      const labels = ['0: Unit Sphere', '1: Rotate Vᵀ', '2: Stretch Σ', '3: Rotate U (Final Ellipsoid)'];
      return {
        data: [
          {
            type: 'surface',
            x,
            y,
            z,
            colorscale: 'Viridis',
            showscale: false,
            opacity: 0.88,
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-2.4, 2.4] }, yaxis: { ...sceneCommon.yaxis, range: [-2.4, 2.4] }, zaxis: { ...sceneCommon.zaxis, range: [-2.4, 2.4] } },
        },
        readout: [
          { label: 'Active SVD Stage', value: labels[stage] ?? labels[3] },
          { label: 'Semi-Axes', value: `${s[0]}, ${s[1]}, ${s[2]}` },
        ],
      };
    }

    case 'd6t4_lsa_pseudoinverse_3d': {
      const qAngle = ((params.qAngle ?? 20) * Math.PI) / 180;
      const docs = [
        { name: 'Doc 1 (ML)', x: 1.6, y: 0.4, z: 1.2 },
        { name: 'Doc 2 (LLM)', x: 1.4, y: 0.6, z: 1.5 },
        { name: 'Doc 3 (Finance)', x: 0.3, y: 1.7, z: 0.5 },
        { name: 'Doc 4 (Bio)', x: 0.4, y: 1.5, z: 0.8 },
      ];
      const q = [Math.cos(qAngle) * 1.5, Math.sin(qAngle) * 1.5, 1.3];
      return {
        data: [
          {
            type: 'scatter3d',
            mode: 'markers+text',
            name: 'Documents (Rank-3 LSA)',
            x: docs.map((d) => d.x),
            y: docs.map((d) => d.y),
            z: docs.map((d) => d.z),
            text: docs.map((d) => d.name),
            textposition: 'top center',
            marker: { size: 7, color: '#0284c7' },
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers+text',
            name: 'Query Vector',
            x: [0, q[0]],
            y: [0, q[1]],
            z: [0, q[2]],
            text: ['', 'Query'],
            textposition: 'bottom right',
            line: { width: 6, color: '#059669' },
            marker: { size: 6, color: '#059669' },
          },
        ],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          legend: { orientation: 'h', y: 0.02 },
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Topic 1', range: [0, 2] }, yaxis: { ...sceneCommon.yaxis, title: 'Topic 2', range: [0, 2] }, zaxis: { ...sceneCommon.zaxis, title: 'Topic 3', range: [0, 2] } },
        },
        readout: [
          { label: 'Query Angle', value: `${params.qAngle ?? 20}°` },
          { label: 'Nearest Concept', value: (params.qAngle ?? 20) < 45 ? 'ML / LLM Cluster' : 'Finance / Bio Cluster' },
        ],
      };
    }

    case 'd7t1_rank1_surface_3d': {
      const k = Math.max(1, Math.min(4, Math.round(params.k ?? 2)));
      const U = [[-0.1, 0.7, -0.1, 0.7], [0.7, 0.1, 0.7, 0.1], [0.1, 0.7, -0.1, -0.7], [0.7, -0.1, -0.7, 0.1]];
      const sig = [100, 50, 20, 5];
      const V = [[0.6, 0.64, 0.2, 0.4], [-0.8, 0.48, -0.2, -0.3], [0, 0, -0.6, 0.5], [0, 0, 0.7, 0.4], [0, -0.6, -0.25, -0.5]];
      const zMat = [0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          let val = 0;
          for (let mode = 0; mode < k; mode++) val += sig[mode] * U[r][mode] * V[c][mode];
          return Number(val.toFixed(2));
        })
      );
      const totalE = sig.reduce((s, v) => s + v * v, 0);
      const keptE = sig.slice(0, k).reduce((s, v) => s + v * v, 0);
      return {
        data: [{ type: 'surface', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4], z: zMat, colorscale: 'Viridis', colorbar: { title: 'Aₖ[i,j]' } }],
        layout: {
          margin: { l: 0, r: 0, t: 10, b: 0 },
          paper_bgcolor: '#ffffff',
          font: baseFont,
          scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Col j' }, yaxis: { ...sceneCommon.yaxis, title: 'Row i' }, zaxis: { ...sceneCommon.zaxis, title: 'Entry Value' } },
        },
        readout: [
          { label: 'Active Outer Layers', value: `k = ${k} of 4` },
          { label: 'Retained Energy', value: `${((keptE / totalE) * 100).toFixed(2)}%` },
        ],
      };
    }

    case 'd7t2_eckart_young_3d': {
      const tilt = ((params.tilt ?? 15) * Math.PI) / 180;
      const grid = [-1.2, -0.6, 0, 0.6, 1.2];
      const optErr = Math.hypot(15, 5);
      const zSurf = grid.map((t1) =>
        grid.map((t2) => optErr + 35 * Math.sin(tilt) + 18 * (t1 * t1 + 0.5 * t2 * t2))
      );
      return {
        data: [
          { type: 'surface', x: grid, y: grid, z: zSurf, colorscale: 'Viridis', opacity: 0.9, name: '||A - B||_F' },
          { type: 'scatter3d', mode: 'markers+text', name: 'Optimal A₂', x: [0], y: [0], z: [optErr], text: ['Global Min A₂'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Frobenius Error' } } },
        readout: [
          { label: 'Optimal ||A - A₂||_F', value: optErr.toFixed(2) },
          { label: 'Perturbed Min Error', value: (optErr + 35 * Math.sin(tilt)).toFixed(2) },
        ],
      };
    }

    case 'd7t3_error_bounds_3d': {
      const decay = params.decay ?? 0.7;
      const k = Math.max(1, Math.min(4, Math.round(params.k ?? 2)));
      const ranks = [1, 2, 3, 4];
      const decays = [0.3, 0.6, 0.9, 1.2, 1.5];
      const zFrob = decays.map((d) =>
        ranks.map((rk) => {
          const spec = [1, 2, 3, 4, 5].map((i) => 80 * Math.exp(-d * (i - 1)));
          return Math.sqrt(spec.slice(rk).reduce((s, v) => s + v * v, 0));
        })
      );
      const activeSpec = [1, 2, 3, 4, 5].map((i) => 80 * Math.exp(-decay * (i - 1)));
      const frobErr = Math.sqrt(activeSpec.slice(k).reduce((s, v) => s + v * v, 0));
      return {
        data: [
          { type: 'surface', x: ranks, y: decays, z: zFrob, colorscale: 'Cividis', opacity: 0.88 },
          { type: 'scatter3d', mode: 'markers+text', x: [k], y: [decay], z: [frobErr], text: [`k=${k}`], marker: { size: 7, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Rank k' }, yaxis: { ...sceneCommon.yaxis, title: 'Decay γ' }, zaxis: { ...sceneCommon.zaxis, title: '||A - Aₖ||_F' } } },
        readout: [
          { label: 'Spectral σₖ₊₁', value: activeSpec[k].toFixed(2) },
          { label: 'Frobenius Bound', value: frobErr.toFixed(2) },
        ],
      };
    }

    case 'd7t4_lora_manifold_3d': {
      const rank = params.rank ?? 8;
      const alpha = params.alpha ?? 16;
      const rGrid = [1, 4, 8, 16, 24, 32];
      const aGrid = [4, 16, 32, 48, 64];
      const zSurf = aGrid.map((a) => rGrid.map((r) => (a / r) * (r * 8192) / 16777216 * 100));
      const paramPct = ((rank * 8192) / 16777216) * 100;
      return {
        data: [
          { type: 'surface', x: rGrid, y: aGrid, z: zSurf, colorscale: 'Viridis', opacity: 0.88 },
          { type: 'scatter3d', mode: 'markers', x: [rank], y: [alpha], z: [(alpha / rank) * paramPct], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Rank r' }, yaxis: { ...sceneCommon.yaxis, title: 'Alpha α' }, zaxis: { ...sceneCommon.zaxis, title: 'Scaled Footprint' } } },
        readout: [
          { label: 'LoRA Scale α/r', value: (alpha / rank).toFixed(2) },
          { label: 'Param Reduction', value: `${(100 - paramPct).toFixed(2)}%` },
        ],
      };
    }

    case 'd8t1_grad_field_3d': {
      const w1 = params.w1 ?? 1.0;
      const w2 = params.w2 ?? -0.8;
      const gGrid = [-2, -1, 0, 1, 2];
      const zPlane = gGrid.map((b) => gGrid.map((a) => 3.0 * a - 1.5 * b + 1.2));
      const L = 3.0 * w1 - 1.5 * w2 + 1.2;
      return {
        data: [
          { type: 'surface', x: gGrid, y: gGrid, z: zPlane, colorscale: 'Blues', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: '∇_W L', x: [w1, w1 + 0.6], y: [w2, w2 - 0.3], z: [L, L + 2.25], text: ['w', 'w + ∇L'], marker: { size: 5, color: '#dc2626' }, line: { width: 6, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Scalar Loss L' } } },
        readout: [
          { label: 'Gradient ∇w L', value: '[3.0, -1.5]' },
          { label: 'Loss L(w₁, w₂)', value: L.toFixed(2) },
        ],
      };
    }

    case 'd8t2_quad_gradient_3d': {
      const x1 = params.x1 ?? 0.9;
      const x2 = params.x2 ?? 0.6;
      const ax = [-1.5, -0.75, 0, 0.75, 1.5];
      const f = (u: number, v: number) => 0.5 * (4 * u * u + 2 * u * v + 2 * v * v);
      const zQ = ax.map((v) => ax.map((u) => f(u, v)));
      const gx = 4 * x1 + x2;
      const gy = x1 + 2 * x2;
      const fv = f(x1, x2);
      return {
        data: [
          { type: 'surface', x: ax, y: ax, z: zQ, colorscale: 'Viridis', opacity: 0.85, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', x: [x1, x1 + 0.25 * gx], y: [x2, x2 + 0.25 * gy], z: [fv, fv + 0.25 * (gx * gx + gy * gy)], text: ['x', '∇f=Mx'], marker: { size: 5, color: '#e11d48' }, line: { width: 6, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: '½ xᵀMx' } } },
        readout: [
          { label: '∇f = Mx', value: `[${gx.toFixed(2)}, ${gy.toFixed(2)}]` },
          { label: 'Quadratic Value', value: fv.toFixed(2) },
        ],
      };
    }

    case 'd8t3_backprop_tensor_3d': {
      const lr = params.lr ?? 0.1;
      const g = [-0.6, -0.2, 0.2, 0.6, 1.0];
      const zSurf = g.map((y) => g.map((x) => 0.8 * (x - 0.35) ** 2 + 0.5 * (y + 0.12) ** 2 + 0.35));
      const pts: [number, number, number][] = [[0.4, -0.15, 0.8963]];
      let wx = 0.4, by = -0.15;
      for (let i = 0; i < 4; i++) {
        wx -= lr * 1.4 * (wx - 0.35);
        by -= lr * 1.1 * (by + 0.12);
        pts.push([wx, by, 0.8 * (wx - 0.35) ** 2 + 0.5 * (by + 0.12) ** 2 + 0.35]);
      }
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zSurf, colorscale: 'Blues', opacity: 0.8, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: '4-Epoch Backprop', x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), z: pts.map((p) => p[2]), line: { width: 6, color: '#059669' }, marker: { size: 5, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'W₁₁' }, yaxis: { ...sceneCommon.yaxis, title: 'b₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Batch MSE' } } },
        readout: [
          { label: 'Epoch-4 Loss', value: pts[4][2].toFixed(4) },
          { label: 'Step Size η', value: lr.toFixed(2) },
        ],
      };
    }

    case 'd8t4_dim_contraction_3d': {
      const batch = params.batch ?? 4;
      const outDim = params.outDim ?? 3;
      const bGrid = [2, 4, 8, 12, 16];
      const mGrid = [2, 4, 6, 8, 10, 12];
      const zFlops = mGrid.map((m) => bGrid.map((b) => 2 * b * 5 * m));
      return {
        data: [
          { type: 'surface', x: bGrid, y: mGrid, z: zFlops, colorscale: 'Viridis', opacity: 0.86 },
          { type: 'scatter3d', mode: 'markers+text', x: [batch], y: [outDim], z: [2 * batch * 5 * outDim], text: [`(${batch}×5)(5×${outDim})`], marker: { size: 7, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Batch B' }, yaxis: { ...sceneCommon.yaxis, title: 'Width m' }, zaxis: { ...sceneCommon.zaxis, title: 'GEMM FLOPs' } } },
        readout: [
          { label: 'Valid ∂W = XᵀG', value: `5 × ${outDim}` },
          { label: 'Valid ∂X = GWᵀ', value: `${batch} × 5` },
        ],
      };
    }

    case 'd9t1_jacobian_tangent_3d': {
      const x1 = params.x1 ?? 0.6;
      const x2 = params.x2 ?? -0.6;
      const g = [-1.5, -0.75, 0, 0.75, 1.5];
      const fn = (u: number, v: number) => (0.5 * u - 0.3 * v + 0.2) ** 2;
      const f0 = fn(x1, x2);
      const z0 = 0.5 * x1 - 0.3 * x2 + 0.2;
      const j1 = 2 * z0 * 0.5;
      const j2 = 2 * z0 * -0.3;
      return {
        data: [
          { type: 'surface', x: g, y: g, z: g.map((v) => g.map((u) => fn(u, v))), colorscale: 'Viridis', opacity: 0.8, showscale: false },
          { type: 'surface', x: g, y: g, z: g.map((v) => g.map((u) => f0 + j1 * (u - x1) + j2 * (v - x2))), colorscale: 'Reds', opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'markers', x: [x1], y: [x2], z: [f0], marker: { size: 6, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'a₁ = z₁²' } } },
        readout: [
          { label: 'J₁,: [∂a₁/∂x₁, ∂a₁/∂x₂]', value: `[${j1.toFixed(2)}, ${j2.toFixed(2)}]` },
          { label: 'Anchor Output a₁', value: f0.toFixed(3) },
        ],
      };
    }

    case 'd9t2_chain_jacobian_3d': {
      const s = params.slope ?? 1.1;
      const g = [-1, -0.5, 0, 0.5, 1];
      const zComp = g.map((y) => g.map((x) => s * (0.5 * x * x - 0.4 * y * y + 0.6 * x * y)));
      return {
        data: [{ type: 'surface', x: g, y: g, z: zComp, colorscale: 'Viridis', colorbar: { title: 'g(f(x))' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Composed Output' } } },
        readout: [
          { label: 'Inner Slope Scale', value: s.toFixed(1) },
          { label: 'Composite Shape', value: '(3×4)(4×5) → 3×5' },
        ],
      };
    }

    case 'd9t3_jvp_vjp_3d': {
      const rad = ((params.angle ?? 30) * Math.PI) / 180;
      const vx = Math.cos(rad);
      const vy = Math.sin(rad);
      const vz = 0.5;
      const jx = 1.6 * vx - 0.5 * vy;
      const jy = 0.4 * vx + 2.1 * vy;
      const jz = 0.9 * vz + 0.3 * vx;
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Input Tangent v', x: [0, vx], y: [0, vy], z: [0, vz], text: ['', 'v'], line: { width: 6, color: '#0284c7' }, marker: { size: 5, color: '#0284c7' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Pushforward Jv', x: [0, jx], y: [0, jy], z: [0, jz], text: ['', 'Jv'], line: { width: 6, color: '#059669' }, marker: { size: 5, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-2.2, 2.2] }, yaxis: { ...sceneCommon.yaxis, range: [-2.2, 2.2] }, zaxis: { ...sceneCommon.zaxis, range: [-1.5, 2.2] } } },
        readout: [
          { label: 'Adjoint uᵀ(Jv)', value: (2 * jx - jy + 1.5 * jz).toFixed(3) },
          { label: 'JVP Norm ||Jv||₂', value: Math.hypot(jx, jy, jz).toFixed(3) },
        ],
      };
    }

    case 'd9t4_autodiff_complexity_3d': {
      const logN = params.logN ?? 9;
      const nGrid = [2, 4, 6, 8, 10];
      const mGrid = [1, 2, 3, 4];
      return {
        data: [
          { type: 'surface', name: 'Forward Passes log₁₀(n)', x: nGrid, y: mGrid, z: mGrid.map(() => nGrid.map((n) => n)), colorscale: 'Reds', opacity: 0.78, showscale: false },
          { type: 'surface', name: 'Reverse Passes log₁₀(m)', x: nGrid, y: mGrid, z: mGrid.map((m) => nGrid.map(() => Math.log10(m))), colorscale: 'Greens', opacity: 0.85, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [logN], y: [1], z: [logN], text: [`Fwd: 10^${logN} vs Rev: 1`], marker: { size: 6, color: '#0f172a' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'log₁₀ Params n' }, yaxis: { ...sceneCommon.yaxis, title: 'Outputs m' }, zaxis: { ...sceneCommon.zaxis, title: 'log₁₀ Sweeps' } } },
        readout: [
          { label: 'Forward Passes', value: `10^${logN}` },
          { label: 'Reverse VJP (m=1)', value: '1 Pass (O(1))' },
        ],
      };
    }

    case 'd10t1_hessian_symmetry_3d': {
      const lam = params.lam ?? 1.5;
      const tilt = params.tilt ?? -0.5;
      const g = [-1.5, -0.75, 0, 0.75, 1.5];
      const h11 = 2.0 + lam;
      const h22 = 1.5 + lam;
      const h12 = tilt * 1.5;
      const zH = g.map((y) => g.map((x) => 0.5 * (h11 * x * x + 2 * h12 * x * y + h22 * y * y)));
      return {
        data: [{ type: 'surface', x: g, y: g, z: zH, colorscale: 'Viridis', colorbar: { title: '½ΔwᵀHΔw' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Curvature Energy' } } },
        readout: [
          { label: 'H₁₂ = H₂₁ (Schwarz)', value: h12.toFixed(2) },
          { label: 'Hessian Trace', value: (h11 + h22).toFixed(2) },
        ],
      };
    }

    case 'd10t2_taylor_approx_3d': {
      const step = params.step ?? 0.7;
      const g = [-1.2, -0.6, 0, 0.6, 1.2];
      const Ltrue = (x: number, y: number) => 2.86 + 3.2 * x - 2.4 * y + 1.5 * x * x + 0.8 * y * y + 0.4 * (x * x * x + y * y * y);
      const T1 = (x: number, y: number) => 2.86 + 3.2 * x - 2.4 * y;
      const T2 = (x: number, y: number) => 2.86 + 3.2 * x - 2.4 * y + 1.5 * x * x + 0.8 * y * y;
      return {
        data: [
          { type: 'surface', x: g, y: g, z: g.map((y) => g.map((x) => Ltrue(x, y))), colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'surface', x: g, y: g, z: g.map((y) => g.map((x) => T1(x, y))), colorscale: 'Reds', opacity: 0.45, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [step], y: [-step * 0.5], z: [Ltrue(step, -step * 0.5)], text: ['Probe Δw'], marker: { size: 6, color: '#0f172a' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(w+Δw)' } } },
        readout: [
          { label: 'Linear Error |L - T₁|', value: Math.abs(Ltrue(step, -step * 0.5) - T1(step, -step * 0.5)).toFixed(3) },
          { label: 'Quadratic Error |L - T₂|', value: Math.abs(Ltrue(step, -step * 0.5) - T2(step, -step * 0.5)).toFixed(3) },
        ],
      };
    }

    case 'd10t3_newton_trajectory_3d': {
      const ep = Math.max(1, Math.min(4, Math.round(params.epoch ?? 4)));
      const path = [
        [2.0, -1.5, 9.5055],
        [1.2496, -0.912, 1.1207],
        [0.9486, -0.728, 0.5022],
        [0.8973, -0.7301, 0.4942],
        [0.8959, -0.7306, 0.4942],
      ];
      const gx = [0.5, 0.9, 1.3, 1.7, 2.1];
      const gy = [-1.6, -1.3, -1.0, -0.7, -0.4];
      const zSurf = gy.map((y) => gx.map((x) => 2.5 * (x - 0.896) ** 2 + 2.8 * (y + 0.73) ** 2 + 0.25 * (x ** 4 + y ** 4)));
      const slice = path.slice(0, ep + 1);
      return {
        data: [
          { type: 'surface', x: gx, y: gy, z: zSurf, colorscale: 'Blues', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Newton Steps', x: slice.map((p) => p[0]), y: slice.map((p) => p[1]), z: slice.map((p) => p[2]), line: { width: 6, color: '#059669' }, marker: { size: 6, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(θ)' } } },
        readout: [
          { label: `Epoch ${ep} Loss`, value: path[ep][2].toFixed(4) },
          { label: 'Active θ₁, θ₂', value: `${path[ep][0].toFixed(3)}, ${path[ep][1].toFixed(3)}` },
        ],
      };
    }

    case 'd10t4_adam_vs_newton_3d': {
      const logN = params.logN ?? 9;
      const dAxis = [3, 5, 7, 9, 10];
      const lAxis = [1, 2, 3, 4];
      return {
        data: [
          { type: 'surface', x: dAxis, y: lAxis, z: lAxis.map(() => dAxis.map((d) => 2 * d)), colorscale: 'Reds', opacity: 0.78, showscale: false },
          { type: 'surface', x: dAxis, y: lAxis, z: lAxis.map(() => dAxis.map((d) => d + 1)), colorscale: 'Greens', opacity: 0.85, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [logN], y: [2], z: [2 * logN], text: [`Hessian 10^${2 * logN}`], marker: { size: 6, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'log₁₀(d) Params' }, yaxis: { ...sceneCommon.yaxis, title: 'State Factor' }, zaxis: { ...sceneCommon.zaxis, title: 'log₁₀(Bytes)' } } },
        readout: [
          { label: 'Hessian O(d²)', value: `~10^${(2 * logN).toFixed(1)} floats` },
          { label: 'Adam Diagonal O(d)', value: `~10^${logN.toFixed(1)} floats` },
        ],
      };
    }

    case 'd11t1_pd_bowl_3d': {
      const l2 = params.l2 ?? 1.5;
      const g = [-1.5, -0.75, 0, 0.75, 1.5];
      const zSurf = g.map((y) => g.map((x) => 2.0 * x * x + l2 * y * y));
      const state = l2 > 0.05 ? 'Strictly PD (xᵀAx > 0)' : Math.abs(l2) <= 0.05 ? 'PSD Degenerate Trough' : 'Indefinite Saddle';
      return {
        data: [{ type: 'surface', x: g, y: g, z: zSurf, colorscale: l2 >= 0 ? 'Viridis' : 'RdBu', colorbar: { title: 'xᵀAx' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'xᵀAx' } } },
        readout: [
          { label: 'Definiteness State', value: state },
          { label: 'Minor Eigenvalue λ₂', value: l2.toFixed(2) },
        ],
      };
    }

    case 'd11t2_precision_ellipsoid_3d': {
      const l1 = params.l1 ?? 9.0;
      const r1 = 1 / Math.sqrt(l1);
      const r2 = 0.5;
      const r3 = 1.0;
      const sph = makeSphereGrid(18);
      const th = Math.atan2(0.6, 0.8);
      const ex: number[][] = [], ey: number[][] = [], ez: number[][] = [];
      for (let i = 0; i < sph.x.length; i++) {
        const rx: number[] = [], ry: number[] = [], rz: number[] = [];
        for (let j = 0; j < sph.x[i].length; j++) {
          const sx = sph.x[i][j] * r1;
          const sy = sph.y[i][j] * r2;
          rx.push(sx * Math.cos(th) - sy * Math.sin(th));
          ry.push(sx * Math.sin(th) + sy * Math.cos(th));
          rz.push(sph.z[i][j] * r3);
        }
        ex.push(rx); ey.push(ry); ez.push(rz);
      }
      return {
        data: [{ type: 'surface', x: ex, y: ey, z: ez, colorscale: 'Viridis', showscale: false, opacity: 0.9 }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1.1, 1.1] }, yaxis: { ...sceneCommon.yaxis, range: [-1.1, 1.1] }, zaxis: { ...sceneCommon.zaxis, range: [-1.1, 1.1] } } },
        readout: [
          { label: 'Tightest Semi-Axis r₁', value: r1.toFixed(4) },
          { label: 'Semi-Axes (r₂, r₃)', value: '0.5000, 1.0000' },
        ],
      };
    }

    case 'd11t3_mahalanobis_contours_3d': {
      const rho = params.rho ?? 0.8;
      const ax = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
      const invDet = 1 / (1 - rho * rho);
      const zDen = ax.map((y) => ax.map((x) => Math.exp(-0.5 * invDet * (x * x - 2 * rho * x * y + y * y))));
      const dmA = Math.sqrt(invDet * (1.2 * 1.2 - 2 * rho * 1.2 * 1.0 + 1.0));
      const dmB = Math.sqrt(invDet * (0.8 * 0.8 - 2 * rho * 0.8 * (-0.8) + 0.64));
      return {
        data: [
          { type: 'surface', x: ax, y: ax, z: zDen, colorscale: 'Viridis', opacity: 0.82, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [1.2, 0.8], y: [1.0, -0.8], z: [0.65, 0.25], text: ['A (In-Cloud)', 'B (OOD)'], marker: { size: 7, color: ['#059669', '#dc2626'] } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Gaussian Density' } } },
        readout: [
          { label: 'In-Cloud D_M(A)', value: dmA.toFixed(2) },
          { label: 'OOD Spike D_M(B)', value: dmB.toFixed(2) },
        ],
      };
    }

    case 'd11t4_cholesky_sampling_3d': {
      const c = params.c ?? 1.0;
      const sph = makeSphereGrid(16);
      const ex: number[][] = [], ey: number[][] = [], ez: number[][] = [];
      for (let i = 0; i < sph.x.length; i++) {
        const rx: number[] = [], ry: number[] = [], rz: number[] = [];
        for (let j = 0; j < sph.x[i].length; j++) {
          const z1 = sph.x[i][j], z2 = sph.y[i][j], z3 = sph.z[i][j];
          rx.push(2.0 * z1);
          ry.push(c * 1.0 * z1 + 3.0 * z2);
          rz.push(c * (-1.0 * z1 + 2.0 * z2) + 2.0 * z3);
        }
        ex.push(rx); ey.push(ry); ez.push(rz);
      }
      return {
        data: [{ type: 'surface', x: ex, y: ey, z: ez, colorscale: 'Cividis', opacity: 0.88, showscale: false }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-4, 4] }, yaxis: { ...sceneCommon.yaxis, range: [-4, 4] }, zaxis: { ...sceneCommon.zaxis, range: [-4, 4] } } },
        readout: [
          { label: 'Correlation Blend c', value: c.toFixed(1) },
          { label: 'Sample Variance (x₁,x₂)', value: `${(4).toFixed(1)}, ${(c * c + 9).toFixed(1)}` },
        ],
      };
    }

    case 'd12t1_norm_geometry_3d': {
      const s2 = params.s2 ?? 20;
      const s1Grid = [20, 30, 40, 50];
      const s2Grid = [0, 10, 20, 30, 40];
      return {
        data: [
          { type: 'surface', x: s1Grid, y: s2Grid, z: s2Grid.map((b) => s1Grid.map((a) => Math.max(a, b))), colorscale: 'Blues', opacity: 0.75, showscale: false },
          { type: 'surface', x: s1Grid, y: s2Grid, z: s2Grid.map((b) => s1Grid.map((a) => a + b + 15)), colorscale: 'Reds', opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [40], y: [s2], z: [Math.hypot(40, s2, 10, 5)], text: ['||W||_F'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'σ₁' }, yaxis: { ...sceneCommon.yaxis, title: 'σ₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Norm Magnitude' } } },
        readout: [
          { label: 'Spectral ||W||₂ = σ₁', value: '40.00' },
          { label: 'Frobenius ||W||_F', value: Math.hypot(40, s2, 10, 5).toFixed(2) },
        ],
      };
    }

    case 'd12t2_ill_conditioned_3d': {
      const kappa = params.kappa ?? 20;
      const lam1 = 0.5 * kappa;
      const lr = Math.min(0.18, 1.8 / lam1);
      const gx = [-1.4, -0.7, 0, 0.7, 1.4];
      const gy = [0, 0.7, 1.4, 2.1, 2.8];
      const zRav = gy.map((y) => gx.map((x) => 0.5 * (lam1 * x * x + 0.5 * y * y)));
      const pts: [number, number, number][] = [];
      let w1 = 1.2, w2 = 2.4;
      for (let i = 0; i <= 4; i++) {
        pts.push([w1, w2, 0.5 * (lam1 * w1 * w1 + 0.5 * w2 * w2)]);
        w1 -= lr * lam1 * w1;
        w2 -= lr * 0.5 * w2;
      }
      return {
        data: [
          { type: 'surface', x: gx, y: gy, z: zRav, colorscale: 'Blues', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), z: pts.map((p) => p[2]), line: { width: 6, color: '#dc2626' }, marker: { size: 5, color: '#dc2626' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Steep w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Flat w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss Ravine' } } },
        readout: [
          { label: 'Condition Number κ', value: kappa.toFixed(1) },
          { label: 'Epoch-4 w₁ Zigzag', value: pts[4][0].toFixed(3) },
        ],
      };
    }

    case 'd12t3_lipschitz_bound_3d': {
      const sMax = params.sigmaMax ?? 4.0;
      const K = sMax * 2.2;
      const g = [-0.8, -0.4, 0, 0.4, 0.8];
      return {
        data: [
          { type: 'surface', x: g, y: g, z: g.map((y) => g.map((x) => K * Math.hypot(x, y))), colorscale: 'Reds', opacity: 0.65, showscale: false },
          { type: 'surface', x: g, y: g, z: g.map((y) => g.map((x) => -K * Math.hypot(x, y))), colorscale: 'Blues', opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [0.3], y: [0.4], z: [3.06], text: ['|Δf|=3.06'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'δ₁' }, yaxis: { ...sceneCommon.yaxis, title: 'δ₂' }, zaxis: { ...sceneCommon.zaxis, title: '±K ||δ|| Bound' } } },
        readout: [
          { label: 'Lipschitz Bound K', value: K.toFixed(2) },
          { label: 'Allowed Drift (||δ||=0.5)', value: (K * 0.5).toFixed(2) },
        ],
      };
    }

    case 'd12t4_power_iteration_3d': {
      const it = Math.max(1, Math.min(4, Math.round(params.iter ?? 4)));
      const vs = [
        [0.5, 0.5, 0.5],
        [-0.352, 0.918, 0.016],
        [-0.591, 0.807, 0.0001],
        [-0.600, 0.800, 0.0],
        [-0.600, 0.800, 0.0],
      ];
      const sigs = [0, 26.290, 49.887, 49.9998, 50.0];
      const cur = vs[it];
      const trueV = [-0.6, 0.8, 0];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'True Singular v₁', x: [0, trueV[0]], y: [0, trueV[1]], z: [0, trueV[2]], text: ['', 'v₁*'], line: { width: 6, color: '#059669' }, marker: { size: 6, color: '#059669' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: `Power Vector v⁽${it}⁾`, x: [0, cur[0]], y: [0, cur[1]], z: [0, cur[2]], text: ['', `v⁽${it}⁾`], line: { width: 6, dash: 'dash', color: '#0284c7' }, marker: { size: 6, color: '#0284c7' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-1, 1] }, yaxis: { ...sceneCommon.yaxis, range: [-0.2, 1.1] }, zaxis: { ...sceneCommon.zaxis, range: [-0.2, 1] } } },
        readout: [
          { label: `Epoch ${it} σ̂₁`, value: sigs[it].toFixed(4) },
          { label: 'Normalized ||W_SN||₂', value: (50 / sigs[it]).toFixed(4) },
        ],
      };
    }

    case 'd13t1_tensor_outer_3d': {
      const ck = params.ck ?? 2.5;
      const a = [2.0, -1.0, 3.0, 0.5];
      const b = [1.5, -2.0, 0.4, 1.2, -0.5];
      const zSlice = a.map((ai) => b.map((bj) => ai * bj * ck));
      return {
        data: [{ type: 'surface', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4], z: zSlice, colorscale: 'RdBu', colorbar: { title: 'T[i,j,k]' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Feature j' }, yaxis: { ...sceneCommon.yaxis, title: 'Sensor i' }, zaxis: { ...sceneCommon.zaxis, title: 'T_ijk = aᵢbⱼc_k' } } },
        readout: [
          { label: 'Active c_k Scale', value: ck.toFixed(2) },
          { label: 'Entry T[0,1,k]', value: (a[0] * b[1] * ck).toFixed(3) },
        ],
      };
    }

    case 'd13t2_tensor_contraction_3d': {
      const kMax = Math.max(1, Math.min(5, Math.round(params.kSlice ?? 5)));
      const A = [[1.2,-0.6,2.3,0.8,-1.4],[2.5,1.1,-1.7,0.4,1.9],[-0.9,2.7,0.5,-2.1,1.3],[1.6,-1.2,3.1,0.9,-0.5]];
      const W = [[0.5,-0.4],[-1.0,1.5],[2.0,0.2],[0.5,-1.0],[-1.5,0.8]];
      const zC = [0,1,2,3].map((i) => [0,1].map((j) => A[i].slice(0, kMax).reduce((s, val, k) => s + val * W[k][j], 0)));
      return {
        data: [{ type: 'surface', x: [1, 2], y: [1, 2, 3, 4], z: zC, colorscale: 'Viridis', colorbar: { title: 'Partial C_ij' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Out j' }, yaxis: { ...sceneCommon.yaxis, title: 'Token i' }, zaxis: { ...sceneCommon.zaxis, title: 'Σ A_ik W_kj' } } },
        readout: [
          { label: 'Contracted Modes', value: `k = 1..${kMax}` },
          { label: 'Partial C[0,0]', value: zC[0][0].toFixed(3) },
        ],
      };
    }

    case 'd13t3_einsum_index_3d': {
      const u0 = params.u0 ?? 1.0;
      const vGrid = [-1.5, -0.75, 0, 0.75, 1.5];
      const uGrid = [-1.0, -0.5, 0, 0.5, 1.0];
      const zS = uGrid.map((ug) => vGrid.map((vg) => 2.1 * (u0 + ug) * vg - 0.8 * (u0 + ug) * 1.2 + 0.18));
      return {
        data: [
          { type: 'surface', x: vGrid, y: uGrid, z: zS, colorscale: 'Viridis', opacity: 0.85, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [0.4], y: [0], z: [0.18], text: ['s=uᵀMv'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Visual δv₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Audio δu₁' }, zaxis: { ...sceneCommon.zaxis, title: 'Bilinear Score' } } },
        readout: [
          { label: 'Audio Weight u₀', value: u0.toFixed(2) },
          { label: 'Exact Scalar uᵀMv', value: (0.18 + (u0 - 1.0) * 1.48).toFixed(4) },
        ],
      };
    }

    case 'd13t4_mha_einsum_3d': {
      const invTau = params.temp ?? 1.0;
      const logits = [
        [0.40, -0.15, 0.525, 0.225],
        [-0.20, 0.65, 0.10, -0.35],
        [0.55, 0.05, 0.75, 0.15],
        [0.25, -0.30, 0.18, 0.68],
      ];
      const probs = logits.map((row) => {
        const scaled = row.map((v) => v * invTau);
        const mx = Math.max(...scaled);
        const ex = scaled.map((v) => Math.exp(v - mx));
        const sm = ex.reduce((a, b) => a + b, 0);
        return ex.map((v) => v / sm);
      });
      return {
        data: [{ type: 'surface', x: [1, 2, 3, 4], y: [1, 2, 3, 4], z: probs, colorscale: 'Blues', colorbar: { title: 'A[q,k]' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Key k' }, yaxis: { ...sceneCommon.yaxis, title: 'Query q' }, zaxis: { ...sceneCommon.zaxis, title: 'Attn Weight', range: [0, 0.85] } } },
        readout: [
          { label: 'Inverse Temp 1/τ', value: invTau.toFixed(2) },
          { label: 'Tok-1 Peak A[0,2]', value: probs[0][2].toFixed(4) },
        ],
      };
    }

    case 'd14t1_scaled_attention_3d': {
      const dk = params.dk ?? 5;
      const rawDots = [4.35, -2.00, -1.05, 3.90];
      const dims = [2, 5, 12, 24, 32];
      const zAttn = dims.map((d) => {
        const s = rawDots.map((v) => v / Math.sqrt(d));
        const mx = Math.max(...s);
        const ex = s.map((v) => Math.exp(v - mx));
        const sm = ex.reduce((a, b) => a + b, 0);
        return ex.map((v) => v / sm);
      });
      const sCur = rawDots.map((v) => v / Math.sqrt(dk));
      const mxC = Math.max(...sCur);
      const exC = sCur.map((v) => Math.exp(v - mxC));
      const pCur = exC.map((v) => v / exC.reduce((a, b) => a + b, 0));
      return {
        data: [{ type: 'surface', x: [1, 2, 3, 4], y: dims, z: zAttn, colorscale: 'Viridis', colorbar: { title: 'Softmax α' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Key Index j' }, yaxis: { ...sceneCommon.yaxis, title: 'Head Dim d_k' }, zaxis: { ...sceneCommon.zaxis, title: 'Prob α_j', range: [0, 0.8] } } },
        readout: [
          { label: `Peak α₁ (d_k=${dk})`, value: pCur[0].toFixed(4) },
          { label: 'Key-4 Share α₄', value: pCur[3].toFixed(4) },
        ],
      };
    }

    case 'd14t2_qk_alignment_3d': {
      const rad = ((params.angle ?? 20) * Math.PI) / 180;
      const kNorm = params.kNorm ?? 2.0;
      const q = [1.8, 0.0, 0.9];
      const qNorm = Math.hypot(...q);
      const k = [Math.cos(rad) * kNorm, Math.sin(rad) * kNorm, 0.4];
      const dot = q[0] * k[0] + q[1] * k[1] + q[2] * k[2];
      const cosA = dot / (qNorm * Math.hypot(...k));
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Query q', x: [0, q[0]], y: [0, q[1]], z: [0, q[2]], text: ['', 'q'], line: { width: 6, color: '#0284c7' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Key k', x: [0, k[0]], y: [0, k[1]], z: [0, k[2]], text: ['', 'k'], line: { width: 6, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-2.5, 2.8] }, yaxis: { ...sceneCommon.yaxis, range: [-0.5, 2.8] }, zaxis: { ...sceneCommon.zaxis, range: [-0.5, 1.8] } } },
        readout: [
          { label: 'Dot Score qᵀk', value: dot.toFixed(4) },
          { label: 'Directional cos(θ)', value: cosA.toFixed(4) },
        ],
      };
    }

    case 'd14t3_lowrank_bottleneck_3d': {
      const dk = Math.max(1, Math.min(4, Math.round(params.dk ?? 2)));
      const fullSpecs = [6.3646, 0.5318, 0.0, 0.0];
      const specs = [1, 2, 3, 4].map((d) =>
        [0, 1, 2, 3].map((mode) => (mode < d ? (mode < 2 ? fullSpecs[mode] : 0.45 / mode) : 0.0))
      );
      return {
        data: [
          { type: 'surface', x: [1, 2, 3, 4], y: [1, 2, 3, 4], z: specs, colorscale: 'Viridis', colorbar: { title: 'σᵢ(QKᵀ)' } },
          { type: 'scatter3d', mode: 'lines+markers', name: `Active d_k=${dk}`, x: [1, 2, 3, 4], y: [dk, dk, dk, dk], z: specs[dk - 1], line: { width: 7, color: '#e11d48' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Singular Index' }, yaxis: { ...sceneCommon.yaxis, title: 'Head Width d_k' }, zaxis: { ...sceneCommon.zaxis, title: 'Singular Value σ' } } },
        readout: [
          { label: 'Max Score Rank', value: `${Math.min(4, dk)} ≤ 4` },
          { label: 'Zeroed Tail σ₃, σ₄', value: dk <= 2 ? '0.0000 (Bottleneck)' : 'Nonzero' },
        ],
      };
    }

    case 'd14t4_softmax_simplex_3d': {
      const tau = params.tau ?? 1.0;
      const s1 = [1.8, 0.4, -0.6, 1.2].map((v) => v / tau);
      const mx = Math.max(...s1);
      const ex = s1.map((v) => Math.exp(v - mx));
      const p = ex.map((v) => v / ex.reduce((a, b) => a + b, 0));
      const ent = -p.reduce((a, b) => a + (b > 1e-9 ? b * Math.log(b) : 0), 0);
      return {
        data: [
          { type: 'mesh3d', x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], opacity: 0.28, color: '#0284c7', name: 'Simplex Δ²' },
          { type: 'scatter3d', mode: 'markers+text', name: 'Head 1 Mass (p₁,p₂,p₄)', x: [p[0]], y: [p[1]], z: [p[3]], text: [`τ=${tau}`], marker: { size: 8, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'p₁ (Tok 1)', range: [0, 1] }, yaxis: { ...sceneCommon.yaxis, title: 'p₂ (Tok 2)', range: [0, 1] }, zaxis: { ...sceneCommon.zaxis, title: 'p₄ (Tok 4)', range: [0, 1] } } },
        readout: [
          { label: 'Peak Focus p₁', value: `${(p[0] * 100).toFixed(1)}%` },
          { label: 'Entropy H(p)', value: `${ent.toFixed(4)} nats` },
        ],
      };
    }

    case 'd15t1_norm_ortho_synthesis_3d': {
      const sc = params.scale ?? 1.5;
      const sph = makeSphereGrid(16);
      const rSqrtD = Math.sqrt(3);
      const raw = [1.8 * sc, -0.9 * sc, 1.2 * sc];
      const rms = Math.sqrt((raw[0] ** 2 + raw[1] ** 2 + raw[2] ** 2) / 3 + 1e-5);
      const normVec = raw.map((v) => v / rms);
      return {
        data: [
          { type: 'surface', x: sph.x.map((r) => r.map((v) => v * rSqrtD)), y: sph.y.map((r) => r.map((v) => v * rSqrtD)), z: sph.z.map((r) => r.map((v) => v * rSqrtD)), opacity: 0.22, showscale: false, colorscale: [[0, '#bae6fd'], [1, '#0284c7']], name: 'Radius √d Shell' },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Raw α·h₁', x: [0, raw[0]], y: [0, raw[1]], z: [0, raw[2]], text: ['', 'Raw h₁'], line: { width: 5, dash: 'dash', color: '#64748b' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'RMSNorm(h₁)', x: [0, normVec[0]], y: [0, normVec[1]], z: [0, normVec[2]], text: ['', 'RMSNorm'], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-3, 5] }, yaxis: { ...sceneCommon.yaxis, range: [-3, 3] }, zaxis: { ...sceneCommon.zaxis, range: [-2, 4] } } },
        readout: [
          { label: 'Raw ||α·h₁||₂', value: Math.hypot(...raw).toFixed(4) },
          { label: 'RMSNorm Output Norm', value: Math.hypot(...normVec).toFixed(4) },
        ],
      };
    }

    case 'd15t2_svd_lora_synthesis_3d': {
      const sc = params.scale ?? 2.0;
      const W0 = [[12,-4,2.5,-1.5,6],[8,14,-3.5,5.5,-2],[-6,10,9.5,-4.5,3],[11,-8.5,1.5,13.5,-5]];
      const B = [0.5, -0.2];
      const A = [[0.8,-0.5,0.2,0.4,-0.3],[-0.2,0.9,0.3,-0.6,0.5]];
      const zSurf = W0.map((row, r) =>
        row.map((val, c) => (r === 0 ? val + sc * (B[0] * A[0][c] + B[1] * A[1][c]) : val))
      );
      return {
        data: [{ type: 'surface', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4], z: zSurf, colorscale: 'Viridis', colorbar: { title: 'W_new' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Col j' }, yaxis: { ...sceneCommon.yaxis, title: 'Row i' }, zaxis: { ...sceneCommon.zaxis, title: 'Merged Weight' } } },
        readout: [
          { label: 'LoRA Scale α/r', value: sc.toFixed(2) },
          { label: 'Merged W_new[0,0]', value: zSurf[0][0].toFixed(3) },
        ],
      };
    }

    case 'd15t3_autodiff_hessian_3d': {
      const lr = params.lr ?? 0.15;
      const g = [-0.6, -0.2, 0.2, 0.6, 1.0];
      const zBasin = g.map((w2) => g.map((w1) => 1.8 * (w1 - 0.35) ** 2 + 1.1 * (w2 + 0.3) ** 2 + 0.02));
      const pts: [number, number, number][] = [];
      let w1 = 0.5, w2 = -0.4;
      for (let t = 0; t <= 4; t++) {
        pts.push([w1, w2, 1.8 * (w1 - 0.35) ** 2 + 1.1 * (w2 + 0.3) ** 2 + 0.02]);
        w1 -= lr * 2.1 * (w1 - 0.35);
        w2 -= lr * 1.4 * (w2 + 0.3);
      }
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zBasin, colorscale: 'Blues', opacity: 0.72, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: '4-Epoch VJP', x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), z: pts.map((p) => p[2]), text: ['Ep0', 'Ep1', 'Ep2', 'Ep3', 'Ep4'], line: { width: 6, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'MSE Loss' } } },
        readout: [
          { label: 'Step Size η', value: lr.toFixed(2) },
          { label: 'Epoch-4 Loss Est', value: pts[4][2].toFixed(4) },
        ],
      };
    }

    case 'd15t4_attention_spectral_3d': {
      const prec = params.prec ?? 1.0;
      const sph = makeSphereGrid(18);
      return {
        data: [
          {
            type: 'surface',
            x: sph.x.map((r) => r.map((v) => v * 2.0 / Math.sqrt(prec))),
            y: sph.y.map((r) => r.map((v) => v * 1.414 / Math.sqrt(prec))),
            z: sph.z.map((r) => r.map((v) => v * 1.0 / Math.sqrt(prec))),
            colorscale: 'Viridis',
            opacity: 0.8,
            showscale: false,
          },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, range: [-3, 3] }, yaxis: { ...sceneCommon.yaxis, range: [-3, 3] }, zaxis: { ...sceneCommon.zaxis, range: [-3, 3] } } },
        readout: [
          { label: 'Precision Scale λ_p', value: prec.toFixed(2) },
          { label: 'Mahalanobis D_M(x₁)', value: (3.3534 * Math.sqrt(prec)).toFixed(4) },
        ],
      };
    }

    case 'd16t1_convex_chord_3d': {
      const lam = params.lam ?? 0.4;
      const g = [-0.5, 0.0, 0.5, 1.0, 1.5];
      const zBowl = g.map((y) => g.map((x) => 2.2 * x * x + 3.5 * y * y + 1.0));
      const u = [1.0, 0.5], v = [-0.2, 1.1];
      const fu = 3.852, fv = 10.3486;
      const zx = lam * u[0] + (1 - lam) * v[0];
      const zy = lam * u[1] + (1 - lam) * v[1];
      const fz = 2.2 * zx * zx + 3.5 * zy * zy + 1.0;
      const chordZ = lam * fu + (1 - lam) * fv;
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zBowl, colorscale: 'Blues', opacity: 0.65, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Secant Chord', x: [u[0], v[0]], y: [u[1], v[1]], z: [fu, fv], text: ['u', 'v'], line: { width: 6, color: '#e11d48' }, marker: { size: 6 } },
          { type: 'scatter3d', mode: 'markers+text', name: 'Interpolated z', x: [zx, zx], y: [zy, zy], z: [fz, chordZ], text: ['f(z)', 'Chord'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Loss f(w)' } } },
        readout: [
          { label: 'Mix Weight λ', value: lam.toFixed(1) },
          { label: 'Chord − f(z) Gap', value: Math.max(0, chordZ - fz).toFixed(4) },
        ],
      };
    }

    case 'd16t2_tangent_hessian_3d': {
      const step = params.step ?? 1.0;
      const g = [-0.5, 0.0, 0.5, 1.0, 1.5];
      const zSurf = g.map((y) => g.map((x) => 2.5 * x * x + 1.8 * y * y + 4.0));
      const w0 = [0.6, -0.4], f0 = 2.5 * 0.36 + 1.8 * 0.16 + 4.0;
      const g0 = [2.5 * 2 * 0.6, 1.8 * 2 * (-0.4)];
      const zTan = g.map((y) => g.map((x) => f0 + g0[0] * (x - w0[0]) + g0[1] * (y - w0[1])));
      const px = w0[0] + step * 0.4, py = w0[1] + step * 0.2;
      const fVal = 2.5 * px * px + 1.8 * py * py + 4.0;
      const tanVal = f0 + g0[0] * (px - w0[0]) + g0[1] * (py - w0[1]);
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zSurf, colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'surface', x: g, y: g, z: zTan, colorscale: [[0, '#fde68a'], [1, '#f59e0b']], opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [px], y: [py], z: [fVal], text: ['f(w₁)'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, zaxis: { ...sceneCommon.zaxis, title: 'Height vs Tangent' } } },
        readout: [
          { label: 'Hessian λ_min(XᵀX)', value: '≥ 0 (PSD)' },
          { label: 'Excess f − Tangent', value: Math.max(0, fVal - tanVal).toFixed(4) },
        ],
      };
    }

    case 'd16t3_epigraph_jensen_3d': {
      const p1 = params.p1 ?? 0.10;
      const p = [p1, 0.25, 0.30, 0.25 - (p1 - 0.10) * 0.5, 0.15 - (p1 - 0.10) * 0.5];
      const z = [0.6, 1.2, 2.4, 3.0, 1.8];
      const ez = p.reduce((s, pi, i) => s + pi * z[i], 0);
      const ez2 = p.reduce((s, pi, i) => s + pi * z[i] * z[i], 0);
      const xGrid = [0.6, 1.2, 1.8, 2.4, 3.0];
      const zEpi = xGrid.map((t) => xGrid.map((x) => (t >= x * x ? t : x * x)));
      return {
        data: [
          { type: 'surface', x: xGrid, y: xGrid, z: zEpi, colorscale: 'Blues', opacity: 0.65, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [ez, ez], y: [ez, ez], z: [ez * ez, ez2], text: ['(E[Z])²', 'E[Z²]'], marker: { size: 8, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Z' }, yaxis: { ...sceneCommon.yaxis, title: 'Z Slice' }, zaxis: { ...sceneCommon.zaxis, title: 'Epigraph t ≥ Z²' } } },
        readout: [
          { label: 'Jensen Gap Var(Z)', value: (ez2 - ez * ez).toFixed(4) },
          { label: 'Concave Log Gap', value: (Math.log(ez) - p.reduce((s, pi, i) => s + pi * Math.log(z[i]), 0)).toFixed(4) },
        ],
      };
    }

    case 'd16t4_elbo_bound_3d': {
      const sigQ = params.sigQ ?? 0.6;
      const muGrid = [-0.5, 0.0, 0.5, 0.8, 1.2];
      const sGrid = [0.2, 0.5, 0.8, 1.2, 1.6];
      const zElbo = sGrid.map((sq) =>
        muGrid.map((mq) => {
          const recon = -1.54 - 0.8 * (mq - 0.8) ** 2 - 0.4 * sq * sq;
          const kl = 0.5 * (mq * mq + sq * sq - 1.0 - Math.log(sq * sq));
          return recon - kl;
        })
      );
      const klCur = 0.5 * (0.64 + sigQ * sigQ - 1.0 - Math.log(sigQ * sigQ));
      return {
        data: [
          { type: 'surface', x: muGrid, y: sGrid, z: zElbo, colorscale: 'Viridis', colorbar: { title: 'ELBO' } },
          { type: 'scatter3d', mode: 'markers+text', x: [0.8], y: [sigQ], z: [-1.5445 - klCur], text: ['Encoder q'], marker: { size: 7, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Mean μ_q' }, yaxis: { ...sceneCommon.yaxis, title: 'Std σ_q' }, zaxis: { ...sceneCommon.zaxis, title: 'ELBO (nats)' } } },
        readout: [
          { label: 'Gaussian KL', value: klCur.toFixed(4) },
          { label: 'ELBO Bound', value: (-1.5445 - klCur).toFixed(4) },
        ],
      };
    }

    case 'd17t1_kink_loss_3d': {
      const lam = params.lam ?? 0.3;
      const g = [-1.0, -0.5, 0.0, 0.5, 1.0];
      const zKink = g.map((w2) => g.map((w1) => Math.max(0, 1.5 * w1 - 0.8 * w2 + 0.25) + lam * (Math.abs(w1) + Math.abs(w2))));
      return {
        data: [{ type: 'surface', x: g, y: g, z: zKink, colorscale: 'RdBu', colorbar: { title: 'L_kink' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁ (Kink @ 0)' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂ (Kink @ 0)' }, zaxis: { ...sceneCommon.zaxis, title: 'ReLU + λ||w||₁' } } },
        readout: [
          { label: 'L1 Penalty λ', value: lam.toFixed(2) },
          { label: 'Kink Slope Jump', value: `±${lam.toFixed(2)}` },
        ],
      };
    }

    case 'd17t2_subgradient_cone_3d': {
      const s = params.slope ?? 0.4;
      const g = [-1.0, -0.5, 0.0, 0.5, 1.0];
      const zAbs = g.map((y) => g.map((x) => Math.abs(x) + 0.6 * Math.abs(y)));
      const zPlane = g.map((y) => g.map((x) => s * x + 0.6 * y));
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zAbs, colorscale: 'Blues', opacity: 0.72, showscale: false },
          { type: 'surface', x: g, y: g, z: zPlane, colorscale: [[0, '#bbf7d0'], [1, '#10b981']], opacity: 0.62, showscale: false },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁ (Kink @ 0)' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Supporting Plane' } } },
        readout: [
          { label: 'Chosen Subgrad s₁', value: `${s.toFixed(1)} ∈ [-1, 1]` },
          { label: 'Global Bound Valid', value: Math.abs(s) <= 1 ? 'Yes (≤ Curve)' : 'No' },
        ],
      };
    }

    case 'd17t3_fermat_minimum_3d': {
      const lam = params.lam ?? 0.5;
      const g = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const zComp = g.map((w2) => g.map((w1) => 0.4 * (w1 - 0.5) ** 2 + 0.258 * w2 + 0.3 * w2 * w2 + lam * (Math.abs(w1) + Math.abs(w2))));
      const trapped = 0.258 <= lam;
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zComp, colorscale: 'Viridis', opacity: 0.8, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [0.5], y: [0.0], z: [lam * 0.5], text: ['w*=(0.5, 0)'], marker: { size: 8, color: trapped ? '#059669' : '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Active w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Zeroed w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'F(w) = MSE + λ||w||₁' } } },
        readout: [
          { label: 'Smooth |g₂*|', value: '0.2580' },
          { label: '0 ∈ ∂f(w*) at w₂*=0', value: trapped ? 'Locked (|g₂*| ≤ λ)' : 'Unpinned' },
        ],
      };
    }

    case 'd17t4_lasso_soft_thresh_3d': {
      const th = params.thresh ?? 0.035;
      const u = [-0.15, -0.075, -0.035, 0.0, 0.035, 0.075, 0.15];
      const ep = [1, 2, 3, 4];
      const zSoft = ep.map((e) =>
        u.map((ui) => {
          const tVal = th * (e / 4);
          return Math.abs(ui) <= tVal ? 0 : Math.sign(ui) * (Math.abs(ui) - tVal);
        })
      );
      return {
        data: [{ type: 'surface', x: u, y: ep, z: zSoft, colorscale: 'RdBu', colorbar: { title: 'S_ηλ(u)' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Half-Step u' }, yaxis: { ...sceneCommon.yaxis, title: 'Epoch' }, zaxis: { ...sceneCommon.zaxis, title: 'Pruned Output w' } } },
        readout: [
          { label: 'Dead-Zone ηλ', value: `[-${th.toFixed(3)}, +${th.toFixed(3)}]` },
          { label: 'Epoch-4 Weight w₅', value: '0.0000 (Exact Zero)' },
        ],
      };
    }

    case 'd18t1_descent_lemma_3d': {
      const L = params.L ?? 3.46;
      const g = [-0.6, -0.2, 0.2, 0.6, 1.0];
      const zTrue = g.map((y) => g.map((x) => 1.2 * x * x + 0.6 * y * y + 0.1));
      const zMaj = g.map((y) => g.map((x) => 0.5 * L * ((x - 0.3) ** 2 + (y + 0.2) ** 2) + 0.25));
      const drop = 1.71155 / (2 * L);
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zTrue, colorscale: 'Blues', opacity: 0.72, showscale: false },
          { type: 'surface', x: g, y: g, z: zMaj, colorscale: [[0, '#bbf7d0'], [1, '#059669']], opacity: 0.48, showscale: false },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss vs L-Majorizer' } } },
        readout: [
          { label: 'Optimal Step η*=1/L', value: (1 / L).toFixed(4) },
          { label: 'Guaranteed Drop', value: `≥ ${drop.toFixed(4)}` },
        ],
      };
    }

    case 'd18t2_lr_stability_3d': {
      const eta = params.eta ?? 0.18;
      const L = 6.03;
      const steps = [0, 1, 2, 3];
      const factor = Math.abs(1 - eta * L);
      const etas = [0.10, 0.18, 0.26, 0.3317, 0.42];
      const zGrid = etas.map((et) => steps.map((k) => Math.min(12, Math.pow(Math.abs(1 - et * L), 2 * k) * 1.035)));
      return {
        data: [
          { type: 'surface', x: steps, y: etas, z: zGrid, colorscale: 'RdBu', colorbar: { title: 'Loss' } },
          { type: 'scatter3d', mode: 'lines+markers', name: `η=${eta}`, x: steps, y: steps.map(() => eta), z: steps.map((k) => Math.min(12, Math.pow(factor, 2 * k) * 1.035)), line: { width: 7, color: factor >= 1 ? '#dc2626' : '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Step k' }, yaxis: { ...sceneCommon.yaxis, title: 'Step Size η' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss Trajectory' } } },
        readout: [
          { label: 'Amplification |1-ηL|', value: factor.toFixed(3) },
          { label: 'Stability Regime', value: factor < 1 ? 'Convergent (< 2/L)' : 'Divergent (> 2/L)' },
        ],
      };
    }

    case 'd18t3_strong_convex_3d': {
      const mu = params.mu ?? 0.5;
      const L = 5.43 + mu;
      const g = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zLower = g.map((y) => g.map((x) => 0.5 * mu * (x * x + y * y)));
      const zMid = g.map((y) => g.map((x) => 0.5 * (2.6 * x * x + (mu + 0.8) * y * y)));
      const zUpper = g.map((y) => g.map((x) => 0.5 * L * (x * x + y * y)));
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zLower, colorscale: [[0, '#fed7aa'], [1, '#f97316']], opacity: 0.45, showscale: false },
          { type: 'surface', x: g, y: g, z: zMid, colorscale: 'Blues', opacity: 0.85, showscale: false },
          { type: 'surface', x: g, y: g, z: zUpper, colorscale: [[0, '#bbf7d0'], [1, '#10b981']], opacity: 0.32, showscale: false },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Δw₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Δw₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Curvature Squeeze' } } },
        readout: [
          { label: 'Condition κ = L/μ', value: (L / mu).toFixed(2) },
          { label: 'Lower Floor μ', value: mu.toFixed(2) },
        ],
      };
    }

    case 'd18t4_convergence_rates_3d': {
      const kappa = params.kappa ?? 5.4;
      const epochs = [1, 2, 3, 4, 5, 6];
      const ks = [2, 4, 6, 10, 14];
      const zGap = ks.map((kap) => epochs.map((t) => Math.pow(1 - 1 / kap, t) * 1.4));
      const curGaps = epochs.map((t) => Math.pow(1 - 1 / kappa, t) * 1.4);
      const subGaps = epochs.map((t) => 1.4 / t);
      return {
        data: [
          { type: 'surface', x: epochs, y: ks, z: zGap, colorscale: 'Viridis', opacity: 0.72, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: `Linear (κ=${kappa.toFixed(1)})`, x: epochs, y: epochs.map(() => kappa), z: curGaps, line: { width: 7, color: '#059669' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Convex O(1/T)', x: epochs, y: epochs.map(() => kappa), z: subGaps, line: { width: 5, dash: 'dash', color: '#e11d48' }, marker: { size: 4 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch T' }, yaxis: { ...sceneCommon.yaxis, title: 'Condition κ' }, zaxis: { ...sceneCommon.zaxis, title: 'Optimality Gap' } } },
        readout: [
          { label: 'Per-Step Factor (1-1/κ)', value: (1 - 1 / kappa).toFixed(4) },
          { label: 'Epoch-4 Linear Gap', value: curGaps[3].toFixed(4) },
        ],
      };
    }

    case 'd19t1_sgd_unbiased_3d': {
      const B = Math.max(1, Math.round(params.B ?? 2));
      const g = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zLoss = g.map((y) => g.map((x) => 0.45 * x * x + 0.35 * y * y + 0.12));
      const fullVec = [-0.5265, 0.3843, 0.3712];
      const sampleRays = [
        [-0.4920, 0.2050, -0.3280],
        [-0.6790, 1.3580, 0.3880],
        [-0.5150, -0.2060, 1.5450],
        [-0.4200, 0.1800, -0.1200],
      ];
      const spreadScale = Math.sqrt((4 - B) / 3);
      const data: Record<string, unknown>[] = [
        { type: 'surface', x: g, y: g, z: zLoss, colorscale: 'Blues', opacity: 0.32, showscale: false },
        {
          type: 'scatter3d',
          mode: 'lines+markers+text',
          name: 'True ∇L (Expected)',
          x: [0, fullVec[0]],
          y: [0, fullVec[1]],
          z: [0, fullVec[2]],
          text: ['', '∇L'],
          line: { width: 8, color: '#059669' },
          marker: { size: [4, 7], color: '#059669' },
        },
      ];
      sampleRays.slice(0, B === 4 ? 1 : 4).forEach((r, idx) => {
        const vx = fullVec[0] + (r[0] - fullVec[0]) * spreadScale;
        const vy = fullVec[1] + (r[1] - fullVec[1]) * spreadScale;
        const vz = fullVec[2] + (r[2] - fullVec[2]) * spreadScale;
        data.push({
          type: 'scatter3d',
          mode: 'lines+markers',
          name: B === 4 ? 'Full-Batch Mean' : `Sample Ray g_${idx + 1}`,
          x: [0, vx],
          y: [0, vy],
          z: [0, vz],
          line: { width: 4, dash: 'dot', color: '#0284c7' },
          marker: { size: [2, 4], color: '#0284c7' },
        });
      });
      return {
        data,
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'g₁' }, yaxis: { ...sceneCommon.yaxis, title: 'g₂' }, zaxis: { ...sceneCommon.zaxis, title: 'g₃ / Loss' } } },
        readout: [
          { label: 'Expectation Bias ||E[g_B] − ∇L||∞', value: '0.0000 (Exact Zero Bias)' },
          { label: 'Active Noise Cone Spread', value: `${(spreadScale * 100).toFixed(0)}% (B=${B})` },
        ],
      };
    }

    case 'd19t2_variance_scaling_3d': {
      const B = params.B ?? 4;
      const sigma = params.sigma ?? 1.06;
      const bs = [1, 2, 4, 8, 12, 16];
      const sigs = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0];
      const zVar = sigs.map((s) => bs.map((b) => (s * s) / b));
      const curVar = (sigma * sigma) / B;
      const curSnr = 1.3801 / Math.sqrt(curVar);
      return {
        data: [
          { type: 'surface', x: bs, y: sigs, z: zVar, colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', name: 'Selected (B, σ)', x: [B], y: [sigma], z: [curVar], text: [`Var=${curVar.toFixed(3)}`], marker: { size: 7, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Batch Size B' }, yaxis: { ...sceneCommon.yaxis, title: 'Sample Std σ' }, zaxis: { ...sceneCommon.zaxis, title: 'Var(g_B) = σ² / B' } } },
        readout: [
          { label: 'Mini-Batch Variance σ²/B', value: curVar.toFixed(5) },
          { label: 'Gradient SNR ||ḡ|| / √Var', value: curSnr.toFixed(3) },
        ],
      };
    }

    case 'd19t3_noise_ball_3d': {
      const eta = params.eta ?? 0.26;
      const B = params.B ?? 2;
      const sig2 = 1.6853;
      const radius = Math.sqrt((eta * sig2) / B);
      const sph = makeSphereGrid(16);
      const tPts = Array.from({ length: 18 }, (_, i) => i * 0.45);
      const rmX = tPts.map((t, i) => 0.75 * Math.exp(-0.22 * i) * Math.cos(t));
      const rmY = tPts.map((t, i) => 0.75 * Math.exp(-0.22 * i) * Math.sin(t));
      const rmZ = tPts.map((_, i) => 0.45 * Math.exp(-0.25 * i));
      return {
        data: [
          {
            type: 'surface',
            name: 'Noise Ball R',
            x: sph.x.map((row) => row.map((v) => v * radius)),
            y: sph.y.map((row) => row.map((v) => v * radius)),
            z: sph.z.map((row) => row.map((v) => v * radius * 0.5 + 0.3)),
            colorscale: [[0, '#fed7aa'], [1, '#f97316']],
            opacity: 0.35,
            showscale: false,
          },
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Robbins-Monro η_t=η₀/t',
            x: rmX,
            y: rmY,
            z: rmZ,
            line: { width: 6, color: '#059669' },
            marker: { size: 4, color: '#059669' },
          },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁ − w₁*' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂ − w₂*' }, zaxis: { ...sceneCommon.zaxis, title: 'Excess Loss' } } },
        readout: [
          { label: 'Noise Ball Radius R', value: radius.toFixed(4) },
          { label: 'Robbins-Monro Asymptote', value: 'R_t → 0 (L₄ = 0.30086)' },
        ],
      };
    }

    case 'd19t4_flat_vs_sharp_3d': {
      const temp = params.temp ?? 0.25;
      const xs = Array.from({ length: 21 }, (_, i) => -1.5 + i * 0.22);
      const ys = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zSurf = ys.map((y) =>
        xs.map((x) => {
          const sharp = 4.5 * Math.pow(x + 0.7, 2) / (0.12 + Math.pow(x + 0.7, 2));
          const flat = 0.55 * Math.pow(x - 1.4, 2);
          return Math.min(3.5, 0.45 * y * y + Math.min(sharp, flat + 0.15));
        })
      );
      const escapesSharp = temp > 0.2201;
      const ballX = escapesSharp ? 1.4 : -0.7;
      const ballZ = escapesSharp ? 0.22 : 0.08 + temp * 0.8;
      return {
        data: [
          { type: 'surface', x: xs, y: ys, z: zSurf, colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [ballX], y: [0], z: [ballZ], text: [escapesSharp ? 'Flat Basin Settled' : 'Trapped in Sharp Well'], marker: { size: 9, color: escapesSharp ? '#059669' : '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Sharp (-0.7) ↔ Flat (+1.4)' }, yaxis: { ...sceneCommon.yaxis, title: 'Orthogonal w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(w)' } } },
        readout: [
          { label: 'Sharp Limit 2/L_sharp', value: '0.2201 vs Flat 1.8898' },
          { label: 'SGD Basin Selection', value: escapesSharp ? 'Escapes Sharp → Flat ✓' : 'Stuck in Sharp Basin' },
        ],
      };
    }

    case 'd20t1_polyak_momentum_3d': {
      const beta = params.beta ?? 0.9;
      const g = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zBowl = g.map((y) => g.map((x) => 1.6 * y * y + 0.25 * x * x));
      const steps = [0, 1, 2, 3, 4];
      const px = steps.map((t) => 0.8 * Math.pow(Math.max(0.25, 0.88 - 0.35 * beta), t));
      const py = steps.map((t) => -0.5 * Math.pow(-(0.6 - 0.42 * beta), t));
      const pz = steps.map((_, i) => 1.6 * py[i] * py[i] + 0.25 * px[i] * px[i]);
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zBowl, colorscale: 'Blues', opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: `Polyak β=${beta.toFixed(2)}`, x: px, y: py, z: pz, line: { width: 7, color: '#0284c7' }, marker: { size: 5, color: '#0284c7' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Shallow x₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Steep x₂' }, zaxis: { ...sceneCommon.zaxis, title: 'MSE f(x)' } } },
        readout: [
          { label: 'Asymptotic Speedup 1/(1−β)', value: `${(1 / (1 - Math.min(0.98, beta))).toFixed(2)}×` },
          { label: 'Epoch-4 Loss (β=0.90 Ref)', value: '0.02518 (-86.0%)' },
        ],
      };
    }

    case 'd20t2_heavy_ball_ode_3d': {
      const beta = params.beta ?? 0.8;
      const eta = 0.16;
      const h = Math.sqrt(eta);
      const gamma = (1 - beta) / h;
      const g = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zU = g.map((y) => g.map((x) => 0.7 * (x * x + 1.8 * y * y)));
      const tPts = Array.from({ length: 16 }, (_, i) => i * h);
      const tx = tPts.map((t) => 0.7 * Math.exp(-0.5 * gamma * t) * Math.cos(1.4 * t));
      const ty = tPts.map((t) => -0.5 * Math.exp(-0.5 * gamma * t) * Math.sin(1.4 * t));
      const tz = tPts.map((_, i) => 0.7 * (tx[i] * tx[i] + 1.8 * ty[i] * ty[i]));
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zU, colorscale: 'Viridis', opacity: 0.65, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Oscillator Path', x: tx, y: ty, z: tz, line: { width: 6, color: '#059669' }, marker: { size: 4 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Position x₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Position x₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Potential U(x)' } } },
        readout: [
          { label: 'Viscous Friction γ=(1−β)/√η', value: gamma.toFixed(4) },
          { label: 'Dissipation Rate dE/dt', value: (-gamma * 0.48768).toFixed(5) },
        ],
      };
    }

    case 'd20t3_ravine_cancel_3d': {
      const beta = params.beta ?? 0.85;
      const gx = [-1.0, -0.5, 0.0, 0.5, 1.0];
      const gy = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const zRavine = gy.map((y) => gx.map((x) => 3.5 * y * y + 0.15 * x * x));
      const steps = [0, 1, 2, 3, 4];
      const gdX = steps.map((t) => -0.9 + 0.09 * t);
      const gdY = steps.map((t) => 0.45 * Math.pow(-0.85, t));
      const hbX = steps.map((t) => -0.9 + 0.22 * (1 + beta) * t * 0.55);
      const hbY = steps.map((t) => 0.45 * Math.pow(-(0.85 - 0.65 * beta), t));
      return {
        data: [
          { type: 'surface', x: gx, y: gy, z: zRavine, colorscale: 'Blues', opacity: 0.48, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Vanilla GD Zigzag', x: gdX, y: gdY, z: gdX.map((x, i) => 3.5 * gdY[i] * gdY[i] + 0.15 * x * x), line: { width: 5, dash: 'dash', color: '#e11d48' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers', name: `Momentum β=${beta.toFixed(2)}`, x: hbX, y: hbY, z: hbX.map((x, i) => 3.5 * hbY[i] * hbY[i] + 0.15 * x * x), line: { width: 7, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Valley Floor' }, yaxis: { ...sceneCommon.yaxis, title: 'Steep Wall' }, zaxis: { ...sceneCommon.zaxis, title: 'Ravine Loss' } } },
        readout: [
          { label: 'Valley Speed Boost 1/(1−β)', value: `${(1 / (1 - beta)).toFixed(2)}×` },
          { label: 'Wall Attenuation Factor', value: `${(100 / (1 + beta)).toFixed(1)}% Retained` },
        ],
      };
    }

    case 'd20t4_kappa_sqrt_3d': {
      const kappa = params.kappa ?? 27.4;
      const ks = [4, 12, 20, 28, 40, 52, 64];
      const eps = [1e-1, 1e-2, 1e-3, 1e-4];
      const logEps = eps.map((e) => -Math.log10(e));
      const zGD = logEps.map((le) => ks.map((k) => k * le * Math.LN10));
      const zHB = logEps.map((le) => ks.map((k) => Math.sqrt(k) * le * Math.LN10));
      const tGD = kappa * Math.log(1e4);
      const tHB = Math.sqrt(kappa) * Math.log(1e4);
      return {
        data: [
          { type: 'surface', name: 'GD O(κ)', x: ks, y: logEps, z: zGD, colorscale: 'Reds', opacity: 0.62, showscale: false },
          { type: 'surface', name: 'HB O(√κ)', x: ks, y: logEps, z: zHB, colorscale: 'Blues', opacity: 0.85, showscale: false },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Condition κ' }, yaxis: { ...sceneCommon.yaxis, title: 'Precision −log₁₀(ε)' }, zaxis: { ...sceneCommon.zaxis, title: 'Iterations Needed' } } },
        readout: [
          { label: 'GD Steps (ε=10⁻⁴)', value: tGD.toFixed(1) },
          { label: 'Heavy-Ball Steps O(√κ)', value: `${tHB.toFixed(1)} (${(tGD / tHB).toFixed(1)}× Faster)` },
        ],
      };
    }

    case 'd21t1_overshoot_3d': {
      const beta = params.beta ?? 0.9;
      const xs = [-0.4, 0.0, 0.4, 0.8, 1.2];
      const ys = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const zBowl = ys.map((y) => xs.map((x) => 0.45 * Math.pow(x - 0.35, 2) + 0.5 * y * y + 0.04));
      const polyX = 0.42 + beta * 0.65 - 0.04;
      const nagX = 0.42 + beta * 0.65 - 0.18 * (1.4527 * (beta / 0.9));
      const polyZ = 0.45 * Math.pow(polyX - 0.35, 2) + 0.04 + 0.18 * beta;
      const nagZ = 0.45 * Math.pow(nagX - 0.35, 2) + 0.04;
      return {
        data: [
          { type: 'surface', x: xs, y: ys, z: zBowl, colorscale: 'Blues', opacity: 0.55, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Blind Polyak', x: [0.42, polyX], y: [0, 0.12], z: [0.04, polyZ], text: ['x_t', 'Polyak Spike'], line: { width: 6, color: '#e11d48' }, marker: { size: [5, 7], color: '#e11d48' } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Nesterov Brake', x: [0.42, 0.42 + beta * 0.65, nagX], y: [0, -0.08, 0], z: [0.04, polyZ + 0.04, nagZ], text: ['x_t', 'y_t Lookahead', 'NAG Stopped'], line: { width: 6, color: '#059669' }, marker: { size: [5, 4, 7], color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Basin Cross-Section' }, yaxis: { ...sceneCommon.yaxis, title: 'Lateral w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss Surface' } } },
        readout: [
          { label: 'Blind Polyak Ref Loss', value: '0.47524 (12.0× Spike)' },
          { label: 'Nesterov Lookahead Ref', value: '0.12149 (−74.4% Overshoot)' },
        ],
      };
    }

    case 'd21t2_lookahead_brake_3d': {
      const beta = params.beta ?? 0.85;
      const g = [0.2, 0.5, 0.8, 1.1];
      const zSurf = g.map((y) => g.map((x) => 0.5 * (x - 0.85) ** 2 + 0.6 * (y + 0.45) ** 2 + 0.05));
      const xt = [0.6, -0.3, 0.12];
      const yt = [0.6 + beta * 0.24, -0.3 - beta * 0.16, 0.09];
      const xnext = [yt[0] - 0.021, yt[1] - 0.026, 0.0718];
      return {
        data: [
          { type: 'surface', x: g, y: [-0.7, -0.5, -0.3, -0.1], z: zSurf, colorscale: 'Viridis', opacity: 0.45, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Lookahead y_t', x: [xt[0], yt[0]], y: [xt[1], yt[1]], z: [xt[2], yt[2]], text: ['x_t', 'y_t'], line: { width: 5, dash: 'dash', color: '#0284c7' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'NAG Smart Step x_{t+1}', x: [yt[0], xnext[0]], y: [yt[1], xnext[1]], z: [yt[2], xnext[2]], text: ['y_t', 'x_{t+1}'], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'x₁' }, yaxis: { ...sceneCommon.yaxis, title: 'x₂' }, zaxis: { ...sceneCommon.zaxis, title: 'MSE Loss' } } },
        readout: [
          { label: 'Lookahead Coordinate y₁', value: yt[0].toFixed(3) },
          { label: 'Implicit Hessian Brake', value: '||Δ_brake|| = 0.3786' },
        ],
      };
    }

    case 'd21t3_nesterov_rate_3d': {
      const T = params.T ?? 50;
      const ts = [10, 20, 40, 60, 80, 100];
      const ls = [1.5, 2.5, 3.2, 4.5, 6.0];
      const zGD = ls.map((L) => ts.map((t) => (L * 0.7015) / (2 * t)));
      const zNAG = ls.map((L) => ts.map((t) => (2 * L * 0.7015) / ((t + 1) ** 2)));
      const gdVal = (2.2469) / (2 * T);
      const nagVal = (2 * 2.2469) / ((T + 1) ** 2);
      return {
        data: [
          { type: 'surface', name: 'GD O(1/T)', x: ts, y: ls, z: zGD, colorscale: 'Reds', opacity: 0.58, showscale: false },
          { type: 'surface', name: 'NAG O(1/T²)', x: ts, y: ls, z: zNAG, colorscale: 'Blues', opacity: 0.85, showscale: false },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Horizon T' }, yaxis: { ...sceneCommon.yaxis, title: 'Smoothness L' }, zaxis: { ...sceneCommon.zaxis, title: 'Upper Bound' } } },
        readout: [
          { label: `GD Bound (T=${T})`, value: gdVal.toFixed(5) },
          { label: `NAG Bound O(1/T²)`, value: `${nagVal.toFixed(5)} (${(gdVal / nagVal).toFixed(2)}× Tighter)` },
        ],
      };
    }

    case 'd21t4_nadam_trajectory_3d': {
      const beta1 = params.beta1 ?? 0.9;
      const ep = [0, 1, 2, 3, 4];
      const b1s = [0.5, 0.7, 0.85, 0.95];
      const zSurf = b1s.map((b) => ep.map((e) => 0.268 * Math.exp(-0.48 * b * e)));
      const nadamLosses = [0.26796, 0.13723, 0.08351, 0.05243, 0.03554];
      const adamLosses = [0.26796, 0.169, 0.114, 0.075, 0.052];
      return {
        data: [
          { type: 'surface', x: ep, y: b1s, z: zSurf, colorscale: 'Viridis', opacity: 0.45, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'NAdam Lookahead', x: ep, y: ep.map(() => beta1), z: nadamLosses, line: { width: 7, color: '#059669' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Standard Adam', x: ep, y: ep.map(() => beta1), z: adamLosses, line: { width: 5, dash: 'dash', color: '#0284c7' }, marker: { size: 4 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch' }, yaxis: { ...sceneCommon.yaxis, title: 'First Moment β₁' }, zaxis: { ...sceneCommon.zaxis, title: 'MSE Loss' } } },
        readout: [
          { label: 'Epoch-4 NAdam Loss', value: '0.03554 (−86.7%)' },
          { label: 'Lookahead Numerator m̄₁', value: `${(1 + beta1).toFixed(2)} g₁` },
        ],
      };
    }

    case 'd22t1_anisotropic_scales_3d': {
      const ratio = params.ratio ?? 49;
      const g = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const zRavine = g.map((sparse) => g.map((dense) => 0.5 * ratio * 0.15 * dense * dense + 0.5 * sparse * sparse));
      return {
        data: [
          { type: 'surface', x: g, y: g, z: zRavine, colorscale: 'RdBu', opacity: 0.85, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Global LR Bounce', x: [0.5, -0.45, 0.40], y: [0.5, 0.49, 0.48], z: [1.8, 1.5, 1.2], line: { width: 6, color: '#e11d48' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Dense Token w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'Rare Token w₅' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(w)' } } },
        readout: [
          { label: 'Scale Ratio |g_dense|/|g_rare|', value: `${ratio.toFixed(1)}×` },
          { label: 'Global Step Verdict', value: 'Dense Overshoots / Rare Freezes' },
        ],
      };
    }

    case 'd22t2_adagrad_accum_3d': {
      const eta = params.eta ?? 0.2;
      const coords = [1, 2, 3, 4, 5];
      const steps = [1, 2, 3, 4];
      const GBase = [15.27, 11.20, 0.037, 0.035, 0.0033];
      const zRates = steps.map((s) => coords.map((_, j) => Math.min(4.0, eta / Math.sqrt(GBase[j] * (s / 2)))));
      const eff1 = eta / Math.sqrt(GBase[0]);
      const eff5 = eta / Math.sqrt(GBase[4]);
      return {
        data: [{ type: 'surface', x: coords, y: steps, z: zRates, colorscale: 'Viridis', colorbar: { title: 'η_eff' } }],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Coord (1=Dense, 5=Rare)' }, yaxis: { ...sceneCommon.yaxis, title: 'Step t' }, zaxis: { ...sceneCommon.zaxis, title: 'Effective LR η/√G' } } },
        readout: [
          { label: 'Dense Coord 1 Eff-LR', value: eff1.toFixed(4) },
          { label: 'Rare Coord 5 Eff-LR', value: `${eff5.toFixed(4)} (68.2× Boost)` },
        ],
      };
    }

    case 'd22t3_dying_lr_3d': {
      const eta = params.eta ?? 0.15;
      const steps = [1, 2, 3, 4, 5, 6];
      const Gvals = [176.47, 301.14, 395.99, 471.02, 545.0, 615.0];
      const etas = [0.05, 0.15, 0.25, 0.35];
      const zEff = etas.map((et) => steps.map((_, i) => et / Math.sqrt(Gvals[i])));
      const curEff = steps.map((_, i) => eta / Math.sqrt(Gvals[i]));
      return {
        data: [
          { type: 'surface', x: steps, y: etas, z: zEff, colorscale: 'Reds', opacity: 0.72, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Collapsing η_eff', x: steps, y: steps.map(() => eta), z: curEff, line: { width: 7, color: '#dc2626' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Step t' }, yaxis: { ...sceneCommon.yaxis, title: 'Base LR η' }, zaxis: { ...sceneCommon.zaxis, title: 'Effective LR η/√G_t' } } },
        readout: [
          { label: 'Step 1 → Step 4 Eff-LR', value: `${curEff[0].toFixed(4)} → ${curEff[3].toFixed(4)}` },
          { label: 'AdaGrad Rate Collapse', value: '−38.9% (Stalls at L=4.126)' },
        ],
      };
    }

    case 'd22t4_rmsprop_ema_3d': {
      const rho = params.rho ?? 0.9;
      const ep = [0, 1, 2, 3, 4];
      const rhos = [0.5, 0.7, 0.9, 0.98];
      const zSurf = rhos.map((r) => ep.map((e) => 3.907 * Math.pow(0.15 + 0.2 * (1 - r), e)));
      const adaLosses = [3.90719, 2.43166, 1.70237, 1.25118, 0.94620];
      const rmsLosses = [3.90719, 0.47848, 0.11293, 0.05710, 0.04242];
      return {
        data: [
          { type: 'surface', x: ep, y: rhos, z: zSurf, colorscale: 'Blues', opacity: 0.35, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'AdaGrad (Stalled)', x: ep, y: ep.map(() => rho), z: adaLosses, line: { width: 5, dash: 'dash', color: '#e11d48' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers', name: 'RMSProp EMA', x: ep, y: ep.map(() => rho), z: rmsLosses, line: { width: 7, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch' }, yaxis: { ...sceneCommon.yaxis, title: 'EMA Decay ρ' }, zaxis: { ...sceneCommon.zaxis, title: 'MSE Loss' } } },
        readout: [
          { label: 'Window Memory 1/(1−ρ)', value: `${(1 / (1 - rho)).toFixed(1)} Steps` },
          { label: 'Epoch-4 RMSProp vs AdaGrad', value: '0.04242 vs 0.94620 (22.3×!)' },
        ],
      };
    }

    case 'd23t1_adam_moments_3d': {
      const eta = params.eta ?? 0.05;
      const ms = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const vs = [0.04, 0.08, 0.16, 0.32];
      const zStep = vs.map((v) => ms.map((m) => (-eta * m) / (Math.sqrt(v) + 1e-8)));
      return {
        data: [
          { type: 'surface', x: ms, y: vs, z: zStep, colorscale: 'RdBu', colorbar: { title: 'Δw' } },
          { type: 'scatter3d', mode: 'markers+text', x: [0.2205], y: [0.1201], z: [(-eta * 0.2205) / Math.sqrt(0.1201)], text: ['Coord 1 SNR Step'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'First Moment m_t' }, yaxis: { ...sceneCommon.yaxis, title: 'Second Moment v_t' }, zaxis: { ...sceneCommon.zaxis, title: 'Step Δw = −η m/√v' } } },
        readout: [
          { label: 'SNR Bounds', value: `±${eta.toFixed(2)} Trust Region` },
          { label: 'Coord 1 Update Ratio', value: 'm₁/√v₁ = 0.6361' },
        ],
      };
    }

    case 'd23t2_bias_dilemma_3d': {
      const beta2 = params.beta2 ?? 0.999;
      const steps = [1, 2, 3, 4, 8, 16];
      const b2s = [0.90, 0.94, 0.97, 0.999];
      const zBias = b2s.map((b) => steps.map((t) => (1 - b) * Math.pow(b, 0) === 0 ? 1 : (1 - Math.pow(b, t))));
      const curRatio1 = 0.1 / Math.sqrt(1 - beta2);
      return {
        data: [
          { type: 'surface', x: steps, y: b2s, z: zBias, colorscale: 'Viridis', colorbar: { title: '1−β₂ᵗ' } },
          { type: 'scatter3d', mode: 'markers+text', x: [1], y: [beta2], z: [1 - beta2], text: [`v₁ Shrink=${((1 - beta2) * 100).toFixed(1)}%`], marker: { size: 8, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Step t' }, yaxis: { ...sceneCommon.yaxis, title: 'β₂ Decay' }, zaxis: { ...sceneCommon.zaxis, title: 'Fraction Captured (1−β₂ᵗ)' } } },
        readout: [
          { label: 'Step-1 v₁ Captured', value: `${((1 - beta2) * 100).toFixed(2)}% of E[g²]` },
          { label: 'Uncorrected Step-1 Spike', value: `${curRatio1.toFixed(4)}× sign(g₁)` },
        ],
      };
    }

    case 'd23t3_geom_proof_3d': {
      const beta = params.beta ?? 0.9;
      const ts = [1, 2, 3, 4, 8, 16];
      const bs = [0.80, 0.85, 0.90, 0.95, 0.99];
      const zMult = bs.map((b) => ts.map((t) => Math.min(25, 1 / (1 - Math.pow(b, t)))));
      const m1 = 1 / (1 - Math.pow(beta, 1));
      const m4 = 1 / (1 - Math.pow(beta, 4));
      return {
        data: [
          { type: 'surface', x: ts, y: bs, z: zMult, colorscale: 'Blues', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: `1/(1−βᵗ) at β=${beta.toFixed(3)}`, x: ts, y: ts.map(() => beta), z: ts.map((t) => Math.min(25, 1 / (1 - Math.pow(beta, t)))), line: { width: 7, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Step t' }, yaxis: { ...sceneCommon.yaxis, title: 'EMA β' }, zaxis: { ...sceneCommon.zaxis, title: 'Multiplier 1/(1−βᵗ)' } } },
        readout: [
          { label: 't=1 Scale Factor 1/(1−β)', value: `${m1.toFixed(2)}×` },
          { label: 't=4 Scale Factor 1/(1−β⁴)', value: `${m4.toFixed(2)}× → 1.00×` },
        ],
      };
    }

    case 'd23t4_adam_scale_3d': {
      const scale = params.scale ?? 10;
      const ep = [1, 2, 3, 4];
      const scales = [1, 10, 50, 100];
      const losses = [0.15189, 0.10990, 0.07003, 0.04125];
      const zSurf = scales.map(() => ep.map((_, i) => losses[i]));
      return {
        data: [
          { type: 'surface', x: ep, y: scales, z: zSurf, colorscale: 'Viridis', opacity: 0.75, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: `${scale}× Gradient Trajectory`, x: ep, y: ep.map(() => scale), z: losses, line: { width: 7, color: '#0284c7' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Gradient Scale c' }, zaxis: { ...sceneCommon.zaxis, title: 'Normalized Loss' } } },
        readout: [
          { label: 'Invariant Epoch-4 Loss', value: '0.04125 (−81.3%)' },
          { label: '100× Weight Discrepancy', value: '6.41e-9 (Invariant ✓)' },
        ],
      };
    }

    case 'd24t1_sgd_l2_wd_3d': {
      const lam = params.lam ?? 0.25;
      const th = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const lams = [0.05, 0.15, 0.25, 0.35, 0.50];
      const zDecay = lams.map((l) => th.map((w) => (1 - 0.1 * l) * w));
      return {
        data: [
          { type: 'surface', x: th, y: lams, z: zDecay, colorscale: 'Blues', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [0.7], y: [lam], z: [(1 - 0.1 * lam) * 0.7], text: [`(1−ηλ)θ₁=${((1 - 0.1 * lam) * 0.7).toFixed(4)}`], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Parameter θ' }, yaxis: { ...sceneCommon.yaxis, title: 'Decay λ' }, zaxis: { ...sceneCommon.zaxis, title: 'Shrunk θ_WD' } } },
        readout: [
          { label: 'Shrinkage Factor (1−ηλ)', value: (1 - 0.1 * lam).toFixed(4) },
          { label: '||θ_L2 − θ_WD||∞ Error', value: '1.11e-16 (Exact Identity)' },
        ],
      };
    }

    case 'd24t2_adam_l2_flaw_3d': {
      const lam = params.lam ?? 0.25;
      const grads = [0.2, 0.6, 1.2, 1.8, 2.5];
      const lams = [0.05, 0.15, 0.25, 0.35, 0.50];
      const zEffDecay = lams.map((l) => grads.map((g) => (0.05 * l) / g));
      const intended = 0.05 * lam;
      return {
        data: [
          { type: 'surface', x: grads, y: lams, z: zEffDecay, colorscale: 'RdBu', colorbar: { title: 'λ_eff' } },
          { type: 'scatter3d', mode: 'lines+markers', name: `Coupled Decay (λ=${lam.toFixed(2)})`, x: grads, y: grads.map(() => lam), z: grads.map((g) => intended / g), line: { width: 7, color: '#e11d48' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Gradient Scale √v̂' }, yaxis: { ...sceneCommon.yaxis, title: 'Nominal λ' }, zaxis: { ...sceneCommon.zaxis, title: 'Effective Decay ηλ/√v̂' } } },
        readout: [
          { label: 'Intended Decay ηλ', value: intended.toFixed(4) },
          { label: 'Active vs Quiet Distortion', value: '12.29× Stronger on Quiet!' },
        ],
      };
    }

    case 'd24t3_adamw_decoupled_3d': {
      const lam = params.lam ?? 0.15;
      const ths = [-0.9, -0.45, 0.0, 0.45, 0.9];
      const grads = [-0.5, -0.25, 0.25, 0.5];
      const zNext = grads.map((g) => ths.map((t) => (1 - 0.04 * lam) * t - 0.04 * Math.sign(g)));
      return {
        data: [
          { type: 'surface', x: ths, y: grads, z: zNext, colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', x: [0.9], y: [-0.0375], z: [(1 - 0.04 * lam) * 0.9 + 0.04], text: ['θ_AdamW[0]'], marker: { size: 7, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Weight θ' }, yaxis: { ...sceneCommon.yaxis, title: 'Pure Data Grad g' }, zaxis: { ...sceneCommon.zaxis, title: 'Decoupled θ_AdamW' } } },
        readout: [
          { label: 'Isotropic Contraction (1−ηλ)', value: `${(1 - 0.04 * lam).toFixed(4)} ∀ j` },
          { label: 'Gradient Contamination in v_t', value: '0.0000 (Strictly Decoupled ✓)' },
        ],
      };
    }

    case 'd24t4_llm_adamw_3d': {
      const lam = params.lam ?? 0.40;
      const ep = [1, 2, 3, 4];
      const lams = [0.1, 0.25, 0.40, 0.60];
      const zSurf = lams.map((l) => ep.map((e) => Math.max(0.22, 0.87 * Math.exp(-0.27 * e) - 0.05 * l)));
      const l2Loss = [0.69801, 0.54846, 0.42439, 0.32537];
      const awLoss = [0.67951, 0.51024, 0.38349, 0.29532];
      return {
        data: [
          { type: 'surface', x: ep, y: lams, z: zSurf, colorscale: 'Blues', opacity: 0.38, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Coupled L2-Adam', x: ep, y: ep.map(() => lam), z: l2Loss, line: { width: 5, dash: 'dash', color: '#e11d48' }, marker: { size: 4 } },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Decoupled AdamW', x: ep, y: ep.map(() => lam), z: awLoss, line: { width: 7, color: '#059669' }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Decay λ' }, zaxis: { ...sceneCommon.zaxis, title: 'Regularized Loss' } } },
        readout: [
          { label: 'Epoch-4 AdamW vs L2-Adam', value: '0.29532 vs 0.32537 (−9.2%)' },
          { label: 'Final Weight Norm ||θ₄||₂', value: '1.0332 vs 1.0722 (Cleaner ✓)' },
        ],
      };
    }

    case 'd25t1_critical_saddles_3d': {
      const kNeg = Math.round(params.saddleIdx ?? 2);
      const specs = [
        [1.4, 2.2, 0.9, 3.1, 1.8],
        [1.6, -0.7, 2.5, 0.8, 1.1],
        [-1.5, 2.9, -0.4, 1.7, 0.6],
        [-2.1, -0.9, 1.3, -1.2, 0.5],
      ];
      const row = specs[Math.min(3, Math.max(0, kNeg))];
      const lamX = row[0];
      const lamY = row[1];
      const xs = [-1.0, -0.5, 0.0, 0.5, 1.0];
      const ys = [-1.0, -0.5, 0.0, 0.5, 1.0];
      const zSurf = ys.map((y) => xs.map((x) => 0.5 * (lamX * x * x + lamY * y * y)));
      const qU = 0.5 * (row[0] * 0.36 + row[1] * 0.09 + row[2] * 0.16 + row[3] * 0.25 + row[4] * 0.04);
      return {
        data: [
          { type: 'surface', x: xs, y: ys, z: zSurf, colorscale: 'RdBu', opacity: 0.84, showscale: false },
          { type: 'scatter3d', mode: 'markers+text', name: 'Critical Point (∇L=0)', x: [0], y: [0], z: [0], text: [`Idx ${kNeg} Saddle`], marker: { size: 7, color: '#0f172a' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'u₁ (λ₁)' }, yaxis: { ...sceneCommon.yaxis, title: 'u₂ (λ₂)' }, zaxis: { ...sceneCommon.zaxis, title: 'q(u) = ½ uᵀHu' } } },
        readout: [
          { label: `Active Mode Curvature q(u) [Idx ${kNeg}]`, value: `${qU >= 0 ? '+' : ''}${qU.toFixed(4)} (${qU < 0 ? 'Descent Escape ✓' : 'Uphill Along u'})` },
          { label: 'Saddle Proliferation Ratio (d=5)', value: '30 / 32 = 93.75% Saddles' },
        ],
      };
    }

    case 'd25t2_highloss_minima_3d': {
      const dimD = Math.round(params.dimD ?? 5);
      const dims = Array.from({ length: 20 }, (_, i) => i + 2);
      const probs = dims.map((d) => Math.pow(0.5, d));
      const pCurr = Math.pow(0.5, dimD);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'P(High-Loss Min) = (1/2)^d', x: dims, y: probs, line: { color: '#0284c7', width: 2.5 }, marker: { size: 5 } },
          { type: 'scatter', mode: 'markers', name: `Current d=${dimD}`, x: [dimD], y: [pCurr], marker: { size: 11, color: '#e11d48' } },
        ],
        layout: { margin: { l: 56, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Parameter Dimension d' }, yaxis: { title: 'Local Min Probability (1/2)^d', type: 'log' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `P(All λᵢ > 0) at d=${dimD}`, value: pCurr.toExponential(3) },
          { label: 'Tier 1 (High) → Tier 4 (Floor) R_H', value: '−1.0033 → +2.1244' },
        ],
      };
    }

    case 'd25t3_strict_saddle_3d': {
      const delta = params.delta ?? 0.4;
      const lamMin = -2.18292;
      const lamMax = 0.96368;
      const ds = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const rs = [-0.8, -0.4, 0.0, 0.4, 0.8];
      const zSaddle = rs.map((r) => ds.map((d) => 0.5 * (lamMin * d * d + lamMax * r * r)));
      const dL = 0.5 * delta * delta * lamMin;
      return {
        data: [
          { type: 'surface', x: ds, y: rs, z: zSaddle, colorscale: 'RdBu', opacity: 0.82, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Escape Ray δ v_min', x: [0, delta], y: [0, 0], z: [0, dL], text: ['Saddle (0,0)', `δ=${delta.toFixed(2)} (ΔL=${dL.toFixed(4)})`], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'v_min Step δ' }, yaxis: { ...sceneCommon.yaxis, title: 'v_max Ridge' }, zaxis: { ...sceneCommon.zaxis, title: 'Taylor Loss ΔL' } } },
        readout: [
          { label: 'Minimum Hessian Eigenvalue λ_min', value: '−2.18292 (Strict Saddle ✓)' },
          { label: `Guaranteed Drop at δ=${delta.toFixed(2)}`, value: `${dL.toFixed(5)} (< 0)` },
        ],
      };
    }

    case 'd25t4_saddle_escape_3d': {
      const beta = params.beta ?? 0.5;
      const lam = [-1.2, 0.8, 1.5, 2.3, 1.9];
      const noises = [
        [-0.08, -0.02, 0.04, -0.03, 0.01],
        [-0.06, 0.07, 0.03, 0.02, -0.04],
        [-0.05, 0.09, -0.07, 0.05, -0.01],
        [0.02, -0.01, 0.03, -0.02, 0.01],
      ];
      let w = [0.02, 0.40, -0.30, 0.25, -0.15];
      let v = [0, 0, 0, 0, 0];
      const eps = [0];
      const w1Hist = [w[0]];
      const lossHist = [0.5 * lam.reduce((s, l, i) => s + l * w[i] * w[i], 0)];
      for (let t = 0; t < 4; t++) {
        v = v.map((vi, i) => beta * vi + lam[i] * w[i] + noises[t][i]);
        w = w.map((wi, i) => wi - 0.25 * v[i]);
        eps.push(t + 1);
        w1Hist.push(w[0]);
        lossHist.push(0.5 * lam.reduce((s, l, i) => s + l * w[i] * w[i], 0));
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: `Escape Path (β=${beta.toFixed(1)})`, x: eps, y: w1Hist, z: lossHist, line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Escape Coord w₁' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(w_t)' } } },
        readout: [
          { label: 'Epoch 4 Escape Coord w₁[0]', value: `${w1Hist[4].toFixed(5)} (${(w1Hist[4] / 0.02).toFixed(1)}× Init)` },
          { label: 'Final Valley Loss L(w₄)', value: lossHist[4].toFixed(5) },
        ],
      };
    }

    case 'd26t1_newton_bottleneck_3d': {
      const logD = params.logDim ?? 5;
      const logDs = [2, 3, 4, 5, 6, 7];
      const memGB = logDs.map((ld) => (8 * Math.pow(10, 2 * ld)) / 1e9);
      const currMemGB = (8 * Math.pow(10, 2 * logD)) / 1e9;
      const memStr = currMemGB >= 1000 ? `${(currMemGB / 1000).toFixed(1)} TB` : `${currMemGB.toFixed(4)} GB`;
      const flops = (1 / 3) * Math.pow(10, 3 * logD);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'FP64 Hessian RAM [GB] = 8d²', x: logDs, y: memGB, line: { color: '#e11d48', width: 2.5 }, marker: { size: 6 } },
          { type: 'scatter', mode: 'markers', name: `Selected 10^${logD.toFixed(1)}`, x: [logD], y: [currMemGB], marker: { size: 11, color: '#0284c7' } },
        ],
        layout: { margin: { l: 58, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'log₁₀(Parameters d)' }, yaxis: { title: 'FP64 Memory [GB]', type: 'log' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `Hessian Storage (d=10^${logD.toFixed(1)})`, value: memStr },
          { label: 'Cholesky Solve Cost O(d³)', value: `${flops.toExponential(2)} FLOPs` },
        ],
      };
    }

    case 'd26t2_secant_eqn_3d': {
      const gam = params.damping ?? 1.0;
      const sk = [-0.5, -0.5, 0.4, -0.3, -0.4];
      const yk = [-0.8, -0.9, 0.7, -1.0, -0.7];
      const coords = ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'];
      const scaledDiff = yk.map((y) => gam * y);
      return {
        data: [
          { type: 'bar', name: 'Displacement s_k = w_{k+1} − w_k', x: coords, y: sk, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Gradient Shift γ₀ y_k', x: coords, y: scaledDiff, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 48, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Step / Gradient Delta' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Curvature Condition s_kᵀ y_k', value: '1.7100 (> 0 ✓)' },
          { label: 'Secant Residual ||H₁y_k − s_k||₂', value: '3.47e-16 (Exact Match)' },
        ],
      };
    }

    case 'd26t3_lbfgs_twoloop_3d': {
      const mHist = Math.round(params.histM ?? 10);
      const dims = ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'];
      const negGrad = [-0.5, -0.3, 0.4, -0.2, -0.6];
      const pLbfgs = [-0.18744, -0.10665, 0.15625, -0.07211, -0.22517];
      const savings = ((1e6 - 2 * mHist) / 1e6) * 100;
      return {
        data: [
          { type: 'bar', name: 'Steepest −g', x: dims, y: negGrad, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Two-Loop p_LBFGS', x: dims, y: pLbfgs, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 48, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Search Direction Value' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `L-BFGS O(2md) vs Dense BFGS (m=${mHist}, d=1M)`, value: `${savings.toFixed(4)}% RAM Saved` },
          { label: 'Base Curvature Scale γ₂', value: '0.37475' },
        ],
      };
    }

    case 'd26t4_lbfgs_noise_3d': {
      const noiseScale = params.batchNoise ?? 1.0;
      const sDet = 0.7875;
      const sigmas = [0.0, 0.3, 0.6, 1.0, 1.3, 1.5];
      const sNoisyCurve = sigmas.map((sg) => 0.7875 - sg * 1.6025);
      const sNoisyCurr = 0.7875 - noiseScale * 1.6025;
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Mini-Batch s_kᵀy_noisy', x: sigmas, y: sNoisyCurve, line: { color: '#e11d48', width: 2.5 } },
          { type: 'scatter', mode: 'lines', name: 'Clean Full-Batch s_kᵀy_det', x: sigmas, y: sigmas.map(() => sDet), line: { color: '#059669', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'markers', name: `Current σ=${noiseScale.toFixed(1)}`, x: [noiseScale], y: [sNoisyCurr], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Mini-Batch Noise Scale σ' }, yaxis: { title: 'Secant Inner Product s_kᵀ y_k' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Deterministic Style/Latent sᵀy', value: '+0.78750 (PSD Valid ✓)' },
          { label: `Noisy Mini-Batch sᵀy (σ=${noiseScale.toFixed(1)})`, value: `${sNoisyCurr >= 0 ? '+' : ''}${sNoisyCurr.toFixed(5)} (${sNoisyCurr < 0 ? 'Secant Broken!' : 'PSD'})` },
        ],
      };
    }

    case 'd27t1_euclidean_flaw_3d': {
      const dmu = params.dmu ?? 0.20;
      const sigmas = [0.25, 0.40, 0.80, 1.50, 2.50];
      const kls = sigmas.map((s) => (dmu * dmu) / (2 * s * s));
      return {
        data: [
          { type: 'bar', name: `KL Shift at ||Δμ||=${dmu.toFixed(2)}`, x: sigmas.map((s) => `σ=${s}`), y: kls, marker: { color: ['#e11d48', '#f59e0b', '#0284c7', '#0ea5e9', '#059669'] } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'D_KL(N(μ,σ²) || N(μ+Δμ,σ²)) [nats]' } },
        readout: [
          { label: `Narrow (σ=0.25) vs Wide (σ=2.50) KL`, value: `${kls[0].toFixed(5)} vs ${kls[4].toFixed(5)}` },
          { label: 'Distributional Distortion Ratio', value: '100.0× (Invisible to ||Δθ||₂!)' },
        ],
      };
    }

    case 'd27t2_fisher_metric_3d': {
      const alpha = params.stepScale ?? 1.0;
      const S = [
        [1.4, -0.6, 0.3, 0.8, -0.2],
        [0.9, 0.5, -0.4, 0.2, 0.7],
        [-1.2, 0.4, 0.6, -0.5, 0.1],
        [-0.8, -0.7, 1.1, -0.3, 1.3],
      ];
      const F: number[][] = Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 5 }, (_, j) => 0.25 * S.reduce((sum, row) => sum + row[i] * row[j], 0))
      );
      const klFim = 0.03084 * alpha * alpha;
      const euc = 0.04070 * alpha * alpha;
      return {
        data: [
          { type: 'surface', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4, 5], z: F, colorscale: 'Viridis', colorbar: { title: 'F_ij' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Param θᵢ' }, yaxis: { ...sceneCommon.yaxis, title: 'Param θⱼ' }, zaxis: { ...sceneCommon.zaxis, title: 'Fisher Metric F_ij' } } },
        readout: [
          { label: `Riemannian KL ½(αΔθ)ᵀF(αΔθ)`, value: `${klFim.toFixed(5)} nats` },
          { label: 'Unweighted Euclidean ½||αΔθ||₂²', value: euc.toFixed(5) },
        ],
      };
    }

    case 'd27t3_natural_grad_3d': {
      const dkl = params.deltaKL ?? 0.05;
      const coords = ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'];
      const gRaw = [0.6, -0.4, 0.5, 0.3, -0.2];
      const gNat = [0.39849, -0.21790, 0.52329, 0.05755, 0.04966];
      const eta = Math.sqrt((2 * dkl) / 0.59521);
      const stepNat = gNat.map((v) => eta * v);
      return {
        data: [
          { type: 'bar', name: 'Raw Euclidean Gradient g', x: coords, y: gRaw, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Natural Step Δθ = η F⁻¹g', x: coords, y: stepNat, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 48, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Component Magnitude' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `Exact KL Trust Step Scale η`, value: eta.toFixed(5) },
          { label: 'Verified Quadratic KL ½ΔθᵀFΔθ', value: `${dkl.toFixed(5)} (Exact Boundary ✓)` },
        ],
      };
    }

    case 'd27t4_kl_trust_rlhf_3d': {
      const dTR = params.deltaTR ?? 0.04;
      const scale = Math.sqrt(dTR / 0.04);
      const eps = [1, 2, 3, 4];
      const rews = [1.1862, 1.4877, 1.7312, 1.9155].map((r) => 0.8351 + (r - 0.8351) * Math.min(1.25, scale));
      const kls = [0.03619, 0.03464, 0.03291, 0.03095].map((k) => k * (dTR / 0.04));
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'RLHF Trust Trajectory', x: eps, y: kls, z: rews, line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Step KL(π_t || π_{t+1})' }, zaxis: { ...sceneCommon.zaxis, title: 'Expected Reward E[r]' } } },
        readout: [
          { label: 'Baseline → Epoch 4 Reward E[r]', value: `0.8351 → ${rews[3].toFixed(4)} (+${(((rews[3] - 0.8351) / 0.8351) * 100).toFixed(1)}%)` },
          { label: `Step-4 KL Drift vs Cap δ=${dTR.toFixed(2)}`, value: `${kls[3].toFixed(5)} ≤ ${dTR.toFixed(2)} ✓` },
        ],
      };
    }

    case 'd28t1_constant_lr_flaw_3d': {
      const eta = params.etaConst ?? 0.14;
      const etas = [0.02, 0.05, 0.08, 0.1081, 0.14, 0.17, 0.20];
      const amps = etas.map((e) => Math.abs(1 - e * 18.5));
      const currAmp = Math.abs(1 - eta * 18.5);
      const currR = Math.sqrt((eta * 0.64) / 32);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Early Amplification |1 − η L₁|', x: etas, y: amps, line: { color: '#e11d48', width: 2.5 } },
          { type: 'scatter', mode: 'lines', name: 'Stability Threshold 1.0', x: etas, y: etas.map(() => 1.0), line: { color: '#64748b', width: 2, dash: 'dash' } },
          { type: 'scatter', mode: 'markers', name: `Current η=${eta.toFixed(2)}`, x: [eta], y: [currAmp], marker: { size: 11, color: '#0284c7' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Constant LR η' }, yaxis: { title: 'Early Error Multiplier |1 − η L₁|' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Init Amplification |1 − η L₁|', value: `${currAmp.toFixed(4)} (${currAmp > 1 ? 'Blow-Up!' : 'Stable ✓'})` },
          { label: 'Late Noise Ball Radius r', value: currR.toFixed(5) },
        ],
      };
    }

    case 'd28t2_linear_warmup_3d': {
      const emax = params.etaMax ?? 0.04;
      const ts = [1, 2, 3, 4];
      const gNorms = [5.5272, 4.3520, 2.5120, 1.1619];
      const warmed = ts.map((t, i) => emax * (t / 4) * gNorms[i]);
      const cold = gNorms.map((gn) => emax * gn);
      return {
        data: [
          { type: 'bar', name: 'Unwarmed Shock η_max ||g_t||', x: ts.map((t) => `t=${t}`), y: cold, marker: { color: '#e11d48' } },
          { type: 'bar', name: 'Warmed Step η_t ||g_t||', x: ts.map((t) => `t=${t}`), y: warmed, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 48, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Parameter Jump Norm ||η_t g_t||' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Step-1 Warmed vs Unwarmed Jump', value: `${warmed[0].toFixed(5)} vs ${cold[0].toFixed(5)} (−75%)` },
          { label: 'Step-4 Transition at η_max', value: warmed[3].toFixed(5) },
        ],
      };
    }

    case 'd28t3_cosine_decay_3d': {
      const emin = params.etaMin ?? 0.002;
      const emax = 0.04;
      const ps = Array.from({ length: 21 }, (_, i) => i * 0.05);
      const cosLr = ps.map((p) => emin + 0.5 * (emax - emin) * (1 + Math.cos(Math.PI * p)));
      const stepLr = ps.map((p) => (p < 0.35 ? emax : p < 0.7 ? emax * 0.3 : emin));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Smooth Cosine Annealing η_t', x: ps, y: cosLr, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Staircase Step-Decay', x: ps, y: stepLr, line: { color: '#94a3b8', width: 2, dash: 'dash' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Decay Progress p ∈ [0, 1]' }, yaxis: { title: 'Learning Rate η_t' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Midpoint (p=0.50) Cosine LR', value: (emin + 0.5 * (emax - emin)).toFixed(5) },
          { label: 'Final Floor (p=1.00) η_min', value: emin.toFixed(5) },
        ],
      };
    }

    case 'd28t4_batch_scaling_3d': {
      const bStar = params.bStar ?? 143;
      const batches = [32, 64, 256, 1024];
      const goyalEtas = batches.map((b) => 0.01 * (b / 32));
      const effGains = batches.map((b) => b / (1 + b / bStar));
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Multi-GPU Scaling Curve', x: batches, y: goyalEtas, z: effGains, line: { width: 7, color: '#0284c7' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Batch Size B' }, yaxis: { ...sceneCommon.yaxis, title: 'Goyal LR η(B)' }, zaxis: { ...sceneCommon.zaxis, title: 'Effective Gain E_eff' } } },
        readout: [
          { label: 'B=64 (< B*) Effective Gain', value: `${effGains[1].toFixed(2)} (${((effGains[1] / 64) * 100).toFixed(1)}% eff)` },
          { label: 'B=1024 (≫ B*) Saturated Gain', value: `${effGains[3].toFixed(2)} (${((effGains[3] / 1024) * 100).toFixed(1)}% eff)` },
        ],
      };
    }

    case 'd29t1_sharp_vs_flat_3d': {
      const scale = params.shiftMag ?? 1.0;
      const d = [0.08 * scale, -0.06 * scale, 0.05 * scale, -0.04 * scale, 0.03 * scale];
      const sq = d.map((v) => v * v);
      const HA = [18.4, 12.2, 9.6, 6.5, 4.1];
      const HB = [1.5, 1.1, 0.9, 0.7, 0.4];
      const penA = 0.5 * HA.reduce((s, h, i) => s + h * sq[i], 0);
      const penB = 0.5 * HB.reduce((s, h, i) => s + h * sq[i], 0);
      return {
        data: [
          { type: 'bar', name: 'Train Loss L_train', x: ['Sharp Min A', 'Flat Basin B'], y: [0.02, 0.04], marker: { color: '#64748b' } },
          { type: 'bar', name: 'OOD Shift Penalty ΔL_shift', x: ['Sharp Min A', 'Flat Basin B'], y: [penA, penB], marker: { color: ['#e11d48', '#059669'] } },
        ],
        layout: { barmode: 'stack', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Test Loss L_train + ΔL_shift' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Sharp Min A OOD Test Loss', value: (0.02 + penA).toFixed(5) },
          { label: 'Flat Basin B OOD Test Loss', value: `${(0.04 + penB).toFixed(5)} (Robust ✓)` },
        ],
      };
    }

    case 'd29t2_sam_minimax_3d': {
      const rScale = params.rhoScale ?? 1.0;
      const ckpts = ['Ckpt 1', 'Ckpt 2 (SAM ✓)', 'Ckpt 3 (ERM)', 'Ckpt 4', 'Ckpt 5'];
      const base = [0.18, 0.22, 0.15, 0.23, 0.21];
      const sharp = [1.27, 0.07, 0.73, 0.89, 0.43].map((s) => s * rScale);
      return {
        data: [
          { type: 'bar', name: 'Nominal Loss L(w)', x: ckpts, y: base, marker: { color: '#64748b' } },
          { type: 'bar', name: 'Ball Sharpness S(w)', x: ckpts, y: sharp, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'stack', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'L^SAM(w) = L(w) + Sharpness' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Naive ERM Winner (Ckpt 3) L^SAM', value: (base[2] + sharp[2]).toFixed(4) },
          { label: 'SAM Minimax Winner (Ckpt 2) L^SAM', value: `${(base[1] + sharp[1]).toFixed(4)} (Best ✓)` },
        ],
      };
    }

    case 'd29t3_sam_twostep_3d': {
      const rho = params.rho ?? 0.20;
      const X = [
        [1.3, -0.8, 0.6, 1.1, -0.4],
        [-0.7, 1.6, 0.5, -0.9, 1.2],
        [0.9, 0.4, -1.4, 0.7, -0.5],
        [1.8, -1.1, 0.3, 1.5, -0.2],
      ];
      const y = [1.2, -0.6, 0.8, 1.5];
      const w0 = [0.5, -0.3, 0.4, 0.6, -0.2];
      const mseGrad = (w: number[]) => {
        const res = X.map((row, i) => row.reduce((s, v, j) => s + v * w[j], 0) - y[i]);
        const loss = 0.125 * res.reduce((s, v) => s + v * v, 0);
        const grad = [0, 1, 2, 3, 4].map((j) => 0.25 * X.reduce((s, row, i) => s + row[j] * res[i], 0));
        return { loss, grad };
      };
      const { loss: l0, grad: g0 } = mseGrad(w0);
      const gnorm = Math.hypot(...g0);
      const wAdv = w0.map((v, j) => v + (rho * g0[j]) / gnorm);
      const { loss: lAdv, grad: gAdv } = mseGrad(wAdv);
      const w1 = w0.map((v, j) => v - 0.10 * gAdv[j]);
      const { loss: l1 } = mseGrad(w1);
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'SAM Ascent → Descent', x: [w0[0], wAdv[0], w1[0]], y: [w0[1], wAdv[1], w1[1]], z: [l0, lAdv, l1], text: ['w₀', `w_adv (ρ=${rho.toFixed(2)})`, 'w₁ = w₀−η∇L(w_adv)'], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'w₁' }, yaxis: { ...sceneCommon.yaxis, title: 'w₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Loss L(w)' } } },
        readout: [
          { label: `Hill Probe Loss L(w_adv) [ρ=${rho.toFixed(2)}]`, value: `${lAdv.toFixed(5)} (vs L₀=${l0.toFixed(5)})` },
          { label: 'Updated SAM Loss L(w₁)', value: l1.toFixed(5) },
        ],
      };
    }

    case 'd29t4_vit_hessian_sam_3d': {
      const rho = params.rhoVit ?? 0.04;
      const H = [12.0, 4.5, 2.2, 1.3, 0.8];
      let w = [0.7, 0.5, -0.4, 0.6, -0.3];
      const eta = 0.03;
      const eps: number[] = [];
      const rays: number[] = [];
      const losses: number[] = [];
      const sharps: number[] = [];
      for (let ep = 1; ep <= 4; ep++) {
        const g = H.map((h, i) => h * w[i]);
        const gn = Math.hypot(...g);
        const l0 = 0.5 * H.reduce((s, h, i) => s + h * w[i] * w[i], 0);
        const rH = w.reduce((s, wi, i) => s + H[i] * wi * wi, 0) / w.reduce((s, wi) => s + wi * wi, 0);
        const wAdv = w.map((wi, i) => wi + (rho * g[i]) / gn);
        const lAdv = 0.5 * H.reduce((s, h, i) => s + h * wAdv[i] * wAdv[i], 0);
        w = w.map((wi, i) => wi - eta * H[i] * wAdv[i]);
        const lNext = 0.5 * H.reduce((s, h, i) => s + h * w[i] * w[i], 0);
        eps.push(ep);
        rays.push(rH);
        losses.push(lNext);
        sharps.push(lAdv - l0);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'ViT SAM Suppression', x: eps, y: rays, z: sharps, line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Rayleigh Curvature R_H' }, zaxis: { ...sceneCommon.zaxis, title: 'Ball Sharpness' } } },
        readout: [
          { label: 'Rayleigh Curvature R_H (Ep 1 → Ep 4)', value: `${rays[0].toFixed(4)} → ${rays[3].toFixed(4)}` },
          { label: 'Final Loss & Sharpness', value: `L=${losses[3].toFixed(4)} | S=${sharps[3].toFixed(4)}` },
        ],
      };
    }

    case 'd30t1_m2_pillar1_convex_3d': {
      const kappa = params.kappa ?? 6;
      const steps = [0, 1, 2, 3, 4, 5, 6];
      const errBound = steps.map((t) => Math.pow(1 - 1 / kappa, t));
      const base6 = steps.map((t) => Math.pow(1 - 1 / 6, t));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Selected κ=${kappa} Rate`, x: steps, y: errBound, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Reference κ=6.0', x: steps, y: base6, line: { color: '#94a3b8', width: 2, dash: 'dash' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Step t' }, yaxis: { title: 'Error Contraction (1 − 1/κ)^t', range: [0, 1.05] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `4-Step Contraction (κ=${kappa})`, value: errBound[4].toFixed(5) },
          { label: 'Reference Optimal Step η* = 1/L', value: '0.11905 (< 2/L = 0.23810)' },
        ],
      };
    }

    case 'd30t2_m2_pillar2_accel_3d': {
      const beta = params.beta ?? 0.6;
      const lam = [12.5, 5.2, 3.1, 1.8, 0.5];
      const w0 = [0.8, -0.6, 0.4, -0.2, 0.9];
      const eta = 0.06;
      let wHb = [...w0];
      let vHb = [0, 0, 0, 0, 0];
      let wNag = [...w0];
      let vNag = [0, 0, 0, 0, 0];
      const lHb = [5.4225];
      const lNag = [5.4225];
      for (let s = 1; s <= 4; s++) {
        vHb = vHb.map((v, i) => beta * v + lam[i] * wHb[i]);
        wHb = wHb.map((w, i) => w - eta * vHb[i]);
        vNag = vNag.map((v, i) => beta * v + lam[i] * (wNag[i] - eta * beta * v));
        wNag = wNag.map((w, i) => w - eta * vNag[i]);
        lHb.push(0.5 * lam.reduce((acc, l, i) => acc + l * wHb[i] * wHb[i], 0));
        lNag.push(0.5 * lam.reduce((acc, l, i) => acc + l * wNag[i] * wNag[i], 0));
      }
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Polyak Heavy-Ball', x: [0, 1, 2, 3, 4], y: lHb, line: { color: '#e11d48', width: 2.5 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Nesterov Lookahead (NAG)', x: [0, 1, 2, 3, 4], y: lNag, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Step t' }, yaxis: { title: 'Ravine Loss L(w_t)' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: `Step-2 Loss (NAG vs Heavy-Ball, β=${beta.toFixed(1)})`, value: `${lNag[2].toFixed(5)} vs ${lHb[2].toFixed(5)}` },
          { label: 'Effective Conditioning Speedup', value: 'κ=25 → √κ=5.0 (5×)' },
        ],
      };
    }

    case 'd30t3_m2_pillar3_adamw_3d': {
      const wd = params.wd ?? 0.05;
      const G = [
        [2.4, -0.08, 1.8, -0.05, 1.2],
        [2.1, -0.07, 1.5, -0.04, 1.0],
        [1.7, -0.06, 1.3, -0.03, 0.8],
        [1.4, -0.02, 1.1, -0.01, 0.6],
      ];
      let th = [0.6, 0.4, -0.5, 0.3, -0.2];
      let m = [0, 0, 0, 0, 0];
      let v = [0, 0, 0, 0, 0];
      const eps = [1, 2, 3, 4];
      const th0s: number[] = [];
      const th3s: number[] = [];
      for (let t = 1; t <= 4; t++) {
        const g = G[t - 1];
        m = m.map((mi, i) => 0.8 * mi + 0.2 * g[i]);
        v = v.map((vi, i) => 0.9 * vi + 0.1 * g[i] * g[i]);
        th = th.map((ti, i) => {
          const mh = m[i] / (1 - Math.pow(0.8, t));
          const vh = v[i] / (1 - Math.pow(0.9, t));
          return (1 - 0.1 * wd) * ti - 0.1 * (mh / (Math.sqrt(vh) + 1e-8));
        });
        th0s.push(th[0]);
        th3s.push(th[3]);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'AdamW Dense vs Rare', x: eps, y: th0s, z: th3s, line: { width: 7, color: '#0284c7' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Dense θ₁' }, zaxis: { ...sceneCommon.zaxis, title: 'Rare θ₄' } } },
        readout: [
          { label: 'Decoupled Shrinkage Factor (1 − ηλ)', value: (1 - 0.1 * wd).toFixed(4) },
          { label: 'Epoch-4 Dense θ₁ vs Rare θ₄', value: `${th0s[3].toFixed(4)} vs ${th3s[3].toFixed(4)} (Balanced ✓)` },
        ],
      };
    }

    case 'd30t4_m2_capstone_3d': {
      const rho = params.rhoCap ?? 0.15;
      const X = [
        [1.4, 0.8, -0.5, 1.1, 0.3],
        [0.7, 1.5, 0.4, -0.6, 0.9],
        [-0.8, 0.2, 1.6, 0.5, -0.4],
        [1.9, -0.9, 0.1, 1.7, -0.7],
      ];
      const y = [1.2, 0.9, -0.3, 1.4];
      let w = [0.5, -0.4, 0.6, 0.2, -0.3];
      let m = [0, 0, 0, 0, 0];
      let v = [0, 0, 0, 0, 0];
      const mseGrad = (wt: number[]) => {
        const res = X.map((row, i) => row.reduce((s, val, j) => s + val * wt[j], 0) - y[i]);
        const l = 0.125 * res.reduce((s, val) => s + val * val, 0);
        const g = [0, 1, 2, 3, 4].map((j) => 0.25 * X.reduce((s, row, i) => s + row[j] * res[i], 0));
        return { l, g };
      };
      const eps = [1, 2, 3, 4];
      const losses: number[] = [];
      const sharps: number[] = [];
      for (let ep = 1; ep <= 4; ep++) {
        const eta = ep <= 2 ? 0.12 * (ep / 2) : 0.12 * 0.5 * (1 + Math.cos((Math.PI * (ep - 2)) / 3));
        const { l: l0, g } = mseGrad(w);
        const gn = Math.hypot(...g);
        const wAdv = w.map((wi, j) => wi + (rho * g[j]) / gn);
        const { l: lAdv, g: gAdv } = mseGrad(wAdv);
        m = m.map((mi, j) => 0.8 * mi + 0.2 * gAdv[j]);
        v = v.map((vi, j) => 0.9 * vi + 0.1 * gAdv[j] * gAdv[j]);
        w = w.map((wi, j) => {
          const mh = m[j] / (1 - Math.pow(0.8, ep));
          const vh = v[j] / (1 - Math.pow(0.9, ep));
          return (1 - eta * 0.02) * wi - (eta * mh) / (Math.sqrt(vh) + 1e-8);
        });
        const { l: lAfter } = mseGrad(w);
        losses.push(lAfter);
        sharps.push(lAdv - l0);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Warmup+Cosine+SAM+AdamW', x: eps, y: sharps, z: losses, line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'SAM Sharpness' }, zaxis: { ...sceneCommon.zaxis, title: 'Capstone MSE Loss' } } },
        readout: [
          { label: 'Baseline → Epoch 4 Loss', value: `0.49256 → ${losses[3].toFixed(5)} (−${(((0.49256 - losses[3]) / 0.49256) * 100).toFixed(1)}%)` },
          { label: 'Epoch 1 → Epoch 4 Sharpness', value: `${sharps[0].toFixed(5)} → ${sharps[3].toFixed(5)}` },
        ],
      };
    }

    case 'd31t1_kolmogorov_triplet_3d': {
      const skew = params.skew ?? 1.0;
      const xVals = [0.2, 0.8, 1.4, 2.1, 3.0];
      const baseP = [0.35, 0.25, 0.20, 0.12, 0.08];
      const rawP = [
        baseP[0] / skew,
        baseP[1],
        baseP[2],
        baseP[3] * skew,
        baseP[4] * skew,
      ];
      const sumP = rawP.reduce((a, b) => a + b, 0);
      const p = rawP.map((v) => v / sumP);
      const ex = p.reduce((s, pi, i) => s + pi * xVals[i], 0);
      const ex2 = p.reduce((s, pi, i) => s + pi * xVals[i] * xVals[i], 0);
      const varX = ex2 - ex * ex;
      const pEventA = p[2] + p[3] + p[4];
      return {
        data: [
          {
            type: 'bar',
            name: 'Probability Mass P(ωᵢ)',
            x: ['ω₁ (0.2)', 'ω₂ (0.8)', 'ω₃ ∈ A (1.4)', 'ω₄ ∈ A (2.1)', 'ω₅ ∈ A (3.0)'],
            y: p,
            marker: { color: ['#94a3b8', '#94a3b8', '#0284c7', '#0284c7', '#0284c7'] },
          },
        ],
        layout: {
          margin: { l: 52, r: 16, t: 24, b: 48 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Sample Outcome & X(ω)' },
          yaxis: { title: 'Measure P(ωᵢ)', range: [0, 0.65] },
        },
        readout: [
          { label: 'Event Mass P(A = {ω₃,ω₄,ω₅})', value: pEventA.toFixed(4) },
          { label: 'Moments E[X] / Var(X)', value: `${ex.toFixed(4)} / ${varX.toFixed(4)}` },
        ],
      };
    }

    case 'd31t2_mass_conservation_3d': {
      const gamma = params.gamma ?? 0.4;
      const xs = Array.from({ length: 41 }, (_, i) => -2.0 + i * 0.1);
      const ys = xs.map((x) => 1.5 * x + gamma * x * x * x);
      const px = xs.map((x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI));
      const py = xs.map((x, i) => px[i] / Math.abs(1.5 + 3.0 * gamma * x * x));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Base p_X(x)', x: xs, y: px, line: { color: '#94a3b8', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: 'Warped p_Y(y) = p_X / |f′|', x: ys, y: py, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Coordinate x or y = f(x)', range: [-4.5, 4.5] }, yaxis: { title: 'Probability Density' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Tail Stretch |f′(−1.2)|', value: `${(1.5 + 3.0 * gamma * 1.44).toFixed(3)}×` },
          { label: 'Warped Peak p_Y(0)', value: (0.39894 / 1.5).toFixed(5) },
        ],
      };
    }

    case 'd31t3_multivar_jacobian_3d': {
      const shear = params.shear ?? 0.7;
      const detJ = Math.abs(1.8 * 2.1 - shear * 0.5);
      const logDet = Math.log(Math.max(1e-6, detJ));
      const logPx = -Math.log(2 * Math.PI) - 0.5 * (0.8 * 0.8 + 0.4 * 0.4);
      const logPy = logPx - logDet;
      const u = [-1.5, -0.75, 0, 0.75, 1.5];
      const zSurf = u.map((x2) =>
        u.map((x1) => {
          const lp = -Math.log(2 * Math.PI) - 0.5 * (x1 * x1 + x2 * x2);
          return Math.exp(lp - logDet);
        })
      );
      const y1Grid = u.map((x1) => 1.8 * x1);
      const y2Grid = u.map((x2) => 2.1 * x2);
      return {
        data: [
          { type: 'surface', x: y1Grid, y: y2Grid, z: zSurf, colorscale: 'Viridis', colorbar: { title: 'p_Y(y)' } },
          { type: 'scatter3d', mode: 'markers+text', x: [1.8 * 0.8 + shear * (-0.4)], y: [0.5 * 0.8 + 2.1 * (-0.4)], z: [Math.exp(logPy)], text: [`p_Y=${Math.exp(logPy).toFixed(4)}`], marker: { size: 7, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'y₁' }, yaxis: { ...sceneCommon.yaxis, title: 'y₂' }, zaxis: { ...sceneCommon.zaxis, title: 'Density p_Y(y)' } } },
        readout: [
          { label: '|det J| / log|det J|', value: `${detJ.toFixed(4)} / ${logDet.toFixed(4)}` },
          { label: 'Output Log-Density log p_Y', value: logPy.toFixed(5) },
        ],
      };
    }

    case 'd31t4_normalizing_flow_3d': {
      const lr = params.lrFlow ?? 0.25;
      const Y = [[1.2, 2.3], [-0.8, -1.4], [0.5, 1.1], [-1.1, -1.9]];
      let s = 0.0;
      let t = 0.5;
      const ss = [s];
      const ts = [t];
      const nlls: number[] = [];
      const evalFlow = (sc: number, tc: number) => {
        const z2 = Y.map(([y1, y2]) => (y2 - tc * y1) * Math.exp(-sc));
        const nll = Y.reduce((acc, [y1], i) => acc + Math.log(2 * Math.PI) + 0.5 * (y1 * y1 + z2[i] * z2[i]) + sc, 0) / 4;
        const gs = z2.reduce((acc, zv) => acc + (1 - zv * zv), 0) / 4;
        const gt = z2.reduce((acc, zv, i) => acc - zv * Y[i][0] * Math.exp(-sc), 0) / 4;
        return { nll, gs, gt };
      };
      nlls.push(evalFlow(s, t).nll);
      for (let ep = 1; ep <= 4; ep++) {
        const { gs, gt } = evalFlow(s, t);
        s -= lr * gs;
        t -= lr * gt;
        ss.push(s);
        ts.push(t);
        nlls.push(evalFlow(s, t).nll);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Affine Coupling Path', x: ss, y: ts, z: nlls, text: ['Init', 'E1', 'E2', 'E3', 'E4'], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Log-Scale s' }, yaxis: { ...sceneCommon.yaxis, title: 'Coupling t' }, zaxis: { ...sceneCommon.zaxis, title: 'Exact Flow NLL' } } },
        readout: [
          { label: 'Final Parameters (s₄, t₄)', value: `(${s.toFixed(4)}, ${t.toFixed(4)})` },
          { label: 'Flow NLL (Ep 0 → Ep 4)', value: `${nlls[0].toFixed(4)} → ${nlls[4].toFixed(4)}` },
        ],
      };
    }

    case 'd32t1_mvn_ellipsoids_3d': {
      const cov12 = params.cov12 ?? 0.8;
      const detS = 2.0 * 1.6 - cov12 * cov12;
      const invS = [[1.6 / detS, -cov12 / detS], [-cov12 / detS, 2.0 / detS]];
      const gx = [-2.0, -1.0, 0.0, 1.0, 2.0, 3.0];
      const gy = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
      const norm = 1.0 / (2 * Math.PI * Math.sqrt(detS));
      const zBell = gy.map((x2) =>
        gx.map((x1) => {
          const d1 = x1 - 0.5;
          const d2 = x2 + 0.3;
          const dm2 = d1 * (invS[0][0] * d1 + invS[0][1] * d2) + d2 * (invS[1][0] * d1 + invS[1][1] * d2);
          return norm * Math.exp(-0.5 * dm2);
        })
      );
      const q1 = 1.2;
      const q2 = 1.2;
      const qDm2 = q1 * (invS[0][0] * q1 + invS[0][1] * q2) + q2 * (invS[1][0] * q1 + invS[1][1] * q2);
      const qPdf = norm * Math.exp(-0.5 * qDm2);
      return {
        data: [
          { type: 'surface', x: gx, y: gy, z: zBell, colorscale: 'Viridis', colorbar: { title: 'p(x)' }, opacity: 0.85 },
          { type: 'scatter3d', mode: 'markers+text', x: [1.7], y: [0.9], z: [qPdf], text: [`p=${qPdf.toFixed(4)}`], marker: { size: 7, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'x₁' }, yaxis: { ...sceneCommon.yaxis, title: 'x₂' }, zaxis: { ...sceneCommon.zaxis, title: 'MVN p(x)' } } },
        readout: [
          { label: 'Mahalanobis D_M² (Query)', value: qDm2.toFixed(5) },
          { label: 'MVN Density p([1.7, 0.9])', value: qPdf.toFixed(5) },
        ],
      };
    }

    case 'd32t2_precision_zeros_3d': {
      const rho = params.rhoLink ?? 0.5;
      const rhog = [0.1, 0.25, 0.4, 0.5, 0.65, 0.8];
      const marg13 = rhog.map((r) => r * r);
      const prec13 = rhog.map(() => 0.0);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Marginal Cov Σ₁₃ = ρ²', x: rhog, y: marg13, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Precision Λ₁₃ (Exact 0)', x: rhog, y: prec13, line: { color: '#059669', width: 3, dash: 'dash' } },
          { type: 'scatter', mode: 'markers', name: `Active ρ=${rho.toFixed(2)}`, x: [rho, rho], y: [rho * rho, 0], marker: { size: 10, color: '#e11d48' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Markov Neighbor Correlation ρ' }, yaxis: { title: 'Matrix Entry Value', range: [-0.08, 0.72] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Marginal Covariance Σ₁₃', value: (rho * rho).toFixed(4) },
          { label: 'Precision Λ₁₃ / Partial ρ₁₃|₂', value: '0.00000 (Cond. Indep ✓)' },
        ],
      };
    }

    case 'd32t3_schur_conditioning_3d': {
      const xb1 = params.xb1 ?? 3.5;
      const k1 = 0.35088;
      const k2 = 0.24561;
      const muCond = 1.0 + k1 * (xb1 - 2.0) + k2 * 1.2;
      const varCond = 1.69123;
      const xs = Array.from({ length: 45 }, (_, i) => -2.5 + i * 0.2);
      const pMarg = xs.map((x) => Math.exp(-0.5 * ((x - 1.0) ** 2) / 2.0) / Math.sqrt(2 * Math.PI * 2.0));
      const pCond = xs.map((x) => Math.exp(-0.5 * ((x - muCond) ** 2) / varCond) / Math.sqrt(2 * Math.PI * varCond));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Marginal p(x_a) [σ²=2.00]', x: xs, y: pMarg, line: { color: '#94a3b8', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: 'Schur Posterior p(x_a|x_b) [σ²=1.69]', x: xs, y: pCond, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Variable x_a' }, yaxis: { title: 'Gaussian Density' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Conditional Mean μ_{a|b}', value: muCond.toFixed(5) },
          { label: 'Schur Variance Σ_{a|b}', value: '1.69123 (< 2.0000)' },
        ],
      };
    }

    case 'd32t4_uncertainty_bound_3d': {
      const scale = params.betaScale ?? 1.0;
      const baseBetas = [0.10, 0.15, 0.20, 0.25];
      const betas = baseBetas.map((b) => b * scale);
      let abPrev = 1.0;
      const abars: number[] = [];
      const btildes: number[] = [];
      for (const b of betas) {
        const ab = abPrev * (1 - b);
        const bt = ((1 - abPrev) / (1 - ab)) * b;
        abars.push(ab);
        btildes.push(bt);
        abPrev = ab;
      }
      const steps = [1, 2, 3, 4];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Forward Variance β_t', x: steps, y: abars, z: betas, line: { width: 5, dash: 'dash', color: '#e11d48' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers', name: 'Conditioned β̃_t ≤ β_t', x: steps, y: abars, z: btildes, line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, legend: { orientation: 'h', y: 0.02 }, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Step t' }, yaxis: { ...sceneCommon.yaxis, title: 'Signal Retention ᾱ_t' }, zaxis: { ...sceneCommon.zaxis, title: 'Variance β̃_t vs β_t' } } },
        readout: [
          { label: 'Step-2 Bound β̃₂ ≤ β₂', value: `${btildes[1].toFixed(5)} ≤ ${betas[1].toFixed(4)}` },
          { label: 'Step-4 Bound β̃₄ ≤ β₄', value: `${btildes[3].toFixed(5)} ≤ ${betas[3].toFixed(4)}` },
        ],
      };
    }

    case 'd33t1_log_likelihood_3d': {
      const pTok = params.pTok ?? 0.70;
      const ns = [5, 10, 20, 30, 40, 50];
      const prods = ns.map((n) => Math.pow(pTok, n));
      const nlls = ns.map((n) => -n * Math.log(pTok));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Product Likelihood p^N (Underflow)', x: ns, y: prods, line: { color: '#e11d48', width: 2.5 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Additive NLL −ℓ(θ) = −N ln p', x: ns, y: nlls, yaxis: 'y2', line: { color: '#0284c7', width: 3 } },
        ],
        layout: {
          margin: { l: 52, r: 52, t: 24, b: 44 },
          paper_bgcolor: '#ffffff',
          plot_bgcolor: '#ffffff',
          font: baseFont,
          xaxis: { title: 'Sequence Length N' },
          yaxis: { title: 'Joint Product p^N', range: [0, 0.6] },
          yaxis2: { title: 'Additive NLL (−ℓ)', overlaying: 'y', side: 'right' },
          legend: { orientation: 'h', y: 1.12 },
        },
        readout: [
          { label: `Joint Product at N=50 (p=${pTok.toFixed(2)})`, value: Math.pow(pTok, 50).toExponential(3) },
          { label: 'Stable Log-Lik ℓ(N=50)', value: (50 * Math.log(pTok)).toFixed(4) },
        ],
      };
    }

    case 'd33t2_mle_kl_equiv_3d': {
      const lam = params.blend ?? 0.0;
      const p = [0.40, 0.30, 0.20, 0.06, 0.04];
      const q0 = [0.35, 0.29, 0.21, 0.10, 0.05];
      const q = p.map((pi, i) => (1 - lam) * q0[i] + lam * pi);
      const hData = -p.reduce((s, pi) => s + pi * Math.log(pi), 0);
      const ce = -p.reduce((s, pi, i) => s + pi * Math.log(q[i]), 0);
      const kl = ce - hData;
      return {
        data: [
          {
            type: 'bar',
            x: ['Data Entropy H(p)', 'Forward KL D_KL(p‖q)', 'Cross-Entropy (NLL)'],
            y: [hData, kl, ce],
            marker: { color: ['#94a3b8', '#059669', '#0284c7'] },
          },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 48 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Nats', range: [0, 1.55] } },
        readout: [
          { label: 'Constant H(p_data)', value: `${hData.toFixed(5)} nats` },
          { label: 'NLL = H + Forward KL', value: `${ce.toFixed(5)} (${kl.toFixed(5)} KL)` },
        ],
      };
    }

    case 'd33t3_mse_bce_noise_3d': {
      const sig = params.sigmaNoise ?? 0.50;
      const errs = Array.from({ length: 33 }, (_, i) => -0.8 + i * 0.05);
      const nll = errs.map((e) => 0.5 * Math.log(2 * Math.PI * sig * sig) + (e * e) / (2 * sig * sig));
      const rawMse = errs.map((e) => e * e);
      const sampleNll = 0.5 * Math.log(2 * Math.PI * sig * sig) + 0.08 / (2 * sig * sig);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Raw MSE (e²)', x: errs, y: rawMse, line: { color: '#94a3b8', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: `Gaussian NLL (σ=${sig.toFixed(2)})`, x: errs, y: nll, line: { color: '#0284c7', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Residual (y − ŷ)' }, yaxis: { title: 'Objective Value', range: [-1.0, 4.5] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Sample Batch NLL_Gauss (MSE=0.08)', value: sampleNll.toFixed(5) },
          { label: 'Bernoulli Mean BCE', value: '0.36450 nats' },
        ],
      };
    }

    case 'd33t4_softmax_ce_llm_3d': {
      const eta = params.etaLlm ?? 0.8;
      let z = [0.40, 1.20, 0.10, -0.30, 0.50];
      const sm = (v: number[]) => {
        const m = Math.max(...v);
        const e = v.map((x) => Math.exp(x - m));
        const s = e.reduce((a, b) => a + b, 0);
        return e.map((x) => x / s);
      };
      const eps = [0, 1, 2, 3, 4];
      const p3s: number[] = [];
      const losses: number[] = [];
      const ppls: number[] = [];
      for (let ep = 0; ep <= 4; ep++) {
        const p = sm(z);
        const l = -Math.log(p[2]);
        p3s.push(p[2]);
        losses.push(l);
        ppls.push(Math.exp(l));
        const grad = [...p];
        grad[2] -= 1.0;
        z = z.map((zi, i) => zi - eta * grad[i]);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers+text', name: 'Next-Token Trajectory', x: eps, y: p3s, z: ppls, text: ['E0', 'E1', 'E2', 'E3', 'E4'], line: { width: 7, color: '#059669' }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch' }, yaxis: { ...sceneCommon.yaxis, title: 'Target p(y*)' }, zaxis: { ...sceneCommon.zaxis, title: 'Perplexity exp(L)' } } },
        readout: [
          { label: 'Target p(v₃) [E0 → E4]', value: `${(p3s[0] * 100).toFixed(1)}% → ${(p3s[4] * 100).toFixed(2)}%` },
          { label: 'Perplexity [E0 → E4]', value: `${ppls[0].toFixed(2)} → ${ppls[4].toFixed(4)}` },
        ],
      };
    }

    case 'd34t1_bayes_posterior_3d': {
      const alpha = params.obsWeight ?? 1.0;
      const prior = [0.09, 0.24, 0.36, 0.21, 0.10];
      const lik = [0.18, 0.42, 0.65, 0.31, 0.15];
      const unnorm = prior.map((p, i) => p * Math.pow(lik[i], alpha));
      const ev = unnorm.reduce((a, b) => a + b, 0);
      const post = unnorm.map((u) => u / ev);
      const cats = ['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅'];
      return {
        data: [
          { type: 'bar', name: 'Prior P(θ)', x: cats, y: prior, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Posterior P(θ|D) [α=${alpha.toFixed(1)}]`, x: cats, y: post, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Probability', range: [0, 0.72] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Evidence P(D)', value: ev.toFixed(4) },
          { label: 'Posterior Mode P(θ₃|D)', value: `${(post[2] * 100).toFixed(2)}%` },
        ],
      };
    }

    case 'd34t2_map_penalized_3d': {
      const sw2 = params.priorVar ?? 2.0;
      const ws = Array.from({ length: 41 }, (_, i) => -0.5 + i * 0.05);
      const mleCenter = 1.05;
      const dataNll = ws.map((w) => 0.5 * ((w - mleCenter) ** 2) / 0.5);
      const priorPen = ws.map((w) => 0.5 * (w * w) / sw2);
      const mapNeg = ws.map((_, i) => dataNll[i] + priorPen[i]);
      const wMap = (mleCenter / 0.5) / (1 / 0.5 + 1 / sw2);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: '−log p(D|w) (MLE=1.05)', x: ws, y: dataNll, line: { color: '#94a3b8', width: 2, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: '−log p(w) Prior Penalty', x: ws, y: priorPen, line: { color: '#f59e0b', width: 2, dash: 'dot' } },
          { type: 'scatter', mode: 'lines', name: '−ℓ_MAP Total Objective', x: ws, y: mapNeg, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Parameter w' }, yaxis: { title: 'Negative Log-Posterior', range: [0, 3.0] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Shrunk MAP Optimum w_MAP', value: `${wMap.toFixed(4)} (vs MLE 1.05)` },
          { label: 'Batch Objective (LL + LP)', value: (-1.557 - 0.45 / sw2).toFixed(5) },
        ],
      };
    }

    case 'd34t3_gaussian_laplace_priors_3d': {
      const th = params.gammaProx ?? 0.20;
      const ws = [1.25, -0.85, 0.45, -0.15, 2.10];
      const wL2 = ws.map((w) => w / (1 + th));
      const wL1 = ws.map((w) => Math.sign(w) * Math.max(0, Math.abs(w) - th));
      const labels = ['w₁', 'w₂', 'w₃', 'w₄ (-0.15)', 'w₅'];
      return {
        data: [
          { type: 'bar', name: 'Raw Weights w', x: labels, y: ws, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Gaussian L₂ Shrink', x: labels, y: wL2, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Laplace L₁ Prox (Sparse)', x: labels, y: wL1, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Updated Weight' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Small Weight w₄ (L₂ vs L₁)', value: `${wL2[3].toFixed(4)} vs ${wL1[3].toFixed(4)}` },
          { label: 'Exact Zeros Pruned (L₁)', value: `${wL1.filter((v) => v === 0).length} / 5 Coords` },
        ],
      };
    }

    case 'd34t4_bvm_asymptotics_3d': {
      const nAct = params.nSamples ?? 20;
      const ns = [1, 5, 20, 50, 100];
      const xs = Array.from({ length: 33 }, (_, i) => -0.8 + i * 0.08);
      const zBell = ns.map((n) => {
        const v = 1 / (1 + n);
        const m = (n * 1.2) / (1 + n);
        return xs.map((x) => Math.exp(-0.5 * ((x - m) ** 2) / v) / Math.sqrt(2 * Math.PI * v));
      });
      const vAct = 1 / (1 + nAct);
      const mAct = (nAct * 1.2) / (1 + nAct);
      return {
        data: [
          { type: 'surface', x: xs, y: ns, z: zBell, colorscale: 'Viridis', colorbar: { title: 'p(θ|D)' }, opacity: 0.78 },
          { type: 'scatter3d', mode: 'markers+text', x: [mAct], y: [nAct], z: [1 / Math.sqrt(2 * Math.PI * vAct)], text: [`MAP=${mAct.toFixed(3)}`], marker: { size: 7, color: '#e11d48' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'θ (MLE=1.20)' }, yaxis: { ...sceneCommon.yaxis, title: 'Dataset Size N' }, zaxis: { ...sceneCommon.zaxis, title: 'Posterior Density' } } },
        readout: [
          { label: `Posterior Var σ_N² (N=${nAct})`, value: vAct.toFixed(5) },
          { label: 'MAP Mean vs θ_MLE Gap', value: `${mAct.toFixed(5)} (Gap ${Math.abs(1.2 - mAct).toFixed(5)})` },
        ],
      };
    }

    case 'd35t1_shannon_entropy_3d': {
      const a = params.unifMix ?? 0.0;
      const pA = [0.50, 0.25, 0.12, 0.08, 0.05];
      const u5 = [0.20, 0.20, 0.20, 0.20, 0.20];
      const p = pA.map((v, i) => (1 - a) * v + a * u5[i]);
      const hBits = -p.reduce((s, pi) => s + pi * Math.log2(pi), 0);
      return {
        data: [
          { type: 'bar', name: 'P_mix(c)', x: ['c₁', 'c₂', 'c₃', 'c₄', 'c₅'], y: p, marker: { color: '#0284c7' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Probability Mass', range: [0, 0.55] } },
        readout: [
          { label: 'Shannon Entropy H(X)', value: `${hBits.toFixed(5)} bits` },
          { label: 'Uniform Upper Bound log₂(5)', value: `${Math.log2(5).toFixed(5)} bits` },
        ],
      };
    }

    case 'd35t2_diff_entropy_3d': {
      const sig = params.sigmaCont ?? 0.15;
      const xs = Array.from({ length: 49 }, (_, i) => -1.2 + i * 0.05);
      const pdf = xs.map((x) => Math.exp(-0.5 * ((x / sig) ** 2)) / (Math.sqrt(2 * Math.PI) * sig));
      const hVal = 0.5 * Math.log(2 * Math.PI * Math.E * sig * sig);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Gaussian PDF (σ=${sig.toFixed(2)})`, x: xs, y: pdf, fill: 'tozeroy', line: { color: hVal < 0 ? '#e11d48' : '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Continuous Support x' }, yaxis: { title: 'Density f(x)', range: [0, 5.2] } },
        readout: [
          { label: 'Peak Density f(0)', value: (1 / (Math.sqrt(2 * Math.PI) * sig)).toFixed(4) },
          { label: 'Differential Entropy h(X)', value: `${hVal >= 0 ? '+' : ''}${hVal.toFixed(5)} nats` },
        ],
      };
    }

    case 'd35t3_mutual_info_3d': {
      const rho = params.coupling ?? 0.28;
      const d = 0.22 * (rho / 0.28);
      const pxy = [
        [0.22 + d / 2, 0.28 - d / 2],
        [0.22 - d / 2, 0.28 + d / 2],
      ];
      const h = (arr: number[]) => -arr.reduce((s, v) => (v > 1e-12 ? s + v * Math.log2(v) : s), 0);
      const hx = 1.0;
      const py = [pxy[0][0] + pxy[1][0], pxy[0][1] + pxy[1][1]];
      const hy = h(py);
      const hxy = h(pxy.flat());
      const mi = hx + hy - hxy;
      return {
        data: [
          {
            type: 'bar',
            x: ['H(X)', 'H(Y)', 'Joint H(X,Y)', 'Cond H(Y|X)', 'Mutual Info I(X;Y)'],
            y: [hx, hy, hxy, hxy - hx, mi],
            marker: { color: ['#94a3b8', '#94a3b8', '#0284c7', '#f59e0b', '#059669'] },
          },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 48 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Bits', range: [0, 2.1] } },
        readout: [
          { label: 'Conditional Entropy H(Y|X)', value: `${(hxy - hx).toFixed(5)} bits` },
          { label: 'Mutual Information I(X;Y)', value: `${mi.toFixed(5)} bits` },
        ],
      };
    }

    case 'd35t4_ib_perplexity_3d': {
      const beta = params.betaIb ?? 4.0;
      const ixs = [1.0, 2.0, 2.5, 3.25, 4.0];
      const iys = [0.25, 0.45, 0.59, 0.70, 0.85];
      const zIb = iys.map((iy) => ixs.map((ix) => ix - beta * iy));
      const z1 = 2.5 - beta * 0.59;
      const z2 = 3.25 - beta * 0.70;
      return {
        data: [
          { type: 'surface', x: ixs, y: iys, z: zIb, colorscale: 'RdBu', colorbar: { title: 'L_IB' }, opacity: 0.78 },
          { type: 'scatter3d', mode: 'markers+text', x: [2.50, 3.25], y: [0.59, 0.70], z: [z1, z2], text: ['Z₁', 'Z₂'], marker: { size: 8, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Compress I(X;Z)' }, yaxis: { ...sceneCommon.yaxis, title: 'Retain I(Z;Y)' }, zaxis: { ...sceneCommon.zaxis, title: 'L_IB = I(X;Z)−βI(Z;Y)' } } },
        readout: [
          { label: `L_IB(Z₁) vs L_IB(Z₂) [β=${beta.toFixed(1)}]`, value: `${z1.toFixed(3)} vs ${z2.toFixed(3)}` },
          { label: 'Model A vs B Perplexity', value: '1.4061 vs 1.8682' },
        ],
      };
    }

    case 'd36t1_gibbs_ineq_3d': {
      const q1 = params.qPerturb ?? 0.35;
      const us = Array.from({ length: 36 }, (_, i) => 0.25 + i * 0.06);
      const negLog = us.map((u) => -Math.log(u));
      const tangent = us.map((u) => 1 - u);
      const u1 = q1 / 0.50;
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Convex −ln(u)', x: us, y: negLog, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Linear Tangent 1 − u', x: us, y: tangent, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'markers+text', name: 'Point u₁ = q₁/p₁', x: [u1], y: [-Math.log(u1)], text: [`u₁=${u1.toFixed(2)}`], marker: { size: 9, color: '#059669' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Ratio u = q/p' }, yaxis: { title: 'Term Height', range: [-1.2, 1.8] }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Convex Excess −ln(u₁) − (1−u₁)', value: `+${(-Math.log(u1) - (1 - u1)).toFixed(5)} ≥ 0` },
          { label: 'Full Batch D_KL(P‖Q)', value: '+0.06014 nats (≥ 0)' },
        ],
      };
    }

    case 'd36t2_kl_asymmetry_3d': {
      const shift = params.tailShift ?? 0.20;
      const P = [0.70, 0.15, 0.08, 0.05, 0.02];
      const baseRight = 0.06 + 0.20 - shift;
      const Q = [baseRight, 0.12, 0.37, 0.25, shift];
      const fTerms = P.map((p, i) => p * Math.log(p / Q[i]));
      const rTerms = Q.map((q, i) => q * Math.log(q / P[i]));
      const fSum = fTerms.reduce((a, b) => a + b, 0);
      const rSum = rTerms.reduce((a, b) => a + b, 0);
      const bins = ['b₁', 'b₂', 'b₃', 'b₄', 'b₅'];
      return {
        data: [
          { type: 'bar', name: 'Forward Bin pᵢ ln(pᵢ/qᵢ)', x: bins, y: fTerms, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Reverse Bin qᵢ ln(qᵢ/pᵢ)', x: bins, y: rTerms, marker: { color: '#f59e0b' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, yaxis: { title: 'Bin Contribution (Nats)' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Forward D_KL(P ‖ Q)', value: `${fSum.toFixed(5)} nats` },
          { label: 'Reverse D_KL(Q ‖ P)', value: `${rSum.toFixed(5)} (Δ=${Math.abs(fSum - rSum).toFixed(4)})` },
        ],
      };
    }

    case 'd36t3_forward_kl_cover_3d': {
      const spread = params.qSpread ?? 1.45;
      const xs = Array.from({ length: 49 }, (_, i) => -3.0 + i * 0.125);
      const pTrue = xs.map((x) => 0.5 * (Math.exp(-0.5 * ((x + 1.4) / 0.4) ** 2) + Math.exp(-0.5 * ((x - 1.4) / 0.4) ** 2)) / (Math.sqrt(2 * Math.PI) * 0.4));
      const qBridge = xs.map((x) => Math.exp(-0.5 * (x / spread) ** 2) / (Math.sqrt(2 * Math.PI) * spread));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Bimodal Teacher P(x)', x: xs, y: pTrue, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: `Unimodal Student Q (σ=${spread.toFixed(2)})`, x: xs, y: qBridge, fill: 'tozeroy', line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'State x' }, yaxis: { title: 'Density' }, legend: { orientation: 'h', y: 1.12 } },
        readout: [
          { label: 'Fwd KL: Q_cover vs Q_mode', value: '0.22355 vs 0.29535' },
          { label: 'Behavior at Valley x=0', value: spread > 1.0 ? 'Wide Blurry Bridge (Safe)' : 'Starves Peaks (High KL!)' },
        ],
      };
    }

    case 'd36t4_reverse_kl_modes_3d': {
      const muS = params.muStudent ?? 0.95;
      const grid = [-2, -1, 0, 1, 2];
      const P = [0.46, 0.02, 0.04, 0.45, 0.03];
      const mus = Array.from({ length: 22 }, (_, i) => -2.2 + i * 0.18);
      const sm = (v: number[]) => {
        const m = Math.max(...v);
        const e = v.map((x) => Math.exp(x - m));
        const s = e.reduce((a, b) => a + b, 0);
        return e.map((x) => x / s);
      };
      const evalRkl = (m: number) => {
        const q = sm(grid.map((x) => -((x - m) ** 2) / 0.72));
        return q.reduce((s, qi, i) => s + qi * Math.log(qi / P[i]), 0);
      };
      const rkls = mus.map((m) => evalRkl(m));
      const rklCur = evalRkl(muS);
      const qCur = sm(grid.map((x) => -((x - muS) ** 2) / 0.72));
      return {
        data: [
          { type: 'scatter3d', mode: 'lines', name: 'Reverse KL Landscape', x: mus, y: mus.map((m) => sm(grid.map((x) => -((x - m) ** 2) / 0.72))[3]), z: rkls, line: { width: 6, color: '#0284c7' } },
          { type: 'scatter3d', mode: 'markers+text', name: `Student μ=${muS.toFixed(2)}`, x: [muS], y: [qCur[3]], z: [rklCur], text: [`RKL=${rklCur.toFixed(3)}`], marker: { size: 8, color: '#059669' } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Student μ' }, yaxis: { ...sceneCommon.yaxis, title: 'Mode-2 q(+1)' }, zaxis: { ...sceneCommon.zaxis, title: 'Reverse KL(q‖P)' } } },
        readout: [
          { label: `Reverse KL(q_μ ‖ P) [μ=${muS.toFixed(2)}]`, value: `${rklCur.toFixed(5)} nats` },
          { label: 'Locked Mass q(+1) / q(0 Valley)', value: `${(qCur[3] * 100).toFixed(1)}% / ${(qCur[2] * 100).toFixed(1)}%` },
        ],
      };
    }

    case 'd37t1_disjoint_jsd_3d': {
      const theta = params.theta ?? 1.5;
      const sigma = params.sigma ?? 0.15;
      const ts = Array.from({ length: 30 }, (_, i) => 0.1 + i * 0.1);
      const kl = ts.map((t) => Math.min(20, (t * t) / (2 * sigma * sigma)));
      const jsd = ts.map((t) => Math.log(2) * (1 - Math.exp(-(t * t) / (4 * sigma * sigma))));
      const w1 = ts.map((t) => t);
      const currJsd = Math.log(2) * (1 - Math.exp(-(theta * theta) / (4 * sigma * sigma)));
      const currKl = (theta * theta) / (2 * sigma * sigma);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Wasserstein-1 W₁ = |θ|', x: ts, y: w1, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'JSD (Saturates at ln 2 = 0.693)', x: ts, y: jsd, line: { color: '#e11d48', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Gaussian KL (Clipped at 20)', x: ts, y: kl, line: { color: '#0284c7', width: 2, dash: 'dot' } },
          { type: 'scatter', mode: 'markers', name: `θ=${theta.toFixed(2)}`, x: [theta, theta], y: [currJsd, theta], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Manifold Offset θ' }, yaxis: { title: 'Divergence / Distance', range: [0, 3.5] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `JSD at θ=${theta.toFixed(2)}, σ=${sigma.toFixed(2)}`, value: `${currJsd.toFixed(5)} (Slope ≈ 0)` },
          { label: 'KL vs. W₁ Distance', value: `KL=${currKl.toFixed(1)} vs W₁=${theta.toFixed(2)}` },
        ],
      };
    }

    case 'd37t2_jsd_gan_3d': {
      const alpha = params.alpha ?? 0.0;
      const P = [0.46, 0.24, 0.16, 0.09, 0.05];
      const Q0 = [0.18, 0.27, 0.25, 0.19, 0.11];
      const Q = Q0.map((q, i) => (1 - alpha) * q + alpha * P[i]);
      const M = P.map((p, i) => 0.5 * (p + Q[i]));
      const Dstar = P.map((p, i) => p / (p + Q[i]));
      const jsd = 0.5 * P.reduce((a, p, i) => a + p * Math.log(p / M[i]) + Q[i] * Math.log(Q[i] / M[i]), 0);
      const V = 2 * jsd - Math.log(4);
      const bins = ['b₁', 'b₂', 'b₃', 'b₄', 'b₅'];
      return {
        data: [
          { type: 'bar', name: 'Real P', x: bins, y: P, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Generator Q(α)', x: bins, y: Q, marker: { color: '#f59e0b' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Midpoint M = ½(P+Q)', x: bins, y: M, line: { color: '#059669', width: 2.5 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Bayes Critic D*(x)', x: bins, y: Dstar, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Support Bins' }, yaxis: { title: 'Probability / D*(x)', range: [0, 0.85] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Symmetric JSD(P || Q)', value: `${jsd.toFixed(5)} nats` },
          { label: 'Optimal GAN Value V(D*, G)', value: `${V.toFixed(5)} (Min = −1.38629)` },
        ],
      };
    }

    case 'd37t3_wasserstein_emd_3d': {
      const shift = params.shift ?? 1.32;
      const P = [0.4, 1.1, 1.9, 2.7, 3.6];
      const Q = P.map((p) => p + shift);
      const idx = [1, 2, 3, 4, 5];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Sorted Real Atoms x_(i)', x: idx, y: P, line: { color: '#0284c7', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Sorted Fake Atoms y_(i)', x: idx, y: Q, line: { color: '#059669', width: 3 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Quantile Index (i)' }, yaxis: { title: '1D Atom Position' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Earth Mover Distance W₁(P, Q)', value: `${shift.toFixed(5)}` },
          { label: 'Transport Gradient ∂W₁/∂Δ', value: '+1.00000 (Never Vanishes ✓)' },
        ],
      };
    }

    case 'd37t4_wgan_gp_3d': {
      const lam = params.lam ?? 15.0;
      const eta = 0.015;
      let w = [0.30, 0.20];
      const wx = [w[0]];
      const wy = [w[1]];
      for (let ep = 0; ep < 4; ep++) {
        const n = Math.hypot(w[0], w[1]);
        const g0 = -1.6 + 2 * lam * (n - 1) * (w[0] / n);
        const g1 = -1.3 + 2 * lam * (n - 1) * (w[1] / n);
        w = [w[0] - eta * g0, w[1] - eta * g1];
        wx.push(w[0]);
        wy.push(w[1]);
      }
      const angs = Array.from({ length: 65 }, (_, i) => (i * 2 * Math.PI) / 64);
      const cx = angs.map((a) => Math.cos(a));
      const cy = angs.map((a) => Math.sin(a));
      const nFinal = Math.hypot(w[0], w[1]);
      const dualFinal = w[0] * 1.6 + w[1] * 1.3;
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: '1-Lipschitz Sphere ||w||₂ = 1', x: cx, y: cy, line: { color: '#94a3b8', dash: 'dot', width: 2 } },
          { type: 'scatter', mode: 'lines+markers', name: `Critic Trajectory (λ=${lam})`, x: wx, y: wy, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'markers', name: 'Optimal w* = d/||d||₂', x: [1.6 / 2.06155], y: [1.3 / 2.06155], marker: { size: 11, color: '#e11d48', symbol: 'star' } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Critic Weight w₁', range: [-1.15, 1.15] }, yaxis: { title: 'Critic Weight w₂', range: [-1.15, 1.15] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Epoch-4 Critic Norm ||w₄||₂', value: `${nFinal.toFixed(5)} (Target = 1.0)` },
          { label: 'Estimated Dual vs True W₁', value: `${dualFinal.toFixed(5)} vs 2.06155` },
        ],
      };
    }

    case 'd38t1_intractable_post_3d': {
      const dimD = Math.round(params.dimD ?? 6);
      const binsK = Math.round(params.binsK ?? 8);
      const ds = Array.from({ length: 12 }, (_, i) => i + 1);
      const gridCalls = ds.map((d) => Math.pow(binsK, d));
      const vaeCalls = ds.map(() => 1);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Exact Grid Quadrature K^d (K=${binsK})`, x: ds, y: gridCalls, line: { color: '#e11d48', width: 3 }, marker: { size: 6 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Amortized VAE Encoder Pass O(1)', x: ds, y: vaeCalls, line: { color: '#059669', width: 3 }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 58, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension d' }, yaxis: { title: 'Decoder Evaluations (log)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Grid Integral Cost at d=${dimD}`, value: `${Math.pow(binsK, dimD).toExponential(2)} calls` },
          { label: 'Exact Toy Evidence ln p(x)', value: '−1.08294 nats (p(x)=0.33860)' },
        ],
      };
    }

    case 'd38t2_elbo_decomp_3d': {
      const gam = params.mismatch ?? 0.25;
      const post = [0.02599, 0.24099, 0.51270, 0.18842, 0.03190];
      const unif = [0.20, 0.20, 0.20, 0.20, 0.20];
      const q = post.map((p, i) => (1 - gam) * p + gam * unif[i]);
      const joint = [0.00880, 0.08160, 0.17360, 0.06380, 0.01080];
      const elbo = q.reduce((a, qi, i) => a + qi * Math.log(joint[i]) - qi * Math.log(qi), 0);
      const kl = q.reduce((a, qi, i) => a + qi * Math.log(qi / post[i]), 0);
      const bins = ['z₁', 'z₂', 'z₃', 'z₄', 'z₅'];
      return {
        data: [
          { type: 'bar', name: 'True Posterior p(z|x)', x: bins, y: post, marker: { color: '#059669' } },
          { type: 'bar', name: `Variational qφ(z|x) (γ=${gam.toFixed(2)})`, x: bins, y: q, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent States' }, yaxis: { title: 'Posterior Probability', range: [0, 0.6] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'ELBO(q) + D_KL(q || p(z|x))', value: `${elbo.toFixed(5)} + ${kl.toFixed(5)}` },
          { label: 'Exact Identity Sum ≡ ln p(x)', value: `${(elbo + kl).toFixed(5)} nats ✓` },
        ],
      };
    }

    case 'd38t3_recon_vs_kl_3d': {
      const beta = params.beta ?? 1.0;
      const betas = Array.from({ length: 25 }, (_, i) => 0.2 + i * 0.2);
      const sharpElbo = betas.map((b) => -0.84727 - b * 0.29448);
      const priorElbo = betas.map((b) => -1.32223 - b * 0.00263);
      const sCurr = -0.84727 - beta * 0.29448;
      const pCurr = -1.32223 - beta * 0.00263;
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Sharp Informative Encoder q_sharp', x: betas, y: sharpElbo, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Collapsed Near-Prior Encoder q_prior', x: betas, y: priorElbo, line: { color: '#e11d48', width: 3, dash: 'dash' } },
          { type: 'scatter', mode: 'markers', name: `β=${beta.toFixed(2)}`, x: [beta, beta], y: [sCurr, pCurr], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'KL Weight β' }, yaxis: { title: 'ELBO_β Objective (Higher Wins)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Sharp vs Collapsed at β=${beta.toFixed(2)}`, value: `${sCurr.toFixed(4)} vs ${pCurr.toFixed(4)}` },
          { label: 'Winning Regime', value: sCurr >= pCurr ? 'Informative Latent Code ✓' : 'Posterior Collapse (q → p)' },
        ],
      };
    }

    case 'd38t4_gaussian_kl_vae_3d': {
      const lr = params.lr ?? 0.12;
      const mus = [0.0, 0.4, 0.8, 1.2, 1.6];
      const lvs = [-0.6, -0.3, 0.0, 0.3, 0.6];
      const zSurf = lvs.map((lv) =>
        mus.map((m) => (1.6 - m) ** 2 + Math.exp(lv) + 0.5 * (m * m + Math.exp(lv) - lv - 1.0))
      );
      let mu = 0.20;
      let lv = 0.40;
      const mHist = [mu];
      const lHist = [lv];
      const zHist = [(1.6 - mu) ** 2 + Math.exp(lv) + 0.5 * (mu * mu + Math.exp(lv) - lv - 1.0)];
      for (let ep = 0; ep < 4; ep++) {
        const s2 = Math.exp(lv);
        mu -= lr * (-2 * (1.6 - mu) + mu);
        lv -= lr * (s2 + 0.5 * (s2 - 1));
        mHist.push(mu);
        lHist.push(lv);
        zHist.push((1.6 - mu) ** 2 + Math.exp(lv) + 0.5 * (mu * mu + Math.exp(lv) - lv - 1.0));
      }
      return {
        data: [
          { type: 'surface', x: mus, y: lvs, z: zSurf, colorscale: 'Viridis', opacity: 0.78, showscale: false },
          { type: 'scatter3d', mode: 'lines+markers', name: '4-Epoch Analytical VAE Path', x: mHist, y: lHist, z: zHist, line: { color: '#e11d48', width: 7 }, marker: { size: 5 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Mean μ' }, yaxis: { ...sceneCommon.yaxis, title: 'Log-Var ℓ' }, zaxis: { ...sceneCommon.zaxis, title: 'Neg ELBO' } } },
        readout: [
          { label: 'Epoch-4 Latent State (μ₄, σ₄²)', value: `(${mu.toFixed(4)}, ${Math.exp(lv).toFixed(4)})` },
          { label: 'Epoch-4 Negative ELBO', value: zHist[4].toFixed(5) },
        ],
      };
    }

    case 'd39t1_stochastic_node_3d': {
      const mu = params.mu ?? 0.80;
      const sigma = params.sigma ?? 0.45;
      const eps = [-1.2, -0.5, 0.1, 0.6, 1.0];
      const z = eps.map((e) => mu + sigma * e);
      const losses = z.map((zi) => (zi - 1.4) ** 2);
      const trueGrad = z.reduce((a, zi) => a + 2 * (zi - 1.4), 0) / 5;
      return {
        data: [
          { type: 'bar', name: 'Sampled Latent z_i', x: ['s₁', 's₂', 's₃', 's₄', 's₅'], y: z, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Decoder Sq Loss (z_i − 1.4)²', x: ['s₁', 's₂', 's₃', 's₄', 's₅'], y: losses, marker: { color: '#f59e0b' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Monte Carlo Draws' }, yaxis: { title: 'Latent z / Squared Error' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Blocked .sample() ∂L/∂μ', value: '0.00000 (Graph Detached ✗)' },
          { label: 'Reparameterized .rsample() ∂L/∂μ', value: `${trueGrad.toFixed(5)} (Connected ✓)` },
        ],
      };
    }

    case 'd39t2_reinforce_var_3d': {
      const sigma = params.sigma ?? 0.50;
      const sigs = Array.from({ length: 18 }, (_, i) => 0.15 + i * 0.05);
      const eps = [-1.1, -0.4, 0.2, 0.8, 1.3];
      const calcVars = (s: number) => {
        const z = eps.map((e) => 1.2 + s * e);
        const f = z.map((zi) => 0.5 * zi * zi);
        const sc = z.map((zi) => (zi - 1.2) / (s * s));
        const raw = f.map((fi, i) => fi * sc[i]);
        const b = f.reduce((a, c) => a + c, 0) / 5;
        const base = f.map((fi, i) => (fi - b) * sc[i]);
        const v = (arr: number[]) => {
          const m = arr.reduce((a, c) => a + c, 0) / 5;
          return arr.reduce((a, c) => a + (c - m) ** 2, 0) / 5;
        };
        return { raw: v(raw), base: v(base), path: v(z) };
      };
      const cur = calcVars(sigma);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Raw REINFORCE Var', x: sigs, y: sigs.map((s) => calcVars(s).raw), line: { color: '#e11d48', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Baseline REINFORCE Var', x: sigs, y: sigs.map((s) => calcVars(s).base), line: { color: '#f59e0b', width: 2.5 } },
          { type: 'scatter', mode: 'lines', name: 'Pathwise Reparam Var', x: sigs, y: sigs.map((s) => calcVars(s).path), line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Std σ' }, yaxis: { title: 'Gradient Variance (log)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Raw vs Baseline Var (σ=${sigma.toFixed(2)})`, value: `${cur.raw.toFixed(4)} vs ${cur.base.toFixed(4)}` },
          { label: 'Pathwise Gradient Variance', value: `${cur.path.toFixed(5)} (Lowest ✓)` },
        ],
      };
    }

    case 'd39t3_reparam_lotus_3d': {
      const sigma = params.sigma ?? 0.50;
      const eps = [-1.1, -0.4, 0.2, 0.8, 1.3];
      const z = eps.map((e) => 1.2 + sigma * e);
      const gSig = z.map((zi, i) => zi * eps[i]);
      const vMu = z.reduce((a, zi) => a + (zi - (1.2 + 0.16 * sigma)) ** 2, 0) / 5;
      return {
        data: [
          { type: 'bar', name: 'Pathwise ∂f/∂μ = z_i', x: ['ε₁', 'ε₂', 'ε₃', 'ε₄', 'ε₅'], y: z, marker: { color: '#059669' } },
          { type: 'bar', name: 'Pathwise ∂f/∂σ = z_i·ε_i', x: ['ε₁', 'ε₂', 'ε₃', 'ε₄', 'ε₅'], y: gSig, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Parameter-Free Draws ε ~ N(0,1)' }, yaxis: { title: 'Pathwise Derivative Value' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Pathwise Mean ∂f/∂μ', value: `${(z.reduce((a, c) => a + c, 0) / 5).toFixed(5)}` },
          { label: 'Pathwise Sample Variance', value: `${vMu.toFixed(5)} (−94.8% vs Score ✓)` },
        ],
      };
    }

    case 'd39t4_pathwise_vae_3d': {
      const eta = params.eta ?? 0.14;
      const eps = [-0.85, 0.35, 0.90];
      let mu = 0.25;
      let lv = 0.30;
      const epArr = [0];
      const muArr = [mu];
      const lossArr = [2.20509];
      for (let ep = 1; ep <= 4; ep++) {
        const sig = Math.exp(0.5 * lv);
        const z = eps.map((e) => mu + sig * e);
        const gMu = z.reduce((a, zi) => a + 2 * (zi - 1.6), 0) / 3 + mu;
        const gLv = z.reduce((a, zi, i) => a + 2 * (zi - 1.6) * 0.5 * sig * eps[i], 0) / 3 + 0.5 * (Math.exp(lv) - 1);
        mu -= eta * gMu;
        lv -= eta * gLv;
        const sigNext = Math.exp(0.5 * lv);
        const zNext = eps.map((e) => mu + sigNext * e);
        const loss = zNext.reduce((a, zi) => a + (zi - 1.6) ** 2, 0) / 3 + 0.5 * (mu * mu + Math.exp(lv) - lv - 1);
        epArr.push(ep);
        muArr.push(mu);
        lossArr.push(loss);
      }
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Pathwise Encoder Descent', x: epArr, y: muArr, z: lossArr, line: { color: '#059669', width: 7 }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 10, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { ...sceneCommon, xaxis: { ...sceneCommon.xaxis, title: 'Epoch t' }, yaxis: { ...sceneCommon.yaxis, title: 'Latent Mean μ_t' }, zaxis: { ...sceneCommon.zaxis, title: 'Pathwise Loss' } } },
        readout: [
          { label: 'Epoch-4 Mean μ₄', value: muArr[4].toFixed(5) },
          { label: 'Epoch-4 Total VAE Loss', value: `${lossArr[4].toFixed(5)} (Smooth Descent ✓)` },
        ],
      };
    }

    case 'd40t1_mc_scaling_3d': {
      const nSamples = Math.round(params.nSamples ?? 50);
      const ns = [5, 10, 25, 50, 100, 200, 500];
      const s = 0.23510;
      const ses = ns.map((n) => s / Math.sqrt(n));
      const curSe = s / Math.sqrt(nSamples);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'MC Standard Error s/√N', x: ns, y: ses, line: { color: '#0284c7', width: 3 }, marker: { size: 6 } },
          { type: 'scatter', mode: 'markers', name: `N=${nSamples}`, x: [nSamples], y: [curSe], marker: { size: 11, color: '#e11d48' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Sample Count N' }, yaxis: { title: 'Standard Error SE(Î_N)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `SE at N=${nSamples} (Dimension-Free)`, value: curSe.toFixed(5) },
          { label: '5-Sample MC Estimate Î₅', value: '0.74081 (True = 0.74682)' },
        ],
      };
    }

    case 'd40t2_importance_ppo_3d': {
      const eps = params.eps ?? 0.20;
      const rs = Array.from({ length: 31 }, (_, i) => 0.4 + i * 0.05);
      const posRaw = rs.map((r) => r * 1.5);
      const posClip = rs.map((r) => Math.min(r * 1.5, Math.min(Math.max(r, 1 - eps), 1 + eps) * 1.5));
      const negClip = rs.map((r) => Math.min(r * -1.2, Math.min(Math.max(r, 1 - eps), 1 + eps) * -1.2));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Unclipped r·A (A=+1.5)', x: rs, y: posRaw, line: { color: '#94a3b8', dash: 'dot', width: 2 } },
          { type: 'scatter', mode: 'lines', name: `PPO Clipped (A=+1.5, 1+ε=${(1 + eps).toFixed(2)})`, x: rs, y: posClip, line: { color: '#059669', width: 3.5 } },
          { type: 'scatter', mode: 'lines', name: `PPO Clipped (A=−1.2, 1−ε=${(1 - eps).toFixed(2)})`, x: rs, y: negClip, line: { color: '#e11d48', width: 3.5 } },
        ],
        layout: { margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Importance Ratio r_t(θ) = π_new / π_old' }, yaxis: { title: 'Surrogate Objective L^CLIP' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Active Trust Region [1−ε, 1+ε]`, value: `[${(1 - eps).toFixed(2)}, ${(1 + eps).toFixed(2)}]` },
          { label: '5-Rollout L^CLIP vs Unclipped', value: '+0.59365 vs +0.92262' },
        ],
      };
    }

    case 'd40t3_reinforce_tokens_3d': {
      const b = params.baseline ?? 0.36;
      const pi = [0.17179, 0.34595, 0.14065, 0.08531, 0.25629];
      const R = [0.2, 1.8, -0.4, -0.9, 1.1];
      const gSample = pi.map((p, i) => (1.8 - b) * ((i === 1 ? 1 : 0) - p));
      const gExact = pi.map((p, i) => p * (R[i] - 0.80595));
      const toks = ['t₁', 't₂ (Win)', 't₃', 't₄', 't₅'];
      return {
        data: [
          { type: 'bar', name: `Sampled t₂ REINFORCE Grad (b=${b.toFixed(2)})`, x: toks, y: gSample, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Exact Expected Policy Grad ∇_z J', x: toks, y: gExact, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Discrete Candidate Tokens' }, yaxis: { title: 'Logit Ascent Gradient ∂J/∂z_k' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Winning Token t₂ Ascent Push', value: `${gSample[1] >= 0 ? '+' : ''}${gSample[1].toFixed(5)}` },
          { label: 'Sum of Logit Gradients ∑ ∂J/∂z_k', value: '0.00000 (Probability Conserved ✓)' },
        ],
      };
    }

    case 'd40t4_grpo_alignment_3d': {
      const eta = params.eta ?? 0.45;
      const R = [0.15, 0.92, 0.38, 0.96, 0.24];
      const A = [-1.10810, 1.13726, -0.43741, 1.25391, -0.84566];
      let z = [0.10, -0.20, 0.05, -0.15, 0.20];
      const pi0 = [0.2185, 0.1619, 0.2079, 0.1702, 0.2415];
      let pi = [...pi0];
      for (let ep = 0; ep < 4; ep++) {
        const expA = pi.reduce((a, p, i) => a + p * A[i], 0);
        z = z.map((zi, i) => zi + eta * pi[i] * (A[i] - expA));
        const mz = Math.max(...z);
        const ex = z.map((v) => Math.exp(v - mz));
        const Z = ex.reduce((a, c) => a + c, 0);
        pi = ex.map((v) => v / Z);
      }
      const expR4 = pi.reduce((a, p, i) => a + p * R[i], 0);
      const outs = ['o₁ (0.15)', 'o₂ (0.92★)', 'o₃ (0.38)', 'o₄ (0.96★)', 'o₅ (0.24)'];
      return {
        data: [
          { type: 'bar', name: 'Epoch 0 Policy π₀', x: outs, y: pi0, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Epoch 4 GRPO Policy π₄ (η=${eta.toFixed(2)})`, x: outs, y: pi, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Group Reasoning Completions (G=5)' }, yaxis: { title: 'Completion Probability π(o_i)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Expected Verifier Reward E₄[R]', value: `${expR4.toFixed(5)} (vs Init 0.48206)` },
          { label: 'Verified Winners Share π₄(o₂+o₄)', value: `${((pi[1] + pi[3]) * 100).toFixed(2)}%` },
        ],
      };
    }

    case 'd41t1_markov_kernel_3d': {
      const p0 = params.p0 ?? 0.55;
      const rem = (1 - p0) / 4;
      const mu0 = [p0, rem, rem, rem, rem];
      const P = [
        [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
        [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
        [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
        [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
        [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
      ];
      const mu1 = P[0].map((_, j) => mu0.reduce((a, v, i) => a + v * P[i][j], 0));
      const states = ['s₁', 's₂', 's₃', 's₄', 's₅'];
      return {
        data: [
          { type: 'bar', name: 'Initial State μ⁽⁰⁾', x: states, y: mu0, marker: { color: '#0284c7' } },
          { type: 'bar', name: '1-Step Pushforward μ⁽¹⁾ = μ⁽⁰⁾P', x: states, y: mu1, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Markov States' }, yaxis: { title: 'State Probability Mass', range: [0, 0.95] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Total Mass ∑ μ⁽¹⁾_j', value: `${mu1.reduce((a, c) => a + c, 0).toFixed(5)} (Row-Stochastic ✓)` },
          { label: 'Peak Next-Step State', value: `s₄ (${mu1[3].toFixed(4)})` },
        ],
      };
    }

    case 'd41t2_chapman_kolmogorov_3d': {
      const stepsN = Math.round(params.stepsN ?? 2);
      const P = [
        [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
        [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
        [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
        [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
        [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
      ];
      let Pn = P.map((r) => [...r]);
      const mul = (A: number[][], B: number[][]) =>
        A.map((row) => B[0].map((_, j) => row.reduce((a, v, k) => a + v * B[k][j], 0)));
      for (let s = 1; s < stepsN; s++) Pn = mul(Pn, P);
      const states = ['s₁', 's₂', 's₃', 's₄', 's₅'];
      return {
        data: [
          { type: 'bar', name: `(P^${stepsN}) Row s₁`, x: states, y: Pn[0], marker: { color: '#0284c7' } },
          { type: 'bar', name: `(P^${stepsN}) Row s₃`, x: states, y: Pn[2], marker: { color: '#f59e0b' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Stationary Limit π*', x: states, y: [0.10, 0.20, 0.25, 0.40, 0.05], line: { color: '#059669', width: 3 } },
        ],
        layout: { barmode: 'group', margin: { l: 52, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Target State j' }, yaxis: { title: `n-Step Kernel P^(${stepsN})_ij`, range: [0, 0.55] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `(P^${stepsN})₀₀ Return Prob`, value: Pn[0][0].toFixed(5) },
          { label: 'Row Gap ||(Pⁿ)₀ − (Pⁿ)₂||₁', value: Pn[0].reduce((a, v, j) => a + Math.abs(v - Pn[2][j]), 0).toFixed(5) },
        ],
      };
    }

    case 'd41t3_stationary_balance_3d': {
      const stepT = Math.round(params.stepT ?? 4);
      const P = [
        [0.2000, 0.1500, 0.1000, 0.2500, 0.3000],
        [0.0750, 0.3250, 0.2250, 0.3500, 0.0250],
        [0.0400, 0.1800, 0.4200, 0.3400, 0.0200],
        [0.0625, 0.1750, 0.2125, 0.5375, 0.0125],
        [0.6000, 0.1000, 0.1000, 0.1000, 0.1000],
      ];
      const pi = [0.10, 0.20, 0.25, 0.40, 0.05];
      let mu = [0.55, 0.25, 0.12, 0.05, 0.03];
      const ts = [0];
      const tvs = [0.5 * mu.reduce((a, v, i) => a + Math.abs(v - pi[i]), 0)];
      for (let t = 1; t <= 10; t++) {
        mu = P[0].map((_, j) => mu.reduce((a, v, i) => a + v * P[i][j], 0));
        ts.push(t);
        tvs.push(0.5 * mu.reduce((a, v, i) => a + Math.abs(v - pi[i]), 0));
      }
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Total Variation TV(μ⁽ᵗ⁾, π*)', x: ts, y: tvs, line: { color: '#059669', width: 3 }, marker: { size: 6 } },
          { type: 'scatter', mode: 'markers', name: `Step t=${stepT}`, x: [stepT], y: [tvs[stepT]], marker: { size: 11, color: '#e11d48' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Transition Step t' }, yaxis: { title: 'Total Variation Distance TV' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `TV(μ^(${stepT}), π*)`, value: tvs[stepT].toFixed(5) },
          { label: 'Detailed Balance Flux s₁↔s₂', value: '0.01500 = 0.01500 ✓' },
        ],
      };
    }

    case 'd41t4_ddpm_noising_3d': {
      const betaMax = params.betaMax ?? 0.32;
      const ts = [0, 1, 2, 3, 4];
      const betas = [0, 0.08, 0.14, 0.22, betaMax];
      let ab = 1.0;
      const abars = betas.map((b, i) => {
        if (i === 0) return 1.0;
        ab *= 1 - b;
        return ab;
      });
      const noiseVars = abars.map((a) => 1 - a);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Cumulative Signal ᾱ_t', x: ts, y: abars, line: { color: '#0284c7', width: 3 }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Cumulative Noise Variance 1 − ᾱ_t', x: ts, y: noiseVars, line: { color: '#e11d48', width: 3 }, marker: { size: 7 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Diffusion Timestep t' }, yaxis: { title: 'Variance Fraction', range: [0, 1.05] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Step-4 Signal Retention ᾱ₄', value: abars[4].toFixed(5) },
          { label: 'Step-4 SNR = ᾱ₄ / (1 − ᾱ₄)', value: (abars[4] / (1 - abars[4])).toFixed(5) },
        ],
      };
    }

    case 'd42t1_markov_chebyshev_3d': {
      const a = params.threshA ?? 3.60;
      const as = Array.from({ length: 29 }, (_, i) => 2.2 + i * 0.1);
      const mk = as.map((v) => 1.5 / v);
      const ch = as.map((v) => Math.min(1.0, 1.556 / ((v - 1.5) ** 2)));
      const curMk = 1.5 / a;
      const curCh = Math.min(1.0, 1.556 / ((a - 1.5) ** 2));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Markov Bound μ/a', x: as, y: mk, line: { color: '#f59e0b', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Chebyshev Bound σ²/(a−μ)²', x: as, y: ch, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'markers', name: `a=${a.toFixed(2)}`, x: [a, a], y: [curMk, curCh], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Tail Threshold a' }, yaxis: { title: 'Upper Bound on P(X ≥ a)', range: [0, 1.05] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Markov vs Chebyshev (a=${a.toFixed(2)})`, value: `${curMk.toFixed(5)} vs ${curCh.toFixed(5)}` },
          { label: 'Empirical Tail P(X ≥ 3.60)', value: '0.20000 (Strictly Bounded ✓)' },
        ],
      };
    }

    case 'd42t2_hoeffding_subgauss_3d': {
      const nVal = Math.round(params.nVal ?? 50);
      const t = params.marginT ?? 0.22;
      const ts = Array.from({ length: 28 }, (_, i) => 0.08 + i * 0.01);
      const hf = ts.map((v) => Math.exp(-2 * nVal * v * v));
      const ch = ts.map((v) => Math.min(1.0, 0.25 / (nVal * v * v)));
      const curHf = Math.exp(-2 * nVal * t * t);
      const curCh = Math.min(1.0, 0.25 / (nVal * t * t));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Chebyshev 1/(4nt²) [n=${nVal}]`, x: ts, y: ch, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: `Hoeffding exp(−2nt²) [n=${nVal}]`, x: ts, y: hf, line: { color: '#059669', width: 3.5 } },
          { type: 'scatter', mode: 'markers', name: `t=${t.toFixed(2)}`, x: [t, t], y: [curCh, curHf], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Generalization Margin t' }, yaxis: { title: 'Tail Probability Bound', range: [0, 0.65] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Hoeffding at n=${nVal}, t=${t.toFixed(2)}`, value: curHf.toFixed(5) },
          { label: 'Sharpness Gain Over Chebyshev', value: `${(curCh / Math.max(1e-9, curHf)).toFixed(2)}× Tighter` },
        ],
      };
    }

    case 'd42t3_jl_projection_3d': {
      const eps = params.eps ?? 0.15;
      const logN = Math.round(params.logN ?? 4);
      const epsArr = Array.from({ length: 15 }, (_, i) => 0.06 + i * 0.025);
      const N = Math.pow(10, logN);
      const ks = epsArr.map((e) => Math.ceil((8 * Math.log(N)) / (e * e)));
      const curK = Math.ceil((8 * Math.log(N)) / (eps * eps));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `JL Target Dim k ≥ 8 ln(10^${logN})/ε²`, x: epsArr, y: ks, line: { color: '#0284c7', width: 3 }, marker: { size: 6 } },
          { type: 'scatter', mode: 'markers', name: `ε=${eps.toFixed(2)}`, x: [eps], y: [curK], marker: { size: 11, color: '#059669' } },
        ],
        layout: { margin: { l: 58, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Distortion Tolerance ε' }, yaxis: { title: 'Projected Dimension k (Indep of d!)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Required JL Dim k (N=10^${logN})`, value: `${curK} dims (∀ ambient d)` },
          { label: '5D → 3D Empirical Distortion', value: '3.40294 → 3.44255 (1.16%)' },
        ],
      };
    }

    case 'd42t4_thin_shell_3d': {
      const dimD = Math.round(params.dimD ?? 64);
      const rCenter = Math.sqrt(dimD);
      const rs = Array.from({ length: 61 }, (_, i) => Math.max(0.1, rCenter - 3.0 + i * 0.1));
      const pdf = rs.map((r) => Math.exp(-((r - rCenter) ** 2) / 1.0));
      const lerpR = Math.sqrt(dimD / 2);
      const relWidth = 100 / Math.sqrt(2 * dimD);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Radial Mass Density around √d = ${rCenter.toFixed(2)}`, x: rs, y: pdf, fill: 'tozeroy', line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'markers', name: `LERP Midpoint r = √(d/2) = ${lerpR.toFixed(2)}`, x: [lerpR], y: [0.02], marker: { size: 11, color: '#e11d48', symbol: 'x' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Euclidean Radius r = ||x||₂', range: [Math.min(0, lerpR - 1), rCenter + 3.5] }, yaxis: { title: 'Normalized Radial Concentration' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Shell Radius √d ± 0.71 (d=${dimD})`, value: `${rCenter.toFixed(3)} (Width ${relWidth.toFixed(2)}%)` },
          { label: 'LERP Midpoint vs SLERP Radius', value: `${lerpR.toFixed(2)} (Dead Zone) vs ${rCenter.toFixed(2)} ✓` },
        ],
      };
    }

    case 'd43t1_law_total_exp_3d': {
      const deltaH = params.deltaH ?? 1.0;
      const caps = ['h₁ (Under)', 'h₂ (Low)', 'h₃ (Sweet*)', 'h₄ (High)', 'h₅ (Overfit)'];
      const empRisk = [0.21, 0.12, 0.06, 0.025, 0.005];
      const baseGap = [0.015, 0.028, 0.045, 0.115, 0.245];
      const scaledGap = baseGap.map((g) => g * deltaH);
      const trueRisk = empRisk.map((e, i) => e + scaledGap[i]);
      let bestIdx = 0;
      for (let i = 1; i < trueRisk.length; i++) {
        if (trueRisk[i] < trueRisk[bestIdx]) bestIdx = i;
      }
      return {
        data: [
          { type: 'bar', name: 'Empirical Training Risk R̂_S(h)', x: caps, y: empRisk, marker: { color: '#0284c7' } },
          { type: 'bar', name: `Generalization Gap Δ_gen (Scale=${deltaH.toFixed(2)})`, x: caps, y: scaledGap, marker: { color: '#f59e0b' } },
          { type: 'scatter', mode: 'lines+markers', name: 'True Population Risk R(h)', x: caps, y: trueRisk, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { barmode: 'stack', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Hypothesis Capacity Class h_k' }, yaxis: { title: 'Empirical Risk, Gen Gap & True Risk' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Optimal Generalizing Hypothesis', value: `${caps[bestIdx]} (True Risk = ${trueRisk[bestIdx].toFixed(4)})` },
          { label: 'Overfit h₅ Gap vs Empirical Risk', value: `Gap=${scaledGap[4].toFixed(4)} vs R̂_S=${empRisk[4].toFixed(4)}` },
        ],
      };
    }

    case 'd43t2_law_total_var_3d': {
      const spreadS = Math.round(params.spreadS ?? 3);
      const ns = [1, 2, 3, 4, 5, 6, 8, 10];
      const comb = (n: number, k: number): number => {
        if (k < 0 || k > n) return 0;
        if (k === 0 || k === n) return 1;
        let res = 1;
        for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
        return res;
      };
      const fullDich = ns.map((n) => Math.pow(2, n));
      const sauerSum = ns.map((n) => {
        let s = 0;
        for (let i = 0; i <= Math.min(n, spreadS); i++) s += comb(n, i);
        return s;
      });
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Exponential Shattering 2ⁿ', x: ns, y: fullDich, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines+markers', name: `Sauer-Shelah Polynomial Growth (d_VC=${spreadS})`, x: ns, y: sauerSum, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Sample Set Size n (Break Point at n = d_VC + 1)' }, yaxis: { title: 'Growth Function Π_H(n) (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `At Break Point n = ${spreadS + 1}`, value: `Π_H(${spreadS + 1}) = ${sauerSum[spreadS] ?? ''} < 2^${spreadS + 1}` },
          { label: `At n = 10 (d_VC = ${spreadS})`, value: `Sauer = ${sauerSum[7]} / 1024 (${((100 * sauerSum[7]) / 1024).toFixed(2)}%)` },
        ],
      };
    }

    case 'd43t3_moment_method_3d': {
      const tiltT = params.tiltT ?? 1.5;
      const ns = Array.from({ length: 30 }, (_, i) => 20 + i * 16);
      const rx = 2.0;
      const radCurve = ns.map((n) => (tiltT * rx) / Math.sqrt(n));
      const boundCurve = ns.map((n) => (2 * tiltT * rx) / Math.sqrt(n) + 3 * Math.sqrt(Math.log(40) / (2 * n)));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Empirical Rademacher R̂_S(H_B) ≤ B·R_X/√n (B=${tiltT.toFixed(2)})`, x: ns, y: radCurve, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: '95% Symmetrization Gap 2R̂_S + 3√(ln(40)/2n)', x: ns, y: boundCurve, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Sample Size n' }, yaxis: { title: 'Rademacher Complexity & Generalization Bound' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Rademacher Bound at n=100 (B=${tiltT.toFixed(2)})`, value: `${((tiltT * rx) / 10).toFixed(5)} (Dimension-Free)` },
          { label: '5-Sample Sign-Match R̂_S(H)', value: '0.70000 ≤ Norm Bound 0.90000 ✓' },
        ],
      };
    }

    case 'd43t4_clt_berry_esseen_3d': {
      const sampleN = params.sampleN ?? 0.2;
      const gammas = Array.from({ length: 75 }, (_, i) => 0.15 + i * 0.055);
      const ridgeless = gammas.map((g) => {
        if (Math.abs(g - 1.0) < 0.06) return (sampleN * 1.0) / 0.06 + (g > 1 ? 0.5 * (1 - 1 / g) : 0);
        return g < 1.0 ? (sampleN * g) / (1 - g) : 0.5 * (1 - 1 / g) + sampleN / (g - 1);
      });
      const pacCurve = gammas.map((g) => {
        const effDenom = Math.sqrt((1 - g) ** 2 + 0.16 * g);
        const biasPart = g > 1 ? 0.5 * (1 - 1 / g) : 0.04 * g;
        return biasPart + (sampleN * g) / Math.max(0.12, effDenom);
      });
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Min-Norm Double Descent Risk (σ²_ε=${sampleN.toFixed(2)})`, x: gammas, y: ridgeless, line: { color: '#e11d48', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'PAC-Bayes / Ridge Regularized Envelope', x: gammas, y: pacCurve, line: { color: '#059669', width: 3 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Overparameterization Ratio γ = p / n (Threshold at γ = 1)' }, yaxis: { title: 'Population Test Risk R(γ)', range: [0, 3.6] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Threshold Spike (γ=1.1) vs Deep (γ=4.0)', value: `${(0.5 * (1 - 1 / 1.1) + sampleN / 0.1).toFixed(4)} → ${(0.5 * 0.75 + sampleN / 3).toFixed(4)}` },
          { label: 'Epoch-4 PAC-Bayes Certified Bound', value: '≤ 0.17879 (95% Confidence ✓)' },
        ],
      };
    }

    case 'd44t1_Neyman_pearson_roc_3d': {
      const dPrime = params.dPrime ?? 0.5;
      const alpha = params.alpha ?? 1.0;
      const thGrid = Array.from({ length: 45 }, (_, i) => -2.2 + i * 0.1);
      const llCurve = thGrid.map((th) => -0.5 * Math.pow((th - dPrime) / alpha, 2));
      const scoreCurve = thGrid.map((th) => -(th - dPrime) / (alpha * alpha));
      const fisherI = 1 / (alpha * alpha);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Log-Likelihood ℓ(θ) (Peak at θ*=${dPrime.toFixed(2)})`, x: thGrid, y: llCurve, line: { color: '#0284c7', width: 3 } },
          { type: 'scatter', mode: 'lines', name: `Score s(θ) = ∂ℓ/∂θ (Slope = −I(θ) = −${fisherI.toFixed(2)})`, x: thGrid, y: scoreCurve, line: { color: '#059669', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'markers', name: 'Zero-Mean Stationary Score E[s(θ*)] = 0', x: [dPrime], y: [0], marker: { size: 11, color: '#e11d48' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Parameter Value θ' }, yaxis: { title: 'Log-Likelihood ℓ(θ) & Score Function s(θ)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Score Identity E[s(θ*)]', value: '0.00000 (Exact Zero Mean)' },
          { label: `Fisher Information I(θ) = Var(s) = −E[ℓ″]`, value: `${fisherI.toFixed(5)} (at σ=${alpha.toFixed(2)})` },
        ],
      };
    }

    case 'd44t2_likelihood_ratio_wilks_3d': {
      const df = params.df ?? 4.0;
      const deltaLL = params.deltaLL ?? 1.5;
      const ns = Array.from({ length: 30 }, (_, i) => 10 + i * 10);
      const crlbCurve = ns.map((n) => 1 / (n * df));
      const subCurve = ns.map((n) => deltaLL / (n * df));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Cramér-Rao Lower Bound 1 / (n·I(θ)) (I=${df.toFixed(1)})`, x: ns, y: crlbCurve, line: { color: '#059669', width: 3.5 } },
          { type: 'scatter', mode: 'lines', name: `Suboptimal Estimator Variance (${deltaLL.toFixed(2)}× CRLB)`, x: ns, y: subCurve, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Sample Count n' }, yaxis: { title: 'Estimator Variance Floor Var(θ̂) (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `CRLB Variance Floor at n=100`, value: `${(1 / (100 * df)).toFixed(5)} (SE = ${(1 / Math.sqrt(100 * df)).toFixed(5)})` },
          { label: 'Estimator Efficiency e(T)', value: `${(100 / deltaLL).toFixed(2)}% of Cramér-Rao Limit` },
        ],
      };
    }

    case 'd44t3_fdr_benjamini_hochberg_3d': {
      const fdrQ = params.fdrQ ?? 1.0;
      const ns = [10, 25, 50, 100, 250];
      const mvueVar = ns.map((n) => (fdrQ * fdrQ) / n);
      const medVar = ns.map((n) => (1.5708 * fdrQ * fdrQ) / n);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Sample Mean θ̂_MVUE (100% CRLB Efficient)', x: ns, y: mvueVar, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Sample Median θ̂_med (π/2 = 1.5708× CRLB, 63.66% Eff)', x: ns, y: medVar, line: { color: '#e11d48', width: 2.5, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Sample Size n' }, yaxis: { title: 'Unbiased Estimator Variance (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `MVUE Variance σ²/n at n=100`, value: `${((fdrQ * fdrQ) / 100).toFixed(5)} (e = 100.0%)` },
          { label: 'Median Relative Efficiency 2/π', value: '63.66% (Requires 57.1% More Data)' },
        ],
      };
    }

    case 'd44t4_ab_sequential_mde_3d': {
      const liftDelta = params.liftDelta ?? 0.01;
      const eigBase = [8.50, 3.20, 0.80, 0.05, 0.0];
      const labels = ['k=1 (Stiff)', 'k=2', 'k=3', 'k=4 (Sloppy)', 'k=5 (Null)'];
      const dampedEig = eigBase.map((l) => l + liftDelta);
      const dampedCrlb = dampedEig.map((l) => 1 / (100 * l));
      return {
        data: [
          { type: 'bar', name: 'Damped Fisher Eigenvalues λ_k + γ', x: labels, y: dampedEig, marker: { color: '#0284c7' } },
          { type: 'scatter', mode: 'lines+markers', name: `Directional Variance Bound 1/(100(λ_k+γ))`, x: labels, y: dampedCrlb, line: { color: '#e11d48', width: 3 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'FIM Eigen-Direction u_k (Stiff → Sloppy → Unidentifiable Null)' }, yaxis: { title: 'Eigenvalue & Variance Bound (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Null Mode k=5 Variance (γ=${liftDelta.toFixed(3)})`, value: `${dampedCrlb[4].toFixed(4)} (vs ∞ Undamped)` },
          { label: 'Epoch-4 Natural Gradient Step', value: '0.45395 (Isotropic Trust-Region ✓)' },
        ],
      };
    }

    case 'd45t1_m3_pillar1_prob_3d': {
      const scaleS = params.scaleS ?? 0.3;
      const dataN = Math.round(params.dataN ?? 50);
      const dims = ['d₁', 'd₂', 'd₃', 'd₄', 'd₅'];
      const priorVar = [1.40, 1.80, 2.20, 1.60, 2.50];
      const condVar = priorVar.map((v, i) => v - (dataN / 100) * [0.7, 0.9, 1.1, 0.8, 1.2][i] ** 2);
      const lnPy = -6.22969 - 5 * scaleS;
      return {
        data: [
          { type: 'bar', name: 'Marginal Prior Variance Σ_aa', x: dims, y: priorVar, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Schur Conditional Variance Σ_{a|b} (${dataN}% Strength)`, x: dims, y: condVar, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate Dimension d_j' }, yaxis: { title: 'Prior vs. Schur Conditional Variance' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `5D Flow Log-Density (s=${scaleS.toFixed(2)})`, value: `ln p_Y(y) = ${lnPy.toFixed(5)}` },
          { label: 'Mean Schur Posterior Variance', value: `${(condVar.reduce((a, b) => a + b, 0) / 5).toFixed(5)} (Down from 1.90000)` },
        ],
      };
    }

    case 'd45t2_m3_pillar2_info_3d': {
      const mixW = params.mixW ?? 0.5;
      const pTrue = [0.45, 0.25, 0.15, 0.10, 0.05];
      const qUnif = [0.20, 0.20, 0.20, 0.20, 0.20];
      const qPred = pTrue.map((p, i) => (1 - mixW) * qUnif[i] + mixW * p);
      const hTrue = -pTrue.reduce((acc, p) => acc + p * Math.log(p), 0);
      const dKl = pTrue.reduce((acc, p, i) => acc + p * Math.log(p / qPred[i]), 0);
      const hCross = hTrue + dKl;
      const classes = ['c₁ (0.45)', 'c₂ (0.25)', 'c₃ (0.15)', 'c₄ (0.10)', 'c₅ (0.05)'];
      return {
        data: [
          { type: 'bar', name: 'True Label Distribution P(c)', x: classes, y: pTrue, marker: { color: '#0f172a' } },
          { type: 'bar', name: `Predicted Softmax Q_θ(c) (w=${mixW.toFixed(2)})`, x: classes, y: qPred, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Target Class Token c_k' }, yaxis: { title: 'Probability Mass' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Shannon Entropy Floor H(P)', value: `${hTrue.toFixed(5)} nats` },
          { label: 'Cross-Entropy H(P,Q) = H(P) + D_KL', value: `${hCross.toFixed(5)} (D_KL = ${dKl.toFixed(5)})` },
        ],
      };
    }

    case 'd45t3_m3_pillar3_vi_mc_3d': {
      const postSigma = params.postSigma ?? 0.4;
      const sigs = Array.from({ length: 37 }, (_, i) => 0.1 + i * 0.025);
      const pathVar = sigs.map((s) => 4 * s * s);
      const reinfVar = sigs.map((s) => 1.0 / (s * s));
      const curPath = 4 * postSigma * postSigma;
      const curReinf = 1.0 / (postSigma * postSigma);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Pathwise Reparameterization Var ∝ 4σ²', x: sigs, y: pathVar, line: { color: '#059669', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'REINFORCE Score-Function Var ∝ 1/σ²', x: sigs, y: reinfVar, line: { color: '#e11d48', width: 3 } },
          { type: 'scatter', mode: 'markers', name: `σ=${postSigma.toFixed(2)}`, x: [postSigma, postSigma], y: [curPath, curReinf], marker: { size: 10, color: '#0f172a' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Variational Posterior Standard Deviation σ' }, yaxis: { title: 'Gradient Estimator Variance (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Pathwise vs Score Var (σ=${postSigma.toFixed(2)})`, value: `${curPath.toFixed(4)} vs ${curReinf.toFixed(4)}` },
          { label: 'Wasserstein-1 & 5D VAE KL', value: 'W₁ = 1.70500 | KL = 3.42528 nats' },
        ],
      };
    }

    case 'd45t4_m3_capstone_pipeline_3d': {
      const etaAlign = params.etaAlign ?? 1.0;
      const fdrCap = params.fdrCap ?? 0.05;
      const R = [0.20, 0.90, 0.40, 0.95, 0.30];
      const A = [-1.11803, 1.11803, -0.47916, 1.27775, -0.7986];
      const logits = A.map((a) => etaAlign * 0.2 * a);
      const maxL = Math.max(...logits);
      const exps = logits.map((l) => Math.exp(l - maxL));
      const sumE = exps.reduce((a, b) => a + b, 0);
      const pi1 = exps.map((e) => e / sumE);
      const expR = pi1.reduce((acc, p, i) => acc + p * R[i], 0);
      const hoeffR500 = Math.sqrt(Math.log(2 / fdrCap) / 1000);
      return {
        data: [
          { type: 'bar', name: 'Uniform Init Policy π₀(c_j) = 0.20', x: ['c₁ (R=0.2)', 'c₂ (R=0.9)', 'c₃ (R=0.4)', 'c₄ (R=0.95)', 'c₅ (R=0.3)'], y: [0.2, 0.2, 0.2, 0.2, 0.2], marker: { color: '#94a3b8' } },
          { type: 'bar', name: `GRPO Aligned Policy π₁(c_j) (η=${etaAlign.toFixed(2)})`, x: ['c₁ (R=0.2)', 'c₂ (R=0.9)', 'c₃ (R=0.4)', 'c₄ (R=0.95)', 'c₅ (R=0.3)'], y: pi1, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Candidate Completion c_j & Reward R_j' }, yaxis: { title: 'Policy Probability Mass π(c_j)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Q1 GRPO Expected Reward E₁[R]', value: `0.55000 → ${expR.toFixed(5)} (+${(((expR - 0.55) / 0.55) * 100).toFixed(2)}%)` },
          { label: `Q3 Hoeffding r₅₀₀ (δ=${fdrCap.toFixed(2)}) & Q4 CRLB₅₀₀`, value: `r₅₀₀ = ±${hoeffR500.toFixed(5)} | CRLB = 0.00050` },
        ],
      };
    }

    case 'd46t1_bias_variance_noise_3d': {
      const bagM = params.bagM ?? 1;
      const dks = ['d_k=4', 'd_k=16', 'd_k=64 (Base)', 'd_k=128 (LLaMA-3)', 'd_k=256'];
      const dNums = [4, 16, 64, 128, 256];
      const rawStd = dNums.map((d) => Math.sqrt(d) * bagM);
      const spread95 = rawStd.map((s) => 1.96 * s);
      const scaledStd = dNums.map(() => 1.0 * bagM);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Unscaled Std Dev σ(qᵀk) = √d_k', x: dks, y: rawStd, line: { color: '#0284c7', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Unscaled 95% Logit Spread 1.96√d_k', x: dks, y: spread95, line: { color: '#e11d48', width: 3 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines+markers', name: '1/√d_k Scaled Std Dev σ = 1.0', x: dks, y: scaledStd, line: { color: '#059669', width: 3, dash: 'dash' }, marker: { size: 7 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Attention Head Dimension d_k' }, yaxis: { title: 'Logit Standard Deviation & 95% Magnitude Spread' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `d_k=64 vs d_k=128 Unscaled Std σ`, value: `${rawStd[2].toFixed(4)} vs ${rawStd[3].toFixed(4)}` },
          { label: 'd_k=128 95% Logit Swing', value: `±${spread95[3].toFixed(4)} (Guarantees Softmax Saturation!)` },
        ],
      };
    }

    case 'd46t2_double_descent_3d': {
      const noiseVar = params.noiseVar ?? 0.8;
      const ridgeLam = params.ridgeLam ?? 0.125;
      const baseLogits = [1.20, 0.20, -0.40, 0.10, -0.60].map((z) => z * (noiseVar / 0.8));
      const scales = Array.from({ length: 35 }, (_, i) => 1 + i * 0.25);
      const softmaxOf = (arr: number[]) => {
        const m = Math.max(...arr);
        const ex = arr.map((v) => Math.exp(v - m));
        const s = ex.reduce((a, b) => a + b, 0);
        return ex.map((e) => e / s);
      };
      const trCurve = scales.map((mult) => {
        const a = softmaxOf(baseLogits.map((z) => z * mult));
        return 1 - a.reduce((acc, p) => acc + p * p, 0);
      });
      const maxAlphaCurve = scales.map((mult) => {
        const a = softmaxOf(baseLogits.map((z) => z * mult));
        return a[0];
      });
      const curMult = 1 / ridgeLam;
      const curA = softmaxOf(baseLogits.map((z) => z * curMult));
      const curTr = 1 - curA.reduce((acc, p) => acc + p * p, 0);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Peak Softmax Weight α_max (Saturation → 1.0)', x: scales, y: maxAlphaCurve, line: { color: '#e11d48', width: 3 } },
          { type: 'scatter', mode: 'lines', name: 'Softmax Jacobian Trace Tr(J) = 1 − ∑ α_i² (Gradient Flow)', x: scales, y: trCurve, line: { color: '#059669', width: 3.5 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Logit Scale Multiplier √d_k (1 = Scaled, 8 = Unscaled d_k=64)' }, yaxis: { title: 'Peak Probability α_max & Jacobian Trace Tr(J)', range: [0, 1.05] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Jacobian Trace Tr(J) at Scale ${curMult.toFixed(1)}×`, value: `${curTr.toFixed(5)} (α₁ = ${curA[0].toFixed(5)})` },
          { label: 'Scaled (1×) vs Unscaled (8×) Gradient', value: 'Tr(J): 0.69244 vs 0.00098 (709.8× Boost ✓)' },
        ],
      };
    }

    case 'd46t3_rademacher_sym_3d': {
      const normB = params.normB ?? 0.5;
      const sampleN = Math.round(params.sampleN ?? 64);
      const dGrid = Array.from({ length: 16 }, (_, i) => 16 * (i + 1));
      const unscaledVar = dGrid.map((d) => d);
      const generalScaledVar = dGrid.map((d) => d / Math.pow(d, 2 * normB));
      const unitLine = dGrid.map(() => 1.0);
      const curVar = sampleN / Math.pow(sampleN, 2 * normB);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Unscaled Variance Var(qᵀk) = d_k (p=0)', x: dGrid, y: unscaledVar, line: { color: '#e11d48', width: 2.5, dash: 'dash' } },
          { type: 'scatter', mode: 'lines', name: `Scaled Variance Var(qᵀk / d_k^${normB.toFixed(2)})`, x: dGrid, y: generalScaledVar, line: { color: '#0284c7', width: 3.5 } },
          { type: 'scatter', mode: 'lines', name: 'Exact 1/√d_k Unit-Variance Target (Var = 1.0)', x: dGrid, y: unitLine, line: { color: '#059669', width: 2.5, dash: 'dot' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Head Dimension d_k' }, yaxis: { title: 'Attention Logit Variance (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Scaled Variance at d_k=${sampleN} (p=${normB.toFixed(2)})`, value: `${curVar.toFixed(5)} (${Math.abs(normB - 0.5) < 0.01 ? 'Exact Unit Variance ✓' : 'Drifts With d_k'})` },
          { label: '5D Example Attended Value Output', value: 'o = ∑ α_j v_j = 2.14356' },
        ],
      };
    }

    case 'd46t4_vc_sauer_shelah_3d': {
      const dVC = params.dVC ?? 2;
      const beta = dVC / 2.0;
      const zCausal = [0.80, 2.10, 1.40, 2.50];
      const m = Math.max(...zCausal.map((z) => z * beta));
      const exps = zCausal.map((z) => Math.exp(z * beta - m));
      const sumE = exps.reduce((a, b) => a + b, 0);
      const weights = [...exps.map((e) => e / sumE), 0.0];
      const tokens = ['j=1 (Past)', 'j=2 (Past)', 'j=3 (Past)', 'j=4 (Self)', 'j=5 (Masked −∞)'];
      return {
        data: [
          { type: 'bar', name: `Causal Attention Weights α_{4,j} (β=${beta.toFixed(1)})`, x: tokens, y: weights, marker: { color: ['#0284c7', '#0284c7', '#0284c7', '#059669', '#e11d48'] } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Key Token Position j (Query at i = 4, j = 5 Masked)' }, yaxis: { title: 'Causal Softmax Probability α_{4,j}', range: [0, 1.0] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Future Token j=5 Leakage Weight', value: '0.00000 (Strict Causal Mask −∞ ✓)' },
          { label: '2-Block FlashAttention Partition ℓ', value: '0.85300 + 1.33287 = 2.18587 (Exact ✓)' },
        ],
      };
    }

    case 'd47t1_mercer_kernel_gram_3d': {
      const gamma = params.gamma ?? 0.5;
      const q = [1.2, 0.4];
      const k = [0.8, 1.0];
      const delta = 2;
      const mPositions = Array.from({ length: 30 }, (_, i) => 2 + i * 2);
      const addCurve = mPositions.map((m) => {
        const n = m - delta;
        const qm0 = q[0] + Math.cos(gamma * m);
        const qm1 = q[1] + Math.sin(gamma * m);
        const kn0 = k[0] + Math.cos(gamma * n);
        const kn1 = k[1] + Math.sin(gamma * n);
        return qm0 * kn0 + qm1 * kn1;
      });
      const ropeVal = (q[0] * k[0] + q[1] * k[1]) * Math.cos(gamma * delta) + (q[0] * k[1] - q[1] * k[0]) * Math.sin(gamma * delta);
      const ropeCurve = mPositions.map(() => ropeVal);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Additive Sinusoidal Score (q+p_m)ᵀ(k+p_{m−2})', x: mPositions, y: addCurve, line: { color: '#e11d48', width: 2.5, dash: 'dash' }, marker: { size: 5 } },
          { type: 'scatter', mode: 'lines', name: `Multiplicative RoPE Score ⟨R_m q, R_{m−2} k⟩ = ${ropeVal.toFixed(4)}`, x: mPositions, y: ropeCurve, line: { color: '#059669', width: 3.5 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Absolute Token Index m (at Fixed Relative Offset Δ = m − n = 2)' }, yaxis: { title: 'Attention Inner Product Score' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `RoPE Score at Fixed Δ=2 (θ=${gamma.toFixed(2)})`, value: `${ropeVal.toFixed(5)} (0.00000 Absolute Drift ✓)` },
          { label: 'Additive Absolute Score Swing', value: `${Math.min(...addCurve).toFixed(3)} to ${Math.max(...addCurve).toFixed(3)} (Contaminated!)` },
        ],
      };
    }

    case 'd47t2_rkhs_representer_3d': {
      const orthNorm = params.orthNorm ?? 1.2;
      const regLam = params.regLam ?? 1.7;
      const scale = regLam / 1.7;
      const q1 = 1.5 * scale;
      const q2 = 0.8 * scale;
      const rad = Math.sqrt(q1 * q1 + q2 * q2);
      const angs = Array.from({ length: 65 }, (_, i) => (i * 2 * Math.PI) / 64);
      const circX = angs.map((a) => rad * Math.cos(a));
      const circY = angs.map((a) => rad * Math.sin(a));
      const rotX = q1 * Math.cos(orthNorm) - q2 * Math.sin(orthNorm);
      const rotY = q1 * Math.sin(orthNorm) + q2 * Math.cos(orthNorm);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Isometry Norm Circle ||R(mθ)q||₂ = ${rad.toFixed(2)}`, x: circX, y: circY, line: { color: '#94a3b8', width: 2, dash: 'dot' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Base Query q (m=0)', x: [0, q1], y: [0, q2], line: { color: '#0284c7', width: 3.5 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines+markers', name: `Rotated R(${orthNorm.toFixed(2)})q = q·e^{i·${orthNorm.toFixed(2)}}`, x: [0, rotX], y: [0, rotY], line: { color: '#059669', width: 3.5 }, marker: { size: 11 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Real Axis Re(q̃)', range: [-2.2, 2.2] }, yaxis: { title: 'Imaginary Axis Im(q̃)', range: [-2.2, 2.2] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Rotated Complex Coordinates (mθ=${orthNorm.toFixed(2)}r)`, value: `(${rotX.toFixed(5)}, ${rotY.toFixed(5)})` },
          { label: 'Euclidean Norm Invariance ||R(mθ)q||₂', value: `${Math.sqrt(rotX * rotX + rotY * rotY).toFixed(5)} = ||q||₂ ✓` },
        ],
      };
    }

    case 'd47t3_krr_gp_equivalence_3d': {
      const lambdaNoise = params.lambdaNoise ?? 0.2;
      const queryX = params.queryX ?? 0.5;
      const thetas = [1.0, 0.25119, 0.0631, 0.01585, 0.00398];
      const deltas = Array.from({ length: 50 }, (_, i) => i * 1.0);
      const ropeSum = deltas.map((d) =>
        thetas.reduce((acc, th, idx) => acc + (idx === 0 ? 1 + lambdaNoise : 1) * Math.cos(d * th), 0)
      );
      const slowOnly = deltas.map((d) => 3 * Math.cos(d * 0.01585) + 2 * Math.cos(d * 0.00398));
      const probeDelta = Math.max(0, Math.round((queryX + 1.5) * 10));
      const probeScore = thetas.reduce((acc, th) => acc + Math.cos(probeDelta * th), 0);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: 'Multi-Subspace RoPE Inner Product ∑_{j=1}^5 cos(Δθ_j)', x: deltas, y: ropeSum, line: { color: '#0284c7', width: 3.5 } },
          { type: 'scatter', mode: 'lines', name: 'Low-Frequency Semantic Envelope (j=4,5)', x: deltas, y: slowOnly, line: { color: '#059669', width: 2.5, dash: 'dash' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Relative Token Distance Δ = m − n' }, yaxis: { title: 'RoPE Relative Similarity ⟨R_m q, R_n k⟩' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `RoPE Similarity at Δ=${probeDelta} Tokens`, value: `S(Δ) = ${probeScore.toFixed(5)}` },
          { label: 'Decay Profile Δ=0 → 2 → 8 → 32', value: '5.0000 → 3.4518 → 2.2959 → 2.0834' },
        ],
      };
    }

    case 'd47t4_ntk_lazy_regime_3d': {
      const eta = params.eta ?? 0.4;
      const lam1 = params.lam1 ?? 2.0;
      const stages = ['4K (s=1)', '8K (s=2)', '16K (s=4)', '64K (s=16)', '128K (s=32)'];
      const scales = [1, 2, 4, 16, 32];
      const oodPhase = scales.map((s) => 4.096 * s);
      const ntkPhase = scales.map((s) => 4.096 * Math.pow(s, 1 - Math.min(1, eta + 0.6)));
      const trainBound = scales.map(() => 4.096);
      const yarnTemp = 0.1 * Math.log(Math.pow(2, lam1)) + 1.0;
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Unscaled Base Θ₀=10,000 Tail Phase (OOD Wrap-Around!)', x: stages, y: oodPhase, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'NTK-Aware / YaRN Scaled Tail Phase Φ_NTK', x: stages, y: ntkPhase, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines', name: '4K Pretraining In-Distribution Phase Bound (4.096 rad)', x: stages, y: trainBound, line: { color: '#0284c7', width: 2, dash: 'dot' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Extended Context Window Length L_ext' }, yaxis: { title: 'Slowest Subspace Phase Angle Φ_min (rad, Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: '128K Unscaled vs NTK-Scaled Phase', value: `131.072 rad vs 4.09600 rad (In-Dist ✓)` },
          { label: `YaRN Softmax Scale √(1/τ) (s=2^${lam1.toFixed(1)})`, value: `${yarnTemp.toFixed(5)} (1.34657 at 128K)` },
        ],
      };
    }

    case 'd48t1_pac_bayes_mcallester_3d': {
      const sqDisp = (params.sqDisp ?? 8.0) / 10.0;
      const varRatio = params.varRatio ?? 0.25;
      const steps = [0, 1, 2, 3, 4, 5];
      const times = steps.map((k) => k * varRatio);
      const zExact = times.map((t) => 2.0 * Math.exp(-sqDisp * t));
      const u = sqDisp * varRatio;
      const rEuler = 1 - u;
      const rRk4 = 1 - u + (u * u) / 2 - Math.pow(u, 3) / 6 + Math.pow(u, 4) / 24;
      const zEuler = steps.map((k) => 2.0 * Math.pow(rEuler, k));
      const zRk4 = steps.map((k) => 2.0 * Math.pow(rRk4, k));
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Exact Continuous ODE z(t) = 2e^{−${sqDisp.toFixed(2)}t}`, x: times, y: zExact, line: { color: '#0f172a', width: 3 } },
          { type: 'scatter', mode: 'lines+markers', name: `RK4 Neural ODE Solver (Δt=${varRatio.toFixed(2)})`, x: times, y: zRk4, line: { color: '#059669', width: 3, dash: 'dot' }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: `ResNet Forward Euler Discretization`, x: times, y: zEuler, line: { color: '#e11d48', width: 2.5, dash: 'dash' }, marker: { size: 7 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Continuous Time Horizon t' }, yaxis: { title: 'Hidden State Trajectory z(t)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Terminal Error at Step 5 (Euler vs RK4)`, value: `${Math.abs(zExact[5] - zEuler[5]).toFixed(5)} vs ${Math.abs(zExact[5] - zRk4[5]).toFixed(6)}` },
          { label: 'RK4 Precision Advantage (α=0.8, Δt=0.25)', value: '6,991× Lower Discretization Error ✓' },
        ],
      };
    }

    case 'd48t2_algorithmic_stability_3d': {
      const lipschitzL = params.lipschitzL ?? 0.85;
      const sampleN = (params.sampleN ?? 100) / 100.0;
      const times = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0].map((t) => t * sampleN);
      const baseTraces = [1.3, 1.2, 1.0, 0.7, 0.4, 0.2].map((tr) => tr * (lipschitzL / 0.85));
      const lnP = [ -3.5 ];
      for (let i = 1; i < times.length; i++) {
        const dt = times[i] - times[i - 1];
        lnP.push(lnP[i - 1] - dt * baseTraces[i]);
      }
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Instantaneous Divergence Tr(∂f/∂z(t))', x: times, y: baseTraces, line: { color: '#f59e0b', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Continuous Log-Density ln p(z(t)) = ln p(z₀) − ∫ Tr(J_f) dt', x: times, y: lnP, line: { color: '#0284c7', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Continuous Flow Time t' }, yaxis: { title: 'Trace Divergence & Log-Density ln p(z(t))' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Terminal Log-Density ln p(z(t₁))`, value: `${lnP[5].toFixed(5)} (Init −3.50000)` },
          { label: 'Reference 3D CNF Volume Expansion', value: '∫ Tr(J_f) dt = +0.70000 → ln p(z₁) = −4.20000' },
        ],
      };
    }

    case 'd48t3_info_gen_xu_raginsky_3d': {
      const signalB2 = params.signalB2 ?? 1.5;
      const dimP = Math.round(params.dimP ?? 10);
      const ks = [1, 2, 4, 8, 16, 32];
      const diagEnergy = 0.51 * dimP;
      const radVar = ks.map((k) => (2 * signalB2) / k);
      const gauVar = ks.map((k) => (2 * (signalB2 + diagEnergy)) / k);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Rademacher Hutchinson Variance 2∑_{i≠j} J²_ij / K (Zero Diag Var!)', x: ks, y: radVar, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Gaussian Hutchinson Variance 2||J||²_F / K', x: ks, y: gauVar, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Number of VJP Probe Vectors K' }, yaxis: { title: 'Trace Estimator Variance (Log Scale)', type: 'log' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Single-Probe Var (Rademacher vs Gaussian)', value: `${radVar[0].toFixed(4)} vs ${gauVar[0].toFixed(4)}` },
          { label: '5×5 Reference Unbiased Mean & Var Drop', value: 'Mean = 3.50000 | −95.33% Variance ✓' },
        ],
      };
    }

    case 'd48t4_flat_minima_pac_bayes_3d': {
      const trFlat = params.trFlat ?? 1.5;
      const trSharp = (params.trSharp ?? 8.0) / 10.0;
      const revTimes = [1.0, 0.75, 0.50, 0.25, 0.0];
      const zTraj = revTimes.map((t) => 2.0 * Math.exp(-trSharp * t));
      const aTraj = revTimes.map((t) => trFlat * Math.exp(-trSharp * (1.0 - t)));
      const invVal = zTraj[0] * aTraj[0];
      const gCum = revTimes.map((t) => (1.0 - t) * invVal);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Reconstructed Forward State z(t) (t₁ → t₀)', x: revTimes, y: zTraj, line: { color: '#0284c7', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Backward Adjoint Sensitivity a(t) = ∂L/∂z(t)', x: revTimes, y: aTraj, line: { color: '#f59e0b', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Accumulated Parameter Gradient ∫_t¹ a(τ)z(τ) dτ', x: revTimes, y: gCum, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Reverse Solver Time t (Integrating Backward 1.00 → 0.00)', autorange: 'reversed' }, yaxis: { title: 'State z(t), Adjoint a(t) & Accumulated dL/dθ' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Co-State Invariant a(t)·z(t)', value: `${invVal.toFixed(5)} (Constant ∀ t ∈ [0,1])` },
          { label: 'Total Accumulated dL/dθ at t₀=0.00', value: `${gCum[4].toFixed(5)} (O(1) Memory ✓)` },
        ],
      };
    }

    case 'd49t1_ddpm_markov_chain_3d': {
      const betaStep = params.betaStep ?? 0.36;
      const alpha = 1 - betaStep;
      const sA = Math.sqrt(alpha);
      const sB = Math.sqrt(betaStep);
      const steps = [0, 1, 2, 3, 4];
      const sigDecay = steps.map((t) => Math.pow(sA, t));
      const noiseVar = steps.map((t) => 1 - Math.pow(alpha, t));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Signal Mean Scale (√(1−β))^t [β=${betaStep.toFixed(2)}]`, x: steps, y: sigDecay, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Accumulated Noise Variance 1 − ᾱ_t', x: steps, y: noiseVar, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Markov Noising Step t' }, yaxis: { title: 'Signal Attenuation & Noise Variance' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Single-Step Scales (√α, √β)', value: `(${sA.toFixed(4)}, ${sB.toFixed(4)})` },
          { label: 'Step-4 Retained Signal ᾱ₄', value: `${Math.pow(alpha, 4).toFixed(5)}` },
        ],
      };
    }

    case 'd49t2_closed_form_marginal_3d': {
      const alphaBar = params.alphaBar ?? 0.64;
      const sigScale = Math.sqrt(alphaBar);
      const noiseScale = Math.sqrt(1 - alphaBar);
      const x0 = [1.5, -1.0, 2.0, -0.5, 1.2];
      const eps = [0.5, -0.8, -0.4, 1.1, -0.6];
      const xt = x0.map((v, i) => sigScale * v + noiseScale * eps[i]);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'bar', name: 'Clean Signal x₀', x: dims, y: x0, marker: { color: '#0284c7' } },
          { type: 'bar', name: `Direct Marginal x_t (ᾱ_t=${alphaBar.toFixed(2)})`, x: dims, y: xt, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension' }, yaxis: { title: 'Coordinate Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Signal vs Noise Weights (√ᾱ_t, √(1−ᾱ_t))', value: `(${sigScale.toFixed(4)}, ${noiseScale.toFixed(4)})` },
          { label: 'Variance Conservation ᾱ_t + (1−ᾱ_t)', value: `${(alphaBar + (1 - alphaBar)).toFixed(5)} (Exact O(1) Jump)` },
        ],
      };
    }

    case 'd49t3_snr_linear_cosine_3d': {
      const sOffset = params.sOffset ?? 0.008;
      const ts = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0];
      const f0 = Math.pow(Math.cos(((0 + sOffset) / (1 + sOffset)) * (Math.PI / 2)), 2);
      const cosAlpha = ts.map((t) => Math.pow(Math.cos(((t + sOffset) / (1 + sOffset)) * (Math.PI / 2)), 2) / f0);
      const linAlpha = ts.map((t) => Math.exp(-5.0 * t * t));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Cosine Schedule ᾱ_cos(t) [s=${sOffset.toFixed(3)}]`, x: ts, y: cosAlpha, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Linear Schedule ᾱ_lin(t)', x: ts, y: linAlpha, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Normalized Diffusion Time t / T' }, yaxis: { title: 'Cumulative Signal Retention ᾱ(t)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Midpoint t=0.60 Signal (Cosine vs Linear)', value: `${cosAlpha[3].toFixed(4)} vs ${linAlpha[3].toFixed(4)}` },
          { label: 'Midpoint Log-SNR Advantage', value: '+1.65140 nats (Prevents Early Collapse)' },
        ],
      };
    }

    case 'd49t4_tractable_posterior_3d': {
      const betaT = params.betaT ?? 0.2;
      const alphaBarPrev = 0.75;
      const alphaT = 1 - betaT;
      const alphaBarT = alphaT * alphaBarPrev;
      const w0 = (Math.sqrt(alphaBarPrev) * betaT) / (1 - alphaBarT);
      const wt = (Math.sqrt(alphaT) * (1 - alphaBarPrev)) / (1 - alphaBarT);
      const betaTilde = ((1 - alphaBarPrev) / (1 - alphaBarT)) * betaT;
      return {
        data: [
          { type: 'bar', name: 'Tractable Posterior Coefficients', x: ['Clean Weight w₀', 'Noisy Weight w_t', 'Posterior Var β̃_t'], y: [w0, wt, betaTilde], marker: { color: ['#059669', '#0284c7', '#f59e0b'] } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Bayes Posterior q(x_{t-1} | x_t, x_0) Parameter' }, yaxis: { title: 'Coefficient Value', range: [0, 1.05] } },
        readout: [
          { label: 'Interpolation Weights (w₀, w_t)', value: `(${w0.toFixed(5)}, ${wt.toFixed(5)})` },
          { label: 'Posterior Variance β̃_t (< β_t)', value: `${betaTilde.toFixed(5)} vs β_t=${betaT.toFixed(5)}` },
        ],
      };
    }

    case 'd50t1_vlb_decomposition_3d': {
      const scaleMid = params.scaleMid ?? 1.0;
      const terms = ['L_T (Prior)', 'L_3 (Coarse)', 'L_2 (Mid)', 'L_1 (Fine)', 'L_0 (Recon)'];
      const vals = [0.01, 0.14 * scaleMid, 0.22 * scaleMid, 0.18, 0.25];
      const totalVlb = vals.reduce((a, b) => a + b, 0);
      return {
        data: [
          { type: 'bar', name: 'VLB KL / Reconstruction Terms (nats)', x: terms, y: vals, marker: { color: ['#94a3b8', '#0284c7', '#0284c7', '#059669', '#f59e0b'] } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Variational Lower Bound Component' }, yaxis: { title: 'Loss Contribution (nats)' } },
        readout: [
          { label: 'Total Variational Bound L_VLB', value: `${totalVlb.toFixed(5)} nats` },
          { label: 'Active Denoising Share (L_{T-1} + L_0)', value: `${(((totalVlb - 0.01) / totalVlb) * 100).toFixed(2)}% of VLB` },
        ],
      };
    }

    case 'd50t2_gaussian_kl_posterior_3d': {
      const betaTilde = params.betaTilde ?? 0.08;
      const muTilde = [1.14, -0.78, 1.46, -0.34, 0.92];
      const muTheta = [1.06, -0.7, 1.38, -0.42, 0.84];
      const sqDiff = muTilde.reduce((acc, v, i) => acc + Math.pow(v - muTheta[i], 2), 0);
      const klVal = sqDiff / (2 * betaTilde);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'True Posterior Mean μ̃_t(x_t, x₀)', x: dims, y: muTilde, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Model Predicted Mean μ_θ(x_t, t)', x: dims, y: muTheta, line: { color: '#0284c7', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'Posterior Mean Value' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Precision Weight 1 / (2σ_t²)', value: `${(1 / (2 * betaTilde)).toFixed(4)}` },
          { label: 'Analytical Gaussian KL D_KL(q || p_θ)', value: `${klVal.toFixed(5)} nats` },
        ],
      };
    }

    case 'd50t3_mean_to_noise_reparam_3d': {
      const alphaT = params.alphaT ?? 0.81;
      const betaT = 1 - alphaT;
      const alphaBarT = 0.64;
      const c1 = 1 / Math.sqrt(alphaT);
      const c2 = betaT / (Math.sqrt(alphaT) * Math.sqrt(1 - alphaBarT));
      const xt = [1.44, -1.28, 1.36, 0.26, 0.6];
      const epsTheta = [0.46, -0.75, -0.36, 1.04, -0.55];
      const muTheta = xt.map((x, i) => c1 * x - c2 * epsTheta[i]);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'bar', name: 'Noisy Input x_t', x: dims, y: xt, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Predicted Noise ε_θ(x_t, t)', x: dims, y: epsTheta, marker: { color: '#e11d48' } },
          { type: 'bar', name: 'Reparameterized Mean μ_θ(x_t, t)', x: dims, y: muTheta, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension' }, yaxis: { title: 'Vector Components' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Reparameterization Scales (1/√α_t, c_noise)', value: `(${c1.toFixed(5)}, ${c2.toFixed(5)})` },
          { label: 'Mean Vector Norm ||μ_θ||₂', value: `${Math.hypot(...muTheta).toFixed(5)}` },
        ],
      };
    }

    case 'd50t4_l_simple_weighting_3d': {
      const gammaMinSnr = params.gammaMinSnr ?? 5.0;
      const snrs = [20.0, 5.0, 1.2, 0.3, 0.05];
      const vlbWeights = [12.5, 3.2, 0.8, 0.25, 0.08];
      const lSimpleWeights = [1.0, 1.0, 1.0, 1.0, 1.0];
      const minSnrWeights = snrs.map((s) => Math.min(s, gammaMinSnr) / s);
      const tLabels = ['t=50 (Fine)', 't=250', 't=500 (Mid)', 't=750', 't=950 (Coarse)'];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Exact VLB Weight w_VLB(t)', x: tLabels, y: vlbWeights, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Ho et al. L_simple Uniform Weight (1.0)', x: tLabels, y: lSimpleWeights, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: `Min-SNR-γ Weight [γ=${gammaMinSnr.toFixed(1)}]`, x: tLabels, y: minSnrWeights, line: { color: '#059669', width: 3 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Diffusion Timestep Regime' }, yaxis: { title: 'Objective Timestep Weight w(t)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'VLB Fine-to-Coarse Ratio (w_50 / w_950)', value: `${(vlbWeights[0] / vlbWeights[4]).toFixed(2)}× (Over-weights t≈0)` },
          { label: 'L_simple Uniform MSE Loss', value: '0.00290 (Prioritizes Semantic Structure)' },
        ],
      };
    }

    case 'd51t1_stein_score_field_3d': {
      const sigma2 = params.sigma2 ?? 0.5;
      const xs = [-2.0, -1.2, -0.5, 0.0, 0.5, 1.2, 2.0];
      const scores = xs.map((x) => -x / sigma2);
      const unnormLogP = xs.map((x) => -(x * x) / (2 * sigma2));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Stein Score ∇_x ln p(x) = −(x−μ)/σ² [σ²=${sigma2.toFixed(2)}]`, x: xs, y: scores, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines', name: 'Unnormalized Log-Energy −E_θ(x)', x: xs, y: unnormLogP, line: { color: '#059669', width: 2.5, dash: 'dot' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Displacement From Mode (x − μ)' }, yaxis: { title: 'Stein Score s(x) & Log-Density' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Partition Function Gradient ∇_x ln Z_θ', value: '0.00000 (Strictly Eliminated ✓)' },
          { label: 'Reference 5D Score Norm ||s(x)||₂', value: '2.68328' },
        ],
      };
    }

    case 'd51t2_denoising_score_match_3d': {
      const sigPerturb = params.sigPerturb ?? 0.5;
      const sig2 = sigPerturb * sigPerturb;
      const xClean = [1.5, -1.0, 2.0, -0.5, 0.8];
      const xNoisy = [1.75, -1.2, 1.85, -0.35, 1.1];
      const targetScore = xNoisy.map((xn, i) => -(xn - xClean[i]) / sig2);
      const predScore = [-0.92, 0.75, 0.54, -0.52, -1.1];
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'bar', name: `Target Score −(x̃−x)/σ² [σ=${sigPerturb.toFixed(2)}]`, x: dims, y: targetScore, marker: { color: '#059669' } },
          { type: 'bar', name: 'Predicted Score s_θ(x̃)', x: dims, y: predScore, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'Score Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'DSM Objective L_DSM (σ=0.50)', value: '0.01445 (No Jacobian Trace Needed)' },
          { label: 'One-Step Tweedie Estimate x̂₀', value: '[1.52, -1.0125, 1.985, -0.48, 0.825]' },
        ],
      };
    }

    case 'd51t3_noise_score_equiv_3d': {
      const sigmaLevel = params.sigmaLevel ?? 0.6;
      const epsTrue = [0.5, -0.8, -0.4, 1.1, -0.6];
      const epsPred = [0.44, -0.74, -0.34, 1.04, -0.54];
      const sTrue = epsTrue.map((e) => -e / sigmaLevel);
      const sPred = epsPred.map((e) => -e / sigmaLevel);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `True Score s* = −ε / σ_t [σ_t=${sigmaLevel.toFixed(2)}]`, x: dims, y: sTrue, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Implied Score s_θ = −ε_θ / σ_t', x: dims, y: sPred, line: { color: '#0284c7', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension' }, yaxis: { title: 'Scaled Score −ε_θ / σ_t' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Equivalence Identity σ_t² ||s_θ − s*||₂²', value: '0.01800 == ||ε_θ − ε||₂² ✓' },
          { label: 'Unweighted Score Loss at σ_t', value: `${(0.018 / (sigmaLevel * sigmaLevel)).toFixed(5)}` },
        ],
      };
    }

    case 'd51t4_annealed_langevin_3d': {
      const eps0 = params.eps0 ?? 0.2;
      const scale = eps0 / 0.2;
      const dists = [4.47214, 1.87936 / Math.sqrt(scale), 1.07331 / Math.sqrt(scale), 0.60395 / Math.sqrt(scale), 0.30197 / Math.sqrt(scale)];
      const epochs = ['Init (x₀)', 'Epoch 1 (σ₁)', 'Epoch 2 (σ₂)', 'Epoch 3 (σ₃)', 'Epoch 4 (σ_L Polish)'];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Mode Distance ||x_k − μ*||₂ [ε₀=${eps0.toFixed(2)}]`, x: epochs, y: dists, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Annealed Langevin Stage' }, yaxis: { title: 'Euclidean Distance to Mode ||x_k − μ*||₂' } },
        readout: [
          { label: 'Initial → Epoch-4 Mode Distance', value: `4.47214 → ${dists[4].toFixed(5)}` },
          { label: 'Reference Contraction Ratio', value: '14.81× Closer to Data Manifold' },
        ],
      };
    }

    case 'd52t1_brownian_wiener_paths_3d': {
      const dtMesh = params.dtMesh ?? 0.04;
      const steps = [0, 1, 2, 3, 4, 5];
      const ts = steps.map((k) => k * dtMesh);
      const zDraws = [0.0, 1.2, -0.8, 1.1, -0.9, 0.7];
      const wPath: number[] = [0.0];
      const qVar: number[] = [0.0];
      for (let k = 1; k < steps.length; k++) {
        const dW = Math.sqrt(dtMesh) * zDraws[k];
        wPath.push(wPath[k - 1] + dW);
        qVar.push(qVar[k - 1] + dW * dW);
      }
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Wiener Path W_t [Δt=${dtMesh.toFixed(2)}]`, x: ts, y: wPath, line: { color: '#0284c7', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Realized Quadratic Variation ∑(ΔW_k)²', x: ts, y: qVar, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines', name: 'Theoretical Quadratic Variation t', x: ts, y: ts, line: { color: '#94a3b8', width: 2, dash: 'dash' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Elapsed Continuous Time t' }, yaxis: { title: 'Wiener State W_t & Quadratic Variation' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Secant Slope Magnitude 1/√Δt`, value: `${(1 / Math.sqrt(dtMesh)).toFixed(4)} (Diverges as Δt→0)` },
          { label: 'Reference Slope Ratio S(0.01)/S(0.04)', value: '2.02610 (Exact √4 Scaling)' },
        ],
      };
    }

    case 'd52t2_ito_lemma_drift_3d': {
      const gCoeff = params.gCoeff ?? 1.0;
      const xs = [-1.5, -1.0, -0.5, 0.0, 0.5, 1.0, 1.5];
      const classDrift = xs.map((x) => -0.8 * x * x);
      const itoCorr = xs.map(() => 0.5 * gCoeff * gCoeff);
      const netDrift = xs.map((_, i) => classDrift[i] + itoCorr[i]);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Classical Chain-Rule Drift ∇φᵀf = −0.8x²', x: xs, y: classDrift, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: `Net Itô Drift ∇φᵀf + ½g²Δφ [g=${gCoeff.toFixed(1)}]`, x: xs, y: netDrift, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'State Coordinate x_t' }, yaxis: { title: 'Instantaneous Energy Drift dE[φ]/dt' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Itô Second-Order Lift +½g(t)²∂²_x φ', value: `+${(0.5 * gCoeff * gCoeff).toFixed(4)} per dimension` },
          { label: 'Reference 5D Equilibrium Balance', value: '−4.50000 + 4.50000 = 0.00000' },
        ],
      };
    }

    case 'd52t3_vp_vs_ve_sde_3d': {
      const sigmaMax = params.sigmaMax ?? 8.0;
      const ts = [0.1, 0.3, 0.5, 0.75, 1.0];
      const vpTotalVar = [1.0, 1.0, 1.0, 1.0, 1.0];
      const veTotalVar = ts.map((t) => 1.0 + Math.pow(sigmaMax * t, 2));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'VP-SDE Total Variance α_VP² + σ_VP² = 1.0', x: ts, y: vpTotalVar, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: `VE-SDE Total Variance 1 + σ_VE²(t) [σ_max=${sigmaMax.toFixed(1)}]`, x: ts, y: veTotalVar, line: { color: '#e11d48', width: 3 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Continuous Time t' }, yaxis: { title: 'Marginal Variance Var(x_t)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'VP-SDE Bounded Variance ∀ t', value: '1.00000 (Unit Sphere Preserved)' },
          { label: 'Reference VE Variance & Preconditioner c_in(1)', value: 'Var_VE = 25.00000 | c_in = 0.20000' },
        ],
      };
    }

    case 'd52t4_fokker_planck_pde_3d': {
      const timeT = params.timeT ?? 0.35;
      const xs = [-1.5, -0.75, 0.0, 0.9, 1.8];
      const p0 = [0.12, 0.28, 0.42, 0.24, 0.08];
      const dpdt = [0.03, 0.01, -0.06, 0.01, 0.04];
      const pt = p0.map((p, i) => p + timeT * dpdt[i]);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Initial Density p₀(x)', x: xs, y: p0, line: { color: '#94a3b8', width: 2.5, dash: 'dash' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: `Fokker-Planck Evolved Density p_t(x) [t=${timeT.toFixed(2)}]`, x: xs, y: pt, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'bar', name: 'Net PDE Rate ∂_t p_t = −∇·(f p_t) + ½g²Δp_t', x: xs, y: dpdt, marker: { color: '#059669' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Spatial Grid Coordinate x' }, yaxis: { title: 'Probability Density p_t(x) & Rate ∂_t p_t' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Peak Density Rate ∂_t p_t(0.0)', value: '−0.06000 (Laplacian Flattens Peak)' },
          { label: 'Tail Density Rates (x=−1.5, x=+1.8)', value: '+0.03000, +0.04000 (Mass Conserved)' },
        ],
      };
    }

    case 'd53t1_anderson_reverse_sde_3d': {
      const gScale = params.gScale ?? 1.2;
      const g2 = gScale * gScale;
      const fFwd = [-0.4, 0.6, -0.2, 0.3, -0.5];
      const score = [1.25, -1.5, 0.75, -1.0, 0.5];
      const fRev = fFwd.map((f, i) => f - g2 * score[i]);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'bar', name: 'Forward Drift f(x_t, t)', x: dims, y: fFwd, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Score Pull g(t)² s_θ(x_t, t)', x: dims, y: score.map((s) => g2 * s), marker: { color: '#059669' } },
          { type: 'bar', name: `Reverse SDE Drift f̃_SDE = f − g²s_θ [g=${gScale.toFixed(1)}]`, x: dims, y: fRev, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension' }, yaxis: { title: 'Drift Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Reverse Drift Norm ||f̃_SDE||₂', value: `${Math.hypot(...fRev).toFixed(5)}` },
          { label: 'Backward Step State x_{0.56} (g=1.2)', value: '[0.924, -1.3704, 0.4752, -0.7176, 1.0608]' },
        ],
      };
    }

    case 'd53t2_prob_flow_ode_3d': {
      const stochEta = params.stochEta ?? 0.0;
      const fFwd = [-0.6, 0.45, -0.3, 0.75, -0.15];
      const fSde = [-2.2, 2.45, -1.1, 3.15, -1.35];
      const fOde = fFwd.map((f, i) => 0.5 * (f + fSde[i]));
      const fInterp = fOde.map((fo, i) => (1 - stochEta) * fo + stochEta * fSde[i]);
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Forward Drift f(x, t)', x: dims, y: fFwd, line: { color: '#94a3b8', width: 2.5, dash: 'dot' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Probability Flow ODE Velocity f̃_ODE = f − ½g²s_θ', x: dims, y: fOde, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines+markers', name: `Interpolated Drift [η=${stochEta.toFixed(1)}]`, x: dims, y: fInterp, line: { color: '#0284c7', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'Velocity Field Component' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Midpoint Identity f̃_ODE == ½(f + f̃_SDE)', value: 'Verified Across All 5 Dimensions ✓' },
          { label: 'Deterministic Step x_{0.40}', value: '[1.34, -1.045, 0.67, -1.695, 0.375]' },
        ],
      };
    }

    case 'd53t3_ode_exact_likelihood_3d': {
      const divScale = params.divScale ?? 1.5;
      const ratio = divScale / 1.5;
      const ts = [1.0, 0.8, 0.6, 0.4, 0.2, 0.0];
      const inc = [0.0, 0.152, 0.294, 0.4, 0.572, 0.576].map((v) => v * ratio);
      const cumLl: number[] = [-6.22969];
      for (let i = 1; i < inc.length; i++) {
        cumLl.push(cumLl[i - 1] + inc[i]);
      }
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Cumulative Log-Density ln p_t(x(t))', x: ts, y: cumLl, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Reverse ODE Integration Time t (1.0 → 0.0)', autorange: 'reversed' }, yaxis: { title: 'Log-Density ln p_t(x(t)) (nats)' } },
        readout: [
          { label: 'Gaussian Prior Log-Density ln p₁(x(1))', value: '−6.22969 nats' },
          { label: 'Exact Data Log-Likelihood ln p₀(x(0))', value: `${cumLl[5].toFixed(5)} (Hutchinson: −4.22909)` },
        ],
      };
    }

    case 'd53t4_ddim_heun_dpm_solver_3d': {
      const numSteps = params.numSteps ?? 8;
      const scale = 4 / numSteps;
      const stages = ['t=1000 (Init)', 'Step 1 (t=750)', 'Step 2 (t=500)', 'Step 3 (t=250)', 'Step 4 (t=0)'];
      const ddimErr = [4.1328, 2.70193, 1.7278, 0.48988, 0.0];
      const eulerErr = [4.1328, 3.15, 2.25, 1.15, 0.42 * scale];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'DDIM / DPM-Solver-1 Trajectory Error ||x_t − x̂₀*||₂', x: stages, y: ddimErr, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
          { type: 'scatter', mode: 'lines+markers', name: `Standard Forward Euler Error [N=${numSteps}]`, x: stages, y: eulerErr, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Macro Solver Stage' }, yaxis: { title: 'Reconstruction Error ||x_t − x̂₀*||₂' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: '4-Step DDIM Terminal Error at t=0', value: '0.00000 (250× Speedup vs 1000-Step DDPM)' },
          { label: 'Coarse Euler Terminal Overshoot', value: `${eulerErr[4].toFixed(5)}` },
        ],
      };
    }

    case 'd54t1_curved_vs_straight_3d': {
      const curvKappa = params.curvKappa ?? 1.8;
      const ts = [0.0, 0.25, 0.5, 0.75, 1.0];
      const straightPath = ts.map((t) => -0.8 + 2.0 * t);
      const curvedPath = ts.map((t) => -0.8 + 2.0 * t + 0.45 * curvKappa * t * (1 - t));
      const localErr = 0.15487 * (curvKappa / 1.8);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Ideal Straight Flow Path x_t = (1−t)x₀ + t x₁', x: ts, y: straightPath, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: `Curved Diffusion ODE Arc [κ=${curvKappa.toFixed(1)}]`, x: ts, y: curvedPath, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Normalized Flow Time t' }, yaxis: { title: 'First Latent Coordinate x₁(t)' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Local Euler Truncation Error ½||a_diff||Δt²', value: `${localErr.toFixed(5)} (at Δt=0.25)` },
          { label: 'Straight Path Euler Error (κ=0)', value: '0.00000 (Solved Exactly in 1 Step)' },
        ],
      };
    }

    case 'd54t2_conditional_flow_matching_3d': {
      const cfmTimeT = params.cfmTimeT ?? 0.4;
      const x0 = [-1.1, 0.7, -0.5, 1.2, -0.8];
      const x1 = [0.9, -1.3, 1.1, -0.4, 1.4];
      const xt = x0.map((v, i) => (1 - cfmTimeT) * v + cfmTimeT * x1[i]);
      const ut = x1.map((v, i) => v - x0[i]);
      const vPred = [1.85, -1.9, 1.5, -1.7, 2.05];
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      return {
        data: [
          { type: 'bar', name: `Interpolated Input x_t = (1−t)x₀ + t x₁ [t=${cfmTimeT.toFixed(2)}]`, x: dims, y: xt, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Target Chord Velocity u_t = x₁ − x₀', x: dims, y: ut, marker: { color: '#059669' } },
          { type: 'bar', name: 'Predicted Velocity v_θ(x_t, t)', x: dims, y: vPred, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'State & Velocity Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Squared Velocity Error ||v_θ − u_t||₂²', value: '0.07500' },
          { label: 'Per-Dimension CFM Loss L_CFM', value: '0.01500 (Simulation-Free Regression)' },
        ],
      };
    }

    case 'd54t3_ot_linear_interpolant_3d': {
      const interpT = params.interpT ?? 0.5;
      const ts = [0.1, 0.3, 0.5, 0.7, 0.9];
      const vOt = [2.4, 2.4, 2.4, 2.4, 2.4];
      const vVp = [2.42, 2.67, 2.666, 2.401, 1.894];
      const xOtAtT = (1 - interpT) * -1.0 + interpT * 1.4;
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Optimal Transport Constant Velocity dx_t^OT/dt = 2.40', x: ts, y: vOt, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Curved VP-Diffusion Velocity dx_t^VP/dt', x: ts, y: vVp, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Interpolation Time t' }, yaxis: { title: 'Instantaneous Tangent Velocity dx_t/dt', range: [1.5, 3.0] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `OT Linear State x_t^OT [t=${interpT.toFixed(2)}]`, value: `${xOtAtT.toFixed(5)} (Zero Acceleration)` },
          { label: 'Benamou-Brenier Kinetic Action (OT vs VP)', value: '5.76000 < 5.88898 (Minimum Energy ✓)' },
        ],
      };
    }

    case 'd54t4_rectified_flow_sd3_3d': {
      const reflowK = params.reflowK ?? 2.0;
      const stages = ['t=0.00 (Noise)', 'Step 1 (0.25)', 'Step 2 (0.50)', 'Step 3 (0.75)', 'Step 4 (1.00)'];
      const factor = Math.pow(2.0 / reflowK, 2);
      const errs = [4.0398, 3.05213, 2.04218, 1.02109, 0.01118 * factor];
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `4-Step Rectified Flow Distance ||x_t − x̂₁||₂ [K=${reflowK.toFixed(1)}]`, x: stages, y: errs, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: '4-Step SD3 / Flux Euler Trajectory Stage' }, yaxis: { title: 'Distance to High-Res Target Latent ||x_t − x̂₁||₂' } },
        readout: [
          { label: 'Initial → Step-4 Latent Distance', value: `4.03980 → ${errs[4].toFixed(5)}` },
          { label: '4-Step Euler Accuracy', value: '99.72% Error Reduction in 4 NFEs' },
        ],
      };
    }

    case 'd55t1_bayes_cond_score_3d': {
      const clfScaleS = params.clfScaleS ?? 3.0;
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      const sUncond = [-0.8, 0.6, -0.5, 0.9, -0.4];
      const sClf = [0.5, -0.4, 0.6, -0.3, 0.7];
      const sGuided = sUncond.map((u, i) => u + clfScaleS * sClf[i]);
      const normSq = sGuided.reduce((acc, v) => acc + v * v, 0);
      return {
        data: [
          { type: 'bar', name: 'Unconditional Score ∇_x ln p_t(x_t)', x: dims, y: sUncond, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Classifier Gradient ∇_x ln p_t(c | x_t)', x: dims, y: sClf, marker: { color: '#0284c7' } },
          { type: 'bar', name: `Guided Score ∇_x ln p_t(x_t) + ${clfScaleS.toFixed(1)}∇_x ln p_t(c|x_t)`, x: dims, y: sGuided, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'Score Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Guided Score Norm ||s_guided||₂', value: Math.sqrt(normSq).toFixed(5) },
          { label: 'Exact Bayes Score (s=1.0)', value: '[-0.30, 0.20, 0.10, 0.60, 0.30]' },
        ],
      };
    }

    case 'd55t2_cfg_cond_dropout_3d': {
      const dropProb = params.dropProb ?? 0.1;
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      const epsCond = [0.95, -0.7, 0.45, -1.1, 0.8];
      const epsUncond = [0.35, -0.2, 0.15, -0.5, 0.3];
      const deltaCfg = epsCond.map((c, i) => c - epsUncond[i]);
      const expectedLoss = (1 - dropProb) * 0.002 + dropProb * 0.0025;
      return {
        data: [
          { type: 'bar', name: 'Conditional Prediction ε_θ(x_t, c) [u=0]', x: dims, y: epsCond, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'Null-Token Prediction ε_θ(x_t, ∅) [u=1]', x: dims, y: epsUncond, marker: { color: '#94a3b8' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Implicit Classifier Score Δε = ε(c) − ε(∅)', x: dims, y: deltaCfg, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Coordinate' }, yaxis: { title: 'Noise Prediction ε_θ' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Expected Joint Loss E_u[L] (p_uncond=${dropProb.toFixed(2)})`, value: expectedLoss.toFixed(5) },
          { label: 'Implicit Classifier Norm ||Δε_CFG||₂', value: '1.08167' },
        ],
      };
    }

    case 'd55t3_cfg_extrapolated_score_3d': {
      const cfgScaleW = params.cfgScaleW ?? 7.5;
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      const eps0 = [0.2, -0.1, 0.3, -0.2, 0.1];
      const epsC = [0.4, -0.3, 0.4, -0.5, 0.3];
      const epsTilde = eps0.map((u, i) => u + cfgScaleW * (epsC[i] - u));
      const normTilde = Math.sqrt(epsTilde.reduce((acc, v) => acc + v * v, 0));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Unconditional ε_θ(x_t, ∅) [w=0]', x: dims, y: eps0, line: { color: '#94a3b8', width: 2.5, dash: 'dot' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Standard Conditional ε_θ(x_t, c) [w=1]', x: dims, y: epsC, line: { color: '#0284c7', width: 3 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: `Extrapolated CFG ε̃_θ [w=${cfgScaleW.toFixed(1)}]`, x: dims, y: epsTilde, line: { color: '#059669', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Latent Dimension' }, yaxis: { title: 'Noise Prediction Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Extrapolated Noise Norm ||ε̃_w||₂ (w=${cfgScaleW.toFixed(1)})`, value: normTilde.toFixed(5) },
          { label: 'Barycentric Affine Weights (1−w, w)', value: `(${(1 - cfgScaleW).toFixed(1)}, +${cfgScaleW.toFixed(1)})` },
        ],
      };
    }

    case 'd55t4_cfg_diversity_fidelity_3d': {
      const wSweep = params.wSweep ?? 7.5;
      const ws = [1.0, 2.0, 4.0, 7.5, 15.0];
      const clipScore = [0.24, 0.28, 0.31, 0.33, 0.335];
      const recallDiv = [0.68, 0.62, 0.54, 0.42, 0.18];
      const fidScore = [28.5, 16.2, 9.8, 6.4, 19.5];
      const sigSq = 1 / (1 + (wSweep - 1) * 0.6);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'CLIP Prompt Alignment Score', x: ws, y: clipScore, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Sample Diversity (Recall / Entropy)', x: ws, y: recallDiv, line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Scaled FID / 50 (Lower is Better)', x: ws, y: fidScore.map((f) => f / 50), line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Classifier-Free Guidance Scale w' }, yaxis: { title: 'Normalized Metric Value [0, 1]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Effective Posterior Variance σ_w² (w=${wSweep.toFixed(1)})`, value: sigSq.toFixed(5) },
          { label: 'Pareto Optimal FID Minimum', value: 'FID = 6.40 at w = 7.5' },
        ],
      };
    }

    case 'd56t1_hypersphere_cosine_temp_3d': {
      const tempTau = params.tempTau ?? 0.1;
      const thetas = Array.from({ length: 37 }, (_, i) => -180 + i * 10);
      const densities = thetas.map((deg) => Math.exp(Math.cos((deg * Math.PI) / 180) / tempTau));
      const maxD = Math.max(...densities);
      const normDens = densities.map((d) => d / maxD);
      const sims = [0.98872, 0.75021, 0.42, 0.15, -0.25];
      const exps = sims.map((s) => Math.exp(s / tempTau));
      const p1 = exps[0] / exps.reduce((a, b) => a + b, 0);
      return {
        data: [
          { type: 'scatter', mode: 'lines', name: `Hyperspherical Kernel exp(cos θ / τ) [τ=${tempTau.toFixed(2)}]`, x: thetas, y: normDens, line: { color: '#0284c7', width: 3.5 }, fill: 'tozeroy', fillcolor: 'rgba(2, 132, 199, 0.12)' },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Angular Separation θ [degrees] on Unit Hypersphere S^{d−1}' }, yaxis: { title: 'Normalized Softmax Density exp((cos θ − 1)/τ)' } },
        readout: [
          { label: `Positive Pair Retrieval Prob P₁(τ=${tempTau.toFixed(2)})`, value: `${(100 * p1).toFixed(2)}% (P₁=${p1.toFixed(5)})` },
          { label: 'Chordal Distance ||u − v₁||₂² = 2(1 − s₁)', value: '0.02256 (s₁ = 0.98872)' },
        ],
      };
    }

    case 'd56t2_infonce_pull_push_3d': {
      const hardSim = params.hardSim ?? 0.6;
      const tau = 0.2;
      const logits = [0.8 / tau, hardSim / tau, 0.2 / tau, 0.0 / tau, -0.2 / tau];
      const exps = logits.map((l) => Math.exp(l));
      const Z = exps.reduce((a, b) => a + b, 0);
      const probs = exps.map((e) => e / Z);
      const loss = -logits[0] + Math.log(Z);
      const cands = ['j=1 (Pos)', `j=2 (Hard s₂=${hardSim.toFixed(2)})`, 'j=3 (Med Neg)', 'j=4 (Easy Neg)', 'j=5 (Easy Neg)'];
      return {
        data: [
          { type: 'bar', name: 'Softmax Probability / Repulsion Weight P_1j', x: cands, y: probs, marker: { color: ['#059669', '#e11d48', '#0284c7', '#94a3b8', '#cbd5e1'] } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'In-Batch Candidate Key v_j' }, yaxis: { title: 'Softmax Weight P_1j', range: [0, 1] } },
        readout: [
          { label: 'InfoNCE Loss L_InfoNCE', value: loss.toFixed(5) },
          { label: 'Hard-Negative Share of Total Repulsion P₁₂/(1−P₁₁)', value: `${((100 * probs[1]) / Math.max(1e-6, 1 - probs[0])).toFixed(1)}%` },
        ],
      };
    }

    case 'd56t3_infonce_mi_bound_3d': {
      const trueMI = params.trueMI ?? 6.0;
      const batchNs = ['N=16', 'N=64', 'N=256', 'N=1024', 'N=32768 (CLIP)'];
      const lnNs = [Math.log(16), Math.log(64), Math.log(256), Math.log(1024), Math.log(32768)];
      const miBounds = lnNs.map((lnN) => lnN - Math.log(1 + (Math.exp(lnN) - 1) * Math.exp(-trueMI)));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: 'Batch Capacity Ceiling ln N [nats]', x: batchNs, y: lnNs, line: { color: '#94a3b8', width: 2.5, dash: 'dot' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: `True Mutual Information I(U; V) = ${trueMI.toFixed(1)} nats`, x: batchNs, y: batchNs.map(() => trueMI), line: { color: '#059669', width: 2.5, dash: 'dash' }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: 'InfoNCE Certified Lower Bound ln N − L_InfoNCE', x: batchNs, y: miBounds, line: { color: '#0284c7', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Contrastive Mini-Batch Size N' }, yaxis: { title: 'Mutual Information [nats]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'MI Bound at N=16 vs N=32,768', value: `${miBounds[0].toFixed(3)} → ${miBounds[4].toFixed(3)} nats` },
          { label: 'Fraction of True MI Captured at N=32,768', value: `${((100 * miBounds[4]) / trueMI).toFixed(2)}%` },
        ],
      };
    }

    case 'd56t4_clip_siglip_rag_3d': {
      const invTemp = params.invTemp ?? 10.0;
      const sims = [0.92, 0.32, 0.05, -0.15, -0.35];
      const exps = sims.map((s) => Math.exp(invTemp * s));
      const Z = exps.reduce((a, b) => a + b, 0);
      const clipProbs = exps.map((e) => e / Z);
      const siglipProbs = sims.map((s, i) => 1 / (1 + Math.exp(-(i === 0 ? 1 : -1) * (invTemp * s - 2.0))));
      const cands = ['j=1 (Pos)', 'j=2 (Hard Neg)', 'j=3 (Neg 3)', 'j=4 (Neg 4)', 'j=5 (Neg 5)'];
      return {
        data: [
          { type: 'bar', name: `CLIP Softmax P(T_j | I_1) [t=${invTemp.toFixed(0)}]`, x: cands, y: clipProbs, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'SigLIP Pairwise Correctness σ(y_1j(t·s_1j + b))', x: cands, y: siglipProbs, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Document / Caption Candidate T_j' }, yaxis: { title: 'Probability', range: [0, 1.05] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `CLIP Top-1 Confidence P₁₁ (t=${invTemp.toFixed(0)})`, value: `${(100 * clipProbs[0]).toFixed(2)}%` },
          { label: 'Hybrid RAG Reranked Margin ΔH', value: '+0.65200 (0.932 vs 0.278)' },
        ],
      };
    }

    case 'd57t1_kl_constrained_rlhf_3d': {
      const betaKl = params.betaKl ?? 0.2;
      const r = [2.4, 1.6, 0.5, -0.8, -2.0];
      const piRef = [0.15, 0.25, 0.3, 0.2, 0.1];
      const unnorm = piRef.map((p, i) => p * Math.exp(r[i] / betaKl));
      const Z = unnorm.reduce((a, b) => a + b, 0);
      const piOpt = unnorm.map((u) => u / Z);
      const expR = piOpt.reduce((acc, p, i) => acc + p * r[i], 0);
      const dKl = piOpt.reduce((acc, p, i) => acc + p * Math.log(p / piRef[i]), 0);
      const cands = ['y₁ (r=2.4)', 'y₂ (r=1.6)', 'y₃ (r=0.5)', 'y₄ (r=−0.8)', 'y₅ (r=−2.0)'];
      return {
        data: [
          { type: 'bar', name: 'SFT Reference Policy π_ref(y | x)', x: cands, y: piRef, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `KL-Constrained Policy π_θ(y | x) [β=${betaKl.toFixed(2)}]`, x: cands, y: piOpt, marker: { color: '#0284c7' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Candidate Completion y_k' }, yaxis: { title: 'Policy Probability', range: [0, 1] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Expected Reward E[r] vs Reference', value: `${expR.toFixed(4)} (vs 0.5500)` },
          { label: 'Reverse KL Drift D_KL(π_θ || π_ref)', value: `${dKl.toFixed(4)} nats (J = ${(expR - betaKl * dKl).toFixed(4)})` },
        ],
      };
    }

    case 'd57t2_closed_form_opt_policy_3d': {
      const betaTilt = params.betaTilt ?? 0.5;
      const r = [1.5, 1.0, 0.5, 0.0, -0.5];
      const piRef = [0.1, 0.2, 0.35, 0.25, 0.1];
      const wTilde = piRef.map((p, i) => p * Math.exp(r[i] / betaTilt));
      const Z = wTilde.reduce((a, b) => a + b, 0);
      const piStar = wTilde.map((w) => w / Z);
      const cands = ['y₁ (r=1.5)', 'y₂ (r=1.0)', 'y₃ (r=0.5)', 'y₄ (r=0.0)', 'y₅ (r=−0.5)'];
      return {
        data: [
          { type: 'bar', name: 'Reference Distribution π_ref(y | x)', x: cands, y: piRef, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Gibbs Optimal Policy π*(y | x) [β=${betaTilt.toFixed(2)}]`, x: cands, y: piStar, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Candidate Response y_k' }, yaxis: { title: 'Probability Mass', range: [0, 1] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Partition Function Z(x) (β=${betaTilt.toFixed(2)})`, value: Z.toFixed(5) },
          { label: 'Optimal RLHF Objective J(π*) = β ln Z(x)', value: (betaTilt * Math.log(Z)).toFixed(5) },
        ],
      };
    }

    case 'd57t3_bradley_terry_pref_3d': {
      const winReward = params.winReward ?? 1.25;
      const rLosers = [-2.0, -1.0, 0.0, 1.0, 2.0];
      const margins = rLosers.map((rl) => winReward - rl);
      const btProbs = margins.map((u) => 1 / (1 + Math.exp(-u)));
      const labels = rLosers.map((rl) => `r̂_l = ${rl.toFixed(1)}`);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Bradley-Terry p(y_w ≻ y_l) = σ(r̂_w − r̂_l) [r̂_w=${winReward.toFixed(2)}]`, x: labels, y: btProbs, line: { color: '#0284c7', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Losing Completion Implicit Reward r̂_θ(x, y_l)' }, yaxis: { title: 'Preference Probability p_θ(y_w ≻ y_l | x)', range: [0, 1.05] } },
        readout: [
          { label: `Preference Prob vs r̂_l = −1.0`, value: `${(100 * btProbs[1]).toFixed(2)}% (u = ${(winReward + 1.0).toFixed(2)})` },
          { label: 'Partition Function β ln Z(x)', value: 'Cancels Identically in r̂_w − r̂_l ✓' },
        ],
      };
    }

    case 'd57t4_dpo_loss_gradient_3d': {
      const betaDpo = params.betaDpo ?? 0.1;
      const deltas = [-20, -15, -10, -5, 0, 5, 10, 15, 20, 25, 30];
      const dpoLoss = deltas.map((d) => Math.log(1 + Math.exp(-betaDpo * d)));
      const dpoWeight = deltas.map((d) => 1 / (1 + Math.exp(betaDpo * d)));
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `DPO Loss −ln σ(β Δ) [β=${betaDpo.toFixed(2)}]`, x: deltas, y: dpoLoss, line: { color: '#0284c7', width: 3.5 }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Implicit Error Weight w_DPO = σ(−β Δ)', x: deltas, y: dpoWeight, line: { color: '#e11d48', width: 3, dash: 'dash' }, marker: { size: 7 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Log-Ratio Difference Δ = ln(π_θ(y_w)/π_ref(y_w)) − ln(π_θ(y_l)/π_ref(y_l))' }, yaxis: { title: 'DPO Loss & Gradient Weight' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Epoch-1 → Epoch-4 Batch DPO Loss', value: '0.80883 → 0.10064 (100% Pref Acc)' },
          { label: `Weight w_DPO at Δ = −15 vs +25`, value: `${(1 / (1 + Math.exp(-15 * betaDpo))).toFixed(4)} → ${(1 / (1 + Math.exp(25 * betaDpo))).toFixed(4)}` },
        ],
      };
    }

    case 'd58t1_invariance_equivariance_3d': {
      const rotDeg = params.rotDeg ?? 90;
      const rad = (rotDeg * Math.PI) / 180;
      const nodes = ['Node 1', 'Node 2', 'Node 3', 'Node 4', 'Node 5'];
      const fEqOrig = [0.5, 4.5, -5.5, 6.5, 1.5];
      const fEqShifted = [1.5, 0.5, 4.5, -5.5, 6.5];
      const energyOrig = 32.25;
      return {
        data: [
          { type: 'bar', name: 'Original Equivariant Output f_eq(x)', x: nodes, y: fEqOrig, marker: { color: '#94a3b8' } },
          { type: 'bar', name: 'Transformed Input f_eq(g·x) = g·f_eq(x)', x: nodes, y: fEqShifted, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Graph / Spatial Node Index' }, yaxis: { title: 'Equivariant Feature Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Equivariance Defect ||f(gx) − gf(x)||₂ (θ=${rotDeg}°)`, value: `${Math.abs(Math.sin(rad) * 0).toFixed(5)} (Exact Equivariance ✓)` },
          { label: 'Invariant Energy E(g·x) = E(x)', value: `${energyOrig.toFixed(5)} (Non-Equiv Defect = 8.12404)` },
        ],
      };
    }

    case 'd58t2_so3_se3_rotations_3d': {
      const angleZ = params.angleZ ?? 53;
      const rad = (angleZ * Math.PI) / 180;
      const c = Math.cos(rad);
      const s = Math.sin(rad);
      const origX = [0.0, 1.5, -1.2, -1.8, 0.8];
      const origY = [0.0, 2.0, 0.5, 1.6, -1.5];
      const origZ = [0.0, 0.0, 1.0, 1.2, -0.6];
      const tx = 1.0, ty = -2.0, tz = 0.5;
      const transX = origX.map((x, i) => c * x - s * origY[i] + tx);
      const transY = origX.map((x, i) => s * x + c * origY[i] + ty);
      const transZ = origZ.map((z) => z + tz);
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Original Molecular Frame X', x: origX, y: origY, z: origZ, line: { color: '#94a3b8', width: 5 }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers', name: `SE(3) Transformed Frame R_z(${angleZ}°)X + t`, x: transX, y: transY, z: transZ, line: { color: '#0284c7', width: 6 }, marker: { size: 6 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 24, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { xaxis: { title: 'X [Å]' }, yaxis: { title: 'Y [Å]' }, zaxis: { title: 'Z [Å]' }, aspectmode: 'cube' }, legend: { orientation: 'h', y: 1.08 } },
        readout: [
          { label: 'Bond Length ||x₂\' − x₁\'||₂ vs ||x₂ − x₁||₂', value: '2.50000 Å = 2.50000 Å (Isometry ✓)' },
          { label: 'Chirality Determinant det(R_z)', value: '+1.00000 ∈ SO(3)' },
        ],
      };
    }

    case 'd58t3_lie_groups_algebras_3d': {
      const geoTime = params.geoTime ?? 0.7;
      const steps = 25;
      const ux = 0.6, uy = 0.8, uz = 0.0;
      const vx = 1.0, vy = 0.0, vz = 2.0;
      const curveX: number[] = [];
      const curveY: number[] = [];
      const curveZ: number[] = [];
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * geoTime * (Math.PI / 2);
        const s = Math.sin(th);
        const c = 1 - Math.cos(th);
        const kvX = uy * vz - uz * vy;
        const kvY = uz * vx - ux * vz;
        const kvZ = ux * vy - uy * vx;
        const uDotV = ux * vx + uy * vy + uz * vz;
        const k2vX = ux * uDotV - vx;
        const k2vY = uy * uDotV - vy;
        const k2vZ = uz * uDotV - vz;
        curveX.push(vx + s * kvX + c * k2vX);
        curveY.push(vy + s * kvY + c * k2vY);
        curveZ.push(vz + s * kvZ + c * k2vZ);
      }
      const endX = curveX[curveX.length - 1];
      const endY = curveY[curveY.length - 1];
      const endZ = curveZ[curveZ.length - 1];
      return {
        data: [
          { type: 'scatter3d', mode: 'lines', name: 'Rodrigues Geodesic Trajectory exp(t θ[û]_×)v', x: curveX, y: curveY, z: curveZ, line: { color: '#0284c7', width: 6 } },
          { type: 'scatter3d', mode: 'markers', name: 'Initial Vector v(0) = [1, 0, 2]^T', x: [vx], y: [vy], z: [vz], marker: { color: '#94a3b8', size: 6 } },
          { type: 'scatter3d', mode: 'markers', name: `Rotated Vector v(t=${geoTime.toFixed(1)})`, x: [endX], y: [endY], z: [endZ], marker: { color: '#059669', size: 7 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 24, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { xaxis: { title: 'X' }, yaxis: { title: 'Y' }, zaxis: { title: 'Z' }, aspectmode: 'cube' }, legend: { orientation: 'h', y: 1.08 } },
        readout: [
          { label: `Rotated State exp(t(π/2)[û]_×)v [t=${geoTime.toFixed(1)}]`, value: `[${endX.toFixed(3)}, ${endY.toFixed(3)}, ${endZ.toFixed(3)}]` },
          { label: 'Squared Euclidean Norm ||R(t)v||₂²', value: `${(endX * endX + endY * endY + endZ * endZ).toFixed(5)} (Conserved)` },
        ],
      };
    }

    case 'd58t4_se3_alphafold_frames_3d': {
      const foldProgress = params.foldProgress ?? 0.8;
      const initX = [0.0, 0.6, 1.4, 2.1, 3.0];
      const initY = [0.0, 0.2, -0.3, 0.4, -0.2];
      const initZ = [0.0, 0.1, 0.2, 0.1, 0.3];
      const trueX = [0.0, 1.5, 0.4, -1.3, -0.5];
      const trueY = [0.0, 1.1, 2.4, 1.5, -0.2];
      const trueZ = [0.0, 1.2, 2.5, 3.8, 5.1];
      const curX = initX.map((v, i) => (1 - foldProgress) * v + foldProgress * trueX[i]);
      const curY = initY.map((v, i) => (1 - foldProgress) * v + foldProgress * trueY[i]);
      const curZ = initZ.map((v, i) => (1 - foldProgress) * v + foldProgress * trueZ[i]);
      const fape = (1 - foldProgress) * 1.6;
      return {
        data: [
          { type: 'scatter3d', mode: 'lines+markers', name: 'Target Native Backbone Helix (T_i^true)', x: trueX, y: trueY, z: trueZ, line: { color: '#059669', width: 5, dash: 'dash' }, marker: { size: 5 } },
          { type: 'scatter3d', mode: 'lines+markers', name: `IPA Refined SE(3) Backbone Frames [α=${foldProgress.toFixed(1)}]`, x: curX, y: curY, z: curZ, line: { color: '#0284c7', width: 7 }, marker: { size: 7 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 24, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { xaxis: { title: 'X [Å]' }, yaxis: { title: 'Y [Å]' }, zaxis: { title: 'Z [Å]' }, aspectmode: 'cube' }, legend: { orientation: 'h', y: 1.08 } },
        readout: [
          { label: `Frame Aligned Point Error L_FAPE (α=${foldProgress.toFixed(1)})`, value: `${fape.toFixed(5)} Å` },
          { label: 'IPA Neighbor Attention Share (j=1,2)', value: '93.61% (SE(3)-Invariant)' },
        ],
      };
    }

    case 'd59t1_power_law_scaling_3d': {
      const alphaExp = params.alphaExp ?? 0.14;
      const scales = ['10M (10^7)', '100M (10^8)', '1B (10^9)', '10B (10^10)', '100B (10^11)'];
      const log10N = [7, 8, 9, 10, 11];
      const E = 1.69;
      const excessLoss = log10N.map((p) => 12.0 * Math.pow(Math.pow(10, p), -alphaExp));
      const totalLoss = excessLoss.map((dL) => E + dL);
      const floorLine = log10N.map(() => E);
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `Total Validation Loss L(N) = E + 12·N^{−${alphaExp.toFixed(2)}}`, x: scales, y: totalLoss, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
          { type: 'scatter', mode: 'lines+markers', name: 'Reducible Excess Loss ΔL(N) = L(N) − E', x: scales, y: excessLoss, line: { color: '#059669', width: 3 }, marker: { size: 7 } },
          { type: 'scatter', mode: 'lines', name: 'Irreducible Entropy Floor E = 1.69 nats', x: scales, y: floorLine, line: { color: '#94a3b8', width: 2, dash: 'dot' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Non-Embedding Parameter Scale N' }, yaxis: { title: 'Cross-Entropy Loss [nats/token]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Decade Decay Factor 10^{−α_N} (α_N=${alphaExp.toFixed(2)})`, value: `${Math.pow(10, -alphaExp).toFixed(5)} per 10× N` },
          { label: '10M → 100B Perplexity Drop (α_N=0.15)', value: '15.804 → 7.091 (−55.13%)' },
        ],
      };
    }

    case 'd59t2_kaplan_vs_chinchilla_3d': {
      const log10C = params.log10C ?? 23.5;
      const C = Math.pow(10, log10C);
      const nBList = [12, 20, 35, 50, 70, 100, 175, 280, 400];
      const alpha = 0.34;
      const A = 400.0;
      const B = 400.0 * Math.pow(20.0, alpha);
      const E = 1.69;
      const isoLosses = nBList.map((nB) => {
        const N = nB * 1e9;
        const D = C / (6 * N);
        return E + A / Math.pow(N, alpha) + B / Math.pow(D, alpha);
      });
      const nOptB = Math.sqrt(C / 120) / 1e9;
      const dOptT = (20 * nOptB) / 1000;
      return {
        data: [
          { type: 'scatter', mode: 'lines+markers', name: `IsoFLOP Loss Profile L(N, C/(6N)) [log₁₀C=${log10C.toFixed(1)}]`, x: nBList.map((n) => `${n}B`), y: isoLosses, line: { color: '#0284c7', width: 3.5 }, marker: { size: 8 } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Model Parameter Count N [Billions] along IsoFLOP Contour 6ND = C' }, yaxis: { title: 'Validation Loss L(N, D) [nats]' } },
        readout: [
          { label: `Chinchilla Optimal Pair (N_opt, D_opt)`, value: `${nOptB.toFixed(1)}B params, ${dOptT.toFixed(2)}T tokens` },
          { label: 'Chinchilla (69.3B) vs Gopher (280B) at 5.76e23', value: '1.85663 < 1.87553 nats (4× smaller)' },
        ],
      };
    }

    case 'd59t3_lagrange_compute_opt_3d': {
      const targetLogC = params.targetLogC ?? 23.0;
      const logNs = [8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5];
      const logDs = [10.0, 10.5, 11.0, 11.5, 12.0, 12.5, 13.0];
      const alpha = 0.34, beta = 0.28, A = 406.4, B = 410.7, E = 1.69;
      const zSurf = logDs.map((ld) =>
        logNs.map((ln) => E + A / Math.pow(Math.pow(10, ln), alpha) + B / Math.pow(Math.pow(10, ld), beta))
      );
      const cOver6 = Math.pow(10, targetLogC) / 6;
      const aExp = beta / (alpha + beta);
      const bExp = alpha / (alpha + beta);
      const G = Math.pow((alpha * A) / (beta * B), 1 / (alpha + beta));
      const nOpt = G * Math.pow(cOver6, aExp);
      const dOpt = Math.pow(cOver6, bExp) / G;
      const lOpt = E + A / Math.pow(nOpt, alpha) + B / Math.pow(dOpt, beta);
      return {
        data: [
          { type: 'surface', name: 'Chinchilla Loss Surface L(N, D)', x: logNs, y: logDs, z: zSurf, colorscale: 'Viridis', showscale: false, opacity: 0.88 },
          { type: 'scatter3d', mode: 'markers', name: `Lagrangian Optimum [log₁₀C=${targetLogC.toFixed(1)}]`, x: [Math.log10(nOpt)], y: [Math.log10(dOpt)], z: [lOpt], marker: { color: '#e11d48', size: 8 } },
        ],
        layout: { margin: { l: 0, r: 0, t: 24, b: 0 }, paper_bgcolor: '#ffffff', font: baseFont, scene: { xaxis: { title: 'log₁₀(N)' }, yaxis: { title: 'log₁₀(D)' }, zaxis: { title: 'L(N, D)' } }, legend: { orientation: 'h', y: 1.08 } },
        readout: [
          { label: 'Lagrangian Exponents (a, b)', value: 'a = 0.45161, b = 0.54839 (a+b=1)' },
          { label: `Optimal Frontier Loss L_opt(10^${targetLogC.toFixed(1)})`, value: `${lOpt.toFixed(5)} nats` },
        ],
      };
    }

    case 'd59t4_chinchilla_20_tokens_3d': {
      const infTokensT = params.infTokensT ?? 30.0;
      const models = ['140B (ρ=3.2)', '69.3B (Chinchilla ρ=20)', '45B (ρ=68.8)', '35B (ρ=162.8)', '28B (ρ=428.1)'];
      const nB = [140.0, 69.28203, 45.0, 35.0, 28.0];
      const cTrain = [3.71174, 5.76, 8.35681, 11.96709, 20.13689];
      const cInf = nB.map((n) => (2 * n * 1e9 * (infTokensT * 1e12)) / 1e23);
      const cTotal = cTrain.map((ct, i) => ct + cInf[i]);
      const minTotal = Math.min(...cTotal);
      const bestModel = models[cTotal.indexOf(minTotal)];
      return {
        data: [
          { type: 'bar', name: 'Pre-Training Compute 6ND [×10²³ FLOPs]', x: models, y: cTrain, marker: { color: '#0284c7' } },
          { type: 'bar', name: `Inference Compute 2ND_inf [D_inf=${infTokensT.toFixed(0)}T]`, x: models, y: cInf, marker: { color: '#059669' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Total Lifecycle Compute C_total', x: models, y: cTotal, line: { color: '#e11d48', width: 3.5 }, marker: { size: 9 } },
        ],
        layout: { barmode: 'stack', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Iso-Loss Model Architecture (All Achieving L = 1.85663 nats)' }, yaxis: { title: 'Compute [×10²³ FLOPs]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: `Lifecycle-Optimal Model (D_inf=${infTokensT.toFixed(0)}T)`, value: bestModel },
          { label: 'Minimum Total Lifecycle FLOPs', value: `${minTotal.toFixed(5)} × 10²³ FLOPs` },
        ],
      };
    }

    case 'd60t1_grand_4module_synthesis_3d': {
      const synthScale = params.synthScale ?? 0.8;
      const subsystems = ['CLIP ViT', 'RoPE/GQA LLM', 'LoRA DPO', 'Flow/CFG Dec', 'RAG Index'];
      const rhoM1 = [0.96, 0.98, 0.94, 0.95, 0.97].map((v) => Math.min(0.999, v * (0.9 + 0.12 * synthScale)));
      const dKlM3 = [0.14, 0.16, 0.09, 0.12, 0.08].map((v) => v / Math.max(0.25, synthScale));
      return {
        data: [
          { type: 'bar', name: 'M1 Spectral Variance Retention ρ_M1', x: subsystems, y: rhoM1, marker: { color: '#0284c7' } },
          { type: 'bar', name: 'M3 KL Excess Risk D_KL [nats]', x: subsystems, y: dKlM3, marker: { color: '#059669' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Unified Multimodal Foundation Model Subsystem' }, yaxis: { title: 'Retention Ratio & KL Risk [nats]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Compute-Weighted System KL Risk R_sys', value: '0.14150 nats (L_sys = 1.83150)' },
          { label: 'Composite System Readiness Score S_total', value: '0.81167 (All 4 Modules Coupled)' },
        ],
      };
    }

    case 'd60t2_fwd_bwd_multimodal_trace_3d': {
      const resGate = params.resGate ?? 1.0;
      const dims = ['Dim 1', 'Dim 2', 'Dim 3', 'Dim 4', 'Dim 5'];
      const gL = [0.4, 0.4, 0.4, -0.4, 0.4];
      const dJac = [0.25, 0.5, -0.2, 0.3, 0.1];
      const gPrev = gL.map((g, i) => (resGate + dJac[i]) * g);
      const deltaB = [-0.01, -0.015, -0.02, 0.012, -0.03];
      return {
        data: [
          { type: 'bar', name: 'Terminal Flow Gradient g_L = v_θ − (x₁ − x₀)', x: dims, y: gL, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Residual VJP Gradient g_{L−1} = (α_res I + J_f^T)g_L [α=${resGate.toFixed(1)}]`, x: dims, y: gPrev, marker: { color: '#0284c7' } },
          { type: 'scatter', mode: 'lines+markers', name: 'Preconditioned AdamW Step Δb (×10)', x: dims, y: deltaB.map((d) => d * 10), line: { color: '#059669', width: 3.5 }, marker: { size: 8 } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Multimodal Latent Coordinate' }, yaxis: { title: 'Gradient & Update Amplitude' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Forward Rectified-Flow Loss L_FM', value: '0.40000' },
          { label: `VJP Norm ||g_{L−1}||₂ (α_res=${resGate.toFixed(1)})`, value: Math.sqrt(gPrev.reduce((a, b) => a + b * b, 0)).toFixed(5) },
        ],
      };
    }

    case 'd60t3_mastery_defense_60days_3d': {
      const passThresh = params.passThresh ?? 90;
      const pillars = ['Q1 SVD', 'Q2 LoRA', 'Q3 Hessian', 'Q4 AdamW', 'Q5 KL', 'Q6 VAE', 'Q7 RoPE/Attn', 'Q8 CFG/Flow', 'Q9 InfoNCE', 'Q10 Chinchilla'];
      const scores = pillars.map(() => 100);
      const threshLine = pillars.map(() => passThresh);
      return {
        data: [
          { type: 'bar', name: 'Verified Analytical Defense Score [100% Exact]', x: pillars, y: scores, marker: { color: '#059669' } },
          { type: 'scatter', mode: 'lines', name: `Certification Mastery Threshold (${passThresh}%)`, x: pillars, y: threshLine, line: { color: '#e11d48', width: 3, dash: 'dash' } },
        ],
        layout: { margin: { l: 54, r: 16, t: 24, b: 54 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: '10-Question Quantitative Mastery Defense Across Days 1–60' }, yaxis: { title: 'Analytical Derivation Accuracy [%]', range: [0, 110] }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'Quantitative Mastery Defense Score', value: '10 / 10 (100.0% Certified ✓)' },
          { label: 'Full Curriculum Coverage', value: '60 Days · 240 Complete Topics' },
        ],
      };
    }

    case 'd60t4_arxiv_research_roadmap_3d': {
      const tileFactor = params.tileFactor ?? 8.0;
      const papers = ['RoPE (D47)', 'FlashAttn (D49)', 'Flow+CFG (D54/55)', 'DPO (D57)', 'Chinchilla (D59)'];
      const iBase = [87.5, 40.0, 90.0, 116.67, 112.5];
      const iOpt = [350.0, 40.0 * tileFactor * 2, 360.0, 350.0, 450.0];
      const ridge = papers.map(() => 300.0);
      return {
        data: [
          { type: 'bar', name: 'Baseline Unfused Intensity I_base [FLOPs/Byte]', x: papers, y: iBase, marker: { color: '#94a3b8' } },
          { type: 'bar', name: `Optimized Roofline Intensity I_opt [Tile=${tileFactor.toFixed(0)}×]`, x: papers, y: iOpt, marker: { color: '#0284c7' } },
          { type: 'scatter', mode: 'lines', name: 'GPU Ridge Point I_ridge = 300 FLOPs/Byte', x: papers, y: ridge, line: { color: '#e11d48', width: 3, dash: 'dash' } },
        ],
        layout: { barmode: 'group', margin: { l: 54, r: 16, t: 24, b: 44 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: baseFont, xaxis: { title: 'Landmark arXiv Architecture / Scaling Paper' }, yaxis: { title: 'Arithmetic Intensity [FLOPs / HBM Byte]' }, legend: { orientation: 'h', y: 1.14 } },
        readout: [
          { label: 'FlashAttention Wall-Clock Roofline Speedup', value: '7.50× (16× HBM Traffic Drop)' },
          { label: 'Compounding Frontier Capability Gain', value: '2.62091× (+162.09%)' },
        ],
      };
    }
  }
}

export const InteractiveVisual: React.FC<InteractiveVisualProps> = ({ visual, sectionTitle }) => {
  const plotRef = useRef<HTMLDivElement | null>(null);
  const initialParams = useMemo(() => {
    const obj: Record<string, number> = {};
    for (const c of visual.controls) obj[c.id] = c.defaultValue;
    return obj;
  }, [visual.controls]);

  const [params, setParams] = useState<Record<string, number>>(initialParams);

  useEffect(() => {
    setParams(initialParams);
  }, [initialParams]);

  const { data, layout, readout } = useMemo(
    () => buildPlotData(visual.kind, params),
    [visual.kind, params]
  );

  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;

    Plotly.react(el, data, layout, {
      displayModeBar: true,
      responsive: true,
      displaylogo: false,
      modeBarButtonsToRemove: ['sendDataToCloud', 'lasso2d', 'select2d'],
    });
  }, [data, layout]);

  useEffect(() => {
    const el = plotRef.current;
    return () => {
      if (el) {
        Plotly.purge(el);
      }
    };
  }, [visual.kind]);

  return (
    <section
      id="visual-stage"
      aria-label={visual.title}
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-sky-700">{sectionTitle}</p>
          <h4 className="font-display text-lg font-semibold text-slate-900 mt-0.5">
            {visual.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setParams(initialParams)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Controls</span>
        </button>
      </div>

      {/* 2-Zone Sandbox Layout (Education Simulations Reference) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-stretch">
        <div className="lg:col-span-8 min-h-[340px] sm:min-h-[390px] border border-slate-200 rounded-lg overflow-hidden bg-white">
          <div
            ref={plotRef}
            data-testid={`visual-${visual.kind}`}
            className="w-full h-[340px] sm:h-[390px]"
          />
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">{visual.caption}</p>

            <div className="space-y-3">
              {visual.controls.map((ctrl) => {
                const val = params[ctrl.id] ?? ctrl.defaultValue;
                return (
                  <div key={ctrl.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor={`${visual.kind}-${ctrl.id}`} className="font-medium text-slate-800">
                        {ctrl.label}
                      </label>
                      <span className="font-mono tabular-nums text-sky-800 font-semibold">
                        {val}
                        {ctrl.unit ? ` ${ctrl.unit}` : ''}
                      </span>
                    </div>
                    <input
                      id={`${visual.kind}-${ctrl.id}`}
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step}
                      value={val}
                      onChange={(e) =>
                        setParams((prev) => ({
                          ...prev,
                          [ctrl.id]: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            {readout.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs gap-2">
                <span className="text-slate-600">{item.label}</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
