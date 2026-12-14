// English for Hospitality (ESP, CEFR A1–B2), units PJ1, PJ2, RV2 and FX.
// Project workshops (the Mid-Autumn Welcome Dinner), final review and exam practice. Lotus Riverside Hotel is the
// running case and Vy, the intern, is the learner's point of view. English is the goal; hospitality is the context.
// Method: task- and project-based learning, lexical chunks with high real use at work (team chat, guest messages,
// presenting to a client, online reviews, short video job interviews), with CEFR level control per unit.
import { C, O, M, READ, LISTEN, SPEAK, WRITE, USE } from '../helpers.js';

export const EXTRA = [
  /* ---------------- PJ1, Project Workshop 1: Planning the Welcome Dinner — suggesting, agreeing, disagreeing, peer feedback ---------------- */
  ...USE([
    M('PJ1', "Useful phrases, Making a suggestion", "Complete the suggestion in the planning meeting: '___ we serve mooncakes and green tea at the end of the dinner?'",
      ["Let's", "Why don't", "How about to", "We could to"], 1,
      "'Why don't we + verb ...?' is a friendly suggestion. 'Let's' is followed by the verb with no 'we' (Let's serve ...), and 'How about' is followed by -ing (How about serving ...?)."),
    M('PJ1', "Useful phrases, Disagreeing politely", "Ms Mai Anh suggests a buffet. You think a set menu is better for the long, narrow terrace. What is the most polite reply?",
      ["A buffet is a terrible idea.", "No. We must have a set menu.", "I see your point, but a buffet might be difficult on the terrace. What about a set menu?", "I don't care about the buffet."], 2,
      "'I see your point, but ...' accepts the other idea before you disagree, and 'What about ...?' offers an alternative. The other replies sound rude to a colleague."),
    M('PJ1', "Useful phrases, Agreeing", "Mr David Tran says: 'Let's start at seven, so the guests have time to check in.' Which reply shows strong agreement?",
      ["Maybe, but I'm not sure.", "I couldn't agree more.", "I see what you mean, but ...", "I'm afraid I disagree."], 1,
      "'I couldn't agree more' means 'I agree completely'. The other replies show doubt or disagreement."),
    M('PJ1', "Team chat, A short update", "You post in the event team chat. Which message is clear and professional?",
      ["Hi team, quick update: the start time is now 7 p.m. Lion dance at arrival. Pls check the new plan in the shared folder. Thanks!", "time changed", "HELLO!!! EVERYTHING IS DIFFERENT NOW, READ IT!!!", "Dear Sir or Madam, I am writing to inform you that the time of the event has been changed."], 0,
      "A team chat message is short and friendly, but it gives the key facts and one clear action. 'time changed' gives no facts, capitals sound angry, and the formal letter style is too heavy for a chat."),
    O('PJ1', "Cohesion, Order sentences from Team 3's plan", "Put these sentences from Team 3's draft event plan in the correct order. Use the time words and the words that point back.",
      ["We plan to hold the Mid-Autumn Welcome Dinner for 60 Mekong Trails guests on the riverside terrace.",
        "Guests will arrive at 7 p.m. and receive a glass of lotus tea and a paper lantern.",
        "After that, Chef Bao's team will serve a five-course Vietnamese set menu.",
        "During dessert, guests can make their own small lanterns by the river.",
        "However, the terrace has no roof, so we also need a plan for rain.",
        "In that case, the dinner will move inside to Sen Kitchen, which seats 80 people."],
      "'We plan to hold' introduces the event. 'Guests will arrive' starts the programme, 'After that' and 'During dessert' continue it in time order. 'However' turns to a problem, and 'In that case' points back to rain, so it comes last."),
  ]),
  ...READ('PJ1-r', "Reading, Team 3's draft event plan",
    "Draft event plan, Team 3: Mid-Autumn Welcome Dinner\n\n" +
    "Purpose: To welcome 60 guests from Mekong Trails on their first night in Ho Chi Minh City and to show them a Vietnamese Mid-Autumn celebration.\n\n" +
    "Date and place: Friday 25 September, 6:30 to 9:30 p.m., on the riverside terrace of Lotus Riverside Hotel.\n\n" +
    "Programme: Guests arrive at 6:30 p.m. and receive a welcome drink and a paper lantern. At 7 p.m. Ms Pham Thu Ha, the General Manager, gives a short welcome speech. Then Sen Kitchen serves a five-course set menu. During dessert, a lion dance group performs by the river, and guests can make their own small lanterns.\n\n" +
    "Menu: Chef Tran Gia Bao suggests a set menu, not a buffet, because the terrace is long and narrow. There will be a vegetarian choice for every course.\n\n" +
    "Staff: Ms Hoang Mai Anh coordinates the event. Mr David Tran needs eight waiters, and two bartenders will come from Mây Rooftop Bar.\n\n" +
    "Rain plan: If it rains, the dinner moves inside to Sen Kitchen. We should decide by 3 p.m. on the day.\n\n" +
    "Questions for feedback: Is the programme too long for guests after a day of travel? Should we start at 7 p.m. instead?",
    [
      M('PJ1', "Reading, Main idea", "What is the main purpose of the dinner?",
        ["To welcome the Mekong Trails group and show them a Mid-Autumn celebration", "To train new waiters for Sen Kitchen", "To sell paper lanterns to hotel guests", "To celebrate the hotel's tenth birthday"], 0,
        "The Purpose section says the dinner welcomes 60 Mekong Trails guests and shows them a Vietnamese Mid-Autumn celebration."),
      M('PJ1', "Reading, Detail", "Why does Chef Bao prefer a set menu?",
        ["The guests asked for it", "The kitchen is too small for a buffet", "It is faster to cook", "The terrace is long and narrow"], 3,
        "The Menu section says: 'a set menu, not a buffet, because the terrace is long and narrow'."),
      M('PJ1', "Reading, Detail", "What does Team 3 want feedback on?",
        ["The vegetarian dishes", "The length of the programme and the start time", "The number of bartenders", "The rain plan"], 1,
        "The last section asks if the programme is too long after a day of travel and if they should start at 7 p.m."),
    ]),
  ...LISTEN('PJ1-l', "Listening, A planning meeting for the dinner",
    "Mai Anh: Thanks for coming, everyone. We need to agree on three things for the Welcome Dinner today: the start time, the entertainment and the drinks. Vy, you read Team 3's plan. What do you think? " +
    "Vy: I think it's a good plan. But the guests land at four o'clock, so half past six is very early for them. Why don't we start at seven? " +
    "David: I couldn't agree more. They'll need time to check in and have a shower. " +
    "Mai Anh: OK, so seven o'clock. Now, the lion dance. I'm not sure about having it during dessert. It's very loud, and people want to talk while they eat. " +
    "David: I see your point, but it's the highlight of the evening. How about moving it to the start, when the guests arrive? " +
    "Mai Anh: That's a great idea. The drums will welcome them. And the drinks? " +
    "David: I'd suggest lotus tea as a welcome drink, then wine or soft drinks with dinner. Some guests don't drink alcohol. " +
    "Vy: Good point. We should also ask Mekong Trails about allergies and special diets. Shall I email them? " +
    "Mai Anh: Yes, please, Vy. Can you send the email by Wednesday? Chef Bao needs the final list on Thursday afternoon. " +
    "Vy: No problem. I'll do it tomorrow morning. " +
    "Mai Anh: Perfect. So, to sum up: we start at seven, the lion dance welcomes the guests, there's lotus tea on arrival, and Vy emails the agency. Thanks, everyone.",
    [
      M('PJ1', "Listening, Gist", "What is the meeting mainly about?",
        ["Choosing a new head chef", "Agreeing on details of the Welcome Dinner", "Planning a trip for Mekong Trails", "Training staff for the rooftop bar"], 1,
        "Mai Anh says they need to agree on the start time, the entertainment and the drinks for the Welcome Dinner."),
      M('PJ1', "Listening, Detail", "When will the lion dance happen?",
        ["During dessert", "At the end of the evening", "When the guests arrive", "After the speech"], 2,
        "David suggests 'moving it to the start, when the guests arrive', and Mai Anh agrees."),
      M('PJ1', "Listening, Next step", "What will Vy do?",
        ["Meet the guests at the airport", "Call Chef Bao on Thursday", "Order lotus tea for the bar", "Email Mekong Trails about allergies and special diets"], 3,
        "Vy offers: 'Shall I email them?' about allergies and special diets, and she will do it tomorrow morning."),
    ]),
  ...SPEAK('PJ1', "Speaking, Suggest and respond in a planning meeting",
    "You are Vy in the planning meeting for the Mid-Autumn Welcome Dinner. Your colleagues made three suggestions. Notes: (1) Mai Anh: guests make paper lanterns during dinner. Your view: agree, guests love hands-on activities. (2) David: play loud music all evening. Your view: disagree politely, guests are tired after the flight. (3) Your own suggestion: a photo corner with lanterns by the river, so guests can share photos online. Respond to each idea and make your suggestion. Use: I couldn't agree more, I see your point, but ..., Why don't we ...? / How about + -ing? and one reason with because. Speak for about 1 minute.",
    "Thanks, everyone. First, Mai Anh, I couldn't agree more about the paper lanterns. Our guests love activities they can do with their hands, and they can take the lanterns home. David, I see your point about music, because it makes the evening lively. However, I'm not sure loud music all evening is a good idea. The guests will be tired after the flight, and they want to talk. How about playing soft music during dinner and louder music only after the lion dance? Finally, I have a suggestion. Why don't we set up a small photo corner with lanterns by the river? Guests can take photos and share them online, so it's also good for the hotel. What do you think?",
    ["Language: uses suggesting, agreeing and disagreeing chunks accurately (I couldn't agree more, I see your point, but ..., Why don't we ...?, How about + -ing?)",
      "Task: responds to all three ideas from the notes and gives a reason for each view",
      "Delivery: polite, friendly tone; clear and steady pace; understandable pronunciation (B1)"]),
  ...WRITE('PJ1', "Writing, Draft a section of the event plan",
    "Your team is writing the event plan for the Mid-Autumn Welcome Dinner. The reader is Ms Hoang Mai Anh, the Events Coordinator. Write the 'Programme and Rain plan' section. Notes: 7:00 guests arrive, lion dance on the terrace, lotus tea; 7:20 Ms Ha's welcome speech; 7:30 five-course set menu, vegetarian choice; 9:00 mooncakes, green tea, guests make lanterns; 9:30 end. Rain: move to Sen Kitchen (80 seats); Mai Anh decides by 3 p.m.; Vy tells the tour leader. Use: will for the plan, time words (at, after that, then, finally) and one if sentence. Write about 120 words.",
    "Programme and Rain plan\n\n" +
    "Programme\nThe guests will arrive on the riverside terrace at 7 p.m. A lion dance will welcome them, and they will receive a glass of lotus tea. At 7:20, Ms Pham Thu Ha will give a short welcome speech. After that, at 7:30, Sen Kitchen will serve a five-course set menu with a vegetarian choice for every course. Then, at 9 p.m., we will serve mooncakes and green tea, and guests can make their own paper lanterns. Finally, the dinner will end at 9:30.\n\n" +
    "Rain plan\nIf it rains, the dinner will move inside to Sen Kitchen, which has 80 seats. Ms Mai Anh will make the decision by 3 p.m., and Vy will inform the tour leader.",
    ["Language: uses will for plans and a correct first conditional (If it rains, the dinner will ...) with time words (at, after that, then, finally)",
      "Task: includes every time and activity from the notes and the full rain plan (place, decision time, who informs the group)",
      "Organisation: headings (Programme, Rain plan), events in time order, short clear sentences (B1)"], 120),

  /* ---------------- PJ2, Project Workshop 2: Presenting the Event — signposting, handling questions, guest information pack ---------------- */
  ...USE([
    M('PJ2', "Useful phrases, Signposting", "You finish talking about the programme. Choose the best phrase to start the next part of your presentation.",
      ["Any questions?", "That's all, thank you.", "I don't know about the menu.", "Moving on to the menu, ..."], 3,
      "'Moving on to ...' tells the client that a new part of the presentation starts. The others end a talk or sound unprepared."),
    M('PJ2', "Useful phrases, Handling questions", "The Mekong Trails manager asks about the exact cost per guest, and you don't have the figure. What is the best answer?",
      ["That's a good question. Let me check with our sales team and email you this afternoon.", "I don't know.", "That's not important for the dinner.", "Ask Ms Ha, not me."], 0,
      "A professional answer thanks the person, promises to check and gives a time: 'Let me check and email you this afternoon.'"),
    M('PJ2', "Useful phrases, Checking a question", "You did not understand a client's question. Which reply checks the meaning politely?",
      ["What?", "Sorry, do you mean the start time of the dinner or the time of the lion dance?", "Your question is not clear.", "Repeat."], 1,
      "'Sorry, do you mean ... or ...?' checks the meaning and shows you listened. The others sound rude."),
    M('PJ2', "Language focus, Guest information", "Complete the guest information pack: 'Guests ___ to tell their tour leader about any allergies by Thursday at 12 p.m.'",
      ["ask", "are asking", "are asked", "asked"], 2,
      "The present simple passive (are asked) is polite and formal: the hotel does the asking, but the guests are the topic of the sentence."),
    O('PJ2', "Cohesion, Order the stages of a presentation", "Put these sentences from Vy's presentation to Mekong Trails in the correct order. Use the signposting phrases.",
      ["Good afternoon, and thank you for coming.",
        "Today I'd like to present our plan for the Mid-Autumn Welcome Dinner.",
        "I'll talk about three things: the programme, the menu and our rain plan.",
        "First, let's look at the programme.",
        "Moving on to the menu, Chef Bao has created a five-course set menu.",
        "Finally, our rain plan: if it rains, the dinner will move to Sen Kitchen.",
        "So, to sum up, a lively welcome, a local menu and a safe plan B. Are there any questions?"],
      "A presentation greets the audience, states the topic, gives an outline, then moves through the parts with First, Moving on to and Finally. 'To sum up' and the invitation to ask questions close it."),
  ]),
  ...READ('PJ2-r', "Reading, The guest information pack",
    "Mid-Autumn Welcome Dinner: Guest Information\n\n" +
    "Dear Mekong Trails guests,\nWelcome to Lotus Riverside Hotel! We are delighted to invite you to a Mid-Autumn Welcome Dinner on your first evening with us.\n\n" +
    "When: Friday 25 September, 7:00 to 9:30 p.m.\nWhere: The riverside terrace, ground floor, next to Sen Kitchen. From the lobby, follow the lanterns. There are no stairs.\n\n" +
    "What to expect\n7:00 p.m. A lion dance welcomes you on the terrace, followed by a glass of lotus tea.\n7:20 p.m. Ms Pham Thu Ha, our General Manager, says a few words.\n7:30 p.m. A five-course Vietnamese set menu by Chef Tran Gia Bao. Vegetarian dishes are available for every course.\n9:00 p.m. Mooncakes and green tea. You can also make your own paper lantern to take home.\n\n" +
    "Dress code: Smart casual. The terrace is outdoors, so a light jacket is a good idea.\n\n" +
    "Allergies and special diets: Please tell your tour leader by Thursday at 12 p.m., so our kitchen can prepare your meal safely.\n\n" +
    "Bad weather: If it rains, the dinner will be held in Sen Kitchen. The decision is made by 3 p.m., and a note will be left in your room.\n\n" +
    "Questions? Please contact Ms Hoang Mai Anh, Events Coordinator, on extension 214, or call the front desk (dial 0). We look forward to celebrating with you!",
    [
      M('PJ2', "Reading, Purpose", "What is the main purpose of this text?",
        ["To advertise the hotel's rooftop bar", "To give guests the practical details of the dinner", "To ask guests to pay for the dinner", "To explain the history of the Mid-Autumn Festival"], 1,
        "It tells the guests when and where the dinner is, what will happen and what they need to do."),
      M('PJ2', "Reading, Detail", "When must guests give information about allergies?",
        ["By Thursday at 12 p.m.", "On Friday at 3 p.m.", "When they arrive on the terrace", "After the welcome speech"], 0,
        "'Please tell your tour leader by Thursday at 12 p.m.'"),
      M('PJ2', "Reading, Detail", "How will guests know if the dinner moves inside?",
        ["The tour leader will call them", "Ms Mai Anh will speak at the lion dance", "The hotel will send an email to the agency", "There will be a note in their room"], 3,
        "'The decision is made by 3 p.m., and a note will be left in your room.'"),
    ]),
  ...LISTEN('PJ2-l', "Listening, Presenting the plan to the client",
    "Vy: Good afternoon, Ms Ha, and welcome, Ms Lim. Today we'd like to present our plan for the Mid-Autumn Welcome Dinner. I'll talk about three things: the programme, the menu and our plan for bad weather. " +
    "First, the programme. Guests arrive on the terrace at seven, and a lion dance welcomes them. After that, Ms Ha gives a short speech, and dinner starts at half past seven. " +
    "Moving on to the menu, Chef Bao has created a five-course set menu with a vegetarian choice for every course. The highlight is grilled river fish with lemongrass. " +
    "Finally, our rain plan. If it rains, the dinner will move to Sen Kitchen, which has eighty seats. We'll make the decision by three o'clock. " +
    "So, to sum up: a lively welcome, a local menu and a safe plan B. Are there any questions? " +
    "Ms Lim: Thank you, Vy. That was very clear. I have two questions. First, some of our guests are over seventy. Is the terrace easy to reach? " +
    "Vy: That's a good question. Yes, it is. The terrace is on the ground floor, and there's a ramp from the lobby, so there are no stairs. " +
    "Ms Lim: Great. And how long is the lion dance? Some of our guests don't like a lot of noise. " +
    "Vy: I'm not sure of the exact time, I'm afraid. I think it's about ten minutes, but let me check with the performers and email you this evening. " +
    "Ms Ha: Good answer, Vy. We could also seat the older guests further from the drums. " +
    "Ms Lim: Perfect. Thank you both.",
    [
      M('PJ2', "Listening, Structure", "How many main parts does Vy's presentation have?",
        ["Two", "Four", "Three", "Five"], 2,
        "Vy says: 'I'll talk about three things: the programme, the menu and our plan for bad weather.'"),
      M('PJ2', "Listening, Detail", "How do guests get to the terrace?",
        ["By a ramp from the lobby", "By the lift to the rooftop", "By the stairs next to the bar", "By boat from the river"], 0,
        "Vy says there is 'a ramp from the lobby, so there are no stairs'."),
      M('PJ2', "Listening, Handling questions", "What does Vy do when she cannot answer the question about the lion dance?",
        ["She asks Ms Ha to answer", "She changes the topic", "She says the question is not important", "She gives an estimate and promises to check and email Ms Lim"], 3,
        "She says 'I think it's about ten minutes, but let me check with the performers and email you this evening.'"),
    ]),
  ...SPEAK('PJ2', "Speaking, Present the dinner to the client",
    "You are Vy. Present the Mid-Autumn Welcome Dinner to Ms Lim, the manager at Mekong Trails, then answer one question. Notes: outline = programme, menu, rain plan; programme: 7:00 lion dance and lotus tea, 7:20 speech, 7:30 dinner, 9:00 mooncakes and lanterns; menu: five courses, vegetarian choice, highlight grilled river fish with lemongrass; rain plan: Sen Kitchen, decision by 3 p.m. Question from Ms Lim: 'Can guests bring their children?' (you don't know the price for children: promise to check). Use: Today I'd like to present ..., First, ..., Moving on to ..., Finally, ..., To sum up, ... and one handling-questions phrase. Speak for about 1.5 minutes.",
    "Good afternoon, Ms Lim, and thank you for your time. Today I'd like to present our plan for the Mid-Autumn Welcome Dinner. I'll talk about three things: the programme, the menu and our rain plan. First, the programme. At seven o'clock a lion dance will welcome your guests, and they will receive a glass of lotus tea. At 7:20 our General Manager gives a short speech, and dinner starts at 7:30. At nine we serve mooncakes, and guests can make their own lanterns. Moving on to the menu, Chef Bao has prepared five courses with a vegetarian choice for each one. The highlight is grilled river fish with lemongrass. Finally, our rain plan. If it rains, the dinner will move to Sen Kitchen, and we will decide by 3 p.m. So, to sum up: a lively welcome, a local menu and a safe plan B. Are there any questions? ... That's a good question. Yes, children are very welcome. I'm not sure about the price for children, so let me check with our sales team and email you this afternoon.",
    ["Language: signposts every stage accurately (Today I'd like to present ..., First, ..., Moving on to ..., Finally, ..., To sum up, ...) and uses will / present simple for the programme",
      "Task: covers the programme, the menu and the rain plan from the notes and answers the question with a check-and-promise reply (Let me check and email you ...)",
      "Delivery: speaks to the client, not from a script; clear stress on times and names; steady pace for about 1.5 minutes (B1–B2)"]),
  ...WRITE('PJ2', "Writing, A follow-up email to the client",
    "After the presentation, Vy writes to Ms Lim at Mekong Trails. Write Vy's email. Notes: thank her for the meeting; answer the open question: the lion dance lasts 10 minutes (7:00 to 7:10); older guests will sit at the tables furthest from the drums; the guest information pack is attached, please share it with the group before they arrive; reminder: allergies and special diets to the tour leader by Thursday at 12 p.m.; offer more help. Use a clear subject line, a polite opening, short paragraphs, I am happy to confirm that ..., Please find attached ... and a polite closing. Write about 130 words.",
    "Subject: Welcome Dinner: answer to your question and guest information pack\n\n" +
    "Dear Ms Lim,\n\n" +
    "Thank you for meeting us yesterday and for your helpful questions about the Mid-Autumn Welcome Dinner.\n\n" +
    "I have checked with the performers, and I am happy to confirm that the lion dance lasts about ten minutes, from 7:00 to 7:10 p.m. To make the evening comfortable for your older guests, we will seat them at the tables furthest from the drums.\n\n" +
    "Please find attached the guest information pack. We would be grateful if you could share it with the group before they arrive. As a reminder, guests are asked to tell their tour leader about any allergies or special diets by Thursday at 12 p.m.\n\n" +
    "If you need any more information, please do not hesitate to contact me.\n\n" +
    "Kind regards,\nNguyen Tuong Vy\nFood & Beverage Intern, Lotus Riverside Hotel",
    ["Language: uses polite client chunks accurately (I am happy to confirm that ..., Please find attached ..., We would be grateful if you could ..., please do not hesitate to contact me)",
      "Task: answers the open question with the exact time, gives the seating solution, attaches the pack and repeats the allergy deadline",
      "Organisation: clear subject line, one purpose per paragraph, suitable opening and closing for a client (B1–B2)"], 130),

  /* ---------------- RV2, Final Review (HS6–HS10) — must/have to/should, comparatives + would recommend, passive, second conditional and trends, past tenses and reported speech ---------------- */
  ...USE([
    C('RV2', "Review, Verb + noun chunks (HS8–HS10)", "Which verb goes with each noun? Sort the nouns.",
      ["store ...", "report ...", "reduce ..."],
      [["raw meat", 0], ["cooked rice", 0], ["an incident", 1], ["a hazard", 1], ["an injury", 1], ["food costs", 2], ["waste", 2], ["the risk of a fall", 2]],
      "We 'store raw meat / cooked rice' (keep it in a safe place), 'report an incident / a hazard / an injury' (tell a manager officially) and 'reduce food costs / waste / the risk' (make them smaller). Learn them as chunks."),
    M('RV2', "Review, must / have to / don't have to (HS6)", "Complete the briefing: 'Guests ___ book the terrace in advance. Walk-in guests are always welcome.'",
      ["mustn't", "don't have to", "must", "have to"], 1,
      "'Don't have to' means it is not necessary. 'Mustn't' means it is not allowed, which does not fit 'walk-in guests are always welcome'."),
    M('RV2', "Review, Comparatives (HS7)", "Complete the menu proposal: 'A buffet is ___ than a set menu, but the set menu is the most elegant choice.'",
      ["most flexible", "flexibler", "as flexible", "more flexible"], 3,
      "Long adjectives form the comparative with 'more' + adjective + than: more flexible than."),
    M('RV2', "Review, would recommend (HS7)", "Complete the advice to the client: 'For a group of 60, I'd recommend ___ a set menu.'",
      ["serving", "to serve", "serve", "served"], 0,
      "'Recommend' is followed by the -ing form: I'd recommend serving ... (or I'd recommend that we serve ...)."),
    M('RV2', "Review, Present simple passive (HS8)", "Complete the kitchen procedure: 'Raw meat ___ on the bottom shelf of the fridge.'",
      ["stores", "is storing", "is stored", "stored"], 2,
      "Procedures use the present simple passive (is/are + past participle) because the action matters, not the person."),
    M('RV2', "Review, Second conditional (HS9)", "Complete the memo: 'If we ___ the price of the lunch set, we would probably lose some regular customers.'",
      ["raised", "raise", "will raise", "would raise"], 0,
      "The second conditional is for an unlikely or imagined situation: If + past simple, would + verb."),
    M('RV2', "Review, Trend language (HS9)", "Complete the report: 'Food costs ___ sharply in March, from 32% to 38%.'",
      ["raised", "rose", "arose", "grew up"], 1,
      "'Rise - rose - risen' has no object: costs rose. 'Raise' needs an object: we raised the price."),
    M('RV2', "Review, Past perfect (HS10)", "Complete the incident report: 'When the nurse arrived, Chef Bao ___ the burn under cool water for ten minutes.'",
      ["already cools", "has already cooled", "had already cooled", "was already cool"], 2,
      "The past perfect (had + past participle) shows the action that happened before another past action (the nurse arrived)."),
  ]),
  ...READ('RV2-r', "Reading, An incident report",
    "INCIDENT REPORT\n" +
    "Date of incident: 18 September    Time: about 10:40 a.m.\nLocation: Storeroom, Sen Kitchen    Reported by: Nguyen Tuong Vy, F&B intern\n\n" +
    "What happened\nAt about 10:40 a.m., Mr Khoa, a kitchen assistant, was carrying a 20-kilo bag of rice from the delivery area to the storeroom when he slipped on the wet floor near the door. The floor had been mopped ten minutes earlier, but no warning sign had been put out. Mr Khoa fell onto his left side and hurt his wrist.\n\n" +
    "Action taken\nI was checking the delivery list nearby, so I helped him to sit down and called Chef Tran Gia Bao. The chef gave first aid and put ice on the wrist. Mr Khoa was then taken to the hotel clinic, where the nurse said that the wrist was probably not broken but that he should rest it for three days.\n\n" +
    "Witness statement\nMs Thuy, a cleaner, said that she had mopped the floor because a box of fish had leaked. She told me that she had gone to fetch the warning sign when the accident happened.\n\n" +
    "Causes and recommendations\nThe main cause was a wet floor without a warning sign. A second cause was the heavy bag, which Mr Khoa was lifting alone. I would recommend three changes: a warning sign should be kept next to every mop, heavy bags should be moved with a trolley, and the lifting procedure should be reviewed at the next team briefing.",
    [
      M('RV2', "Reading, Purpose", "What is the main purpose of this report?",
        ["To complain about the cleaner", "To ask for a new trolley for the kitchen", "To record the facts of an accident and suggest how to prevent another one", "To explain how to give first aid"], 2,
        "The report gives the facts (what happened, action taken, witness statement) and ends with causes and recommendations."),
      M('RV2', "Reading, Detail", "Why was there no warning sign on the wet floor?",
        ["The cleaner had gone to fetch it when the accident happened", "The hotel did not have any warning signs", "Mr Khoa had moved it", "The floor was not really wet"], 0,
        "Ms Thuy 'told me that she had gone to fetch the warning sign when the accident happened'."),
      M('RV2', "Reading, Language in use", "In 'The floor had been mopped ten minutes earlier', why does the writer use the past perfect?",
        ["To describe a regular routine", "To give an instruction", "To report the cleaner's exact words", "To show that the mopping happened before the fall"], 3,
        "The past perfect shows the earlier of two past actions: first the floor was mopped, then Mr Khoa slipped."),
    ]),
  ...LISTEN('RV2-l', "Listening, A morning briefing in Sen Kitchen",
    "David: Morning, everyone. Just a few points before we open. First, safety. As you know, Khoa slipped in the storeroom last week. From today, a wet-floor sign must be put out every time a floor is mopped. And heavy bags have to be moved with the trolley. You don't have to carry anything heavy alone. Just ask for help. " +
    "Second, hygiene. The health inspector is visiting this month. All cooked food is labelled with the date and the time, and it's kept below five degrees. Please check the fridge temperatures at the start of every shift and write them on the chart. " +
    "Third, our lunch figures. The cost of our lunch sets has gone up from thirty to thirty-six percent since June, mainly because the price of seafood rose sharply. Chef Bao and I are looking at two options. If we used local river fish instead of imported salmon, the cost would fall to about thirty-two percent. Personally, I'd suggest that option, because our guests love local dishes. " +
    "Finally, the Welcome Dinner for Mekong Trails on Friday. Mai Anh needs eight waiters. If you can work that evening, you should tell her by tomorrow. Any questions? No? Great. Have a good shift, everyone.",
    [
      M('RV2', "Listening, Detail", "What is the new rule about mopping?",
        ["Floors must be mopped every hour", "A wet-floor sign must be put out every time", "Only cleaners can mop the storeroom", "Floors must be dry before the kitchen opens"], 1,
        "David says 'a wet-floor sign must be put out every time a floor is mopped'."),
      M('RV2', "Listening, Detail", "Why have the lunch costs gone up?",
        ["The price of seafood rose sharply", "The kitchen hired more staff", "Guests ordered more lunch sets", "The hotel bought a new fridge"], 0,
        "'... mainly because the price of seafood rose sharply.'"),
      M('RV2', "Listening, Opinion", "What does David suggest?",
        ["Raising the price of the lunch sets", "Closing the restaurant at lunchtime", "Asking the health inspector for advice", "Using local river fish instead of imported salmon"], 3,
        "He says 'If we used local river fish instead of imported salmon, the cost would fall ...' and 'I'd suggest that option'."),
    ]),
  ...SPEAK('RV2', "Review, Speaking: Report an incident to your manager",
    "You are Vy. Report an incident to Ms Nguyen Thi Lan, the Executive Housekeeper. Notes: yesterday, 3:15 p.m., room 508; room attendant Thao was cleaning the bathroom; the guest, Mr Brown, came back early; he slipped on the wet bathroom floor; Thao had put a 'Cleaning in progress' sign on the door, but Mr Brown said he hadn't seen it; Thao helped him and called security, who gave first aid to his knee; he said he felt fine. Recommendation: attendants should also put a sign on the bathroom floor. Use the past continuous and past simple, one past perfect, reported speech (He said that ...) and I'd recommend ... Speak for about 1.5 minutes.",
    "Ms Lan, I'd like to report an incident that happened yesterday in room 508. At about 3:15 p.m., Thao was cleaning the bathroom when the guest, Mr Brown, came back to his room early. He walked into the bathroom and slipped on the wet floor. Thao had put a 'Cleaning in progress' sign on the door, but Mr Brown said that he hadn't seen it. Thao helped him to sit down and called security straight away. The security officer gave first aid to his knee. After that, Mr Brown said that he felt fine and that he didn't need a doctor. I think the main problem was that the sign was only on the door. I'd recommend that attendants also put a small sign on the bathroom floor while they are cleaning. I've written a short report, and I can send it to you this afternoon.",
    ["Language: uses past continuous vs past simple (was cleaning when ... came back), one past perfect (had put) and reported speech with the tense moved back (said that he hadn't seen it)",
      "Task: gives the time, place, people, what happened, action taken and one recommendation, in a neutral, factual tone",
      "Delivery: organised in time order with clear linking (when, after that, but); steady pace for about 1.5 minutes (B2)"]),
  ...WRITE('RV2', "Review, Writing: An incident report",
    "You are Vy. Write an incident report for Mr David Tran, the F&B Manager. Notes: Saturday, about 9:15 p.m., Mây Rooftop Bar; bartender Huy was carrying a tray of glasses; a guest, Ms Carter (Mekong Trails group), stood up suddenly; the tray fell and a glass broke; Ms Carter cut her finger; the bar had been very busy for an hour; the security officer cleaned the cut and put on a plaster; Ms Carter said that she was fine and didn't need a doctor; the area was cleaned in five minutes. Recommendations: smaller trays at busy times; one more bartender on Saturday nights. Use headings, the past continuous and past simple, one past perfect, reported speech and I would recommend ... Write about 170 words in a neutral, formal tone.",
    "INCIDENT REPORT\nDate: Saturday    Time: about 9:15 p.m.    Location: Mây Rooftop Bar\nReported by: Nguyen Tuong Vy, F&B intern\n\n" +
    "What happened\nAt about 9:15 p.m., Huy, a bartender, was carrying a tray of glasses to a table when a guest, Ms Carter from the Mekong Trails group, stood up suddenly. The tray fell, and one glass broke. Ms Carter cut her finger on the broken glass. The bar had been very busy for about an hour before the incident.\n\n" +
    "Action taken\nThe security officer cleaned the cut and put on a plaster. Ms Carter said that she was fine and that she did not need a doctor. The area was cleaned and made safe within five minutes.\n\n" +
    "Recommendations\nTo reduce the risk of a similar incident, I would recommend two changes. First, bartenders should use smaller trays at busy times, so that the trays are lighter and easier to control. Second, one more bartender should work on Saturday nights, when the bar is busiest.",
    ["Language: past continuous vs past simple (was carrying ... when ... stood up), one past perfect (had been busy), reported speech (said that she was fine) and passive where useful (was cleaned)",
      "Task: includes time, place, people, what happened, action taken and both recommendations; facts only, no blame",
      "Organisation and register: headings (What happened, Action taken, Recommendations), neutral formal tone, no contractions (B2)"], 170),

  /* ---------------- FX, Final Examination Week — exam practice across HS1–HS10 (A2–B2) ---------------- */
  ...USE([
    M('FX', "Exam practice, there is / there are (HS1)", "Complete the hotel fact sheet: 'There ___ 120 rooms and a rooftop bar at Lotus Riverside Hotel.'",
      ["is", "are", "has", "be"], 1,
      "Use 'there are' before a plural noun (120 rooms). The first noun in the list decides the verb."),
    M('FX', "Exam practice, Present simple (HS2)", "Complete the staff profile: 'Mr Quang ___ the front office team at 7 a.m. every day.'",
      ["meet", "is meet", "meeting", "meets"], 3,
      "Routines use the present simple. With he/she, add -s: meets."),
    M('FX', "Exam practice, Imperatives for directions (HS3)", "A guest asks the way to Ben Thanh Market. Complete: '___ left out of the hotel and walk straight on for ten minutes.'",
      ["Turn", "Turning", "To turning", "Turns"], 0,
      "Directions use the imperative, the base form of the verb: Turn left, walk straight on."),
    M('FX', "Exam practice, Past simple (HS4)", "Complete the job application email: 'Last year I ___ a six-month course in hotel operations.'",
      ["complete", "have complete", "completed", "was complete"], 2,
      "'Last year' is a finished past time, so we use the past simple: completed."),
    M('FX', "Exam practice, much / many (HS5)", "Complete the question to the kitchen: 'How ___ rice do we need for 60 guests?'",
      ["many", "much", "any", "a few"], 1,
      "'Rice' is uncountable, so we ask 'How much ...?'. 'How many' is for countable nouns (how many eggs)."),
    M('FX', "Exam practice, Replying to an online review", "A guest writes online: 'Great food, but our room was noisy.' Which first line of the hotel's reply is the most professional?",
      ["Thank you for your kind words about our food, and we are sorry to hear that your room was noisy.", "Our rooms are never noisy.", "Maybe you should ask for a different room next time.", "Thanks!!!"], 0,
      "A good review reply thanks the guest, repeats the positive point and apologises for the problem, before it explains what the hotel will do."),
    M('FX', "Exam practice, Reported speech (HS10)", "The guest said: 'I can't find my key card.' Report it: 'The guest said that she ___ find her key card.'",
      ["can't", "didn't can", "couldn't", "hasn't could"], 2,
      "In reported speech after 'said', the tense usually moves back: can't becomes couldn't."),
    O('FX', "Exam practice, Order a kitchen procedure (HS8)", "Put the steps of the procedure for receiving a chilled delivery in the correct order.",
      ["First, the delivery is checked against the order form.",
        "Then the temperature of the chilled food is measured.",
        "If it is above 5°C, the delivery is refused.",
        "After that, each box is labelled with the date of delivery.",
        "Finally, the food is put in the walk-in fridge within 15 minutes."],
      "The sequencing words show the order: First, Then, (a condition about the step before), After that, Finally. Each step uses the present simple passive (is checked, is measured)."),
  ]),
  ...READ('FX-r', "Reading, Lotus News: Meet our intern",
    "Lotus News: Meet our intern\n\n" +
    "This month we talk to Nguyen Tuong Vy, a third-year Hotel Management student at VNU University of Social Sciences and Humanities (VNU-USSH) in Hanoi. Vy joined Lotus Riverside Hotel in June for a six-month internship.\n\n" +
    "'I started in the front office with Mr Quang,' Vy says. 'At first I was nervous on the phone, but now I really enjoy talking to guests from different countries.' After two months, she moved to food and beverage, where she works with Mr David Tran and Chef Bao. Her day usually starts at 7 a.m. with a team briefing. Then she helps at breakfast in Sen Kitchen and checks the bookings for events.\n\n" +
    "Her biggest project so far is the Mid-Autumn Welcome Dinner for 60 guests from Mekong Trails. 'I wrote the guest information pack and presented our plan to the agency,' she says. 'It was the most difficult and the most exciting thing I've done here.'\n\n" +
    "What advice does she have for new interns? 'Ask questions, and don't be afraid of mistakes. You don't have to know everything on day one, but you should learn something every day.'\n\n" +
    "After graduation, Vy would like to become an events coordinator. 'If I had the chance, I would work at a resort in Da Nang first,' she says.",
    [
      M('FX', "Reading, Detail", "Where did Vy start her internship?",
        ["In Sen Kitchen", "In the front office", "At Mây Rooftop Bar", "In housekeeping"], 1,
        "'I started in the front office with Mr Quang.'"),
      M('FX', "Reading, Detail", "What was the most exciting thing for Vy?",
        ["Helping at breakfast", "Working with Chef Bao", "Working on the Mid-Autumn Welcome Dinner", "Answering the phone"], 2,
        "She says writing the pack and presenting the plan for the dinner was 'the most difficult and the most exciting thing'."),
      M('FX', "Reading, Inference", "What does Vy mean by 'You don't have to know everything on day one'?",
        ["It is normal to learn step by step", "New interns must study before they start", "Managers know everything", "Interns should not ask questions"], 0,
        "'Don't have to' means it is not necessary; she also says 'learn something every day', so learning step by step is normal."),
    ]),
  ...LISTEN('FX-l', "Listening, A call from the tour leader",
    "Vy: Good morning, Lotus Riverside Hotel, Food and Beverage. This is Vy speaking. How can I help you? " +
    "Mr Hai: Hello, Vy. This is Hai, the tour leader from Mekong Trails. I'm calling about the Welcome Dinner on Friday. " +
    "Vy: Hello, Mr Hai. Yes, everything is ready for sixty guests. " +
    "Mr Hai: Well, that's the thing. Two more people have joined the tour, so we're now sixty-two. " +
    "Vy: Sixty-two. No problem, I'll tell Ms Mai Anh. Are there any special diets in the group? " +
    "Mr Hai: Yes. Four guests are vegetarian, and one lady has a nut allergy. A serious one. " +
    "Vy: Thank you. Let me write that down: four vegetarians and one guest with a nut allergy. I'll make sure Chef Bao knows. Can I have the guest's name, please? " +
    "Mr Hai: It's Mrs Walker. W-A-L-K-E-R. " +
    "Vy: Thank you. And is your arrival time still the same? " +
    "Mr Hai: Actually, no. Our flight has been changed, so we'll land at five instead of four. Could we start the dinner a little later? " +
    "Vy: I think so. Would half past seven be OK? " +
    "Mr Hai: Half past seven is perfect. " +
    "Vy: Great. I'll check with Ms Mai Anh and send you the new programme by this afternoon. " +
    "Mr Hai: Thank you, Vy. You've been very helpful. " +
    "Vy: You're welcome, Mr Hai. Have a good day.",
    [
      M('FX', "Listening, Detail", "How many guests will come to the dinner now?",
        ["Sixty", "Sixty-four", "Fifty-eight", "Sixty-two"], 3,
        "'Two more people have joined the tour, so we're now sixty-two.'"),
      M('FX', "Listening, Detail", "What special need does Mrs Walker have?",
        ["She is vegetarian", "She has a serious nut allergy", "She needs a wheelchair", "She does not eat fish"], 1,
        "Mr Hai says 'one lady has a nut allergy. A serious one.' and then gives her name."),
      M('FX', "Listening, Detail", "What new start time do they agree?",
        ["7:30 p.m.", "7:00 p.m.", "5:00 p.m.", "8:00 p.m."], 0,
        "Vy asks 'Would half past seven be OK?' and Mr Hai says it is perfect."),
    ]),
  ...SPEAK('FX', "Exam practice, Speaking: Brief a new intern",
    "You are Vy. A new intern, Khanh, starts in Sen Kitchen tomorrow. Brief him for about 1 minute. Notes: shift 6:30 a.m. to 3 p.m.; team briefing with Mr David Tran at 6:45; must wear a clean uniform and a name badge; must wash hands before touching food; doesn't have to bring lunch (free staff meal at 11 a.m.); should ask Chef Bao before using the big knives; tip: learn the names of regular guests. Use must, have to, don't have to, should and a friendly opening and closing.",
    "Hi Khanh, welcome to the team! Let me tell you about your first day. Your shift starts at 6:30 a.m. and finishes at 3 p.m. At 6:45 there's a short team briefing with Mr David Tran, so please don't be late. You must wear a clean uniform and your name badge every day. In the kitchen, you have to wash your hands before you touch any food. That's very important. You don't have to bring lunch, because there's a free staff meal at 11 a.m. Also, you should ask Chef Bao before you use the big knives. And one tip from me: try to learn the names of our regular guests. They really like that. If you have any questions, just ask me. See you tomorrow!",
    ["Language: uses must / have to (rules), don't have to (not necessary) and should (advice) with the correct meaning",
      "Task: gives the times, the rules and the tip from the notes in a logical order with a friendly opening and closing",
      "Delivery: clear, steady pace; friendly tone; understandable pronunciation of times (B1)"]),
  ...WRITE('FX', "Exam practice, Writing: Confirm changes to a booking",
    "You are Vy. After the call with Mr Hai (tour leader, Mekong Trails), write an email to confirm the changes to the Welcome Dinner. Notes: thank him for the call; guests now 62 (not 60); four vegetarian guests; Mrs Walker has a serious nut allergy, Chef Bao has been told and her dishes will be prepared separately; new start time 7:30 p.m. because the flight lands at 5 p.m.; updated programme attached; ask him to reply if anything is wrong. Use I am writing to confirm ..., Please find attached ..., Could you ...? and a polite closing. Write about 120 words.",
    "Subject: Welcome Dinner on Friday: confirmed changes\n\n" +
    "Dear Mr Hai,\n\n" +
    "Thank you for your call this morning. I am writing to confirm the changes to the Mid-Autumn Welcome Dinner.\n\n" +
    "The group is now 62 guests instead of 60. Four guests are vegetarian, and Mrs Walker has a serious nut allergy. Chef Bao has been informed, and her dishes will be prepared separately. Because your flight now lands at 5 p.m., the dinner will start at 7:30 p.m.\n\n" +
    "Please find attached the updated programme. Could you check it and reply if anything is not correct?\n\n" +
    "We look forward to welcoming your group on Friday.\n\n" +
    "Kind regards,\nNguyen Tuong Vy\nFood & Beverage Intern, Lotus Riverside Hotel",
    ["Language: uses confirming chunks accurately (I am writing to confirm ..., Please find attached ..., Could you ...?) and one passive (has been informed, will be prepared)",
      "Task: confirms every change from the call: 62 guests, four vegetarians, the nut allergy, 7:30 start, attached programme",
      "Organisation: subject line, short paragraphs with one purpose each, polite opening and closing (B1)"], 120),
];

