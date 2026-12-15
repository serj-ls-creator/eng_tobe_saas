import type { MistakeLevel } from "@/data/grammar/types";

export const adverbBasicsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -ly adverbs and well after action verbs.",
    items: [
      {
        id: "adverbs-adverb-basics-l1-r1",
        options: [
          { text: "She speaks English very clearly.", incorrect: false },
          { text: "They worked quietly in the library.", incorrect: false },
          { text: "Please wait outside until noon.", incorrect: false },
          { text: "He drives very careful in the rain.", incorrect: true, correction: "He drives very carefully in the rain.", explanation: "Use the adverb carefully to describe how he drives." },
          { text: "Our train arrived yesterday morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r2",
        options: [
          { text: "My sister speaks French good.", incorrect: true, correction: "My sister speaks French well.", explanation: "Use the adverb well to describe the action verb speaks." },
          { text: "The children played happily in the garden.", incorrect: false },
          { text: "I usually walk to school with my friend.", incorrect: false },
          { text: "He closed the wooden door softly.", incorrect: false },
          { text: "The water in the pool is very warm.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r3",
        options: [
          { text: "Mia answered every question correctly.", incorrect: false },
          { text: "We arrived early for the morning bus.", incorrect: false },
          { text: "She sang very well at the school concert.", incorrect: false },
          { text: "He wrote his name neat on the form.", incorrect: true, correction: "He wrote his name neatly on the form.", explanation: "Use the adverb neatly to describe how he wrote." },
          { text: "The baby slept peacefully all afternoon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r4",
        options: [
          { text: "The old train travels fast.", incorrect: false },
          { text: "You explained the grammar rule clear.", incorrect: true, correction: "You explained the grammar rule clearly.", explanation: "Use clearly to describe the verb explained." },
          { text: "They studied hard before the final exam.", incorrect: false },
          { text: "The soup is quite hot right now.", incorrect: false },
          { text: "She packed her suitcase quickly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r5",
        options: [
          { text: "He listens patiently when students ask questions.", incorrect: false },
          { text: "We finished the group project easily.", incorrect: false },
          { text: "The dog ran across the park happily.", incorrect: false },
          { text: "She plays the piano very well.", incorrect: false },
          { text: "The waiter carried the full tray slow.", incorrect: true, correction: "The waiter carried the full tray slowly.", explanation: "Use the adverb slowly to describe how the waiter carried the tray." },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r6",
        options: [
          { text: "Please read the safety notes carefully.", incorrect: false },
          { text: "Our team played good in Saturday's match.", incorrect: true, correction: "Our team played well in Saturday's match.", explanation: "Use well after an action verb like played." },
          { text: "The rain stopped suddenly at five o'clock.", incorrect: false },
          { text: "He always checks his homework twice.", incorrect: false },
          { text: "The museum is extremely busy on Sundays.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r7",
        options: [
          { text: "She opened the old letter gentle.", incorrect: true, correction: "She opened the old letter gently.", explanation: "Use the adverb gently to describe how she opened the letter." },
          { text: "They arrived late because of the fog.", incorrect: false },
          { text: "I can hear the music clearly from here.", incorrect: false },
          { text: "The baker smiled warmly at the customers.", incorrect: false },
          { text: "He runs really quickly around the track.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r8",
        options: [
          { text: "The students sat quietly during the test.", incorrect: false },
          { text: "She typed the long email accurately.", incorrect: false },
          { text: "We got up early to catch the ferry.", incorrect: false },
          { text: "He cooked the vegetable soup good.", incorrect: true, correction: "He cooked the vegetable soup well.", explanation: "Use the adverb well to describe how he cooked." },
          { text: "The wind blew strongly across the bay.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r9",
        options: [
          { text: "They answered the phone politely.", incorrect: false },
          { text: "She crossed the icy street careful.", incorrect: true, correction: "She crossed the icy street carefully.", explanation: "Use carefully to describe the action verb crossed." },
          { text: "The guide spoke slowly for the visitors.", incorrect: false },
          { text: "My cousin swims very well.", incorrect: false },
          { text: "This blue bag is quite heavy.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l1-r10",
        options: [
          { text: "He folded the clean shirts neatly.", incorrect: false },
          { text: "The children laughed loudly at the joke.", incorrect: false },
          { text: "We waited patiently near the station gate.", incorrect: false },
          { text: "She drew the map very easy.", incorrect: true, correction: "She drew the map very easily.", explanation: "Use the adverb easily to describe how she drew the map." },
          { text: "The shop closes early on Wednesdays.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check -ly spelling changes and adverbs without -ly such as fast, hard, late, and early.",
    items: [
      {
        id: "adverbs-adverb-basics-l2-r1",
        options: [
          { text: "She passed the driving test easily on her first try.", incorrect: false },
          { text: "The express train travels fast between the two cities.", incorrect: false },
          { text: "They worked hard all morning to finish the display.", incorrect: false },
          { text: "The athlete ran fastly to win the final race.", incorrect: true, correction: "The athlete ran fast to win the final race.", explanation: "Fast is both an adjective and an adverb; never add -ly to make fastly." },
          { text: "The children settled comfortably onto the sofa.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r2",
        options: [
          { text: "It rained heavily throughout the night.", incorrect: false },
          { text: "He solved the tricky puzzle easyly without any hints.", incorrect: true, correction: "He solved the tricky puzzle easily without any hints.", explanation: "When an adjective ends in consonant + y (easy), change y to i before adding -ly (easily)." },
          { text: "We woke up early to see the sunrise over the lake.", incorrect: false },
          { text: "She answered the phone angrily after the third call.", incorrect: false },
          { text: "You can possibly finish the chapter before dinner.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r3",
        options: [
          { text: "The students studied hard for their biology exam.", incorrect: false },
          { text: "He smiled happily when he heard the good news.", incorrect: false },
          { text: "I work hardly every day at the bakery, so I am always tired.", incorrect: true, correction: "I work hard every day at the bakery, so I am always tired.", explanation: "Hard means with effort; hardly means almost not." },
          { text: "The technician repaired the broken printer simply and quickly.", incorrect: false },
          { text: "Our flight arrived late because of strong headwinds.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r4",
        options: [
          { text: "The glass vase broke terriblely when it fell off the shelf.", incorrect: true, correction: "The glass vase broke terribly when it fell off the shelf.", explanation: "Adjectives ending in -le (terrible) drop the final e and add -y (terribly)." },
          { text: "She plays the violin remarkably well for her age.", incorrect: false },
          { text: "The ferry leaves early on Sunday mornings.", incorrect: false },
          { text: "They chatted cheerfully while walking through the park.", incorrect: false },
          { text: "He checked every single invoice carefully.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r5",
        options: [
          { text: "The snow fell silently on the empty street.", incorrect: false },
          { text: "She arranged the books neatly on the wooden shelf.", incorrect: false },
          { text: "He pushed the heavy door hard to open it.", incorrect: false },
          { text: "The bus came lately yesterday, so we missed the first class.", incorrect: true, correction: "The bus came late yesterday, so we missed the first class.", explanation: "Use late for not on time; lately means recently." },
          { text: "The instructions were written clearly enough for everyone.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r6",
        options: [
          { text: "The tourists walked lazily along the sunny harbour.", incorrect: false },
          { text: "We can probably reach the summit before midday.", incorrect: false },
          { text: "She spoke so soft that nobody at the back could hear.", incorrect: true, correction: "She spoke so softly that nobody at the back could hear.", explanation: "Use the adverb softly to describe the action verb spoke." },
          { text: "The horse galloped fast across the open field.", incorrect: false },
          { text: "He greeted his old classmates warmly at the reunion.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r7",
        options: [
          { text: "They celebrated their victory noisyly in the courtyard.", incorrect: true, correction: "They celebrated their victory noisily in the courtyard.", explanation: "Change y to i before adding -ly: noisy becomes noisily." },
          { text: "I got up early enough to pack my lunch calmly.", incorrect: false },
          { text: "The mechanic tested the brakes thoroughly after the repair.", incorrect: false },
          { text: "She sings surprisingly well without any formal lessons.", incorrect: false },
          { text: "The little boy waited patiently beside his mother.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r8",
        options: [
          { text: "He answered every question honestly during the interview.", incorrect: false },
          { text: "The hikers climbed the steep path steadily.", incorrect: false },
          { text: "She arrived earlily at the station to buy coffee.", incorrect: true, correction: "She arrived early at the station to buy coffee.", explanation: "Early is already an adverb; do not change it to earlily." },
          { text: "The soup cooled down quickly in the cold kitchen.", incorrect: false },
          { text: "They sat comfortably near the fireplace all evening.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r9",
        options: [
          { text: "The clerk stamped the passport politely.", incorrect: false },
          { text: "We finished the long walk tiredly but happily.", incorrect: false },
          { text: "The old car started easy after the battery was charged.", incorrect: true, correction: "The old car started easily after the battery was charged.", explanation: "Use the adverb easily to describe how the car started." },
          { text: "He always works hard when preparing for a concert.", incorrect: false },
          { text: "The birds sang sweetly in the morning sunlight.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l2-r10",
        options: [
          { text: "She read the contract carefully before signing it.", incorrect: false },
          { text: "The parcel arrived safely despite the rough weather.", incorrect: false },
          { text: "He spoke calmly to the frightened passengers.", incorrect: false },
          { text: "The snow melted rapid once the sun came out.", incorrect: true, correction: "The snow melted rapidly once the sun came out.", explanation: "Use the adverb rapidly to describe the verb melted." },
          { text: "They stayed late at the office to finish the report.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use adverbs to modify adjectives and other adverbs, and distinguish action verbs from linking verbs.",
    items: [
      {
        id: "adverbs-adverb-basics-l3-r1",
        options: [
          { text: "The mountain water felt surprisingly warm after the sunny afternoon.", incorrect: false },
          { text: "She completed the translation remarkably quickly without a dictionary.", incorrect: false },
          { text: "The fresh bread in the bakery smells delicious.", incorrect: false },
          { text: "The lake was extreme cold when we dipped our feet in.", incorrect: true, correction: "The lake was extremely cold when we dipped our feet in.", explanation: "Use an adverb (extremely), not an adjective, to modify another adjective (cold)." },
          { text: "Although he was nervous, he delivered his speech confidently.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r2",
        options: [
          { text: "The soup tasted slightly salty, so we added more water.", incorrect: false },
          { text: "He drives incredible carefully whenever there is ice on the bridge.", incorrect: true, correction: "He drives incredibly carefully whenever there is ice on the bridge.", explanation: "Use the adverb incredibly to modify another adverb (carefully)." },
          { text: "You look very tired after working two shifts in a row.", incorrect: false },
          { text: "She tasted the sauce carefully before adding any pepper.", incorrect: false },
          { text: "Because the room was unusually quiet, we could hear the clock ticking.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r3",
        options: [
          { text: "The roses in the courtyard smell wonderfully after the rain.", incorrect: true, correction: "The roses in the courtyard smell wonderful after the rain.", explanation: "Smell is a linking verb here describing the roses, so use the adjective wonderful." },
          { text: "The orchestra played brilliantly throughout the entire symphony.", incorrect: false },
          { text: "This lightweight jacket is remarkably practical for autumn travel.", incorrect: false },
          { text: "We have hardly seen any clouds in the sky this week.", incorrect: false },
          { text: "She seemed genuinely pleased when her painting won an award.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r4",
        options: [
          { text: "The instructions were unusually clear, so nobody needed extra help.", incorrect: false },
          { text: "My cousin speaks Italian fluently after living in Rome for three years.", incorrect: false },
          { text: "The street looked completely empty at five in the morning.", incorrect: false },
          { text: "The new intern learned the software real fast during her first week.", incorrect: true, correction: "The new intern learned the software really fast during her first week.", explanation: "In standard written English, use the adverb really (not the adjective real) to modify fast." },
          { text: "He felt deeply grateful for the team's support during the move.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r5",
        options: [
          { text: "The jazz band sounded amazing in the newly restored hall.", incorrect: false },
          { text: "She works closely with local farmers to source fresh produce.", incorrect: false },
          { text: "Although the test was hard, she answered every section very good.", incorrect: true, correction: "Although the test was hard, she answered every section very well.", explanation: "Use the adverb well to modify the action verb answered." },
          { text: "The coastal town has grown noticeably busier over the past decade.", incorrect: false },
          { text: "Have you seen any good documentaries lately?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r6",
        options: [
          { text: "The fabric feels extraordinarily soft against the skin.", incorrect: false },
          { text: "He reacted quite calmly even when the power suddenly went out.", incorrect: false },
          { text: "The soup smells sweetly because of the roasted carrots.", incorrect: true, correction: "The soup smells sweet because of the roasted carrots.", explanation: "Smell links the soup to a quality, so use the adjective sweet." },
          { text: "They arrived just in time, even though traffic moved terribly slowly.", incorrect: false },
          { text: "The volunteers worked tirelessly to clear the fallen branches.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r7",
        options: [
          { text: "She is serious interested in studying marine biology at university.", incorrect: true, correction: "She is seriously interested in studying marine biology at university.", explanation: "Use the adverb seriously to modify the adjective interested." },
          { text: "The old grandfather clock sounds surprisingly loud at midnight.", incorrect: false },
          { text: "He handled the delicate glass bowl extremely gently.", incorrect: false },
          { text: "After a short rest, the hikers felt completely refreshed.", incorrect: false },
          { text: "The students listened attentively while the curator explained the map.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r8",
        options: [
          { text: "The new café is conveniently located right beside the tram stop.", incorrect: false },
          { text: "Although the climb was steep, they progressed steadily toward the pass.", incorrect: false },
          { text: "Your new plan sounds brilliantly on paper, though it needs testing.", incorrect: true, correction: "Your new plan sounds brilliant on paper, though it needs testing.", explanation: "Sound is a linking verb here describing the plan, so use the adjective brilliant." },
          { text: "The children behaved remarkably well during the long train ride.", incorrect: false },
          { text: "I could hardly hear the announcement over the wind.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r9",
        options: [
          { text: "The essay was thoughtfully written and easy to follow.", incorrect: false },
          { text: "She looked happily when she opened the envelope from her friend.", incorrect: true, correction: "She looked happy when she opened the envelope from her friend.", explanation: "Look is a linking verb describing her state, so use the adjective happy." },
          { text: "The ferry crosses the narrow channel surprisingly smoothly.", incorrect: false },
          { text: "He is widely respected for his fair decisions as a referee.", incorrect: false },
          { text: "The weather turned unexpectedly chilly after sunset.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l3-r10",
        options: [
          { text: "The software runs noticeably faster after yesterday's update.", incorrect: false },
          { text: "She spoke softly enough not to wake the sleeping baby.", incorrect: false },
          { text: "That wooden bridge looks dangerously in heavy floodwater.", incorrect: true, correction: "That wooden bridge looks dangerous in heavy floodwater.", explanation: "Look is a linking verb here describing the bridge, so use the adjective dangerous." },
          { text: "They have been working exceptionally hard on the autumn exhibition.", incorrect: false },
          { text: "The hotel room was spotlessly clean when we checked in.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle adverb errors with -ly adjectives, paired forms (high/highly, wide/widely), and complex clauses.",
    items: [
      {
        id: "adverbs-adverb-basics-l4-r1",
        options: [
          { text: "The new exhibition has been widely praised by architecture critics.", incorrect: false },
          { text: "She greeted every visitor in a friendly way at the gallery entrance.", incorrect: false },
          { text: "The receptionist smiled friendly at the guests as they checked in.", incorrect: true, correction: "The receptionist smiled in a friendly way at the guests as they checked in.", explanation: "Friendly is an adjective ending in -ly, not an adverb; use a phrase such as in a friendly way or warmly." },
          { text: "Although the schedule was tight, the team remained remarkably calm.", incorrect: false },
          { text: "His latest research is highly regarded across several universities.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r2",
        options: [
          { text: "The eagle soared high above the rocky cliffs before diving.", incorrect: false },
          { text: "We were deeply moved by the conductor's closing remarks.", incorrect: false },
          { text: "The gate stood wide open when the night guard arrived.", incorrect: false },
          { text: "The committee thinks high of the intern's analytical report.", incorrect: true, correction: "The committee thinks highly of the intern's analytical report.", explanation: "Use highly (meaning very much or with respect) in the phrase think highly of." },
          { text: "Nearly all the archival photographs survived the move intact.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r3",
        options: [
          { text: "Despite the rough sea, the captain steered the ferry steady into port.", incorrect: true, correction: "Despite the rough sea, the captain steered the ferry steadily into port.", explanation: "Steered is an action verb, so use the adverb steadily to describe how he steered." },
          { text: "The updated manual is considerably clearer than the previous edition.", incorrect: false },
          { text: "She has been working closely with the museum's conservation unit.", incorrect: false },
          { text: "Because the instructions were phrased precisely, few errors occurred.", incorrect: false },
          { text: "The elderly couple walked slowly along the shaded promenade.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r4",
        options: [
          { text: "The diver plunged deep into the clear blue water.", incorrect: false },
          { text: "This traditional recipe is widely known throughout the coastal region.", incorrect: false },
          { text: "The presenter spoke lively about the challenges of urban gardening.", incorrect: true, correction: "The presenter spoke in a lively way about the challenges of urban gardening.", explanation: "Lively is an adjective ending in -ly, so it cannot modify the verb spoke directly." },
          { text: "Having checked the figures twice, she felt reasonably confident.", incorrect: false },
          { text: "The restoration was carried out extraordinarily skilfully.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r5",
        options: [
          { text: "He came near to missing the last ferry because of the roadworks.", incorrect: false },
          { text: "The journalist's investigation was thoroughly documented from start to finish.", incorrect: false },
          { text: "The new filtration system operates silent even at maximum capacity.", incorrect: true, correction: "The new filtration system operates silently even at maximum capacity.", explanation: "Operates is an action verb here, so use the adverb silently." },
          { text: "She is acutely conscious of how tight the remaining budget is.", incorrect: false },
          { text: "The two instruments are tuned remarkably accurately.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r6",
        options: [
          { text: "The orchestra's final piece sounded extraordinarily rich in the stone hall.", incorrect: false },
          { text: "We had near finished packing when the delivery van pulled up.", incorrect: true, correction: "We had nearly finished packing when the delivery van pulled up.", explanation: "Use nearly (meaning almost) before the verb finished, not near." },
          { text: "Although the task looked daunting, the apprentices handled it capably.", incorrect: false },
          { text: "The coastal wind blew fiercely across the exposed headland.", incorrect: false },
          { text: "Her essay is convincingly argued and supported by primary sources.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r7",
        options: [
          { text: "The volunteers responded swiftly when the river began to rise.", incorrect: false },
          { text: "Such sudden changes in pressure are rarely recorded in mid-July.", incorrect: false },
          { text: "The coach behaved silly during the post-match press conference.", incorrect: true, correction: "The coach behaved in a silly way during the post-match press conference.", explanation: "Silly is an adjective ending in -ly, not an adverb; use in a silly way or foolishly." },
          { text: "The new software handles large datasets noticeably more efficiently.", incorrect: false },
          { text: "They remained deeply committed to preserving the historic theatre.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r8",
        options: [
          { text: "The scholarship committee evaluates every portfolio fairly and objectively.", incorrect: false },
          { text: "She felt strongly about keeping the community library open on Sundays.", incorrect: false },
          { text: "The museum's rare coins are wide admired by collectors around the world.", incorrect: true, correction: "The museum's rare coins are widely admired by collectors around the world.", explanation: "Use the adverb widely (meaning by many people) to modify admired." },
          { text: "Despite working under pressure, the editor remained remarkably patient.", incorrect: false },
          { text: "The morning train has been running consistently on time all month.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r9",
        options: [
          { text: "The researchers analysed the soil samples scientifically and carefully.", incorrect: false },
          { text: "He spoke direct to the regional manager about the staffing shortage.", incorrect: true, correction: "He spoke directly to the regional manager about the staffing shortage.", explanation: "Use the adverb directly to modify the verb spoke here." },
          { text: "The mountain air tasted crisp and clean after the overnight frost.", incorrect: false },
          { text: "Her acoustic guitar is exceptionally well balanced across all six strings.", incorrect: false },
          { text: "We could hardly believe how quickly the restoration was completed.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-basics-l4-r10",
        options: [
          { text: "The revised guidelines are clearly structured and easy to reference.", incorrect: false },
          { text: "Although the journey was long, the sleeper train ran remarkably smoothly.", incorrect: false },
          { text: "The witness described the sequence of events astonishing accurate.", incorrect: true, correction: "The witness described the sequence of events astonishingly accurately.", explanation: "Use adverbs (astonishingly accurately) to modify the verb described." },
          { text: "The harbour lights shone brightly through the thin evening mist.", incorrect: false },
          { text: "She felt genuinely relieved once the audit concluded without issues.", incorrect: false },
        ],
      },
    ],
  },
];
