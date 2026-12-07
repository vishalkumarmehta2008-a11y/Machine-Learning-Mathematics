import React from 'react';
import { Eraser, Globe, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type UiStrings } from '../utils/i18n';

interface WorkspaceToolbarProps {
  activeDay: number;
  activeTopicIndex: number;
  desktopSidebarOpen: boolean;
  onToggleDesktopSidebar: () => void;
  onOpenMobileSidebar: () => void;
  language: string;
  onSelectLanguage: (code: string) => void;
  activeTraceCount: number;
  onClearAllLines: () => void;
  strings: UiStrings;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  activeDay,
  activeTopicIndex,
  desktopSidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  language,
  onSelectLanguage,
  activeTraceCount,
  onClearAllLines,
  strings,
}) => {
  return (
    <div className="sticky top-0 z-40 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-2.5">
        {/* Left: Sidebar Slider Toggles + Current Day/Topic Indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            aria-expanded={desktopSidebarOpen}
            className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            {desktopSidebarOpen ? (
              <PanelLeftClose className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            )}
            <span>{desktopSidebarOpen ? 'Hide Topics' : 'All Days & Topics'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            <PanelLeftOpen className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            <span>Days &amp; Topics</span>
          </button>

          <span className="hidden sm:inline text-xs font-mono text-slate-600 truncate">
            {activeDay === 0
              ? `Day 0 · Subtopic ${activeTopicIndex + 1} / 2 (${
                  activeTopicIndex === 0 ? 'Index · Home Page' : 'By Mastery Level'
                })`
              : `Day ${activeDay} · Topic ${activeTopicIndex + 1} / 4`}
          </span>
        </div>

        {/* Right: Language Selector + Prominent Clear All Lines */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2 py-1.5">
            <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <label htmlFor="language-selector" className="sr-only">
              Translate page language
            </label>
            <select
              id="language-selector"
              value={language}
              onChange={(e) => onSelectLanguage(e.target.value)}
              className="text-xs font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer max-w-[115px] sm:max-w-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} ({lang.label})
                </option>
              ))}
            </select>
            <div id="google_translate_element" className="hidden" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={onClearAllLines}
            disabled={activeTraceCount === 0}
            aria-label={`${strings.clearAllLines} (${activeTraceCount})`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
              activeTraceCount > 0
                ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                : 'bg-white text-slate-400 border-slate-200 cursor-not-allowed'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {strings.clearAllLines}
              {activeTraceCount > 0 ? ` (${activeTraceCount})` : ''}
            </span>
            <span className="sm:hidden">
              Clear{activeTraceCount > 0 ? ` (${activeTraceCount})` : ''}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
