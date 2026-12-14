// The content pack of the school being shown (js/tenant.js): UEH runs English for Marketing Communication,
// VNU-USSH runs English for Hospitality (js/content/hosp/). Both packs export the same names.
import { TENANT } from '../tenant.js';

const pack = TENANT === 'ussh' ? await import('./hosp/index.js') : await import('./mkt-pack.js');
export const {
  UNITS, WEEKS, PHOTOS, LESSONS, EXTRA_EXERCISES, EXTRA_LIBRARY, Q, VOCAB, GRAMMAR,
  MIDTERM, FINAL, CASES, CASE_MCQ, CASE_AUDIO, CORE, LEVELS, ORG,
} = pack;
