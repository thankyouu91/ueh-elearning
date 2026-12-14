// VNU-USSH (Hanoi) — English for Hospitality (ESP, CEFR A1 → B2), one 16-week class for the Bachelor of Hotel Management.
// Method: genre-based teaching–learning cycle + task-based speaking, lexical (chunk-based) vocabulary, workplace tasks.
// Syllabus: docs/esp/hospitality-english-a1-b2.md. Topics follow Topics 1–2 of two TVET hospitality coursebooks
// (NQF 2 and NQF 3); every text and task is VNU-USSH's own. Running case: Lotus Riverside Hotel (fictional), District 1.

// [id, title, can-do summary, language focus (worked example), genre]
export const UNITS = [
  ['HS1', 'Welcome to Hospitality: Places and Services (A1)', 'Can name the main places, services and departments of a hotel and say what a hotel has, using be, there is / there are and have got, in a short talk and a 50-word fact sheet.',
    'Be, there is / there are, have got: "There are 120 rooms." "There is a pool on the roof." "The hotel has got a restaurant and a bar."', 'Hotel fact sheet'],
  ['HS2', 'My Job in the Hotel Team (A1)', 'Can say what different hotel staff do every day and describe their own routine, using the present simple, adverbs of frequency and times, in a short talk and a 60-word staff profile.',
    'Present simple for routines: "Lan checks the rooms every morning." "I usually start work at 7 a.m." "Quang never leaves the desk empty."', 'Staff profile'],
  ['HS3', 'Local Heritage and Things to Do (A2)', 'Can recommend local heritage sites and give simple directions to guests, using can / can\'t, imperatives and prepositions of place, in a front-desk conversation and an 80-word guest leaflet.',
    'Can for possibility, imperatives and prepositions for directions: "You can visit the Reunification Palace." "Turn left and walk past the market. It\'s opposite the post office."', 'Guest information leaflet'],
  ['HS4', 'Careers and Training in Hospitality (A2)', 'Can describe past work and training experience and say what they enjoy and are good at, using the past simple and like / enjoy / be good at + -ing, in a short job interview and an 80-word application email.',
    'Past simple and verb + -ing: "I worked at a cafe last summer." "I enjoy meeting new people." "I\'m good at solving problems."', 'Job application email'],
  ['HS5', 'Food Groups and a Balanced Meal (A2)', 'Can describe dishes, ingredients and balanced meals and answer simple dietary questions, using countable and uncountable nouns, some / any and much / many / a lot of, in a restaurant exchange and an 80-word menu description.',
    'Countable and uncountable nouns: "There is some rice and a lot of vegetables." "Is there any sugar in the sauce?" "How many eggs are there?"', 'Menu description'],
  ['HS6', 'Working Together: Team Briefings (B1)', 'Can give and follow a shift briefing that explains duties, rules and advice, and can share opinions in a team meeting, using must / have to / should / don\'t have to, in a briefing and 120-word shift notes.',
    'Obligation and advice: "All staff must wear name badges." "You have to check the booking list before 10." "We should offer the late guests a snack." "You don\'t have to stay after 11."', 'Shift briefing notes'],
  ['HS7', 'Menu Styles and Planning for Events (B1)', 'Can compare menu styles and recommend a menu for an event, using comparatives, superlatives and would recommend / I\'d suggest, in a client conversation and a 120-word event menu proposal.',
    'Comparing and recommending: "A buffet is more flexible than a set menu." "This is the most popular dish." "I\'d recommend the set menu for 60 guests."', 'Event menu proposal'],
  ['HS8', 'Food Hygiene: Preparation and Storage (B1)', 'Can explain kitchen hygiene and food storage procedures step by step to a new colleague, using the present simple passive and sequencing words, in a spoken demonstration and a 120-word procedure notice.',
    'Present simple passive for procedures: "Raw meat is stored on the bottom shelf." "All surfaces are cleaned after use." "First, ... Then, ... After that, ..."', 'Kitchen procedure notice'],
  ['HS9', 'Menu Costing and Pricing (B2)', 'Can discuss food costs, prices and trends and make a reasoned pricing recommendation, using the language of figures and trends and the second conditional, in a meeting and a 180-word recommendation memo.',
    'Figures, trends and the second conditional: "The cost of seafood rose by 12% in March." "If we changed supplier, we would save about 8 million dong a month."', 'Recommendation memo'],
  ['HS10', 'Health, Safety and Incident Reports (B2)', 'Can report a workplace incident clearly and objectively, say what people said and recommend follow-up action, using the past continuous, past simple, past perfect and reported speech, in a spoken report and a 180-word incident report.',
    'Narrative tenses and reported speech: "A waiter was carrying a tray when he slipped." "The floor had been mopped ten minutes earlier." "The guest said she was fine."', 'Incident report'],
  ['RV1', 'Review and Progress Test 1 (Units 1–5)', 'Can use the language of Units 1–5 (be / there is, present simple routines, can and directions, past simple, countable and uncountable nouns) accurately in short reading, listening, speaking and writing tasks.', null, 'Review'],
  ['MID', 'Midterm Week: Review of Units 1–7', 'Can show A2–B1 control of the reading, listening, speaking and writing skills taught in Units 1–7 under exam conditions.', null, 'Midterm'],
  ['PJ1', 'Project Workshop 1: Planning the Welcome Dinner', 'Can plan the Mid-Autumn Welcome Dinner for 60 Mekong Trails guests in a team, and can suggest, agree, disagree and give peer feedback in English.', null, 'Project: event plan draft'],
  ['PJ2', 'Project Workshop 2: Presenting the Event', 'Can present the team\'s event plan to the client, answer questions and write the guest information pack.', null, 'Project: presentation and guest information pack'],
  ['RV2', 'Final Review (Units 6–10)', 'Can use the vocabulary and language of Units 6–10 accurately and revise for the final examination with mixed four-skill practice.', null, 'Review'],
  ['FX', 'Final Examination Week', 'Can show A2–B2 control of all four skills and of the course vocabulary and grammar in the final examination.', null, 'Final examination'],
];

