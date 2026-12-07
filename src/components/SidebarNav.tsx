import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Compass, X } from 'lucide-react';
import type { DayModule } from '../types/notes';
import { DAY_0_CONFIG, formatDayShortLabel } from '../data/day0Navigation';

interface SidebarNavProps {
  days: DayModule[];
  activeDay: number;
  activeTopicIndex: number;
  onSelectDayTopic: (dayNumber: number, topicIndex: number) => void;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  days,
  activeDay,
  activeTopicIndex,
  onSelectDayTopic,
  desktopOpen,
  mobileOpen,
  onCloseMobile,
}) => {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(
    () => new Set([0, activeDay])
  );

  // Ensure active day is always expanded when navigated sequentially
  useEffect(() => {
    setExpandedDays((prev) => {
      if (prev.has(activeDay)) return prev;
      const next = new Set(prev);
      next.add(activeDay);
      return next;
    });
  }, [activeDay]);

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(dayNum)) {
        next.delete(dayNum);
      } else {
        next.add(dayNum);
      }
      return next;
    });
  };

  const renderTreeContent = (isMobileDrawer: boolean) => {
    const isDay0Expanded = expandedDays.has(0);
    const isDay0Current = activeDay === 0;

    return (
      <nav aria-label="Day-wise syllabus navigation" className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-sky-700">Curriculum · Day 0 – Day 60</div>
            <h2 className="font-display text-sm font-bold text-slate-900 mt-0.5">
              Syllabus Topics &amp; Subtopics
            </h2>
          </div>
          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close syllabus sidebar"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {/* Day 0 — Index (Home Page) & Mastery Level Roadmap at the very top */}
          <div className="border-2 border-sky-200 rounded-lg bg-white overflow-hidden shadow-2xs">
            <button
              type="button"
              aria-expanded={isDay0Expanded}
              onClick={() => toggleDay(0)}
              className={`w-full flex items-start justify-between gap-2 px-3 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                isDay0Current
                  ? 'bg-sky-50/90 text-slate-900'
                  : 'bg-sky-50/30 text-slate-800 hover:bg-sky-50/60'
              }`}
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-sky-800">
                  <Compass className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                  <span>Day 0 · {DAY_0_CONFIG.shortLabel}</span>
                </div>
                <div className="text-xs font-bold text-slate-900 mt-0.5 leading-snug">
                  {DAY_0_CONFIG.title}
                </div>
              </div>
              {isDay0Expanded ? (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
              )}
            </button>

            {isDay0Expanded && (
              <ul className="border-t border-sky-100 divide-y divide-slate-100 bg-slate-50/50">
                {DAY_0_CONFIG.subtopics.map((sub, idx) => {
                  const isActive = isDay0Current && idx === activeTopicIndex;
                  return (
                    <li key={sub.id}>
                      <button
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onSelectDayTopic(0, idx);
                          if (isMobileDrawer) onCloseMobile();
                        }}
                        className={`w-full text-left px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                          isActive
                            ? 'bg-sky-100/80 text-sky-950'
                            : 'text-slate-700 hover:bg-white hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-mono font-semibold ${
                              isActive ? 'text-sky-800' : 'text-slate-500'
                            }`}
                          >
                            Subtopic 0.{sub.topicNumber} · {sub.shortTitle}
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-semibold text-sky-800">
                              Active
                            </span>
                          )}
                        </div>
                        <div
                          className={`text-xs mt-0.5 leading-snug ${
                            isActive ? 'font-bold text-slate-950' : 'font-semibold text-slate-800'
                          }`}
                        >
                          {sub.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                          {sub.subtitle}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {days.map((day) => {
          const isExpanded = expandedDays.has(day.dayNumber);
          const isCurrentDay = day.dayNumber === activeDay;

          return (
            <div
              key={day.dayNumber}
              className="border border-slate-200 rounded-lg bg-white overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleDay(day.dayNumber)}
                className={`w-full flex items-start justify-between gap-2 px-3 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                  isCurrentDay
                    ? 'bg-slate-100/90 text-slate-900'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-semibold text-sky-700">
                    Day {day.dayNumber} · {formatDayShortLabel(day.dayNumber, day.shortLabel, day.title)}
                  </div>
                  <div className="text-xs font-semibold text-slate-900 mt-0.5 leading-snug">
                    {day.title}
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                )}
              </button>

              {isExpanded && (
                <ul className="border-t border-slate-100 divide-y divide-slate-100 bg-slate-50/40">
                  {day.topics.map((topic, idx) => {
                    const isActive = isCurrentDay && idx === activeTopicIndex;
                    return (
                      <li key={topic.id}>
                        <button
                          type="button"
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => {
                            onSelectDayTopic(day.dayNumber, idx);
                            if (isMobileDrawer) onCloseMobile();
                          }}
                          className={`w-full text-left px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                            isActive
                              ? 'bg-sky-50 text-sky-950'
                              : 'text-slate-700 hover:bg-white hover:text-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-mono font-semibold ${
                                isActive ? 'text-sky-700' : 'text-slate-500'
                              }`}
                            >
                              Topic {topic.topicNumber}
                            </span>
                            {isActive && (
                              <span className="text-[10px] font-medium text-sky-700">
                                Active
                              </span>
                            )}
                          </div>
                          <div
                            className={`text-xs mt-0.5 leading-snug ${
                              isActive ? 'font-semibold text-slate-950' : 'font-medium text-slate-800'
                            }`}
                          >
                            {topic.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                            {topic.subtitle}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
        </div>
      </nav>
    );
  };

  return (
    <>
      {/* Desktop Sticky Collapsible Sidebar */}
      {desktopOpen && (
        <aside
          aria-label="Desktop syllabus sidebar"
          className="hidden lg:block w-80 shrink-0 border-r border-slate-200 bg-white lg:sticky lg:top-[3.05rem] lg:h-[calc(100vh-3.05rem)] overflow-y-auto"
        >
          {renderTreeContent(false)}
        </aside>
      )}

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-[1px]"
          />
          <aside
            aria-label="Mobile syllabus drawer"
            className="relative z-10 w-[86vw] max-w-xs h-full bg-white border-r border-slate-200 overflow-y-auto shadow-xl"
          >
            {renderTreeContent(true)}
          </aside>
        </div>
      )}
    </>
  );
};