// [unitId, stem, options (FIRST option = correct answer; the seed shuffles them), bloom]
export const Q = [
  ['PJ1', "Which chunk is best for making a friendly suggestion in a team meeting?", ["Why don't we ...?", "You must ...", "I want you to ...", "Do it now."], 'Remember'],
  ['PJ1', "Which reply disagrees politely?", ["I see your point, but I'm not sure it works on the terrace.", "That's wrong.", "No way.", "Bad idea."], 'Remember'],
  ['PJ1', "A colleague says: 'I couldn't agree more.' What does she mean?", ["She agrees completely", "She does not agree", "She is not sure", "She cannot hear you"], 'Understand'],
  ['PJ1', "Complete the suggestion: 'How about ___ the lion dance to the start of the evening?'", ["moving", "move", "to move", "moved"], 'Apply'],
  ['PJ1', "Complete the plan: 'If it ___, the dinner will move to Sen Kitchen.'", ["rains", "will rain", "rained", "raining"], 'Apply'],
  ['PJ1', "Which peer feedback is balanced, specific AND gives a reason?", ["'Your programme is clear. However, 6:30 is early because the guests land at four. You could start at seven.'", "'Your plan is good.'", "'Start at seven.'", "'The programme is wrong and too long.'"], 'Analyze'],

  ['PJ2', "Which phrase introduces the next part of a presentation?", ["Moving on to the menu, ...", "Any questions?", "Thank you for listening.", "Could you repeat that?"], 'Remember'],
  ['PJ2', "Which phrase closes a presentation?", ["So, to sum up, ...", "First, let's look at ...", "Today I'd like to present ...", "Moving on to ..."], 'Remember'],
  ['PJ2', "Why does a guest information pack use 'Guests are asked to ...'?", ["It is polite and formal, and the guests are the topic", "It describes the past", "It gives a personal opinion", "It is a question"], 'Understand'],
  ['PJ2', "A client asks a question you cannot answer now. Which reply is the most professional?", ["'That's a good question. Let me check and email you this afternoon.'", "'I don't know.'", "'That's not important.'", "'Ask someone else.'"], 'Apply'],
  ['PJ2', "Complete the email to the client: 'Please find ___ the guest information pack.'", ["attached", "attach", "attaching", "to attach"], 'Apply'],
  ['PJ2', "Which sentence is the best for the 'Bad weather' part of a guest information pack?", ["If it rains, the dinner will be held in Sen Kitchen, and a note will be left in your room.", "Rain is possible in September in Ho Chi Minh City.", "We hope it doesn't rain!", "The terrace has no roof and it is very nice."], 'Analyze'],

  ['RV2', "Choose the correct meaning: 'You don't have to bring lunch.'", ["It is not necessary to bring lunch", "You are not allowed to bring lunch", "You should bring lunch", "You must bring lunch"], 'Understand'],
  ['RV2', "Complete the proposal: 'The set menu is ___ choice for a large group.'", ["the most elegant", "the more elegant", "most elegant", "elegantest"], 'Apply'],
  ['RV2', "Complete the procedure: 'All cooked food ___ with the date and time.'", ["is labelled", "labels", "is labelling", "labelled"], 'Apply'],
  ['RV2', "Complete the memo: 'If we used local fish, the cost ___ to about 32%.'", ["would fall", "will fall", "falls", "fell"], 'Apply'],
  ['RV2', "Choose the correct sentence for an incident report.", ["He was carrying a heavy bag when he slipped.", "He carried a heavy bag when he was slipping.", "He was carry a heavy bag when he slipped.", "He is carrying a heavy bag when he slipped."], 'Apply'],
  ['RV2', "The cleaner said: 'I mopped the floor.' Which report is correct?", ["The cleaner said that she had mopped the floor.", "The cleaner said that I mopped the floor.", "The cleaner said me that she mopped the floor.", "The cleaner told that she has mopped the floor."], 'Analyze'],

  ['FX', "Complete the fact sheet: 'Lotus Riverside Hotel ___ 120 rooms.'", ["has", "have", "is", "there are"], 'Remember'],
  ['FX', "Complete the guest's question: 'How ___ guests are in the group?'", ["many", "much", "any", "some"], 'Remember'],
  ['FX', "A guest writes in a chat: 'Can I check in early?' Which reply is friendly and professional?", ["'Of course! Your room will be ready at 12 p.m. Would you like us to keep your bags until then?'", "'No.'", "'Check-in is 2 p.m. Read the website.'", "'Maybe. Call us.'"], 'Apply'],
  ['FX', "In a short video job interview you are asked: 'Why do you want to work in hospitality?' Which answer is the best?", ["'I really enjoy meeting people from different countries, and my internship taught me how to work in a team.'", "'Because I need money.'", "'I don't know, my parents chose it.'", "'Hospitality is a big industry.'"], 'Apply'],
  ['FX', "Complete the report: 'When the security officer arrived, the guest ___ already ___ to her room.'", ["had / gone", "has / gone", "was / going", "did / go"], 'Apply'],
  ['FX', "Which sentence would you use in a recommendation memo to a manager?", ["I would recommend using local river fish, because it would reduce food costs.", "Use local fish now!", "Local fish is maybe OK, I think, I don't know.", "I recommend to use local fish."], 'Analyze'],
];

