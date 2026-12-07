import type { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_12 } from './syllabusDays1to12';
import { day13Module } from './day13';
import { day14Module } from './day14';
import { day15Module } from './day15';
import { day16Module } from './day16';
import { day17Module } from './day17';
import { day18Module } from './day18';

export const SYLLABUS_DAYS_1_TO_18: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_12,
  day13Module,
  day14Module,
  day15Module,
  day16Module,
  day17Module,
  day18Module,
];
