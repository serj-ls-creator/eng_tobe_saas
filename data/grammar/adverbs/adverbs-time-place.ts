import type { MistakeLevel } from "@/data/grammar/types";

export const adverbsTimePlaceLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Put place adverbs after the verb or object, and put place before time.",
    items: [
      {
        id: "adverbs-adverbs-time-place-l1-r1",
        options: [
          { text: "I saw Daniel at the bookshop yesterday.", incorrect: false },
          { text: "Please put your heavy bag here.", incorrect: false },
          { text: "The children are playing outside in the garden.", incorrect: false },
          { text: "We went yesterday to the city park.", incorrect: true, correction: "We went to the city park yesterday.", explanation: "Place usually comes before time at the end of a sentence." },
          { text: "Tomorrow, the museum opens at nine.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r2",
        options: [
          { text: "She put there the blue umbrella.", incorrect: true, correction: "She put the blue umbrella there.", explanation: "Do not put a place adverb between a verb and its object; put it after the object." },
          { text: "We are leaving for the coast soon.", incorrect: false },
          { text: "He met his cousin at the station last night.", incorrect: false },
          { text: "My desk is upstairs near the window.", incorrect: false },
          { text: "They will stay in Rome next week.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r3",
        options: [
          { text: "The students waited outside before class.", incorrect: false },
          { text: "Yesterday, we had lunch at a small café.", incorrect: false },
          { text: "He left at the office his keys.", incorrect: true, correction: "He left his keys at the office.", explanation: "Keep the direct object (his keys) right after the verb left, before the place phrase." },
          { text: "I will call you later this evening.", incorrect: false },
          { text: "She lives nearby with her parents.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r4",
        options: [
          { text: "They arrived last week in Paris.", incorrect: true, correction: "They arrived in Paris last week.", explanation: "Put the place phrase (in Paris) before the time expression (last week)." },
          { text: "Please leave your wet boots outside.", incorrect: false },
          { text: "We watched a film at home on Friday.", incorrect: false },
          { text: "The concert starts soon in the main hall.", incorrect: false },
          { text: "She found her notebook under the sofa.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r5",
        options: [
          { text: "I am going to the library today.", incorrect: false },
          { text: "He carried the boxes downstairs carefully.", incorrect: false },
          { text: "We stayed at a quiet hotel last summer.", incorrect: false },
          { text: "The ferry arrives at the harbour at six.", incorrect: false },
          { text: "She bought yesterday a new winter coat.", incorrect: true, correction: "She bought a new winter coat yesterday.", explanation: "Put the time adverb yesterday after the object, not between the verb and object." },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r6",
        options: [
          { text: "The dog is sleeping upstairs on the rug.", incorrect: false },
          { text: "We will meet tomorrow at the train station.", incorrect: true, correction: "We will meet at the train station tomorrow.", explanation: "The usual order at the end of a sentence is place before time." },
          { text: "Please bring the chairs here.", incorrect: false },
          { text: "I finished my homework early today.", incorrect: false },
          { text: "They walked through the old town this morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r7",
        options: [
          { text: "He placed outside the muddy bicycle.", incorrect: true, correction: "He placed the muddy bicycle outside.", explanation: "Put the place adverb outside after the object (the muddy bicycle)." },
          { text: "We visited our aunt in York last month.", incorrect: false },
          { text: "The train leaves soon from platform three.", incorrect: false },
          { text: "She is waiting downstairs by the front door.", incorrect: false },
          { text: "Next Monday, the bakery will open at seven.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r8",
        options: [
          { text: "I saw my old teacher downtown yesterday.", incorrect: false },
          { text: "They played tennis at the sports club on Sunday.", incorrect: false },
          { text: "We put the fresh flowers on the table.", incorrect: false },
          { text: "She studied on Saturday at the library.", incorrect: true, correction: "She studied at the library on Saturday.", explanation: "Put place (at the library) before time (on Saturday)." },
          { text: "He will return from Madrid tomorrow.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r9",
        options: [
          { text: "The children ran outside after breakfast.", incorrect: false },
          { text: "She hung upstairs her wet jacket.", incorrect: true, correction: "She hung her wet jacket upstairs.", explanation: "Keep the object (her wet jacket) before the place adverb upstairs." },
          { text: "We stayed indoors during the heavy storm.", incorrect: false },
          { text: "He lived in Bristol two years ago.", incorrect: false },
          { text: "Tomorrow morning, I have an early appointment.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l1-r10",
        options: [
          { text: "Please wait here until the guide arrives.", incorrect: false },
          { text: "They had dinner at an Italian restaurant last night.", incorrect: false },
          { text: "The parcel will arrive later this week.", incorrect: false },
          { text: "We worked last night in the studio.", incorrect: true, correction: "We worked in the studio last night.", explanation: "Put the place phrase (in the studio) before the time phrase (last night)." },
          { text: "She walked into the garden after lunch.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use already, yet, and still in the right position, and avoid extra prepositions with home, here, and there.",
    items: [
      {
        id: "adverbs-adverbs-time-place-l2-r1",
        options: [
          { text: "I have already finished the grammar exercise.", incorrect: false },
          { text: "They are still waiting for the delayed bus.", incorrect: false },
          { text: "She still lives in the house near the river.", incorrect: false },
          { text: "Have you yet finished packing your suitcase?", incorrect: true, correction: "Have you finished packing your suitcase yet?", explanation: "Yet normally goes at the end of questions and negative sentences." },
          { text: "We went home straight after the concert.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r2",
        options: [
          { text: "Has the morning post arrived yet?", incorrect: false },
          { text: "He went to home early because he felt tired.", incorrect: true, correction: "He went home early because he felt tired.", explanation: "Do not use to before home after verbs of movement like go." },
          { text: "My cousin has already booked the train tickets.", incorrect: false },
          { text: "We visited a nearby village on Saturday afternoon.", incorrect: false },
          { text: "Is your sister still working at the bookshop?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r3",
        options: [
          { text: "The shop has not opened yet.", incorrect: false },
          { text: "She is already ready for the speaking test.", incorrect: false },
          { text: "They still are looking for a quiet flat.", incorrect: true, correction: "They are still looking for a quiet flat.", explanation: "Put still after the verb be (are), not before it." },
          { text: "Please come here and look at this map.", incorrect: false },
          { text: "He went abroad for a summer language course.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r4",
        options: [
          { text: "Come to here so you can see the harbour lights.", incorrect: true, correction: "Come here so you can see the harbour lights.", explanation: "Do not use to before here." },
          { text: "I have already read the first three chapters.", incorrect: false },
          { text: "Are the children still playing in the yard?", incorrect: false },
          { text: "We have not heard from the courier yet.", incorrect: false },
          { text: "She walked upstairs to fetch her glasses.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r5",
        options: [
          { text: "The kettle is still warm from earlier.", incorrect: false },
          { text: "We have already watered the balcony plants.", incorrect: false },
          { text: "He has not replied to my email yet.", incorrect: false },
          { text: "She lives still in the apartment above the bakery.", incorrect: true, correction: "She still lives in the apartment above the bakery.", explanation: "Put still before a main verb like lives." },
          { text: "They drove there in less than forty minutes.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r6",
        options: [
          { text: "Have you bought the ferry tickets yet?", incorrect: false },
          { text: "My parents are already at the airport.", incorrect: false },
          { text: "He went to upstairs to check the attic window.", incorrect: true, correction: "He went upstairs to check the attic window.", explanation: "Do not use to before place adverbs like upstairs." },
          { text: "The library still has copies of that rare atlas.", incorrect: false },
          { text: "We stayed at a nearby guesthouse for two nights.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r7",
        options: [
          { text: "I haven't yet seen the new exhibition at the gallery.", incorrect: true, correction: "I haven't seen the new exhibition at the gallery yet.", explanation: "Put yet at the end of a negative sentence." },
          { text: "She already knows how to read musical notes.", incorrect: false },
          { text: "Are you still feeling cold near the door?", incorrect: false },
          { text: "Let's go outside before the sun sets.", incorrect: false },
          { text: "He arrived home just before midnight.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r8",
        options: [
          { text: "The soup is already hot enough to serve.", incorrect: false },
          { text: "We haven't decided where to eat dinner yet.", incorrect: false },
          { text: "She travelled to abroad for the first time last year.", incorrect: true, correction: "She travelled abroad for the first time last year.", explanation: "Do not use to before abroad." },
          { text: "Do you still have my spare umbrella?", incorrect: false },
          { text: "They walked downstairs quietly so nobody woke up.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r9",
        options: [
          { text: "He is still waiting for his luggage at belt two.", incorrect: false },
          { text: "We went to there by tram on Sunday morning.", incorrect: true, correction: "We went there by tram on Sunday morning.", explanation: "Do not use to before there." },
          { text: "Has the rain stopped yet?", incorrect: false },
          { text: "I have already sent the updated timetable.", incorrect: false },
          { text: "She works in a nearby studio every afternoon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l2-r10",
        options: [
          { text: "They are already halfway up the mountain trail.", incorrect: false },
          { text: "My brother still plays chess every weekend.", incorrect: false },
          { text: "The package has not arrived yet.", incorrect: false },
          { text: "He came to home late after the evening shift.", incorrect: true, correction: "He came home late after the evening shift.", explanation: "Do not use to before home with verbs like come or go." },
          { text: "Please wait outside until I lock the office.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use manner + place + time order and accurate time/place phrases in longer sentences.",
    items: [
      {
        id: "adverbs-adverbs-time-place-l3-r1",
        options: [
          { text: "She walked slowly to the station this morning.", incorrect: false },
          { text: "We arrived safely at the mountain hut before dusk.", incorrect: false },
          { text: "He moved to Bristol two years ago to study engineering.", incorrect: false },
          { text: "They drove this morning carefully to the airport.", incorrect: true, correction: "They drove carefully to the airport this morning.", explanation: "Use the natural order: manner (carefully) + place (to the airport) + time (this morning)." },
          { text: "Although the café was busy, we found a quiet table upstairs.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r2",
        options: [
          { text: "The choir sang beautifully in the stone chapel last night.", incorrect: false },
          { text: "I haven't received the signed contract yet.", incorrect: false },
          { text: "She carried yesterday the fragile vase carefully into the hall.", incorrect: true, correction: "She carried the fragile vase carefully into the hall yesterday.", explanation: "Keep the object after the verb, followed by manner, place, and then time." },
          { text: "My cousin has been living in Dublin since September.", incorrect: false },
          { text: "Next Tuesday, the workshop will take place in room four.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r3",
        options: [
          { text: "He spoke calmly to the passengers on the platform this morning.", incorrect: false },
          { text: "We met at a small bakery in the old quarter yesterday.", incorrect: false },
          { text: "I haven't finished reading the long report already.", incorrect: true, correction: "I haven't finished reading the long report yet.", explanation: "Use yet, not already, at the end of a negative sentence." },
          { text: "The ferry sailed smoothly across the bay at sunrise.", incorrect: false },
          { text: "Because it was raining, the children stayed indoors all afternoon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r4",
        options: [
          { text: "She put carefully the glass bottle there before leaving.", incorrect: true, correction: "She put the glass bottle there carefully before leaving.", explanation: "Keep the object (the glass bottle) right after the verb put." },
          { text: "The express train arrived punctually at platform two at eight.", incorrect: false },
          { text: "They lived in a coastal village for five years before moving.", incorrect: false },
          { text: "Have you already packed everything for tomorrow's flight?", incorrect: false },
          { text: "The visitors walked quietly through the gallery after noon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r5",
        options: [
          { text: "We waited patiently outside the theatre for twenty minutes.", incorrect: false },
          { text: "She left her umbrella on the train yesterday afternoon.", incorrect: false },
          { text: "He arrived at the hotel two hours ago and went straight upstairs.", incorrect: false },
          { text: "The students sat in the library quietly all morning.", incorrect: false },
          { text: "We travelled last summer comfortably by train across northern Italy.", incorrect: true, correction: "We travelled comfortably across northern Italy by train last summer.", explanation: "Place time expressions like last summer at the end (or beginning), after manner and place." },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r6",
        options: [
          { text: "The mechanic worked quickly in the garage until six o'clock.", incorrect: false },
          { text: "Has the regional bus already left the central square?", incorrect: false },
          { text: "They met ago three years at a language course in Cork.", incorrect: true, correction: "They met three years ago at a language course in Cork.", explanation: "Put ago after the time period (three years ago), not before it." },
          { text: "She is still looking for the handwritten notes she left here.", incorrect: false },
          { text: "Because the bridge was closed, we drove around the lake this morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r7",
        options: [
          { text: "He ran fast down the narrow lane before the gate closed.", incorrect: false },
          { text: "We went on last Friday to the maritime museum.", incorrect: true, correction: "We went to the maritime museum last Friday.", explanation: "Do not use on before last Friday, and place the location before the time." },
          { text: "She has been waiting downstairs for nearly half an hour.", incorrect: false },
          { text: "The parcel arrived safely at our office earlier today.", incorrect: false },
          { text: "Although the hall was crowded, we found two empty seats near the back.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r8",
        options: [
          { text: "The birds sang loudly in the courtyard at dawn.", incorrect: false },
          { text: "They have not announced the winner of the contest yet.", incorrect: false },
          { text: "She walked into the studio this morning cheerfully.", incorrect: true, correction: "She walked cheerfully into the studio this morning.", explanation: "Follow manner (cheerfully) + place (into the studio) + time (this morning)." },
          { text: "I saw that same documentary on television a few weeks ago.", incorrect: false },
          { text: "He still keeps his childhood sketchbook in the top drawer.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r9",
        options: [
          { text: "We stayed at a small inn beside the harbour over the weekend.", incorrect: false },
          { text: "She finished her presentation early and walked home calmly.", incorrect: false },
          { text: "The volunteers worked tirelessly at the shelter on Saturday.", incorrect: false },
          { text: "He is flying on tomorrow to Edinburgh for a conference.", incorrect: true, correction: "He is flying to Edinburgh tomorrow for a conference.", explanation: "Do not use on before tomorrow, and place the destination before tomorrow." },
          { text: "They already have enough chairs in the meeting room.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l3-r10",
        options: [
          { text: "The children played happily on the beach until sunset.", incorrect: false },
          { text: "I have already spoken to the manager about the broken lock.", incorrect: false },
          { text: "She placed gently the warm loaf on the wooden board this morning.", incorrect: true, correction: "She placed the warm loaf gently on the wooden board this morning.", explanation: "Keep the direct object (the warm loaf) after placed, before manner, place, and time." },
          { text: "We will meet at the corner café at ten o'clock on Monday.", incorrect: false },
          { text: "Even after midnight, people were still walking along the promenade.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle time/place adverb errors, fronted inversion, and negative position in complex clauses.",
    items: [
      {
        id: "adverbs-adverbs-time-place-l4-r1",
        options: [
          { text: "On the rocky hill stood an ancient stone lighthouse.", incorrect: false },
          { text: "He still hasn't replied to the invitation we sent last week.", incorrect: false },
          { text: "Here comes it at last, right on schedule.", incorrect: true, correction: "Here it comes at last, right on schedule.", explanation: "When the subject is a pronoun (it), do not invert verb and subject after Here or There." },
          { text: "She no longer works at the downtown branch after moving north.", incorrect: false },
          { text: "The delegates arrived punctually at the conference hall at nine.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r2",
        options: [
          { text: "At the end of the narrow lane lay a quiet walled garden.", incorrect: false },
          { text: "They haven't still received confirmation from the shipping company.", incorrect: true, correction: "They still haven't received confirmation from the shipping company.", explanation: "In a negative sentence, still comes before the negative auxiliary (still haven't)." },
          { text: "There goes the last ferry to the island.", incorrect: false },
          { text: "We do not accept handwritten applications at the front desk any longer.", incorrect: false },
          { text: "The manuscript had been stored safely in the archive for decades.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r3",
        options: [
          { text: "She no longer doesn't commute by car since the tram line opened.", incorrect: true, correction: "She no longer commutes by car since the tram line opened.", explanation: "No longer is already negative in meaning, so do not add doesn't." },
          { text: "Down the steep slope rolled two loose boulders after the thaw.", incorrect: false },
          { text: "Although we checked twice, the missing ledger still wasn't in the safe.", incorrect: false },
          { text: "The orchestra performed brilliantly at the festival hall last night.", incorrect: false },
          { text: "There they stood in silence, watching the mist lift over the valley.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r4",
        options: [
          { text: "Round the corner came the brass band in bright uniforms.", incorrect: false },
          { text: "He is not living in this neighbourhood any more.", incorrect: false },
          { text: "The parcel still hasn't been delivered to the studio.", incorrect: false },
          { text: "There goes he now, hurrying toward the departure gate.", incorrect: true, correction: "There he goes now, hurrying toward the departure gate.", explanation: "With a pronoun subject (he), keep normal subject-verb order after There: There he goes." },
          { text: "Only after midnight did the wind finally drop along the coast.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r5",
        options: [
          { text: "Inside the oak chest were three bundles of nineteenth-century letters.", incorrect: false },
          { text: "She is no longer responsible for scheduling the evening shifts.", incorrect: false },
          { text: "The committee isn't still ready to publish the final figures.", incorrect: true, correction: "The committee still isn't ready to publish the final figures.", explanation: "Place still before the negative verb isn't: still isn't ready." },
          { text: "We had arrived at the mountain pass two hours before sunset.", incorrect: false },
          { text: "From the balcony, we watched the fishing boats return smoothly at dusk.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r6",
        options: [
          { text: "Ahead of us stretched a mile of empty white sand.", incorrect: false },
          { text: "He hasn't spoken to his former colleague since they met in Zurich.", incorrect: false },
          { text: "We attended on next Thursday a seminar at the central library.", incorrect: true, correction: "We are attending a seminar at the central library next Thursday.", explanation: "Do not use on before next Thursday, and place the time expression after the object and place." },
          { text: "Even after the renovation, the bell tower still stands at the centre of the square.", incorrect: false },
          { text: "Here they are, right beside the main entrance.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r7",
        options: [
          { text: "He doesn't work no longer at the maritime museum.", incorrect: true, correction: "He no longer works at the maritime museum.", explanation: "Do not combine doesn't with no longer; use no longer with a positive verb or any longer with a negative." },
          { text: "Beside the fountain sat an elderly artist sketching the facade.", incorrect: false },
          { text: "The technician still couldn't locate the fault in the wiring.", incorrect: false },
          { text: "They sailed calmly into the sheltered cove shortly before noon.", incorrect: false },
          { text: "By the time we reached the ridge, the fog had already cleared.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r8",
        options: [
          { text: "Under the stone arch hung an antique iron lantern.", incorrect: false },
          { text: "She hasn't finished translating the appendix yet, though the main text is ready.", incorrect: false },
          { text: "Here comes she with the spare keys for the studio.", incorrect: true, correction: "Here she comes with the spare keys for the studio.", explanation: "When the subject is a pronoun (she), put it before the verb after Here: Here she comes." },
          { text: "We no longer keep paper records in the basement.", incorrect: false },
          { text: "The delegates met quietly in the side room after the vote.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r9",
        options: [
          { text: "Out of the mist emerged the silhouette of the stone bridge.", incorrect: false },
          { text: "They still haven't decided whether to renew the lease next autumn.", incorrect: false },
          { text: "She worked diligently in the archive until late last evening.", incorrect: false },
          { text: "I saw him at the station on yesterday morning before his train left.", incorrect: true, correction: "I saw him at the station yesterday morning before his train left.", explanation: "Do not use the preposition on before yesterday morning." },
          { text: "That route is no longer safe for heavy trucks during winter.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-time-place-l4-r10",
        options: [
          { text: "Across the square echoed the chimes of the town clock.", incorrect: false },
          { text: "The museum does not allow flash photography in the east wing any more.", incorrect: false },
          { text: "Although we called twice, nobody still answered the office phone.", incorrect: true, correction: "Although we called twice, nobody answered the office phone yet.", explanation: "Do not use still in a positive past event like answered here; use yet or explain that nobody had answered yet." },
          { text: "He placed the delicate glass slide carefully under the lens this morning.", incorrect: false },
          { text: "There it lies, untouched since the studio closed in May.", incorrect: false },
        ],
      },
    ],
  },
];