// [term, Vietnamese, definition, unitId, part of speech, word family, example, collocations]
export const VOCAB = [
  ["Why don't we ...?", 'Sao chúng ta không ...?', 'A friendly chunk for making a suggestion to colleagues.', 'PJ1', 'chunk', 'suggest (v), suggestion (n)', "Why don't we start the dinner at seven, so the guests have time to check in?", "Why don't we try ..., Why don't we ask ..., Why don't we move ..."],
  ["I see your point, but ...", 'Tôi hiểu ý bạn, nhưng ...', 'A polite chunk for disagreeing: you accept the other idea before you give your own.', 'PJ1', 'chunk', 'point (n), see (v)', "I see your point, but the lion dance is very loud during dinner.", "I see your point, but I'm not sure ..., I see what you mean, but ..."],
  ['agree on', 'thống nhất về', 'To decide something together after a discussion.', 'PJ1', 'phrasal verb', 'agree (v), agreement (n), agreed (adj)', 'The team agreed on a start time of 7 p.m.', 'agree on a time, agree on the menu, agree on a plan'],
  ['rain plan', 'phương án dự phòng khi trời mưa', 'What an outdoor event will do if the weather is bad; also called plan B.', 'PJ1', 'noun phrase', 'plan (n, v), planning (n)', 'Our rain plan is to move the dinner inside to Sen Kitchen.', 'have a rain plan, a safe plan B, make a decision by 3 p.m.'],
  ['Moving on to ...', 'Chuyển sang ...', 'A signposting chunk that starts the next part of a presentation.', 'PJ2', 'chunk', 'move (v), movement (n)', 'Moving on to the menu, Chef Bao has created five courses.', "Moving on to ..., Let's now turn to ..., Finally, ..., To sum up, ..."],
  ["Let me check and get back to you.", 'Để tôi kiểm tra rồi phản hồi lại anh/chị.', 'A professional chunk for a question you cannot answer now.', 'PJ2', 'chunk', 'check (v, n)', "That's a good question. Let me check and get back to you this afternoon.", 'let me check, get back to you, email you by ...'],
  ['dietary requirements', 'yêu cầu về chế độ ăn', 'Special needs about food, for example vegetarian meals or allergies.', 'PJ2', 'noun phrase', 'diet (n), dietary (adj)', 'Please tell your tour leader about any dietary requirements by Thursday.', 'special dietary requirements, a nut allergy, a vegetarian option'],
  ['dress code', 'quy định trang phục', 'The kind of clothes guests are expected to wear at an event.', 'PJ2', 'noun', 'dress (n, v), code (n)', 'The dress code for the dinner is smart casual.', 'smart casual dress code, follow the dress code, the dress code is ...'],
];

