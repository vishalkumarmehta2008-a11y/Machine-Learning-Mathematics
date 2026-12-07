import { useState, useMemo, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SYLLABUS_DAYS_1_TO_60 } from './data/syllabusDays1to60';
import { TopBar } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { SidebarNav } from './components/SidebarNav';
import { TopicModule } from './components/TopicModule';
import { Day0IndexPage } from './components/Day0IndexPage';
import { Day0LevelsPage } from './components/Day0LevelsPage';
import { TraceOverlay } from './components/TraceOverlay';
import {
  buildTopicTraceGraph,
  collectConnectedTrace,
  TRACE_COLORS,
  TRACE_SOLID_BORDERS,
  type ActiveTrace,
} from './utils/traceConnector';
import { getUiStrings, triggerGoogleTranslate } from './utils/i18n';
import { downloadStandaloneHtml } from './utils/htmlExporter';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: { pageLanguage: string; autoDisplay?: boolean },
          elementId: string
        ) => unknown;
      };
    };
  }
}

export default function App() {
  const [activeDay, setActiveDay] = useState<number>(0);
  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(0);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>('en');
  const [traces, setTraces] = useState<ActiveTrace[]>([]);

  const currentDay = useMemo(
    () => SYLLABUS_DAYS_1_TO_60.find((d) => d.dayNumber === activeDay) ?? SYLLABUS_DAYS_1_TO_60[0],
    [activeDay]
  );

  const currentTopic = currentDay.topics[activeTopicIdx] ?? currentDay.topics[0];
  const strings = useMemo(() => getUiStrings(language), [language]);

  // Mount Google Translate Element script gracefully
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          { pageLanguage: 'en', autoDisplay: false },
          'google_translate_element'
        );
      }
    };
    const existing = document.getElementById('gt-widget-script');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'gt-widget-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      script.onerror = () => {
        // Offline/hermetic fallback handled via built-in UI translation dictionary
      };
      document.body.appendChild(script);
    }
  }, []);

  const handleSelectDayTopic = useCallback(
    (dayNum: number, topicIndex: number) => {
      setActiveDay(dayNum);
      setActiveTopicIdx(topicIndex);
      setTraces([]);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    },
    []
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeDay, activeTopicIdx]);

  const handleSelectLanguage = useCallback((code: string) => {
    setLanguage(code);
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    triggerGoogleTranslate(code);
  }, []);

  const topicGraph = useMemo(() => buildTopicTraceGraph(currentTopic), [currentTopic]);

  const handleTokenClick = useCallback(
    (traceId: string) => {
      const { edges, relatedIds } = collectConnectedTrace(
        traceId,
        topicGraph.coreEdges,
        topicGraph.matrixCellEdges
      );

      setTraces((prev) => {
        const existsIdx = prev.findIndex((t) => t.sourceId === traceId);
        if (existsIdx >= 0) {
          return prev.filter((_, i) => i !== existsIdx);
        }
        const colorIdx = prev.length % TRACE_COLORS.length;
        const safeEdges = edges.length > 0 ? edges : [];
        return [
          ...prev,
          {
            sourceId: traceId,
            color: TRACE_COLORS[colorIdx],
            edges: safeEdges,
            relatedIds,
          },
        ];
      });
    },
    [topicGraph]
  );

  const handleClearAllLines = useCallback(() => {
    setTraces([]);
  }, []);

  const handleExportHtml = useCallback(() => {
    downloadStandaloneHtml(SYLLABUS_DAYS_1_TO_60);
  }, []);

  const { activeTokenIds, relatedTokenIds, tokenColorMap } = useMemo(() => {
    const active = new Set<string>();
    const related = new Set<string>();
    const colorMap = new Map<string, string>();
    traces.forEach((tr, idx) => {
      const solidColor = TRACE_SOLID_BORDERS[idx % TRACE_SOLID_BORDERS.length];
      active.add(tr.sourceId);
      colorMap.set(tr.sourceId, solidColor);
      tr.relatedIds.forEach((id) => {
        related.add(id);
        if (!colorMap.has(id)) colorMap.set(id, solidColor);
      });
    });
    return { activeTokenIds: active, relatedTokenIds: related, tokenColorMap: colorMap };
  }, [traces]);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        activeDay={activeDay}
        activeTopicIndex={activeTopicIdx}
        onSelectDayTopic={handleSelectDayTopic}
        onExportHtml={handleExportHtml}
        exportLabel={strings.exportHtml}
      />

      <WorkspaceToolbar
        activeDay={activeDay}
        activeTopicIndex={activeTopicIdx}
        desktopSidebarOpen={desktopSidebarOpen}
        onToggleDesktopSidebar={() => setDesktopSidebarOpen((v) => !v)}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        language={language}
        onSelectLanguage={handleSelectLanguage}
        activeTraceCount={traces.length}
        onClearAllLines={handleClearAllLines}
        strings={strings}
      />

      <TraceOverlay traces={traces} />

      <div className="max-w-[1600px] mx-auto flex items-start">
        <SidebarNav
          days={SYLLABUS_DAYS_1_TO_60}
          activeDay={activeDay}
          activeTopicIndex={activeTopicIdx}
          onSelectDayTopic={handleSelectDayTopic}
          desktopOpen={desktopSidebarOpen}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-8 py-6 sm:py-8 space-y-6">
          {activeDay === 0 ? (
            activeTopicIdx === 0 ? (
              <Day0IndexPage
                days={SYLLABUS_DAYS_1_TO_60}
                onSelectDayTopic={handleSelectDayTopic}
              />
            ) : (
              <Day0LevelsPage
                days={SYLLABUS_DAYS_1_TO_60}
                onSelectDayTopic={handleSelectDayTopic}
              />
            )
          ) : (
            <>
              {/* Compact Day Overview Header */}
              <section
                id="day-overview"
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>
                    Module{' '}
                    {currentDay.dayNumber <= 15
                      ? 1
                      : currentDay.dayNumber <= 30
                        ? 2
                        : currentDay.dayNumber <= 45
                          ? 3
                          : 4}
                    :{' '}
                    {currentDay.dayNumber <= 6
                      ? 'Advanced Linear Algebra (Vectors, SVD & LoRA)'
                      : currentDay.dayNumber <= 15
                        ? 'Matrix Calculus, Conditioning, Einsum & Attention'
                        : currentDay.dayNumber <= 24
                          ? 'Multivariate Calculus & Optimization Dynamics (Part 1)'
                          : currentDay.dayNumber <= 30
                            ? 'Multivariate Calculus & Optimization Dynamics (Days 25–30)'
                            : currentDay.dayNumber <= 45
                              ? 'Probability, Information Theory & Statistics (Days 31–45)'
                              : 'Mathematics of Frontier Architectures & Generative AI (Days 46–60)'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Session Batch: Days 55–60 · Full Archive Days 1–60</span>
                  <span aria-hidden="true">·</span>
                  <span>Day {currentDay.dayNumber} of 60</span>
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
                  Day {currentDay.dayNumber}: {currentDay.title}
                </h1>

                <p className="text-sm text-slate-600 mt-1.5">
                  AI / ML Application: {currentDay.mlApplication}
                </p>
              </section>

              {/* Active Topic Full 6-Part Module */}
              <TopicModule
                topic={currentTopic}
                activeTokenIds={activeTokenIds}
                relatedTokenIds={relatedTokenIds}
                tokenColorMap={tokenColorMap}
                onTokenClick={handleTokenClick}
                strings={strings}
              />
            </>
          )}

          {/* Sequential Topic / Day Footer Navigation */}
          <nav
            aria-label="Topic pagination"
            className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200"
          >
            <button
              type="button"
              disabled={activeDay === 0 && activeTopicIdx === 0}
              onClick={() => {
                if (activeDay === 0) {
                  if (activeTopicIdx > 0) {
                    handleSelectDayTopic(0, activeTopicIdx - 1);
                  }
                } else if (activeTopicIdx > 0) {
                  handleSelectDayTopic(activeDay, activeTopicIdx - 1);
                } else if (activeDay === 1) {
                  handleSelectDayTopic(0, 1);
                } else {
                  handleSelectDayTopic(activeDay - 1, 3);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Topic</span>
            </button>

            <span className="text-xs font-mono text-slate-500">
              {activeDay === 0
                ? `Day 0 · Subtopic ${activeTopicIdx + 1} / 2`
                : `Day ${activeDay} · Topic ${activeTopicIdx + 1} / 4`}
            </span>

            <button
              type="button"
              disabled={activeDay === 60 && activeTopicIdx === 3}
              onClick={() => {
                if (activeDay === 0) {
                  if (activeTopicIdx === 0) {
                    handleSelectDayTopic(0, 1);
                  } else {
                    handleSelectDayTopic(1, 0);
                  }
                } else if (activeTopicIdx < 3) {
                  handleSelectDayTopic(activeDay, activeTopicIdx + 1);
                } else if (activeDay < 60) {
                  handleSelectDayTopic(activeDay + 1, 0);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next Topic</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </main>
      </div>
    </div>
  );
}
