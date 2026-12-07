import type { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_24 } from './syllabusDays1to24';
import { day25Module } from './day25';
import { day26Module } from './day26';
import { day27Module } from './day27';
import { day28Module } from './day28';
import { day29Module } from './day29';
import { day30Module } from './day30';

export const SYLLABUS_DAYS_1_TO_30: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_24,
  day25Module,
  day26Module,
  day27Module,
  day28Module,
  day29Module,
  day30Module,
];
