import type { MistakeLevel, MistakeOption, MistakeRound } from "@/data/grammar/types";

type FiveSentences = [string, string, string, string, string];

function question(
  id: string,
  sentences: FiveSentences,
  incorrectIndex: number,
  correction: string,
  explanation: string,
): MistakeRound {
  const options: MistakeOption[] = sentences.map((text, index) => index === incorrectIndex
    ? { text, incorrect: true, correction, explanation }
    : { text, incorrect: false });

  return { id, options };
}

export const articlesMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Choose a or an by sound, and use articles with singular countable nouns.",
    items: [
      question("articles-l1-r1", [
        "They planted an oak tree behind the school.",
        "Maya bought a red scarf at the market.",
        "We saw an red fox near the road.",
        "Tom found a coin beside the garden gate.",
        "Ella packed an extra sweater for the trip."
      ], 2, "We saw a red fox near the road.", "Use a before a consonant sound. Red begins with the consonant sound /r/."),
      question("articles-l1-r2", [
        "We adopted a small dog from the shelter.",
        "Leo carried an umbrella because rain was forecast.",
        "A parcel arrived shortly after noon.",
        "She drew an oval on the first page.",
        "A owl rested on the branch above us."
      ], 4, "An owl rested on the branch above us.", "Use an before a vowel sound. Owl begins with a vowel sound."),
      question("articles-l1-r3", [
        "I found a useful map in the drawer.",
        "We waited for a hour outside the theatre.",
        "He bought a sandwich before class.",
        "An artist painted the mural in one afternoon.",
        "The journey takes an hour by train."
      ], 1, "We waited for an hour outside the theatre.", "The h in hour is silent, so the word begins with a vowel sound. Use an."),
      question("articles-l1-r4", [
        "We saw a unusual bird near the lake.",
        "Rita chose a blue notebook for her course.",
        "There is an empty seat beside the window.",
        "A nurse checked the patient's temperature.",
        "He gave us an honest answer."
      ], 0, "We saw an unusual bird near the lake.", "Unusual begins with a vowel sound, so use an."),
      question("articles-l1-r5", [
        "A uniform was hanging by the door.",
        "He is a careful driver in heavy traffic.",
        "An engineer repaired the lift this morning.",
        "She is an university student in Leeds.",
        "We rented a cottage near the coast."
      ], 3, "She is a university student in Leeds.", "University begins with the consonant sound /j/, like you, so use a."),
      question("articles-l1-r6", [
        "She ordered an iced coffee after the meeting.",
        "We found a shell on the beach.",
        "An heir to the estate arrived before noon.",
        "A hotel stood at the end of the street.",
        "It was a honest mistake, and he apologised."
      ], 4, "It was an honest mistake, and he apologised.", "The h in honest is silent, so the word begins with a vowel sound. Use an."),
      question("articles-l1-r7", [
        "A child waved to us from the bus.",
        "We planted roses along the path.",
        "I bought a apples for the fruit bowl.",
        "She found an old photograph in a box.",
        "They picked apples from the tree in the garden."
      ], 2, "I bought some apples for the fruit bowl.", "Do not use a before a plural noun. Use some here to introduce an unspecified quantity."),
      question("articles-l1-r8", [
        "We watched a orange sunset from the pier.",
        "They adopted an orange kitten from the rescue centre.",
        "She carried an empty glass to the kitchen.",
        "A musician played outside the station.",
        "The farmer owns a horse and two sheep."
      ], 0, "We watched an orange sunset from the pier.", "Orange begins with a vowel sound, so use an."),
      question("articles-l1-r9", [
        "We visited an ancient castle during our holiday.",
        "An envelope was waiting on the desk.",
        "We saw a heron beside the canal.",
        "Nora is an European student on an exchange programme.",
        "He bought a second-hand bicycle last week."
      ], 3, "Nora is a European student on an exchange programme.", "European begins with the consonant sound /j/, like you, so use a."),
      question("articles-l1-r10", [
        "An envelope was waiting on the doormat.",
        "A hourglass stood on the mantelpiece.",
        "He packed a sandwich for the walk.",
        "She found an unusual shell in the sand.",
        "We saw a horse beside the farm entrance."
      ], 1, "An hourglass stood on the mantelpiece.", "The h in hourglass is silent, so the word begins with a vowel sound. Use an."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use a, an and the for first and later mentions, jobs, familiar things and common expressions.",
    items: [
      question("articles-l2-r1", [
        "We watched a documentary about the ocean.",
        "Ella borrowed a jacket from Sam, then returned a jacket that evening.",
        "A mechanic checked the brakes before our journey.",
        "The library closes at six on Fridays.",
        "A cat sat on our doorstep during the storm."
      ], 1, "Ella borrowed a jacket from Sam, then returned the jacket that evening.", "The second mention refers to the same jacket, so use the."),
      question("articles-l2-r2", [
        "The door was open when we arrived.",
        "The head teacher welcomed the new pupils.",
        "The Earth moves around the Sun once a year.",
        "A sun appeared through the clouds after the storm.",
        "We could see the moon above the rooftops."
      ], 3, "The sun appeared through the clouds after the storm.", "In our solar system, the sun is a unique, familiar object, so use the."),
      question("articles-l2-r3", [
        "Amir is engineer at a hospital near the river.",
        "Her brother moved abroad after university.",
        "The clinic closes early on public holidays.",
        "A new policy reduced waiting times at the clinic.",
        "The small hotel overlooks a quiet bay."
      ], 0, "Amir is an engineer at a hospital near the river.", "A singular countable job title normally takes an article. Engineer begins with a vowel sound, so use an."),
      question("articles-l2-r4", [
        "The piano in the concert hall needs tuning before Friday.",
        "We listened to the radio while cooking dinner.",
        "The children played football after school.",
        "An orchestra will perform in the park this weekend.",
        "They stayed in hotel overlooking the harbour."
      ], 4, "They stayed in a hotel overlooking the harbour.", "Hotel is a singular countable noun introduced for the first time, so it needs an article. Use a before hotel."),
      question("articles-l2-r5", [
        "Their office overlooks the harbour.",
        "This is the final question in the exercise.",
        "Our room is on third floor of the hotel.",
        "She finished the second chapter before lunch.",
        "A café beside reception serves coffee until midnight."
      ], 2, "Our room is on the third floor of the hotel.", "Ordinal numbers such as third normally take the before the noun."),
      question("articles-l2-r6", [
        "She chose the smallest suitcase for the flight.",
        "That was the least expensive option on the menu.",
        "This is the most comfortable chair in the room.",
        "That is oldest bridge in the county.",
        "It was the best performance of the evening."
      ], 3, "That is the oldest bridge in the county.", "Superlative adjectives normally take the when they identify one item in a group."),
      question("articles-l2-r7", [
        "I made a reservation for my family last night.",
        "We usually have a breakfast before leaving for work.",
        "They had lunch beside the river.",
        "We had a lovely evening at the new café.",
        "She often skips dessert on busy evenings."
      ], 1, "We usually have breakfast before leaving for work.", "Use no article with the names of meals when speaking about them generally."),
      question("articles-l2-r8", [
        "A music festival is held in Cardiff every summer.",
        "Her parents live beside a wildlife reserve.",
        "A travel agent recommended the coastal route.",
        "The local guide showed us the old harbour.",
        "We flew to the Madrid for a weekend visit."
      ], 4, "We flew to Madrid for a weekend visit.", "Do not normally use the before the name of a city."),
      question("articles-l2-r9", [
        "The colour of the curtains matches the carpet.",
        "The name of the restaurant is written on the sign.",
        "The handle of suitcase was broken when it arrived.",
        "The end of the film surprised everyone.",
        "The roof of the cottage was covered in snow."
      ], 2, "The handle of the suitcase was broken when it arrived.", "Suitcase is a singular countable noun referring to a specific item, so it needs the here."),
      question("articles-l2-r10", [
        "At end of the story, the traveller returns home.",
        "At the beginning of the lesson, we reviewed our notes.",
        "He sat in the middle of the room.",
        "The shop closes at seven on Saturdays.",
        "She waited at the front of the queue."
      ], 0, "At the end of the story, the traveller returns home.", "The fixed phrase is at the end, with the before end."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish zero article from the, and use articles correctly with uncountable nouns and place names.",
    items: [
      question("articles-l3-r1", [
        "The research team ordered a replacement device.",
        "Several volunteers packed the samples into insulated cases.",
        "A technician tested the equipment before the trip.",
        "We packed several instruments in a padded case.",
        "The new laboratory needs an equipment for the field study."
      ], 4, "The new laboratory needs some equipment for the field study.", "Equipment is uncountable and does not take a/an directly. Use some equipment or a piece of equipment."),
      question("articles-l3-r2", [
        "The tutor offered a useful suggestion after class.",
        "Her advice helped us avoid a costly mistake.",
        "Could you give me an advice about the application?",
        "The application deadline is the first of June.",
        "They asked for two pieces of information."
      ], 2, "Could you give me some advice about the application?", "Advice is uncountable. Use some advice or a piece of advice, not an advice."),
      question("articles-l3-r3", [
        "The news about the storm worried the sailors.",
        "They sent us a helpful message this morning.",
        "She shared an interesting story about her travels.",
        "We received an encouraging news from the expedition team.",
        "The rescue helicopter reached the island before dark."
      ], 3, "We received some encouraging news from the expedition team.", "News is uncountable despite ending in -s. Do not use an directly before it."),
      question("articles-l3-r4", [
        "An experienced guide checked the route before the climb.",
        "The Mount Everest is the highest mountain above sea level.",
        "A team measured snowfall near the summit.",
        "The expedition returned to base camp before dark.",
        "The climbers crossed the Alps in early spring."
      ], 1, "Mount Everest is the highest mountain above sea level.", "Do not use the before the name of an individual mountain beginning with Mount."),
      question("articles-l3-r5", [
        "The Lake Victoria is one of Africa's largest lakes.",
        "The researchers published their findings in a journal.",
        "They sailed across the bay before sunset.",
        "A fishing boat crossed the bay before dawn.",
        "A local guide recommended an early start."
      ], 0, "Lake Victoria is one of Africa's largest lakes.", "Do not use the before a lake name that begins with Lake."),
      question("articles-l3-r6", [
        "The village sits beside a fast-flowing river.",
        "We saw the Matterhorn from the valley below.",
        "Andes stretch along the western edge of South America.",
        "An avalanche blocked the road overnight.",
        "Mount Kilimanjaro rises above the plains of Tanzania."
      ], 2, "The Andes stretch along the western edge of South America.", "Use the with the names of mountain ranges, including the Andes."),
      question("articles-l3-r7", [
        "The research project began in early spring.",
        "A guide explained the old customs at the museum.",
        "A border guard checked our passports at the crossing.",
        "A conservation group protects wildlife in the region.",
        "The Kenya is known for its varied landscapes and wildlife."
      ], 4, "Kenya is known for its varied landscapes and wildlife.", "Most country names do not take the. Kenya is one of these names."),
      question("articles-l3-r8", [
        "A coral reef surrounds the small island.",
        "Philippines is an archipelagic country in Southeast Asia.",
        "An island nation can have several official languages.",
        "The guide showed us a map of the region.",
        "The research vessel returned to port after dark."
      ], 1, "The Philippines is an archipelagic country in Southeast Asia.", "Use the with the names of some countries that are plural, such as the Philippines."),
      question("articles-l3-r9", [
        "I usually go to the bed before eleven on school nights.",
        "She went to the bank to speak with an adviser.",
        "We returned to the hotel after the concert.",
        "An alarm woke me before sunrise.",
        "The children walked to school together."
      ], 0, "I usually go to bed before eleven on school nights.", "In the expression go to bed, bed has no article when it means going to sleep."),
      question("articles-l3-r10", [
        "The porter carried our luggage to the platform.",
        "We sent the documents by post yesterday.",
        "He usually goes to work by bus.",
        "They travelled across Scotland by the train.",
        "The visitors arrived by car just before noon."
      ], 3, "They travelled across Scotland by train.", "Use no article after by when naming a means of transport, as in by train."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot article choices in institutional expressions, generic references and fixed comparative patterns.",
    items: [
      question("articles-l4-r1", [
        "Young people need opportunities to develop useful skills.",
        "The unemployed can receive support while looking for work.",
        "The injured received medical care after the match.",
        "Elderly deserve safe, accessible places to live.",
        "A local charity provides meals for older residents."
      ], 3, "The elderly deserve safe, accessible places to live.", "Use the + adjective to refer to a whole group of people, as in the elderly."),
      question("articles-l4-r2", [
        "After the trial, he was sentenced to the prison for fraud.",
        "Her brother works at a community centre near the station.",
        "A witness described what happened outside the bank.",
        "A court can impose a sentence after hearing all the evidence.",
        "The visitors explored an old fortress during their holiday."
      ], 0, "After the trial, he was sentenced to prison for fraud.", "Prison has no article when it refers to the institution and the purpose of being confined there."),
      question("articles-l4-r3", [
        "The parents went to the school to meet the head teacher.",
        "Formal education is compulsory until the age of sixteen.",
        "We visited the university to see its new library.",
        "She is at university studying environmental science.",
        "Children attend the school to receive a formal education."
      ], 4, "Children attend school to receive a formal education.", "School has no article when referring to its usual purpose of education, rather than a particular building."),
      question("articles-l4-r4", [
        "A sudden drop in temperature delayed the match.",
        "More experience can make a difficult task easier.",
        "The more carefully you plan, fewer mistakes you make.",
        "The river rose after several days of rain.",
        "An experienced pilot landed the plane safely."
      ], 2, "The more carefully you plan, the fewer mistakes you make.", "Correlative comparative patterns take the before both comparative clauses: the more..., the fewer..."),
      question("articles-l4-r5", [
        "An experienced guide led us across the pass.",
        "It was one of most challenging climbs in the region.",
        "A quiet room is available upstairs.",
        "Several demanding climbs remain open in the region.",
        "The research team published its findings last week."
      ], 1, "It was one of the most challenging climbs in the region.", "The superlative phrase after one of requires the: one of the most challenging climbs."),
      question("articles-l4-r6", [
        "A MRI scan showed a small fracture in his wrist.",
        "A specialist reviewed the images before the appointment.",
        "Medical imaging has improved diagnosis.",
        "The clinic opened a new wing last month.",
        "The doctor explained the results clearly."
      ], 0, "An MRI scan showed a small fracture in his wrist.", "MRI is pronounced em-ar-eye, beginning with a vowel sound, so use an."),
      question("articles-l4-r7", [
        "The exhibition opens on Monday morning.",
        "An old canal runs behind the museum.",
        "A quiet path leads from the village to the coast.",
        "They moved to Netherlands to work near the coast.",
        "She spent a year studying in France."
      ], 3, "They moved to the Netherlands to work near the coast.", "Use the with the Netherlands; the name refers to a group of low-lying lands."),
      question("articles-l4-r8", [
        "A taxi waited outside the hotel.",
        "The meeting ended at noon, as planned.",
        "We reached the station before the doors opened.",
        "She called me at the last minute.",
        "The two witnesses arrived at same time."
      ], 4, "The two witnesses arrived at the same time.", "The fixed expression is at the same time, with the before same."),
      question("articles-l4-r9", [
        "The kindness she showed during the long delay impressed us.",
        "The patience is essential when learning a new language.",
        "Curiosity often leads to interesting discoveries.",
        "The courage of the rescue team saved several lives.",
        "Courage helps people act despite fear."
      ], 1, "Patience is essential when learning a new language.", "Use no article with an abstract noun when speaking about the idea in general. Use the when a specific instance is identified, as in the patience someone showed."),
      question("articles-l4-r10", [
        "A survey identified a safer route through the valley.",
        "Several candidates arrived before the doors opened.",
        "Among all the candidates, she was only person with field experience.",
        "A small group continued after sunset.",
        "Her experience proved useful during the rescue."
      ], 2, "Among all the candidates, she was the only person with field experience.", "Only takes the before a singular countable noun when it means there is just one person or thing."),
    ],
  },
];
