// English for Hospitality (ESP, CEFR A2–B2), VNU-USSH (VNU University of Social Sciences and Humanities, Hanoi), Faculty of Tourism Studies: Midterm Examination (Units HS1–HS7, A2–B1)
// and Final Examination (Units HS1–HS10, A2–B2, weighted towards HS6–HS10). Same format, parts, weights and item counts as
// the Marketing papers (js/content/mkt-midterm.js, mkt-final.js). English is tested; hospitality is the context: no
// calculation or hospitality-theory items. Every text, transcript, stem and task is original; nothing is copied from a coursebook.
// Lotus Riverside Hotel facts follow docs/esp/hospitality-english-a1-b2.md (opened 2015; 120 rooms: 80 superior, 32 deluxe
// river-view, 8 suites; about 150 staff; Sen Kitchen, 80 seats; Mây Rooftop Bar; partner Mekong Trails).
// Texts use real workplace genres and high-frequency chunks: guest chat messages, online reviews and replies, phone calls,
// voicemails, shift briefings, emails, SOPs, memos and incident reports.
// Items in each part are graded: earlier items easier (A2), later items harder (B1; B2 in the final).
// Guests, suppliers, clients and other people not named in the course spec are fictional.

// [stem, [correct, wrong, wrong, wrong], explanation]  — the correct option is ALWAYS FIRST; the seed shuffles options.
export const MIDTERM = {
  title: 'Midterm Examination',
  minutes: 120,
  parts: [
    {
      id: 'L', title: 'Part 1, Listening', minutes: 25, weight: 25,
      instructions: 'You will hear four recordings. You will hear each recording twice. Before each recording, read the five questions. Choose the best answer (A, B, C or D) while you listen.',
      groups: [
        {
          title: 'Recording 1, Mr Quang welcomes a guest at the front desk',
          audio: `Mr Quang: Good afternoon, and welcome to Lotus Riverside Hotel. How can I help you?
Guest: Hi. I have a reservation. My name's Sarah Collins.
Mr Quang: Thank you, Ms Collins. Yes, here it is. Three nights in a deluxe river-view room. Could I see your passport, please?
Guest: Sure, here you are.
Mr Quang: Thank you. Your room is 714, on the seventh floor. The lifts are just behind you, on the left. Breakfast is in Sen Kitchen, on the ground floor, from six thirty to ten o'clock.
Guest: Great. Is there a gym?
Mr Quang: Yes, there's a gym and a swimming pool on the fifth floor. They're open from six in the morning to nine in the evening. And Mây Rooftop Bar is on the top floor, if you'd like a drink with a view of the river.
Guest: Lovely. And is there wifi in the room?
Mr Quang: Yes, it's free. The password is on your key card holder. Here are your two key cards.
Guest: Thanks. Oh, one more thing. Can I check out late on Friday? My flight is at nine in the evening.
Mr Quang: Check-out is at twelve, but you can stay in your room until three for no extra charge. After that, we can keep your bags at the front desk.
Guest: Perfect. Thank you very much.`,
          items: [
            ['What is Mr Quang mainly doing?', ['Checking a guest into the hotel', 'Taking a room booking over the phone', 'Showing a guest around the gym', 'Helping a guest to check out'], 'He welcomes the guest, finds her reservation, asks for her passport and gives her the key cards: this is check-in.'],
            ['What is the guest\'s room number?', ['714', '740', '417', '614'], 'Mr Quang says "Your room is 714, on the seventh floor."'],
            ['When is breakfast served?', ['From 6.30 to 10 a.m.', 'From 6 a.m. to 9 p.m.', 'From 7 to 10.30 a.m.', 'Until 12 noon'], 'Breakfast is "from six thirty to ten o\'clock". 6 a.m. to 9 p.m. are the gym and pool hours; 12 is check-out time.'],
            ['Where is the swimming pool?', ['On the fifth floor', 'On the ground floor', 'On the top floor', 'On the seventh floor'], '"There\'s a gym and a swimming pool on the fifth floor." The bar is on the top floor; the guest\'s room is on the seventh.'],
            ['What does Mr Quang offer the guest for Friday?', ['She can keep her room until 3 p.m. at no extra cost.', 'She can check out at 9 p.m.', 'The hotel will drive her to the airport.', 'She can have breakfast in her room.'], '"You can stay in your room until three for no extra charge." Nine in the evening is the time of her flight.'],
          ],
        },
        {
          title: 'Recording 2, A voicemail from Mekong Trails to Ms Mai Anh',
          audio: `Hello, Ms Mai Anh, this is Khanh from Mekong Trails. It's Tuesday morning, about half past nine. I'm calling about our group from Australia. They're arriving on Thursday the twelfth now, not Friday, because the airline changed their flight. So we need the rooms from Thursday night. And there are twenty-two guests now, not twenty. Two more people joined the tour last week, a married couple, so that's one extra double room. Could you also book a table at Sen Kitchen for their first dinner? They get to the hotel at about six, so maybe seven thirty for dinner. One of the guests can't eat peanuts. It's a serious allergy, so please tell the chef. On Friday morning they're visiting the War Remnants Museum and Ben Thanh Market with our guide, so they need an early breakfast, at six thirty. Could you call me back before lunch tomorrow? Thanks a lot. Bye.`,
          items: [
            ['Why is Khanh calling?', ['To change the details of a group booking', 'To cancel the group\'s rooms', 'To complain about a dinner at Sen Kitchen', 'To ask the hotel for a tour guide'], 'He explains a new arrival day, a new number of guests and extra requests: he is updating the booking.'],
            ['When does the group arrive now?', ['On Thursday', 'On Friday', 'On Tuesday', 'On Wednesday'], '"They\'re arriving on Thursday the twelfth now, not Friday." Tuesday is the day of the call.'],
            ['How many guests are in the group now?', ['22', '20', '2', '12'], '"There are twenty-two guests now, not twenty." Two people joined; 12 is the date.'],
            ['What must Ms Mai Anh tell the chef?', ['One guest has a serious peanut allergy.', 'The group wants dinner at six o\'clock.', 'Two guests do not eat meat.', 'The guests want breakfast in their rooms.'], '"One of the guests can\'t eat peanuts. It\'s a serious allergy, so please tell the chef." Six is when they arrive, not dinner time.'],
            ['Why does the group need an early breakfast on Friday?', ['They are going on a tour of the city.', 'Their flight leaves early in the morning.', 'Sen Kitchen is closed after eight.', 'They are checking out of the hotel.'], 'On Friday morning they are visiting the museum and the market with a guide, "so they need an early breakfast".'],
          ],
        },
        {
          title: 'Recording 3, A housekeeping briefing with Ms Lan',
          audio: `Ms Lan: Good morning, everyone. Let's start, because it's a busy day. We have forty-five check-outs and thirty-eight check-ins, so every room has to be ready by two o'clock. First, the Mekong Trails group. They're on the eighth floor, and they're checking out at ten. Hoa and Tuan, you're on eight today. Please start there as soon as they leave. Second, a reminder about the new trolleys. You must lock your trolley when you go into a room. Last week a guest took a bottle of cleaning liquid from an open trolley, and that's dangerous, especially for children. Third, room 512. The guest has asked for no cleaning until after lunch. There's a sign on the door, so you don't have to knock this morning. Oh, and one more thing. Vy, our intern, is with us this week. She's working with Hoa on the eighth floor. Vy, you should watch Hoa carefully in the first two rooms, and then try the third room yourself. Hoa will check it when you finish. Any questions? No? OK, let's have a good day.`,
          items: [
            ['What is the main purpose of the briefing?', ['To give the team instructions for the day', 'To introduce a new kind of trolley', 'To welcome the Mekong Trails group', 'To train Vy to clean a room'], 'Ms Lan goes through the day\'s numbers, the group, a safety rule, one room and the intern: a shift briefing.'],
            ['By what time must all the rooms be ready?', ['2 p.m.', '10 a.m.', 'After lunch', '12 noon'], '"Every room has to be ready by two o\'clock." Ten is when the group checks out.'],
            ['Why must staff lock their trolleys?', ['A guest took cleaning liquid from an open trolley.', 'Some trolleys were stolen last week.', 'The new trolleys are very expensive.', 'Children were playing with the trolleys in the lifts.'], '"Last week a guest took a bottle of cleaning liquid from an open trolley, and that\'s dangerous."'],
            ['What does Ms Lan say about room 512?', ['Staff do not need to knock there this morning.', 'It must be cleaned first.', 'The guest is checking out at ten.', 'Vy will clean it on her own.'], 'The guest wants no cleaning until after lunch, "so you don\'t have to knock this morning". "Don\'t have to" = it is not necessary.'],
            ['What should Vy do in the third room?', ['Clean it herself, then Hoa will check it', 'Watch Hoa clean it carefully', 'Check Hoa\'s work for Ms Lan', 'Put a "Do not disturb" sign on the door'], 'Vy watches Hoa in the first two rooms, "and then try the third room yourself. Hoa will check it".'],
          ],
        },
        {
          title: 'Recording 4, Chef Bao and Mr David Tran choose a menu style',
          audio: `David: Chef, have you got a minute? Saigon Pharma wants a dinner for their staff on the twenty-eighth. Sixty people, in Sen Kitchen.
Chef Bao: Sixty? OK. Buffet or set menu?
David: That's the question. They've asked for our advice.
Chef Bao: Well, a buffet gives the guests more choice, and it's more relaxed. People can walk around and talk. But it's harder to control. We usually cook more food than we need, so there's more waste.
David: And a set menu?
Chef Bao: A set menu is more formal. Everyone gets the same four courses, so it's easier for the kitchen and there's less waste. But we need more waiters, because we serve every table at the same time.
David: Hmm. Their manager said there's a speech and an awards ceremony during dinner.
Chef Bao: Then I'd suggest the set menu. With a buffet, half the room will be at the food tables when the speeches start. With a set menu, everyone's sitting down and listening.
David: Good point. What about guests who don't eat meat?
Chef Bao: That's not a problem. We can offer a vegetarian main course. They just have to tell us the numbers a week before.
David: Great. I'll write to them this afternoon.`,
          items: [
            ['What are David and Chef Bao mainly discussing?', ['Which menu style to recommend for a company dinner', 'How to reduce food waste in Sen Kitchen', 'Whether to hire more waiters for the restaurant', 'What to say in a speech at a staff dinner'], 'The client asked for advice: buffet or set menu. They compare the two and choose one.'],
            ['According to Chef Bao, what is one advantage of a buffet?', ['Guests have more choice.', 'There is less food waste.', 'It is easier for the kitchen.', 'It is more formal.'], '"A buffet gives the guests more choice, and it\'s more relaxed." Less waste, easier for the kitchen and more formal describe the set menu.'],
            ['Why does a set menu need more waiters?', ['Every table is served at the same time.', 'There are four courses.', 'The guests walk around a lot.', 'There will be an awards ceremony.'], '"We need more waiters, because we serve every table at the same time."'],
            ['Why does Chef Bao suggest the set menu?', ['There will be speeches during the dinner.', 'The company wants the cheapest option.', 'Many guests do not eat meat.', 'It is more relaxed than a buffet.'], 'After he hears about the speech and awards, he says "Then I\'d suggest the set menu", because guests will be sitting and listening.'],
            ['What does the company have to do for guests who do not eat meat?', ['Tell the hotel how many there are a week before', 'Choose a buffet instead of a set menu', 'Pay extra for a special main course', 'Ask the guests to bring their own food'], '"They just have to tell us the numbers a week before."'],
          ],
        },
      ],
    },
    {
      id: 'R', title: 'Part 2, Reading', minutes: 35, weight: 25,
      instructions: 'Read the four texts. For each question, choose the best answer (A, B, C or D). Answer from the information in the text.',
      groups: [
        {
          title: 'Text 1: Guest chat messages',
          text: `Lotus Riverside Hotel app: chat with the front desk
Guest: Ms Kim, room 508

08:12 Ms Kim: Hi! Is the pool open now?
08:13 Front desk (Vy): Good morning, Ms Kim! Yes, the pool on the 5th floor is open from 6 a.m. to 9 p.m. You can find towels by the door.
08:20 Ms Kim: Thanks! Also, how do I get to Ben Thanh Market? Is it far?
08:21 Front desk (Vy): It's about 20 minutes on foot, or 5 minutes by taxi. Would you like me to book a taxi for you?
08:23 Ms Kim: No thanks, I'd like to walk. Which way?
08:25 Front desk (Vy): No problem. Turn right out of the main door and go straight along Ham Nghi Street for about 15 minutes. The market is at the end of the street. Please take some water with you!
08:26 Ms Kim: Great. One more thing: can I check out at 2 p.m. tomorrow? Our flight is at 6.
08:28 Front desk (Vy): Yes, a late check-out until 2 p.m. is fine, at no extra charge. I've noted it on your booking.
13:40 Ms Kim: Just got back. The market was amazing, but it's so hot today! Could I get some extra water in the room?
13:41 Front desk (Vy): Of course! Housekeeping will bring four bottles in the next 10 minutes. Is there anything else I can help you with?
13:42 Ms Kim: No, that's all. Thanks so much!
13:42 Front desk (Vy): You're welcome. Enjoy your afternoon!`,
          items: [
            ['What are the messages mainly about?', ['A guest\'s questions and requests during her stay', 'A guest\'s complaint about her room', 'A booking for a tour of the city', 'A problem with a guest\'s bill'], 'Ms Kim asks about the pool, directions, late check-out and extra water; Vy answers each request.'],
            ['What time does the pool close?', ['9 p.m.', '6 a.m.', '2 p.m.', '6 p.m.'], 'The pool "is open from 6 a.m. to 9 p.m." 2 p.m. is the late check-out time; 6 is her flight.'],
            ['How does Ms Kim go to the market?', ['She walks.', 'She takes a taxi.', 'She goes in the hotel car.', 'She takes a cyclo.'], 'Vy offers a taxi, but Ms Kim says "No thanks, I\'d like to walk."'],
            ['What does Vy mean by "I\'ve noted it on your booking"?', ['She has written the late check-out in the hotel system.', 'She has sent Ms Kim her bill.', 'She has moved Ms Kim to another room.', 'She has booked a taxi for tomorrow.'], 'To "note something on a booking" is to record it so that other staff can see it.'],
            ['Why does Ms Kim ask for extra water?', ['It is very hot outside.', 'The minibar is empty.', 'Her flight is early tomorrow.', 'The pool is closed.'], 'She writes "it\'s so hot today! Could I get some extra water in the room?"'],
          ],
        },
        {
          title: 'Text 2: A job application email',
          text: `Subject: Application for the part-time waiter position at Sen Kitchen

Dear Mr Tran,

I saw your advertisement on the university careers page, and I would like to apply for the part-time waiter position at Sen Kitchen.

My name is Le Thanh Tam, and I am a second-year student of Hotel Management. Last summer, I worked for three months at a seafood restaurant in Vung Tau. I took orders, served food and cleaned tables. The restaurant was very busy at weekends, so I learned to work quickly and stay calm. I also helped the manager to write the English menu.

I enjoy meeting people from other countries, and I am good at remembering names and orders. I can speak English and a little Korean. In my free time, I like cooking Vietnamese dishes for my friends, so I know a lot about our food and I can explain it to guests.

I am free on Friday evenings and at weekends, and I can start in October, after my exams.

I attach my CV. I would be happy to come for an interview at any time.

Yours sincerely,
Le Thanh Tam`,
          items: [
            ['Why is Tam writing?', ['To apply for a job at Sen Kitchen', 'To book a table for his friends', 'To ask about a course in Hotel Management', 'To complain about a restaurant in Vung Tau'], '"I would like to apply for the part-time waiter position at Sen Kitchen."'],
            ['Where did Tam work last summer?', ['At a seafood restaurant in Vung Tau', 'At Sen Kitchen', 'At a hotel in Ho Chi Minh City', 'At a Korean restaurant'], '"Last summer, I worked for three months at a seafood restaurant in Vung Tau."'],
            ['What did Tam learn in his last job?', ['To work fast and keep calm', 'To speak Korean', 'To cook seafood dishes', 'To manage a team of waiters'], 'The restaurant was busy, "so I learned to work quickly and stay calm".'],
            ['In paragraph 2, "stay calm" means', ['not become nervous or upset', 'stay in one place', 'work without a break', 'speak very quietly'], 'To stay calm is to remain relaxed and in control when things are busy or difficult.'],
            ['Why does Tam mention cooking for his friends?', ['To show that he can describe Vietnamese food to guests', 'To say that he wants to become a chef', 'To explain why he is free at weekends', 'To ask for a job in the hotel kitchen'], 'He links it to the job: "so I know a lot about our food and I can explain it to guests".'],
          ],
        },
        {
          title: 'Text 3: Shift briefing notes',
          text: `FRONT OFFICE: SHIFT BRIEFING NOTES
Saturday 14 September, 2 p.m. to 10 p.m.
Supervisor: Le Minh Quang

1. Today's numbers
Rooms occupied tonight: 112 of 120. Arrivals: 41, including the Mekong Trails group (24 guests, arriving by coach at about 4 p.m.). Departures: 33.

2. Mekong Trails group
The tour leader, Ms Rachel Owen, has the room list. Key cards for the group must be ready in envelopes by 3.30 p.m. Do not ask each guest for a passport at the desk; Ms Owen will bring copies of all the passports. Offer the guests a welcome drink in the lobby while they wait.

3. VIP arrival
Mr Kenji Sato, a regular guest, arrives at about 8 p.m. He always stays in Suite 1001. He doesn't have to fill in a registration card, because we already have his details. Please take him straight to his room.

4. Reminders
- The left-hand lift is out of service until Monday. Send guests with heavy luggage to the right-hand lifts, and ask a porter to help.
- You should check the lost property book at the start of the shift. A guest from room 608 lost a black wallet this morning.

5. Team
Vy (intern) is with us from 2 to 6 p.m. She shouldn't check guests in alone yet, but she can greet guests and serve the welcome drinks.

In my opinion, the biggest risk today is the coach arriving at the same time as the normal check-ins, so two people must be on the desk from 3.30 to 5 p.m.`,
          items: [
            ['What is the main purpose of these notes?', ['To prepare the front office team for one shift', 'To welcome the Mekong Trails group to the hotel', 'To explain how to check in a VIP guest', 'To train an intern to work at the front desk'], 'They give the numbers, special arrivals, reminders and team plan for the 2 to 10 p.m. shift.'],
            ['How many guests are in the Mekong Trails group?', ['24', '41', '33', '112'], '"The Mekong Trails group (24 guests ...)". 41 is all arrivals, 33 departures, 112 rooms occupied.'],
            ['Why does Mr Sato not have to fill in a registration card?', ['The hotel already has his information.', 'He is a member of the tour group.', 'Ms Owen will bring his passport.', 'He is staying for only one night.'], '"He doesn\'t have to fill in a registration card, because we already have his details."'],
            ['In section 4, "out of service" means that the lift', ['is not working', 'is only for staff', 'is very busy', 'is being cleaned'], 'Equipment that is "out of service" cannot be used, usually because it is broken or being repaired.'],
            ['According to Mr Quang, what is the biggest risk today?', ['Many guests arriving at the desk at the same time', 'A guest losing a wallet in the lobby', 'The VIP guest arriving late in the evening', 'The intern checking guests in alone'], '"The biggest risk today is the coach arriving at the same time as the normal check-ins."'],
          ],
        },
        {
          title: 'Text 4: An event menu proposal',
          text: `To: Ms Hoang Mai Anh, Events Coordinator
From: Chef Tran Gia Bao, Head Chef
Subject: Menu options for the An Phu Logistics year-end lunch (40 guests, 20 December)

Mai Anh,

Thank you for the client's brief. As you know, An Phu wants a lunch that is "Vietnamese, but not too spicy", and a few of their guests are visitors from Japan and Germany. I have prepared two options.

Menu A: Southern family style. Dishes are served on large plates in the middle of each table, and guests share them: fresh spring rolls, sour fish soup, caramelised pork in a clay pot, stir-fried morning glory and steamed rice, with fruit and coconut jelly for dessert. Price: 650,000 VND per person.

Menu B: Plated set menu. Each guest gets an individual plate for each course: lotus root salad, a small bowl of beef pho, grilled sea bass with lemongrass, and a mango and passion fruit dessert. Price: 780,000 VND per person.

Menu A is cheaper and more traditional, and sharing food is a good way for colleagues to talk. However, Menu B is easier for guests who are not used to chopsticks or shared dishes, and it looks more elegant in photos. It is also easier for us to change single plates for guests with allergies.

Because the client mentioned overseas guests and a short lunch (90 minutes), I would recommend Menu B. If the budget is the most important point, Menu A is still an excellent choice. Could you send both options to the client and let me know their decision by Friday?

Bao`,
          items: [
            ['What is the main purpose of the email?', ['To compare two menus and recommend one', 'To ask the client about their budget', 'To describe the history of Southern dishes', 'To confirm the final menu for the lunch'], 'Chef Bao describes Menu A and Menu B, compares them and says "I would recommend Menu B".'],
            ['What does the client want?', ['Vietnamese food that is not too spicy', 'An international buffet', 'Dishes from Japan and Germany', 'A dinner that lasts 90 minutes'], 'The brief asks for a lunch that is "Vietnamese, but not too spicy". Japan and Germany are where some guests come from.'],
            ['In Menu A, how do guests eat the dishes?', ['They share dishes from the middle of the table.', 'Each guest gets an individual plate.', 'They take food from a buffet table.', 'A waiter serves each course to each guest.'], '"Dishes are served on large plates in the middle of each table, and guests share them."'],
            ['According to the email, which is an advantage of Menu B?', ['It is easier to adapt for guests with allergies.', 'It is cheaper than Menu A.', 'It is more traditional.', 'It helps colleagues to talk to each other.'], '"It is also easier for us to change single plates for guests with allergies." The other three describe Menu A.'],
            ['Why does Chef Bao recommend Menu B?', ['Some guests are from abroad and the lunch is short.', 'The client wants the cheapest option.', 'The kitchen cannot cook Southern dishes.', 'Menu A does not look good in photos.'], '"Because the client mentioned overseas guests and a short lunch (90 minutes), I would recommend Menu B."'],
          ],
        },
      ],
    },
    {
      id: 'U', title: 'Part 3, Vocabulary and Grammar', minutes: 15, weight: 15,
      instructions: 'Choose the word or phrase (A, B, C or D) that best completes each sentence.',
      groups: [
        {
          title: 'Vocabulary',
          items: [
            ['The ___ cleans the guest rooms and changes the towels every day.', ['room attendant', 'receptionist', 'chef', 'concierge'], 'A room attendant works in housekeeping and cleans the rooms. A receptionist works at the front desk.'],
            ['Guests can leave their bags at the front desk after ___ and collect them before their flight.', ['check-out', 'check-in', 'room service', 'reservation'], 'Guests leave their room at check-out; the hotel can then keep their bags until they go to the airport.'],
            ['The old Post Office is part of the city\'s ___, so many visitors want to learn about its history.', ['heritage', 'luggage', 'facilities', 'reception'], 'Heritage is the history, buildings and traditions that a place keeps from the past.'],
            ['This dish is suitable for ___ because it contains no meat or fish.', ['vegetarians', 'allergies', 'ingredients', 'portions'], 'A vegetarian is a person who does not eat meat or fish. The other words are not people.'],
            ['Before every shift, the supervisor gives a short ___ to tell the team about arrivals and special requests.', ['briefing', 'menu', 'invoice', 'receipt'], 'A briefing is a short meeting that gives a team the information it needs before work.'],
            ['For the wedding, the couple chose a ___ menu: every guest gets the same four courses.', ['set', 'à la carte', 'buffet', 'takeaway'], 'On a set menu the courses are fixed for everyone. À la carte means each guest chooses dishes from a list.'],
            ['Good teamwork depends on clear communication and mutual ___ between colleagues.', ['respect', 'occupancy', 'account', 'reservation'], '"Mutual respect" is a common collocation: people respect each other.'],
          ],
        },
        {
          title: 'Grammar',
          items: [
            ['There ___ two swimming pools at the hotel, one indoor and one outdoor.', ['are', 'is', 'be', 'has'], '"Two swimming pools" is plural, so we use "there are".'],
            ['Ms Lan usually ___ the rooms on the VIP floor herself.', ['checks', 'check', 'is check', 'checking'], 'A routine takes the present simple; with "she" (Ms Lan) the verb adds -s.'],
            ['Go straight on and turn left ___ the traffic lights.', ['at', 'in', 'on', 'to'], 'We turn "at" a point on the road: at the traffic lights, at the corner.'],
            ['Last summer I ___ a two-month internship at a resort in Phu Quoc.', ['did', 'do', 'have done', 'was do'], '"Last summer" is a finished time in the past, so we use the past simple.'],
            ['How ___ rice do we need for the staff lunch?', ['much', 'many', 'a lot', 'few'], '"Rice" is uncountable, so we ask "How much".'],
            ['All kitchen staff ___ wear a hat. It is a hotel rule.', ['must', 'don\'t have to', 'can', 'would'], 'A rule is an obligation, so "must". "Don\'t have to" would mean it is not necessary.'],
            ['The deluxe rooms are ___ than the superior rooms because they have a river view.', ['more expensive', 'expensiver', 'most expensive', 'the more expensive'], 'A long adjective forms its comparative with "more" + adjective + "than".'],
            ['For a group with small children, I\'d suggest ___ the buffet rather than the set menu.', ['choosing', 'to choose', 'choose', 'chose'], 'After "suggest" we use the -ing form (or "suggest that we choose"), not "to" + verb.'],
          ],
        },
      ],
    },
    {
      id: 'W', title: 'Part 4, Writing', minutes: 35, weight: 20,
      instructions: 'Complete both tasks. Write in full sentences and include all three content points. Spend about 15 minutes on Task 1 and about 20 minutes on Task 2.',
      tasks: [
        {
          title: 'Task 1: A reply to a guest\'s questions before arrival',
          prompt: 'You work at the front desk of Lotus Riverside Hotel. A guest, Mr Ben Harris, arrives on Friday at 7 a.m. on an early flight. He has emailed three questions: Can the hotel meet him at the airport? Can he check in early? Where can he eat vegetarian food? Write a reply to Mr Harris. In your email: 1) confirm that a hotel car will meet him at the airport (driver with a name sign, 450,000 VND); 2) explain that check-in is at 2 p.m., but he can leave his bags and use the pool and Sen Kitchen before then; 3) recommend Sen Kitchen\'s vegetarian dishes and offer to book a table. Write about 100 words.',
          words: 100,
          model: `Subject: Your arrival on Friday

Dear Mr Harris,

Thank you for your email. We are happy to help with your arrival.

Our car will meet you at the airport on Friday at 7 a.m. The driver will wait for you with a sign with your name on it. The cost is 450,000 VND.

Check-in time is 2 p.m., but you can leave your bags at the front desk when you arrive. Before your room is ready, you can use the pool and have breakfast in Sen Kitchen.

Sen Kitchen has several vegetarian dishes, and I recommend the tofu clay pot. Would you like me to book a table for you?

Kind regards,
Vy
Front Office, Lotus Riverside Hotel`,
          marking: [
            'Language: can / can\'t for possibility, will for arrangements, polite offer forms (Would you like me to ...?), accurate; times and prices written correctly.',
            'Task: includes all three points from the instructions (airport car with driver and price; check-in time, bags, pool and restaurant before then; vegetarian recommendation and offer to book).',
            'Organisation: email format with a subject line, greeting, a short friendly opening, one idea per paragraph and a polite closing.',
          ],
        },
        {
          title: 'Task 2: Part of an event menu proposal',
          prompt: 'Mekong Trails wants a farewell dinner for 30 guests at Mây Rooftop Bar on 25 October, 7 p.m. Ms Mai Anh asks you to turn Chef Bao\'s notes into three sections of a menu proposal with the headings Event, Menu options and Recommendation. Notes: Option 1: barbecue buffet (grilled seafood, chicken skewers, salads, fruit); more choice, more relaxed, guests can stand and enjoy the view; 720,000 VND per person. Option 2: five-course set menu; more elegant, easier to plan for the 4 vegetarians and 1 gluten-free guest; 850,000 VND per person. Chef\'s view: the group wants a relaxed last night, so the buffet is better; a separate vegetarian and gluten-free table will be prepared; final numbers needed by 20 October. Use comparatives and superlatives, and "I would recommend" or "I\'d suggest". Write about 150 words.',
          words: 150,
          model: `Event
Mekong Trails farewell dinner for 30 guests at Mây Rooftop Bar on 25 October at 7 p.m.

Menu options
Option 1 is a barbecue buffet with grilled seafood, chicken skewers, salads and fresh fruit. It costs 720,000 VND per person. It offers more choice than a set menu, and it is more relaxed, because guests can stand, talk and enjoy the view of the river.
Option 2 is a five-course set menu at 850,000 VND per person. It is more elegant, and it is easier to plan for the four vegetarian guests and the guest who needs gluten-free food.

Recommendation
The group would like a relaxed last night, so I would recommend the barbecue buffet. It is also the cheaper option. To make sure every guest can eat safely, the kitchen will prepare a separate table with vegetarian and gluten-free dishes. I'd suggest that Mekong Trails confirms the final number of guests by 20 October.`,
          marking: [
            'Language: comparatives and superlatives (more relaxed than, the cheaper option), would recommend / I\'d suggest, accurate',
            'Task: transfers all the notes accurately under the right headings',
            'Organisation: headings, short paragraphs, formal and friendly tone',
          ],
        },
      ],
    },
    {
      id: 'S', title: 'Part 5, Speaking', minutes: 10, weight: 15,
      instructions: 'There are three tasks. Your answers are recorded in the browser. For each task, read the card and prepare for 30 seconds, then speak for about 1 minute. You may make short notes but do not read a full script.',
      tasks: [
        {
          title: 'Task 1: Compare two rooms for a guest',
          prompt: 'A couple is celebrating their wedding anniversary and asks you which room to book at Lotus Riverside Hotel. Compare the two rooms and say which one you recommend and why. Superior room: 28 m², city view, shower only, 2,400,000 VND per night. Deluxe river-view room: 36 m², balcony over the river, bath and shower, 3,100,000 VND per night. Use comparatives and superlatives.',
          seconds: 60,
          model: `I'd like to compare our two rooms for you. The superior room is cheaper. It costs two million four hundred thousand dong a night, and it has a nice view of the city, but it only has a shower. The deluxe river-view room is more expensive, but it's bigger, thirty-six square metres, and it has a balcony over the river. It also has a bath. For an anniversary, I think the view is the most important thing, because you can watch the boats on the river in the evening. So I would recommend the deluxe river-view room. It's the most romantic room in this price range.`,
          marking: [
            'Language: comparatives and superlatives (cheaper, bigger than, more expensive, the most important) used accurately at least four times.',
            'Task: compares at least three features from the card and gives a recommendation with a reason linked to the guests.',
            'Delivery: speaks for about one minute with clear organisation (first, but, so) and pronunciation a guest can follow easily.',
          ],
        },
        {
          title: 'Task 2: Recommend a place and give directions',
          prompt: 'A guest at the front desk has a free afternoon and asks what to do. Recommend the Saigon Central Post Office and explain how to get there on foot. Notes: 15 minutes\' walk; turn right out of the hotel, walk along the river, turn left into Dong Khoi Street, go straight on for about ten minutes; the post office is at the end, opposite the cathedral; you can buy postcards and send them home; it is hot, so take water and a hat. Use can, imperatives and prepositions of place.',
          seconds: 60,
          model: `If you have a free afternoon, I recommend the Saigon Central Post Office. It's a beautiful old building, and you can buy postcards and send them home from there. It's only fifteen minutes on foot. Turn right when you leave the hotel and walk along the river. Then turn left into Dong Khoi Street. Go straight on for about ten minutes. The post office is at the end of the street, opposite the cathedral, so you can see both. It's very hot in the afternoon, so please take some water and a hat. Here's a free map. I can mark the way for you.`,
          marking: [
            'Language: can for possibility, imperatives (turn, go, take) and prepositions of place (along, into, at the end of, opposite) used accurately at least four times.',
            'Task: recommends the place with a reason and gives complete directions from the card, plus one tip.',
            'Delivery: speaks for about one minute, sounds friendly and helpful, with clear sequencing (first, then) and understandable pronunciation.',
          ],
        },
        {
          title: 'Task 3: Brief your team before service',
          prompt: 'You are the shift leader in Sen Kitchen restaurant. Give your waiters a short briefing before dinner. Notes: 70 guests booked tonight; a Mekong Trails group of 12 at 7 p.m. (one guest has a nut allergy); everyone must check the allergy list before taking orders; it is raining, so nobody has to set the terrace tables; Phuc is new tonight and works with you; you should tell guests about the special dessert (mango sticky rice). Use must, have to, don\'t have to and should.',
          seconds: 60,
          model: `Good evening, everyone. It's going to be a busy night: we have seventy guests booked. At seven o'clock, a Mekong Trails group of twelve is arriving, and one guest in that group has a nut allergy. So before you take any order tonight, you must check the allergy list. Because of the rain, we don't have to set the tables on the terrace, so all the guests will be inside. Phuc is new tonight, so he's going to work with me, and please help him if he has questions. Finally, you should tell every table about our special dessert, mango sticky rice. Thank you, and let's have a good service.`,
          marking: [
            'Language: must, have to, don\'t have to and should used accurately for rules, necessity, no necessity and advice, at least four times.',
            'Task: includes all the points in the notes (numbers, group and allergy, allergy check, terrace, new waiter, dessert).',
            'Delivery: speaks for about one minute in a clear order (first, so, finally) with a confident, friendly tone and understandable pronunciation.',
          ],
        },
      ],
    },
  ],
};

