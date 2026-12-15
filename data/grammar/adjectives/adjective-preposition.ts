import type { MistakeLevel } from "@/data/grammar/types";

export const adjectivePrepositionLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use the right preposition after common adjectives.",
    items: [
      {
        id: "adjectives-adjective-preposition-l1-r1",
        options: [
          { text: "He is afraid of large dogs.", incorrect: false },
          { text: "We are worried about the maths exam.", incorrect: false },
          { text: "They are proud of their daughter.", incorrect: false },
          { text: "I am interested on classical music.", incorrect: true, correction: "I am interested in classical music.", explanation: "The fixed phrase is interested in, not interested on." },
          { text: "Please be kind to the new student.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r2",
        options: [
          { text: "She is good in playing tennis.", incorrect: true, correction: "She is good at playing tennis.", explanation: "Use good at to talk about a skill." },
          { text: "Are you ready for the school trip?", incorrect: false },
          { text: "This blue bag is different from mine.", incorrect: false },
          { text: "The glass bottle is full of cold water.", incorrect: false },
          { text: "Our town is famous for its old stone bridge.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r3",
        options: [
          { text: "My little brother is excited about his birthday.", incorrect: false },
          { text: "I am bad at drawing portraits.", incorrect: false },
          { text: "She is afraid from spiders in the garden.", incorrect: true, correction: "She is afraid of spiders in the garden.", explanation: "Use afraid of, not afraid from." },
          { text: "We are tired of waiting for the late bus.", incorrect: false },
          { text: "He is very polite to all the guests.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r4",
        options: [
          { text: "The students are ready for the morning quiz.", incorrect: false },
          { text: "My parents are proud for my exam results.", incorrect: true, correction: "My parents are proud of my exam results.", explanation: "The fixed phrase is proud of, not proud for." },
          { text: "This coffee shop is famous for its apple pie.", incorrect: false },
          { text: "He is interested in learning how to bake.", incorrect: false },
          { text: "The basket is full of fresh oranges.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r5",
        options: [
          { text: "She is very kind to stray animals.", incorrect: false },
          { text: "Your new coat is similar to my jacket.", incorrect: false },
          { text: "I am worried for the weather tomorrow.", incorrect: true, correction: "I am worried about the weather tomorrow.", explanation: "Use worried about, not worried for." },
          { text: "They are good at solving word puzzles.", incorrect: false },
          { text: "He is not afraid of dark rooms.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r6",
        options: [
          { text: "We are excited about visiting the science museum.", incorrect: false },
          { text: "The train station is close to our hotel.", incorrect: false },
          { text: "Are you interested in modern history?", incorrect: false },
          { text: "This winter coat is different with my old one.", incorrect: true, correction: "This winter coat is different from my old one.", explanation: "Use different from (or than), not different with." },
          { text: "She is very proud of her small garden.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r7",
        options: [
          { text: "The children are ready to the swimming lesson.", incorrect: true, correction: "The children are ready for the swimming lesson.", explanation: "Use ready for before a noun such as the swimming lesson." },
          { text: "He is bad at remembering phone numbers.", incorrect: false },
          { text: "My cousin is fond of old jazz records.", incorrect: false },
          { text: "The library is quiet and full of natural light.", incorrect: false },
          { text: "We are worried about missing the early ferry.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r8",
        options: [
          { text: "She is famous for her watercolour paintings.", incorrect: false },
          { text: "Our neighbours are always friendly to everyone.", incorrect: false },
          { text: "The cup is full with hot green tea.", incorrect: true, correction: "The cup is full of hot green tea.", explanation: "Use full of, not full with." },
          { text: "I am tired of eating the same lunch every day.", incorrect: false },
          { text: "He is good at repairing old bicycles.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r9",
        options: [
          { text: "Are they proud of their new workshop?", incorrect: false },
          { text: "Please be kind with the puppy.", incorrect: true, correction: "Please be kind to the puppy.", explanation: "Use kind to someone or an animal, not kind with." },
          { text: "She is not afraid of speaking in public.", incorrect: false },
          { text: "My sister is interested in photography.", incorrect: false },
          { text: "This quiet street is different from the noisy avenue.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l1-r10",
        options: [
          { text: "We are ready for the long train journey.", incorrect: false },
          { text: "He is worried about his driving test.", incorrect: false },
          { text: "They are excited for the weekend concert.", incorrect: true, correction: "They are excited about the weekend concert.", explanation: "Use excited about, not excited for." },
          { text: "That bakery is famous for its warm croissants.", incorrect: false },
          { text: "She is good at explaining grammar rules.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use -ing verbs after adjective + preposition phrases and keep prepositions in questions.",
    items: [
      {
        id: "adjectives-adjective-preposition-l2-r1",
        options: [
          { text: "I am good at remembering people's names.", incorrect: false },
          { text: "He is interested in learning French this year.", incorrect: false },
          { text: "She is afraid of to fly in small planes.", incorrect: true, correction: "She is afraid of flying in small planes.", explanation: "Use an -ing verb after a preposition like of, not to + verb." },
          { text: "What are you worried about right now?", incorrect: false },
          { text: "They are tired of waiting in long queues.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r2",
        options: [
          { text: "Are you interested in joining our book club?", incorrect: false },
          { text: "He is very good at cook Italian pasta.", incorrect: true, correction: "He is very good at cooking Italian pasta.", explanation: "After the preposition at, the verb must be in the -ing form (cooking)." },
          { text: "We are excited about moving into our new flat.", incorrect: false },
          { text: "She is not afraid of making mistakes in class.", incorrect: false },
          { text: "Which subject is your brother most proud of?", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r3",
        options: [
          { text: "My cousin is fond of hiking in the mountains.", incorrect: false },
          { text: "They are worried about losing their luggage at the airport.", incorrect: false },
          { text: "She is keen on to paint landscapes at the weekend.", incorrect: true, correction: "She is keen on painting landscapes at the weekend.", explanation: "Use an -ing verb (painting) after the preposition on." },
          { text: "Is your friend ready for the speaking exam?", incorrect: false },
          { text: "I am bad at waking up early on Mondays.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r4",
        options: [
          { text: "He is tired of to hear the same excuse every week.", incorrect: true, correction: "He is tired of hearing the same excuse every week.", explanation: "Use hearing (-ing) after the preposition of, not to hear." },
          { text: "We are grateful for your help with the heavy boxes.", incorrect: false },
          { text: "Is she still interested in studying architecture?", incorrect: false },
          { text: "The kids are excited about camping by the river.", incorrect: false },
          { text: "Who is responsible for locking the office door?", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r5",
        options: [
          { text: "She is proud of winning first prize in the contest.", incorrect: false },
          { text: "I am not used to driving on snowy roads.", incorrect: false },
          { text: "Are you worried about taking the train alone?", incorrect: false },
          { text: "He is interested in to collect vintage postcards.", incorrect: true, correction: "He is interested in collecting vintage postcards.", explanation: "After a preposition like in, use the -ing form (collecting)." },
          { text: "This software is capable of editing large videos.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r6",
        options: [
          { text: "We are fed up with listening to loud traffic all night.", incorrect: false },
          { text: "Is he really afraid of swimming in deep water?", incorrect: false },
          { text: "She is bad at keep her desk tidy during exams.", incorrect: true, correction: "She is bad at keeping her desk tidy during exams.", explanation: "Use keeping (-ing) after the preposition at." },
          { text: "What is this coastal town famous for?", incorrect: false },
          { text: "They are keen on visiting the botanical garden tomorrow.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r7",
        options: [
          { text: "I am excited about to start my new course next week.", incorrect: true, correction: "I am excited about starting my new course next week.", explanation: "Use starting (-ing) after the preposition about." },
          { text: "She is good at explaining difficult topics clearly.", incorrect: false },
          { text: "Are they aware of the change in the timetable?", incorrect: false },
          { text: "He is not fond of eating spicy food late at night.", incorrect: false },
          { text: "We are satisfied with the colour of the living room.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r8",
        options: [
          { text: "The volunteers are proud of planting fifty trees today.", incorrect: false },
          { text: "Which sports are you best at playing?", incorrect: false },
          { text: "He is responsible for to check all the safety equipment.", incorrect: true, correction: "He is responsible for checking all the safety equipment.", explanation: "Use checking (-ing) after the preposition for." },
          { text: "She is worried about forgetting her lines on stage.", incorrect: false },
          { text: "The hall is crowded with students before the lecture.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r9",
        options: [
          { text: "Are you tired of carrying that heavy backpack?", incorrect: false },
          { text: "They are fond of to walk along the harbour at sunset.", incorrect: true, correction: "They are fond of walking along the harbour at sunset.", explanation: "After the preposition of, use the -ing form (walking)." },
          { text: "Is this museum different from the one downtown?", incorrect: false },
          { text: "She is capable of solving the puzzle without hints.", incorrect: false },
          { text: "I am pleased with my progress in English this term.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l2-r10",
        options: [
          { text: "He is keen on learning how to play the cello.", incorrect: false },
          { text: "We are grateful for having such helpful neighbours.", incorrect: false },
          { text: "What kind of music are you interested in?", incorrect: false },
          { text: "She is afraid of walk home through the unlit park.", incorrect: true, correction: "She is afraid of walking home through the unlit park.", explanation: "Use walking (-ing) after the preposition of." },
          { text: "The team is ready for competing in the regional final.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish meaning-changing prepositions and use wider adjective + preposition pairs.",
    items: [
      {
        id: "adjectives-adjective-preposition-l3-r1",
        options: [
          { text: "Fresh vegetables and daily walks are good for your health.", incorrect: false },
          { text: "She is good at maths, so she often helps her classmates.", incorrect: false },
          { text: "Our neighbours have always been very good to us.", incorrect: false },
          { text: "Swimming every morning is very good at your heart.", incorrect: true, correction: "Swimming every morning is very good for your heart.", explanation: "Use good for to mean healthy or beneficial; good at refers to a skill." },
          { text: "Although he was angry about the delay, he spoke politely.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r2",
        options: [
          { text: "We were surprised by how quickly the repair team arrived.", incorrect: false },
          { text: "Are you familiar with the new booking system yet?", incorrect: false },
          { text: "The coach was angry at the broken scoreboard in the gym.", incorrect: false },
          { text: "I felt sorry of the stray cat sitting in the cold rain.", incorrect: true, correction: "I felt sorry for the stray cat sitting in the cold rain.", explanation: "Use sorry for someone or an animal when you feel sympathy." },
          { text: "Because the streets were crowded with tourists, we walked along the canal.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r3",
        options: [
          { text: "The manager is responsible for reviewing every safety report.", incorrect: false },
          { text: "She was disappointed with the quality of the printed photos.", incorrect: false },
          { text: "He is very keen in cycling along the coastal path.", incorrect: true, correction: "He is very keen on cycling along the coastal path.", explanation: "The fixed phrase is keen on, not keen in." },
          { text: "Even though the task looked hard, they were capable of finishing on time.", incorrect: false },
          { text: "I am sorry about breaking your favourite ceramic mug.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r4",
        options: [
          { text: "Are you aware about the roadworks near the central station?", incorrect: true, correction: "Are you aware of the roadworks near the central station?", explanation: "The fixed phrase is aware of, not aware about." },
          { text: "This woollen blanket is similar to the one we bought last winter.", incorrect: false },
          { text: "We are grateful for all the support from our local community.", incorrect: false },
          { text: "She was pleased with the clear layout of the final brochure.", incorrect: false },
          { text: "Since he is fluent in Spanish, he translated the menu for us.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r5",
        options: [
          { text: "The museum's main hall was crowded with school groups all morning.", incorrect: false },
          { text: "He is jealous of his sister's ability to learn languages effortlessly.", incorrect: false },
          { text: "Eating too much sugar is not good to your teeth.", incorrect: true, correction: "Eating too much sugar is not good for your teeth.", explanation: "Use good for (or bad for) when talking about health effects." },
          { text: "Although she felt nervous at first, she was satisfied with her speech.", incorrect: false },
          { text: "The local council is responsible for maintaining the public parks.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r6",
        options: [
          { text: "We were shocked by the sudden drop in temperature overnight.", incorrect: false },
          { text: "This herbal tea is good for helping you relax before sleep.", incorrect: false },
          { text: "She is capable to running ten kilometres without stopping.", incorrect: true, correction: "She is capable of running ten kilometres without stopping.", explanation: "Use capable of + -ing, not capable to." },
          { text: "My uncle is very proud of the wooden boat he built himself.", incorrect: false },
          { text: "They are fed up with the constant noise from the highway.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r7",
        options: [
          { text: "The new interns are already familiar about the office software.", incorrect: true, correction: "The new interns are already familiar with the office software.", explanation: "Use familiar with, not familiar about." },
          { text: "She was angry with her brother for borrowing her bike without asking.", incorrect: false },
          { text: "Because the suitcase was full of books, it felt remarkably heavy.", incorrect: false },
          { text: "He is grateful to his mentor for the practical advice.", incorrect: false },
          { text: "The northern coast is famous for its dramatic cliffs and lighthouses.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r8",
        options: [
          { text: "I am really sorry about forgetting to reply to your message.", incorrect: false },
          { text: "The students were amazed by the ancient coins in the glass case.", incorrect: false },
          { text: "This electric kettle is similar with the model we have at home.", incorrect: true, correction: "This electric kettle is similar to the model we have at home.", explanation: "Use similar to, not similar with." },
          { text: "She is quite good at negotiating fair prices at the market.", incorrect: false },
          { text: "Even after the storm, the harbour remained safe for small boats.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r9",
        options: [
          { text: "Are you satisfied of the repairs the mechanic made yesterday?", incorrect: true, correction: "Are you satisfied with the repairs the mechanic made yesterday?", explanation: "Use satisfied with, not satisfied of." },
          { text: "The village is famous for its annual autumn harvest festival.", incorrect: false },
          { text: "He has always been kind to younger players in the club.", incorrect: false },
          { text: "Although we were tired of driving, we continued until sunset.", incorrect: false },
          { text: "She is aware of the risks involved in climbing during winter.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l3-r10",
        options: [
          { text: "The committee was impressed by how clearly the students presented.", incorrect: false },
          { text: "This quiet cafe is ideal for reading or catching up on emails.", incorrect: false },
          { text: "They are very proud for the community garden they created.", incorrect: true, correction: "They are very proud of the community garden they created.", explanation: "Use proud of, not proud for." },
          { text: "He is fluent in both German and Italian.", incorrect: false },
          { text: "When the rain started, the square was no longer crowded with shoppers.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle adjective + preposition errors in complex clauses and formal phrasing.",
    items: [
      {
        id: "adjectives-adjective-preposition-l4-r1",
        options: [
          { text: "Many rural communities are heavily dependent on the seasonal ferry service.", incorrect: false },
          { text: "The new alloy is remarkably resistant to corrosion in coastal air.", incorrect: false },
          { text: "Having grown up in the north, she is accustomed to wake up before dawn in winter.", incorrect: true, correction: "Having grown up in the north, she is accustomed to waking up before dawn in winter.", explanation: "In accustomed to, to is a preposition, so follow it with an -ing verb (waking)." },
          { text: "The auditors remained suspicious of the unexplained gap in the ledger.", incorrect: false },
          { text: "Part-time staff who have worked six months are eligible for annual leave.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r2",
        options: [
          { text: "The foundation is dedicated to supporting independent science journalism.", incorrect: false },
          { text: "Several council members were strongly opposed against building a wider motorway.", incorrect: true, correction: "Several council members were strongly opposed to building a wider motorway.", explanation: "Use opposed to, not opposed against." },
          { text: "Despite the criticism, the director seemed indifferent to the negative reviews.", incorrect: false },
          { text: "The revised schedule is completely incompatible with the lab's safety rules.", incorrect: false },
          { text: "Every applicant must be conscious of the strict confidentiality agreement.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r3",
        options: [
          { text: "Our research team is committed to publish transparent data after each trial.", incorrect: true, correction: "Our research team is committed to publishing transparent data after each trial.", explanation: "In committed to, to is a preposition, so use the -ing form (publishing)." },
          { text: "Such abrupt changes in pressure are characteristic of late-autumn storms.", incorrect: false },
          { text: "The board was understandably reluctant to approve an unbudgeted expense.", incorrect: false },
          { text: "Employees accustomed to working remotely often value flexible hours.", incorrect: false },
          { text: "The museum is indebted to local donors for funding the new wing.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r4",
        options: [
          { text: "Although the two systems are technically compatible, they differ in speed.", incorrect: false },
          { text: "No region is entirely immune to the effects of prolonged drought.", incorrect: false },
          { text: "Younger journalists are often more receptive to digital storytelling.", incorrect: false },
          { text: "The coastal economy is still largely dependent of summer tourism.", incorrect: true, correction: "The coastal economy is still largely dependent on summer tourism.", explanation: "Use dependent on (or upon), not dependent of." },
          { text: "She was acutely aware of how little time remained before the deadline.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r5",
        options: [
          { text: "This strain of wheat is resistant against most common fungal diseases.", incorrect: true, correction: "This strain of wheat is resistant to most common fungal diseases.", explanation: "Use resistant to, not resistant against." },
          { text: "The committee is opposed to raising membership fees without a vote.", incorrect: false },
          { text: "His careful attention to detail is characteristic of an experienced editor.", incorrect: false },
          { text: "Residents were understandably sceptical of the developer's optimistic timeline.", incorrect: false },
          { text: "The charity remains dedicated to providing clean water to remote villages.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r6",
        options: [
          { text: "Students enrolled in the evening programme are eligible for library access.", incorrect: false },
          { text: "The security team grew suspicious about a vehicle parked near the side gate.", incorrect: true, correction: "The security team grew suspicious of a vehicle parked near the side gate.", explanation: "Use suspicious of, not suspicious about." },
          { text: "She is fully capable of managing the regional branch on her own.", incorrect: false },
          { text: "Though initially indifferent to classical opera, he soon became a regular visitor.", incorrect: false },
          { text: "The new regulations are consistent with international maritime standards.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r7",
        options: [
          { text: "The old software proved incompatible to the updated operating system.", incorrect: true, correction: "The old software proved incompatible with the updated operating system.", explanation: "Use incompatible with, not incompatible to." },
          { text: "Many commuters are accustomed to standing for forty minutes each morning.", incorrect: false },
          { text: "The spokesperson was careful to remain respectful of differing viewpoints.", incorrect: false },
          { text: "Local businesses are grateful to the council for improving street lighting.", incorrect: false },
          { text: "The report was critical of the agency's slow response to early warnings.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r8",
        options: [
          { text: "Anyone familiar with the archive knows how fragile the early maps are.", incorrect: false },
          { text: "The volunteers are deeply committed to protecting the coastal wetlands.", incorrect: false },
          { text: "All full-time residents are eligible to the discounted rail pass.", incorrect: true, correction: "All full-time residents are eligible for the discounted rail pass.", explanation: "Use eligible for before a noun phrase such as the discounted rail pass." },
          { text: "His proposal was surprisingly receptive to feedback from junior engineers.", incorrect: false },
          { text: "The region's architecture is distinct from the styles found farther south.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r9",
        options: [
          { text: "The panel was sceptical of claims that the project could finish ahead of schedule.", incorrect: false },
          { text: "She is dedicated to mentor first-year medical students at the clinic.", incorrect: true, correction: "She is dedicated to mentoring first-year medical students at the clinic.", explanation: "In dedicated to, to is a preposition, so follow it with mentoring (-ing)." },
          { text: "The new policy is consistent with the goals outlined in last year's charter.", incorrect: false },
          { text: "Even in a crisis, the captain remained conscious of the crew's morale.", incorrect: false },
          { text: "We are indebted to everyone who contributed archival photographs.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-preposition-l4-r10",
        options: [
          { text: "The editor was critical of the article's reliance on unverified sources.", incorrect: false },
          { text: "Such long pauses are characteristic of speakers translating mentally.", incorrect: false },
          { text: "The hospital is opposed to reduce visiting hours for immediate family.", incorrect: true, correction: "The hospital is opposed to reducing visiting hours for immediate family.", explanation: "In opposed to, to is a preposition, so use reducing (-ing)." },
          { text: "No organisation is completely immune to sudden shifts in supply chains.", incorrect: false },
          { text: "Once the audit ended, the staff felt noticeably relieved about the outcome.", incorrect: false },
        ],
      },
    ],
  },
];
