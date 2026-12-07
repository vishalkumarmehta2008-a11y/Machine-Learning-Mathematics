import React, { useState } from 'react';
import katex from 'katex';
import { Check, Copy } from 'lucide-react';
import type { AiMlLibraryName, Matrix4x5Spec, TopicNote } from '../types/notes';
import type { UiStrings } from '../utils/i18n';
import { MathRichText } from './MathRichText';
import { InteractiveVisual } from './InteractiveVisual';
import { splitArithmeticLines } from '../utils/traceConnector';
import { getTopicLibraryUseCases } from '../data/libraryUseCasesIndex';
import { getEndToEndUseCase } from '../data/endToEndUseCases';

interface TopicModuleProps {
  topic: TopicNote;
  activeTokenIds: Set<string>;
  relatedTokenIds: Set<string>;
  tokenColorMap: Map<string, string>;
  onTokenClick: (traceId: string) => void;
  strings: UiStrings;
}

function renderLatex(latex: string, displayMode = true): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

const MatrixGrid4x5: React.FC<{
  matrix: Matrix4x5Spec;
  matrixLabelPrefix: string;
  activeTokenIds: Set<string>;
  relatedTokenIds: Set<string>;
  tokenColorMap: Map<string, string>;
  onTokenClick: (traceId: string) => void;
}> = ({ matrix, matrixLabelPrefix, activeTokenIds, relatedTokenIds, tokenColorMap, onTokenClick }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 overflow-x-auto">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div className="text-sm font-semibold text-slate-900">
          {matrix.symbol} — {matrix.label}
        </div>
        <div className="text-xs font-mono text-slate-600">
          {matrixLabelPrefix} · 4×5 · 20 Unique Values · [{matrix.tag}]
        </div>
      </div>

      <table className="w-full border-collapse text-xs font-mono tabular-nums">
        <thead>
          <tr className="border-b border-slate-200 text-slate-500">
            <th className="py-1.5 px-2 text-left font-medium">Row / Col</th>
            {matrix.colLabels.map((col, ci) => (
              <th key={ci} className="py-1.5 px-2 text-right font-medium">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.values.map((row, ri) => (
            <tr key={ri} className="border-b border-slate-100 last:border-b-0">
              <td className="py-2 px-2 text-slate-600 font-medium whitespace-nowrap">
                {matrix.rowLabels[ri]}
              </td>
              {row.map((val, ci) => {
                const cellId = `${matrix.tracePrefix}-r${ri}c${ci}`;
                const isActive = activeTokenIds.has(cellId);
                const isRelated = relatedTokenIds.has(cellId);
                const accent = tokenColorMap.get(cellId);
                return (
                  <td key={ci} className="py-1.5 px-1.5 text-right">
                    <button
                      type="button"
                      data-trace-id={cellId}
                      data-trace-active={isActive ? 'true' : 'false'}
                      data-trace-related={isRelated ? 'true' : 'false'}
                      style={accent ? ({ '--trace-color': accent } as React.CSSProperties) : undefined}
                      onClick={() => onTokenClick(cellId)}
                      title={`Trace ${matrix.symbol}[${ri + 1},${ci + 1}] = ${val}`}
                      className="trace-token w-full justify-end"
                    >
                      {val}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const TopicModule: React.FC<TopicModuleProps> = ({
  topic,
  activeTokenIds,
  relatedTokenIds,
  tokenColorMap,
  onTokenClick,
  strings,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeLib, setActiveLib] = useState<'All' | AiMlLibraryName>('All');
  const [copiedLibKey, setCopiedLibKey] = useState<string | null>(null);
  const [copiedUseCase, setCopiedUseCase] = useState(false);

  const libUseCase = getTopicLibraryUseCases(topic.id);
  const endToEndUseCase = getEndToEndUseCase(topic.id);
  const availableLibs = libUseCase ? libUseCase.implementations.map((i) => i.library) : [];
  const effectiveLib =
    activeLib !== 'All' && availableLibs.includes(activeLib) ? activeLib : 'All';
  const visibleImpls = libUseCase
    ? effectiveLib === 'All'
      ? libUseCase.implementations
      : libUseCase.implementations.filter((i) => i.library === effectiveLib)
    : [];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(topic.pythonCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyLibraryCode = async (lib: AiMlLibraryName, code: string) => {
    const key = `${topic.id}-${lib}`;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedLibKey(key);
      setTimeout(() => {
        setCopiedLibKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyUseCase = async () => {
    if (!endToEndUseCase) return;
    try {
      await navigator.clipboard.writeText(endToEndUseCase.code);
      setCopiedUseCase(true);
      setTimeout(() => setCopiedUseCase(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const libBadgeStyle = (lib: AiMlLibraryName) => {
    switch (lib) {
      case 'PyTorch':
        return 'bg-amber-50 text-amber-900 border-amber-300';
      case 'TensorFlow':
        return 'bg-sky-50 text-sky-900 border-sky-300';
      case 'Scikit-Learn':
        return 'bg-emerald-50 text-emerald-900 border-emerald-300';
      case 'SciPy':
        return 'bg-indigo-50 text-indigo-900 border-indigo-300';
    }
  };

  return (
    <article
      id={topic.id}
      aria-labelledby={`${topic.id}-heading`}
      className="space-y-8"
    >
      {/* Topic Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span>Day {topic.dayNumber}</span>
          <span aria-hidden="true">·</span>
          <span>Topic {topic.topicNumber} of 4</span>
          <span aria-hidden="true">·</span>
          <span className="text-sky-700">{strings.clickToTraceHint}</span>
        </div>
        <h2
          id={`${topic.id}-heading`}
          className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight"
        >
          {topic.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl">
          {topic.subtitle}
        </p>
      </div>

      {/* 1. Definition & 2. Role in Machine Learning */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {strings.definition}
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-3">
            <MathRichText
              text={topic.definition}
              activeTokenIds={activeTokenIds}
              relatedTokenIds={relatedTokenIds}
              tokenColorMap={tokenColorMap}
              onTokenClick={onTokenClick}
            />
          </p>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {strings.roleInML}
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mt-3">
            <MathRichText
              text={topic.roleInML}
              activeTokenIds={activeTokenIds}
              relatedTokenIds={relatedTokenIds}
              tokenColorMap={tokenColorMap}
              onTokenClick={onTokenClick}
            />
          </p>
        </section>
      </div>

      {/* 3. Step-by-Step Mathematical Working & Formula */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <h3 className="font-display text-lg font-semibold text-slate-900">
          {strings.mathWorking}
        </h3>

        <div
          className="notranslate bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto text-center"
          dangerouslySetInnerHTML={{ __html: renderLatex(topic.mathWorking.mainFormulaLatex, true) }}
        />

        {/* Clickable Formula Term Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {topic.mathWorking.clickableTerms.map((term) => {
            const isActive = activeTokenIds.has(term.id);
            const isRelated = relatedTokenIds.has(term.id);
            const accent = tokenColorMap.get(term.id);
            return (
              <button
                key={term.id}
                type="button"
                data-trace-id={term.id}
                data-trace-active={isActive ? 'true' : 'false'}
                data-trace-related={isRelated ? 'true' : 'false'}
                style={accent ? ({ '--trace-color': accent } as React.CSSProperties) : undefined}
                onClick={() => onTokenClick(term.id)}
                className="trace-token px-2.5 py-1 text-xs"
              >
                <span
                  className="notranslate"
                  dangerouslySetInnerHTML={{ __html: renderLatex(term.latex, false) }}
                />
                <span className="text-slate-600 font-sans ml-1">{term.label}</span>
              </button>
            );
          })}
        </div>

        <ol className="space-y-2.5 list-decimal list-inside text-sm text-slate-700 leading-relaxed">
          {topic.mathWorking.explanationSteps.map((step, idx) => (
            <li key={idx}>
              <MathRichText
                text={step}
                activeTokenIds={activeTokenIds}
                relatedTokenIds={relatedTokenIds}
                tokenColorMap={tokenColorMap}
                onTokenClick={onTokenClick}
              />
            </li>
          ))}
        </ol>
      </section>

      {/* Interactive 2D / 3D Visual */}
      <InteractiveVisual
        visual={topic.visual}
        sectionTitle={strings.interactiveVisual}
      />

      {/* 4. Real-Life Machine Learning Example & Full Solution */}
      <section
        id="worked-example"
        className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6"
      >
        <div className="border-b border-slate-100 pb-4">
          <p className="text-xs font-medium text-sky-700">{strings.realLifeExample}</p>
          <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
            {topic.example.scenarioTitle}
          </h3>
          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mt-2">
            <MathRichText
              text={topic.example.problemStatement}
              activeTokenIds={activeTokenIds}
              relatedTokenIds={relatedTokenIds}
              tokenColorMap={tokenColorMap}
              onTokenClick={onTokenClick}
            />
          </p>
        </div>

        {/* Given Parameters + 4x5 Unique Matrices + Layer Weights & Bias */}
        <div className="space-y-4">
          <h4 className="font-display text-sm font-semibold text-slate-900">
            {strings.givenParameters}
          </h4>

          <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4">
            <MathRichText
              text={topic.example.givenValuesRich}
              activeTokenIds={activeTokenIds}
              relatedTokenIds={relatedTokenIds}
              tokenColorMap={tokenColorMap}
              onTokenClick={onTokenClick}
            />
          </div>

          {topic.example.matrices.map((mat) => (
            <MatrixGrid4x5
              key={mat.id}
              matrix={mat}
              matrixLabelPrefix={strings.matrixTitle}
              activeTokenIds={activeTokenIds}
              relatedTokenIds={relatedTokenIds}
              tokenColorMap={tokenColorMap}
              onTokenClick={onTokenClick}
            />
          ))}

          {topic.example.weightLayers && topic.example.weightLayers.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-800">
                {strings.weightsAndBiases}
              </div>
              {topic.example.weightLayers.map((layer) => (
                <div key={layer.layerName} className="space-y-2">
                  <div className="text-xs font-medium text-slate-600">{layer.layerName}</div>
                  <div className="flex flex-wrap items-center gap-2">
                    {layer.weights.map((w) => {
                      const isActive = activeTokenIds.has(w.id);
                      const isRelated = relatedTokenIds.has(w.id);
                      const accent = tokenColorMap.get(w.id);
                      return (
                        <button
                          key={w.id}
                          type="button"
                          data-trace-id={w.id}
                          data-trace-active={isActive ? 'true' : 'false'}
                          data-trace-related={isRelated ? 'true' : 'false'}
                          style={accent ? ({ '--trace-color': accent } as React.CSSProperties) : undefined}
                          onClick={() => onTokenClick(w.id)}
                          className="trace-token"
                        >
                          <span>
                            {w.symbol} = {w.value}
                          </span>
                          <span className="text-[10px] text-indigo-700">[{w.tag}]</span>
                        </button>
                      );
                    })}
                    {(() => {
                      const biasAccent = tokenColorMap.get(layer.bias.id);
                      return (
                        <button
                          type="button"
                          data-trace-id={layer.bias.id}
                          data-trace-active={activeTokenIds.has(layer.bias.id) ? 'true' : 'false'}
                          data-trace-related={relatedTokenIds.has(layer.bias.id) ? 'true' : 'false'}
                          style={biasAccent ? ({ '--trace-color': biasAccent } as React.CSSProperties) : undefined}
                          onClick={() => onTokenClick(layer.bias.id)}
                          className="trace-token"
                        >
                          <span>
                            {layer.bias.symbol} = {layer.bias.value}
                          </span>
                          <span className="text-[10px] text-indigo-700">[{layer.bias.tag}]</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Step-by-Step No-Skipping Arithmetic Solution */}
        <div className="space-y-4">
          {topic.example.steps.map((step, sIdx) => {
            const resActive = activeTokenIds.has(step.resultId);
            const resRelated = relatedTokenIds.has(step.resultId);
            const resAccent = tokenColorMap.get(step.resultId);
            return (
              <div
                key={step.id}
                data-step-result-id={step.resultId}
                className="border border-slate-200 rounded-lg p-4 space-y-2.5 bg-white"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-slate-900">
                    Step {sIdx + 1}: {step.title}
                  </div>
                  <button
                    type="button"
                    data-trace-id={step.resultId}
                    data-trace-active={resActive ? 'true' : 'false'}
                    data-trace-related={resRelated ? 'true' : 'false'}
                    style={resAccent ? ({ '--trace-color': resAccent } as React.CSSProperties) : undefined}
                    onClick={() => onTokenClick(step.resultId)}
                    className="trace-token font-semibold"
                  >
                    <span>{step.resultDisplay}</span>
                    <span className="text-[10px] text-emerald-800">[{step.resultTag}]</span>
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <MathRichText
                    text={step.formulaRich}
                    activeTokenIds={activeTokenIds}
                    relatedTokenIds={relatedTokenIds}
                    tokenColorMap={tokenColorMap}
                    onTokenClick={onTokenClick}
                  />
                </div>

                <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-800 bg-slate-50 rounded-md p-3 leading-relaxed overflow-x-auto space-y-1.5">
                  {splitArithmeticLines(step.arithmeticRich).map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className="pb-1 last:pb-0 border-b border-slate-200/60 last:border-b-0"
                    >
                      <MathRichText
                        text={line}
                        activeTokenIds={activeTokenIds}
                        relatedTokenIds={relatedTokenIds}
                        tokenColorMap={tokenColorMap}
                        onTokenClick={onTokenClick}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional 4-Epoch Iterative Breakdown */}
        {topic.example.epochs && topic.example.epochs.length > 0 && (
          <div className="space-y-4 pt-2 border-t border-slate-200">
            <h4 className="font-display text-base font-semibold text-slate-900">
              {strings.epochBreakdown}
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {topic.example.epochs.map((ep) => (
                <div key={ep.epochNumber} className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/60">
                  <div className="text-sm font-semibold text-slate-900">
                    Epoch {ep.epochNumber}: {ep.title.replace(/^Epoch\s+\d+\s*[—:-]\s*/i, '')}
                  </div>
                  <div
                    className="notranslate bg-white border border-slate-200 rounded p-3 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: renderLatex(ep.rewrittenFormulaLatex, true) }}
                  />
                  {ep.steps.map((st) => {
                    const stAccent = tokenColorMap.get(st.resultId);
                    return (
                    <div
                      key={st.id}
                      data-step-result-id={st.resultId}
                      className="bg-white border border-slate-200 rounded p-3 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-800">{st.title}</span>
                        <button
                          type="button"
                          data-trace-id={st.resultId}
                          data-trace-active={activeTokenIds.has(st.resultId) ? 'true' : 'false'}
                          data-trace-related={relatedTokenIds.has(st.resultId) ? 'true' : 'false'}
                          style={stAccent ? ({ '--trace-color': stAccent } as React.CSSProperties) : undefined}
                          onClick={() => onTokenClick(st.resultId)}
                          className="trace-token"
                        >
                          <span>{st.resultDisplay}</span>
                          <span className="text-[10px] text-emerald-800">[{st.resultTag}]</span>
                        </button>
                      </div>
                      <div className="text-xs font-mono tabular-nums text-slate-700 bg-slate-50/70 rounded p-2.5 leading-relaxed overflow-x-auto space-y-1.5">
                        {splitArithmeticLines(st.arithmeticRich).map((line, lIdx) => (
                          <div
                            key={lIdx}
                            className="pb-1 last:pb-0 border-b border-slate-200/60 last:border-b-0"
                          >
                            <MathRichText
                              text={line}
                              activeTokenIds={activeTokenIds}
                              relatedTokenIds={relatedTokenIds}
                              tokenColorMap={tokenColorMap}
                              onTokenClick={onTokenClick}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final Conclusion */}
        <div
          data-trace-region="conclusion"
          className="bg-sky-50/80 border border-sky-200 text-slate-900 rounded-lg p-4 text-sm leading-relaxed"
        >
          <div className="text-xs font-semibold text-sky-800 mb-1.5">
            {strings.finalConclusion}
          </div>
          <MathRichText
            text={topic.example.finalConclusionRich}
            activeTokenIds={activeTokenIds}
            relatedTokenIds={relatedTokenIds}
            tokenColorMap={tokenColorMap}
            onTokenClick={onTokenClick}
            showInlineTag={false}
          />
        </div>
      </section>

      {/* 5. Python Implementation */}
      <section
        id="python-lab"
        className="scroll-mt-28 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-slate-900">
            {strings.pythonImplementation}
          </h3>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? strings.copied : strings.copyCode}</span>
          </button>
        </div>

        <pre className="notranslate bg-slate-950 text-slate-100 rounded-lg p-4 text-xs sm:text-[13px] leading-relaxed overflow-x-auto font-mono">
          <code>{topic.pythonCode}</code>
        </pre>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div className="text-xs font-semibold text-slate-600 mb-1.5">
            {strings.expectedOutput}
          </div>
          <pre className="notranslate text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
            {topic.pythonExpectedOutput}
          </pre>
        </div>

        {/* Applied AI / ML Library Use Cases (PyTorch, TensorFlow, Scikit-Learn, SciPy) */}
        {libUseCase && (
          <div
            data-testid="ai-ml-use-cases"
            className="scroll-mt-28 pt-5 mt-5 border-t border-slate-200 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="font-display text-base font-semibold text-slate-900">
                {strings.aiLibraryUseCases}
              </h4>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={strings.aiLibraryUseCases}>
                <button
                  type="button"
                  onClick={() => setActiveLib('All')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    effectiveLib === 'All'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {strings.allLibraries} ({libUseCase.implementations.length})
                </button>
                {libUseCase.implementations.map((impl) => (
                  <button
                    key={impl.library}
                    type="button"
                    onClick={() => setActiveLib(impl.library)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      effectiveLib === impl.library
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {impl.library}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-4 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-800">
                {strings.useCaseQuestion}
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {libUseCase.useCaseTitle}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <MathRichText
                  text={libUseCase.useCaseQuestion}
                  activeTokenIds={activeTokenIds}
                  relatedTokenIds={relatedTokenIds}
                  tokenColorMap={tokenColorMap}
                  onTokenClick={onTokenClick}
                  showInlineTag={false}
                />
              </p>
            </div>

            <div className="space-y-4">
              {visibleImpls.map((impl) => {
                const copyKey = `${topic.id}-${impl.library}`;
                const isLibCopied = copiedLibKey === copyKey;
                return (
                  <div
                    key={impl.library}
                    data-library-card={impl.library}
                    className="border border-slate-200 rounded-lg p-4 bg-white space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span
                          className={`inline-block px-2 py-0.5 text-xs font-semibold rounded border ${libBadgeStyle(impl.library)}`}
                        >
                          {impl.library}
                        </span>
                        <span className="notranslate text-xs font-mono text-slate-600 truncate">
                          {impl.apiHighlight}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyLibraryCode(impl.library, impl.code)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                      >
                        {isLibCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{isLibCopied ? strings.copied : strings.copyLibraryCode}</span>
                      </button>
                    </div>

                    <pre className="notranslate bg-slate-950 text-slate-100 rounded-lg p-3.5 text-xs sm:text-[13px] leading-relaxed overflow-x-auto font-mono">
                      <code>{impl.code}</code>
                    </pre>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                      <div className="text-[11px] font-semibold text-slate-600 mb-1">
                        {strings.expectedOutput}
                      </div>
                      <pre className="notranslate text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {impl.expectedOutput}
                      </pre>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Optional Use Case Section (between last code output and Quick Recap when genuinely applicable) */}
      {endToEndUseCase && (
        <section
          id="use-case"
          data-testid="end-to-end-use-case"
          className="scroll-mt-28 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {strings.endToEndUseCase}
              </h3>
              <p className="text-sm font-medium text-slate-700 mt-0.5">
                {endToEndUseCase.scenarioTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyUseCase}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
            >
              {copiedUseCase ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedUseCase ? strings.copied : strings.copyLibraryCode}</span>
            </button>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-4 space-y-2">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {endToEndUseCase.problemQuestion}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {endToEndUseCase.highlightedApis.map((api) => (
                <code
                  key={api}
                  className="notranslate text-[11px] font-mono font-medium px-2 py-0.5 rounded border border-emerald-300 bg-white text-emerald-900"
                >
                  {api}
                </code>
              ))}
            </div>
          </div>

          <pre className="notranslate bg-slate-950 text-slate-100 rounded-lg p-4 text-xs sm:text-[13px] leading-relaxed overflow-x-auto font-mono">
            <code>{endToEndUseCase.code}</code>
          </pre>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="text-xs font-semibold text-slate-600 mb-1.5">
              {strings.expectedOutput}
            </div>
            <pre className="notranslate text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
              {endToEndUseCase.expectedOutput}
            </pre>
          </div>
        </section>
      )}

      {/* 6. Quick Recap */}
      <section data-trace-region="recap" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h3 className="font-display text-base font-semibold text-slate-900">
          {strings.quickRecap}
        </h3>
        <ul className="mt-3 space-y-2 list-disc list-inside text-sm text-slate-700 leading-relaxed">
          {topic.recap.map((item, idx) => (
            <li key={idx}>
              <MathRichText
                text={item}
                activeTokenIds={activeTokenIds}
                relatedTokenIds={relatedTokenIds}
                tokenColorMap={tokenColorMap}
                onTokenClick={onTokenClick}
              />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};
