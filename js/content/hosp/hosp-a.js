// ESP, English for Hospitality (CEFR A1-A2), units HS1-HS4. VNU-USSH, Faculty of Tourism Studies.
// Hospitality is the context; every item tests English. Running case: Lotus Riverside Hotel, District 1, HCMC.
// Vy (Nguyen Tuong Vy), the student intern, is the learner's point of view. All texts are original.
import { C, O, M, READ, LISTEN, SPEAK, WRITE, USE } from '../helpers.js';

// [unitId, stem, options (FIRST option = correct answer; the seed shuffles them), bloom]
export const Q = [
  ['HS1', "Choose the correct word: 'There ___ a restaurant on the ground floor.'", ['is', 'are', 'am', 'be'], 'Remember'],
  ['HS1', 'Which place in a hotel is the desk where guests check in?', ['reception', 'gym', 'car park', 'kitchen'], 'Remember'],
  ['HS1', "What does 'The hotel has got a swimming pool' mean?", ['The hotel has a swimming pool.', 'The hotel wants a swimming pool.', 'The hotel is next to a swimming pool.', 'The hotel had a swimming pool before.'], 'Understand'],
  ['HS1', "A fact sheet says: 'Room service is open 24 hours.' What does this mean?", ['Guests can order food to their room at any time.', 'Guests can order food only in the morning.', 'The rooms are cleaned 24 times a day.', 'The restaurant has 24 tables.'], 'Understand'],
  ['HS1', "Complete the sentence: 'Vy is ___ intern at Lotus Riverside Hotel.'", ['an', 'a', 'two', 'are'], 'Apply'],
  ['HS1', "A guest writes: 'There is four meeting rooms in the hotel.' What is wrong?", ["'is' should be 'are' because 'four meeting rooms' is plural.", "'rooms' should be 'room'.", "'in' should be 'on'.", 'Nothing is wrong.'], 'Analyze'],

  ['HS2', 'Which adverb means 100% of the time?', ['always', 'usually', 'sometimes', 'never'], 'Remember'],
  ['HS2', 'Which person cooks the food in a hotel restaurant?', ['the chef', 'the receptionist', 'the housekeeper', 'the porter'], 'Remember'],
  ['HS2', "What does 'Quang often helps guests with taxis' mean?", ['Quang helps guests with taxis many times.', 'Quang never helps guests with taxis.', 'Quang drives a taxi.', 'Quang helped guests with a taxi yesterday.'], 'Understand'],
  ['HS2', "The clock says 11:30. Which sentence is correct?", ["It's half past eleven.", "It's half past twelve.", "It's a quarter past eleven.", "It's eleven o'clock."], 'Understand'],
  ['HS2', "Complete the sentence: 'Ms Lan ___ work at eight o'clock every day.'", ['starts', 'start', 'starting', 'is start'], 'Apply'],
  ['HS2', "A staff profile says: 'He wears always a uniform.' What is wrong?", ["'always' must go before the main verb: 'He always wears a uniform.'", "'wears' should be 'wear'.", "'a uniform' should be 'uniforms'.", 'Nothing is wrong.'], 'Analyze'],

  ['HS3', 'Which word means a very old building or place that is important for a country?', ['heritage site', 'car park', 'souvenir', 'ticket'], 'Remember'],
  ['HS3', "Which phrase means 'do not turn; walk in the same direction'?", ['go straight on', 'turn left', 'turn right', 'go back'], 'Remember'],
  ['HS3', "A leaflet says: 'You can't eat or drink inside the museum.' What does this mean?", ['Eating and drinking are not allowed inside.', 'The museum has a restaurant.', 'You must eat before you go in.', 'Food inside the museum is free.'], 'Understand'],
  ['HS3', "'The post office is opposite the cathedral.' Where is the post office?", ['On the other side of the street from the cathedral', 'Inside the cathedral', 'Behind the cathedral', 'Far away from the cathedral'], 'Understand'],
  ['HS3', "Complete the direction: '___ left at the traffic lights, and the market is on your right.'", ['Turn', 'Turning', 'To turn', 'Turns'], 'Apply'],
  ['HS3', "A leaflet says: 'You can to buy souvenirs at Ben Thanh Market.' What is wrong?", ["After 'can' we use the base verb with no 'to': 'can buy'.", "'buy' should be 'buys'.", "'at' should be 'in'.", 'Nothing is wrong.'], 'Analyze'],

  ['HS4', "What is the past simple of 'take'?", ['took', 'taked', 'taken', 'takes'], 'Remember'],
  ['HS4', 'Which word means a short period of work for a student to learn a job?', ['internship', 'salary', 'manager', 'uniform'], 'Remember'],
  ['HS4', "What does 'I am good at working in a team' tell the reader?", ['The writer works well with other people.', 'The writer wants to find a team.', 'The writer is a team manager.', 'The writer does not like teamwork.'], 'Understand'],
  ['HS4', "In a job application email, why does the writer say 'Last summer, I worked at a cafe'?", ['To show past work experience', 'To ask for a holiday', 'To complain about the cafe', 'To invite the manager to the cafe'], 'Understand'],
  ['HS4', "Complete the sentence: 'I enjoy ___ guests from different countries.'", ['meeting', 'meet', 'to meeting', 'met'], 'Apply'],
  ['HS4', "An email says: 'Last year I work at a hotel in Da Lat.' What is wrong?", ["'Last year' needs the past simple: 'worked'.", "'at' should be 'in'.", "'a hotel' should be 'the hotels'.", 'Nothing is wrong.'], 'Analyze'],
];

