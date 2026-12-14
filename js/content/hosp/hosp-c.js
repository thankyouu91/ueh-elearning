// English for Hospitality (ESP, CEFR A1–B2), part C: MID, HS8, HS9, HS10.
// Running case: Lotus Riverside Hotel, Ho Chi Minh City. Vy, the intern, is the learner's point of view.
// Every item tests English; hospitality is the context. HS9 tests the language of costs and prices, never calculation.
import { C, O, M, READ, LISTEN, SPEAK, WRITE, USE } from '../helpers.js';

// [unitId, stem, options (FIRST option = correct answer; the seed shuffles them), bloom]
export const Q = [
  // MID
  ['MID', 'Complete the sentence: "There ___ two restaurants and a rooftop bar in the hotel."', ['are', 'is', 'has', 'have got'], 'Remember'],
  ['MID', 'Choose the correct sentence about a daily routine.', ['Vy usually starts work at seven o\'clock.', 'Vy starts usually work at seven o\'clock.', 'Vy is usually start work at seven o\'clock.', 'Usually Vy start work at seven o\'clock.'], 'Remember'],
  ['MID', 'What does "Staff don\'t have to wear a jacket in the kitchen" mean?', ['Wearing a jacket is not necessary.', 'Wearing a jacket is not allowed.', 'Staff must wear a jacket.', 'Staff wore a jacket yesterday.'], 'Understand'],
  ['MID', 'Which sentence is a polite recommendation to a guest?', ['I\'d recommend the river cruise at sunset.', 'You must go on the river cruise.', 'Go on the river cruise now.', 'The river cruise is the more good.'], 'Understand'],
  ['MID', 'Complete the sentence: "How ___ rice do we need for the group lunch?"', ['much', 'many', 'a lot', 'any'], 'Apply'],
  ['MID', 'Complete the sentence: "The deluxe rooms are ___ than the superior rooms because they face the river."', ['more expensive', 'expensiver', 'most expensive', 'more expensiver'], 'Apply'],
  // HS8
  ['HS8', 'Complete the procedure: "Raw chicken ___ on the bottom shelf of the chiller."', ['is stored', 'stores', 'is storing', 'stored'], 'Remember'],
  ['HS8', 'Which word starts the last step of a procedure?', ['Finally', 'First', 'Then', 'Before'], 'Remember'],
  ['HS8', 'What is "cross-contamination"?', ['Bacteria moving from one food or surface to another', 'Cooking two dishes at the same time', 'Mixing hot and cold drinks', 'Storing food in two different fridges'], 'Understand'],
  ['HS8', 'Why do kitchen procedures often use the passive ("All boards are washed after use")?', ['The action is more important than the person who does it.', 'The action happened in the past.', 'The writer is not sure about the action.', 'The sentence is a question.'], 'Understand'],
  ['HS8', 'Rewrite in the passive: "We label all food with the date." Choose the correct sentence.', ['All food is labelled with the date.', 'All food labels with the date.', 'All food is label with the date.', 'All food was labelling with the date.'], 'Apply'],
  ['HS8', 'Complete the notice: "___ the fish has thawed, cook it within 24 hours."', ['Once', 'Finally', 'First of all', 'During'], 'Apply'],
  // HS9
  ['HS9', 'Which verb describes a price that goes up and down many times?', ['fluctuate', 'level off', 'soar', 'remain stable'], 'Remember'],
  ['HS9', 'Choose the correct collocation: "The ___ margin on the vegetarian dishes is high."', ['profit', 'benefit', 'gain', 'earning'], 'Remember'],
  ['HS9', 'What does "Seafood prices have levelled off" mean?', ['They stopped rising and stayed at about the same level.', 'They fell very quickly.', 'They rose to their highest point.', 'They changed every day.'], 'Understand'],
  ['HS9', 'What does "If we raised the price, guests would complain" tell us?', ['The speaker is imagining a possible situation that is not likely or not planned.', 'The price went up last month.', 'The price will certainly go up tomorrow.', 'Guests complained about the price yesterday.'], 'Understand'],
  ['HS9', 'Complete the sentence: "If we ___ to a local supplier, our food cost would fall."', ['switched', 'switch', 'will switch', 'would switch'], 'Apply'],
  ['HS9', 'Which sentence is best for a formal recommendation memo?', ['I would recommend a six-week trial with the new supplier.', 'We gotta try the new supplier.', 'Just change the supplier, OK?', 'The new supplier is super cool.'], 'Apply'],
  // HS10
  ['HS10', 'Complete the sentence: "While he ___ the crate, he slipped on the wet floor."', ['was carrying', 'carried', 'had carried', 'is carrying'], 'Remember'],
  ['HS10', 'What is a "near miss"?', ['An event that could have caused an injury but did not', 'An accident that caused a serious injury', 'A guest who missed the shuttle bus', 'A mistake on an invoice'], 'Remember'],
  ['HS10', 'In "The cleaner had mopped the floor ten minutes earlier", which action happened first?', ['The cleaner mopped the floor.', 'Somebody slipped.', 'The report was written.', 'The manager arrived.'], 'Understand'],
  ['HS10', 'Which sentence is objective enough for an incident report?', ['The guest stated that the light in the corridor was not working.', 'The guest was very silly and did not look.', 'I think the cleaner is lazy.', 'Everybody knows the corridor is dangerous.'], 'Understand'],
  ['HS10', 'Report the cook\'s words: "I saw water on the floor this morning." The cook said that he ___.', ['had seen water on the floor that morning', 'sees water on the floor this morning', 'has seen water on the floor this morning', 'was see water on the floor that morning'], 'Apply'],
  ['HS10', 'Complete the sentence: "When the manager arrived, the first-aider ___ the cut."', ['had already cleaned', 'already cleans', 'has already cleaned', 'is already cleaning'], 'Apply'],
];

// [term, Vietnamese, definition, unitId, part of speech, word family, example sentence, collocations]
export const VOCAB = [
  // HS8
  ['hygiene', 'vệ sinh', 'Keeping people, food and places clean to stop illness.', 'HS8', 'n', 'hygiene (n), hygienic (adj), hygienically (adv)', 'Good hygiene in the Sen Kitchen protects every guest.', 'food hygiene, personal hygiene, hygiene standards'],
  ['cross-contamination', 'nhiễm chéo', 'The spread of bacteria from one food, surface or object to another.', 'HS8', 'n', 'contaminate (v), contamination (n), contaminated (adj)', 'Separate boards for raw meat prevent cross-contamination.', 'prevent cross-contamination, risk of cross-contamination'],
  ['This dish contains ...', 'Món này có chứa ...', 'A chunk for telling guests which allergens or ingredients are in a dish.', 'HS8', 'chunk', 'contain (v), container (n), contents (n)', 'This dish contains peanuts and shrimp paste.', 'it contains nuts, may contain traces of ..., made without dairy'],
  ['Let me check with the chef.', 'Để tôi hỏi lại bếp trưởng.', 'A safe reply when a guest asks about ingredients or allergies and you are not sure.', 'HS8', 'chunk', 'check (v, n)', 'Let me check with the chef and come back to you in two minutes.', 'check with the kitchen, I\'ll come back to you, I\'ll ask the kitchen to prepare it separately'],
  ['perishable', 'dễ hỏng', 'Food that goes bad quickly, for example milk, meat and fish.', 'HS8', 'adj', 'perish (v), perishable (adj), perishables (n)', 'Perishable food is stored in the walk-in chiller.', 'perishable food, perishable goods, highly perishable'],
  ['chiller', 'tủ mát, kho lạnh', 'A cold room or fridge that keeps food between 0°C and 5°C.', 'HS8', 'n', 'chill (v), chiller (n), chilled (adj)', 'The fish is moved to the chiller within 15 minutes.', 'walk-in chiller, chiller temperature, store in the chiller'],
  ['thaw', 'rã đông', 'To let frozen food become soft and not frozen.', 'HS8', 'v', 'thaw (v), thawed (adj); also defrost (v)', 'Frozen prawns are thawed in the chiller, never on the bench.', 'thaw overnight, thaw in the fridge, fully thawed'],
  ['label', 'dán nhãn; nhãn', 'To put a small piece of paper on food with its name and dates.', 'HS8', 'v', 'label (v), label (n), labelling (n)', 'Every container is labelled with the use-by date.', 'label clearly, date label, food label'],
  ['use-by date', 'hạn sử dụng', 'The last date when food is safe to eat.', 'HS8', 'n', 'use-by date (n); compare best-before date (n)', 'Food past its use-by date is thrown away.', 'check the use-by date, past the use-by date'],
  ['first in, first out (FIFO)', 'nhập trước, xuất trước', 'A storage rule: use older stock before newer stock.', 'HS8', 'phrase', 'FIFO (n)', 'We follow first in, first out, so older milk goes to the front.', 'follow FIFO, the FIFO rule, rotate stock'],
  ['sanitise', 'khử trùng', 'To clean something with a chemical that kills bacteria.', 'HS8', 'v', 'sanitise (v), sanitiser (n), sanitised (adj)', 'Work surfaces are sanitised after each task.', 'sanitise surfaces, hand sanitiser, clean and sanitise'],
  ['procedure', 'quy trình', 'A set of steps that staff must follow in a fixed order.', 'HS8', 'n', 'proceed (v), procedure (n), procedural (adj)', 'Chef Bao updated the procedure for receiving deliveries.', 'follow a procedure, standard operating procedure (SOP), safety procedure'],
  // HS9
  ['food cost percentage', 'tỷ lệ chi phí nguyên liệu', 'The cost of the ingredients in a dish compared with its selling price.', 'HS9', 'n', 'cost (n, v), costing (n), costly (adj)', 'The food cost percentage of the beef pho is above our target.', 'target food cost percentage, keep the food cost percentage down'],
  ['profit margin', 'biên lợi nhuận', 'The part of the selling price that the business keeps as profit.', 'HS9', 'n', 'profit (n, v), profitable (adj), profitability (n)', 'Vegetarian dishes have a healthy profit margin.', 'a high/low profit margin, squeeze the profit margin, improve margins'],
  ['selling price', 'giá bán', 'The price that a guest pays for a dish or drink.', 'HS9', 'n', 'sell (v), price (n, v), pricing (n)', 'We have not changed the selling price since last year.', 'set the selling price, raise the selling price, menu price'],
  ['portion', 'khẩu phần', 'The amount of food served to one person.', 'HS9', 'n', 'portion (n), portion (v), portion control (n)', 'Smaller portions would upset our regular guests.', 'portion size, portion control, a generous portion'],
  ['supplier', 'nhà cung cấp', 'A company that sells ingredients or goods to the hotel.', 'HS9', 'n', 'supply (v, n), supplier (n)', 'Chef Bao tested meat from a new supplier in Lam Dong.', 'local supplier, switch suppliers, negotiate with a supplier'],
  ['rise sharply', 'tăng mạnh', 'To go up quickly and by a large amount.', 'HS9', 'v phrase', 'rise (v, n), sharp (adj), sharply (adv)', 'The price of imported beef has risen sharply since July.', 'rise sharply, a sharp rise, rise steadily'],
  ['fluctuate', 'dao động, lên xuống thất thường', 'To go up and down often and without a clear pattern.', 'HS9', 'v', 'fluctuate (v), fluctuation (n)', 'Herb prices fluctuate with the weather.', 'fluctuate widely, price fluctuations, fluctuate between'],
  ['level off', 'chững lại', 'To stop rising or falling and stay at about the same level.', 'HS9', 'v phrase', 'level off (v), level (n)', 'Seafood prices levelled off in September.', 'level off at, begin to level off, prices levelled off'],
  ['Would you be able to offer ...?', 'Bên anh/chị có thể đưa ra ... được không?', 'A polite, formal chunk for negotiating with a supplier.', 'HS9', 'chunk', 'able (adj), ability (n)', 'Would you be able to offer a better price for a six-month contract?', 'offer a discount, offer a fixed price, on a longer contract'],
  ['Could you send us a quote for ...?', 'Anh/chị có thể gửi báo giá cho ...?', 'A polite chunk for asking a supplier for a price by email.', 'HS9', 'chunk', 'quote (n, v), quotation (n)', 'Could you send us a quote for 200 kilos of fresh limes a month?', 'send a quote, a written quote, confirm the price'],
  ['trial period', 'giai đoạn thử nghiệm', 'A short time when you test something before a final decision.', 'HS9', 'n', 'try (v), trial (n)', 'I would recommend a six-week trial period with the new supplier.', 'run a trial, a trial period of ..., on a trial basis'],
  ['cost-effective', 'hiệu quả về chi phí', 'Giving good results for the money that is spent.', 'HS9', 'adj', 'cost-effective (adj), cost-effectiveness (n)', 'Promoting vegetarian dishes is a cost-effective solution.', 'a cost-effective solution, highly cost-effective'],
  // HS10
  ['incident', 'sự cố', 'An event, often unpleasant or dangerous, that must be reported.', 'HS10', 'n', 'incident (n), incidental (adj)', 'Vy wrote her first incident report on Saturday.', 'report an incident, incident report, a minor/serious incident'],
  ['slip hazard', 'nguy cơ trơn trượt', 'Something, such as a wet floor, that can make people slip and fall.', 'HS10', 'n', 'slip (v, n), slippery (adj), hazard (n), hazardous (adj)', 'A wet corridor without a sign is a serious slip hazard.', 'create a slip hazard, remove a slip hazard, trip hazard'],
  ['near miss', 'sự cố suýt xảy ra', 'An event that could have caused an injury or damage, but did not.', 'HS10', 'n', 'near miss (n)', 'Even a near miss must be reported to the duty manager.', 'report a near miss, a near-miss report'],
  ['root cause', 'nguyên nhân gốc rễ', 'The main reason why a problem happened.', 'HS10', 'n', 'cause (n, v), root (n)', 'The root cause was a missing wet floor sign.', 'identify the root cause, address the root cause, root cause analysis'],
  ['contributing factor', 'yếu tố góp phần', 'A reason that helped a problem to happen, but was not the main reason.', 'HS10', 'n', 'contribute (v), contribution (n), contributing (adj)', 'Time pressure was a contributing factor.', 'a key contributing factor, contributing factors include ...'],
  ['injury', 'chấn thương', 'Physical harm to a person\'s body.', 'HS10', 'n', 'injure (v), injured (adj), injury (n)', 'The porter\'s injury was minor.', 'a minor/serious injury, suffer an injury, prevent injuries'],
  ['Nobody was seriously hurt.', 'Không ai bị thương nặng.', 'A calm, factual chunk for reporting the result of an incident to a team or manager.', 'HS10', 'chunk', 'hurt (v, adj), injure (v), injury (n)', 'Quick update: a porter slipped in the corridor, but nobody was seriously hurt.', 'no further injuries were reported, received first aid, was taken to the clinic'],
  ['witness', 'nhân chứng', 'A person who saw an event and can describe it.', 'HS10', 'n', 'witness (n), witness (v)', 'Two witnesses gave statements to Mr Quang.', 'witness statement, a key witness, witness an accident'],
  ['manual handling', 'nâng, mang vác thủ công', 'Lifting, carrying, pushing or pulling loads by hand.', 'HS10', 'n', 'handle (v), handling (n), manual (adj)', 'All storeroom staff attend manual handling training.', 'safe manual handling, manual handling training, manual handling injury'],
  ['corrective action', 'biện pháp khắc phục', 'An action taken to fix a problem and stop it from happening again.', 'HS10', 'n', 'correct (v, adj), correction (n), corrective (adj)', 'The report lists three corrective actions.', 'take corrective action, recommend corrective action, preventive action'],
  ['in accordance with', 'theo đúng (quy định)', 'A formal phrase meaning "following a rule or procedure".', 'HS10', 'phrase', 'accord (n), accordance (n)', 'The area was closed in accordance with hotel safety procedures.', 'in accordance with the SOP, in accordance with regulations'],
  ['Quick update: ...', 'Cập nhật nhanh: ...', 'A chunk for starting a short message in the team chat group about a problem or change.', 'HS10', 'chunk', 'update (n, v)', 'Quick update: the service corridor is closed until further notice.', 'until further notice, please use ... instead, full report to follow'],
];

