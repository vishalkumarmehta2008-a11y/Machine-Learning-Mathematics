import type { TopicLibraryUseCase } from '../types/notes';
import { LIBRARY_USE_CASES_DAYS_1_TO_8 } from './libraryUseCasesDays1to8';
import { LIBRARY_USE_CASES_DAYS_9_TO_16 } from './libraryUseCasesDays9to16';
import { LIBRARY_USE_CASES_DAYS_17_TO_24 } from './libraryUseCasesDays17to24';
import { LIBRARY_USE_CASES_DAYS_25_TO_30 } from './libraryUseCasesDays25to30';
import { LIBRARY_USE_CASES_DAYS_31_TO_36 } from './libraryUseCasesDays31to36';
import { LIBRARY_USE_CASES_DAYS_37_TO_42 } from './libraryUseCasesDays37to42';
import { LIBRARY_USE_CASES_DAYS_43_TO_48 } from './libraryUseCasesDays43to48';
import { LIBRARY_USE_CASES_DAYS_49_TO_54 } from './libraryUseCasesDays49to54';
import { LIBRARY_USE_CASES_DAYS_55_TO_60 } from './libraryUseCasesDays55to60';

export const LIBRARY_USE_CASES_BY_TOPIC_ID: Record<string, TopicLibraryUseCase> = {
  ...LIBRARY_USE_CASES_DAYS_1_TO_8,
  ...LIBRARY_USE_CASES_DAYS_9_TO_16,
  ...LIBRARY_USE_CASES_DAYS_17_TO_24,
  ...LIBRARY_USE_CASES_DAYS_25_TO_30,
  ...LIBRARY_USE_CASES_DAYS_31_TO_36,
  ...LIBRARY_USE_CASES_DAYS_37_TO_42,
  ...LIBRARY_USE_CASES_DAYS_43_TO_48,
  ...LIBRARY_USE_CASES_DAYS_49_TO_54,
  ...LIBRARY_USE_CASES_DAYS_55_TO_60,
};

export function getTopicLibraryUseCases(topicId: string): TopicLibraryUseCase | undefined {
  return LIBRARY_USE_CASES_BY_TOPIC_ID[topicId];
}
