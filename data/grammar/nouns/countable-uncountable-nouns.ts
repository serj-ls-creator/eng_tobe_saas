import type { MistakeLevel } from "@/data/grammar/types";

export const countableUncountableNounsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use a/an and plurals with countable nouns, and avoid a/an or -s with common uncountable nouns.",
    items: [
      {
        id: "nouns-countable-uncountable-nouns-l1-r1",
        options: [
          { text: "This wooden chair is very comfortable.", incorrect: false },
          { text: "We bought three bottles of water for the trip.", incorrect: false },
          { text: "She has an interesting idea for our project.", incorrect: false },
          { text: "Can you give me an advice about this form?", incorrect: true, correction: "Can you give me some advice about this form?", explanation: "Advice is uncountable in English, so do not use an before it." },
          { text: "There are four apples in the basket.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r2",
        options: [
          { text: "I need three information about the train.", incorrect: true, correction: "I need three pieces of information about the train.", explanation: "Information is uncountable; use a countable unit such as pieces of information." },
          { text: "He drank a glass of cold milk.", incorrect: false },
          { text: "They bought two tickets for the evening show.", incorrect: false },
          { text: "We need some rice for dinner tonight.", incorrect: false },
          { text: "She carried a heavy bag upstairs.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r3",
        options: [
          { text: "I ate a slice of bread with butter.", incorrect: false },
          { text: "She wrote two emails before lunch.", incorrect: false },
          { text: "He listened to some music on the bus.", incorrect: false },
          { text: "We saw some new furnitures in the shop.", incorrect: true, correction: "We saw some new furniture in the shop.", explanation: "Furniture is an uncountable noun and does not have a plural -s form." },
          { text: "There is a notebook on the desk.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r4",
        options: [
          { text: "She forgot to bring a money for the bus.", incorrect: true, correction: "She forgot to bring some money for the bus.", explanation: "Money is uncountable, so do not use a before it." },
          { text: "We packed three sandwiches for the hike.", incorrect: false },
          { text: "Please add a little sugar to my tea.", incorrect: false },
          { text: "He bought a new umbrella yesterday.", incorrect: false },
          { text: "They have a lot of books on that shelf.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r5",
        options: [
          { text: "My sister is reading a newspaper.", incorrect: false },
          { text: "There is some cheese in the fridge.", incorrect: false },
          { text: "I have two sisters and one brother.", incorrect: false },
          { text: "We drank fresh orange juice at breakfast.", incorrect: false },
          { text: "He has a lot of homeworks this weekend.", incorrect: true, correction: "He has a lot of homework this weekend.", explanation: "Homework is uncountable and never takes a plural -s." },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r6",
        options: [
          { text: "She gave me a useful piece of advice.", incorrect: false },
          { text: "We bought two breads from the bakery.", incorrect: true, correction: "We bought two loaves of bread from the bakery.", explanation: "Bread is uncountable; count it with loaves of bread or slices of bread." },
          { text: "There are five chairs around the table.", incorrect: false },
          { text: "I need some help with this heavy box.", incorrect: false },
          { text: "He ordered an egg and a cup of tea.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r7",
        options: [
          { text: "They carried three luggages onto the train.", incorrect: true, correction: "They carried three pieces of luggage onto the train.", explanation: "Luggage is uncountable; use pieces of luggage or bags instead." },
          { text: "She found an old key in the drawer.", incorrect: false },
          { text: "We need some salt for the vegetable soup.", incorrect: false },
          { text: "There are many trees in the park.", incorrect: false },
          { text: "He put a spoon of honey in his tea.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r8",
        options: [
          { text: "I bought two kilos of potatoes at the market.", incorrect: false },
          { text: "She has some free time this afternoon.", incorrect: false },
          { text: "He gave me a good news about the exam.", incorrect: true, correction: "He gave me some good news about the exam.", explanation: "News is uncountable, so do not use a before it." },
          { text: "We saw a small boat on the lake.", incorrect: false },
          { text: "They planted six flowers near the gate.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r9",
        options: [
          { text: "There is some butter on the plate.", incorrect: false },
          { text: "She had a music in her headphones.", incorrect: true, correction: "She had some music in her headphones.", explanation: "Music is uncountable, so do not use a before it." },
          { text: "We need two more cups for the guests.", incorrect: false },
          { text: "He bought a warm scarf in town.", incorrect: false },
          { text: "I drank a bottle of sparkling water.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l1-r10",
        options: [
          { text: "The children ate three bananas after lunch.", incorrect: false },
          { text: "She keeps some flour in a glass jar.", incorrect: false },
          { text: "We have an important meeting at ten.", incorrect: false },
          { text: "He bought two new jeans and a coffees.", incorrect: true, correction: "He bought two pairs of jeans and a coffee.", explanation: "Coffee as a single cup can be countable (a coffee), but jeans needs pairs of jeans." },
          { text: "I need some paper to print the ticket.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use singular verbs with uncountable nouns and choose much/little or many/few.",
    items: [
      {
        id: "nouns-countable-uncountable-nouns-l2-r1",
        options: [
          { text: "The furniture in this flat is brand new.", incorrect: false },
          { text: "Your advice was very helpful yesterday.", incorrect: false },
          { text: "We do not have much time before the bus leaves.", incorrect: false },
          { text: "The news from the coast are very encouraging.", incorrect: true, correction: "The news from the coast is very encouraging.", explanation: "News looks plural but is uncountable and always takes a singular verb (is)." },
          { text: "There are only a few chairs left in the hall.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r2",
        options: [
          { text: "How many luggage are you taking on the flight?", incorrect: true, correction: "How much luggage are you taking on the flight?", explanation: "Luggage is uncountable, so use how much instead of how many." },
          { text: "There is a little milk left in the bottle.", incorrect: false },
          { text: "How many tickets do we need for Saturday?", incorrect: false },
          { text: "The traffic on the bridge was quite slow.", incorrect: false },
          { text: "She put a few strawberries on the cake.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r3",
        options: [
          { text: "I don't drink much coffee in the evening.", incorrect: false },
          { text: "Two coffees, please, one with milk and one black.", incorrect: false },
          { text: "The furniture in the living room were very expensive.", incorrect: true, correction: "The furniture in the living room was very expensive.", explanation: "Furniture is uncountable and takes a singular verb (was)." },
          { text: "We had a few minutes to spare before class.", incorrect: false },
          { text: "There is very little sugar in this recipe.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r4",
        options: [
          { text: "She has too many homework to finish tonight.", incorrect: true, correction: "She has too much homework to finish tonight.", explanation: "Homework is uncountable, so use too much instead of too many." },
          { text: "The information on the website is clear.", incorrect: false },
          { text: "There were many people waiting outside the gallery.", incorrect: false },
          { text: "He gave me a little help with the heavy desk.", incorrect: false },
          { text: "These wooden chairs are comfortable.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r5",
        options: [
          { text: "How much money did the train ticket cost?", incorrect: false },
          { text: "A few students stayed after class to ask questions.", incorrect: false },
          { text: "The bread from that bakery is always fresh.", incorrect: false },
          { text: "We received much emails after posting the notice.", incorrect: true, correction: "We received many emails after posting the notice.", explanation: "Emails is a plural countable noun, so use many instead of much." },
          { text: "My luggage is already in the taxi.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r6",
        options: [
          { text: "There isn't much traffic on this road on Sundays.", incorrect: false },
          { text: "She added a few drops of lemon juice to the tea.", incorrect: false },
          { text: "The information we found were out of date.", incorrect: true, correction: "The information we found was out of date.", explanation: "Information is uncountable and takes a singular verb (was)." },
          { text: "He bought a few postcards at the museum shop.", incorrect: false },
          { text: "We need a little more time to check the figures.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r7",
        options: [
          { text: "There is only a few butter left in the dish.", incorrect: true, correction: "There is only a little butter left in the dish.", explanation: "Butter is uncountable, so use a little instead of a few." },
          { text: "How many languages does your cousin speak?", incorrect: false },
          { text: "The soup was hot and had a little pepper in it.", incorrect: false },
          { text: "His advice is always practical.", incorrect: false },
          { text: "We saw a few deer near the forest path.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r8",
        options: [
          { text: "The weather is mild enough for a walk today.", incorrect: false },
          { text: "She doesn't have many friends in this city yet.", incorrect: false },
          { text: "There are too much cars parked on this narrow street.", incorrect: true, correction: "There are too many cars parked on this narrow street.", explanation: "Cars is plural and countable, so use too many." },
          { text: "I need a little water to rinse the brush.", incorrect: false },
          { text: "That music sounds peaceful in the evening.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r9",
        options: [
          { text: "How much rice should we cook for four people?", incorrect: false },
          { text: "The homework for Friday were quite easy.", incorrect: true, correction: "The homework for Friday was quite easy.", explanation: "Homework is uncountable and takes a singular verb (was)." },
          { text: "There are a few empty seats near the back.", incorrect: false },
          { text: "He doesn't have much patience for long queues.", incorrect: false },
          { text: "These apples are sweeter than the green ones.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l2-r10",
        options: [
          { text: "She drank two cups of tea during the meeting.", incorrect: false },
          { text: "We have very little snow here in April.", incorrect: false },
          { text: "How many cheese do you want on your pasta?", incorrect: true, correction: "How much cheese do you want on your pasta?", explanation: "Cheese is uncountable, so use how much." },
          { text: "The tickets for the ferry are on the counter.", incorrect: false },
          { text: "There was a lot of noise outside the window.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use unit phrases and abstract uncountable nouns accurately in longer sentences.",
    items: [
      {
        id: "nouns-countable-uncountable-nouns-l3-r1",
        options: [
          { text: "The laboratory ordered three new pieces of equipment for the physics wing.", incorrect: false },
          { text: "She has made remarkable progress in spoken French since September.", incorrect: false },
          { text: "We had a great weather during our week in the mountains.", incorrect: true, correction: "We had great weather during our week in the mountains.", explanation: "Weather is uncountable, so do not use a before it." },
          { text: "Although the research took months, the results were worth waiting for.", incorrect: false },
          { text: "He offered us two helpful suggestions for improving the layout.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r2",
        options: [
          { text: "The mountain scenery along the northern coast is breathtaking.", incorrect: false },
          { text: "They booked affordable accommodation near the central station.", incorrect: false },
          { text: "The hikers carried several heavy equipments up to the weather station.", incorrect: true, correction: "The hikers carried several pieces of heavy equipment up to the weather station.", explanation: "Equipment is uncountable and cannot be pluralized as equipments." },
          { text: "Before entering the archive, visitors must ask for written permission.", incorrect: false },
          { text: "She gave me a useful piece of information about the bus route.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r3",
        options: [
          { text: "Because the software is updated weekly, fewer bugs appear.", incorrect: false },
          { text: "The volunteers collected three bags of rubbish from the beach.", incorrect: false },
          { text: "He gained extensive knowledge of maritime history while working at the port.", incorrect: false },
          { text: "Finding an accommodation near the university is harder in September.", incorrect: true, correction: "Finding accommodation near the university is harder in September.", explanation: "Accommodation is uncountable in standard English, so do not use an." },
          { text: "We ordered two loaves of sourdough bread for the weekend.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r4",
        options: [
          { text: "These new softwares make editing audio files much faster.", incorrect: true, correction: "This new software makes editing audio files much faster.", explanation: "Software is uncountable and takes a singular determiner and verb." },
          { text: "The professor shared a great deal of research during the seminar.", incorrect: false },
          { text: "Although we had little luggage, the taxi boot was almost full.", incorrect: false },
          { text: "She bought three tubes of oil paint at the art supply shop.", incorrect: false },
          { text: "His knowledge of local plants is impressive.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r5",
        options: [
          { text: "The bakery donated leftover food to the community kitchen.", incorrect: false },
          { text: "We need to buy a few sheets of thick paper for the posters.", incorrect: false },
          { text: "She made many progresses after practising pronunciation every morning.", incorrect: true, correction: "She made a lot of progress after practising pronunciation every morning.", explanation: "Progress is uncountable, so do not use many or add -es." },
          { text: "The traffic was delayed for an hour because of road repairs.", incorrect: false },
          { text: "Did you receive any news about the rescheduled flight?", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r6",
        options: [
          { text: "He asked for a permission to photograph the medieval maps.", incorrect: true, correction: "He asked for permission to photograph the medieval maps.", explanation: "Permission is uncountable, so do not use a before it." },
          { text: "The hostel provides clean bedding and free storage for bicycles.", incorrect: false },
          { text: "They bought four bottles of olive oil directly from the farm.", incorrect: false },
          { text: "Even after two hours of cleaning, there was still dust on the shelves.", incorrect: false },
          { text: "Her advice about packing light saved us a lot of trouble.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r7",
        options: [
          { text: "The campsite has plenty of space for ten tents beside the river.", incorrect: false },
          { text: "We watched an interesting documentary about ocean currents.", incorrect: false },
          { text: "The students completed a useful research on solar heating.", incorrect: true, correction: "The students completed some useful research on solar heating.", explanation: "Research is uncountable, so do not use a before it." },
          { text: "Please take two slices of toast if you are still hungry.", incorrect: false },
          { text: "The furniture in the waiting room is simple but sturdy.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r8",
        options: [
          { text: "She always brings a reusable bottle of water to the studio.", incorrect: false },
          { text: "The guide's knowledge of the old quarter made the walk memorable.", incorrect: false },
          { text: "There were too many rubbishes left beside the park benches.", incorrect: true, correction: "There was too much rubbish left beside the park benches.", explanation: "Rubbish is uncountable; use too much and a singular verb (was)." },
          { text: "We had several unexpected delays at the border crossing.", incorrect: false },
          { text: "He carried two crates of fresh vegetables into the kitchen.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r9",
        options: [
          { text: "The regional forecast predicts heavy rain throughout the weekend.", incorrect: false },
          { text: "Every piece of furniture in the cottage was made by a local carpenter.", incorrect: false },
          { text: "They bought three new luggages before flying to Lisbon.", incorrect: true, correction: "They bought three new suitcases before flying to Lisbon.", explanation: "Luggage is uncountable; use suitcases or bags when counting individual items." },
          { text: "I have very little free time between Tuesday and Thursday.", incorrect: false },
          { text: "She offered two pieces of practical advice before my interview.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l3-r10",
        options: [
          { text: "The valley's scenery looks dramatic after the first autumn frost.", incorrect: false },
          { text: "We collected enough firewood to keep the cabin warm all night.", incorrect: false },
          { text: "There are not much information about the ferry schedule on this sign.", incorrect: true, correction: "There is not much information about the ferry schedule on this sign.", explanation: "Information is uncountable and requires a singular verb (is)." },
          { text: "He bought two pairs of woollen socks for the winter trek.", incorrect: false },
          { text: "Our neighbours gave us some helpful tips about local markets.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle countable/uncountable shifts, meaning changes, and formal uncountable nouns.",
    items: [
      {
        id: "nouns-countable-uncountable-nouns-l4-r1",
        options: [
          { text: "She has ten years of experience in restoring nineteenth-century oil paintings.", incorrect: false },
          { text: "Camping in the snow without a stove was an unforgettable experience.", incorrect: false },
          { text: "Is there enough room in the boot for one more folding chair?", incorrect: false },
          { text: "The auditors requested several additional evidences before signing the report.", incorrect: true, correction: "The auditors requested several additional pieces of evidence before signing the report.", explanation: "Evidence is uncountable and cannot take a plural -s; use pieces of evidence." },
          { text: "He picked up a morning paper at the kiosk beside the station.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r2",
        options: [
          { text: "The museum displays several rare works of art from the early Renaissance.", incorrect: false },
          { text: "After reviewing the first draft, the editor gave us a very helpful feedback.", incorrect: true, correction: "After reviewing the first draft, the editor gave us very helpful feedback.", explanation: "Feedback is uncountable, so do not use the indefinite article a before it." },
          { text: "There was barely enough light by the window to read the small print.", incorrect: false },
          { text: "She switched on a small reading light beside the armchair.", incorrect: false },
          { text: "The heavy machinery in the factory was inspected every quarter.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r3",
        options: [
          { text: "The applicant has many experiences in managing international supply chains.", incorrect: true, correction: "The applicant has a lot of experience in managing international supply chains.", explanation: "Experience meaning skill gained over time is uncountable." },
          { text: "We visited the island three times before deciding to move there.", incorrect: false },
          { text: "All the baggage from the delayed flight is now at carousel four.", incorrect: false },
          { text: "The windows were made of thick glass to keep out street noise.", incorrect: false },
          { text: "Please hand me a clean glass from the top cupboard.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r4",
        options: [
          { text: "The new legislation aims to protect coastal wetlands from industrial waste.", incorrect: false },
          { text: "I noticed a single grey hair on my coat sleeve this morning.", incorrect: false },
          { text: "The old machineries in the textile mill were replaced last summer.", incorrect: true, correction: "The old machinery in the textile mill was replaced last summer.", explanation: "Machinery is an uncountable collective noun and takes a singular verb (was)." },
          { text: "He published an academic paper on urban water management.", incorrect: false },
          { text: "We still need more paper for the office printer.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r5",
        options: [
          { text: "Her dark hair looked shiny after she brushed it.", incorrect: false },
          { text: "There isn't enough rooms in this small lift for six suitcases.", incorrect: true, correction: "There isn't enough room in this small lift for six suitcases.", explanation: "Room meaning available space is uncountable and has no plural -s." },
          { text: "The curator's research has uncovered new details about the bridge.", incorrect: false },
          { text: "Such sudden chaos at the terminal was rare even in August.", incorrect: false },
          { text: "They ordered two coffees and a slice of almond cake.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r6",
        options: [
          { text: "Although the project required a lot of work, the volunteers stayed cheerful.", incorrect: false },
          { text: "We need a few more rooms on the second floor for visiting scholars.", incorrect: false },
          { text: "The latest scientific evidences suggest that the glacier is retreating faster.", incorrect: true, correction: "The latest scientific evidence suggests that the glacier is retreating faster.", explanation: "Evidence is uncountable and takes a singular verb (suggests)." },
          { text: "Time passes quickly when you are absorbed in a good book.", incorrect: false },
          { text: "She has had several memorable experiences while teaching abroad.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r7",
        options: [
          { text: "The company spent thousands on new softwares for the accounting team.", incorrect: true, correction: "The company spent thousands on new software for the accounting team.", explanation: "Software is uncountable and does not have a plural form." },
          { text: "Could you pass me an iron? This linen shirt still has a few creases.", incorrect: false },
          { text: "Most bridges in the region are built of reinforced concrete and steel.", incorrect: false },
          { text: "He has little patience for meetings that start without an agenda.", incorrect: false },
          { text: "A loud noise startled the birds resting on the roof.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r8",
        options: [
          { text: "The gallery acquired three early works by the coastal landscape painter.", incorrect: false },
          { text: "All passenger baggage is screened before boarding the ferry.", incorrect: false },
          { text: "The committee praised the team's knowledges of regional transport law.", incorrect: true, correction: "The committee praised the team's knowledge of regional transport law.", explanation: "Knowledge is uncountable and does not take a plural -s." },
          { text: "There is very little noise in the courtyard after ten o'clock.", incorrect: false },
          { text: "She brought a fresh chicken from the farmers' market for Sunday dinner.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r9",
        options: [
          { text: "The journalist gathered enough background information for a three-part series.", incorrect: false },
          { text: "We found a great accommodation in a converted stone mill near Bath.", incorrect: true, correction: "We found great accommodation in a converted stone mill near Bath.", explanation: "Accommodation is uncountable in standard English, so omit the article a." },
          { text: "Two hairs fell onto the white tablecloth while he was combing his beard.", incorrect: false },
          { text: "The new lighting in the hall creates a much warmer atmosphere.", incorrect: false },
          { text: "She gained valuable experience during her summer internship at the clinic.", incorrect: false },
        ],
      },
      {
        id: "nouns-countable-uncountable-nouns-l4-r10",
        options: [
          { text: "The recent legislations on coastal fishing have sparked lively debate.", incorrect: true, correction: "The recent legislation on coastal fishing has sparked lively debate.", explanation: "Legislation is uncountable and takes a singular verb (has)." },
          { text: "There was barely enough room on the bench for all three backpacks.", incorrect: false },
          { text: "He wrote two insightful papers on medieval trade routes.", incorrect: false },
          { text: "Every piece of equipment in the lab must be cleaned after use.", incorrect: false },
          { text: "Having spent months in the archives, she had plenty of material for her book.", incorrect: false },
        ],
      },
    ],
  },
];
