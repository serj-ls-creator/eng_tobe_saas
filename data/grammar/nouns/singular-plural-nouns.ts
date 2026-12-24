import type { MistakeLevel } from "@/data/grammar/types";

export const singularPluralNounsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Form regular plurals with -s, -es, and -ies, and avoid a/an with plural nouns.",
    items: [
      {
        id: "nouns-singular-plural-nouns-l1-r1",
        options: [
          { text: "I bought two fresh sandwiches for lunch.", incorrect: false },
          { text: "Those new watches are very expensive.", incorrect: false },
          { text: "We visited three big cities last summer.", incorrect: false },
          { text: "There are an apples in the wooden bowl.", incorrect: true, correction: "There are some apples in the wooden bowl.", explanation: "Do not use a or an with a plural noun like apples." },
          { text: "She put four books on the desk.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r2",
        options: [
          { text: "Two citys in this region have old castles.", incorrect: true, correction: "Two cities in this region have old castles.", explanation: "When a noun ends in consonant + y, change y to -ies." },
          { text: "There are three red buses outside the station.", incorrect: false },
          { text: "He packed five clean shirts in his bag.", incorrect: false },
          { text: "My cousin owns two small dogs.", incorrect: false },
          { text: "She washed all the dirty dishes after dinner.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r3",
        options: [
          { text: "The students carried heavy boxes upstairs.", incorrect: false },
          { text: "We saw two bright stars above the hill.", incorrect: false },
          { text: "She has two silver watchs on her dresser.", incorrect: true, correction: "She has two silver watches on her dresser.", explanation: "Nouns ending in -ch add -es in the plural (watches)." },
          { text: "Please bring four glasses of water.", incorrect: false },
          { text: "I lost my house keys yesterday.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r4",
        options: [
          { text: "He told us three funny storys about his trip.", incorrect: true, correction: "He told us three funny stories about his trip.", explanation: "Story ends in consonant + y, so the plural is stories." },
          { text: "The boys are playing football in the yard.", incorrect: false },
          { text: "There are six chairs around the kitchen table.", incorrect: false },
          { text: "She bought a green notebook and two pens.", incorrect: false },
          { text: "Our neighbours have three apple trees.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r5",
        options: [
          { text: "They waited at the stop for twenty minutes.", incorrect: false },
          { text: "We need two sharp brushes for painting.", incorrect: false },
          { text: "There are five dictionaries on the shelf.", incorrect: false },
          { text: "She ate a sweet orange after breakfast.", incorrect: false },
          { text: "He packed a warm coats for the winter trip.", incorrect: true, correction: "He packed some warm coats for the winter trip.", explanation: "Do not use a before a plural noun (coats)." },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r6",
        options: [
          { text: "The children drew colourful pictures in art class.", incorrect: false },
          { text: "We saw two red foxs near the forest edge.", incorrect: true, correction: "We saw two red foxes near the forest edge.", explanation: "Nouns ending in -x add -es in the plural (foxes)." },
          { text: "There are seven days in a week.", incorrect: false },
          { text: "She placed three cups on the tray.", incorrect: false },
          { text: "My friend speaks two foreign languages.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r7",
        options: [
          { text: "I bought two new toothbrushs at the pharmacy.", incorrect: true, correction: "I bought two new toothbrushes at the pharmacy.", explanation: "Nouns ending in -sh add -es in the plural (toothbrushes)." },
          { text: "There are four windows in the living room.", incorrect: false },
          { text: "She wrote five postcards to her friends.", incorrect: false },
          { text: "The babies are sleeping quietly upstairs.", incorrect: false },
          { text: "He has an umbrella in his backpack.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r8",
        options: [
          { text: "The students took two short quizzes on Friday.", incorrect: false },
          { text: "There are twelve months in a year.", incorrect: false },
          { text: "We visited three lovely villages by the sea.", incorrect: false },
          { text: "She carried three heavy boxs into the hall.", incorrect: true, correction: "She carried three heavy boxes into the hall.", explanation: "Add -es after -x to form the plural (boxes)." },
          { text: "They ordered two bowls of vegetable soup.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r9",
        options: [
          { text: "He found four old coins under the rug.", incorrect: false },
          { text: "There are two small librarys in our town.", incorrect: true, correction: "There are two small libraries in our town.", explanation: "Change consonant + y to -ies: library becomes libraries." },
          { text: "We saw several boats in the harbour.", incorrect: false },
          { text: "She put an apple in her lunchbox.", incorrect: false },
          { text: "The bakers made forty fresh loaves today.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l1-r10",
        options: [
          { text: "They bought three tickets for the morning train.", incorrect: false },
          { text: "The teachers organised two weekend trips.", incorrect: false },
          { text: "There are five plates on the dining table.", incorrect: false },
          { text: "We need an umbrellas because it is raining.", incorrect: true, correction: "We need some umbrellas because it is raining.", explanation: "Do not use an with a plural noun like umbrellas." },
          { text: "He keeps his toys in a large basket.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check -f/-fe plurals, vowel + y spelling, and this/these/that/those agreement.",
    items: [
      {
        id: "nouns-singular-plural-nouns-l2-r1",
        options: [
          { text: "Autumn leaves are falling across the quiet path.", incorrect: false },
          { text: "Please put those sharp knives back in the drawer.", incorrect: false },
          { text: "The carpenter built three wooden shelves for our study.", incorrect: false },
          { text: "I left my keies on the kitchen counter this morning.", incorrect: true, correction: "I left my keys on the kitchen counter this morning.", explanation: "When a noun ends in vowel + y (key), just add -s (keys)." },
          { text: "All the roofs in the old village are covered with red tiles.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r2",
        options: [
          { text: "These wooden chairs are more comfortable than the stools.", incorrect: false },
          { text: "This old books belong to my grandfather's library.", incorrect: true, correction: "These old books belong to my grandfather's library.", explanation: "Use these or those (not this) before a plural noun like books." },
          { text: "We bought two loaves of rye bread at the market.", incorrect: false },
          { text: "Several local chiefs attended the autumn festival.", incorrect: false },
          { text: "The two halves of the orange were sweet and juicy.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r3",
        options: [
          { text: "She arranged the dictionaries neatly on the top shelf.", incorrect: false },
          { text: "The hikers saw two grey wolves near the northern ridge.", incorrect: false },
          { text: "He put two knifes beside the soup bowls.", incorrect: true, correction: "He put two knives beside the soup bowls.", explanation: "Knife changes -fe to -ves in the plural (knives)." },
          { text: "That blue sandwich looks fresher than the others.", incorrect: false },
          { text: "The boys left their muddy boots outside.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r4",
        options: [
          { text: "Look at that tall buildings across the river.", incorrect: true, correction: "Look at those tall buildings across the river.", explanation: "Use those instead of that before a plural noun (buildings)." },
          { text: "The museum displayed several antique scarves.", incorrect: false },
          { text: "They spent three sunny days by the coast.", incorrect: false },
          { text: "Both shelves in the pantry are full of jars.", incorrect: false },
          { text: "This ceramic mug is heavier than it looks.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r5",
        options: [
          { text: "Our neighbours share similar beliefs about local farming.", incorrect: false },
          { text: "She bought three plastic trays for the studio.", incorrect: false },
          { text: "The books on the bottom shelf are for beginners.", incorrect: false },
          { text: "We need to sweep the dry leafs off the terrace.", incorrect: true, correction: "We need to sweep the dry leaves off the terrace.", explanation: "Leaf changes -f to -ves in the plural (leaves)." },
          { text: "Those green apples taste slightly sour.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r6",
        options: [
          { text: "The firefighters saved several lives during the flood.", incorrect: false },
          { text: "He placed the heavy boxes in the back of the van.", incorrect: false },
          { text: "That winter coats in the window are on sale today.", incorrect: true, correction: "Those winter coats in the window are on sale today.", explanation: "Use those with a plural noun (coats) and plural verb (are)." },
          { text: "The monkeys at the sanctuary were very lively.", incorrect: false },
          { text: "This train stops at every coastal station.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r7",
        options: [
          { text: "The storm damaged two rooves on Maple Street.", incorrect: true, correction: "The storm damaged two roofs on Maple Street.", explanation: "Roof is an exception to the -ves rule and simply adds -s (roofs)." },
          { text: "These handwritten notes are easy to read.", incorrect: false },
          { text: "She gave the children two colourful toys.", incorrect: false },
          { text: "The police caught the thieves near the harbour.", incorrect: false },
          { text: "Those yellow buses go directly to the airport.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r8",
        options: [
          { text: "We waited for three long hours at the terminal.", incorrect: false },
          { text: "She cut the warm bread into two equal halves.", incorrect: false },
          { text: "The tall cliffs along the bay attract many seabirds.", incorrect: false },
          { text: "He lost all his house keyes during the morning jog.", incorrect: true, correction: "He lost all his house keys during the morning jog.", explanation: "Key ends in vowel + y, so add -s (keys)." },
          { text: "This blue notebook belongs to Maya.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r9",
        options: [
          { text: "These leather shoes are comfortable for long walks.", incorrect: false },
          { text: "We need two more shelfes in the utility room.", incorrect: true, correction: "We need two more shelves in the utility room.", explanation: "Shelf changes -f to -ves in the plural (shelves)." },
          { text: "The valleys were covered in mist at sunrise.", incorrect: false },
          { text: "Those old photographs show the town in 1920.", incorrect: false },
          { text: "That wooden bridge is closed for repairs.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l2-r10",
        options: [
          { text: "The baker sold fifty loaves before midday.", incorrect: false },
          { text: "Two fire chiefs spoke at the safety briefing.", incorrect: false },
          { text: "These glass jars are full of dried herbs.", incorrect: false },
          { text: "This new bicycles are much lighter than the old ones.", incorrect: true, correction: "These new bicycles are much lighter than the old ones.", explanation: "Use these before a plural noun (bicycles)." },
          { text: "The donkeys carried supplies up the narrow trail.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Check -o plurals (-oes vs. -os), plural-only nouns, and verb agreement in longer sentences.",
    items: [
      {
        id: "nouns-singular-plural-nouns-l3-r1",
        options: [
          { text: "She sliced four ripe tomatoes for the salad.", incorrect: false },
          { text: "We took dozens of photos during our week in Lisbon.", incorrect: false },
          { text: "My reading glasses are on the shelf beside the lamp.", incorrect: false },
          { text: "Please pass me a scissors from the top desk drawer.", incorrect: true, correction: "Please pass me a pair of scissors from the top desk drawer.", explanation: "Scissors is a plural-only noun; use a pair of scissors instead of a scissors." },
          { text: "The music school bought two grand pianos last autumn.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r2",
        options: [
          { text: "The roasted potatoes tasted wonderful with rosemary.", incorrect: false },
          { text: "We heard strange echoes inside the stone cavern.", incorrect: false },
          { text: "Where is my sunglasses? I left them near the front door.", incorrect: true, correction: "Where are my sunglasses? I left them near the front door.", explanation: "Sunglasses is always plural and takes a plural verb (are)." },
          { text: "She recorded three short videos of the harbour festival.", incorrect: false },
          { text: "Every child in the story admired the local heroes.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r3",
        options: [
          { text: "These grey wool trousers fit much better after the tailoring.", incorrect: false },
          { text: "The studio has three portable radios for field recordings.", incorrect: false },
          { text: "He bought two kilos of red tomatos at the farmers' market.", incorrect: true, correction: "He bought two kilos of red tomatoes at the farmers' market.", explanation: "Tomato takes -es in the plural (tomatoes)." },
          { text: "The wooden stairs at the back of the inn creaked loudly.", incorrect: false },
          { text: "Although the watches were expensive, they kept accurate time.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r4",
        options: [
          { text: "She hung several framed photoes along the bright corridor.", incorrect: true, correction: "She hung several framed photos along the bright corridor.", explanation: "Photo takes -s in the plural (photos), not -es." },
          { text: "My new headphones block out most of the train noise.", incorrect: false },
          { text: "The volunteers packed twenty boxes of winter coats.", incorrect: false },
          { text: "Those steep stairs lead directly to the clock tower.", incorrect: false },
          { text: "We visited two recording studios in central Bristol.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r5",
        options: [
          { text: "The dark jeans you bought yesterday look very smart.", incorrect: false },
          { text: "We need three kilos of baking potatoes for the stew.", incorrect: false },
          { text: "Both pianos in the recital hall were tuned this morning.", incorrect: false },
          { text: "This pair of binoculars are ideal for watching seabirds.", incorrect: true, correction: "This pair of binoculars is ideal for watching seabirds.", explanation: "The head noun of the subject is singular (This pair), so use the singular verb is." },
          { text: "Several local heroes received medals from the mayor.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r6",
        options: [
          { text: "The museum displayed two antique safes in the banking room.", incorrect: false },
          { text: "These sharp scissors cut thick cardboard effortlessly.", incorrect: false },
          { text: "The children watched three nature videoes before dinner.", incorrect: true, correction: "The children watched three nature videos before dinner.", explanation: "Video adds -s in the plural (videos)." },
          { text: "All the dictionaries on the lower shelf are bilingual.", incorrect: false },
          { text: "His old glasses were scratched, so he ordered a new pair.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r7",
        options: [
          { text: "Those blue shorts is still damp from the afternoon swim.", incorrect: true, correction: "Those blue shorts are still damp from the afternoon swim.", explanation: "Shorts is a plural-only noun and takes a plural verb (are)." },
          { text: "She bought two kilos of fresh apricots and a bunch of herbs.", incorrect: false },
          { text: "The cliffs above the beach were covered with wild grasses.", incorrect: false },
          { text: "Three yellow taxis waited outside the hotel entrance.", incorrect: false },
          { text: "The echoes of the bell faded slowly across the valley.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r8",
        options: [
          { text: "My new pyjamas are made of soft organic cotton.", incorrect: false },
          { text: "He carried two heavy suitcases up the narrow stairs.", incorrect: false },
          { text: "She packed three kiloes of flour for the community bake.", incorrect: true, correction: "She packed three kilos of flour for the community bake.", explanation: "Kilo is shortened from kilogram and adds -s (kilos), not -es." },
          { text: "The galleries in this district stay open late on Fridays.", incorrect: false },
          { text: "A pair of warm gloves was lying beside the front gate.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r9",
        options: [
          { text: "The green tomatoes on the windowsill need a few more days.", incorrect: false },
          { text: "I bought a new pair of running shoes before the race.", incorrect: false },
          { text: "Every one of the old radios in the workshop still works.", incorrect: false },
          { text: "His dark trousers was covered in dust after cleaning the attic.", incorrect: true, correction: "His dark trousers were covered in dust after cleaning the attic.", explanation: "Trousers is a plural noun and requires a plural verb (were)." },
          { text: "Those coastal villages rely on small fishing boats.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l3-r10",
        options: [
          { text: "Two large mosquitoes buzzed near the porch lamp.", incorrect: false },
          { text: "The headphones on the desk belong to the sound engineer.", incorrect: false },
          { text: "She planted four rows of potatos behind the greenhouse.", incorrect: true, correction: "She planted four rows of potatoes behind the greenhouse.", explanation: "Potato takes -es in the plural (potatoes)." },
          { text: "These wooden benches were painted last spring.", incorrect: false },
          { text: "The chiefs of both departments signed the agreement.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle singular/plural agreement, -s/-es exceptions, and collective/pair noun errors in complex clauses.",
    items: [
      {
        id: "nouns-singular-plural-nouns-l4-r1",
        options: [
          { text: "The acoustics in the newly panelled concert hall are remarkably clear.", incorrect: false },
          { text: "Mathematics requires patient practice as well as careful reasoning.", incorrect: false },
          { text: "Several passersby stopped to listen to the street violinist.", incorrect: false },
          { text: "The economics of building a mountain railway are rarely simple.", incorrect: false },
          { text: "A pair of antique brass binoculars were displayed in the glass case.", incorrect: true, correction: "A pair of antique brass binoculars was displayed in the glass case.", explanation: "With a pair of + plural noun, the verb agrees with singular pair (was)." },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r2",
        options: [
          { text: "Physics has always been her favourite science subject at school.", incorrect: false },
          { text: "The stairs leading up to the lighthouse were steep and narrow.", incorrect: false },
          { text: "The two editor-in-chiefs met in Geneva to approve the final text.", incorrect: true, correction: "The two editors-in-chief met in Geneva to approve the final text.", explanation: "In hyphenated compound nouns like editor-in-chief, pluralize the main noun (editors-in-chief)." },
          { text: "Neither of those two watches keeps accurate time anymore.", incorrect: false },
          { text: "All the roofs along the harbourfront were reinforced against gales.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r3",
        options: [
          { text: "The headquarters of the maritime charity is located near the old port.", incorrect: false },
          { text: "These statistics show a steady rise in regional rail travel.", incorrect: false },
          { text: "Linguistics are a fascinating field for anyone curious about language.", incorrect: true, correction: "Linguistics is a fascinating field for anyone curious about language.", explanation: "Academic subjects ending in -ics (linguistics, physics, mathematics) take a singular verb (is)." },
          { text: "Both mother-in-law jokes aside, our families get along wonderfully.", incorrect: false },
          { text: "Three concertos by Mozart were performed at the autumn gala.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r4",
        options: [
          { text: "The crew's belongings were stored safely below deck during the squall.", incorrect: false },
          { text: "A pair of tailored wool trousers hangs neatly inside the wardrobe.", incorrect: false },
          { text: "The hotel's surroundings is peaceful even during the peak summer month.", incorrect: true, correction: "The hotel's surroundings are peaceful even during the peak summer month.", explanation: "Surroundings is a plural-only noun and takes a plural verb (are)." },
          { text: "Every single one of the antique safes still has its original key.", incorrect: false },
          { text: "Two soprano solos highlighted the second half of the programme.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r5",
        options: [
          { text: "The customs officers inspected all three crates at the ferry terminal.", incorrect: false },
          { text: "Her savings was enough to cover the deposit on the studio flat.", incorrect: true, correction: "Her savings were enough to cover the deposit on the studio flat.", explanation: "Savings (meaning saved money) is a plural-only noun and takes a plural verb (were)." },
          { text: "Several local businesses donated supplies for the coastal clean-up.", incorrect: false },
          { text: "The series of evening lectures begins next Thursday in hall B.", incorrect: false },
          { text: "Those vintage radios still pick up shortwave broadcasts clearly.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r6",
        options: [
          { text: "The means of transport between the islands are limited in winter.", incorrect: false },
          { text: "Two runner-ups received book vouchers from the festival committee.", incorrect: true, correction: "Two runners-up received book vouchers from the festival committee.", explanation: "Pluralize the main noun in the compound: runners-up, not runner-ups." },
          { text: "The outskirts of the historic town are surrounded by apple orchards.", incorrect: false },
          { text: "Gymnastics demands remarkable balance, strength, and flexibility.", incorrect: false },
          { text: "Each of the studio's shelves holds dozens of archival folders.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r7",
        options: [
          { text: "The goods ordered last Tuesday have finally arrived at the warehouse.", incorrect: false },
          { text: "Although the scissors look old, their blades remain razor-sharp.", incorrect: false },
          { text: "The studio's new acoustics makes even quiet strings carry to the balcony.", incorrect: true, correction: "The studio's new acoustics make even quiet strings carry to the balcony.", explanation: "When acoustics refers to the sound properties of a room, it is plural and takes a plural verb (make)." },
          { text: "Several species of seabirds nest along those limestone cliffs.", incorrect: false },
          { text: "We saw three street artists painting portraits near the square.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r8",
        options: [
          { text: "The earnings from the charity concert were donated to the clinic.", incorrect: false },
          { text: "Politics often divides people who otherwise share similar values.", incorrect: false },
          { text: "Two passer-bys helped the cyclist pick up his scattered groceries.", incorrect: true, correction: "Two passers-by helped the cyclist pick up his scattered groceries.", explanation: "Pluralize the main noun in passer-by: passers-by." },
          { text: "Those waterproof coats proved indispensable during the Scottish trek.", incorrect: false },
          { text: "A series of small bridges connects the islands in the lagoon.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r9",
        options: [
          { text: "The stairs in the east wing have been reinforced with oak beams.", incorrect: false },
          { text: "The remains of the Roman bathhouse was uncovered beneath the square.", incorrect: true, correction: "The remains of the Roman bathhouse were uncovered beneath the square.", explanation: "Remains (meaning surviving ruins) is plural and takes a plural verb (were)." },
          { text: "Both of my brothers-in-law work in renewable energy.", incorrect: false },
          { text: "Three documentary series are currently being filmed in the region.", incorrect: false },
          { text: "That pair of insulated gloves is warm enough for sub-zero winds.", incorrect: false },
        ],
      },
      {
        id: "nouns-singular-plural-nouns-l4-r10",
        options: [
          { text: "The premises of the old textile mill are now used by local artists.", incorrect: false },
          { text: "Athletics teaches discipline and teamwork to young students.", incorrect: false },
          { text: "Her belongings was packed into two neat trunks before the move.", incorrect: true, correction: "Her belongings were packed into two neat trunks before the move.", explanation: "Belongings is always plural and takes a plural verb (were)." },
          { text: "The museum acquired four rare folios and several handwritten letters.", incorrect: false },
          { text: "Every pair of headphones in the language lab has been tested.", incorrect: false },
        ],
      },
    ],
  },
];
