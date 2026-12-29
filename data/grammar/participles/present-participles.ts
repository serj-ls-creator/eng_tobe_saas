import type { MistakeLevel } from "@/data/grammar/types";

export const presentParticiplesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Form -ing present participles correctly and use them in continuous tenses and before nouns.",
    items: [
      {
        id: "participles-present-participles-l1-r1",
        options: [
          { text: "They are waiting for the morning bus.", incorrect: false },
          { text: "The sleeping baby looks peaceful.", incorrect: false },
          { text: "It was an interesting story about old ships.", incorrect: false },
          { text: "She is writeing a postcard to her cousin.", incorrect: true, correction: "She is writing a postcard to her cousin.", explanation: "Drop the silent final e in write before adding -ing (writing)." },
          { text: "The children are sitting on the grass.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r2",
        options: [
          { text: "The dog is lieing beside the warm fireplace.", incorrect: true, correction: "The dog is lying beside the warm fireplace.", explanation: "Change -ie to y before adding -ing: lie becomes lying." },
          { text: "We are working on a group poster today.", incorrect: false },
          { text: "I heard a barking dog across the street.", incorrect: false },
          { text: "He is making vegetable soup for lunch.", incorrect: false },
          { text: "The falling leaves covered the garden path.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r3",
        options: [
          { text: "The train is stopping at the next village.", incorrect: false },
          { text: "She is wearing a bright blue scarf.", incorrect: false },
          { text: "They are runing along the river trail.", incorrect: true, correction: "They are running along the river trail.", explanation: "Double the final consonant n in run before adding -ing (running)." },
          { text: "The boiling water steamed in the kettle.", incorrect: false },
          { text: "My brother is studying for a maths quiz.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r4",
        options: [
          { text: "He is makeing a wooden shelf for his books.", incorrect: true, correction: "He is making a wooden shelf for his books.", explanation: "Drop the silent e in make before adding -ing (making)." },
          { text: "The shining sun warmed the stone wall.", incorrect: false },
          { text: "We are planning a weekend trip to York.", incorrect: false },
          { text: "She watched the smiling child wave goodbye.", incorrect: false },
          { text: "The baker is slicing fresh rye bread.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r5",
        options: [
          { text: "The tourists are taking photos of the bridge.", incorrect: false },
          { text: "We saw a glowing lantern in the window.", incorrect: false },
          { text: "She is sitting near the classroom window.", incorrect: false },
          { text: "The crying baby needed a warm blanket.", incorrect: false },
          { text: "They are wait outside the museum gate.", incorrect: true, correction: "They are waiting outside the museum gate.", explanation: "Use the -ing present participle (waiting) after are for a continuous action." },
        ],
      },
      {
        id: "participles-present-participles-l1-r6",
        options: [
          { text: "The old plant is dying without enough light.", incorrect: false },
          { text: "He is siting at the corner table alone.", incorrect: true, correction: "He is sitting at the corner table alone.", explanation: "Double the final t in sit before adding -ing (sitting)." },
          { text: "We listened to the singing birds at dawn.", incorrect: false },
          { text: "She is reading a novel about mountain climbing.", incorrect: false },
          { text: "The flowing river looked clear after the rain.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r7",
        options: [
          { text: "The bus is stoping in front of the bakery.", incorrect: true, correction: "The bus is stopping in front of the bakery.", explanation: "Double the final p in stop before adding -ing (stopping)." },
          { text: "They are having breakfast on the balcony.", incorrect: false },
          { text: "She bought a pair of running shoes.", incorrect: false },
          { text: "He is painting the garden gate green.", incorrect: false },
          { text: "The burning candle lit the dark room.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r8",
        options: [
          { text: "We are swimming in the warm lake today.", incorrect: false },
          { text: "The smiling guide welcomed everyone aboard.", incorrect: false },
          { text: "She is tieing her shoelaces before the walk.", incorrect: true, correction: "She is tying her shoelaces before the walk.", explanation: "Change -ie to y before adding -ing: tie becomes tying." },
          { text: "He is carrying two heavy bags upstairs.", incorrect: false },
          { text: "The ringing bell told us class was starting.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r9",
        options: [
          { text: "My cousin is living in Bristol this year.", incorrect: false },
          { text: "He is driveing slowly because of the fog.", incorrect: true, correction: "He is driving slowly because of the fog.", explanation: "Drop the silent e in drive before adding -ing (driving)." },
          { text: "The laughing children ran across the lawn.", incorrect: false },
          { text: "We are eating warm soup for dinner.", incorrect: false },
          { text: "A passing cyclist waved to his friend.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l1-r10",
        options: [
          { text: "She is coming home by train tonight.", incorrect: false },
          { text: "The growing trees provide shade in summer.", incorrect: false },
          { text: "He is puting the clean plates on the shelf.", incorrect: true, correction: "He is putting the clean plates on the shelf.", explanation: "Double the final t in put before adding -ing (putting)." },
          { text: "They are listening to a radio programme.", incorrect: false },
          { text: "The rising moon looked bright over the sea.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use -ing participles after nouns to describe an active action, and distinguish -ing from -ed forms.",
    items: [
      {
        id: "participles-present-participles-l2-r1",
        options: [
          { text: "The man carrying a brown suitcase is my uncle.", incorrect: false },
          { text: "The suitcase carried by my uncle is very heavy.", incorrect: false },
          { text: "Anyone wishing to join the tour should sign here.", incorrect: false },
          { text: "The woman stand at the door is our new teacher.", incorrect: true, correction: "The woman standing at the door is our new teacher.", explanation: "Use the present participle standing to describe what the woman is doing." },
          { text: "She is interested in learning how to sail.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r2",
        options: [
          { text: "The students sitting in the front row asked several questions.", incorrect: false },
          { text: "He is very interesting in ancient Roman coins.", incorrect: true, correction: "He is very interested in ancient Roman coins.", explanation: "Use interested (-ed) for his feeling; interesting (-ing) describes what causes interest." },
          { text: "The train arriving on platform three goes to York.", incorrect: false },
          { text: "We watched the children playing beside the fountain.", incorrect: false },
          { text: "The path leading to the lighthouse is quite steep.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r3",
        options: [
          { text: "The boy wearing a yellow raincoat lives next door.", incorrect: false },
          { text: "I heard someone knocking softly on the kitchen window.", incorrect: false },
          { text: "The bus goes to the airport leaves every twenty minutes.", incorrect: true, correction: "The bus going to the airport leaves every twenty minutes.", explanation: "Use the present participle going to describe the bus instead of a second finite verb." },
          { text: "The exhibition was fascinating for both adults and children.", incorrect: false },
          { text: "A bridge connecting the two islands was built in 1985.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r4",
        options: [
          { text: "The man carried a blue umbrella is waiting for his sister.", incorrect: true, correction: "The man carrying a blue umbrella is waiting for his sister.", explanation: "Use the active -ing participle carrying because the man is holding the umbrella." },
          { text: "We saw a flock of geese flying toward the marsh.", incorrect: false },
          { text: "The noise coming from the workshop sounded like a saw.", incorrect: false },
          { text: "The passengers waiting for the ferry drank hot tea.", incorrect: false },
          { text: "That documentary about deep-sea fish was surprising.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r5",
        options: [
          { text: "The girl holding the red violin is my cousin.", incorrect: false },
          { text: "We smelled bread baking in the corner bakery.", incorrect: false },
          { text: "The road winding through the valley offers lovely views.", incorrect: false },
          { text: "The tourists were exciting about visiting the castle.", incorrect: true, correction: "The tourists were excited about visiting the castle.", explanation: "Use excited (-ed) to describe how the tourists felt." },
          { text: "Do you know the musician playing the cello?", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r6",
        options: [
          { text: "The letter lying on the desk came from Lisbon.", incorrect: false },
          { text: "The hikers walked up the trail seemed tired but cheerful.", incorrect: true, correction: "The hikers walking up the trail seemed tired but cheerful.", explanation: "Use the present participle walking to describe the hikers." },
          { text: "She noticed a silver coin shining in the sand.", incorrect: false },
          { text: "The bus driver waiting at the stop checked his watch.", incorrect: false },
          { text: "That long climb up the hill was really tiring.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r7",
        options: [
          { text: "The cat slept on the warm rug did not hear us enter.", incorrect: true, correction: "The cat sleeping on the warm rug did not hear us enter.", explanation: "Use the present participle sleeping to describe the cat." },
          { text: "Visitors hoping to see the frescoes should book online.", incorrect: false },
          { text: "We felt a cool breeze blowing across the harbour.", incorrect: false },
          { text: "The instructions on the form were quite confusing.", incorrect: false },
          { text: "The painter standing on the ladder waved to his helper.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r8",
        options: [
          { text: "The river flowing past our village is very deep.", incorrect: false },
          { text: "I saw my neighbour watering his tomatoes early this morning.", incorrect: false },
          { text: "The students sat in the back row could not read the board.", incorrect: true, correction: "The students sitting in the back row could not read the board.", explanation: "Use the active present participle sitting to describe where the students were." },
          { text: "The boat tied to the wooden post belongs to my uncle.", incorrect: false },
          { text: "He felt bored during the two-hour safety video.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r9",
        options: [
          { text: "The chef tasting the soup added a pinch of salt.", incorrect: false },
          { text: "The ferry leaves at six was delayed by thick fog.", incorrect: true, correction: "The ferry leaving at six was delayed by thick fog.", explanation: "Use the present participle leaving to identify which ferry was delayed." },
          { text: "We heard rain tapping steadily against the roof.", incorrect: false },
          { text: "The sign hanging above the door was painted by hand.", incorrect: false },
          { text: "She was amazed by the size of the stone bridge.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l2-r10",
        options: [
          { text: "The dog running along the beach belongs to our host.", incorrect: false },
          { text: "Anyone bringing a bicycle can park it in the courtyard.", incorrect: false },
          { text: "The workers repaired the roof finished before sunset.", incorrect: true, correction: "The workers repairing the roof finished before sunset.", explanation: "Use the present participle repairing to describe the workers." },
          { text: "She watched the boats sailing slowly out of the bay.", incorrect: false },
          { text: "The children were amused by the puppet show.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use present participle clauses at the start or end of a sentence with matching subjects.",
    items: [
      {
        id: "participles-present-participles-l3-r1",
        options: [
          { text: "Walking home from the library, I called my sister.", incorrect: false },
          { text: "Opening the wooden window, she noticed the fresh snow.", incorrect: false },
          { text: "Feeling tired after the climb, we rested beside the stream.", incorrect: false },
          { text: "Walking along the beach, the old lighthouse came into view.", incorrect: true, correction: "Walking along the beach, we saw the old lighthouse come into view.", explanation: "The understood subject of Walking must match the subject of the main clause (we, not the lighthouse)." },
          { text: "He sat by the fire, reading an old travel journal.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r2",
        options: [
          { text: "Knowing that the ferry leaves early, we set two alarms.", incorrect: false },
          { text: "Driving through the forest, a deer crossed the road ahead of us.", incorrect: true, correction: "Driving through the forest, we saw a deer cross the road ahead of us.", explanation: "A deer was not driving; make the person driving the subject of the main clause." },
          { text: "Hoping to catch the express train, Mia hurried to platform two.", incorrect: false },
          { text: "They walked through the quiet square, talking about the concert.", incorrect: false },
          { text: "Realising his mistake, he apologised immediately to the client.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r3",
        options: [
          { text: "Waiting for the kettle to boil, I glanced at the morning paper.", incorrect: false },
          { text: "Looking through the telescope, the rings of Saturn looked remarkably sharp.", incorrect: true, correction: "Looking through the telescope, we saw the rings of Saturn clearly.", explanation: "The rings of Saturn cannot look through a telescope; match the main subject to the person looking." },
          { text: "Smiling warmly, the host invited every guest into the studio.", incorrect: false },
          { text: "She stood at the harbour wall, watching the fishing boats return.", incorrect: false },
          { text: "Being a careful editor, Tom checks every date twice.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r4",
        options: [
          { text: "Opening the cardboard parcel, the glass vase slipped out.", incorrect: true, correction: "Opening the cardboard parcel, she accidentally let the glass vase slip out.", explanation: "The glass vase did not open the parcel; use a matching subject in the main clause." },
          { text: "Leaving the hotel at dawn, we had the coastal path to ourselves.", incorrect: false },
          { text: "Wanting a quieter table, they moved to the back garden.", incorrect: false },
          { text: "He spent the afternoon in the workshop, repairing an antique clock.", incorrect: false },
          { text: "Hearing the thunder, the campers quickly packed their chairs.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r5",
        options: [
          { text: "Checking the map twice, the hikers chose the safer valley trail.", incorrect: false },
          { text: "Standing on the top step, she could see the whole bay.", incorrect: false },
          { text: "Carrying two heavy trays, the kitchen door was hard to open.", incorrect: true, correction: "Carrying two heavy trays, the waiter found the kitchen door hard to open.", explanation: "The kitchen door was not carrying trays; make the waiter the subject of the main clause." },
          { text: "Knowing nobody at the conference, he introduced himself to the speaker.", incorrect: false },
          { text: "The children ran out of the school gate, laughing and shouting.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r6",
        options: [
          { text: "Turned the corner, we suddenly saw the stone abbey.", incorrect: true, correction: "Turning the corner, we suddenly saw the stone abbey.", explanation: "Use the active present participle Turning because we did the action." },
          { text: "Expecting rain later, she packed a folding umbrella.", incorrect: false },
          { text: "He leaned against the railing, listening to the waves below.", incorrect: false },
          { text: "Arriving at the station early, we bought coffee before boarding.", incorrect: false },
          { text: "Living near the coast, they often walk by the sea after dinner.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r7",
        options: [
          { text: "Cycling down the steep hill, my bicycle bell fell off.", incorrect: true, correction: "Cycling down the steep hill, I lost my bicycle bell.", explanation: "My bicycle bell was not cycling; match the main subject (I) to the participle clause." },
          { text: "Holding her breath, the diver slipped quietly into the clear water.", incorrect: false },
          { text: "Wishing to avoid the rush hour, we took the seven o'clock ferry.", incorrect: false },
          { text: "She sat on the bench, sketching the outline of the bridge.", incorrect: false },
          { text: "Finding the main gate locked, the visitors walked around to the side.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r8",
        options: [
          { text: "Working together, the volunteers cleared the trail before noon.", incorrect: false },
          { text: "Speaking calmly, the guide reassured everyone during the power cut.", incorrect: false },
          { text: "Entering the dark attic, a sudden rustle startled me.", incorrect: true, correction: "Entering the dark attic, I was startled by a sudden rustle.", explanation: "A sudden rustle did not enter the attic; make I the subject of the main clause." },
          { text: "He wrote the address down carefully, checking every letter twice.", incorrect: false },
          { text: "Seeing that the bus was full, we decided to walk.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r9",
        options: [
          { text: "Fearing a storm, the fishermen pulled their boats higher up the beach.", incorrect: false },
          { text: "Reading the handwritten note, a smile appeared on her face.", incorrect: true, correction: "Reading the handwritten note, she began to smile.", explanation: "A smile was not reading the note; make she the subject of the main clause." },
          { text: "Taking a deep breath, he stepped onto the stage.", incorrect: false },
          { text: "We sat on the balcony, watching the lights come on across town.", incorrect: false },
          { text: "Being slightly late, they took seats near the back row.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l3-r10",
        options: [
          { text: "Studying the timetable closely, she spotted a direct connection.", incorrect: false },
          { text: "Running to catch the tram, my umbrella dropped onto the pavement.", incorrect: true, correction: "Running to catch the tram, I dropped my umbrella onto the pavement.", explanation: "My umbrella was not running; make I the subject of the main clause." },
          { text: "Thinking it might snow overnight, we covered the young plants.", incorrect: false },
          { text: "The choir stood in three rows, waiting for the conductor's signal.", incorrect: false },
          { text: "Passing the old bakery, he smelled warm cinnamon rolls.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle dangling participles, negative participle placement, and active-vs-passive participle errors.",
    items: [
      {
        id: "participles-present-participles-l4-r1",
        options: [
          { text: "Not knowing what to expect, the apprentices arrived ten minutes early.", incorrect: false },
          { text: "There is someone waiting outside the laboratory with a parcel.", incorrect: false },
          { text: "The letters written in 1890 are stored in a climate-controlled vault.", incorrect: false },
          { text: "Knowing not how to operate the press, the intern asked the supervisor for help.", incorrect: true, correction: "Not knowing how to operate the press, the intern asked the supervisor for help.", explanation: "In a negative present participle clause, put Not before the -ing participle (Not knowing)." },
          { text: "Looking out from the stone balcony, we saw the entire bay bathed in gold.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r2",
        options: [
          { text: "Not wishing to disturb the rehearsal, she slipped quietly into the back row.", incorrect: false },
          { text: "Climbing the narrow spiral staircase, the tower walls felt damp and cool.", incorrect: true, correction: "Climbing the narrow spiral staircase, we noticed that the tower walls felt damp and cool.", explanation: "The tower walls were not climbing the staircase; match the main subject to the person climbing." },
          { text: "Anyone submitting an application after Friday must include a late-entry note.", incorrect: false },
          { text: "The bridge linking the two peninsulas carries both rail and road traffic.", incorrect: false },
          { text: "Having no spare battery with him, he conserved power by dimming the screen.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r3",
        options: [
          { text: "There were three cyclists waited by the ferry ramp in the rain.", incorrect: true, correction: "There were three cyclists waiting by the ferry ramp in the rain.", explanation: "After There were + noun, use the active present participle waiting for an ongoing action." },
          { text: "Not having a local map, the travellers stopped at the harbour kiosk.", incorrect: false },
          { text: "The data collected during the winter survey revealed an unexpected trend.", incorrect: false },
          { text: "Approaching the mountain pass, the driver shifted into a lower gear.", incorrect: false },
          { text: "She stood beside the easel, adjusting the angle of the northern light.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r4",
        options: [
          { text: "The manuscript containing the earliest sketches was donated by a collector.", incorrect: false },
          { text: "Not wanting to miss the tide, the crew cast off shortly before five.", incorrect: false },
          { text: "The poems writing by her grandfather were bound in dark green linen.", incorrect: true, correction: "The poems written by her grandfather were bound in dark green linen.", explanation: "Use the passive past participle written because the poems were written by someone." },
          { text: "Sensing that the audience was growing restless, the speaker skipped the long table.", incorrect: false },
          { text: "There is a narrow footpath winding behind the ruined abbey.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r5",
        options: [
          { text: "Weighing all the evidence carefully, the committee reached a unanimous verdict.", incorrect: false },
          { text: "Wanting not to delay the departure, he carried his own trunk aboard.", incorrect: true, correction: "Not wanting to delay the departure, he carried his own trunk aboard.", explanation: "Place Not before the present participle (Not wanting), not after it." },
          { text: "The apprentices working on the south facade wore safety harnesses.", incorrect: false },
          { text: "Judging from the dark clouds on the horizon, we should head back soon.", incorrect: false },
          { text: "She watched the mist lifting slowly off the terraced vineyards.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r6",
        options: [
          { text: "Strictly speaking, that coastal plant is a shrub rather than a tree.", incorrect: false },
          { text: "Reviewing the quarterly figures, several discrepancies became immediately apparent.", incorrect: true, correction: "Reviewing the quarterly figures, the auditors noticed several discrepancies immediately.", explanation: "Several discrepancies were not reviewing the figures; provide the matching human subject." },
          { text: "The delegates arriving from Geneva were greeted at the main concourse.", incorrect: false },
          { text: "Not being familiar with the software, I followed the illustrated guide step by step.", incorrect: false },
          { text: "There were dozens of lanterns floating gently down the canal.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r7",
        options: [
          { text: "Considering how little time remained, the team produced a remarkably thorough draft.", incorrect: false },
          { text: "The wooden crates storing in the damp cellar began to warp.", incorrect: true, correction: "The wooden crates stored in the damp cellar began to warp.", explanation: "Use the passive past participle stored because the crates were stored by someone." },
          { text: "Turning down the side alley, we found the hidden courtyard exactly as described.", incorrect: false },
          { text: "She listened intently, nodding whenever the soloist shifted key.", incorrect: false },
          { text: "Not expecting such heavy snow in October, few drivers had fitted winter tyres.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r8",
        options: [
          { text: "Broadly speaking, the northern route is more scenic but less direct.", incorrect: false },
          { text: "The technician testing the backup generator noticed a faint vibration.", incorrect: false },
          { text: "Walking across the newly waxed floor, my boots left faint marks.", incorrect: true, correction: "Walking across the newly waxed floor, I left faint boot marks.", explanation: "My boots were not walking by themselves; make I the subject of the main clause." },
          { text: "There is an express coach departing for the ferry port every half hour.", incorrect: false },
          { text: "Realising that the archive would close soon, she photographed the remaining pages.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r9",
        options: [
          { text: "Lacking the necessary permits, the film crew postponed the harbour shoot.", incorrect: false },
          { text: "The regulations governing coastal fishing were updated last spring.", incorrect: false },
          { text: "Knowing not whether the pass was open, we checked with the ranger station.", incorrect: true, correction: "Not knowing whether the pass was open, we checked with the ranger station.", explanation: "Place Not before the present participle: Not knowing." },
          { text: "I heard the clock tower chiming twelve across the quiet square.", incorrect: false },
          { text: "Generally speaking, acoustic instruments respond noticeably to humidity.", incorrect: false },
        ],
      },
      {
        id: "participles-present-participles-l4-r10",
        options: [
          { text: "The volunteers sorting the donated books worked until dusk.", incorrect: false },
          { text: "Taking everything into account, the revised timetable is far more practical.", incorrect: false },
          { text: "Searching through the basement archive, an unsigned portrait was discovered.", incorrect: true, correction: "Searching through the basement archive, the curator discovered an unsigned portrait.", explanation: "An unsigned portrait was not searching; make the curator the subject of the main clause." },
          { text: "Not seeing any familiar faces in the lobby, he checked his invitation again.", incorrect: false },
          { text: "The ferry crossing the narrow strait operates even in moderate swell.", incorrect: false },
        ],
      },
    ],
  },
];
