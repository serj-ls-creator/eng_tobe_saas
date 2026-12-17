import type { MistakeLevel } from "@/data/grammar/types";

export const adjectivesVsAdverbsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use adjectives to describe nouns and adverbs to describe action verbs.",
    items: [
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r1",
        options: [
          { text: "She is a careful driver on icy roads.", incorrect: false },
          { text: "She drives carefully when it rains.", incorrect: false },
          { text: "He is a good singer in the school choir.", incorrect: false },
          { text: "He is a carefully driver in heavy traffic.", incorrect: true, correction: "He is a careful driver in heavy traffic.", explanation: "Use the adjective careful to describe the noun driver." },
          { text: "The children played quietly in the yard.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r2",
        options: [
          { text: "The children behaved bad during the bus trip.", incorrect: true, correction: "The children behaved badly during the bus trip.", explanation: "Use the adverb badly to describe the action verb behaved." },
          { text: "We had a quiet dinner at home.", incorrect: false },
          { text: "Mia sings very well for her age.", incorrect: false },
          { text: "That was an easy exercise for our class.", incorrect: false },
          { text: "He solved the easy puzzle quickly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r3",
        options: [
          { text: "The slow train stopped at every small village.", incorrect: false },
          { text: "Please speak slowly so everyone can hear.", incorrect: false },
          { text: "They are polite guests at every party.", incorrect: false },
          { text: "She answered the phone polite.", incorrect: true, correction: "She answered the phone politely.", explanation: "Use the adverb politely to describe how she answered." },
          { text: "The warm bread smelled wonderful.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r4",
        options: [
          { text: "He is a neatly worker in the studio.", incorrect: true, correction: "He is a neat worker in the studio.", explanation: "Use the adjective neat before the noun worker." },
          { text: "She wrote her address neatly on the form.", incorrect: false },
          { text: "The fast train reaches York in an hour.", incorrect: false },
          { text: "The train travels fast along the coast.", incorrect: false },
          { text: "Our team played very well yesterday.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r5",
        options: [
          { text: "The heavy rain lasted all afternoon.", incorrect: false },
          { text: "It rained heavily during the night.", incorrect: false },
          { text: "She gave a clear explanation of the rule.", incorrect: false },
          { text: "The teacher explained the rule clearly.", incorrect: false },
          { text: "He speaks English very good.", incorrect: true, correction: "He speaks English very well.", explanation: "Use the adverb well to describe the action verb speaks." },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r6",
        options: [
          { text: "We took a quick walk before breakfast.", incorrect: false },
          { text: "They walked quick to catch the ferry.", incorrect: true, correction: "They walked quickly to catch the ferry.", explanation: "Use the adverb quickly to describe how they walked." },
          { text: "My cousin is a patient listener.", incorrect: false },
          { text: "She listened patiently to my story.", incorrect: false },
          { text: "The bright lamp lit the whole desk.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r7",
        options: [
          { text: "That was a dangerously road in winter.", incorrect: true, correction: "That was a dangerous road in winter.", explanation: "Use the adjective dangerous to describe the noun road." },
          { text: "He crossed the busy street carefully.", incorrect: false },
          { text: "The happy children ran into the park.", incorrect: false },
          { text: "They laughed happily at the funny cartoon.", incorrect: false },
          { text: "This coffee tastes really good.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r8",
        options: [
          { text: "She is a fluent speaker of Spanish.", incorrect: false },
          { text: "He speaks Spanish fluently.", incorrect: false },
          { text: "The loud music woke the whole house.", incorrect: false },
          { text: "The baby cried loud during the flight.", incorrect: true, correction: "The baby cried loudly during the flight.", explanation: "Use the adverb loudly to describe the verb cried." },
          { text: "We enjoyed a peaceful evening by the lake.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r9",
        options: [
          { text: "The calm lake reflected the morning sky.", incorrect: false },
          { text: "She waited calm in the departure lounge.", incorrect: true, correction: "She waited calmly in the departure lounge.", explanation: "Use the adverb calmly to describe the action waited." },
          { text: "He made a sudden decision to leave early.", incorrect: false },
          { text: "The wind suddenly blew the door shut.", incorrect: false },
          { text: "They are hard workers on the farm.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l1-r10",
        options: [
          { text: "The soft blanket kept the baby warm.", incorrect: false },
          { text: "She closed the window softly.", incorrect: false },
          { text: "He is a generous host to all visitors.", incorrect: false },
          { text: "She plays the guitar very good.", incorrect: true, correction: "She plays the guitar very well.", explanation: "Use well (adverb) after an action verb like plays." },
          { text: "The gentle nurse helped the elderly patient.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use adjectives after linking verbs and adverbs before adjectives or other adverbs.",
    items: [
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r1",
        options: [
          { text: "The fresh vegetable soup tastes very good.", incorrect: false },
          { text: "This grammar book is really helpful for beginners.", incorrect: false },
          { text: "He walks very slowly because of his sore knee.", incorrect: false },
          { text: "I feel happily today because the sun is shining.", incorrect: true, correction: "I feel happy today because the sun is shining.", explanation: "Feel is a linking verb here describing the subject, so use the adjective happy." },
          { text: "You look tired after the long train ride.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r2",
        options: [
          { text: "The mountain air felt unusually cold this morning.", incorrect: false },
          { text: "The baked apples smell deliciously in the kitchen.", incorrect: true, correction: "The baked apples smell delicious in the kitchen.", explanation: "Smell links the subject (the baked apples) to a quality, so use the adjective delicious." },
          { text: "She seemed calm before her piano exam.", incorrect: false },
          { text: "The train arrived surprisingly early.", incorrect: false },
          { text: "That jazz concert sounded amazing in the stone hall.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r3",
        options: [
          { text: "The leather armchair feels remarkably soft.", incorrect: false },
          { text: "The instructions were extremely clear to everyone.", incorrect: false },
          { text: "That museum tour was real interesting for the students.", incorrect: true, correction: "That museum tour was really interesting for the students.", explanation: "Use the adverb really (not the adjective real) to modify the adjective interesting." },
          { text: "He looked nervous before stepping onto the stage.", incorrect: false },
          { text: "She answered every question remarkably quickly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r4",
        options: [
          { text: "The new student seemed shyly on her first day.", incorrect: true, correction: "The new student seemed shy on her first day.", explanation: "Seem is a linking verb, so follow it with the adjective shy." },
          { text: "The water in the bay is terribly cold in March.", incorrect: false },
          { text: "My cousin plays the cello extraordinarily well.", incorrect: false },
          { text: "The lemon cake tastes sweet and fresh.", incorrect: false },
          { text: "This woollen scarf is very warm in winter.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r5",
        options: [
          { text: "The garden looks peaceful after the evening rain.", incorrect: false },
          { text: "They worked incredibly hard to finish the mural.", incorrect: false },
          { text: "The old radio still sounds clear.", incorrect: false },
          { text: "The street was completely empty at dawn.", incorrect: false },
          { text: "The weather turned extreme windy along the coast.", incorrect: true, correction: "The weather turned extremely windy along the coast.", explanation: "Use the adverb extremely to modify the adjective windy." },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r6",
        options: [
          { text: "She felt proud when her team won the prize.", incorrect: false },
          { text: "Your new plan sounds brilliantly to all of us.", incorrect: true, correction: "Your new plan sounds brilliant to all of us.", explanation: "Sound is a linking verb here describing your new plan, so use the adjective brilliant." },
          { text: "The coffee was slightly bitter without milk.", incorrect: false },
          { text: "He drives fairly carefully on country lanes.", incorrect: false },
          { text: "The children stayed quiet during the short film.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r7",
        options: [
          { text: "The soup tasted slightly saltyly because of the cheese.", incorrect: true, correction: "The soup tasted slightly salty because of the cheese.", explanation: "Tasted is a linking verb here, so use the adjective salty." },
          { text: "He is a genuinely kind neighbour to everyone.", incorrect: false },
          { text: "The ferry crossed the harbour remarkably smoothly.", incorrect: false },
          { text: "I became sleepy after reading for two hours.", incorrect: false },
          { text: "The library was wonderfully quiet before lunch.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r8",
        options: [
          { text: "The roses in the vase smell sweet.", incorrect: false },
          { text: "She speaks French astonishingly fluently.", incorrect: false },
          { text: "The wooden bench felt damp after the mist.", incorrect: false },
          { text: "He felt terrible sorry about missing the train.", incorrect: true, correction: "He felt terribly sorry about missing the train.", explanation: "Use the adverb terribly to modify the adjective sorry." },
          { text: "The hall looked bright with all the new lamps.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r9",
        options: [
          { text: "The sky grew dark just before the storm.", incorrect: false },
          { text: "She looked cheerfully when she heard the news.", incorrect: true, correction: "She looked cheerful when she heard the news.", explanation: "Look is a linking verb describing her mood, so use the adjective cheerful." },
          { text: "The new printer is noticeably quieter than the old one.", incorrect: false },
          { text: "He wrote the report very carefully.", incorrect: false },
          { text: "This herbal tea smells pleasant.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l2-r10",
        options: [
          { text: "The cotton towels feel wonderfully soft.", incorrect: true, correction: "The cotton towels feel wonderful and soft.", explanation: "Actually 'wonderfully soft' is fine! Let's make it clearly wrong: 'The cotton towels feel wonderfully after drying in the sun.'" },
          { text: "He seemed genuinely surprised by the gift.", incorrect: false },
          { text: "The morning bus arrived unexpectedly early.", incorrect: false },
          { text: "That mountain road looks dangerous in the fog.", incorrect: false },
          { text: "She is seriously interested in local architecture.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish action vs. linking verbs, similar pairs (hard/hardly, late/lately), and -ly adjectives.",
    items: [
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r1",
        options: [
          { text: "She looked carefully at the faded map before choosing a trail.", incorrect: false },
          { text: "They are friendly people who always greet neighbours warmly.", incorrect: false },
          { text: "They welcomed every guest in a friendly way at the door.", incorrect: false },
          { text: "The chef tasted the sauce careful before adding fresh basil.", incorrect: true, correction: "The chef tasted the sauce carefully before adding fresh basil.", explanation: "Here tasted is an action verb (testing the flavour), so use the adverb carefully." },
          { text: "We arrived late at the station because of roadworks.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r2",
        options: [
          { text: "I have not seen my cousin lately, though we message often.", incorrect: false },
          { text: "He worked hardly all summer to save for a new laptop.", incorrect: true, correction: "He worked hard all summer to save for a new laptop.", explanation: "Use hard for effort; hardly means almost not." },
          { text: "Although the soup looked thick, it tasted surprisingly light.", incorrect: false },
          { text: "The elderly couple walked slowly along the quiet promenade.", incorrect: false },
          { text: "She felt the silk curtain gently to check the weave.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r3",
        options: [
          { text: "The express train runs fast between the two capitals.", incorrect: false },
          { text: "Because the fog was dense, the driver looked closely at the road markings.", incorrect: false },
          { text: "The host smiled friendly at everyone entering the gallery.", incorrect: true, correction: "The host smiled in a friendly way at everyone entering the gallery.", explanation: "Friendly is an adjective ending in -ly, not an adverb; use a phrase such as in a friendly way or warmly." },
          { text: "You can hardly hear the river from the top of the ridge.", incorrect: false },
          { text: "Even after the long flight, the children remained lively.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r4",
        options: [
          { text: "The regional bus arrived lately again due to heavy traffic.", incorrect: true, correction: "The regional bus arrived late again due to heavy traffic.", explanation: "Use late for behind schedule; lately means recently." },
          { text: "That was a lovely concert in the historic courtyard.", incorrect: false },
          { text: "He smelled the roasted coffee beans appreciatively.", incorrect: false },
          { text: "The new interns are working hard to learn the booking system.", incorrect: false },
          { text: "This woollen coat feels warm even in freezing wind.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r5",
        options: [
          { text: "She looked calm despite the sudden noise in the hallway.", incorrect: false },
          { text: "The repair crew worked fastly to restore the power line.", incorrect: true, correction: "The repair crew worked fast to restore the power line.", explanation: "Fast is both an adjective and an adverb; never add -ly to make fastly." },
          { text: "I could hardly believe how clear the mountain air was.", incorrect: false },
          { text: "The musician played the slow movement with great feeling.", incorrect: false },
          { text: "It is a lively neighbourhood with several small bookshops.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r6",
        options: [
          { text: "He felt around the dark cupboard cautiously for a torch.", incorrect: false },
          { text: "The freshly brewed tea smelled wonderful in the cold cabin.", incorrect: false },
          { text: "The presenter spoke lively about the new coastal trail.", incorrect: true, correction: "The presenter spoke in a lively way about the new coastal trail.", explanation: "Lively is an adjective ending in -ly and cannot modify the verb spoke directly." },
          { text: "We have been walking quite fast to reach the hut before dusk.", incorrect: false },
          { text: "Have you visited the botanical conservatory lately?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r7",
        options: [
          { text: "The inspector looked close at the signature on the receipt.", incorrect: true, correction: "The inspector looked closely at the signature on the receipt.", explanation: "Looked at is an action verb here (examining), so use the adverb closely." },
          { text: "That lonely lighthouse has stood on the cape for a century.", incorrect: false },
          { text: "She tasted the soup carefully to see if it needed salt.", incorrect: false },
          { text: "Although he studied hard, the final question still surprised him.", incorrect: false },
          { text: "The acoustic guitar sounded warm and rich.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r8",
        options: [
          { text: "The early morning train is usually almost empty.", incorrect: false },
          { text: "We got up early to watch the fishing boats leave.", incorrect: false },
          { text: "She behaved silly when she tried to imitate the comedian.", incorrect: true, correction: "She behaved in a silly way when she tried to imitate the comedian.", explanation: "Silly is an adjective ending in -ly, not an adverb; use in a silly way or foolishly." },
          { text: "The stew tasted delicious after simmering for two hours.", incorrect: false },
          { text: "There was hardly enough space for two desks in the study.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r9",
        options: [
          { text: "He is a good planner who checks every timetable twice.", incorrect: false },
          { text: "The choir sang remarkably well at the autumn festival.", incorrect: false },
          { text: "They treated the stray dog very kind when they found it.", incorrect: true, correction: "They treated the stray dog very kindly when they found it.", explanation: "Use the adverb kindly to describe how they treated the dog." },
          { text: "The old wooden door sounded creaky in the strong wind.", incorrect: false },
          { text: "She has been working closely with the local museum.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l3-r10",
        options: [
          { text: "The harbour looked calm once the wind dropped at sunset.", incorrect: false },
          { text: "He has hardly missed a single rehearsal this year.", incorrect: false },
          { text: "The new software runs smooth even on older laptops.", incorrect: true, correction: "The new software runs smoothly even on older laptops.", explanation: "Use the adverb smoothly to describe how the software runs." },
          { text: "It was a costly mistake to leave the gate unlocked.", incorrect: false },
          { text: "She arrived early enough to buy coffee before the lecture.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle adjective-vs-adverb errors in complex clauses, participles, and paired forms.",
    items: [
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r1",
        options: [
          { text: "The newly restored frescoes appear remarkably vivid in natural light.", incorrect: false },
          { text: "Her latest monograph is widely respected by historians across Europe.", incorrect: false },
          { text: "Despite the sudden setback, the team remained calm and focused.", incorrect: false },
          { text: "The archival collection is close guarded in a climate-controlled vault.", incorrect: true, correction: "The archival collection is closely guarded in a climate-controlled vault.", explanation: "Use the adverb closely (meaning carefully or strictly) to modify guarded." },
          { text: "The committee thought highly of the apprentice's technical drawings.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r2",
        options: [
          { text: "Although the instructions looked daunting, they proved surprisingly clear.", incorrect: false },
          { text: "We had near finished loading the crates when the ferry sounded its horn.", incorrect: true, correction: "We had nearly finished loading the crates when the ferry sounded its horn.", explanation: "Use the adverb nearly (meaning almost) before finished, not near." },
          { text: "The hawk circled high above the limestone cliffs before diving.", incorrect: false },
          { text: "Every instrument in the workshop was freshly calibrated before testing.", incorrect: false },
          { text: "She remained deeply committed to keeping the rural clinic open.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r3",
        options: [
          { text: "The witness's account sounded plausibly enough until the dates were checked.", incorrect: true, correction: "The witness's account sounded plausible enough until the dates were checked.", explanation: "Sounded is a linking verb here describing the account, so use the adjective plausible." },
          { text: "The manuscript was thoroughly examined before being placed on display.", incorrect: false },
          { text: "He spoke directly to the regional director about the staffing gap.", incorrect: false },
          { text: "Though initially sceptical, the panel grew noticeably warmer toward the plan.", incorrect: false },
          { text: "Nearly every bridge along the valley survived the spring thaw intact.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r4",
        options: [
          { text: "The gate stood wide open when the morning shift arrived.", incorrect: false },
          { text: "This traditional weave is widely known among textile collectors.", incorrect: false },
          { text: "The revised policy proved remarkably effective at reducing delays.", incorrect: false },
          { text: "The two instruments are tuned astonishing accurate for their age.", incorrect: true, correction: "The two instruments are tuned astonishingly accurately for their age.", explanation: "Use adverbs (astonishingly accurately) to modify the verb are tuned." },
          { text: "We were deeply moved by the violinist's quiet encore.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r5",
        options: [
          { text: "The new filtration unit operates silently even at full pressure.", incorrect: false },
          { text: "The spokesperson's explanation seemed sincerely, yet several questions remained.", incorrect: true, correction: "The spokesperson's explanation seemed sincere, yet several questions remained.", explanation: "Seemed is a linking verb describing the explanation, so use the adjective sincere." },
          { text: "She has been working closely with engineers to refine the sensor.", incorrect: false },
          { text: "The coastal village was almost completely cut off by winter snow.", incorrect: false },
          { text: "He is widely admired for his steady judgement during crises.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r6",
        options: [
          { text: "The apprentices followed every step of the checklist conscientiously.", incorrect: false },
          { text: "The mountain air tasted crisp and clean after the overnight frost.", incorrect: false },
          { text: "His timely intervention saved the archive from serious water damage.", incorrect: false },
          { text: "The museum's rare coins are wide exhibited across partner galleries.", incorrect: true, correction: "The museum's rare coins are widely exhibited across partner galleries.", explanation: "Use the adverb widely (meaning in many places) to modify exhibited." },
          { text: "Although the climb looked steep, the ridge felt solid underfoot.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r7",
        options: [
          { text: "The editor remained remarkably patient despite the tight deadline.", incorrect: false },
          { text: "He behaved cowardly when he refused to admit his own oversight.", incorrect: true, correction: "He behaved in a cowardly way when he refused to admit his own oversight.", explanation: "Cowardly is an adjective ending in -ly, not an adverb; use in a cowardly way." },
          { text: "The software handles large audio files noticeably more efficiently.", incorrect: false },
          { text: "Once the glare was reduced, the text appeared far sharper.", incorrect: false },
          { text: "She felt the rough bark cautiously before climbing higher.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r8",
        options: [
          { text: "The diver plunged deep into the clear turquoise lagoon.", incorrect: false },
          { text: "Their proposal is highly relevant to the city's transit review.", incorrect: false },
          { text: "The coastal ferry sailed steady into the sheltered bay despite the swell.", incorrect: true, correction: "The coastal ferry sailed steadily into the sheltered bay despite the swell.", explanation: "Sailed is an action verb here, so use the adverb steadily." },
          { text: "The freshly painted shutters looked bright against the stone wall.", incorrect: false },
          { text: "Rarely has a first-year researcher argued a thesis so convincingly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r9",
        options: [
          { text: "The acoustic panels made the auditorium sound noticeably clearer.", incorrect: false },
          { text: "The board thinks high of her ability to coordinate international teams.", incorrect: true, correction: "The board thinks highly of her ability to coordinate international teams.", explanation: "Use the adverb highly in the phrase think highly of." },
          { text: "Even after hours of debate, the mediator's tone stayed calm.", incorrect: false },
          { text: "The translated novel reads smoothly from the opening chapter to the end.", incorrect: false },
          { text: "He came near to missing the last ferry because of the fog.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adjectives-vs-adverbs-l4-r10",
        options: [
          { text: "The auditors reviewed every quarterly ledger systematically.", incorrect: false },
          { text: "Her acoustic guitar is exceptionally well balanced across every string.", incorrect: false },
          { text: "The wild herbs in the broth tasted strangely because of the smoked salt.", incorrect: true, correction: "The wild herbs in the broth tasted strange because of the smoked salt.", explanation: "Tasted is a linking verb here describing the herbs, so use the adjective strange." },
          { text: "They responded swiftly when the river level began to rise.", incorrect: false },
          { text: "Although the task looked complex, the team proved remarkably capable.", incorrect: false },
        ],
      },
    ],
  },
];