// [term, Vietnamese, definition, unitId, part of speech, word family, example, collocations]
export const VOCAB = [
  ['guest', 'khách (lưu trú)', 'a person who stays in a hotel or eats in its restaurant', 'HS1', 'n', 'guest (n), guests (pl)', 'The guest in room 508 wants a taxi.', 'hotel guest, welcome a guest, guest room'],
  ['reception', 'quầy lễ tân', 'the desk near the hotel entrance where guests check in and ask questions', 'HS1', 'n', 'receive (v), reception (n), receptionist (n)', 'Reception is on the ground floor.', 'at reception, reception desk, call reception'],
  ['receptionist', 'nhân viên lễ tân', 'a person who works at reception and helps guests; we say "a receptionist"', 'HS1', 'n', 'reception (n), receptionist (n)', 'Vy works with a receptionist every morning.', 'hotel receptionist, friendly receptionist, ask the receptionist'],
  ["How can I help you?", 'Tôi có thể giúp gì cho anh/chị?', 'a polite chunk to start talking to a guest at the desk, on the phone or in a chat', 'HS1', 'chunk', 'help (v), help (n), helpful (adj)', 'Good morning, Lotus Riverside Hotel. How can I help you?', 'Good morning, how can I help you?; Hi, how can I help you today?'],
  ['Is there a ...?', 'Có ... không?', 'a chunk for asking if a place or service is in the hotel; the answer is "Yes, there is." or "No, there isn\'t."', 'HS1', 'chunk', 'there is (v), there are (v)', 'Is there a gym in the hotel? Yes, there is.', 'Is there a pool?; Is there free Wi-Fi?; Are there any rooms?'],
  ['swimming pool', 'hồ bơi', 'a place with water where people swim; often just "pool"', 'HS1', 'n', 'swim (v), swimming (n), swimming pool (n)', 'Is there a swimming pool in the hotel?', 'outdoor swimming pool, pool towel, by the pool'],
  ['gym', 'phòng tập thể dục', 'a room with machines for exercise', 'HS1', 'n', 'gym (n), gyms (pl)', 'The gym is on the fifth floor.', 'hotel gym, go to the gym, gym is open'],
  ['lift', 'thang máy', 'a machine that takes people up and down in a building (American English: elevator)', 'HS1', 'n', 'lift (n), lift (v)', 'The lift is on your left.', 'take the lift, guest lift, staff lift'],
  ['floor', 'tầng', 'one level of a building; we say "on the fifth floor"', 'HS1', 'n', 'floor (n), floors (pl)', 'The bar is on the twelfth floor.', 'ground floor, first floor, on the top floor'],
  ['Let me check that for you.', 'Để tôi kiểm tra giúp anh/chị.', 'a polite chunk to use when you do not know the answer yet; use it at the desk, on the phone or in a chat', 'HS1', 'chunk', 'check (v), check (n)', 'A late check-out? Let me check that for you.', 'Let me check that for you; One moment, please; Let me ask my manager'],
  ['room service', 'dịch vụ phục vụ tại phòng', 'a hotel service that brings food and drinks to a guest room', 'HS1', 'n', 'room (n), service (n), serve (v)', 'Room service is open 24 hours.', 'order room service, call room service, room service menu'],
  ["It's on the ... floor.", 'Nó ở tầng ...', 'a chunk for telling a guest where a place is in the building', 'HS1', 'chunk', 'floor (n), ground floor (n)', "The gym? It's on the fifth floor.", "It's on the ground floor; It's on your left; It's next to the lift"],

  ['team', 'nhóm, đội', 'a group of people who work together', 'HS2', 'n', 'team (n), teamwork (n)', 'Mr Quang has got a team of ten receptionists.', 'work in a team, team member, front office team'],
  ['shift', 'ca làm việc', 'the hours a person works in one day, for example 7 a.m. to 3 p.m.', 'HS2', 'n', 'shift (n), shifts (pl)', 'My shift starts at seven o\'clock.', 'morning shift, night shift, work a shift'],
  ['housekeeper', 'nhân viên buồng phòng', 'a person who cleans rooms and keeps a hotel tidy', 'HS2', 'n', 'housekeeping (n), housekeeper (n)', 'Ms Lan is the Executive Housekeeper.', 'executive housekeeper, housekeeping team, call housekeeping'],
  ['I work in ...', 'Tôi làm ở bộ phận ...', 'a chunk for saying your department; use "in" + department, "at" + place', 'HS2', 'chunk', 'work (v), worker (n)', 'Hi, I\'m Vy. I work in the front office.', 'I work in housekeeping; I work in the kitchen; I work at reception'],
  ['My shift starts at ...', 'Ca của tôi bắt đầu lúc ...', 'a chunk for telling your team or manager your working time', 'HS2', 'chunk', 'shift (n), start (v)', "My shift starts at seven o'clock and finishes at three.", 'My shift starts at ...; My shift finishes at ...; I\'m on the morning shift'],
  ['uniform', 'đồng phục', 'special clothes that all staff in a job wear', 'HS2', 'n', 'uniform (n), uniforms (pl)', 'We always wear a uniform at work.', 'wear a uniform, staff uniform, clean uniform'],
  ['check in', 'làm thủ tục nhận phòng', 'to arrive at a hotel and give your name at reception; the noun is "check-in"', 'HS2', 'v', 'check in (v), check-in (n), check out (v)', 'Guests usually check in after two o\'clock.', 'check in at reception, check-in time, help guests check in'],
  ['The guest in room ... wants ...', 'Khách phòng ... muốn ...', 'a chunk for a short shift handover note or message to the next team', 'HS2', 'chunk', 'guest (n), want (v)', 'The guest in room 508 wants a taxi at 6 a.m.', 'The guest in room ... needs ...; Room ... is ready; Room ... is not ready'],
  ['start work', 'bắt đầu làm việc', 'to begin your working day; we say "start work at + time"', 'HS2', 'v', 'start (v), start (n)', 'I start work at half past six.', 'start work early, start work at seven, start a shift'],
  ['Have a good shift!', 'Chúc ca làm việc suôn sẻ!', 'a friendly chunk to say to a colleague when you finish and they start', 'HS2', 'chunk', 'shift (n)', 'Here are the keys. Have a good shift!', 'Have a good shift; See you tomorrow; Have a nice day'],
  ['usually', 'thường thường', 'an adverb that means most of the time; it goes before the main verb', 'HS2', 'adv', 'usual (adj), usually (adv)', 'She usually has lunch at twelve.', 'usually start, usually help, usually busy'],
  ['break', 'giờ nghỉ', 'a short time when you stop work to rest or eat', 'HS2', 'n', 'break (n), break (v)', 'We have a break at half past eleven.', 'lunch break, have a break, take a break'],

  ['heritage', 'di sản', 'old buildings, places and traditions that are important for a country', 'HS3', 'n', 'heritage (n), heritage site (n)', 'The city has many heritage buildings.', 'heritage site, cultural heritage, local heritage'],
  ['attraction', 'điểm tham quan', 'a place that many visitors want to see', 'HS3', 'n', 'attract (v), attraction (n), attractive (adj)', 'Ben Thanh Market is a famous attraction.', 'tourist attraction, main attraction, local attraction'],
  ['museum', 'bảo tàng', 'a building where people can see old or important things', 'HS3', 'n', 'museum (n), museums (pl)', 'The museum is open every day.', 'history museum, visit a museum, museum ticket'],
  ['market', 'chợ', 'a place where people buy and sell food, clothes and other things', 'HS3', 'n', 'market (n), market (v)', 'You can buy coffee at the market.', 'local market, night market, food market'],
  ['How do I get to ...?', 'Tôi đi đến ... bằng cách nào?', 'the chunk guests use to ask for directions; staff answer with imperatives', 'HS3', 'chunk', 'get (v), get to (v)', 'Excuse me, how do I get to Ben Thanh Market?', 'How do I get to ...?; Is it far?; Can I walk there?'],
  ["Why don't you visit ...?", 'Sao anh/chị không thử đến ...?', 'a friendly chunk for recommending a place to a guest; followed by the base verb', 'HS3', 'chunk', 'visit (v), visitor (n)', "Why don't you visit the City Museum this afternoon?", "Why don't you try ...?; You can ...; I recommend ..."],
  ['turn left', 'rẽ trái', 'to change direction to the left', 'HS3', 'v', 'turn (v), turn (n), left (adj)', 'Turn left at the traffic lights.', 'turn left at, turn right, take the first left'],
  ['go straight on', 'đi thẳng', 'to continue in the same direction without turning', 'HS3', 'v', 'go (v), straight (adv)', 'Go straight on for five minutes.', 'go straight on for, go straight along, go straight ahead'],
  ['opposite', 'đối diện', 'a preposition meaning on the other side of a street or room from something', 'HS3', 'prep', 'opposite (prep), opposite (adj)', 'The post office is opposite the cathedral.', 'opposite the hotel, directly opposite, just opposite'],
  ['next to', 'bên cạnh', 'a preposition meaning very near, at the side of something', 'HS3', 'prep', 'next (adj), next to (prep)', 'The museum is next to a small park.', 'right next to, next to the bank, next to each other'],
  ["It's about ... minutes on foot.", 'Đi bộ mất khoảng ... phút.', 'a chunk for telling a guest how far a place is; "on foot" means walking', 'HS3', 'chunk', 'foot (n), feet (pl), walk (v)', "Ben Thanh Market? It's about fifteen minutes on foot.", "It's ... minutes on foot; It's ... minutes by taxi; It's not far"],
  ["I'm afraid you can't ...", 'Rất tiếc anh/chị không thể ...', 'a polite chunk for giving a guest bad news or a rule', 'HS3', 'chunk', 'afraid (adj)', "I'm afraid you can't use flash in the museum.", "I'm afraid it's closed; I'm afraid we can't ...; I'm sorry, but ..."],

  ["I'm writing to apply for ...", 'Tôi viết thư này để ứng tuyển ...', 'the standard first sentence of a job application email', 'HS4', 'chunk', 'apply (v), application (n)', "I'm writing to apply for the part-time waiter job.", "I'm writing to apply for the position of ...; I saw your advertisement on ..."],
  ['training', 'đào tạo', 'teaching people the skills for a job', 'HS4', 'n', 'train (v), training (n), trainee (n)', 'New staff get two weeks of training.', 'training course, on-the-job training, staff training'],
  ['experience', 'kinh nghiệm', 'knowledge and skill you get from doing a job', 'HS4', 'n', 'experience (n), experience (v), experienced (adj)', 'I have got some experience in a cafe.', 'work experience, gain experience, experience in'],
  ['apply for', 'ứng tuyển', 'to ask formally for a job or a place on a course', 'HS4', 'v', 'apply (v), application (n), applicant (n)', 'I want to apply for the waiter job.', 'apply for a job, apply for an internship, apply online'],
  ['application', 'đơn ứng tuyển', 'a letter, email or form that asks for a job', 'HS4', 'n', 'apply (v), application (n)', 'Please send your application by Friday.', 'job application, application email, send an application'],
  ['internship', 'kỳ thực tập', 'a short period of work for a student to learn a job', 'HS4', 'n', 'intern (n), internship (n)', 'Vy is doing an internship at Lotus Riverside Hotel.', 'summer internship, do an internship, internship programme'],
  ['skill', 'kỹ năng', 'something you can do well because you learned and practised it', 'HS4', 'n', 'skill (n), skilled (adj)', 'Speaking English is an important skill in hotels.', 'language skills, communication skills, learn a skill'],
  ['I have experience in ...', 'Tôi có kinh nghiệm về ...', 'a chunk for telling an employer what you can already do; followed by a noun or verb-ing', 'HS4', 'chunk', 'experience (n), experienced (adj)', 'I have experience in serving customers.', 'I have some experience in ...; I worked as ... for ...; I completed a course in ...'],
  ['I look forward to hearing from you.', 'Tôi mong nhận được phản hồi từ anh/chị.', 'a polite chunk to close a job application email', 'HS4', 'chunk', 'look forward to (v) + -ing', 'Thank you for your time. I look forward to hearing from you.', 'I look forward to hearing from you; Thank you for your time; Best regards'],
  ['be good at', 'giỏi về', 'a phrase meaning able to do something well; followed by a noun or verb + -ing', 'HS4', 'phr', 'good (adj), better (adj), best (adj)', 'I am good at working in a team.', 'be good at languages, be good at talking to people, be very good at'],
  ['enjoy', 'thích, tận hưởng', 'to like doing something; followed by a noun or verb + -ing', 'HS4', 'v', 'enjoy (v), enjoyable (adj), enjoyment (n)', 'I enjoy meeting guests from other countries.', 'enjoy working, really enjoy, enjoy your stay'],
  ['Would you like me to ...?', 'Anh/chị có muốn tôi ... không?', 'a polite chunk for offering help to a guest or a manager; useful in interviews and on the job', 'HS4', 'chunk', 'would like (v)', 'Would you like me to book a taxi for you?', 'Would you like me to ...?; Can I help you with ...?; Shall I ...?'],
];

