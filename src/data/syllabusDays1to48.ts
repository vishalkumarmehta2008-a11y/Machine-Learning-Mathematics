import { DayModule } from '../types/notes';
import { SYLLABUS_DAYS_1_TO_42 } from './syllabusDays1to42';
import { day43Module } from './day43';
import { day44Module } from './day44';
import { day45Module } from './day45';
import { day46Module } from './day46';
import { day47Module } from './day47';
import { day48Module } from './day48';

export const SYLLABUS_DAYS_1_TO_48: DayModule[] = [
  ...SYLLABUS_DAYS_1_TO_42,
  day43Module,
  day44Module,
  day45Module,
  day46Module,
  day47Module,
  day48Module
];
