import type { MistakeLevel } from "@/data/grammar/types";

export const pastParticiplesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use regular and common irregular past participles after have/has and be.",
    items: [
      {
        id: "participles-past-participles-l1-r1",
        options: [
          { text: "I have finished all my homework for today.", incorrect: false },
          { text: "The kitchen window was broken during the storm.", incorrect: false },
          { text: "These phones are made in Korea.", incorrect: false },
          { text: "She has saw that documentary three times.", incorrect: true, correction: "She has seen that documentary three times.", explanation: "Use the past participle seen after has, not the past simple saw." },
          { text: "The email has already been sent.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r2",
        options: [
          { text: "The letter was wrote yesterday afternoon.", incorrect: true, correction: "The letter was written yesterday afternoon.", explanation: "Use the past participle written in the passive (write → wrote → written)." },
          { text: "She has gone to the corner bakery.", incorrect: false },
          { text: "They had eaten lunch before we arrived.", incorrect: false },
          { text: "We have lived in this street for five years.", incorrect: false },
          { text: "The front door is closed at nine o'clock.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r3",
        options: [
          { text: "He has taken the early train to York.", incorrect: false },
          { text: "The museum was built a hundred years ago.", incorrect: false },
          { text: "I have went to that coastal town twice.", incorrect: true, correction: "I have been to that coastal town twice.", explanation: "Do not use went after have; use gone or been." },
          { text: "We were bored during the long safety video.", incorrect: false },
          { text: "All the chairs have been moved into the hall.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r4",
        options: [
          { text: "Someone has broke the handle on the teapot.", incorrect: true, correction: "Someone has broken the handle on the teapot.", explanation: "Use the past participle broken after has (break → broke → broken)." },
          { text: "She has studied French since September.", incorrect: false },
          { text: "The parcel was delivered before noon.", incorrect: false },
          { text: "I read a translated article about old bridges.", incorrect: false },
          { text: "They have known each other since primary school.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r5",
        options: [
          { text: "The bus has stopped outside the library.", incorrect: false },
          { text: "We were invited to our neighbour's garden party.", incorrect: false },
          { text: "He has given his sister a warm scarf.", incorrect: false },
          { text: "The apples were picked early this morning.", incorrect: false },
          { text: "They have ate all the cheese sandwiches.", incorrect: true, correction: "They have eaten all the cheese sandwiches.", explanation: "Use the past participle eaten after have (eat → ate → eaten)." },
        ],
      },
      {
        id: "participles-past-participles-l1-r6",
        options: [
          { text: "She has spoken to the manager about the delay.", incorrect: false },
          { text: "He has took my spare umbrella by mistake.", incorrect: true, correction: "He has taken my spare umbrella by mistake.", explanation: "Use the past participle taken after has (take → took → taken)." },
          { text: "The cake was baked by my grandmother.", incorrect: false },
          { text: "We have visited the botanical garden twice.", incorrect: false },
          { text: "The lights were switched off at midnight.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r7",
        options: [
          { text: "The prize was gave to the youngest violinist.", incorrect: true, correction: "The prize was given to the youngest violinist.", explanation: "Use the past participle given in the passive (give → gave → given)." },
          { text: "I have written three postcards to my friends.", incorrect: false },
          { text: "The streets were washed clean by the rain.", incorrect: false },
          { text: "She has bought a ticket for Friday's ferry.", incorrect: false },
          { text: "The train has arrived on platform four.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r8",
        options: [
          { text: "Have you ever driven along the northern coast?", incorrect: false },
          { text: "The books were placed neatly on the top shelf.", incorrect: false },
          { text: "My brother has found his missing keys.", incorrect: false },
          { text: "The message was send to every student yesterday.", incorrect: true, correction: "The message was sent to every student yesterday.", explanation: "The past participle of send is sent, not send." },
          { text: "We have planned a short trip for the weekend.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r9",
        options: [
          { text: "The bridge was repaired last autumn.", incorrect: false },
          { text: "She has studyed English for three years.", incorrect: true, correction: "She has studied English for three years.", explanation: "Change consonant + y to -ied: study becomes studied." },
          { text: "He has already paid for the train tickets.", incorrect: false },
          { text: "The lost wallet was found near the park gate.", incorrect: false },
          { text: "They have watched that comedy twice.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l1-r10",
        options: [
          { text: "The rooms are cleaned every morning at eight.", incorrect: false },
          { text: "I have never seen such bright stars before.", incorrect: false },
          { text: "We were surprised by the sudden snow.", incorrect: false },
          { text: "He has spoke with the tour guide about the map.", incorrect: true, correction: "He has spoken with the tour guide about the map.", explanation: "Use the past participle spoken after has (speak → spoke → spoken)." },
          { text: "The bread was sliced and put on a plate.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check irregular past participles (begun, swum, worn, chosen, stolen, frozen) in perfect and passive forms.",
    items: [
      {
        id: "participles-past-participles-l2-r1",
        options: [
          { text: "The autumn concert has already begun in the main hall.", incorrect: false },
          { text: "She had chosen the blue linen coat before the sale ended.", incorrect: false },
          { text: "The lake was completely frozen by mid-January.", incorrect: false },
          { text: "Someone had stole the brass bell from the garden gate.", incorrect: true, correction: "Someone had stolen the brass bell from the garden gate.", explanation: "Use the past participle stolen after had (steal → stole → stolen)." },
          { text: "All the winter coats have been packed into wooden crates.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r2",
        options: [
          { text: "They have flown across the Atlantic three times this year.", incorrect: false },
          { text: "He had drank two glasses of cold water after the run.", incorrect: true, correction: "He had drunk two glasses of cold water after the run.", explanation: "The past participle of drink is drunk, not drank." },
          { text: "The spare key had been hidden under a flat stone.", incorrect: false },
          { text: "We have forgotten where we parked the rental car.", incorrect: false },
          { text: "These woollen gloves were worn during the mountain trek.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r3",
        options: [
          { text: "She has swum across the sheltered bay twice this summer.", incorrect: false },
          { text: "The old bridge had been damaged by the spring flood.", incorrect: false },
          { text: "The choir has already sang the opening hymn.", incorrect: true, correction: "The choir has already sung the opening hymn.", explanation: "The past participle of sing is sung, not sang." },
          { text: "Every window in the studio was cleaned yesterday.", incorrect: false },
          { text: "He has grown much taller since last autumn.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r4",
        options: [
          { text: "The regional train had already went before we reached the platform.", incorrect: true, correction: "The regional train had already gone before we reached the platform.", explanation: "Use the past participle gone after had (go → went → gone)." },
          { text: "All the library books have been returned on time.", incorrect: false },
          { text: "She has worn that silver brooch at every graduation.", incorrect: false },
          { text: "The instructions were written clearly on the back of the card.", incorrect: false },
          { text: "We had never ridden on an overnight sleeper train before.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r5",
        options: [
          { text: "The children had thrown bread crumbs to the swans.", incorrect: false },
          { text: "That oak tree was blown down during the October gale.", incorrect: false },
          { text: "He has drawn a neat sketch of the lighthouse.", incorrect: false },
          { text: "The new timetable has been chose by the staff committee.", incorrect: true, correction: "The new timetable has been chosen by the staff committee.", explanation: "Use the past participle chosen in the passive (choose → chose → chosen)." },
          { text: "Have you ever fallen asleep during a long train ride?", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r6",
        options: [
          { text: "The missing parcel had been left at the neighbour's flat.", incorrect: false },
          { text: "The meeting has already began in room four.", incorrect: true, correction: "The meeting has already begun in room four.", explanation: "The past participle of begin is begun, not began." },
          { text: "She has kept every postcard her sister sent from Lisbon.", incorrect: false },
          { text: "The freshly baked rolls were eaten within ten minutes.", incorrect: false },
          { text: "He has taught geography at this college for twelve years.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r7",
        options: [
          { text: "The front page of the newspaper was tore in half.", incorrect: true, correction: "The front page of the newspaper was torn in half.", explanation: "Use the past participle torn in the passive (tear → tore → torn)." },
          { text: "They have built a wooden footbridge over the stream.", incorrect: false },
          { text: "My cousin had never seen snow before moving north.", incorrect: false },
          { text: "The museum tickets have been booked for Saturday morning.", incorrect: false },
          { text: "She has known the harbour pilot since childhood.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r8",
        options: [
          { text: "The bell has rung twice to signal the end of the break.", incorrect: false },
          { text: "We had driven nearly three hundred kilometres before dusk.", incorrect: false },
          { text: "He had forgot to bring a warm coat for the ferry.", incorrect: true, correction: "He had forgotten to bring a warm coat for the ferry.", explanation: "Use the past participle forgotten after had (forget → forgot → forgotten)." },
          { text: "The antique mirror was wrapped carefully in thick blankets.", incorrect: false },
          { text: "They have caught three silver trout in the river.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r9",
        options: [
          { text: "The pond in the park was completely frozen overnight.", incorrect: false },
          { text: "She has hid the birthday presents in the top cupboard.", incorrect: true, correction: "She has hidden the birthday presents in the top cupboard.", explanation: "Use the past participle hidden after has (hide → hid → hidden)." },
          { text: "All the chairs have been arranged in three neat rows.", incorrect: false },
          { text: "He has spoken three languages since he was a child.", incorrect: false },
          { text: "The wooden shutters were painted dark green last spring.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l2-r10",
        options: [
          { text: "The volunteers have dug a shallow trench beside the path.", incorrect: false },
          { text: "She had already bought two loaves before the bakery closed.", incorrect: false },
          { text: "The silver watch was stole from the unlocked locker.", incorrect: true, correction: "The silver watch was stolen from the unlocked locker.", explanation: "Use the past participle stolen in the passive (steal → stole → stolen)." },
          { text: "We have ridden our bicycles along the canal every Sunday.", incorrect: false },
          { text: "The old stone wall has stood here for two centuries.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use past participles as adjectives and in reduced passive clauses after nouns.",
    items: [
      {
        id: "participles-past-participles-l3-r1",
        options: [
          { text: "The suitcase carried by my uncle is full of books.", incorrect: false },
          { text: "She read a translated article about medieval bridges.", incorrect: false },
          { text: "The hikers swept the fallen leaves off the cabin steps.", incorrect: false },
          { text: "The letters wrote in 1890 are kept in the city archive.", incorrect: true, correction: "The letters written in 1890 are kept in the city archive.", explanation: "Use the past participle written (passive meaning), not past simple wrote, to modify the letters." },
          { text: "Every bicycle parked outside the gate must be locked.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r2",
        options: [
          { text: "The damaged bridge remained closed until engineers inspected it.", incorrect: false },
          { text: "The bread baking by the local baker sold out before nine.", incorrect: true, correction: "The bread baked by the local baker sold out before nine.", explanation: "Use the passive past participle baked because the bread was baked by someone." },
          { text: "We drank boiled water while camping high in the mountains.", incorrect: false },
          { text: "The photographs taken during the festival are now on display.", incorrect: false },
          { text: "He signed the written agreement and handed it to the clerk.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r3",
        options: [
          { text: "The lost puppy was returned safely to its owner.", incorrect: false },
          { text: "The coats left in the cloakroom were donated to charity.", incorrect: false },
          { text: "We walked across a freezing lake that had turned to solid ice.", incorrect: true, correction: "We walked across a frozen lake that had turned to solid ice.", explanation: "Use the past participle frozen to describe a lake that has turned to ice." },
          { text: "The mural painted on the school wall shows local fishing boats.", incorrect: false },
          { text: "She felt exhausted after carrying three crates up the stairs.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r4",
        options: [
          { text: "The museum displayed a vase breaking during an ancient earthquake.", incorrect: true, correction: "The museum displayed a vase broken during an ancient earthquake.", explanation: "Use the passive past participle broken to describe what happened to the vase." },
          { text: "The meals prepared in the hostel kitchen are simple and fresh.", incorrect: false },
          { text: "He found a hidden door behind the tall wooden bookcase.", incorrect: false },
          { text: "The candidates selected for the final round will be notified today.", incorrect: false },
          { text: "They repaired the cracked step before the winter frost arrived.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r5",
        options: [
          { text: "The spoken instructions were easier to follow than the printed chart.", incorrect: false },
          { text: "The parcels delivered this morning are waiting in reception.", incorrect: false },
          { text: "She keeps a neatly folded map inside her coat pocket.", incorrect: false },
          { text: "The songs sang by the choir were written in the eighteenth century.", incorrect: true, correction: "The songs sung by the choir were written in the eighteenth century.", explanation: "Use the past participle sung after the songs, not the past simple sang." },
          { text: "Any equipment borrowed from the lab must be cleaned after use.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r6",
        options: [
          { text: "The repaired clock now chimes accurately on the hour.", incorrect: false },
          { text: "A translating version of the manual is available at the desk.", incorrect: true, correction: "A translated version of the manual is available at the desk.", explanation: "Use the past participle translated because the manual has been translated." },
          { text: "The trees planted along the avenue provide welcome shade.", incorrect: false },
          { text: "We followed the marked trail all the way to the lighthouse.", incorrect: false },
          { text: "The stolen bicycle was recovered by the harbour police.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r7",
        options: [
          { text: "The wooden box carving by her grandfather sits on the shelf.", incorrect: true, correction: "The wooden box carved by her grandfather sits on the shelf.", explanation: "Use the passive past participle carved because the box was carved by her grandfather." },
          { text: "The guests invited to the opening night arrived before seven.", incorrect: false },
          { text: "She wore a knitted wool sweater on the windy ferry.", incorrect: false },
          { text: "The rules outlined in the handbook apply to all visitors.", incorrect: false },
          { text: "They cleared the broken glass from the courtyard immediately.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r8",
        options: [
          { text: "The chosen route avoided the steepest climb along the ridge.", incorrect: false },
          { text: "The furniture bought at the auction needed minor restoration.", incorrect: false },
          { text: "He fixed the tearing sail before the boat left the bay.", incorrect: true, correction: "He fixed the torn sail before the boat left the bay.", explanation: "Use the past participle torn to describe a sail that already has a tear." },
          { text: "The documents signed by both directors were filed yesterday.", incorrect: false },
          { text: "A parked van blocked the narrow entrance to the alley.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r9",
        options: [
          { text: "The roasted chestnuts smelled wonderful in the cold square.", incorrect: false },
          { text: "The coins finding beneath the floorboards dated from 1740.", incorrect: true, correction: "The coins found beneath the floorboards dated from 1740.", explanation: "Use the past participle found because the coins were discovered by someone." },
          { text: "She sent a handwritten thank-you card to her mentor.", incorrect: false },
          { text: "The bridges built of local granite have lasted for centuries.", incorrect: false },
          { text: "The worried passengers checked the departures board again.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l3-r10",
        options: [
          { text: "The freshly painted shutters looked bright against the white wall.", incorrect: false },
          { text: "The tickets reserved online can be collected at the box office.", incorrect: false },
          { text: "He opened the locked drawer using a spare brass key.", incorrect: false },
          { text: "The sweaters wore by the crew were knitted from thick wool.", incorrect: true, correction: "The sweaters worn by the crew were knitted from thick wool.", explanation: "Use the past participle worn after the sweaters, not the past simple wore." },
          { text: "The forgotten umbrella stayed behind the café door for a week.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle past-participle clause errors, subject mismatches, and irregular verb traps in complex sentences.",
    items: [
      {
        id: "participles-past-participles-l4-r1",
        options: [
          { text: "Built in 1890, the stone viaduct still carries regional trains every day.", incorrect: false },
          { text: "Exhausted by the steep ascent, the hikers welcomed the warm shelter.", incorrect: false },
          { text: "Written in plain English, the handbook is easy for beginners to follow.", incorrect: false },
          { text: "Written in plain English, beginners can follow the handbook without difficulty.", incorrect: true, correction: "Written in plain English, the handbook can be followed by beginners without difficulty.", explanation: "The subject of the main clause must match the understood subject of Written (the handbook, not beginners)." },
          { text: "Discovered beneath the floorboards, the silver coins were handed to the museum.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r2",
        options: [
          { text: "Stored in a dry cellar, the archival maps remained remarkably intact.", incorrect: false },
          { text: "Built in 1924, engineers still inspect the suspension bridge every spring.", incorrect: true, correction: "Built in 1924, the suspension bridge is still inspected by engineers every spring.", explanation: "Engineers were not built in 1924; make the suspension bridge the subject of the main clause." },
          { text: "The old ledger had lain untouched in the attic for nearly fifty years.", incorrect: false },
          { text: "Compared with last winter, this season's coastal storms have been milder.", incorrect: false },
          { text: "Shocked by the sudden cancellation, the passengers queued at the desk.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r3",
        options: [
          { text: "The woollen sweater had shrank after being washed in hot water.", incorrect: true, correction: "The woollen sweater had shrunk after being washed in hot water.", explanation: "Use the past participle shrunk after had (shrink → shrank → shrunk)." },
          { text: "Seen from the northern ridge, the fishing village looks tiny.", incorrect: false },
          { text: "Guided by local rangers, the group crossed the marsh safely.", incorrect: false },
          { text: "The expenses borne by the charity included travel and accommodation.", incorrect: false },
          { text: "Placed beside a bright window, the fern grew steadily all winter.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r4",
        options: [
          { text: "Framed in dark oak, the landscape hung above the library fireplace.", incorrect: false },
          { text: "The antique pocket watch had laid on the velvet tray since Tuesday.", incorrect: true, correction: "The antique pocket watch had lain on the velvet tray since Tuesday.", explanation: "For resting in a place, use lie → lay → lain (not laid, which is the past of lay)." },
          { text: "Left unattended, even a small candle can become a serious hazard.", incorrect: false },
          { text: "Inspired by the lecture, several students signed up for the field survey.", incorrect: false },
          { text: "The ferry, delayed by dense fog, finally docked at half past nine.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r5",
        options: [
          { text: "Painted in soft watercolours, the botanical prints looked remarkably lifelike.", incorrect: false },
          { text: "Trained as a shipwright, he spotted the flaw in the hull immediately.", incorrect: false },
          { text: "Locked inside the brass chest, nobody could open the missing ledger.", incorrect: true, correction: "Locked inside the brass chest, the missing ledger could not be opened by anyone.", explanation: "Nobody was locked inside the chest; make the missing ledger the subject of the main clause." },
          { text: "The river had risen two metres overnight after the mountain thaw.", incorrect: false },
          { text: "Encouraged by early sales, the bakery added a second oven.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r6",
        options: [
          { text: "Seen from a distance, the lighthouse resembles a white chess piece.", incorrect: false },
          { text: "The ship had sank within an hour of striking the submerged reef.", incorrect: true, correction: "The ship had sunk within an hour of striking the submerged reef.", explanation: "Use the past participle sunk after had (sink → sank → sunk)." },
          { text: "Armed with an updated map, the surveyors set out before sunrise.", incorrect: false },
          { text: "The treaty, signed in Geneva, established shared fishing quotas.", incorrect: false },
          { text: "Troubled by the conflicting figures, the auditor requested original receipts.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r7",
        options: [
          { text: "Hidden behind a row of poplars, we almost missed the stone cottage.", incorrect: true, correction: "Hidden behind a row of poplars, the stone cottage was almost missed by us.", explanation: "We were not hidden behind the poplars; make the stone cottage the subject of the main clause." },
          { text: "Born in a coastal town, she has always felt at home near the sea.", incorrect: false },
          { text: "The bell had rung three times before the hall fell completely silent.", incorrect: false },
          { text: "Supported by solid evidence, his argument convinced even sceptical readers.", incorrect: false },
          { text: "Wrapped in waxed paper, the cheese stayed fresh throughout the journey.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r8",
        options: [
          { text: "Viewed through a magnifying glass, the engraving showed tiny initials.", incorrect: false },
          { text: "The apprentices had bore the heavy beams up three flights of stairs.", incorrect: true, correction: "The apprentices had borne the heavy beams up three flights of stairs.", explanation: "The past participle of bear is borne (bear → bore → borne)." },
          { text: "Overwhelmed by the number of replies, the organisers added a second date.", incorrect: false },
          { text: "The manuscript, carefully restored by specialists, will return to display in May.", incorrect: false },
          { text: "Asked about the delay, the spokesperson cited severe weather at sea.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r9",
        options: [
          { text: "Translated into twelve languages, the novel reached readers worldwide.", incorrect: false },
          { text: "The frost had froze the garden tap before anyone wrapped it.", incorrect: true, correction: "The frost had frozen the garden tap before anyone wrapped it.", explanation: "Use the past participle frozen after had (freeze → froze → frozen)." },
          { text: "Faced with a tight deadline, the editors divided the chapters evenly.", incorrect: false },
          { text: "The wooden pier, weakened by winter gales, was closed for reinforcement.", incorrect: false },
          { text: "Designed for narrow streets, the electric tram turns easily at tight corners.", incorrect: false },
        ],
      },
      {
        id: "participles-past-participles-l4-r10",
        options: [
          { text: "Praised by architecture critics, the library's glass atrium won a national award.", incorrect: false },
          { text: "The coastal path had been trod by generations of shepherds.", incorrect: true, correction: "The coastal path had been trodden by generations of shepherds.", explanation: "Use the past participle trodden in the passive (tread → trod → trodden)." },
          { text: "Founded in 1640, the botanical garden remains open to the public.", incorrect: false },
          { text: "Worried about the rising tide, we moved the kayaks higher up the bank.", incorrect: false },
          { text: "Given enough time, most students master these irregular forms.", incorrect: false },
        ],
      },
    ],
  },
];