// [id, unitId, name, vietnameseName, form, use, useVi, examples, watchOut]
export const GRAMMAR = [
  ['G-HS1', 'HS1', 'Be, there is / there are, have got; a / an', 'Động từ be, there is / there are, have got; mạo từ a / an',
    'I am / he, she, it is / we, you, they are; there is + a / an + singular noun; there are + plural noun; it has got / they have got; a + consonant sound, an + vowel sound',
    'Use be to say who or what something is. Use there is / there are to say what is in a place. Use has got / have got for things a place or person has. Use a / an with jobs and places.',
    'Dùng be để nói ai hoặc cái gì là gì. Dùng there is / there are để nói trong một nơi có gì. Dùng has got / have got để nói một nơi hoặc một người có gì. Dùng a / an trước tên nghề nghiệp và nơi chốn.',
    ['Lotus Riverside is a 4-star hotel.', 'There is a gym on the fifth floor. There are 120 rooms.', 'The hotel has got a swimming pool. Vy is an intern.'],
    "Use 'there are' with plural nouns: 'There are four lifts', not 'There is four lifts'. Use 'an' before a vowel sound: 'an intern', 'an hour', but 'a receptionist'."],
  ['G-HS2', 'HS2', 'Present simple for routines; adverbs of frequency; telling the time', 'Thì hiện tại đơn cho thói quen; trạng từ chỉ tần suất; nói giờ',
    "I / you / we / they start; he / she / it starts; don't / doesn't + verb; always, usually, often, sometimes, never + main verb (after be); at seven o'clock, at half past seven, at a quarter to eight",
    'Use the present simple for things you do every day at work. Use adverbs of frequency to say how often. Use at + time for the time of an action.',
    'Dùng thì hiện tại đơn cho việc làm hằng ngày ở nơi làm việc. Dùng trạng từ tần suất để nói mức độ thường xuyên. Dùng at + giờ để nói thời điểm.',
    ["Quang starts work at seven o'clock.", 'He always smiles at guests. He is never late.', "Ms Lan doesn't work on Sundays."],
    "Add -s after he, she, it: 'She starts', not 'She start'. Put the adverb before the main verb but after be: 'He always wears a uniform', 'He is always on time'."],
  ['G-HS3', 'HS3', "Can / can't; imperatives and prepositions for directions", "Can / can't; câu mệnh lệnh và giới từ chỉ đường",
    "can / can't + base verb; imperative = base verb (Turn left. Go straight on. Don't cross here.); next to, opposite, between, on the corner of, on your left / right",
    "Use can and can't to say what is possible or allowed in a place. Use the imperative to give directions. Use prepositions of place to say where something is.",
    "Dùng can và can't để nói việc gì có thể làm hoặc được phép làm ở một nơi. Dùng câu mệnh lệnh để chỉ đường. Dùng giới từ chỉ nơi chốn để nói vị trí.",
    ['You can take a boat tour in the evening.', "You can't eat inside the museum.", 'Turn left at the traffic lights. The market is opposite the bank.'],
    "No 'to' after can: 'You can buy', not 'You can to buy'. No subject in an imperative: 'Turn left', not 'You turn to left'."],
  ['G-HS4', 'HS4', 'Past simple for experience; like / enjoy / be good at + -ing', 'Thì quá khứ đơn để kể kinh nghiệm; like / enjoy / be good at + V-ing',
    "regular verb + -ed (worked, studied); irregular (went, took, became); didn't + base verb; like / enjoy + verb-ing; be good at + verb-ing",
    'Use the past simple for finished experience at a past time (last summer, in 2025). Use like, enjoy and be good at + -ing to talk about what you like doing and do well.',
    'Dùng quá khứ đơn cho kinh nghiệm đã kết thúc ở một thời điểm trong quá khứ (last summer, in 2025). Dùng like, enjoy và be good at + V-ing để nói điều bạn thích làm và làm tốt.',
    ['Last summer, I worked at a cafe in District 3.', "I took a food hygiene course. I didn't work in a hotel.", 'I enjoy meeting people, and I am good at working in a team.'],
    "After 'didn't' use the base verb: 'I didn't like', not 'I didn't liked'. After enjoy and be good at use -ing: 'enjoy working', not 'enjoy to work'."],
];

// [id, type, unitId, title, minutes, body]
export const LIB = [
  ['R-HSA-01', 'activity', 'HS1', 'Hotel information gap', 20,
    'Target language: there is / there are, has got, Is there...? / Are there...? Task: find out what is in another hotel. Step 1: in pairs, Student A gets a card for Lotus Riverside Hotel (120 rooms, a restaurant, a rooftop bar, a pool, a gym, no spa) and Student B gets a card for Sunny Bay Hotel in Vung Tau (40 rooms, a restaurant, a pool, no bar, a car park). Step 2: each student asks six questions, for example "Is there a gym?", "How many rooms are there?", and answers "Yes, there is." / "No, there isn\'t." Step 3: students complete a table for the other hotel. Step 4: they compare cards and check. Step 5: the class says three differences with "Lotus Riverside has got..., but Sunny Bay hasn\'t got...".'],
  ['R-HSA-02', 'activity', 'HS1', 'Reception role-play cards', 20,
    'Target language: greetings, Is there...?, It is on the ... floor, on your left / right. Task: a guest asks about hotel services. Step 1: the lecturer gives each pair a floor plan of Lotus Riverside Hotel. Step 2: Student A is the receptionist; Student B takes a guest card (for example "You want to swim", "You are hungry at 11 p.m.", "You need a taxi"). Step 3: the guest asks; the receptionist answers with a place and a floor. Step 4: change roles and take a new card. Step 5: two pairs perform; listeners note each floor they hear and check it on the plan.'],
  ['R-HSA-03', 'worksheet', 'HS1', 'A or an? Places, jobs and the sound of the word', 20,
    'Target language: a / an, plural -s, word stress in hotel words. Part A: write a or an before twelve nouns (a receptionist, an intern, a waiter, an hour, a uniform, an email...) and say why: the sound, not the letter, decides. Part B: listen to the lecturer and mark the stressed syllable in ten words (reCEPtion, RESTaurant, reCEPtionist, HOtel, SERvice, ELevator...). Part C: write five sentences about your university with there is / there are and a / an. Swap with a partner and check every a / an and plural.'],

  ['R-HSA-04', 'activity', 'HS2', 'Find someone who: a day in the hotel', 20,
    "Target language: present simple questions (Do you...? What time do you...?), adverbs of frequency, telling the time. Task: each student takes a job card (receptionist, chef, housekeeper, waiter, security officer) with a daily timetable. Step 1: students walk around and ask questions to complete a 'Find someone who...' sheet: starts work before 7 a.m., never works at night, usually has a break at 11:30, always wears a hat. Step 2: they write the name and the time. Step 3: the class reports with 'Minh starts work at a quarter to seven.' The lecturer corrects missing -s and the position of the adverb."],
  ['R-HSA-05', 'activity', 'HS2', 'Role-play cards: meet the team', 15,
    "Target language: I'm..., I work in..., I usually..., I start / finish at... Task: Vy meets staff on her first day. Step 1: Student A is Vy; Student B takes a staff card (Mr Quang, Front Office Supervisor; Ms Lan, Executive Housekeeper; Chef Bao, Head Chef). Step 2: Vy asks three questions: What do you do? What time do you start? What do you usually do in the morning? Step 3: Student B answers from the card. Step 4: change roles. Step 5: Vy tells the class one fact about each person with he / she + verb-s."],
  ['R-HSA-06', 'worksheet', 'HS2', 'Times, frequency and the -s sound', 20,
    "Target language: telling the time, adverbs of frequency, third person -s. Part A: match eight clocks with times (half past six, a quarter to eight, ten past two...). Part B: put the adverb in the right place in eight sentences (He wears always a uniform. -> He always wears a uniform.). Part C: say the -s ending aloud and sort verbs by sound: /s/ starts, works; /z/ cleans, serves; /iz/ finishes, washes. Part D: write a five-sentence routine for a hotel job of your choice."],

  ['R-HSA-07', 'activity', 'HS3', 'Map information gap: where is it?', 25,
    "Target language: imperatives (turn left, go straight on, cross the road), prepositions (next to, opposite, between, on the corner of). Task: two maps of District 1 near the hotel; each map has four places missing. Step 1: Student A asks 'Excuse me, how do I get to the museum?'; Student B gives directions from the hotel. Step 2: Student A follows on the map and writes the place. Step 3: change roles. Step 4: pairs compare maps and find any wrong turns. Step 5: the lecturer checks that no one says 'turn to left' or 'go straight'."],
  ['R-HSA-08', 'activity', 'HS3', 'Concierge role-play cards', 20,
    "Target language: can / can't, You can..., Why don't you...? Task: guests ask for things to do. Step 1: Student A is a receptionist with an attractions sheet; Student B takes a guest card (a family with two children; a guest who likes history; a guest who wants to buy gifts; a guest who has one free evening). Step 2: the receptionist recommends one place and says what guests can and can't do there. Step 3: the receptionist gives simple directions. Step 4: change roles. Listeners tick each correct can / can't."],
  ['R-HSA-09', 'practical', 'HS3', 'Make a mini leaflet', 30,
    "Target language: can / can't, imperatives, prepositions of place. In groups of three, students choose two places near the campus or near their home. Step 1: they write the name, one or two sentences about each place with can / can't and one direction from a fixed point. Step 2: they add a short tip ('Bring water.', 'Don't go at noon.'). Step 3: groups swap leaflets and underline each can, can't and imperative. Step 4: the class votes for the clearest leaflet."],

  ['R-HSA-10', 'activity', 'HS4', 'Career line interviews', 25,
    "Target language: past simple questions and answers (Where did you work? What did you do?), like / enjoy + -ing. Task: each pair gets a career card for a hotel worker (for example: 2019 waiter in Hoi An; 2021 hotel English course; 2022 receptionist in Nha Trang; 2025 Front Office Supervisor). Step 1: Student A interviews Student B about the career with past simple questions. Step 2: Student A draws a time line. Step 3: change roles with a new card. Step 4: pairs tell the class one career in four sentences."],
  ['R-HSA-11', 'activity', 'HS4', 'Job interview role-play cards', 20,
    "Target language: I worked..., I studied..., I enjoy..., I am good at... Task: a short interview for a part-time job at Lotus Riverside Hotel. Step 1: Student A is Mr David Tran (F&B Manager) with four questions: Tell me about yourself. What did you do last summer? What do you enjoy doing? What are you good at? Step 2: Student B answers from a candidate card. Step 3: change roles with a new card. Step 4: the manager says one strong answer and one past-tense mistake."],
  ['R-HSA-12', 'worksheet', 'HS4', 'Past simple bingo and the -ed sound', 20,
    "Target language: past simple forms and pronunciation of -ed. Part A: write the past simple of fifteen verbs (work, study, take, go, become, meet, help, learn...). Part B: sort the regular verbs by the -ed sound: /t/ worked, helped; /d/ cleaned, served; /id/ started, wanted. Part C: past simple bingo: the lecturer says a base verb; students cross out the past form on their card. Part D: write four true sentences about your own experience with last year, in 2025 or when I was at school."],
  ['R-HSA-13', 'worksheet', 'HS1', 'Useful phrases for work: the front desk, the phone and guest chat', 15,
    "Target language: ready-to-use chunks for A1 front-desk work. Front desk: Good morning, welcome to Lotus Riverside Hotel. / How can I help you? / Is there a ...? Yes, there is. / No, there isn't. / It's on the ... floor. / It's on your left. / Let me check that for you. / One moment, please. / Have a nice day. Phone: Good morning, Lotus Riverside Hotel, Vy speaking. How can I help you? / Can you spell that, please? Guest chat (WhatsApp, Zalo or booking-platform chat): Hi, thank you for your message. / Yes, there is a pool. It is open from 6 a.m. to 9 p.m. / See you soon! Practice: Part A: match six guest chat messages ('Hi, is there a gym?', 'Have you got free parking?') with the best reply. Part B: in pairs, one student sends three short guest messages on paper; the other replies in one or two sentences with a chunk from the bank. Part C: say five chunks aloud with a friendly, rising tone."],
  ['R-HSA-14', 'worksheet', 'HS2', 'Useful phrases for work: meeting the team and shift handover', 15,
    "Target language: A1 chunks for the team and the shift. Meeting the team: Hi, I'm ... I'm the new intern. / I work in housekeeping / the front office / the kitchen. / My shift starts at ... / Nice to meet you. Shift handover (spoken or a short message in the team chat): Hi, this is the handover for the morning shift. / The guest in room 508 wants a taxi at 6 a.m. / Room 312 is ready. / Room 415 is not ready. / The lift on the left is not working. / Have a good shift! Practice: Part A: read a messy handover message and put the four notes in time order. Part B: in pairs, Student A finishes the shift and gives three notes; Student B repeats them to check ('So, room 508 wants a taxi at six?'). Part C: write a four-line handover message for the team chat."],
  ['R-HSA-15', 'worksheet', 'HS3', 'Useful phrases for work: directions, recommendations and short review replies', 15,
    "Target language: A2 chunks for the concierge desk, guest chat and online reviews. Desk and chat: How do I get to ...? / Why don't you visit ...? / It's about ... minutes on foot. / Turn left at ... / It's opposite ... / I'm afraid you can't ... / Would you like me to book a taxi? / I can send you a map. Short reply to a positive online review (Booking.com, Google or TripAdvisor style): Dear ..., thank you for your kind review. / We are happy you enjoyed ... / We hope to see you again soon. Practice: Part A: a guest writes on the hotel chat 'Hi, how do I get to the post office? Can I walk?' Write a reply of 30 to 40 words. Part B: read a short four-star review ('Great location, you can walk to the market!') and complete a three-sentence reply from a frame. Part C: compare replies in pairs and underline each chunk."],
  ['R-HSA-16', 'worksheet', 'HS4', 'Useful phrases for work: applications, video interviews and polite offers', 15,
    "Target language: A2 chunks for applying and interviewing. Email: I'm writing to apply for ... / I saw your advertisement on ... / I have experience in ... / I attach my CV. / I look forward to hearing from you. Short video or voice interview: Hello, my name is ... / I'm a ...-year student of Hotel Management at VNU-USSH. / Last year, I worked as ... / I enjoy ...ing, and I'm good at ...ing. / Thank you for your time. On the job, polite offers and simple upselling: Would you like me to ...? / Would you like a river-view room? It's bigger and it's got a balcony. / Can I get you anything else? Practice: Part A: put the chunks of a one-minute video answer in order. Part B: record a 45-second practice answer on your phone and listen for the -ed endings. Part C: in pairs, practise three polite offers at reception and answer 'Yes, please.' or 'No, thank you.'"],
];

