import type { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_30 } from './syllabusDays1to30';
import { day31Module } from './day31';
import { day32Module } from './day32';
import { day33Module } from './day33';
import { day34Module } from './day34';
import { day35Module } from './day35';
import { day36Module } from './day36';

export const SYLLABUS_DAYS_1_TO_36: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_30,
  day31Module,
  day32Module,
  day33Module,
  day34Module,
  day35Module,
  day36Module,
];