// [stem, [correct, wrong, wrong, wrong], explanation]  — the correct option is ALWAYS FIRST; the seed shuffles options.
export const FINAL = {
  title: 'Final Examination',
  minutes: 120,
  parts: [
    {
      id: 'L', title: 'Part 1, Listening', minutes: 25, weight: 25,
      instructions: 'You will hear four recordings. You will hear each recording twice. Before each recording, read the five questions. Choose the best answer (A, B, C or D) while you listen.',
      groups: [
        {
          title: 'Recording 1, A guest phones Sen Kitchen to book a table',
          audio: `Hieu: Good evening, Sen Kitchen, Lotus Riverside Hotel. Hieu speaking. How can I help you?
Guest: Hello. I'd like to book a table for Saturday evening, please.
Hieu: Of course. For how many people?
Guest: For six. Four adults and two children.
Hieu: And what time would you like?
Guest: Seven o'clock, please... Actually, can we make it half past six? The children go to bed early.
Hieu: Half past six is fine. Would you like a table inside or on the terrace?
Guest: Inside, please. It's too hot outside for the children.
Hieu: No problem. Can I have your name, please?
Guest: Yes, it's Martin. M-A-R-T-I-N. Paul Martin.
Hieu: Thank you, Mr Martin. Do any of your guests have special dietary needs?
Guest: Yes. My wife doesn't eat meat, but she eats fish. And my daughter is allergic to eggs.
Hieu: Thank you. I'll write that on the booking and tell the chef. We also have high chairs for small children, if you need one.
Guest: Oh, yes, one high chair, please. Our son is two.
Hieu: Great. So that's a table for six on Saturday at six thirty, inside, with one high chair. We'll see you then.
Guest: Thank you. Bye.`,
          items: [
            ['Why does Mr Martin call?', ['To book a table for dinner', 'To order food to his room', 'To change a booking he made earlier', 'To ask about the prices on the menu'], '"I\'d like to book a table for Saturday evening, please."'],
            ['What time is the booking for?', ['6.30 p.m.', '7 p.m.', '7.30 p.m.', '6 p.m.'], 'He first says seven, then changes it: "can we make it half past six?"'],
            ['Why does Mr Martin want a table inside?', ['It is too hot outside for the children.', 'The terrace is full on Saturday.', 'His wife does not like the river view.', 'The children want to watch the kitchen.'], '"Inside, please. It\'s too hot outside for the children."'],
            ['What does Mr Martin\'s wife eat?', ['Fish, but not meat', 'Meat, but not fish', 'Neither meat nor fish', 'Everything except eggs'], '"My wife doesn\'t eat meat, but she eats fish." The egg allergy is the daughter\'s.'],
            ['What does Hieu offer?', ['A high chair for a small child', 'A table on the terrace', 'A free dessert for the children', 'A later time for the booking'], '"We also have high chairs for small children, if you need one."'],
          ],
        },
        {
          title: 'Recording 2, Chef Bao explains the delivery procedure to the kitchen team',
          audio: `Chef Bao: Right, everyone, thanks for coming. Today I want to go through how deliveries are received and stored, because we had a problem last week. A box of chicken was left on the loading bay for almost an hour before anyone put it away. That must never happen again.
So, here's the procedure. First, the temperature of every chilled delivery is checked with a probe as soon as it arrives. Chilled food must be at five degrees or below, and frozen food at minus eighteen. If it's warmer than that, the delivery is refused, and the supplier is called. Then the packaging is checked. Torn bags or damaged tins are sent back too.
After that, everything is labelled with the date it was received, and it's put away within fifteen minutes. In the walk-in fridge, raw meat and fish are always stored on the bottom shelves, below cooked food and vegetables. That way, nothing can drip onto ready-to-eat food.
Finally, we use the "first in, first out" rule. Older stock is moved to the front, so it's used first. And one more thing: if you see any sign of pests, droppings, holes in bags, anything, tell me or the sous chef immediately. Don't just clean it up and say nothing. OK? Questions?`,
          items: [
            ['Why is Chef Bao giving this talk?', ['There was a problem with a delivery last week.', 'A new supplier is starting next week.', 'The walk-in fridge has broken down.', 'Inspectors are visiting the kitchen tomorrow.'], '"We had a problem last week. A box of chicken was left on the loading bay for almost an hour."'],
            ['What happens if a chilled delivery is too warm?', ['It is refused and the supplier is contacted.', 'It is put in the freezer at once.', 'It is cooked and served the same day.', 'It is labelled and used first.'], '"If it\'s warmer than that, the delivery is refused, and the supplier is called." Note the present simple passive for procedures.'],
            ['Where is raw meat stored in the walk-in fridge?', ['On the bottom shelves', 'On the top shelves', 'Next to the vegetables', 'Near the door'], '"Raw meat and fish are always stored on the bottom shelves, below cooked food and vegetables."'],
            ['What does "first in, first out" mean in this talk?', ['Older food is used before newer food.', 'The first delivery of the day is checked first.', 'Staff who arrive first can leave first.', 'Frozen food is taken out before chilled food.'], '"Older stock is moved to the front, so it\'s used first."'],
            ['What does Chef Bao want staff to do if they see signs of pests?', ['Report it to him or the sous chef straight away', 'Clean the area and throw the food away', 'Call the pest control company themselves', 'Write it in the delivery book at the end of the shift'], '"Tell me or the sous chef immediately. Don\'t just clean it up and say nothing."'],
          ],
        },
        {
          title: 'Recording 3, Mr David Tran discusses the lunch menu with Ms Ha',
          audio: `Ms Ha: David, you wanted to talk about the lunch menu.
David: Yes. I'm worried about our seafood costs. Since January, the price we pay for prawns has risen steadily, by about twenty per cent in total, and squid has gone up even more. But our menu prices haven't changed for a year.
Ms Ha: Have sales gone down?
David: No, sales are stable. Actually, lunch covers increased slightly in the last quarter. The problem is our margin on the seafood dishes. It's fallen sharply, from about seventy per cent to just over sixty.
Ms Ha: So what do you suggest? I don't want to just raise all the prices.
David: Neither do I. If we raised every price, our regular guests would notice immediately. My suggestion is to change some dishes, not the prices. Chef Bao has tested a lemongrass chicken and a tofu clay pot. They cost much less to make, and the staff tasting was very positive.
Ms Ha: And the prawn dishes?
David: We'd keep the two best-sellers, with a small price increase, about five per cent. The others would come off the menu.
Ms Ha: What if guests complain?
David: Honestly, if we did nothing, we'd lose more money every month. But we could watch the guest feedback for six weeks and then review it.
Ms Ha: All right. Put it in a short memo with the figures, and I'll take it to the owners' meeting on the third.`,
          items: [
            ['What is David\'s main concern?', ['The rising cost of seafood', 'Falling lunch sales', 'Complaints from regular guests', 'A shortage of kitchen staff'], 'He opens with "I\'m worried about our seafood costs".'],
            ['What happened to lunch covers in the last quarter?', ['They rose a little.', 'They fell sharply.', 'They stayed exactly the same.', 'They rose by twenty per cent.'], '"Lunch covers increased slightly in the last quarter." Twenty per cent is the rise in prawn prices.'],
            ['According to David, what has fallen sharply?', ['The margin on the seafood dishes', 'The price of squid', 'The number of lunch guests', 'The price of prawns'], '"The problem is our margin on the seafood dishes. It\'s fallen sharply."'],
            ['Why does David not want to raise every price?', ['Regular guests would notice at once.', 'The owners have refused a price rise.', 'The new dishes are more expensive to make.', 'Sales are already falling.'], 'Second conditional: "If we raised every price, our regular guests would notice immediately."'],
            ['What will happen next?', ['David will write a memo for Ms Ha.', 'Ms Ha will meet Chef Bao on the third.', 'The new dishes will go on the menu tomorrow.', 'The hotel will collect feedback for six months.'], 'Ms Ha: "Put it in a short memo with the figures", and she will take it to the owners\' meeting. The review period is six weeks.'],
          ],
        },
        {
          title: 'Recording 4, Ms Ha asks Mr Quang about an injury to a porter',
          audio: `Ms Ha: Quang, thanks for coming in. Can you tell me exactly what happened to Nam last night?
Mr Quang: Of course. At about ten past nine, a Mekong Trails coach arrived with a tour group, and Nam was unloading the luggage on his own, because Duc had gone on his break a few minutes earlier. One of the suitcases was very heavy, more than thirty kilos, I'd say. Nam was pulling it out of the luggage hold when he felt a sharp pain in his lower back.
Ms Ha: Did he use a trolley?
Mr Quang: Not for that bag. He told me he had been in a hurry because the guests were standing in the rain. He also admitted that he hadn't bent his knees. He'd just pulled the case out with his back.
Ms Ha: I see. How is he now?
Mr Quang: The duty manager took him to the clinic. The doctor said it was a muscle strain, nothing broken, but he has to rest for five days.
Ms Ha: That's a relief. What do you think we should change?
Mr Quang: Two things, really. First, nobody should unload a coach alone. When a coach is due, the break schedule should be adjusted so that two porters are always there. Second, I think all the bell staff need a refresher on safe lifting. Most of them had the training when they joined, but for some of them that was years ago.
Ms Ha: I agree. Could you write it up as an incident report today, with the times and the names of any witnesses? I'd also like to speak to Mekong Trails and ask them to warn us about very heavy bags in advance.`,
          items: [
            ['What is the conversation mainly about?', ['An accident in which a porter hurt his back', 'A complaint from a tour group about late luggage', 'A plan to buy new luggage trolleys', 'A guest who slipped in the rain'], 'Ms Ha asks what happened to Nam, how he is, and what should change: a workplace injury.'],
            ['Why was Nam working alone?', ['His colleague had gone on a break.', 'The other porter was ill that day.', 'Mr Quang had sent Duc to the clinic.', 'The coach arrived earlier than planned.'], '"Duc had gone on his break a few minutes earlier." The past perfect shows this happened before the coach arrived.'],
            ['What did Nam say about how he lifted the suitcase?', ['He had not bent his knees.', 'He had asked the driver to help him.', 'He had used a trolley.', 'He had waited for the rain to stop.'], 'Reported speech: "He also admitted that he hadn\'t bent his knees."'],
            ['What did the doctor say?', ['Nam had strained a muscle and needed rest.', 'Nam had broken a bone in his back.', 'Nam could go back to work the next day.', 'Nam should have an operation.'], '"It was a muscle strain, nothing broken, but he has to rest for five days."'],
            ['Which change does Mr Quang suggest?', ['Plan breaks so that two porters are present when a coach arrives', 'Ask guests to carry their own heavy bags', 'Stop accepting tour groups in the evening', 'Give safe-lifting training only to new porters'], '"The break schedule should be adjusted so that two porters are always there." He wants a refresher for all bell staff, not only new ones.'],
          ],
        },
      ],
    },
    {
      id: 'R', title: 'Part 2, Reading', minutes: 35, weight: 25,
      instructions: 'Read the four texts. For each question, choose the best answer (A, B, C or D). Answer from the information in the text.',
      groups: [
        {
          title: 'Text 1: An online review and a reply',
          text: `★★★★☆  "Great location, friendly staff"
Reviewed by Tom R., travelled with family, October

We stayed three nights in a deluxe river-view room. The view of the river is amazing, especially at night. The staff were very friendly, and Mr Quang at reception helped us to book a river cruise. Breakfast at Sen Kitchen was excellent: lots of fresh fruit and very good pho.

Only one small problem: the air conditioning in our room was noisy on the first night. We called reception and an engineer came quickly, but he couldn't fix it, so we moved to a different room the next morning. The new room was a bit smaller, but it was quiet. We would definitely stay here again.

Response from Pham Thu Ha, General Manager
Dear Tom,
Thank you for staying with us and for taking the time to write such a kind review. We are delighted that you enjoyed the view, our breakfast and the river cruise.
I am sorry about the noisy air conditioning on your first night. Our maintenance team has now replaced the unit in that room.
We look forward to welcoming you and your family back to Lotus Riverside soon.
Best regards,
Ha`,
          items: [
            ['Who wrote the review?', ['A guest who stayed with his family', 'The General Manager', 'A receptionist at the hotel', 'A travel agent from Mekong Trails'], 'The review is "by Tom R., travelled with family". Ms Ha wrote the reply.'],
            ['What did Tom like at breakfast?', ['The fresh fruit and the pho', 'The coffee and the bread', 'The river view from his table', 'The egg station'], '"Breakfast at Sen Kitchen was excellent: lots of fresh fruit and very good pho."'],
            ['What was the problem in the first room?', ['The air conditioning was noisy.', 'The room was too small.', 'There was no river view.', 'The engineer did not come.'], '"The air conditioning in our room was noisy on the first night." The engineer came quickly.'],
            ['What happened the next morning?', ['The family moved to a different room.', 'The engineer fixed the air conditioning.', 'The family left the hotel early.', 'The family booked a river cruise.'], 'The engineer "couldn\'t fix it, so we moved to a different room the next morning".'],
            ['According to Ms Ha\'s reply, what has the hotel done?', ['Replaced the air conditioning unit in that room', 'Given the family a free night', 'Changed the breakfast menu', 'Moved the engineer to another job'], '"Our maintenance team has now replaced the unit in that room."'],
          ],
        },
        {
          title: 'Text 2: A kitchen procedure notice',
          text: `SEN KITCHEN: STANDARD OPERATING PROCEDURE
SOP 07: Cooling and storing cooked food
Issued by: Chef Tran Gia Bao, Head Chef. Applies to: all kitchen staff.

Why this matters
Bacteria grow quickly in warm food. Food that is cooled slowly or stored badly can make guests seriously ill, even if it looks and smells normal.

Procedure
1. Large amounts of hot food are divided into smaller, shallow containers. Deep pots are not used for cooling.
2. The containers are placed in the blast chiller, not on the kitchen counter. Food is never left at room temperature for more than 30 minutes.
3. When the food has reached 5°C or below, it is covered and labelled with the name of the dish, the date and time, and the initials of the cook.
4. Labelled food is then moved to the walk-in fridge and stored on the middle shelves, above raw meat and fish.
5. Cooked food is kept for a maximum of 48 hours. After that, it is thrown away, even if it has not been used.

Responsibilities
The cook who prepared the dish is responsible for steps 1 to 4. The closing sous chef checks the fridge every night and removes anything older than 48 hours.

Any member of staff who notices a problem, for example a missing label or a fridge that is warmer than 5°C, should report it to the duty chef immediately.`,
          items: [
            ['What is the main purpose of this notice?', ['To explain how cooked food is cooled and stored safely', 'To tell staff how to clean the blast chiller', 'To introduce a new dish on the menu', 'To describe all the duties of the sous chef'], 'The title and the five steps describe "Cooling and storing cooked food".'],
            ['According to step 1, what is done with large amounts of hot food?', ['It is divided into smaller, shallow containers.', 'It is left in deep pots to cool.', 'It is placed on the kitchen counter.', 'It is moved straight to the walk-in fridge.'], '"Large amounts of hot food are divided into smaller, shallow containers."'],
            ['Which information is NOT written on the label?', ['The price of the dish', 'The name of the dish', 'The date and time', 'The cook\'s initials'], 'Step 3 lists the name of the dish, the date and time, and the cook\'s initials. The price is not mentioned.'],
            ['In "Why this matters", "even if it looks and smells normal" means that the food', ['can be dangerous although it seems fine', 'is safe if it smells normal', 'must look and smell good before it is served', 'is always thrown away after one day'], '"Even if" introduces a surprising contrast: the food may seem fine but can still make guests ill.'],
            ['Who checks the fridge every night?', ['The closing sous chef', 'The cook who prepared the dish', 'The duty chef', 'Chef Tran Gia Bao'], '"The closing sous chef checks the fridge every night." The cook is responsible for steps 1 to 4; problems go to the duty chef.'],
          ],
        },
        {
          title: 'Text 3: A recommendation memo',
          text: `MEMO
To: Ms Pham Thu Ha, General Manager
From: David Tran, F&B Manager
Date: 6 November
Subject: Recommendation on happy hour at Mây Rooftop Bar

Purpose
This memo recommends replacing the current "buy one, get one free" happy hour at Mây Rooftop Bar with a set-price sunset menu.

Background
Happy hour (5 to 7 p.m.) was introduced in March to attract guests during the quietest part of the evening. In terms of visitor numbers, it has been successful: early-evening visits have roughly doubled. However, average spending per guest has fallen considerably, as most guests now order only the free-offer cocktails and leave before 7 p.m., when full prices return. Staff also report that the bar becomes noisy and crowded at this time, which several hotel guests have mentioned in online reviews.

Options considered
1. Ending happy hour completely. This would protect the margin on drinks, but we would almost certainly lose the new early-evening customers.
2. Keeping the offer but limiting it to one free drink per guest. This is simple, but it would not solve the problem of low spending on food.
3. Introducing a sunset menu: one cocktail and a small plate of Vietnamese snacks for a single set price, from 5 to 7 p.m.

Recommendation
I recommend Option 3. If we offered drinks together with food, guests would be likely to stay longer and order more after 7 p.m. The set price would remain attractive, while the snacks would come from items that Sen Kitchen already prepares, so no new suppliers would be needed. I would suggest a six-week trial from 1 December, after which we would compare spending, reviews and staff feedback with the same period last year.`,
          items: [
            ['What is the writer\'s main purpose?', ['To recommend changing the happy hour offer', 'To report that happy hour has failed completely', 'To ask for permission to close the bar early', 'To complain about noisy guests at the bar'], 'The Purpose section: the memo "recommends replacing the current ... happy hour ... with a set-price sunset menu".'],
            ['According to the Background, what has been the main problem with happy hour?', ['Guests spend less on average.', 'Fewer guests come in the early evening.', 'The cocktails are too expensive.', 'The bar has run out of drinks.'], '"Average spending per guest has fallen considerably." Visits have in fact doubled.'],
            ['In the Background, "which" in "which several hotel guests have mentioned" refers to', ['the noise and crowds in the bar', 'the full prices after 7 p.m.', 'the free-offer cocktails', 'the reports written by staff'], 'The relative clause comments on the whole idea before it: the bar "becomes noisy and crowded at this time".'],
            ['Why does the writer reject Option 1?', ['The bar would probably lose its new customers.', 'It would reduce the margin on drinks.', 'It would be too difficult to explain to guests.', 'It would need new suppliers.'], '"We would almost certainly lose the new early-evening customers." The option would protect the margin, not reduce it.'],
            ['Which statement best describes the writer\'s recommendation?', ['It is a limited trial that will be reviewed.', 'It is a permanent change that starts at once.', 'It depends on finding new suppliers.', 'It will replace all the evening prices.'], 'He suggests "a six-week trial from 1 December", after which results will be compared.'],
          ],
        },
        {
          title: 'Text 4: An incident report',
          text: `LOTUS RIVERSIDE HOTEL: INCIDENT REPORT
Report no.: IR-117
Date and time of incident: Saturday 9 November, approx. 22:40
Location: Guest lift 2, between floors 6 and 7
Reported by: Le Minh Quang, Front Office Supervisor

Description
At approximately 22:40, the front desk received an emergency call from lift 2. Two guests, Mr and Mrs Fischer (room 702), said that the lift had stopped between the sixth and seventh floors and that the doors would not open. Mrs Fischer explained that she suffered from claustrophobia and was starting to feel unwell.

Action taken
I spoke to the guests through the intercom and reassured them that help was on its way, while the night security officer called the duty engineer. The engineer, who had been working in the basement plant room, reached the lift motor room at 22:48 and moved the lift manually to the seventh floor. The guests were out by 22:55, about fifteen minutes after the call. The duty manager accompanied them to their room and offered to call a doctor, which they declined.

Follow-up
The lift was taken out of service until the contractor inspected it the next morning. The contractor reported that a door sensor had failed, and it has been replaced. Ms Ha wrote to the guests personally to apologise, and their room charge for that night was waived.

Recommendations
Although the response time was acceptable, the guests said that they had not been told how long they would have to wait. Staff should give trapped guests a realistic time estimate and speak to them every few minutes. The intercom script should be updated accordingly.`,
          items: [
            ['What is the main purpose of this report?', ['To record what happened when guests were trapped in a lift', 'To complain to the lift contractor', 'To apologise to Mr and Mrs Fischer', 'To explain how to repair a lift'], 'An incident report describes the event, the action taken, the follow-up and recommendations.'],
            ['Why was Mrs Fischer starting to feel unwell?', ['She is afraid of small closed spaces.', 'She had eaten something bad at dinner.', 'The lift was very hot.', 'She had fallen when the lift stopped.'], 'She "suffered from claustrophobia", the fear of being in small closed spaces.'],
            ['Where was the engineer when the call came?', ['In the basement plant room', 'In the lift motor room', 'At the front desk', 'On the seventh floor'], '"The engineer, who had been working in the basement plant room, reached the lift motor room at 22:48."'],
            ['In "Follow-up", "their room charge for that night was waived" means that the guests', ['did not have to pay for that night', 'paid a lower price for that night', 'were moved to another room', 'received a refund for their whole stay'], 'To waive a charge is to decide not to ask for the payment.'],
            ['According to the Recommendations, what did the guests criticise?', ['Nobody told them how long they would wait.', 'The engineer took more than an hour to arrive.', 'Nobody answered the emergency call.', 'The duty manager did not offer a doctor.'], 'Reported speech: "the guests said that they had not been told how long they would have to wait." The response time itself "was acceptable".'],
          ],
        },
      ],
    },
    {
      id: 'U', title: 'Part 3, Vocabulary and Grammar', minutes: 15, weight: 15,
      instructions: 'Choose the word or phrase (A, B, C or D) that best completes each sentence.',
      groups: [
        {
          title: 'Vocabulary',
          items: [
            ['Our hotel has a gym, a pool and a business centre. These ___ are free for all guests.', ['facilities', 'ingredients', 'departments', 'reservations'], 'Facilities are the places and services a hotel offers to guests, such as a gym or a pool.'],
            ['I worked as a waiter for two years, so I have a lot of ___ in food service.', ['experience', 'experiment', 'expert', 'expense'], '"Experience in" a field means the knowledge and skill you get from doing the work.'],
            ['Fruit, vegetables, grains and some protein together make a ___ meal.', ['balanced', 'spicy', 'raw', 'frozen'], 'A "balanced meal" has the right mix of different kinds of food.'],
            ['Raw chicken must never touch cooked food because of the risk of cross-___.', ['contamination', 'infection', 'pollution', 'reaction'], '"Cross-contamination" is the fixed term for bacteria passing from one food or surface to another.'],
            ['The kitchen ___ any chilled delivery that arrives warmer than 5°C.', ['rejects', 'denies', 'avoids', 'prevents'], 'We "reject" (refuse to accept) goods. "Deny" means say something is not true.'],
            ['Because seafood prices have risen ___, our margins on these dishes are much lower.', ['sharply', 'strongly', 'heavily', 'highly'], '"Rise sharply" is the usual collocation for a fast, large increase.'],
            ['The duty manager must ___ an incident report within 24 hours of an accident.', ['file', 'do', 'take', 'make up'], 'We "file" or "submit" a report. "Make up" would mean invent it.'],
          ],
        },
        {
          title: 'Grammar',
          items: [
            ['Ms Lan ___ arrives at work before seven. She is never late.', ['always', 'never', 'ever', 'rarely'], '"She is never late" tells us she arrives early every day, so "always".'],
            ['Excuse me, ___ you tell me the way to Ben Thanh Market?', ['could', 'do', 'are', 'shall'], '"Could you tell me ...?" is a polite request.'],
            ['We haven\'t got ___ fresh coriander left. Can you order some?', ['any', 'some', 'many', 'a few'], 'In negative sentences we use "any". "Coriander" is uncountable, so "many" and "a few" are wrong.'],
            ['In this kitchen, all chopping boards ___ after every use.', ['are washed', 'wash', 'are washing', 'washed'], 'A procedure where the doer is not important takes the present simple passive: are + past participle.'],
            ['The Lotus Suite is ___ room in the hotel.', ['the largest', 'larger', 'the most large', 'largest than'], 'Comparing one room with all the others needs a superlative; "large" is short, so "the largest".'],
            ['If we ___ our prices by ten per cent, we would probably lose some regular guests.', ['raised', 'raise', 'will raise', 'would raise'], 'The second conditional (an imagined situation) uses the past simple in the if-clause and "would" in the result.'],
            ['The waiter ___ a tray of drinks when he slipped on the wet floor.', ['was carrying', 'carried', 'has carried', 'is carrying'], 'The past continuous describes the longer action in progress when the short action (slipped) happened.'],
            ['The guest told me that she ___ the problem to reception the day before.', ['had reported', 'has reported', 'reports', 'will report'], 'In reported speech, an action before the past moment of speaking moves back to the past perfect.'],
          ],
        },
      ],
    },
    {
      id: 'W', title: 'Part 4, Writing', minutes: 35, weight: 20,
      instructions: 'Complete both tasks. Write in full sentences and include all three content points. Spend about 15 minutes on Task 1 and about 20 minutes on Task 2.',
      tasks: [
        {
          title: 'Task 1: A reply to a guest complaint',
          prompt: 'You work in guest relations at Lotus Riverside Hotel. A guest, Ms Anna Weber (room 615), emailed to complain that yesterday her room was not cleaned until 4 p.m. and that there were no clean towels when she came back from a tour. Write a reply to Ms Weber. In your email: 1) apologise and explain the reason (a large group checked out late, so the housekeeping team was behind schedule); 2) say what the hotel is changing (an extra room attendant on busy days; guests can ask for a cleaning time at the front desk); 3) offer something to say sorry (two free drinks at Mây Rooftop Bar this evening). Write about 100 words.',
          words: 100,
          model: `Subject: Your room yesterday

Dear Ms Weber,

Thank you for your email, and I am very sorry that your room was not ready until 4 p.m. and that there were no clean towels. Yesterday a large group checked out late, so our housekeeping team was behind schedule.

We are making two changes. On busy days, an extra room attendant will work on each floor, and you can now ask the front desk for a cleaning time that suits you.

To say sorry, we would like to offer you two free drinks at Mây Rooftop Bar this evening.

Kind regards,
Vy
Guest Relations, Lotus Riverside Hotel`,
          marking: [
            'Language: apology phrases (I am very sorry that ...), past simple for what happened, will / present continuous for changes, polite offer (We would like to offer you ...), accurate.',
            'Task: includes all three points from the instructions (apology and reason; two changes; the offer of drinks at Mây Rooftop Bar).',
            'Organisation: email format with a subject line, greeting, one idea per paragraph, a polite and sincere tone and a suitable closing.',
          ],
        },
        {
          title: 'Task 2: An incident report',
          prompt: 'You are the duty supervisor at Lotus Riverside Hotel. Write an incident report from your notes, with the headings Description, Action taken and Recommendations. Notes: Sunday 17 November, about 15:20, pool deck, fifth floor. An eight-year-old boy (room 415) was running near the showers; he slipped on wet tiles and cut his knee. Lifeguard Hung gave first aid at once; cut cleaned and covered; parents did not want a doctor. The boy\'s father said the "Wet floor" sign had not been there; the sign was later found behind the towel desk. Recommendations: anti-slip mats near the showers; staff check the signs every hour; a "No running" sign at the pool entrance. Use the past continuous and past simple, the past perfect, and reported speech (He said that ...). Write about 150 words.',
          words: 150,
          model: `Description
On Sunday 17 November, at about 15:20, an eight-year-old boy from room 415 was running near the showers on the pool deck when he slipped on the wet tiles. He fell and cut his knee.

Action taken
The lifeguard, Hung, gave first aid immediately. He cleaned the cut and covered it. The parents said that they did not want a doctor, and the boy was able to walk back to his room. The boy's father told me that the "Wet floor" sign had not been there when his son fell. We later found the sign behind the towel desk, where a member of staff had left it after cleaning.

Recommendations
To prevent a similar accident, I recommend that anti-slip mats are placed near the showers. Pool staff should check that the warning signs are in position every hour. We should also put a "No running" sign at the pool entrance.`,
          marking: [
            'Language: past continuous and past simple (was running when he slipped), past perfect and reported speech (said that the sign had not been there), accurate',
            'Task: transfers all the notes accurately under the right headings',
            'Organisation: headings, objective and formal tone, facts before recommendations',
          ],
        },
      ],
    },
    {
      id: 'S', title: 'Part 5, Speaking', minutes: 10, weight: 15,
      instructions: 'There are three tasks. Your answers are recorded in the browser. For each task, read the card and prepare for 30 seconds, then speak for about 1 minute. You may make short notes but do not read a full script.',
      tasks: [
        {
          title: 'Task 1: Explain a kitchen procedure',
          prompt: 'A new kitchen assistant starts at Sen Kitchen today. Explain how vegetables are prepared for the salad station. Notes: 1) hands washed for 20 seconds; 2) vegetables taken from the fridge, damaged leaves removed; 3) vegetables washed in clean, cold water in the green sink (never the meat sink); 4) green chopping board and knife used; 5) prepared vegetables covered, labelled and stored on the middle shelf. Use the present simple passive and sequencing words (first, then, after that, finally).',
          seconds: 60,
          model: `Welcome to the team. Let me explain how vegetables are prepared for the salad station. First, your hands are washed for twenty seconds. Then the vegetables are taken from the fridge, and any damaged leaves are removed. After that, the vegetables are washed in clean, cold water in the green sink. The meat sink is never used for vegetables, because of the risk of cross-contamination. Next, they're cut on the green chopping board, with the green knife. Finally, the prepared vegetables are covered, labelled with the date, and stored on the middle shelf of the fridge. Any questions?`,
          marking: [
            'Language: present simple passive (are washed, are removed, is used) and sequencing words (first, then, after that, finally) used accurately at least five times.',
            'Task: explains all five steps from the card in the correct order.',
            'Delivery: speaks for about one minute, clearly and at a steady pace, sounding like a helpful colleague.',
          ],
        },
        {
          title: 'Task 2: Recommend a change to the breakfast buffet',
          prompt: 'Mr David Tran asks for your view on the breakfast buffet at Sen Kitchen. Facts: food waste has risen from about 15 to about 30 kg a day since June; guest satisfaction with breakfast is stable at 4.6 out of 5; guests say they like the egg station most. Options: A) smaller plates and an egg station that cooks to order; B) a higher breakfast price. Recommend one option. Use the language of trends (rise, fall, remain stable) and at least two second conditional sentences.',
          seconds: 60,
          model: `Since June, our breakfast waste has risen sharply, from about fifteen to about thirty kilos a day. At the same time, guest satisfaction has remained stable at four point six out of five, so guests are happy, but we are throwing away too much food. I would recommend option A. If we used smaller plates, guests would take less food at one time and come back if they wanted more. And if the egg station cooked to order, we wouldn't need to keep large trays of eggs warm. Guests already say the egg station is their favourite part. If we raised the price instead, guests might feel the breakfast was poor value, and the waste problem would remain.`,
          marking: [
            'Language: language of trends (has risen sharply, remained stable) and the second conditional (If we used ..., guests would ...) used accurately at least three times.',
            'Task: uses the figures from the card, chooses one option and gives reasons, including why the other option is weaker.',
            'Delivery: speaks for about one minute with a clear structure (situation, recommendation, reasons), natural stress on key numbers and understandable pronunciation.',
          ],
        },
        {
          title: 'Task 3: Report an incident to the General Manager',
          prompt: 'You were on the night shift. Report to Ms Ha what happened. Notes: 2 a.m., Mr Lee (room 905) phoned the front desk; water was coming through his bathroom ceiling while he was sleeping; night staff moved him to room 907 at 2.30 a.m.; maintenance found that a pipe in room 1005 had burst; this morning Mr Lee said he was tired but that the staff had been very kind; next step: a letter of apology and a late check-out. Use the past continuous, the past perfect and reported speech.',
          seconds: 60,
          model: `Good morning, Ms Ha. I'd like to report an incident from last night. At two a.m., Mr Lee in room 905 phoned the front desk. He said that water was coming through his bathroom ceiling. He had been asleep when it started. We moved him to room 907 at about half past two. Meanwhile, maintenance checked the room above and found that a pipe in room 1005 had burst. This morning I spoke to Mr Lee again. He told me that he was tired, but that the staff had been very kind. As a next step, I'd suggest we send him a letter of apology and offer him a late check-out.`,
          marking: [
            'Language: past continuous, past simple and past perfect, and reported speech (He said that ..., He told me that ...) used accurately at least four times.',
            'Task: reports all the facts from the notes in time order and ends with the suggested next step.',
            'Delivery: speaks for about one minute in an objective, professional tone, with clear times and room numbers and understandable pronunciation.',
          ],
        },
      ],
    },
  ],
};
