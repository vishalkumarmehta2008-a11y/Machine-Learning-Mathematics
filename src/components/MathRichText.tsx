import React from 'react';
import katex from 'katex';
import type { ValueTag } from '../types/notes';

interface MathRichTextProps {
  text: string;
  activeTokenIds: Set<string>;
  relatedTokenIds: Set<string>;
  tokenColorMap: Map<string, string>;
  onTokenClick: (traceId: string) => void;
  showInlineTag?: boolean;
}

const TAG_CLASS: Record<ValueTag, string> = {
  'User-Defined': 'text-indigo-700',
  Constant: 'text-amber-800',
  'Formula-Defined': 'text-emerald-800',
};

function renderLatex(latex: string, displayMode: boolean): string {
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

export const MathRichText: React.FC<MathRichTextProps> = ({
  text,
  activeTokenIds,
  relatedTokenIds,
  tokenColorMap,
  onTokenClick,
  showInlineTag = true,
}) => {
  // Split by {{id|display|tag}} tokens, $$...$$ / $...$ math blocks, **bold** spans, or `code` spans
  const pattern = /(\{\{[a-zA-Z0-9_-]+\|(?:(?!\|(?:User-Defined|Constant|Formula-Defined)\}\})[\s\S])*?\|(?:User-Defined|Constant|Formula-Defined)\}\}|\$\$[^$]+\$\$|\$[^$\n]+\$|\*\*[^*\n$]+\*\*|`[^`\n]+`)/g;
  const parts = text.split(pattern);

  return (
    <span>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('{{') && part.endsWith('}}')) {
          const inner = part.slice(2, -2);
          const firstBar = inner.indexOf('|');
          const lastBar = inner.lastIndexOf('|');
          const traceId = firstBar !== -1 ? inner.slice(0, firstBar) : inner;
          const display =
            firstBar !== -1 && lastBar > firstBar
              ? inner.slice(firstBar + 1, lastBar)
              : firstBar !== -1
                ? inner.slice(firstBar + 1)
                : inner;
          const tagRaw = lastBar > firstBar ? inner.slice(lastBar + 1) : undefined;
          const tag = tagRaw as ValueTag | undefined;
          const isActive = activeTokenIds.has(traceId);
          const isRelated = relatedTokenIds.has(traceId);
          const accent = tokenColorMap.get(traceId);
          const hasLatex = display.includes('\\');

          return (
            <button
              key={`${traceId}-${idx}`}
              type="button"
              data-trace-id={traceId}
              data-trace-active={isActive ? 'true' : 'false'}
              data-trace-related={isRelated ? 'true' : 'false'}
              style={accent ? ({ '--trace-color': accent } as React.CSSProperties) : undefined}
              onClick={() => onTokenClick(traceId)}
              title={`Click to trace dependencies for ${display}`}
              className="trace-token"
            >
              {hasLatex ? (
                <span
                  className="notranslate inline-block align-middle"
                  dangerouslySetInnerHTML={{ __html: renderLatex(display, false) }}
                />
              ) : (
                <span>{display}</span>
              )}
              {showInlineTag && tag && (
                <span className={`text-[10px] font-medium tracking-tight ${TAG_CLASS[tag] ?? 'text-slate-600'}`}>
                  [{tag}]
                </span>
              )}
            </button>
          );
        }

        if (part.startsWith('$$') && part.endsWith('$$')) {
          const latex = part.slice(2, -2);
          return (
            <span
              key={`dmath-${idx}`}
              className="notranslate block my-2 overflow-x-auto py-1"
              dangerouslySetInnerHTML={{ __html: renderLatex(latex, true) }}
            />
          );
        }

        if (part.startsWith('$') && part.endsWith('$')) {
          const latex = part.slice(1, -1);
          return (
            <span
              key={`imath-${idx}`}
              className="notranslate inline-block align-middle"
              dangerouslySetInnerHTML={{ __html: renderLatex(latex, false) }}
            />
          );
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={`bold-${idx}`} className="font-semibold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={`code-${idx}`}
              className="notranslate font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        return <React.Fragment key={`txt-${idx}`}>{part}</React.Fragment>;
      })}
    </span>
  );
};
