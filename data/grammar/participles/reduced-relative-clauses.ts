import type { MistakeLevel } from "@/data/grammar/types";

export const reducedRelativeClausesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Shorten active relative clauses with -ing and passive relative clauses with past participles.",
    items: [
      {
        id: "participles-reduced-relative-clauses-l1-r1",
        options: [
          { text: "The woman waiting at the bus stop is my neighbour.", incorrect: false },
          { text: "The meal prepared by Leo was warm and fresh.", incorrect: false },
          { text: "The boy wearing a blue coat is my brother.", incorrect: false },
          { text: "The article wrote by Sam was very useful.", incorrect: true, correction: "The article written by Sam was very useful.", explanation: "Use the past participle written in a passive reduced relative clause." },
          { text: "People living in this area can use the park.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r2",
        options: [
          { text: "The man lives upstairs is a pastry chef.", incorrect: true, correction: "The man living upstairs is a pastry chef.", explanation: "Do not delete who before a finite verb; use the -ing reduction living." },
          { text: "The documents sent yesterday have already arrived.", incorrect: false },
          { text: "The food served at this café is always fresh.", incorrect: false },
          { text: "The girl sitting by the window is reading a map.", incorrect: false },
          { text: "The paintings stolen last year have been found.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r3",
        options: [
          { text: "The students waiting outside are in my English class.", incorrect: false },
          { text: "The cake baked by my aunt tasted delicious.", incorrect: false },
          { text: "The train arriving on platform two goes to Bath.", incorrect: false },
          { text: "The photos taking on holiday are on the table.", incorrect: true, correction: "The photos taken on holiday are on the table.", explanation: "Use the past participle taken because the photos were taken by someone." },
          { text: "Anyone wanting a map can take one at the desk.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r4",
        options: [
          { text: "The woman works at the bakery speaks three languages.", incorrect: true, correction: "The woman working at the bakery speaks three languages.", explanation: "Change works to working when reducing who works." },
          { text: "The letters delivered this morning came from Lisbon.", incorrect: false },
          { text: "The child holding a yellow balloon is my nephew.", incorrect: false },
          { text: "The bridges built of granite have lasted for centuries.", incorrect: false },
          { text: "Visitors staying at the inn get free parking.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r5",
        options: [
          { text: "The books placed on the top shelf are dictionaries.", incorrect: false },
          { text: "The man carrying a brown suitcase is our guide.", incorrect: false },
          { text: "The coffee grown in that valley has a rich flavour.", incorrect: false },
          { text: "The children playing in the garden are very noisy.", incorrect: false },
          { text: "The songs sang by the choir were written in 1820.", incorrect: true, correction: "The songs sung by the choir were written in 1820.", explanation: "Use the past participle sung in a passive reduced relative clause." },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r6",
        options: [
          { text: "The path leading to the lighthouse is quite steep.", incorrect: false },
          { text: "The parcel wrapping in brown paper belongs to Mia.", incorrect: true, correction: "The parcel wrapped in brown paper belongs to Mia.", explanation: "Use the past participle wrapped because the parcel was wrapped by someone." },
          { text: "Students living near campus often walk to class.", incorrect: false },
          { text: "The bicycles parked beside the gate are locked.", incorrect: false },
          { text: "The musician playing the cello comes from Prague.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r7",
        options: [
          { text: "The bus goes to the airport leaves every twenty minutes.", incorrect: true, correction: "The bus going to the airport leaves every twenty minutes.", explanation: "Change goes to going when reducing that goes." },
          { text: "The chairs painted dark green belong on the terrace.", incorrect: false },
          { text: "The boy standing near the door is waiting for his sister.", incorrect: false },
          { text: "The bread sold at that shop is baked every morning.", incorrect: false },
          { text: "People travelling with heavy luggage can use the lift.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r8",
        options: [
          { text: "The flowers planted along the wall bloomed in May.", incorrect: false },
          { text: "The tourist asking for directions had lost her map.", incorrect: false },
          { text: "The coats left in the hallway belong to our guests.", incorrect: false },
          { text: "The postcard sending from Rome arrived this morning.", incorrect: true, correction: "The postcard sent from Rome arrived this morning.", explanation: "Use the past participle sent for passive meaning." },
          { text: "The dog sleeping under the bench belongs to the baker.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r9",
        options: [
          { text: "The river flowing past our town is very clean.", incorrect: false },
          { text: "The guests arrive by ferry can walk up to the hotel.", incorrect: true, correction: "The guests arriving by ferry can walk up to the hotel.", explanation: "Use arriving (-ing) when reducing who arrive." },
          { text: "The dishes washed after dinner were put on the rack.", incorrect: false },
          { text: "The girl wearing a red scarf won first prize.", incorrect: false },
          { text: "The rules printed on the ticket are easy to follow.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l1-r10",
        options: [
          { text: "The house built on the hill overlooks the bay.", incorrect: false },
          { text: "The students studying in the library need quiet.", incorrect: false },
          { text: "The apples picked this morning taste sweet and crisp.", incorrect: false },
          { text: "The story wrote by our teacher made everyone laugh.", incorrect: true, correction: "The story written by our teacher made everyone laugh.", explanation: "Use the past participle written (write → wrote → written) for passive meaning." },
          { text: "The passengers waiting for the tram checked the timetable.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Avoid repeating the subject with a pronoun and choose the right participle form.",
    items: [
      {
        id: "participles-reduced-relative-clauses-l2-r1",
        options: [
          { text: "The oak table repaired by our carpenter looks brand new.", incorrect: false },
          { text: "The volunteers sorting the donated books worked until noon.", incorrect: false },
          { text: "The report prepared by the finance team was very clear.", incorrect: false },
          { text: "The woman standing there she is our tour guide.", incorrect: true, correction: "The woman standing there is our tour guide.", explanation: "Do not repeat the subject with she after a reduced relative clause." },
          { text: "Anyone bringing a bicycle can lock it in the courtyard.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r2",
        options: [
          { text: "The letters sent last Tuesday have finally arrived.", incorrect: false },
          { text: "The documents printed this morning they are on your desk.", incorrect: true, correction: "The documents printed this morning are on your desk.", explanation: "Remove the repeated subject pronoun they after the reduced relative clause." },
          { text: "The hikers climbing the northern trail saw two wild deer.", incorrect: false },
          { text: "The museum opened in 1920 attracts thousands of visitors.", incorrect: false },
          { text: "The coffee served in the lobby is roasted locally.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r3",
        options: [
          { text: "The boy riding the silver bicycle lives at the end of the lane.", incorrect: false },
          { text: "The scarves knitted by my grandmother are remarkably warm.", incorrect: false },
          { text: "The man carried two heavy crates asked where the lift was.", incorrect: true, correction: "The man carrying two heavy crates asked where the lift was.", explanation: "Use the active -ing participle carrying because the man was carrying the crates." },
          { text: "The passengers waiting for the ferry drank hot tea.", incorrect: false },
          { text: "The notes written in pencil were easy to erase.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r4",
        options: [
          { text: "The students sitting in the back row they couldn't see the screen.", incorrect: true, correction: "The students sitting in the back row couldn't see the screen.", explanation: "Do not repeat the subject The students with the pronoun they." },
          { text: "The meals cooked in the hostel kitchen are fresh and affordable.", incorrect: false },
          { text: "The bridge connecting the two islands was reinforced last autumn.", incorrect: false },
          { text: "Visitors hoping to tour the tower should book tickets online.", incorrect: false },
          { text: "The parcel left by the front door belongs to my flatmate.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r5",
        options: [
          { text: "The chef tasting the tomato soup added a pinch of salt.", incorrect: false },
          { text: "The antique clock repaired yesterday keeps accurate time.", incorrect: false },
          { text: "People living along the coast are used to strong winds.", incorrect: false },
          { text: "The bread baking by the corner bakery sold out before ten.", incorrect: true, correction: "The bread baked by the corner bakery sold out before ten.", explanation: "Use the passive past participle baked because the bread was baked by the bakery." },
          { text: "The boat tied to the wooden pier belongs to my uncle.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r6",
        options: [
          { text: "The mechanic checking the brakes found a worn cable.", incorrect: false },
          { text: "The technician tested the generator he noticed a loose belt.", incorrect: true, correction: "The technician testing the generator noticed a loose belt.", explanation: "Use the -ing reduction testing and do not repeat the subject with he." },
          { text: "The essays submitted before Friday will be graded first.", incorrect: false },
          { text: "The trees planted beside the canal provide welcome shade.", incorrect: false },
          { text: "The nurse caring for my grandfather spoke very gently.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r7",
        options: [
          { text: "The vase breaking during the move was repaired by a specialist.", incorrect: true, correction: "The vase broken during the move was repaired by a specialist.", explanation: "Use the past participle broken because the vase was broken during the move." },
          { text: "The guests arriving on the afternoon train will dine at seven.", incorrect: false },
          { text: "The map lying on the desk shows all the forest paths.", incorrect: false },
          { text: "The instructions printed on the box are easy to follow.", incorrect: false },
          { text: "The musician playing the violin has toured across Europe.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r8",
        options: [
          { text: "The road winding through the valley offers lovely views.", incorrect: false },
          { text: "The furniture bought at the auction needed minor polishing.", incorrect: false },
          { text: "The boy talked to the librarian he is looking for an atlas.", incorrect: true, correction: "The boy talking to the librarian is looking for an atlas.", explanation: "Use talking (-ing) for the active action and do not repeat the subject with he." },
          { text: "The photos taken at sunrise looked crisp and colourful.", incorrect: false },
          { text: "The children playing near the fountain laughed loudly.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r9",
        options: [
          { text: "The guide leading our group knew every alley in the old town.", incorrect: false },
          { text: "The package sending to the wrong street returned this morning.", incorrect: true, correction: "The package sent to the wrong street returned this morning.", explanation: "Use the past participle sent for passive meaning." },
          { text: "The students preparing for the exam stayed in the library.", incorrect: false },
          { text: "The sweaters knitted from local wool are sold at the market.", incorrect: false },
          { text: "The train leaving at six stops at every coastal village.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l2-r10",
        options: [
          { text: "The sign hanging above the door was painted by hand.", incorrect: false },
          { text: "The coins found beneath the floorboards dated from 1740.", incorrect: false },
          { text: "The woman speaking on the radio is a marine biologist.", incorrect: false },
          { text: "The suitcase leaving by the reception desk it belongs to Mr Lee.", incorrect: true, correction: "The suitcase left by the reception desk belongs to Mr Lee.", explanation: "Use the passive past participle left and omit the repeated pronoun it." },
          { text: "The apples grown in this orchard are exported every autumn.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Recognise when a relative clause cannot be reduced by simply deleting who, which, or that.",
    items: [
      {
        id: "participles-reduced-relative-clauses-l3-r1",
        options: [
          { text: "The guest who booked the corner room arrived before noon.", incorrect: false },
          { text: "The parcel we ordered on Monday arrived before breakfast.", incorrect: false },
          { text: "The books donated by local families filled three new shelves.", incorrect: false },
          { text: "The person called you earlier is waiting in reception.", incorrect: true, correction: "The person who called you earlier is waiting in reception.", explanation: "Do not drop who before a single completed past verb (called you); it makes the clause look passive." },
          { text: "Passengers travelling with bicycles should use the rear carriage.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r2",
        options: [
          { text: "The chef who trained in Lyon opened a small bistro here.", incorrect: false },
          { text: "The cyclist won yesterday's stage lives in our town.", incorrect: true, correction: "The cyclist who won yesterday's stage lives in our town.", explanation: "Keep who before a completed past active verb (won); you cannot reduce it by deleting who." },
          { text: "The wooden bench I sat on was still damp from the rain.", incorrect: false },
          { text: "The exhibition opened last Friday has already drawn huge crowds.", incorrect: false },
          { text: "Anyone needing extra paper can take some from the side table.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r3",
        options: [
          { text: "The report that arrived this morning contained updated figures.", incorrect: false },
          { text: "The museum we visited yesterday has a fine collection of maps.", incorrect: false },
          { text: "The visitor arrived on the morning boat forgot his umbrella.", incorrect: true, correction: "The visitor who arrived on the morning boat forgot his umbrella.", explanation: "Do not delete who before a completed past active verb (arrived); use who arrived or arriving." },
          { text: "The chairs arranged around the stage are for the choir.", incorrect: false },
          { text: "The ferry crossing the strait operates even in moderate swell.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r4",
        options: [
          { text: "The student answered every bonus question received a book token.", incorrect: true, correction: "The student who answered every bonus question received a book token.", explanation: "Keep who before the active past verb answered so the sentence stays grammatical." },
          { text: "The coat I bought last winter is warm enough for January.", incorrect: false },
          { text: "The houses overlooking the harbour are painted white and blue.", incorrect: false },
          { text: "The parcels delivered before noon were signed for by the clerk.", incorrect: false },
          { text: "The friend who lent me this dictionary lives near the park.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r5",
        options: [
          { text: "The artist who painted that mural grew up in this neighbourhood.", incorrect: false },
          { text: "The recipe she shared with us uses fresh rosemary and garlic.", incorrect: false },
          { text: "The letters written in 1890 are kept in a dry vault.", incorrect: false },
          { text: "The driver missed the turn had to reverse down the narrow lane.", incorrect: true, correction: "The driver who missed the turn had to reverse down the narrow lane.", explanation: "Do not remove who before a finite past active verb like missed." },
          { text: "The volunteers clearing the coastal path wore bright vests.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r6",
        options: [
          { text: "The laptop I ordered online arrived two days early.", incorrect: false },
          { text: "The neighbour watered our plants while we were away is a botanist.", incorrect: true, correction: "The neighbour who watered our plants while we were away is a botanist.", explanation: "Keep who before the active past verb watered." },
          { text: "The road being repaired this week will reopen on Monday.", incorrect: false },
          { text: "The students attending the afternoon seminar received handouts.", incorrect: false },
          { text: "The bridge designed by a local engineer won an award.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r7",
        options: [
          { text: "The guest brought the lemon cake works at the corner bakery.", incorrect: true, correction: "The guest who brought the lemon cake works at the corner bakery.", explanation: "Do not omit who before a past active verb (brought)." },
          { text: "The song we heard on the radio was recorded in 1972.", incorrect: false },
          { text: "The trees bordering the meadow turn golden in October.", incorrect: false },
          { text: "The manuscripts stored in the cellar survived the fire.", incorrect: false },
          { text: "The technician who fixed the printer left a spare cartridge.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r8",
        options: [
          { text: "The ferry that left at six encountered thick fog outside the bay.", incorrect: false },
          { text: "The camera I borrowed from my uncle takes sharp night photos.", incorrect: false },
          { text: "The climber reached the summit first carried a small weather sensor.", incorrect: true, correction: "The climber who reached the summit first carried a small weather sensor.", explanation: "Keep who before the completed past active verb reached." },
          { text: "The coats hanging in the cloakroom belong to visiting musicians.", incorrect: false },
          { text: "The invoices checked by the auditor were filed in folder two.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r9",
        options: [
          { text: "The journalist who interviewed the mayor published her article today.", incorrect: false },
          { text: "The book I finished last night was set on a northern island.", incorrect: false },
          { text: "The speaker explained the chart clearly answered every question.", incorrect: true, correction: "The speaker who explained the chart clearly answered every question.", explanation: "Do not omit who before the finite past verb explained." },
          { text: "The windows facing the courtyard let in plenty of morning light.", incorrect: false },
          { text: "The bicycles abandoned near the station were removed by the council.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l3-r10",
        options: [
          { text: "The train we caught from York was remarkably quiet.", incorrect: false },
          { text: "The doctor examined my ankle recommended resting for a week.", incorrect: true, correction: "The doctor who examined my ankle recommended resting for a week.", explanation: "Keep who before the active past verb examined." },
          { text: "The musicians rehearsing in hall B are preparing for Friday's gala.", incorrect: false },
          { text: "The sculptures carved from limestone stood beside the fountain.", incorrect: false },
          { text: "The package that arrived yesterday contained archival photographs.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors with the first/only + to-infinitive, being + past participle, and complex reductions.",
    items: [
      {
        id: "participles-reduced-relative-clauses-l4-r1",
        options: [
          { text: "She was the first runner to cross the finish line in under three hours.", incorrect: false },
          { text: "The stone bridge currently being repaired will carry trams again in May.", incorrect: false },
          { text: "Anyone wishing to submit a late proposal must contact the chair.", incorrect: false },
          { text: "He was the only guest stayed until the musicians packed away their instruments.", incorrect: true, correction: "He was the only guest to stay until the musicians packed away their instruments.", explanation: "After the only + noun, use to + base verb (to stay) or a full who-clause, not a bare past verb." },
          { text: "The archival maps donated by the estate are now being catalogued.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r2",
        options: [
          { text: "The proposals being reviewed by the board today focus on solar heating.", incorrect: false },
          { text: "Maya was the last person leaving the studio after the rehearsal ended.", incorrect: true, correction: "Maya was the last person to leave the studio after the rehearsal ended.", explanation: "Use to + base verb (to leave) to reduce a relative clause after the last person." },
          { text: "The manuscripts written in Latin were translated by a team in Oxford.", incorrect: false },
          { text: "There is an express coach departing for the ferry terminal every hour.", incorrect: false },
          { text: "The regulations governing coastal shipping were updated in April.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r3",
        options: [
          { text: "The highway repairing near the tunnel is causing twenty-minute delays.", incorrect: true, correction: "The highway being repaired near the tunnel is causing twenty-minute delays.", explanation: "Use being repaired (ongoing passive) because the highway is receiving the repairs now." },
          { text: "She was the second violinist to perform the unaccompanied sonata.", incorrect: false },
          { text: "The data collected during the winter survey revealed an unexpected shift.", incorrect: false },
          { text: "Passengers holding valid regional passes do not need a separate ticket.", incorrect: false },
          { text: "The oak chest, carved in 1710, still has its original iron hinges.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r4",
        options: [
          { text: "The delegates arriving from Geneva were escorted to the main concourse.", incorrect: false },
          { text: "He was the first architect to design a timber roof for that harbour.", incorrect: false },
          { text: "The bridge connected the two peninsulas carries both rail and road traffic.", incorrect: true, correction: "The bridge connecting the two peninsulas carries both rail and road traffic.", explanation: "Use the active -ing reduction connecting (or that connects) for a continuing state." },
          { text: "The frescoes being restored in the east chapel date from the fifteenth century.", incorrect: false },
          { text: "No one unfamiliar with the software could complete the audit without help.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r5",
        options: [
          { text: "The apprentices working on the north gable used traditional lime mortar.", incorrect: false },
          { text: "She was the first student solved the logic puzzle without a single hint.", incorrect: true, correction: "She was the first student to solve the logic puzzle without a single hint.", explanation: "After the first + noun, reduce the relative clause with to + base verb (to solve)." },
          { text: "The crates stored in the damp cellar had to be unpacked immediately.", incorrect: false },
          { text: "The system being tested this week can handle twice as many requests.", incorrect: false },
          { text: "Any equipment borrowed from the studio must be signed back in by six.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r6",
        options: [
          { text: "The committee reviewing the scholarship applications will meet on Thursday.", incorrect: false },
          { text: "The cathedral's roof rebuilding after the fire will feature oak beams.", incorrect: true, correction: "The cathedral's roof being rebuilt after the fire will feature oak beams.", explanation: "Use the passive ongoing reduction being rebuilt because the roof is being rebuilt by workers." },
          { text: "He was the only applicant to include both references and a portfolio.", incorrect: false },
          { text: "The letters discovered behind the panelling were written by a shipwright.", incorrect: false },
          { text: "Trains departing after ten o'clock do not stop at the smaller stations.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r7",
        options: [
          { text: "The last ferry to cross the strait before the gale carried forty passengers.", incorrect: false },
          { text: "The report which we discussed it at length needs a clearer executive summary.", incorrect: true, correction: "The report we discussed at length needs a clearer executive summary.", explanation: "Do not keep the redundant object pronoun it inside a relative clause." },
          { text: "The volunteers sorting archival slides wore lint-free cotton gloves.", incorrect: false },
          { text: "The exhibition being curated by Dr Sato opens in early October.", incorrect: false },
          { text: "Houses built on limestone foundations stayed dry during the spring thaw.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r8",
        options: [
          { text: "The sensor measuring air pressure transmits readings every five minutes.", incorrect: false },
          { text: "The treaty signed in Vienna established shared navigation rules.", incorrect: false },
          { text: "She was the only journalist allowed into the archive who photographed the map.", incorrect: false },
          { text: "The tunnel excavating beneath the river will open to commuter rail next year.", incorrect: true, correction: "The tunnel being excavated beneath the river will open to commuter rail next year.", explanation: "Use the passive progressive reduction being excavated because workers are excavating the tunnel." },
          { text: "He was the second diver to reach the sunken hull in poor visibility.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r9",
        options: [
          { text: "The path winding behind the abbey leads to a sheltered stone cove.", incorrect: false },
          { text: "The musicians being interviewed backstage had just finished their encore.", incorrect: false },
          { text: "They were the last hikers reached the mountain hut before the fog rolled in.", incorrect: true, correction: "They were the last hikers to reach the mountain hut before the fog rolled in.", explanation: "After the last + noun, use to + base verb (to reach) instead of a bare past verb." },
          { text: "The samples analysed in the coastal lab showed no trace of contamination.", incorrect: false },
          { text: "Anyone wanting to reserve a darkroom slot should email the technician.", incorrect: false },
        ],
      },
      {
        id: "participles-reduced-relative-clauses-l4-r10",
        options: [
          { text: "The documents being digitised this month include nineteenth-century ship logs.", incorrect: false },
          { text: "The soloist performing tonight won the international cello prize in June.", incorrect: false },
          { text: "He was the first local resident noticed the crack in the sea wall.", incorrect: true, correction: "He was the first local resident to notice the crack in the sea wall.", explanation: "After the first + noun, reduce the relative clause with to + base verb (to notice)." },
          { text: "The wooden shutters painted last autumn still look bright after winter.", incorrect: false },
          { text: "A policy designed to cut single-use plastics takes effect next quarter.", incorrect: false },
        ],
      },
    ],
  },
];
