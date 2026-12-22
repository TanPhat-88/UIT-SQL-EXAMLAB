import { EXAMS as REAL_2025_2026 } from './real_2025_2026.js';
import { EXAMS as LT01_04 } from './lt01_04.js';
import { EXAMS as LT05_08 } from './lt05_08.js';
import { EXAMS as LT09_12 } from './lt09_12.js';
import { EXAMS as LT13_17 } from './lt13_17.js';
import { EXAMS as LT18_22 } from './lt18_22.js';
import { EXAMS as HC01_04 } from './hc01_04.js';
import { EXAMS as HC05_08 } from './hc05_08.js';
import { EXAMS as HC09_12 } from './hc09_12.js';
import { EXAMS as HC13_16 } from './hc13_16.js';
import { EXAMS as HC17_20 } from './hc17_20.js';

export const EXAMS = [
  ...REAL_2025_2026,
  ...LT01_04,
  ...LT05_08,
  ...LT09_12,
  ...LT13_17,
  ...LT18_22,
  ...HC01_04,
  ...HC05_08,
  ...HC09_12,
  ...HC13_16,
  ...HC17_20,
];

export const EXAM_MAP = Object.fromEntries(EXAMS.map((e) => [e.id, e]));
