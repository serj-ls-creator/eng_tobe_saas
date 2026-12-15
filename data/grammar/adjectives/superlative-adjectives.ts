import type { MistakeLevel } from "@/data/grammar/types";

export const superlativeAdjectivesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use the + -est with short adjectives to show the highest degree in a group.",
    items: [
      {
        id: "adjectives-superlative-adjectives-l1-r1",
        options: [
          { text: "Maya is the tallest person in her family.", incorrect: false },
          { text: "This is the smallest room in the hotel.", incorrect: false },
          { text: "Today is the coldest day of the week.", incorrect: false },
          { text: "Leo is fastest runner in our class.", incorrect: true, correction: "Leo is the fastest runner in our class.", explanation: "Use the before a superlative adjective." },
          { text: "That blue bag is the lightest one on the shelf.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r2",
        options: [
          { text: "This is the most cheapest café in the town.", incorrect: true, correction: "This is the cheapest café in the town.", explanation: "Use -est (cheapest) for a short adjective; do not add most." },
          { text: "Our street is the quietest road in the neighbourhood.", incorrect: false },
          { text: "The red apple is the sweetest fruit in the basket.", incorrect: false },
          { text: "This wooden bench is the longest seat in the park.", incorrect: false },
          { text: "July is usually the warmest month of the year.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r3",
        options: [
          { text: "That tower is the highest building in the city.", incorrect: false },
          { text: "My grandmother's garden is the greenest in the village.", incorrect: false },
          { text: "He is the stronger swimmer in our school team.", incorrect: true, correction: "He is the strongest swimmer in our school team.", explanation: "Use the superlative (-est) when comparing one person with a whole group." },
          { text: "The express train is the quickest way to the airport.", incorrect: false },
          { text: "This winter coat is the thickest jacket in my wardrobe.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r4",
        options: [
          { text: "The front row is the closest place to the stage.", incorrect: false },
          { text: "This kitchen knife is the sharpest tool in the drawer.", incorrect: false },
          { text: "Her handwriting is the neatest in the whole group.", incorrect: false },
          { text: "This armchair is the softest seat in the living room.", incorrect: false },
          { text: "The attic is the dark room in the old house.", incorrect: true, correction: "The attic is the darkest room in the old house.", explanation: "Add -est to dark to form the superlative darkest." },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r5",
        options: [
          { text: "The library is the calmest place on campus.", incorrect: false },
          { text: "This glass bottle is the heaviest item in my bag.", incorrect: false },
          { text: "That hotel is the most nicest place in the resort.", incorrect: true, correction: "That hotel is the nicest place in the resort.", explanation: "Use nicest on its own; do not combine most with -est." },
          { text: "The first chapter is the shortest part of the book.", incorrect: false },
          { text: "Monday morning is the busiest time at the station.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r6",
        options: [
          { text: "My little sister is youngest child in the family.", incorrect: true, correction: "My little sister is the youngest child in the family.", explanation: "Put the before a superlative adjective." },
          { text: "The lake is the deepest water in this valley.", incorrect: false },
          { text: "This path is the widest trail in the forest.", incorrect: false },
          { text: "The morning bus is the earliest service to town.", incorrect: false },
          { text: "Her puppy is the tiniest dog in the park.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r7",
        options: [
          { text: "This puzzle is the simplest game on the table.", incorrect: false },
          { text: "The mountain air is the freshest air in the region.", incorrect: false },
          { text: "The silver watch is the thinner watch in the display.", incorrect: true, correction: "The silver watch is the thinnest watch in the display.", explanation: "Use the superlative thinnest for one item in a group, not the comparative thinner." },
          { text: "Our new classroom is the brightest room on this floor.", incorrect: false },
          { text: "That old bicycle is the slowest bike in the race.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r8",
        options: [
          { text: "This soup is the hottest dish on the menu.", incorrect: false },
          { text: "The corner desk is the tidiest workspace in the office.", incorrect: false },
          { text: "The river is the cleanest stream in the national park.", incorrect: false },
          { text: "His boots are the dirtiest shoes in the hallway.", incorrect: false },
          { text: "This math test is the most easiest quiz of the term.", incorrect: true, correction: "This math test is the easiest quiz of the term.", explanation: "Easy changes to easiest. Do not add most before an -est superlative." },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r9",
        options: [
          { text: "The upstairs bedroom is the coolest room in July.", incorrect: false },
          { text: "This bridge is safest crossing over the canal.", incorrect: true, correction: "This bridge is the safest crossing over the canal.", explanation: "A superlative adjective needs the before it." },
          { text: "The downtown market is the noisiest street on Sunday.", incorrect: false },
          { text: "This orange is the juiciest piece of fruit on the plate.", incorrect: false },
          { text: "The dark bread is the freshest loaf in the bakery.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l1-r10",
        options: [
          { text: "The main hall is the largest room in the museum.", incorrect: false },
          { text: "Her dog is the friendliest pet on our street.", incorrect: false },
          { text: "The afternoon class is the shorter lesson of the day.", incorrect: true, correction: "The afternoon class is the shortest lesson of the day.", explanation: "Use the shortest to compare one lesson with all lessons of the day." },
          { text: "That green towel is the softest cloth in the cupboard.", incorrect: false },
          { text: "This new printer is the loudest machine in the room.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check spelling rules, longer adjectives with the most, and irregular superlatives.",
    items: [
      {
        id: "adjectives-superlative-adjectives-l2-r1",
        options: [
          { text: "This is the most comfortable chair in the shop.", incorrect: false },
          { text: "That was the most interesting lesson of the week.", incorrect: false },
          { text: "She bought the most expensive coat in the boutique.", incorrect: false },
          { text: "This online course is the usefulest guide for beginners.", incorrect: true, correction: "This online course is the most useful guide for beginners.", explanation: "Use the most before longer adjectives like useful instead of adding -est." },
          { text: "The coastal road is the most scenic route in the country.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r2",
        options: [
          { text: "This café serves the best coffee in the neighbourhood.", incorrect: false },
          { text: "Monday was the worst day of our entire trip.", incorrect: false },
          { text: "Their cabin is the farthest house from the main road.", incorrect: false },
          { text: "His new laptop is the goodest computer in the studio.", incorrect: true, correction: "His new laptop is the best computer in the studio.", explanation: "Good has an irregular superlative form: the best." },
          { text: "The central square is the biggest plaza in the old town.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r3",
        options: [
          { text: "The final chapter is the difficultest unit in the textbook.", incorrect: true, correction: "The final chapter is the most difficult unit in the textbook.", explanation: "Use the most difficult for a three-syllable adjective, not -est." },
          { text: "She looked the happiest person in the room after the concert.", incorrect: false },
          { text: "The southern beach is the sunniest spot on the island.", incorrect: false },
          { text: "This dictionary is the most helpful book on my desk.", incorrect: false },
          { text: "The evening rush is the busiest hour on the highway.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r4",
        options: [
          { text: "The blue jacket is the most practical coat for rainy weather.", incorrect: false },
          { text: "Friday's storm caused the baddest traffic jam of the month.", incorrect: true, correction: "Friday's storm caused the worst traffic jam of the month.", explanation: "Bad has an irregular superlative form: the worst." },
          { text: "This electric kettle is the most reliable appliance we own.", incorrect: false },
          { text: "The quiet village seemed the most peaceful place in the valley.", incorrect: false },
          { text: "The new studio is the largest space on the third floor.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r5",
        options: [
          { text: "A direct flight is the most convenient option for long trips.", incorrect: false },
          { text: "The updated app is the most fast way to check train times.", incorrect: true, correction: "The updated app is the fastest way to check train times.", explanation: "Fast is a short one-syllable adjective, so its superlative is the fastest." },
          { text: "Her latest novel is the most exciting book in the series.", incorrect: false },
          { text: "August is usually the hottest month in this coastal town.", incorrect: false },
          { text: "The wooden cabin is the coziest place to stay in winter.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r6",
        options: [
          { text: "The history lecture was the most engaging talk of the day.", incorrect: false },
          { text: "This glass vase is the most fragile object in the collection.", incorrect: false },
          { text: "He is the better player in the entire school team.", incorrect: true, correction: "He is the best player in the entire school team.", explanation: "Better compares two; use the best for one person in a group." },
          { text: "The northern trail is the steepest climb in the park.", incorrect: false },
          { text: "Our team felt the most confident after winning the semi-final.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r7",
        options: [
          { text: "The second hotel was the expensivest place we checked.", incorrect: true, correction: "The second hotel was the most expensive place we checked.", explanation: "Use the most before long adjectives like expensive." },
          { text: "The morning ferry is the earliest boat to the island.", incorrect: false },
          { text: "The chemistry lab is the most modern room in the building.", incorrect: false },
          { text: "That red suitcase is the heaviest bag in the car.", incorrect: false },
          { text: "The summer concert was the most memorable event of the year.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r8",
        options: [
          { text: "This route is the most dangerous road during winter storms.", incorrect: false },
          { text: "The bakery across the street is the most popular shop with students.", incorrect: false },
          { text: "Yesterday's flight was the worstest delay we had all summer.", incorrect: true, correction: "Yesterday's flight was the worst delay we had all summer.", explanation: "The superlative of bad is the worst, never worstest." },
          { text: "The corner table is the quietest spot in the library.", incorrect: false },
          { text: "This leather armchair is the most comfortable seat in the lounge.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r9",
        options: [
          { text: "The blue suitcase is the heavyest bag on the luggage cart.", incorrect: true, correction: "The blue suitcase is the heaviest bag on the luggage cart.", explanation: "When an adjective ends in consonant + y, change y to i before adding -est." },
          { text: "The gallery is the most crowded building on Saturday afternoon.", incorrect: false },
          { text: "This pocket guide is the most useful map for walking tours.", incorrect: false },
          { text: "That stop is the furthest station on the green line.", incorrect: false },
          { text: "Her second speech was the clearest presentation in the seminar.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l2-r10",
        options: [
          { text: "The mountain road is the most dramatic drive in the north.", incorrect: false },
          { text: "My cousin is the most careful driver in our family.", incorrect: false },
          { text: "This cotton shirt is the softest top in my suitcase.", incorrect: false },
          { text: "The new printer is the most best machine we have ever bought.", incorrect: true, correction: "The new printer is the best machine we have ever bought.", explanation: "Best is already superlative; do not put most before it." },
          { text: "The central library is the oldest building on the square.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use superlatives with in/of, the least, and plural nouns in longer sentences.",
    items: [
      {
        id: "adjectives-superlative-adjectives-l3-r1",
        options: [
          { text: "It is one of the most popular cafés in the historic district.", incorrect: false },
          { text: "This woollen coat is the least expensive item in the winter sale.", incorrect: false },
          { text: "Of the three apartments we visited, the top-floor flat was the brightest.", incorrect: false },
          { text: "She is the fastest runner of the whole school team.", incorrect: true, correction: "She is the fastest runner in the whole school team.", explanation: "Use in, not of, before a singular group or place such as the school team." },
          { text: "Although the room is small, it has the best view in the guesthouse.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r2",
        options: [
          { text: "The riverside trail is the least crowded path in the park on Sundays.", incorrect: false },
          { text: "He chose the most reliable laptop of all the models on display.", incorrect: false },
          { text: "This is one of the oldest wooden bridge in the entire region.", incorrect: true, correction: "This is one of the oldest wooden bridges in the entire region.", explanation: "After one of the + superlative, use a plural noun (bridges)." },
          { text: "Because we arrived early, we got the closest seats to the stage.", incorrect: false },
          { text: "That documentary was the most informative film of the festival.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r3",
        options: [
          { text: "The blue notebook is the least useful item in my study kit.", incorrect: false },
          { text: "She is the most experienced engineer in the research department.", incorrect: false },
          { text: "This hotel is the most convenient of the three options near the port.", incorrect: false },
          { text: "That corner shop is the least cheapest bakery in our neighbourhood.", incorrect: true, correction: "That corner shop is the least expensive bakery in our neighbourhood.", explanation: "Use the base adjective after the least, not a comparative or superlative form." },
          { text: "Even after the storm, the bay remained the calmest harbour on the coast.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r4",
        options: [
          { text: "In the three hotels we compared, the guesthouse was the quietest.", incorrect: true, correction: "Of the three hotels we compared, the guesthouse was the quietest.", explanation: "Use of before a plural group or number such as the three hotels." },
          { text: "The library's third floor is the quietest study space in the building.", incorrect: false },
          { text: "This solar lantern is one of the lightest lamps in our camping gear.", incorrect: false },
          { text: "The second workshop was the most practical session of the conference.", incorrect: false },
          { text: "When the rain stopped, the air felt the freshest it had been all week.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r5",
        options: [
          { text: "The autumn term is usually the busiest period of the academic year.", incorrect: false },
          { text: "This linen shirt is the least formal jacket-free outfit in my closet.", incorrect: false },
          { text: "He is one of the more talented musicians in the youth orchestra.", incorrect: true, correction: "He is one of the most talented musicians in the youth orchestra.", explanation: "Use the superlative most talented after one of the, not the comparative more." },
          { text: "Although the journey took hours, the mountain pass offered the widest view.", incorrect: false },
          { text: "The updated manual is the clearest guide in the training folder.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r6",
        options: [
          { text: "The central station is the busiest transport hub in the country.", incorrect: false },
          { text: "Of all the candidates, Maya gave the most convincing answer.", incorrect: false },
          { text: "This ceramic mug is the leastest fragile cup in the kitchen.", incorrect: true, correction: "This ceramic mug is the least fragile cup in the kitchen.", explanation: "Use the least + adjective; leastest is not a valid English form." },
          { text: "One of the tallest towers in the city stands beside the old harbour.", incorrect: false },
          { text: "Because the deadline was tight, we picked the simplest solution.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r7",
        options: [
          { text: "This electric bike is one of the fastest commuter models in the store.", incorrect: false },
          { text: "The coastal path is the most scenic walk of the whole peninsula.", incorrect: false },
          { text: "The evening ferry is usually the least crowded crossing of the day.", incorrect: false },
          { text: "This is the most quietest reading room in the university library.", incorrect: true, correction: "This is the quietest reading room in the university library.", explanation: "Use quietest on its own without most." },
          { text: "After reviewing every report, the team chose the clearest proposal.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r8",
        options: [
          { text: "The green armchair is the most comfortable seat in the waiting room.", incorrect: false },
          { text: "He is the youngest player of the national basketball squad.", incorrect: true, correction: "He is the youngest player in the national basketball squad.", explanation: "Use in before a singular group or organisation such as the squad." },
          { text: "Of the four routes to the summit, the eastern ridge is the safest.", incorrect: false },
          { text: "This pocket dictionary is the least bulky reference book I carry.", incorrect: false },
          { text: "The summer festival is one of the liveliest events in the region.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r9",
        options: [
          { text: "The revised schedule is the most flexible plan in the department.", incorrect: false },
          { text: "This glass bowl is one of the most delicate piece in the exhibition.", incorrect: true, correction: "This glass bowl is one of the most delicate pieces in the exhibition.", explanation: "Use a plural noun (pieces) after one of the + superlative." },
          { text: "Of all the restaurants on this street, the corner bistro has the best soup.", incorrect: false },
          { text: "The northern beach is the least windy spot on the coast today.", incorrect: false },
          { text: "Even in winter, the botanical garden remains the greenest place in town.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l3-r10",
        options: [
          { text: "This is the most comprehensive guide in our entire travel library.", incorrect: false },
          { text: "The morning train is the most reliable connection of the five daily services.", incorrect: false },
          { text: "That silver kettle is the least noisy appliance in the staff kitchen.", incorrect: false },
          { text: "She is one of the most dedicated teacher in the language centre.", incorrect: true, correction: "She is one of the most dedicated teachers in the language centre.", explanation: "After one of the + superlative, the noun must be plural (teachers)." },
          { text: "After two weeks of rain, Saturday was the sunniest day of the month.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle superlative errors in complex sentences, modifiers, and comparative contrasts.",
    items: [
      {
        id: "adjectives-superlative-adjectives-l4-r1",
        options: [
          { text: "Among all five proposals, the third plan is by far the most practical.", incorrect: false },
          { text: "This is easily the clearest explanation of the rule that I have ever read.", incorrect: false },
          { text: "Of the two coastal routes, the northern road is the longest.", incorrect: true, correction: "Of the two coastal routes, the northern road is the longer.", explanation: "When comparing exactly two things, use the comparative (the longer), not the superlative." },
          { text: "Despite its modest size, the studio has the best natural light in the building.", incorrect: false },
          { text: "The refurbished auditorium is one of the finest concert halls in the country.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r2",
        options: [
          { text: "The new filtration system produces by far the cleanest water we have tested.", incorrect: false },
          { text: "That antique clock is the very oldest object in the museum's private vault.", incorrect: false },
          { text: "This year's summit was easily the most well-attended conference in a decade.", incorrect: false },
          { text: "The revised software is very the fastest tool in our editing workflow.", incorrect: true, correction: "The revised software is by far the fastest tool in our editing workflow.", explanation: "Do not put very before the + superlative; use by far or easily before the." },
          { text: "Of all the essays submitted this term, hers was the most thoroughly researched.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r3",
        options: [
          { text: "That mountain village is by far most remote settlement in the province.", incorrect: true, correction: "That mountain village is by far the most remote settlement in the province.", explanation: "Keep the before most remote even when using the modifier by far." },
          { text: "Even after comparing every quote, the local supplier offered the fairest terms.", incorrect: false },
          { text: "This synthetic fabric is easily the most durable material in our test group.", incorrect: false },
          { text: "Of the two candidates interviewed yesterday, Daniel was the more experienced.", incorrect: false },
          { text: "The autumn exhibition turned out to be the most successful show in ten years.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r4",
        options: [
          { text: "This bridge is one of the most impressive engineering feats of the century.", incorrect: false },
          { text: "For long-distance commuters, the express line is by far the most reliable option.", incorrect: false },
          { text: "The new microscope gave us the most clearest image we had ever captured.", incorrect: true, correction: "The new microscope gave us the clearest image we had ever captured.", explanation: "Use the clearest without most; never combine most with an -est form." },
          { text: "Although both drafts were strong, the shorter version was the better one.", incorrect: false },
          { text: "The botanical garden is easily the most peaceful retreat in the city centre.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r5",
        options: [
          { text: "Among the four prototypes, the lightweight model proved the more efficient.", incorrect: true, correction: "Among the four prototypes, the lightweight model proved the most efficient.", explanation: "When comparing more than two items (four prototypes), use the superlative the most efficient." },
          { text: "This is by far the worst winter storm the coastal town has seen in years.", incorrect: false },
          { text: "The updated handbook is easily the most comprehensive manual on the shelf.", incorrect: false },
          { text: "Even with a tight budget, the team delivered the strongest presentation of the day.", incorrect: false },
          { text: "The eastern ridge offers the widest panoramic view in the national park.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r6",
        options: [
          { text: "Despite the steep climb, the summit provides the most rewarding view of the trek.", incorrect: false },
          { text: "The acoustic panels made this studio by far the quietest room on campus.", incorrect: false },
          { text: "Of the two apartments on Oak Street, the ground-floor unit is the brightest.", incorrect: true, correction: "Of the two apartments on Oak Street, the ground-floor unit is the brighter.", explanation: "Use the comparative (the brighter) when comparing only two items." },
          { text: "She is one of the sharpest analysts in the international finance division.", incorrect: false },
          { text: "This ceramic coating is easily the most heat-resistant finish we have tried.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r7",
        options: [
          { text: "The central archive holds the oldest printed maps in the entire university.", incorrect: false },
          { text: "This portable battery is by far the lightest charger in our travel kit.", incorrect: false },
          { text: "The new encryption protocol is much the strongest layer in our security system.", incorrect: true, correction: "The new encryption protocol is by far the strongest layer in our security system.", explanation: "Do not use much directly before the + superlative; use by far or easily." },
          { text: "Although all three routes are scenic, the valley road is the least demanding.", incorrect: false },
          { text: "That concert was easily the liveliest performance of the summer season.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r8",
        options: [
          { text: "The northern lighthouse stands on the most furthest point of the rocky cape.", incorrect: true, correction: "The northern lighthouse stands on the furthest point of the rocky cape.", explanation: "Furthest is already superlative; do not add most before it." },
          { text: "Of all the regional trains, the morning express is the most punctual.", incorrect: false },
          { text: "Her closing remarks were by far the most persuasive part of the debate.", incorrect: false },
          { text: "Between the two designs, the minimalist layout is clearly the cleaner choice.", incorrect: false },
          { text: "This updated edition is the most accurate translation available today.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r9",
        options: [
          { text: "The winter winds along the ridge are the harshest conditions in the region.", incorrect: false },
          { text: "This solar lamp is easily the most energy-efficient light in the cabin.", incorrect: false },
          { text: "Among all the candidates for the role, Liam had the strongest portfolio.", incorrect: false },
          { text: "After comparing every hotel in town, we booked quietest suite available.", incorrect: true, correction: "After comparing every hotel in town, we booked the quietest suite available.", explanation: "Include the before a superlative adjective (the quietest suite)." },
          { text: "The restored theatre is by far the grandest venue in the historic quarter.", incorrect: false },
        ],
      },
      {
        id: "adjectives-superlative-adjectives-l4-r10",
        options: [
          { text: "This is the most detailed survey the institute has published in twenty years.", incorrect: false },
          { text: "Of the five regional offices, the Lisbon branch achieved the highest score.", incorrect: false },
          { text: "The coastal ferry is by far the smoothest crossing during early summer.", incorrect: false },
          { text: "Although both violins sounded rich, the older instrument was the warmest.", incorrect: true, correction: "Although both violins sounded rich, the older instrument was the warmer.", explanation: "When comparing two items (both violins), use the comparative the warmer." },
          { text: "The new tram line is easily the fastest connection between the port and downtown.", incorrect: false },
        ],
      },
    ],
  },
];