export const GRAMMAR = [];

// [id, type, unitId, title, minutes, body]
export const LIB = [
  ['R-HSD-01', 'activity', 'PJ1', 'Planning meeting role play', 30,
    'Teams of four plan one part of the Mid-Autumn Welcome Dinner (programme, menu, drinks or rain plan). Each student gets a role card: Ms Mai Anh (chairs the meeting), Mr David Tran (worries about staff), Chef Bao (worries about the kitchen) and Vy (thinks about the guests). Step 1: read the card for two minutes. Step 2: hold a ten-minute meeting; every student must make one suggestion (Why don\'t we ...? / How about + -ing?), agree once (I couldn\'t agree more) and disagree politely once (I see your point, but ...). Step 3: the chair sums up the decisions in one sentence each and posts them in the class team chat.'],
  ['R-HSD-02', 'group_project', 'PJ1', 'Draft the event plan', 60,
    'In teams of four, write the first draft of the event plan for the Mid-Autumn Welcome Dinner for 60 Mekong Trails guests on the riverside terrace. Divide the sections: purpose, date and place, programme, menu, staff and rain plan. Agree on the same times and numbers before you write. Then swap drafts with another team and give balanced feedback on sticky notes: one strength with a reason, one point to improve, one suggestion (I really like ... because ..., However, ..., You could ...). Revise your draft before the next class.'],
  ['R-HSD-03', 'activity', 'PJ2', 'Client presentation and questions rehearsal', 40,
    'Teams rehearse a two-minute presentation of their dinner plan to the client. Step 1: one student plays Ms Lim from Mekong Trails and prepares two questions (for example about older guests, children, noise or prices). Step 2: the team presents with signposting (Today I\'d like to present ..., First, ..., Moving on to ..., Finally, ..., To sum up, ...) and ends with "Are there any questions?". Step 3: the team answers; for any question they cannot answer, they use a check-and-promise reply (Let me check and email you this afternoon). Step 4: record the second rehearsal on a phone and watch it together.'],
  ['R-HSD-04', 'worksheet', 'PJ2', 'Guest information pack builder', 30,
    'Students get the parts of a guest information pack in the wrong order: greeting, when and where, what to expect, dress code, allergies and special diets, bad weather, contact. First, they put the parts in a logical order. Second, they underline the polite forms for guests (Please ..., Guests are asked to ..., ... is a good idea) and circle every time and place. Third, they rewrite three rude or unclear sentences ("You must come at 7!", "Food: Vietnamese", "Rain = inside") in a polite, clear style.'],
  ['R-HSD-05', 'activity', 'RV2', 'Incident report chain', 30,
    'Work in groups of three. Student A reads an incident card (a slip in the kitchen, a cut at the bar, a guest who fell in the bathroom) and tells B what happened in one minute, using the past continuous and past simple. B takes notes and reports to C with reported speech (A said that ...). C writes the "What happened" section of an incident report with one past perfect sentence. Groups compare their report with the card and check what was lost or changed.'],
  ['R-HSD-06', 'worksheet', 'RV2', 'HS6–HS10 language clinic', 40,
    'A one-page worksheet with five short sections, one for each unit. Section 1 (HS6): choose must, have to, should or don\'t have to for a shift briefing. Section 2 (HS7): compare a buffet, a set menu and a family-style menu and complete "I\'d recommend ...". Section 3 (HS8): rewrite kitchen rules in the present simple passive with First, Then and After that. Section 4 (HS9): describe a simple food-cost chart (rose sharply, fell slightly, remained stable) and complete two second conditional sentences. Section 5 (HS10): correct five mistakes in a short incident report. Answers are on the back.'],
  ['R-HSD-07', 'activity', 'FX', 'Mock speaking exam', 30,
    'Students work in pairs as candidate and examiner. Step 1: the candidate draws a task card at A2, B1 or B2 level (give directions to a guest, brief a new intern, recommend a menu option, report an incident). Step 2: the candidate has one minute to plan and then speaks for one to two minutes. Step 3: the examiner marks with the three criteria from the card (language, task, delivery) and gives one strength and one tip. Then swap roles.'],
  ['R-HSD-08', 'practical', 'FX', 'Timed writing practice', 45,
    'Under exam conditions, students write one short text in 25 minutes: a booking confirmation email, a reply to an online review, a recommendation memo or an incident report. They first spend five minutes planning the parts of the genre. After writing, they use the checklist to edit the text for ten minutes and swap with a partner for a final check of spelling, times and names.'],
  ['R-HSD-09', 'worksheet', 'PJ1', 'Useful phrases for work: a hospitality phrase bank', 15,
    'A one-page phrase bank of high-frequency chunks for hotel work, grouped by task. Team meetings: Why don\'t we ...?, How about + -ing?, I couldn\'t agree more, I see your point, but ..., Let\'s go with ... Team chat: Quick update: ..., Can someone cover ...?, Noted, thanks! Guest messages: Of course! Your room will be ready at ..., We\'re sorry to hear that ..., Is there anything else I can help with? Presenting to a client: Today I\'d like to present ..., Moving on to ..., To sum up, ... Handling questions: That\'s a good question., Sorry, do you mean ... or ...?, Let me check and get back to you. Online review replies: Thank you for your kind words about ..., We are sorry that ..., We have already ... Students tick the chunks they used this week and add two new ones from their internship.'],
  ['R-HSD-10', 'practical', 'FX', 'Short video job interview practice', 30,
    'Many hotels now ask candidates to record short video answers. Students prepare and record answers of 45–60 seconds to three typical questions: Tell us about yourself. Why do you want to work in hospitality? Tell us about a time you solved a problem for a guest or a team. Step 1: plan each answer with notes, not a script (past simple for experience, like / enjoy / be good at + -ing, one real example from the Welcome Dinner project). Step 2: record on a phone, looking at the camera. Step 3: a partner gives feedback on content, clear language and confidence (eye contact, pace, smile), and the student records the best answer again.'],
];

