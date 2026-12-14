// Workbook exercises (one set per unit) and full case studies with teaching notes.
// Exercise types: classify (sort items into categories), order (put steps in sequence),
// numeric (calculation, auto-checked with a tolerance), written (short answer, marked by the lecturer).
// Figures in cases are illustrative teaching data, not official statistics.
import { EXTRA_EXERCISES, CASES, CASE_MCQ, CASE_AUDIO } from './content/index.js';

const C = (unitId, title, prompt, categories, items, solution) => ({ unitId, type: 'classify', title, prompt, categories, items, solution });
const O = (unitId, title, prompt, steps, solution) => ({ unitId, type: 'order', title, prompt, steps, solution });
const N = (unitId, title, prompt, answer, unit, solution, tol = null) => ({ unitId, type: 'numeric', title, prompt, answer, unit, tol, solution });
const W = (unitId, title, prompt, model, marking, words = 120) => ({ unitId, type: 'written', title, prompt, model, marking, words });

// Workbook exercises now live in js/content/ (ESP pack).
export const EXERCISES = [];
/** Unit exercises with their final ids; the seed also uses them to build lesson pages before the workbook is added. */
export const unitExercises = () => [...EXERCISES, ...EXTRA_EXERCISES].map((e, i) => ({ ...e, id: `WB-${e.unitId}-${i + 1}`, caseId: null }));

/* ------------------------------------------------------------------ case studies */
// Each case: background, exhibit table, tasks (exercises with caseId), teaching notes. They live in the school's content pack.
export { CASES };

