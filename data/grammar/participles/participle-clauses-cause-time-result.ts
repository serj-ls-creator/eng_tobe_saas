import type { MistakeLevel } from "@/data/grammar/types";

export const participleClausesCauseTimeResultLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -ing for cause, time, and result, and past participles after having.",
    items: [
      {
        id: "participles-participle-clauses-cause-time-result-l1-r1",
        options: [
          { text: "Knowing the town well, she showed us a quiet shortcut.", incorrect: false },
          { text: "Waiting for the morning bus, I read two chapters of my book.", incorrect: false },
          { text: "She dropped the glass jug, breaking it on the stone floor.", incorrect: false },
          { text: "Having finish the homework, Leo went outside to play.", incorrect: true, correction: "Having finished the homework, Leo went outside to play.", explanation: "Use the past participle finished after having." },
          { text: "Feeling hungry after the swim, we ordered warm soup.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r2",
        options: [
          { text: "Having ate dinner early, they walked along the harbour.", incorrect: true, correction: "Having eaten dinner early, they walked along the harbour.", explanation: "Use the past participle eaten after having (eat → ate → eaten)." },
          { text: "Crossing the wooden bridge, he spotted a bright kingfisher.", incorrect: false },
          { text: "The storm knocked down two trees, blocking the narrow lane.", incorrect: false },
          { text: "Wanting to catch the first ferry, Maya set her alarm for five.", incorrect: false },
          { text: "Listening to the radio, she prepared breakfast for everyone.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r3",
        options: [
          { text: "Having locked the front door, Sam walked to the station.", incorrect: false },
          { text: "Feeling ill, Eva stayed at home and drank herbal tea.", incorrect: false },
          { text: "The heavy rain flooded the yard, ruining our garden chairs.", incorrect: false },
          { text: "Walked through the market, I saw my old music teacher.", incorrect: true, correction: "Walking through the market, I saw my old music teacher.", explanation: "Use the active -ing participle Walking for an action happening at the same time." },
          { text: "Hoping to save time, they took the express tram.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r4",
        options: [
          { text: "Having wrote the postcard, she walked to the postbox.", incorrect: true, correction: "Having written the postcard, she walked to the postbox.", explanation: "Use the past participle written after having (write → wrote → written)." },
          { text: "Sitting by the fireplace, we warmed our cold hands.", incorrect: false },
          { text: "He closed the door too hard, waking the sleeping baby.", incorrect: false },
          { text: "Needing more flour, the baker went to the storeroom.", incorrect: false },
          { text: "Having checked the map, they turned onto the forest trail.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r5",
        options: [
          { text: "Having packed her suitcase, she called for a taxi.", incorrect: false },
          { text: "Walking down the stairs, he heard the kitchen phone ring.", incorrect: false },
          { text: "The wind blew the gate open, frightening the young dog.", incorrect: false },
          { text: "Feeling tired after the hike, we rested on a flat rock.", incorrect: false },
          { text: "Having saw the dark clouds, they brought their umbrellas.", incorrect: true, correction: "Having seen the dark clouds, they brought their umbrellas.", explanation: "Use the past participle seen after having (see → saw → seen)." },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r6",
        options: [
          { text: "Having paid for the tickets, we entered the museum.", incorrect: false },
          { text: "Having took the wrong train, he arrived thirty minutes late.", incorrect: true, correction: "Having taken the wrong train, he arrived thirty minutes late.", explanation: "Use the past participle taken after having (take → took → taken)." },
          { text: "Opening the curtains, she smiled at the fresh snow.", incorrect: false },
          { text: "The ball hit the shed window, cracking the glass.", incorrect: false },
          { text: "Expecting cold weather, they wore thick wool coats.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r7",
        options: [
          { text: "Read the map upside down, we walked in the wrong direction.", incorrect: true, correction: "Reading the map upside down, we walked in the wrong direction.", explanation: "Use the active -ing participle Reading to show why you walked the wrong way." },
          { text: "Having washed the dishes, he put the kettle on.", incorrect: false },
          { text: "She spilled coffee on her notes, smudging the ink.", incorrect: false },
          { text: "Living near the sea, they often swim before breakfast.", incorrect: false },
          { text: "Waiting at the platform, Leo checked his watch twice.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r8",
        options: [
          { text: "Having studied all week, she felt ready for the quiz.", incorrect: false },
          { text: "Leaving the café, he noticed a silver coin on the steps.", incorrect: false },
          { text: "The bus braked suddenly, making everyone lean forward.", incorrect: false },
          { text: "Having went to bed late, he felt sleepy in class.", incorrect: true, correction: "Having gone to bed late, he felt sleepy in class.", explanation: "Use the past participle gone after having (go → went → gone)." },
          { text: "Being a careful cyclist, she always wears a helmet.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r9",
        options: [
          { text: "Having found his missing key, Tom unlocked the shed.", incorrect: false },
          { text: "Having spoke to the guide, we booked the afternoon tour.", incorrect: true, correction: "Having spoken to the guide, we booked the afternoon tour.", explanation: "Use the past participle spoken after having (speak → spoke → spoken)." },
          { text: "Climbing the steep steps, they paused to catch their breath.", incorrect: false },
          { text: "He left the tap running, flooding the bathroom floor.", incorrect: false },
          { text: "Wanting a quieter seat, we moved to the back corner.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l1-r10",
        options: [
          { text: "Having bought two fresh loaves, she walked back home.", incorrect: false },
          { text: "Holding a bright lantern, the guide led us down the path.", incorrect: false },
          { text: "The frost lasted all morning, turning the pond to ice.", incorrect: false },
          { text: "Having drank his tea, he picked up his briefcase.", incorrect: true, correction: "Having drunk his tea, he picked up his briefcase.", explanation: "Use the past participle drunk after having (drink → drank → drunk)." },
          { text: "Knowing nobody at the party, he introduced himself to the host.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish active (-ing) from passive (past participle) in cause, time, and result clauses.",
    items: [
      {
        id: "participles-participle-clauses-cause-time-result-l2-r1",
        options: [
          { text: "Invited to the opening ceremony, we bought smart jackets.", incorrect: false },
          { text: "Having been told the good news, I phoned my parents.", incorrect: false },
          { text: "The hailstorm damaged several roofs, leaving homes without power.", incorrect: false },
          { text: "Asking about the delayed ferry, the clerk explained the fog warning.", incorrect: true, correction: "Asked about the delayed ferry, the clerk explained the fog warning.", explanation: "Someone asked the clerk, so use the passive past participle Asked." },
          { text: "Walking along the river, they heard church bells in the distance.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r2",
        options: [
          { text: "Warned about black ice on the bridge, drivers reduced their speed.", incorrect: false },
          { text: "The van hit the low stone wall, damaging by the impact.", incorrect: true, correction: "The van hit the low stone wall, damaging it.", explanation: "Use an active -ing participle with an object (damaging it) to express a result." },
          { text: "Having finished the rehearsal early, the choir went for ice cream.", incorrect: false },
          { text: "Frightened by the loud siren, the deer bounded into the woods.", incorrect: false },
          { text: "She typed the notes quickly, finishing ten minutes before noon.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r3",
        options: [
          { text: "Surrounded by tall pines, the wooden cabin stayed cool all afternoon.", incorrect: false },
          { text: "Having been given clear directions, we found the gallery easily.", incorrect: false },
          { text: "Telling to wait outside, the students sat on the stone steps.", incorrect: true, correction: "Told to wait outside, the students sat on the stone steps.", explanation: "The students were told to wait, so use the passive past participle Told." },
          { text: "He dropped the box of paints, scattering tubes across the rug.", incorrect: false },
          { text: "Realising the museum was closing, we hurried to the exit.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r4",
        options: [
          { text: "The power failed at eight, plunged the whole street into darkness.", incorrect: true, correction: "The power failed at eight, plunging the whole street into darkness.", explanation: "Use the active -ing participle plunging to show the result of the power failure." },
          { text: "Built on a rocky headland, the lighthouse faces strong winter gales.", incorrect: false },
          { text: "Having packed the picnic basket, she called the children inside.", incorrect: false },
          { text: "Shocked by the sudden frost, gardeners covered the young tomatoes.", incorrect: false },
          { text: "Looking up from his book, he saw the ferry entering the bay.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r5",
        options: [
          { text: "Encouraged by her coach, Mia entered the regional swim meet.", incorrect: false },
          { text: "The river overflowed its banks, flooding the lower meadow.", incorrect: false },
          { text: "Having been invited to speak, he prepared twenty clear slides.", incorrect: false },
          { text: "Exhausting by the long climb, the hikers drank two bottles of water.", incorrect: true, correction: "Exhausted by the long climb, the hikers drank two bottles of water.", explanation: "Use the past participle Exhausted because the climb made the hikers feel tired." },
          { text: "Turning the corner, she spotted an empty bench in the shade.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r6",
        options: [
          { text: "Written in simple English, the leaflet helped new visitors navigate.", incorrect: false },
          { text: "The cyclist swerved to avoid a pothole, fallen onto the grass.", incorrect: true, correction: "The cyclist swerved to avoid a pothole, falling onto the grass.", explanation: "Use the active -ing participle falling to show the result." },
          { text: "Having been repaired last week, the old tractor runs smoothly.", incorrect: false },
          { text: "Hearing a knock at the back door, she put down her pen.", incorrect: false },
          { text: "Tired from the overnight journey, they slept until noon.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r7",
        options: [
          { text: "Confusing by the two similar signs, the tourists asked a baker.", incorrect: true, correction: "Confused by the two similar signs, the tourists asked a baker.", explanation: "Use the passive past participle Confused to show what the signs caused the tourists to feel." },
          { text: "Having saved enough for a bicycle, Leo visited the shop on Saturday.", incorrect: false },
          { text: "The heavy snow blocked the pass, forcing buses to turn back.", incorrect: false },
          { text: "Guided by a local ranger, we crossed the marsh before sunset.", incorrect: false },
          { text: "Checking her watch, she realised the lecture had already begun.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r8",
        options: [
          { text: "Having been warned about the tide, the sailors moved their boats.", incorrect: false },
          { text: "She forgot to close the attic window, letting the rain blow in.", incorrect: false },
          { text: "Offering a free ticket, he happily joined us at the theatre.", incorrect: true, correction: "Offered a free ticket, he happily joined us at the theatre.", explanation: "Someone offered him a ticket, so use the passive past participle Offered." },
          { text: "Feeling much calmer after a walk, he returned to his desk.", incorrect: false },
          { text: "Stored in a cool cellar, the apples kept until early spring.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r9",
        options: [
          { text: "Painted bright yellow, the wooden shutters stood out clearly.", incorrect: false },
          { text: "The tree fell across the railway line, delayed three morning trains.", incorrect: true, correction: "The tree fell across the railway line, delaying three morning trains.", explanation: "Use the active -ing participle delaying to express the result." },
          { text: "Having read the instructions twice, she assembled the chair.", incorrect: false },
          { text: "Impressed by his portfolio, the studio offered him an internship.", incorrect: false },
          { text: "Sitting on the harbour wall, we watched the gulls dive.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l2-r10",
        options: [
          { text: "Having been delayed by fog, the ferry docked at half past nine.", incorrect: false },
          { text: "He slammed the car door, locking his keys inside on the seat.", incorrect: false },
          { text: "Delighting by the surprise visit, Grandma made fresh scones.", incorrect: true, correction: "Delighted by the surprise visit, Grandma made fresh scones.", explanation: "Use the past participle Delighted to describe Grandma's reaction." },
          { text: "Seeing that the café was full, we bought sandwiches to take away.", incorrect: false },
          { text: "Founded in 1850, the library still uses its original oak tables.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Match the implied subject of cause and time participle clauses to the main clause.",
    items: [
      {
        id: "participles-participle-clauses-cause-time-result-l3-r1",
        options: [
          { text: "Driving home through the valley, I found the evening traffic terrible.", incorrect: false },
          { text: "Having been notified of the room change, the students walked upstairs.", incorrect: false },
          { text: "The pipe burst during the night, flooding the basement storage room.", incorrect: false },
          { text: "Driving home from work, the traffic on the bridge was terrible.", incorrect: true, correction: "Driving home from work, I found the traffic on the bridge terrible.", explanation: "The traffic was not driving home; make the driver (I) the subject of the main clause." },
          { text: "Persuaded by her friend's advice, she applied for the fellowship.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r2",
        options: [
          { text: "Having missed the last tram, we walked forty minutes through the town.", incorrect: false },
          { text: "Waiting for the kettle to boil, the toast suddenly burned.", incorrect: true, correction: "Waiting for the kettle to boil, I let the toast burn.", explanation: "The toast was not waiting for the kettle; make the person waiting the main subject." },
          { text: "Designed for narrow lanes, the electric bus turns easily at sharp bends.", incorrect: false },
          { text: "He tripped over a loose cable, knocking the lamp off the table.", incorrect: false },
          { text: "Knowing how steep the climb was, they packed light backpacks.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r3",
        options: [
          { text: "Inspired by the lecture, several students joined the harbour survey.", incorrect: false },
          { text: "She forgot to latch the greenhouse door, allowing the wind to break a pane.", incorrect: false },
          { text: "Walking across the stone square, my umbrella turned inside out.", incorrect: true, correction: "Walking across the stone square, I saw my umbrella turn inside out.", explanation: "My umbrella was not walking; match the main subject to I." },
          { text: "Having checked every valve twice, the technician started the pump.", incorrect: false },
          { text: "Situated beside the canal, the café offers shaded seating in summer.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r4",
        options: [
          { text: "Opening the wooden shutter, a cool sea breeze filled the bedroom.", incorrect: true, correction: "Opening the wooden shutter, she let a cool sea breeze fill the bedroom.", explanation: "A cool sea breeze did not open the shutter; make the person opening it the subject." },
          { text: "Having been restored over two winters, the schooner sailed again in May.", incorrect: false },
          { text: "The drought lasted until September, reducing the reservoir to half capacity.", incorrect: false },
          { text: "Trained in mountain rescue, the volunteers navigated the mist calmly.", incorrect: false },
          { text: "Feeling confident after weeks of practice, he played without sheet music.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r5",
        options: [
          { text: "Arriving at the port before dawn, we watched the fishing boats leave.", incorrect: false },
          { text: "The bridge was closed for repairs, forcing commuters onto the ferry.", incorrect: false },
          { text: "Cycling down the steep hill, a stray branch caught in my front wheel.", incorrect: true, correction: "Cycling down the steep hill, I caught a stray branch in my front wheel.", explanation: "A stray branch was not cycling down the hill; make I the subject of the main clause." },
          { text: "Motivated by the early results, the lab expanded the water study.", incorrect: false },
          { text: "Having lost his reading glasses, he borrowed a magnifying glass.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r6",
        options: [
          { text: "Looking through the binoculars, a pod of whales surfaced near the cape.", incorrect: true, correction: "Looking through the binoculars, we saw a pod of whales surface near the cape.", explanation: "The whales were not looking through binoculars; make we the subject of the main clause." },
          { text: "Having completed the audit ahead of schedule, the team took Friday off.", incorrect: false },
          { text: "She spoke too softly in the large hall, leaving the back row confused.", incorrect: false },
          { text: "Backed by three local charities, the community kitchen expanded its hours.", incorrect: false },
          { text: "Wanting to catch the sunrise, they left the cabin at four-thirty.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r7",
        options: [
          { text: "Having been praised by the panel, the young architect felt encouraged.", incorrect: false },
          { text: "Packing the fragile plates, one saucer slipped from my wet hands.", incorrect: true, correction: "Packing the fragile plates, I dropped one saucer from my wet hands.", explanation: "A saucer was not packing the plates; make I the subject of the main clause." },
          { text: "The frost arrived two weeks early, ruining half the orchard's pears.", incorrect: false },
          { text: "Written in clear, everyday language, the manual is easy to follow.", incorrect: false },
          { text: "Sensing that the audience was tired, the speaker skipped the final chart.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r8",
        options: [
          { text: "Hearing the thunder roll across the bay, we hurried back indoors.", incorrect: false },
          { text: "He left the wet paint uncovered, causing a thick skin to form on top.", incorrect: false },
          { text: "Entering the quiet conservatory, the scent of jasmine greeted us.", incorrect: true, correction: "Entering the quiet conservatory, we were greeted by the scent of jasmine.", explanation: "The scent of jasmine did not enter the conservatory; make we the subject." },
          { text: "Having lived in Kyoto for five years, she speaks Japanese naturally.", incorrect: false },
          { text: "Protected by the outer reef, the lagoon remains calm in most weather.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r9",
        options: [
          { text: "Realising that the last bus had gone, they shared a taxi home.", incorrect: false },
          { text: "Reading the final paragraph, tears came to my grandmother's eyes.", incorrect: true, correction: "Reading the final paragraph, my grandmother felt tears come to her eyes.", explanation: "Tears were not reading the paragraph; make my grandmother the subject." },
          { text: "The new tramway opened in June, cutting travel time to the port in half.", incorrect: false },
          { text: "Having been warned about the steep stairs, visitors held the handrail.", incorrect: false },
          { text: "Built of local limestone, the abbey blends naturally into the hillside.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l3-r10",
        options: [
          { text: "Having packed all the instruments, the crew loaded the van.", incorrect: false },
          { text: "She lowered the blinds at noon, keeping the study cool until evening.", incorrect: false },
          { text: "Crossing the busy junction, a delivery bicycle nearly hit my bag.", incorrect: true, correction: "Crossing the busy junction, I was nearly hit by a delivery bicycle.", explanation: "A delivery bicycle was not crossing as the speaker; make I the subject of the main clause." },
          { text: "Guided by the harbour lights, the small boat anchored safely.", incorrect: false },
          { text: "Fearing another power cut, we kept two torches beside the door.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors in negative cause/time participles, passive perfect participles, and result clauses.",
    items: [
      {
        id: "participles-participle-clauses-cause-time-result-l4-r1",
        options: [
          { text: "Not having received a reply by Friday, she telephoned the regional office.", incorrect: false },
          { text: "The sea wall was reinforced in 2018, preventing flooding during later storms.", incorrect: false },
          { text: "Having been misled by an outdated map, the surveyors lost two hours.", incorrect: false },
          { text: "Knowing not how deep the snowdrifts were, the driver turned back at the pass.", incorrect: true, correction: "Not knowing how deep the snowdrifts were, the driver turned back at the pass.", explanation: "In a negative participle clause of cause, put Not before the participle (Not knowing)." },
          { text: "Pressed for time, the committee approved the draft without further debate.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r2",
        options: [
          { text: "Not wishing to delay the ferry, passengers boarded swiftly.", incorrect: false },
          { text: "Having not been informed of the detour, three lorries reached the closed bridge.", incorrect: true, correction: "Not having been informed of the detour, three lorries reached the closed bridge.", explanation: "Place Not before having in a negative passive perfect participle: Not having been informed." },
          { text: "The gallery extended its evening hours, allowing commuters to visit after work.", incorrect: false },
          { text: "Once calibrated properly, the sensor records tide levels to the millimetre.", incorrect: false },
          { text: "Having lain untouched in the vault for decades, the parchment was brittle.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r3",
        options: [
          { text: "Having carefully verified every date, the manuscript was sent to press.", incorrect: true, correction: "Having carefully verified every date, the editors sent the manuscript to press.", explanation: "The manuscript did not verify the dates; make the editors the subject of the main clause." },
          { text: "Not being familiar with the local dialect, he asked the host to repeat the name.", incorrect: false },
          { text: "The bridge was widened last summer, easing congestion along the harbour.", incorrect: false },
          { text: "If stored away from direct sunlight, the herbal oils keep for over a year.", incorrect: false },
          { text: "Having been granted permission, the archaeologists opened the sealed chamber.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r4",
        options: [
          { text: "Lacking the necessary permits, the crew postponed filming on the headland.", incorrect: false },
          { text: "The express train departed ten minutes early, stranded several passengers on the platform.", incorrect: true, correction: "The express train departed ten minutes early, stranding several passengers on the platform.", explanation: "Use the active -ing participle stranding to express the result of the early departure." },
          { text: "Having been warned repeatedly about the reef, the skipper gave it a wide berth.", incorrect: false },
          { text: "When viewed from the castle battlements, the valley resembles a patchwork quilt.", incorrect: false },
          { text: "Not having brought a spare battery, she rationed her camera use.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r5",
        options: [
          { text: "Faced with rising fuel costs, the cooperative switched to electric vans.", incorrect: false },
          { text: "Having not checked the tide tables, they were cut off on the sandbar.", incorrect: true, correction: "Not having checked the tide tables, they were cut off on the sandbar.", explanation: "Place Not before having: Not having checked." },
          { text: "The new acoustic panels absorb echoes, making speech far clearer in the hall.", incorrect: false },
          { text: "Having flown through rough air for an hour, the aircraft landed smoothly.", incorrect: false },
          { text: "Although written over a century ago, her essays remain remarkably relevant.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r6",
        options: [
          { text: "Not having been trained on the new press, the apprentice waited for supervision.", incorrect: false },
          { text: "The storm uprooted dozens of pines, blocked the mountain railway for two days.", incorrect: true, correction: "The storm uprooted dozens of pines, blocking the mountain railway for two days.", explanation: "Use the active -ing participle blocking to express the result." },
          { text: "Having been preserved in peat, the wooden oar showed almost no decay.", incorrect: false },
          { text: "Short of funds, the theatre postponed its roof restoration until spring.", incorrect: false },
          { text: "While examining the ledger under a lamp, the archivist spotted a faint signature.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r7",
        options: [
          { text: "Not having enough daylight to descend, the climbers pitched camp on the ledge.", incorrect: false },
          { text: "Having been swore in as chair, she outlined three priorities for the year.", incorrect: true, correction: "Having been sworn in as chair, she outlined three priorities for the year.", explanation: "Use the past participle sworn after having been (swear → swore → sworn)." },
          { text: "The charity opened a second clinic, cutting travel time for rural families.", incorrect: false },
          { text: "Forced to shelter from the hail, we spent an hour in the old boathouse.", incorrect: false },
          { text: "Looking closely at the brushwork, the restorer recognised a later addition.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r8",
        options: [
          { text: "Having been delayed at customs, the crates reached the exhibition a day late.", incorrect: false },
          { text: "The printer jammed mid-run, ruined forty copies of the programme.", incorrect: true, correction: "The printer jammed mid-run, ruining forty copies of the programme.", explanation: "Use the active -ing participle ruining to show the result of the jam." },
          { text: "Being unable to verify the source, the editor removed the unconfirmed quote.", incorrect: false },
          { text: "Once translated into plain terms, the contract made complete sense.", incorrect: false },
          { text: "Not expecting such warm weather in October, we had packed only heavy coats.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r9",
        options: [
          { text: "Having drawn up the revised blueprint, the architect presented it to the board.", incorrect: false },
          { text: "Wanting not to wake the night shift, they unloaded the crates silently.", incorrect: true, correction: "Not wanting to wake the night shift, they unloaded the crates silently.", explanation: "Place Not before the participle (Not wanting), not after it." },
          { text: "The canal lock was repaired in March, allowing barges to resume service.", incorrect: false },
          { text: "Seen through a magnifying lens, the tiny engraving reveals the maker's mark.", incorrect: false },
          { text: "Having been overlooked in earlier surveys, the wetland birds are now protected.", incorrect: false },
        ],
      },
      {
        id: "participles-participle-clauses-cause-time-result-l4-r10",
        options: [
          { text: "Not having heard from the courier by noon, I checked the tracking number.", incorrect: false },
          { text: "Having sunk in shallow water, the divers easily recovered the bronze bell.", incorrect: true, correction: "Having sunk in shallow water, the bronze bell was easily recovered by the divers.", explanation: "The bronze bell sank, not the divers; make the bronze bell the subject of the main clause." },
          { text: "The ferry ran twice an hour during the festival, easing crowds at the pier.", incorrect: false },
          { text: "Moved by the soloist's encore, the audience stood and applauded.", incorrect: false },
          { text: "Having been built to withstand winter gales, the lighthouse needed few repairs.", incorrect: false },
        ],
      },
    ],
  },
];
