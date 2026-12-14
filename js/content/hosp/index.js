// VNU-USSH English for Hospitality pack (CEFR A1 → B2). Same export names as js/content/mkt-pack.js.
// Unit list in units.js; items, question bank, vocabulary, grammar, library and lesson plans in hosp-a…d.js
// (a: HS1–HS4, b: HS5, RV1, HS6, HS7, c: MID, HS8–HS10, d: PJ1, PJ2, RV2, FX); exams and case studies in their own files.
import * as a from './hosp-a.js';
import * as b from './hosp-b.js';
import * as c from './hosp-c.js';
import * as d from './hosp-d.js';
import { UNITS, LEVELS } from './units.js';

export { UNITS, WEEKS, PHOTOS, CORE, LEVELS, ORG } from './units.js';
export { MIDTERM, FINAL } from './hosp-exams.js';
export { CASES, CASE_MCQ, CASE_AUDIO } from './hosp-cases.js';

const parts = [a, b, c, d];
// Every item carries the CEFR level of its unit (the shared helpers default to B1) and this pack's tag.
// Speaking time also follows the level (A1 45 s … B2 2 min).
const SPEAK_SECONDS = { A1: 45, A2: 60, B1: 90, B2: 120 };
export const EXTRA_EXERCISES = parts.flatMap(p => p.EXTRA).map(e => {
  const level = LEVELS[e.unitId] || e.level;
  return { ...e, pack: 'ESP-HOS', level, ...(e.speak ? { seconds: SPEAK_SECONDS[level] || e.seconds } : {}) };
});
export const Q = parts.flatMap(p => p.Q);
export const VOCAB = parts.flatMap(p => p.VOCAB);
export const GRAMMAR = parts.flatMap(p => p.GRAMMAR);
export const LESSONS = Object.assign({}, ...parts.map(p => p.LESSONS));

/** One overview resource: the course's CEFR language syllabus, built from the unit, grammar and vocabulary data. */
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2'];
const syllabus = LEVEL_ORDER.map(lv => {
  const units = UNITS.filter(u => LEVELS[u[0]] === lv && GRAMMAR.some(g => g[1] === u[0]));
  if (!units.length) return '';
  return `**${lv}**\n` + units.map(u => {
    const g = GRAMMAR.find(x => x[1] === u[0]);
    const words = VOCAB.filter(v => v[3] === u[0]).slice(0, 6).map(v => v[0]).join(', ');
    return `- ${u[0]}, ${u[1].replace(/ \([AB][12]\)$/, '')}. Grammar: ${g ? g[2] : '—'}. Key language: ${words}. Text type: ${u[4]}.`;
  }).join('\n');
}).filter(Boolean).join('\n\n');

export const EXTRA_LIBRARY = [
  ['R-HS-CEFR', 'worksheet', 'HS1', 'CEFR language syllabus A1–B2: grammar, key language and text types by unit', 15,
    `How to use: students tick each line when they can use it at work; lecturers use it to plan review and to set the level of extra tasks.\n\n${syllabus}`],
  ...parts.flatMap(p => p.LIB),
];