export const EXTRA = [
  /* ---------------- HS1, Welcome to Hospitality: Places and Services — be, there is / there are, have got, a / an ---------------- */
  ...USE([
    C('HS1', 'Vocabulary, Place or job?', 'Is it a place in the hotel or a job? Sort the words.', ['place', 'job'],
      [['reception', 0], ['restaurant', 0], ['gym', 0], ['car park', 0], ['receptionist', 1], ['waiter', 1], ['chef', 1], ['housekeeper', 1]],
      'Places are where things happen (reception, restaurant, gym, car park). Jobs are people: we say a receptionist, a waiter, a chef, a housekeeper.'),
    M('HS1', 'Language focus, A or an', "Complete the sentence: 'Vy is ___ intern.'",
      ['a', 'an', 'two', 'are'], 1,
      "'Intern' starts with a vowel sound, so we use 'an'."),
    M('HS1', 'Language focus, There is or there are', "Complete the sentence: 'There ___ 80 seats in Sen Kitchen.'",
      ['is', 'am', 'are', 'be'], 2,
      "'80 seats' is plural, so we use 'there are'."),
    M('HS1', 'Language focus, Has got', "Complete the sentence: 'The hotel ___ a swimming pool and a gym.'",
      ['have got', 'has got', 'is got', 'got has'], 1,
      "'The hotel' is singular (it), so we use 'has got'."),
    M('HS1', 'Vocabulary, Word in context', "Choose the best word: 'Take the ___ to the twelfth floor.'",
      ['lift', 'car park', 'menu', 'waiter'], 0,
      'A lift takes people up and down in a building.'),
    M('HS1', 'Work task, Reply to a guest chat message', "A guest writes on WhatsApp: 'Hi, is there a swimming pool at the hotel?' Which reply is best?",
      ['Hi, thank you for your message. Yes, there is. It is on the fifth floor.', 'Hi, yes, there are. It on the fifth floor.', 'Yes, there is a pools on the fifth floor.', 'No problem. The pool is a fifth floor.'], 0,
      "The best reply is polite, uses 'there is' for one pool and 'on the fifth floor'."),
    O('HS1', 'Genre, Parts of a hotel fact sheet', 'Put the parts of a hotel fact sheet in the usual order.',
      ['Lotus Riverside Hotel: a 4-star hotel in District 1, Ho Chi Minh City.',
        'Rooms: There are 120 rooms. Every room has got free Wi-Fi.',
        'Food and drink: There is a restaurant, Sen Kitchen, and a rooftop bar.',
        'Other services: There is a swimming pool, a gym and a car park.',
        'Contact: Call reception on 028 3822 0000.'],
      'A fact sheet starts with the name and place, then lists rooms, food and drink, other services, and ends with contact details.'),
  ]),
  ...READ('HS1-r', 'Reading, Lotus Riverside Hotel fact sheet',
    `Lotus Riverside Hotel: Fact Sheet

Lotus Riverside Hotel is a 4-star hotel in District 1, Ho Chi Minh City. It is on the Saigon River. Year opened: 2015.

Rooms: There are 120 rooms. There are 80 superior rooms, 32 deluxe river-view rooms and 8 suites. Every room has got free Wi-Fi and a minibar.

Food and drink: There is a restaurant, Sen Kitchen. It has got 80 seats. There is also a bar on the roof: Mây Rooftop Bar.

Other services: There is a swimming pool, a gym and a car park. Room service is open 24 hours.

Staff: There are about 150 staff. The General Manager is Ms Pham Thu Ha.`, [
      M('HS1', 'Main idea', 'What is this text?',
        ['A fact sheet about a hotel', 'An email from a guest', 'A job advertisement', 'A restaurant menu'], 0,
        'It gives short facts about the hotel: rooms, food and drink, services and staff.'),
      M('HS1', 'Specific detail', 'How many suites are there?',
        ['8', '32', '80', '120'], 0,
        "'There are 80 superior rooms, 32 deluxe river-view rooms and 8 suites.'"),
      M('HS1', 'Specific detail', 'Where is Mây Rooftop Bar?',
        ['Next to the gym', 'On the roof', 'In Sen Kitchen', 'In the car park'], 1,
        "'There is also a bar on the roof: Mây Rooftop Bar.'"),
      M('HS1', 'Vocabulary in context', "'Room service is open 24 hours' means room service is open…",
        ['only in the morning', 'only at night', 'all day and all night', 'on Sundays'], 2,
        '24 hours is the whole day and night.'),
    ]),
  ...LISTEN('HS1-l', 'Listening, Where is the gym?',
    `Guest: Good morning. Is there a gym in the hotel?
Vy: Good morning. Yes, there is. The gym is on the fifth floor.
Guest: Great. And is there a swimming pool?
Vy: Yes, there is. The pool is on the fifth floor too. It is next to the gym.
Guest: Is there a restaurant?
Vy: Yes. Sen Kitchen is on the ground floor. It is open from six in the morning.
Guest: And is there a bar?
Vy: Yes, Mây Rooftop Bar. It is on the roof, on the twelfth floor.
Guest: Thank you. Oh, where is the lift?
Vy: The lift is over there, on your left.
Guest: Thanks a lot.
Vy: You're welcome. Have a nice day.`, [
      M('HS1', 'Gist', 'What does the guest want?',
        ['To book a room', 'To know about places in the hotel', 'To pay the bill', 'To order room service'], 1,
        'The guest asks about the gym, the pool, the restaurant, the bar and the lift.'),
      M('HS1', 'Detail', 'Where is the gym?',
        ['On the ground floor', 'On the fifth floor', 'On the twelfth floor', 'On the roof'], 1,
        "'The gym is on the fifth floor.'"),
      M('HS1', 'Detail', 'Where is Sen Kitchen?',
        ['On the ground floor', 'Next to the gym', 'On the roof', 'On the fifth floor'], 0,
        "'Sen Kitchen is on the ground floor.'"),
      M('HS1', 'Detail', 'Where is the lift?',
        ['On the right', 'On the fifth floor', 'On the left', 'Next to the pool'], 2,
        "'The lift is over there, on your left.'"),
    ]),
  ...SPEAK('HS1', 'Speaking, What is there in the hotel?',
    "You are Vy at reception. A new guest asks: 'What is there in the hotel?' Talk for 30 to 45 seconds.\n• Say the name of the hotel and where it is.\n• Say three places or services in the hotel.\n• Say where they are (which floor).\nUse: there is / there are, has got.\nNotes: Lotus Riverside Hotel, District 1; restaurant Sen Kitchen, ground floor; pool and gym, fifth floor; bar on the roof; free Wi-Fi in every room.",
    'Welcome to Lotus Riverside Hotel. It is a 4-star hotel in District 1. There is a restaurant, Sen Kitchen. It is on the ground floor. There is a swimming pool and a gym. They are on the fifth floor. There is also a bar on the roof. Every room has got free Wi-Fi. Have a nice stay!',
    ['Language: uses there is / there are and has got correctly (at least three times)', 'Task: says the hotel name and at least three places or services with their floor', 'Delivery: short clear sentences; says floor numbers clearly']),
  ...WRITE('HS1', 'Writing, A short hotel fact sheet',
    'Sunny Bay Hotel is a small hotel in Vung Tau. The manager asks you to write a short fact sheet in English for its website. Write 40 to 60 words.\nUse: there is / there are, has got, a / an.\nNotes: 3-star; near the beach; 40 rooms; free Wi-Fi in every room; one restaurant (Vietnamese food); swimming pool; free car park; no gym; reception open 24 hours.',
    'Sunny Bay Hotel is a 3-star hotel in Vung Tau. It is near the beach. There are 40 rooms. Every room has got free Wi-Fi. There is a restaurant with Vietnamese food. There is also a swimming pool and a free car park. There isn\'t a gym. Reception is open 24 hours.',
    ['Language: there is / there are, has got and a / an used correctly', 'Task: includes the name, place, rooms and at least three services from the notes', 'Organisation: short fact-sheet sentences in a clear order (place, rooms, services)'], 50),

  /* ---------------- HS2, My Job in the Hotel Team — present simple for routines, adverbs of frequency, telling the time ---------------- */
  ...USE([
    C('HS2', 'Vocabulary, Who does it?', 'Which person does each job? Sort the phrases.', ['receptionist', 'housekeeper', 'chef'],
      [['checks guests in', 0], ['gives guests the room key', 0], ['answers the phone at the front desk', 0], ['cleans the rooms', 1], ['changes the towels', 1], ['cooks the soup', 2], ['makes the sauces', 2]],
      'A receptionist works at the front desk with guests; a housekeeper cleans and tidies rooms; a chef cooks in the kitchen.'),
    M('HS2', 'Language focus, Present simple -s', "Complete the sentence: 'Quang ___ work at seven o'clock.'",
      ['start', 'starts', 'starting', 'is start'], 1,
      "With he, she or it, the present simple verb takes -s: 'starts'."),
    M('HS2', 'Language focus, Adverb position', 'Choose the correct sentence.',
      ['He wears always a uniform.', 'Always he wear a uniform.', 'He always wears a uniform.', 'He always wear a uniform.'], 2,
      "The adverb goes before the main verb, and 'he' needs 'wears'."),
    M('HS2', 'Language focus, Negative', "Complete the sentence: 'Ms Lan ___ work on Sundays.'",
      ["don't", "doesn't", "isn't", 'not'], 1,
      "With he, she or it, the negative is 'doesn't' + base verb."),
    M('HS2', 'Language focus, Telling the time', "The clock says 7:45. What time is it?",
      ['A quarter past seven', 'Half past seven', 'A quarter to eight', 'A quarter to seven'], 2,
      "7:45 is fifteen minutes before eight: 'a quarter to eight'."),
    M('HS2', 'Work task, Shift handover message', "Vy writes a handover in the team chat. Which note is correct?",
      ['The guest in room 508 wants a taxi at six o\'clock.', 'The guest in room 508 want a taxi at six o\'clock.', 'The guest in room 508 wants a taxi on six o\'clock.', 'The guest in room 508 is want a taxi at six o\'clock.'], 0,
      "'The guest' is he or she, so the verb takes -s (wants); we say 'at' + time."),
    O('HS2', 'Genre, Parts of a staff profile', 'Put the parts of a staff profile in the usual order.',
      ['Name and job: Mr Le Minh Quang, Front Office Supervisor.',
        'Workplace and team: He works at reception. He has got a team of ten receptionists.',
        'Daily routine: He starts work at seven and finishes at three.',
        'Habits: He always smiles at guests and he is never late.',
        "Quote: 'I love my job. Every day is different.'"],
      'A staff profile gives the name and job, the workplace and team, the daily routine, habits, and ends with a short quote.'),
  ]),
  ...READ('HS2-r', 'Reading, Staff profile: Mr Le Minh Quang',
    `Meet Our Team: Mr Le Minh Quang, Front Office Supervisor

Quang works at reception. He has got a team of ten receptionists. He usually starts work at seven o'clock in the morning and finishes at three in the afternoon.

Every morning, he checks the guest list with his team. He often helps guests with taxis and tours. He always smiles at guests, and he is never late.

Quang has a break at half past eleven. He eats lunch in the staff room, not at reception. He doesn't work on Sundays. On Sundays he plays football with his son.

Quang says: 'I love my job. Every day is different.'`, [
      M('HS2', 'Main idea', 'What is the text about?',
        ["A receptionist's holiday", "One staff member's job and day", 'How to book a taxi', 'The hotel restaurant'], 1,
        'It is a staff profile: it describes Quang, his job and his daily routine.'),
      M('HS2', 'Specific detail', 'What time does Quang usually start work?',
        ['At three o\'clock', 'At half past eleven', "At seven o'clock", 'At ten o\'clock'], 2,
        "'He usually starts work at seven o'clock in the morning.'"),
      M('HS2', 'Specific detail', 'Where does Quang eat lunch?',
        ['At reception', 'In the staff room', 'In Sen Kitchen', 'At home'], 1,
        "'He eats lunch in the staff room, not at reception.'"),
      M('HS2', 'Vocabulary in context', "'He is never late' means he…",
        ['is always on time', 'is sometimes late', 'often comes late', 'never comes to work'], 0,
        'Never late means he always arrives on time.'),
      M('HS2', 'True or false', 'Which sentence is true?',
        ['Quang works on Sundays.', 'Quang has got a team of ten receptionists.', 'Quang finishes work at seven.', 'Quang never helps guests with tours.'], 1,
        "'He has got a team of ten receptionists.'"),
    ]),
  ...LISTEN('HS2-l', 'Listening, Ms Lan meets Vy',
    `Hello, Vy. Welcome to housekeeping. I'm Lan. I'm the Executive Housekeeper. My team cleans the guest rooms. We start work at eight o'clock. First, we have a short meeting. Then we clean the rooms. A room attendant usually cleans twelve rooms a day. We always wear a uniform, and we never use our phones in guest rooms. We have a break at half past eleven. We finish work at half past four. Saturday is a busy day, so we often work late on Saturdays. Any questions? No? Good. Let's go!`, [
      M('HS2', 'Gist', 'Who is speaking?',
        ['A guest', 'The Head Chef', 'The Executive Housekeeper', 'A receptionist'], 2,
        "'I'm Lan. I'm the Executive Housekeeper.'"),
      M('HS2', 'Detail', 'What time does the team start work?',
        ["At seven o'clock", "At eight o'clock", 'At half past eleven', 'At half past four'], 1,
        "'We start work at eight o'clock.'"),
      M('HS2', 'Detail', 'What do they do first?',
        ['They clean the rooms.', 'They have a break.', 'They have a short meeting.', 'They meet guests.'], 2,
        "'First, we have a short meeting. Then we clean the rooms.'"),
      M('HS2', 'Detail', 'When do they often work late?',
        ['On Mondays', 'On Saturdays', 'On Sundays', 'Every day'], 1,
        "'Saturday is a busy day, so we often work late on Saturdays.'"),
    ]),
  ...SPEAK('HS2', 'Speaking, Introduce yourself to the team',
    "It is your first day at Lotus Riverside Hotel. Choose a job: receptionist, waiter or room attendant. Introduce yourself to your team. Talk for 30 to 45 seconds.\n• Say your name and your job.\n• Say what time you start and finish work.\n• Say two things you do every day, with always, usually or often.\nIf you need ideas: waiter at Sen Kitchen; start 10:30, finish 7:00; set the tables, take orders, always smile at guests.",
    "Hello, everyone. My name is Nam. I'm a waiter at Sen Kitchen. I start work at half past ten and I finish at seven o'clock. First, I set the tables. Then I usually take orders and bring food to the guests. I always smile at guests. I have a break at three o'clock. Nice to meet you all!",
    ['Language: present simple and at least two adverbs of frequency used correctly', 'Task: gives name, job, start and finish times, and two daily tasks', 'Delivery: clear times; short sentences at a steady pace']),
  ...WRITE('HS2', 'Writing, A staff profile',
    "Write a short profile of a waiter for the hotel newsletter 'Meet Our Team'. Write 40 to 60 words.\nUse: present simple (-s), always / usually / often / never, at + time.\nNotes: Pham Van Tuan; waiter at Sen Kitchen; team of eight waiters; starts 10:30, finishes 7:00 p.m.; sets the tables, takes orders; always friendly; never works on Mondays; quote: 'I love talking to guests.'",
    "Meet Our Team: Pham Van Tuan, Waiter\n\nTuan works at Sen Kitchen. He is in a team of eight waiters. He starts work at half past ten and finishes at seven. He sets the tables and takes orders. He is always friendly. He never works on Mondays. Tuan says: 'I love talking to guests.'",
    ['Language: present simple with -s and adverbs of frequency in the right place', 'Task: includes name, job, times, two daily tasks and a quote', 'Organisation: follows the profile order: name and job, team, routine, habits, quote'], 50),

  /* ---------------- HS3, Local Heritage and Things to Do — can / can't, imperatives and prepositions for directions ---------------- */
  ...USE([
    C('HS3', 'Vocabulary, Direction or position?', 'Does the phrase tell you how to go (direction) or where a place is (position)? Sort the phrases.', ['direction', 'position'],
      [['turn left', 0], ['go straight on', 0], ['cross the road', 0], ['take the second right', 0], ['next to the bank', 1], ['opposite the market', 1], ['between the cafe and the hotel', 1], ['on the corner', 1]],
      'Directions are imperatives that tell you how to move (turn, go, cross, take). Positions use prepositions to say where a place is (next to, opposite, between, on the corner).'),
    M('HS3', 'Language focus, Imperative', 'Choose the correct direction.',
      ['Turning left at the traffic lights.', 'Turn left at the traffic lights.', 'You to turn left at the traffic lights.', 'Turns left at the traffic lights.'], 1,
      'An imperative uses the base verb with no subject: Turn left.'),
    M('HS3', 'Language focus, Prepositions', "The post office is on one side of the street. The cathedral is on the other side. 'The post office is ___ the cathedral.'",
      ['opposite', 'between', 'under', 'in'], 0,
      "'Opposite' means on the other side of the street."),
    M('HS3', 'Language focus, Can', "Complete the leaflet: 'You ___ buy coffee and souvenirs at the market.'",
      ['can to', 'cans', 'can', 'are can'], 2,
      "'Can' is followed by the base verb, with no 'to' and no -s."),
    M('HS3', 'Work task, Reply to an online review', "A guest writes in an online review: 'Great location! We walked to the market every day.' Which reply sentence is best?",
      ['Thank you for your kind review. We are happy you enjoyed our location.', 'Thanks. You can to walk to the market.', 'Thank you for your kind review. Walk to the market is good.', 'Why you don\'t visit the market again?'], 0,
      'A review reply thanks the guest and repeats the good point politely, with correct grammar.'),
    M('HS3', 'Work task, Reply to a Zalo message', "A guest asks on Zalo: 'Can I take photos in the museum?' The rule is: no flash. Which reply is best?",
      ["Yes, you can, but I'm afraid you can't use flash.", "Yes, you can, but you can't to use flash.", 'Yes, you can take, but no can flash.', "No, you can't take photos."], 0,
      "'I'm afraid you can't ...' gives the rule politely; there is no 'to' after can't."),
    O('HS3', 'Genre, Parts of a guest information leaflet', 'Put the parts of a guest information leaflet in the usual order.',
      ['Things to Do near Lotus Riverside Hotel',
        'Welcome to District 1! Here are some ideas for your stay.',
        'Bach Dang Wharf: Turn right at the main entrance and go straight on. You can take a boat tour.',
        'Ben Thanh Market: You can buy coffee, clothes and souvenirs.',
        'Tip: Keep your bag in front of you in busy places.',
        'Need help? Ask at reception. We can book a taxi or a tour for you.'],
      'A leaflet has a title, a short welcome, one section for each place with directions and what you can do, a practical tip, and an offer of help.'),
  ]),
  ...READ('HS3-r', 'Reading, Things to Do near Lotus Riverside Hotel',
    `Things to Do near Lotus Riverside Hotel

Welcome to District 1! Here are some ideas for your stay.

Bach Dang Wharf: Walk along the river from the hotel. Turn right at the main entrance and go straight on for five minutes. You can take a boat tour in the evening.

Ben Thanh Market: This famous market is about fifteen minutes on foot. You can buy coffee, clothes and souvenirs. Please keep your bag in front of you in busy places.

Central Post Office: This beautiful building is opposite the cathedral. It is more than 100 years old. You can send postcards to your family from here.

Ho Chi Minh City Museum: Learn about the history of the city. The museum is open every day. You can't eat or drink inside.

Need help? Ask at reception. We can book a taxi or a tour for you.`, [
      M('HS3', 'Main idea', 'What is the purpose of the leaflet?',
        ['To give guests ideas for places to visit', 'To sell hotel rooms', 'To explain hotel rules', 'To find new staff'], 0,
        "'Here are some ideas for your stay.' Each section is a place to visit."),
      M('HS3', 'Specific detail', 'How do you get to Bach Dang Wharf from the hotel?',
        ['Turn left and take a taxi', 'Turn right and go straight on', 'Cross the road at the market', 'Take a boat from the hotel'], 1,
        "'Turn right at the main entrance and go straight on for five minutes.'"),
      M('HS3', 'Specific detail', 'What can you do at the Central Post Office?',
        ['Take a boat tour', 'Buy clothes', 'Send postcards', 'Learn about history'], 2,
        "'You can send postcards to your family from here.'"),
      M('HS3', 'Specific detail', "What can't you do in the museum?",
        ['Eat or drink', 'Visit on Monday', 'Learn about the city', 'Buy a ticket'], 0,
        "'You can't eat or drink inside.'"),
      M('HS3', 'Vocabulary in context', "'Fifteen minutes on foot' means fifteen minutes…",
        ['by taxi', 'walking', 'by boat', 'by bus'], 1,
        "'On foot' means walking."),
    ]),
  ...LISTEN('HS3-l', 'Listening, How do I get to the museum?',
    `Guest: Excuse me. I want to visit the Ho Chi Minh City Museum. Can I walk there?
Vy: Yes, you can. It's about ten minutes on foot.
Guest: Great. How do I get there?
Vy: Go out of the main entrance and turn left. Go straight on for two blocks. At the traffic lights, turn right. Then go straight on. The museum is on your left, next to a small park.
Guest: So, left, then straight on, then right at the traffic lights.
Vy: That's right. Here is a map. I can draw the way for you.
Guest: Thank you. Can I take photos in the museum?
Vy: Yes, you can, but you can't use flash.
Guest: OK. Is it open today? It's Monday.
Vy: Yes, it's open every day from eight in the morning to five in the afternoon.
Guest: Perfect. And can I buy a ticket there?
Vy: Yes, you can buy a ticket at the door.
Guest: Thank you very much.
Vy: You're welcome. Enjoy the museum!`, [
      M('HS3', 'Gist', 'What does the guest want?',
        ['To book a boat tour', 'Directions to the museum', 'A table at Sen Kitchen', 'A taxi to the airport'], 1,
        "'I want to visit the Ho Chi Minh City Museum... How do I get there?'"),
      M('HS3', 'Detail', 'What does the guest do first after the main entrance?',
        ['Turn right', 'Turn left', 'Cross the road', 'Go to the traffic lights'], 1,
        "'Go out of the main entrance and turn left.'"),
      M('HS3', 'Detail', 'Where is the museum?',
        ['Opposite the hotel', 'Next to a small park', 'Between two banks', 'On the corner of the market'], 1,
        "'The museum is on your left, next to a small park.'"),
      M('HS3', 'Detail', 'What is not allowed in the museum?',
        ['Taking photos', 'Buying tickets', 'Using flash', 'Walking'], 2,
        "'You can take photos, but you can't use flash.'"),
    ]),
  ...SPEAK('HS3', 'Speaking, Recommend a place and give directions',
    "A guest at Lotus Riverside Hotel has a free afternoon and asks you for an idea. Talk for 45 to 60 seconds.\n• Recommend one place near the hotel.\n• Say two things the guest can do there and one thing they can't do.\n• Give simple directions from the hotel.\nNotes: Ben Thanh Market; 15 minutes on foot; buy coffee, clothes, souvenirs; try street food; can't pay by card at some small shops; turn left at the main entrance, go straight on, turn right at the second traffic lights, the market is opposite a big bus station.",
    "Why don't you visit Ben Thanh Market? It is about fifteen minutes on foot. You can buy coffee, clothes and souvenirs, and you can try street food. But you can't pay by card at some small shops, so take some cash. Go out of the main entrance and turn left. Go straight on, and turn right at the second traffic lights. The market is opposite a big bus station. Enjoy your afternoon!",
    ["Language: can / can't and imperatives used correctly; at least two prepositions of place", 'Task: recommends one place, says what the guest can and can\'t do, and gives clear directions', 'Delivery: clear and steady; directions in a logical order']),
  ...WRITE('HS3', 'Writing, A guest information leaflet',
    "Write a short guest leaflet for Lotus Riverside Hotel about two places to visit in the evening. Write 70 to 90 words.\nUse: can / can't, imperatives, prepositions (next to, opposite, on the corner of).\nNotes: Nguyen Hue Walking Street: 5 minutes on foot; turn left at the main entrance, go straight on; walk, watch street music, take photos; can't ride a motorbike on the street. Mây Rooftop Bar: in the hotel, 12th floor; drinks and river views; open 5 p.m. to midnight; can't wear swimwear. End with an offer of help from reception.",
    "Evenings near Lotus Riverside Hotel\n\nNguyen Hue Walking Street: The street is five minutes on foot. Turn left at the main entrance and go straight on. You can walk, listen to street music and take photos. You can't ride a motorbike on the street.\n\nMây Rooftop Bar: The bar is on the twelfth floor of our hotel. You can enjoy a drink and beautiful river views. It is open from 5 p.m. to midnight. You can't wear swimwear in the bar.\n\nNeed help? Please ask at reception.",
    ["Language: can / can't, imperatives and prepositions used accurately", 'Task: includes both places with directions or location, what guests can and can\'t do, and an offer of help', 'Organisation: title, one short section per place, closing line'], 80),

  /* ---------------- HS4, Careers and Training in Hospitality — past simple for experience, like / enjoy / be good at + -ing ---------------- */
  ...USE([
    C('HS4', 'Language focus, Regular or irregular?', 'Is the past simple form regular (-ed) or irregular? Sort the verbs.', ['regular (-ed)', 'irregular'],
      [['worked', 0], ['studied', 0], ['helped', 0], ['completed', 0], ['went', 1], ['took', 1], ['became', 1], ['met', 1]],
      'Regular verbs add -ed (work-worked, study-studied). Irregular verbs change form (go-went, take-took, become-became, meet-met).'),
    M('HS4', 'Language focus, Past simple', "Complete the sentence: 'Last summer, I ___ at a cafe in District 3.'",
      ['work', 'worked', 'working', 'am work'], 1,
      "'Last summer' is a finished past time, so we use the past simple: worked."),
    M('HS4', 'Language focus, Past negative', "Complete the sentence: 'I ___ like the early mornings.'",
      ["didn't", "don't liked", "wasn't", 'not'], 0,
      "The past negative is didn't + base verb: 'I didn't like'."),
    M('HS4', 'Language focus, Enjoy + -ing', "Complete the sentence: 'I enjoy ___ to guests from other countries.'",
      ['talk', 'to talking', 'talked', 'talking'], 3,
      "After 'enjoy' we use verb + -ing: 'enjoy talking'."),
    M('HS4', 'Language focus, Be good at', "Complete the sentence: 'I am good ___ working in a team.'",
      ['in', 'at', 'for', 'on'], 1,
      "We say 'be good at' + noun or verb-ing."),
    M('HS4', 'Work task, A polite offer', "A guest says: 'I need to go to the airport at 5 a.m.' Which reply is best?",
      ['Would you like me to book a taxi for you?', 'Would you like me book a taxi for you?', 'Do you like me to book a taxi for you?', 'You want I book a taxi?'], 0,
      "'Would you like me to + base verb ...?' is the polite way to offer help."),
    O('HS4', 'Genre, Parts of a job application email', 'Put the parts of a job application email in the usual order.',
      ['Subject: Application for part-time waiter, Sen Kitchen',
        'Dear Mr Tran,',
        'I am writing to apply for the part-time waiter job at Sen Kitchen.',
        'I am a second-year student of Hotel Management. Last summer, I worked at a cafe.',
        'I enjoy meeting people, and I am good at working in a team.',
        'I am free in the evenings and at weekends. I attach my CV.',
        'Best regards, Tran Bao Ngoc'],
      'An application email has a subject line, a greeting, the reason for writing, education and experience, skills and interests, availability and a polite closing, then the sign-off.'),
  ]),
  ...READ('HS4-r', 'Reading, An application for a part-time job',
    `Subject: Application for part-time waiter, Sen Kitchen

Dear Mr Tran,

I am writing to apply for the part-time waiter job at Sen Kitchen. I saw the advertisement on the Lotus Riverside Hotel website.

My name is Tran Bao Ngoc. I am a second-year student of Hotel Management at VNU-USSH. Last summer, I worked at a cafe in District 3 for three months. I served drinks, took orders and cleaned tables. I also completed a food hygiene course in May.

I enjoy meeting people from different countries, and I am good at working in a team. I can speak English and a little Korean. I like learning new things, and I want to learn more about restaurant service.

I am free in the evenings and at weekends. I attach my CV. Thank you for your time, and I look forward to hearing from you.

Best regards,
Tran Bao Ngoc`, [
      M('HS4', 'Main idea', 'Why is Ngoc writing?',
        ['To book a table at Sen Kitchen', 'To apply for a job', 'To complain about a waiter', 'To ask about a hygiene course'], 1,
        "'I am writing to apply for the part-time waiter job at Sen Kitchen.'"),
      M('HS4', 'Specific detail', 'Where did Ngoc work last summer?',
        ['At a hotel in Da Lat', 'At Sen Kitchen', 'At a cafe in District 3', 'At a school'], 2,
        "'Last summer, I worked at a cafe in District 3 for three months.'"),
      M('HS4', 'Specific detail', 'What course did she complete?',
        ['A Korean course', 'A food hygiene course', 'A cooking course', 'A computer course'], 1,
        "'I also completed a food hygiene course in May.'"),
      M('HS4', 'Specific detail', 'When is Ngoc free to work?',
        ['Every morning', 'In the evenings and at weekends', 'Only on Mondays', 'In the afternoons'], 1,
        "'I am free in the evenings and at weekends.'"),
      M('HS4', 'Vocabulary in context', "'I attach my CV' means Ngoc…",
        ['sends her CV with the email', 'will bring her CV later', 'has not got a CV', 'wants a CV from Mr Tran'], 0,
        'To attach a file means to send it with the email.'),
    ]),
  ...LISTEN('HS4-l', 'Listening, Ms Ha talks about her career',
    `Good afternoon, everyone, and welcome to your internship. I'm Pham Thu Ha, the General Manager. Let me tell you a little about my career. When I was a student, I worked as a waitress in a small hotel in Da Lat. I didn't like the early mornings, but I really enjoyed talking to guests. After university, I moved to Hanoi and got a job as a receptionist in a big hotel. I studied English in the evenings, and three years later, I became Front Office Supervisor. Then I worked in sales and events for four years. In 2015, I came to Lotus Riverside Hotel as Assistant Manager, and I became General Manager in 2020. So, my advice for you? Take every training course you can. Learn a language. And be good at listening: listen to guests and listen to your team. Now, Mr Quang will show you the front office.`, [
      M('HS4', 'Gist', 'What is Ms Ha mainly talking about?',
        ['The hotel rooms', 'Her career', 'A new menu', 'The rules for interns'], 1,
        "'Let me tell you a little about my career.'"),
      M('HS4', 'Detail', 'What was her first job?',
        ['A receptionist in Hanoi', 'A waitress in Da Lat', 'A chef in Hue', 'A sales manager'], 1,
        "'When I was a student, I worked as a waitress in a small hotel in Da Lat.'"),
      M('HS4', 'Detail', 'What did she study in the evenings?',
        ['Cooking', 'Korean', 'English', 'Accounting'], 2,
        "'I studied English in the evenings.'"),
      M('HS4', 'Detail', "What didn't she like as a waitress?",
        ['Talking to guests', 'The early mornings', 'The uniform', 'Her manager'], 1,
        "'I didn't like the early mornings, but I really enjoyed talking to guests.'"),
      M('HS4', 'Detail', 'Which piece of advice does she give?',
        ['Change jobs every year', 'Take every training course', 'Never work in sales', 'Work only in big hotels'], 1,
        "'Take every training course you can.'"),
    ]),
  ...SPEAK('HS4', 'Speaking, Tell me about yourself',
    "Lotus Riverside Hotel asks applicants to send a short video interview. The first question on the screen is: 'Tell me about yourself.' Record your answer: talk for 45 to 60 seconds and look at the camera.\n• Say your name and what you study.\n• Say one past experience (a job, a course or a project) with the past simple.\n• Say what you enjoy doing and what you are good at.\nIf you need ideas: last year, a part-time job at a bubble tea shop; took orders, made drinks; an English course in 2025; enjoy meeting people; good at working fast.",
    "My name is Lan Anh. I am a first-year student of Hotel Management. Last year, I had a part-time job at a bubble tea shop. I took orders and made drinks. I also completed an English course in 2025. I enjoy meeting new people, and I am good at working fast. I want to learn more about hotel work, so I am very interested in this job.",
    ['Language: past simple for experience and like / enjoy / be good at + -ing used correctly', 'Task: gives name, studies, one past experience, and what they enjoy and are good at', 'Delivery: clear past-tense endings; steady pace']),
  ...WRITE('HS4', 'Writing, A job application email',
    "Lotus Riverside Hotel needs a summer trainee for the front office. Write an email to Mr Le Minh Quang, Front Office Supervisor, to apply. Write 70 to 90 words.\nUse: past simple, enjoy / like / be good at + -ing, I am writing to apply for...\nNotes: second-year Hotel Management student at VNU-USSH; last year: volunteer guide at a museum for two months (helped visitors, answered questions); completed a computer course; enjoy talking to people; good at using computers; free from June to August; CV attached.",
    "Subject: Application for summer front office trainee\n\nDear Mr Quang,\n\nI am writing to apply for the summer front office trainee position. I am a second-year Hotel Management student at VNU-USSH.\n\nLast year, I worked as a volunteer guide at a museum for two months. I helped visitors and answered their questions. I also completed a computer course. I enjoy talking to people, and I am good at using computers.\n\nI am free from June to August. I attach my CV. I look forward to hearing from you.\n\nBest regards,\nNguyen Minh Chau",
    ['Language: past simple and enjoy / be good at + -ing used accurately', 'Task: includes the reason for writing, studies, past experience, skills, availability and CV', 'Organisation: subject line, greeting, short paragraphs in order, polite closing and sign-off'], 80),
];

