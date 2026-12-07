import type { DayModule } from '../types/notes';
import { buildTopicTraceGraph, splitArithmeticLines } from './traceConnector';
import { getTopicLibraryUseCases } from '../data/libraryUseCasesIndex';
import { getEndToEndUseCase } from '../data/endToEndUseCases';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function richToStaticHtml(text: string): string {
  return escapeHtml(text)
    .replace(/\{\{([a-zA-Z0-9_-]+)\|((?:(?!\|(?:User-Defined|Constant|Formula-Defined)\}\})[\s\S])*?)\|(User-Defined|Constant|Formula-Defined)\}\}/g, (_m, id, disp, tag) => {
      return `<button type="button" class="trace-token" data-trace-id="${id}">${disp} <span class="tag">[${tag}]</span></button>`;
    })
    .replace(/\*\*([^*\n$]+)\*\*/g, (_m, bold) => `<strong>${bold}</strong>`)
    .replace(/`([^`\n]+)`/g, (_m, code) => `<code class="notranslate" style="font-family:monospace;background:#f1f5f9;padding:1px 4px;border-radius:4px;">${code}</code>`);
}

export function buildStandaloneHtml(days: DayModule[]): string {
  const edgesMap: Record<string, { core: { from: string; to: string }[]; mat: Record<string, { from: string; to: string }[]> }> = {};
  for (const d of days) {
    for (const t of d.topics) {
      const graph = buildTopicTraceGraph(t);
      const matObj: Record<string, { from: string; to: string }[]> = {};
      graph.matrixCellEdges.forEach((v, k) => { matObj[k] = v; });
      edgesMap[t.id] = { core: graph.coreEdges, mat: matObj };
    }
  }

  const daysHtml = days
    .map(
      (day) => `
    <section class="day-section" id="day-${day.dayNumber}">
      <div class="day-header">
        <h2>Day ${day.dayNumber}: ${escapeHtml(day.title)}</h2>
        <p class="ml-app">AI / ML Application: ${escapeHtml(day.mlApplication)}</p>
      </div>
      ${day.topics
        .map(
          (topic) => `
        <article class="topic-card" id="topic-${topic.id}" data-topic-id="${topic.id}">
          <h3>Topic ${topic.topicNumber}: ${escapeHtml(topic.title)}</h3>
          <p class="subtitle">${escapeHtml(topic.subtitle)}</p>
          <div class="grid-2">
            <div class="panel"><h4>1. Definition</h4><p>${richToStaticHtml(topic.definition)}</p></div>
            <div class="panel"><h4>2. Role in Machine Learning</h4><p>${richToStaticHtml(topic.roleInML)}</p></div>
          </div>
          <div class="panel">
            <h4>3. Step-by-Step Mathematical Working &amp; Formula</h4>
            <div class="notranslate formula-box">$$${escapeHtml(topic.mathWorking.mainFormulaLatex)}$$</div>
            <div class="terms">${topic.mathWorking.clickableTerms
              .map(
                (term) =>
                  `<button type="button" class="trace-token" data-trace-id="${term.id}"><span class="notranslate">$${escapeHtml(term.latex)}$</span> ${escapeHtml(term.label)}</button>`
              )
              .join(' ')}</div>
            <ol>${topic.mathWorking.explanationSteps.map((s) => `<li>${richToStaticHtml(s)}</li>`).join('')}</ol>
          </div>
          <div class="panel">
            <h4>Interactive 2D / 3D Visualization — ${escapeHtml(topic.visual.title)}</h4>
            <div class="plotly-slot" id="plot-${topic.id}" data-kind="${topic.visual.kind}" data-matrix='${escapeHtml(JSON.stringify(topic.example.matrices[0]?.values ?? []))}'></div>
          </div>
          <div class="panel">
            <h4>4. Real-Life Machine Learning Example: ${escapeHtml(topic.example.scenarioTitle)}</h4>
            <p>${richToStaticHtml(topic.example.problemStatement)}</p>
            <p class="given">${richToStaticHtml(topic.example.givenValuesRich)}</p>
            ${topic.example.matrices
              .map(
                (m) => `
              <div class="matrix-wrap">
                <strong>${escapeHtml(m.symbol)} (${escapeHtml(m.label)}) [4×5 Unique · ${m.tag}]</strong>
                <table>
                  <thead><tr><th></th>${m.colLabels.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
                  <tbody>${m.values
                    .map(
                      (row, ri) =>
                        `<tr><th>${escapeHtml(m.rowLabels[ri])}</th>${row
                          .map(
                            (v, ci) =>
                              `<td><button type="button" class="trace-token" data-trace-id="${m.tracePrefix}-r${ri}c${ci}">${v}</button></td>`
                          )
                          .join('')}</tr>`
                    )
                    .join('')}</tbody>
                </table>
              </div>`
              )
              .join('')}
            ${topic.example.steps
              .map(
                (st, i) => `
              <div class="step-box" data-step-result-id="${st.resultId}">
                <div class="step-head"><strong>Step ${i + 1}: ${escapeHtml(st.title)}</strong> <button type="button" class="trace-token" data-trace-id="${st.resultId}">${escapeHtml(st.resultDisplay)} <span class="tag">[${st.resultTag}]</span></button></div>
                <div>${richToStaticHtml(st.formulaRich)}</div>
                <div class="arith">${splitArithmeticLines(st.arithmeticRich).map((ln) => `<div class="arith-line">${richToStaticHtml(ln)}</div>`).join('')}</div>
              </div>`
              )
              .join('')}
            ${
              topic.example.epochs
                ? topic.example.epochs
                    .map(
                      (ep) => `
                  <div class="epoch-box">
                    <strong>Epoch ${ep.epochNumber}: ${escapeHtml(ep.title.replace(/^Epoch\s+\d+\s*[—:-]\s*/i, ''))}</strong>
                    <div class="formula-box">$$${escapeHtml(ep.rewrittenFormulaLatex)}$$</div>
                    ${ep.steps
                      .map(
                        (st) => `
                      <div class="step-box" data-step-result-id="${st.resultId}">
                        <div class="step-head"><strong>${escapeHtml(st.title)}</strong> <button type="button" class="trace-token" data-trace-id="${st.resultId}">${escapeHtml(st.resultDisplay)} <span class="tag">[${st.resultTag}]</span></button></div>
                        <div class="arith">${splitArithmeticLines(st.arithmeticRich).map((ln) => `<div class="arith-line">${richToStaticHtml(ln)}</div>`).join('')}</div>
                      </div>`
                      )
                      .join('')}
                  </div>`
                    )
                    .join('')
                : ''
            }
            <div class="conclusion">${richToStaticHtml(topic.example.finalConclusionRich)}</div>
          </div>
          <div class="panel">
            <h4>5. Python Implementation (Example-Specific)</h4>
            <pre class="notranslate"><code>${escapeHtml(topic.pythonCode)}</code></pre>
            <pre class="notranslate out">${escapeHtml(topic.pythonExpectedOutput)}</pre>
            ${(() => {
              const lib = getTopicLibraryUseCases(topic.id);
              if (!lib) return '';
              return `
            <div style="margin-top:18px;padding-top:14px;border-top:1px solid #e2e8f0;">
              <h5 style="margin:0 0 8px 0;font-size:14px;">Applied AI / ML Library Use Cases (PyTorch · TensorFlow · Scikit-Learn · SciPy)</h5>
              <div class="conclusion" style="margin:0 0 12px 0;">
                <strong>${escapeHtml(lib.useCaseTitle)}</strong>
                <div style="margin-top:4px;font-size:13px;">${richToStaticHtml(lib.useCaseQuestion)}</div>
              </div>
              ${lib.implementations
                .map(
                  (impl) => `
              <div style="border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-top:10px;background:#fff;">
                <div style="font-size:12px;margin-bottom:8px;">
                  <strong>${escapeHtml(impl.library)}</strong> — <code class="notranslate">${escapeHtml(impl.apiHighlight)}</code>
                </div>
                <pre class="notranslate"><code>${escapeHtml(impl.code)}</code></pre>
                <pre class="notranslate out">${escapeHtml(impl.expectedOutput)}</pre>
              </div>`
                )
                .join('')}
            </div>`;
            })()}
          </div>
          ${(() => {
            const uc = getEndToEndUseCase(topic.id);
            if (!uc) return '';
            return `
          <div class="panel">
            <h4>Use Case — End-to-End Real ML Pipeline: ${escapeHtml(uc.scenarioTitle)}</h4>
            <p>${escapeHtml(uc.problemQuestion)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              ${uc.highlightedApis.map((api) => `<code class="notranslate" style="font-size:11px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:2px 6px;border-radius:4px;">${escapeHtml(api)}</code>`).join('')}
            </div>
            <pre class="notranslate"><code>${escapeHtml(uc.code)}</code></pre>
            <pre class="notranslate out">${escapeHtml(uc.expectedOutput)}</pre>
          </div>`;
          })()}
          <div class="panel">
            <h4>6. Quick Recap</h4>
            <ul>${topic.recap.map((r) => `<li>${richToStaticHtml(r)}</li>`).join('')}</ul>
          </div>
        </article>`
        )
        .join('')}
    </section>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mathematics for Machine Learning — Days 1 to 60 Interactive Notes</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]});"></script>
  <script src="https://cdn.plot.ly/plotly-2.35.2.min.js"></script>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; line-height: 1.6; }
    .topbar { position: sticky; top: 0; z-index: 50; background: #fff; border-bottom: 1px solid #e2e8f0; padding: 12px 24px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }
    .btn { background: #0f172a; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 12px; }
    .layout { display: flex; align-items: flex-start; max-width: 1520px; margin: 0 auto; }
    .sidebar { width: 300px; flex-shrink: 0; position: sticky; top: 53px; height: calc(100vh - 53px); overflow-y: auto; background: #fff; border-right: 1px solid #e2e8f0; padding: 14px; }
    .sidebar.hidden { display: none; }
    .day-group { border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px; overflow: hidden; }
    .day-summary { cursor: pointer; padding: 10px 12px; background: #f8fafc; font-weight: 600; font-size: 12px; list-style: none; }
    .topic-link { display: block; padding: 8px 12px; border-top: 1px solid #f1f5f9; text-decoration: none; color: #0f172a; font-size: 12px; }
    .topic-link:hover { background: #f0f9ff; }
    .topic-link small { display: block; color: #64748b; font-size: 11px; margin-top: 2px; }
    .container { flex: 1; min-width: 0; max-width: 1120px; margin: 0 auto; padding: 24px; }
    .day-section { margin-bottom: 48px; }
    .topic-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-top: 20px; scroll-margin-top: 72px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin: 12px 0; }
    .panel { border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-top: 16px; background: #fff; }
    .formula-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 8px; overflow-x: auto; text-align: center; }
    .trace-token { display: inline-flex; gap: 4px; align-items: baseline; padding: 1px 6px; border: 1px solid rgba(15,23,42,0.16); border-radius: 4px; background: #fff; color: #0f172a; font-family: ui-monospace, monospace; font-size: 12px; cursor: pointer; }
    .trace-token:hover { border-color: #0284c7; background: #f0f9ff; }
    .trace-token[data-trace-active="true"] { border-color: #0284c7; background: #e0f2fe; box-shadow: 0 0 0 1px #0284c7; }
    .trace-token[data-trace-related="true"] { border-color: #0284c7; background: #f0f9ff; }
    .tag { font-size: 10px; color: #475569; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-family: ui-monospace, monospace; font-size: 12px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 6px; text-align: right; }
    pre { background: #0f172a; color: #f8fafc; padding: 14px; border-radius: 8px; overflow-x: auto; font-size: 12px; }
    pre.out { background: #f1f5f9; color: #0f172a; border: 1px solid #e2e8f0; }
    .arith { background: #f8fafc; padding: 10px 12px; border-radius: 6px; font-family: ui-monospace, monospace; font-size: 12px; margin-top: 6px; display: flex; flex-direction: column; gap: 6px; overflow-x: auto; }
    .arith-line { padding-bottom: 5px; border-bottom: 1px solid rgba(15,23,42,0.08); }
    .arith-line:last-child { padding-bottom: 0; border-bottom: none; }
    .conclusion { background: #f0f9ff; border: 1px solid #bae6fd; color: #0f172a; padding: 12px 16px; border-radius: 8px; margin-top: 14px; }
    #trace-svg { position: fixed; inset: 0; pointer-events: none; z-index: 40; mix-blend-mode: multiply; }
    .plotly-slot { width: 100%; height: 340px; }
    .goog-te-banner-frame, iframe.skiptranslate, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
    body { top: 0px !important; }
    @media (max-width: 900px) { .sidebar { position: fixed; left: 0; top: 53px; z-index: 45; box-shadow: 4px 0 24px rgba(0,0,0,0.12); } }
  </style>
</head>
<body>
  <div class="topbar">
    <div style="display:flex;gap:10px;align-items:center;">
      <button type="button" class="btn" id="toggle-sidebar-btn" style="background:#fff;color:#0f172a;border:1px solid #cbd5e1;">Days &amp; Topics</button>
      <strong>ML Math Atlas — Days 1–60 Standalone Notes</strong>
    </div>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
      <div id="google_translate_element"></div>
      <button type="button" class="btn" id="clear-lines-btn">Clear All Lines (0)</button>
    </div>
  </div>
  <svg id="trace-svg"></svg>
  <div class="layout">
    <aside class="sidebar" id="sidebar-nav">
      ${days
        .map(
          (day) => `
        <details class="day-group"${day.dayNumber >= 31 ? ' open' : ''}>
          <summary class="day-summary">Day ${day.dayNumber}: ${escapeHtml(day.title)}</summary>
          ${day.topics
            .map(
              (topic) => `
            <a class="topic-link" href="#topic-${topic.id}">
              <strong>Topic ${topic.topicNumber}: ${escapeHtml(topic.title)}</strong>
              <small>${escapeHtml(topic.subtitle)}</small>
            </a>`
            )
            .join('')}
        </details>`
        )
        .join('')}
    </aside>
    <main class="container">${daysHtml}</main>
  </div>
  <script>
    function googleTranslateElementInit() {
      if (window.google && google.translate) {
        new google.translate.TranslateElement({ pageLanguage: 'en' }, 'google_translate_element');
      }
    }
  </script>
  <script async src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
  <script>
    const EDGES = ${JSON.stringify(edgesMap)};
    const activeTraces = [];
    const COLORS = ['rgba(2,132,199,0.44)', 'rgba(5,150,105,0.44)', 'rgba(217,119,6,0.44)', 'rgba(124,58,237,0.42)'];
    function collectDirect(id, graph) {
      const extra = (graph.mat && graph.mat[id]) || [];
      const all = extra.length ? extra.concat(graph.core) : graph.core;
      const visited = new Set([id]), out = [], seen = new Set();
      all.forEach((e) => {
        if (e.from === id || e.to === id) {
          const k = e.from + '->' + e.to;
          if (!seen.has(k)) { seen.add(k); out.push(e); }
          visited.add(e.from);
          visited.add(e.to);
        }
      });
      return { edges: out, related: Array.from(visited) };
    }
    function syncHighlights() {
      const act = new Set(), rel = new Set();
      activeTraces.forEach((tr) => { act.add(tr.id); tr.related.forEach((r) => rel.add(r)); });
      document.querySelectorAll('.trace-token').forEach((el) => {
        const tid = el.getAttribute('data-trace-id');
        el.setAttribute('data-trace-active', act.has(tid) ? 'true' : 'false');
        el.setAttribute('data-trace-related', rel.has(tid) ? 'true' : 'false');
      });
    }
    function drawLines() {
      const svg = document.getElementById('trace-svg');
      const vh = window.innerHeight;
      svg.setAttribute('width', window.innerWidth);
      svg.setAttribute('height', vh);
      svg.innerHTML = '';
      document.getElementById('clear-lines-btn').textContent = 'Clear All Lines (' + activeTraces.length + ')';
      syncHighlights();
      const pairMap = new WeakMap();
      const addCurve = (a, b, color) => {
        if (a === b) return;
        const s = pairMap.get(a);
        if (s && s.has(b)) return;
        const r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
        if (!r1.width || !r2.width) return;
        if ((r1.bottom < 0 && r2.bottom < 0) || (r1.top > vh && r2.top > vh)) return;
        if (!s) pairMap.set(a, new WeakSet([b])); else s.add(b);
        const cx1 = r1.left + r1.width/2, cy1 = r1.top + r1.height/2;
        const cx2 = r2.left + r2.width/2, cy2 = r2.top + r2.height/2;
        const dx = cx2 - cx1, dy = cy2 - cy1;
        const x1 = Math.abs(dy) > 16 ? cx1 : (dx >= 0 ? r1.right + 1 : r1.left - 1);
        const y1 = Math.abs(dy) > 16 ? (dy > 0 ? r1.bottom + 1 : r1.top - 1) : cy1;
        const x2 = Math.abs(dy) > 16 ? cx2 : (dx >= 0 ? r2.left - 1 : r2.right + 1);
        const y2 = Math.abs(dy) > 16 ? (dy > 0 ? r2.top - 1 : r2.bottom + 1) : cy2;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        let dStr = '';
        if (Math.abs(dy) > 16) {
          const dir = Math.sign(dy);
          const offY = Math.min(115, Math.max(28, Math.abs(dy) * 0.45));
          dStr = 'M ' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + (y1 + dir*offY) + ', ' + x2 + ' ' + (y2 - dir*offY) + ', ' + x2 + ' ' + y2;
        } else {
          const dirX = Math.sign(dx || 1);
          const offX = Math.min(48, Math.max(16, Math.abs(dx) * 0.25));
          const arcY = Math.min(28, Math.max(12, Math.abs(dx) * 0.12));
          dStr = 'M ' + x1 + ' ' + y1 + ' C ' + (x1 + dirX*offX) + ' ' + (y1 - arcY) + ', ' + (x2 - dirX*offX) + ' ' + (y2 - arcY) + ', ' + x2 + ' ' + y2;
        }
        path.setAttribute('d', dStr);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '1.75');
        path.setAttribute('fill', 'none');
        svg.appendChild(path);
      };
      const pickPrimary = (id, els) => els.find((el) => {
        const box = el.closest('[data-step-result-id]');
        return box && box.getAttribute('data-step-result-id') === id;
      }) || els[0];
      activeTraces.forEach((tr) => {
        tr.edges.forEach((e) => {
          const fromEls = Array.from(document.querySelectorAll('[data-trace-id="' + CSS.escape(e.from) + '"]'));
          const toEls = Array.from(document.querySelectorAll('[data-trace-id="' + CSS.escape(e.to) + '"]'));
          if (!fromEls.length || !toEls.length) return;
          const sourceEl = pickPrimary(e.from, fromEls);
          const targetEl = pickPrimary(e.to, toEls);
          const stepBox = targetEl.closest('[data-step-result-id]');
          if (stepBox) {
            const localFrom = fromEls.filter((el) => el.closest('[data-step-result-id]') === stepBox);
            if (localFrom.length) {
              if (sourceEl !== localFrom[0]) addCurve(sourceEl, localFrom[0], tr.color);
              addCurve(localFrom[0], targetEl, tr.color);
            } else {
              addCurve(sourceEl, targetEl, tr.color);
            }
          } else {
            addCurve(sourceEl, targetEl, tr.color);
          }
        });
        const els = Array.from(document.querySelectorAll('[data-trace-id="' + CSS.escape(tr.id) + '"]'));
        if (els.length > 1) {
          const primary = pickPrimary(tr.id, els);
          els.forEach((el) => { if (el !== primary) addCurve(primary, el, tr.color); });
        }
      });
    }
    document.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.trace-token');
      if (!btn) return;
      const id = btn.getAttribute('data-trace-id');
      const idx = activeTraces.findIndex((t) => t.id === id);
      if (idx >= 0) { activeTraces.splice(idx, 1); drawLines(); return; }
      const card = btn.closest('[data-topic-id]');
      const topicId = card ? card.getAttribute('data-topic-id') : '';
      const graph = EDGES[topicId] || { core: [], mat: {} };
      const res = collectDirect(id, graph);
      activeTraces.push({ id, color: COLORS[activeTraces.length % COLORS.length], edges: res.edges, related: res.related });
      drawLines();
    });
    document.getElementById('clear-lines-btn').addEventListener('click', () => { activeTraces.length = 0; drawLines(); });
    document.getElementById('toggle-sidebar-btn').addEventListener('click', () => {
      document.getElementById('sidebar-nav').classList.toggle('hidden');
    });
    window.addEventListener('scroll', drawLines, { passive: true, capture: true });
    window.addEventListener('resize', drawLines, { passive: true });
    window.addEventListener('load', () => {
      if (window.Plotly) {
        document.querySelectorAll('.plotly-slot').forEach((el) => {
          const mat = JSON.parse(el.getAttribute('data-matrix') || '[]');
          const kind = el.getAttribute('data-kind') || '';
          if (mat.length >= 3 && (kind.includes('surface') || kind.includes('ellipsoid') || kind.includes('svd'))) {
            Plotly.newPlot(el, [{ type: 'surface', z: mat, colorscale: 'Viridis', showscale: false }], { margin:{l:0,r:0,t:10,b:0} });
          } else if (mat.length >= 2) {
            const traces = mat.map((row, idx) => ({
              type: 'scatter3d',
              mode: 'lines+markers',
              name: 'Row ' + (idx + 1),
              x: [0, row[0]], y: [0, row[1]], z: [0, row[2]],
              line: { width: 5 }
            }));
            Plotly.newPlot(el, traces, { margin:{l:0,r:0,t:10,b:0}, scene:{ aspectmode:'cube' } });
          }
        });
      }
    });
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(days: DayModule[]): void {
  const html = buildStandaloneHtml(days);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ml-math-notes-days-1-60.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