// Teaching order: 10 units, two review weeks, midterm, two project workshops and the final.
export const WEEKS = ['HS1', 'HS2', 'HS3', 'HS4', 'HS5', 'RV1', 'HS6', 'HS7', 'MID', 'HS8', 'HS9', 'HS10', 'PJ1', 'PJ2', 'RV2', 'FX'];
export const CORE = ['HS1', 'HS2', 'HS3', 'HS4', 'HS5', 'HS6', 'HS7', 'HS8', 'HS9', 'HS10'];
export const LEVELS = { HS1: 'A1', HS2: 'A1', HS3: 'A2', HS4: 'A2', HS5: 'A2', RV1: 'A2', HS6: 'B1', HS7: 'B1', MID: 'B1', HS8: 'B1', HS9: 'B2', HS10: 'B2', PJ1: 'B1', PJ2: 'B2', RV2: 'B2', FX: 'B2' };

// Lesson photos (assets/lessons/hosp/<unit id>.jpg); alt text for screen readers.
export const PHOTOS = {
  HS1: 'The lobby of a riverside hotel in Ho Chi Minh City with a reception desk and staff',
  HS2: 'A hotel team of receptionists, chefs and housekeepers in uniform',
  HS3: 'A receptionist shows a city map to two tourists at the front desk',
  HS4: 'A hospitality student in a job interview with a hotel manager',
  HS5: 'A balanced meal with rice, vegetables, fish and fruit on a restaurant table',
  RV1: 'Hospitality students practise English in pairs in a classroom',
  HS6: 'A supervisor gives a shift briefing to hotel staff before service',
  HS7: 'A banquet table set for an event dinner on a hotel terrace',
  MID: 'University students take a midterm exam in a lecture hall',
  HS8: 'A chef in gloves stores labelled food containers in a clean kitchen',
  HS9: 'A food and beverage manager checks menu costs on a laptop',
  HS10: 'A yellow wet-floor sign in a hotel restaurant',
  PJ1: 'A student team plans an event with sticky notes',
  PJ2: 'A student team presents an event plan to a hotel manager',
  RV2: 'Students revise English together in a Hanoi cafe',
  FX: 'Students take a computer-based English exam with headphones',
};

/** School, people and titles of the VNU-USSH demo class. */
export const ORG = {
  ids: { university: 'USSH', school: 'FAC-TOUR', program: 'P-HOS', section: 'S-HOS1' },
  university: 'VNU University of Social Sciences and Humanities (VNU-USSH)', school: 'Faculty of Tourism Studies', program: 'Bachelor of Hotel Management',
  subject: { label: 'Hospitality', short: 'HOS' },
  people: {
    P1: ['Assoc. Prof. Dr. Nguyen Van Hiep', 'Vice Rector, Academic Affairs'],
    D3: ['Dr. Pham Thi Thanh Huong', 'Dean, Faculty of Tourism Studies'],
    I3: ['Daniel Le', 'ESP Lecturer, Faculty of Tourism Studies'],
    I2: ['Tran Ngoc Bich', 'ESP Lecturer, Faculty of Tourism Studies'],
    A1: ['Vo Minh Tuan', 'System Administrator'],
  },
  sectionCode: 'HOS-K51-ESP01', intake: ['K51', 'Intake K51, 2026'], emailDomain: 'ussh.edu.vn', studentDomain: 'st.ussh.edu.vn',
  course: { code: 'ESP-HOS', title: 'English for Hospitality (ESP, A1–B2)' },
  frameworkTitle: 'VNU-USSH English for Hospitality (ESP)',
  licence: 'USSH Learning — campus licence',
  reviewNote: 'Add a Lotus Riverside Hotel example to the procedure notice and a short practice check on the present simple passive.',
  portfolios: ['Writing Portfolio 1, Guest information leaflet', 'Writing Portfolio 2, Event menu proposal'],
  photoDir: 'assets/lessons/hosp',
  collection: 'VNU-USSH Tourism & Hospitality collection',
  // [id, title, subject, suggested units, description] — licensed coursebooks: PDF and page references only.
  books: [
    ['BK-HG2', 'Hospitality Generics, NQF Level 2 (Student\'s Book)', 'MKT', ['HS1', 'HS2', 'HS3', 'HS4', 'HS6'], 'Topic 1: sectors of the tourism and hospitality industry, heritage, careers. Topic 2: teamwork in hospitality. Licensed TVET coursebook: PDF and page references only.'],
    ['BK-HG3', 'Hospitality Generics, NQF Level 3 (Student\'s Book)', 'MKT', ['HS5', 'HS7', 'HS8', 'HS9', 'HS10'], 'Topic 1: nutrition, balanced menus and menu costing. Topic 2: hygiene in food preparation and storage. Licensed TVET coursebook: PDF and page references only.'],
    ['BK-HFO', 'English for Front Office and Guest Services', 'MKT', ['HS3', 'HS4', 'PJ2'], 'Front-desk phrases, guest messages, online reviews and job interviews.'],
  ],
  moduleTitle: 'English for Hospitality, Term 1',
  finalTitle: 'Final Examination, English for Hospitality',
};