// [id, unitId, name, vietnameseName, form, use, useVi, examples (3), watchOut]
export const GRAMMAR = [
  ['G-HS8', 'HS8', 'Present simple passive and sequencing for procedures', 'Bị động thì hiện tại đơn và từ nối trình tự trong quy trình',
    'am / is / are + past participle (is stored, are checked); sequencers: First, Then, Next, After that, Once ..., Finally',
    'Use the present simple passive to describe steps that happen every time, when the action matters more than the person. Use sequencers to show the order of the steps.',
    'Dùng bị động thì hiện tại đơn để mô tả các bước lặp lại mỗi lần, khi hành động quan trọng hơn người làm. Dùng từ nối trình tự để chỉ thứ tự các bước.',
    ['First, every delivery is checked at the back door.', 'Then raw meat is stored on the bottom shelf.', 'Finally, the delivery is recorded in the log.'],
    'Do not forget "be": write "Food is labelled", not "Food labelled". Use "is" with one thing or uncountable nouns (food, fish) and "are" with plurals (boards, containers).'],
  ['G-HS9', 'HS9', 'Second conditional and the language of trends', 'Câu điều kiện loại 2 và ngôn ngữ mô tả xu hướng',
    'If + past simple, would / could / might + verb; trend verbs + adverbs: rise sharply, increase steadily, fluctuate, level off, remain stable',
    'Use the second conditional to discuss options that are imaginary, unlikely or not yet decided, which sounds careful and polite in a recommendation. Use trend verbs and adverbs to describe how costs and prices have changed.',
    'Dùng câu điều kiện loại 2 để bàn về các phương án giả định, ít khả năng hoặc chưa quyết định, giúp lời đề xuất thận trọng và lịch sự. Dùng động từ và trạng từ xu hướng để mô tả sự thay đổi của chi phí và giá.',
    ['If we raised the price of the beef pho, some regular guests would complain.', 'If the trial were successful, we would not need to change our menu prices.', 'The price of imported beef has risen sharply, while seafood prices have levelled off.'],
    'Never use "would" in the if-clause: say "If we switched", not "If we would switch". In formal writing, "If it were" is preferred to "If it was".'],
  ['G-HS10', 'HS10', 'Narrative tenses and reported speech for incident reports', 'Các thì tường thuật và câu gián tiếp trong báo cáo sự cố',
    'past continuous (was / were + -ing) for the background; past simple for the main events; past perfect (had + past participle) for an earlier action; reported speech: said / stated / told + (that) + tense moved back',
    'Use the past continuous for what was happening, the past simple for what happened, and the past perfect for something that happened before that. Use reported speech to give witnesses\' words objectively.',
    'Dùng quá khứ tiếp diễn cho bối cảnh, quá khứ đơn cho sự việc chính, quá khứ hoàn thành cho việc xảy ra trước đó. Dùng câu gián tiếp để thuật lại lời nhân chứng một cách khách quan.',
    ['While Mr Tai was walking along the corridor, he slipped on the wet floor.', 'A cleaner had mopped the corridor ten minutes earlier.', 'The cleaner stated that she had been in a hurry.'],
    'In reported speech, move the tense back and change time words: "I saw it this morning" becomes "he said that he had seen it that morning". Use "told" with a person (told Mr Quang), "said" without one.'],
];

