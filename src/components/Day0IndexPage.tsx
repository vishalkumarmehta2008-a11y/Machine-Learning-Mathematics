import React, { useState, useMemo } from 'react';
import { ArrowRight, BookOpen, Compass, Layers, Search, Sparkles } from 'lucide-react';
import type { DayModule } from '../types/notes';
import {
  CURRICULUM_MODULES,
  formatDayShortLabel,
  getDayMasteryLevel,
  getMasteryLevelMeta,
  getModuleForDay,
  getTopicMasteryLevel,
} from '../data/day0Navigation';

interface Day0IndexPageProps {
  days: DayModule[];
  onSelectDayTopic: (dayNumber: number, topicIndex: number) => void;
}

export const Day0IndexPage: React.FC<Day0IndexPageProps> = ({ days, onSelectDayTopic }) => {
  const [selectedModule, setSelectedModule] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return days.filter((day) => {
      const mod = getModuleForDay(day.dayNumber);
      if (selectedModule !== 'all' && mod.moduleNumber !== selectedModule) {
        return false;
      }
      if (!q) return true;

      const dayMatch =
        `day ${day.dayNumber}`.includes(q) ||
        day.title.toLowerCase().includes(q) ||
        day.shortLabel.toLowerCase().includes(q) ||
        day.mlApplication.toLowerCase().includes(q);
      if (dayMatch) return true;

      return day.topics.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q)
      );
    });
  }, [days, selectedModule, searchQuery]);

  const totalMatchingTopics = useMemo(
    () => filteredDays.reduce((acc, d) => acc + d.topics.length, 0),
    [filteredDays]
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner — Day 0 Subtopic 1: Index (Home Page) */}
      <section
        aria-label="Master Curriculum Index Hero"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-800 bg-sky-50 border border-sky-200 px-3 py-1 rounded-md">
            <Compass className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            <span>DAY 0 · SUBTOPIC 1 · INDEX (HOME PAGE)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectDayTopic(0, 1)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>View by Level (Beginner · Intermediate · Advanced · Research)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectDayTopic(1, 0)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
              <span>Start Day 1 · Topic 1</span>
            </button>
          </div>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
          Index — 60-Day AI &amp; Machine Learning Mathematics Atlas
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-4xl leading-relaxed">
          Welcome to the master curriculum home page. Click on any{' '}
          <strong className="font-semibold text-slate-900">Day (1–60)</strong> or any individual{' '}
          <strong className="font-semibold text-slate-900">Topic / Subtopic (1–240)</strong> below
          to jump directly to its interactive 2D/3D visual lab, step-by-step traced proof, 4×5
          numeric matrix table, and PyTorch / TensorFlow / Scikit-Learn / SciPy implementations.
        </p>

        {/* Key Curriculum Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5">
            <div className="text-xs font-mono uppercase text-slate-500">Total Curriculum</div>
            <div className="font-display text-xl font-bold text-slate-900 mt-0.5">
              60 Days · 4 Modules
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              Linear Algebra to Frontier GenAI
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5">
            <div className="text-xs font-mono uppercase text-slate-500">Clickable Subtopics</div>
            <div className="font-display text-xl font-bold text-slate-900 mt-0.5">
              240 Subtopics
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              4 deep-dive topics per day
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5">
            <div className="text-xs font-mono uppercase text-slate-500">Interactive Labs</div>
            <div className="font-display text-xl font-bold text-slate-900 mt-0.5">
              240 2D/3D Visuals
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              Plus 6,400+ traced formula tokens
            </div>
          </div>
          <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3.5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase text-sky-800 font-semibold">
                Day 0 · Subtopic 2
              </div>
              <div className="font-display text-sm font-bold text-slate-900 mt-0.5">
                Mastery Level Roadmap
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectDayTopic(0, 1)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-sky-800 hover:text-sky-950 underline underline-offset-4 cursor-pointer text-left"
            >
              <span>Browse Beginner → Research Level</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Module Quick-Filter Tabs & Search Input */}
      <section
        aria-label="Filter days and topics"
        className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by curriculum module">
            <button
              type="button"
              role="tab"
              aria-selected={selectedModule === 'all'}
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                selectedModule === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              All 60 Days (240 Topics)
            </button>
            {CURRICULUM_MODULES.map((mod) => (
              <button
                key={mod.moduleNumber}
                type="button"
                role="tab"
                aria-selected={selectedModule === mod.moduleNumber}
                onClick={() => setSelectedModule(mod.moduleNumber)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  selectedModule === mod.moduleNumber
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {mod.shortTitle} ({mod.dayRangeLabel})
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="index-topic-search" className="sr-only">
              Search any Day or Topic
            </label>
            <input
              id="index-topic-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Day (e.g. Day 46), SVD, LoRA, RoPE, DPO..."
              className="w-full pl-9 pr-3 py-1.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1 border-t border-slate-100">
          <span>
            Showing <strong className="text-slate-800">{filteredDays.length}</strong> Days (
            <strong className="text-slate-800">{totalMatchingTopics}</strong> clickable topics)
          </span>
          <span>Click any Day header or Topic row to jump immediately</span>
        </div>
      </section>

      {/* Complete Day & Topic Directory Grouped by Module */}
      {CURRICULUM_MODULES.map((mod) => {
        const modDays = filteredDays.filter(
          (d) => d.dayNumber >= mod.startDay && d.dayNumber <= mod.endDay
        );
        if (modDays.length === 0) return null;

        return (
          <section
            key={mod.moduleNumber}
            aria-label={mod.title}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <div className="text-xs font-mono font-semibold text-sky-700 uppercase">
                  {mod.shortTitle} · {mod.dayRangeLabel}
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  {mod.title}
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-500">
                {modDays.length} Days · {modDays.length * 4} Topics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modDays.map((day) => {
                const dayLevel = getDayMasteryLevel(day.dayNumber);
                const levelMeta = getMasteryLevelMeta(dayLevel);

                return (
                  <article
                    key={day.dayNumber}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
                  >
                    {/* Day Card Header — Clicking jumps directly to Topic 1 of that Day */}
                    <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/60">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-sky-800 bg-sky-100/80 px-2 py-0.5 rounded">
                            Day {day.dayNumber}
                          </span>
                          <span className="text-xs font-mono text-slate-500">
                            {formatDayShortLabel(day.dayNumber, day.shortLabel, day.title)}
                          </span>
                        </div>

                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded ${levelMeta.pillBg} ${levelMeta.pillText}`}
                        >
                          {levelMeta.level}
                        </span>
                      </div>

                      <div className="mt-2 flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                            <button
                              type="button"
                              onClick={() => onSelectDayTopic(day.dayNumber, 0)}
                              className="text-left hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-700 cursor-pointer"
                            >
                              Day {day.dayNumber}: {day.title}
                            </button>
                          </h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                            ML Application: {day.mlApplication}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectDayTopic(day.dayNumber, 0)}
                          aria-label={`Open Day ${day.dayNumber}: ${day.title}`}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-sky-700 bg-white border border-slate-200 hover:bg-sky-50 hover:border-sky-200 rounded-md transition-colors cursor-pointer"
                        >
                          <span>Open Day {day.dayNumber}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* All 4 Clickable Subtopics for this Day */}
                    <ul className="divide-y divide-slate-100 flex-1">
                      {day.topics.map((topic, idx) => {
                        const topicLevel = getTopicMasteryLevel(day.dayNumber, topic.topicNumber);
                        const topicLevelMeta = getMasteryLevelMeta(topicLevel);

                        return (
                          <li key={topic.id}>
                            <button
                              type="button"
                              onClick={() => onSelectDayTopic(day.dayNumber, idx)}
                              className="w-full text-left px-4 sm:px-5 py-2.5 hover:bg-sky-50/60 transition-colors flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-mono font-semibold text-sky-700 group-hover:text-sky-800">
                                    Day {day.dayNumber} · Topic {topic.topicNumber}
                                  </span>
                                  <span
                                    className={`text-[10px] font-medium px-1.5 py-0.2 rounded ${topicLevelMeta.pillBg} ${topicLevelMeta.pillText}`}
                                  >
                                    {topicLevel}
                                  </span>
                                </div>
                                <div className="text-xs font-semibold text-slate-900 group-hover:text-sky-950 mt-0.5 leading-snug">
                                  {topic.title}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                                  {topic.subtitle}
                                </div>
                              </div>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-700 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      {filteredDays.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <Sparkles className="w-6 h-6 text-slate-400 mx-auto" aria-hidden="true" />
          <div className="text-sm font-semibold text-slate-800">
            No matching Days or Topics found for &ldquo;{searchQuery}&rdquo;
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedModule('all');
            }}
            className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
          >
            Reset search &amp; module filters
          </button>
        </div>
      )}
    </div>
  );
};
