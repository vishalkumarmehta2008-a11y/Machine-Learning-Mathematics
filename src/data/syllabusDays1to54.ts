import { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_48 } from './syllabusDays1to48';
import { day49Module } from './day49';
import { day50Module } from './day50';
import { day51Module } from './day51';
import { day52Module } from './day52';
import { day53Module } from './day53';
import { day54Module } from './day54';

export const SYLLABUS_DAYS_1_TO_54: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_48,
  day49Module,
  day50Module,
  day51Module,
  day52Module,
  day53Module,
  day54Module,
];
