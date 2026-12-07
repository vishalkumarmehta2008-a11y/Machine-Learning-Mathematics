import type { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_36 } from './syllabusDays1to36';
import { day37Module } from './day37';
import { day38Module } from './day38';
import { day39Module } from './day39';
import { day40Module } from './day40';
import { day41Module } from './day41';
import { day42Module } from './day42';

export const SYLLABUS_DAYS_1_TO_42: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_36,
  day37Module,
  day38Module,
  day39Module,
  day40Module,
  day41Module,
  day42Module,
];
