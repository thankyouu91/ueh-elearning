// ESP class content: English for Marketing Communication (B1–B1+). Unit list in mkt-units.js; items, question bank,
// vocabulary, grammar and library resources in mkt-a…d.js (one file per block of four weeks).
import * as a from './mkt-a.js';
import * as b from './mkt-b.js';
import * as c from './mkt-c.js';
import * as d from './mkt-d.js';
export { UNITS, WEEKS, PHOTOS } from './mkt-units.js';
export { LESSONS } from './mkt-lessons.js';

const parts = [a, b, c, d];
export const EXTRA_EXERCISES = parts.flatMap(p => p.EXTRA);
export const EXTRA_LIBRARY = parts.flatMap(p => p.LIB);
export const Q = parts.flatMap(p => p.Q);
export const VOCAB = parts.flatMap(p => p.VOCAB);
export const GRAMMAR = parts.flatMap(p => p.GRAMMAR);
export { MIDTERM } from './mkt-midterm.js';
export { FINAL } from './mkt-final.js';
export { CASES, CASE_MCQ, CASE_AUDIO } from './mkt-cases.js';

// The 10 teaching units in order (review, exam and project weeks excluded).
export const CORE = ['MK1', 'MK2', 'MK3', 'MK4', 'MK5', 'MK6', 'MK7', 'MK8', 'MK9', 'MK10'];
export const LEVELS = {}; // one level for the whole course: B1–B1+

/** School, people and titles of this pack's demo class. Internal ids stay stable; names are what users see. */
export const ORG = {
  ids: { university: 'UEH', school: 'SCH-MKT', program: 'P-MKT', section: 'S-MKT1' },
  university: 'UEH University', school: 'School of Marketing', program: 'Bachelor of Marketing',
  subject: { label: 'Marketing', short: 'MKT' },
  people: {
    P1: ['Dr. Tran Minh Quan', 'Vice Rector, Academic Affairs'],
    D3: ['Dr. Le Hoang Nam', 'Dean, School of Marketing'],
    I3: ['Michael Nguyen', 'ESP Lecturer, School of Marketing'],
    I2: ['Nguyen Thi Mai', 'ESP Lecturer, School of Marketing'],
    A1: ['Sarah Kim', 'System Administrator'],
  },
  sectionCode: 'MKT-K50-ESP01', intake: ['K50', 'Intake K50, 2026'], emailDomain: 'ueh.edu.vn', studentDomain: 'st.ueh.edu.vn',
  course: { code: 'ESP-MKT', title: 'English for Marketing Communication (ESP, B1–B1+)' },
  frameworkTitle: 'UEH English for Marketing Communication (ESP)',
  licence: 'UEH Learning — campus licence',
  reviewNote: 'Add a Green Leaf Tea example to the model text and a short practice check on the passive voice.',
  portfolios: ['Writing Portfolio 1, Stakeholder memo', 'Writing Portfolio 2, Campaign proposal'],
  photoDir: 'assets/lessons',
  collection: 'UEH Business & Economics collection',
  // [id, title, subject, suggested units, description]
  books: [
    ['BK-MCOM', 'Marketing Communication', 'MKT', ['MK1', 'MK2', 'MK3', 'MK4', 'MK5'], 'Stakeholders, multicultural communication, ethics and the marketing mix. Licensed coursebook: PDF and page references only.'],
    ['BK-BCOM', 'Business Communication for Marketing', 'MKT', ['MK6', 'MK7', 'MK8', 'MK9', 'MK10'], 'Briefings, proposals, presentations, business letters and digital communication. Licensed coursebook: PDF and page references only.'],
    ['BK-ADV', 'Advertising & Promotions', 'MKT', ['MK4', 'MK10', 'PJ2'], 'Advertising messages, press releases and campaign evaluation.'],
  ],
  moduleTitle: 'English for Marketing Communication, Term 1',
  finalTitle: 'Final Examination, English for Marketing Communication',
  workbookTitle: 'English for Marketing Communication (CEFR B1–B1+)',
};
