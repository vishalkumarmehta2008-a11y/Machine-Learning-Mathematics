import React, { useState, useMemo } from 'react';
import { ArrowRight, Compass, GraduationCap, Layers, Search } from 'lucide-react';
import type { DayModule } from '../types/notes';
import {
  buildMasteryLevelGroups,
  formatDayShortLabel,
  MASTERY_LEVELS,
  type MasteryLevel,
} from '../data/day0Navigation';

interface Day0LevelsPageProps {
  days: DayModule[];
  onSelectDayTopic: (dayNumber: number, topicIndex: number) => void;
}

export const Day0LevelsPage: React.FC<Day0LevelsPageProps> = ({ days, onSelectDayTopic }) => {
  const [selectedLevel, setSelectedLevel] = useState<MasteryLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const levelGroups = useMemo(() => buildMasteryLevelGroups(days), [days]);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return levelGroups
      .filter((g) => selectedLevel === 'all' || g.meta.level === selectedLevel)
      .map((g) => {
        if (!q) return g;

        const filteredPrimaryDays = g.primaryDays.filter((entry) => {
          const dayMatch =
            `day ${entry.day.dayNumber}`.includes(q) ||
            entry.day.title.toLowerCase().includes(q) ||
            entry.day.shortLabel.toLowerCase().includes(q) ||
            entry.day.mlApplication.toLowerCase().includes(q);
          if (dayMatch) return true;
          return entry.topicsWithLevels.some(
            (t) =>
              t.topic.title.toLowerCase().includes(q) ||
              t.topic.subtitle.toLowerCase().includes(q)
          );
        });

        const filteredSubtopics = g.matchingSubtopics.filter(
          (st) =>
            `day ${st.dayNumber}`.includes(q) ||
            st.dayTitle.toLowerCase().includes(q) ||
            st.topic.title.toLowerCase().includes(q) ||
            st.topic.subtitle.toLowerCase().includes(q)
        );

        return {
          ...g,
          primaryDays: filteredPrimaryDays,
          matchingSubtopics: filteredSubtopics,
        };
      });
  }, [levelGroups, selectedLevel, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header Banner — Day 0 Subtopic 2: Topics & Subtopics by Mastery Level */}
      <section
        aria-label="Mastery Level Curriculum Roadmap Header"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-900 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-md">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-700" aria-hidden="true" />
            <span>DAY 0 · SUBTOPIC 2 · BEGINNER TO RESEARCH LEVEL ROADMAP</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectDayTopic(0, 0)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            <span>Back to Day 0 · Index (Home Page)</span>
          </button>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
          Topics &amp; Subtopics by Mastery Level
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-4xl leading-relaxed">
          Every topic and subtopic across Days 1–60 is organized below into four progressive mastery
          tiers:{' '}
          <strong className="font-semibold text-slate-900">Beginner</strong>,{' '}
          <strong className="font-semibold text-slate-900">Intermediate</strong>,{' '}
          <strong className="font-semibold text-slate-900">Advanced</strong>, and{' '}
          <strong className="font-semibold text-slate-900">Research Level</strong>. Click on any
          Topic or Subtopic card to open that lesson immediately.
        </p>

        {/* 4 Mastery Level Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6 pt-5 border-t border-slate-100">
          {levelGroups.map((group) => {
            const isSelected = selectedLevel === group.meta.level;
            return (
              <button
                key={group.meta.level}
                type="button"
                onClick={() =>
                  setSelectedLevel((prev) =>
                    prev === group.meta.level ? 'all' : group.meta.level
                  )
                }
                className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? `${group.meta.accentBg} ${group.meta.accentBorder} ring-2 ring-slate-900/15`
                    : 'bg-slate-50/70 border-slate-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded ${group.meta.pillBg} ${group.meta.pillText}`}
                  >
                    {group.meta.level}
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-600">
                    {group.primaryDays.length} Days · {group.primaryDays.length * 4} Subtopics
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-slate-900 mt-2.5 leading-snug">
                  {group.meta.tagline}
                </div>
                <div className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                  {group.meta.description}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Level Filter Bar & Search */}
      <section
        aria-label="Filter by mastery level"
        className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Mastery level tabs">
          <button
            type="button"
            role="tab"
            aria-selected={selectedLevel === 'all'}
            onClick={() => setSelectedLevel('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              selectedLevel === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            All 4 Mastery Levels
          </button>
          {MASTERY_LEVELS.map((meta) => (
            <button
              key={meta.level}
              type="button"
              role="tab"
              aria-selected={selectedLevel === meta.level}
              onClick={() => setSelectedLevel(meta.level)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                selectedLevel === meta.level
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {meta.level}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="level-topic-search" className="sr-only">
            Search topics within mastery levels
          </label>
          <input
            id="level-topic-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic or subtopic by keyword..."
            className="w-full pl-9 pr-3 py-1.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white"
          />
        </div>
      </section>

      {/* Sections for Beginner, Intermediate, Advanced, Research Level */}
      {filteredGroups.map((group) => {
        if (group.primaryDays.length === 0 && group.matchingSubtopics.length === 0) {
          return null;
        }

        // Cross-day subtopics that reach this level even when the parent day has a different primary level
        const crossLevelBridgeSubtopics = group.matchingSubtopics.filter(
          (st) => !st.isPrimaryDayInThisLevel
        );

        return (
          <section
            key={group.meta.level}
            aria-label={`${group.meta.level} Curriculum Section`}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            {/* Level Section Header */}
            <div className={`p-5 sm:p-6 border-b ${group.meta.accentBorder} ${group.meta.accentBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md ${group.meta.pillBg} ${group.meta.pillText}`}
                  >
                    {group.meta.badgeLabel}
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-600">
                    {group.primaryDays.length} Primary Days · {group.primaryDays.length * 4} Core Subtopics
                    {crossLevelBridgeSubtopics.length > 0
                      ? ` (+${crossLevelBridgeSubtopics.length} Bridge Subtopics)`
                      : ''}
                  </span>
                </div>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                {group.meta.level}: {group.meta.tagline}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 max-w-4xl leading-relaxed">
                {group.meta.description}
              </p>

              {/* Key Focus Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {group.meta.coreFocusAreas.map((focus, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-800 bg-white/80 border border-slate-200/80 rounded-lg px-3 py-2"
                  >
                    <Layers className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary Day Topics & Their 4 Clickable Subtopics in this Level */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.primaryDays.map(({ day, moduleMeta, topicsWithLevels }) => (
                  <article
                    key={day.dayNumber}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between hover:border-slate-300 transition-colors"
                  >
                    <div className="p-4 bg-slate-50/70 border-b border-slate-100">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-sky-800 bg-sky-100/80 px-2 py-0.5 rounded">
                            Day {day.dayNumber}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">
                            Module {moduleMeta.moduleNumber} · {formatDayShortLabel(day.dayNumber, day.shortLabel, day.title)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectDayTopic(day.dayNumber, 0)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                        >
                          <span>Go to Day {day.dayNumber}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 mt-1.5 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectDayTopic(day.dayNumber, 0)}
                          className="text-left hover:text-sky-700 cursor-pointer"
                        >
                          {day.title}
                        </button>
                      </h3>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-1">
                        ML Role: {day.mlApplication}
                      </p>
                    </div>

                    <ul className="divide-y divide-slate-100 flex-1">
                      {topicsWithLevels.map(({ topic, topicIndex }) => (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => onSelectDayTopic(day.dayNumber, topicIndex)}
                            className="w-full text-left px-4 py-2.5 hover:bg-sky-50/60 transition-colors flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-mono font-semibold text-sky-700">
                                Subtopic {day.dayNumber}.{topic.topicNumber} ({topic.id})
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
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Cross-Day Bridge Subtopics Assigned to This Mastery Level */}
              {crossLevelBridgeSubtopics.length > 0 && (
                <div className="pt-4 border-t border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-800">
                      Additional {group.meta.level} Bridge Subtopics Across Other Days
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      {crossLevelBridgeSubtopics.length} Subtopics
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {crossLevelBridgeSubtopics.map((st) => (
                      <button
                        key={st.topic.id}
                        type="button"
                        onClick={() => onSelectDayTopic(st.dayNumber, st.topicIndex)}
                        className="text-left p-3 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-sky-50/70 hover:border-sky-200 transition-colors flex items-start justify-between gap-2 group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono font-semibold text-sky-700">
                            Day {st.dayNumber} · Topic {st.topic.topicNumber} ({st.dayShortLabel})
                          </div>
                          <div className="text-xs font-semibold text-slate-900 mt-0.5 leading-snug line-clamp-2">
                            {st.topic.title}
                          </div>
                        </div>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
