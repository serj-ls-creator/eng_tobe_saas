import type { MistakeLevel } from "@/data/grammar/types";

export const perfectParticiplesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Form the active perfect participle with having + past participle.",
    items: [
      {
        id: "participles-perfect-participles-l1-r1",
        options: [
          { text: "Having finished her work, Maya went home.", incorrect: false },
          { text: "Having packed her bag, she left the hotel.", incorrect: false },
          { text: "Having checked the tickets, we went inside.", incorrect: false },
          { text: "Having ate lunch, we returned to the museum.", incorrect: true, correction: "Having eaten lunch, we returned to the museum.", explanation: "Use the past participle eaten after having (eat → ate → eaten)." },
          { text: "Having locked the gate, he walked to the bus stop.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r2",
        options: [
          { text: "Having finish the essay, Leo closed his laptop.", incorrect: true, correction: "Having finished the essay, Leo closed his laptop.", explanation: "Use the past participle finished after having." },
          { text: "Having watered the plants, she sat on the bench.", incorrect: false },
          { text: "Having read the map, they chose the river path.", incorrect: false },
          { text: "Having bought two loaves, he walked back home.", incorrect: false },
          { text: "Having rested for an hour, the hikers felt ready.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r3",
        options: [
          { text: "Having saved enough money, she booked a train ticket.", incorrect: false },
          { text: "Having washed the dishes, we made a pot of tea.", incorrect: false },
          { text: "Having wrote the postcard, he put a stamp on it.", incorrect: true, correction: "Having written the postcard, he put a stamp on it.", explanation: "Use the past participle written after having (write → wrote → written)." },
          { text: "Having visited the gallery, they walked through the park.", incorrect: false },
          { text: "Having turned off the lights, she locked the studio.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r4",
        options: [
          { text: "Having saw the dark clouds, we took our umbrellas.", incorrect: true, correction: "Having seen the dark clouds, we took our umbrellas.", explanation: "Use the past participle seen after having (see → saw → seen)." },
          { text: "Having completed the project, the students celebrated.", incorrect: false },
          { text: "Having cleaned the brushes, the painter left the room.", incorrect: false },
          { text: "Having heard the announcement, they moved to gate four.", incorrect: false },
          { text: "Having found his keys, Tom hurried to his car.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r5",
        options: [
          { text: "Having cooked dinner, she set four plates on the table.", incorrect: false },
          { text: "Having studied the rules, we started the board game.", incorrect: false },
          { text: "Having paid for the coffee, he picked up his tray.", incorrect: false },
          { text: "Having waited for twenty minutes, they caught the tram.", incorrect: false },
          { text: "Having took the wrong bus, she arrived ten minutes late.", incorrect: true, correction: "Having taken the wrong bus, she arrived ten minutes late.", explanation: "Use the past participle taken after having (take → took → taken)." },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r6",
        options: [
          { text: "Having closed the window, he turned on the lamp.", incorrect: false },
          { text: "Having went to the market early, we bought fresh figs.", incorrect: true, correction: "Having gone to the market early, we bought fresh figs.", explanation: "Use the past participle gone after having (go → went → gone)." },
          { text: "Having answered every email, she stepped outside for air.", incorrect: false },
          { text: "Having crossed the bridge, we saw the old bakery.", incorrect: false },
          { text: "Having sorted the books, he placed them on the shelf.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r7",
        options: [
          { text: "Having spoke to the guide, we walked toward the tower.", incorrect: true, correction: "Having spoken to the guide, we walked toward the tower.", explanation: "Use the past participle spoken after having (speak → spoke → spoken)." },
          { text: "Having reached the top of the hill, they took a photo.", incorrect: false },
          { text: "Having repaired the fence, the farmer led the sheep inside.", incorrect: false },
          { text: "Having tasted the soup, she added a little pepper.", incorrect: false },
          { text: "Having folded the blankets, he put them in the chest.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r8",
        options: [
          { text: "Having printed the boarding pass, I put it in my pocket.", incorrect: false },
          { text: "Having walked five kilometres, we stopped at a café.", incorrect: false },
          { text: "Having drank his tea, he picked up his briefcase.", incorrect: true, correction: "Having drunk his tea, he picked up his briefcase.", explanation: "Use the past participle drunk after having (drink → drank → drunk)." },
          { text: "Having met his cousin at the station, he carried her bag.", incorrect: false },
          { text: "Having learned the melody, the choir sang it together.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r9",
        options: [
          { text: "Having opened the curtains, she noticed the frost outside.", incorrect: false },
          { text: "Having gave his sister a map, he wished her a safe trip.", incorrect: true, correction: "Having given his sister a map, he wished her a safe trip.", explanation: "Use the past participle given after having (give → gave → given)." },
          { text: "Having waited for the rain to stop, we cycled home.", incorrect: false },
          { text: "Having counted the chairs, they arranged them in rows.", incorrect: false },
          { text: "Having tried the new recipe, we wrote it in our notebook.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l1-r10",
        options: [
          { text: "Having parked the bicycle, he locked it to the rack.", incorrect: false },
          { text: "Having chosen a quiet table, they ordered lunch.", incorrect: false },
          { text: "Having forgot her umbrella, she bought a small one nearby.", incorrect: true, correction: "Having forgotten her umbrella, she bought a small one nearby.", explanation: "Use the past participle forgotten after having (forget → forgot → forgotten)." },
          { text: "Having brushed the mud off his boots, he stepped inside.", incorrect: false },
          { text: "Having finished the chapter, Maya turned off her light.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish active (having done) from passive (having been done) perfect participles.",
    items: [
      {
        id: "participles-perfect-participles-l2-r1",
        options: [
          { text: "Having been invited to the ceremony, we bought smart coats.", incorrect: false },
          { text: "Having been warned about the ice, the drivers slowed down.", incorrect: false },
          { text: "Having checked the ferry timetable, she booked an early seat.", incorrect: false },
          { text: "Having been finish the report, he emailed it to the manager.", incorrect: true, correction: "Having finished the report, he emailed it to the manager.", explanation: "Use the active form having finished because he completed the report himself." },
          { text: "Having been repaired last week, the old clock keeps good time.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r2",
        options: [
          { text: "Having been given clear directions, we found the studio easily.", incorrect: false },
          { text: "Having been packed her suitcase, she called for a taxi.", incorrect: true, correction: "Having packed her suitcase, she called for a taxi.", explanation: "She packed the suitcase herself, so use the active form Having packed." },
          { text: "Having been trained in first aid, the guides handled the fall calmly.", incorrect: false },
          { text: "Having arrived twenty minutes early, they ordered coffee.", incorrect: false },
          { text: "Having been painted in spring, the shutters looked bright.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r3",
        options: [
          { text: "Having been told that the bridge was closed, we took the ferry.", incorrect: false },
          { text: "Having measured the doorway, the carpenter ordered the oak frame.", incorrect: false },
          { text: "Having warned about the heavy gale, the fishing boats stayed in port.", incorrect: true, correction: "Having been warned about the heavy gale, the fishing boats stayed in port.", explanation: "The boats received the warning, so use the passive form Having been warned." },
          { text: "Having been cleaned thoroughly, the lab was ready for visitors.", incorrect: false },
          { text: "Having saved his files, he shut down the office computer.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r4",
        options: [
          { text: "Having been invite to speak at the conference, she prepared slides.", incorrect: true, correction: "Having been invited to speak at the conference, she prepared slides.", explanation: "Use the past participle invited after having been." },
          { text: "Having locked all the windows, the caretaker left at six.", incorrect: false },
          { text: "Having been delayed by fog, the morning train arrived at ten.", incorrect: false },
          { text: "Having practised the piece all month, Leo felt confident.", incorrect: false },
          { text: "Having been stored in a dry cellar, the maps stayed intact.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r5",
        options: [
          { text: "Having been offered a scholarship, she moved to Edinburgh.", incorrect: false },
          { text: "Having written down the phone number, I put the card in my bag.", incorrect: false },
          { text: "Having been reminded twice, he finally returned the library book.", incorrect: false },
          { text: "Having inspected by engineers, the stone viaduct reopened today.", incorrect: true, correction: "Having been inspected by engineers, the stone viaduct reopened today.", explanation: "Use the passive form Having been inspected because the viaduct was inspected." },
          { text: "Having spent the morning on the beach, we walked into town.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r6",
        options: [
          { text: "Having been chosen as team captain, Maya thanked everyone.", incorrect: false },
          { text: "Having been locked the front door, we walked to the station.", incorrect: true, correction: "Having locked the front door, we walked to the station.", explanation: "We did the action ourselves, so use the active form Having locked." },
          { text: "Having been rescued from the storm, the hikers warmed up by the fire.", incorrect: false },
          { text: "Having read the notice on the door, they waited outside.", incorrect: false },
          { text: "Having been built in 1910, the theatre needed new seating.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r7",
        options: [
          { text: "Having asked to bring a dish, he baked an apple pie.", incorrect: true, correction: "Having been asked to bring a dish, he baked an apple pie.", explanation: "Someone asked him, so use the passive form Having been asked." },
          { text: "Having checked every tyre, the cyclist rode down the lane.", incorrect: false },
          { text: "Having been shown to their seats, the guests opened the programme.", incorrect: false },
          { text: "Having finished his coffee, he asked for the bill.", incorrect: false },
          { text: "Having been translated into French, the guide reached more readers.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r8",
        options: [
          { text: "Having been advised to pack warm clothes, we brought wool sweaters.", incorrect: false },
          { text: "Having crossed the narrow canal, they reached the market square.", incorrect: false },
          { text: "Having been sent the wrong parcel, the customer called support.", incorrect: false },
          { text: "Having been bought two tickets, they queued at the museum entrance.", incorrect: true, correction: "Having bought two tickets, they queued at the museum entrance.", explanation: "They bought the tickets themselves, so use the active form Having bought." },
          { text: "Having been closed for two months, the bridge finally reopened.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r9",
        options: [
          { text: "Having been praised by the judges, the young pianist smiled.", incorrect: false },
          { text: "Having been write in simple English, the leaflet was easy to read.", incorrect: true, correction: "Having been written in simple English, the leaflet was easy to read.", explanation: "Use the past participle written after having been." },
          { text: "Having heard the weather forecast, we cancelled the boat trip.", incorrect: false },
          { text: "Having been left outside overnight, the bench was covered in frost.", incorrect: false },
          { text: "Having packed the picnic basket, she called the children.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l2-r10",
        options: [
          { text: "Having rested at the mountain hut, the group continued upward.", incorrect: false },
          { text: "Having been awarded first prize, he thanked his music teacher.", incorrect: false },
          { text: "Having been cleaned the studio, she put the brushes away.", incorrect: true, correction: "Having cleaned the studio, she put the brushes away.", explanation: "Use the active form Having cleaned because she cleaned the studio herself." },
          { text: "Having been informed of the delay, passengers waited in the café.", incorrect: false },
          { text: "Having taken off his wet coat, he hung it near the stove.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Match the subject of a perfect participle clause with the subject of the main clause.",
    items: [
      {
        id: "participles-perfect-participles-l3-r1",
        options: [
          { text: "Having finished the test early, I checked every answer twice.", incorrect: false },
          { text: "Having been warned about the tide, the sailors moved the boats higher.", incorrect: false },
          { text: "Having finished the test, the school bell rang loudly.", incorrect: true, correction: "Having finished the test, I heard the school bell ring loudly.", explanation: "The person who finished the test must also be the subject of the main clause (I, not the school bell)." },
          { text: "Having missed the morning ferry, they waited two hours for the next boat.", incorrect: false },
          { text: "Having been restored by specialists, the portrait returned to the gallery.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r2",
        options: [
          { text: "Having read the instructions carefully, she assembled the desk alone.", incorrect: false },
          { text: "Having packed all the crates, the delivery van finally arrived.", incorrect: true, correction: "Having packed all the crates, we watched the delivery van finally arrive.", explanation: "The delivery van did not pack the crates; make the people who packed them the subject of the main clause." },
          { text: "Having been invited to the workshop, Daniel brought his sketchbook.", incorrect: false },
          { text: "Having walked through the old quarter, we stopped for lunch by the port.", incorrect: false },
          { text: "Having lost his locker key, he asked the caretaker for a spare.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r3",
        options: [
          { text: "Having checked the oil and tyres, they set off before sunrise.", incorrect: false },
          { text: "Having been given a second chance, the team played much better.", incorrect: false },
          { text: "Having cooked a warm meal, the guests arrived right on time.", incorrect: true, correction: "Having cooked a warm meal, we welcomed the guests right on time.", explanation: "The guests did not cook the meal; match the main subject to the person who cooked." },
          { text: "Having lived in Lisbon for three years, he speaks Portuguese fluently.", incorrect: false },
          { text: "Having signed the guest book, the visitors toured the conservatory.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r4",
        options: [
          { text: "Having switched off the lights, the room became completely dark.", incorrect: true, correction: "Having switched off the lights, she left the room completely dark.", explanation: "The room did not switch off the lights; make the person who did it the main subject." },
          { text: "Having been told that the road was flooded, the coach took the high pass.", incorrect: false },
          { text: "Having saved every receipt, the treasurer balanced the accounts quickly.", incorrect: false },
          { text: "Having climbed to the ridge, we could see three islands on the horizon.", incorrect: false },
          { text: "Having been trained on the new software, the interns worked independently.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r5",
        options: [
          { text: "Having watered all the balcony plants, I sat down with a book.", incorrect: false },
          { text: "Having been delayed by snow, the musicians hurried straight onto the stage.", incorrect: false },
          { text: "Having painted the garden fence, the afternoon sun dried it quickly.", incorrect: true, correction: "Having painted the garden fence, he let the afternoon sun dry it quickly.", explanation: "The afternoon sun did not paint the fence; make the painter the subject of the main clause." },
          { text: "Having forgotten his reading glasses, he asked his colleague to read the label.", incorrect: false },
          { text: "Having checked the weather forecast, we packed waterproof jackets.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r6",
        options: [
          { text: "Having locked the workshop, the rain began to fall heavily.", incorrect: true, correction: "Having locked the workshop, he noticed the rain beginning to fall heavily.", explanation: "The rain did not lock the workshop; match the main subject to the person who locked it." },
          { text: "Having been notified of the schedule change, the students arrived at ten.", incorrect: false },
          { text: "Having practised the speech three times, Maya felt much calmer.", incorrect: false },
          { text: "Having bought fresh herbs at the market, we made soup for dinner.", incorrect: false },
          { text: "Having been built with local granite, the harbour wall resisted the gale.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r7",
        options: [
          { text: "Having written the final chapter, the author sent it to her editor.", incorrect: false },
          { text: "Having opened the old chest, three bundles of letters lay inside.", incorrect: true, correction: "Having opened the old chest, we found three bundles of letters inside.", explanation: "The bundles of letters did not open the chest; make the person opening it the subject." },
          { text: "Having been asked for feedback, the committee submitted detailed notes.", incorrect: false },
          { text: "Having spent the whole morning cycling, they were ready for a rest.", incorrect: false },
          { text: "Having reviewed the ledger, the auditor spotted a minor error.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r8",
        options: [
          { text: "Having tuned her violin, she waited for the conductor's signal.", incorrect: false },
          { text: "Having been promised extra funding, the library ordered new shelves.", incorrect: false },
          { text: "Having washed the kitchen floor, our muddy boots ruined it immediately.", incorrect: true, correction: "Having washed the kitchen floor, we ruined it immediately with our muddy boots.", explanation: "Our muddy boots did not wash the floor; match the main subject to we." },
          { text: "Having realised that the train was express, they stayed in their seats.", incorrect: false },
          { text: "Having studied the chart, the captain adjusted the ferry's course.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r9",
        options: [
          { text: "Having completed the safety briefing, the climbers roped up together.", incorrect: false },
          { text: "Having parked the van behind the hall, the side door was unlocked.", incorrect: true, correction: "Having parked the van behind the hall, he unlocked the side door.", explanation: "The side door did not park the van; make the driver the subject of the main clause." },
          { text: "Having been photographed in natural light, the frescoes looked vivid.", incorrect: false },
          { text: "Having heard the whistle, the passengers stepped back from the edge.", incorrect: false },
          { text: "Having saved enough for a deposit, they rented a flat near the park.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l3-r10",
        options: [
          { text: "Having finished breakfast early, we walked down to the harbour.", incorrect: false },
          { text: "Having been cleared of fallen branches, the forest trail reopened.", incorrect: false },
          { text: "Having posted the invitations, replies started arriving two days later.", incorrect: true, correction: "Having posted the invitations, we started receiving replies two days later.", explanation: "Replies did not post the invitations; match the main subject to the sender." },
          { text: "Having tested every microphone, the technician gave a thumbs-up.", incorrect: false },
          { text: "Having worked on the project all spring, she felt proud of the result.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle negative perfect participle, subject-agreement, and irregular participle errors in complex clauses.",
    items: [
      {
        id: "participles-perfect-participles-l4-r1",
        options: [
          { text: "Not having received a confirmation email, she called the booking office.", incorrect: false },
          { text: "Not having been informed of the detour, several drivers reached the closed bridge.", incorrect: false },
          { text: "Having swum across the channel in cold water, the athlete wrapped up in blankets.", incorrect: false },
          { text: "Having not finished the audit on Friday, the team worked through Saturday morning.", incorrect: true, correction: "Not having finished the audit on Friday, the team worked through Saturday morning.", explanation: "In a negative perfect participle clause, place Not before having (Not having finished)." },
          { text: "Having been rigorously tested in coastal winds, the turbine was cleared for service.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r2",
        options: [
          { text: "Having lain in the damp cellar for decades, the ledger's pages were fragile.", incorrect: false },
          { text: "Having been thoroughly briefed by legal counsel, the negotiators entered the hall.", incorrect: false },
          { text: "Having carefully verified every date, the manuscript went to the printer.", incorrect: true, correction: "Having carefully verified every date, the editors sent the manuscript to the printer.", explanation: "The manuscript did not verify the dates; make the editors the subject of the main clause." },
          { text: "Not having anticipated such heavy snowfall, the council ran low on grit.", incorrect: false },
          { text: "Having borne the brunt of three winter gales, the wooden pier needed repairs.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r3",
        options: [
          { text: "Having not been told that the gallery was closed, we walked all the way there.", incorrect: true, correction: "Not having been told that the gallery was closed, we walked all the way there.", explanation: "Put Not at the beginning of a negative passive perfect participle: Not having been told." },
          { text: "Having already begun the translation, he declined the second commission.", incorrect: false },
          { text: "Having been carefully packed in padded crates, the instruments survived the voyage.", incorrect: false },
          { text: "Not having a spare key, the caretaker had to wait for the locksmith.", incorrect: false },
          { text: "Having drunk the last of their water, the hikers descended toward the spring.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r4",
        options: [
          { text: "Having been chosen for the solo, the violinist practised four hours a day.", incorrect: false },
          { text: "Having sunk to the bottom of the shallow cove, the divers located the anchor.", incorrect: true, correction: "Having sunk to the bottom of the shallow cove, the anchor was located by the divers.", explanation: "The anchor sank, not the divers; make the anchor the subject of the main clause." },
          { text: "Not having slept well on the overnight ferry, we took a quiet afternoon.", incorrect: false },
          { text: "Having spoken with both witnesses, the inspector drafted her summary.", incorrect: false },
          { text: "Having been overlooked in the first edition, those letters appear in the appendix.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r5",
        options: [
          { text: "Having been warned repeatedly about the rocks, the skipper stayed clear of the reef.", incorrect: false },
          { text: "Having laid on the sunlit bench all afternoon, the cat stretched lazily.", incorrect: true, correction: "Having lain on the sunlit bench all afternoon, the cat stretched lazily.", explanation: "For resting or reclining, use the past participle lain (lie → lay → lain), not laid." },
          { text: "Not having checked the tide tables, they were surprised by the rising water.", incorrect: false },
          { text: "Having torn his sleeve on a rusty nail, he patched it that evening.", incorrect: false },
          { text: "Having been funded by local donors, the clinic opened without debt.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r6",
        options: [
          { text: "Having shrunk slightly in the wash, the linen curtains hung an inch higher.", incorrect: false },
          { text: "Not having been given clear instructions, the volunteers paused to ask.", incorrect: false },
          { text: "Having not seen the sign at the junction, we drove two miles past the turn.", incorrect: true, correction: "Not having seen the sign at the junction, we drove two miles past the turn.", explanation: "Place Not before having in a negative perfect participle: Not having seen." },
          { text: "Having frozen solid overnight, the garden pond looked like a mirror.", incorrect: false },
          { text: "Having been verified by two laboratories, the findings were published in June.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r7",
        options: [
          { text: "Having been translated into six languages, the playwright's work gained a wide following.", incorrect: false },
          { text: "Having rung the bell three times without an answer, the visitors left a note.", incorrect: false },
          { text: "Having carefully restored the clockwork, the glass display case held the antique timepiece again.", incorrect: true, correction: "Having carefully restored the clockwork, the specialists placed the antique timepiece back in the glass display case.", explanation: "The glass display case did not restore the clockwork; make the specialists the subject of the main clause." },
          { text: "Not having brought enough cash for the toll, they turned back at the bridge.", incorrect: false },
          { text: "Having been struck by lightning in May, the oak tree showed a deep scar.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r8",
        options: [
          { text: "Having woven the willow basket by hand, she gave it to her neighbour.", incorrect: false },
          { text: "Having been swore in as mayor, he outlined his transit plan.", incorrect: true, correction: "Having been sworn in as mayor, he outlined his transit plan.", explanation: "The past participle of swear is sworn (swear → swore → sworn)." },
          { text: "Not having heard from the courier by noon, I checked the tracking link.", incorrect: false },
          { text: "Having been preserved in peat for centuries, the wooden bowl was intact.", incorrect: false },
          { text: "Having risen steadily all week, the river finally crested on Friday.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r9",
        options: [
          { text: "Having been woken by the early bell, the guests gathered for breakfast.", incorrect: false },
          { text: "Not having been invited to the private preview, reporters waited outside.", incorrect: false },
          { text: "Having not kept a backup copy, he had to retype the entire appendix.", incorrect: true, correction: "Not having kept a backup copy, he had to retype the entire appendix.", explanation: "Place Not before having (Not having kept), not between having and kept." },
          { text: "Having flown through thick cloud for an hour, the plane broke into clear sky.", incorrect: false },
          { text: "Having been built to withstand winter gales, the lighthouse needed few repairs.", incorrect: false },
        ],
      },
      {
        id: "participles-perfect-participles-l4-r10",
        options: [
          { text: "Having been forbidden to enter the east wing, visitors stayed in the courtyard.", incorrect: false },
          { text: "Having trodden that mountain path for years, the shepherd knew every bend.", incorrect: false },
          { text: "Not having been trained on the new press, the apprentice asked for guidance.", incorrect: false },
          { text: "Having drew up the final blueprint, the architect presented it to the council.", incorrect: true, correction: "Having drawn up the final blueprint, the architect presented it to the council.", explanation: "Use the past participle drawn after having (draw → drew → drawn)." },
          { text: "Having been delayed by customs checks, the shipment arrived a day late.", incorrect: false },
        ],
      },
    ],
  },
];