// [id, type, unitId, title, minutes, body]
export const LIB = [
  ['R-HSC-01', 'activity', 'MID', 'Speaking practice, Mock oral exam in threes', 30,
    'Target language from Units 1 to 7: there is / there are, present simple with frequency adverbs, can / can\'t, past simple, like / enjoy + -ing, some / any, must / have to / should, comparatives and "I\'d recommend ...". Work in groups of three: candidate, examiner and observer. 1. The examiner reads one task card (describe the Lotus Riverside Hotel to a new guest, describe your daily routine as an intern, recommend a place to visit in District 1, or compare two set menus for a Mekong Trails group). 2. The candidate has one minute to plan and one minute to speak. 3. The observer ticks each target form when it is used correctly and writes down one sentence with an error. 4. The group corrects the error together. 5. Change roles with a new card until everyone has been the candidate.'],
  ['R-HSC-02', 'worksheet', 'MID', 'Worksheet, Error hunt from Units 1 to 7', 25,
    'Read twelve short sentences from Vy\'s first-week notes. Each sentence has one mistake from Units 1 to 7: there is / there are, frequency adverb position, can + verb, past simple forms, like + -ing, much / many, must / have to, comparatives or would recommend. Underline the mistake, write the correct form and name the grammar point. Compare with a partner. Then use six corrected sentences to write a short paragraph of about 80 words: "My first week at Lotus Riverside Hotel".'],
  ['R-HSC-03', 'worksheet', 'MID', 'Useful phrases for work, Guest chat and online review replies', 15,
    'Ready-to-use chunks from Units 1 to 7 for real hotel channels. Guest chat (hotel app or WhatsApp): Good morning, this is Vy from Lotus Riverside Hotel. How can I help? / Breakfast is served from 6.30 to 10 a.m. in Sen Kitchen. / There is a free shuttle to Ben Thanh Market at 9 a.m. / I\'d recommend booking a table for tonight. / Is there anything else I can help with? Replying to an online review: Thank you for taking the time to write this review. / We are delighted you enjoyed ... / We are sorry to hear that ... / We have shared your comments with our team. / We hope to welcome you back soon. Task: in pairs, read two short guest reviews (one happy, one unhappy) and write a 50-70 word reply to each, using at least four chunks. Swap and tick the chunks your partner used.'],
  ['R-HSC-04', 'activity', 'HS8', 'Speaking task, Talk a new intern through a procedure', 25,
    'Target language: the present simple passive (is stored, are washed) and sequencers (First, Then, After that, Once ..., Finally). In pairs, each student gets a different picture card with six steps but no words: washing hands correctly, or storing cooked rice. 1. Student A explains the procedure to Student B, a new intern, in the passive with sequencers. 2. Student B puts their own set of step cards in the order they hear. 3. Check the order together, then change roles with the second card. 4. Finally, each pair says one "must" or "must not" rule for the Sen Kitchen.'],
  ['R-HSC-05', 'worksheet', 'HS8', 'Useful phrases for work, Explaining allergens and food safety to guests', 15,
    'Ready-to-use chunks for the restaurant floor and guest chat. Asking: Do you have any food allergies? / Is there anything you can\'t eat? Explaining: This dish contains peanuts and shrimp paste. / It is cooked in the same kitchen as dishes with nuts. / It is made without dairy. Checking: Let me check with the chef. / I\'ll ask the kitchen to prepare it separately. Reassuring: All our seafood is stored and cooked at safe temperatures. / The dish is freshly prepared to order. Never guess: I\'m not completely sure, so I\'ll check with Chef Bao and come back to you in two minutes. Task: role-play three guest chat messages (a peanut allergy, a gluten-free request, a question about raw herbs). Reply in writing in under 40 words each, then read your replies aloud.'],
  ['R-HSC-06', 'worksheet', 'HS8', 'Worksheet, SOP writing workshop', 35,
    'Part A: Read a badly written SOP for cleaning the ice machine at the Mây Rooftop Bar: the steps are in the wrong order and use "you" and "we". Put the steps in order and rewrite them in the present simple passive. Part B: Add the missing parts of the SOP: title, purpose, responsibility and records. Part C: Exchange your SOP with a partner and check it with the class checklist (passive with "be", one sequencer for each step, no informal words). Give one comment and one correction.'],
  ['R-HSC-07', 'group_project', 'HS8', 'Group project, Hygiene induction pack for new interns', 60,
    'In teams of four, create a one-page hygiene induction pack for new Lotus Riverside interns. It must include: a short SOP (about 120 words) for one kitchen task, a "Do and Don\'t" box with six rules (must / must not), a labelled storage diagram of the walk-in chiller, and three quiz questions with answers. Divide the work, then edit each other\'s texts for the passive and sequencers. Display the packs; other teams answer the quiz questions and give one piece of feedback.'],
  ['R-HSC-08', 'activity', 'HS9', 'Speaking task, What would happen if ...? Option debate', 30,
    'Target language: the second conditional, trend language (rise sharply, fluctuate, level off) and formal recommending (I would recommend ..., The most viable option would be ...). Groups of four get a problem card from the Sen Kitchen or the Mây Rooftop Bar, for example "The cost of imported cheese has risen sharply." Each student takes one option (raise the price, change the supplier, change the recipe, remove the dish) and explains its effects with "If we ..., guests would ...". The group discusses and agrees on one recommendation. A speaker presents it to the class in one minute. No calculations: the discussion is about language and reasons.'],
  ['R-HSC-09', 'worksheet', 'HS9', 'Worksheet, Describing cost trends', 25,
    'Part A: Match six line shapes with trend phrases (rise sharply, increase steadily, fall slightly, fluctuate, level off, remain stable). Part B: Complete ten sentences about ingredient prices with the correct verb form and adverb (has risen sharply, fluctuated widely). Part C: Rewrite five informal sentences from Vy\'s notes in a formal memo style, for example "Beef is way more expensive now" becomes "The cost of beef has risen significantly."'],
  ['R-HSC-10', 'practical', 'HS9', 'Practical, Recommendation memo peer review', 35,
    'Bring the draft of your recommendation memo. In pairs, swap memos and use the memo checklist: clear subject line, a purpose sentence, findings with trend language, at least two options in the second conditional, one recommendation with a reason, and a formal tone with no contractions. Underline each item you find and write one question in the margin where the meaning is unclear. Return the memo and explain your comments in two minutes. Then improve your memo before you submit it.'],
  ['R-HSC-11', 'worksheet', 'HS9', 'Useful phrases for work, Talking to suppliers about prices by email', 15,
    'Ready-to-use chunks for supplier emails. Asking: Could you send us a quote for ...? / Would you be able to offer a better price for a six-month contract? / Could you confirm the price per kilo by Friday? Explaining: Our costs have risen sharply this year. / We are reviewing our suppliers for the coming season. Negotiating politely: If we ordered larger quantities, would you be able to ...? / We would be happy to sign a longer contract if ... Closing: I look forward to your reply. / Please do not hesitate to contact me. Task: write a 70-90 word email from Vy to a lime cooperative in Tien Giang asking for a quote and a six-month price. Use at least four chunks. No calculations.'],
  ['R-HSC-12', 'activity', 'HS10', 'Speaking task, Witness interviews', 30,
    'Target language: past continuous and past simple (While I was ..., I saw ...), past perfect (had already ...) and reported speech (She said that ...). Groups of three: a duty manager and two witnesses. Each witness gets a different card about the same near miss in the hotel lobby: a guest nearly fell over a luggage trolley. 1. The manager interviews each witness (What were you doing? What happened next? Had anyone moved the trolley before?). 2. The manager reports both statements to the class in reported speech. 3. The class decides on the root cause and one contributing factor.'],
  ['R-HSC-13', 'worksheet', 'HS10', 'Useful phrases for work, Team chat updates and digital incident forms', 15,
    'Ready-to-use chunks for the team chat group and the online incident form. Team chat update: Quick update: there has been a minor incident in the service corridor. / Nobody was seriously hurt. / The area is closed until further notice. / Please use the staff lift on the other side. / I will send the full report by 5 p.m. Digital incident form fields: Type of event (injury / near miss / damage) / Brief description (what happened, in time order) / Immediate action taken / Witnesses / Suggested corrective action. Objective phrases: At approximately ..., ... was ...-ing when ... / ... stated that ... / No further injuries were reported. Task: write a three-line team chat update and complete a digital incident form for the lobby near miss (a guest nearly tripped over a luggage trolley). Compare with a partner and remove any opinions.'],
  ['R-HSC-14', 'practical', 'HS10', 'Practical, Incident report peer review', 30,
    'Bring the draft of your incident report. In pairs, swap reports and check them against the six headings (details, description, immediate action, witness statements, root cause and contributing factors, recommendations). Highlight the narrative tenses in three colours: past continuous, past simple and past perfect. Mark any sentence that gives an opinion instead of a fact. Return the report with two strengths and two corrections, then rewrite the sentences that were marked.'],
  ['R-HSC-15', 'group_project', 'HS10', 'Group project, Team safety review meeting', 45,
    'In teams of five, hold a 10-minute safety review meeting about one incident from the unit (the slip in the service corridor or the storeroom lifting injury). Roles: General Manager (chair), duty manager, Executive Housekeeper, Head Chef and note-taker. The duty manager reports the facts; each person reports what their team saw; the group agrees on the root cause and three corrective actions, and says how the team worked together. The note-taker writes short minutes (about 100 words) in reported speech. Teams compare their corrective actions with the class.'],
];