const num = (v) => Number(String(v).replace(/[^0-9.\-]/g, ''));
/** Bar chart of the first numeric column of an exhibit, as an SVG data URL (no external images needed). */
export function exhibitChart(x) {
  if (!x?.rows?.length) return null;
  const col = x.columns.findIndex((_, i) => i > 0 && x.rows.filter(r => Number.isFinite(num(r[i])) && String(r[i]).trim() !== '—').length >= 2);
  if (col < 0) return null;
  const rows = x.rows.filter(r => Number.isFinite(num(r[col])));
  const vals = rows.map(r => num(r[col])); const max = Math.max(...vals) || 1;
  const W = 480, H = 260, L = 16, B = 46, bw = (W - L * 2) / rows.length;
  const bars = rows.map((r, i) => { const h = (vals[i] / max) * (H - B - 52); const x0 = L + i * bw + bw * 0.18;
    return `<rect x="${x0}" y="${H - B - h}" width="${bw * 0.64}" height="${h}" rx="4" fill="${i === vals.indexOf(max) ? '#d47033' : '#03606a'}"/><text x="${x0 + bw * 0.32}" y="${H - B - h - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#13252b">${r[col]}</text><text x="${x0 + bw * 0.32}" y="${H - B + 16}" text-anchor="middle" font-size="11" fill="#4d5f66">${String(r[0]).length > 13 ? String(r[0]).slice(0, 12) + "…" : r[0]}</text>`; }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Arial, sans-serif"><rect width="${W}" height="${H}" fill="#ffffff"/><text x="${L}" y="20" font-size="13" font-weight="700" fill="#03606a">${x.columns[col].replace(/&/g, '&amp;')}</text><line x1="${L}" y1="${H - B}" x2="${W - L}" y2="${H - B}" stroke="#cdd3d8"/>${bars}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
/** Default bento layout for a case: story, figure, audio, data, questions. */
export function defaultLayout(c, exercises) {
  const t = (kind, w, h, extra) => ({ id: `TL-${c.id}-${kind}-${Math.random().toString(36).slice(2, 7)}`, kind, w, h, ...extra });
  const chart = exhibitChart(c.exhibit);
  const tasks = exercises.filter(e => e.caseId === c.id);
  return [
    t('text', 2, 2, { title: 'The situation', body: c.body }),
    ...(chart ? [t('image', 2, 1, { src: chart, caption: c.exhibit.title.replace(/^Exhibit \d+, /, 'Figure, ') })] : []),
    ...(CASE_AUDIO[c.id] ? [t('audio', 2, 1, { title: CASE_AUDIO[c.id][0], transcript: CASE_AUDIO[c.id][1] })] : []),
    ...(c.exhibit ? [t('exhibit', chart && !CASE_AUDIO[c.id] ? 2 : 4, 1, { table: c.exhibit })] : []),
    ...tasks.filter(e => e.type === 'mcq').map(e => t('question', 2, 1, { exerciseId: e.id })),
    ...tasks.filter(e => e.type !== 'mcq').map(e => t('question', e.type === 'written' ? 4 : 2, 1, { exerciseId: e.id })),
  ];
}

/** Seeds exercises and case data into state, and generates student workbook answers. */
export function addWorkbookSeed(st, { rng, iso, at, CURRENT_WEEK }) {
  const r = rng(424242);
  let seq = 0;
  const ex = [];
  // extra content comes after the original set so existing exercise ids stay the same
  ex.push(...unitExercises()); seq = ex.length;
  for (const c of CASES) {
    (CASE_MCQ[c.id] || []).forEach(([stem, opts, explanation], i) => {
      const order = opts.map((o, k) => ({ o, k, s: r() })).sort((a, b) => a.s - b.s);
      ex.push({ id: `CQ-${c.id}-${i + 1}`, caseId: c.id, unitId: c.unitId, type: 'mcq', title: `Check ${i + 1}`, prompt: stem, options: order.map(x => x.o), answerIndex: order.findIndex(x => x.k === 0), solution: explanation });
    });
    c.tasks.forEach((t, i) => ex.push({ ...t, id: `CT-${c.id}-${i + 1}`, caseId: c.id }));
    const res = st.resources.find(x => x.id === c.id);
    const data = { title: c.title, unitId: c.unitId, minutes: c.minutes, body: c.body, exhibit: c.exhibit, notes: c.notes, full: true };
    if (res) Object.assign(res, data);
    else st.resources.push({ id: c.id, type: 'case_study', ...data, file: null, createdBy: 'D3', createdAt: iso(new Date('2026-08-25T09:00:00')) });
  }
  st.exercises = ex;
  for (const c of CASES) st.resources.find(x => x.id === c.id).layout = defaultLayout({ ...c, exhibit: c.exhibit }, ex);

  /* student answers for released units */
  const answers = [];
  let aSeq = 0;
  const WRITTEN_SAMPLES = [
    (m) => m, // strong — close to the model answer
    (m) => m.split('. ').slice(0, 2).join('. ') + '.',
    () => 'I think it depends on the situation. The company should look at the costs and benefits before deciding.',
  ];
  for (const stu of st.users.filter(u => u.role === 'student')) {
    const sec = st.sections.find(x => x.id === stu.sectionId);
    const cur = st.programs.find(p => p.id === sec.programId).versions.find(v => v.id === sec.versionId).unitIds;
    const released = cur.slice(0, CURRENT_WEEK - 1); // units of finished weeks
    const prof = st.__profiles?.[stu.id] || { ab: 0.7, en: 0.75 };
    for (const [wi, unitId] of released.entries()) {
      for (const e of ex.filter(x => x.unitId === unitId && !x.caseId)) {
        if (r() > prof.en) continue;
        const ok = r() < prof.ab;
        const t = iso(at(wi + 1, 3 + Math.floor(r() * 3), 19 + Math.floor(r() * 3)));
        let value; let correct = null; let score = null; let status = 'graded';
        if (e.type === 'numeric') { value = ok ? e.answer : Math.round(e.answer * (1.1 + r() * 0.3) * 100) / 100; correct = ok; }
        else if (e.type === 'classify') { value = e.items.map(([, c]) => (ok || r() < 0.7 ? c : (c + 1) % e.categories.length)); correct = value.every((v, i) => v === e.items[i][1]); }
        else if (e.type === 'order') { value = e.steps.map((_, i) => i); if (!ok) [value[1], value[2]] = [value[2], value[1]]; correct = ok; }
        else if (e.type === 'mcq') { value = ok ? e.answerIndex : (e.answerIndex + 1 + Math.floor(r() * (e.options.length - 1))) % e.options.length; correct = ok; }
        else {
          const q = prof.ab > 0.85 ? 0 : prof.ab > 0.65 ? 1 : 2;
          value = WRITTEN_SAMPLES[q](e.model);
          const graded = wi < CURRENT_WEEK - 3 && r() < 0.8;
          status = graded ? 'graded' : 'submitted';
          score = graded ? [4, 3, 1][q] : null;
        }
        answers.push({ id: `WA${++aSeq}`, exerciseId: e.id, studentId: stu.id, value, correct, score, status, tries: ok ? 1 : 2, at: t,
          feedback: status === 'graded' && e.type === 'written' ? (score >= 3 ? 'Clear and well applied.' : 'Too general — use the concepts from the unit and an example.') : null, gradedBy: status === 'graded' && e.type === 'written' ? sec.instructorIds[0] : null });
      }
    }
  }
  st.workbookAnswers = answers;
}
