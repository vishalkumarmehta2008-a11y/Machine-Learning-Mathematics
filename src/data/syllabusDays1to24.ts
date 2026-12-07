import type { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_18 } from './syllabusDays1to18';
import { day19Module } from './day19';
import { day20Module } from './day20';
import { day21Module } from './day21';
import { day22Module } from './day22';
import { day23Module } from './day23';
import { day24Module } from './day24';

export const SYLLABUS_DAYS_1_TO_24: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_18,
  day19Module,
  day20Module,
  day21Module,
  day22Module,
  day23Module,
  day24Module,
];
