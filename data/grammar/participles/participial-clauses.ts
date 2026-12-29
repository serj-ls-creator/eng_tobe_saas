import type { MistakeLevel } from "@/data/grammar/types";

export const participialClausesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -ing clauses for active actions and past participle clauses for passive meanings.",
    items: [
      {
        id: "participles-participial-clauses-l1-r1",
        options: [
          { text: "The woman carrying a red bag is my aunt.", incorrect: false },
          { text: "The letters sent yesterday have already arrived.", incorrect: false },
          { text: "Walking through the park, I saw a red fox.", incorrect: false },
          { text: "The book writing by Mia is very popular.", incorrect: true, correction: "The book written by Mia is very popular.", explanation: "The book receives the action, so use the past participle written." },
          { text: "The students waiting outside are in my class.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r2",
        options: [
          { text: "The girl sit by the window is Ana.", incorrect: true, correction: "The girl sitting by the window is Ana.", explanation: "Use the -ing participle sitting to describe what Ana is doing." },
          { text: "The photos taken on holiday are on the table.", incorrect: false },
          { text: "Feeling tired, Leo went to bed early.", incorrect: false },
          { text: "Built in 1905, the stone bridge is still in use.", incorrect: false },
          { text: "The cake made by my sister was delicious.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r3",
        options: [
          { text: "The people invited to the concert are arriving now.", incorrect: false },
          { text: "Sitting in the front row, we could see the stage clearly.", incorrect: false },
          { text: "The bicycles parked near the gate belong to students.", incorrect: false },
          { text: "The soup cooking by the chef smells wonderful.", incorrect: true, correction: "The soup cooked by the chef smells wonderful.", explanation: "The soup receives the action, so use the past participle cooked." },
          { text: "Leo went to bed early, feeling tired after the walk.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r4",
        options: [
          { text: "The train arrive on platform two goes to Bath.", incorrect: true, correction: "The train arriving on platform two goes to Bath.", explanation: "Use the active -ing participle arriving to describe the train." },
          { text: "Written in simple English, the guide is easy to read.", incorrect: false },
          { text: "The children playing in the yard made a lot of noise.", incorrect: false },
          { text: "Opening the envelope, she found a concert ticket.", incorrect: false },
          { text: "The apples picked this morning are sweet and crisp.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r5",
        options: [
          { text: "The man wearing a grey coat is our postman.", incorrect: false },
          { text: "Painted bright blue, the wooden boat stood out in the bay.", incorrect: false },
          { text: "Looking out of the window, I saw the ferry arrive.", incorrect: false },
          { text: "The chairs arranged in a circle are for the group.", incorrect: false },
          { text: "The postcards sending from Lisbon arrived this morning.", incorrect: true, correction: "The postcards sent from Lisbon arrived this morning.", explanation: "Use the past participle sent because the postcards were sent by someone." },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r6",
        options: [
          { text: "The boy holding the yellow umbrella is my cousin.", incorrect: false },
          { text: "The bread baking in that shop sells out quickly.", incorrect: false },
          { text: "The songs wrote by our music teacher are easy to learn.", incorrect: true, correction: "The songs written by our music teacher are easy to learn.", explanation: "Use the past participle written (write → wrote → written) for passive meaning." },
          { text: "Smiling warmly, the host welcomed us at the door.", incorrect: false },
          { text: "The flowers planted beside the wall bloomed in May.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r7",
        options: [
          { text: "The guests stay at our hotel receive free breakfast.", incorrect: true, correction: "The guests staying at our hotel receive free breakfast.", explanation: "Use the -ing participle staying to describe the guests." },
          { text: "Found near the harbour, the lost wallet was returned safely.", incorrect: false },
          { text: "Holding a cup of hot tea, she sat by the fire.", incorrect: false },
          { text: "The coats left in the hallway belong to the visitors.", incorrect: false },
          { text: "We watched the boats sailing smoothly across the lake.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r8",
        options: [
          { text: "The path leading to the lighthouse is narrow.", incorrect: false },
          { text: "The pictures hanging on the wall were painted by students.", incorrect: false },
          { text: "Waving goodbye, the children ran onto the school bus.", incorrect: false },
          { text: "The coffee serving at this café comes from Brazil.", incorrect: true, correction: "The coffee served at this café comes from Brazil.", explanation: "Use the past participle served because the coffee is served by the café." },
          { text: "The parcel delivered at noon contained three new books.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r9",
        options: [
          { text: "The musician playing the cello comes from Prague.", incorrect: false },
          { text: "The windows clean yesterday look sparkling bright.", incorrect: true, correction: "The windows cleaned yesterday look sparkling bright.", explanation: "Use the past participle cleaned to describe the windows." },
          { text: "Hearing the bell ring, everyone walked into the hall.", incorrect: false },
          { text: "The trees growing behind the house give welcome shade.", incorrect: false },
          { text: "Stored in a cool cupboard, the apples stayed fresh.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l1-r10",
        options: [
          { text: "The dog sleeping under the bench belongs to our baker.", incorrect: false },
          { text: "Made from thick wool, this scarf keeps out the wind.", incorrect: false },
          { text: "The visitors arriving by ferry walked up to the castle.", incorrect: false },
          { text: "The bridge repairing last month is now open to traffic.", incorrect: true, correction: "The bridge repaired last month is now open to traffic.", explanation: "Use the past participle repaired because the bridge received the repairs." },
          { text: "Hoping to get front-row seats, we arrived thirty minutes early.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish active (-ing) vs. passive (-ed) participle clauses and keep needed objects or prepositions.",
    items: [
      {
        id: "participles-participial-clauses-l2-r1",
        options: [
          { text: "The man talking to me near the gate is my neighbour.", incorrect: false },
          { text: "The woman carrying a blue umbrella is waiting for the tram.", incorrect: false },
          { text: "The parcel wrapped in brown paper came from Edinburgh.", incorrect: false },
          { text: "The man talking to is my history teacher.", incorrect: true, correction: "The man talking to me is my history teacher.", explanation: "Include the needed object (me) after the preposition to." },
          { text: "Anyone wishing to join the choir should sign the sheet.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r2",
        options: [
          { text: "The students sitting in the back row could not hear clearly.", incorrect: false },
          { text: "The workers repaired the roof finished before sunset.", incorrect: true, correction: "The workers repairing the roof finished before sunset.", explanation: "Use the active -ing participle repairing because the workers did the repairs." },
          { text: "The tickets booked online can be collected at the desk.", incorrect: false },
          { text: "Feeling hungry after the hike, we stopped at a village inn.", incorrect: false },
          { text: "The river flowing past the old mill is remarkably clear.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r3",
        options: [
          { text: "The friend I am waiting for is always ten minutes late.", incorrect: false },
          { text: "The essays submitted before Friday will be graded first.", incorrect: false },
          { text: "The girl carried two heavy suitcases asked for directions.", incorrect: true, correction: "The girl carrying two heavy suitcases asked for directions.", explanation: "Use the active -ing participle carrying because she was holding the suitcases." },
          { text: "Standing on the top step, he could see the entire harbour.", incorrect: false },
          { text: "The notes written in the margin helped us understand the poem.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r4",
        options: [
          { text: "The person looking for is not in the office today.", incorrect: true, correction: "The person you are looking for is not in the office today.", explanation: "Do not drop the subject and auxiliary when the noun is the object of a preposition (you are looking for)." },
          { text: "The ferry crossing the bay carries both cars and bicycles.", incorrect: false },
          { text: "Baked early this morning, the sourdough loaves were still warm.", incorrect: false },
          { text: "Knowing that the museum closed at five, we hurried upstairs.", incorrect: false },
          { text: "The paintings donated by local artists hang in the main hall.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r5",
        options: [
          { text: "The nurse caring for my grandfather spoke very gently.", incorrect: false },
          { text: "The chairs painted dark green belong on the terrace.", incorrect: false },
          { text: "We listened to the rain tapping steadily on the glass roof.", incorrect: false },
          { text: "The guests arrived at the front door carried flowers.", incorrect: true, correction: "The guests arriving at the front door carried flowers.", explanation: "Use the active -ing participle arriving because the guests were arriving themselves." },
          { text: "Written by a local historian, the booklet sold out quickly.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r6",
        options: [
          { text: "The volunteers sorting the donated coats worked all morning.", incorrect: false },
          { text: "The package sending to the wrong address returned today.", incorrect: true, correction: "The package sent to the wrong address returned today.", explanation: "Use the passive past participle sent because the package was sent by someone." },
          { text: "Leaving the studio at six, she caught the express bus home.", incorrect: false },
          { text: "The map lying on the desk shows all the coastal trails.", incorrect: false },
          { text: "Shocked by the sudden hailstorm, shoppers ran under the awning.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r7",
        options: [
          { text: "The boy talked to the librarian is looking for an atlas.", incorrect: true, correction: "The boy talking to the librarian is looking for an atlas.", explanation: "Use the active -ing participle talking to describe what the boy is doing." },
          { text: "The meals cooked in the hostel kitchen are fresh and affordable.", incorrect: false },
          { text: "Expecting snow overnight, we covered the tender garden plants.", incorrect: false },
          { text: "The passengers waiting for the delayed flight read quietly.", incorrect: false },
          { text: "Discovered in a dusty drawer, the old key still fit the lock.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r8",
        options: [
          { text: "The mechanic checking the brakes found a worn cable.", incorrect: false },
          { text: "The photos taken by my cousin won second prize.", incorrect: false },
          { text: "The woman spoke on the radio is a marine biologist.", incorrect: true, correction: "The woman speaking on the radio is a marine biologist.", explanation: "Use the active -ing participle speaking to describe the woman." },
          { text: "Tired from the long journey, they went straight to their room.", incorrect: false },
          { text: "The bridge connecting the two villages was built last year.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r9",
        options: [
          { text: "The students preparing for the concert rehearsed every afternoon.", incorrect: false },
          { text: "The letters typed by the secretary were ready for signing.", incorrect: false },
          { text: "Wanting a better view, we climbed to the top of the tower.", incorrect: false },
          { text: "The suitcase leaving by the door belongs to the new guest.", incorrect: true, correction: "The suitcase left by the door belongs to the new guest.", explanation: "Use the passive past participle left because someone left the suitcase there." },
          { text: "The birds singing outside my window woke me at six.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l2-r10",
        options: [
          { text: "The guide leading our tour knew every street in the old town.", incorrect: false },
          { text: "The scarves knitted by my grandmother are remarkably warm.", incorrect: false },
          { text: "The book reading by half the class is set in Scotland.", incorrect: true, correction: "The book read by half the class is set in Scotland.", explanation: "Use the passive past participle read because the book is read by the class." },
          { text: "Checking her watch twice, she hurried toward platform four.", incorrect: false },
          { text: "The trees planted along the canal are already quite tall.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Make sure the understood subject of an introductory participle clause matches the main clause.",
    items: [
      {
        id: "participles-participial-clauses-l3-r1",
        options: [
          { text: "Walking to school this morning, I got caught in a sudden shower.", incorrect: false },
          { text: "Built in 1905, the stone viaduct still carries regional trains.", incorrect: false },
          { text: "Frightened by the thunder, the puppy hid under the kitchen table.", incorrect: false },
          { text: "Walking to school this morning, the heavy rain suddenly started.", incorrect: true, correction: "Walking to school this morning, I got caught in heavy rain.", explanation: "The rain was not walking to school; the subject of the main clause must match the person walking." },
          { text: "Smiling politely, the clerk handed back our stamped passports.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r2",
        options: [
          { text: "Written in 1840, the diary describes daily life in a small port.", incorrect: false },
          { text: "Opening the wooden shutter, the morning sun flooded the room.", incorrect: true, correction: "Opening the wooden shutter, she let the morning sun flood the room.", explanation: "The morning sun did not open the shutter; make the person opening it the subject." },
          { text: "Realising that the ferry was full, we waited for the next crossing.", incorrect: false },
          { text: "Delayed by winter fog, the express train arrived forty minutes late.", incorrect: false },
          { text: "She walked along the promenade, listening to the waves.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r3",
        options: [
          { text: "Exhausted by the steep climb, the hikers rested beside the spring.", incorrect: false },
          { text: "Hoping to catch the early bus, Leo packed his bag the night before.", incorrect: false },
          { text: "Looking through the binoculars, a pod of dolphins appeared near the cape.", incorrect: true, correction: "Looking through the binoculars, we spotted a pod of dolphins near the cape.", explanation: "The dolphins were not looking through binoculars; match the main subject to we." },
          { text: "Surrounded by tall pines, the wooden cabin stayed cool in July.", incorrect: false },
          { text: "Taking a deep breath, Maya stepped onto the concert stage.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r4",
        options: [
          { text: "Painted in bright colours, the mural brightened the whole courtyard.", incorrect: false },
          { text: "Driving along the mountain road, a thick mist covered the valley.", incorrect: true, correction: "Driving along the mountain road, we saw a thick mist covering the valley.", explanation: "A thick mist was not driving; make the driver or passengers the subject of the main clause." },
          { text: "Knowing nobody in the new town, he joined a weekend walking club.", incorrect: false },
          { text: "Stored in a dry attic, the old letters survived in good condition.", incorrect: false },
          { text: "The choir stood in three neat rows, waiting for the pianist's cue.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r5",
        options: [
          { text: "Encouraged by her mentor, she entered her sketches in the contest.", incorrect: false },
          { text: "Arriving at the harbour before dawn, we watched the fishing boats leave.", incorrect: false },
          { text: "Sitting on the park bench, my hat blew into the fountain.", incorrect: true, correction: "Sitting on the park bench, I watched my hat blow into the fountain.", explanation: "My hat was not sitting on the bench; make I the subject of the main clause." },
          { text: "Designed for narrow streets, the electric shuttle turns easily.", incorrect: false },
          { text: "He sat by the window, sketching the outline of the old mill.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r6",
        options: [
          { text: "Written in clear prose, beginners can understand this grammar guide easily.", incorrect: true, correction: "Written in clear prose, this grammar guide is easy for beginners to understand.", explanation: "Beginners were not written in clear prose; make this grammar guide the subject of the main clause." },
          { text: "Checking the map twice, the scouts chose the safer valley path.", incorrect: false },
          { text: "Located beside the central station, the hotel is convenient for travellers.", incorrect: false },
          { text: "Hearing the fire alarm, everyone left the building calmly.", incorrect: false },
          { text: "They walked home slowly, talking about the afternoon exhibition.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r7",
        options: [
          { text: "Inspired by the documentary, several students joined the coastal clean-up.", incorrect: false },
          { text: "Waiting at the traffic lights, the green bus splashed water on my coat.", incorrect: true, correction: "Waiting at the traffic lights, I got splashed by the green bus.", explanation: "The green bus was not waiting at the lights as the speaker; make I the subject." },
          { text: "Packed with warm clothes, the heavy trunk took two people to lift.", incorrect: false },
          { text: "Feeling much better after a rest, she returned to the workshop.", incorrect: false },
          { text: "Born in a fishing village, he has always loved sailing.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r8",
        options: [
          { text: "Driven by strong winds, the sailboat crossed the bay in record time.", incorrect: false },
          { text: "Leaving the warm café, the cold wind hit our faces immediately.", incorrect: true, correction: "Leaving the warm café, we felt the cold wind hit our faces immediately.", explanation: "The cold wind did not leave the café; make we the subject of the main clause." },
          { text: "Trained in first aid, the volunteers handled the minor injury calmly.", incorrect: false },
          { text: "Holding the lantern high, the guide led us down the stone steps.", incorrect: false },
          { text: "Viewed from the ridge, the lake looks like a silver ribbon.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r9",
        options: [
          { text: "Guided by local rangers, the group crossed the marsh before dusk.", incorrect: false },
          { text: "Turning the last page, the novel's ending surprised everyone.", incorrect: true, correction: "Turning the last page, everyone was surprised by the novel's ending.", explanation: "The novel's ending did not turn the page; match the main subject to everyone." },
          { text: "Wrapped in waxed paper, the cheese stayed fresh for days.", incorrect: false },
          { text: "Wishing to avoid the midday heat, they started the hike at six.", incorrect: false },
          { text: "Lost in thought, he walked right past his own front gate.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l3-r10",
        options: [
          { text: "Founded in 1820, the botanical conservatory still welcomes visitors.", incorrect: false },
          { text: "Crossing the narrow footbridge, a loud splash echoed below.", incorrect: true, correction: "Crossing the narrow footbridge, we heard a loud splash below.", explanation: "A loud splash was not crossing the bridge; make we the subject of the main clause." },
          { text: "Satisfied with the final rehearsal, the conductor dismissed the choir.", incorrect: false },
          { text: "Carrying two baskets of apples, she walked slowly up the path.", incorrect: false },
          { text: "Protected by the harbour wall, the small boats rode out the gale.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle participle-clause errors with negative forms, conjunctions, and complex modifiers.",
    items: [
      {
        id: "participles-participial-clauses-l4-r1",
        options: [
          { text: "Not knowing what the delayed announcement meant, passengers waited by the screen.", incorrect: false },
          { text: "Once printed, the conference programmes cannot be edited.", incorrect: false },
          { text: "Although exhausted by the overnight flight, she attended the morning briefing.", incorrect: false },
          { text: "Knowing not whether the mountain pass was open, we phoned the ranger station.", incorrect: true, correction: "Not knowing whether the mountain pass was open, we phoned the ranger station.", explanation: "In a negative participle clause, place Not before the participle (Not knowing)." },
          { text: "The bridge linking the two islands was reinforced with steel arches.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r2",
        options: [
          { text: "While waiting for the ferry, we sketched the outline of the lighthouse.", incorrect: false },
          { text: "Once printing, these archival labels resist water and sunlight.", incorrect: true, correction: "Once printed, these archival labels resist water and sunlight.", explanation: "Use the passive past participle printed after Once because the labels are printed." },
          { text: "Not wishing to interrupt the soloist, the latecomers stood by the door.", incorrect: false },
          { text: "With the fog lifting rapidly, the coastal cliffs came back into view.", incorrect: false },
          { text: "Being thoroughly familiar with the route, she needed no compass.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r3",
        options: [
          { text: "If stored at room temperature, the olive oil keeps its flavour for months.", incorrect: false },
          { text: "The manuscripts donated by the estate were catalogued over six weeks.", incorrect: false },
          { text: "While walking along the pier, a sudden gust blew my scarf into the sea.", incorrect: true, correction: "While walking along the pier, I lost my scarf to a sudden gust.", explanation: "A sudden gust was not walking along the pier; match the main subject to the person walking." },
          { text: "Not having a spare battery, he switched the radio off between updates.", incorrect: false },
          { text: "Though built on a modest budget, the community theatre has fine acoustics.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r4",
        options: [
          { text: "Being delayed by customs checks, the shipment reached the studio a day late.", incorrect: false },
          { text: "When driving in thick coastal mist, drivers must keep their headlights on.", incorrect: false },
          { text: "The regulations governed coastal fishing were revised after the survey.", incorrect: true, correction: "The regulations governing coastal fishing were revised after the survey.", explanation: "Use the active -ing participle governing because the regulations govern fishing." },
          { text: "Not wanting to wake the sleeping child, he closed the gate silently.", incorrect: false },
          { text: "With everyone seated, the moderator opened the afternoon panel.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r5",
        options: [
          { text: "Unless watered regularly, young fruit trees struggle in dry summers.", incorrect: false },
          { text: "Wanting not to miss the morning tide, the crew cast off before five.", incorrect: true, correction: "Not wanting to miss the morning tide, the crew cast off before five.", explanation: "Place Not before the participle (Not wanting), not after it." },
          { text: "The apprentices working on the east gable used traditional lime mortar.", incorrect: false },
          { text: "When viewed from the headland, the bay forms an almost perfect crescent.", incorrect: false },
          { text: "Having no map of the old quarter, we asked a shopkeeper for directions.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r6",
        options: [
          { text: "Although written over a century ago, the essays still feel remarkably fresh.", incorrect: false },
          { text: "The cargo crates storing in the damp warehouse showed signs of mould.", incorrect: true, correction: "The cargo crates stored in the damp warehouse showed signs of mould.", explanation: "Use the passive past participle stored because the crates were stored by someone." },
          { text: "Strictly speaking, that thorny plant belongs to the rose family.", incorrect: false },
          { text: "Not expecting such an early frost, gardeners hurried to cover the vines.", incorrect: false },
          { text: "With the repairs completed ahead of schedule, the ferry resumed service.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r7",
        options: [
          { text: "When examining the ledger under a lamp, several faint entries appeared.", incorrect: true, correction: "When examining the ledger under a lamp, the archivist noticed several faint entries.", explanation: "The faint entries were not examining the ledger; provide the matching human subject." },
          { text: "If handled with care, these porcelain bowls will last another century.", incorrect: false },
          { text: "Not being sure of the address, she checked the confirmation email again.", incorrect: false },
          { text: "The committee, convinced by the new data, approved the bridge upgrade.", incorrect: false },
          { text: "Taking everything into account, the coastal route is the safer choice.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r8",
        options: [
          { text: "Though slightly worn at the edges, the leather binding remains sturdy.", incorrect: false },
          { text: "The technician inspecting the backup generator noticed a loose belt.", incorrect: false },
          { text: "Not having been told of the detour, the lorry reached the closed bridge.", incorrect: false },
          { text: "Unless storing in a sealed container, roasted coffee beans lose aroma quickly.", incorrect: true, correction: "Unless stored in a sealed container, roasted coffee beans lose aroma quickly.", explanation: "Use the passive past participle stored after Unless because the beans are stored." },
          { text: "With the orchestra tuned and ready, the conductor raised her baton.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r9",
        options: [
          { text: "Once calibrated, the acoustic sensors measure vibration with high precision.", incorrect: false },
          { text: "Being not familiar with the local dialect, he asked the host to speak slowly.", incorrect: true, correction: "Not being familiar with the local dialect, he asked the host to speak slowly.", explanation: "Place Not before being in a negative participle clause: Not being familiar." },
          { text: "The volunteers sorting the archival photographs wore cotton gloves.", incorrect: false },
          { text: "Judging from the steady barometer, the weather should stay calm.", incorrect: false },
          { text: "Although delayed by fog, the delegates arrived in time for the keynote.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-clauses-l4-r10",
        options: [
          { text: "When compared with last year's figures, regional attendance has risen steadily.", incorrect: false },
          { text: "The letters written during his Arctic voyage are now in the museum.", incorrect: false },
          { text: "Not having enough daylight left, the hikers pitched camp beside the stream.", incorrect: false },
          { text: "Sorting through the attic boxes, a silver pocket watch fell onto the floor.", incorrect: true, correction: "Sorting through the attic boxes, we saw a silver pocket watch fall onto the floor.", explanation: "A silver pocket watch was not sorting through the boxes; match the main subject to we." },
          { text: "With the storm finally passing, fishing crews returned to the harbour.", incorrect: false },
        ],
      },
    ],
  },
];