export const EXTRA = [
  /* ---------------- MID, Midterm Week: Review of Units 1–7 ---------------- */
  ...USE([
    C('MID', 'Exam practice, Countable or uncountable?', 'Sort the food words from the Sen Kitchen menu.', ['Countable (many, a few)', 'Uncountable (much, a little)'],
      [['egg', 0], ['rice', 1], ['vegetable', 0], ['bread', 1], ['prawn', 0], ['fish sauce', 1], ['milk', 1], ['mango', 0]],
      'Countable nouns have a plural form (eggs, prawns, mangoes) and take "many". Uncountable nouns (rice, bread, milk, fish sauce) have no plural and take "much".'),
    M('MID', 'Exam practice, There is / there are', 'Complete the fact sheet: "There ___ eight suites and a rooftop bar on the top floor."',
      ['is', 'are', 'has', 'be'], 1,
      'The first noun after the verb is plural (eight suites), so we use "there are".'),
    M('MID', 'Exam practice, Can for ability and possibility', 'Complete the leaflet: "Guests ___ take a boat trip on the Saigon River every evening."',
      ['can to', 'can', 'cans', 'are can'], 1,
      '"Can" is followed by the base form of the verb, without "to", and it has no -s.'),
    M('MID', 'Exam practice, Past simple', 'Complete the job application email: "Last summer I ___ as a waiter at a resort in Phu Quoc."',
      ['work', 'have work', 'worked', 'was work'], 2,
      '"Last summer" is a finished time, so we use the past simple: worked.'),
    M('MID', 'Exam practice, Replying to an online review', 'A guest writes online: "Great location and friendly staff, but the Wi-Fi in my room was slow." Which reply is best?',
      ['Our Wi-Fi is fine. Maybe your phone is old.', 'Thank you for your review. We are sorry to hear about the Wi-Fi, and we have told our IT team. We hope to welcome you back soon.', 'OK. Thanks.', 'You must use the Wi-Fi in the lobby.'], 1,
      'A good reply thanks the guest, apologises for the problem, says what the hotel has done and invites the guest back. It never blames the guest.'),
    M('MID', 'Exam practice, Superlatives', 'Complete the proposal: "The seafood set is the ___ popular choice for groups."',
      ['more', 'most', 'mostest', 'much'], 1,
      'Long adjectives form the superlative with "the most": the most popular.'),
    O('MID', 'Exam practice, Order an event menu proposal', 'Put the parts of Vy\'s event menu proposal in the correct order.',
      ['Dear Ms Mai Anh,',
        'Thank you for asking me to suggest a menu for the Mekong Trails group lunch.',
        'There are two options: a Vietnamese set menu and an international buffet.',
        'The set menu is cheaper and faster to serve than the buffet.',
        'I\'d recommend the set menu, because the group has only one hour for lunch.',
        'Please let me know what you think. Best regards, Vy'],
      'A proposal email opens with a greeting and the purpose, describes the options, compares them, makes a recommendation with a reason and closes politely.'),
  ]),
  ...READ('MID-r', 'Exam practice, Reading, A welcome note for new interns',
    `To: New interns, Lotus Riverside Hotel
From: Le Minh Quang, Front Office Supervisor
Subject: Welcome to the team

Welcome to the Lotus Riverside Hotel! We opened in 2015, and today there are 120 rooms and about 150 staff. Our restaurant, Sen Kitchen, serves Vietnamese and international food, and guests can enjoy drinks with a river view at the Mây Rooftop Bar.

Your first week is busy. Every morning you start at 7 a.m. and usually have a short team briefing at 7.15. You work in three departments: front office, housekeeping and food and beverage.

Some rules: you must wear your uniform and name badge at all times, and you have to be on time for every shift. You don't have to buy your uniform; the hotel gives you two. You should also learn the names of our managers quickly.

Last year our interns enjoyed helping with events most. This year there is a big event in September, a Mid-Autumn dinner for a Mekong Trails group. I'd recommend asking Ms Mai Anh if you can help.

See you on Monday,
Quang`,
    [
      M('MID', 'Main idea', 'What is the main purpose of the note?',
        ['To advertise the hotel to guests', 'To welcome new interns and explain their first week and the rules', 'To ask interns to buy a uniform', 'To describe the Mid-Autumn menu'], 1,
        'The subject line is "Welcome to the team", and the note describes the first week, the rules and one event.'),
      M('MID', 'Detail', 'What happens at 7.15 every morning?',
        ['Interns start work.', 'Guests check out.', 'There is usually a team briefing.', 'The bar opens.'], 2,
        'The note says interns "usually have a short team briefing at 7.15".'),
      M('MID', 'Rules', 'Which sentence is true about the uniform?',
        ['Interns don\'t need to buy it.', 'Interns have to buy two uniforms.', 'Interns can wear their own clothes.', 'Interns wear it only on Mondays.'], 0,
        '"You don\'t have to buy your uniform; the hotel gives you two." "Don\'t have to" means it is not necessary.'),
      M('MID', 'Vocabulary in context', 'In the note, "I\'d recommend asking Ms Mai Anh" is ___.',
        ['a strict rule', 'a complaint', 'a polite suggestion', 'a past event'], 2,
        '"I\'d recommend + -ing" gives polite advice, not a rule.'),
    ]),
  ...LISTEN('MID-l', 'Exam practice, Listening, A call from Mekong Trails',
    `Mai Anh: Good morning, Lotus Riverside Hotel, events team. Hoang Mai Anh speaking.
Caller: Hello, Mai Anh. This is Hung from Mekong Trails. I'm calling about our group of twenty-five guests next Friday.
Mai Anh: Of course, Mr Hung. How can I help?
Caller: Well, the group arrives at eleven thirty, and they'd like lunch before their river tour. Can you recommend a menu?
Mai Anh: Yes. We have two set menus. The Lotus menu has spring rolls, grilled fish and fruit. The River menu is bigger, with soup and a beef dish, but it takes longer to serve.
Caller: The tour starts at one o'clock, so they don't have much time.
Mai Anh: In that case, I'd recommend the Lotus menu. It's lighter and faster. Do any guests need vegetarian food?
Caller: Yes, three guests are vegetarian, and one guest can't eat peanuts.
Mai Anh: No problem. Our chef can make tofu instead of fish, and we don't use peanuts in that menu. I'll send you the menu by email this afternoon.
Caller: Great, thank you very much.`,
    [
      M('MID', 'Gist', 'Why does Mr Hung call the hotel?',
        ['To book rooms for a group', 'To arrange lunch for a tour group', 'To complain about a meal', 'To cancel a river tour'], 1,
        'He asks Mai Anh to recommend a lunch menu for his group.'),
      M('MID', 'Detail', 'Why does Mai Anh recommend the Lotus menu?',
        ['It has a beef dish.', 'It is the biggest menu.', 'It is lighter and faster to serve.', 'It has peanuts.'], 2,
        'The group does not have much time, and she says "It\'s lighter and faster."'),
      M('MID', 'Detail', 'What does one guest need?',
        ['Food without peanuts', 'A room near the river', 'A vegetarian soup', 'An early breakfast'], 0,
        'Mr Hung says "one guest can\'t eat peanuts".'),
      M('MID', 'Next step', 'What will Mai Anh do this afternoon?',
        ['Call the tour guide', 'Send the menu by email', 'Meet Mr Hung', 'Change the tour time'], 1,
        'She says "I\'ll send you the menu by email this afternoon."'),
    ]),
  ...SPEAK('MID', 'Exam practice, Speaking, Recommend a set menu',
    'You are Vy, an intern in the events team. Ms Mai Anh asks you to compare two menus for a Mekong Trails group of 30 guests and recommend one. Notes: Menu A (Vietnamese set): spring rolls, fish in clay pot, rice, fruit; fast to serve; cheaper. Menu B (international buffet): salads, pasta, grilled chicken, cakes; more choice; slower and more expensive. The group has one hour for lunch and many guests are from Europe. Describe both menus, compare them and recommend one with a reason. Use: there is / there are, at least two comparatives and "I\'d recommend ...". Speak for about 1 minute.',
    `I'd like to compare the two menus for the Mekong Trails group. In Menu A, there are spring rolls, fish in a clay pot, rice and fresh fruit. Menu B is an international buffet. There are salads, pasta, grilled chicken and cakes. The buffet has more choice, but it is slower and more expensive than the set menu. The group has only one hour for lunch, so time is very important. Many guests are from Europe, and I think they would like to try Vietnamese food. So I'd recommend Menu A, because it is faster to serve and cheaper. Thank you.`,
    ['Language: uses there is / there are, at least two comparatives (cheaper, more expensive than) and "I\'d recommend ..." accurately',
      'Task: describes both menus from the notes, compares them and gives one recommendation with a reason',
      'Delivery: clear, steady pace, understandable pronunciation']),
  ...WRITE('MID', 'Exam practice, Writing, An email about your first week',
    'You are Vy. Your lecturer asks you to write an email about your first week at the Lotus Riverside Hotel. Notes: worked in front office and housekeeping; usually started at 7 a.m.; learned to check guests in; enjoy talking to guests; not good at using the booking system yet; rule: must wear a name badge; suggestion: the hotel should give interns a short guide in English. Write an email to your lecturer to (1) describe what you did, (2) say what you enjoy and find difficult, and (3) give one rule and one suggestion. Use: the past simple, enjoy + -ing, must or have to, and should. Write 90–110 words.',
    `Dear Ms Lan Anh,

I am writing to tell you about my first week at the Lotus Riverside Hotel. I worked in the front office and in housekeeping. I usually started at 7 a.m., and on Wednesday I learned to check guests in.

I really enjoy talking to guests from different countries. However, I am not very good at using the booking system yet.

There are some important rules. For example, we must wear our name badge at all times. I think the hotel should give interns a short guide in English, because it would help us a lot.

Best regards,
Vy`,
    ['Language: uses the past simple, enjoy + -ing, must or have to, and should accurately',
      'Task: covers all three points from the notes: what Vy did, what she enjoys and finds difficult, one rule and one suggestion',
      'Organisation: email layout with a greeting, one short paragraph for each point and a polite closing'], 100),

  /* ---------------- HS8, Food Hygiene: Preparation and Storage — passive and sequencing ---------------- */
  ...USE([
    C('HS8', 'Vocabulary, Safe or unsafe?', 'Sort the kitchen practices.', ['Safe practice', 'Unsafe practice'],
      [['Raw fish is stored below cooked food.', 0], ['Frozen prawns are thawed on the bench overnight.', 1], ['Every container is labelled with a use-by date.', 0], ['The same board is used for raw chicken and salad.', 1], ['Older stock is used first.', 0], ['Signs of pests are ignored.', 1], ['Surfaces are sanitised after each task.', 0]],
      'Safe practices stop bacteria from growing or spreading: correct storage, labels, FIFO and sanitising. Thawing at room temperature, sharing boards and ignoring pests all cause risks.'),
    M('HS8', 'Language focus, Present simple passive', 'Complete the SOP: "All chopping boards ___ in hot soapy water after use."',
      ['washes', 'are washed', 'is washed', 'washed'], 1,
      'Boards is plural, so we need "are" + past participle: are washed.'),
    M('HS8', 'Guest chat, Explaining allergens', 'A guest writes in the hotel chat: "Does the green papaya salad have peanuts? I\'m allergic." You are not sure. Which reply is best?',
      ['No, I think it\'s fine.', 'Thank you for telling us. Let me check with the chef and come back to you in two minutes.', 'Just don\'t eat the peanuts.', 'Allergies are not our problem.'], 1,
      'Never guess about allergens. Thank the guest, say you will check with the chef and give a time for your answer.'),
    M('HS8', 'Language focus, Sequencing', 'Choose the best word: "Wash your hands. ___ dry them with a paper towel."',
      ['Finally', 'Before', 'Then', 'First'], 2,
      '"Then" introduces the next step. "First" is for the first step, and "Finally" for the last one.'),
    M('HS8', 'Vocabulary, Meaning', 'Which food is perishable?',
      ['dry rice', 'fresh milk', 'canned tomatoes', 'salt'], 1,
      'Perishable food goes bad quickly. Fresh milk must be kept cold; the others can be stored for a long time.'),
    O('HS8', 'Genre, Order a kitchen SOP', 'Put the parts of a standard operating procedure (SOP) in the correct order.',
      ['Title: SOP 07, Receiving and storing chilled food',
        'Purpose: This procedure keeps chilled food safe from delivery to use.',
        'Step 1: First, every delivery is checked by the duty cook.',
        'Step 2: Then the food is labelled and moved to the chiller.',
        'Records: Finally, the delivery is recorded in the receiving log.',
        'Responsibility: Any problem must be reported to the Head Chef immediately.'],
      'An SOP starts with a title and purpose, gives numbered steps in order with sequencers, says how the task is recorded and ends with who is responsible.'),
  ]),
  ...READ('HS8-r', 'Reading, SOP 07: Receiving and storing chilled food',
    `SEN KITCHEN, LOTUS RIVERSIDE HOTEL
Standard Operating Procedure 07: Receiving and storing chilled food
Approved by: Chef Tran Gia Bao, Head Chef | Updated: 3 November

Purpose
This procedure keeps chilled food safe from the moment it arrives until it is used. It protects our guests from food poisoning and helps the kitchen reduce waste.

Procedure
1. First, every delivery is checked at the back door by the duty cook. The temperature of chilled food is measured with a clean probe. It must be 5°C or below.
2. Then the packaging is inspected. Damaged packs, or food with signs of pests, are rejected and returned to the supplier.
3. After that, each item is labelled with the product name, the delivery date and the use-by date.
4. Next, the food is moved to the walk-in chiller within 15 minutes. Raw meat and fish are stored on the bottom shelves, below ready-to-eat food, so that their juices cannot drip onto it.
5. Older stock is moved to the front of the shelves. We always follow the rule "first in, first out".
6. Finally, the delivery is recorded in the receiving log and signed by the duty cook.

Responsibility
All cooks on shift follow this procedure. Any problem must be reported to the Head Chef immediately.`,
    [
      M('HS8', 'Main idea', 'What is the main purpose of the SOP?',
        ['To explain how to cook chilled food', 'To keep chilled food safe from delivery until it is used', 'To choose a new supplier', 'To train waiters to serve guests'], 1,
        'The Purpose section says the procedure "keeps chilled food safe from the moment it arrives until it is used".'),
      M('HS8', 'Detail', 'What happens to damaged packs?',
        ['They are used first.', 'They are labelled again.', 'They are rejected and sent back to the supplier.', 'They are moved to the front of the shelf.'], 2,
        'Step 2: "Damaged packs ... are rejected and returned to the supplier."'),
      M('HS8', 'Reason', 'Why are raw meat and fish stored on the bottom shelves?',
        ['So that their juices cannot drip onto ready-to-eat food', 'Because the bottom shelves are colder', 'So that cooks can find them quickly', 'Because they are heavy'], 0,
        'The SOP says "so that their juices cannot drip onto it", which prevents cross-contamination.'),
      M('HS8', 'Vocabulary in context', 'In step 2, "rejected" means ___.',
        ['cooked', 'not accepted', 'cleaned', 'counted'], 1,
        'Food that is rejected is not accepted; it is returned to the supplier.'),
      M('HS8', 'Language', 'Why does the SOP use sentences like "the packaging is inspected"?',
        ['To show that the action happened yesterday', 'To focus on the action, not on the person', 'To ask a question', 'To give an opinion'], 1,
        'The present simple passive focuses on the step that must happen every time, which is typical of procedures.'),
    ]),
  ...LISTEN('HS8-l', 'Listening, Chef Bao\'s hygiene induction',
    `Chef Bao: Good morning, Vy. Welcome to the Sen Kitchen. Before you touch any food, I'm going to explain our three basic hygiene rules.
Vy: Thank you, Chef. Should I take notes?
Chef Bao: Yes, please. Rule one is about your hands. Hands are washed when you arrive, after you use the toilet, after you touch raw food and after you take out the rubbish. First, you wet your hands with warm water. Then you use soap and wash for at least twenty seconds, between your fingers too. After that, you dry them with a paper towel, not with your apron.
Vy: Not with the apron. OK.
Chef Bao: Rule two is about colours. Look at these chopping boards. The red boards are used for raw meat, the blue boards for raw fish, and the green boards for fruit and vegetables. Never mix them. That's how we prevent cross-contamination.
Vy: What about cooked food?
Chef Bao: Good question. Cooked food is prepared on the white boards. Rule three is about your health. If you feel sick, or if you have stomach problems, you must tell me before your shift. You don't have to come in. Staff who are ill can spread pathogens very easily, and we can't take that risk with our guests.
Vy: I understand. And what happens at the end of the shift?
Chef Bao: Once service has finished, all surfaces are cleaned and then sanitised. The floor is mopped last. Tomorrow, you'll help Minh with the closing procedure, so you can see every step. Any questions?
Vy: No, Chef. It's very clear. Thank you.`,
    [
      M('HS8', 'Gist', 'What is Chef Bao mainly doing?',
        ['Teaching Vy a new recipe', 'Explaining the basic hygiene rules of the kitchen', 'Checking a delivery from a supplier', 'Interviewing Vy for a job'], 1,
        'He says "I\'m going to explain our three basic hygiene rules."'),
      M('HS8', 'Detail', 'How should staff dry their hands?',
        ['With their apron', 'With a paper towel', 'With a kitchen cloth', 'In the air'], 1,
        'He says "you dry them with a paper towel, not with your apron".'),
      M('HS8', 'Detail', 'Which board is used for raw fish?',
        ['red', 'green', 'white', 'blue'], 3,
        '"The blue boards [are used] for raw fish."'),
      M('HS8', 'Inference', 'What should Vy do if she has stomach problems before a shift?',
        ['Tell Chef Bao before the shift', 'Work only with cooked food', 'Wash her hands more often', 'Ask Minh to sanitise the surfaces'], 0,
        '"If you feel sick ... you must tell me before your shift."'),
      M('HS8', 'Sequence', 'What is done last at the end of the shift?',
        ['The surfaces are sanitised.', 'The boards are washed.', 'The floor is mopped.', 'The rubbish is taken out.'], 2,
        '"The floor is mopped last."'),
    ]),
  ...SPEAK('HS8', 'Speaking, Explain a procedure to a new intern',
    'You are Vy. A new intern starts in the Sen Kitchen tomorrow. Chef Bao asks you to explain how cooked rice is stored after lunch service. Notes: spread the rice on a clean tray; cool it for no more than one hour; cover the tray; label it (name, date, time); store it on a middle shelf of the chiller, above raw meat; use it within 24 hours; throw it away after that. Explain the procedure in order. Use: the present simple passive at least four times, sequencers (First, Then, After that, Finally) and one "must" rule. Speak for 60–90 seconds.',
    `Hi, I'd like to explain how cooked rice is stored after lunch. It's important, because rice can make people ill if it is stored badly. First, the rice is spread on a clean tray, so it cools quickly. It must not stay out for more than one hour. Then the tray is covered. After that, it is labelled with the name, the date and the time. Next, the tray is stored on a middle shelf in the chiller, above the raw meat, never below it. The rice is used within 24 hours. Finally, if nobody uses it after 24 hours, it is thrown away. If you're not sure, just ask Chef Bao. That's it. Any questions?`,
    ['Language: uses the present simple passive at least four times (is spread, is covered, is labelled, is stored) with "be" each time, and one "must" rule',
      'Task and organisation: explains all the steps from the notes in the correct order, signposted with First, Then, After that and Finally',
      'Delivery: clear, steady pace at B1, stressing key words (label, chiller, 24 hours) so a new intern can follow']),
  ...WRITE('HS8', 'Writing, A kitchen procedure notice (SOP)',
    'Chef Bao asks you to write a short SOP notice for the Mây Rooftop Bar: "Cleaning the ice machine". Notes: every Monday, before opening; switch off the machine; empty the ice and throw it away; wash the inside with warm water and detergent; rinse; sanitise with the approved sanitiser; dry with paper towels; switch on; first ice thrown away; record in the cleaning log; problems: tell the Bar Supervisor. Write the notice with a title, a purpose, numbered steps and a responsibility line. Use the present simple passive and sequencers. Write 110–130 words.',
    `MÂY ROOFTOP BAR
SOP 12: Cleaning the ice machine

Purpose
This procedure keeps our ice clean and safe for guests. It is done every Monday, before the bar opens.

Procedure
1. First, the machine is switched off.
2. Then all the ice is emptied and thrown away.
3. After that, the inside of the machine is washed with warm water and detergent, and it is rinsed with clean water.
4. Next, it is sanitised with the approved sanitiser and dried with paper towels.
5. Once the machine is dry, it is switched on again. The first batch of ice is thrown away.
6. Finally, the cleaning is recorded in the cleaning log.

Responsibility
All bar staff on the Monday morning shift. Any problem must be reported to the Bar Supervisor.`,
    ['Language: uses the present simple passive accurately in every step (is switched off, is emptied, is sanitised) and a range of sequencers (First, Then, After that, Once, Finally)',
      'Task: includes all the steps from the notes in the correct order, with the day and time, the log and the person to contact',
      'Organisation: SOP layout with a title, purpose, numbered steps and a responsibility line; short, clear sentences with no "you" or "we"'], 120),

  /* ---------------- HS9, Menu Costing and Pricing — second conditional and the language of trends ---------------- */
  ...USE([
    C('HS9', 'Vocabulary, Describing cost trends', 'Sort the phrases by the movement they describe.', ['Go up', 'Go down', 'Stay the same', 'Go up and down'],
      [['rise sharply', 0], ['increase steadily', 0], ['drop slightly', 1], ['decline', 1], ['level off', 2], ['remain stable', 2], ['fluctuate', 3]],
      'Rise and increase go up; drop and decline go down; level off and remain stable mean no more change; fluctuate means up and down without a clear pattern.'),
    M('HS9', 'Language focus, Second conditional form', 'Complete the sentence: "If we ___ the portion size, guests would notice."',
      ['reduce', 'reduced', 'would reduce', 'will reduce'], 1,
      'In the second conditional, the if-clause uses the past simple (reduced) and the main clause uses would + verb.'),
    M('HS9', 'Supplier email, Polite request', 'Vy is writing to a new lime supplier. Which sentence is the most suitable?',
      ['Send me your prices now.', 'Could you send us a quote for fresh limes on a six-month contract?', 'Your limes are too expensive, right?', 'Give us cheap limes.'], 1,
      '"Could you send us a quote for ...?" is a polite, professional chunk for asking a supplier about prices.'),
    M('HS9', 'Vocabulary, Collocation', 'Choose the best word: "Imported beef prices have risen ___ since July."',
      ['sharp', 'sharply', 'sharpness', 'sharpen'], 1,
      'We need an adverb after the verb: risen sharply.'),
    M('HS9', 'Register, Formal memo language', 'Which sentence is the most suitable for a recommendation memo to the F&B Manager?',
      ['Beef is way too pricey now, so let\'s ditch it.', 'The cost of imported beef has risen significantly; I would recommend a trial with a local supplier.', 'Beef costs are crazy, honestly.', 'We should totally get cheaper beef, right?'], 1,
      'A memo uses formal, neutral language (risen significantly, I would recommend) and no slang or contractions.'),
    M('HS9', 'Vocabulary, Meaning in context', 'In "The food cost percentage of three dishes is above our target", the writer means that ___.',
      ['the ingredients are too expensive compared with the selling price of those dishes', 'the dishes are too small', 'the dishes are very popular', 'the chef wants to remove the dishes'], 0,
      'Food cost percentage compares the cost of the ingredients with the selling price. "Above our target" means the ingredients cost too much for the price.'),
    O('HS9', 'Genre, Order a recommendation memo', 'Put the parts of Vy\'s memo in the correct order.',
      ['To: Mr David Tran, F&B Manager / From: Vy / Subject: Rising food costs, recommendation',
        'Purpose: This memo summarises recent changes in food costs and recommends action.',
        'Findings: The price of imported beef has risen sharply, while seafood prices have levelled off.',
        'Options: If we raised the price of the beef pho, some regular guests would complain.',
        'Recommendation: I would recommend a six-week trial with a local supplier.',
        'Closing: I would be happy to prepare a weekly cost report during the trial.'],
      'A recommendation memo has a heading, states its purpose, gives the findings, compares the options (often with the second conditional), recommends one and closes with an offer or next step.'),
  ]),
  ...READ('HS9-r', 'Reading, A memo on rising food costs',
    `MEMO
To: Mr David Tran, F&B Manager
From: Nguyen Tuong Vy, F&B intern
Date: 18 November
Subject: Rising food costs on the Sen Kitchen lunch menu: recommendation

1. Purpose
This memo summarises how the cost of our lunch menu has changed since July and recommends action before the Tet period.

2. Findings
Over the last four months, the price of imported beef has risen sharply, while the cost of fresh herbs and vegetables has fluctuated with the weather. Seafood prices increased steadily until September and have since levelled off. As a result, the food cost percentage of three dishes is now well above our target. The most serious case is the beef pho, whose profit margin has fallen to a level that no longer covers our other costs. In contrast, our vegetarian dishes remain highly profitable and are increasingly popular with international guests.

3. Options
If we raised the price of the beef pho, guests might choose it less often, and some regular customers would probably complain. If we reduced the portion size, guests would notice and our online reviews could suffer. A third option would be to switch to a local beef supplier from Lam Dong, whose quality Chef Bao has already tested and approved.

4. Recommendation
I would recommend changing to the local supplier for a trial period of six weeks and promoting the vegetarian dishes more actively on the menu and through our staff. If the trial were successful, we would not need to change our menu prices at all, which would be the most cost-effective solution. I would be happy to prepare a weekly cost report during the trial.

Nguyen Tuong Vy`,
    [
      M('HS9', 'Main idea', 'What is the main purpose of the memo?',
        ['To complain about Chef Bao\'s recipes', 'To describe cost changes and recommend action', 'To announce new menu prices', 'To advertise vegetarian dishes to guests'], 1,
        'Section 1 says the memo "summarises how the cost ... has changed" and "recommends action".'),
      M('HS9', 'Detail', 'What has happened to seafood prices?',
        ['They have risen sharply.', 'They have fluctuated with the weather.', 'They rose steadily and then stopped rising.', 'They have fallen quickly.'], 2,
        'They "increased steadily until September and have since levelled off".'),
      M('HS9', 'Reason', 'According to the memo, why is reducing the portion size a weak option?',
        ['The supplier would not agree.', 'Guests would notice and reviews could suffer.', 'The chef has not tested it.', 'It would take more than six weeks.'], 1,
        '"If we reduced the portion size, guests would notice and our online reviews could suffer."'),
      M('HS9', 'Vocabulary in context', 'In the memo, "fluctuated" means the cost of herbs and vegetables ___.',
        ['went up and down', 'stayed the same', 'fell to zero', 'rose once'], 0,
        'Fluctuate means change up and down without a clear pattern; here it depends on the weather.'),
      M('HS9', 'Language', 'Why does Vy write "If we raised the price ..." and not "If we raise the price ..."?',
        ['Because the price went up in the past', 'Because she is discussing a possible option that she does not recommend', 'Because it is a rule', 'Because it is a mistake'], 1,
        'The second conditional presents an imagined, less likely option. It sounds careful and shows she is not recommending it.'),
    ]),
  ...LISTEN('HS9-l', 'Listening, Costs at the Mây Rooftop Bar',
    `David: OK, thanks for coming, both of you. Vy, you've been looking at the cost reports for the Mây Rooftop Bar. What have you found?
Vy: Well, Mr David, the main problem is fresh limes and imported spirits. Lime prices have fluctuated a lot this year, and they rose sharply in October because of the floods in the Mekong Delta. Imported gin has gone up steadily since the start of the year, and the supplier says it won't come down soon.
David: That's what I was afraid of. Chef Bao, what's your view?
Chef Bao: Honestly, I wouldn't change the recipes. Our signature cocktail, the Lotus Sour, is what guests come for. If we used less lime, it would taste different, and people would notice straight away.
David: Fair point. What about the price? If we put the Lotus Sour up a little, would guests still buy it?
Vy: Some would, but it's already one of the most expensive cocktails in District 1. If we raised it again, I think we'd lose some of our local guests. I looked at our reviews, and price is already the most common complaint.
David: So what would you suggest?
Vy: Two things. First, we could buy limes directly from a farm cooperative in Tien Giang. Their prices are more stable, because they sign a contract for six months. Second, I'd suggest replacing the imported gin with a Vietnamese craft gin. Several bars in the city have already done it, and guests like the local story.
Chef Bao: I've tried that gin. It's actually very good.
David: Interesting. If we switched, we'd need new menu descriptions, and staff would have to learn how to talk about it.
Vy: I'd be happy to write the new descriptions.
David: Great. Then let's do this. Vy, could you put all this in a short memo by Friday, with the options and your recommendation? I'll take it to Ms Ha next week.`,
    [
      M('HS9', 'Gist', 'What is the meeting mainly about?',
        ['Hiring new bar staff', 'Rising costs of ingredients at the bar and possible solutions', 'A guest complaint about service', 'Planning the Mid-Autumn dinner'], 1,
        'Vy describes rising costs of limes and gin, and the team discusses options.'),
      M('HS9', 'Detail', 'How have imported gin prices changed?',
        ['They have fluctuated.', 'They have levelled off.', 'They have gone up steadily.', 'They have dropped slightly.'], 2,
        'Vy says "Imported gin has gone up steadily since the start of the year."'),
      M('HS9', 'Attitude', 'What is Chef Bao\'s opinion about changing the cocktail recipe?',
        ['He is against it, because guests would notice the difference.', 'He thinks it is the best option.', 'He has no opinion.', 'He wants to remove the cocktail.'], 0,
        '"I wouldn\'t change the recipes ... If we used less lime, it would taste different, and people would notice."'),
      M('HS9', 'Inference', 'Why are the cooperative\'s lime prices more stable?',
        ['The limes are imported.', 'The cooperative signs six-month contracts.', 'The cooperative is in District 1.', 'The limes are smaller.'], 1,
        'Vy says their prices are more stable "because they sign a contract for six months".'),
      M('HS9', 'Next step', 'What does Mr David ask Vy to do?',
        ['Call the gin supplier', 'Train the bar staff', 'Write a memo with the options and a recommendation', 'Raise the price of the Lotus Sour'], 2,
        '"Vy, could you put all this in a short memo by Friday, with the options and your recommendation?"'),
    ]),
  ...SPEAK('HS9', 'Speaking, Recommend an option to the F&B Manager',
    'You are Vy. Mr David Tran asks for your recommendation about coffee at the Sen Kitchen breakfast buffet. Notes: the price of Arabica coffee beans has risen sharply this year and is still rising; Robusta prices have remained fairly stable; many guests drink three or four cups. Options: (1) raise the room rate with breakfast: guests may book elsewhere; (2) use Robusta only: international guests may not like the stronger taste; (3) a blend of Robusta and Arabica, plus a "Vietnamese coffee corner" with phin filters as a guest experience. Describe the trend, discuss at least two options with the second conditional and make a formal recommendation with a reason. Speak for 90–120 seconds. Do not calculate figures; focus on the language.',
    `Thank you for asking me, Mr David. I'd like to explain the situation with our breakfast coffee and then make a recommendation. This year, the price of Arabica beans has risen sharply, and it is still going up. Robusta prices, on the other hand, have remained fairly stable. This matters because many of our guests drink three or four cups at breakfast.

We have three options. If we raised the room rate with breakfast, some guests might book another hotel, which would be risky in a competitive market. If we used only Robusta, the cost would be lower, but many international guests would probably find the taste too strong. The third option would be a blend of Robusta and Arabica, together with a Vietnamese coffee corner with phin filters.

I would recommend the third option. It would keep our costs under control, and at the same time it would give guests a local experience they could talk about in their reviews. If you agree, I would be happy to work with Chef Bao on a two-week trial.`,
    ['Language: describes the trend accurately (has risen sharply, has remained stable) and uses the second conditional at least twice (If we raised ..., guests might ...) with formal recommending language (I would recommend ...)',
      'Task and reasoning: compares at least two options from the notes with their likely effects and gives a clear recommendation supported by a reason; no calculations',
      'Delivery and register: speaks fluently for 90–120 seconds at a natural pace, with a polite, professional tone suitable for a manager']),
  ...WRITE('HS9', 'Writing, A recommendation memo',
    'Mr David Tran asks you to write the memo from the meeting at the Mây Rooftop Bar. Notes: fresh lime prices have fluctuated and rose sharply in October (floods); imported gin prices have risen steadily and will probably stay high; the Lotus Sour is the best-selling cocktail and price is already the most common complaint in reviews. Options: raise the cocktail price; use less lime (Chef Bao is against it); buy limes from a farm cooperative in Tien Giang (stable six-month contract) and switch to a Vietnamese craft gin. Write a memo to Mr David with: a heading, a purpose, findings with trend language, at least two options in the second conditional, and one recommendation with a reason and a next step. Use a formal register. Write 160–200 words.',
    `MEMO
To: Mr David Tran, F&B Manager
From: Nguyen Tuong Vy, F&B intern
Date: 27 November
Subject: Ingredient costs at the Mây Rooftop Bar: recommendation

Purpose
This memo summarises recent changes in the cost of two key ingredients and recommends a solution.

Findings
The price of fresh limes has fluctuated throughout the year and rose sharply in October because of flooding in the Mekong Delta. Meanwhile, the cost of imported gin has risen steadily and is likely to remain high. Both ingredients are used in the Lotus Sour, our best-selling cocktail.

Options
If we raised the price of the Lotus Sour, we would probably lose local guests, as price is already the most common complaint in our reviews. If we used less lime, the taste would change and regular guests would notice.

Recommendation
I would recommend buying limes from a farm cooperative in Tien Giang, which offers stable prices on a six-month contract, and switching to a Vietnamese craft gin. This would control costs without changing our prices or the quality of the drink. I would be happy to write the new menu descriptions.`,
    ['Language: uses trend language accurately (fluctuated, rose sharply, risen steadily, remain high) and at least two second conditionals with correct forms (If + past simple, would + verb)',
      'Task: includes the findings and options from the notes and one clear recommendation with a reason and a next step; no calculations',
      'Organisation and register: memo heading and headed sections (Purpose, Findings, Options, Recommendation); formal, concise style with no contractions'], 180),

  /* ---------------- HS10, Health, Safety and Incident Reports — narrative tenses and reported speech ---------------- */
  ...USE([
    C('HS10', 'Language focus, Which tense?', 'Sort the sentences from an incident report by the tense of the underlined idea.', ['Background (past continuous)', 'Main event (past simple)', 'Earlier action (past perfect)'],
      [['Mr Tai was carrying a crate of plates.', 0], ['Breakfast service was starting.', 0], ['He slipped on a patch of water.', 1], ['Vy called the duty manager.', 1], ['A cleaner had mopped the floor ten minutes earlier.', 2], ['Nobody had put out a wet floor sign.', 2], ['The plates broke.', 1]],
      'The past continuous sets the scene (was carrying, was starting). The past simple gives the main events in order (slipped, called, broke). The past perfect shows an action that happened before the main events (had mopped, had put out).'),
    M('HS10', 'Language focus, Past continuous and past simple', 'Complete the sentence: "While the porter ___ along the corridor, he slipped."',
      ['walked', 'was walking', 'had walked', 'walks'], 1,
      '"While" introduces the background action in progress, so we use the past continuous: was walking.'),
    M('HS10', 'Language focus, Past perfect', 'Complete the sentence: "When the manager arrived, a first-aider ___ the cut."',
      ['already cleaned', 'was already cleaning', 'had already cleaned', 'has already cleaned'], 2,
      'The cleaning happened before the manager arrived, so we use the past perfect: had already cleaned.'),
    M('HS10', 'Language focus, Reported speech', 'Report the cleaner\'s words: "I am in a hurry because breakfast is starting."',
      ['The cleaner said that she is in a hurry because breakfast starts.', 'The cleaner said that she was in a hurry because breakfast was starting.', 'The cleaner told that she was in a hurry.', 'The cleaner said me she was in a hurry.'], 1,
      'In reported speech the tense moves back (am becomes was, is starting becomes was starting). "Said" is not followed by a person; "told" needs one.'),
    M('HS10', 'Register, Objective language', 'Which sentence is the most objective for an incident report?',
      ['The porter was careless and stupid.', 'The porter slipped on a wet area that had no warning sign.', 'It was the worst accident ever.', 'I think the cleaner made a terrible mistake.'], 1,
      'An incident report states facts without blame or emotional words.'),
    M('HS10', 'Team chat, A quick update', 'Which message is the best team chat update after the corridor incident?',
      ['OMG Tai fell, so bad!!!', 'Quick update: a porter slipped in the service corridor at 7.40. Nobody was seriously hurt. The corridor is closed until further notice; please use the other lift.', 'Someone was careless again in the corridor.', 'Accident. Bye.'], 1,
      'A team chat update is short and factual: what happened, the result, and what colleagues must do now. No emotional words or blame.'),
    O('HS10', 'Genre, Order an incident report', 'Put the sections of an incident report in the correct order.',
      ['Details: date, time, location, people involved',
        'Description: what happened, in time order',
        'Immediate action: first aid and what was done at once',
        'Witness statements: what other people said',
        'Root cause and contributing factors',
        'Recommendations: corrective actions to prevent it from happening again'],
      'An incident report gives the facts first, then the events, the immediate action and the witnesses\' words, then analyses the causes and ends with recommendations.'),
  ]),
  ...READ('HS10-r', 'Reading, An incident report: a slip in the service corridor',
    `INCIDENT REPORT, LOTUS RIVERSIDE HOTEL
Date and time: Saturday 21 November, about 7.40 a.m.
Location: Service corridor between the Sen Kitchen and the staff lift
Reported by: Nguyen Tuong Vy, intern (Food and Beverage)
Person injured: Mr Pham Van Tai, kitchen porter

Description
At about 7.40 a.m., Mr Tai was carrying a crate of clean plates from the dishwashing area to the restaurant. While he was walking along the corridor, he slipped on a patch of water and fell onto his left side. Several plates broke, and he cut his right hand. A cleaner had mopped the corridor about ten minutes earlier, but she had not put out a wet floor sign, as all the signs had been left in a storeroom on another floor.

Immediate action
Vy, who was working nearby, called the duty manager, Mr Le Minh Quang, at 7.45 a.m. By the time he arrived, a trained first-aider had already cleaned and covered the cut. Mr Tai was taken to the hotel clinic, where the nurse stated that the cut was not deep but that he should rest for the day. The area was closed and the broken plates were removed in accordance with hotel procedures.

Witness statements
The cleaner stated that she had been in a hurry because breakfast service was starting. A cook told Mr Quang that he had noticed water on that floor several times that week.

Root cause and contributing factors
The root cause was a wet floor without a warning sign. Contributing factors were time pressure at the start of breakfast and the size of the crate, which blocked Mr Tai's view of the floor.

Recommendations
1. Keep two wet floor signs in every corridor cleaning cupboard.
2. Mop service corridors before 6.30 a.m. or after breakfast.
3. Use trolleys for heavy loads of plates.`,
    [
      M('HS10', 'Main idea', 'What is the main purpose of the report?',
        ['To blame the cleaner for the accident', 'To record the facts of an incident, its causes and how to prevent it', 'To ask for a new kitchen porter', 'To complain about the breakfast service'], 1,
        'The report gives the facts, analyses the causes and recommends corrective actions; it does not blame anyone.'),
      M('HS10', 'Detail', 'Why was there no wet floor sign?',
        ['The cleaner did not know the rule.', 'The signs were broken.', 'The signs had been left in a storeroom on another floor.', 'Mr Quang had removed the signs.'], 2,
        '"... she had not put out a wet floor sign, as all the signs had been left in a storeroom on another floor."'),
      M('HS10', 'Sequence', 'What had happened before Mr Quang arrived?',
        ['A first-aider had cleaned and covered the cut.', 'Mr Tai had gone home.', 'The nurse had written the report.', 'The corridor had been mopped again.'], 0,
        '"By the time he arrived, a trained first-aider had already cleaned and covered the cut."'),
      M('HS10', 'Vocabulary in context', 'In the report, a "contributing factor" is ___.',
        ['the main reason for the incident', 'a reason that helped the incident to happen', 'a person who saw the incident', 'a type of injury'], 1,
        'The root cause is the main reason; contributing factors (time pressure, the large crate) made it more likely.'),
      M('HS10', 'Language', 'Which sentence from the report uses reported speech?',
        ['The area was closed.', 'Mr Tai was carrying a crate of clean plates.', 'A cook told Mr Quang that he had noticed water on that floor.', 'Use trolleys for heavy loads of plates.'], 2,
        '"told Mr Quang that he had noticed ..." reports the cook\'s words, with the tense moved back.'),
    ]),
  ...LISTEN('HS10-l', 'Listening, A safety review meeting',
    `Ms Ha: Good afternoon, everyone. As you know, we've had two safety events this month, so I'd like to review them and look at how we work together as a team. Ms Lan, could you start?
Ms Lan: Of course. Last Tuesday, one of my room attendants, Thao, had a near miss on the seventh floor. She was pushing her trolley out of the service lift when the lift doors started to close. She pulled the trolley back just in time. Nobody was hurt, but a bottle of cleaning liquid fell and broke.
Ms Ha: Did she report it?
Ms Lan: Yes, she came to my office straight away. She said that the doors had been closing too quickly for about a week, and that two other attendants had noticed it too.
Ms Ha: So the problem had been there for a week, and nobody had reported it to maintenance?
Ms Lan: I'm afraid so. When I asked the team, they told me they had thought someone else had already reported it.
Ms Ha: That's an important point for all of us. Mr Quang, what about Saturday's incident?
Mr Quang: Mr Tai slipped in the service corridor while he was carrying plates. Vy wrote the report, and it was very clear. The root cause was a wet floor with no sign. The cook told me he'd seen water there several times that week, but again, nobody had reported it.
Ms Ha: So in both cases, people had seen the hazard but hadn't said anything. That isn't about one person. It's about how our teams communicate. From next week, I'd like every department to report near misses on the new safety form, even small ones. Maintenance will check the lift doors tomorrow, and Ms Lan will put two wet floor signs in every cleaning cupboard. Vy, could you design the form? Keep it simple, one page.
Vy: Yes, Ms Ha. I'll send you a draft by Thursday.
Ms Ha: Thank you. Let's review the results at the end of next month.`,
    [
      M('HS10', 'Gist', 'What is the main purpose of the meeting?',
        ['To welcome new staff', 'To review two safety events and how the teams communicate', 'To plan a guest event', 'To choose a new lift supplier'], 1,
        'Ms Ha says she wants to review the two events and "look at how we work together as a team".'),
      M('HS10', 'Detail', 'What was Thao doing when the lift doors started to close?',
        ['She was cleaning a room.', 'She was pushing her trolley out of the lift.', 'She was talking to Ms Lan.', 'She was carrying plates.'], 1,
        '"She was pushing her trolley out of the service lift when the lift doors started to close."'),
      M('HS10', 'Reported speech', 'What did the room attendants tell Ms Lan?',
        ['They had thought someone else had already reported the problem.', 'They had repaired the doors.', 'They had never used the lift.', 'They had reported it to maintenance.'], 0,
        '"... they told me they had thought someone else had already reported it."'),
      M('HS10', 'Inference', 'What does Ms Ha see as the common problem in both events?',
        ['Staff were too slow.', 'The equipment was too old.', 'People had seen the hazards but had not reported them.', 'The reports were badly written.'], 2,
        '"So in both cases, people had seen the hazard but hadn\'t said anything ... It\'s about how our teams communicate."'),
      M('HS10', 'Next step', 'What will Vy do?',
        ['Check the lift doors', 'Buy wet floor signs', 'Design a one-page near-miss form', 'Interview Thao'], 2,
        'Ms Ha asks Vy to design the form, and Vy promises a draft by Thursday.'),
    ]),
  ...SPEAK('HS10', 'Speaking, Report an incident to the General Manager',
    'You are Vy. Ms Pham Thu Ha, the General Manager, calls you to her office. She wants an oral report on an incident you saw. Notes: yesterday, about 3 p.m., main storeroom; Mr Khoa, storeroom assistant, was moving 25 kg rice bags from a delivery; the trolley was being used by another team; he lifted a bag alone, from the floor, and twisted; felt pain in his lower back; you called Mr Quang; first-aider gave an ice pack; Mr Khoa said the bags had always been lifted by two people before; he had not had manual handling training. Report what happened, what was done, what people said, the root cause and one recommendation. Use the past continuous, past simple, past perfect and reported speech. Speak for 90–120 seconds, objectively.',
    `Good morning, Ms Ha. I'd like to report the incident that I saw in the main storeroom yesterday afternoon.

At about three o'clock, Mr Khoa, the storeroom assistant, was moving twenty-five-kilo bags of rice from a delivery. The trolley was being used by another team at that time, so he lifted one bag alone, straight from the floor. While he was turning to put it on the shelf, he twisted and felt a sharp pain in his lower back.

I called Mr Quang immediately. By the time he arrived, a first-aider had already given Mr Khoa an ice pack and helped him to sit down. Later, Mr Khoa told us that the bags had always been lifted by two people before, and he said that he had not had any manual handling training.

In my view, the root cause was that a heavy load was lifted by one person without the right equipment. A contributing factor was that no trolley was available. I would recommend manual handling training for all storeroom staff and a second trolley for deliveries. Thank you.`,
    ['Language: uses the past continuous for background, the past simple for the main events, the past perfect for earlier actions and reported speech (told us that ..., said that he had ...) accurately',
      'Task and objectivity: reports the facts from the notes in time order, the immediate action, the root cause and one recommendation, without blame or emotional language',
      'Delivery: speaks for 90–120 seconds with clear organisation and a calm, professional tone suitable for the General Manager']),
  ...WRITE('HS10', 'Writing, An incident report',
    'Write the incident report about Mr Khoa\'s back injury for the hotel safety file. Notes: Wednesday 25 November, about 3 p.m., main storeroom; Mr Do Van Khoa, storeroom assistant; he was moving 25 kg rice bags from a delivery; the trolley had been taken by the banqueting team; he lifted a bag alone from the floor and twisted while he was turning; pain in lower back; Vy called the duty manager, Mr Quang; first-aider gave an ice pack; Mr Khoa was sent home and told to see a doctor. Witness: the delivery driver said Mr Khoa had been working very fast because another delivery was waiting. Mr Khoa said he had not had manual handling training. Write the report with headings: details, description, immediate action, witness statements, root cause and contributing factors, recommendations. Use narrative tenses, reported speech and an objective, formal register. Write 160–200 words.',
    `INCIDENT REPORT
Date and time: Wednesday 25 November, about 3 p.m.
Location: Main storeroom
Person injured: Mr Do Van Khoa, storeroom assistant
Reported by: Nguyen Tuong Vy, intern

Description
Mr Khoa was moving 25 kg bags of rice from a delivery. The storeroom trolley had been taken by the banqueting team, so he lifted a bag alone from the floor. While he was turning towards the shelf, he twisted and felt pain in his lower back.

Immediate action
I called the duty manager, Mr Le Minh Quang. A first-aider gave Mr Khoa an ice pack. He was sent home and was advised to see a doctor.

Witness statements
The delivery driver stated that Mr Khoa had been working very fast because another delivery was waiting. Mr Khoa said that he had not had any manual handling training.

Root cause and contributing factors
The root cause was a heavy load lifted by one person without equipment. Contributing factors were time pressure and a lack of training.

Recommendations
1. Provide manual handling training for all storeroom staff.
2. Buy a second trolley for the storeroom.
3. Require two people for loads over 20 kg.`,
    ['Language: uses the past continuous, past simple and past perfect accurately, and reports both witnesses\' words in reported speech with the tense moved back',
      'Task: includes all the facts from the notes, the root cause, contributing factors and at least two corrective actions, with no blame or opinion',
      'Organisation and register: all six headings in the correct order; formal, objective and concise language (stated, in accordance with, was advised to)'], 180),
];

