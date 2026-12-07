import { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_54 } from './syllabusDays1to54';
import { day55Module } from './day55';
import { day56Module } from './day56';
import { day57Module } from './day57';
import { day58Module } from './day58';
import { day59Module } from './day59';
import { day60Module } from './day60';

export const SYLLABUS_DAYS_1_TO_60: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_54,
  day55Module,
  day56Module,
  day57Module,
  day58Module,
  day59Module,
  day60Module,
];