// Lesson plans: one class period per week (here 90 minutes); stages as in mkt-lessons.js plus homework (30–45 minutes).
export const LESSONS = {
  PJ1: {
    minutes: { leadIn: 5, vocab: 6, model: 10, genre: 8, language: 8, listening: 8, speaking: 15, writing: 25, check: 5 },
    leadIn: "Your class is now the events team at Lotus Riverside Hotel. Ms Hoang Mai Anh has given you a real job: plan the Mid-Autumn Welcome Dinner for 60 Mekong Trails guests on the riverside terrace. Today you work like a real hotel team: you make suggestions, agree and disagree politely, and give each other useful feedback. Read Team 3's draft plan as a model, then draft one section of your own team's plan.",
    discussion: [
      "Suggest one activity for the dinner. Use Why don't we ...? or How about + -ing?",
      "Your partner suggests a buffet. Disagree politely. Use I see your point, but ...",
      "What can go wrong at an outdoor dinner in September? Agree on your top problem and say why.",
    ],
    genreMoves: [
      ["Purpose", "Say why the event happens and who it is for", "To welcome 60 guests from ..., to show them ..."],
      ["Date and place", "Give the exact time and place", "Friday 25 September, 7 to 9:30 p.m., on the riverside terrace"],
      ["Programme", "Give the events in time order", "Guests will arrive at ..., After that, ..., Then ..., Finally, ..."],
      ["Menu and staff", "Say what will be served and who does what", "Chef Bao suggests ..., Mai Anh coordinates ..., We need eight waiters"],
      ["Rain plan", "Say what happens if the weather is bad", "If it rains, the dinner will move to ..., We will decide by ..."],
      ["Questions for feedback", "Ask the readers for help with one or two points", "Is the programme too long?, Should we ...?"],
    ],
    genreNote: "An event plan is a team document, so agree on the same times, numbers and headings before you write. Use will for the plan, time words for the programme and one if sentence for the rain plan. In the meeting and in feedback, the language matters as much as the ideas: suggest with Why don't we ...?, disagree with I see your point, but ..., and give balanced feedback with I really like ... because ..., However, ... and You could ...",
    speakingPrep: "Read the three suggestions in the task. For each one, decide: agree or disagree, and why? Then prepare your own suggestion with one reason. Useful language: I couldn't agree more, I see your point, but ..., I'm not sure that ..., Why don't we ...?, How about + -ing?, because ..., so ...",
    speakingFollowUp: "In your team, compare your answers. Agree on the two best ideas and post them in the class team chat in one short message each (Quick update: we'll ... because ...).",
    writingFrame: [
      "Heading: Programme and Rain plan",
      "Programme: The guests will arrive ... at 7 p.m. A lion dance will ...",
      "At 7:20, ... After that, at 7:30, ... will serve ...",
      "Then, at 9 p.m., ... Finally, the dinner will end at ...",
      "Rain plan: If it rains, the dinner will move ... which has ... seats.",
      "Decision: ... will make the decision by ..., and ... will inform ...",
    ],
    checklist: [
      "I used will for the plan and time words (at, after that, then, finally) in the right order.",
      "My if sentence has the present simple after if and will in the main clause.",
      "All times and numbers are the same as in my team's plan.",
      "In the meeting I made one suggestion, agreed once and disagreed politely once.",
      "My peer feedback had one strength with a reason, one point to improve and one suggestion.",
    ],
    homework: [
      "Finish and revise your team's section of the event plan using the peer feedback from class (20 minutes).",
      "Post a short update in your team chat: what you changed and why, in two or three sentences (5 minutes).",
      "Learn the eight PJ1 and PJ2 chunks in the flashcards and write one sentence about the dinner with each PJ1 chunk (10 minutes).",
      "Read Team 3's plan again and write two questions a client could ask about it (5 minutes).",
    ],
  },
  PJ2: {
    minutes: { leadIn: 5, vocab: 6, model: 10, genre: 8, language: 6, listening: 8, speaking: 20, writing: 22, check: 5 },
    leadIn: "Today your team presents its plan to the client, Ms Lim from Mekong Trails, and prepares the guest information pack. Presenting to a client and answering questions are skills that hotels look for in new staff. You will practise signposting, so the client can follow you, and polite ways to deal with questions you cannot answer at once. Then you will write the follow-up email to the client.",
    discussion: [
      "Think of a good presentation you have seen. What did the speaker do to make it easy to follow?",
      "What information do guests need before an event? List five things.",
      "A client asks a question and you don't know the answer. What should you say?",
    ],
    genreMoves: [
      ["Greeting", "Welcome the reader and say what the text is about", "Dear Mekong Trails guests, Welcome to ..., We are delighted to invite you to ..."],
      ["When and where", "Give the exact time and place and how to get there", "When: ..., Where: ..., From the lobby, follow ..."],
      ["What to expect", "List the programme with times", "7:00 p.m. A lion dance welcomes you ..., 7:30 p.m. ..."],
      ["Practical information", "Tell guests what to wear and what to do before the event", "Dress code: ..., Please tell your tour leader by ..."],
      ["Bad weather", "Explain the rain plan", "If it rains, the dinner will be held in ..., a note will be left in your room"],
      ["Contact", "Say who to contact with questions", "Questions? Please contact ... on extension ..., We look forward to ..."],
    ],
    genreNote: "A guest information pack is for guests, so it is warm but clear: short headings, exact times, and polite forms such as Please ..., Guests are asked to ... and ... is a good idea. The passive (will be held, will be left) keeps the guests as the topic. A presentation needs signposting so the client always knows where you are: Today I'd like to present ..., First, ..., Moving on to ..., Finally, ..., To sum up, ... When you cannot answer a question, thank the person, give what you know and promise a time: Let me check and email you this afternoon.",
    speakingPrep: "Prepare notes, not a script: one key word for each part (programme, menu, rain plan). Write your signposting phrases on a card. Then guess one question the client may ask and prepare a check-and-promise answer. Useful language: Today I'd like to present ..., I'll talk about three things ..., First, ..., Moving on to ..., Finally, ..., To sum up, ..., That's a good question., Let me check and get back to you ...",
    speakingFollowUp: "Listen to a partner's recording. Note which signposting phrases they used and how they answered the question. Give one strength and one tip, then record your presentation again.",
    writingFrame: [
      "Subject: Welcome Dinner: answer to your question and guest information pack",
      "Opening: Dear Ms Lim, Thank you for meeting us ... and for your helpful questions.",
      "Answer: I have checked with ..., and I am happy to confirm that ...",
      "Extra solution: To make the evening comfortable for ..., we will ...",
      "Attachment and request: Please find attached ... We would be grateful if you could ...",
      "Closing: If you need any more information, please do not hesitate to contact me. Kind regards, ...",
    ],
    checklist: [
      "My subject line tells the client what the email is about.",
      "I answered the open question with an exact time.",
      "I used Please find attached ... and We would be grateful if you could ...",
      "I repeated the allergy deadline from the guest information pack.",
      "In my presentation I used First, Moving on to, Finally and To sum up.",
    ],
    homework: [
      "Record your two-minute presentation of the dinner plan on your phone and upload it, using your notes, not a script (15 minutes).",
      "Write your team's guest information pack page (greeting, when and where, what to expect, dress code, allergies, bad weather, contact) in about 150 words (20 minutes).",
      "Write three questions a client might ask about your plan and a check-and-promise answer for each (10 minutes).",
    ],
  },
  RV2: {
    minutes: { leadIn: 5, vocab: 8, model: 12, genre: 6, language: 12, listening: 10, speaking: 12, writing: 20, check: 5 },
    leadIn: "This is your final review of Units 6 to 10: team briefings, event menus, kitchen procedures, menu costing and incident reports. These are real tasks for a new member of a hotel team. Treat each stage as practice for the final exam: try every task first without notes, then check the key and read the explanations.",
    discussion: [
      "Which text from Units 6 to 10 will you use most in your internship: a briefing, a menu proposal, a procedure, a memo or an incident report? Why?",
      "Which grammar is still difficult for you: must and have to, the passive, the second conditional or the past perfect?",
      "Tell your partner about a small accident you saw at work or at home. Use was ...-ing when ...",
    ],
    genreMoves: [
      ["Find the job of the sentence", "Rule, advice or not necessary? Choose must / have to, should or don't have to", "You must wash your hands, You should ask Chef Bao, You don't have to bring lunch"],
      ["Find the doer", "Use the passive when the action matters, not the person", "Raw meat is stored ..., The area was cleaned ..."],
      ["Real or imagined?", "Use the second conditional for an imagined or unlikely situation", "If we used local fish, the cost would fall ..."],
      ["Which past action came first?", "Use the past perfect for the earlier action", "The floor had been mopped ten minutes earlier"],
      ["Report, don't quote", "Move the tense back after said or told me", "She said that she had mopped the floor"],
    ],
    genreNote: "An incident report gives facts, not opinions or blame. It uses headings (What happened, Action taken, Witness statement, Recommendations), the past continuous for the background action and the past simple for the event (was carrying ... when he slipped), the past perfect for earlier actions, reported speech for what people said, and a neutral, formal tone with no contractions. Recommendations use should or I would recommend ...",
    speakingPrep: "Put the notes in time order. Mark the background action (was cleaning) and the event (came back, slipped). Find one earlier action for the past perfect and one sentence for reported speech. Useful language: I'd like to report an incident that happened ..., At about ..., ... was ...-ing when ..., He said that ..., I'd recommend that ...",
    speakingFollowUp: "Swap roles: your partner is Ms Lan and asks two follow-up questions (What time exactly ...?, Did anyone see ...?). Answer them with the past simple and the past perfect.",
    writingFrame: [
      "INCIDENT REPORT: Date, Time, Location, Reported by",
      "What happened: At about ..., ... was ...-ing when ... The bar had been ...",
      "Action taken: The security officer ... Ms Carter said that ...",
      "The area was cleaned and made safe within ...",
      "Recommendations: To reduce the risk of ..., I would recommend two changes. First, ... should ... Second, ...",
    ],
    checklist: [
      "I used the past continuous for the background and the past simple for the event.",
      "I used one past perfect and one reported speech sentence with the tense moved back.",
      "My report gives facts only: no blame and no feelings.",
      "I used headings and a neutral, formal tone with no contractions.",
      "My recommendations use should or I would recommend ...",
    ],
    homework: [
      "Do the HS6–HS10 language clinic worksheet and check your answers with the key (20 minutes).",
      "Write a five-sentence shift briefing for Sen Kitchen with must, have to, don't have to and should (10 minutes).",
      "Review the vocabulary flashcards for HS6–HS10 and write one example sentence for the ten words you find hardest (10 minutes).",
    ],
  },
  FX: {
    minutes: { leadIn: 5, vocab: 8, model: 12, genre: 6, language: 12, listening: 10, speaking: 12, writing: 20, check: 5 },
    leadIn: "This is exam practice for the final examination. The exam tests the English of all ten units, from A2 to B2: reading, listening, speaking, writing, vocabulary and grammar, always in hotel situations like a call from a tour leader, a guest message, an online review or a short job interview. Today you do one practice task of each kind under time limits. Work alone first, then check your answers and read the explanations.",
    discussion: [
      "Which part of the exam is the most difficult for you: reading, listening, speaking or writing? What will you do to prepare?",
      "Tell your partner about your best moment in this course. Use the past simple.",
      "A hotel asks you to record a short video interview. What will you say in the first 30 seconds?",
    ],
    genreMoves: [
      ["Read the task twice", "Underline who you are, who the reader is and what you must include", "You are Vy ..., write to Mr Hai ..., Notes: ..."],
      ["Plan the parts", "Use the moves of the genre you learned", "Subject line, opening, details, attachment, closing"],
      ["Choose the language", "Match the grammar to the job", "Rules = must, procedure = passive, incident = past tenses, imagined = would"],
      ["Check before you submit", "Check names, times, numbers and spelling", "62 guests, 7:30 p.m., Mrs Walker"],
    ],
    genreNote: "In the exam, the task tells you the reader, the purpose and the points to include. Marks go to the language (the right grammar and chunks for the job), the task (every point from the notes) and the organisation or delivery. Use chunks you know are correct (I am writing to confirm ..., Please find attached ..., Could you ...?) instead of long sentences you are not sure about.",
    speakingPrep: "Put the notes into three groups: times, rules (must / have to), and advice (should, a tip). Plan a friendly opening and closing. Useful language: Welcome to the team!, Your shift starts at ..., You must ..., You have to ..., You don't have to ..., You should ..., If you have any questions, just ask me.",
    speakingFollowUp: "Your partner marks your answer with the three criteria (language, task, delivery) and gives one strength and one tip. Then record a 45-second answer to 'Tell us about yourself' as practice for a video job interview.",
    writingFrame: [
      "Subject: Welcome Dinner on Friday: confirmed changes",
      "Opening: Dear Mr Hai, Thank you for your call ... I am writing to confirm ...",
      "Changes: The group is now ... Four guests are ..., and Mrs Walker ...",
      "Kitchen and time: Chef Bao has been informed ... Because your flight ..., the dinner will start at ...",
      "Request: Please find attached ... Could you check it and reply if ...?",
      "Closing: We look forward to ... Kind regards, ...",
    ],
    checklist: [
      "I included every change from the call: number of guests, special diets, allergy, start time.",
      "All names, numbers and times are correct.",
      "I used I am writing to confirm ..., Please find attached ... and Could you ...?",
      "I used one passive (has been informed / will be prepared).",
      "My email has a subject line, short paragraphs and a polite closing.",
    ],
    homework: [
      "Do one timed writing task in 25 minutes: a reply to an online review or a booking confirmation email (25 minutes).",
      "Record a 60-second video answer to 'Why do you want to work in hospitality?' and listen back once (10 minutes).",
      "Read your teacher's feedback from Units 1–10 and list your three most common mistakes with a corrected example of each (10 minutes).",
    ],
  },
};