// Lesson plans: same fields as mkt-lessons.js, plus `homework` (due before the next class).
export const LESSONS = {
  MID: {
    minutes: { leadIn: 5, vocab: 8, model: 12, genre: 6, language: 12, listening: 10, speaking: 12, writing: 18, check: 5 },
    leadIn: "This is your midterm practice under exam conditions. Do each section once, without notes or a dictionary, and keep to the time for each stage. Do not check answers until the stage is finished. Afterwards, compare your answers with the key and read every explanation, even for answers you got right. Your aim is to find out which skills from Units 1 to 7 are secure and which need more work. Today's language: the forms of Units 1 to 7, especially there is / there are, the past simple, much / many, must / have to / should, comparatives and I'd recommend.",
    discussion: [
      "Which part of an English exam makes you most nervous, and why?",
      "What do you usually do when you do not know a word in a reading text?",
      "Which unit from 1 to 7 was the most useful for your internship, and why?",
    ],
    genreMoves: [
      ["Use of English: read the whole sentence", "Find the clue words (plural nouns, time phrases, rules or advice) before you choose", "eight suites, last summer, It is a hotel rule"],
      ["Reading: gist then detail", "Read the subject line and the first paragraph for the purpose, then scan for details", "What is the main purpose?, Find the key word"],
      ["Listening: predict and note", "Read the questions first and note times, numbers and names while you listen", "eleven thirty, twenty-five guests, this afternoon"],
      ["Speaking: plan three points", "Use the 1 minute of planning to note content, not sentences", "In Menu A, there are ..., ... is cheaper than ..., I'd recommend ..."],
      ["Writing: cover every point", "Number the task points and tick each one in your plan", "(1) what you did, (2) what you enjoy and find difficult, (3) one rule and one suggestion"],
      ["Check before time is up", "Leave 3 minutes to check verbs, spelling and word count", "Is every verb in the right form?, Is it 90-110 words?"],
    ],
    genreNote: "The midterm mixes genres from Units 1 to 7: a fact sheet, a staff profile, a guest leaflet, a job application email, a menu description, briefing notes and an event menu proposal. In every writing task, decide the reader, the purpose and the right tone before you write. An email needs a greeting, one short paragraph for each point and a polite closing. Short paragraphs make your organisation visible to the marker.",
    speakingPrep: "You have 1 minute to plan under exam conditions. Note: what is in each menu, two ways they are different, one fact about the group, and your recommendation with a reason. Useful language: In Menu A, there are ..., Menu B is more expensive than ..., The group has only ..., so ..., I'd recommend ..., because ...",
    speakingFollowUp: "Mark your partner with the three marking points: language, task, delivery. Give one score for each and one sentence of advice for the final exam.",
    writingFrame: [
      "Greeting and purpose: Dear ..., I am writing to tell you about my first week at ...",
      "What you did: I worked in ... I usually started at ... On Wednesday I learned to ...",
      "What you enjoy and find difficult: I really enjoy ...-ing ... However, I am not very good at ... yet.",
      "Rule: There are some important rules. For example, we must / have to ...",
      "Suggestion: I think the hotel should ..., because ...",
      "Closing: Best regards, Vy",
    ],
    checklist: [
      "I covered all three numbered points in the task.",
      "I used the past simple for my first week (worked, started, learned).",
      "I used enjoy + -ing and must or have to correctly.",
      "My email has a greeting, short paragraphs and a polite closing.",
      "My email is 90-110 words.",
    ],
    homework: [
      "Workbook (20 minutes): redo every midterm practice item you answered wrongly and write one sentence explaining the correct answer.",
      "Flashcards (10 minutes): review the vocabulary of Units 1 to 7 and mark the 10 words you still forget.",
      "Writing (15 minutes): rewrite your first-week email using your lecturer's feedback and submit the new version.",
      "Real-world task (10 minutes): read three English guest reviews of a hotel in Ho Chi Minh City on a booking website and write a 50-70 word reply to one of them, using the review-reply chunks.",
    ],
  },

  HS8: {
    minutes: { leadIn: 7, vocab: 8, model: 12, genre: 8, language: 12, listening: 10, speaking: 12, writing: 16, check: 5 },
    leadIn: "Last week a supplier delivered a box of prawns to the Sen Kitchen, and nobody checked the temperature. Chef Bao threw the whole box away and decided to rewrite the kitchen procedures. He asks Vy to help. A clear procedure (SOP) tells every cook exactly what to do, in the same order, every time, and it protects guests from food poisoning. Today you will read a kitchen SOP and learn to write one. Today's language: the present simple passive for procedures (is checked, are stored) and sequencers (First, Then, After that, Once ..., Finally).",
    discussion: [
      "What do you do at home to keep food fresh and safe?",
      "Which foods go bad very quickly in Ho Chi Minh City's hot weather?",
      "Why do you think hotels write their kitchen rules down instead of only telling new staff?",
    ],
    genreMoves: [
      ["Title", "Name the procedure and give it a number", "SOP 07: Receiving and storing chilled food"],
      ["Purpose", "Say why the procedure exists in one or two sentences", "This procedure keeps ... safe, It protects guests from ..."],
      ["Steps", "List each step in order, using the passive and sequencers", "First, ... is checked, Then ... are stored, After that, ..."],
      ["Standards", "Give the exact limit or rule inside a step", "It must be 5°C or below, within 15 minutes"],
      ["Records", "Say how the task is recorded", "Finally, ... is recorded in the log and signed"],
      ["Responsibility", "Say who follows the procedure and who to tell about problems", "All cooks on shift ..., Any problem must be reported to ..."],
    ],
    genreNote: "An SOP is short, clear and impersonal. Each step is one numbered sentence, and the present simple passive keeps the focus on the action (the food is labelled), not on the person. Sequencers make the order clear, and exact standards (temperatures, times) leave no room for guessing. Avoid 'you', 'we' and informal words; use 'must' only for strict rules.",
    speakingPrep: "You have 2 minutes to plan. Write the seven steps as key words only (spread, cool, cover, label, store, use, throw away). Next to each, write the passive verb you will use (is spread, is covered). Useful language: First, ..., Then ..., After that, ..., Next, ..., Finally, ..., It must not ..., If you're not sure, ...",
    speakingFollowUp: "Your partner, the new intern, retells the procedure in two sentences. Did they get the order right? Count your passive verbs: was 'is' or 'are' always there? Say one step again more clearly.",
    writingFrame: [
      "Title: MÂY ROOFTOP BAR, SOP 12: Cleaning the ice machine",
      "Purpose: This procedure keeps ... It is done every ..., before ...",
      "Steps 1-2: First, the machine is switched off. Then ...",
      "Steps 3-4: After that, the inside is washed ... Next, it is sanitised ...",
      "Steps 5-6: Once ..., it is switched on again. Finally, ... is recorded in ...",
      "Responsibility: All bar staff on ... Any problem must be reported to ...",
    ],
    checklist: [
      "My SOP has a title, a purpose, numbered steps and a responsibility line.",
      "Every step uses the present simple passive with 'is' or 'are' (is switched off, not 'switched off').",
      "I used at least four different sequencers (First, Then, After that, Once, Finally).",
      "I did not use 'you', 'we' or informal words.",
      "My SOP covers all the notes and is 110-130 words.",
    ],
    homework: [
      "Workbook (15 minutes): finish the HS8 vocabulary and passive items you did not complete in class.",
      "Flashcards (10 minutes): learn the 12 HS8 words and write one passive sentence for five of them.",
      "Speaking (10 minutes): record yourself explaining how you wash your hands correctly (about 1 minute) with the passive and sequencers, and upload it.",
      "Real-world task (10 minutes): a guest asks in the hotel chat whether the beef pho contains gluten or peanuts; write a reply of under 40 words using 'Let me check with the chef' and 'This dish contains ...', then write three hygiene rules in the passive for your own kitchen.",
    ],
  },

  HS9: {
    minutes: { leadIn: 7, vocab: 8, model: 14, genre: 8, language: 12, listening: 10, speaking: 12, writing: 15, check: 4 },
    leadIn: "Mr David Tran, the F&B Manager, is worried: the cost of some ingredients has gone up quickly this year, but the Sen Kitchen has not changed its menu prices. He asks Vy to look at the cost reports and write a recommendation memo. In this unit you will not calculate anything: your job is to describe costs, prices and trends clearly and to discuss options in careful, formal English. Today's language: the language of trends (rise sharply, fluctuate, level off), cost vocabulary (food cost percentage, profit margin, selling price) and the second conditional for options (If we raised ..., guests would ...).",
    discussion: [
      "Which everyday price has changed most for you this year? Has it risen sharply, risen steadily or fluctuated?",
      "If your favourite cafe raised its prices, would you still go there? Why or why not?",
      "Why might a restaurant prefer to change a supplier instead of changing its menu prices?",
    ],
    genreMoves: [
      ["Heading", "Show the reader, writer, date and a clear subject", "To: ..., From: ..., Subject: Rising food costs: recommendation"],
      ["Purpose", "State why you are writing in one sentence", "This memo summarises ... and recommends ..."],
      ["Findings", "Describe the cost changes with trend language", "... has risen sharply, ... has fluctuated, ... has levelled off, As a result, ..."],
      ["Options", "Compare the possible actions and their likely effects", "If we raised ..., guests would ..., A third option would be to ..."],
      ["Recommendation", "Choose one option and give a reason", "I would recommend ..., This would be the most cost-effective solution"],
      ["Next step", "Offer help or say what will happen next", "I would be happy to ..., If the trial were successful, ..."],
    ],
    genreNote: "A recommendation memo is formal, concise and organised under headings. Findings are facts, so describe trends precisely with a verb and an adverb (risen sharply, increased steadily). Options are not yet decided, so the second conditional (If we raised ..., guests would ...) sounds careful and objective. Make one clear recommendation with a reason, and avoid contractions and informal words.",
    speakingPrep: "You have 2 minutes to plan. Draw three boxes: Trend, Options, Recommendation. In Trend, write one verb and adverb for each type of coffee. In Options, write one 'If we ..., ... would ...' sentence for at least two options. In Recommendation, write your choice and one reason. Useful language: The price of ... has risen sharply, ... on the other hand, have remained stable, If we ..., guests might ..., The third option would be ..., I would recommend ..., because ...",
    speakingFollowUp: "Your partner, the F&B Manager, asks one follow-up question (What would happen if guests did not like it?). Answer with a second conditional. Then check: did you use 'would' only in the main clause, never after 'if'?",
    writingFrame: [
      "Heading: MEMO, To: Mr David Tran, F&B Manager, From: ..., Date: ..., Subject: ...",
      "Purpose: This memo summarises ... and recommends ...",
      "Findings: The price of ... has fluctuated ... and rose sharply in ... Meanwhile, the cost of ... has risen steadily ...",
      "Options: If we raised ..., we would probably ... If we used ..., ... would ...",
      "Recommendation: I would recommend ..., which ... This would ...",
      "Next step: I would be happy to ...",
    ],
    checklist: [
      "My memo has a heading and the sections Purpose, Findings, Options and Recommendation.",
      "I described each trend with a verb and an adverb (rose sharply, risen steadily, fluctuated).",
      "I used at least two second conditionals with the past simple after 'if' and 'would' in the main clause.",
      "My language is formal: no contractions (I would, not I'd) and no slang.",
      "I gave one clear recommendation with a reason, in 160-200 words, without calculations.",
    ],
    homework: [
      "Workbook (15 minutes): complete the HS9 trend and second conditional items and read the explanations for any mistakes.",
      "Flashcards (10 minutes): learn the 12 HS9 words and collocations; write one sentence each for 'profit margin', 'food cost percentage' and 'level off'.",
      "Writing (20 minutes): finish your recommendation memo for the Mây Rooftop Bar (160-200 words) and submit it before the next class.",
      "Real-world task (10 minutes): write a 70-90 word email to a real or invented coffee supplier asking for a quote on a six-month contract, using at least three supplier chunks (Could you send us a quote for ...?, Would you be able to offer ...?).",
    ],
  },

  HS10: {
    minutes: { leadIn: 7, vocab: 8, model: 14, genre: 7, language: 12, listening: 10, speaking: 12, writing: 15, check: 5 },
    leadIn: "On Saturday morning, Vy saw a kitchen porter slip in the service corridor and cut his hand. Mr Quang, the duty manager, asked her to write the incident report. A good incident report is objective: it gives the facts in time order, reports what witnesses said, finds the root cause and recommends actions, without blaming anyone. Hotels use these reports to protect staff and guests and to see how well their teams work together. Today's language: the past continuous, past simple and past perfect for telling what happened, and reported speech for witnesses' words.",
    discussion: [
      "Have you ever seen a small accident at work, at school or at home? What happened?",
      "Why is it important to report a near miss, even when nobody is hurt?",
      "Why should an incident report give facts and not opinions?",
    ],
    genreMoves: [
      ["Details", "Give the date, time, place and the people involved", "Date and time: ..., Location: ..., Person injured: ..., Reported by: ..."],
      ["Description", "Tell what happened in time order, background first", "At about ..., ... was carrying ..., While he was ..., he slipped ..."],
      ["Immediate action", "Say what was done at once", "... called the duty manager, By the time he arrived, ... had already ..."],
      ["Witness statements", "Report what other people said, objectively", "The cleaner stated that she had been ..., A cook told Mr Quang that ..."],
      ["Root cause and contributing factors", "Name the main cause and other factors", "The root cause was ..., Contributing factors were ..."],
      ["Recommendations", "List corrective actions to prevent it from happening again", "1. Keep ..., 2. Mop ... before ..., 3. Use ..."],
    ],
    genreNote: "An incident report is a formal record that managers, insurers and inspectors may read later, so it must be accurate, objective and complete. Narrative tenses show the order of events clearly: the past continuous for the background, the past simple for the main events and the past perfect for anything that happened earlier. Reported speech with neutral verbs (stated, said, told) presents witnesses' words without opinion. Headings help the reader find information quickly.",
    speakingPrep: "You have 2 minutes to plan. Draw a timeline with four points: the background (was moving ...), the main event (lifted, twisted), the immediate action (called, had already given) and what people said (told us that ...). Add the root cause and one recommendation. Useful language: I'd like to report ..., At about ..., ... was ...-ing, While he was ..., By the time ..., ... had already ..., He told us that ..., The root cause was ..., I would recommend ...",
    speakingFollowUp: "Your partner, the General Manager, asks two questions (Had this happened before? What did the first-aider say?). Answer with the past perfect and reported speech. Then check: did you give any opinions or blame? Rephrase one sentence objectively.",
    writingFrame: [
      "Details: INCIDENT REPORT, Date and time: ..., Location: ..., Person injured: ..., Reported by: ...",
      "Description: Mr Khoa was moving ... The trolley had been taken by ..., so ... While he was turning, ...",
      "Immediate action: I called ... A first-aider gave ... He was sent home and was advised to ...",
      "Witness statements: The delivery driver stated that ... had been ... Mr Khoa said that he had not ...",
      "Root cause and contributing factors: The root cause was ... Contributing factors were ...",
      "Recommendations: 1. Provide ... 2. Buy ... 3. Require ...",
    ],
    checklist: [
      "My report has all six headings in the correct order.",
      "I used the past continuous for the background, the past simple for the main events and the past perfect for earlier actions.",
      "I reported both witnesses' words with the tense moved back (said that he had not had ...).",
      "My language is objective: no blame, no emotional words, no 'I think'.",
      "My report includes all the facts from the notes and is 160-200 words.",
    ],
    homework: [
      "Workbook (15 minutes): complete the HS10 narrative tense and reported speech items you did not finish in class.",
      "Flashcards (10 minutes): learn the 12 HS10 words; write one objective report sentence with 'root cause', 'near miss' and 'contributing factor'.",
      "Writing (20 minutes): finish your incident report about the storeroom injury (160-200 words) and submit it before the next class.",
      "Real-world task (10 minutes): write a three-line team chat update about the storeroom injury (Quick update: ..., Nobody was seriously hurt, ...) and note three English safety signs you see at work or on campus.",
    ],
  },
};
