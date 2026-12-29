import type { MistakeLevel } from "@/data/grammar/types";

export const nounNounStructuresLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Put the describing noun first, and keep it singular.",
    items: [
      {
        id: "nouns-noun-noun-structures-l1-r1",
        options: [
          { text: "We bought two bus tickets at the station.", incorrect: false },
          { text: "The school library opens at eight o'clock.", incorrect: false },
          { text: "She put a clean coffee cup on the tray.", incorrect: false },
          { text: "There are two shoes shops on Oak Street.", incorrect: true, correction: "There are two shoe shops on Oak Street.", explanation: "The first noun in a noun + noun compound is usually singular (shoe shops)." },
          { text: "They built a low stone wall around the garden.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r2",
        options: [
          { text: "I lost my ticket bus on the way home.", incorrect: true, correction: "I lost my bus ticket on the way home.", explanation: "The describing noun (bus) comes before the main noun (ticket)." },
          { text: "He cleaned the computer screen with a soft cloth.", incorrect: false },
          { text: "We enjoyed our summer holiday by the sea.", incorrect: false },
          { text: "The train station is five minutes from here.", incorrect: false },
          { text: "She bought two new toothbrushes at the chemist.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r3",
        options: [
          { text: "Please close the kitchen window before leaving.", incorrect: false },
          { text: "My uncle is a bus driver in Leeds.", incorrect: false },
          { text: "He painted the door car bright blue.", incorrect: true, correction: "He painted the car door bright blue.", explanation: "The main noun (door) comes last; car tells us what kind of door." },
          { text: "We saw three apple trees behind the cottage.", incorrect: false },
          { text: "She carried a leather handbag to work.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r4",
        options: [
          { text: "They planted five oranges trees in the yard.", incorrect: true, correction: "They planted five orange trees in the yard.", explanation: "Keep the first noun singular (orange trees), even when there is more than one tree." },
          { text: "The town hall has a tall clock tower.", incorrect: false },
          { text: "I need a new notebook for my history class.", incorrect: false },
          { text: "He put the milk bottle back in the fridge.", incorrect: false },
          { text: "There are two bookcases in the living room.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r5",
        options: [
          { text: "The art museum is closed on Mondays.", incorrect: false },
          { text: "She ordered a warm vegetable soup.", incorrect: false },
          { text: "We met near the main park gate.", incorrect: false },
          { text: "He bought a silver watch strap yesterday.", incorrect: false },
          { text: "We saw several buses stops along the avenue.", incorrect: true, correction: "We saw several bus stops along the avenue.", explanation: "Keep the first noun singular: bus stops, not buses stops." },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r6",
        options: [
          { text: "There is a small flower shop near the bridge.", incorrect: false },
          { text: "She left her glasses beside the lamp desk.", incorrect: true, correction: "She left her glasses beside the desk lamp.", explanation: "The main noun (lamp) comes last; desk tells us what kind of lamp." },
          { text: "We packed two water bottles for the walk.", incorrect: false },
          { text: "The hotel room has a wide balcony.", incorrect: false },
          { text: "He works in a modern office building.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r7",
        options: [
          { text: "They bought two tickets train for Friday morning.", incorrect: true, correction: "They bought two train tickets for Friday morning.", explanation: "Put the describing noun (train) before the main noun (tickets)." },
          { text: "The city centre is busy on Saturday afternoons.", incorrect: false },
          { text: "She put the paper plates on the picnic table.", incorrect: false },
          { text: "My sister keeps a diary in her bedside drawer.", incorrect: false },
          { text: "We crossed the old wooden footbridge.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r8",
        options: [
          { text: "The weather forecast predicts mild rain tonight.", incorrect: false },
          { text: "He bought three books shelves for his study.", incorrect: true, correction: "He bought three bookshelves for his study.", explanation: "Keep the first noun singular: bookshelves, not books shelves." },
          { text: "We stayed at a quiet mountain village.", incorrect: false },
          { text: "She wears a woollen winter coat in January.", incorrect: false },
          { text: "The children played on the school playground.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r9",
        options: [
          { text: "Please lock the front garden gate.", incorrect: false },
          { text: "We bought two flowers pots at the market.", incorrect: true, correction: "We bought two flower pots at the market.", explanation: "Keep the first noun singular: flower pots." },
          { text: "He found a spare car key in his pocket.", incorrect: false },
          { text: "The morning newspaper arrived at seven.", incorrect: false },
          { text: "She sits near the classroom window.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l1-r10",
        options: [
          { text: "The music teacher tuned the upright piano.", incorrect: false },
          { text: "They ordered two cheese sandwiches for lunch.", incorrect: false },
          { text: "I need to buy a new bag school before September.", incorrect: true, correction: "I need to buy a new school bag before September.", explanation: "Put school before bag: a school bag." },
          { text: "We walked along the sandy river bank.", incorrect: false },
          { text: "The bakery sells fresh bread rolls every morning.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use noun + noun for types and materials, and 's for personal ownership.",
    items: [
      {
        id: "nouns-noun-noun-structures-l2-r1",
        options: [
          { text: "Emma's car is parked beside the library.", incorrect: false },
          { text: "The teacher's desk is near the whiteboard.", incorrect: false },
          { text: "She bought a colourful children's book for her niece.", incorrect: false },
          { text: "The kitchen's window looks out over the apple orchard.", incorrect: true, correction: "The kitchen window looks out over the apple orchard.", explanation: "Use a noun + noun compound (the kitchen window) for a part or type of thing, not 's." },
          { text: "We walked along two wide bicycle paths.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r2",
        options: [
          { text: "The town's hall clock chimes every hour.", incorrect: false },
          { text: "Liam backpack is still sitting on the bench.", incorrect: true, correction: "Liam's backpack is still sitting on the bench.", explanation: "Use the possessive 's (Liam's) to show personal ownership." },
          { text: "They built a sturdy brick wall behind the shed.", incorrect: false },
          { text: "The village post office closes at five o'clock.", incorrect: false },
          { text: "We bought two glass vases at the craft fair.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r3",
        options: [
          { text: "The museum shop sells postcards and art calendars.", incorrect: false },
          { text: "My sister's guitar is leaning against the armchair.", incorrect: false },
          { text: "We saw three bicycles racks outside the train station.", incorrect: true, correction: "We saw three bicycle racks outside the train station.", explanation: "Keep the first noun singular in a noun + noun compound (bicycle racks)." },
          { text: "He ordered a warm chocolate cake for dessert.", incorrect: false },
          { text: "The dog's water bowl is beside the back door.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r4",
        options: [
          { text: "She borrowed a children book from the local library.", incorrect: true, correction: "She borrowed a children's book from the local library.", explanation: "Use the possessive form children's for books intended for children." },
          { text: "The bedroom curtains are made of heavy linen.", incorrect: false },
          { text: "Daniel's notebook was lying on the coffee table.", incorrect: false },
          { text: "We visited a busy street market on Sunday morning.", incorrect: false },
          { text: "The stone steps lead down to the harbour.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r5",
        options: [
          { text: "The coffee table in the hall is made of oak.", incorrect: false },
          { text: "Our neighbours' garden is full of lavender.", incorrect: false },
          { text: "She packed two pairs of running shoes.", incorrect: false },
          { text: "The bus's driver waited for the elderly passenger.", incorrect: true, correction: "The bus driver waited for the elderly passenger.", explanation: "Use the noun + noun compound bus driver, not bus's driver." },
          { text: "He bought a leather wallet at the station shop.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r6",
        options: [
          { text: "The ferry terminal is just past the lighthouse.", incorrect: false },
          { text: "My cousin laptop needs a new battery.", incorrect: true, correction: "My cousin's laptop needs a new battery.", explanation: "Use 's (my cousin's) to show that the laptop belongs to your cousin." },
          { text: "They placed two silver candlesticks on the dining table.", incorrect: false },
          { text: "The language school offers evening classes in French.", incorrect: false },
          { text: "She keeps her winter scarves in a wooden chest.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r7",
        options: [
          { text: "He found two birds nests high in the pine tree.", incorrect: true, correction: "He found two bird nests high in the pine tree.", explanation: "Keep the first noun singular in a noun + noun compound (bird nests)." },
          { text: "Maya's umbrella is hanging near the front door.", incorrect: false },
          { text: "The harbour wall protects small boats from high waves.", incorrect: false },
          { text: "We need two extra table lamps for the study.", incorrect: false },
          { text: "The doctor's waiting room was quiet this morning.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r8",
        options: [
          { text: "The airport shuttle stops right outside the hotel.", incorrect: false },
          { text: "Our teacher's notes were very clear and helpful.", incorrect: false },
          { text: "She bought a ceramic flower pot for the balcony.", incorrect: false },
          { text: "The living room's carpet was cleaned yesterday.", incorrect: true, correction: "The living room carpet was cleaned yesterday.", explanation: "Use a noun + noun compound (living room carpet) rather than 's for a room feature." },
          { text: "Two fire engines drove past the town square.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r9",
        options: [
          { text: "The mountain trail starts behind the visitor centre.", incorrect: false },
          { text: "We saw three tickets machines beside the platform.", incorrect: true, correction: "We saw three ticket machines beside the platform.", explanation: "Keep the first noun singular: ticket machines, not tickets machines." },
          { text: "Leo's bicycle has a brand-new bell.", incorrect: false },
          { text: "They ate lunch at a sunny courtyard café.", incorrect: false },
          { text: "The cotton sheets feel cool in warm weather.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l2-r10",
        options: [
          { text: "The bakery window displayed fresh almond croissants.", incorrect: false },
          { text: "She placed the key on her mother's desk.", incorrect: false },
          { text: "We walked across the iron railway bridge.", incorrect: false },
          { text: "He bought two pairs of cotton socks and a silk tie.", incorrect: false },
          { text: "The car's door wouldn't close properly in the frost.", incorrect: true, correction: "The car door wouldn't close properly in the frost.", explanation: "Use the noun + noun compound the car door for a part of a car." },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use singular nouns in number + noun modifiers and distinguish compound nouns from of-phrases.",
    items: [
      {
        id: "nouns-noun-noun-structures-l3-r1",
        options: [
          { text: "The ferry terminal is a ten-minute walk from our guesthouse.", incorrect: false },
          { text: "They booked a four-bedroom house overlooking the bay.", incorrect: false },
          { text: "Please pass me a clean coffee cup from the top shelf.", incorrect: false },
          { text: "We took a three-days trip along the northern coast.", incorrect: true, correction: "We took a three-day trip along the northern coast.", explanation: "In a number + noun modifier before another noun, keep the unit singular (a three-day trip)." },
          { text: "She ordered a cup of coffee and a warm croissant.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r2",
        options: [
          { text: "He bought a two-litre bottle of olive oil at the farm shop.", incorrect: false },
          { text: "The museum's entrance hall was designed in 1890.", incorrect: false },
          { text: "After a two-hours delay, the regional train finally departed.", incorrect: true, correction: "After a two-hour delay, the regional train finally departed.", explanation: "Keep the time unit singular in a compound modifier (a two-hour delay)." },
          { text: "There are two wine glasses beside the water pitcher.", incorrect: false },
          { text: "We stayed at a charming five-star hotel near the opera house.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r3",
        options: [
          { text: "She carried a five-kilogramme bag of flour up the stairs.", incorrect: false },
          { text: "The seminar included a fifteen-minute break for tea.", incorrect: false },
          { text: "He read a twenty-pages report before the afternoon meeting.", incorrect: true, correction: "He read a twenty-page report before the afternoon meeting.", explanation: "Keep page singular when it modifies report (a twenty-page report)." },
          { text: "The studio has two large storage cupboards for art supplies.", incorrect: false },
          { text: "We met a five-year-old boy learning how to sail.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r4",
        options: [
          { text: "They crossed a two-hundred-years-old stone bridge.", incorrect: true, correction: "They crossed a two-hundred-year-old stone bridge.", explanation: "Use singular year in a hyphenated age modifier (two-hundred-year-old)." },
          { text: "The library holds a rich collection of nineteenth-century maps.", incorrect: false },
          { text: "Please leave the empty milk bottles by the back gate.", incorrect: false },
          { text: "She attended a four-week photography course in Prague.", incorrect: false },
          { text: "The mountain rescue team checked all their climbing gear.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r5",
        options: [
          { text: "We had a thirty-minute wait at the harbour ticket office.", incorrect: false },
          { text: "The bakery uses locally milled wheat for its sourdough loaves.", incorrect: false },
          { text: "He ordered a glass of orange juice before the meeting.", incorrect: false },
          { text: "They rented a three-rooms apartment near the botanical garden.", incorrect: true, correction: "They rented a three-room apartment near the botanical garden.", explanation: "Keep room singular when modifying apartment (a three-room apartment)." },
          { text: "Two street musicians played folk tunes outside the market.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r6",
        options: [
          { text: "The coastal path offers a breathtaking sea view at sunset.", incorrect: false },
          { text: "She packed a six-month supply of sketchbook paper.", incorrect: false },
          { text: "We bought a ten-metres rope for tying down the canoe.", incorrect: true, correction: "We bought a ten-metre rope for tying down the canoe.", explanation: "Keep the measurement unit singular before a noun (a ten-metre rope)." },
          { text: "The children's section of the bookshop has bright wooden benches.", incorrect: false },
          { text: "He works as a software engineer in central Dublin.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r7",
        options: [
          { text: "After a six-kilometres hike, we reached the mountain shelter.", incorrect: true, correction: "After a six-kilometre hike, we reached the mountain shelter.", explanation: "Use singular kilometre in the compound modifier (a six-kilometre hike)." },
          { text: "The kitchen sink was replaced by a local plumber yesterday.", incorrect: false },
          { text: "They invited twenty guests to a candlelit garden party.", incorrect: false },
          { text: "She placed three empty jam jars on the recycling shelf.", incorrect: false },
          { text: "A three-part documentary about ocean currents airs tonight.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r8",
        options: [
          { text: "The university campus has three modern lecture halls.", incorrect: false },
          { text: "We took a two-hour ferry crossing to the outer island.", incorrect: false },
          { text: "He bought a five-pounds bag of potatoes from the farmer.", incorrect: true, correction: "He bought a five-pound bag of potatoes from the farmer.", explanation: "Keep pound singular when modifying bag (a five-pound bag)." },
          { text: "The gallery director unlocked the east wing at nine sharp.", incorrect: false },
          { text: "She drank a cup of herbal tea before going to sleep.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r9",
        options: [
          { text: "The city council approved a ten-year plan for cycle lanes.", incorrect: false },
          { text: "He brought two thermos flasks of hot soup for the crew.", incorrect: false },
          { text: "That old suitcase has a broken leather handle.", incorrect: false },
          { text: "She completed a twelve-weeks internship at the marine lab.", incorrect: true, correction: "She completed a twelve-week internship at the marine lab.", explanation: "Use singular week in the modifier before internship (a twelve-week internship)." },
          { text: "The concert programme listed every soloist by name.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l3-r10",
        options: [
          { text: "We noticed two delivery vans parked by the side entrance.", incorrect: false },
          { text: "She has a forty-minute commute by tram every morning.", incorrect: false },
          { text: "They stayed in a charming two-storeys cottage near Bath.", incorrect: true, correction: "They stayed in a charming two-storey cottage near Bath.", explanation: "Keep storey singular in a compound modifier (a two-storey cottage)." },
          { text: "The museum's gift shop sells reproductions of historic maps.", incorrect: false },
          { text: "He replaced the cracked windscreen wiper before the storm.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors with plural-first compound exceptions and complex noun + noun phrases.",
    items: [
      {
        id: "nouns-noun-noun-structures-l4-r1",
        options: [
          { text: "The new sports centre near the river includes an indoor climbing wall.", incorrect: false },
          { text: "She opened a high-interest savings account before moving abroad.", incorrect: false },
          { text: "The customs officer inspected every crate at the ferry terminal.", incorrect: false },
          { text: "He bought a vintage sport car that had been restored in Milan.", incorrect: true, correction: "He bought a vintage sports car that had been restored in Milan.", explanation: "Sports keeps its -s as a noun modifier in fixed compounds like sports car and sports centre." },
          { text: "A three-member committee reviewed all twenty scholarship applications.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r2",
        options: [
          { text: "That independent clothes shop on King Street sells woollen coats.", incorrect: false },
          { text: "The saving account offers better interest rates for long-term deposits.", incorrect: true, correction: "The savings account offers better interest rates for long-term deposits.", explanation: "Savings keeps its -s in the fixed compound savings account." },
          { text: "The goods train rumbled past the level crossing shortly after midnight.", incorrect: false },
          { text: "Although the four-lane motorway was busy, traffic moved smoothly.", incorrect: false },
          { text: "She works as a senior news editor for a regional broadcaster.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r3",
        options: [
          { text: "A custom officer asked the passengers to declare any wooden carvings.", incorrect: true, correction: "A customs officer asked the passengers to declare any wooden carvings.", explanation: "Customs keeps its -s in compounds such as customs officer and customs check." },
          { text: "The communications team issued a clear press release before noon.", incorrect: false },
          { text: "Every twenty-page booklet in the box was printed on recycled paper.", incorrect: false },
          { text: "They walked past a row of nineteenth-century stone townhouses.", incorrect: false },
          { text: "The human resources department schedules all induction workshops.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r4",
        options: [
          { text: "The sports journalist interviewed the marathon winner after the race.", incorrect: false },
          { text: "We visited a small clothe shop tucked behind the town square.", incorrect: true, correction: "We visited a small clothes shop tucked behind the town square.", explanation: "Clothes keeps its -s when modifying another noun (clothes shop, clothes line)." },
          { text: "The overseas trade delegation arrived in Rotterdam on Tuesday.", incorrect: false },
          { text: "A five-year maintenance contract comes with every solar installation.", incorrect: false },
          { text: "The concert hall's seating capacity exceeds twelve hundred.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r5",
        options: [
          { text: "The accounts department verified every invoice before the quarterly close.", incorrect: false },
          { text: "She placed the porcelain teapot on a hand-woven cotton tablecloth.", incorrect: false },
          { text: "The new sport hall at the university hosts regional fencing matches.", incorrect: true, correction: "The new sports hall at the university hosts regional fencing matches.", explanation: "Use sports (with -s) in compounds such as sports hall and sports centre." },
          { text: "During the two-week excavation, archaeologists uncovered an intact mosaic.", incorrect: false },
          { text: "A public transport pass covers both trams and harbour ferries.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r6",
        options: [
          { text: "The sales director presented the annual export figures to the board.", incorrect: false },
          { text: "A ten-minutes power cut interrupted the evening rehearsal.", incorrect: true, correction: "A ten-minute power cut interrupted the evening rehearsal.", explanation: "Keep minute singular in a number + noun modifier (a ten-minute power cut)." },
          { text: "The careers adviser helped final-year students prepare their portfolios.", incorrect: false },
          { text: "They crossed a steep mountain pass before descending into the valley.", incorrect: false },
          { text: "The arrivals lounge was crowded with families greeting returning travellers.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r7",
        options: [
          { text: "The good train carried timber and grain toward the northern port.", incorrect: true, correction: "The goods train carried timber and grain toward the northern port.", explanation: "Goods (meaning freight or merchandise) keeps its -s in the compound goods train." },
          { text: "She attended a three-day symposium on coastal flood defences.", incorrect: false },
          { text: "The systems analyst spotted a subtle flaw in the backup script.", incorrect: false },
          { text: "His grandmother's recipe book is filled with handwritten notes.", incorrect: false },
          { text: "The airport's baggage claim area was renovated last winter.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r8",
        options: [
          { text: "The admissions office processes international applications until May.", incorrect: false },
          { text: "He hung the wet shirts along the backyard clothes line.", incorrect: false },
          { text: "Our new career adviser suggested adding two internships to my CV.", incorrect: true, correction: "Our new careers adviser suggested adding two internships to my CV.", explanation: "Use careers (with -s) in the standard compound careers adviser." },
          { text: "A six-mile coastal footpath links the two fishing villages.", incorrect: false },
          { text: "The laboratory's safety inspector signed the annual compliance form.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r9",
        options: [
          { text: "The exports manager coordinated shipments across four Mediterranean ports.", incorrect: false },
          { text: "She bought a two-volumes edition of the medieval chronicles.", incorrect: true, correction: "She bought a two-volume edition of the medieval chronicles.", explanation: "Keep volume singular in the modifier before edition (a two-volume edition)." },
          { text: "The departures board showed a slight delay on the Zurich flight.", incorrect: false },
          { text: "A four-storey brick warehouse beside the canal was converted into studios.", incorrect: false },
          { text: "The complaints procedure is printed clearly on the back of every ticket.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-noun-structures-l4-r10",
        options: [
          { text: "The antiques dealer appraised the nineteenth-century mahogany cabinet.", incorrect: false },
          { text: "They waited in the departures hall until boarding was announced.", incorrect: false },
          { text: "The sale manager thanked the regional teams for exceeding their targets.", incorrect: true, correction: "The sales manager thanked the regional teams for exceeding their targets.", explanation: "Sales keeps its -s in compounds such as sales manager and sales department." },
          { text: "A fifteen-year-old oak tree provides shade over the courtyard bench.", incorrect: false },
          { text: "The city's water supply system underwent routine maintenance in April.", incorrect: false },
        ],
      },
    ],
  },
];