// Lesson plans (same fields as mkt-lessons.js plus homework). A1 lessons about 65 minutes, A2 about 75.
export const LESSONS = {
  HS1: {
    minutes: { leadIn: 5, vocab: 8, model: 8, genre: 6, language: 10, listening: 8, speaking: 8, writing: 9, check: 3 },
    leadIn: "Vy is a student of Hotel Management. Today is her first day as an intern at Lotus Riverside Hotel. A guest asks her: 'Is there a gym here?' Vy needs to know the places and services in the hotel. Today you will learn to say what there is in a hotel, and at the end of the class you will write a short hotel fact sheet. Today's language: be, there is / there are, has got, a / an.",
    discussion: [
      "Think of a hotel you know. What is there in the hotel? Start with 'There is a ...'",
      "How many floors has your university building got? Answer with 'It has got ...'",
      "What job do you want in a hotel? Answer with 'I want to be a / an ...'",
    ],
    genreMoves: [
      ['Name and place', 'Tell the reader what the hotel is and where it is', 'X is a 4-star hotel in ..., It is on / near ...'],
      ['Rooms', 'Say how many rooms there are and what is in them', 'There are ... rooms, Every room has got ...'],
      ['Food and drink', 'Name the restaurant and bar', 'There is a restaurant, ..., It has got ... seats'],
      ['Other services', 'List the other places and services', 'There is a pool, a gym and ..., Room service is open ...'],
      ['Contact', 'Tell the reader how to ask questions or book', 'Call reception on ..., Email ...'],
    ],
    genreNote: 'A fact sheet is a short list of facts for guests and travel agents. It uses headings, very short sentences and the present simple. It does not tell a story or give opinions: just name, place, rooms, food and drink, services and contact.',
    speakingPrep: "You have 2 minutes to plan. Draw a simple hotel with three floors. Write one place on each floor (restaurant, pool, bar). Do not write sentences. Useful language: Welcome to ..., There is a ..., It is on the ... floor, Every room has got ..., Have a nice stay!",
    speakingFollowUp: "Listen to your partner again. Did they say 'there are' for plural places? Did they say the floor numbers clearly (first, fifth, twelfth)? Say one sentence again together.",
    writingFrame: [
      'Name and place: Sunny Bay Hotel is a ...-star hotel in ... It is near ...',
      'Rooms: There are ... rooms. Every room has got ...',
      'Food and drink: There is a ...',
      "Other services: There is also ... There isn't a ...",
    ],
    checklist: [
      "I used 'there is' with one thing and 'there are' with plural things.",
      "I used 'has got' with 'the hotel' or 'every room'.",
      "I used 'a' and 'an' correctly.",
      'My fact sheet has the name, place, rooms and at least three services.',
      'My text is 40 to 60 words, with short sentences.',
    ],
    homework: [
      'Workbook (15 min): finish the HS1 sort, order and multiple-choice items in your Workbook before the next class.',
      'Flashcards (10 min): study the 12 HS1 words and chunks (EN-VI) until you know them all; say each word aloud.',
      "Recorded speaking (5 min): record 30 seconds as Vy at reception: 'Welcome to Lotus Riverside Hotel. There is ...' and upload it.",
      'Real world (10 min): find the English website of one hotel in Vietnam. Write five services it has got, for example: There is a spa.',
    ],
  },

  HS2: {
    minutes: { leadIn: 5, vocab: 8, model: 8, genre: 6, language: 10, listening: 8, speaking: 8, writing: 10, check: 3 },
    leadIn: "Vy meets the people in the hotel team: Mr Quang at reception, Ms Lan in housekeeping and Chef Bao in the kitchen. The hotel newsletter has a page called 'Meet Our Team'. Today you will read a staff profile and learn to talk about a working day, and at the end of the class you will write a short staff profile. Today's language: present simple (he starts, she doesn't work), always / usually / often / never, telling the time.",
    discussion: [
      "What time do you usually get up on a school day? Answer with 'I usually get up at ...'",
      "What do you always do before class? What do you never do? Use always and never.",
      "Which hotel job do you like: receptionist, chef or housekeeper? What does that person do every day?",
    ],
    genreMoves: [
      ['Name and job', 'Tell the reader who the person is', 'Meet ..., Front Office Supervisor'],
      ['Workplace and team', 'Say where the person works and with whom', 'He works at ..., She has got a team of ...'],
      ['Daily routine', 'Describe the working day with times', 'He starts work at ..., Every morning he ..., He finishes at ...'],
      ['Habits', 'Say how often the person does things', 'She always ..., He is never ..., He often ...'],
      ['Quote', 'Finish with the person\'s own words', "... says: 'I love my job.'"],
    ],
    genreNote: "A staff profile is a short, friendly text in a newsletter or on a notice board. It helps staff and guests know the team. It uses the present simple with he or she, so watch the -s ending. Keep it short and positive and end with a quote.",
    speakingPrep: "You have 2 minutes to plan. Choose your job. Write three times on a note: start, break, finish. Write two tasks. Add one adverb: always, usually or often. Useful language: Hello, everyone, My name is ..., I'm a ..., I start work at ..., I usually ..., I always ..., Nice to meet you all!",
    speakingFollowUp: "Tell the class one thing about your partner: 'Nam starts work at half past ten.' Did you add -s? Did you put the adverb before the verb?",
    writingFrame: [
      'Title: Meet Our Team: ..., Waiter',
      'Workplace and team: Tuan works at ... He is in a team of ...',
      'Routine: He starts work at ... and finishes at ... He ...',
      'Habits: He is always ... He never ...',
      "Quote: Tuan says: '...'",
    ],
    checklist: [
      "I added -s to the verbs after he or she (He starts, He sets).",
      'I put always, usually, often and never before the main verb, but after is.',
      "I wrote the times in words or with 'at' (at half past ten).",
      'My profile follows the order: name and job, team, routine, habits, quote.',
      'My text is 40 to 60 words.',
    ],
    homework: [
      'Workbook (15 min): finish the HS2 sort, order and multiple-choice items in your Workbook before the next class.',
      'Flashcards (10 min): study the 12 HS2 words; write one sentence with each adverb of frequency.',
      "Writing (10 min): write 40 to 50 words about your own day as a student: 'I usually get up at ...'",
      'Real world (10 min): find a hotel staff profile or a job page on a hotel website. Write the job name and three things the person does every day.',
    ],
  },

  HS3: {
    minutes: { leadIn: 6, vocab: 8, model: 10, genre: 7, language: 11, listening: 9, speaking: 9, writing: 11, check: 4 },
    leadIn: "Guests at Lotus Riverside Hotel often ask Vy: 'What can I do near here?' and 'How do I get there?' District 1 has got markets, museums and old buildings, and the river is next to the hotel. Today you will read a guest information leaflet, learn to recommend places and give directions, and at the end of the class you will write a short leaflet. Today's language: can / can't, imperatives (turn left, go straight on), prepositions of place (next to, opposite).",
    discussion: [
      "What can visitors do in your home town? Give two ideas with 'You can ...'",
      "What can't you do in a museum or a pagoda? Give one rule with 'You can't ...'",
      'How do you get from the classroom to the canteen? Give directions to your partner.',
    ],
    genreMoves: [
      ['Title and welcome', 'Tell guests what the leaflet is about', 'Things to Do near ..., Welcome to ...! Here are some ideas'],
      ['Place and directions', 'Say where the place is and how to get there', 'Turn right at ..., Go straight on for ..., It is opposite / next to ...'],
      ['What you can do', 'Say what guests can see or do there', 'You can take a boat tour, You can buy ...'],
      ["Tip or rule", 'Give useful advice or a rule', "You can't ..., Keep your bag ..., Bring ..."],
      ['Offer of help', 'Close by saying who can help', 'Need help? Ask at reception. We can book ...'],
    ],
    genreNote: "A guest information leaflet is short and friendly. Each place has a heading and two or three sentences. It uses imperatives for directions and can / can't for what is possible or allowed. It talks to the guest directly with 'you'.",
    speakingPrep: "You have 2 minutes to plan. Draw a simple map from the hotel to the place. Write three arrows with turn left, go straight on, turn right. Note two things the guest can do and one thing they can't. Useful language: Why don't you visit ...?, It is ... minutes on foot, You can ..., You can't ..., Go out of the main entrance and ..., It is opposite / next to ...",
    speakingFollowUp: "Your partner follows your directions on the map with a finger. Did they arrive at the right place? Did you say 'turn left' (not 'turn to left') and 'can buy' (not 'can to buy')?",
    writingFrame: [
      'Title: Evenings near Lotus Riverside Hotel',
      'Place 1: Nguyen Hue Walking Street: It is ... minutes on foot. Turn ... and go ... You can ... You can\'t ...',
      'Place 2: Mây Rooftop Bar: The bar is on the ... floor. You can ... It is open from ... You can\'t ...',
      'Help: Need help? Please ask at reception.',
    ],
    checklist: [
      "I used the base verb after can and can't (can buy, can't ride).",
      'I wrote directions as imperatives with no subject (Turn left, Go straight on).',
      'I used at least two prepositions of place (next to, opposite, on the corner of).',
      'My leaflet has a title, one section per place and an offer of help.',
      'My text is 70 to 90 words.',
    ],
    homework: [
      'Workbook (15 min): finish the HS3 sort, order and multiple-choice items in your Workbook before the next class.',
      'Flashcards (10 min): study the 12 HS3 words and chunks; draw a small arrow or map next to each direction word.',
      'Recorded speaking (10 min): record 45 to 60 seconds giving directions from your university gate to a place you like nearby, and say what visitors can do there.',
      'Real world (10 min): find an English page about one heritage place in Ho Chi Minh City. Write three things visitors can do and one thing they can\'t do.',
    ],
  },

  HS4: {
    minutes: { leadIn: 6, vocab: 8, model: 10, genre: 7, language: 11, listening: 9, speaking: 9, writing: 11, check: 4 },
    leadIn: "Ms Pham Thu Ha, the General Manager, started her career as a waitress. Now she leads 150 staff. Sen Kitchen needs a part-time waiter, and a student, Ngoc, sends an application email. Today you will read her email, listen to Ms Ha's career story, and at the end of the class you will write your own job application email. Today's language: past simple for experience (worked, took, didn't like), like / enjoy / be good at + -ing.",
    discussion: [
      "Did you have a part-time job or do a course last year? Answer with 'Last year, I ...'",
      "What do you enjoy doing in your free time? Answer with 'I enjoy ...ing'",
      "What are you good at? Answer with 'I am good at ...ing'",
    ],
    genreMoves: [
      ['Subject and greeting', 'Show the job and greet the reader politely', 'Subject: Application for ..., Dear Mr / Ms ...,'],
      ['Reason for writing', 'Say which job you want and where you saw it', 'I am writing to apply for ..., I saw the advertisement on ...'],
      ['Education and experience', 'Say what you study and what you did before', 'I am a ...-year student of ..., Last summer, I worked ..., I completed ...'],
      ['Skills and interests', 'Say what you like and do well', 'I enjoy ...ing, I am good at ...ing, I can speak ...'],
      ['Availability and closing', 'Say when you can work and close politely', 'I am free ..., I attach my CV, I look forward to hearing from you, Best regards'],
    ],
    genreNote: "A job application email is polite and short. It has a clear subject line, 'Dear' + title + family name, and a polite closing. Use the past simple for finished experience and enjoy / be good at + -ing for skills. One idea in each short paragraph.",
    speakingPrep: "You have 2 minutes to plan. Write three headings: Me, Past, Skills. Under Me: name and what you study. Under Past: one job, course or project with a past verb. Under Skills: one thing you enjoy and one thing you are good at. Useful language: My name is ..., I am a ...-year student of ..., Last year, I worked / studied / took ..., I enjoy ...ing, I am good at ...ing",
    speakingFollowUp: "Did your partner use the past simple for the past experience? Did they say the -ed ending clearly (worked /t/, studied /d/, completed /id/)? Ask one more question: 'What did you learn there?'",
    writingFrame: [
      'Subject: Application for summer front office trainee',
      'Greeting: Dear Mr Quang,',
      'Reason: I am writing to apply for ... I am a ...-year student of ...',
      'Experience: Last year, I worked as ... I helped ... I also completed ...',
      'Skills: I enjoy ...ing, and I am good at ...ing.',
      'Closing: I am free from ... I attach my CV. I look forward to hearing from you. Best regards, ...',
    ],
    checklist: [
      'I used the past simple for my past experience (worked, helped, completed).',
      "I used 'didn't' + base verb for a negative (didn't like).",
      'I used -ing after enjoy, like and be good at.',
      "My email has a subject line, 'Dear ...', short paragraphs and a polite closing.",
      'My email is 70 to 90 words.',
    ],
    homework: [
      'Workbook (15 min): finish the HS4 sort, order and multiple-choice items in your Workbook before the next class.',
      'Flashcards (10 min): study the 12 HS4 words; then write the past simple of ten verbs from this unit.',
      'Writing (15 min): finish your job application email (70 to 90 words) and check it with the checklist before you submit.',
      'Real world (10 min): find one hotel job or internship advert in English online. Write the job name, two skills it asks for, and one sentence about why you are good for it.',
    ],
  },
};
