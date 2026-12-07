import React from 'react';
import { Compass, Download, GraduationCap } from 'lucide-react';

interface TopBarProps {
  activeDay: number;
  activeTopicIndex: number;
  onSelectDayTopic: (dayNumber: number, topicIndex: number) => void;
  onExportHtml: () => void;
  exportLabel: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeDay,
  activeTopicIndex,
  onSelectDayTopic,
  onExportHtml,
  exportLabel,
}) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectDayTopic(0, 0)}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
          >
            ML Math Atlas
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectDayTopic(0, 0)}
              aria-current={activeDay === 0 && activeTopicIndex === 0 ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                activeDay === 0 && activeTopicIndex === 0
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Index (Home)</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectDayTopic(0, 1)}
              aria-current={activeDay === 0 && activeTopicIndex === 1 ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                activeDay === 0 && activeTopicIndex === 1
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>By Level</span>
            </button>
          </div>
        </div>

        {activeDay > 0 && (
          <nav
            aria-label="Page sections"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#day-overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Syllabus
            </a>
            <a
              href="#visual-stage"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Visual Lab
            </a>
            <a
              href="#worked-example"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Worked Proof
            </a>
            <a
              href="#python-lab"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Python Code
            </a>
          </nav>
        )}

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportHtml}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{exportLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
