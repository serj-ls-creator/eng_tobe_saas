import type { MistakeLevel } from "@/data/grammar/types";

export const adverbsOfMannerLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use manner adverbs to show how an action happens.",
    items: [
      {
        id: "adverbs-adverbs-of-manner-l1-r1",
        options: [
          { text: "The baby slept peacefully all afternoon.", incorrect: false },
          { text: "Mia answered the question correctly.", incorrect: false },
          { text: "Please speak slowly so everyone can understand.", incorrect: false },
          { text: "She did very good in the spelling test.", incorrect: true, correction: "She did very well in the spelling test.", explanation: "Use the manner adverb well to describe how she did." },
          { text: "The horse ran fast across the field.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r2",
        options: [
          { text: "He closed the door quiet after leaving.", incorrect: true, correction: "He closed the door quietly after leaving.", explanation: "Use the manner adverb quietly to describe how he closed the door." },
          { text: "You played the piano very well today.", incorrect: false },
          { text: "They walked home quickly before the rain.", incorrect: false },
          { text: "The children laughed loudly at the clown.", incorrect: false },
          { text: "She passed the driving test easily.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r3",
        options: [
          { text: "He wrote his address neatly on the envelope.", incorrect: false },
          { text: "The choir sang beautifully during the concert.", incorrect: false },
          { text: "We waited patiently outside the clinic.", incorrect: false },
          { text: "She carried the glass bowl careful.", incorrect: true, correction: "She carried the glass bowl carefully.", explanation: "Use carefully to describe how she carried the bowl." },
          { text: "The snow fell silently onto the roof.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r4",
        options: [
          { text: "They finished the puzzle easy.", incorrect: true, correction: "They finished the puzzle easily.", explanation: "Use the manner adverb easily to describe how they finished." },
          { text: "The nurse spoke gently to the frightened child.", incorrect: false },
          { text: "He drives safely on icy roads.", incorrect: false },
          { text: "Our guests arrived cheerfully at noon.", incorrect: false },
          { text: "The old train moved steadily up the hill.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r5",
        options: [
          { text: "She read the letter calmly.", incorrect: false },
          { text: "The dog barked angrily at the postman.", incorrect: false },
          { text: "He packed his suitcase neatly before the trip.", incorrect: false },
          { text: "The students worked silently in the hall.", incorrect: false },
          { text: "My cousin swims very good.", incorrect: true, correction: "My cousin swims very well.", explanation: "Use well after an action verb like swims." },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r6",
        options: [
          { text: "The waiter poured the tea carefully.", incorrect: false },
          { text: "She typed the report accurate.", incorrect: true, correction: "She typed the report accurately.", explanation: "Use accurately to describe how she typed." },
          { text: "The wind blew strongly through the trees.", incorrect: false },
          { text: "He answered the customer politely.", incorrect: false },
          { text: "They sat comfortably near the fireplace.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r7",
        options: [
          { text: "The cyclist braked sudden at the corner.", incorrect: true, correction: "The cyclist braked suddenly at the corner.", explanation: "Use the manner adverb suddenly to describe how the cyclist braked." },
          { text: "She smiled warmly at the new neighbours.", incorrect: false },
          { text: "We listened closely to the announcement.", incorrect: false },
          { text: "He repaired the broken chair quickly.", incorrect: false },
          { text: "The river flowed smoothly past the village.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r8",
        options: [
          { text: "The baker kneaded the bread dough firmly.", incorrect: false },
          { text: "She explained the directions clearly.", incorrect: false },
          { text: "The little boy held his mother's hand tightly.", incorrect: false },
          { text: "He solved the maths problem simple.", incorrect: true, correction: "He solved the maths problem simply.", explanation: "Use simply to describe how he solved the problem." },
          { text: "They celebrated their win happily.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r9",
        options: [
          { text: "The rain tapped softly against the window.", incorrect: false },
          { text: "She painted the wooden fence neat.", incorrect: true, correction: "She painted the wooden fence neatly.", explanation: "Use neatly to describe how she painted." },
          { text: "He lifted the heavy box slowly.", incorrect: false },
          { text: "The runner crossed the finish line fast.", incorrect: false },
          { text: "We followed the safety rules strictly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l1-r10",
        options: [
          { text: "The musician tuned her violin carefully.", incorrect: false },
          { text: "He greeted everyone politely at the door.", incorrect: false },
          { text: "She folded the clean towels neatly.", incorrect: false },
          { text: "The children behaved bad during the bus ride.", incorrect: true, correction: "The children behaved badly during the bus ride.", explanation: "Use the adverb badly to describe how they behaved." },
          { text: "The boat glided quietly across the lake.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Put manner adverbs after the verb or its object, and check -ly spelling.",
    items: [
      {
        id: "adverbs-adverbs-of-manner-l2-r1",
        options: [
          { text: "He opened the wooden door carefully.", incorrect: false },
          { text: "Mia answered the difficult question correctly.", incorrect: false },
          { text: "She sat comfortably in the corner armchair.", incorrect: false },
          { text: "Tom packed quickly his travel bag before breakfast.", incorrect: true, correction: "Tom packed his travel bag quickly before breakfast.", explanation: "Do not put a manner adverb between a verb and its object; place it after the object." },
          { text: "The express train travelled fast through the valley.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r2",
        options: [
          { text: "They checked every passport thoroughly at the gate.", incorrect: false },
          { text: "She folded neatly the clean shirts into the drawer.", incorrect: true, correction: "She folded the clean shirts neatly into the drawer.", explanation: "Put neatly after the object (the clean shirts), not between the verb and object." },
          { text: "The runner finished the race comfortably ahead of time.", incorrect: false },
          { text: "He solved the riddle easily without any clues.", incorrect: false },
          { text: "Carefully, the curator lifted the antique vase.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r3",
        options: [
          { text: "The students read the safety notice attentively.", incorrect: false },
          { text: "We carried the glass plates gently to the sink.", incorrect: false },
          { text: "He closed angrily the heavy notebook on the desk.", incorrect: true, correction: "He closed the heavy notebook angrily on the desk.", explanation: "Place the manner adverb angrily after the object (the heavy notebook)." },
          { text: "She speaks Spanish fluently after two years in Madrid.", incorrect: false },
          { text: "The snow fell heavily across the mountain pass.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r4",
        options: [
          { text: "The guide explained clearly the museum rules to the group.", incorrect: true, correction: "The guide explained the museum rules clearly to the group.", explanation: "Do not place clearly between the verb explained and its object the museum rules." },
          { text: "They repaired the broken fence properly before winter.", incorrect: false },
          { text: "She plays the cello remarkably well.", incorrect: false },
          { text: "The children ate their lunch noisily in the courtyard.", incorrect: false },
          { text: "Quietly, he stepped out of the sleeping room.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r5",
        options: [
          { text: "He washed the muddy boots thoroughly outside.", incorrect: false },
          { text: "The team completed the assignment smoothly.", incorrect: false },
          { text: "She wrapped the birthday present neatly in blue paper.", incorrect: false },
          { text: "They built the wooden bridge fastly before the flood.", incorrect: true, correction: "They built the wooden bridge fast before the flood.", explanation: "Fast is already an adverb; never add -ly to form fastly." },
          { text: "The nurse checked the patient's pulse calmly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r6",
        options: [
          { text: "The waiter placed the hot soup gently on the table.", incorrect: false },
          { text: "She locked the front door securely before leaving.", incorrect: false },
          { text: "He signed hurriedly the delivery form at the door.", incorrect: true, correction: "He signed the delivery form hurriedly at the door.", explanation: "Put hurriedly after the object (the delivery form), not between signed and the object." },
          { text: "They handled the fragile instruments carefully.", incorrect: false },
          { text: "Slowly, the fog lifted from the harbour.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r7",
        options: [
          { text: "She pronounced easily the longest words on the list.", incorrect: true, correction: "She pronounced the longest words on the list easily.", explanation: "Place easily after the object (the longest words on the list)." },
          { text: "The mechanic tested the new brakes carefully.", incorrect: false },
          { text: "He greeted the visiting professor warmly.", incorrect: false },
          { text: "The crowd cheered enthusiastically when the band appeared.", incorrect: false },
          { text: "We arranged the chairs neatly in three rows.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r8",
        options: [
          { text: "He read the contract slowly from top to bottom.", incorrect: false },
          { text: "The photographer adjusted the camera lens skilfully.", incorrect: false },
          { text: "She played the final piece terriblely because of nerves.", incorrect: true, correction: "She played the final piece terribly because of nerves.", explanation: "Adjectives ending in -le (terrible) drop e and add -y (terribly)." },
          { text: "They crossed the narrow footbridge cautiously.", incorrect: false },
          { text: "Gently, the vet lifted the injured puppy.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r9",
        options: [
          { text: "The baker sliced the warm loaf evenly.", incorrect: false },
          { text: "He returned politely the borrowed dictionary to the shelf.", incorrect: true, correction: "He returned the borrowed dictionary politely to the shelf.", explanation: "Place politely after the object (the borrowed dictionary)." },
          { text: "She completed the marathon comfortably under four hours.", incorrect: false },
          { text: "The volunteers organised the donations efficiently.", incorrect: false },
          { text: "They answered every email promptly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l2-r10",
        options: [
          { text: "The carpenter measured the oak plank accurately.", incorrect: false },
          { text: "She tied the parcel tightly with string.", incorrect: false },
          { text: "We listened patiently to the long explanation.", incorrect: false },
          { text: "He wrote down careful the phone number on a card.", incorrect: true, correction: "He wrote the phone number down carefully on a card.", explanation: "Use the adverb carefully, and place it after the object rather than before it." },
          { text: "Happily, the missing dog ran back to its owner.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish manner adverbs with action verbs from adjectives after linking verbs.",
    items: [
      {
        id: "adverbs-adverbs-of-manner-l3-r1",
        options: [
          { text: "The fresh herbs in the soup smell delicious.", incorrect: false },
          { text: "The musician played the violin solo beautifully.", incorrect: false },
          { text: "You look tired after travelling all morning.", incorrect: false },
          { text: "The wild roses by the garden gate smell sweetly.", incorrect: true, correction: "The wild roses by the garden gate smell sweet.", explanation: "Smell is a linking verb here describing the roses, so use the adjective sweet." },
          { text: "She tasted the tomato sauce carefully before serving.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r2",
        options: [
          { text: "This woollen blanket feels remarkably soft.", incorrect: false },
          { text: "The inspector looked close at the cracked window frame.", incorrect: true, correction: "The inspector looked closely at the cracked window frame.", explanation: "Here looked is an action verb (examining), so use the manner adverb closely." },
          { text: "The acoustic guitar sounded warm in the small studio.", incorrect: false },
          { text: "Although he felt nervous, he spoke calmly during the interview.", incorrect: false },
          { text: "The soup tasted slightly salty, so we added a little cream.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r3",
        options: [
          { text: "She felt the silk fabric gently to check its quality.", incorrect: false },
          { text: "The children seemed excited about the puppet show.", incorrect: false },
          { text: "Your proposal sounds wonderfully in theory, though it needs testing.", incorrect: true, correction: "Your proposal sounds wonderful in theory, though it needs testing.", explanation: "Sound links the proposal to a description, so use the adjective wonderful." },
          { text: "He handled the antique teapot carefully so it would not chip.", incorrect: false },
          { text: "Because the path was icy, they walked cautiously down the steps.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r4",
        options: [
          { text: "The freshly baked bread tasted wonderfully with butter.", incorrect: true, correction: "The freshly baked bread tasted wonderful with butter.", explanation: "Tasted is a linking verb describing the bread, so use the adjective wonderful." },
          { text: "The chef tasted the broth cautiously with a wooden spoon.", incorrect: false },
          { text: "The harbour looked peaceful under the early morning light.", incorrect: false },
          { text: "She typed the financial figures accurately into the spreadsheet.", incorrect: false },
          { text: "The old engine sounded unusually rough when we started it.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r5",
        options: [
          { text: "The audience sat quietly while the pianist tuned the bench.", incorrect: false },
          { text: "The linen shirt feels cool in humid summer weather.", incorrect: false },
          { text: "He looked angryly at the broken lock on the garden shed.", incorrect: true, correction: "He looked angrily at the broken lock on the garden shed.", explanation: "When looking at something in a certain way, use the correctly spelled adverb angrily (change y to i)." },
          { text: "That jazz record sounds clear even on an old turntable.", incorrect: false },
          { text: "The students worked cooperatively to finish the poster on time.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r6",
        options: [
          { text: "The mountain air felt crisp after the afternoon shower.", incorrect: false },
          { text: "She examined the signature carefully under a bright lamp.", incorrect: false },
          { text: "The lemon cake smells freshly right out of the oven.", incorrect: true, correction: "The lemon cake smells fresh right out of the oven.", explanation: "Smells is a linking verb describing the cake, so use the adjective fresh." },
          { text: "They negotiated the agreement fairly with both suppliers.", incorrect: false },
          { text: "The choir sounded confident during the final rehearsal.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r7",
        options: [
          { text: "The leather seat felt coldly when we got into the car.", incorrect: true, correction: "The leather seat felt cold when we got into the car.", explanation: "Felt is a linking verb describing the seat, so use the adjective cold." },
          { text: "He felt around the dark hallway cautiously for the light switch.", incorrect: false },
          { text: "The new interns performed remarkably well in their first week.", incorrect: false },
          { text: "The river looked calm from the top of the stone bridge.", incorrect: false },
          { text: "She folded the fragile map carefully along its original creases.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r8",
        options: [
          { text: "The orchestra played the opening movement energetically.", incorrect: false },
          { text: "Those apples taste sweet even though they look green.", incorrect: false },
          { text: "The announcer sounded cheerfully as he read the weekend forecast.", incorrect: true, correction: "The announcer sounded cheerful as he read the weekend forecast.", explanation: "Sounded is a linking verb describing the announcer's tone/state, so use the adjective cheerful." },
          { text: "We smelled the coffee roasting richly from across the square.", incorrect: false },
          { text: "Because the fog thickened, the captain steered the boat slowly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r9",
        options: [
          { text: "The antique mirror looked dusty after years in the attic.", incorrect: false },
          { text: "She tested the microphone carefully before the guests arrived.", incorrect: false },
          { text: "The new neighbours seemed very friendly when we met them.", incorrect: false },
          { text: "The roasted vegetables taste deliciously with a little olive oil.", incorrect: true, correction: "The roasted vegetables taste delicious with a little olive oil.", explanation: "Taste is a linking verb describing the vegetables, so use the adjective delicious." },
          { text: "He described the route clearly so nobody got lost.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l3-r10",
        options: [
          { text: "The cotton towels feel wonderfully after drying in the sun.", incorrect: true, correction: "The cotton towels feel wonderful after drying in the sun.", explanation: "Feel is a linking verb describing the towels, so use the adjective wonderful." },
          { text: "She listened sympathetically while her friend explained the problem.", incorrect: false },
          { text: "The storm clouds looked threatening above the harbour.", incorrect: false },
          { text: "He answered the difficult question thoughtfully.", incorrect: false },
          { text: "The warm tea tasted comforting on a rainy evening.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle manner-adverb placement, -ly adjectives, and passive clause errors.",
    items: [
      {
        id: "adverbs-adverbs-of-manner-l4-r1",
        options: [
          { text: "Every fragile instrument was carefully packed before the museum move.", incorrect: false },
          { text: "The archivist placed the sixteenth-century map gently onto the table.", incorrect: false },
          { text: "She placed gently the antique porcelain bowl onto the velvet cushion.", incorrect: true, correction: "She placed the antique porcelain bowl gently onto the velvet cushion.", explanation: "Do not insert a manner adverb between a transitive verb and its direct object." },
          { text: "Even under intense questioning, the witness responded calmly and precisely.", incorrect: false },
          { text: "The restoration team worked methodically through each damaged panel.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r2",
        options: [
          { text: "The new acoustics made the chamber music sound extraordinarily clear.", incorrect: false },
          { text: "The tour guide welcomed the visiting scholars warmly at the gate.", incorrect: false },
          { text: "Although the deadline was tight, the report was thoroughly checked.", incorrect: false },
          { text: "The host greeted friendly everyone who arrived for the evening lecture.", incorrect: true, correction: "The host greeted everyone warmly who arrived for the evening lecture.", explanation: "Friendly is an adjective ending in -ly and cannot be used as a manner adverb; use warmly or in a friendly way." },
          { text: "Slowly and deliberately, the watchmaker fitted the tiny gear into place.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r3",
        options: [
          { text: "The committee reviewed carefully every single application before voting.", incorrect: true, correction: "The committee reviewed every single application carefully before voting.", explanation: "Place the manner adverb carefully after the direct object (every single application)." },
          { text: "The negotiations were conducted discreetly behind closed doors.", incorrect: false },
          { text: "Because the ice was thin, the skaters glided cautiously near the bank.", incorrect: false },
          { text: "The violin sounded remarkably rich in the newly panelled hall.", incorrect: false },
          { text: "She articulated her objections clearly without raising her voice.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r4",
        options: [
          { text: "The software processes complex audio files noticeably faster now.", incorrect: false },
          { text: "Having read the contract twice, he signed it confidently.", incorrect: false },
          { text: "The speaker described lively how the coastal village had been rebuilt.", incorrect: true, correction: "The speaker described vividly how the coastal village had been rebuilt.", explanation: "Lively is an adjective ending in -ly, not an adverb; use vividly or in a lively way." },
          { text: "All the laboratory samples were labelled accurately before storage.", incorrect: false },
          { text: "The ferry slipped silently out of the mist-covered harbour.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r5",
        options: [
          { text: "The translator captured the subtle humour of the essay effortlessly.", incorrect: false },
          { text: "When the alarm sounded, the staff evacuated the building calmly.", incorrect: false },
          { text: "He handled careless the rare manuscript during the photography session.", incorrect: true, correction: "He handled the rare manuscript carelessly during the photography session.", explanation: "Use the adverb carelessly, and place it after the direct object (the rare manuscript)." },
          { text: "The stone steps looked dangerously slick after the freezing rain.", incorrect: false },
          { text: "Patiently, the mentor guided the apprentices through the final calibration.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r6",
        options: [
          { text: "The orchestra performed the demanding finale flawlessly.", incorrect: false },
          { text: "The inspector examined closely the weld marks along the steel beam.", incorrect: true, correction: "The inspector examined the weld marks along the steel beam closely.", explanation: "Do not place closely between the verb examined and its direct object." },
          { text: "Even after hours of debate, the panel reached its decision peacefully.", incorrect: false },
          { text: "The freshly brewed espresso smelled wonderfully rich in the quiet café.", incorrect: false },
          { text: "The emergency crew responded swiftly to the fallen power line.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r7",
        options: [
          { text: "The documentary was thoughtfully edited to highlight local voices.", incorrect: false },
          { text: "She measured each chemical reagent precisely to avoid any error.", incorrect: false },
          { text: "The young actor behaved cowardly when he blamed the stage crew for his mistake.", incorrect: true, correction: "The young actor behaved in a cowardly way when he blamed the stage crew for his mistake.", explanation: "Cowardly is an adjective ending in -ly, not an adverb; use in a cowardly way." },
          { text: "The coastal breeze felt refreshingly cool after the humid afternoon.", incorrect: false },
          { text: "He folded the blueprint neatly and slid it into the cardboard tube.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r8",
        options: [
          { text: "The volunteers distributed fairly the food parcels among the shelters.", incorrect: true, correction: "The volunteers distributed the food parcels fairly among the shelters.", explanation: "Place the manner adverb fairly after the direct object (the food parcels)." },
          { text: "The old clock runs astonishingly accurately for a nineteenth-century piece.", incorrect: false },
          { text: "Although the climb was exhausting, they paced themselves sensibly.", incorrect: false },
          { text: "The silk curtains hung gracefully beside the tall arched windows.", incorrect: false },
          { text: "The surgeon explained the recovery steps reassuringly to the family.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r9",
        options: [
          { text: "The auditors checked every quarterly figure systematically.", incorrect: false },
          { text: "Despite the heavy swell, the pilot steered the boat steadily into the cove.", incorrect: false },
          { text: "The soup tasted strangely because someone had used smoked salt.", incorrect: true, correction: "The soup tasted strange because someone had used smoked salt.", explanation: "Tasted is a linking verb describing the soup, so use the adjective strange." },
          { text: "The new filtration unit operates quietly even at peak flow.", incorrect: false },
          { text: "Carefully, the botanist pressed the rare fern between sheets of paper.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-manner-l4-r10",
        options: [
          { text: "The journalist verified every quotation scrupulously before publication.", incorrect: false },
          { text: "The choir's harmony sounded remarkably pure in the stone chapel.", incorrect: false },
          { text: "She arranged artistically the dried flowers in a tall ceramic pitcher.", incorrect: true, correction: "She arranged the dried flowers artistically in a tall ceramic pitcher.", explanation: "Put artistically after the direct object (the dried flowers), not between the verb and object." },
          { text: "The apprentices followed the safety checklist conscientiously.", incorrect: false },
          { text: "Once the fog cleared, the lighthouse beam shone brightly across the bay.", incorrect: false },
        ],
      },
    ],
  },
];
